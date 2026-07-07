This is a book about software engineering craft in 2026, when AI assistants generate a large share of working code. Its central observation: AI changed the equation. The cost of producing a working first draft of code has collapsed; the cost of reviewing, integrating, and maintaining that code has not. The bottleneck moved from typing to reviewing, integrating, and maintaining. Craft, in 2026, is the set of disciplines that minimize the cost of the work that did not collapse.


The book is organized around the disciplines that *compound* over a five-to-ten-year career: tests as spec, refactoring under test, naming as design, ADRs, code review, version-control craft, and AI as collaborator. Each is taught with reasoning, mechanics, and a 2026-specific angle. Each chapter ends with the three-year question: *in three years, when someone debugs this code at 2am, will they thank you or curse you?* The disciplines that produce the "thank you" answer are the ones the book is about.


Three protagonists recur through the chapters as case studies. Asher Goldman is a Staff Engineer at Trellis, a CRM SaaS with an 8-year codebase and 200 engineers; his daily reality is legacy refactoring, technical debt management, and the archaeology of decisions made before he arrived. Aki Tanaka is a Senior Engineer at Helix, an AI-native devtools startup with 25 engineers and a 2-year-old Rust-and-TypeScript codebase; her daily reality is the AI-collaborative workflow as production discipline. Carmen Ortiz is an Engineering Manager at Currents, a 50-person data platform organization; her daily reality is code review culture, async engineering across three time zones, and the team-level disciplines that scale beyond any individual. They appear across the chapters where their contexts are most illustrative; in the final chapter, they converge on a joint multi-team migration project.


The book also tracks two recurring threads. Thread B follows a single function (`calculate_refund`) across five maturity stages — first draft (Chapter 2), after first review (Chapter 15), after first bug (Chapter 19), after first refactor (Chapter 10), and five years later (Chapter 23) — as a sidebar example of how the disciplines compound on the same lump of code. Thread C catalogs the seven characteristic patterns of bugs that LLMs introduce in 2026-generated code: plausible-but-untested edge cases, over-abstraction (the pattern tax), inconsistent style with surrounding code, missing or wrong-granularity error handling, subtle off-by-one and boundary errors, hallucinated library APIs, and plausible-looking insecure code. Every chapter in Parts III through VIII names which of these lies the chapter's discipline catches and shows the catch in concrete code; Appendix D consolidates all seven into a printable review checklist.


The book's structure follows the dependency order of the disciplines. Part I (Chapters 1-2) establishes the 2026 frame and the foundation skill of reading old code. Part II (Chapters 3-4) covers Git craft, local and team. Part III (Chapters 5-8) builds the testing foundation: pyramid, property-based and mutation testing, test doubles, TDD versus test-after. Part IV (Chapters 9-11) builds refactoring on top of the test foundation: the twelve refactorings that pay for themselves, refactoring under test, the multi-month parallel-paths refactor. Part V (Chapters 12-14) builds the design vocabulary: patterns that stayed useful, patterns that aged badly, hexagonal architecture and functional core / imperative shell. Part VI (Chapters 15-16) covers code review and team practices. Part VII (Chapters 17-18) covers documentation and naming. Part VIII (Chapters 19-21) covers technical debt and codebase sustainability: the four-quadrants model, the Boy Scout Rule and Strangler Fig pattern, and the rare cases when a big rewrite is justified. Part IX (Chapters 22-23) closes with the AI-collaborative workflow itself and the synthesis across all prior chapters.


This is not a TDD evangelism book. It is not a GoF design-patterns catalog. It is not a "clean code" prescriptive book. It is not an architecture book; architecture belongs to a different volume in this series. It is not an interview prep book and not an observability or SRE book; those have their own volumes. Every chapter follows the discipline-over-dogma principle: every rule comes with its reasoning and its when-to-break-it clause. The engineer who knows when to apply each discipline and when to skip it is the engineer this book aims to produce.


The intended reader is the working software engineer with two to ten years of experience, the engineering manager who wants vocabulary for what they sense in code reviews, the senior engineer on the promotion track, the junior engineer trying to skip five years of pattern discovery, and the tech lead onboarding a new team. The prerequisite is one year of shipping production code in any language. Comfort with the command line, basic version-control familiarity, and willingness to read code rather than skim it are assumed.


To get the most out of the book: read sequentially. Each chapter builds on the previous; skipping ahead means missing the foundation that makes the later chapters land. After the first read-through, return to the disciplines you found most compelling and apply them deliberately for a month each. The book is the map; the practice is the journey. Over a year of deliberate practice on five or six disciplines, the engineer's craft compounds visibly; over a five-year career, the difference between the engineer who practiced and the engineer who did not is enormous.


The reader who finishes the book should think: *craft in 2026 is not what it was in 2016; the bottleneck shifted from typing to reviewing and integrating; the disciplines that compound are tests as spec, naming, ADRs, refactoring under test, version-control craft, code review as discipline, and AI as collaborator; I can ship code that lasts five years.* That feeling, the long-term-thinking engineer, is what this volume exists to produce.


Software Engineering Craft is Volume 1 of Series III in the Modern Practitioner's Software Library. The library covers foundational craft (Series III), system architecture (Series IV), and production operations (Series IV continued). This volume is the foundation; the later volumes build on it.


Good luck with the practice. The craft is the work; the work is the craft.


— SocraLab

© Socratopia — socratopia.appNext →Why Craft Matters More in 2026•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 1: Why Craft Matters More in 2026


A senior engineer at a large fintech opened a pull request from her junior teammate on a Monday morning in March 2026. The PR was 1,200 lines, touched eleven files, added a new payment-reconciliation module, and had 94% test coverage. The branch was three days old. The junior had typed perhaps 200 of those lines; the rest came from a Claude Code agent running in the background while he reviewed.


The senior engineer pulled the branch, ran the suite, watched it pass, and then sat back. The code worked. The tests passed. The coverage was higher than her own typical PRs. And yet she spent the next four hours reading every line, asking the junior six probing questions, and ultimately requesting three structural changes that the agent would never have proposed on its own. The merge happened on Wednesday.


Three days for 1,200 lines of working code: in 2016 that would have been a normal pace for one engineer. In 2026 it is a normal pace for one engineer reviewing an agent's work. Something has shifted, and the shift is the subject of this book.


## 1.1 The equation that broke


The traditional case for engineering craft assumed a scarcity that no longer holds. The case went roughly like this. Writing code is slow, expensive, and error-prone. Therefore engineers should write less code, write it carefully, name things well, refactor when patterns emerge, and review each other's work to catch mistakes before they ship. Craft was a response to the bottleneck of human typing speed and human attention. Every line cost something, so every line should pull its weight.


In 2026 that scarcity assumption is gone for the writing step. An engineer with an AI assistant can produce a working 500-line module in fifteen minutes. The first draft is plausible, often syntactically clean, often coverage-adequate. The cost per line of *generated* code has fallen by an order of magnitude or more, depending on task.


If the case for craft rested only on the cost of writing, you might conclude that craft now matters less. Some loud voices on the internet say exactly that. They are wrong, and the rest of this chapter explains why. The short version: the equation rebalanced rather than disappeared. The bottleneck moved.


### Definition: The 2026 Craft Equation


In 2026, the cost of producing a working first draft of code has collapsed, while the cost of reviewing, integrating, and maintaining that code has not. **Craft is the set of disciplines that minimize the cost of the second category, the one that did not collapse.**


In plain language, this means: AI is cheap at the part where you generate plausible code; humans are expensive at the part where you ensure that the plausible code is actually correct, fits the system around it, and survives the next five years of change. Craft is what makes the human side of that equation cheaper.


The senior engineer in the opening vignette spent four hours reviewing three days of agent output. That ratio is the new craft economy. If you can review well, your codebase compounds. If you cannot, your codebase rots in fast-forward because plausible-looking code accumulates faster than ever before.


## 1.2 Three jobs the AI cannot do


Strip away the noise from any 2026 engineering team and you see three jobs that AI assistants do not do well, and that consume most of a working engineer's day:


1. **Reviewing for fit.** AI generates code that is locally correct and globally inconsistent. It does not know that your team voted against the Result type in March, or that the `OrderService` is being deprecated in favor of `OrderAggregate`, or that the test fixture that the AI just invented contradicts a real fixture twenty files away. Catching these requires holding the codebase in your head, and the codebase in your head is not in any prompt.
2. **Integrating across boundaries.** A module that works in isolation is one-tenth of the work. The other nine-tenths is making it cooperate with the seventeen other modules that already exist. AI is good at writing isolated modules. AI is poor at deciding which of the seventeen other modules the new module should talk to, which interfaces should change to accommodate it, and which existing patterns it should preserve.
3. **Maintaining over years.** Three years from now, the original author of this code may be gone, the original requirements may have shifted, the dependencies may have evolved through three major versions, and the original AI model that wrote the code is retired. The code that ages well is the code that is readable without the original author present. AI assistants produce plausible-now code, not necessarily readable-in-three-years code.


Each of these is a craft skill. None of them are about typing speed. All of them compound over a career.


## 1.3 What compounds and what depreciates


The most useful exercise for a working engineer in 2026 is to sort their daily skills into two piles. The left pile is **skills that compound**: every year you practice them, you become more valuable, because the skill is rare and the world needs more of it. The right pile is **skills that depreciate**: every year, the skill becomes less valuable, because automation or AI is closing in on it.


Here is a rough sort, current as of 2026.


| Compounding | Depreciating |
|---|---|
| Reading old code with intent | Typing boilerplate |
| Writing tests that test (not pass) | Writing happy-path tests |
| Refactoring under a safety net | Memorizing language syntax |
| Naming as design | Recalling stdlib function signatures |
| Architecture Decision Records (ADRs) | Filling in CRUD templates |
| Reviewing AI-generated code | Stylistic enforcement (linters do it) |
| Version-control narrative | Local commit hygiene (tools enforce it) |
| Directing AI workflows | Manual git operations |
| Domain modeling | Single-purpose script writing |
| Cross-system integration thinking | Pure within-module algorithms |


You will notice a pattern. The left column is dominated by skills that require holding context outside the current 500-line window. The right column is dominated by skills that operate inside a 500-line window. AI assistants in 2026 operate inside a window. They do not yet hold the kind of distributed context that the left column requires. This will not be true forever, but it is true for at least the planning horizon of this book.


### Common Misconception


A common misconception is that "AI will do all of these eventually, so craft is doomed." The mistake is the *eventually*. Eventually, ocean rises submerge coastal cities, and yet people still buy houses near the coast based on the next thirty years rather than the next thousand. The right horizon for craft skill investment is the next five to ten years of your career, not the asymptotic limit of AI capability. Within that horizon, the compounding skills compound and the depreciating skills depreciate.


A second common misconception is that "junior engineers can skip the depreciating skills and go straight to the compounding ones." The mistake is that the compounding skills are *built on* the depreciating ones. You cannot review AI-generated code well without first writing some code yourself. You cannot name things well without first naming many things poorly. The depreciating skills remain necessary as a foundation; they are simply not, by themselves, sufficient for a career.


## 1.4 The honest case for craft


The honest case for craft in 2026 has three parts, and each part is verifiable in your own work this week.


### Part 1: Code is a liability, not an asset


Every line of code in production is something you must maintain. Maintenance includes: fixing bugs, updating dependencies, complying with new regulations, removing the line when it is no longer needed, explaining the line to a new hire, and reviewing every change to the line for the rest of its life. The asset is what the code *does* for users. The lines of code are the cost.


In 2016, this framing was already true, but the cost of producing lines was high enough that engineers naturally produced few of them. In 2026, the cost of producing lines is near zero, and the cost of maintaining them is unchanged. So **producing more lines per hour without producing more user value per hour is a net loss**. AI makes it easy to produce more lines. Craft is what keeps the asset-to-liability ratio sane.


### Part 2: The bottleneck moved, but did not disappear


A pre-2020 engineer's day might have been: 60% writing, 20% reviewing, 20% maintaining. A 2026 engineer's day looks more like: 20% writing (often by directing an agent), 40% reviewing (the agent's output and others'), 40% maintaining (debugging, refactoring, migrating, explaining). The total time is the same. The split has rotated.


If you optimize only for the 20% writing slice, you are optimizing the part that AI already handles. If you optimize for the 80% review-and-maintain slice, you are optimizing the parts that AI does not handle and that compound over your career.


### Part 3: The codebase outlives the model


The AI model that wrote a file in 2024 has been deprecated by 2026. The AI model writing files in 2026 will be deprecated by 2028. But the file remains. Whoever maintains the file in 2028 will not have the prompt that produced it, will not have the conversation that shaped it, and may not even know which model generated it. They will have only the file and the surrounding codebase.


This is the most underappreciated fact in 2026 engineering. **The code persists; the model that wrote it does not.** A codebase that depends on continuous AI co-piloting to be maintainable is a codebase that fails when the model changes. A codebase that is maintainable by humans reading code is a codebase that survives model transitions.


Craft, in this frame, is the set of disciplines that make code maintainable by humans reading it, not by AI continuing to assist them.


## 1.5 What this book covers and what it does not


This book covers what we call the *compounding disciplines*: testing as discipline, refactoring under test, patterns sensibly applied, code review as discipline, documentation that helps, naming as design, technical debt management, and the AI-collaborative workflow. It treats each as a craft skill with mechanics worth learning, not as a slogan worth reciting.


This book does *not* cover system architecture (the kind of decisions that separate microservices from monoliths, that choose between event sourcing and CRUD, that design APIs for ten years of use). Architecture has its own book in this series. The line is roughly: architecture decides the shape of the system; craft decides the shape of the lines inside the system. Both matter. They are different skills.


This book does *not* cover SRE, observability, or production operations. Those also have their own book.


This book's examples and three protagonists work primarily in *server-side web*, *B2B SaaS* contexts: a CRM (Trellis), an AI-native devtools startup (Helix), a data platform (Currents). The disciplines transfer broadly — testing, refactoring, naming, ADRs, code review, version-control craft, AI direction — but their *concrete shape* varies by domain. Mobile engineers will find that trunk-based development and feature flags need adjustment for App Store review cycles. Embedded engineers will find that hexagonal architecture is harder when the hardware is part of the system. ML platform engineers will find that the test pyramid bends differently when test data is the spec. Games developers will find that big rewrites *do* sometimes ship (an engine rewrite between titles). The disciplines this book teaches still hold; they just look different in your context. Read with the disciplines in mind, not the specific SaaS stack — the SaaS stack is a vehicle, not the destination.


This book does *not* prescribe one true methodology. Every chapter follows the **discipline-over-dogma** principle: the rule comes with its reasoning and its when-to-break-it clause. The senior engineer who knows when to skip TDD is more valuable than the engineer who applies it religiously, and the engineer who knows when to apply TDD is more valuable than the engineer who refuses it on principle. Both extremes are easy; the middle is craft.


## 1.6 A working engineer's three-year question


The single most useful framing in this book, applied to any technical decision you face, is the **three-year question**:


> What happens to this code in three years?


Three years is long enough that the original author may be gone, the original AI model is retired, the dependencies have shifted, and at least one major refactor has happened nearby. Three years is short enough that the code is probably still in production rather than retired.


Every chapter in this book applies the three-year question to its discipline. Chapter 5 asks: *what happens to this test suite in three years?* Chapter 9 asks: *what happens to this refactored function in three years?* Chapter 17 asks: *what happens to this README in three years?* The discipline lives or dies by the answer.


Try it now. Open the last PR you merged. Ask: in three years, when someone debugs this code at 2am, will they thank you or curse you? The honest answer is the beginning of craft.


## 1.7 Exercises


### Concept Check


**Q1.** A team lead at a startup says: "We don't have time for craft. We're pre-revenue, we're moving fast, we'll clean up later." The codebase is six months old, 80,000 lines, with 40% AI-generated code and 8% test coverage. Drawing on this chapter's argument, give the honest response. Why is "we'll clean up later" specifically dangerous in the 2026 context, more so than in 2016?


Hint
Consider what changed between 2016 and 2026 about the cost-of-writing curve, and how that interacts with the cost-of-maintenance curve.


**Answer:** "Clean up later" was always a dangerous claim, but in 2026 it is dangerous in a specific new way: the codebase has grown faster than human-led codebases used to grow. At 80,000 lines in six months, the team has effectively produced what a 2016 team might produce in 18-24 months, but they have not had 18-24 months to absorb the code into anyone's head. So the "later" cleanup is harder, not easier, because: (1) the codebase is large enough that no one holds it in their head; (2) much of it was AI-generated, so the local author may not remember why each part exists; (3) at 8% coverage, the safety net for refactoring is missing, so cleanup is dangerous. The 2016 version of "clean up later" might have worked because the codebase was small enough to triage. The 2026 version usually does not, because the codebase outran the team's ability to remember it.


The principled response is: the team should slow line production now, raise test coverage to at least 50% (Chapter 5), institute the code review discipline (Chapter 15), and apply the three-year question to every PR. They will produce fewer lines per week, but the lines will be lines they can still maintain in 2028.


**Q2.** Sort the following 2026 engineering activities into "compounds over a career" and "depreciates over a career." For each, give your reasoning.


(a) Memorizing the React 18 hooks API.
(b) Writing characterization tests for a legacy module before refactoring it.
(c) Naming a domain concept after a workshop with the product team.
(d) Filling in a CRUD endpoint from a Linear ticket via Claude Code.
(e) Writing an ADR for the choice of database driver.
(f) Setting up a new repository's CI pipeline by copying from a template.


Hint
Apply the rule from §1.3: does the activity require context outside the local 500-line window?


**Answer:**
(a) **Depreciates.** API memorization was always low-leverage; in 2026 the AI knows the API and you do not need to. Knowing that hooks *exist* and what kinds of problems they solve is compounding; memorizing the exact signatures is not.
(b) **Compounds.** Characterization testing requires holding the legacy system's behavior in your head, deciding which behaviors to lock in, and judging which are accidental versus essential. AI cannot do this without you. The skill is reusable across every legacy codebase you will ever touch.
(c) **Compounds.** Domain naming requires understanding the business, the product, and the codebase simultaneously. It is the act that crystallizes design (Chapter 18). AI cannot do this from inside the codebase alone.
(d) **Depreciates.** The CRUD endpoint is precisely the kind of work that AI does well in 2026. Doing it by hand is fine when you start, but spending career time getting fast at it is wasted time; AI will be faster.
(e) **Compounds.** ADRs encode design judgment for future maintainers (Chapter 17). The skill of writing an ADR that ages well requires knowing what will and will not matter in three years; that judgment compounds.
(f) **Depreciates.** Template-based pipeline setup is automatable and increasingly automated. Knowing what a good pipeline contains is compounding; knowing the exact YAML incantation is not.


**Q3.** The chapter claims that "the code persists; the model that wrote it does not." What is the operational implication for a team that uses AI heavily today? Name three concrete practices the team should adopt now, before model transitions force them to.


Hint
Think about what a human-maintainable codebase looks like in §1.4, Part 3, and reason backward to the practices that produce it.


**Answer:** Three concrete practices:


1. **Treat AI-generated code as a draft, not a deliverable.** Every AI-generated PR should go through human review with the explicit question: "If the model that wrote this is gone in two years, can a human maintain this from the code alone?" If the answer is no, the code must be revised before merge.
2. **Write ADRs for non-obvious decisions made during AI sessions.** When an AI conversation produces a decision (which library to use, which pattern to apply, why this abstraction), capture the *reasoning* in an ADR (Chapter 17). The conversation history will be lost; the ADR persists.
3. **Maintain a CLAUDE.md or AGENTS.md file at the project root** (Chapter 22) that captures the codebase's conventions, anti-patterns to avoid, and design principles. This file serves both future AI sessions and future humans; it is the codebase's institutional memory.


**Q4.** A junior engineer asks: "If AI is so good at writing code, why should I bother learning to code well? Shouldn't I just learn to prompt well?" Give a response that is honest about both halves of the question.


Hint
Refer to the second common misconception in §1.3.


**Answer:** Prompting well is necessary but not sufficient. Prompting produces a first draft; the rest of the engineer's job is reviewing, integrating, and maintaining that draft. You cannot review code you cannot read. You cannot integrate code into a system you do not understand. You cannot maintain code whose patterns are invisible to you. So learning to code well is the foundation on which prompting well is built, not the alternative to it.


The honest version of the junior's question is: "How should I split my learning time between coding skills and AI-collaboration skills?" The answer, in 2026, is something like 60% coding skills and 40% AI-collaboration skills for the first two years of a career, then gradually rotating toward 40/60 as the coding skills become automatic and the AI-collaboration skills become the differentiator.


### Application Problems


**Q5.** Take a PR you have merged in the last two weeks. Apply the three-year question (§1.6) to each substantive change. For each change, predict whether a maintainer in 2029 will thank you or curse you, and explain why. If you do not have a recent PR, use the following synthetic one: *a 300-line PR that adds a new internal API endpoint, includes a single happy-path integration test, and uses a new utility library `nano-validator` introduced in this PR for the first time*.


Hint
For each change, list what the 2029 maintainer will know and not know. The gap is the curse.


**Answer:** For the synthetic PR, the 2029 maintainer will not know: (a) why `nano-validator` was chosen over the validator already in the codebase (if there was one), (b) whether the happy-path test was the only path tested because the others were impossible or because we did not bother, (c) whether the new endpoint duplicates existing functionality. They will curse you for these gaps.


What would earn thanks: (a) an ADR (Chapter 17) for the `nano-validator` choice explaining the alternatives considered, (b) explicit tests for the unhappy paths or an explicit comment that no unhappy paths exist for this endpoint, (c) a one-line PR description noting which existing endpoint (if any) this resembles and why a new one was needed. None of this takes more than fifteen minutes today; all of it saves hours in 2029.


The application of the three-year question to your own recent PR follows the same pattern: identify the gaps that the 2029 maintainer will have, then ask which of those gaps a fifteen-minute investment now can close.


**Q6.** Reframe your team's last sprint retrospective in 2026-equation language. List the sprint's activities and estimate the percentage of time spent on (a) writing new code, (b) reviewing code (yours and others'), (c) maintaining existing code (debugging, refactoring, dependency updates, on-call). If the split differs significantly from the 20/40/40 ratio sketched in §1.4, what does that tell you?


Hint
A 60% writing split in 2026 is a signal worth investigating; a 20% reviewing split is a different signal.


**Answer:** This is a self-reflection exercise; the answer depends on the team. A high writing percentage (above 40%) in a 2026 team suggests one of three things: (a) the team is in a greenfield phase where most of the codebase does not yet exist, (b) the team is not yet using AI effectively (so writing is still slow), or (c) the team is producing code faster than it can review or maintain, which is the dangerous pattern from Q1. A high reviewing percentage (above 50%) suggests heavy AI use without yet having calibrated review depth; this is the *learning* phase and is healthy if temporary. A high maintenance percentage (above 60%) suggests technical debt has accumulated and is now consuming team velocity (Chapter 19); the team needs a debt-reduction sprint.


The exercise is not to hit 20/40/40 exactly. It is to know which split you are running, and to know whether that split is appropriate to your codebase's stage.


**Q7.** Choose a function in your codebase that was written with significant AI assistance. Read it line by line and answer: which of the three jobs from §1.2 (reviewing for fit, integrating across boundaries, maintaining over years) would benefit most from a human-only rewrite of this function? Where did the AI do well, and where did the AI miss?


Hint
Look for inconsistencies with surrounding code style, hallucinated or misused library APIs, missing edge case handling, or over-abstraction. These are the canonical AI-generated-code defects (Chapter 15, Thread C).


**Answer:** This is an open exercise; the answer depends on the function. A common finding: the AI did well at the local logic and the happy-path tests, did poorly at consistency with surrounding style (used different naming conventions, imported a different validator than the rest of the codebase uses, structured error handling differently from neighboring modules). The fix is usually a small refactor for consistency rather than a rewrite. The lesson, however, is that the inconsistency cost real review time and real cognitive load for the next maintainer; the AI's "win" of writing fast was partially eaten by the review.


The Thread C lies from the syllabus (lies #1, #3, #4, #5) are the usual suspects: untested edge cases, inconsistent style, missing error handling, off-by-one near boundaries. Note which lies your specific function exhibits; you will see the same lies in Chapter 15 with concrete review guidance.


### Think Deeper


**Q8.** Defend or refute the following position: *AI is a craft amplifier. Engineers with strong craft skills get dramatically better with AI; engineers with weak craft skills get faster at producing weak code. The result is widening rather than narrowing skill gaps in the profession.*


**Discussion:** A defense of the position argues that craft skill (reviewing, naming, refactoring, architectural taste) is precisely the kind of skill AI does not yet replicate. An engineer who reviews well multiplies their effective output via AI; an engineer who reviews poorly multiplies their *bad* output via AI. So the gap between the top quartile and the bottom quartile widens, not narrows. Evidence supporting the position: 2025-2026 reports from large engineering organizations showing top performers' productivity increasing 2-3× with AI, while bottom performers' productivity stays flat or declines.


A refutation argues that AI is a leveler: junior engineers now have access to senior-quality first drafts, instant explanations of unfamiliar code, and an always-available pair-programming partner. This narrows rather than widens the gap, because the floor has risen faster than the ceiling. Evidence supporting the refutation: rapid skill acquisition by junior engineers in 2024-2025 cohorts, and the rise of "AI-native" engineers who reach senior productivity in two years rather than five.


The synthesis (and the more useful answer) is that both effects are happening simultaneously. AI raises the floor (junior engineers get better fast) *and* raises the ceiling (senior engineers with good craft compound faster). The gap may not widen or narrow uniformly; it may bifurcate. The middle of the distribution thins as engineers either invest in compounding skills or fall behind. This is consistent with the *barbell* hypothesis in §1.4 Part 2.


The right follow-up question for any working engineer: which side of the bifurcation are you investing in?


**Q9.** Consider the analogy: in 1880, learning to read a map and navigate by stars was a craft skill; in 2026, almost no one can navigate by stars, and GPS handles the work. Was this a craft loss or a craft transition? Apply the analogy to programming in 2026 and 2030. Where does it hold and where does it break?


**Discussion:** The analogy holds in one important way: the *bottleneck* moved. Navigation by stars was the bottleneck of nautical travel in 1880; by 2026 the bottleneck is fuel logistics, route planning, weather modeling, and traffic management. Star-navigation skills were not destroyed; they became niche. So a working "navigator" in 2026 still exists, but the job is different.


The analogy breaks in one important way: GPS is a stable, well-understood tool with a predictable failure mode (loss of signal). AI in 2026 is a fast-evolving tool with unpredictable failure modes (hallucination, over-abstraction, plausibility without correctness). A navigator who trusts GPS blindly fails only when the signal drops; an engineer who trusts AI blindly fails whenever the AI is confidently wrong, which is far more often. So the analogy under-predicts the value of craft in 2026, because AI failures are more frequent and more subtle than GPS failures.


The forward-looking question: as AI becomes more reliable (as GPS did), will craft become less necessary? The honest answer is *partially yes, partially no*. The "reviewing for fit" and "integrating across boundaries" jobs are likely to remain human for the rest of this decade, because they require system-wide context that no current AI can hold. The "writing first drafts" job is increasingly AI's. The barbell deepens.


## Chapter Summary


The 2026 craft equation: AI has collapsed the cost of writing code, but the cost of reviewing, integrating, and maintaining code is unchanged. Craft, in 2026, is the set of disciplines that minimize the cost of the second category. The bottleneck moved from typing to reviewing; the disciplines that compound moved with it. **Code is a liability; the asset is what it does for users.**


Three jobs the AI cannot do well (and which therefore define craft work in 2026): reviewing for fit, integrating across boundaries, maintaining over years. Each requires context outside the local 500-line window. Each compounds over a career. Chapter 2 takes the maintenance claim seriously and operationalizes it as a reading discipline: 90% of an engineer's career is reading code, not writing it, and reading is the skill the next 22 chapters depend on. Later, Chapter 19 will quantify the cost of failing this discipline through the lens of technical debt, and Chapter 23 will synthesize the seven compounding disciplines this book covers into a working engineer's mental model.


The three-year question is the chapter's portable tool: *in three years, when someone debugs this code at 2am, will they thank you or curse you?* Every later chapter applies it to its discipline. If you remember nothing else from this chapter, remember the three-year question and the equation that produced it. The rest of the book teaches the disciplines that make the answer "thank you."


### Three Takeaways


1. **Apply the three-year question to your last merged PR.** Open it now. For each substantive change, predict whether the 2029 maintainer will thank you or curse you. The gaps are the disciplines worth investing in next.
2. **Sort one of your weekly activities into the compounding column or the depreciating column.** If it lives on the right side (typing boilerplate, memorizing syntax, filling CRUD templates), let AI take it and invest the freed time in the left side (reading old code, naming, ADRs, code review).
3. **Treat every line of code as a liability, not an asset.** When the agent suggests adding 200 lines and the function only needs 20, the right answer is the smaller code, not the more impressive diff. The asset is what users get; the lines are what you maintain.

© Socratopia — socratopia.app← PreviousPrefaceNext →The Code You'll Maintain — Reading Old Code as the First Skill•*Open your last merged PR and run the three-year question on it: when someone debugs this at 2am in 2029, will they thank you or curse you? The gaps are where craft pays. Want to pick one together and walk through it?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

# Chapter 3: Local Git Craft


Two engineers ship the same feature. Engineer A merges a single commit titled "added stuff" containing 1,400 lines of mixed concerns. Engineer B merges seven commits with messages like "extract Permission type from User model", "add PermissionService with read-only methods", "wire PermissionService into AccessGuard", each fewer than 200 lines and individually buildable. Six months later, a production bug surfaces. The team uses `git bisect`. Engineer A's commit, when bisected, points to "added stuff" and the bisect output is useless. Engineer B's commits, when bisected, point to the exact 80-line commit that introduced the bug. The fix is identified in twenty minutes versus four hours.


This chapter argues that Git is not just a version control tool; it is a *thinking* tool. The atomic-commit discipline, the choice between rebase and merge, the use of bisect as systematic debugging, the use of reflog as undo, and the use of interactive rebase to shape a coherent narrative: these are all craft skills, and they all compound. The next chapter takes these local skills to the team level. This one stays at the individual workstation.


## 3.1 The atomic commit discipline


The first principle of Git craft is the *atomic commit*. An atomic commit changes one thing, leaves the codebase in a buildable state, and has a message that explains the change.


### Definition: Atomic Commit


An atomic commit satisfies three properties: (1) it makes a single conceptual change; (2) the tree at the commit builds and passes tests; (3) the commit message states what changed and why, in the imperative mood.


In plain language: if a teammate cherry-picks your commit onto a different branch, it should apply cleanly, build, pass tests, and read as a coherent unit of work. If any of those three fails, your commit is not atomic.


The discipline produces three downstream benefits:


- **Bisectability.** A bisect that lands on an atomic commit can pinpoint the bug to a small surface area. A bisect that lands on "added stuff" is useless.
- **Reviewability.** Each commit can be reviewed independently. A PR with seven atomic commits is seven small reviews, not one large review.
- **Revertability.** When something breaks, you revert one commit, not a heterogeneous bundle.


### How atomic commits feel in practice


In practice, the discipline is uncomfortable at first because it conflicts with how most engineers work. The typical session is: open the IDE, start changing files, follow the train of thought wherever it leads, commit at the end with a vague message. The atomic-commit alternative is: change files, commit early, change more files, commit again, possibly amend or split commits with interactive rebase before pushing.


The mental shift is to treat the commit as a *publishing* unit. Before you commit, ask: *does this commit make sense to a stranger reading the history?* If the answer is no, you have not yet earned the commit. You may need to split (with `git add -p`), squash (with `git rebase -i`), or rewrite the message.


A common Trellis-style workflow that produces atomic commits naturally:


```
# Start
$ git checkout -b extract-permission-type

# Make change 1: extract the type
$ vim src/auth/types.ts
$ git add -p src/auth/types.ts  # interactively stage only the lines for this commit
$ git diff --cached  # review what's staged
$ git commit -m "Extract Permission type from User model

Permission was an inline union in User; lifting it makes it
reusable by the upcoming PermissionService and shrinks User
to its domain-essential fields. No behavior change."

# Make change 2: build the service that uses the new type
$ vim src/auth/permission-service.ts
$ git add src/auth/permission-service.ts
$ git commit -m "Add PermissionService with read-only methods

First slice: read methods only. Write methods land in a separate
PR. The service is constructor-injected so AccessGuard can
substitute a fake in tests."

# Make change 3: wire it in
$ vim src/auth/access-guard.ts src/auth/__tests__/access-guard.test.ts
$ git add src/auth/access-guard.ts src/auth/__tests__/access-guard.test.ts
$ git commit -m "Wire PermissionService into AccessGuard

AccessGuard now takes a PermissionService in its constructor.
Tests updated to inject a fake. No production caller changes;
the service is provided by the existing DI container."
```


Three commits, three concepts, three reviews. If a bug surfaces tomorrow in `AccessGuard`, the bisect lands on commit 3 and the surface is 80 lines, not 800.


### Common Misconception


A common misconception is "atomic commits slow me down." The mistake is conflating speed-of-typing with speed-of-shipping. Atomic commits add maybe ten minutes to a typical feature session. They save hours during the next bisect, during code review, during the inevitable revert. The investment is recovered the first time a teammate has to bisect through your history. After two such recoveries, the discipline pays for the rest of the year.


A second common misconception is "I'll just clean it up before I push." This sometimes works, but it requires you to remember the conceptual splits *after* you have lost the cognitive context that produced them. Most engineers, when they try to clean up retroactively, end up with two commits: "WIP" and "more WIP". The discipline of committing as you go is the only reliable producer of atomic commits.


## 3.2 Rebase vs merge: an honest comparison


Few topics in Git generate more tribal argument than rebase versus merge. The honest answer is that both have their place; the dogma is wrong from either side. This section gives you the criteria for choosing.


### What rebase does


`git rebase main` takes your current branch's commits and replays them on top of the latest `main`. The result is a *linear* history. Your commits appear after the most recent `main` commit, as if you had started your branch from there.


Rebase rewrites commit hashes. If you have already pushed and a teammate has based work on your branch, rebasing will require them to handle the divergence (usually with `git pull --rebase` or a force-with-lease push). Rebase is therefore safe on your local branch before you push; less safe (but not forbidden) after you have pushed; dangerous on shared branches.


### What merge does


`git merge main` creates a *merge commit* that combines your branch's history with `main`'s history. The result is a *branching* history that visibly preserves the parallel work. Hashes do not change. Anyone tracking your branch sees the same hashes after the merge as before.


Merge is always safe in the sense that it does not rewrite history. The cost is that the history is no longer linear; you see a graph of merges rather than a list of changes.


### When to prefer rebase


- **Cleaning up your local branch before opening a PR.** This is the cheapest, safest use of rebase, and the highest-value one. Squash WIP commits, split mixed-concern commits, polish messages.
- **Keeping a long-lived feature branch up to date with `main`.** Rebasing onto `main` every day or two keeps the branch from drifting; conflicts are resolved in small chunks.
- **Maintaining a linear history on the receiving end.** Some teams require that all PRs land as rebased-and-fast-forwarded sequences, so that `main` is a single line. This produces clean `git log --oneline` and clean bisects.


### When to prefer merge


- **Recording a real branch event.** If two streams of work genuinely happened in parallel and you want to preserve that fact (release branches, hotfix branches, fork integrations), merge is honest about the parallelism.
- **Sharing a branch with teammates who base work on it.** If others are committing to your branch, rebasing will rewrite their context. Merge keeps everyone's hashes stable.
- **Avoiding rebase conflict re-resolution.** A long-running branch rebased onto a fast-moving `main` may require resolving the same conflict multiple times (once per commit). A merge resolves the conflict once.


### A practical rule


For most working engineers in most situations, the rule that produces the best results is:


1. **On your local branch before pushing**: rebase freely. Use interactive rebase to make the history atomic.
2. **After pushing a PR branch that no one else is using**: rebase or merge, your team's preference. Force-with-lease pushes are fine.
3. **After pushing a branch that teammates have based work on**: merge, or coordinate explicitly before rebasing.
4. **On `main` itself**: never rebase. Never force-push. This is the team's shared history; rewriting it is an incident.


The dogma that "rebase is evil" comes from category 4 abuse; the dogma that "merge produces dirty history" comes from category 1 laziness. Neither is the rule for the rest of the cases.


## 3.3 `git bisect` as systematic debugging


The story at the chapter opening is concrete. `git bisect` is binary search over history: you tell Git that the bug exists at commit X and did not exist at commit Y, and Git checks out the midpoint, asks you whether the bug is present, narrows the range, and repeats. The result is a logarithmic search: a 1,000-commit history yields the answer in about 10 steps.


### The basic bisect workflow


```
# Start the bisect with a known-bad and known-good commit
$ git bisect start
$ git bisect bad HEAD               # current commit has the bug
$ git bisect good v2.4.0            # this tag did not

# Git checks out the midpoint; test it
$ npm test -- some-failing-test
# tests pass:
$ git bisect good
# tests fail:
$ git bisect bad

# After log2(N) steps, Git tells you the first bad commit:
# "abc1234 is the first bad commit"

$ git bisect reset
```


The discipline is to have a *deterministic test* for "the bug is present." A bug that manifests only in production every Tuesday is hard to bisect; a bug that fails a specific test is trivial. So the first move when you suspect a regression is to write the test that fails (Chapter 6, mutation testing, deepens this).


### Automating with `git bisect run`


Once you have a deterministic test, you can fully automate the bisect:


```
$ git bisect start
$ git bisect bad HEAD
$ git bisect good v2.4.0
$ git bisect run npm test -- some-failing-test
# walk away; Git binary-searches autonomously
```


Twenty minutes later, Git reports the first bad commit. Asher used this technique at Trellis to find a regression in lead-scoring that had been introduced six weeks earlier; the team had been blaming the wrong subsystem for the entire six weeks. One automated bisect closed the question in twenty minutes of wall-clock time and approximately zero minutes of engineer attention.


### When bisect fails


Bisect can fail when:


- The commits in the range are not individually buildable (this is the *atomic commit* argument again; non-atomic commits produce broken midpoints).
- The bug is non-deterministic (flaky tests, race conditions, time-of-day dependencies). Mitigation: run the test many times at each midpoint, or fix the flake first (Chapter 5).
- The bug is caused by a change *outside* your repository (a dependency update, a database schema change, an external API change). Mitigation: bisect dependency versions separately.


When bisect fails for the second reason, the failure is itself informative: you have learned that the bug is non-deterministic, which narrows the suspect space considerably.


## 3.4 `git reflog` as undo


The reflog records every state your `HEAD` and your branches have been in, locally. Two retention windows matter, and the second one is the one that bites: `gc.reflogExpire` defaults to **90 days** for entries still reachable from a ref, while `gc.reflogExpireUnreachable` defaults to **30 days** for entries that have become unreachable (which is exactly what happens to commits orphaned by `reset --hard` or rebase). So the safety net for the operations this chapter is teaching you to recover from (destructive operations that produce unreachable commits) is the 30-day window, not the 90-day one. After 30 days plus a `git gc`, the orphans are gone. Recover early.


The canonical save:


```
# I just did something terrible, like reset --hard to the wrong commit
$ git reflog
# shows last N states of HEAD with their hashes
# d1f3a91 HEAD@{0}: reset --hard 9a7c2d3  &#x3C;- the mistake
# 4e2c8b5 HEAD@{1}: commit: WIP good stuff &#x3C;- where I want to be
# ...

$ git reset --hard HEAD@{1}
# recovered
```


The reflog is local to your machine; it does not sync to remotes. So a force-pushed branch you have lost on the remote can sometimes be recovered from your reflog if you have a recent local copy.


### The reflog discipline


The discipline is: **before any destructive operation, consult the reflog or note the current commit.** A destructive operation includes `reset --hard`, `checkout` of a different branch with uncommitted changes, `rebase` that you might want to undo, and any `--force` push. Practically:


```
# Before the dangerous operation, capture a label
$ git log --oneline -n 1
# abc1234 my current state

# Do the dangerous thing
$ git rebase -i HEAD~10

# If it went wrong:
$ git reset --hard abc1234
```


The label `abc1234` is just one hash; it costs nothing to copy; it saves you when you need it. With practice, you do this reflexively before any operation you have not done a thousand times.


## 3.5 Interactive rebase as storytelling


A push-ready PR branch should tell a coherent story. The story is sometimes the order in which the commits actually happened; more often, it is a *cleaned-up* version where the dead ends, the WIPs, the typo-fix commits are absent.


Interactive rebase is the tool for the cleanup. The command `git rebase -i HEAD~10` opens an editor with the last 10 commits listed and a verb in front of each:


```
pick a1b2c3d Extract Permission type
pick d4e5f6a fix typo in Permission
pick b7c8d9e Add PermissionService
pick c1d2e3f WIP getting tests to pass
pick f4a5b6c Wire PermissionService into AccessGuard
pick g7h8i9j fix the actual bug from the WIP
pick j0k1l2m address review comments
```


You change the verbs to reshape the history:


- `pick` keeps the commit as is.
- `reword` keeps the commit, opens its message for editing.
- `squash` merges the commit into the previous one, prompts for combined message.
- `fixup` like squash but discards the commit message.
- `edit` stops at the commit so you can amend it.
- `drop` removes the commit entirely.
- Move lines around to reorder commits.


The cleaned-up version of the above might be:


```
pick a1b2c3d Extract Permission type
fixup d4e5f6a   # typo fix folded silently into Extract
pick b7c8d9e Add PermissionService
fixup c1d2e3f   # WIP folded into PermissionService
pick f4a5b6c Wire PermissionService into AccessGuard
fixup g7h8i9j   # bug fix folded into Wire
fixup j0k1l2m   # review comments folded into Wire
```


Three commits, three concepts, clean story. The story is what reviewers and future bisects see.


### The storytelling principle


The principle is: **your published history is a finished essay, not a working draft.** Your reflog has the working draft; that is fine. Once you push, the published history is what your team reads. Treat it accordingly.


Some teams have a stronger version of this principle: every PR must be rebased and squash-merged so that `main` has one commit per PR. This is reasonable; it is also slightly hostile to bisecting (you lose the within-PR commits and only see PR-level granularity). Other teams preserve every PR commit; this is also reasonable. The team's choice should be explicit (Chapter 4); the individual's discipline within their own branch is universal.


## 3.6 The AI-Layer: directing the agent in Git


In 2026, an AI agent operating in agent-PR mode (Chapter 22) makes its own commits. The commits are sometimes atomic, often not. The commit messages are sometimes useful, often templated. The discipline of this chapter applies to agent commits as much as to your own.


### The four AI Git habits worth establishing


1. **Configure the agent's commit message template.** Most agent runtimes accept a system instruction that includes a commit-message format. Specify the imperative mood, a 50-character subject line, a body that explains why, and a footer with the relevant ticket ID. Without this, the agent defaults to a generic style that does not match your team.
2. **Have the agent commit per atomic change, not at the end of the session.** Instruct the agent (in CLAUDE.md / AGENTS.md, Chapter 22) to commit after each independently-buildable change rather than producing one large commit at the end. The agent will usually comply; the discipline must be specified.
3. **Run `git diff` between the last human commit and the agent's HEAD before merging.** This is the *review for fit* job from Chapter 1, §1.2. Even if you trust the agent on each individual commit, the *aggregate* may produce a shape you did not intend. Skim the cumulative diff before merging.
4. **Treat the agent's `git log` as something to clean up before pushing.** Use interactive rebase to reword vague messages, squash WIPs, drop dead-end attempts. The agent's working history is not your published history.


### Catching Thread C lies via Git history


The agent's commit history is a useful surface for catching Thread C lies (Chapter 15):


- A flurry of small fixup commits in the same file (`fix off-by-one`, `fix import path`, `fix typo`) is a sign of Lie #5 (subtle boundary errors) or Lie #6 (hallucinated APIs); review extra carefully.
- A commit that touches many files for "consistency" without a clear purpose is a sign of Lie #2 (over-abstraction) or Lie #3 (inconsistent style).
- A commit message that says "improved error handling" without specifying which errors and how is a sign of Lie #4 (missing or wrong-granularity error handling).


Reading the agent's commit history is itself a craft skill, and it is the first review pass you do on agent work.


## 3.7 A worked example: bisecting a regression


The following bisect is a working example from a fictional Trellis incident, illustrative of the discipline.


The bug: as of last Tuesday, the lead-scoring API returns 500 errors for about 0.3% of requests, all for accounts in the EU region.


Step 1: write a failing test that reproduces the bug.


```
// src/scoring/__tests__/regression.test.ts
test('EU account scoring should not 500', async () => {
  const account = await createAccount({ region: 'EU', plan: 'enterprise' });
  const response = await api.score(account.id);
  expect(response.status).toBe(200);
  expect(response.body.score).toBeDefined();
});
```


The test fails on `HEAD`.


Step 2: confirm the test passes on a known-good commit. The release tag from two months ago, `v2.18.0`, is suspected as the last good version.


```
$ git checkout v2.18.0
$ npm install
$ npm test -- regression.test.ts
# passes
$ git checkout main
```


Step 3: bisect.


```
$ git bisect start
$ git bisect bad HEAD
$ git bisect good v2.18.0
$ git bisect run npm test -- regression.test.ts
```


Git binary-searches through approximately 240 commits in about 8 steps, each step taking 30-60 seconds. After 6 minutes, the output:


```
abc1234 is the first bad commit
commit abc1234
Author: Priya Mehta
Date: 6 weeks ago
    feat(scoring): use cached region-tax-rate for performance

    Cache region tax rates for 5 minutes. Reduces tax-table
    lookups by ~80% for batch scoring jobs.

    Refs: TRELLIS-2018
```


Step 4: read the commit. The cache key is by region; the cache invalidation runs on a 5-minute timer. The bug, on inspection: the EU tax-rate table was updated in a recent ETL job, and the cache holds stale rates for 5 minutes. For 0.3% of requests (those hitting the cache at the wrong moment), the stale rate causes a downstream multiplication overflow and a 500. Bisect found the introducer; reading the commit found the cause; the fix is a cache invalidation on tax-rate updates.


Total time: about twenty minutes of engineer time, six of which were the automated bisect itself. Compare to the "scroll through the codebase looking for what changed" alternative, which is hours of attention and a not-guaranteed result.


## 3.8 Exercises


### Concept Check


**Q1.** A teammate's PR contains a single commit titled "fix payment bug + small refactor + extract helper" with 380 lines across 11 files, half of which are unit tests for a new util function unrelated to the payment fix. You are reviewing it. Three weeks from now a regression test fails and someone needs to bisect to find when it started failing. What specific problems will this commit's shape cause for the future bisect, and what would you ask the author to change before merging today?


Hint
Apply §3.1's three properties (single change, buildable, descriptive message) and §3.3's failure modes.


**Answer:** Three problems the bisect will hit when it lands on this commit:


1. **Surface area is too large.** The bisect tells you "the bug started somewhere in these 380 lines across 11 files." That is no better than not bisecting; you still have to read 380 lines to find the actual cause. An atomic commit shrinks the surface to one conceptual change (usually 30–80 lines).
2. **Mixed concerns confuse the diagnosis.** Bisect lands on a commit that does three things; the actual bug-causing change is one of them. You cannot tell which without reading the whole diff.
3. **Revert is at the wrong granularity.** When the bisect finishes, "revert this commit" reverts the payment fix *and* the refactor *and* the helper. You may need to manually un-revert the parts you want to keep, which is slow and error-prone.


Ask the author to split: one commit for the payment fix (with a test of the bug), one commit for the small refactor, one commit for the extracted helper. Each commit should leave the tree buildable so future bisects do not have to skip midpoints. The split takes 10 minutes today; the bisect saves hours later, the first time it is needed.


**Q2.** A teammate proposes that "we should always squash all PR commits into one before merging, because main should have one commit per feature." Defend or refute the proposal using the §3.5 storytelling principle.


Hint
Think about who reads `main`'s history and for what purpose.


**Answer:** The proposal has some merit and some cost. The merit: a one-commit-per-PR `main` history is easy to scan with `git log --oneline`, and reverts at the PR granularity are simple. The cost: bisect granularity drops to the PR level. A 1,500-line PR squashed into one commit gives bisect a much larger surface area than the same 1,500 lines split into seven atomic commits.


A defensible compromise is the *merge-commit-with-preserved-history* option: the PR is merged with a merge commit, but the individual commits within the PR are preserved on `main`. `git log --first-parent` then shows the PR-level history (one entry per merge); `git log` without that flag shows full granularity for bisect. This gives both views.


The strong version of the proposal (always squash) trades bisectability for tidiness. For a team that bisects often, this is a poor trade. For a team that never bisects (because the test suite catches regressions before merge, or because the codebase is small), it may be fine. The choice should be explicit; the dogma is not.


**Q3.** When is rebase the right choice and when is merge the right choice? Give a specific scenario for each.


Hint
§3.2's practical rule lists four cases. Pick one rebase case and one merge case.


**Answer:**


Rebase scenario: You are working on a feature branch alone; you have made eight commits, four of which are WIP or fixup; `main` has moved on by twelve commits since you branched. Before opening a PR, you rebase onto `main` and use interactive rebase to clean up your eight commits into three atomic commits with polished messages. Reviewer sees a clean three-commit PR on top of current `main`; bisects work cleanly; no merge commits clutter the history.


Merge scenario: Your team operates a release branch (`release-2.7`) that has diverged from `main` for two weeks; bug fixes have landed on both branches. You merge `main` into `release-2.7` to bring the release in line with the latest fixes, producing a merge commit. The merge commit honestly records that the two streams of work were parallel and have been reconciled; rebasing `release-2.7` onto `main` would rewrite hashes that other engineers have based work on and would break their environments.


**Q4.** Three scenarios. For each, say whether `git reflog` will save you, and if so what command sequence to run:


(a) Forty minutes ago you ran `git reset --hard HEAD~5` to throw away some experimental work, then realized one of the commits you discarded had a fix you actually wanted. No `git gc` has run since.


(b) Yesterday you force-pushed your `feature/x` branch to overwrite a teammate's force-push of the same branch (you didn't realize they had work there). Their work is no longer on the remote, and your local never had it.


(c) An hour ago you saved a file with extensive edits but had not yet run `git add`. You then ran `git checkout main` and lost the edits to the working-tree restore.


Hint
The reflog is *your local* HEAD history, not a remote backup or a working-tree journal.


**Answer:**


(a) **Yes, reflog saves you.** Run `git reflog`, find the HEAD@{N} just before the `reset --hard`, then `git reset --hard HEAD@{N}` (or cherry-pick the specific commit you want back). The orphaned commits are still in the object store; the reflog points to them. You have 30 days before `gc.reflogExpireUnreachable` cleans them up.


(b) **No, your reflog cannot help.** Your reflog records *your* HEAD's history. The teammate's commits never touched your local repo; your reflog has no entries for them. They might recover from their own reflog if their local still has the work; otherwise the commits are gone. (This is why force-push on shared branches is the moment to ask the team, not the reflog.)


(c) **No.** Uncommitted working-tree changes never enter the Git object store. The reflog tracks HEAD movements; it does not journal file contents. The edits are lost. (Some editors keep their own undo history that may help; check VS Code's local history, JetBrains' local history. But Git itself cannot help.)


The general rule: the reflog rescues *committed* work that has become unreachable from any branch ref. It does not rescue uncommitted work, and it does not rescue someone else's work.


### Application Problems


**Q5.** Take a recent PR you have merged (or use the synthetic PR below). Examine its commit history. Could it be split into more atomic commits? Could messages be rewritten to better state the why? Produce a `git rebase -i` plan that would improve the history.


Synthetic PR: a single commit titled "Add user permissions feature" containing: a new `Permission` type, a new `PermissionService` class with read and write methods, changes to `AccessGuard` to consume the service, changes to three existing routes to enforce permissions, a typo fix in a comment in an unrelated file, and 23 new tests.


Hint
Look for independent conceptual changes that could be reviewed and reverted separately.


**Answer:** A reasonable split:


```
pick a1b2c3d Extract Permission type into src/auth/types.ts
pick d4e5f6a Add PermissionService (read methods only)
pick b7c8d9e Add PermissionService write methods
pick c1d2e3f Inject PermissionService into AccessGuard
pick f4a5b6c Enforce permissions in /api/leads
pick g7h8i9j Enforce permissions in /api/accounts
pick j0k1l2m Enforce permissions in /api/users
drop k0l1m2n   # the unrelated typo fix belongs in its own PR
```


Eight conceptual changes (or seven, dropping the typo). Each can be reviewed, bisected, and reverted independently. Each message states what changed and why. The typo fix is dropped because it does not belong in this PR; it should be a separate one-commit PR. The rebase produces a history that, six months from now, makes "when did we add write permissions for the users API?" answerable in one `git log --oneline | grep` instead of requiring a deep dive.


**Q6.** A production bug has appeared. The test `test_payout_rounding_eu` started failing yesterday on `main`, and the last known good version is the tag `v3.8.0` from six weeks ago. Walk through the bisect you would run. What are the inputs, what are the expected commands, and what would you do if the bisect lands on a commit that does not build?


Hint
§3.3's basic workflow plus the failure mode discussion.


**Answer:** The bisect:


```
$ git bisect start
$ git bisect bad HEAD
$ git bisect good v3.8.0
$ git bisect run npm test -- test_payout_rounding_eu
```


Expected: Git binary-searches the range, runs the test at each midpoint, marks each as good or bad, and after roughly 8-10 steps reports the first bad commit. Total wall-clock time depends on test speed; for a 30-second test, the bisect completes in 5-8 minutes.


If a midpoint commit does not build: bisect run will exit with a non-zero code, and Git may interpret that as "bad" or may mark the commit as `skip`. The fix is to detect the build failure explicitly in the bisect command and exit 125 (the special "skip this commit" code):


```
$ git bisect run sh -c 'npm install || exit 125; npm run build || exit 125; npm test -- test_payout_rounding_eu'
```


This skips non-buildable midpoints rather than misclassifying them, and bisect continues with the buildable neighbors. If too many commits in the range are non-buildable, the bisect may return inconclusive; at that point, the deeper fix is to enforce buildability per commit going forward (§3.1's atomic-commit discipline). For the current bisect, you fall back to reading the commits in the unresolved range manually.


**Q7.** Set up your editor and shell so that the atomic-commit and notebook disciplines from this chapter and Chapter 2 are habitual rather than effortful. Describe (a) the keybinding or alias you would add to make `git add -p` one keystroke, (b) the commit-message template you would put in `~/.gitmessage`, (c) the shell alias you would add for `git log --oneline --graph --decorate`.


Hint
Aliases reduce the friction; the friction is what kills the discipline.


**Answer:** Three concrete configurations:


(a) A Git alias for partial staging:


```
$ git config --global alias.ap "add --patch"
# now `git ap file.ts` enters patch mode
```


Or a shell alias:


```
alias ga="git add --patch"
```


(b) A commit-message template at `~/.gitmessage`:


```
# Subject: imperative mood, &#x3C;= 50 chars, no trailing period
#
# Why this change is needed (not what it does; the diff shows that).
# Wrap at 72 chars.
#
# Refs: TICKET-123
```


And enable it:


```
$ git config --global commit.template ~/.gitmessage
```


(c) A pretty log alias:


```
$ git config --global alias.lg "log --oneline --graph --decorate --all"
# now `git lg` shows the graph
```


The point is not the specific commands but the principle: reduce friction on the disciplines you want to be habits. An engineer who has to type 30 characters to do partial staging will not partial-stage; an engineer who types `git ap` will.


### Think Deeper


**Q8.** Argue for and against the position that "in 2026, with AI agents making commits, the atomic-commit discipline is more important than ever." What changes about commits when an agent makes them?


**Discussion:** For the position: agents produce code much faster than humans, so a given session produces more commits in less time; the *volume* of history requiring review and maintenance has gone up, and the per-commit clarity has to compensate. An agent that emits 30 commits in an hour with vague messages produces an unreadable history; an agent that emits 30 atomic commits with clear messages produces a readable one. The discipline is therefore *more* important because the alternative is worse.


Against the position: agents are inconsistent about message quality and atomicity; expecting the discipline to scale to agent output may be unrealistic; perhaps the right approach is to *squash* agent commits into one human-reviewed commit at the end of the session, abandoning atomicity in exchange for a cleaner reviewer experience. In this view, the discipline shifts from "commits as you go" to "commits at session end, after human review."


The synthesis: both views have merit and the right answer depends on the agent's trustworthiness in a given codebase. For a well-tuned agent in a codebase with a strong CLAUDE.md (Chapter 22), atomic agent commits are achievable and the discipline scales. For an unfamiliar agent or a new codebase, squashing at session end and producing one human-curated commit may be safer. Most teams in 2026 land somewhere between: agents commit per atomic change, humans rebase-interactive before pushing, the published history is a curated story even though the working history was agent-driven.


**Q9.** Trace the chain of dependencies between Git craft (this chapter) and the other compounding disciplines named in Chapter 1 (testing, refactoring, naming, code review, ADRs). For each of those disciplines, name one specific way Git craft enables or constrains it.


**Discussion:**


- **Testing**: Bisect requires the test suite to be reliable enough to use as a binary decision oracle. So Git craft *requires* test-suite craft; the two compound together. Chapter 6's mutation testing makes the test suite a sharper decision oracle, which makes bisects faster.
- **Refactoring**: Atomic commits are a refactoring enabler. The Fowler refactorings (Chapter 9) are most safely applied in small, reviewable, revertable steps; the atomic commit is the natural granularity for each step. Without atomic commits, refactoring is risky because the commit-level revert is at the wrong granularity.
- **Naming**: A commit message is itself an act of naming. The discipline of writing imperative, specific, atomic messages exercises the same skill as naming functions and types well. Engineers who write good commit messages also tend to write good function names; the skills correlate strongly.
- **Code review**: A PR with seven atomic commits is seven small reviews; a PR with one giant commit is one large review. The reviewing engineer's mental load (Chapter 15) is dramatically lower with atomic commits; the discipline of Git craft is therefore a gift to the team's reviewing capacity.
- **ADRs**: A well-written commit message that explains *why* a change was made is a micro-ADR (Chapter 17). For decisions too small for a full ADR but too important for an empty commit message, the message is the only persisted explanation. Git craft is therefore the substrate on which lightweight decision documentation lives.


The compounding is multi-directional: Git craft enables the other disciplines, and the other disciplines reward Git craft with their accumulated value. An engineer who invests in all of them simultaneously sees the compound interest in the second year; an engineer who invests in only one sees flat returns.


## Chapter Summary


Local Git craft is the substrate on which most of the rest of this book stands. The atomic-commit discipline (§3.1) is the foundation: every later technique (bisect, review, revert) is more powerful with atomic commits and less powerful without. Rebase and merge are tools for different jobs (§3.2); the dogma against either is wrong. `git bisect` (§3.3) turns hours of debugging into minutes, but only when the commits are atomic and the tests are deterministic; the reflog (§3.4) is the safety net that makes destructive operations recoverable; interactive rebase (§3.5) is the storytelling tool that turns a working draft of commits into a published essay.


In 2026 with AI agents making commits (§3.6), the discipline scales by being specified to the agent in CLAUDE.md / AGENTS.md (Chapter 22) and enforced via human rebase before push. Reading the agent's commit history is itself a Thread C catching tool: small flurries of fixups signal Lies #5 and #6, multi-file consistency-only commits signal Lies #2 and #3.


Chapter 4 takes these local skills to the team level: branching doctrine, Conventional Commits, semantic versioning, feature flags, the agent-PR workflow. The local skills compound when the team adopts them; the team skills compound when the locals are already in place. Reading old code (Chapter 2) becomes easier with good local Git craft because `git blame` and `git log` work; refactoring under test (Chapter 10) becomes safer because bisect can find the regression that the refactor introduced; the disciplines stack. The investment is one of the highest-return investments in this book.


### Three Takeaways


1. **Try `git add -p` as your default for the next sprint.** Stage hunk by hunk rather than `git add .`; commit each conceptual change separately. Painful for one PR, reflexive after three. If it costs more than it saves after a sprint, drop it — but most engineers who try find it sticks.
2. **Configure your shell aliases for the disciplines you want to be habits.** `git ap` for partial staging, `git lg` for the pretty graph, `~/.gitmessage` for the commit-message template. Friction is what kills the habit; aliases remove the friction.
3. **The next time you have a regression of unknown origin, reach for `git bisect run` before reaching for the debugger.** Write the failing test, name the last known-good tag, walk away while Git binary-searches. The answer arrives in minutes; the alternative is hours.

© Socratopia — socratopia.app← PreviousThe Code You'll Maintain — Reading Old Code as the First SkillNext →Team Branching Doctrine•*Try git add -p as your default this sprint — stage hunk by hunk instead of git add . Painful for one PR, reflexive after three. Want to pick a branch in flight and try splitting it together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Team Branching Doctrine


Carmen Ortiz took over engineering management at Currents in early 2025. Currents is a fifty-person data platform engineering organization split across five teams, all running Python with FastAPI and Postgres. She inherited a branching model that her predecessor called "GitHub Flow but with release branches," which is to say it was undefined. Some teams branched off `main`, some off a `dev` branch, some off the last release tag. Hotfixes sometimes shipped through `main`, sometimes through the release branch, sometimes through both. The release on January 14, 2025, included a feature that had not been approved by anyone, because the feature branch had been silently merged into a release branch that no one was monitoring.


Carmen spent her first quarter rewriting the branching doctrine. She landed on trunk-based development with Conventional Commits, semantic versioning, feature flags via LaunchDarkly, and a documented PR review SLA. The transition took six weeks of work distributed across the team, and the immediate result was nothing dramatic. The interesting result emerged over the following year: ship cadence accelerated meaningfully, rollback-triggering incidents fell by a large fraction, and weekend on-call pages became rare rather than routine. (The Currents numbers are illustrative; the *shape* of these gains — they arrive together, on a multi-quarter timescale, after the prerequisites land — is what real teams adopting trunk-based development report.)


This chapter is about how individual Git craft (Chapter 3) scales to team Git craft. The local discipline of atomic commits, bisects, and interactive rebase compounds dramatically when a team adopts shared conventions; without the shared conventions, even excellent individual practice does not compound past the individual.


## 4.1 The three branching models


Three branching models dominate working engineering teams in 2026. They are not all equally good, but they are not all equally bad either. Choosing the right one for your team requires honest assessment.


### Trunk-based development


In trunk-based development, all engineers commit to a single long-lived branch (usually `main`), often multiple times per day, with feature work hidden behind feature flags (§4.4) until ready. Branches, if used at all, are short-lived (less than two days) and small (less than 400 lines). The model assumes a fast, reliable test suite and a culture of small PRs.


Strengths: maximum integration velocity; conflicts are tiny because branches are tiny; CI signals are clear because every commit is on `main`; bisects are clean because the history is roughly linear.


Weaknesses: requires fast CI (every commit triggers a full pipeline) and high test quality; requires feature flags for any work that cannot ship to production immediately; requires a culture of small PRs that some teams find hard to adopt.


This is Carmen's choice for Currents, and it is the choice that produces the fastest mean-time-to-ship in well-run teams.


### GitHub Flow


A simpler model. Branches off `main`; each branch is one feature or fix; PRs are merged into `main` when ready; `main` is always deployable. No release branches, no `dev` branch. Branches can be longer-lived than in trunk-based, but the spirit is similar.


Strengths: simple, well-understood, fits the GitHub UI naturally; lower CI requirements than trunk-based.


Weaknesses: encourages longer branches than trunk-based, with larger conflicts; the model is silent on what to do when a feature is half-done at release time, which leads ad-hoc to feature flags or to long-running branches.


This is the most common model in 2026 and a reasonable default for teams under twenty engineers.


### Git Flow


A more elaborate model. Two long-lived branches (`main` and `develop`); feature branches off `develop`; release branches off `develop` when stabilizing; hotfix branches off `main`. Each merge type has its own ceremony.


Strengths: gives structure to teams shipping versioned releases (e.g. installable software, mobile apps, libraries) where multiple versions are in production simultaneously.


Weaknesses: heavy ceremony for teams that ship continuously; long-running `develop` branch tends to drift from `main`; the model was designed for a world where releases happened every few weeks, not multiple times per day.


In 2026, Git Flow remains appropriate for shipped-versioned products (mobile apps, on-prem software, library releases) but is over-engineered for most SaaS web teams.


### How to choose


The honest decision criteria:


| Property | Trunk-based | GitHub Flow | Git Flow |
|---|---|---|---|
| Best ship cadence | Many times per day | Daily to weekly | Weekly to monthly |
| CI requirement | Fast, reliable | Moderate | Moderate |
| Feature flag use | Pervasive | As needed | Rare |
| Branch lifetime | &#x3C; 2 days | &#x3C; 2 weeks | Weeks to months |
| Team size sweet spot | 5-500 | 1-50 | 5-200 (versioned products) |
| Mental overhead | Low after adoption | Low | High |


If your team ships multiple times per day and has fast CI, prefer trunk-based. If your team ships daily-to-weekly and has moderate CI, prefer GitHub Flow. If your team ships versioned releases of installed software, prefer Git Flow. The pure dogma of any one model applied to all teams is the failure mode; the matching to context is the discipline.


## 4.2 Conventional Commits


Conventional Commits is a specification for commit message format. The format:


```
&#x3C;type>(&#x3C;scope>): &#x3C;description>

[optional body]

[optional footer]
```


Where `&#x3C;type>` is one of a fixed vocabulary (`feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`, `build`, `revert`) and `&#x3C;scope>` is an optional area of the codebase. Examples:


```
feat(auth): add MFA enforcement for admin role
fix(scoring): correct rounding for pre-2021 accounts
refactor(billing): extract RefundCalculator from BillingService
chore(deps): bump tokio to 1.41
```


A breaking change is marked with `!` after the type or with a `BREAKING CHANGE:` footer:


```
feat(api)!: rename /users/me to /users/current

BREAKING CHANGE: clients calling /users/me must update to /users/current
```


### Why it works


Three downstream benefits:


- **Automatic changelog generation.** Tools like `conventional-changelog` produce a release-readable changelog by reading commit messages. The changelog is then accurate by construction; no human writes the wrong thing.
- **Automatic version bumping.** Combined with semantic versioning (§4.3), the commit types determine the next version automatically: a `feat` bumps minor, a `fix` bumps patch, a `BREAKING CHANGE` bumps major.
- **Triage support.** A reviewer or maintenance engineer can `git log --grep=^feat` to find all features, or `git log --grep=^fix` to find all bug fixes. The history becomes queryable.


### What goes wrong


Two failure modes worth naming.


The *tagging dance*: engineers mark trivial changes as `feat` because the tooling rewards features more than fixes, leading to inflated minor-version bumps. Mitigation: agree on what counts as a feature in a team contract; review the type in PR review.


The *scope drift*: scopes start specific (`auth`, `billing`, `scoring`) and end vague (`misc`, `cleanup`, `various`). Mitigation: commit a `commitlint` rule with an enumerated list of allowed scopes, updated when new modules appear.


## 4.3 Semantic versioning


Semantic versioning (semver) is a contract about what version number changes mean:


- **MAJOR** version bumps for incompatible API changes.
- **MINOR** version bumps for backward-compatible new features.
- **PATCH** version bumps for backward-compatible bug fixes.


Combined with Conventional Commits (§4.2), the version bump is mechanical: any commit with `BREAKING CHANGE` bumps major; any `feat` bumps minor; any `fix` bumps patch. Tools like `semantic-release` automate the bump and tag from commit history.


### Where semver is the right contract


Semver is the right contract for: libraries, SDKs, public APIs, CLI tools shipped to users who pin versions. The version number is part of the contract these users rely on.


### Where semver is the wrong contract


Semver is the wrong contract for: continuously deployed SaaS web applications. The current version of the SaaS *is* the version; users do not pin versions; the version number is internal bookkeeping. For these systems, a simpler scheme (date-based, build-number-based, git-sha-based) is usually clearer. Forcing semver on a CD SaaS produces version numbers that bear no relationship to reality and confuses everyone.


The discipline is to know which contract your software is making. For Currents (data platform SaaS), Carmen chose date-based versions for the internal product and semver for the open-source CLI Currents ships. Two contracts, two purposes.


## 4.4 Feature flags as the ship-incomplete-safely doctrine


A feature flag (also called a feature toggle) is a runtime conditional that decides whether a piece of code is active for a given request, user, or environment. Example:


```
if (await flags.isOn('new_scoring_algorithm', { userId })) {
  return newScoringAlgorithm(input);
}
return legacyScoringAlgorithm(input);
```


Both code paths are deployed; only one runs for a given user. Flags are toggled via a service (LaunchDarkly, Statsig, Unleash, Flipt) without redeploying code.


### Definition: Feature Flag


A feature flag is a runtime conditional under external control that allows a code path to be shipped to production in a deactivated state, and activated gradually or selectively after deployment.


In plain language: feature flags decouple *deploying code* from *releasing functionality*. You can deploy half-finished work safely because the half-finished path is off; you can release the finished version to 1% of users, then 10%, then 100%, watching metrics at each step.


### Why this enables trunk-based development


The reason trunk-based development works at high cadence is feature flags. A feature flag lets a long feature (six weeks of work) be merged in many small PRs, each of which lands on `main` deactivated. The feature is *deployed* continuously and *released* exactly once, when the flag is flipped to 100%. The team gets the integration benefits of small PRs (small conflicts, fast review, fast CI) without the release-coordination cost of long branches.


### Choosing a feature flag system


Four serious systems in 2026:


- **LaunchDarkly**: market leader; mature; expensive at scale; rich targeting rules.
- **Statsig**: experimentation-first; A/B testing built in; favored for product teams that run experiments.
- **Unleash**: open-source; self-hostable; favored for teams with strong infrastructure or data-residency requirements.
- **Flipt**: open-source; lightweight; favored for smaller teams or for use in test environments.


The choice depends on team size, budget, and whether experimentation features matter. Carmen chose LaunchDarkly for Currents because the team valued mature targeting rules and integration with their existing analytics pipeline.


### The flag-rot problem


Feature flags accumulate. A flag added for the 2024 redesign is still in the code in 2026, still being evaluated on every request, with the "off" branch dead code. Flag rot is a real form of technical debt (Chapter 19); the mitigation is a documented lifecycle:


1. Flag is added with a `kill_by_date` of, e.g., one quarter from now.
2. When the flag reaches 100% rollout and is stable, an issue is filed to remove it.
3. The removal PR deletes the flag from code, removes it from the flag service, and is reviewed normally.


Without this discipline, a five-year-old codebase has hundreds of dead flags and the code path that anyone reads is interleaved with conditionals that no one understands.


## 4.5 The PR as unit of work


The PR (pull request, or merge request) is the unit at which work is reviewed and merged in 2026 teams. The discipline of treating the PR as the unit shapes what good work looks like.


### Sizing


A PR should be small enough to review carefully in one sitting. The published research converges here: Caitlin Sadowski and colleagues' 2018 paper "Modern Code Review: A Case Study at Google" (ICSE) and SmartBear's *Best Kept Secrets of Peer Code Review* (Cohen, 2006 onward) both put the effectiveness sweet spot in the 200–400 line range of substantive change, excluding tests and generated code. Above 600–800 lines, review quality drops measurably; reviewers approve faster, miss more bugs, and the post-merge defect rate rises. Currents tracked the same pattern internally after Carmen's transition, which is the usual finding when teams measure their own data.


A 1,500-line PR is not one PR; it is three PRs in a trench coat. Split it.


### PR templates


A PR template guides the author to write what reviewers need. A useful template includes:


```
## What
One sentence describing the change.

## Why
What problem does this solve? Link to ticket, ADR, or incident.

## How
Brief overview of the approach. Anything non-obvious about the implementation.

## Testing
What was tested? What was not?

## Risk
What could go wrong? What rollback plan?

## Flag
Behind a feature flag? Which one?
```


A template is not bureaucracy; it is a forcing function for the author to think about reviewer needs before writing the description. Skipping a section is a signal; an empty "Risk" section in a 1,000-line database migration is a red flag.


### Review SLAs


A team that cares about ship velocity needs explicit review SLAs. Carmen's Currents SLA, after her transition:


- **First review response**: 4 business hours during local working hours.
- **Author response to review comments**: 1 business day.
- **Re-review after author response**: 4 business hours.
- **Hard limit**: a PR open for more than 5 business days is escalated to the team lead.


The SLAs are not punitive; they prevent the dead-PR-syndrome where work sits unreviewed for two weeks, the author loses context, and the merge happens carelessly. Currents publishes the SLAs in the team's onboarding doc and tracks aggregate compliance monthly. Carmen's own review comments under this SLA always open with the same shape — a bolded label (`**Blocking**`, `**Suggestion**`, `**Nit**`, `**Praise**`) before any prose, so the author knows the required action from the first character. It is the habit she most asks new hires to adopt; she finds it disciplines her own thinking as much as the author's response.


### Common Misconception


A common misconception is "review SLAs slow me down because they interrupt my own work." The mistake assumes that reviewing is overhead. In a team that ships features through PRs, reviewing *is* the work; an engineer who never reviews is not pulling their share, and an engineer who reviews promptly is enabling the team's velocity. The slowdown perception is real (interrupting deep work to review) but the alternative (PRs piling up) slows the team more in aggregate than the reviewer is slowed individually. The discipline is to batch reviews twice per day rather than reactively; this keeps the SLA without thrashing the reviewer's day.


## 4.6 The agent-commits-PR workflow


In 2026, agent mode (Cursor agent, Claude Code, Devin, v0) is increasingly the implementer; the human is increasingly the reviewer and director. The workflow that emerged in 2025-2026:


1. A human writes a spec, a failing test, or a clear ticket description.
2. The agent works on a branch, makes commits, writes tests, runs the test suite locally.
3. The agent opens a PR with a description matching the team's template.
4. The human reviews the PR, requests changes, or merges.
5. The agent responds to review comments by pushing more commits.
6. The PR merges when the human is satisfied.


This workflow inverts the traditional flow: the human is no longer the author of the code, they are the reviewer and final-decision-maker. The implications are deep:


- **Review skill becomes the bottleneck.** A team that ships ten agent-PRs per engineer per day needs reviewers who can review ten PRs per day without quality degradation. This is harder than it sounds (Chapter 15).
- **Agent identity matters.** The Git author of the agent's commits should be distinct (e.g. a service account named `claude-agent[bot]`) so that `git blame` reveals whether a line was human-authored or agent-authored. This information is valuable during maintenance.
- **The CLAUDE.md / AGENTS.md file becomes load-bearing** (Chapter 22). The agent learns the codebase's conventions from this file; without it, the agent's PRs are full of style inconsistencies (Thread C Lie #3).
- **The agent's commit messages need explicit specification.** Without instruction, the agent defaults to a generic style; with instruction (in the CLAUDE.md), the agent matches Conventional Commits and the team's scope vocabulary.


### Configuring the agent for Currents


Carmen's CLAUDE.md at Currents includes:


```
# Commit conventions
Use Conventional Commits format.
Allowed types: feat, fix, refactor, test, docs, chore, perf, ci.
Allowed scopes: auth, billing, scoring, ingest, api, db, infra.

# PR conventions
Open one PR per atomic change.
Target trunk; do not branch off feature branches.
Use the PR template at .github/pull_request_template.md.
Behind a feature flag if user-visible.

# Testing
Write tests in pytest. Use the existing fixtures in `tests/conftest.py`.
Do not introduce new test frameworks.

# Style
Match the surrounding file. Do not reformat existing code.
```


This file is read at the start of every agent session. The agent's PRs at Currents look like the team's other PRs; without the file, they would not.


## 4.7 A working example: Trellis adopts trunk-based


Trellis adopted trunk-based development in early 2025, after years of GitHub Flow. The transition was the kind of multi-team change that takes a quarter and several incidents to land. The illustrative timeline:


- **Week 1**: Asher and two other staff engineers wrote a proposal. The proposal was a single ADR (Chapter 17) explaining the current pain (long-running branches drifting from `main`, large merge conflicts, slow CI on PR branches) and the proposed change.
- **Week 2-3**: Discussion. The most contentious point: trunk-based requires feature flags, and Trellis had only ad-hoc feature flags. The team agreed to adopt LaunchDarkly as a prerequisite.
- **Week 4-6**: LaunchDarkly integration. A small team built the SDK wrapper and the flag-lifecycle process.
- **Week 7-10**: Migration. Teams converted long-running branches into trunk-based work behind flags. CI was tightened to run on every `main` commit, with a one-hour SLA on green builds. PR sizes shrank intentionally; the team published a target of &#x3C; 400 lines.
- **Week 11-12**: The first incident. A flag misconfiguration deployed a half-finished feature to 100% of users. Post-mortem produced a new rule: flags default to off in production, and rollout requires a two-step approval (Carmen-style review SLA applied to flag changes too).


By Week 16, the model was stable. PR sizes were averaging 250 lines; review turnaround was averaging 6 hours; CI was green on `main` 95% of the time; the on-call burden dropped because incident-causing PRs were smaller and revertable.


The lesson Asher took: the model did not work because it was the right model; it worked because the team committed to the prerequisites (feature flags, fast CI, small PRs) and adjusted when the model surfaced new failure modes. The right model imposed without the prerequisites is worse than the wrong model with the prerequisites.


## 4.8 Exercises


### Concept Check


**Q1.** Your team currently runs Git Flow with weekly releases. You believe trunk-based would be a better fit. Apply §4.1's decision criteria honestly: when would you recommend the change, and when would you recommend staying?


Hint
The decision table in §4.1 lists six properties. Score your team on each.


**Answer:** Recommend trunk-based if: the team's CI is fast (&#x3C; 15 minutes for the full suite) and reliable (green > 95% on `main`), the team is willing to adopt feature flags pervasively (and has a flag service), the team can shrink typical PRs to under 400 lines, and the product is continuously deployed (not versioned-installable).


Recommend staying on Git Flow if: the product is versioned and installable (mobile app, on-prem software, library) where multiple versions are in production simultaneously, the team has weak CI that cannot support trunk's per-commit pipeline pressure, or the team is in a regulatory environment that requires explicit release branches (some financial-services teams).


The pure middle case (a SaaS team shipping weekly with moderate CI and resistance to feature flags) is the best candidate for GitHub Flow rather than either of the extremes. Choosing trunk-based for this team without first investing in CI and flags will produce friction that the team blames on trunk-based when the cause is the missing prerequisites.


**Q2.** Compare Conventional Commits with the alternative of free-form commit messages. What does the team gain and lose?


Hint
§4.2's three downstream benefits and two failure modes.


**Answer:** Gain: queryable history (`git log --grep=^feat`), automatic changelog generation, automatic version bumps via semantic-release, lower cognitive load on what to write (the format prompts the author). Lose: some expressiveness (the format constrains what you write), some flexibility (a commit that is part feat and part fix has to be split or the type chosen approximately), some adoption friction (the team has to learn the vocabulary).


The trade-off is favorable for most teams shipping libraries or products with changelogs. For internal-only services where the changelog is irrelevant, the gain is smaller; the format then is mostly a style choice rather than a functional one. Most 2026 teams adopt the format anyway because it integrates with toolchains and because consistency across teams has value when engineers move between codebases.


**Q3.** A teammate adds a feature flag for a small change and rolls it out to 100% on the same day, then leaves the flag in place "for future use." Why is this a problem? What should the team's flag lifecycle have prevented?


Hint
§4.4's flag-rot problem.


**Answer:** The flag is now dead code: a runtime conditional that always takes the same branch. It adds cost (the flag is evaluated on every request, paying a network or cache lookup) and confusion (the "off" branch is unreachable but still present in the code, where it will mislead future readers). Multiplied across hundreds of such flags over years, the codebase becomes unreadable.


The team's lifecycle should have required: (a) a `kill_by_date` on the flag at creation, (b) an automatic issue filed when the flag reaches stable 100%, (c) a removal PR scheduled within one or two sprints of 100% rollout. The teammate's "for future use" reasoning is exactly the rationalization the lifecycle is designed to prevent: future use is hypothetical, current cost is real, and the right pattern is to remove now and re-add if the future use materializes.


**Q4.** Why is review SLA discipline (§4.5) considered part of the engineering culture rather than a project-management concern?


Hint
Who is responsible for ship velocity in a 2026 engineering team?


**Answer:** In a team where the PR is the unit of work, ship velocity is determined by the rate at which PRs flow through review and merge. If reviews stall, ship velocity drops, regardless of how fast individual engineers write code. Reviewing is therefore part of the production capacity of the team, not a manager-imposed overhead. An engineer who reviews promptly is enabling the team's output; an engineer who reviews never is throttling it.


This is an *engineering* concern because the engineers are the only ones who can review well: they have the domain knowledge, the codebase context, and the technical judgment. A manager can set an SLA but cannot do the reviews. So the discipline must be internalized by engineers as part of their professional craft, not externalized as a metric they comply with. Carmen's SLA at Currents worked because the engineers adopted it as their own; an SLA imposed without that adoption usually does not work.


### Application Problems


**Q5.** Your team is migrating from GitHub Flow to trunk-based development. Write a one-page migration plan listing: (a) prerequisites the team must establish first, (b) the migration steps in order, (c) the metrics you would track to know whether the migration is succeeding.


Hint
§4.7 describes Trellis's actual timeline. Adapt the structure.


**Answer:** A reasonable plan:


**(a) Prerequisites**


1. CI must run in under 15 minutes for the full suite, green on `main` ≥ 95% of the time.
2. A feature flag service must be in place (LaunchDarkly, Statsig, Unleash, or Flipt) with the team trained on its use.
3. A documented flag lifecycle (creation, monitoring, removal) must be agreed.
4. A target PR size must be agreed (e.g. ≤ 400 lines of substantive change).
5. Review SLAs must be documented and accepted.


**(b) Migration steps**


1. Write an ADR explaining the change, the prerequisites met, the expected outcomes.
2. Land the prerequisites: integrate the flag service, tighten CI, train the team.
3. Convert in-progress long branches into trunk-based work behind flags; close the long branches.
4. Set the new norm: all new work is trunk-based from this point.
5. Watch for incidents in the first month; expect at least one flag-related misconfiguration and respond with a process update rather than a model retreat.
6. Hold a retrospective at the three-month mark.


**(c) Metrics**


- PR size distribution (target: median &#x3C; 300 lines, P90 &#x3C; 600 lines).
- PR review turnaround (target: median &#x3C; 4 hours during working hours).
- CI green-on-`main` percentage (target: ≥ 95%).
- Mean time to ship a feature (compare before/after).
- Incident rate (compare before/after; expect a transient bump during migration).
- Flag count and average flag age (watch for rot).


If the metrics are not moving in the right direction by month three, investigate before declaring success.


**Q6.** Write a feature flag lifecycle policy for your team. Specify: how flags are created, who can flip them, how rollout is staged, when flags are cleaned up.


Hint
A policy should make the easy thing the safe thing.


**Answer:** A reasonable policy:


**Creation**: any engineer can create a flag. At creation, the flag must have: a name following the convention `&#x3C;scope>_&#x3C;feature>_&#x3C;verb>` (e.g. `scoring_new_algorithm_enabled`), a description, an owner (engineer or team), a `kill_by_date` no more than two quarters out, and a default value of `false` in all environments except local dev.


**Flipping**: in development environments, any engineer. In staging, any engineer with a notification to the team channel. In production, two-person approval (the owner plus one other engineer) and a notification to the team channel; for flags affecting more than 10% of users, an additional approval from the on-call engineer.


**Staged rollout**: 0% → 1% → 10% → 50% → 100%. At each stage, the owner watches the relevant dashboards for at least one business day before advancing. A failed stage triggers an immediate revert to the previous percentage and a post-mortem before the next attempt.


**Cleanup**: when a flag has been at 100% for two weeks in production, an issue is automatically filed against the owner. The owner has one sprint to land a removal PR. If the deadline passes, the issue escalates to the team lead. A flag that has been at 0% for one month (effectively dead) is also subject to removal.


**Exceptions**: long-lived operational flags (kill switches, region toggles, throttles) are exempt from the cleanup rule but must be tagged as `operational` and reviewed annually.


This policy makes flags useful without letting them rot, and it forces the team to be deliberate about which flags persist.


**Q7.** Configure a CLAUDE.md (or AGENTS.md) file for your codebase that specifies: commit message conventions, PR conventions, testing conventions, and codebase style guidance. Use Carmen's example from §4.6 as the starting structure; adapt to your codebase.


Hint
The file should be specific to your codebase, not generic.


**Answer:** A reasonable structure (adapt as needed):


```
# Project conventions for AI agents

## Commit conventions
Use Conventional Commits.
Allowed types: feat, fix, refactor, test, docs, chore, perf.
Allowed scopes: &#x3C;list from your codebase>.
Subject line ≤ 50 chars. Body wrapped at 72.

## PR conventions
One atomic change per PR. Target main; do not branch off feature branches.
Use the template at .github/pull_request_template.md.
Behind a feature flag if user-visible. Flag name follows `&#x3C;scope>_&#x3C;feature>_&#x3C;verb>`.

## Testing
Framework: &#x3C;pytest / vitest / jest / etc>.
Use the existing fixtures in &#x3C;fixtures path>; do not introduce new test frameworks.
Cover happy path, at least one error path, and at least one boundary case.

## Style
Match the surrounding file. Do not reformat existing code.
Linter: &#x3C;eslint / ruff / etc>. Run before committing.
Imports: &#x3C;grouped by stdlib / local / third-party in that order>.

## Anti-patterns to avoid
- Do not introduce a new HTTP client; the codebase uses &#x3C;existing client>.
- Do not introduce a Singleton; use the existing DI container.
- Do not catch the base Exception type; catch specific exceptions only.

## Where to look first
- Tests are in &#x3C;tests path>.
- Domain models are in &#x3C;models path>.
- Entry points are in &#x3C;entry points path>.
```


The file should be checked in and reviewed when conventions change. The agent reads it at session start; the team reads it in onboarding. It serves both audiences.


### Think Deeper


**Q8.** Argue for and against: "In 2026, all branching models eventually converge to trunk-based development because AI agents make small, fast PRs the dominant workflow." What evidence would settle the debate?


**Discussion:** For: agent-PR mode (§4.6) produces many small PRs at high cadence; trunk-based is the model best suited to this pattern; the other models impose friction (long branches, ceremony) that agents do not respect well; therefore the equilibrium is trunk-based. Evidence: teams adopting agent-PR mode are increasingly converging on trunk-based and feature flags.


Against: branching model choice depends on product type (versioned vs SaaS), regulatory context, and team skill, none of which change because the implementer is an agent. A regulated financial team still needs release branches; a mobile app team still needs version branches. Agents adapt to the team's model; the team's model adapts to the product, not to the implementer. Evidence: many 2026 teams using agents heavily still use Git Flow or GitHub Flow because their product demands it.


The synthesis: agent-PR mode raises the *value* of trunk-based for teams that *can* adopt it, by amplifying the cadence advantage. But it does not eliminate the *constraints* on the teams that cannot. The convergence is real but partial; the dogmatic version of either side is wrong. The settling evidence would be a multi-year longitudinal study of agent-using teams, segmented by product type; in 2026 we have only fragments of such data, and the answer is "trunk-based is gaining share, but not universally."


**Q9.** Trace how the disciplines of Chapter 3 (local Git craft) compose with the disciplines of Chapter 4 (team Git doctrine). Name three specific compositions and one tension.


**Discussion:**


Compositions:


1. **Atomic commits + Conventional Commits**: an atomic commit becomes more useful when the format is conventional, because the type+scope makes the atomic unit queryable. The compounding is multiplicative: atomic-alone is useful, conventional-alone is partially useful, both together are dramatically useful.
2. **Interactive rebase + PR-as-unit-of-work**: interactive rebase before pushing produces a clean PR; the clean PR is reviewable as a unit; the unit reviewable PR enables the SLA discipline. Each step depends on the prior step.
3. **Bisect + trunk-based development**: trunk-based produces a roughly linear history, which makes bisect's binary search trivial. Bisect's value compounds with the history quality; the history quality compounds with the team model. The two together turn debugging from hours to minutes.


Tension:


1. **Interactive rebase + team-shared branches**: the local discipline of rebasing produces a clean history, but if the branch is shared (others have based work on it), rebasing rewrites their context. The tension resolves by convention: in trunk-based with short branches, the rebase happens before push and the conflict does not arise; in longer-branch models, the team needs an explicit policy on when rebase is allowed.


The general lesson: local craft does not automatically scale to team craft; the team's conventions must allow the local craft to apply. A team without explicit branching doctrine produces engineers who individually practice good Git craft but collectively produce a tangled history. Doctrine is the multiplier.


## Chapter Summary


Team Git craft is the multiplier on individual Git craft (Chapter 3). The right branching model (§4.1) depends on product type and team context; trunk-based with feature flags is increasingly the default for SaaS teams shipping continuously, but Git Flow remains right for versioned products and GitHub Flow remains a reasonable default for smaller teams. Conventional Commits (§4.2) makes commit history queryable and enables automatic changelogs and version bumps; semantic versioning (§4.3) is the right contract for libraries and CLIs but not always for SaaS. Feature flags (§4.4) decouple deploying code from releasing functionality, enabling trunk-based to work at high cadence; the lifecycle discipline prevents flag rot. The PR as unit of work (§4.5) is the granularity at which review and merge happen; SLA discipline is part of the team's culture, not a project-management imposition. The agent-PR workflow (§4.6) inverts the traditional flow: humans review, agents implement; the CLAUDE.md / AGENTS.md file is the load-bearing artifact that aligns agent output with team conventions.


The Trellis transition (§4.7) illustrates the multi-quarter shape of a model change; prerequisites first, conversion second, retrospection third. The right model imposed without the prerequisites is worse than the wrong model with the prerequisites.


Part III (Chapters 5-8) takes the next step: testing as discipline. Trunk-based development assumes fast, reliable tests; feature flags assume that both code paths are tested; agent-PR mode assumes that the reviewer can trust the agent's tests. Without test discipline, the team Git doctrine collapses. Chapter 5 opens with the test pyramid honestly assessed: coverage as a metric, snapshot testing's narrow use, and the 2026 reality of AI-generated tests that pass without testing.


### Three Takeaways


1. **Adopt a feature flag lifecycle before adopting trunk-based development.** Flags without a `kill_by_date` and a removal process rot the codebase faster than they speed delivery. Lifecycle first; trunk-based second.
2. **Set a PR-size target for your team and put a soft warning at 600 lines.** Not a hard block. Reviewers and authors both adjust their behavior when the warning is automatic; the post-merge defect rate drops within a quarter.
3. **Treat review SLA compliance as an engineering metric, not a manager metric.** An engineer who reviews promptly is enabling team velocity; one who reviews never is throttling it. Make it part of how the team understands its own performance.

© Socratopia — socratopia.app← PreviousLocal Git CraftNext →The Test Pyramid Honestly + Coverage + Snapshot Testing•*Set a PR-size target for your team — soft warning at 600 lines, not a hard block. Authors and reviewers self-adjust; post-merge defect rate drops within a quarter. Want to pull your team's last three months and see the distribution?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 5: The Test Pyramid Honestly + Coverage + Snapshot Testing


A junior engineer at Helix opens Cursor agent and types: "Add comprehensive tests for the new pricing module." Forty-five seconds later, the agent has written 217 new test cases across three files. The test runner reports 98% line coverage on the pricing module. The PR is opened for review.


Aki Tanaka, the senior reviewer on that PR, reads it for forty minutes. She finds: 89 of the 217 tests are functionally identical to other tests with minor input variations; 41 tests assert the wrong thing (they check that a function was *called* rather than that it produced the *right answer*); 23 tests use mocks for a class that has a real in-memory implementation already available in the codebase; the remaining 64 are roughly correct, of which perhaps 30 add meaningful coverage that was not already provided by the existing 80 tests.


Aki's review comment: "Coverage is now 98%. The number of tests doing real work has roughly doubled, not 3×. Please delete the duplicates, fix the mocks, and keep the 30 that actually test something."


This chapter is about the difference between coverage and confidence. The test pyramid, snapshot testing, and the AI-generated-test problem are all aspects of the same question: which tests genuinely test, and which tests merely pass?


## 5.1 The test pyramid


The test pyramid is a heuristic shape for a project's test suite. It puts many fast tests at the bottom (unit tests), fewer slower tests in the middle (integration tests), and very few slow tests at the top (end-to-end tests). The shape is a pyramid because both speed and brittleness compound across the layers; you want most of your testing where it is fastest and most robust.


### Definition: Test Pyramid


The test pyramid is a heuristic distribution of tests in a project, with roughly 60-70% unit tests, 20-30% integration tests, and 5-10% end-to-end tests. The shape reflects the trade-off between test speed and test coverage of integrated behavior: unit tests are fast but miss integration bugs; end-to-end tests catch integration bugs but are slow and brittle.


In plain language: write many small fast tests for individual functions and classes; write a moderate number of medium-fast tests for important integration paths; write a small number of slow end-to-end tests for the most critical user-facing flows. Do not invert the pyramid.


### Why the shape works


Three operational reasons:


- **CI feedback loop.** A unit test suite that runs in 30 seconds gets run constantly by developers and CI; a unit test suite that runs in 30 minutes gets run rarely. The shape preserves the feedback loop.
- **Failure localization.** When a unit test fails, the bug is in or near the unit. When an end-to-end test fails, the bug could be anywhere in the system. The shape pushes most testing to where failure localization is cheap.
- **Brittleness gradient.** End-to-end tests are brittle to UI changes, timing changes, environment changes; integration tests are brittle to interface changes; unit tests are brittle only to implementation changes. The shape minimizes overall brittleness.


### The inverted pyramid antipattern


A common failure mode is the inverted pyramid: many end-to-end tests, few unit tests. Teams arrive there for understandable reasons (e.g. the product is UI-heavy and feels under-tested without UI tests; the team has Selenium expertise; the unit-testing infrastructure was never built). The result is a slow, flaky CI pipeline; bugs that surface late and far from the cause; and a team that gradually distrusts the test suite. Most teams that consciously assess their pyramid shape and discover an inversion subsequently invest in pushing tests down into the pyramid.


### The hourglass and the diamond


Two variant shapes you may encounter. The *hourglass* has many unit tests, few integration tests, many end-to-end tests. This is what happens when teams skip integration testing because "we have units and e2e, that's enough." The integration layer is often where the real bugs are; the hourglass tends to miss them.


The *diamond* has few unit tests, many integration tests, few end-to-end tests. This is sometimes appropriate for systems whose units are too simple to need testing in isolation (thin wrappers over a database, for example) and whose integration with the database is the interesting behavior. The diamond is a legitimate variant for some systems, but it is not a default.


## 5.2 Coverage as a metric: uses and abuses


Code coverage measures the fraction of code lines (or branches, or paths) executed by the test suite. It is the easiest test metric to compute and the easiest test metric to misuse.


### What coverage tells you


A line uncovered by tests is a line with no protection against regression. If you change that line, no test will catch the resulting bug; you will catch it in production. So uncovered code is a *risk indicator*.


Coverage is informative when it is *low*. A module at 5% coverage almost certainly has untested behavior; investigating which behaviors will likely surface bugs that have been waiting. Coverage works in the negative: it tells you where the gaps are.


### What coverage does not tell you


Coverage does not tell you whether the tests are *good*. A test that executes 100 lines of code but asserts nothing about the result still produces 100 lines of coverage. A test that asserts the wrong thing also produces coverage. A test that calls the function with one input that happens to traverse most of the code also produces coverage, even though the function may fail on every other input.


The classic illustration:


```
def divide(a, b):
    return a / b

def test_divide():
    divide(10, 2)  # no assertion at all
```


This test produces 100% coverage of `divide` and would not catch any bug whatsoever. Coverage tools do not know that the assertion is missing; they only know that the line was executed.


### The 80% trap


A common organizational goal is "80% coverage." The goal sounds reasonable; it produces predictable bad incentives. Engineers who are blocked at 80% coverage will write tests until the metric hits 80%, regardless of the value of those tests. The tests they write at the margin are usually low-value: tests for simple getters, tests with weak assertions, tests for code paths that are already well-covered. Coverage rises; confidence does not.


A more useful framing is *coverage thresholds as ratchets*: a module currently at 60% may not regress below 60% in any PR; PRs that lower coverage must explicitly justify it. The threshold is per-module rather than global, and the goal is monotonic improvement rather than a fixed target. This avoids the 80%-trap incentive while preserving the negative signal.


### Branch coverage versus line coverage


Line coverage counts lines executed. Branch coverage counts decision branches taken. The two diverge whenever a conditional exists:


```
def f(x):
    if x > 0:
        return 'positive'
    return 'non-positive'
```


A test with input `x=5` executes the `if x > 0` line and the `return 'positive'` line; the `return 'non-positive'` line is never executed. Line coverage on this function is 2/3 ≈ 67% (some tools report it as "two executable lines covered"; the exact percentage depends on how the tool counts the `def` line, but the principle is the same: only the lines actually run get credit). Branch coverage is 50% — only the true branch of the conditional was taken; the false branch was not.


Add a second test with input `x=-3` and the false branch runs; line coverage rises to 100% and branch coverage rises to 100%. Notice how line coverage hit 100% while still missing the *boundary* case at `x=0`; this is the gap mutation testing exposes (Chapter 6).


Branch coverage is the slightly more honest metric; it makes "I tested all the branches" measurable. Most CI tooling now reports both. Prefer branch coverage as the primary signal when the codebase has many conditionals.


## 5.3 Snapshot testing's narrow use


Snapshot testing captures the output of a function on a given input and stores it; subsequent runs compare against the stored output and fail if it differs. The convenience is that you do not write assertions; the framework writes them for you by comparison.


### Where snapshots earn their keep


Snapshots are appropriate when:


- The output is large and structurally complex (a full HTML page, a JSON response with 50 fields, a generated AST).
- The intent is to detect *unintended* changes rather than to verify specific correctness.
- The output is deterministic (no timestamps, no random IDs, no environment-dependent values).
- A human will review the snapshot when it changes, treating the diff as the test of intent.


Component rendering tests in React, response payload tests for stable APIs, and parser output tests are the canonical good uses.


### Where snapshots fail


Snapshots are inappropriate when:


- The team approves snapshot changes without reading them. ("Tests fail; run `--update-snapshots`; tests pass; merge.") This is the failure mode; the snapshot then certifies whatever the code does, not whatever the code should do.
- The output is non-deterministic. The team adds filters and normalizations to make snapshots stable; the filters become a parallel test framework that no one understands.
- The output is small and could be asserted directly. A snapshot of `{ status: 200, body: 'ok' }` is less clear than `expect(response.status).toBe(200)`.


### Common Misconception


A common misconception is "snapshots replace assertions." The mistake is treating the snapshot as a test of correctness rather than a test of change. Snapshots tell you the output *changed*; they do not tell you the output is *right*. If you have never read the snapshot and confirmed it represents the desired behavior, the snapshot is testing nothing more than the function's reproducibility, which is usually not the property you wanted to test.


The discipline is: when adding a snapshot, *read* the snapshot before committing it. When a snapshot diff appears in CI, *read* the diff before approving it. The snapshot is a tool for noticing change; you are the tool for evaluating whether the change is right.


## 5.4 The AI-Layer: reviewing AI-generated tests


The opening vignette is a real failure mode of 2026 engineering. AI assistants produce tests in volume; the tests cover code; the coverage metric rises; the suite passes. What is missed is whether the new tests genuinely *test*.


### The Thread C lies in AI-generated tests


AI-generated tests exhibit Thread C lies (Chapter 15) in characteristic patterns:


- **Lie #1 (untested edge cases)**: AI-generated tests cluster around the happy path. A function with a non-trivial input domain (negative numbers, empty strings, unicode, timezone-aware dates) usually has tests only for the cases the AI saw in the function body, not for the cases the function fails to handle. *Catch with mutation testing (Chapter 6) or property-based testing.*
- **Lie #3 (inconsistent style)**: AI-generated tests often use a different assertion library or fixture style from the rest of the codebase. *Catch with CLAUDE.md (Chapter 22) specifying the codebase's test conventions.*
- **Lie #4 (wrong error handling)**: AI-generated tests for error paths often test that an exception is raised, without checking that it is the *right* exception or that it carries the right message. *Catch by reviewing the error-path tests specifically.*
- **The duplicate test**: not strictly a Thread C lie, but a recurring AI failure mode. The AI generates `test_calculate_refund_with_zero_amount` and `test_refund_with_zero` and `test_zero_amount_refund`, all testing approximately the same thing. *Catch by reading the full test file before approving.*


### The assertion-strength heuristic


A useful one-question review filter: *what would the test catch?* For each test, name a bug that the test catches and that would otherwise reach production. If you cannot name such a bug, the test may be a coverage filler.


Examples:


- A test that calls `divide(10, 2)` without assertion: catches *nothing*. Coverage filler.
- A test that calls `divide(10, 2)` and asserts the result is `5`: catches changes to the basic algorithm. Real test.
- A test that calls `divide(10, 0)` and asserts the result is a `ZeroDivisionError`: catches a behavior change in the error path. Real test.
- A test that calls `divide(0.1 + 0.2, 0.3)` and asserts the result is exactly `1.0`: catches *nothing* useful and *introduces* a flaky test, because floating-point math does not produce exactly `1.0`. Anti-test.


The AI-generated suite typically contains a mix of all four. The reviewer's job is to identify which is which and to keep only the second and third categories.


### A workflow for reviewing AI test PRs


Aki's workflow at Helix, applied to the opening vignette:


1. **Run the suite locally; confirm it passes.** Quick sanity check.
2. **Read the diff with the AI-Layer questions in mind.** For each new test: what does it catch? Is the assertion strong? Does it duplicate another?
3. **Run mutation testing (Chapter 6) on the changed module.** The mutation score tells you whether the tests genuinely test or merely cover. If the mutation score is low compared to coverage, the tests are weak.
4. **Comment with specific deletions and replacements.** Not "these are weak"; rather "delete tests A, B, C (duplicates of D), strengthen E and F, keep the rest."
5. **Re-request review after the author addresses the comments.**


The workflow scales because steps 3 and 4 are the slow ones; once you have mutation-score data, the comment is mechanical. Without mutation testing, the review is judgment-based and depends entirely on the reviewer's skill.


## 5.5 Building a useful unit test layer


The unit-test layer is the largest by count, and the easiest to get wrong by writing tests that do not test. Several disciplines compound:


### The arrange-act-assert structure


A unit test has three sections:


```
def test_calculate_refund_partial():
    # Arrange: set up the inputs and state
    order = make_order(total=100, currency='USD')
    refund_request = RefundRequest(amount=30)

    # Act: invoke the function under test
    result = calculate_refund(order, refund_request)

    # Assert: verify the result
    assert result.amount == 30
    assert result.currency == 'USD'
    assert result.status == RefundStatus.PARTIAL
```


The structure makes the test readable: the reader can see at a glance what is being tested, what inputs, and what outputs. A test that mixes arrange and act, or that does multiple acts, is hard to read and hard to debug when it fails.


### One assertion per concept, not one assertion per test


A test should verify one *concept*, which may require multiple assertions. The `test_calculate_refund_partial` example above has three assertions, all verifying aspects of the same concept (the refund result). This is fine. A test that asserts ten unrelated things is testing too many concepts and should be split.


### Naming tests by behavior, not by function


A test name should describe the behavior being tested, not just the function being called:


- Bad: `test_calculate_refund_1`, `test_calculate_refund_2`, etc.
- Better: `test_calculate_refund_partial`, `test_calculate_refund_full`.
- Best: `test_partial_refund_returns_correct_amount_and_partial_status`.


The longer name is more useful when the test fails in CI: the failure message includes the name, and a descriptive name tells you what was tested without opening the file.


### Common Misconception (revisited)


A second misconception worth surfacing: "unit tests should test only single functions, not multiple-function flows." The strict view of unit testing (each test exercises one function with all dependencies mocked) often produces brittle tests with weak coverage of real behavior. A pragmatic unit test exercises a small *behavior*, which may involve calling several internal functions; the unit boundary is the public API of the module, not the function. This is sometimes called "sociable" unit testing as opposed to "solitary" unit testing; both have their place; the sociable variant is usually more valuable in practice.


## 5.6 The integration test layer


Integration tests verify that pieces work together. They are slower than unit tests but catch the bugs that unit tests miss: wrong interface assumptions, mismatched data formats, ordering bugs, transaction bugs.


The discipline for integration tests:


- **Use real implementations where feasible.** An in-memory database (sqlite, Postgres-in-Docker, redis-memory-server) is far closer to production than a mock. Chapter 7 develops this further.
- **Isolate state between tests.** Each test must start from a known state; tests that share mutable state are a source of flakiness.
- **Choose targets carefully.** Integration tests are expensive; not every internal interface needs one. Focus on interfaces where the unit tests cannot catch realistic bugs (database queries, HTTP calls, message queue interactions).
- **Keep them under a budget.** A 30-minute integration test suite is hard to run on every commit; a 5-minute suite is feasible. The budget forces prioritization.


## 5.7 The end-to-end test layer


End-to-end tests verify that the system as a whole behaves correctly from the outside: a real HTTP request hits a real (test) server, exercises the real (test) database, and returns the expected response. Or a real browser drives a real (test) UI through a real (test) flow.


These tests are slow, flaky, and irreplaceable for the few critical paths. The discipline is *severity-based*: identify the half-dozen flows that absolutely must work (login, checkout, the core data ingest pipeline, the primary user dashboard), end-to-end-test them, and stop. Do not end-to-end test every feature; the cost is not worth it.


### Flakiness as a category


End-to-end tests are the major source of flaky tests. Flakiness has three causes worth distinguishing:


- **Real flakiness in the system under test.** A race condition in production code that surfaces in some test runs. Fix the race; the test will stop flaking.
- **Test-environment flakiness.** Network timing, container startup ordering, browser rendering delays. Mitigate by retry-on-failure, but retries hide real flakiness; budget the retries.
- **Test brittleness.** The test depends on details that change incidentally (UI text, exact timing, internal IDs). Rewrite the test to depend on stable invariants only.


A flaky-test policy: a test that flakes more than three times in a week is automatically marked skipped and assigned to its author for investigation within one sprint. This avoids the "everyone retries until it passes" failure mode where the test signal is lost.


## 5.8 Working example: pyramid for a fictional service


Imagine a Helix subsystem: an HTTP API exposing pricing computations. The API has three endpoints, each invoking the same `PricingService`, which depends on a `RuleEngine` and a `CustomerRepository`.


A defensible pyramid for this subsystem:


| Layer | Approximate count | What is tested |
|---|---|---|
| Unit | 80 tests | `PricingService` methods, `RuleEngine` methods, individual helper functions, error paths |
| Integration | 20 tests | `PricingService` with real `CustomerRepository` (in-memory DB); rule evaluation against real rule files |
| E2E | 5 tests | HTTP request to each endpoint; the critical happy path of the most important rule combinations |


Total: 105 tests. Unit tests run in 10 seconds; integration in 60 seconds; E2E in 3 minutes. Full suite under 4 minutes.


If the team adopts AI-assisted test generation and the suite grows to 400 tests over six months, the right response is not celebration. The right response is mutation testing (Chapter 6) to find which of the 295 new tests actually improve the mutation score; the others are duplicates or coverage filler and should be deleted.


## 5.9 Exercises


### Concept Check


**Q1.** A team reports their test suite has 95% line coverage. You join the team and want to know whether the suite is actually good. What do you ask, and what do you measure?


Hint
Coverage is the input; assertion strength is the output.


**Answer:** Ask: (a) what is the branch coverage, not just line coverage? (b) when was the last time a real bug surfaced in production that the suite missed? (c) what is the mutation score on the most critical module? Measure: (a) run a mutation testing tool (Chapter 6) on a representative module; if the mutation score is dramatically below the coverage number (e.g. coverage 95%, mutation kill 40%), the tests are coverage filler; (b) inspect a random sample of recent tests for the assertion-strength heuristic from §5.4 (what would this test catch?); (c) look at the test file structure: are they arrange-act-assert? Are the names descriptive? Are there obvious duplicates?


A 95% coverage suite that has all of (a) high mutation score, (b) recent production incidents fixed by adding tests, (c) clean test code, is a good suite. A 95% coverage suite that fails any of these is suspect.


**Q2.** When is snapshot testing appropriate, and when is it the wrong tool?


Hint
§5.3's four where-it-earns conditions and three failure modes.


**Answer:** Appropriate when the output is large, structurally complex, deterministic, and there is a culture of reading snapshot diffs before approving them. Examples: React component rendering, parser output, stable API response payloads.


Wrong tool when: outputs are small (assert directly), outputs are non-deterministic (the team adds filters that become unmaintainable), or the team approves snapshot updates without reading them (the snapshot then certifies whatever happens, defeating its purpose).


The deep test: imagine a teammate's PR changes a snapshot. Will the team read the diff and notice if the change was wrong? If yes, snapshots are working. If no, snapshots are pure ritual; remove them and write real assertions.


**Q3.** Explain the inverted-pyramid antipattern. Why does it usually arise, and what should the team do about it?


Hint
§5.1's discussion of why teams arrive at the inversion.


**Answer:** The inverted pyramid (many E2E tests, few unit tests) arises because: (a) the product feels "real" only when E2E tested, (b) the team has expertise in E2E tooling (Selenium, Cypress) but not in unit-testing the underlying code, (c) unit-testing infrastructure was never built or is hard to use. The consequence is a slow CI pipeline, flaky tests, and bugs that surface far from the cause.


The team should: (a) inventory current tests, classifying each as U/I/E2E, (b) identify the categories that are most over-represented at the top, (c) for each E2E test, ask whether the bug it catches could be caught by an integration or unit test instead; if yes, write the lower-pyramid version and consider removing the E2E test, (d) invest in unit-testing infrastructure (fixtures, factories, fast DB) so that new tests default to the bottom of the pyramid.


The transition typically takes a quarter. The metric to watch is the count and percentage at each layer; the goal is monotonic shift toward the pyramid shape.


**Q4.** What is the assertion-strength heuristic (§5.4), and how does it complement coverage metrics?


Hint
The heuristic asks one question per test.


**Answer:** The heuristic: for each test, ask "what bug would this catch that would otherwise reach production?" If you cannot name a specific bug, the test may be a coverage filler.


It complements coverage because coverage measures line execution while the heuristic measures assertion value. A test that executes lines but asserts nothing strong scores well on coverage and badly on the heuristic. The heuristic is qualitative (per-test judgment), so it does not scale to "I will measure my entire 1,000-test suite this way"; instead, sample a representative subset and gauge the suite's overall character.


The combined picture: coverage tells you where the tests *are*; the heuristic tells you whether the tests are *worth being there*. Both are necessary; neither is sufficient.


### Application Problems


**Q5.** Take a function in your codebase and write three tests for it using the assertion-strength heuristic: the first deliberately weak (coverage filler), the second moderately strong, the third strong. Explain what bug each catches.


Hint
The progression is from "executes the line" to "verifies specific output" to "verifies behavior across an input range."


**Answer:** Suppose the function is `def round_to_cents(amount: Decimal) -> Decimal: return amount.quantize(Decimal('0.01'))`.


Weak test (catches nothing): `round_to_cents(Decimal('1.234'))` with no assertion. Coverage rises; bugs are undetected.


Moderate test (catches algorithmic regression): `assert round_to_cents(Decimal('1.234')) == Decimal('1.23')`. Catches a change from rounding to truncation. Misses banker's-rounding subtleties.


Strong test (catches realistic bug class): a parameterized test with cases `(1.234, 1.23), (1.235, 1.24), (1.245, 1.24), (1.255, 1.26), (-1.235, -1.24)`. Catches algorithmic regression, catches the banker's-rounding vs always-round-up distinction at boundaries, catches sign-handling bugs. The cases are chosen by knowing what realistic bugs look like in rounding code; this is craft.


The progression illustrates that the strong test is not necessarily longer; it is more *targeted*. The cases were chosen to discriminate among plausible implementations.


**Q6.** Audit your team's last sprint of PRs. For each PR that added tests, count: (a) total new tests, (b) tests that are clear duplicates of existing tests, (c) tests with assertion strength below moderate. Report the ratios. If the ratios are concerning, what is the team's next action?


Hint
This is the §5.4 workflow applied retrospectively to a real sample.


**Answer:** This is an open exercise; the answer depends on the codebase. A common finding pattern: 10-30% of AI-generated tests are duplicates or near-duplicates; 20-40% are weak in assertion strength. If the ratios are this high, the team's next actions: (a) introduce mutation testing in the next sprint to get a quantitative measure, (b) update CLAUDE.md / AGENTS.md to specify the team's test-writing conventions (no duplicates; strong assertions; arrange-act-assert structure), (c) in code review, explicitly call out duplicate and weak tests, (d) consider a soft cap on PR test count to discourage volume-over-quality.


The trend over time, not the snapshot, is the metric: are the ratios improving as the team adopts the disciplines? If yes, hold the course. If not, the next intervention is a team-wide pairing session where engineers review each other's recent AI-assisted test PRs and discuss what was kept and discarded; this builds shared judgment.


**Q7.** Pick an existing test suite and assess its pyramid shape. Count tests at each layer (U/I/E2E). Compare to the 60/30/10 target. If your suite is shaped differently, hypothesize a path to the target over the next quarter.


Hint
Path-finding involves identifying tests at the top of the pyramid that could be replaced by tests at the bottom.


**Answer:** This is an open exercise. A typical SaaS team might find 40% U, 30% I, 30% E2E (top-heavy). A path to 60/30/10 over a quarter:


- **Weeks 1-2**: Inventory. Classify every test. Identify the most expensive E2E tests by CI time. For each, ask whether the same bug could be caught by an integration or unit test.
- **Weeks 3-6**: For each replaceable E2E test, write the lower-pyramid replacement, verify it catches the same bug class, then remove the E2E test. Aim for 10-15 such replacements.
- **Weeks 7-10**: Invest in unit-test infrastructure: faster fixtures, better factories, an in-memory DB for the integration tests. New tests default to the bottom of the pyramid because the bottom is now ergonomic.
- **Weeks 11-12**: Reassess shape; should be 50/35/15. Continue toward 60/30/10 in the next quarter.


The path is incremental; do not attempt to flip the whole suite in one PR. The CI time, the flaky-test rate, and the test count at each layer are the metrics to track.


### Think Deeper


**Q8.** Argue both sides: (a) "In 2026, the right response to AI-generated tests is to *delete* most of them and rely on mutation-tested manually-written tests." (b) "In 2026, the right response is to *accept* the volume and develop the tooling to filter weak tests automatically."


**Discussion:** Pro-delete: AI-generated tests are mostly noise; they pollute the suite, slow CI, and obscure the real test coverage; a small suite of strong tests is better than a large suite of weak ones; deleting is a one-time investment that pays off forever.


Pro-accept: deleting is a losing battle (the AI generates faster than humans can delete); the right investment is filtering tooling (mutation testing, duplication detection, assertion-strength heuristics implemented as linters); accept the volume and triage automatically.


The synthesis: both moves happen in tandem. In the short term, delete the obvious junk (duplicates, no-assertion tests) when you find them. In the longer term, invest in mutation testing as the filter; the mutation score becomes the test-of-tests, and the AI-generated tests that improve the mutation score earn their place while the ones that do not are deletion candidates. The 2026-honest position is that the *test suite itself* needs a maintenance discipline analogous to the production code's maintenance discipline; without it, the suite rots in fast-forward.


**Q9.** The chapter argues for the test pyramid as a default shape. Are there codebases for which the pyramid is the wrong default? Describe one such codebase and the shape that would be better for it.


**Discussion:** A few examples of pyramid-exceptions:


- **Thin wrappers over a database.** A system whose business logic is mostly "store this, retrieve that" has few independent units worth testing in isolation; the interesting behavior is at the integration layer. A diamond shape (few units, many integrations, few E2E) is appropriate.
- **Pure-function libraries.** A library of mathematical functions has very few integrations and no E2E; an extreme pyramid (95% units, 5% integration if any) is appropriate.
- **UI-heavy applications.** A product whose value is visual presentation may need a fatter top to verify that the visual output is correct; the top is not necessarily 30%, but it is larger than 10%. Modern visual regression tooling (Chromatic, Percy) blurs the line between snapshot tests and E2E tests; the team may choose to count visual regression separately rather than as E2E.
- **Embedded systems.** A system whose behavior depends on hardware timing may have very few unit tests in the traditional sense and many integration tests on real or simulated hardware; the pyramid becomes lopsided in a direction the canonical shape does not predict.


The general rule: the pyramid is a heuristic, not a law. The principle behind the pyramid (fast feedback, local failures, low brittleness) is the law; the shape is what most codebases produce when the law is applied. When the law produces a different shape, the law wins, not the shape.


## Chapter Summary


The test pyramid (§5.1) is the default shape: many unit tests, fewer integration tests, very few end-to-end tests. The shape preserves CI feedback speed, localizes failures, and minimizes brittleness. Inversions are common and worth correcting; variant shapes (diamond, hourglass) are sometimes appropriate but should be deliberate.


Coverage (§5.2) is a negative signal: it tells you where you are not tested. It does not tell you whether the tests are good. The 80% trap incentivizes coverage filler; the ratchet alternative (do not regress per module) is healthier. Branch coverage is more honest than line coverage.


Snapshot testing (§5.3) is appropriate for large structured deterministic outputs where the team reads the diff. It is the wrong tool when the team approves changes without reading them; the snapshot then certifies whatever happens.


AI-generated tests (§5.4) exhibit characteristic Thread C lies: happy-path bias, inconsistent style, weak error-path assertions, and duplicates. The reviewer's job is to apply the assertion-strength heuristic and to filter mercilessly; mutation testing (Chapter 6) provides the quantitative complement.


The unit (§5.5), integration (§5.6), and end-to-end (§5.7) layers each have their disciplines. Arrange-act-assert, descriptive names, sociable units, in-memory implementations, severity-based E2E selection, and a flaky-test policy together produce a suite that catches bugs without slowing the team.


Chapter 6 deepens the test discipline with property-based and mutation testing: the techniques that turn a test suite into a sharp instrument rather than a coverage-driven artifact. Together with this chapter, they form the test foundation that the rest of the book (refactoring under test, code review of test PRs, debt management around the test suite) builds on.


### Three Takeaways


1. **When you review a test (yours or the agent's), try to name a specific bug it would catch.** If you cannot name one, that test is probably coverage filler. Delete or strengthen. You will not apply this to every test mechanically, but using it as a default review prompt sharpens the suite over time.
2. **Replace your team's "80% coverage target" with per-module ratchet thresholds.** Whatever each module is at today is the new floor; PRs cannot regress it without explicit justification. The 80%-trap incentive disappears; monotonic improvement begins.
3. **Inventory your test pyramid this sprint.** Count unit / integration / E2E. If the shape is inverted or hourglass, the next quarter has a concrete project: push tests down into the pyramid layer by layer.

© Socratopia — socratopia.app← PreviousTeam Branching DoctrineNext →Property-Based and Mutation Testing•*Inventory your test pyramid this sprint — count unit, integration, E2E. If the shape's inverted or hourglass, next quarter has a concrete project: push tests down a layer at a time.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: Property-Based and Mutation Testing


A parser for ISO 8601 date strings had 94% line coverage at Helix. The team trusted it. The 124 unit tests covered every documented format. Then a customer's data pipeline began failing in production on dates like `2024-02-29T23:59:60Z` (leap second, leap year). The bug had been in the parser for seven months. The 124 tests had all the formats the engineer who wrote them had thought of; the leap-second case was not among them.


Aki ran a mutation testing tool over the parser the following week. The mutation score: 41%. Coverage was 94%; mutation kill was 41%. The gap was the bug-class space: tests covered the lines but did not catch many of the small changes that would alter semantics. Aki added property-based tests using Hypothesis: for any valid datetime, the parsed-then-reformatted string round-trips; for any non-datetime string, parsing raises a specific exception. Within a day, the test suite generated and tested thousands of inputs; it found the leap-second case, found a leap-year case that Aki had not considered, and found a timezone-offset case that broke on a half-hour offset (India, Iran).


The mutation score after the additions: 87%. The defect rate on the parser in the following quarter: zero.


This chapter is about the two disciplines that turn a passing test suite into a *sharp* test suite: property-based testing, which generates inputs your team would not have thought to write, and mutation testing, which measures whether the suite genuinely tests rather than merely covers.


## 6.1 Property-based testing: the idea


Traditional unit testing is example-based. You pick specific inputs, predict the outputs, and assert. The coverage of your test is the coverage of your imagination: cases you think of are tested; cases you do not think of are not. A leap second is hard to think of until your parser breaks on it.


Property-based testing inverts the structure. You state a *property* the function should satisfy for all inputs in a class, and the framework generates many such inputs to try to falsify the property. If the framework finds an input for which the property fails, you have a bug (and an automated regression test for it).


### Definition: Property


A property is a logical statement about a function's behavior that must hold for all inputs in some class. Typical property forms include: round-trip identities (`parse(serialize(x)) == x`), idempotence (`f(f(x)) == f(x)`), commutativity (`f(a, b) == f(b, a)`), and invariants (`for all x, |f(x)| ≤ |x|`).


In plain language: properties are claims you can make about the *shape* of a function's behavior, independent of any specific input. They are usually weaker than full specifications but stronger than example-based tests in coverage of the input domain.


### Example: a JSON serializer


Consider a JSON serializer with a parser. An example-based test:


```
def test_serialize_then_parse_object():
    data = {'name': 'Alice', 'age': 30}
    assert parse(serialize(data)) == data
```


This test verifies the round-trip for one specific input. A property-based version:


```
from hypothesis import given
from hypothesis import strategies as st

json_value = st.recursive(
    st.none() | st.booleans() | st.integers() | st.floats(allow_nan=False) | st.text(),
    lambda children: st.lists(children) | st.dictionaries(st.text(), children),
    max_leaves=50,
)

@given(json_value)
def test_serialize_then_parse_roundtrips(data):
    assert parse(serialize(data)) == data
```


The framework now generates hundreds of JSON values: scalars, lists, nested objects, mixed types. For each, it confirms the round-trip property. If the property fails for some input, the framework reports the failing input and also *shrinks* it: it finds the smallest input that still falsifies the property, so the bug report is minimal and actionable.


### Why this matters in 2026


LLMs writing tests cluster around the happy path (Thread C Lie #1). Property-based tests are exactly the technique that fills the gap. An LLM that writes 50 example-based tests covers 50 specific inputs; a property-based test of the same function covers thousands. The two techniques are complementary: the LLM produces the happy-path coverage, the property-based tests produce the edge-case coverage.


The 2026 best practice is to ask an LLM to add a property-based test alongside its example-based tests, with the prompt: *"Add a property-based test using Hypothesis. The property is the round-trip identity: for any datetime, parsing the serialized form returns the original."* Most current LLMs handle this well; the failure mode is usually weak property statements that the LLM accepts as correct without verifying.


## 6.2 Choosing properties


The hardest part of property-based testing is picking the property. The property must be:


- **True**: a property that is false catches no bugs, it generates false positives.
- **Strong**: a property that is trivially true (e.g. "the function returns a value") catches no bugs.
- **Independent of the input**: properties that hard-code specific input values are just example-based tests in disguise.


### Property families


Common families, each useful in different contexts:


- **Round-trip / inverse functions**: `parse(serialize(x)) == x`. Useful for any encoder/decoder pair.
- **Idempotence**: `f(f(x)) == f(x)`. Useful for normalizers, formatters, deduplicators.
- **Commutativity**: `f(a, b) == f(b, a)`. Useful for sets, multisets, set operations.
- **Associativity**: `f(f(a, b), c) == f(a, f(b, c))`. Useful for monoids: string concatenation, list merging, addition.
- **Identity element**: `f(x, id) == x`. Useful for monoid identities (empty string, empty list, zero).
- **Invariants**: structural properties preserved by the function. E.g. "the output list is a permutation of the input list" for sort; "the total amount is preserved" for refund redistribution.
- **Oracle**: a slow but obviously-correct reference implementation. Property: the fast implementation agrees with the oracle on all inputs.


### The oracle technique in detail


The oracle technique deserves its own treatment because it is unreasonably effective. Suppose you are optimizing a slow function `slow_f` into a fast one `fast_f`. The property is:


```
@given(input_strategy)
def test_fast_matches_slow(x):
    assert fast_f(x) == slow_f(x)
```


The slow function is your reference. The framework generates inputs and confirms that the fast version agrees. When the fast version diverges, you have a bug in the optimization. This is a near-perfect test setup: you do not need to know what the right answer is, you only need to trust the slow version.


Aki used the oracle technique at Helix to validate a Rust-rewritten parser against the original Python parser: thousands of generated inputs, every disagreement was a bug, every agreement was a test pass. The Rust version shipped with confidence after a week of property-based testing that would have taken months of example-based testing to approximate.


### Common Misconception


A common misconception is "property-based testing replaces example-based testing." The mistake is that property-based tests, while broad, lack the readability and intent-as-documentation of example-based tests. A reader of the test file should be able to learn the function's intended behavior from the examples; the properties confirm the breadth.


The discipline is to keep *both*: example-based tests for the documented behaviors and the canonical edge cases, plus property-based tests for the breadth. A test file with only properties is hard to read; a test file with only examples misses edge cases. Both is the answer.


## 6.3 Property-based testing in practice: the tools


Three serious tools dominate in 2026:


- **Hypothesis (Python)**: mature; rich strategies library; excellent shrinking; standard choice for Python codebases.
- **fast-check (JavaScript/TypeScript)**: TypeScript-first; integrates with Jest, Vitest, and most JS test runners.
- **Proptest (Rust)**: idiomatic Rust; macro-based property declaration.


Other notable tools: ScalaCheck (Scala), QuickCheck (Haskell, the original), jqwik (Java/Kotlin), Hedgehog (alternative for Haskell and Rust).


### Strategies and generators


Each tool has a *strategy* or *generator* abstraction: a recipe for producing values of a given type. Built-in strategies cover primitives (integers, floats, strings, booleans), collections (lists, sets, dictionaries), and recursive structures. The user composes strategies to build domain-specific generators:


```
# A customer for the Helix pricing engine
customer_strategy = st.builds(
    Customer,
    id=st.uuids(),
    region=st.sampled_from(['US', 'EU', 'APAC']),
    tier=st.sampled_from(['free', 'pro', 'enterprise']),
    is_grandfathered=st.booleans(),
    seat_count=st.integers(min_value=1, max_value=10000),
)
```


A property test now generates realistic Customer values. The customer-strategy investment pays off across many property tests; it is essentially a domain-specific input generator.


### Shrinking


When a property fails, the tool *shrinks* the failing input toward a minimal failing example. The shrinker tries removing list elements, halving numbers, simplifying strings; each simplified input is retested, and the simpler input replaces the original if it still fails. The final report is the smallest input that exhibits the bug.


Shrinking is what makes property-based testing usable. A property failure on a randomly generated 200-character string with mixed unicode is hard to debug; the same failure shrunk to a 3-character string is trivial.


## 6.4 Mutation testing: the idea


Mutation testing answers the question *coverage cannot answer*: do the tests actually test, or do they merely execute?


The technique: the mutation tester mechanically alters the production code in small ways (changing `&#x3C;` to `&#x3C;=`, removing a return statement, replacing a constant), producing many *mutants* of the codebase. For each mutant, the test suite is run. If the suite fails (catches the mutant), the mutant is *killed*. If the suite passes (does not catch the mutant), the mutant *survives*. The mutation score is the percentage of mutants killed.


### Definition: Mutation Score


The mutation score is the fraction of generated mutants that the test suite kills. A mutation score of 80% means 80% of mechanical alterations to the production code are detected by the tests; 20% are not, meaning those alterations could ship without failing any test.


In plain language: mutation testing simulates bugs and asks whether the tests would catch them. A high coverage with a low mutation score means the tests execute the lines but do not check the lines; the suite is coverage filler.


### A worked example


```
def is_eligible(age, has_consent):
    return age >= 18 and has_consent
```


Suppose the test suite contains:


```
def test_eligible_adult_with_consent():
    assert is_eligible(25, True) == True

def test_ineligible_minor():
    assert is_eligible(15, True) == False
```


Coverage: 100%. Mutation testing introduces mutants:


| Mutant | Mutation | Test result | Killed? |
|---|---|---|---|
| M1 | `age >= 18` → `age > 18` | test_eligible_adult passes (25 > 18 is True); test_ineligible_minor passes (15 > 18 is False). Suite passes. | **Survived** |
| M2 | `age >= 18` → `age &#x3C;= 18` | test_eligible_adult fails (25 &#x3C;= 18 is False, function returns False). Suite fails. | Killed |
| M3 | `and` → `or` | test_eligible_adult passes (25>=18 or True is True); test_ineligible_minor passes (15>=18 or True; wait this is True actually). Need to check: 15>=18 is False, True is True, False or True is True. So function returns True for (15, True). test_ineligible_minor expects False. So test fails. Suite fails. | Killed |
| M4 | `return age >= 18 and has_consent` → `return True` | test_ineligible_minor fails (returns True for (15, True)). Suite fails. | Killed |


The interesting result is M1. Both tests pass because neither tests the boundary at age 18 exactly. M1 survives. The mutation score is 3/4 = 75%; the test suite has a gap at the boundary. The fix: add a test `assert is_eligible(18, True) == True`.


This is the core insight. Mutation testing finds the gaps that coverage does not.


## 6.5 Mutation testing in practice: the tools


Three serious tools:


- **Stryker** (JS, TS, C#, Scala): the most polished cross-language tool; rich reports.
- **mutmut** (Python): lightweight; produces actionable diffs of surviving mutants.
- **PIT** (Java/Kotlin): mature; the standard in JVM ecosystems.


Other relevant tools: cargo-mutants (Rust), Pitest variants, infection (PHP), and several language-specific tools.


### The cost question


Mutation testing is expensive. Each mutant requires running the test suite once; a module with 200 mutants requires 200 test-suite runs. For a fast suite (under a minute), this is feasible nightly. For a slow suite (10+ minutes), full-codebase mutation testing is infeasible without sampling.


The practical compromises:


- **Run on changed files only.** Per PR, mutate only the files the PR changes; mutation-test the relevant subset. This is the default for Stryker's incremental mode.
- **Run on critical modules only.** Identify the modules where bugs are expensive (billing, auth, scoring) and mutation-test those; let the rest skate on coverage.
- **Run nightly or weekly.** Schedule full mutation testing as a slow signal; review surviving mutants as a sprint task.


A team that adopts mutation testing gradually usually starts with one critical module, gets the score to a target (e.g. 80%), and expands. Trying to mutation-test the whole codebase on day one is the failure mode; the cost is overwhelming and the team abandons the technique.


## 6.6 What surviving mutants tell you


Each surviving mutant is a piece of intelligence. Reading the surviving mutants is the discipline that turns mutation testing from a metric into a learning tool.


### Categories of surviving mutants


- **Boundary gaps**: tests miss the boundary case (the canonical M1 above). Fix: add boundary tests.
- **Weak assertions**: tests call the function but assert something too loose. Fix: strengthen the assertion.
- **Untested branches**: a branch is executed (so coverage is high) but its specific behavior is not checked. Fix: add tests targeting the branch.
- **Equivalent mutants**: the mutation produces semantically identical code that no test could distinguish. Fix: none; mark the mutant as equivalent (manual review). Most tools support this annotation.
- **Untestable code**: the mutated line is dead, defensive, or otherwise impossible to exercise. Fix: remove the dead code, or document that the line is intentionally defensive.


The third category is the most common and the most valuable. A test suite with many surviving mutants in this category has been working hard to cover lines without checking semantics; mutation testing exposes the gap and tells you exactly which lines need stronger tests.


### The AI-Layer: mutation testing as the truth oracle for AI-generated tests


In Chapter 5, the assertion-strength heuristic was qualitative. Mutation testing makes it quantitative. The workflow:


1. The AI generates tests, raises coverage from 60% to 95%.
2. Run mutation testing before and after. If the score goes from 50% to 75%, the new tests added real test power. If the score goes from 50% to 52%, the new tests are coverage filler.
3. The diff between the scores is the *value added by the AI-generated tests*; the gap to 100% is the remaining hole.


This is the technique that lets a team accept high-volume AI-generated test output without losing test quality. The mutation score is the metric; the surviving mutants are the targets for human attention.


## 6.7 Combining property-based and mutation testing


The two techniques compound. Mutation testing tells you where the suite is weak; property-based testing fills the gap.


The combined workflow:


1. Run mutation testing on a module. Identify surviving mutants.
2. For each survivor, ask: would a property-based test catch this? If the survivor is a boundary issue or an algebraic-law violation, the answer is often yes.
3. Add the property-based test. Re-run mutation testing. The previously-surviving mutant should now be killed.
4. For survivors that property tests cannot catch (semantically equivalent mutants, untestable defensive code), document explicitly.


The combination raises the suite's mutation score sharply while adding fewer tests than a brute-force example-based approach would require. A property-based test that kills five mutants is worth five example-based tests, in less code.


## 6.8 A worked example: the ISO 8601 parser revisited


The opening vignette had a parser with 94% coverage and 41% mutation score, and a leap-second bug. The combined approach:


Step 1: identify surviving mutants. A representative sample:


- Mutant: `if length > 19` → `if length >= 19`. Survived: no test exercises the length boundary.
- Mutant: `month &#x3C; 13` → `month &#x3C;= 13`. Survived: no test for month=13.
- Mutant: `is_leap_year(year)` → `True`. Survived: no test where leap-year logic matters at the boundary.
- Mutant: `seconds == 60` → `seconds == 61`. Survived: no leap-second test.


Step 2: add property-based tests for the structural properties:


```
@given(st.datetimes())
def test_roundtrip(dt):
    assert parse(serialize(dt)) == dt

@given(st.text(alphabet='0123456789-:TZ ', min_size=1, max_size=30))
def test_invalid_input_raises(s):
    try:
        result = parse(s)
        # If it didn't raise, it must be a valid datetime
        assert isinstance(result, datetime)
    except ParseError:
        pass  # expected for most inputs
```


Step 3: add targeted example tests for the surviving mutants Hypothesis did not catch:


```
def test_leap_second():
    assert parse('2024-02-29T23:59:60Z') == datetime(2024, 3, 1, 0, 0, 0, tzinfo=utc)

def test_half_hour_offset():
    assert parse('2024-01-01T12:00:00+05:30').utcoffset() == timedelta(hours=5, minutes=30)
```


Step 4: re-run mutation testing. The score rises from 41% to 87% (the opening vignette's outcome). The four-mutant sample above: all now killed.


The work was: one afternoon of property-based test writing, two hours of targeted example tests, one mutation-testing run before and after. The defect rate on the parser in the following quarter was zero.


## 6.9 Exercises


### Concept Check


**Q1.** Your team has been told by leadership that the `auth` module must reach "good test coverage" before the next release. You run two reports on it:


- **Line coverage**: 94%
- **Mutation score**: 38% (62% of generated mutants survive)


A senior engineer says "we're done, ship it." A junior engineer says "the coverage is fine but I'm worried." What do each of these numbers actually tell you about the auth module, and which of the two engineers is reading the signal correctly? Propose a concrete next step that does not involve simply raising line coverage to 100%.


Hint
Coverage measures whether lines *execute*; mutation score measures whether assertions *catch* changes.


**Answer:** The junior is reading the signal correctly. Line coverage at 94% says the tests *execute* almost every line — they touch the code. Mutation score at 38% says the tests *do not catch* almost two-thirds of mechanical alterations to that code. Tests that execute but do not assert (or assert weakly) produce exactly this gap. The auth module has many tests, much execution, little semantic checking. Shipping it because line coverage is high means trusting a suite that 62% of plausible bugs would slip through.


The senior's "we're done" reading is the canonical 80%-target failure mode (Chapter 5): coverage as the metric, regardless of test quality. The junior's worry is correct *because* mutation score is the better signal for "would this suite catch a real change."


Concrete next step: inspect the surviving mutants. Each one names a specific gap (boundary case, weak assertion, untested branch). Strengthen tests where the surviving mutants point. Aim to bring the mutation score above 70%; that is a much harder bar than 94% line coverage but it is what "good test coverage" actually means. Do *not* generate more weak tests to raise line coverage; that adds noise without adding signal.


**Q2.** A teammate has written a function `redact_pii(record: dict) -> dict` that removes personally-identifiable fields (`email`, `phone`, `ssn`, `address`) from records before they go to analytics. They have written 8 example-based unit tests, all of which pass; line coverage is 100%. You suspect property-based tests would catch what the examples miss. Propose three properties this function should satisfy for any record, and for each, name a class of bug it would catch that the example tests likely missed.


Hint
The §6.2 property families (invariants, idempotence, round-trip) all apply.


**Answer:** Three useful properties:


1. **Invariant: no PII fields remain in the output.** For any input record, none of the PII field names (`email`, `phone`, `ssn`, `address`) appear as keys in `redact_pii(record)`. Catches: a future bug where someone adds a new PII field to the schema but forgets to add it to the redaction list. The example tests test the *current* PII list; the property tests test the *invariant* across schema evolution.


2. **Idempotence: `redact_pii(redact_pii(r)) == redact_pii(r)`.** Redacting twice produces the same result as redacting once. Catches: bugs where the function partially mutates the input (e.g. replaces email with `'[redacted]'` instead of removing the key), so a second call has new "PII" to redact.


3. **Non-PII preservation: every non-PII key in the input is present in the output with the same value.** Catches: bugs where the function drops legitimate fields by accident (e.g. a typo in the PII list says `addres` and matches `address`, but a typo says `name` and silently drops customer names). The example tests rarely cover this because the test author writes tests against what they expect; the property tests the *contract* the function actually makes.


Each property catches a different *class* of bug; together they specify the function's contract more thoroughly than any example test set could.


**Q3.** When should you run mutation testing in CI? When is it the wrong place?


Hint
Mutation testing is expensive; consider feedback-loop tradeoffs.


**Answer:** Run mutation testing in CI on a delayed schedule (nightly, weekly) for the full codebase, and per-PR in incremental mode (mutate only the files changed in the PR). Per-PR mutation testing on the whole codebase is too slow to fit in a normal CI budget; running on changed files only keeps the per-PR feedback fast while still providing the signal where it matters.


It is the wrong place when: the test suite is so slow that even targeted mutation testing exceeds the team's CI budget; in that case, mutation testing belongs in a sprint task ("once a sprint, mutation-test the critical modules") rather than in CI. It is also the wrong place when the team has not yet established a baseline mutation score; the first run will produce a long list of survivors, and CI failures on long lists tend to be ignored. The discipline is: first achieve a baseline mutation score via dedicated effort, then enforce non-regression in CI.


**Q4.** A team adopts property-based testing and finds their tests are flaky: they pass most of the time, fail occasionally. What is happening, and how is it fixed?


Hint
Property-based tests are deterministic if and only if the seed is controlled.


**Answer:** Property-based testing frameworks generate inputs based on a random seed. By default, the seed varies, so the tests are deterministic *for a given seed* but the seed changes between runs, exposing new inputs and (potentially) new failures. A flaky property test usually means the property genuinely fails on some inputs in the generator's space, and the framework happens to find those inputs only sometimes.


The fix is not to make the test deterministic by pinning the seed (that hides the bug). The fix is to investigate the failing input the framework reports, understand why the property fails on it, and either: (a) fix the production code if the property is genuinely violated, or (b) tighten the property or the generator if the property is overspecified for the actual contract.


A subtler fix: most frameworks support persisting the failing inputs to a database (Hypothesis calls this the *example database*). On subsequent runs, the framework retries the saved failing inputs first, making the test deterministic with respect to known failures. This is the right setting in CI.


### Application Problems


**Q5.** Pick a small pure function from your codebase. Write three property-based tests for it, identifying the property family for each. Run them and confirm they pass.


Hint
Functions like normalizers, formatters, parsers, and arithmetic helpers are good starting points.


**Answer:** This is an open exercise. As an illustration, for a `normalize_email(s: str) -> str` function that lowercases and strips whitespace:


```
@given(st.text())
def test_normalize_email_idempotent(s):
    assert normalize_email(normalize_email(s)) == normalize_email(s)

@given(st.text())
def test_normalize_email_lowercase(s):
    assert normalize_email(s) == normalize_email(s).lower()

@given(st.text())
def test_normalize_email_no_whitespace(s):
    result = normalize_email(s)
    assert result == result.strip()
```


Property families: idempotence (test 1), invariant (tests 2 and 3). Together they specify the function's output properties; an implementation must satisfy all three to be correct.


**Q6.** Run mutation testing on the smallest module in your codebase. Report the coverage and mutation score. Pick three surviving mutants; for each, decide whether it indicates a missing test, an equivalent mutant, or a piece of dead code. Address each.


Hint
Smaller modules mutation-test faster; pick something the suite is supposed to cover well.


**Answer:** This is an open exercise. Common findings for a 100-line module:


- Coverage: 92%. Mutation score: 60%.
- Surviving mutant 1: `if x > 0` → `if x >= 0`. Indicates a missing boundary test at `x = 0`. Add the test.
- Surviving mutant 2: `return None` → `return False`. The function is called only in contexts where the return value is treated as truthy/falsy. The mutant is equivalent; mark it as such.
- Surviving mutant 3: a defensive `assert isinstance(x, int)` line that no test triggers, because all callers pass ints. The line is dead; either remove it or add a test that confirms the assertion behavior on a non-int input.


After fixes: coverage 92% (unchanged or slightly higher), mutation score 75%. The gap from 75% to 100% is mostly equivalent mutants and trade-offs; 75-85% is a healthy operating range for most modules.


**Q7.** Take a function generated by an AI assistant. Add property-based tests for it. Run mutation testing before and after. Report the mutation-score delta. What does the delta tell you about the AI-generated tests?


Hint
Apply the §6.7 combined workflow.


**Answer:** This is an open exercise. A common finding: the AI-generated tests produce a moderate mutation score (40-60%), and adding two or three property-based tests raises the score by 15-25 points. The delta tells you: the AI tests covered the happy path; the property-based tests caught the edge cases the AI did not consider. The combined suite is meaningfully stronger than the AI-only suite.


If the delta is small (mutation score barely moves with property tests), the function is either trivial (no real test gaps to fill) or the property statements are too weak. Strengthen the properties and retry; usually the issue is that the property says less than it could.


### Think Deeper


**Q8.** Defend or refute: "In 2026, property-based testing should be the *default* style of test, and example-based tests are the exception." What evidence supports each side?


**Discussion:** For: properties cover more inputs than examples; AI generates examples easily but properties poorly, so properties are the human's distinct contribution; properties document the function's contract more abstractly and resist over-fitting to specific inputs. Evidence: teams that have adopted property-based testing report significantly fewer edge-case bugs in production for the modules where they applied it.


Against: examples are more readable; examples document the function's behavior for the canonical cases; examples are easier to write and debug; many functions do not have clean properties (the property is just "compute the right answer," which is no property at all); the up-front investment in property generators is high. Evidence: most production test suites in 2026 are still primarily example-based, with property-based as a supplement.


The synthesis: properties belong everywhere they fit (round-trips, invariants, algebraic laws, oracle relationships), and examples belong everywhere they fit (documented behaviors, canonical edge cases, regression tests for past bugs). The default should be *both for new modules*, with the engineer's judgment about which is more valuable for the specific function. For most pure functions, both. For deeply imperative functions, mostly examples. For libraries of algebraic operations, mostly properties.


**Q9.** Mutation testing is "the test of the tests" — it exposes whether the tests test. Are there other techniques that play this role? What does a healthy test-of-tests discipline look like in 2026?


**Discussion:** Other techniques with similar roles:


- **Code review of tests** (Chapter 15) catches gaps that mutation testing also catches, but in a slower, more qualitative way. The two are complementary.
- **Production-incident reviews**: when a bug ships, ask why no test caught it. Each ungraded bug is a signal about a test-suite gap. Adding the regression test catches that specific case; reviewing several such cases reveals systematic gaps.
- **Coverage gap analysis**: per §5.2, uncovered lines are gaps. Mutation testing supersedes coverage as the primary metric but does not replace coverage as a quick negative signal.
- **Chaos engineering**: deliberately injecting failures in test environments tests whether the production code (and the test suite) handles them. This is a higher-altitude version of mutation testing.


A healthy 2026 discipline: coverage as a basic floor (every PR must not lower coverage); mutation testing as the primary depth signal (run nightly or weekly on the full suite, per-PR on changed files for critical modules); production-incident review as the lagging signal (every bug that ships triggers a regression test and, more importantly, a question about whether the gap is systematic); chaos engineering as the integration-level analog for systems where the test suite cannot fully exercise failure modes. The four together produce a test-of-tests culture; the absence of any one leaves a class of gap unaddressed.


## Chapter Summary


Property-based testing (§§6.1-6.3) covers input domains that example-based testing cannot reach. The key abstractions are properties (statements true for all inputs in a class), generators (recipes for producing values), and shrinking (the framework reducing failing inputs to minimal examples). The common property families (round-trip, idempotence, commutativity, associativity, identity, invariants, oracle) cover most useful cases.


Mutation testing (§§6.4-6.6) measures whether tests genuinely test or merely cover. The mutation score is the fraction of mechanical code alterations that the test suite detects; the gap between coverage and mutation score is the suite's depth gap. Surviving mutants are intelligence: each one names a specific gap (boundary, weak assertion, untested branch) or is an equivalent mutant that should be annotated.


The two techniques compound (§6.7). Property-based testing fills the gaps that mutation testing exposes; mutation testing quantifies the value of property tests. Together they raise a suite from coverage-filler to genuine test power.


The AI-Layer (§6.6, §6.7): AI assistants generate happy-path tests in volume; mutation testing measures the value of the volume; property-based tests are the technique humans add that AI tends to underuse. The 2026 workflow is: AI writes examples, humans write properties, mutation testing keeps both honest.


Chapter 7 takes the test discipline to the next layer: test doubles, the Repository pattern, and the trade-offs between mocks, stubs, fakes, spies, and in-memory implementations. Together with this chapter, Chapters 5-7 form the test foundation; Chapter 8 turns to the strategic question of when to test-first and when to test-after.


### Three Takeaways


1. **Run mutation testing on the smallest module in your codebase this week.** Whatever score you get, that is your starting point. Strengthen tests where the surviving mutants point until the score moves; do not aim for 100%; aim for "we know which tests are pulling their weight."
2. **For every pure function in your codebase, ask: what property must this function satisfy for all inputs?** If a property is namable (round-trip, idempotence, invariant), add a property-based test. Two or three properties per pure function catches edge cases example tests cannot reach.
3. **Adopt the oracle technique for any optimization or rewrite of an existing function.** New impl + old impl + property "they agree" — thousands of test cases for free. The slow function is the spec; the fast function is the answer.

© Socratopia — socratopia.app← PreviousThe Test Pyramid Honestly + Coverage + Snapshot TestingNext →Test Doubles + The Repository Pattern•*Of the three takeaways, the one I want to try with you is the oracle technique: keep the old slow implementation, write the fast one, assert they agree on generated inputs. Thousands of test cases for free, with the slow function acting as the spec. Want to pick a pure function in your codebase and run it together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: Test Doubles + The Repository Pattern


A senior engineer at Trellis spent a full day fixing tests after a small refactor. The refactor extracted a function `validate_customer(c)` from `OrderService.place_order(order, customer)` into a separate `CustomerValidator` class. Behavior unchanged; six lines moved. The downstream cost: 47 test files referenced `OrderService` with mocks that asserted specific calls to internal validation logic. Every one of those tests broke because the mock expectations now did not match. The fix was mechanical but required touching every test individually.


That afternoon, the same engineer made a comparable refactor on a different module that used a fake repository instead of mocks. The same six-line extraction. Number of broken tests: zero. The fakes did not care about internal call structure; they cared about behavior. The behavior was unchanged, so the tests were unchanged.


This chapter is about the spectrum of test doubles, the Repository pattern as the doubles-enabler, and the design choice that determines whether your tests are brittle or robust. The AI-Layer angle is that LLMs over-mock by default; the pattern of fakes-over-mocks is one of the highest-leverage corrections you can make to AI-generated test code.


## 7.1 The test-double taxonomy


Gerard Meszaros, in *xUnit Test Patterns*, distinguished five kinds of test double. The vocabulary remains useful in 2026.


### Definition: Test Double


A test double is an object that substitutes for a dependency during testing. The five kinds vary in how richly they simulate the real dependency: a dummy passes through without behavior, a stub returns canned answers, a fake has working logic but with shortcuts, a spy records interactions, and a mock has pre-programmed expectations and verifies them.


### Dummy


A dummy is an object passed where one is required but never used. It exists to satisfy a type signature.


```
class DummyLogger:
    def info(self, msg): pass
    def warn(self, msg): pass
    def error(self, msg): pass
```


Used when the function under test takes a dependency it does not exercise in the test path. Dummy logging objects, dummy authentication providers in tests that bypass auth.


### Stub


A stub returns canned answers, with no behavior beyond returning the predetermined values.


```
class StubCustomerRepo:
    def find(self, customer_id):
        return Customer(id=customer_id, name='Test', region='US')
```


Used when the function under test needs a specific input from a dependency and you do not care how the dependency works internally. Stubs are simple, predictable, and broadly safe.


### Fake


A fake has working logic, but with shortcuts that make it inappropriate for production. The canonical fake is the in-memory database: it behaves like a real database for most operations, but stores data in a dictionary instead of on disk.


```
class FakeCustomerRepo:
    def __init__(self):
        self._customers = {}
    def find(self, customer_id):
        return self._customers.get(customer_id)
    def save(self, customer):
        self._customers[customer.id] = customer
```


Used when the function under test uses the dependency in non-trivial ways: multiple calls, persistence-then-retrieval, queries with filters. Fakes are more expressive than stubs and more robust than mocks.


### Spy


A spy records the interactions that occurred so the test can assert on them after the fact.


```
class SpyEmailSender:
    def __init__(self):
        self.sent = []
    def send(self, to, subject, body):
        self.sent.append({'to': to, 'subject': subject, 'body': body})

# In the test:
spy = SpyEmailSender()
order_service = OrderService(email_sender=spy)
order_service.place_order(order)
assert len(spy.sent) == 1
assert spy.sent[0]['to'] == order.customer.email
```


Used when the interaction itself is the behavior being tested (an email is sent, an audit log is written, a queue is enqueued). Spies are passive recorders; they do not pre-program behavior.


### Mock


A mock is a stub plus expectations: it returns canned answers *and* verifies that specific calls were made.


```
mock_repo = Mock(CustomerRepo)
mock_repo.find.return_value = Customer(id=1)
mock_repo.find.assert_called_with(1)  # the test fails if find was not called with 1
```


Used when the test must verify specific interaction patterns. Mocks are powerful but brittle: they encode internal call structure into the test, and any refactor that changes the structure breaks the test even if behavior is preserved.


## 7.2 When each double is right


The five doubles are not equally good for all situations. The discipline is choosing the right level of sophistication for the test at hand.


### Prefer fakes for stateful dependencies


If the dependency has state that the function under test reads and writes (a database, a cache, a queue), a fake is usually the right choice. Stubs miss the read-after-write behavior; mocks force you to specify the call structure, which is brittle.


### Prefer stubs for simple inputs


If the function only needs a specific return value from a dependency, a stub is enough. Adding state to the stub is over-engineering.


### Prefer spies for behavior verification


If the test is *about* whether a specific side effect occurred (email sent, log written, event published), a spy lets you assert on the effect after the fact, without coupling the test to the internal call structure.


### Use mocks sparingly


Mocks are appropriate when: (a) the dependency cannot be easily faked (a vendor SDK with opaque internals), (b) the test is *specifically* about the call structure (e.g. a circuit-breaker test that verifies retries happen the expected number of times), (c) the behavior under test is the *interaction protocol* with the dependency rather than the resulting state.


Outside these cases, mocks tend to over-specify and produce brittle tests.


### Common Misconception


A common misconception is "mocks are best practice because they isolate the unit." The mistake is conflating *isolation* with *over-specification*. A test that uses a fake is also isolated (the test does not touch the real database), and the fake does not encode internal call structure into the test. The misconception arises because mocks are easier to set up at first (one line of `Mock()` versus a few lines of fake class), so they become the default; the cost shows up at refactor time.


## 7.3 The Repository pattern


The Repository pattern is the design choice that makes fakes ergonomic. A repository is an object that abstracts data access for a specific entity type, providing methods to find, save, and query.


### Definition: Repository


A Repository is an object that abstracts the storage of a domain entity behind a finite interface (typically `find`, `save`, `delete`, and a small set of queries). Application code depends on the Repository interface, not on the specific storage technology. The Repository can be swapped: a SQL implementation in production, an in-memory implementation in tests.


In plain language: the Repository is a one-place definition of *how this entity is stored*, with a typed interface that the rest of the application calls. Direct database access from business logic is avoided; everything goes through the Repository.


### A worked example


```
from typing import Protocol, Optional

class CustomerRepository(Protocol):
    def find(self, customer_id: str) -> Optional[Customer]: ...
    def save(self, customer: Customer) -> None: ...
    def find_by_region(self, region: str) -> list[Customer]: ...

# Production
class SqlCustomerRepository:
    def __init__(self, db_pool): self._pool = db_pool
    def find(self, customer_id):
        with self._pool.connection() as conn:
            row = conn.execute('SELECT * FROM customers WHERE id = %s', (customer_id,)).fetchone()
            return row_to_customer(row) if row else None
    # ...

# Test
class InMemoryCustomerRepository:
    def __init__(self): self._customers = {}
    def find(self, customer_id):
        return self._customers.get(customer_id)
    def save(self, customer):
        self._customers[customer.id] = customer
    def find_by_region(self, region):
        return [c for c in self._customers.values() if c.region == region]

# Application code uses the protocol
class OrderService:
    def __init__(self, customer_repo: CustomerRepository, ...):
        self._customers = customer_repo
    def place_order(self, order):
        customer = self._customers.find(order.customer_id)
        # ...
```


Tests of `OrderService` construct it with `InMemoryCustomerRepository`. The tests never touch a database. The tests do not encode the SQL queries. A refactor of the SQL implementation does not break any test. A refactor of `OrderService` is verified against realistic Customer storage behavior, not against a `Mock()` whose specification may have drifted from reality.


### Why Repository instead of an ORM directly


ORMs (SQLAlchemy, Drizzle, Prisma, Diesel) provide their own object-oriented interface to the database. So one could argue the ORM *is* the Repository. The argument has merit; many small teams skip the explicit Repository layer and call the ORM directly from business logic.


The case for an explicit Repository despite the ORM:


- **Test substitution**: in-memory or simplified Repository implementations are easier to write than full ORM substitutes.
- **Interface stability**: business logic depends on Repository methods, not ORM specifics. Migrating from one ORM to another is a Repository implementation swap, not a business-logic rewrite.
- **Domain language**: Repository methods are named in domain terms (`find_by_region`, `find_active_subscribers`) rather than ORM terms (`session.query(Customer).filter_by(...)`). The business logic reads as business logic.


For a small project, the ORM-as-Repository is fine. For a project expected to live more than two years, the explicit Repository layer is usually worth the overhead.


## 7.4 In-memory implementations


The most common form of fake is the in-memory implementation: a Repository (or a queue, or a cache) that stores data in process memory. The 2026 ecosystem has rich options:


- **sqlite (in-memory mode)**: a real SQL engine running in memory. Behaves like Postgres for most read/write operations; differs in concurrency, advisory locks, full-text search, and a few SQL dialect details. Used for tests that exercise SQL.
- **redis-memory-server**: an in-process Redis-compatible store. Used for tests that exercise Redis-specific operations.
- **fakes3 / minio**: in-memory or local-disk S3-compatible storage for tests that hit object stores.
- **Hand-rolled InMemoryRepository**: a Python or TypeScript class with a dict for storage. Used when you control the Repository interface and the in-memory version is simple enough to write.


The trade-off is *fidelity*: more sophisticated in-memory implementations (sqlite, real-Redis-in-memory) catch more bugs that production hits but add complexity to test setup. Hand-rolled fakes catch fewer bugs but are simpler.


A reasonable default: use sqlite or redis-memory-server for system tests that exercise the storage layer; use hand-rolled InMemoryRepository for unit tests that exercise business logic. Both layers have their place.


## 7.5 When mocking hurts


Specific failure modes worth recognizing:


### Over-specified call structure


A test with `mock_repo.find.assert_called_with(1)` and `mock_repo.save.assert_called_once_with(...)` encodes the exact sequence of repository calls. A refactor that changes the sequence (e.g. caching the customer lookup) breaks the test even though the resulting behavior is unchanged. This is the chapter-opening vignette in concrete form.


The fix: assert on outcomes (using a fake or spy), not on internal call structure.


### Mocks that drift from reality


A mock specification is written when the test is written. The real dependency may evolve afterward: new methods, changed return types, added error cases. The mock does not automatically update; it continues to behave as the engineer thought the real dependency behaved when they wrote it. The test passes; production fails.


The fix: use real or fake implementations where feasible; if mocks are necessary, periodically verify them against the real interface (some tools support contract testing).


### Mocks that lie


Subtle but important. A mock returns `None` by default for any method not explicitly stubbed. Production code that calls `customer_repo.find_by_region(region)` and receives `None` may treat this as "no customers in region" when in fact the mock simply was not configured for this call. The test passes; production has the wrong behavior.


The fix: use *strict* mocks that fail on unexpected calls, or use fakes that have realistic default behavior.


## 7.6 The AI-Layer: redirecting LLMs away from over-mocking


LLMs writing tests in 2026 default to mocks. The pattern is consistent: when the test setup needs a Repository, the LLM constructs a mock; when the test needs a downstream service, the LLM constructs a mock; when the test could use any of stub/fake/spy/mock, the LLM picks mock. Why? Because the training corpus is dominated by tutorial code, which uses mocks because mocks are easy to demonstrate in five lines; production code with fakes is harder to find at scale.


### The CLAUDE.md instruction


The 2026 fix is to specify the preference in CLAUDE.md (Chapter 22):


```
## Test doubles
- Prefer fakes over mocks for stateful dependencies. Use the in-memory
  Repository implementations in `tests/fakes/`.
- Use stubs for simple return values.
- Use spies for verifying side effects (emails sent, events published).
- Use mocks only for: external SDKs that cannot be faked, tests that
  specifically verify the interaction protocol (e.g. retry logic).
- If you write a `Mock()` in a test, justify it in a comment.
```


With this instruction, the LLM's defaults shift. The remaining failure mode is the LLM forgetting the instruction in long sessions or in PR-mode; periodically re-anchor by referring to the CLAUDE.md.


### Refactoring mock-heavy tests


When you inherit a test suite full of mocks, do not rewrite all of it at once. The pattern:


1. Identify the top three Repositories or services with the most mock usage across tests.
2. Build an in-memory fake for each.
3. As tests fail or are touched for other reasons, migrate them to the fake.
4. Over a quarter or two, the mock usage drops naturally.


The Trellis engineer in the opening vignette is in the middle of this migration; the test that broke after the refactor used mocks, and migrating it to a fake is part of the fix.


## 7.7 Working example: an end-to-end test setup with fakes


Consider Helix's pricing service. The service depends on a CustomerRepository, a RuleEngine, and an EmailSender. A test of the full pricing flow:


```
# tests/fakes/customer_repo.py
class InMemoryCustomerRepository:
    def __init__(self): self._customers = {}
    def find(self, cid): return self._customers.get(cid)
    def save(self, c): self._customers[c.id] = c
    def find_by_region(self, region):
        return [c for c in self._customers.values() if c.region == region]

# tests/fakes/email_sender.py
class SpyEmailSender:
    def __init__(self): self.sent = []
    def send(self, to, subject, body):
        self.sent.append({'to': to, 'subject': subject, 'body': body})

# tests/fakes/rule_engine.py
class InMemoryRuleEngine:
    def __init__(self, rules): self._rules = rules
    def evaluate(self, customer, product):
        for rule in self._rules:
            if rule.matches(customer, product):
                return rule.outcome
        return DEFAULT_PRICE

# tests/pricing_service_test.py
def test_enterprise_customer_gets_volume_discount_and_notification():
    # Arrange
    customers = InMemoryCustomerRepository()
    customers.save(Customer(id='c1', region='US', tier='enterprise'))
    rules = InMemoryRuleEngine([volume_discount_rule()])
    emails = SpyEmailSender()
    service = PricingService(customers, rules, emails)

    # Act
    result = service.price_for_customer('c1', product_id='p100', quantity=500)

    # Assert
    assert result.unit_price == pytest.approx(0.90)  # 10% volume discount
    assert result.total == pytest.approx(450.00)
    assert len(emails.sent) == 1
    assert 'volume discount' in emails.sent[0]['body']
```


The test reads as a description of the behavior: an enterprise customer with high quantity gets a discount and is notified. No mock setup. No assertions about internal call structure. A refactor that changes how `PricingService` calls its dependencies does not break this test, as long as the resulting behavior (price and notification) is preserved.


This is the test discipline this chapter argues for. It is more setup code than a mock-based version on day one. It pays for itself within three refactors.


## 7.8 Exercises


### Concept Check


**Q1.** You are writing tests for three different functions in a billing module. For each, decide which test double (dummy, stub, fake, spy, or mock) is the right choice and briefly justify:


(a) `format_invoice_pdf(invoice, tax_provider)`; the function calls `tax_provider.rate_for('US-CA')` exactly once and embeds the rate in a PDF template.


(b) `process_subscription_renewal(customer_id, customer_repo, payment_gateway)`; the function reads the customer, computes the new period, updates the customer's renewal date, saves the customer back, then calls `payment_gateway.charge(...)`.


(c) `enforce_rate_limit_with_circuit_breaker(request, downstream_service)`; the function counts failures from the downstream service and opens a circuit breaker after three consecutive errors.


Hint
The right double depends on whether you need *canned return values* (stub), *working state* (fake), *side-effect recording* (spy), or *interaction protocol verification* (mock).


**Answer:**


(a) **Stub.** The function calls one method, uses the return value, and does not exercise the provider's state. A stub that returns `Decimal('0.0725')` for any call is sufficient. A fake would be over-engineering; a mock would over-specify the call signature.


(b) **Fake (in-memory `CustomerRepository`).** The function reads → modifies → writes, so the test needs state that survives between calls. The `customer_repo` is stateful; an in-memory implementation is the natural choice. The `payment_gateway`, by contrast, is a side-effecting call: use a **spy** there so the test can assert "exactly one charge for this amount happened." (One test, two doubles, two different reasons.)


(c) **Mock.** The behavior under test *is* the interaction protocol: counting failures, opening the breaker after the threshold. Configure the mock to return errors three times then succeed; assert that the breaker's state changes at the right moment. This is one of the rare cases where mocks are the right tool; the call structure *is* the spec.


The general rule (§7.2): stubs for simple return values, fakes for stateful read-write, spies for side-effect verification, mocks for protocol-specific tests. Dummies satisfy signatures when the dependency is never exercised in the test path.


**Q2.** Explain why a test full of `mock.assert_called_with(...)` assertions is brittle. Give a concrete refactor that would break such tests unnecessarily.


Hint
What does the assertion encode about the production code?


**Answer:** `mock.assert_called_with(...)` encodes the exact sequence and arguments of internal calls into the test. Any change to the internal call structure (caching, batching, reordering) breaks the test even if the resulting behavior is identical.


Concrete refactor: a function `process_order(order)` calls `customer_repo.find(order.customer_id)` then later calls `customer_repo.find(order.customer_id)` again (two fetches). A reviewer says "fetch once, reuse" and refactors to a single fetch. Behavior unchanged. But tests that asserted `customer_repo.find.assert_called_with(order.customer_id)` (with `_called_once_with` variants) now fail because the call count changed. Hours of test rework for a behavior-neutral refactor.


The fix: use a fake or spy that asserts on the resulting state or observable behavior, not on internal call structure. Then the refactor causes zero test failures.


**Q3.** When is a mock appropriate? Give an example where you would intentionally choose a mock over a fake.


Hint
The §7.2 list mentions three categories.


**Answer:** Mocks are appropriate when:


(a) The dependency cannot be faked easily. Example: a Stripe SDK whose internal behavior is complex and not worth re-implementing in tests. Mock the specific method (`stripe.Charge.create`) the function calls.


(b) The test is specifically about the interaction protocol. Example: a circuit-breaker test that verifies the breaker opens after three consecutive failures. The test mocks the downstream service, configures it to fail three times, then asserts that the breaker's state changes. The interaction (the number of retries before the breaker opens) is the behavior being tested.


(c) The behavior is the protocol itself, not the result. Example: a retrying HTTP client that should retry on 5xx but not on 4xx. The test mocks the HTTP transport, configures it to return specific status codes, and verifies the retry behavior.


In each case, the call structure is the *subject* of the test, not the implementation detail. So encoding it in the assertion is appropriate.


**Q4.** A staff engineer pushes back on your proposal to add a Repository layer between the business logic and the ORM (SQLAlchemy in this codebase). Their argument: "SQLAlchemy already gives you a typed object-oriented API to the database. Adding a Repository on top is just an extra layer of indirection; exactly the pattern-tax Chapter 13 warns against. We are a 3-engineer team on a 6-month-old codebase; we do not need this." Construct your response. When are they right and when are they wrong, specifically for this team?


Hint
The Repository's value depends on (a) testing pain, (b) codebase lifetime, (c) likelihood of storage migration, (d) domain-language clarity.


**Answer:** They are partly right and partly wrong; the answer is "it depends on the dimensions they did not weigh."


**Where they are right (don't add it yet):**


- 3-engineer team, 6-month codebase, no storage-migration on the horizon, business logic is thin "store this, retrieve that." Adding a Repository now is pattern-tax in §13.3's exact sense; speculative flexibility that will never be exercised. The ORM-as-Repository shortcut is fine here. Save the work.


**Where they are wrong (might want it soon):**


- If the test suite is already painful (every test of `OrderService` requires Postgres-in-Docker because the test cannot easily substitute the database), that pain compounds linearly with the number of tests. A Repository plus in-memory fake makes 100 unit tests run in milliseconds instead of seconds; the test investment pays back within a quarter even on a small team.
- If business logic is starting to read like ORM code (`session.query(Subscriber).filter(...).filter(...).options(joinedload(...))` inside what should be domain logic), the codebase is leaking persistence into business logic. The Repository's *domain-language* benefit applies regardless of team size.


**Concrete test:** Look at one randomly-chosen service-layer method. Can you read its purpose in domain terms (`active subscribers in region X`), or does it require translating ORM idioms? If translation is needed, the Repository pays off now, not later.


**My recommendation to the staff engineer:** "You're right that we don't need it everywhere. Let's add it for the one entity where testing is most painful (probably `Customer`) and see if the testing speedup is real. If yes, expand. If no, don't expand."


The general rule (§7.3): Repository pays off when (a) testing is painful enough that fakes matter, or (b) the codebase will outlive a single ORM choice, or (c) business logic should read as business logic. Below those thresholds, the ORM is the Repository; the staff engineer is right.


### Application Problems


**Q5.** Identify a mock-heavy test file in your codebase. Pick one mock and rewrite the test using a fake instead. Compare the resulting test for readability and brittleness.


Hint
The fake usually requires writing or finding an in-memory implementation; the upfront cost is balanced by the reduced brittleness.


**Answer:** This is an open exercise. A common finding: the mock-based test is shorter (5-10 lines of mock setup), but each assertion encodes call structure. The fake-based test is longer (10-20 lines for the fake plus 5 for the test), but each assertion is about outcome. After the rewrite, the test reads more naturally as a description of behavior, and a behavior-neutral refactor of the production code does not break it.


The investment in the fake is amortized: the same fake serves many tests. After three or four tests use the fake, the per-test cost is lower than the mock-based equivalent.


**Q6.** Implement an in-memory Repository for one entity in your codebase. Use it in at least three tests. Report the test code before and after.


Hint
Start with the simplest interface (find, save) and add methods as tests need them.


**Answer:** This is an open exercise. A reasonable in-memory Repository for a Customer entity:


```
class InMemoryCustomerRepository:
    def __init__(self):
        self._customers: dict[str, Customer] = {}
    def find(self, cid: str) -> Optional[Customer]:
        return self._customers.get(cid)
    def save(self, customer: Customer) -> None:
        self._customers[customer.id] = customer
    def find_by_region(self, region: str) -> list[Customer]:
        return [c for c in self._customers.values() if c.region == region]
    def delete(self, cid: str) -> None:
        self._customers.pop(cid, None)
```


Before: three tests with three separate Mock setups. After: three tests that share one fake. The before is longer per test and brittle; the after is shorter per test and robust.


The fake itself is about 15 lines. It is also itself testable: write a few tests that verify the fake's behavior matches the contract (find returns None for missing IDs, save-then-find returns the saved customer, etc.). This is a small investment that pays off across the test suite.


**Q7.** Take an AI-generated test that uses mocks. Apply the §7.6 redirection: rewrite the test using a fake or spy where appropriate. Update the CLAUDE.md with the test-double preference. Run the AI again on a similar test; verify it now uses the fake.


Hint
The CLAUDE.md update is the durable fix; the rewrite is the immediate one.


**Answer:** This is an open exercise. The CLAUDE.md update looks like the §7.6 example. After the update, prompt the AI with the same test request; the test should now construct fakes from `tests/fakes/` rather than `Mock()` objects. If the AI does not comply, strengthen the CLAUDE.md with more specific instructions (e.g. "use InMemoryCustomerRepository from tests/fakes/customer_repo.py for all tests of OrderService").


The durable lesson: AI behaviors that violate a team convention are a CLAUDE.md gap. The fix is the CLAUDE.md update, not endless review-and-rewrite of individual PRs.


### Think Deeper


**Q8.** Defend or refute the position: "All tests should use real or in-memory implementations; mocks should be banned from the codebase." What is the strongest counter-example?


**Discussion:** For the ban: mocks produce brittleness; fakes produce robustness; if every test uses fakes, the refactoring discipline of Chapter 10 is dramatically smoother; the prohibition is simple and enforceable.


Against the ban: some dependencies cannot reasonably be faked. Vendor SDKs (Stripe, Twilio, large cloud SDKs) are too complex to re-implement; the test must use a mock or a thin wrapper. Some tests are *about* the interaction protocol (retry behavior, circuit-breaker behavior); the call structure is the subject of the test, and mocking is the natural expression.


The strongest counter-example: testing a circuit-breaker's behavior across many failure scenarios. The breaker's job is to count failures and open after a threshold. Without a mock that can be configured to fail N times then succeed, the test must construct a real failing service, which is impractical and slow. Mocks are essential here.


The synthesis: the right rule is "fakes by default, mocks when justified, justification documented." Banning mocks outright is too strong; making them the default is too weak. Carmen's Currents adopted exactly this rule: PRs with new `Mock()` constructions require a one-line justification in the test docstring.


**Q9.** Trace the relationship between Chapter 5 (test pyramid), Chapter 6 (mutation testing), and this chapter (test doubles). How do the three disciplines compose? Where do they conflict?


**Discussion:**


Compositions:


- **Test pyramid + test doubles**: the pyramid's pressure is for fast unit tests at the bottom. Fast unit tests require lightweight isolation, which is what test doubles provide. Without doubles, unit tests are slow (they hit real dependencies); without the pyramid, the team does not invest in doubles. The two compound.
- **Mutation testing + test doubles**: mutation testing reveals when tests with weak doubles miss bugs. A mock that returns `None` for all calls produces tests that catch nothing; mutation testing surfaces this as low mutation scores even at high coverage. Mutation testing thus disciplines the doubles choice: weak doubles produce weak mutation scores.
- **Pyramid + mutation testing**: the pyramid's shape is the input; the mutation score is the output of each layer. A good pyramid with good doubles produces strong mutation scores at the unit layer; a bad pyramid or bad doubles produces weak scores even at high coverage.


Tensions:


- **Fake fidelity versus speed**: high-fidelity fakes (sqlite, redis-memory-server) catch more bugs but slow down the unit tests, fighting the pyramid's speed pressure. The resolution is to use lower-fidelity fakes for unit tests and higher-fidelity for integration tests; the pyramid distributes the fidelity-cost trade-off across layers.
- **Mock-based test brittleness versus completeness**: mocks let you verify protocols (good for mutation testing on interaction-heavy code) but produce brittle tests (bad for refactoring under test, Chapter 10). The two pressures pull in opposite directions; the resolution is to localize mocks to the small number of protocol-specific tests where they belong and use fakes everywhere else.


The general lesson: the disciplines are not independent. Adopting one without the others produces partial benefits and unexpected costs; adopting all three together produces the test suite that the rest of this book assumes you have.


## Chapter Summary


The five test doubles (§7.1) are a spectrum, and choosing the right level is part of the craft. Dummies satisfy signatures; stubs return canned values; fakes have working logic with shortcuts; spies record interactions; mocks add expectations. Stubs and spies are simple and safe; fakes are the workhorses for stateful dependencies; mocks are the right tool for a narrow class of protocol-specific tests but are over-used in practice.


The Repository pattern (§7.3) makes fakes ergonomic by giving each entity a small interface that test implementations can satisfy. Even with an ORM, an explicit Repository pays off in test substitutability, interface stability, and domain-language clarity. In-memory implementations (§7.4) range from hand-rolled fakes to sqlite and redis-memory-server; the right fidelity depends on the layer (unit tests want speed, integration tests want fidelity).


Mocking hurts (§7.5) when it over-specifies call structure, drifts from reality, or lies through silent defaults. The fixes are using fakes for stateful behavior, contract-testing mocks against real interfaces periodically, and preferring strict mocks that fail on unexpected calls.


The AI-Layer (§7.6) is that LLMs over-mock by default; the CLAUDE.md instruction is the durable fix; the gradual migration to fakes is the codebase-level fix. The Helix and Trellis examples illustrate both the cost of mocking (the 47-test refactor) and the payoff of fakes (the comparable refactor that broke zero tests).


Chapter 8 takes the test discipline to its strategic question: when to TDD and when to test-after. With Chapters 5, 6, and 7 in place, the team has the tools to choose; without them, the choice is academic because the tests would not be good enough either way.


### Three Takeaways


1. **Write one in-memory Repository this week.** Pick the most-mocked entity in your test suite. Build the in-memory version (15–30 lines). Use it in three tests. Compare to the mock version for readability and brittleness. Then expand to more tests as you touch them.
2. **Make new `Mock()` constructions require a one-line justification in the test.** Not "ban mocks"; too strong. But making them require explicit reasoning shifts the default toward fakes without imposing a rule no one will follow.
3. **Add a "Test doubles" section to your CLAUDE.md.** Specify: fakes by default for stateful dependencies, stubs for canned values, spies for side effects, mocks only when justified. The agent's defaults shift toward your defaults; review noise drops within a sprint.

© Socratopia — socratopia.app← PreviousProperty-Based and Mutation TestingNext →TDD vs Test-After — The Honest Debate•*The lowest-friction takeaway: pick the most-mocked entity in your suite, build a 15 to 30 line in-memory version, use it in three tests, then compare readability and brittleness against the mock version. Want to pick the entity together this week?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

# Chapter 9: The 12 Refactorings That Pay for Themselves


Martin Fowler's *Refactoring* (1999, 2nd ed. 2018) catalogues over sixty refactorings. The book is excellent reference material; it is poor pedagogy for the working engineer in 2026 because the sixty are not equally useful. About a dozen pay for themselves so often that they should be reflexive; the other fifty are situational; many are niche.


This chapter teaches the twelve refactorings that, in our experience across many codebases, account for the majority of valuable real-world refactoring work. Each is taught with a real-shape before/after, the signal that should trigger it, and the AI-Layer note about what the agent can and cannot do.


Asher Goldman at Trellis applied all twelve in the first quarter of 2026. The cumulative effect on a particular subsystem: 3,200 lines of legacy code became 2,400 lines with the same behavior; the test suite became more robust (mutation score rose from 51% to 73%); the time to add a new feature in that subsystem dropped from days to hours. The investment was about three weeks of dedicated refactoring effort across the quarter; the payoff continued accruing for the rest of the year.


## 9.1 Refactoring 1: Extract Function


**Signal**: a function is more than 30-50 lines, or contains multiple comments separating logical sections, or has comments like `# now compute the discount` that read like function names.


**Before**:


```
def process_order(order, customer):
    # Validate the order
    if not order.items:
        raise InvalidOrderError("no items")
    if order.total &#x3C; 0:
        raise InvalidOrderError("negative total")
    for item in order.items:
        if item.quantity &#x3C;= 0:
            raise InvalidOrderError(f"invalid quantity for {item.sku}")

    # Compute discount
    discount = 0
    if customer.tier == 'enterprise':
        discount += 0.10
    if order.total > 1000:
        discount += 0.05
    if customer.is_grandfathered:
        discount += 0.03

    # Apply discount
    order.total = order.total * (1 - discount)

    # Save and notify
    save_order(order)
    notify_customer(customer, order)
```


**After**:


```
def process_order(order, customer):
    validate_order(order)
    discount = compute_discount(order, customer)
    order.total = order.total * (1 - discount)
    save_order(order)
    notify_customer(customer, order)

def validate_order(order):
    if not order.items:
        raise InvalidOrderError("no items")
    if order.total &#x3C; 0:
        raise InvalidOrderError("negative total")
    for item in order.items:
        if item.quantity &#x3C;= 0:
            raise InvalidOrderError(f"invalid quantity for {item.sku}")

def compute_discount(order, customer):
    discount = 0
    if customer.tier == 'enterprise':
        discount += 0.10
    if order.total > 1000:
        discount += 0.05
    if customer.is_grandfathered:
        discount += 0.03
    return discount
```


The benefit: `process_order` now reads as a list of steps, each named in domain language; the validation and discount logic are independently testable.


**AI-Layer**: AI agents perform Extract Function reliably. The risk is that the agent extracts too eagerly, producing many tiny functions that fragment readability. The human's judgment is needed for the *granularity*: when does extracting reduce clarity rather than improve it?


## 9.2 Refactoring 2: Inline Function


**Signal**: a function adds no semantic value beyond what its body would have. The function name and the body are basically the same, or the function is called only once and the call site is no clearer than the inlined body.


**Before**:


```
def is_premium_customer(customer):
    return customer.tier == 'enterprise'

def get_pricing(customer, product):
    if is_premium_customer(customer):
        return product.enterprise_price
    return product.standard_price
```


If `is_premium_customer` is called only from `get_pricing` and the function name does not clarify the call site:


**After**:


```
def get_pricing(customer, product):
    if customer.tier == 'enterprise':
        return product.enterprise_price
    return product.standard_price
```


The benefit: one less function to read; the condition is now visible inline.


This refactoring is the inverse of Extract Function. The point is *direction*: Extract Function consolidates repeated logic into a named unit; Inline Function un-wraps a unit that did not earn its name.


**AI-Layer**: AI agents perform Inline Function safely when the function has one caller. They are less reliable when the function has multiple callers; inlining changes the codebase shape in ways the agent may not fully consider.


## 9.3 Refactoring 3: Rename


**Signal**: a name is misleading, generic, or out of date. Common offenders: `data`, `info`, `process`, `handle`, `manager`, `helper`. Less common but more dangerous: a name that was accurate when written and is now wrong because the surrounding code evolved.


**Before**:


```
def process(data):
    """Apply tax to the order total."""
    return data * 0.08
```


**After**:


```
def apply_tax(amount):
    return amount * 0.08
```


The benefit: the function's purpose is now visible at the call site; the parameter name matches what is actually passed.


Rename is the most underrated refactoring. Chapter 18 (Naming as Design) is dedicated to it. In this chapter, the point is mechanical: in 2026 with rename tools in every IDE and most agents, the operation is cheap and the value is high.


**AI-Layer**: AI agents perform Rename safely when the rename is purely mechanical (a function or variable in a single language). They fail when the name is also encoded outside the codebase (in serialized formats, in external configuration, in the database schema). The human's job is to scope the rename: code-only is safe; cross-system requires more care.


## 9.4 Refactoring 4: Move


**Signal**: a function is in the wrong file or module. It uses more of another module's data than of its current module's. It belongs conceptually to a different domain.


**Before** (in `src/orders.py`):


```
def is_customer_eligible_for_discount(customer):
    if customer.tier == 'enterprise':
        return True
    if customer.is_grandfathered:
        return True
    return False
```


The function takes only a `customer`; it uses nothing from `orders`. It belongs in `customers.py`.


**After** (in `src/customers.py`):


```
def is_eligible_for_discount(customer):
    if customer.tier == 'enterprise':
        return True
    if customer.is_grandfathered:
        return True
    return False
```


The benefit: the function is now near related code; future readers find it where they look for customer logic.


**AI-Layer**: AI agents perform Move reliably for function-level moves within a language. Cross-module moves with import updates are usually handled correctly; cross-language moves (e.g. Python helper to a Rust crate) require human direction.


## 9.5 Refactoring 5: Replace Conditional with Polymorphism


**Signal**: a long chain of conditionals (`if/elif/else` or `switch`) on a type tag, with the same chain repeated in multiple places.


**Before**:


```
def compute_shipping_cost(order):
    if order.shipping_type == 'standard':
        return 5.99
    elif order.shipping_type == 'express':
        return 14.99
    elif order.shipping_type == 'overnight':
        return 29.99
    elif order.shipping_type == 'free':
        return 0
    raise ValueError(f"Unknown shipping type: {order.shipping_type}")

def get_shipping_label(order):
    if order.shipping_type == 'standard':
        return "Standard (5-7 business days)"
    elif order.shipping_type == 'express':
        return "Express (2-3 business days)"
    # ... and so on
```


**After**:


```
class ShippingType(Protocol):
    def cost(self) -> float: ...
    def label(self) -> str: ...

class StandardShipping:
    def cost(self): return 5.99
    def label(self): return "Standard (5-7 business days)"

class ExpressShipping:
    def cost(self): return 14.99
    def label(self): return "Express (2-3 business days)"

# ... and so on
```


The benefit: the conditional logic is replaced by polymorphism; adding a new shipping type means adding one class, not modifying every conditional.


This refactoring is often over-applied (Chapter 13). The signal is *the same chain repeated in many places*; one isolated conditional may not need polymorphism. The trade-off is added abstraction for added flexibility; weigh by how often the chain repeats.


**AI-Layer**: AI agents perform this refactoring competently but tend to over-eagerly apply it. The human's judgment is needed: is the chain repeated enough to justify the abstraction?


## 9.6 Refactoring 6: Replace Magic Number with Constant


**Signal**: a literal value appears in code with no obvious meaning. The reader has to guess what `0.08` or `1024` represents.


**Before**:


```
def calculate_total(subtotal):
    return subtotal * 1.08

def is_file_too_large(path):
    return os.path.getsize(path) > 1024 * 1024 * 10
```


**After**:


```
SALES_TAX_RATE = 0.08
MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024

def calculate_total(subtotal):
    return subtotal * (1 + SALES_TAX_RATE)

def is_file_too_large(path):
    return os.path.getsize(path) > MAX_UPLOAD_SIZE_BYTES
```


The benefit: the meaning is named at the place where it lives; future maintainers can find and update the constant in one place.


A subtlety: not every literal needs a constant. `0` and `1` rarely need names; `len(items) > 0` does not need `MIN_ITEMS_FOR_PROCESSING = 1`. The signal is *unexplained*; if the meaning is obvious, leave the literal.


**AI-Layer**: AI agents are excellent at this refactoring and tend to apply it too eagerly. The human's judgment is needed for the *naming*: a poorly-named constant is worse than a magic number, because it suggests a meaning that may be wrong.


## 9.7 Refactoring 7: Extract Class


**Signal**: a class has too many responsibilities. Its methods divide into clear sub-groups, with each sub-group using a different subset of the class's fields.


**Before**:


```
class Customer:
    def __init__(self, id, name, email, address_line1, address_line2,
                 city, state, postal_code, country):
        self.id = id
        self.name = name
        self.email = email
        self.address_line1 = address_line1
        self.address_line2 = address_line2
        self.city = city
        self.state = state
        self.postal_code = postal_code
        self.country = country

    def get_full_address(self):
        return f"{self.address_line1}\n{self.address_line2}\n{self.city}, {self.state} {self.postal_code}\n{self.country}"

    def is_us_address(self):
        return self.country == 'US'

    def get_display_name(self):
        return self.name

    def is_email_verified(self):
        return self.email_verified  # assume this field exists
```


**After**:


```
class Address:
    def __init__(self, line1, line2, city, state, postal_code, country):
        self.line1 = line1
        self.line2 = line2
        self.city = city
        self.state = state
        self.postal_code = postal_code
        self.country = country
    def get_full(self):
        return f"{self.line1}\n{self.line2}\n{self.city}, {self.state} {self.postal_code}\n{self.country}"
    def is_us(self):
        return self.country == 'US'

class Customer:
    def __init__(self, id, name, email, address):
        self.id = id
        self.name = name
        self.email = email
        self.address = address
    def get_display_name(self):
        return self.name
    def is_email_verified(self):
        return self.email_verified
```


The benefit: each class has focused responsibilities; addresses can be tested and changed independently of customer identity.


**AI-Layer**: AI agents extract classes when prompted but rarely identify the opportunity unprompted. The human spots the cohesion problem; the agent executes the mechanical split.


### A note on the remaining five


You have now seen seven refactorings in detail. The remaining five (§§9.8-9.12) follow the same Signal / Before / After / AI-Layer structure but are presented more tightly: the discipline of the format is the same; the prose around each does not need to be. Read them at speed; the patterns are the point, not the example chrome around them.


## 9.8 Refactoring 8: Replace Inheritance with Composition


**Signal**: a class inherits to share implementation, not because it *is-a* the parent. Symptoms: methods inherited but unused, methods overridden to do nothing, multiple inheritance with no clear hierarchy.


**Before / After**:


```
# Before: Robot is-not-an Animal but inherits to share eat/sleep stubs
class Animal:
    def eat(self): pass
    def sleep(self): pass
class Dog(Animal):
    def bark(self): pass
class Robot(Animal):
    def beep(self): pass
    def eat(self): pass     # overridden to do nothing
    def sleep(self): pass   # overridden to do nothing

# After: composition via has-a (no inheritance)
@dataclass
class Mortal:
    def eat(self): pass
    def sleep(self): pass
@dataclass
class Dog:
    mortal: Mortal
    def bark(self): pass
@dataclass
class Robot:
    def beep(self): pass    # Robot doesn't compose Mortal; it isn't one
```


Has-a beats is-a when the relationship is implementation-sharing. Inheritance for shared implementation is a Chapter 13 anti-pattern; this refactoring is the fix.


**AI-Layer**: agents reach for inheritance because tutorial code teaches it; CLAUDE.md should prefer composition explicitly.


## 9.9 Refactoring 9: Introduce Parameter Object


**Signal**: 5+ parameters with conceptual groupings inside them.


**Before / After**:


```
# Before: wall of parameters
def create_order(customer_id, item_skus, item_quantities, shipping_line1,
                 shipping_line2, shipping_city, shipping_state, shipping_postal,
                 shipping_country, payment_method, payment_token, billing_address):
    ...

# After: parameter object groups by concept
@dataclass
class Address:
    line1: str; line2: str; city: str; state: str; postal_code: str; country: str
@dataclass
class Payment:
    method: str; token: str
@dataclass
class OrderRequest:
    customer_id: str
    items: list[OrderItem]
    shipping_address: Address
    payment: Payment
    billing_address: Address

def create_order(request: OrderRequest): ...
```


The signature stops growing; each grouping becomes a named domain concept reusable elsewhere.


**AI-Layer**: agents over-apply this; a 3-parameter function does not need a wrapper. Threshold is roughly 5–7 parameters or 2–3 grouped concepts.


## 9.10 Refactoring 10: Replace Loop with Pipeline


**Signal**: a loop builds a list by filtering and transforming, with intermediate accumulators.


**Before / After**:


```
# Before
def get_active_enterprise_emails(customers):
    result = []
    for c in customers:
        if c.tier == 'enterprise' and c.is_active and c.email:
            result.append(c.email.lower())
    return result

# After (Python comprehension)
def get_active_enterprise_emails(customers):
    return [c.email.lower() for c in customers
            if c.tier == 'enterprise' and c.is_active and c.email]
```


```
// After (TypeScript)
const getActiveEnterpriseEmails = (customers) =>
  customers
    .filter(c => c.tier === 'enterprise' &#x26;&#x26; c.isActive &#x26;&#x26; c.email)
    .map(c => c.email.toLowerCase());
```


The declarative pipeline reads as the data flow itself. Language-dependent: pipelines fit Python/JS/Rust/Scala; older C and embedded environments may stay with the loop form.


**AI-Layer**: agents produce the pipeline form by default; no special prompting needed.


## 9.11 Refactoring 11: Combine Functions into Class


**Signal**: multiple functions take the same data and operate on it in related ways. The data threads through a chain of functions; a class would co-locate it.


**Before / After**:


```
# Before: data passed through standalone functions
def parse_csv(text): ...
def filter_csv(rows, column, value): ...
def csv_to_json(rows): ...

rows = parse_csv(text)
rows = filter_csv(rows, 'region', 'EU')
result = csv_to_json(rows)

# After: methods on a class, chainable
class CsvProcessor:
    def __init__(self, text):
        self._rows = [r.split(',') for r in text.split('\n')]
    def filter(self, column, value):
        header, *data = self._rows
        idx = header.index(column)
        self._rows = [header] + [r for r in data if r[idx] == value]
        return self
    def to_json(self):
        header, *data = self._rows
        return [dict(zip(header, r)) for r in data]

result = CsvProcessor(text).filter('region', 'EU').to_json()
```


Data and operations co-locate; intermediate variables disappear. **Watch out**: if the operations are *unrelated*, the class is artificial. The signal is *related operations on shared data*.


**AI-Layer**: agents apply this when prompted but rarely identify the opportunity. Human spots the cohesion; agent does the split.


## 9.12 Refactoring 12: Decompose Conditional


**Signal**: the *what* (condition) and the *how* (branch action) are tangled together; the reader must understand both at once.


**Before / After**:


```
# Before: condition logic + branch logic mixed
def schedule_refund(order, current_date):
    if (order.status == 'completed' and
        (current_date - order.completed_at).days &#x3C; 30 and
        not order.has_been_refunded and
        order.payment_method != 'gift_card'):
        refund = order.total - (order.partial_refund_amount or 0)
        if order.customer.tier != 'enterprise':
            refund = refund * 0.95
        return process_refund(order, refund)
    return None

# After: named predicate, named action
def schedule_refund(order, current_date):
    if not is_eligible_for_refund(order, current_date):
        return None
    return process_refund(order, compute_refund_amount(order))

def is_eligible_for_refund(order, current_date):
    return (order.status == 'completed'
            and (current_date - order.completed_at).days &#x3C; 30
            and not order.has_been_refunded
            and order.payment_method != 'gift_card')

def compute_refund_amount(order):
    base = order.total - (order.partial_refund_amount or 0)
    return base * 0.95 if order.customer.tier != 'enterprise' else base
```


Condition and action each get a name; both are testable independently; `schedule_refund` becomes a clean three-step process.


**AI-Layer**: agents apply this well. Risk: over-decomposition; a simple `if x > 0` does not need a named predicate.


## 9.13 Applying the twelve as a discipline


The twelve refactorings form a working engineer's reflex set. After a few months of deliberate practice, you apply them without thinking: you see the signal, you apply the refactoring, you run the tests, you commit.


### The deliberate-practice phase


For the first two-three months of practicing the twelve:


1. **Keep a paper or note of the twelve.** Refer to it during refactoring sessions.
2. **For each PR you open**, ask: which of the twelve could apply to the code I changed? Apply at least one if applicable; commit it as a separate refactoring commit.
3. **In code review**, suggest one of the twelve to authors. Be specific: "Consider Extract Function on the validation block."
4. **In your notebook (Chapter 2)**, record interesting applications: the signal, the refactoring, the result.


After two-three months, the list moves from your paper into your head, and the practice becomes reflexive.


### The AI-Layer pattern


For each refactoring, the AI-Layer note specified what AI does well and what humans must direct. The general pattern:


- **AI excels at mechanical execution.** Once the refactoring is identified, the AI applies it across many sites quickly. Renames, extracts, inlines, moves at the file level: all fast.
- **AI is unreliable at identifying when the refactoring applies.** The signal recognition is human work; the agent rarely says "this code has the X smell, you should apply Y."
- **AI is unreliable at granularity.** The agent tends to over-apply Extract Function (producing many tiny functions) and Replace Conditional with Polymorphism (producing many small classes). The human's judgment is needed for the granularity.


The 2026 workflow: human identifies, AI executes, human reviews. This is faster than humans doing both ends and safer than letting AI do both.


## 9.14 Exercises


### Concept Check


**Q1.** Reading a 180-line file `csv_utils.py`, you find:


- one function `process_csv(text)` that internally has three labeled sections (`# parse`, `# validate`, `# transform`) totalling 95 lines;
- five top-level functions `parse_csv_rows`, `find_csv_column`, `filter_csv_by_value`, `csv_to_json`, `validate_csv_schema` that each take a `rows: list[list[str]]` argument and operate on it differently.


Which of the twelve refactorings would you apply to each, and in what order? Why?


Hint
One pattern is *cohesion within a single function* (extraction); the other is *cohesion across functions that share data* (combination).


**Answer:**


- For `process_csv(text)`: apply **Extract Function** (Refactoring 1). The three labeled sections are candidates that already name themselves. Pull each out as `_parse_csv`, `_validate_csv`, `_transform_csv`. After extraction, `process_csv` reads as a three-step pipeline; each helper is independently testable.
- For the five top-level functions all taking `rows`: apply **Combine Functions into Class** (Refactoring 11). The shared `rows` data threading through five separate functions is the signal. Wrap in a `CsvProcessor` class that owns the rows; methods become `parse`, `find_column`, `filter_by`, `to_json`, `validate_schema`. Calls become chainable: `CsvProcessor(text).filter_by('region', 'EU').to_json()`.


Order matters: do **Combine first**, then **Extract within each method as needed**. The Combine surfaces the shared concept (`CsvProcessor`); methods then become natural homes for extracted helpers. Doing Extract first on the five functions before Combining produces a mess of orphan helpers; Combining first organizes them.


The deeper point: the two refactorings address *different cohesion problems*. Extract solves cohesion *within* a single function (sections that should be named). Combine solves cohesion *across* functions (shared data that wants a home). When a file has both problems; as this one does; they compose, not compete.


**Q2.** Replace Conditional with Polymorphism is often over-applied. When is it the wrong choice?


Hint
§9.5's "added abstraction for added flexibility" trade-off.


**Answer:** It is the wrong choice when: (a) the conditional appears in only one place (no repetition to consolidate); (b) the cases are stable and unlikely to grow (no need to enable extension); (c) the case logic is small and the polymorphism adds more boilerplate than it removes; (d) the language has good alternative constructs (sum types, pattern matching, lookup tables) that fit the problem better.


A common 2026 alternative is a lookup table: `SHIPPING_COSTS = {'standard': 5.99, 'express': 14.99, ...}` is shorter than a polymorphic class hierarchy and clearer for purely data-driven cases. Polymorphism is appropriate when each case has *behavior* that varies, not just data. Conflating the two is the over-application failure mode.


**Q3.** Inline Function is the inverse of Extract Function. When would you inline a function that someone else extracted?


Hint
Extraction is justified when the name adds clarity; inlining is justified when the name does not.


**Answer:** Inline when: (a) the extracted function is called only once and the call site is no clearer than the inlined body; (b) the function's name is misleading (the body does more or less than the name suggests); (c) the function's body is shorter than its declaration overhead (a one-line function named with three words may not earn its weight); (d) the function's existence implies a stable abstraction that has not materialized (e.g. a function named `applyDiscount` that does one thing and is only called once).


The discipline is to ask whether the function-as-a-name *adds information*. If the name is a synonym for the body's mechanics, the function is fog; inline it. If the name introduces a domain concept that the call site cannot express without it, keep the function.


**Q4.** Your team has a 4-year-old codebase. You are reviewing a PR that fixes a bug in a function called `process(data)` and includes 25 changed lines plus 14 new test cases. The reviewer comments: "Nice fix. While you're here, would you also rename `process` to `compute_eligibility_score`? You'll need IDE help to update the 87 call sites, but it's two minutes of mechanical work." The PR author replies: "That's scope creep, and renames are cosmetic; let's do that in a separate PR if we ever need to." Who is right? What is the *quantitative* case for or against the rename being part of this PR?


Hint
A name is read many more times than it is written. Multiply across the codebase's lifetime.


**Answer:** The reviewer is right; the author is undervaluing the rename in a specific way that is easy to fall into.


The quantitative case: the function is called 87 times. Every reader of every one of those 87 sites pays a small cognitive tax to translate "`process(data)`" into "what does this actually compute?" Suppose the tax is 3 seconds per read for someone familiar with the codebase, and 15 seconds for a new engineer who has to follow the function definition to confirm what it does. Suppose the codebase will exist for 3 more years with 6 engineers averaging 2 reads of any given call site per year. That is `87 × 6 × 2 × 3 = 3,132 seconds` ≈ **52 minutes of cumulative reader tax** in the optimistic case (familiar readers only). Add new-engineer reads and the number climbs to several hours.


The cost of the rename today: ~2 minutes of mechanical work plus 5 minutes of review.


The author's "scope creep" framing misses that this *is* a Boy Scout Rule case (Chapter 20): a small improvement on code you are already touching, aligned with the substantive change. It would be scope creep only if it were a *large* refactor or *unrelated* to the function the PR is fixing. Renaming a function whose bug you are fixing, while you have the IDE tools open and the test suite green, is the canonical Boy Scout improvement.


The author's "renames are cosmetic" framing is wrong in the deeper sense: names are read more than they are written. The asymmetry between writer-cost and reader-cost is what makes naming the most underrated refactoring. Chapter 18 develops this in detail; the reviewer in this scenario is applying it correctly.


A defensible compromise: the rename can be a separate commit *within the same PR*; atomic, separately revertable, but landing together with the fix. Best of both arguments.


### Application Problems


**Q5.** Identify three places in your codebase where Extract Function would improve clarity. For each, propose the function name and the boundaries of the extraction.


Hint
Look for functions with comment-separated sections or functions over 50 lines.


**Answer:** This is an open exercise. Common findings:


- A function with comments like `# Step 1: validate`, `# Step 2: process`, `# Step 3: save`. Each comment is a candidate function name. Extract three functions.
- A function with a 20-line nested loop that computes a derived value. The loop is a candidate for extraction into a function whose name describes the computation.
- A long error-handling block at the end of a function. The error logic can often be extracted into a `_handle_X_error` helper, leaving the happy path clean.


For each, the proposed boundary is the smallest enclosing block that has a coherent purpose; the name is the purpose stated as an imperative verb phrase.


**Q6.** Take a class in your codebase that takes more than 5 parameters in its constructor. Apply Introduce Parameter Object. Show the before and after, and discuss whether the change improves readability.


Hint
The parameter object should group logically; arbitrary grouping is worse than no grouping.


**Answer:** This is an open exercise. Common pattern: a class `Order` with constructor parameters `customer_id, item_skus, item_quantities, shipping_..., billing_..., payment_..., ...` (many parameters). The natural groupings are: items (a list of `OrderItem` with sku+quantity), shipping address, billing address, payment. After applying Introduce Parameter Object, the constructor takes four parameters: `customer_id, items, shipping_address, billing_address, payment` (five). The reader sees five concepts instead of a wall of parameters.


The readability improvement is real when the groupings are *natural* (the parameters truly belong together in a domain sense). It is artificial when the groupings are arbitrary (random pairs of parameters wrapped in a struct named `Bundle1`). The discipline is to find the natural groupings; if they are not natural, do not force the refactor.


**Q7.** Use an AI agent to apply Extract Function to a long function in your codebase. Review the result. Did the agent choose good function names? Good boundaries? Did it over-extract?


Hint
The most common failure mode is over-extraction: many three-line functions that fragment readability.


**Answer:** This is an open exercise. Common findings: the agent extracts boundaries that mostly match what a human would extract, with one or two over-extractions (a single comparison turned into a two-line function); the agent's chosen names are sometimes generic (`processStep1`, `processStep2`) when the human would name in domain terms (`validateInputs`, `applyDiscount`).


The fix is interactive: ask the agent to rename the generic functions in domain terms; ask the agent to inline the smallest extractions. The total cycle is fast; the result is a cleaner refactor than either human-alone or agent-alone would produce.


### Think Deeper


**Q8.** Defend or refute: "In 2026, AI agents make refactoring so cheap that engineers should apply the twelve refactorings as aggressively as possible." What is the cost of aggressive refactoring?


**Discussion:** For: AI makes the mechanical part of refactoring nearly free; the bottleneck moves to identification and judgment, both of which improve with practice; aggressive refactoring produces a cleaner codebase that compounds in maintainability.


Against: aggressive refactoring without judgment produces *change for change's sake*; each refactor has a review cost, a merge-conflict cost for adjacent in-flight branches, and a risk cost (even with tests). The total cost of refactoring is not zero; it includes the human review and the system-wide ripple. AI-driven aggressive refactoring can flood the team with PRs that overwhelm review capacity.


The synthesis: refactor as the codebase guides you, not as a deliberate program separate from the work. Apply the twelve when you touch code anyway; do not schedule "refactoring sprints" of pure refactoring. The Boy Scout Rule (Chapter 20) is the principled version: leave the code a little better than you found it, on each PR, without making refactoring the whole point.


**Q9.** The chapter argues for twelve refactorings as the working engineer's reflex set. Are there refactorings outside the twelve that you would add for your specific codebase? Are there twelve that you would demote?


**Discussion:** Codebase-specific candidates that might be added in 2026:


- **Replace Class with Module Functions** (especially in Rust, Go, Python contexts where idiomatic code is module-level functions, not classes).
- **Introduce Result Type** (in TypeScript or Python, replacing `throw`/`raise` with explicit `Result&#x3C;T, E>` types).
- **Extract Type Alias** (in TypeScript, where complex types repeat).
- **Replace Mock with Fake** (per Chapter 7, in codebases migrating away from mock-heavy tests).


Codebase-specific candidates that might be demoted:


- **Combine Functions into Class** (if the codebase is functional-first; the natural unit is functions, not classes).
- **Replace Conditional with Polymorphism** (if the codebase uses sum types or pattern matching idiomatically; polymorphism is the wrong tool).


The general lesson: the twelve is a starting set, not a fixed set. Adopt them, practice them, then adjust for your codebase's idiom. The discipline of *knowing your reflex set* is the durable skill; the specific list is the codebase-specific instance.


## Chapter Summary


The twelve refactorings (§§9.1-9.12) are the working engineer's reflex set: Extract Function, Inline Function, Rename, Move, Replace Conditional with Polymorphism, Replace Magic Number with Constant, Extract Class, Replace Inheritance with Composition, Introduce Parameter Object, Replace Loop with Pipeline, Combine Functions into Class, Decompose Conditional. Each has a signal that triggers it, a mechanical execution, and an AI-Layer note about what AI does well and what humans must direct.


The deliberate-practice phase (§9.13) of three months turns the list from paper into reflex. After the phase, the engineer applies the refactorings as they touch the code; the codebase compounds in maintainability without scheduled refactoring sprints.


The AI-Layer pattern across the twelve: AI excels at mechanical execution but is unreliable at identifying when refactoring applies and at granularity. The 2026 workflow is human identifies, AI executes, human reviews. This is the pattern that scales the discipline without losing judgment.


Chapter 10 takes the next step: refactoring under test. The twelve refactorings are safe to apply only when the test suite catches regressions; without tests, refactoring is rewriting with risk. The chapter develops the characterization-test pattern for legacy code (where tests are absent) and the safety-net story that makes the twelve usable at scale.


### Three Takeaways


1. **Keep Appendix B's pocket reference visible for three months.** Tape it next to your monitor. Look for the signals during every PR; apply the matching move; commit it separately. The list moves from paper into your reflexes by month three.
2. **On every PR you open, apply at least one of the twelve to adjacent code.** Boy-Scout-Rule scale (Chapter 20), not a separate refactor PR. Three extracted helpers and a magic-number-to-constant compounds across a year of PRs.
3. **When you ask an agent to refactor, name the specific move and the lines.** "Apply Extract Function on lines 45–72; name the helper `compute_proration_for_partial_refund`. Do not modify other files." Vague prompts produce vague refactors; named moves produce reliable ones.

© Socratopia — socratopia.app← PreviousTDD vs Test-After — The Honest DebateNext →Refactoring Under Test — The Safety Net Story•*Tape the appendix pocket reference next to your monitor for three months and apply at least one of the twelve to adjacent code on every PR you open — Boy-Scout-Rule scale, not a separate refactor PR. By month three the list moves from paper into reflex. Want to run that three months together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10: Refactoring Under Test — The Safety Net Story


A 2,400-line file in the Trellis monolith contained the `OrderProcessor` class. It had been written in 2018, modified by approximately fifteen engineers over six years, and was the source of about a third of the team's bug reports. Asher's manager asked him in early 2026: "Can you refactor it?" Asher's answer: "Yes, but the file has 8% test coverage. I need to characterize it first."


Asher spent the next two weeks not refactoring. He wrote 47 characterization tests that locked in the current behavior of `OrderProcessor`. Some of those tests revealed bugs (behaviors that the team had assumed were intentional but were actually accidental); those bugs were filed and prioritized separately. The remaining 41 tests passed against the existing code. Then Asher refactored. The refactor took three weeks. Throughout, the 41 tests stayed green; whenever they went red, the refactor was rolled back to the last green state. At the end of five weeks, `OrderProcessor` was 1,400 lines distributed across four focused classes. The bug rate from that module dropped by roughly two-thirds in the following quarter.


This chapter is about that pattern: refactoring under test, characterization tests, and the safety net that makes the twelve refactorings of Chapter 9 usable at scale. Without a safety net, refactoring is rewriting with risk. With one, it is a near-mechanical discipline.


## 10.1 Tests enable refactoring, not the reverse


A common misconception is that good tests are a *result* of good refactoring. The truth is the reverse: good tests are a *prerequisite* for good refactoring. Without tests, every refactor is a leap of faith; with tests, every refactor is a controlled experiment with a clear pass/fail signal.


### Definition: Refactoring Under Test


Refactoring under test is the discipline of restructuring code while a test suite continuously verifies that behavior is preserved. The test suite is the *oracle* against which each refactoring step is checked; a refactor that breaks tests is by definition not behavior-preserving and must be revisited.


In plain language: tests tell you when you broke something. Without that signal, you cannot tell whether a refactor preserved behavior; you can only hope. Hope is not a safety net.


### The compound effect


Tests and refactoring compound. As refactorings extract functions, the tests can become more focused (testing the extracted function in isolation). As tests become more focused, refactorings can be smaller (because the test surface is smaller). The two disciplines pull each other along.


The opposite is also true: poor tests make refactoring fearful; fearful refactoring leaves the code messy; messy code is harder to test. The downward spiral is real, and the way out is to invest in tests *before* refactoring, not concurrently.


## 10.2 The characterization test pattern


When inheriting legacy code with low test coverage, you cannot refactor safely until you have tests. The natural impulse is to write tests for "what the code *should* do." This is wrong; you do not yet know what the code should do, because the code itself is the documentation.


The correct first step is *characterization*: writing tests for what the code *currently does*, with no judgment about whether that is correct. The tests lock in the current behavior so that refactoring preserves it. After refactoring, separate work can distinguish "behaviors we want to keep" from "bugs we should fix."


### Definition: Characterization Test


A characterization test is a test written *after* the code, with no opinion about correctness, whose purpose is to lock in the current behavior. The test acts as a regression detector: changes that alter behavior fail the test, even if those changes might be improvements.


In plain language: run the code, observe what it does, write a test that asserts what it does. Do not assume the behavior is correct. Do not assume the behavior is incorrect. Just lock it in.


### The mechanics


Suppose you have a function `compute_late_fee(invoice, current_date)` with no tests. Step-by-step:


1. **Invoke the function with realistic inputs.** Pick inputs that exercise different code paths: an invoice not yet due, an invoice 30 days late, an invoice 100 days late, an invoice with a partial payment.
2. **Observe the outputs.** Print or log them. Do not yet assert anything.
3. **For each observed output, write a test that asserts that output.**


```
def test_characterize_late_fee_30_days():
    invoice = Invoice(total=100, due_date=date(2026, 5, 1), paid=0)
    fee = compute_late_fee(invoice, current_date=date(2026, 5, 31))
    assert fee == 5  # observed, locked in
```


1. **Repeat for many input combinations** until you have confidence the major code paths are exercised. Use coverage tools to verify; aim for 80%+ line coverage on the function.


2. **For surprising outputs, file a separate ticket** marking the behavior as "characterized, suspected bug." Do not fix it during characterization; the goal is locking in, not improving.


After characterization, the function's behavior is encoded in the test suite. Refactoring becomes safe: any change that alters behavior fails a test.


### The "is this a bug?" question


During characterization, you will find outputs that surprise you. Two classes:


- **Genuine bugs**: behaviors that no one wanted and that are causing visible problems (incorrect amounts, missed cases). File and fix separately.
- **Vestigial behaviors**: behaviors that no one *currently* wants but that downstream systems may depend on (a specific error message, a specific ordering, a quirky timezone behavior). Lock in for now; investigate before fixing.


The discipline is to distinguish these without yet fixing either. The temptation to fix as you go is real; resist it. A characterization phase that mixes in fixes is no longer a characterization phase; it is a rewrite. Rewrites carry the risks the safety net was supposed to prevent.


## 10.3 The refactor-then-test versus test-then-refactor loop


In Chapter 8, we distinguished test-first from test-after. For refactoring of legacy code, the loop is *test-then-refactor*, repeated:


1. **Test**: write characterization tests for the function or class you intend to refactor. Confirm they pass against the current code.
2. **Refactor**: apply one of the twelve refactorings (Chapter 9). Run the tests.
3. **Green**: tests pass. Commit. Move on.
4. **Red**: tests fail. The refactor changed behavior. Either fix the refactor (if the change was unintended) or update the test (only if the change was intended and approved). Default to fixing the refactor.


The loop is faster than it sounds. Each cycle is small (one refactor, one test run). With good tests, the run is seconds; with slow tests, the run is minutes. Either way, the loop is much faster than the alternative (refactor blindly, find the bug in production weeks later).


### The "refactor first to test, then test, then refactor" pattern


A more elaborate pattern, useful for code that is currently un-testable:


1. **Refactor to enable testing.** The code currently has hidden dependencies, hard-coded I/O, or other obstacles to testing. Apply small, *safe* refactorings (mostly Rename and Extract Function from Chapter 9) to expose the code's surface. These refactorings should be near-mechanical; the risk of breaking behavior is low.
2. **Test.** Now that the surface is exposed, write characterization tests.
3. **Refactor.** With tests in place, apply the more substantive refactorings.


This pattern is the *bootstrap* for refactoring untestable code. The trick is that step 1 must be safe enough that you do not need tests to do it; the chosen refactorings are the mechanical ones that any competent IDE or AI agent can apply reliably.


Asher used this pattern on the `OrderProcessor`. Step 1: rename a few methods to expose their purpose; extract a few obvious helper functions to make the call boundaries clearer. Step 2: characterization tests on the now-clearer interface. Step 3: the substantive refactors (Extract Class, Replace Inheritance with Composition, Decompose Conditional).


## 10.4 The AI-Layer: AI as refactor multiplier, human as trust source


In 2026, AI agents can apply the twelve refactorings at speed. A human-driven refactor that took Asher three weeks in 2024 might take three days in 2026 with AI assistance: the agent does the mechanical execution, the human directs and reviews.


The new bottleneck is *trust*. When the agent says "I refactored this class; the tests pass," you must verify:


- Did the tests actually pass? (Often yes, but sometimes the agent ran them locally and the result has not been verified by you.)
- Were the tests strong enough? (The agent's "tests pass" guarantees nothing if the tests are weak. Mutation testing, Chapter 6, becomes important here.)
- Were any tests modified during the refactor? (A refactor that modifies tests to make them pass is not behavior-preserving; the tests were the oracle and the agent moved the oracle.)
- Did the agent change behavior the tests did not cover? (The tests have coverage gaps; the agent may have changed an untested behavior. Coverage tools and human review compensate.)


### The agent-refactor workflow


Asher's workflow at Trellis in 2026:


1. **Characterize**: write characterization tests yourself, with AI assistance only for boilerplate. The tests must be the human's understanding of the current behavior, not the agent's interpretation.
2. **Run mutation testing**: confirm the tests have decent kill rates. Strengthen weak tests before continuing.
3. **Refactor with the agent**: ask the agent to apply specific refactorings (Extract Function from these lines, Replace Conditional with Polymorphism for this chain). Be specific about what; let the agent do the how.
4. **Verify**: run the tests, check the diff, confirm no test files were modified during the refactor (use `git diff -- tests/` to inspect).
5. **Review the structural diff**: even if the tests pass, look at the refactor at a structural level. Are the new functions named well? Are the boundaries sensible? The agent's mechanical work needs human review for *taste*.
6. **Commit per refactor**: each application of one refactoring is one commit (Chapter 3, atomic commits). Do not bundle.


This workflow is faster than the human-only version (because the agent does the typing) and safer than the agent-only version (because the human owns the tests and the review).


### Common Misconception


A common misconception is "if the tests pass, the refactor is safe." The mistake is treating tests as ground truth. Tests are *one* signal; coverage is another; mutation score is another; human review is the fourth. The combined picture is what makes refactoring safe; any one signal alone can be fooled.


A specific way this misconception bites: an agent applies a "refactor" that introduces a subtle behavior change. The tests do not cover that behavior. The tests pass; the agent reports success; the change ships; production breaks weeks later. The fix is to read the diff, not just the test result.


## 10.5 The safety-net economics


The investment in characterization and tests is upfront; the payoff is distributed across every later refactor. The economics:


- **Without safety net**: each refactor takes time T; each refactor has a probability p of introducing a bug; the cost of a bug is C. Expected cost per refactor: T + p × C. For p = 0.1 and C = 10×T, the expected cost is 2T.
- **With safety net**: initial test investment is N × T (where N is the number of characterization tests, often 10-50); each refactor takes T (or less, with AI); each refactor has probability p' &#x3C;&#x3C; p of introducing a bug.


The break-even point is roughly when the saved bug-cost exceeds the test investment. For a heavily-refactored module, this is usually within a few refactors. For a module that is touched twice a year, the math may not favor full characterization; pick the modules carefully.


Asher's `OrderProcessor` was a clear win. The module was being changed multiple times per sprint; the bug rate before characterization was high; the five-week investment paid back within two months in reduced bug costs alone.


The economics also favor the safety net for *AI-assisted* refactoring. The agent is fast but not always right; the test suite is the discriminator between fast-and-right and fast-and-wrong. Without the discriminator, fast refactoring is fast *risky* refactoring.


## 10.6 What to do when characterization is impossible


Sometimes characterization is impractical. Common reasons:


- The code has many external side effects that cannot be observed in tests (network calls, file system writes to non-deterministic paths, time-dependent behavior with no clock injection).
- The code's behavior depends on data that cannot be reproduced in tests (huge production datasets, third-party API behavior with no fake).
- The code is intrinsically non-deterministic (race conditions, randomness without seeding).


In these cases:


1. **Refactor to enable observation.** Inject the clock, inject the filesystem, inject the random source. These are themselves small refactorings (Introduce Parameter Object on the clock, for example). After the refactor, characterization is possible.
2. **Use shadow traffic in production.** Deploy the refactored code alongside the original; route a percentage of traffic through both; compare outputs. The comparison is the test. This is heavy infrastructure but works for systems where unit-test characterization is hopeless.
3. **Accept a narrower characterization.** Test what you can; leave the rest as a known gap; refactor cautiously; monitor production carefully after deploy.


The discipline is not "always full characterization." It is "characterize what you can; for what you cannot, use other signals; do not refactor blindly."


## 10.7 Working example: the OrderProcessor refactor


The opening vignette is a fictional but representative example. The detailed timeline:


**Week 1: Bootstrap refactors.** Asher applies Rename (six methods renamed to expose their purpose), Extract Function (three obvious helpers extracted). No tests yet; the refactorings are mechanical and the IDE confirms them. Each is a separate commit.


**Week 2: Characterization.** Asher writes 47 characterization tests. The tests cover the main code paths: order creation, validation, discount application, payment processing, fulfillment. Coverage reaches 78%. Two tests fail on first write because the observed behavior contradicts what the team assumed; Asher files those as separate bug tickets and locks in the *current* behavior (with comments noting the suspected bugs).


**Week 3: Mutation testing.** Asher runs mutation testing on the now-tested `OrderProcessor`. The mutation score is 52%, lower than ideal but tolerable. He strengthens five tests where the surviving mutants suggest weak assertions; the score rises to 68%.


**Weeks 4-5: Refactoring.** Asher applies the substantive refactors:


- Extract Class (split `OrderProcessor` into `OrderValidator`, `DiscountCalculator`, `PaymentProcessor`, `FulfillmentDispatcher`).
- Replace Inheritance with Composition (the original class inherited from a base class with three unused methods; replace with a composition relationship).
- Replace Conditional with Polymorphism (the shipping-cost chain becomes a small hierarchy).
- Decompose Conditional (several large conditionals in the validation logic become named functions).


Throughout, the 47 characterization tests stay green. When they go red, Asher reverts the offending refactor, investigates, and retries. The total refactor time is two weeks of focused work, distributed across the actual three weeks (the rest is review, on-call, and other commitments).


**Outcome.** The module's line count drops from 2,400 to 1,400. The test suite has 47 tests; in the next sprint, the team adds another 20 unit tests for the newly-extracted classes (each easier to test in isolation than the original monolith). The bug rate in the next quarter drops by roughly two-thirds.


The total investment: five weeks of Asher's time plus follow-on test additions by the team. The payoff: ongoing reduction in bug rate, faster feature work in the module, and the next refactor (when needed) is much cheaper because the safety net is in place.


---


**Thread B; `calculateRefund`, stage 4: after first refactor**


The `calculateRefund` function from Chapter 2 was a 55-line monolith: validation, computation, and result-building were interleaved with no clear seams. Before the first refactor, it had 23 characterization tests recording its actual behavior.


The refactor, applied over two days:


```
def calculate_refund(order: Order, request: RefundRequest) -> RefundResult:
    validated = _validate_refund_request(order, request)
    amount = _compute_refund_amount(order, validated)
    return _build_result(order, amount)

def _validate_refund_request(order: Order, request: RefundRequest) -> ValidatedRequest:
    if order.refund_status == RefundStatus.FULL:
        raise InvalidStateError("Order already fully refunded")
    if request.amount &#x3C;= 0 or request.amount != request.amount:  # NaN guard
        raise ValueError(f"Invalid refund amount: {request.amount}")
    return ValidatedRequest(order=order, amount=request.amount)

def _compute_refund_amount(order: Order, validated: ValidatedRequest) -> Decimal:
    remaining = order.total - order.total_refunded
    return min(Decimal(str(validated.amount)), remaining)

def _build_result(order: Order, amount: Decimal) -> RefundResult:
    remaining_after = (order.total - order.total_refunded) - amount
    return RefundResult(
        order_id=order.id,
        amount=amount,
        currency=order.currency,
        status=RefundStatus.FULL if remaining_after == 0 else RefundStatus.PARTIAL,
    )
```


All 23 characterization tests pass. The main function shrank from 55 lines to 4. Each helper is independently testable. This is what refactoring under test buys: the same behavior, a better structure, and a test suite that proved nothing broke during the restructure.


---


## 10.8 Exercises


### Concept Check


**Q1.** You are about to refactor a 7-year-old function `compute_invoice_total(invoice, customer)`. Running it on a sample invoice gives `total = 1247.50`. You ask three teammates what the expected total *should* be:


- Teammate A: "I think it should be 1247.50. That's been right for years."
- Teammate B: "Actually I think it should be 1235.00. The discount logic was changed in 2022 and I'm not sure it was right."
- Teammate C: "I have no idea what the right number is. Whatever the function returns is the contract our customers have been billed on for years."


You have one afternoon. What test do you write before touching the function; a characterization test, a regression test, or a unit test of intended behavior? Why does the *type* of test you choose first matter so much?


Hint
A characterization test assumes nothing; a regression test assumes the prior behavior was wrong; a unit test of intended behavior assumes you already know what is right.


**Answer:** Write a **characterization test** that locks in `total == 1247.50`. Do not yet decide whether that number is "correct"; you do not know, and your teammates do not agree. The discipline is to *first* preserve current behavior so the refactor can be safe; *then* separately investigate whether the behavior is right.


Why the type matters: each kind of test embeds a different assumption.


- **Unit test of intended behavior**: assumes you know the right answer. If you write `assert compute_invoice_total(...) == 1235.00` (per teammate B's belief), you have just decided the refactor will change behavior; without consensus, without product input, possibly without justification. The "refactor" becomes a stealth behavior change, which is exactly what Chapter 10 warns against.
- **Regression test**: assumes the prior behavior was wrong, so it asserts the *new* desired behavior. Same problem: you cannot regression-test what nobody has agreed is regressed.
- **Characterization test**: assumes nothing about correctness; locks in current behavior; refactor is now safe because any change to behavior fails the test. *Separately*, you can investigate teammate B's suspicion via product, accounting, or customer-data inspection. If it turns out the 1247.50 is wrong, that is a new ticket, a new test, a new PR — not part of this refactor.


The discipline is delaying the judgment about correctness. The characterization test buys you time to refactor safely while the correctness question gets investigated separately.


**Q2.** Defend or refute: "If a refactor breaks a test, the test was wrong." When is this true, and when is it the warning sign of a bad refactor?


Hint
The default direction.


**Answer:** The default is the opposite: if a refactor breaks a test, the refactor changed behavior and is therefore not behavior-preserving. The refactor should be revisited or reverted. The test is the oracle; moving the oracle to suit the refactor is rewriting under cover of refactoring.


The exceptions: the test was over-coupled to implementation (asserted on internal call structure, asserted on private state, asserted on details that should not be part of the contract). In that case, the test is genuinely wrong: it was a brittle test that was preventing legitimate refactoring. Update the test to assert on observable behavior; the refactor stays.


Distinguishing the two cases: the broken test fails because (a) the observable result changed (refactor is wrong) versus (b) the internal mechanism changed but the observable result is identical (test is brittle). Run the production code with the refactor and the inputs from the test; if the output matches what the test expected, the test is brittle. If the output differs, the refactor is wrong.


**Q3.** Why is "refactor first to test, then test, then refactor" sometimes necessary? Give an example.


Hint
Some code is un-testable as currently written.


**Answer:** Necessary when the code is currently structured in a way that makes testing impossible or impractical, even for characterization. Common cases: a function that reads `current time` from a system call directly (cannot vary in tests), a function that makes an HTTP call to a hard-coded URL (cannot redirect in tests), a function with deeply nested logic where the interesting behavior is buried.


Example: a function `should_send_renewal_reminder(customer)` that reads `datetime.now()` directly and checks the customer's renewal date. To test it for arbitrary current dates, you must first refactor to take the current date as a parameter (Introduce Parameter Object or just an additional argument). After that small, mechanical refactor, characterization tests can vary the date and lock in the behavior. The substantive refactors come after.


The first-step refactors are chosen to be safe enough that they do not require tests: rename, extract pure helpers, inject side-effecting dependencies as parameters. These are the bootstrap operations that turn un-testable code into testable code.


**Q4.** Two engineering managers are debating the order of work for a 6-week project that involves refactoring a 2,500-line legacy payment module. Manager A says: "Spend two weeks writing tests, then four weeks refactoring." Manager B says: "Tests for code we are about to change are wasted work. Refactor first, then add tests after, only for the new shape." Which order is right, and what specific failure modes does each ordering produce or avoid? Frame your answer around a specific bug that would be caught by one approach and shipped by the other.


Hint
The tests-first / refactor-second ordering puts a safety net in place; the refactor-first ordering is a leap of faith.


**Answer:** Manager A is right; Manager B is making the most common refactoring mistake.


**Specific bug example:** suppose the legacy code rounds tax amounts using `Decimal.quantize(ROUND_HALF_EVEN)` (banker's rounding) in one place and `round()` (Python's built-in, banker's rounding at the language level but with floating-point quirks) in another. The two produce different results on edge cases like 0.125; sometimes 0.12, sometimes 0.13. The team has been billing customers correctly for years because both code paths happen to agree on the actual amounts the production data contains. A refactor "for consistency" might unify them to one rounding function, picking the wrong one, and silently re-rounding 0.1% of invoices going forward.


- **Manager A's order** catches this: the characterization tests written first will include real production-sample invoices that exercise both paths. When the refactor swaps rounding functions, one of those tests fails. The engineer pauses, investigates, discovers the two-path subtlety, makes an informed decision (probably "keep two rounding rules, add a comment explaining why").
- **Manager B's order** ships the bug: no tests exist to catch the rounding change. The refactor lands. The "tests added after" cover the refactored code's behavior; which is now subtly wrong. The bug surfaces three months later when a customer disputes a refund.


The deeper point: the engineer doing the refactor cannot know what subtleties the legacy code preserves. Characterization tests force the engineer to *observe* the current behavior before changing it; they lock in the subtleties before the refactor erases them. Refactor-first is hopeful: it bets that the engineer correctly identifies every important behavior. Test-first removes the bet.


Hope is not engineering. Manager A's two-week investment buys four weeks of safe refactoring; Manager B's "save the two weeks" pays them back to customers in incident response.


### Application Problems


**Q5.** Choose a function in your codebase with low test coverage. Write five characterization tests for it. Note any surprising behaviors you discover; do not fix them yet.


Hint
The five tests should cover different code paths; coverage tools can guide which paths are exercised.


**Answer:** This is an open exercise. A common finding: the five tests reveal that the function handles edge cases (negative inputs, empty inputs, very large inputs) in ways the team had not realized. Some are intentional; some are bugs; some are vestigial. Lock in the current behavior; file the suspected bugs separately.


The exercise builds the muscle of *observing without judging* during characterization. The judgment comes later; the lock-in comes first. After the exercise, the function can be refactored confidently because the safety net is in place.


**Q6.** Take a low-coverage module and apply the "refactor first to test, then test, then refactor" pattern. Do at least one small bootstrap refactor (Rename or Extract Function on something pure) before writing the characterization tests. Document the steps.


Hint
The bootstrap refactor should be one whose safety is guaranteed by the IDE or the AI agent, not by tests.


**Answer:** This is an open exercise. A typical sequence:


1. **Bootstrap**: Rename a method that has a misleading name. The IDE's rename tool guarantees safety.
2. **Bootstrap**: Extract a 30-line block into a helper function. The IDE's extract tool guarantees safety as long as no external dependencies are involved.
3. **Characterize**: write 5-10 tests on the newly-exposed surface (the renamed method and the extracted helper).
4. **Refactor**: apply Replace Conditional with Polymorphism (or whichever substantive refactor is appropriate) under the safety net.


The lesson: the bootstrap step is small, near-mechanical, and unblocks the test step. Without the bootstrap, the test step might require characterizing the function through a maze of intermediate state; with the bootstrap, the surface is clean.


**Q7.** Apply the AI-Layer refactor workflow from §10.4 to a real refactor. Have the agent perform the mechanical part of one of the twelve refactorings. Verify: did the agent modify any test files? Did all tests still pass? Did the agent introduce changes outside the requested scope?


Hint
Use `git diff -- tests/` and `git diff --stat` to inspect.


**Answer:** This is an open exercise. Common findings:


- The agent applied the requested refactor cleanly. Tests passed. No test file modifications. Diff was contained to the file(s) under refactor. ✅
- Or: the agent modified one test to "fix" a test that was asserting on internal call structure. ⚠️ Investigate: was the test brittle (in which case the modification is legitimate), or did the agent change the oracle to make the refactor pass (in which case the modification is wrong and must be reverted)?
- Or: the agent introduced a refactor outside the requested scope (renamed an unrelated function while applying Extract Function on the requested code). ⚠️ Discard the out-of-scope changes; the diff must match the request.


The verification step is essential. Without it, the agent's "the refactor is done" claim is unverified. With it, the agent's work is reviewable as if a junior engineer had done it.


### Think Deeper


**Q8.** Argue: "AI agents are the most important refactoring tool of 2026." Counter-argue: "AI agents are dangerous refactoring tools without a strong safety net." Synthesize.


**Discussion:** Pro-importance: AI makes the mechanical execution near-free; the twelve refactorings can be applied across the codebase in days where they used to take months. The codebase improves faster. Engineers who use AI for mechanical refactoring multiply their productivity on this dimension.


Pro-danger: AI agents apply refactorings without judgment about scope, granularity, or appropriateness. An agent given the prompt "refactor this class" may make ten changes, only two of which were good ideas. Without a strong test suite as a discriminator, the bad changes ship alongside the good ones. The codebase appears improved (it is shorter, has more functions, has more polymorphism) but is actually worse.


The synthesis: AI is a multiplier on what you already have. With a strong test suite (Chapters 5-7) and the human discipline of identifying which refactorings apply (Chapter 9), AI makes refactoring dramatically faster and safer. Without those prerequisites, AI accelerates the descent into a worse codebase. The discipline is to invest in tests first, in judgment second, in AI third. The order matters.


**Q9.** When is full characterization too expensive? Describe a module where the cost-benefit favors limited or no characterization, and what discipline you would use instead.


**Discussion:** Full characterization is too expensive when:


- The module is rarely touched (twice a year). The break-even point for characterization is far away; the test investment may never pay back.
- The module is scheduled for deletion within a quarter. Characterizing code that is about to disappear is wasted work.
- The module's behavior is intrinsically hard to test (heavy I/O, deep external dependencies, non-deterministic computation). The cost of building characterization infrastructure exceeds the value.
- The module's bugs are caught by other signals (production monitoring, customer reports). The marginal test value is low because the existing signals are sufficient.


Alternative disciplines:


- **Targeted testing**: characterize only the specific behavior being refactored, not the whole module. Smaller investment; smaller safety net; smaller scope of refactor.
- **Shadow traffic**: deploy the new version alongside the old; compare outputs in production. Heavy infrastructure but works for systems with hard-to-characterize behavior.
- **Cautious refactoring with monitoring**: refactor without full characterization, but watch production metrics carefully after deploy; revert on any anomaly. The discipline depends on having good monitoring (Chapter 19 deepens this).
- **Do not refactor**: accept the module as it is. Sometimes the right answer is to leave the code alone and let it eventually be replaced by something else entirely.


The discipline is *cost-benefit at the module level*, not a universal "always characterize" rule. The universal rule is the failure mode: spending five weeks characterizing a module that gets touched twice a year is wasted work; the time was better spent on a module that gets touched daily.


## Chapter Summary


Tests enable refactoring (§10.1). Without tests, refactoring is rewriting with risk; with tests, it is a controlled discipline. The two compound: better tests enable smaller refactors; smaller refactors enable focused tests.


The characterization test pattern (§10.2) is the way into untested code. Observe, lock in, and resist the temptation to "fix" surprises during characterization; the goal is preservation, not improvement. After characterization, refactoring is safe because the test suite is the oracle.


The test-then-refactor loop (§10.3) is the basic cycle; the refactor-first-to-test variant is the bootstrap for currently-untestable code. The choice depends on whether the code's surface is observable from the outside.


The AI-Layer (§10.4) makes refactoring much faster but introduces the new bottleneck of *trust*. The verification discipline (run the tests, check the diff, confirm no test modifications, review structurally) is the safeguard. AI is a multiplier on what you already have; without tests, AI is dangerous; with tests, AI is fast.


The safety-net economics (§10.5) favor characterization for any module that is changed more than a few times per quarter; the upfront cost amortizes across many refactors. For rarely-touched modules, alternative disciplines (targeted testing, shadow traffic, cautious refactoring with monitoring) may fit better.


Chapter 11 takes refactoring to its largest scale: the six-month parallel-paths refactor with feature flags. The discipline scales but the patterns shift; the Strangler Fig pattern from Chapter 20 becomes the dominant move, and feature flags (Chapter 4) become the safety mechanism that lets the new path coexist with the old. Together, Chapters 9-11 cover the refactoring spectrum from the twelve mechanical moves to the multi-month strategic refactor.


### Three Takeaways


1. **Before your next refactor of a low-coverage module, write characterization tests first.** Observe, lock in, do not fix surprises during characterization. Refactor only when the safety net is in place; revert immediately if a test goes red.
2. **After any agent-driven refactor, run `git diff -- tests/` to confirm no test files were modified.** A refactor that moves the oracle is a rewrite in disguise. The test files should be unchanged or only added-to, never silently altered.
3. **Use the safety-net economics filter on every refactor proposal.** Module touched twice a year? Characterization probably does not pay back; do something targeted or leave it. Module touched twice a sprint? Characterize aggressively; the investment amortizes in weeks.

© Socratopia — socratopia.app← PreviousThe 12 Refactorings That Pay for ThemselvesNext →Big Refactors with Feature Flags•*The takeaway to adopt immediately — after any agent-driven refactor, run git diff against the tests directory and confirm no test files were silently modified. A refactor that moves the oracle is a rewrite in disguise; the test suite should be unchanged or only added to.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Big Refactors with Feature Flags


The Trellis monolith's billing subsystem was written in 2018 against a Stripe API version that has since been deprecated three times. By 2025, the billing code was a tangle of compatibility shims: an `if/else` for each of three historical API versions, three different webhook signature verifiers, four different ways to format dollar amounts. The engineers who wrote each layer were no longer at Trellis. The code worked, but every billing-related change took weeks of careful archaeology.


In early 2025, Asher proposed a six-month refactor: replace the billing subsystem with a clean implementation against the current Stripe API. The proposal was met with the standard objection: "We can't take six months without shipping anything." Asher's counter-proposal was the parallel-paths strategy: build the new subsystem alongside the old, run them simultaneously, compare outputs, and migrate traffic gradually behind a feature flag. The team ships throughout; the old subsystem is the safety net; the new subsystem grows in confidence before becoming primary.


By the end of 2025, the migration was complete. The old code path was deleted. No customer-visible incident occurred during the six months. The team's mean time to ship a billing change dropped from two weeks to two days. This chapter is about that pattern: the multi-month refactor that is too big for the test-then-refactor loop of Chapter 10, and the techniques that make it feasible.


## 11.1 When a six-month refactor pays


Not every legacy subsystem needs a six-month refactor. The work is expensive; the discipline is real; the team's bandwidth is finite. The decision criteria for committing:


### The refactor pays when:


- **The subsystem is changed frequently.** A subsystem touched daily by multiple teams pays back the refactor quickly through reduced friction per change.
- **The accumulated debt is dragging velocity measurably.** If the team's lead time to ship in this subsystem is significantly higher than elsewhere, and the gap traces to the subsystem's structure, the refactor pays.
- **The current structure prevents an upcoming change.** A planned migration, a new feature, or a regulatory requirement cannot be implemented within the current structure.
- **The original assumptions are gone.** The world changed; the code remembers the old world. Stripe API v2 was the right choice in 2018; it is wrong in 2025.


### The refactor does not pay when:


- **The subsystem is rarely changed.** Refactoring code that nobody touches is unmotivated effort.
- **The team lacks the bandwidth.** A six-month refactor with no slack in the team's schedule produces friction, conflict, and unfinished work.
- **The replacement architecture is unclear.** Without a clear target, the refactor is exploratory; six-month exploratory refactors usually fail.
- **The risk of mid-refactor abandonment is high.** Teams that have abandoned previous big refactors should not start another; they need a smaller pattern (Chapter 20's Boy Scout Rule or Strangler Fig).


Asher's billing refactor met all four "pays" criteria; the team allocated the bandwidth; the target architecture was clear (Stripe API current version, fewer layers of compatibility). The decision was defensible.


## 11.2 The parallel-paths strategy


The core technique for a big refactor is *parallel paths*: build the new system alongside the old, run them simultaneously, and migrate traffic gradually.


### Definition: Parallel Paths


The parallel-paths strategy runs two implementations of the same functionality simultaneously: the old (production) path and the new (refactored) path. Requests can be routed to either path based on a feature flag; outputs can be compared between paths for verification; traffic can be shifted gradually as confidence grows.


In plain language: instead of one path that you replace all at once, two paths that coexist while you migrate. The old path stays as the safety net; the new path grows until it is ready to become primary; the old path is deleted when the new path is proven.


### The mechanics


The team builds an abstraction layer above the subsystem. Requests enter the abstraction; the abstraction dispatches to either the old or the new implementation based on a feature flag (Chapter 4). The output is returned to the caller; in dual-run mode, both implementations execute and outputs are compared (the *shadow read* pattern).


```
class BillingService:
    def __init__(self, old_impl, new_impl, flag_provider):
        self._old = old_impl
        self._new = new_impl
        self._flags = flag_provider

    def charge_customer(self, customer, amount):
        if self._flags.is_on('billing_new_impl', customer_id=customer.id):
            # New path is primary; old path runs as shadow if dual_run enabled
            new_result = self._new.charge_customer(customer, amount)
            if self._flags.is_on('billing_shadow_read', customer_id=customer.id):
                try:
                    old_result = self._old.charge_customer(customer, amount)
                    self._compare_results(new_result, old_result)
                except Exception:
                    pass  # shadow failures don't affect the primary path
            return new_result
        return self._old.charge_customer(customer, amount)
```


The flag (`billing_new_impl`) controls which path is primary. The second flag (`billing_shadow_read`) controls whether the other path also runs for comparison. By tuning the flags, the team can:


- Phase 1: 100% old, no shadow. Baseline.
- Phase 2: 100% old, shadow on 1% of traffic. New path runs without affecting production; outputs are compared.
- Phase 3: 100% old, shadow on 100% of traffic. Comprehensive comparison.
- Phase 4: 1% new (canary), 99% old. The new path serves real traffic for a small slice.
- Phase 5: 10% new, 90% old. Larger canary.
- Phase 6: 50/50. Half the traffic on each.
- Phase 7: 100% new. Old path still exists but unused.
- Phase 8: Old path deleted.


Each phase has metrics: error rates, latencies, output mismatches in shadow mode. A phase that introduces problems triggers a rollback to the previous phase; the team investigates before advancing.


### The shadow-read comparison


When both paths run, the comparison logic is critical. Naive equality may fail because the two paths may differ in non-essential details (an internal ID, a timestamp formatted differently). The comparison must focus on *observable contract*:


```
def _compare_results(self, new, old):
    if new.amount != old.amount:
        self._log_mismatch('amount', new, old)
    if new.currency != old.currency:
        self._log_mismatch('currency', new, old)
    if new.status != old.status:
        self._log_mismatch('status', new, old)
    # Ignore internal IDs, timestamps that may differ harmlessly
```


The mismatches are logged with enough context to investigate (the inputs, both outputs, any environmental variables). A spike in mismatches triggers an alert; investigation reveals whether the new path has a bug or the comparison logic was wrong.


## 11.3 Feature flags as the safety mechanism


The feature flags in §11.2 are the safety mechanism. A bug in the new path can be neutralized in seconds by flipping the flag back to the old path; no deploy, no rebuild, no incident escalation.


This is the property that makes the multi-month refactor feasible. Without flags, every phase change is a deployment; the team must coordinate deploys, monitor for impact, and roll back via deploy if anything goes wrong. With flags, each phase change is a configuration change, reversible in seconds.


### Flag-design discipline for big refactors


The flag design for parallel-paths refactors is more involved than the typical feature flag:


- **Granularity**: the flag must allow rollout by customer, by tenant, by region, or by sample percentage. The team must be able to enable for a small canary and grow.
- **Independence**: the primary-path flag and the shadow-read flag must be independent. The team may want shadow without canary, or canary without shadow.
- **Defaults**: in production, both flags default to off. The new path is dark until explicitly enabled.
- **Naming and lifecycle**: the flags are named per the team's convention (Chapter 4); they have a planned `kill_by_date` corresponding to the migration completion; they are removed in a final PR after the old path is deleted.


### Common Misconception


A common misconception is that "feature flags slow things down because of the runtime overhead." The mistake assumes that the overhead is significant; for most flag services (LaunchDarkly, Statsig, Unleash, Flipt), the flag evaluation is a cached local lookup taking microseconds. The overhead is far below the variability of normal request processing.


The genuine cost of feature flags is *complexity*: the codebase now has two paths instead of one for the duration of the migration. Engineers reading the code must understand both. This is real, but it is a *temporary* cost; the second path disappears when the migration completes. The temporary complexity is the price of the migration's safety.


## 11.4 The Strangler Fig pattern (preview of Chapter 20)


The parallel-paths strategy is one instance of a broader pattern: the *Strangler Fig*, named for the tropical plant that grows around a host tree and eventually replaces it. Martin Fowler popularized the term for software migrations.


### Definition: Strangler Fig


The Strangler Fig pattern migrates a system by building the new system around the old one, gradually shifting functionality from the old to the new, and eventually removing the old. The transition is incremental; the old and new coexist during the migration; the migration completes when the old is fully replaced.


In plain language: do not replace the system in one big push. Grow the new system around it; shift functionality one piece at a time; eventually the old is hollow and can be deleted.


### How parallel paths is a Strangler Fig variant


In the billing refactor, each function in the old `BillingService` is gradually re-implemented in the new path. Each function migrates independently: `charge_customer` first, then `refund`, then `subscription_change`, etc. Each migration follows the parallel-paths pattern. The old `BillingService` shrinks as the new one grows. After six months, the old is empty; it is deleted in a final PR.


Chapter 20 develops the Strangler Fig more broadly. In this chapter, the point is that parallel paths is the technique for *each function*; the Strangler Fig is the strategy for the *whole migration*.


## 11.5 The AI-Layer: agent-assisted parallel paths


In 2026, AI agents can dramatically accelerate the new-path implementation. The agent can write the new code from the old code as a specification, often catching idiomatic improvements as it goes.


### The workflow


Asher's workflow on the Trellis billing refactor:


1. **Specify the new path's target API**: the new path should expose the same observable behavior as the old path; the agent must match the contract.
2. **Provide the old path as reference**: the agent reads the old implementation and re-implements it in the new path's idioms (current Stripe API, fewer compatibility shims, cleaner structure).
3. **Provide characterization tests (Chapter 10)**: the agent verifies its implementation against the tests.
4. **Iterate on each function**: charge_customer first, then refund, etc. The agent implements; Asher reviews; tests pass; the function is added to the new path.
5. **Run shadow mode in staging**: the agent's implementations run alongside the old paths in a staging environment; any mismatches are investigated.
6. **Promote each function to production canary**: 1% traffic, 10%, 50%, 100%. The flag system handles the routing.


The agent multiplied Asher's productivity on the implementation phase by perhaps 3-4×. The verification phase (shadow comparison, canary monitoring, mismatch investigation) was less amenable to acceleration; the human's judgment was needed for "is this mismatch a bug or a benign difference?" But the implementation phase was the bulk of the work, and the AI was a significant force multiplier.


### What AI cannot do in this workflow


- **Make the migration decision.** Whether to refactor, what target architecture to choose, what timeline to commit, what risks to accept: human work.
- **Design the parallel-paths infrastructure.** The flag system, the comparison logic, the canary plan: human work (the agent can implement parts once designed).
- **Investigate mismatches.** When shadow mode reports differences, the human's job is to decide whether the difference is a bug in the new path, a quirk of the old path that was actually wrong, or a benign formatting difference.
- **Decide when to advance phases.** The metrics inform the decision; the decision is the human's.


The agent's domain is *mechanical work under specification*. The migration is full of mechanical work, so the agent is highly useful; the migration is also full of judgment calls, which remain the human's.


## 11.6 Risks and how to manage them


Big refactors carry specific risks. Naming them and planning for them is part of the discipline.


### Risk 1: The new path drifts from the old path's contract


During the migration, the old path may continue to evolve (bug fixes, regulatory updates, new features). The new path was implemented against an earlier snapshot; if it does not absorb the ongoing changes, it falls behind.


Mitigation: the team writes a rule that all changes to the old path must be mirrored into the new path. Or: a freeze on new-feature work in the old path while the migration is underway, with only critical bug fixes mirrored. The choice depends on the team's velocity needs.


### Risk 2: The team loses interest mid-migration


A six-month refactor competes with feature work for attention. The team's commitment can fade; the migration ends in a half-state where neither path is fully invested in.


Mitigation: explicit milestones with calendar deadlines; visible progress dashboards; periodic team retrospectives on the migration's status; leadership commitment to the timeline. Asher's billing refactor had monthly progress reports to the engineering leadership; this kept the work visible and the team's attention engaged.


### Risk 3: The shadow comparison misses critical differences


Shadow mode catches mismatches *that the comparison logic detects*. If the comparison logic is naive, real differences go unnoticed.


Mitigation: invest in the comparison logic. Treat it as production code. Add tests for the comparison itself. Periodically audit a sample of "matched" requests by hand to verify they were actually matching.


### Risk 4: The canary phase masks low-frequency bugs


A 1% canary catches frequent bugs; rare bugs may take many days to surface in production traffic.


Mitigation: extend the canary phase long enough to see at least 100,000 requests per percentile; advance to the next percentile only after the metrics are stable for a full week.


### Risk 5: The old path's deletion reveals hidden coupling


After the new path is at 100%, the team deletes the old path. Sometimes the old path was imported (or partially used) by other subsystems in ways no one noticed; deletion breaks them.


Mitigation: before deletion, `grep` for all callers of old-path functions; verify each. Use a deprecation phase: the old path is marked deprecated, callers are notified, no one is allowed to add new callers, and the deletion happens when the grep is empty.


### Case study: when parallel paths does not land


The Trellis billing refactor in §11.7 lands well. The discipline is not magic; it is a set of choices that have to be made, and a team that does not make them ends up somewhere else. The contrasting case is illustrative.


In 2024, a 60-engineer fintech we will call Northwind began a parallel-paths migration of its core ledger from a monolithic PHP service to a Go rewrite. The proposal was modeled on the same pattern as Asher's: build the new path alongside the old, route via feature flag, compare in shadow mode, migrate gradually. The ADR was sound; the leadership backing was real; the first three months looked like the Trellis timeline almost step-for-step.


By month six, the migration had stalled at 25% traffic. By month nine, it was abandoned. The team kept the Go service running for the 25% but never deleted the PHP path. Two years later, both still exist; engineers reading either codebase have to navigate the split; on-call rotations cover both stacks; new features are written twice or, more often, once in PHP and never mirrored.


Three of the §11.6 risks materialized and compounded each other:


- **Risk 1 (drift between paths)**: the PHP path kept getting new features. The team had not committed to a mirror-or-freeze policy. Product owners kept asking for changes; engineers added them only in PHP because that was faster than touching both paths. By month four, the new path was three months behind on functionality and falling further behind every sprint.
- **Risk 3 (naive comparison)**: the shadow comparison checked totals and statuses but not the per-line-item breakdown. A subtle rounding difference in the new path's tax calculation passed shadow mode for two months before a customer caught it manually. Investigation revealed dozens of similar discrepancies hiding under the comparison's coarse granularity. Confidence in the new path collapsed; the team stopped advancing canary percentages while the comparison logic was rewritten, which took another month.
- **Risk 2 (attention loss)**: the lead engineer left at month five. Their replacement did not have the same conviction; the monthly progress reports stopped; the migration drifted from "in progress" to "open question." By month eight, the team treated it as a maintenance burden, not an active project. The deletion milestone, never put on a calendar, never came.


What can be extracted from Northwind without armchair quarterbacking: the discipline articulated in §11.6 is not optional. Each risk in isolation is survivable; two compounding is hard to recover from; three in sequence is fatal. The mitigations in §11.6 are not paranoia. They are the things that have to actually happen for the strategy to work. Asher's team did them; Northwind's did not; the outcomes were proportional.


The compounding pattern matters. The drift made the new path always behind; the bad comparison hid the bugs that would have driven urgency; the attention loss removed the person who would have noticed both. Any single risk caught early is fixable; the combination is what kills migrations. Teams beginning a big refactor should reread §11.6 monthly and ask: which of these is starting to show? The migrations that fail rarely fail suddenly. They drift into failure over a quarter or two, with the warning signs visible in retrospect.


## 11.7 Working example: the billing migration timeline


The Trellis billing migration's detailed timeline, illustrative:


- **Month 1: Planning and infrastructure.** Asher writes the ADR (Chapter 17), gets team and leadership approval. The team designs the parallel-paths abstraction and integrates the flag system. The flags `billing_new_impl` and `billing_shadow_read` are added.
- **Month 2: First function migration.** `charge_customer` is the simplest function and migrates first. Asher writes characterization tests for the old path (Chapter 10). Before approving the agent's first draft, he reads each section of the old `charge_customer` and asks his standard question; *what was the author worried about?*; for every defensive check; two of the checks turn out to be load-bearing protections against a vendor quirk the new path would have missed. The agent implements the new path including those protections; tests pass; shadow comparison runs in staging. Two weeks of iteration; the new path lands in main, off by default.
- **Month 3: Production canary on charge_customer.** Shadow read at 100% of staging; production canary at 1%, 10%, 50%. Mismatches are investigated; two genuine bugs in the new path are fixed; one quirk in the old path is documented and reproduced. By end of month, `charge_customer` is at 100% on the new path.
- **Months 4-5: Remaining function migrations.** `refund`, `subscription_change`, `proration_charge`, `webhook_signature_verifier`. Each follows the same pattern; the agent's productivity on implementation is high; the bottleneck is verification.
- **Month 6: Cleanup.** All functions are on the new path; the old path is unused. The team verifies via grep; finds three callers of the old path in unexpected places (a metrics service, a customer-data export, a deprecated admin tool); cleans those up. The old path is deleted in a single large PR with a one-month-deprecation notice on the legacy admin tool. The flags are removed. The migration is complete.


The total team-effort: approximately 1.5 engineer-quarters distributed across six months. The payoff in this fictional case: a substantial increase in billing-change velocity, a noticeable drop in the bug rate, and a meaningfully shorter codebase. The specific multipliers will vary by team and starting condition; the *direction* (faster ship, fewer bugs, less code) is the durable shape when a parallel-paths refactor lands well. Teams seeing the opposite direction should investigate whether the migration actually addressed the underlying debt (Chapter 19) or merely moved it.


## 11.8 Exercises


### Concept Check


**Q1.** When is a six-month refactor justified, and when is a smaller refactor (Chapter 9 or Chapter 20's Boy Scout Rule) preferred?


Hint
§11.1's four "pays" criteria.


**Answer:** A six-month refactor is justified when: the subsystem is changed frequently (so the payback is fast), the accumulated debt is measurably dragging velocity, the current structure prevents an upcoming required change, and the team has the bandwidth and a clear target architecture. All four should hold; if any are absent, a smaller refactor is preferred.


A smaller refactor (the twelve from Chapter 9 applied incrementally, or the Boy Scout Rule from Chapter 20) is preferred when: the subsystem is rarely changed, the debt is annoying but not blocking, the team's bandwidth is low, or the target architecture is unclear. In those cases, incremental improvement is safer and the upfront commitment is smaller.


The signal for "definitely too big to refactor" is when neither the big nor the small refactor seems right: the team should pause and reassess. Sometimes the right answer is to keep the subsystem as-is until other conditions change.


**Q2.** Explain the parallel-paths strategy in your own words. What makes it different from a "switch over" migration?


Hint
Compare the risk profiles.


**Answer:** Parallel paths runs the old and new implementations simultaneously, routing traffic via a feature flag, with the option to compare outputs in shadow mode. The migration is gradual: traffic shifts from old to new over weeks or months, with each phase verified by metrics before advancing.


A switch-over migration replaces the old with the new in one deployment. At the moment of deploy, all traffic moves; if the new path has bugs, all users are affected.


The difference is risk: parallel paths bounds the blast radius of any bug to the percentage of traffic on the new path; switch-over does not. Parallel paths costs more in complexity (two paths during the migration, the flag system, the comparison logic) but pays back in safety. For multi-month refactors of critical systems, the safety is worth the complexity.


**Q3.** Your team's parallel-paths migration of the `billing` module has been in shadow mode for two weeks. The shadow-comparison logs show:


- 99.97% of requests: outputs match exactly.
- 0.02% of requests: outputs differ in `internal_correlation_id` (random UUID); amounts and statuses match.
- 0.005% of requests: outputs differ in `status` field; old returns `"OK"`, new returns `"SUCCESS"`. Amounts match.
- 0.005% of requests: outputs differ in `amount` field; old returns `1247.50`, new returns `1247.51`. Status matches.


For each of the three classes of mismatch, decide: is this a bug in the new path, a benign difference, or something worth investigating before promoting any traffic? Justify each decision.


Hint
The observable contract is the set of values callers actually depend on. Some fields are contract; some are not.


**Answer:**


(a) **`internal_correlation_id` mismatch (0.02%)**: **benign**. By name, this is an internal identifier the caller does not depend on for behavior. Adjust the comparison logic to ignore this field. Document why in the shadow-comparison code so the next engineer does not re-add the comparison.


(b) **`status` field `"OK"` vs `"SUCCESS"` (0.005%)**: **investigate before promoting**. The status field *looks* like contract; callers probably switch on it. Check: do any downstream consumers parse this string? If yes, even a 0.005% discrepancy means some callers may break when the new path serves them. The fix is to make the new path emit `"OK"` for compatibility, or to coordinate a migration of all consumers. Do not promote traffic until this is resolved; do not silently fix in the comparison code (that hides a real contract change).


(c) **`amount` field 1247.50 vs 1247.51 (0.005%)**: **bug in the new path**. Amount is the most contractually load-bearing field; a 1-cent discrepancy in billing is a real customer-impacting issue. The fact that it is rare suggests an edge case (rounding at specific values, NaN-to-zero coercion, currency-precision difference). Reproduce the failing case locally; trace through; fix the new path; re-run shadow until the rate goes to zero. Do not promote until clean.


The general lesson: the comparison logic is design work, not boilerplate. Decide per-field whether it is contract or implementation detail. Mismatches in contract fields are bugs (or contract changes that need coordination); mismatches in implementation fields are benign and the comparison should be tuned to ignore them. Naive equality fails on all three of the above cases for different reasons.


**Q4.** Your team's flag service has two flags that you both inherited and need to decide how to manage:


- `payments_v2_enabled`; added 14 months ago for a parallel-paths migration that completed 10 months ago. Currently set to 100%. The migration's "delete old code" PR was never opened. Both code paths still exist in the codebase.
- `new_checkout_layout_for_seniors`; added 3 weeks ago for an A/B test on customers over 65. Currently at 50/50. Product team is collecting data; will decide in two more weeks.


For each flag, what is its category, what is the appropriate lifecycle action right now, and what does each one teach about the difference between *migration flags* and *product flags*?


Hint
Migration flags are infrastructure with a planned deletion milestone; product flags are user-visible experiments with their own lifecycle.


**Answer:**


**`payments_v2_enabled`** is a **migration flag** that has overstayed. The migration completed 10 months ago; the flag has been at 100% for nearly a year; both code paths still exist. This is the canonical migration-flag failure mode (§4.4's flag rot + §11.6 risk 5): the old path is dead code that no one is maintaining; engineers reading the codebase have to navigate two paths to understand which one matters; the flag service is evaluating a no-op on every request. Action: file the deletion PR this sprint. Grep all callers; remove the `if flag` branches; delete the old implementation; delete the flag from the flag service. One PR closes a 14-month-old loose end.


**`new_checkout_layout_for_seniors`** is a **product flag** mid-experiment. Action: leave it alone. The product team has a stated end date; the flag is doing its job (running a controlled experiment); when the decision lands, the losing variant gets deleted and the flag follows. No lifecycle issue here.


What the contrast teaches:


- Migration flags answer "which implementation runs?" User-visible behavior should be identical regardless. The "correct behavior" is "no divergence." The deletion is a planned milestone of the migration, not optional.
- Product flags answer "what experience does this user get?" Different users get different behavior on purpose. Deletion happens after the experiment concludes.


Both categories rot if neglected. The mitigation is the same; a documented lifecycle with a `kill_by_date` (Chapter 4 §4.4). What is different is the *category-specific failure mode*: migration flags accumulate dead code in the source; product flags accumulate cognitive overhead in the team's mental model ("which experiment is this user in again?"). Both real; both preventable; both invisible until they bite.


### Application Problems


**Q5.** Propose a six-month refactor plan for a subsystem in your codebase that has accumulated debt. Include: the target architecture, the parallel-paths design, the canary phases, the success metrics, and the deletion milestone.


Hint
Use §11.7 as the template.


**Answer:** This is an open exercise. A reasonable plan for a hypothetical "OrderProcessing" subsystem:


- **Target architecture**: split OrderProcessing into separate Validator, Calculator, and Persister classes; replace the legacy database query layer with the current ORM idioms; remove three deprecated payment-method handlers.
- **Parallel paths design**: abstract OrderProcessing behind an `IOrderProcessor` interface; old implementation in `LegacyOrderProcessor`, new in `OrderProcessorV2`. Flag `order_processing_v2_enabled` routes; flag `order_processing_v2_shadow` enables comparison.
- **Canary phases**: shadow staging 100%, then production canary 1% / 10% / 50% / 100%. Each phase one week; each transition gated on metrics.
- **Success metrics**: error rate identical to baseline (within 0.1%); latency identical (within 5%); shadow mismatch rate &#x3C; 0.01% by end of phase 3.
- **Deletion milestone**: at 100% on new path for two consecutive weeks with no incidents, file deletion PR for old path; flag removal in the same PR.


Adjust to the specific subsystem; the structure transfers.


**Q6.** Implement a small parallel-paths abstraction for one function in your codebase. Use a feature flag to route. Write tests that exercise both paths. Demonstrate that flipping the flag changes the implementation.


Hint
The flag service can be a simple `os.environ` lookup for the prototype.


**Answer:** This is an open exercise. A minimal prototype:


```
class FeatureFlag:
    @staticmethod
    def is_on(name):
        return os.environ.get(f'FLAG_{name.upper()}', '0') == '1'

class Calculator:
    def __init__(self, legacy, modern):
        self._legacy = legacy
        self._modern = modern
    def compute(self, x):
        if FeatureFlag.is_on('modern_calculator'):
            return self._modern.compute(x)
        return self._legacy.compute(x)
```


Tests:


```
def test_default_uses_legacy():
    os.environ.pop('FLAG_MODERN_CALCULATOR', None)
    calc = Calculator(LegacyCalc(), ModernCalc())
    assert calc.compute(5) == LegacyCalc().compute(5)

def test_flag_routes_to_modern():
    os.environ['FLAG_MODERN_CALCULATOR'] = '1'
    calc = Calculator(LegacyCalc(), ModernCalc())
    assert calc.compute(5) == ModernCalc().compute(5)
```


The prototype demonstrates the pattern. A production version would use a real flag service (LaunchDarkly, etc.) and would include the shadow-read comparison; the abstraction is the same shape.


**Q7.** Identify a subsystem in your codebase that has both (a) accumulated debt and (b) low change frequency. Defend the choice *not* to refactor it. What discipline would you apply instead?


Hint
The math of payback depends on change frequency.


**Answer:** This is an open exercise. A defensible non-refactor decision for a low-frequency subsystem:


The subsystem (e.g. a legacy admin tool) is changed twice a year. Refactoring it would take a quarter; the payback per change is small; the refactor never pays back. Instead:


- **Document the quirks** in the subsystem's README so that the twice-a-year visitor does not start from scratch.
- **Add tests for the few critical behaviors** so that the rare changes are safer.
- **Mark the subsystem as deprecation candidate** in the team's documentation; if it is later replaced wholesale (e.g. by a new admin tool), the refactor becomes unnecessary.
- **Apply the Boy Scout Rule** when touched: small improvements at the moment of change, no scheduled big refactor.


The discipline is to *not refactor* with intent, rather than to default to refactoring as the answer to debt. Some debt is appropriate to live with.


### Think Deeper


**Q8.** Defend or refute: "In 2026, AI agents make big refactors so cheap that they should be done more frequently." What changes about the cost-benefit?


**Discussion:** Pro-frequency: the agent multiplies the engineer's implementation productivity by 3-4× on the mechanical work. A six-month refactor becomes a three-month refactor; a three-month refactor becomes a six-week refactor. The economics of refactoring shift toward more frequent application.


Pro-caution: the verification phase (shadow comparison, canary monitoring, mismatch investigation) is not as accelerated. The judgment calls remain the human's. So the total elapsed time of a big refactor is less reduced than the implementation time alone. Additionally, the codebase undergoing constant refactoring is a codebase where engineers cannot maintain a stable mental model; some stability is itself valuable.


The synthesis: AI lowers the *implementation* cost of big refactors; the *verification, judgment, and team-attention* costs are roughly unchanged. The new equilibrium is more big refactors than 2024 but not "constantly refactoring." Teams that have a clear migration target, sufficient bandwidth, and demonstrated migration competence should do them more often; teams that lack those should not, regardless of AI speed.


**Q9.** Consider the Strangler Fig pattern (preview of Chapter 20) versus the big-rewrite alternative (Chapter 21). Why is the Strangler Fig the safer choice, and when is the rewrite ever the right answer?


**Discussion:** The Strangler Fig is safer because each step is small, verifiable, and reversible. The old system stays as the safety net throughout; if the new system has bugs, the old system catches them. The migration completes incrementally; the team learns as they go; the architecture can be revised mid-migration without restarting.


The big rewrite is the opposite: a long period of no shipping, no verifiable progress, no fallback. Joel Spolsky's "Things You Should Never Do, Part I" essay (Chapter 21) names this as the canonical failure mode. Most rewrites take much longer than estimated and end in either abandonment or a hybrid system that has the worst features of both.


When is the rewrite right? Rarely, but the cases exist:


- **Architectural impossibility**: the old system's design fundamentally cannot accommodate a required new behavior, and there is no incremental path. Example: migrating from a single-tenant to a multi-tenant database with completely different schema.
- **Domain change**: the underlying business or technical assumptions have changed so much that the old system is solving a different problem. Example: a system designed for batch processing being repurposed for real-time.
- **Strong team commitment with full leadership backing**: the team is willing and resourced for a multi-quarter rewrite, with no expectation of feature work during it. This is rare and usually preceded by an explicit business decision.


In most cases, the Strangler Fig wins. The big rewrite is the last resort, not the default. Chapter 21 develops this in depth.


## Chapter Summary


Big refactors (§11.1) are justified when the subsystem is changed frequently, the debt drags velocity measurably, the structure prevents an upcoming change, and the team has bandwidth and a clear target. All four matter; missing any one weakens the case.


The parallel-paths strategy (§11.2) is the core technique: build the new path alongside the old, route via feature flags, compare in shadow mode, migrate gradually via canary phases. The strategy bounds the blast radius of any bug to the percentage of traffic on the new path.


Feature flags (§11.3) are the safety mechanism. They make each phase change a configuration change rather than a deployment; rollbacks are seconds, not hours. The flag design for big refactors is more elaborate than typical product flags: per-percentage granularity, primary-path and shadow-read independence, planned removal lifecycle.


The Strangler Fig pattern (§11.4) is the broader strategy that contains parallel paths. Chapter 20 develops it; here, the point is that parallel paths is the technique for each function, while Strangler Fig is the strategy for the whole migration.


The AI-Layer (§11.5) is that agents are excellent at the implementation phase (writing the new path from the old as a spec) but cannot do the judgment phases (migration decision, infrastructure design, mismatch investigation, phase-advance decisions). The agent multiplies productivity on implementation by 3-4×; the human's work is concentrated in design and verification.


The risks (§11.6) are named: drift between paths, mid-migration attention loss, naive comparison, low-frequency bugs masked by short canary, hidden coupling at deletion. Each has a mitigation; the discipline is to plan for them upfront, not to discover them mid-migration.


Chapter 12 opens Part V (Patterns Sensibly Applied) with the patterns that stayed useful: Strategy, Adapter, Decorator, Observer, Iterator, Command. The transition from refactoring to patterns is natural: refactoring often produces patterns; patterns are the vocabulary of repeated refactoring moves; knowing both gives you the tools to recognize and apply structural improvements at scale.


### Three Takeaways


1. **Before approving a six-month rewrite proposal, demand the parallel-paths alternative on paper.** Most "we have to rewrite" arguments collapse when forced to articulate the Strangler Fig version of the same migration. Make the choice explicit, not default.
2. **Treat the shadow-comparison logic as production code.** Tests for the comparison itself; periodic audits of "matched" traffic by hand to verify the comparison is actually matching. Naive equality misses the bugs that justify shadow comparison in the first place.
3. **Set a calendar deadline for the migration's deletion phase before the first commit lands.** Six months from now, the old code is deleted; no exceptions without an explicit team decision. Open-ended migrations become permanent dual-system tax.

© Socratopia — socratopia.app← PreviousRefactoring Under Test — The Safety Net StoryNext →Patterns That Stayed Useful•*The closing rules are sharp: demand a parallel-paths alternative before approving any rewrite, treat shadow-comparison code as production, and set the deletion deadline before the first commit lands. Want to pick a subsystem in your codebase and walk through which of these you'd actually do?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Patterns That Stayed Useful


A junior engineer at Helix asked Aki, in early 2026, whether design patterns still mattered. "The Gang of Four book is from 1994," the junior said. "The patterns assume Java idioms that nobody writes anymore. And anyway, can I not just ask the AI for the right shape?" Aki's answer, which became part of her standard onboarding talk, was: "Some patterns aged badly. The ones we cover next chapter. But six of them stayed useful because they describe real design moves that recur across languages and decades. They are not Java idioms; they are *vocabulary* for moves you will make repeatedly. The AI knows the patterns from its training data. If you do not, you cannot recognize when the AI applies one well and when it applies one badly. So yes, you need to learn them."


This chapter teaches the six patterns from the Gang of Four's *Design Patterns* (1994) that have survived three decades of language and tooling evolution: Strategy, Adapter, Decorator, Observer, Iterator, Command. Each is shown in a 2026 idiom rather than the original Java; each is matched to the kind of problem it solves and the signal that should trigger it. Chapter 13 covers the patterns that did not survive.


## 12.1 Strategy


The Strategy pattern lets you swap algorithmic behavior at runtime by encapsulating each behavior in its own object behind a common interface.


### Definition: Strategy


The Strategy pattern defines a family of interchangeable algorithms, each in its own class implementing a common interface. The client code holds a reference to the interface and can swap the concrete strategy without changing its own code.


In plain language: when you have many ways to do the same kind of thing, and you want to pick the way at runtime, Strategy is the shape.


### A 2026 example


A pricing service computes prices via different rules for different customer tiers. A naive implementation uses a conditional:


```
def price_for(customer, product):
    if customer.tier == 'free':
        return product.list_price
    elif customer.tier == 'pro':
        return product.list_price * 0.9
    elif customer.tier == 'enterprise':
        return negotiated_price(customer, product)
```


Strategy version:


```
from typing import Protocol

class PricingStrategy(Protocol):
    def price_for(self, customer: Customer, product: Product) -> Decimal: ...

class ListPricePricing:
    def price_for(self, c, p): return p.list_price

class TenPercentDiscountPricing:
    def price_for(self, c, p): return p.list_price * Decimal('0.9')

class NegotiatedPricing:
    def __init__(self, negotiator): self._n = negotiator
    def price_for(self, c, p): return self._n.lookup(c, p)

# A registry maps tier to strategy
PRICING_STRATEGIES = {
    'free': ListPricePricing(),
    'pro': TenPercentDiscountPricing(),
    'enterprise': NegotiatedPricing(negotiator),
}

class PricingService:
    def __init__(self, strategies):
        self._strategies = strategies
    def price_for(self, customer, product):
        strategy = self._strategies[customer.tier]
        return strategy.price_for(customer, product)
```


The benefit: each pricing rule is testable in isolation; adding a new tier is adding a strategy, not modifying a conditional; the `PricingService` is small and stable.


### When Strategy is the right pattern


- **The algorithm choice is data-driven**, often by a runtime value (tier, region, configuration).
- **The algorithms are independently testable** and benefit from separate test files.
- **You expect the set of algorithms to grow**, and you want adding new ones to not modify existing code (the Open-Closed Principle in action).
- **Multiple call sites need the same choice**, so encapsulating the dispatch in one place reduces duplication.


### When Strategy is the wrong pattern


If you have two algorithms and one conditional, Strategy is over-engineering. Wait until you have three or four before extracting; the cost of the abstraction (an extra layer of types and a strategy registry) only pays back when there is enough variation to justify it. This is the discipline that distinguishes pattern-applied-well from pattern-tax (Chapter 13).


### Common Misconception


A common misconception is "Strategy is appropriate any time you have a conditional." The mistake is treating Strategy as a refactoring of small conditionals; the pattern is for families of algorithms, not for binary if/else. A two-case conditional is usually clearer as a conditional than as two strategy classes. The threshold is roughly three or more algorithms, growing.


## 12.2 Adapter


The Adapter pattern lets you use an object with an interface incompatible with the one your code expects, by wrapping it in a class that translates between the two.


### Definition: Adapter


The Adapter pattern wraps an object that has one interface to expose a different interface. The adapter's job is purely translation: it forwards calls to the wrapped object with whatever signature changes are needed.


In plain language: when you have something that almost fits but has the wrong shape, wrap it in something the right shape.


### A 2026 example


You are integrating Stripe and PayPal into a payment system. Both vendors have SDKs, but the SDKs have different signatures:


```
# Stripe SDK
stripe.Charge.create(amount=1000, currency='usd', source='tok_visa')

# PayPal SDK
paypal_client.create_payment({'amount': '10.00', 'currency': 'USD', 'method': 'paypal'})
```


Your application code should not branch on vendor. Adapters provide a common interface:


```
class PaymentProcessor(Protocol):
    def charge(self, amount_cents: int, currency: str, token: str) -> ChargeResult: ...

class StripeAdapter:
    def charge(self, amount_cents, currency, token):
        result = stripe.Charge.create(
            amount=amount_cents,
            currency=currency.lower(),
            source=token,
        )
        return ChargeResult(id=result.id, status=result.status)

class PayPalAdapter:
    def __init__(self, client): self._client = client
    def charge(self, amount_cents, currency, token):
        amount_str = f'{amount_cents / 100:.2f}'
        result = self._client.create_payment({
            'amount': amount_str,
            'currency': currency.upper(),
            'method': 'paypal',
            'token': token,
        })
        return ChargeResult(id=result['id'], status=result['status'])

# Application code
class CheckoutService:
    def __init__(self, processor: PaymentProcessor):
        self._processor = processor
    def checkout(self, order):
        return self._processor.charge(
            amount_cents=order.total_cents,
            currency=order.currency,
            token=order.payment_token,
        )
```


The benefit: the application code is vendor-agnostic; switching vendors is a constructor argument change; testing the application code uses a fake adapter; the vendor-specific details stay in the adapters.


### When Adapter is the right pattern


- **You are integrating with an external system** whose interface you do not control.
- **You want the rest of the codebase to depend on a stable interface**, not on the vendor's interface.
- **You may want to switch vendors** at some point and want the swap to be local.
- **You want to test the application code** without hitting the vendor.


This is essentially the Repository pattern (Chapter 7) generalized beyond data storage: any external system gets an adapter.


### When Adapter is the wrong pattern


If you have one vendor, one usage, and no testing pain, the adapter is over-engineering. Most teams add adapters after they discover the pain of vendor coupling rather than preemptively. The discipline is: extract an adapter the *second* time you find yourself wanting to test around a vendor SDK or wanting to swap vendors.


## 12.3 Decorator


The Decorator pattern adds behavior to an object dynamically by wrapping it in another object that has the same interface.


### Definition: Decorator


The Decorator pattern wraps an object in another object that implements the same interface; the outer object adds behavior before or after delegating to the inner object. Decorators stack: you can wrap a decorator in another decorator, with each layer adding its own behavior.


In plain language: when you have a thing that does X, and you want to add Y around it (logging, caching, retrying, validation), wrap it in something that does Y and then forwards to it.


### A 2026 example


You have an HTTP client. You want to add logging, retries, and caching. Each is a cross-cutting concern; each should be independently applied:


```
class HttpClient(Protocol):
    def get(self, url: str) -> Response: ...

class CoreHttpClient:
    def get(self, url):
        return requests.get(url)

class LoggingHttpClient:
    def __init__(self, inner): self._inner = inner
    def get(self, url):
        log.info(f'HTTP GET {url}')
        return self._inner.get(url)

class RetryingHttpClient:
    def __init__(self, inner, max_attempts=3): self._inner = inner; self._max = max_attempts
    def get(self, url):
        for attempt in range(self._max):
            try:
                return self._inner.get(url)
            except TransientError:
                if attempt == self._max - 1:
                    raise

class CachingHttpClient:
    def __init__(self, inner, cache): self._inner = inner; self._cache = cache
    def get(self, url):
        if url in self._cache:
            return self._cache[url]
        response = self._inner.get(url)
        self._cache[url] = response
        return response

# Compose: cache outermost (avoid retries on cache hits), retry next, log innermost
client = CachingHttpClient(RetryingHttpClient(LoggingHttpClient(CoreHttpClient()), max_attempts=3), cache)
```


The benefit: each behavior is in its own class; you can apply them in any combination; testing the core client does not require logging or retry mocks; the order of wrapping is the order of behavior application.


### When Decorator is the right pattern


- **You want to add cross-cutting concerns** (logging, retry, caching, validation, authentication) to existing behavior.
- **The concerns are independent** and you may want to apply some without others.
- **You want the core object to remain focused** on its primary responsibility.


### When Decorator is the wrong pattern


If the behavior addition is a one-off and unlikely to recombine, an inline modification or a subclass may be simpler. Decorators shine when there is a *family* of concerns that combine; for a single cross-cutting concern with no recombination, the abstraction can be heavier than the inline alternative.


## 12.4 Observer


The Observer pattern lets one object publish events that other objects subscribe to, without the publisher knowing the subscribers.


### Definition: Observer


The Observer pattern defines a one-to-many relationship between a *subject* and its *observers*. When the subject changes state, it notifies all observers; the observers react. The subject does not know the observers' types; the observers register themselves.


In plain language: when you have something that emits events and other things that should react to those events, Observer is the decoupling shape.


### A 2026 example


An order service emits events when orders change state. Various subsystems need to react: send a notification email, update the analytics dashboard, audit-log the change, trigger fulfillment:


```
from typing import Callable

class OrderEventBus:
    def __init__(self):
        self._subscribers: dict[str, list[Callable]] = {}
    def subscribe(self, event_type: str, handler: Callable):
        self._subscribers.setdefault(event_type, []).append(handler)
    def publish(self, event_type: str, event):
        for handler in self._subscribers.get(event_type, []):
            try:
                handler(event)
            except Exception as e:
                log.error(f'Handler {handler} failed for {event_type}: {e}')

# Subscribers register at startup
bus = OrderEventBus()
bus.subscribe('order.placed', send_confirmation_email)
bus.subscribe('order.placed', update_analytics)
bus.subscribe('order.placed', trigger_fulfillment)
bus.subscribe('order.cancelled', send_cancellation_email)
bus.subscribe('order.cancelled', refund_payment)

# The order service publishes
class OrderService:
    def __init__(self, bus): self._bus = bus
    def place_order(self, order):
        # ... do the work ...
        self._bus.publish('order.placed', OrderPlacedEvent(order_id=order.id))
```


The benefit: `OrderService` does not know about email, analytics, or fulfillment; subscribers register independently; adding a new subscriber does not modify `OrderService`.


### When Observer is the right pattern


- **You have a publisher with multiple unrelated reactors**.
- **The reactors should not be coupled to the publisher**, and the publisher should not be coupled to the reactors.
- **You want to add or remove reactors at runtime** or through configuration.
- **The reactors are genuinely independent**, so a failure in one does not prevent others from running.


### When Observer is the wrong pattern


If you have one reactor, Observer is over-engineering; a direct call is simpler. If the reactor must run synchronously with the publisher and the publisher needs to know whether it succeeded, Observer's fire-and-forget semantics are wrong. For tight coupling with success/failure feedback, a direct call or a Command (§12.6) is better.


In 2026 distributed systems, Observer often becomes a message queue (RabbitMQ, Kafka, AWS SNS): the pattern scales beyond in-process by changing the publish mechanism while keeping the shape.


## 12.5 Iterator


The Iterator pattern lets you traverse a collection without exposing its internal structure.


### Definition: Iterator


The Iterator pattern provides a sequential access mechanism over a collection. The iterator hides the collection's internal structure (list, tree, lazy stream); the caller sees only a `next` operation.


In plain language: when you have something with elements, expose iteration without exposing storage.


### A 2026 example


Iterator is so deeply built into modern languages that you rarely implement it explicitly. Python has `__iter__` and `__next__`; JavaScript has generators and iterators; Rust has the `Iterator` trait; Go has range. The pattern is realized natively.


```
class TreeNode:
    def __init__(self, value, children=None):
        self.value = value
        self.children = children or []
    def __iter__(self):
        # In-order traversal
        yield self.value
        for child in self.children:
            yield from child

root = TreeNode(1, [TreeNode(2), TreeNode(3, [TreeNode(4)])])
for value in root:
    print(value)  # 1, 2, 3, 4
```


The benefit: the caller does not need to know the tree's structure; the traversal can change (depth-first, breadth-first, in-order) without changing caller code.


### When Iterator is the right pattern


- **You expose a collection** (any data structure with elements) to callers.
- **The internal structure may change** but the iteration semantics should not.
- **The collection may be infinite or lazily computed** (a stream, a paginated API result, a generated sequence) and you do not want to materialize the whole thing.
- **Multiple traversal orders are valuable** (e.g. tree traversals).


### The lazy-iteration superpower


Iterators enable lazy evaluation:


```
def primes():
    yield 2
    candidates = (i for i in itertools.count(3, 2))  # 3, 5, 7, 9, ...
    found = [2]
    for c in candidates:
        if all(c % p != 0 for p in found if p * p &#x3C;= c):
            found.append(c)
            yield c

# Get the first 10 primes without computing all primes
first_ten = list(itertools.islice(primes(), 10))
```


The infinite stream of primes is iterable but never fully materialized. This is the modern shape of Iterator and is used pervasively in 2026 codebases for paginated APIs, log streams, event sources.


### When Iterator is the wrong pattern


Iterator is rarely the wrong pattern in 2026; it is built into the language and applies almost reflexively. The wrong-pattern question is more often "should I implement an explicit Iterator class, or use the language's native iteration?" The answer is almost always native iteration; explicit Iterator classes are a Java-1990s artifact.


## 12.6 Command


The Command pattern wraps a request as an object, allowing you to parameterize, queue, log, or undo it.


### Definition: Command


The Command pattern represents a request as an object. The object encapsulates the action, the receiver, and the parameters; the caller does not invoke the action directly but submits the command to be executed. This enables queueing, logging, retrying, and undoing.


In plain language: turn a function call into a data object; pass the data around; execute it later or differently.


### A 2026 example


A background job system processes commands asynchronously:


```
from dataclasses import dataclass
from typing import Protocol

class Command(Protocol):
    def execute(self) -> None: ...

@dataclass
class SendEmailCommand:
    to: str
    subject: str
    body: str
    def execute(self):
        email_service.send(self.to, self.subject, self.body)

@dataclass
class ProcessRefundCommand:
    order_id: str
    amount_cents: int
    def execute(self):
        refund_service.refund(self.order_id, self.amount_cents)

class CommandQueue:
    def __init__(self):
        self._queue = []
    def submit(self, command: Command):
        self._queue.append(command)
    def process_all(self):
        while self._queue:
            cmd = self._queue.pop(0)
            try:
                cmd.execute()
            except Exception:
                log.exception(f'Command failed: {cmd}')

# Usage
queue = CommandQueue()
queue.submit(SendEmailCommand(to='alice@example.com', subject='Refund', body='...'))
queue.submit(ProcessRefundCommand(order_id='ord_123', amount_cents=5000))
queue.process_all()
```


The benefit: commands are data; they can be serialized, logged, persisted to a database for retry, replayed for debugging. The execution layer can implement retry, dead-lettering, and observability uniformly across all commands.


### When Command is the right pattern


- **You need to queue actions** for later execution (background jobs, batch processing).
- **You need to log actions** for audit or replay (event sourcing, undo-redo).
- **You need to parameterize callers** with operations they can invoke without knowing the internals.
- **You need to apply uniform cross-cutting behavior** to many different actions (retry, logging, metrics).


### When Command is the wrong pattern


If you are calling a function and want the result back immediately, Command is unnecessary; a function call is simpler. Command shines when the call is *delayed* or *transformed*; for synchronous direct execution, the pattern adds layers without value.


In 2026, Command underlies most background job systems (Celery, Sidekiq, BullMQ, RQ): the job is a command; the queue is the Command Queue; the worker is the executor. The pattern is realized in infrastructure rather than in application code, but the shape is the same.


## 12.7 The AI-Layer: when LLMs reach for patterns well and badly


LLMs in 2026 know all the Gang of Four patterns from their training data. They reach for them when prompted with problem descriptions that match the patterns' signals. The reach is sometimes right and sometimes wrong; the human's job is to recognize which.


### When LLMs reach well


- **Strategy** for data-driven algorithm choice: the LLM correctly recognizes "different behavior per tier" and proposes Strategy. The proposal is often well-shaped.
- **Adapter** for vendor integration: the LLM proposes adapters when asked to integrate two SDKs. The shape is usually right; the names sometimes need adjustment.
- **Iterator** is automatic; LLMs default to language-native iteration without prompting.
- **Command** for background jobs: the LLM proposes Command when asked to design async job processing. The proposal usually matches the team's job framework.


### When LLMs reach badly


- **Strategy for two-case conditionals**: the LLM applies Strategy where a simple conditional would do. The result is pattern-tax.
- **Decorator for one-off concerns**: the LLM creates a decorator hierarchy when a single inline modification was sufficient.
- **Observer when direct calls work**: the LLM introduces an event bus when the publisher and reactor are 1:1 and tightly coupled.
- **Over-application of any pattern**: the LLM applies multiple patterns to a small problem ("Let's use Strategy plus Decorator plus Observer here") when a flat function would have been clearer.


### The discipline


The discipline is to *recognize* when a pattern applies before letting the AI apply one. If you, the engineer, do not see the signal that justifies the pattern, do not accept the AI's pattern application. The signals from §§12.1-12.6 are the check; the AI's confidence is not.


This is the central craft argument for learning patterns. The AI can name them; the AI can apply them; only the engineer can decide whether the pattern fits. Without the vocabulary, the engineer accepts the AI's patterns blindly; with the vocabulary, the engineer reviews them. And one defense against the dismissal "patterns are for engineers who do not know modern languages well enough": the Gang of Four patterns are *design moves*, not language idioms. The Java-1990s implementations were idioms and are dated; the moves transfer. An engineer who has internalized the moves writes Pythonic Strategy in Python and idiomatic Rust Strategy in Rust; the move is the same.


## 12.8 Patterns as vocabulary for design conversation


The deepest argument for patterns is not implementation. It is *vocabulary*. When two engineers discuss a design and one says "Strategy on the tier," the other immediately understands: an interface, multiple implementations, runtime dispatch by tier. The conversation is fast and precise.


Without the vocabulary, the same conversation would require describing the shape from scratch: "What if we extract each tier's pricing into its own class, with a common interface, and dispatch by tier at the call site?" The shape is the same; the conversation is slower and less precise.


Carmen Ortiz at Currents observed in 2025 that engineers who had learned the patterns in their first three years had measurably faster design discussions in code review. The cost was a few weeks of deliberate study early in their careers; the benefit accrued over every subsequent design conversation.


This is the case for learning patterns even in 2026 when AI can apply them on your behalf: the AI cannot have the conversation with your colleagues. You can.


## 12.9 Exercises


### Concept Check


**Q1.** A junior engineer shows you two designs they have drafted for the codebase and asks "is this Strategy or Adapter?" — both have the same code shape (a Protocol + multiple implementations). Tell them which pattern each design is and *why* the answer matters for how the team discusses these in code review and design conversations.


**Design A**: a `PricingPolicy` Protocol with `FreePricing`, `ProPricing`, `EnterprisePricing` implementations. The application picks one based on the customer's tier and uses it.


**Design B**: a `PaymentProcessor` Protocol with `StripeProcessor`, `PayPalProcessor`, `AdyenProcessor` implementations. The application has a configured default and never picks at runtime.


Hint
Both share the shape; the *intent* is different.


**Answer:**


**Design A is Strategy.** The three implementations are *alternative ways of doing the same thing internally*; the application chooses among them per request based on data (customer tier). They are designed together as a family. The interface organizes the family.


**Design B is Adapter.** The three implementations are *translations of external systems* into the application's expected interface. The application does not pick among them at runtime; one is configured per environment. The implementations exist because the external SDKs have different shapes; the Adapter normalizes them.


Why the distinction matters in conversation:


- "Strategy on the tier" tells your team: the choice is runtime, data-driven, varies per request. Reviewers will look for the dispatch logic and the rule for tier selection.
- "Adapter for Stripe" tells your team: there is one external SDK whose shape is being wrapped. Reviewers will look at the Adapter and ask whether the wrapping correctly hides the SDK's quirks. They will *not* look for runtime dispatch.


A reviewer who knows the difference saves the team minutes per review by not asking the wrong questions. A team without shared vocabulary has both reviewers ask both kinds of question on both kinds of code; some of those questions waste author and reviewer time. Naming the pattern lets the conversation skip to the substance.


The same code shape, two patterns, two different reviewing concerns. The vocabulary is the multiplier.


**Q2.** When does the Decorator pattern overlap with using middleware or composition functionally?


Hint
Middleware in web frameworks is often Decorator under the hood.


**Answer:** Web framework middleware (Express middleware, FastAPI dependencies, Django middleware) is essentially the Decorator pattern. Each middleware wraps the next, adds behavior before or after delegating, and forms a chain. The interface is "handle a request and return a response"; each middleware implements it and forwards to the next.


Functional composition (`compose(f, g, h)(x) = f(g(h(x)))`) is the same shape expressed in functional rather than OO style. The behaviors stack; the order matters; the result is a single combined function.


The differences are mostly stylistic: middleware/decorator emphasizes the object-with-methods view; functional composition emphasizes the function-as-value view. In 2026, the choice is usually a question of language idiom and team preference. The pattern is the same.


**Q3.** A staff engineer reviewing AI-generated code asks for your judgment. The AI proposed this design for paginating through a database table of 50M rows:


```
class UserPaginator:
    def __init__(self, db, page_size=1000):
        self._db = db
        self._page_size = page_size
        self._cursor = 0
    def has_next(self) -> bool: ...
    def next(self) -> list[User]: ...
    def reset(self) -> None: ...
```


The reviewer says: "This is the Iterator pattern. Strategy and Adapter we accept; Iterator we should reject as over-engineering. Use a generator." Is the reviewer right? When is an explicit Iterator class the correct shape in 2026 versus when is a generator strictly better?


Hint
Generators *are* iterators; the difference is the implementation cost and the visibility of state.


**Answer:** The reviewer is partly right. The pattern (Iterator) is the right design move — separating traversal from collection storage. The 1995 Java *implementation* of the pattern (a class with `hasNext`/`next`) is what aged badly; the 2026 Python idiom is a generator function:


```
def paginate_users(db, page_size=1000):
    cursor = 0
    while True:
        page = db.query("SELECT * FROM users WHERE id > %s ORDER BY id LIMIT %s",
                        (cursor, page_size)).fetchall()
        if not page:
            return
        yield page
        cursor = page[-1].id
```


Generators *are* iterators; the language supports the pattern natively; the explicit class adds boilerplate and exposes mutable state (`self._cursor`) that the generator hides inside the local scope.


**When the explicit class is right:**


- The iterator needs *operations beyond `next()`*: `reset()`, `seek_to(cursor)`, `current_position()`. These can be implemented on a class; they cannot on a generator function.
- The iteration is *stateful in a way callers need to inspect* (e.g., progress reporting, observability).
- The language is old or weak on generators (older Java versions, embedded C contexts).


**When the generator is strictly better:**


- The caller just wants to iterate, possibly with `break`/early exit.
- The state is purely internal and the caller does not need to inspect it.
- The codebase is Python 3.10+, modern JS, Rust, etc. (the typical 2026 backend).


In the proposed code, the `UserPaginator` class has `next()`, `has_next()`, and `reset()`. If callers actually use `reset()`, the class is justified. If not (the class was added speculatively because the AI saw it in tutorials), reject it; use the generator. Push back with the question: "Show me one caller that uses `reset()`. If none, simplify to a generator function." The AI's defaults reflect training data; the team's *signal-driven* discipline filters them.


**Q4.** When does Command pattern overlap with feature flags (Chapter 4) or message queues?


Hint
All three deal with delayed or conditional execution.


**Answer:** Command captures an action as data; feature flags conditionally execute different code; message queues transport commands between processes. The patterns intersect but solve different problems:


- **Command + Queue** is the canonical async-jobs pattern. The command is the work-unit; the queue is the transport; together they make the action transportable.
- **Command + Flag** is the conditional-execution pattern. The flag chooses *which* command to execute; the command does the work.
- **Flag + Queue** alone is the gradual-rollout pattern (Chapter 11); flags control which percentage of requests go through which path.


The three combined are the 2026 background-job-with-rollout pattern: commands represent units of work; queues transport them; flags choose which version of the work to run for a given unit. Background job frameworks like Sidekiq with its versioning support implement exactly this.


### Application Problems


**Q5.** Identify a place in your codebase where a Strategy or Adapter would clarify the design. Implement it. Compare the before and after for readability and testability.


Hint
Look for a 5+ branch conditional or a vendor SDK called directly from business logic.


**Answer:** This is an open exercise. A common Strategy candidate: a discount calculation with a 5-case conditional on customer tier. Refactor to a strategy registry; each tier's discount logic is in its own class; the dispatch is a dictionary lookup. The before is one function with 30 lines of conditional; the after is one dispatch class plus five small strategy classes, each independently testable.


A common Adapter candidate: a vendor SDK call (Stripe, Twilio, SendGrid) appearing inline in business logic. Wrap the SDK in an adapter exposing the application's interface; replace the inline call with the adapter call. The business logic is now testable without the SDK; switching vendors is a constructor change.


In both cases, the upfront cost is real (more files, more classes); the payoff is in the second usage and beyond.


**Q6.** Add three Decorators to a function in your codebase: one for logging, one for retries, one for caching. Compose them in different orders and observe the behavior.


Hint
Order matters: outer decorators see fewer calls than inner ones.


**Answer:** This is an open exercise. With three decorators on a function `f`:


- **Cache outermost, retry middle, log inner**: cache hits never trigger retry or log; misses do retry and log. This is the usual production composition.
- **Log outermost, retry middle, cache inner**: every call is logged once (good for visibility); retries cache on success; cache hits skip the next call.
- **Retry outermost, log middle, cache inner**: retries see multiple log entries (one per attempt) and multiple cache lookups. Useful for diagnosing the retry behavior.


The exercise teaches the order-sensitivity: decorators are not commutative. The team should agree on a standard order for production usage and document it.


**Q7.** Use an AI agent to refactor a piece of code into a pattern (Strategy, Adapter, or Observer). Review the result. Did the agent choose the right pattern? Did it apply it well? Did it over-apply?


Hint
The agent's pattern choices reflect its training data; LLMs in 2026 lean toward over-application.


**Answer:** This is an open exercise. Common findings:


- The agent applied the pattern but introduced extra layers (a factory, a registry, a builder) that the human would not have added. Strip the extras.
- The agent applied the pattern correctly but named the classes generically (`ConcreteStrategyA`, `ConcreteStrategyB`). Rename in domain terms.
- The agent applied a different pattern than requested (Observer instead of Strategy) because it interpreted the problem differently. Discuss the interpretation; choose the appropriate pattern; reapply.


The lesson: patterns are vocabulary. The agent knows the vocabulary but does not have the context that makes one pattern more appropriate than another for a specific codebase. The human's judgment is the differentiator.


### Think Deeper


**Q8.** Argue: "Patterns are vocabulary for design conversation; they justify themselves through faster team communication, not through code." Counter-argue: "Patterns introduce overhead in code and should be applied sparingly; their conversational value is overstated."


**Discussion:** For: §12.8 argued that the conversational value is real and measurable. A team with shared pattern vocabulary discusses designs faster and more precisely. The code overhead of applying patterns is often small (a few extra classes), and the overhead is paid once per application while the conversational benefit accrues continuously.


Against: in practice, many teams have *partial* knowledge of patterns. Some engineers know them; others do not. The conversation that uses pattern names becomes alienating for the engineers who do not know them. The benefit is real but unevenly distributed, and the teams that *over*-use pattern names create a dialect that excludes newer engineers.


The synthesis: patterns are valuable vocabulary *when shared by the whole team*. The investment should be in *team-wide* pattern literacy (workshops, code reviews that name patterns, onboarding that covers the canonical set), not in a few engineers using pattern names to sound sophisticated. The vocabulary is a multiplier only when distributed; concentrated in a few mouths, it is a barrier.


**Q9.** Trace the relationship between the six patterns of this chapter and the twelve refactorings of Chapter 9. Which refactorings tend to produce which patterns?


**Discussion:**


- **Replace Conditional with Polymorphism (Chapter 9, §9.5)** is the refactoring that often produces **Strategy (§12.1)**: the conditional is replaced by a family of classes implementing a common interface.
- **Extract Class (Chapter 9, §9.7)** can produce **Adapter (§12.2)** when the extracted class wraps an external vendor SDK, or **Strategy** when the extracted class encapsulates one of a family of algorithms.
- **Replace Inheritance with Composition (Chapter 9, §9.8)** can produce **Decorator (§12.3)** when the composition is wrapping for cross-cutting concerns.
- **Combine Functions into Class (Chapter 9, §9.11)** can produce **Iterator (§12.5)** when the combined functions traverse a collection, or **Command (§12.6)** when they represent an action.
- **Decompose Conditional (Chapter 9, §9.12)** can produce **Strategy** when the decomposition reveals a family of behaviors.


The pattern is: *refactorings are the moves; patterns are the destinations*. The twelve refactorings of Chapter 9 are the mechanical tools; the patterns of this chapter and the next are the shapes that the tools produce. An engineer who knows both has the mechanics (refactorings) and the vocabulary (patterns) to design with confidence.


## Chapter Summary


Six patterns from the Gang of Four (Strategy §12.1, Adapter §12.2, Decorator §12.3, Observer §12.4, Iterator §12.5, Command §12.6) survived three decades of language evolution because each encodes a design move that recurs across languages and problem domains. The Java-1990s implementations are dated; the moves are not.


Each pattern has signals that trigger it and counter-signals that warn against application. Strategy fits families of algorithms with runtime dispatch; Adapter fits external-system integration with vendor swapping; Decorator fits cross-cutting concerns that combine; Observer fits multi-reactor publish-subscribe; Iterator fits collection traversal independent of structure; Command fits actions-as-data for queueing, logging, and undoing. The patterns can over-apply; the discipline is to recognize the signals before applying.


The AI-Layer (§12.7) is that LLMs reach for patterns from their training data; they reach well for Strategy, Adapter, Iterator, and Command; they over-apply Strategy to small conditionals and Decorator to one-off concerns. The human's job is to recognize the signal before accepting the AI's pattern; without the vocabulary, the engineer accepts blindly.


Patterns as vocabulary (§12.8) is the deepest argument: the patterns enable fast, precise design conversation among engineers who share the vocabulary. The investment in learning is recovered over every subsequent design discussion.


Chapter 13 covers the patterns that aged badly: Singleton replaced by dependency injection, Visitor replaced by sum types, Abstract Factory Factory replaced by nothing because it never worked. The chapter addresses Thread C lie #2 (over-abstraction) directly: LLMs sometimes propose these patterns; the engineer who knows why they aged badly can decline the proposal.


### Three Takeaways


1. **Refuse to apply a pattern until you have a second concrete case.** Strategy for one conditional is pattern-tax; Strategy for three is design. Wait for the second case; let the pattern emerge from demand, not anticipation.
2. **Use pattern names in design conversation, not in code comments.** "Strategy on the tier" in a Slack thread saves five minutes per stakeholder. `# This is the Strategy pattern` above a class adds noise; the code shape already says it.
3. **When the agent proposes a pattern, ask for the *signal* that justifies it.** "Why Strategy here? What is the second case?" If the agent cannot answer, simplify the proposal back to the flat alternative.

© Socratopia — socratopia.app← PreviousBig Refactors with Feature FlagsNext →Patterns That Aged Badly•*Three rules to keep: don't apply a pattern until you have a second concrete case, save pattern names for design conversation rather than code comments, and when the agent proposes one ask for the signal that justifies it. Want to try that interrogation on the next pattern an agent suggests in your codebase?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Patterns That Aged Badly


A 2024 PR at Helix added a class called `CustomerRepositoryFactoryProvider`. The class's job was to construct a `CustomerRepositoryFactory`, which in turn constructed a `CustomerRepository`. The PR author was a senior engineer who had learned design patterns in 2010 and applied them reflexively. The PR reviewer, Aki, asked one question: "What does the Provider do that a function called `get_customer_repository()` would not do?" The author thought for a few minutes and could not answer. The PR was rewritten as a single function. The original three classes disappeared.


This chapter is about patterns that, in 2026 hindsight, fail more often than they succeed. Some were always questionable; some were appropriate in their original context and have been superseded by language features. All three categories are worth knowing because LLMs sometimes propose them (Thread C lie #2: over-abstraction) and because legacy codebases still contain them. Knowing why they aged badly is the foundation for refactoring them out and for declining to add new ones.


## 13.1 Singleton: replaced by dependency injection


The Singleton pattern ensures a class has exactly one instance and provides global access to it. In 1995, this was a defensible solution to "I need one of these and I want to use it from anywhere." In 2026, it is rarely the right answer.


### Why Singleton aged badly


The Singleton's failures, in roughly increasing order of severity:


- **Global state hides dependencies.** A function that uses `Logger.getInstance()` does not name the logger as a dependency in its signature; the dependency is implicit. Readers cannot see what the function depends on without reading the body. Multiplied across a codebase, this hidden coupling becomes a navigation problem.
- **Singletons are hard to test.** A test for a function that uses `Logger.getInstance()` cannot easily substitute a fake logger; the singleton is the singleton. Test isolation suffers; tests interfere with each other if they share singleton state.
- **Singletons enforce one-instance globally.** Real systems often want one instance *per request*, *per tenant*, or *per environment*. The singleton's global-uniqueness assumption is wrong for these cases.
- **Singletons compose badly.** Two singletons that depend on each other create startup-order problems that no one wants to debug.


### What replaced it: dependency injection


Dependency injection (DI) passes dependencies explicitly to the code that uses them. The "one instance" guarantee, if it is needed, comes from constructing the instance once at startup and passing it everywhere it is needed.


```
# Singleton (do not use)
class Logger:
    _instance = None
    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = cls()
        return cls._instance
    def log(self, msg): ...

def process_order(order):
    Logger.get_instance().log(f'Processing {order.id}')
    # ...

# Dependency injection
class Logger:
    def log(self, msg): ...

class OrderService:
    def __init__(self, logger: Logger):
        self._logger = logger
    def process_order(self, order):
        self._logger.log(f'Processing {order.id}')

# At startup, construct once
logger = Logger()
order_service = OrderService(logger=logger)
```


The benefit: `OrderService` declares its dependency in its constructor; tests can pass a fake logger; the application can construct multiple OrderServices if needed; the dependency graph is explicit.


### When (rarely) Singleton is still appropriate


Singletons are still defensible for genuinely global, truly unique resources: a process-wide thread pool, a registry of native handles, an OS-level mutex. In each case, the global uniqueness is enforced by the underlying resource, not by application convention. These are rare; for most application-level objects, DI is the better default.


### The 2026 reality


In 2026, most major frameworks build DI in. Spring (Java) has had it for decades; FastAPI (Python) has built-in dependency injection; NestJS (TypeScript) is essentially DI-shaped; Rust uses constructor injection idiomatically. The pattern's mechanics are no longer the engineer's problem; the framework handles construction and wiring.


### Common Misconception


A common misconception is "Singleton is fine for things that really are global, like loggers." The mistake is conflating "is logically singular" with "should be a Singleton." A logger is logically singular per process, but DI is still the better mechanism: you construct one logger at startup, inject it everywhere, and now your tests can substitute a fake without touching global state. The "logical singularity" is preserved; the "global access" failure mode is avoided.


## 13.2 Visitor: replaced by sum types and pattern matching


The Visitor pattern lets you add new operations to a class hierarchy without modifying the classes. The pattern works by having each class accept a visitor object and call back into a visitor method specific to its type:


```
# Traditional Visitor (do not use in 2026)
class Visitor:
    def visit_circle(self, c): pass
    def visit_square(self, s): pass

class Shape:
    def accept(self, visitor): pass

class Circle(Shape):
    def accept(self, visitor): return visitor.visit_circle(self)

class Square(Shape):
    def accept(self, visitor): return visitor.visit_square(self)

class AreaCalculator(Visitor):
    def visit_circle(self, c): return 3.14159 * c.radius ** 2
    def visit_square(self, s): return s.side ** 2

class PerimeterCalculator(Visitor):
    def visit_circle(self, c): return 2 * 3.14159 * c.radius
    def visit_square(self, s): return 4 * s.side
```


The original problem: in Java 1995, adding a new operation (perimeter calculation) would require modifying every shape class. Visitor avoided this; the cost was the awkward double-dispatch boilerplate.


### Why Visitor aged badly


- **The boilerplate is significant**: every operation requires a visitor class with one method per shape, and every shape needs an accept method. The pattern is more code than the simple alternative.
- **Adding a new shape now requires modifying every visitor**, undoing the Open-Closed advantage in the other direction. The pattern privileges adding operations but penalizes adding shapes; whether this fits your codebase depends on which direction is more common.
- **The pattern is hard to read**: the double-dispatch indirection (object accepts visitor, visitor visits object) is not obvious to readers unfamiliar with the pattern.


### What replaced it: sum types and pattern matching


In 2026 languages with sum types (Rust, OCaml, Haskell, Scala) or pattern matching (Python 3.10+, JavaScript with limited support, C# with `switch` expressions), the alternative is far simpler:


```
from dataclasses import dataclass
from typing import Union
import math

@dataclass
class Circle:
    radius: float

@dataclass
class Square:
    side: float

Shape = Union[Circle, Square]

def area(shape: Shape) -> float:
    match shape:
        case Circle(radius=r): return math.pi * r ** 2
        case Square(side=s): return s ** 2

def perimeter(shape: Shape) -> float:
    match shape:
        case Circle(radius=r): return 2 * math.pi * r
        case Square(side=s): return 4 * s
```


The benefit: no accept methods, no visitor classes, no double-dispatch. Adding a new operation is adding a new function; adding a new shape requires updating every function (the type system flags missing cases at compile time in statically typed languages). The trade-offs are explicit and the code is shorter.


### When (rarely) Visitor is still appropriate


In languages without pattern matching (older Java versions, C++ before 17, JavaScript without TypeScript), Visitor remains the canonical solution. In codebases that must support polymorphic dispatch with deep class hierarchies, Visitor may still be the right shape. Both cases are diminishing; the language ecosystem has moved.


### The 2026 reality


Python 3.10's `match` statement, TypeScript's discriminated unions, Rust's `enum`, Scala's `sealed` traits, Kotlin's `sealed` classes: pattern matching over sum types is now standard. Visitor in new code is usually a sign that the engineer or the AI agent is applying patterns from training data without recognizing that the language has a simpler tool.


## 13.3 Abstract Factory Factory: the pattern that never worked


The chapter-opening `CustomerRepositoryFactoryProvider` is a specific instance of a broader anti-pattern: layers of indirection that exist only to defer construction decisions to "some future flexibility" that never materializes.


### The shape of the anti-pattern


The Gang of Four catalog included Abstract Factory: a class that constructs related families of objects. In a few specific cases (cross-platform UI toolkits, plug-in architectures), Abstract Factory was useful. The anti-pattern is its over-application:


- **Abstract Factory**: a `WidgetFactory` that creates `Button`, `Window`, `Menu`.
- **Factory Factory**: a `WidgetFactoryFactory` that creates `WidgetFactory` based on the platform.
- **Factory Factory Factory**: a `WidgetFactoryFactoryProvider` that selects the right `WidgetFactoryFactory` based on configuration.


Each level adds a layer of indirection. Each layer was justified at the time as "future flexibility." Each layer compounds: reading the code requires understanding three layers of construction before reaching the actual `Button`.


### Why the anti-pattern persists in legacy code


- **Each layer was added in good faith**, often by an engineer who genuinely anticipated a flexibility need. The flexibility rarely materialized; the layer remained.
- **Removing a layer requires understanding all its callers**. Layers compound on both ends; refactoring them out is real work.
- **The team that originally added the layers has moved on**. The new team inherits the layers without the original justification.


### What replaced it: just call the constructor


In 2026, the discipline is to avoid layers of construction abstraction until the flexibility is *demonstrated* by a real second case. Until then, call the constructor directly or use a simple factory function. If a second case appears, introduce one factory; if a third case appears with a different family, then consider an Abstract Factory. Adding the Factory Factory speculatively is the failure mode.


```
# Anti-pattern
class CustomerRepositoryFactoryProvider:
    def get_factory(self, env):
        if env == 'production':
            return SqlCustomerRepositoryFactory()
        else:
            return InMemoryCustomerRepositoryFactory()

class SqlCustomerRepositoryFactory:
    def create(self, db_pool):
        return SqlCustomerRepository(db_pool)

class InMemoryCustomerRepositoryFactory:
    def create(self):
        return InMemoryCustomerRepository()

# Application
provider = CustomerRepositoryFactoryProvider()
factory = provider.get_factory(os.environ['ENV'])
repo = factory.create(db_pool) if hasattr(factory, 'create') else factory.create()

# 2026 alternative
def make_customer_repository(env='production', db_pool=None):
    if env == 'production':
        return SqlCustomerRepository(db_pool)
    return InMemoryCustomerRepository()

# Application
repo = make_customer_repository(env=os.environ['ENV'], db_pool=db_pool)
```


The 2026 version is one function with one if-statement, doing exactly what the original three-class hierarchy did. Adding a third backend is adding one branch; no factory hierarchy to update.


### The pattern-tax framing


We call this *pattern-tax*: the overhead of patterns applied for hypothetical flexibility that never arrives. The tax accumulates as the codebase ages; readers pay it on every navigation, every onboarding, every refactor. The right discipline is to refuse to pay the tax upfront; let the patterns emerge from real second cases.


This is Thread C lie #2 (over-abstraction) made concrete. LLMs in 2026 sometimes propose pattern-tax structures because their training data includes many tutorials that demonstrate Abstract Factory at full ceremony. The discipline is to recognize the anti-pattern and decline.


## 13.4 Other patterns worth knowing as historical


A small inventory of patterns that have lost favor:


### Template Method


The Gang of Four pattern in which a base class defines an algorithm skeleton with abstract methods that subclasses override. Modern alternative: composition with strategy functions or hooks. The inheritance-based Template Method is brittle (subclasses are coupled to the base class's algorithm); the composition alternative is more flexible.


### Memento


The pattern for capturing and restoring object state. In 2026, this is usually handled by serialization (JSON, MessagePack, Protocol Buffers) or by event sourcing (Chapter 17 touches on this). The explicit Memento object class is rarely needed.


### Chain of Responsibility


A pattern in which a request passes through a chain of handlers, each deciding whether to process or pass along. Modern alternative: middleware (which is essentially the Decorator pattern from Chapter 12) or simple list iteration. The explicit Chain class is rarely needed; the middleware pattern is more flexible and better understood.


### Builder


A pattern for constructing complex objects step by step. Modern alternative: named arguments and dataclasses. In Python: `@dataclass(kw_only=True)` provides what Builder used to require dozens of lines for. In TypeScript: object literal syntax. The Builder pattern was a Java-1990s response to Java's lack of named arguments; modern languages have the feature, and the pattern is unnecessary.


Each of these patterns appears in legacy code, in AI proposals, and in old textbooks. Recognizing them as outdated is part of the 2026 craft.


## 13.5 The AI-Layer: declining pattern-tax proposals


LLMs propose patterns from training data. The training data includes both well-applied patterns and over-applied patterns. The LLM does not distinguish; the engineer must.


### Recognizing pattern-tax proposals


Signals that an AI proposal is pattern-tax rather than legitimate pattern application:


- **Multiple levels of factories or providers** for a single use case.
- **Abstract base classes with one concrete subclass**: the base exists only because the engineer (or the AI) expected a second subclass that never appeared.
- **Interfaces (or protocols) that are implemented by exactly one class**: the interface adds no value if there is only one implementation.
- **Patterns layered when a simpler structure would work**: Strategy plus Decorator plus Observer for a problem that needs none of them.
- **Generic names that imply future flexibility**: `Handler`, `Manager`, `Processor`, `Engine` without a domain-specific noun.


When you see these in an AI proposal, push back. The pattern is to ask: "What does this add over the simpler alternative? Can you show me a second case that justifies the abstraction?" If the AI cannot justify, simplify the proposal.


### The CLAUDE.md discipline


Specify the team's pattern bias in CLAUDE.md (Chapter 22):


```
## Pattern preferences

- Prefer plain functions to classes when a class has no state and one method.
- Prefer concrete types to interfaces when there is only one implementation.
- Prefer constructor injection (DI) to Singletons. Do not use Singleton.
- Prefer pattern matching to Visitor. Do not implement Visitor classes.
- Prefer named arguments to Builder. Do not implement Builder classes.
- Introduce abstractions when a second concrete case exists, not before.
- Pattern tax (Factory Factory, Provider Factory, etc.) is forbidden.
```


The instruction shifts the AI's defaults toward the team's preferences. Without it, the AI defaults to patterns from training data, including the over-applied ones.


### Common Misconception (revisited)


A common misconception is "we should apply patterns now to anticipate future flexibility." The mistake is the prediction: most predicted flexibility never arrives. The cost of pattern-tax is paid upfront and continuously; the benefit of anticipated flexibility may never come. The discipline is to apply patterns *retrospectively*, after a second case has appeared, rather than *prospectively*, in anticipation of a second case.


A second common misconception is "patterns make code more professional." The mistake is conflating *complexity* with *quality*. Code with five patterns is not better than code with one; it is more complex. Quality is the right structure for the problem, which is usually simpler than the pattern-laden alternative.


## 13.6 How to refactor pattern-tax out of legacy code


Inheriting a codebase full of pattern-tax is common in 2026. The disciplined response:


### Step 1: identify the pattern-tax structures


Walk the codebase looking for the signals from §13.5. Common findings:


- One Singleton class accessed from twenty places (DI candidate).
- One Abstract Factory hierarchy used by one consumer (collapse to a function).
- One Visitor with two implementations and four shape types (collapse to pattern matching).
- One Builder for a class with five parameters (collapse to a dataclass with named arguments).


Catalog the findings; estimate the savings (lines removed, files removed, indirection levels removed).


### Step 2: collapse one at a time, with tests


Apply the test-then-refactor loop from Chapter 10. For each pattern-tax structure:


- Write characterization tests for the affected code paths.
- Refactor the structure to its simpler form.
- Verify tests pass.
- Commit per pattern-tax removal (atomic commits, Chapter 3).


A typical Singleton-to-DI conversion is 50-200 lines of changes touching 10-30 files. The IDE's rename and inline tools handle most of the mechanical work; the engineer's judgment is in choosing the dependency-injection structure.


### Step 3: prevent recurrence


Update CLAUDE.md (§13.5) with the team's pattern preferences. Add code-review checklists (Chapter 15) that flag pattern-tax in new PRs. Train new engineers explicitly on what to avoid.


The discipline is to make pattern-tax a *team-recognized* anti-pattern, not just a personal preference. If only one engineer pushes back, the next engineer reintroduces it; if the whole team agrees, the pattern-tax stays out.


## 13.7 A worked example: the Helix repository refactor


Aki at Helix inherited (in 2024) a `CustomerRepositoryFactoryProvider` and its supporting hierarchy. The codebase had grown over two years; the pattern-tax had been introduced by the original engineer and replicated by an AI assistant that learned the codebase's style.


Inventory:


- `CustomerRepositoryFactoryProvider` (one class, 30 lines)
- `SqlCustomerRepositoryFactory`, `InMemoryCustomerRepositoryFactory` (two classes, 20 lines each)
- `CustomerRepository` abstract base (one class, 50 lines of abstract methods)
- `SqlCustomerRepository`, `InMemoryCustomerRepository` (two classes, the real implementations)


Total pattern-tax: roughly 120 lines distributed across five classes that existed only to defer the decision of which Customer repository to construct.


The refactor:


```
# Before: 5 classes, 120 lines of indirection
class CustomerRepositoryFactoryProvider: ...
class SqlCustomerRepositoryFactory: ...
class InMemoryCustomerRepositoryFactory: ...
class CustomerRepository(ABC): ...  # abstract base
class SqlCustomerRepository(CustomerRepository): ...
class InMemoryCustomerRepository(CustomerRepository): ...

# After: 1 function, 2 classes, no indirection
class CustomerRepository(Protocol):
    def find(self, cid: str) -> Optional[Customer]: ...
    def save(self, c: Customer) -> None: ...

class SqlCustomerRepository:
    def __init__(self, pool): self._pool = pool
    def find(self, cid): ...
    def save(self, c): ...

class InMemoryCustomerRepository:
    def __init__(self): self._store = {}
    def find(self, cid): return self._store.get(cid)
    def save(self, c): self._store[c.id] = c

def make_customer_repository(env='production', pool=None) -> CustomerRepository:
    if env == 'production':
        return SqlCustomerRepository(pool)
    return InMemoryCustomerRepository()
```


The result: 50 lines instead of 120. Two concrete classes plus a Protocol (which adds type-check value but is zero-cost at runtime). One factory function instead of a three-class hierarchy. The flexibility (swapping implementations) is fully preserved; the indirection is gone.


Aki's commit message captured the principle:


```
refactor(customer-repo): collapse pattern-tax to direct construction

The CustomerRepositoryFactoryProvider hierarchy added three layers
of indirection to support one runtime choice (production vs in-memory).
Collapsed to a single factory function. Behavior unchanged; 70 lines
removed; 4 files deleted.

Removed:
- CustomerRepositoryFactoryProvider
- SqlCustomerRepositoryFactory
- InMemoryCustomerRepositoryFactory
- CustomerRepository abstract base (replaced by Protocol)

The decision to defer construction to a factory is appropriate only
when the construction itself is complex or when multiple consumers
need the factory's flexibility. Neither applied here.
```


The PR was reviewed in twenty minutes (Chapter 15); the reduced indirection was visible to every reviewer. The team adopted the pattern of refusing new pattern-tax in subsequent reviews.


## 13.8 Exercises


### Concept Check


**Q1.** Your codebase has a `Logger.get_instance()` Singleton used in 230 places. A new engineer asks why this is bad — after all, it works, the code compiles, the logs come out. Walk them through a *concrete* failure scenario that would happen if you tried to write integration tests against the order-processing flow, and propose the migration to DI as a sequence of three PRs (not one giant rewrite). Why does the DI migration give back capabilities the Singleton was silently denying?


Hint
The Singleton's global state is shared *between tests*. Imagine two tests running in parallel.


**Answer:** The concrete failure: a test wants to inject a `SpyLogger` to assert that `place_order(order)` emits an audit-log entry with the order ID — but `place_order` internally calls `Logger.get_instance()`, which returns the *global* Singleton regardless of what the test passes in. Workarounds (monkey-patching, optional-logger flags, scanning the global logger's state) all break test isolation across 230 call sites.


The DI migration in three PRs:


1. **PR 1**: add an optional constructor parameter to one class (`OrderService.__init__(..., logger=None)`) defaulting to the Singleton. No call sites change yet. Add the first DI-based test for `OrderService`.
2. **PR 2**: repeat the pattern across 10–15 high-value classes. Behavior unchanged; the codebase is now DI-capable.
3. **PR 3**: construct one `Logger` at application startup, wire it through, remove `Logger.get_instance()` entirely. Tests now construct their own loggers; isolation is restored.


What DI gives back that the Singleton silently denied: test isolation (each test gets its own logger); dependencies as documentation (the constructor signature names what the class depends on); composability (a tenant-scoped logger can be wired per environment); lifecycle control (the logger gets explicit construction-time config, not lazy imports). The Singleton's "convenience" was paid for at every test, every parallel run, every environment-specific config — costs that compound across 230 call sites.


**Q2.** Two scenarios involve adding behavior to a class hierarchy. For each, pick: Visitor pattern, pattern matching over sum types, or a third option. Justify.


**Scenario A**: a Python 3.12 codebase has `Shape` with 4 concrete subclasses (`Circle`, `Square`, `Triangle`, `Pentagon`). The team wants to add `area()`, `perimeter()`, `to_svg()`, and `bounding_box()` operations. The shapes are stable (no new shapes anticipated); the operations may grow.


**Scenario B**: a Java 8 codebase (locked to Java 8 by deployment constraints) has an AST with `Expression`, `Statement`, `Declaration`, and ~30 concrete node types. The compiler-team plans to add three new analyses (`TypeCheck`, `ConstantFold`, `DeadCodeElimination`) but does not plan to add new node types.


Hint
One of these scenarios has language support for sum types / pattern matching; the other does not.


**Answer:**


**Scenario A**: use **pattern matching over a sum type**. Python 3.10+ has `match` statements; define `Shape = Union[Circle, Square, Triangle, Pentagon]`; each operation is a function with a `match shape:` body. No Visitor classes. No `accept` methods. Adding the next operation is a new function; the type checker flags missing cases at static-analysis time (with `mypy` + `--strict` or runtime via `case _:` fallthrough). Visitor here would be 1995 Java code translated literally into Python — boilerplate for no benefit.


**Scenario B**: use **the Visitor pattern**. Java 8 has no pattern matching for sealed hierarchies; the 30 node types make a long `if (node instanceof X)` chain unreadable. Visitor's double-dispatch is the language-appropriate idiom: define a `Visitor` interface with one method per node type; each analysis is a `Visitor` implementation. Adding an analysis is adding a new class; node types do not change. The Visitor pattern earns its keep here for the reason it earned its keep in 1995: the language does not have a better alternative.


**The general rule**: Visitor's status depends on the language. In languages with pattern matching over sum types (Python 3.10+, TypeScript with discriminated unions, Rust enums, Scala/Kotlin sealed classes, modern C# `switch` expressions), it is essentially obsolete. In languages without (Java pre-21, older C++, plain JavaScript), it remains the idiomatic choice. The pattern itself is sound; what changed is the toolchain around it. Reach for the language's modern feature first; fall back to Visitor when the language's modern feature does not exist.


**Q3.** Describe the pattern-tax anti-pattern. Why does it persist in legacy codebases?


Hint
The persistence has both technical and social causes.


**Answer:** Pattern-tax is the overhead of patterns applied speculatively for hypothetical flexibility that never materializes. Common forms: Abstract Factory Factory hierarchies, abstract base classes with one concrete subclass, interfaces with one implementation, generic-named classes (`Handler`, `Manager`, `Processor`).


Persistence causes:


- **Technical**: each pattern-tax structure is real code with real callers. Removing it requires understanding all callers and refactoring them. The mechanical cost is non-trivial.
- **Social**: the original author may still be on the team; refactoring their work can feel like criticism. The diffuse cost of pattern-tax (paid by every reader for years) does not get attributed to the original decision.
- **Recurrence**: AI agents trained on legacy patterns may re-introduce them; engineers who learned patterns from older textbooks may not see them as anti-patterns.


The fix is team-wide consensus (CLAUDE.md, code review discipline) combined with patient incremental refactoring (one pattern-tax structure at a time, under tests).


**Q4.** Why does the chapter advocate "applying patterns retrospectively, not prospectively"?


Hint
What is the failure rate of predicted flexibility?


**Answer:** Prospective pattern application predicts future flexibility; the prediction is often wrong. Many anticipated extensions never arrive; the pattern overhead is paid for no benefit. Retrospective pattern application waits for the second concrete case to demonstrate that the flexibility is real; the pattern is introduced when justified, with a real second case as evidence.


The discipline produces simpler code in the present (no pattern-tax) and appropriately patterned code in the future (when the pattern's value is proven). The alternative (apply patterns now in case we need them) accumulates pattern-tax that future engineers must navigate.


The deeper lesson: code is read more than written; the cost of pattern-tax is paid by readers; the benefit of anticipated flexibility is hypothetical. Optimize for readers; let flexibility emerge from concrete demand.


### Application Problems


**Q5.** Identify a Singleton in your codebase (if any). Refactor it to dependency injection. Compare the test isolation before and after.


Hint
The refactor usually touches every call site; the IDE can help.


**Answer:** This is an open exercise. A common pattern: a `Logger.getInstance()` or `Database.getInstance()` Singleton. Refactor by:


1. Add a constructor parameter for the dependency to each class that uses the Singleton.
2. At application startup, construct one instance of the dependency and inject it everywhere.
3. Remove the Singleton's static `getInstance()` method.


Test isolation: before the refactor, tests of two classes that share the Singleton interfere (the Singleton's state persists across tests). After the refactor, each test constructs its own dependency or shares only what it explicitly wants to share; isolation is improved.


The refactor is one of the highest-leverage DI conversions; the test improvement compounds across the suite.


**Q6.** Find a Visitor in your codebase (or in a legacy codebase you have access to). Refactor it to pattern matching (in a language that supports it) or to a simple `if/elif` chain (if not). Report the line count change.


Hint
The line count usually drops by 30-60%.


**Answer:** This is an open exercise. A typical Visitor with 5 shapes and 3 operations: 5 accept methods + 3 visitor classes × 5 visit methods = 20 method bodies. The pattern matching alternative: 3 functions × 5 cases = 15 cases. The line count drop varies but is usually 30-50%.


The deeper savings are in *cognitive load*: the pattern matching version reads as "for each shape, what is the area?" The Visitor version reads as "the shape accepts a visitor that visits the shape," which requires understanding the double-dispatch indirection. The reader of pattern matching learns the shapes; the reader of Visitor learns the protocol.


**Q7.** Audit one of your team's AI-generated PRs for pattern-tax. Identify any factories, abstract bases, or interfaces that exist without justification. Propose simplifications.


Hint
Look for classes with `Factory`, `Provider`, `Manager`, `Handler` in the name.


**Answer:** This is an open exercise. A common finding: the AI generated a `XxxFactory` for a class that has one consumer and no flexibility need. Simplification: collapse the factory into a direct constructor call. Another common finding: an interface with one implementation. Simplification: remove the interface; use the concrete type directly.


For each simplification, the engineer adds a comment to the PR explaining the change. Over time, the team's CLAUDE.md absorbs the pattern preferences; subsequent AI PRs reflect them.


### Think Deeper


**Q8.** Argue: "AI agents make pattern-tax cheaper to identify and remove; we should be more aggressive about refactoring it out." Counter-argue: "AI agents make pattern-tax easier to introduce; the net effect on codebases is worse, not better."


**Discussion:** Pro: AI can grep for the anti-pattern signals (factories with one consumer, interfaces with one implementation) faster than humans; AI can perform the mechanical refactor (collapse the layer, update callers) under test; the human's role is decision and review, both faster than mechanical work.


Pro the counter: AI also *generates* pattern-tax from training data, especially when prompted with generic requests like "build a flexible architecture." The AI's defaults reflect training data, which is dominated by tutorials demonstrating patterns at full ceremony. Without explicit CLAUDE.md guidance, AI-augmented codebases accumulate pattern-tax faster than they shed it.


The synthesis: AI is a multiplier in both directions. With CLAUDE.md discipline and review discipline, the multiplier helps clean up codebases. Without those disciplines, the multiplier accelerates pattern-tax accumulation. The net effect depends on team practice, not on AI alone.


**Q9.** What patterns or anti-patterns from this chapter might *not* be anti-patterns in five years? What conditions would have to change?


**Discussion:** Singleton's status might shift if a new use case emerges where DI is impractical (a yet-to-be-invented runtime environment where injection cannot work). This is speculative; for now, DI is dominant.


Visitor's status might shift if the language ecosystem retreats from pattern matching (unlikely) or if a new dispatch problem emerges that Visitor solves better than pattern matching (also unlikely).


Pattern-tax (the broader anti-pattern) might shift if codebases become so disposable that "code we will throw away in three months" becomes the norm; in that case, the cost of pattern-tax is bounded (it dies with the codebase) and the tax may be acceptable. This is the gist of the "throw-away code" argument; it has merit for prototypes, exploratory work, and AI-generated code that will be replaced before it ages. For production code expected to live more than a year, pattern-tax remains an anti-pattern.


The general pattern: anti-patterns are *context-dependent*. The chapter's status reports are 2026-current; they should be reassessed periodically. The skill of the working engineer is to know the patterns deeply enough to recognize when their context shifts.


## Chapter Summary


Singleton (§13.1) was replaced by dependency injection because DI exposes dependencies explicitly, enables test isolation, and composes better. The replacement is now standard in most frameworks; Singleton in new code is usually a sign of training-data influence.


Visitor (§13.2) was replaced by pattern matching over sum types because pattern matching is shorter, more readable, and type-checked. The replacement requires language support, which now exists in Python, TypeScript, Rust, Scala, Kotlin, and others.


Pattern-tax (§13.3) is the broader anti-pattern of layered abstractions added speculatively. The discipline is to apply patterns retrospectively when a second case demonstrates the value, not prospectively in anticipation. The fix for inherited pattern-tax is incremental: identify, characterize, collapse, prevent recurrence.


Other dated patterns (§13.4): Template Method (replaced by composition), Memento (replaced by serialization or event sourcing), Chain of Responsibility (replaced by middleware), Builder (replaced by named arguments and dataclasses). Each appears in legacy code; each is rarely the right choice in new code.


The AI-Layer (§13.5) is that LLMs propose patterns from training data including the over-applied ones. The discipline is to recognize pattern-tax signals (multi-layer factories, single-impl interfaces, generic names) and to decline them via CLAUDE.md guidance and PR review. This is the concrete operationalization of Thread C lie #2 (over-abstraction).


Chapter 14 closes Part V with Hexagonal Architecture and Functional Core / Imperative Shell: design principles that organize the codebase to maximize testability and minimize the entanglement of business logic with I/O. The patterns from Chapter 12 are the moves; the patterns from this chapter are what to avoid; Chapter 14 is the architectural frame that keeps the moves coherent at scale.


### Three Takeaways


1. **Run a one-day pattern-tax audit on a legacy subsystem.** Grep for `Factory`, `Provider`, `Manager`, `Handler` in class names; for abstract base classes with one concrete subclass; for interfaces with one implementation. Each is a candidate for collapse.
2. **Migrate one Singleton to DI in your codebase this quarter.** Pick the most-accessed one. Constructor injection at the boundary; remove `getInstance`. Test isolation improvements arrive immediately.
3. **Add a "Forbidden patterns" section to your CLAUDE.md.** List Singleton, Visitor, Factory Factory, Builder (where the language has named arguments). The agent will stop generating them after the file lands.

© Socratopia — socratopia.app← PreviousPatterns That Stayed UsefulNext →Hexagonal Architecture and Functional Core / Imperative Shell•*Three closing moves: run a one-day pattern-tax audit on a legacy subsystem, migrate your most-accessed Singleton to DI this quarter, and add a Forbidden Patterns section to your CLAUDE.md so the agent stops generating them. Which one do you want to start with?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Hexagonal Architecture and Functional Core / Imperative Shell


A Helix subsystem in early 2024 had a `PricingService` that read customers from Postgres, evaluated rules from a Yaml config file, made HTTP calls to a tax-rate provider, charged via Stripe, and wrote results to a logging service, all inside a single 300-line method. Tests for the method required: a real Postgres test database, a real test S3 bucket for the Yaml config, a real test tax provider mock at a specific URL, a real test Stripe account, and the test logger. Each test took several seconds to set up and a few seconds to run; the suite was unbearably slow. Bugs that should have been unit-test-detectable instead required full integration tests; the team often skipped writing tests at all.


Aki refactored the subsystem in late 2024 to apply two related design principles: Hexagonal Architecture (Ports and Adapters) and Functional Core / Imperative Shell. The same business logic was extracted into pure functions; the I/O was pushed to the edges; the tests of the business logic became fast, deterministic, and numerous. The integration tests remained, but only for the I/O edges; the bulk of the test suite was now milliseconds per test.


This chapter is about the two related principles that organize a codebase to make this possible: Hexagonal Architecture as the high-level frame, and Functional Core / Imperative Shell as the testable-design pattern. Both are 2026-current; both compound with the test, refactoring, and pattern disciplines of the previous chapters.


## 14.1 Hexagonal Architecture


Hexagonal Architecture, also called Ports and Adapters, was named by Alistair Cockburn in 2005. The shape: the application's core business logic sits at the center; external systems (databases, message queues, HTTP APIs, user interfaces, file systems) are at the perimeter; the connections between core and perimeter go through *ports* (abstract interfaces defined by the core) and *adapters* (concrete implementations that bridge core and external system).


### Definition: Hexagonal Architecture


Hexagonal Architecture places the application's business logic at the core, isolated from external systems. The core defines *ports* (abstract interfaces) for the operations it needs to perform on external systems; *adapters* implement the ports against specific external systems. The core depends only on its own ports; the adapters depend on both the ports and the external systems.


In plain language: write your business logic so it does not know how data gets in or out. Plug in the database, the HTTP transport, the queue, the UI as separate adapters. Swap any adapter without changing the core.


### A worked example


The Helix pricing subsystem after refactoring:


```
# Ports (defined by the core)
class CustomerPort(Protocol):
    def find(self, cid: str) -> Optional[Customer]: ...

class RuleConfigPort(Protocol):
    def load_rules(self) -> list[Rule]: ...

class TaxRatePort(Protocol):
    def rate_for(self, region: str) -> Decimal: ...

class ChargePort(Protocol):
    def charge(self, customer: Customer, amount: Decimal, currency: str) -> ChargeResult: ...

class AuditLogPort(Protocol):
    def log(self, event: str, data: dict) -> None: ...

# Core (depends only on ports and on domain types)
class PricingService:
    def __init__(self,
                 customers: CustomerPort,
                 rules: RuleConfigPort,
                 tax: TaxRatePort,
                 charges: ChargePort,
                 audit: AuditLogPort):
        self._customers = customers
        self._rules = rules
        self._tax = tax
        self._charges = charges
        self._audit = audit

    def price_and_charge(self, customer_id: str, product_id: str) -> ChargeResult:
        customer = self._customers.find(customer_id)
        rules = self._rules.load_rules()
        base_price = compute_price(customer, product_id, rules)  # pure function
        tax_rate = self._tax.rate_for(customer.region)
        total = base_price * (1 + tax_rate)
        result = self._charges.charge(customer, total, customer.currency)
        self._audit.log('charge_completed', {'customer_id': customer_id, 'amount': str(total)})
        return result

# Adapters (one per external system)
class SqlCustomerAdapter:
    def __init__(self, pool): self._pool = pool
    def find(self, cid): ...  # actual SQL

class S3RuleConfigAdapter:
    def __init__(self, s3_client, bucket, key): ...
    def load_rules(self): ...  # actual S3 read and Yaml parse

class HttpTaxRateAdapter:
    def __init__(self, http_client, base_url): ...
    def rate_for(self, region): ...  # actual HTTP call

class StripeChargeAdapter:
    def __init__(self, stripe_key): ...
    def charge(self, customer, amount, currency): ...  # actual Stripe call

class CloudWatchAuditLogAdapter:
    def log(self, event, data): ...  # actual CloudWatch call
```


The benefit: the core `PricingService` depends on five abstract ports. Tests pass in-memory fakes for each port. The bulk of the testing is on `PricingService`'s logic, fast and deterministic. The adapters are tested separately against the real external systems, slowly and integration-style.


### The pure-function inset


Notice the `compute_price` function inside `price_and_charge`. It is a pure function: customer, product_id, rules in; price out. It can be tested without any ports at all. This is the *functional core* idea (§14.3) at work inside the hexagonal frame.


### Common Misconception


A common misconception is "hexagonal architecture is enterprise overkill." The mistake is conflating the *frame* with the ceremony. The frame is "define your ports, write your core against them, implement adapters separately." For a small service, this can mean five ports and five adapters; for a large service, fifty of each. The frame scales with the codebase; the ceremony only appears when it earns its keep.


A specific test: does the codebase have business logic that is tangled with I/O? If yes, hexagonal is justified. If no (a tiny script, a one-off tool), it is not. The Helix subsystem in 2024 had massive tangling; the refactor paid back within months.


## 14.2 Ports and adapters in detail


The vocabulary:


- **Port**: an abstract interface defined by the core. Named after the *capability* the core needs (`CustomerPort`, `ChargePort`), not after the external system.
- **Adapter**: a concrete implementation of a port. Named after the *external system* (`SqlCustomerAdapter`, `StripeChargeAdapter`).
- **Driver / Driven**: ports come in two flavors. *Driving ports* are how the outside world enters the core (HTTP routes, CLI commands, event handlers triggering core actions). *Driven ports* are how the core acts on the outside world (database access, vendor SDKs, message publishing). The terminology is from Cockburn's original paper.


### Driver ports


Driver ports are the entry points to the core. A web service has driver ports for each HTTP route:


```
class PricingDriverPort(Protocol):
    def price_and_charge(self, customer_id: str, product_id: str) -> ChargeResult: ...

# Adapter: HTTP routing
@app.post('/api/charge')
async def http_charge(request: ChargeRequest, pricing: PricingDriverPort = Depends(get_pricing)):
    result = pricing.price_and_charge(request.customer_id, request.product_id)
    return {'status': result.status, 'amount': str(result.amount)}
```


The HTTP adapter knows about request/response shapes, status codes, JSON serialization. The driver port (which is satisfied by `PricingService`) knows only the domain operation.


### Driven ports


Driven ports are how the core acts on the outside. The §14.1 examples were all driven ports.


The split matters: tests of the core run with fake driving inputs (call the methods directly, no HTTP) and fake driven outputs (in-memory adapters). The HTTP adapter is tested separately with an HTTP client; the database adapter is tested separately with a real database.


### The dependency direction


The core depends on its own ports (abstract types it defined). The ports do not depend on the core's concrete classes. The adapters depend on both the ports (to implement them) and the external systems (to do the work). The external systems depend on neither.


Direction: external → adapter → port → core → port → adapter → external. The core sits in the middle; ports are abstractions on both sides.


This direction is what allows the core to be tested without external systems: substitute fake adapters; the core is unchanged.


## 14.3 Functional Core / Imperative Shell


Gary Bernhardt named *Functional Core / Imperative Shell* (FC/IS) in a 2012 talk. The shape is a stricter version of Hexagonal: the core is not just isolated from I/O, it is *pure*. All side effects, all I/O, all mutation lives in a thin imperative shell at the edge.


### Definition: Functional Core / Imperative Shell


In FC/IS, the application's core is a set of pure functions: they take inputs and return outputs with no side effects. The imperative shell handles I/O, side effects, and orchestration; it calls into the pure core with inputs and uses the outputs to drive side effects.


In plain language: do the thinking in pure functions; do the doing in a thin orchestration layer. The thinking is testable trivially; the doing is small enough to test directly.


### A worked example


The pricing logic refactored further into FC/IS form:


```
# Functional core (pure)
def compute_price_decision(customer: Customer,
                           product_id: str,
                           rules: list[Rule],
                           tax_rate: Decimal) -> PriceDecision:
    """Pure: given inputs, return what should happen."""
    matching_rule = next((r for r in rules if r.matches(customer, product_id)), None)
    base_price = matching_rule.price if matching_rule else default_price(product_id)
    total = base_price * (1 + tax_rate)
    return PriceDecision(
        base_price=base_price,
        tax_amount=base_price * tax_rate,
        total=total,
        rule_id=matching_rule.id if matching_rule else None,
    )

# Imperative shell
class PricingOrchestrator:
    def __init__(self, customers, rules, tax, charges, audit):
        self._customers = customers
        self._rules = rules
        self._tax = tax
        self._charges = charges
        self._audit = audit

    def price_and_charge(self, customer_id: str, product_id: str) -> ChargeResult:
        # Gather inputs (side-effectful reads)
        customer = self._customers.find(customer_id)
        rules = self._rules.load_rules()
        tax_rate = self._tax.rate_for(customer.region)

        # Decide (pure)
        decision = compute_price_decision(customer, product_id, rules, tax_rate)

        # Act (side-effectful writes)
        result = self._charges.charge(customer, decision.total, customer.currency)
        self._audit.log('charge_completed', {
            'customer_id': customer_id,
            'amount': str(decision.total),
            'rule_id': decision.rule_id,
        })
        return result
```


The pure function `compute_price_decision` is the *decision logic*. It is testable with thousands of property-based test cases (Chapter 6) at microsecond speed. The orchestrator is a *coordinator*: it does the reads, calls the pure function, does the writes. The coordinator is small (a few dozen lines), so it can be tested directly with fakes.


### Why FC/IS is stricter than Hexagonal


Hexagonal allows the core to have any structure; the requirement is only that I/O is mediated by ports. FC/IS adds the constraint that the core's logic is *pure*: no mutation, no I/O, no nondeterminism.


The benefit of the strictness: pure functions are the most testable code in any codebase. Property-based testing applies directly. Refactoring is safe by construction. Reasoning is easy because there is no hidden state.


The cost: not all logic fits naturally into pure functions. Some decisions are inherently sequential and stateful (a state machine with many transitions, a long-running computation that accumulates results). For these, the imperative shell can be larger, or the pure core can model the state explicitly (state-machine transitions as pure functions returning new states).


### The split-the-decision pattern


A common FC/IS shape, used in the example above:


1. **Gather**: read everything you need from external systems.
2. **Decide**: call a pure function that returns a decision object.
3. **Act**: write the consequences to external systems.


This three-phase structure makes the orchestration explicit. The pure decision can be tested exhaustively; the gather and act phases are thin enough to test with fakes; the whole orchestrator is easy to reason about.


## 14.4 Testing under hexagonal and FC/IS


The test pyramid (Chapter 5) takes on a clearer shape under these architectures:


- **Unit tests for the functional core**: thousands of fast tests, often property-based. The core is the bulk of the test count.
- **Component tests for the orchestrators**: dozens of tests with in-memory adapters. Verify orchestration logic without external systems.
- **Adapter tests**: a handful of tests per adapter, often integration-style with real or near-real external systems (Postgres in Docker, sqlite in memory, recorded Stripe responses).
- **End-to-end tests**: very few, only for the most critical user-visible flows.


The Helix subsystem after Aki's refactor had this distribution: 380 unit tests on the functional core, 25 component tests on the orchestrators, 12 adapter tests, 3 end-to-end tests. Total suite runtime came down by roughly an order of magnitude during the refactor, which is the typical shape when an I/O-tangled subsystem is refactored into FC/IS. The qualitative outcome is the reliable part: the fast suite ran on every commit; engineers used it freely; bugs surfaced at the unit-test level rather than in production.


### Mutation testing in the core


The functional core's purity makes mutation testing (Chapter 6) particularly effective. Pure functions have no hidden state to confuse the mutation tool; every survival is a real gap in the test suite. Aki's pricing core had a mutation score of 89% after the refactor and the addition of property-based tests; the gap from 100% was mostly equivalent mutants.


## 14.5 The Repository pattern as FC/IS in practice


Chapter 7's Repository pattern is exactly the driven-port abstraction in hexagonal terms. Application code (the core) depends on the `CustomerRepository` interface; the SQL implementation is the adapter; tests use the in-memory implementation.


The chain of compounding disciplines:


- Test doubles (Chapter 7) → Repository pattern → driven ports → hexagonal architecture → functional core + imperative shell.


Each level builds on the previous. An engineer who has internalized the lower levels recognizes the higher levels as the natural conclusion. An engineer who skips levels finds the higher levels arbitrary or over-engineered.


This is why the chapter sequence matters: testing first (Chapters 5-8), then refactoring (9-11), then patterns sensibly applied (12-13), then architectural frame (this chapter). The order is the dependency order; each chapter builds on its predecessors.


## 14.6 The AI-Layer: agents and architectural shape


LLMs in 2026 know hexagonal architecture and FC/IS from training data. They can generate code that follows the shapes when asked. They are unreliable at:


- **Recognizing when the shape is appropriate.** The agent applies hexagonal to small scripts where it is overkill, or it generates flat code with tangled I/O for systems where hexagonal would help. The judgment of whether the codebase justifies the shape is human work.
- **Maintaining the shape over time.** The agent in agent-PR mode might add code that violates the shape (a driven port called from a pure function, side effects inside the functional core). The PR review (Chapter 15) is where this is caught.
- **Naming ports and adapters consistently.** The agent may generate port names like `IDatabase` or `DataAccessLayer` that do not follow the team's naming convention; the CLAUDE.md should specify the convention.


### The CLAUDE.md for architectural shape


A CLAUDE.md entry that codifies the team's architectural preferences:


```
## Architectural shape

We use Hexagonal Architecture for our backend services:
- Business logic lives in `src/core/`.
- Ports (Protocols) are defined in `src/core/ports/`.
- Adapters live in `src/adapters/&#x3C;system>/`.
- Tests of the core use in-memory adapters from `tests/fakes/`.

Within the core:
- Decision logic should be pure functions in `src/core/decisions/`.
- Orchestrators are in `src/core/orchestrators/` and use the gather/decide/act pattern.

When adding a new external system, add a port first (in `src/core/ports/`),
then an in-memory fake (in `tests/fakes/`), then the production adapter.
```


The instruction guides agent-generated code toward the shape. Agents follow the convention when it is specified; they generate inconsistent code when it is not.


### Refactoring legacy code into the shape


The opening vignette (Helix's 300-line method) is a common starting point. The refactoring sequence:


1. **Identify the I/O at the edges.** Find every database call, HTTP call, file read, queue operation. Each is a candidate for an adapter.
2. **Define ports** for each I/O capability the core needs. Name them after the capability, not the system.
3. **Inject the adapters** into the core class via the constructor.
4. **Replace direct I/O calls with port calls.** Mechanical refactor; tests pass throughout if characterization tests (Chapter 10) are in place.
5. **Find the decision logic and extract it as pure functions.** This is the FC/IS step, usually a separate PR.
6. **Move tests** from integration-heavy to core-unit-heavy as the shape emerges.


Aki's refactor of the pricing subsystem took approximately three weeks distributed across two months. The agent did much of the mechanical work in step 4 (port introduction) and step 5 (pure function extraction); Aki directed and reviewed. The test suite came down by roughly an order of magnitude in runtime during the refactor (the §14.4 illustrative example puts numbers on it); the bug rate dropped in the following quarter. Before opening the agent for any of this work, Aki did what she always did: she wrote a small failing test for the next step's intended outcome and ran it first, so the agent had a target rather than a vague direction.


## 14.7 Working example: an order processing module under hexagonal + FC/IS


A complete real-shape example, sketched:


```
# src/core/ports/customer_port.py
class CustomerPort(Protocol):
    def find(self, cid: str) -> Optional[Customer]: ...

# src/core/ports/payment_port.py
class PaymentPort(Protocol):
    def charge(self, c: Customer, amount: Decimal) -> ChargeResult: ...

# src/core/ports/inventory_port.py
class InventoryPort(Protocol):
    def reserve(self, sku: str, qty: int) -> bool: ...
    def release(self, sku: str, qty: int) -> None: ...

# src/core/ports/audit_port.py
class AuditPort(Protocol):
    def log(self, event: str, data: dict) -> None: ...

# src/core/decisions/order_decision.py (pure function)
def decide_order(customer: Customer,
                 items: list[OrderItem],
                 current_date: date) -> OrderDecision:
    """Pure decision: given the customer, items, and date, what should happen?"""
    if customer.is_blocked:
        return OrderDecision(kind='reject', reason='customer_blocked')
    if not items:
        return OrderDecision(kind='reject', reason='empty_order')
    total = sum(item.price * item.quantity for item in items)
    discount = compute_discount(customer, total)
    final = total * (1 - discount)
    return OrderDecision(
        kind='accept',
        total=total,
        discount=discount,
        final_amount=final,
        items=items,
    )

# src/core/orchestrators/order_orchestrator.py (imperative shell)
class OrderOrchestrator:
    def __init__(self, customers: CustomerPort, payment: PaymentPort,
                 inventory: InventoryPort, audit: AuditPort):
        self._customers = customers
        self._payment = payment
        self._inventory = inventory
        self._audit = audit

    def place_order(self, customer_id: str, items: list[OrderItem]) -> OrderResult:
        # Gather
        customer = self._customers.find(customer_id)
        if not customer:
            return OrderResult(status='error', error='customer_not_found')

        # Decide (pure)
        decision = decide_order(customer, items, current_date=date.today())

        # Act
        if decision.kind == 'reject':
            self._audit.log('order_rejected', {'customer_id': customer_id, 'reason': decision.reason})
            return OrderResult(status='rejected', reason=decision.reason)

        for item in decision.items:
            if not self._inventory.reserve(item.sku, item.quantity):
                # rollback and reject
                for prev_item in decision.items[:decision.items.index(item)]:
                    self._inventory.release(prev_item.sku, prev_item.quantity)
                return OrderResult(status='rejected', reason='inventory_unavailable')

        charge_result = self._payment.charge(customer, decision.final_amount)
        if charge_result.status != 'success':
            for item in decision.items:
                self._inventory.release(item.sku, item.quantity)
            return OrderResult(status='rejected', reason='payment_failed')

        self._audit.log('order_placed', {
            'customer_id': customer_id,
            'amount': str(decision.final_amount),
            'items': len(decision.items),
        })
        return OrderResult(status='success', total=decision.final_amount)
```


The pure `decide_order` function is testable with hundreds of property-based test cases. The `OrderOrchestrator` is testable with in-memory adapters at component level. The HTTP route that invokes `place_order` is testable at the route level. Each layer has its own tests; the layers compose; the whole system is well-tested without an integration test for every behavior.


## 14.8 Exercises


### Concept Check


**Q1.** A team applying hexagonal architecture for the first time draws their pricing service's port boundaries as follows. For each item, decide: is it a driver port, a driven port, or neither?


(a) `POST /api/charge` HTTP route handler.
(b) `CustomerRepository.find(customer_id)`; the SQL-backed implementation.
(c) `StripeChargeAdapter.charge(amount, currency, token)`.
(d) A nightly scheduled job that runs `recompute_pricing_table()` on all customers.
(e) An event-bus consumer that reacts to `customer.updated` events and refreshes a cache.
(f) A pure function `compute_discount(customer, order, rules) -> Decimal`.


Hint
Driver ports = how the outside *enters* the core. Driven ports = how the core *acts on* the outside.


**Answer:**


(a) **Driver port**; HTTP routes are how external callers enter the core. The handler translates the HTTP request into a call to a core method; the adapter is the routing/serialization layer.


(b) **Driven port**; the core asks the Repository for data; the SQL adapter implements the request. The core does not know SQL; the Repository abstracts persistence.


(c) **Driven port**; the core asks for a charge; the Stripe adapter translates the request into the vendor's API. The core does not know Stripe; the adapter abstracts the vendor.


(d) **Driver port**; scheduled jobs are how time (an "external system") drives the core. The cron runner is the adapter; it knows about schedules and time, the core does not.


(e) **Driver port**; event consumers are how external events drive the core. The bus consumer is the adapter that translates `customer.updated` events into core method calls.


(f) **Neither**; a pure function inside the core is just the core. Ports are *boundaries* between core and outside. A pure helper function used by the core is not at a boundary; it has no adapter; it is just code in the functional core (§14.3).


The general rule: ports are at boundaries. Driver ports answer "how does the outside get in?" Driven ports answer "how does the core reach out?" Pure code in the middle is not a port; it is the core. The distinction matters because tests of the core wire fake driver inputs (call the methods directly) and fake driven outputs (in-memory adapters); the core's internal pure functions need no test fakery at all.


**Q2.** A teammate has refactored a critical pricing function to take all its inputs as parameters (good!) but the function still calls `datetime.now()` once internally to check whether a promotional rule is currently active. They say: "It does not do I/O. The Hexagonal frame is satisfied; there are no port calls. Why are you asking me to inject the clock too?" Construct your argument for why injecting the clock (making the function fully pure) is worth the small extra parameter. Tie your argument to a *specific* property-based test that you can write only after the change.


Hint
Property-based testing requires deterministic functions. `datetime.now()` makes the function nondeterministic.


**Answer:** The teammate is half right: no I/O happens. But "no I/O" is not the same as "pure." A function that reads from `datetime.now()` is *nondeterministic*: given the same `customer` and `rules` arguments, it produces different results depending on when it is called. The result on Tuesday differs from the result on Wednesday; the result during a promotion differs from the result after.


This breaks the FC/IS contract in a specific way: **the function cannot be exhaustively tested with property-based testing because property tests cannot reproduce the failing time.** If Hypothesis finds a case where the function misbehaves at 23:59:59 UTC on the last day of a promotion, you cannot reliably re-run that test case; the next run is at a different time and the bug does not reproduce. The framework shrinks the input, but it cannot shrink "the time when the test ran." Your debugging is reduced to "this used to fail, can you check?"


Injecting the clock fixes this: `compute_price(customer, rules, current_time: datetime)`. Now:


```
@given(customer_strategy, rules_strategy, st.datetimes(min_value=date(2020, 1, 1), max_value=date(2030, 12, 31)))
def test_pricing_decision_is_deterministic_for_fixed_inputs(customer, rules, t):
    assert compute_price(customer, rules, t) == compute_price(customer, rules, t)
```


That property test runs thousands of generated `(customer, rules, time)` triples and catches the boundary case at 23:59:59 on the last promotion day. The framework records the failing triple in its example database; the next run replays the same triple; you can debug deterministically.


The deeper point: I/O isolation is a *step toward* purity, but the FC/IS discipline is the full step. Nondeterministic dependencies (time, randomness, hidden caches, mutable globals) all break the same property; given the same inputs, the function must always produce the same output. The cost of the extra parameter is one line in the signature; the benefit is the entire surface of property-based testing being applicable. For pricing logic where edge-case bugs lose customer money, this is rarely a bad trade.


**Q3.** Defend or refute: "Hexagonal architecture is over-engineering for small services."


Hint
The frame versus the ceremony.


**Answer:** The frame ("define ports, write core against them, implement adapters separately") is appropriate for any service with business logic and external systems. The *ceremony* (many layers of abstraction, separate packages, elaborate naming conventions) is the over-engineering.


For a small service with five operations and three external systems, hexagonal can mean five ports (one per external system or per capability), three adapters in production, three adapters in tests. The total code increase is modest; the testing improvement is significant. For a 100-line script with one I/O call, hexagonal is overkill; the script does not have business logic distinct from I/O.


The test: does the codebase have business logic tangled with I/O that you would like to test independently? If yes, the frame helps. If no, it does not. The size of the service is a poor proxy for the answer.


**Q4.** What is the "gather, decide, act" pattern, and why is it useful?


Hint
§14.3's three-phase structure.


**Answer:** Gather, decide, act splits an orchestration into three phases:


- **Gather**: read all needed inputs from external systems (side-effectful reads).
- **Decide**: call a pure function with the gathered inputs to produce a decision object.
- **Act**: write the consequences of the decision to external systems (side-effectful writes).


The pattern is useful because it isolates the decision (the interesting logic) from the I/O (the mechanical work). The decision is a pure function that can be tested exhaustively; the gather and act phases are thin orchestration that can be tested with fakes.


It also makes the orchestrator's structure explicit and predictable. Engineers reading the orchestrator know to look for the three phases; new orchestrators are easy to write because the shape is familiar.


The pattern fails when the orchestration is genuinely interleaved (decide-and-act repeatedly in a loop, with each decision depending on the previous action's result). For such cases, the orchestrator is larger and more imperative; the FC/IS discipline accommodates this with state-machine-style pure functions returning next states, but the shape is less clean.


### Application Problems


**Q5.** Take a module in your codebase that has business logic tangled with I/O. Refactor it to hexagonal architecture: define ports, extract the core, implement adapters separately. Report the test-suite speed before and after.


Hint
The test-speed improvement is often dramatic (10× or more) for I/O-heavy modules.


**Answer:** This is an open exercise. Common outcomes:


- The refactor takes 1-3 weeks for a substantive module.
- The test suite for the module shrinks by 5-20× in runtime (integration tests replaced by unit tests of pure functions).
- The test count *increases* because the pure functions are easy to test in many cases.
- The bug rate in the next quarter drops because the unit tests catch issues earlier.


The compounding effect: refactoring the second module is faster than the first because the team has internalized the pattern and the supporting infrastructure (fake adapters, port conventions) is in place.


**Q6.** Identify the pure decision in an orchestration in your codebase. Extract it as a pure function. Test it with at least one property-based test (Chapter 6).


Hint
The decision is often a multi-line conditional in the middle of an orchestrator.


**Answer:** This is an open exercise. A typical finding: an orchestrator computes a value through several conditionals and arithmetic operations; the conditionals depend only on the inputs and a few constants. Extract the computation as a pure function `compute_&#x3C;thing>(inputs) -> Decision`; the orchestrator calls it; the orchestrator is shorter and clearer.


A property-based test on the extracted function: typically a structural invariant ("the decision's `total` equals the sum of the items' prices times their quantities") or a domain rule ("a decision with a discount rule applied has `discount_amount > 0`"). Property tests on the pure function execute in microseconds and exercise hundreds of input combinations.


The lesson: pure functions are the most testable code in any codebase. Extracting them from orchestrators is high-leverage refactoring.


**Q7.** Use an AI agent to refactor a tangled module into hexagonal + FC/IS form. Specify the target shape in the prompt; review the agent's output. Did it apply the shape correctly? Did it leak I/O into the core?


Hint
The CLAUDE.md from §14.6 specifies the conventions; with it, the agent's output is more consistent.


**Answer:** This is an open exercise. Common findings:


- With a clear CLAUDE.md, the agent produces a passable hexagonal refactor with appropriate port and adapter names.
- Without it, the agent's ports and adapters have inconsistent names (`IDatabase` vs `DatabasePort` vs `CustomerRepository`) and the core may have small I/O leaks.
- The pure-function extraction is often incomplete; the agent extracts the obvious decision but leaves I/O-adjacent logic in the orchestrator. The human's review catches the remaining extractions.


The lesson: AI is a multiplier on architectural work, but it requires explicit guidance about the conventions. The CLAUDE.md is the lever; without it, the agent's defaults drift.


### Think Deeper


**Q8.** Argue: "Functional Core / Imperative Shell is the architectural shape best suited to AI-augmented engineering in 2026." Counter-argue: "FC/IS is too constraining for many real-world systems; hexagonal architecture without the purity constraint is the practical choice."


**Discussion:** Pro FC/IS: pure functions are AI-augmented engineering's sweet spot. AI generates and tests pure functions easily; mutation testing works best on them; property-based testing applies directly; refactoring is safe. As AI's role grows, the codebase that maximizes pure functions maximizes AI's productive surface. The codebase that is mostly imperative shell is mostly hard-to-test legacy.


Counter: FC/IS imposes a strict purity constraint that not all logic fits naturally into. Stateful workflows, distributed transactions, long-running computations with side effects: these are genuinely hard to express as pure functions. Hexagonal architecture (without the purity constraint) gives the I/O-isolation benefit while accommodating impure cores.


The synthesis: FC/IS where it fits; hexagonal everywhere else. The discipline is to *prefer* purity in the core and to fall back to impurity when the domain genuinely requires it. The codebase ends up with a mix: a large pure core for decision logic, a smaller stateful core for workflows, a thin imperative shell for I/O. Each is testable in its own way; the integration is the orchestration; the shape stays clean.


**Q9.** Trace the dependency chain from Chapter 5 (test pyramid) through this chapter. How does each chapter's discipline depend on the previous ones?


**Discussion:**


The chain:


- **Chapter 5 (test pyramid)**: the shape that distributes testing across layers. Requires good unit tests to function.
- **Chapter 6 (property-based and mutation testing)**: the depth-of-testing discipline. Requires testable code to apply.
- **Chapter 7 (test doubles and Repository)**: the isolation mechanism. Requires the codebase to expose ports (or to be refactored to do so).
- **Chapter 8 (TDD vs test-after)**: the strategic choice. Requires the previous testing disciplines to be in place; the choice is moot if the tests would not be good either way.
- **Chapter 9 (the twelve refactorings)**: the mechanical moves. Requires tests to be safe.
- **Chapter 10 (refactoring under test)**: the safety net. Requires the testing disciplines from Chapters 5-7.
- **Chapter 11 (big refactors with feature flags)**: the strategic refactor. Requires the safety net and the team's commitment.
- **Chapter 12 (patterns that stayed useful)**: vocabulary for design moves. Requires familiarity with the moves themselves.
- **Chapter 13 (patterns that aged badly)**: the discipline of restraint. Requires knowing what to avoid.
- **Chapter 14 (hexagonal + FC/IS)**: the architectural frame. Requires all previous chapters: tests for isolation, refactorings for moves, patterns for vocabulary, restraint to avoid pattern-tax.


Each chapter is a prerequisite for the next; the order is the dependency order. A reader who has internalized Chapters 5-14 has the test-and-design foundation for the rest of the book.


## Chapter Summary


Hexagonal Architecture (§14.1, §14.2) places business logic at the core, isolates it from external systems via ports, and implements ports as adapters for specific external systems. The shape is the basis for testable design: tests of the core use in-memory adapters; tests of adapters run separately with real external systems.


Functional Core / Imperative Shell (§14.3) is the stricter variant: the core is pure, the shell handles all I/O and orchestration. Pure functions are the most testable code in any codebase; FC/IS maximizes the pure surface. The gather-decide-act pattern is the canonical orchestration shape under FC/IS.


Testing under hexagonal + FC/IS (§14.4) produces a clean test pyramid: thousands of pure-function unit tests, dozens of orchestrator component tests, a handful of adapter integration tests, very few end-to-end tests. The Helix subsystem refactor shrank the test suite's runtime by roughly an order of magnitude and dropped the bug rate.


The Repository pattern (§14.5) from Chapter 7 is the driven-port abstraction in hexagonal terms. The chapter sequence (testing → refactoring → patterns → architectural frame) is the dependency order; each chapter builds on its predecessors.


The AI-Layer (§14.6) is that LLMs know the shapes from training data but require explicit guidance to apply them consistently. The CLAUDE.md is the lever; with it, agent-generated code follows the shape; without it, defaults drift toward training-data norms.


Part VI (Chapters 15-16) covers code review and team practices. Code review, in 2026, is the central craft of reviewing AI-generated code; the shape of the codebase (Parts III, IV, V) is what makes review possible. With the testable and well-shaped codebase from Parts III-V in place, the team can review at scale; without it, review becomes overwhelming.


### Three Takeaways


1. **For your next non-trivial backend module, separate the decision logic into a pure function.** Gather inputs (orchestrator). Call the pure decision. Act on the result. Three phases; the middle one is exhaustively testable.
2. **Audit one tangled module against the gather-decide-act pattern.** Is the decision logic findable? If buried inside an orchestrator, extracting it as a pure function is one PR and a major test-suite improvement.
3. **Spell out the architectural shape in CLAUDE.md.** Where ports live, where adapters live, where decisions live, where orchestrators live. The agent's code drifts toward whatever convention you specify; without specification, it drifts toward generic tutorial shapes.

© Socratopia — socratopia.app← PreviousPatterns That Aged BadlyNext →Code Review as Discipline (Human and AI)•*Three concrete moves: in your next non-trivial backend module separate the decision into a pure function (gather, decide, act), audit one tangled module for whether the decision logic is even findable, and spell out where ports, adapters, decisions, and orchestrators live in your CLAUDE.md. Want to pick one module and try the audit together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Code Review as Discipline (Human and AI)


Carmen Ortiz watched the Currents engineering team's code review numbers in mid-2025 and noticed a pattern she could feel even before she could measure: senior engineers spent meaningfully longer on AI-generated PRs than junior engineers did, and the senior reviews caught a larger fraction of the bugs that later surfaced in production. The pattern was not subtle. It also was not a function of how *fast* the senior engineers were; they were slower by stopwatch. They were thorough on the dimensions that mattered.


Carmen organized a workshop on code review discipline for the team. The first exercise: every engineer reviewed the same 800-line AI-generated PR and recorded their findings independently. When the lists were collated, a small set of issues appeared on every senior list and almost no junior list; these were the gaps that the senior reviewers had learned to look for and the junior ones had not. The workshop became a quarterly ritual; the discipline of code review became something the team could name, teach, and improve over time. Over the following quarters, the gap between newer and more experienced reviewers visibly narrowed.


(The numbers in this vignette are illustrative; the *pattern*; senior reviewers slower per PR but catching more durable bugs; is well-attested across the engineering organizations that have measured it.)


This chapter is about that discipline: what to look for in code review, what not to (style, taste, personal preference), and how the discipline changes when most PRs are AI-generated. The seniority-thoroughness pattern in Carmen's vignette is not anecdotal: Bacchelli and Bird's "Expectations, Outcomes, and Challenges of Modern Code Review" (ICSE 2013) measured Microsoft engineers and found the same gap, with more experienced reviewers catching meaningfully more defects per PR and spending meaningfully longer per review. Sadowski et al.'s 2018 Google paper confirmed the pattern at a different organization. The discipline is teachable, but the muscle memory takes time to build. Chapter 16 takes the team-level mechanics: PR conventions, async engineering, pair and mob programming with AI in the room. Together they form Part VI: review and team practices.


## 15.1 What code review is for


A code review serves several purposes simultaneously. Naming them helps prioritize what the reviewer's attention goes to.


### Definition: Code Review


Code review is the practice of a second engineer examining a change before it is merged, with the goals of: (1) catching bugs that the author missed, (2) ensuring the change fits the codebase's conventions and architecture, (3) sharing knowledge across the team, and (4) maintaining the codebase's long-term health. Different reviews may emphasize different goals.


In plain language: another pair of eyes checks the work, with a structured set of things to check.


The goals are ranked roughly by per-review value:


1. **Catching bugs**: highest immediate value. A bug caught in review costs minutes; the same bug shipped to production costs hours to days.
2. **Architectural fit**: high long-term value. A PR that violates the codebase's shape pollutes the shape for everyone who reads it later.
3. **Knowledge sharing**: medium value, accumulated over time. Reviewers learn from authors; authors learn from reviewers; the team's mental model converges.
4. **Style and taste**: low value, often negative when over-applied. Style is usually a linter's job; taste disagreements consume review time without commensurate benefit.


The discipline is to focus on the high-value purposes; the failure mode is to spend most of the review on style and taste.


## 15.2 What to look for


The actionable checklist for a reviewer, in roughly the order of attention they should receive:


### 1. Does the change solve the problem it claims to solve?


Read the PR description. Read the linked ticket. Confirm that the code addresses the stated problem. A PR titled "Fix billing rounding bug for EU customers" that does not modify any rounding logic is a sign of confusion; ask before approving.


### 2. Are there bugs in the code?


The reviewer is looking for: untested edge cases (Thread C Lie #1), off-by-one errors (Lie #5), wrong error handling (Lie #4), hallucinated APIs (Lie #6 in AI-generated code, but also human-fabricated APIs). Read with an adversarial mindset: what input or state would break this?


Specific bug patterns to scan for:


- **Null and empty cases**: does the code handle `None`, empty list, empty string, zero?
- **Boundary cases**: what happens at the boundary of the conditional? At 0, at -1, at the maximum?
- **Error paths**: what does the function do when its dependency fails? Does it propagate, swallow, retry, or fall back?
- **Concurrency**: are there race conditions? Is shared state protected?
- **Resource leaks**: are files closed, connections released, transactions completed?


### 3. Are there tests that would catch regressions?


The tests are the second piece of code being reviewed. Apply Chapter 5's assertion-strength heuristic: for each test, what bug would it catch? If the answer is unclear, the test is coverage filler.


Specific test patterns to scan for:


- **Are there tests at all?** A PR with no tests is a yellow flag (sometimes appropriate, often not).
- **Are the tests testing the new code or the framework?** A test that asserts the function was called but not that it produced the right output is a Thread C lie.
- **Do the tests cover the edge cases the code claims to handle?** If the PR description mentions "handles EU customers," is there a test for an EU customer?
- **Are the tests at the right level?** A 200-line E2E test for what should be a unit test is a sign of pyramid inversion (Chapter 5).


### 4. Does the change fit the codebase's architecture?


Per Chapter 14: is the change in the right layer? Does it respect the ports-and-adapters boundary? Does it introduce I/O into the functional core? Does it bypass the Repository pattern (Chapter 7)?


Specific architectural smells:


- **A core function with a network call inline**: violates FC/IS.
- **A new dependency injected via Singleton** rather than constructor: violates Chapter 13.
- **An adapter calling another adapter** rather than going through the core: violates hexagonal.
- **A pattern from Chapter 13** (Singleton, Visitor, Factory Factory) introduced in new code: yellow flag.


### 5. Is the change consistent with surrounding code?


Naming, style, error handling conventions, file organization: does the new code look like the rest of the codebase? Inconsistencies are not bugs but they add cognitive load for future readers.


Specific consistency checks:


- **Naming**: do the names follow the codebase's conventions? Are domain concepts named in the codebase's vocabulary?
- **Error handling**: does the code raise the same exception types the rest of the codebase uses?
- **Import style**: are imports grouped and ordered as the codebase requires?
- **Test style**: are the tests structured like the codebase's other tests?


### 6. Is the change atomic?


Per Chapter 3: is the PR one atomic conceptual change, or is it three changes bundled together? A PR with unrelated changes should be split.


### 7. Does the change leave the code better or worse than it found it?


The Boy Scout Rule (Chapter 20 preview): a PR that touches a function should leave it slightly better (a small rename, a fix to a misleading comment, a removed dead branch). A PR that touches code and leaves it worse (adds a hack, leaves a TODO without ticket, introduces a workaround that the team has already agreed to remove) is a yellow flag.


## 15.3 What not to look for


The review's time is finite. Some categories of feedback consume time without commensurate benefit:


### Style preferences that the linter handles


If the codebase has a configured linter, style is the linter's job. Reviewers should not spend time on indentation, line length, quote style, trailing commas, or other lint-handled details. The author should run the linter before opening the PR; the CI should enforce it; the reviewer should not duplicate the work.


### Personal taste that the team has not agreed on


"I would have written this differently" is rarely useful feedback. If the team has agreed on a convention (in CLAUDE.md, in a style guide, in past code reviews), enforce the convention. If not, the author's choice is fine; do not block the PR on personal preference.


### Speculative future flexibility


"What if we needed to support a third backend?" is the question that introduces pattern-tax (Chapter 13). The discipline is to evaluate the code against current requirements; if a second backend appears, the refactor can happen then. Reviewers who push for speculative flexibility produce over-engineered code.


### Comprehensive refactoring of adjacent code


A PR that fixes a billing bug should not be expected to refactor the entire billing subsystem. The reviewer can note opportunities for follow-up work, but should not block the bug fix on unrelated refactoring.


### Re-litigation of architectural decisions


If the team has agreed on hexagonal architecture (Chapter 14), a reviewer who pushes for a different architecture on each PR consumes time without benefit. Architectural decisions belong in ADRs (Chapter 17); the PR is not the venue for re-debating them.


### Common Misconception


A common misconception is "more feedback is better." The mistake is treating feedback volume as the metric. The metric is *bugs caught and architectural integrity preserved*; feedback that does not advance these goals is overhead. A review with two high-value comments is better than a review with thirty low-value ones.


## 15.4 The reviewer's vocabulary


A useful code review uses a small vocabulary that distinguishes the severity and intent of each comment. Carmen's Currents team adopted four labels. The four came from a postmortem in her previous role: an unlabeled "maybe consider" comment had been read by the author as advisory, merged unaddressed, and shipped the regression that defined her quarter. Since then, every comment she writes gets a label, and she has propagated the practice to every team she has led. The four labels:


- **Blocking**: the PR cannot merge without addressing this. Use for bugs, security issues, contract violations, architectural violations. Be sparing; if everything is blocking, nothing is.
- **Suggestion**: the reviewer suggests a change but does not require it. The author can take or leave it. Use for improvements that are not strictly necessary.
- **Nit**: a minor stylistic or organizational note that does not need to be addressed. Use for things the author can fix in a follow-up if they wish, or ignore.
- **Praise**: a positive note on something done well. Use for elegant solutions, thorough tests, good naming. Praise costs the reviewer nothing and reinforces the discipline; teams that never praise produce engineers who never know what they did right.


The labels speed up the author's response: they know what they must fix versus what they can choose to fix. They speed up the reviewer's writing: the label sets the tone.


Some teams use GitHub's "Approve / Request changes / Comment" buttons as a proxy. A "Request changes" review has at least one blocking comment; an "Approve" review has none. The label vocabulary maps onto the buttons naturally.


## 15.5 Reviewing AI-generated code: the Thread C checklist


A growing fraction of PRs in 2026 are AI-generated, fully or partially. Reviewing them requires applying the Thread C seven lies (introduced in Chapter 1 and developed throughout the book) as a checklist.


### Lie #1: Plausible-but-untested edge cases


Scan for: code that handles the happy path well but does not explicitly address NaN, empty list, unicode, timezone, very large or very small numbers, special characters in strings, negative numbers, zero.


Question to ask: *what input would I try if I wanted to break this code?* If the test suite does not include that input, the code is exposed.


### Lie #2: Over-abstraction (pattern tax)


Scan for: layers of factories or providers without justification; abstract base classes with one concrete subclass; interfaces with one implementation; generic names (`Handler`, `Manager`, `Processor`); Strategy patterns for two-case conditionals.


Question to ask: *what does this abstraction add over the simpler alternative? Is there a real second case that justifies it?*


### Lie #3: Inconsistent style with surrounding code


Scan for: different naming conventions, different error handling idioms, different test fixture style, different imports, different file organization compared to the surrounding code.


Question to ask: *does this PR look like the rest of our codebase?* If not, the AI was not following the team's conventions; update CLAUDE.md to reduce the recurrence.


### Lie #4: Missing or wrong-granularity error handling


Scan for: bare `except:` clauses, `try / except Exception` that swallows everything, `try / catch (e) { console.log(e); return null; }` patterns, retry logic without backoff, error messages without context.


Question to ask: *what does this code do when its dependency fails? Is that the right behavior?*


### Lie #5: Subtle off-by-one or boundary errors


Scan for: comparisons using `&#x3C;` versus `&#x3C;=` near boundaries; loop bounds; array indexing; date math (especially with timezone or DST); rounding behavior; integer division.


Question to ask: *what happens at the boundary?* Run the code mentally with inputs that are exactly at the boundary; verify the behavior matches the intent.


### Lie #6: Hallucinated library APIs


Scan for: imports from library names you do not recognize; function calls with signatures that look unfamiliar; method names that sound plausible but might not exist; deprecated or outdated API usage.


Question to ask: *does this API actually exist?* Verify by checking the library's current documentation or by running the code locally.


### Lie #7: Plausible-looking insecure code


This lie is not in the original Thread C six but is worth treating with the same weight. AI-generated code routinely contains security mistakes that look fine to a reader who is not specifically scanning for them: SQL strings concatenated rather than parameterized, secrets embedded in code rather than read from a secret store, weak default crypto choices (MD5 for password hashing, ECB mode for block ciphers), uninstrumented authorization checks, package names that *look* like the canonical library but resolve to a typosquatted package, and `eval` / `exec` on attacker-influenced input. The agent does not know which call sites are attacker-reachable; the agent does not know which packages have been hijacked since training; the agent does not know which crypto primitives your security team has banned.


Scan for: string concatenation into SQL or shell commands; hardcoded secrets, tokens, or credentials; suspicious package imports (verify the package name character-for-character against an authoritative source); `eval`, `exec`, `os.system`, `child_process.exec` with non-static input; missing authorization checks on new endpoints; weak crypto choices; unsigned/unauthenticated webhook handlers.


Question to ask: *if an attacker controls every variable in this function, what is the worst they can do?* If you cannot answer or the answer is bad, fix or escalate to security review before merge.


### Applying the checklist


For each AI-generated PR, run through the seven lies explicitly. The first few times this is slow (perhaps 10 minutes added to the review). With practice, it becomes reflexive (maybe 2 minutes added). The bug-catch rate is significantly higher than the unaided review; the time investment pays back within a few caught bugs. Appendix D provides the printable consolidated checklist.


## 15.6 AI code review tools


In 2026, AI code review tools provide a second pair of eyes that runs automatically on every PR. Three serious tools dominate:


- **Greptile**: deep codebase indexing; understands context across the repository; well-suited for architectural and consistency feedback.
- **CodeRabbit**: per-line feedback; faster turnaround; well-suited for tactical bug catching.
- **GitHub Copilot Review**: integrated with GitHub workflows; tight coupling to the platform; good for teams already invested in GitHub.


Each tool has strengths and weaknesses. Carmen's Currents adopted Greptile in 2025; the tool's contextual reviews catch consistency and architectural issues that per-line tools miss. Other teams prefer CodeRabbit's faster turnaround for quick PRs. The choice depends on the team's PR shape and the kinds of issues that recur.


### How AI review tools complement human review


The tools are good at: scanning for common bug patterns at scale, catching consistency issues, surfacing potential edge cases, applying linting beyond what static tools do.


The tools are limited at: understanding the team's architectural decisions, weighing the importance of issues, distinguishing real concerns from false positives, communicating with the author with the right tone.


The combination: the AI tool runs first, surfaces a list of potential issues; the human reviewer reads the AI's findings, dismisses the false positives, adds the architectural and contextual feedback the AI missed. The total review time is sometimes shorter than human-alone (because the AI surfaces tactical issues quickly) and sometimes longer (because the human now has more issues to triage). The bug-catch rate is reliably higher.


### Failure modes of AI review tools


- **Alarm fatigue**: a tool that surfaces 30 issues per PR, most of them low-value, trains the team to ignore the tool. The remedy is tuning the tool's strictness; some tools allow configuration.
- **Style-only feedback**: a tool that only catches lint-level issues duplicates the linter without adding value. The remedy is choosing a tool that goes deeper.
- **Architectural blindness**: a tool that does not understand the team's architectural conventions flags violations that the team accepts (or misses violations the team would block). The remedy is adding the team's conventions to the tool's configuration (CLAUDE.md-equivalent for the AI review tool).


## 15.7 The 2026 review workflow


A typical Currents PR in late 2025, with AI assistance:


1. **Author opens PR**: includes description, links to ticket, optionally tags reviewers.
2. **CI runs**: tests pass, linter passes, type checker passes. Required for the PR to be reviewable.
3. **AI review tool runs**: Greptile (or equivalent) posts comments on the PR. The author can address some immediately; others remain for human consideration.
4. **Human reviewer receives notification**: PR is now ready for human review (CI green, AI review complete).
5. **Human reviewer reviews**: applies the Thread C checklist; engages with the AI tool's comments; adds architectural and contextual feedback.
6. **Author addresses comments**: pushes additional commits; replies inline to specific comments.
7. **Reviewer re-reviews**: usually faster than the initial review; confirms the changes address the comments.
8. **Merge**: when blocking comments are resolved.


Total time: perhaps 2-6 hours of wall-clock time for a typical PR, with the human's time concentrated in steps 5 and 7. The SLA (Chapter 4) gives the author predictable turnaround.


## 15.8 Common review pitfalls


A list of patterns to avoid as a reviewer:


### The rubber-stamp review


A reviewer who approves PRs in under two minutes without engaging is providing no value. Either the PR is trivially simple (rare) or the reviewer is not reviewing. The discipline is to engage; if you genuinely have no feedback after a careful read, say so explicitly ("I read this carefully and found nothing to flag; LGTM").


### The block-on-personal-taste


A reviewer who blocks PRs on style preferences that are not team conventions consumes the author's time and trains the team to dread reviews. If you have a strong preference, propose it as a team convention; until it is a convention, do not block on it.


### The two-week review


A reviewer who lets PRs sit for two weeks before reviewing breaks the SLA and the author's context. By the time the review arrives, the author has moved on; the feedback is harder to address. The SLA discipline (Chapter 4) is the fix; the personal discipline is to batch reviews twice per day rather than reactively.


### The over-explainer


A reviewer who attaches a paragraph of explanation to every comment may be over-investing in each review. Comments should be terse; if the explanation requires a paragraph, link to an ADR or have a synchronous conversation. The PR is not the place for design education.


### The architectural-debate-on-every-PR


A reviewer who re-debates the codebase's architecture on every PR is consuming the author's time without progress. If the architecture is wrong, write an ADR (Chapter 17) and propose the change explicitly; do not block PRs that follow the current architecture.


A senior reviewer's job, summarized: catch the bugs and architectural issues the team would otherwise miss, with the team's velocity preserved. Five high-value findings per PR is helping; fifty findings, half of them style-level, is hurting. Focus on the high-value ones; save the rest for follow-up PRs, for documentation, or for nothing at all.


## 15.9 A worked example: a Currents PR review


A 350-line PR at Currents in late 2025: adding a new endpoint to compute customer lifetime value (LTV) for use in the sales dashboard. The PR was generated mostly by Claude Code agent under tests-as-spec workflow. The author opened it and added a description.


The AI review tool (Greptile) posted three comments:


- "The new function `compute_ltv` is in `src/utils/`; similar revenue calculations are in `src/billing/`. Consider co-locating."
- "The test for `compute_ltv` covers the happy path but not the case of customers with zero orders. Suggest adding a test."
- "The function uses `float` for currency; the codebase convention is `Decimal`."


The human reviewer (Carmen) read the AI's comments and added her own. She wrote each comment the way she had trained herself to; label first, always, in bold, before the substance, so the author would know what was required of them before reading a single word of explanation:


- **Blocking**: "The function returns negative LTV for customers with refunds exceeding charges. This is mathematically correct but unusual; either guard against it or document the behavior."
- **Blocking**: "The new endpoint is registered in `routes/admin.py` but does not check the admin authorization; per ADR-019, admin endpoints require explicit authorization. Add the `@require_admin` decorator."
- **Suggestion**: "Consider extracting the rule about 12-month rolling window into a constant; it appears twice in the function body."
- **Nit**: "The variable name `data` in line 87 could be more specific."
- **Praise**: "Nice property-based test for the LTV invariant (LTV >= 0 when charges >= refunds)."


The author addressed the blocking comments by adding a guard and the decorator; chose to take the suggestion; ignored the nit. The PR merged within a day.


The total reviewer time: about 25 minutes (10 for the initial review, 10 for re-review, 5 for the back-and-forth). The Greptile comments saved perhaps 5 minutes of human work by surfacing the file-location and Decimal issues; the human's blocking comments were the high-value catches (the negative-LTV behavior and the authorization gap).


This is the 2026 review workflow at its best: AI for tactical issues, human for architectural and contextual ones, both feeding into a PR that ships within the SLA.


---


**Thread B; `calculateRefund`, stage 2: after first review**


The first review of `calculateRefund` was a 20-minute session. Three blocking comments emerged:


1. **"NaN from the frontend"**: the `request.amount` field came from a user-submitted form. JavaScript floating-point can produce NaN; the original function had no guard and would propagate `NaN` silently into the database.


- **Lie #1 (untested edge cases)**: does the function handle customer with no orders? Order with negative total? Customer with `tier=None`?
- **Lie #2 (over-abstraction)**: is the discount logic in a `DiscountCalculator` class with an interface and a factory, when a function would have worked?
- **Lie #3 (inconsistent style)**: does the function use the codebase's `Decimal` for the discount, or `float`? Does it follow the naming conventions?
- **Lie #4 (wrong error handling)**: what does the function do if the customer or order is None? Does it raise, return None, or return a default?
- **Lie #5 (off-by-one)**: are the threshold comparisons `>` versus `>=` correct? At the boundary (exactly 12 months), what happens?
- **Lie #6 (hallucinated APIs)**: does the function call any methods on customer or order that those classes do not actually have?
- **Lie #7 (insecure code)**: is the discount fraction value used to construct any SQL, shell command, or downstream input without sanitization? Is the function's authorization correct (can an attacker request arbitrarily large discounts for someone else)?


Running through the checklist takes a few minutes; the bugs it catches reliably justify the time.


### Application Problems


**Q5.** Take a recent code review where you were the reviewer. Re-evaluate your comments using the §15.2 / §15.3 framework. Which comments would you classify as high-value? Which as low-value? Would you change anything?


Hint
The retrospective is more useful than the original review.


**Answer:** This is an open exercise. A common finding: 30-50% of comments were high-value (catching bugs, flagging architectural issues, sharing useful knowledge), and the rest were lower-value (style preferences, personal taste, speculative future-proofing). The retrospective is the discipline that calibrates the reviewer's instincts.


A useful follow-up: track this for a month. Note the high-value comments per review; aim to keep the count steady while reducing the low-value comments. The total review time should drop; the bug-catch rate should not.


**Q6.** Use an AI code review tool (Greptile, CodeRabbit, or Copilot Review) on a recent PR in your codebase. Compare its findings to what you would have caught in human review. What did the AI catch that you missed? What did you catch that the AI missed?


Hint
The complementarity is the interesting part.


**Answer:** This is an open exercise. Common findings:


- The AI catches mechanical issues at scale (inconsistent imports across files, consistency with similar patterns elsewhere, common bug patterns).
- The human catches contextual issues the AI missed (architectural fit, alignment with recent team decisions, subtle domain-specific bugs).
- The AI sometimes flags false positives that the human can quickly dismiss; the false-positive rate varies by tool.
- The combined review catches more than either alone; the time investment is modest if the AI runs automatically.


The lesson: AI review tools are complements, not substitutes. The team that uses both productively gets the best of both; the team that uses either alone misses the other's contribution.


**Q7.** Conduct a workshop in your team modeled on Carmen's: have everyone review the same PR independently, then compare findings. What pattern emerges? What does it suggest about training opportunities?


Hint
§15's opening describes the exercise.


**Answer:** This is an open exercise. Common patterns:


- A small number of "obvious" issues that everyone finds.
- A medium number of issues that experienced reviewers find but junior ones miss.
- A small number of issues that only one or two reviewers find (often the engineer with the most domain expertise).


The training opportunities are in the middle band: issues that experienced reviewers find consistently and junior reviewers miss. These are the patterns that can be taught explicitly (often by walking through the Thread C checklist with specific examples).


The exercise also surfaces *disagreements*: cases where two senior reviewers disagree on whether something is a bug. These are opportunities for ADRs (Chapter 17) to formalize the team's decision and prevent recurring debate.


### Think Deeper


**Q8.** Defend or refute: "In 2026, code review becomes more important than coding because most code is AI-generated. The team's review capacity is the bottleneck on shipping."


**Discussion:** For: AI generates code faster than humans can write it; the bottleneck moves to review; teams that cannot review well ship slower or ship worse. The discipline of review becomes the central craft skill (Chapter 1's argument extended).


Against: review can also be AI-assisted; the bottleneck moves *with* AI's role; the relative cost of human review stays roughly proportional to the volume. Some review work (style, mechanical consistency) is automatable; the human's role concentrates on the genuinely hard parts (architecture, context). The total elapsed time of review per PR may not be the bottleneck if AI handles the easy parts.


The synthesis: review is *more important* in 2026 because the volume is higher and the failure modes (AI-introduced bugs, Thread C lies) are characteristic; the human's role in review is *more concentrated* (on the hard parts that AI cannot do) but does not necessarily grow proportional to the code volume. The team that invests in review discipline ships faster overall; the team that does not ships slower or ships worse. Either way, the discipline matters more, not less.


**Q9.** Map the connection between code review (this chapter) and the disciplines from Parts III-V (testing, refactoring, patterns, architecture). How do those disciplines make review easier?


**Discussion:** Each prior discipline contributes:


- **Testing (Chapters 5-8)**: a well-tested PR has a test suite that documents intent; the reviewer reads the tests as part of understanding what the change is supposed to do. Without tests, the reviewer must infer intent from the implementation alone, which is slower and less reliable.
- **Refactoring (Chapters 9-11)**: a PR that follows the twelve refactorings and the atomic-commit discipline is easier to read. The reviewer sees one conceptual change per commit; the cognitive load is manageable. A PR that bundles ten unrelated changes overwhelms the reviewer.
- **Patterns (Chapters 12-13)**: a PR that uses appropriate patterns is recognizable; the reviewer sees "Strategy on the tier" and immediately understands the shape. A PR that uses pattern-tax is harder to read because each layer must be navigated. A PR that uses anti-patterns (Singleton, Visitor) is a red flag for the reviewer.
- **Architecture (Chapter 14)**: a PR that fits the hexagonal frame is in the expected place; the reviewer knows where to find the core logic, where the adapters live, where the tests should be. A PR that violates the frame requires the reviewer to first understand the violation before evaluating the change.


The compounding: each discipline reduces the reviewer's cognitive load; together, they make review tractable at the scale of AI-augmented engineering. Without them, the reviewer drowns in volume. With them, the reviewer focuses on the genuinely hard parts.


This is why the chapter sequence in this book is what it is: testing, refactoring, patterns, architecture, then review. Each chapter is a prerequisite for the next; the review chapter could not be written without the prior work.


## Chapter Summary


Code review (§15.1) serves multiple purposes: catching bugs, ensuring architectural fit, sharing knowledge, maintaining long-term health. The reviewer's attention is finite; the discipline is to focus on the high-value purposes.


What to look for (§15.2): does the change solve the problem? Are there bugs? Are there tests? Does it fit the architecture? Is it consistent with surrounding code? Is it atomic? Does it leave the code better? The checklist is the reviewer's reflex.


What not to look for (§15.3): linter-handled style, personal taste, speculative future flexibility, unrelated refactoring, architectural re-litigation. Avoiding these preserves review capacity for the high-value findings.


The reviewer's vocabulary (§15.4): Blocking, Suggestion, Nit, Praise. The labels speed up communication and set the tone.


The Thread C checklist (§15.5) is the AI-generated-code review tool: untested edge cases, over-abstraction, inconsistent style, wrong error handling, off-by-one boundaries, hallucinated APIs, and (added in revision) plausible-looking insecure code. Running through the seven on every AI PR catches the characteristic 2026 failure modes; Appendix D has the printable consolidation.


AI code review tools (§15.6): Greptile, CodeRabbit, Copilot Review. Each catches tactical issues at scale; humans catch architectural and contextual issues. The combination is the 2026 review workflow.


Common pitfalls (§15.8): rubber-stamp reviews, block-on-personal-taste, two-week reviews, over-explainers, architectural-debate-on-every-PR. The discipline is to recognize the pitfalls and avoid them.


The 2026 review workflow (§15.7) is: CI passes, AI tool comments, human reviewer applies the checklist and adds context, author addresses, reviewer re-reviews, merge. The SLA from Chapter 4 keeps the workflow predictable.


Chapter 16 takes the team-level mechanics: PR conventions, async engineering, pair and mob programming with AI in the room. With the review discipline in place, the team-level workflows become the differentiator; a team with good review and good workflows ships faster than either alone.


### Three Takeaways


1. **Start every review comment with a bolded label.** `**Blocking:**` / `**Suggestion:**` / `**Nit:**` / `**Praise:**`. The author knows the required action before reading any prose. This is Carmen's habit; adopt it.
2. **Keep Appendix D accessible (printed, bookmarked, or in your team's wiki) for the first month of AI-PR review.** Run through the seven Thread C lies deliberately at first. By month three the checklist becomes internalized; review gets faster, not slower, because you stop missing the recurring patterns.
3. **Praise something specific on every PR you review.** Costs the reviewer nothing; tells the author what they did right; reinforces the discipline. Teams that never praise produce engineers who never know what they did well.

© Socratopia — socratopia.app← PreviousHexagonal Architecture and Functional Core / Imperative ShellNext →PR Conventions, Async Engineering, and Pair / Mob with AI in the Room•*Three habits to install today: prefix every comment with a bolded **Blocking:** / **Suggestion:** / **Nit:** / **Praise:** label, keep Appendix D's Thread C checklist within reach for the first month of AI-PR review, and praise something specific on every PR you read. Want to try it on your next review?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: PR Conventions, Async Engineering, and Pair / Mob with AI in the Room


Carmen Ortiz's Currents engineering team operates in three timezones (San Francisco, Berlin, Bangalore). Synchronous communication is hard; meetings either exclude one timezone or run during someone's sleep. By 2025, the team had settled on a deeply async workflow: PRs as the unit of work, written communication as the default, synchronous time reserved for the cases where it earned its keep. The result was a team that shipped at a steady cadence despite the distributed shape.


In 2026, AI agents joined the workflow as third parties. The agents pair with engineers on hard problems; the agents implement features under tests-as-spec; the agents review PRs alongside humans. The team's async-first discipline accommodated this naturally: the AI is just another collaborator who communicates through written artifacts (PRs, comments, agent transcripts). But the boundaries between agent and human, between pair and mob, between async and synchronous, became important to articulate.


This chapter is about the team-level workflows around PRs: how to structure a PR for review, how to default to async, when synchronous engineering earns its keep, and how pair and mob programming work in 2026 with AI in the room.


## 16.1 The PR as unit of work


Chapter 4 introduced the PR as the unit of work. This chapter develops the discipline at the team level.


### The PR's lifecycle


A PR moves through several states:


1. **Drafting**: the author is writing the PR; CI may not yet pass; reviewers are not expected.
2. **Ready for review**: CI is green, the description is complete, reviewers are tagged.
3. **Under review**: reviewers are reading and commenting.
4. **Author responding**: the author is addressing comments.
5. **Re-review**: reviewers are confirming the changes.
6. **Approved**: ready to merge.
7. **Merged**.


Each state has its own SLAs and signals. The author should mark drafts explicitly (GitHub's "Draft" feature, or a `WIP:` prefix); reviewers should respond to ready-for-review PRs within the team's SLA; the author should respond to comments within the team's SLA. Without these signals, PRs drift in ambiguous states; with them, the lifecycle is predictable.


### PR sizing revisited


Chapter 4 named 200-400 lines as the substantive-change sweet spot. The data supporting this remains consistent in 2026: above 600-800 lines, review quality drops measurably; below 50-100 lines, the review overhead is disproportionate (every PR has a baseline cost of context-switching).


In practice, the right size depends on the change shape:


- **Bug fixes**: usually small (10-100 lines); reviewers can focus deeply on the specific change.
- **New features**: medium (200-400 lines); reviewers can hold the feature in their head.
- **Refactors**: medium to large (300-600 lines); reviewers can verify behavior preservation if tests are strong.
- **Documentation**: variable; small docs are easy, large docs require structural review.
- **AI-generated PRs**: should be sized like human PRs; the AI sometimes produces larger PRs by default, which the team should resize before submitting.


The discipline is to ask, before opening a PR: *can a reviewer review this carefully in one sitting?* If not, split.


### The atomic-commit discipline at the PR level


Chapter 3's atomic-commit discipline applies within the PR. A PR of 400 lines split into eight atomic commits is easier to review than the same 400 lines in one commit. The reviewer can read commit by commit, building understanding incrementally.


The convention at Currents: a PR with more than 200 lines should have between 3 and 10 commits, each atomic, with messages following Conventional Commits (Chapter 4). PRs with one giant commit or with twenty WIP commits are pushed back to the author for rebase.


## 16.2 PR descriptions that earn their keep


A PR description is the first thing the reviewer reads. A good description prepares the reviewer to do the rest of the work efficiently; a bad description sends them in circles.


### The components of a good PR description


A useful PR description includes:


- **What**: one sentence summarizing the change.
- **Why**: the motivation; the problem being solved; a link to the ticket or ADR.
- **How**: the approach, briefly. Anything non-obvious about the implementation.
- **Testing**: what was tested, what was not. If manual testing was done, what scenarios.
- **Risk**: what could go wrong; rollback plan; whether it is behind a feature flag.
- **Reviewer note**: any specific area where the author wants reviewer attention.


A template enforces the components. Currents uses a GitHub PR template:


```
## What
&#x3C;One sentence>

## Why
&#x3C;Motivation; link to ticket>

## How
&#x3C;Approach; non-obvious decisions>

## Testing
&#x3C;What was tested>

## Risk
&#x3C;What could go wrong; rollback plan>

## Reviewer note
&#x3C;Specific areas of concern, if any>
```


The template is not bureaucracy. It is a forcing function for the author to think about the reviewer's needs. The discipline of filling in each section reveals gaps in the work itself.


### What to put in "Why"


The "Why" section is the most important and the most often weak. A weak "Why" says "implementing TRELLIS-1234." A strong "Why" explains the underlying motivation: "Customers in the EU have been reporting that refunds are off by 0.05; this PR adjusts the rounding for accounts created before the 2021 schema migration. Reproduction: see TRELLIS-1234."


The reviewer needs the underlying motivation to evaluate whether the change addresses the right problem. The ticket number alone forces the reviewer to context-switch to the ticket; the explanation in the PR description keeps the reviewer in the PR.


### AI-generated descriptions


In 2026, AI agents often generate the PR description from the commit messages and diff. The descriptions are usually structurally correct (they fill in each section) but sometimes shallow on the "Why" (the agent does not know the customer's underlying motivation). The author's job is to strengthen the "Why" section even when the AI generates the rest.


The CLAUDE.md (Chapter 22) can specify: "Always include a 'Why' section explaining the underlying motivation, not just the ticket reference. If the motivation is not clear from the conversation, prompt the engineer to provide it before opening the PR."


## 16.3 Async engineering as the default


A team with three time zones cannot be primarily synchronous; the math does not work. Even teams in a single time zone benefit from async-first because synchronous communication interrupts deep work.


### Definition: Async-First Engineering


Async-first engineering treats written, asynchronous communication as the default for engineering work. Synchronous communication (meetings, calls, chat) is reserved for cases where it earns its keep: the discussion requires real-time back-and-forth, the topic is sensitive, or the participants need to align on a complex decision quickly.


In plain language: write things down by default; meet only when necessary.


### The async-first practices


- **PRs as the primary communication**: design decisions show up in code, not in chat. The PR description and the ADR are the durable artifacts.
- **Written design proposals**: a major change starts with a document (an RFC or ADR in Chapter 17 sense) rather than a meeting. The document gets reviewed asynchronously; comments are addressed in writing; the decision is recorded.
- **Status updates in writing**: standups, if they happen, are async (written into a channel) rather than synchronous (verbal). The team that needs to know reads at their convenience.
- **Issues and tickets, not direct messages**: bugs and feature requests go into the tracker, not into someone's DM. The tracker is searchable; DMs are not.


The discipline is the *default*: written first; synchronous when necessary. Some teams invert this (synchronous first, written when necessary) and find their work harder to compose, harder to onboard new engineers into, and harder to defend against context loss when someone leaves.


### When synchronous earns its keep


Some situations are genuinely better synchronous:


- **Architecture debates**: a complex design question with multiple stakeholders may benefit from a one-hour meeting that produces an ADR. The meeting compresses what would otherwise be days of async back-and-forth.
- **Incident response**: when production is down, real-time coordination is faster than written. The post-incident write-up (Chapter 19) preserves the lessons.
- **Pair programming for hard problems**: two engineers (or one engineer plus an AI agent) working on the same code in real time can solve some problems faster than either alone. §16.5 develops this.
- **Mentoring conversations**: a junior engineer learning a complex system benefits from a real conversation more than a written exchange. Some learning is high-bandwidth.
- **Team-building**: relationships are built in low-stakes synchronous time; a fully async team can struggle to build trust without occasional voice or video.


The discipline is to *recognize* when synchronous earns its keep, rather than defaulting to it.


Two objections recur from skeptics. The first: "async-first means we don't talk." It does not. Async-first teams talk plenty; they just default to writing first. The talking happens where it adds value (the cases above); the writing captures what is durable. The second: "async-first is slower because you wait for responses." This conflates latency for a single exchange with throughput across many. A team running twenty parallel async conversations ships more total work than a team blocked on serialized meetings, even when each individual exchange takes longer. Aggregate throughput favors async; per-exchange latency disfavors it. The right metric is the aggregate.


## 16.4 Pair programming in 2026


Pair programming has two engineers (or one engineer and one AI agent) working on the same code in real time. One drives (writes the code); the other navigates (thinks ahead, reviews the driving, suggests). The roles rotate.


### When pair programming earns its keep


- **Complex problems** where two minds are genuinely better than one (subtle bugs, deep refactors, performance optimization, security-sensitive code).
- **Knowledge sharing** when one engineer has expertise the other lacks (onboarding, cross-team rotations).
- **AI collaboration** where the human and the AI are working together as a pair (next section).


### When pair programming does not earn its keep


- **Routine work** that one engineer could do faster alone (small bug fixes, mechanical refactors, documentation).
- **Wide knowledge spread** where both engineers know the area and the work is straightforward; the second person is overhead.
- **Heads-down deep work** where flow matters more than collaboration.


The discipline is to *choose* pair programming for the situations where it earns its keep, not to apply it universally. Teams that mandate pair programming for everything find that most work is slower; teams that never pair miss the cases where it would have been faster.


## 16.5 Pair programming with AI in the room


In 2026, an engineer working with Cursor agent, Claude Code, or Devin is in a pair-programming relationship with the AI. The dynamics differ from human-human pairing but the pattern is recognizable.


### The roles


- **Human**: usually the navigator. Sets the direction, evaluates the AI's output, asks for revisions, makes the architectural decisions.
- **AI**: usually the driver. Writes the code, runs the tests, reports back. Sometimes the AI is the navigator (suggesting approaches the human had not considered).


The roles can flip: an experienced engineer may drive while the AI navigates (suggesting improvements as the engineer types). The discipline is to know which role you are in and to perform it well.


### The cadence


A pair-with-AI session has a natural cadence:


1. Human states the goal in clear terms (often a failing test, per tests-as-spec).
2. AI proposes an implementation.
3. Human reads and evaluates.
4. If acceptable, the AI continues to the next piece. If not, human asks for revisions.
5. Iterate; the cadence is fast (minutes per cycle).


The cadence is faster than human-human pairing because the AI does not need breaks, does not have ego, and types fast. The cadence is slower than solo work in some ways because the human must read and evaluate every AI output; the read time is the dominant cost.


### What the human is doing


While the AI drives, the human is:


- **Reading**: scanning the AI's output for bugs, style issues, architectural fit.
- **Anticipating**: thinking about the next step before the AI proposes it.
- **Course-correcting**: catching the AI when it is heading in a wrong direction.
- **Holding context**: remembering what was discussed two iterations ago that the AI may have lost.


This is the *navigator* role made explicit. An engineer who treats AI pair-programming as "let the AI cook while I check Slack" misses the navigator work and produces lower-quality output. The discipline is to engage fully during the session.


### When AI pair-programming is wrong


- **The problem requires deep domain knowledge** the AI does not have. The AI's contributions are noise; the human is better solo.
- **The task is mechanical and the AI is unnecessary overhead**. Type the code yourself.
- **The session is dragging on without progress**. If you have been iterating for an hour without converging, the AI may not be the right partner for this problem; switch approach.


### Common Misconception (revisited)


A common misconception is "AI pair-programming is just like human pair-programming." The mistake is overlooking the differences. The AI has no ego (so feedback can be more direct); the AI has limited context (so the human must hold the architectural picture); the AI does not fatigue (so the cadence can be faster); the AI's failure modes are characteristic (Thread C lies, Chapter 15) and different from human failure modes.


A reasonable mental model: AI pair-programming is its own discipline, sharing some features with human pair-programming but requiring its own techniques. Engineers who learn the discipline get the benefits; engineers who treat AI as either "a human teammate" or "just a tool" get neither.


## 16.6 Mob programming


Mob programming has three or more engineers working on the same code at the same time. One drives; the others navigate; everyone discusses; the role rotation is frequent (every 5-15 minutes).


Mob programming is rarer than pair programming and is appropriate for narrower contexts.


### When mob programming earns its keep


- **Thorny problems** where many perspectives help (cross-cutting refactors, security-sensitive design, debugging a hard-to-reproduce issue).
- **Team-wide knowledge transfer** when the topic affects multiple roles (a new architectural pattern being introduced).
- **Resolving a stuck PR** that has been bouncing between reviewers; gathering everyone in real time can break the impasse.
- **Onboarding** where a new engineer learns by participating in real work alongside the team.


### When mob programming is wrong


- **Routine work**: the cost (n engineers' time) exceeds the benefit.
- **Work that fits a single engineer**: the mob is overhead.
- **Teams with very different time zones**: the synchronous requirement is hard to satisfy.


A typical Currents pattern: mob programming once every two weeks, for a specific thorny problem identified in advance. The session is two hours, four engineers, one specific outcome (a tricky migration, a security review, a complex bug). The rest of the time is solo or pair.


### Mob programming with AI


In 2026, mob programming can include an AI agent as one of the mob members. The dynamics shift: the AI's contributions are read in real time by all the humans; the rotation includes the AI as a possible driver; the AI sometimes navigates by reviewing the human driver's work.


This is novel enough that the team's conventions are still settling. A reasonable default: the AI is one voice in the mob, not the decision-maker; the humans evaluate the AI's contributions and decide; the rotation through the AI as driver is brief (10 minutes at most) before returning to a human driver.


## 16.7 The team's communication conventions


A team that has internalized async-first and pair/mob discipline benefits from explicit communication conventions. Currents' conventions:


- **PRs over chat for code feedback**: if you have feedback on code, put it in a PR comment, not in a DM. The PR comment is durable and visible to others.
- **ADRs over meetings for architectural decisions**: if a decision affects the team's code, write the ADR; review async; merge when consensus emerges.
- **Issues over emails for bugs and features**: if you find a bug or want a feature, file the issue; the tracker is the durable record.
- **Status in writing for daily updates**: standups are async via a daily channel update. The format is: yesterday, today, blockers.
- **Synchronous time for synchronous needs**: meetings are explicitly scheduled with a stated outcome; ad-hoc voice calls are for incidents and acute pair-programming.


The conventions reduce the question "where should this conversation happen?" to a quick lookup. New engineers learn the conventions in onboarding; the team uses them reflexively. Without the conventions, the team's communication scatters across many channels and no one knows where to find what.


Carmen's own additional convention, which she keeps mostly to herself but which the team has come to recognize: any written comment of hers that bears on a decision someone else has to make starts with a bolded label first. `**Decision needed:**`, `**Heads-up:**`, `**FYI:**`, in addition to the four review labels (`**Blocking:**`, `**Suggestion:**`, `**Nit:**`, `**Praise:**`) she uses in PR review. The reader knows what is required of them before they finish the first line.


## 16.8 A worked example: a Currents migration spanning multiple teams


A Currents migration in 2025 spanned three teams: Platform (Carmen's), Billing, and Data. The migration was the kind of work where async coordination across teams matters: each team has its own priorities, time zones, and pace.


The workflow:


1. **ADR**: the Platform team drafted an ADR (Chapter 17) describing the migration's motivation, scope, and approach. Distributed via the team's documentation tool. Comments and questions came in async over a week.
2. **Cross-team review**: the Billing and Data leads reviewed the ADR; raised concerns about specific subsystems; proposed adjustments. The discussion was async, threaded under the ADR.
3. **One synchronous meeting**: a 90-minute video call with the three team leads to resolve the remaining open questions. The meeting produced specific commitments; the meeting notes were posted in writing.
4. **Implementation**: each team owned its piece. PRs went into the relevant repositories; cross-team PRs (which touched multiple teams' code) had reviewers from each affected team.
5. **Weekly written sync**: every Friday, Carmen posted a written update on the migration's status. The other teams responded async with their pieces.
6. **One synchronous retrospective**: at the end of the migration, a 90-minute call to capture lessons. The retrospective notes were posted in writing.


Total synchronous time: about four hours across three months. Total written communication: dozens of PRs, comments, ADR threads, and updates. The migration completed on schedule despite the three teams' three time zones and three priorities.


The lesson: async-first scales to multi-team work in a way that synchronous-first does not. The synchronous time was used for the cases where it earned its keep (the kickoff meeting, the retrospective); the rest was async.


## 16.9 Exercises


### Concept Check


**Q1.** A new engineering manager joins your team and proposes daily standup meetings (15 minutes, 9am sharp). The team spans three timezones: San Francisco, Berlin, Bangalore. 9am SF is 6pm Berlin and 9:30pm Bangalore. The manager argues: "Daily standups have been industry standard for 25 years; the team needs synchronous time for alignment." Construct your async-first counter-proposal, including the specific replacement for standup and the *measurable* benefit you would claim within one quarter.


Hint
Throughput, time-zone reach, durability are the async-first arguments. What is the actual *outcome* of a standup, and is there a cheaper way to achieve it async?


**Answer:**


**The async counter-proposal:** replace the synchronous daily standup with an async daily-update thread in the team's primary channel. Each engineer posts (in their own timezone, end of their working day) a short message: "Yesterday I X. Today I plan Y. Blocker: Z or none." Other engineers read at the start of their day. Total time per engineer: 2–3 minutes to write, 3–5 minutes to read everyone else's. Total team time per day: ~30 minutes spread across timezones, *not requiring overlap*.


**What the standup was for (and what we are not losing):**


- Status sharing; preserved, with a search-friendly written trail.
- Blocker surfacing; preserved; in fact often *better*, because someone reading at 10am their time can immediately reach out to help, rather than waiting until the next morning's standup.
- "Did we see this?" alignment; preserved through the written record.


**What we are gaining:**


- Bangalore engineers stop logging in at 9:30pm or skipping standup; the implicit time-zone penalty is gone.
- The 15-minute synchronous slot × 3 timezones × 6 engineers = 18 engineer-minutes per day is freed for deep work.
- The written record is searchable; someone joining the team in week 3 can see what the team has been doing.


**Measurable claim within one quarter:** "Mean focused-work hours per engineer per week" goes up by some percentage (the standup-replacement frees the most-protected hours of the day for half the team). Alternatively: "Mean time to unblock" goes down (blockers surface in writing where anyone can act on them, not just the person physically in the standup room).


**The general framing for the manager:** async-first is not "we don't talk." It is "we default to writing first; we meet synchronously when synchronous earns its keep." Most standups do not earn their keep against the async alternative on distributed teams. Run the experiment for one sprint; compare. If the team feels disconnected, address the connection problem directly (a weekly synchronous 1:1 cadence, or a monthly all-hands video call), not by restoring a daily standup.


**Q2.** Below are two PR descriptions for the same actual change (a refactor of the auth module's session-handling). Critique each: which sections are present, weak, or missing, and which description prepares the reviewer to do their work efficiently? Identify the *single most-improving* edit for the weaker one.


**Description A**:


```
## Summary
Refactored session handling.

## Test plan
Tests pass.
```


**Description B**:


```
## What
Extract session storage from `AuthService` into `SessionRepository`, behind an interface.

## Why
The team needs to support Redis-backed sessions for the multi-tenant migration (TRELLIS-2419).
Inlining the storage layer into AuthService was blocking that work because tests would need
real Redis to verify auth flows. With the Repository in place, tests use the in-memory fake.

## How
SessionRepository protocol + SqlSessionRepository (existing behavior) + InMemorySessionRepository (tests).
AuthService takes the repo via constructor injection. No production behavior change.

## Testing
40 existing auth tests pass unchanged. 8 new tests use InMemorySessionRepository directly.
Manually verified login/logout flow on staging.

## Risk
Behavior should be identical. The injection wiring changes how AuthService is constructed in
the application; verified all 3 call sites updated.

## Reviewer note
The Protocol design in src/auth/session_repo.py; first time we are using Protocol over ABC
in this codebase. Sanity-check that pattern.
```


Hint
The six components from §16.2: What / Why / How / Testing / Risk / Reviewer note. Reviewers prepare differently when each section is filled in.


**Answer:**


**Description A** has only What (one weak line) and Testing (one useless line). Missing: Why, How, Risk, Reviewer note. The reviewer arriving at this PR has to *reconstruct* all the context themselves; read the diff, infer the motivation, guess the risks, decide where to focus. This consumes the reviewer's most expensive minutes on work the author could have done in five.


**Description B** has all six components and they are substantive. The Why section is the strongest part: it links to the underlying motivation (multi-tenant migration), names the ticket, and explains the upstream problem the refactor unblocks. The reviewer arrives knowing *why* this refactor exists and *why now*; the rest of the review is structural.


**The single most-improving edit for A**: add the *Why*. If A could only add one section, the Why is the highest leverage. A reviewer who knows the underlying motivation can evaluate the rest of the PR efficiently; they know what trade-offs to weigh, what risks to look for, what alternatives to consider. A reviewer without the Why is debugging the PR's existence first, the PR's correctness second; that is twice the work.


Why "Why" matters more than the others in practice: most PR descriptions in the wild have some What ("Refactored X"), often a thin Testing ("tests pass"), and rarely Why. The Why is the most-skipped section *and* the highest-value one. The book's PR-description discipline (§16.2) is mostly a discipline of taking the Why seriously.


**Q3.** When does pair programming earn its keep, and when is it overhead?


Hint
§16.4's categorization.


**Answer:**


Earns its keep:


- Complex problems benefiting from two minds (subtle bugs, deep refactors, performance, security).
- Knowledge sharing where one engineer has expertise the other lacks.
- AI collaboration where the human and AI are working together.


Is overhead:


- Routine work that one engineer could do faster alone.
- Cases where both engineers have the same knowledge and the work is straightforward.
- Heads-down deep work where flow matters more than collaboration.


The discipline is to choose when to pair, not to mandate it universally. A team that pairs everything wastes engineering capacity; a team that never pairs misses the cases where pairing would have been faster.


**Q4.** What is different about AI pair-programming compared to human pair-programming?


Hint
§16.5 lists several differences.


**Answer:**


- **No ego**: feedback to the AI can be direct; the AI does not take it personally.
- **Limited context**: the AI's context window is finite; the human must hold the broader architectural picture.
- **No fatigue**: the AI does not tire; the cadence can be faster.
- **Characteristic failure modes**: the AI's bugs cluster in specific patterns (Thread C lies); a human partner's bugs are more varied.
- **Speed asymmetry**: the AI types fast; the human reads and evaluates. The bottleneck moves to the human's reading speed.
- **Drift over long sessions**: the AI may forget what was discussed earlier in the session; the human must reanchor.


Recognizing these differences is the discipline. Engineers who treat AI pair-programming as identical to human pair-programming miss the specific techniques that make AI pair-programming productive.


### Application Problems


**Q5.** Draft a PR template for your team, including the components from §16.2. Adapt to your team's specific needs (industry, scale, codebase shape). Test it on the next three PRs you open.


Hint
A template is a forcing function; adapt to make it useful, not bureaucratic.


**Answer:** This is an open exercise. A reasonable template starts with §16.2's six components, possibly adding:


- **Linked artifacts**: ticket, ADR, design doc.
- **Backward compatibility**: any breaking changes; migration notes.
- **Performance notes**: any expected performance impact.
- **Documentation**: what docs were updated.


Adapt to drop sections the team finds unnecessary; the goal is the right shape for the team, not a comprehensive checklist.


**Q6.** Plan an async-first migration of your team's communication patterns. Identify three patterns currently synchronous that could move to async, and three patterns currently async that should stay or become synchronous. Justify each.


Hint
§16.3 and §16.7's conventions are the framework.


**Answer:** This is an open exercise. Common moves:


Synchronous → async:


- Standup → async daily updates in a channel.
- Initial architecture discussion → ADR draft with async comments.
- Code feedback in meetings → PR comments.


Stay or move to synchronous:


- Incident response → real-time coordination.
- Onboarding 1:1s → human conversation.
- High-stakes design debates with many stakeholders → one focused meeting after async preparation.


The pattern is *defaults*: where do we go first by default? The exceptions are explicit and justified. The team adopts the new pattern for one or two cycles, then retrospects.


**Q7.** Pair-program with an AI agent on a non-trivial task (say, refactoring a 200-line function). Record what worked, what did not, and what specific habits you would adopt for future sessions.


Hint
The habits are the durable output of the exercise.


**Answer:** This is an open exercise. Common findings and habits:


- **Worked**: the AI accelerated the mechanical parts (extracting helpers, renaming, applying refactorings). The total time was perhaps half of the solo version.
- **Did not work**: the AI sometimes proposed changes that did not fit the codebase's conventions (style drift); the human had to catch these.
- **Habit**: anchor the session at the start with the codebase's conventions (cite CLAUDE.md, name the patterns to follow). The anchoring saves re-explanation later.
- **Habit**: break long sessions into chunks with explicit recaps. The AI's context drifts; the recap re-anchors.
- **Habit**: after every iteration, read the diff line by line. The AI's work passes tests; the diff is where Thread C lies hide.


The habits compound across sessions; an engineer with months of AI pair-programming practice is meaningfully more productive than one starting.


### Think Deeper


**Q8.** Argue: "In 2026, the most important communication skill for engineers is writing well, because async-first work depends on it." Counter-argue: "Verbal communication remains essential because some problems can only be solved synchronously."


**Discussion:** For writing: async-first work is the dominant mode; written communication is the durable artifact; engineers who write clearly produce work that others can build on without constant clarification. Writing skill compounds across the career.


For verbal: certain problems (incident response, high-stakes debates, nuanced mentoring) genuinely require synchronous bandwidth. Engineers who cannot communicate verbally are limited in these contexts. Also, the team's social fabric is built in synchronous time; fully async teams struggle to maintain trust and culture.


The synthesis: both skills are essential, but the *balance* has shifted toward writing. An engineer who is a brilliant verbal communicator but cannot write clearly will struggle in 2026 async-first teams; an engineer who writes well and is adequately verbal will thrive. The advice for engineers investing in skills: writing is the higher-leverage investment for 2026, but do not neglect verbal entirely.


**Q9.** Map the relationship between Chapter 15 (code review) and this chapter (PR conventions, async, pair/mob). How do they compound?


**Discussion:**


- **Async-first review (Chapter 15) is enabled by PR conventions (this chapter)**: a PR with a strong description (§16.2), appropriate size (§16.1), and atomic commits (Chapter 3) is reviewable in async. A PR without these requires synchronous follow-up.
- **The Thread C checklist (Chapter 15) is faster to apply in async**: the reviewer can take their time, scroll through the diff, run the code locally. Synchronous review is rushed; async review is thorough.
- **AI review tools (Chapter 15) feed into async workflows**: the tool's comments are async by nature; the human reviewer reads them at their convenience; the author addresses them at theirs.
- **Pair-programming reduces async review needs**: code written together is reviewed together; the PR review afterward is faster because two engineers already have context.
- **Mob programming substitutes for some reviews**: a feature built in a mob is reviewed by the mob during construction; the after-PR review can be lighter.


The compounding: the team that has both good review discipline and good PR/async/pair discipline ships faster than either alone. The disciplines are complementary; weakness in one limits the other.


The combined picture (Chapters 15-16): in 2026, the team's ability to review well in async, with AI assistance, on well-shaped PRs, with appropriate use of pair and mob, is the central competitive advantage in shipping. The disciplines are the team's craft.


## Chapter Summary


The PR as unit of work (§16.1) is the unit at which the team reviews and merges. Lifecycle states, sizing discipline, and atomic-commit hygiene make the PR reviewable. AI-generated PRs should be sized and shaped like human PRs.


PR descriptions (§16.2) prepare the reviewer; the six components (what, why, how, testing, risk, reviewer note) are the forcing function. The "Why" is the most often weak and the highest-leverage to strengthen.


Async-first engineering (§16.3) is the default for engineering work. Throughput, time-zone reach, and durability favor written communication; synchronous time is reserved for cases where it earns its keep.


Pair programming (§16.4) earns its keep for complex problems, knowledge sharing, and AI collaboration; it is overhead for routine work. The discipline is to choose, not to mandate.


AI pair-programming (§16.5) is its own discipline, sharing some features with human pair-programming but requiring its own techniques. The roles, cadence, and failure modes differ; the engineer who learns the discipline produces meaningfully more.


Mob programming (§16.6) is the multi-engineer extension; rare but valuable for thorny problems and team-wide knowledge transfer.


The team's communication conventions (§16.7) make the question "where does this conversation belong?" a quick lookup. Without conventions, communication scatters; with them, the team uses each channel for its purpose.


The Currents migration example (§16.8) illustrates how async-first scales to multi-team work that would be unmanageable synchronously.


Chapter 17 opens Part VII (Documentation and Naming) with documentation that actually helps. With the team-level disciplines from Part VI in place, the team's durable artifacts (ADRs, READMEs, RFCs, runbooks) become the foundation for long-term codebase health. Without those disciplines, the documentation rots in sync with the code.


### Three Takeaways


1. **Write a PR template for your team that includes "Why" before "What."** The "Why" is where reviewer cognitive load drops most. Six components, one paragraph each maximum; reject empty sections at review time.
2. **Default to async; meet only when async fails.** Replace standups with written daily updates in a channel. The team running twenty parallel async conversations ships more than the team blocked on the daily 15-minute round-robin.
3. **Treat AI pair-programming as its own discipline, distinct from human pair-programming.** No ego (give direct feedback); limited context (hold the architecture); fast cadence (read every diff); characteristic failure modes (Thread C). The engineer who learns it produces meaningfully more than the one who treats it as either a teammate or a tool.

© Socratopia — socratopia.app← PreviousCode Review as Discipline (Human and AI)Next →Documentation That Actually Helps•*The closing takeaways are concrete: put Why before What in your PR template, replace standups with written daily updates, and treat AI pair-programming as its own skill. Want to pick one and figure out how you'd actually roll it out on your team?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: Documentation That Actually Helps


A new engineer joined Helix in early 2026 and asked Aki for the team's documentation. Aki sent three links: the README at the repository root, a folder of Architecture Decision Records (ADRs), and a runbook for the on-call rotation. The new engineer was productive within a week. A new engineer who had joined the previous quarter at Trellis received a much larger documentation set: a wiki with hundreds of pages, half outdated, a folder of design proposals nobody had read in two years, and an FAQ written in 2020. The Trellis engineer took a month to find the documentation they actually needed.


The difference was not the volume. Trellis had more documentation than Helix. The difference was the *discipline*: which documents were maintained, which were trusted, which served real needs. Documentation that ages well is documentation written for specific durable purposes; documentation that rots is documentation written for momentary purposes without a maintenance plan.


This chapter is about the documents that actually help: README, ADRs, RFCs, runbooks. Each has a purpose; each ages differently; each requires its own discipline. Chapter 18 takes naming as a parallel topic; the two together (Part VII) are the documentation craft.


## 17.1 The four documentation types


Most useful engineering documentation falls into four categories. The categories differ in scope, audience, lifecycle, and update cadence.


### Definition: The Four Documentation Types


- **README**: orientation for someone arriving at the repository. Covers what the project is, how to set it up, how to run it, where to find more.
- **ADR (Architecture Decision Record)**: a record of a specific architectural decision, its context, and its consequences. Written once; rarely updated; referenced when the decision is questioned later.
- **RFC (Request for Comments)**: a proposal for a significant change, written before the change is committed. The discussion happens in comments on the RFC; the result is either adoption (in which case the RFC becomes an ADR) or rejection (in which case it is archived with the rejection note).
- **Runbook**: operational documentation for production scenarios. Covers how to debug, escalate, mitigate, or recover from specific situations.


Other documentation types exist (API references, tutorials, glossaries, FAQs) and have their place; the four above are the engineering core. A team with these four well-maintained has the bulk of what they need.


### What each looks like in practice


A typical Helix repository's documentation:


- `README.md`: one page. What the project is, three commands to run it, links to the key folders.
- `docs/adrs/`: numbered files. `001-pricing-rule-engine.md`, `002-tokio-vs-async-std.md`, `003-trunk-based-development.md`. Each is a few pages.
- `docs/rfcs/`: similar shape but for proposals; each is moved to `adrs/` (with adoption note) or `archive/` (with rejection note) within a few weeks.
- `docs/runbooks/`: operational documents. `on-call.md`, `database-failover.md`, `deploy-rollback.md`. Each is focused on a specific scenario.


The structure is consistent across the company; engineers moving between teams find the documentation in the expected places.


## 17.2 README


The README is the first document anyone reads. Its job is to *orient* the reader in ten minutes or less.


### What belongs in a README


- **What the project is**: one paragraph. Not the marketing copy; what the code does.
- **How to set up**: prerequisites, install commands, configuration. The minimum to get the code running locally.
- **How to run**: the most common command(s) to start the application or run the tests.
- **Where to find more**: links to the docs folder, the ADRs, the runbooks, the deployment docs.
- **Status indicators**: build status, test coverage, license, version.


### What does not belong


- **API reference**: lives in `docs/api/` or autogenerated.
- **Tutorial content**: lives in `docs/tutorials/`.
- **Detailed architectural explanation**: lives in ADRs.
- **Contribution guidelines**: lives in `CONTRIBUTING.md`.


The discipline is to keep the README short. A README that is twenty pages is no longer a README; it is a manual. A reader skimming it does not orient; they get lost. Helix's READMEs are typically one page; the rest goes in dedicated files linked from the README. The principle to internalize: do not conflate *important* with *first-read*. Important documentation can live anywhere; the README's job is the *first-read* job. Everything else gets a link from the README, not the content itself.


## 17.3 ADRs


An ADR records a specific architectural decision. The format, originated by Michael Nygard in 2011, has become standard in 2026:


```
# ADR-N: Decision title

Status: Proposed | Accepted | Superseded by ADR-M

## Context
What is the problem? What are the constraints? What forces are at play?

## Decision
What we decided.

## Consequences
What this decision implies. Positive, negative, neutral.

## Alternatives considered
What else we considered and why we did not choose it.
```


### What ADRs are for


The deepest purpose of an ADR is to capture the *reasoning* behind a decision, so that future engineers (or future-you) can re-evaluate the decision when the context shifts. The decision itself is in the code; the reasoning is not.


Without ADRs, decisions are made and then forgotten. A future engineer encounters the decision in the code, does not know why it was made, and either accepts it without understanding or undoes it without realizing the consequences. With ADRs, the engineer reads the ADR, understands the context, and either keeps the decision because the context still holds or proposes a replacement (a new ADR superseding the old).


### When to write an ADR


An ADR is justified when the decision is:


- **Architectural**: affects how the codebase is organized, not just a local implementation choice.
- **Cross-cutting**: affects multiple subsystems, not isolated to one file.
- **Reversible at non-trivial cost**: a decision that can be changed in five minutes does not need an ADR; a decision that requires three days of refactoring to change does.
- **Likely to be revisited**: the context may change; the team should be able to re-evaluate without re-doing the original analysis.


Decisions that do not warrant an ADR: choosing a variable name, choosing a small library, following an existing pattern. These are local; their context is the code.


### Example ADR


```
# ADR-003: Trunk-Based Development at Trellis

Status: Accepted (2025-02-15)

## Context
Trellis has used GitHub Flow for six years. Branches have grown longer-lived as the team has grown to 200 engineers; conflicts on long-lived branches are increasing; CI is slow on PR branches; release coordination is friction.

We considered: continuing GitHub Flow, moving to Git Flow, moving to trunk-based development.

## Decision
Adopt trunk-based development. All work merges into main directly via short-lived branches (&#x3C; 2 days). Feature flags (LaunchDarkly) hide incomplete work.

## Consequences
- Faster integration; smaller conflicts.
- Requires fast CI (target: &#x3C; 15 minutes for the full suite).
- Requires feature flags for any work that cannot ship immediately.
- Requires culture shift toward small PRs (target: &#x3C; 400 lines).
- Initial cost: 6 weeks of migration work.

## Alternatives considered
- Continue GitHub Flow: rejected because the existing pain is increasing as the team grows.
- Git Flow: rejected because it is heavier ceremony for a continuously-deployed SaaS product.
```


The ADR can be read in three minutes. It records the context, the decision, the consequences, and the alternatives. A future engineer reading it understands not just *what* but *why*. The "why" is what survives.


### ADR lifecycle


An ADR is *immutable* once accepted. If the team wants to change the decision, they write a new ADR that supersedes the old one; the old one is marked "Superseded by ADR-N." The history of decisions is the history of the codebase's reasoning.


This discipline is important. Mutable ADRs would lose the reasoning of past decisions; immutable ADRs preserve it. Future engineers can see the evolution: ADR-003 made trunk-based the decision; ADR-027 in 2028 might supersede it for some reason; ADR-027 references ADR-003 and explains what changed.


## 17.4 RFCs


An RFC is the proposal stage of an ADR. The format is similar; the status is "Proposed" rather than "Accepted." The RFC goes out for comment; the team discusses; the decision is made.


### When RFC versus straight ADR


An RFC is appropriate when:


- The decision is *uncertain* and benefits from input.
- The decision affects multiple teams or stakeholders.
- The decision will likely be questioned later; capturing the discussion is valuable.


A straight ADR (without RFC stage) is appropriate when:


- The decision is *clear* and the team has internal consensus.
- The decision affects only the writer's team.
- The discussion is straightforward.


In practice, many teams use the RFC stage for major decisions and skip it for minor ones. The threshold is judgment; Helix uses RFCs for decisions affecting more than one team; smaller decisions go straight to ADR.


### RFC discussion format


The RFC document is the anchor; comments happen inline (in the document, in GitHub PR comments on the RFC, in the document's comment thread). The discussion is async (Chapter 16); the threshold for moving forward is "no unresolved blockers from the participants."


After discussion converges, the RFC is either:


- Accepted: status changes to Accepted, document moves to `adrs/`, the implementation begins.
- Modified and re-circulated: substantive changes happen, followed by a new round of comments.
- Rejected: status changes to Rejected with a rejection note; archived for future reference.


## 17.5 Runbooks


A runbook is operational documentation for a production scenario. The audience is the engineer on call at 2am.


### What belongs in a runbook


- **Trigger**: how the situation is detected. What alarm fires; what the dashboard looks like.
- **Diagnosis steps**: how to determine the specific cause. What to check, in what order.
- **Mitigation steps**: how to stop the impact. Often distinct from fixing the root cause.
- **Escalation**: when and how to wake up someone else.
- **Recovery verification**: how to confirm the impact is resolved.


### Why runbooks are critical


A runbook is consulted *under stress* at *off hours* by someone who *may not have written it*. Every assumption about the reader's state of mind, available context, and patience must be conservative. A runbook that requires the reader to know domain knowledge they do not have, or to follow many steps without errors, will fail when needed.


A useful 2026 runbook example:


```
# Runbook: Database Connection Pool Exhaustion

## Trigger
- Alert: `db_pool_exhausted` firing in PagerDuty.
- Symptom: API errors rising; latency P99 > 5s; logs show "no available connections" errors.

## Diagnosis (5 minutes)
1. Check Grafana dashboard `db-pool-health`: confirm `active_connections` is near `max_connections` (default 100).
2. Check recent deploys via `kubectl get deployments`: anything within the last 30 minutes that could have increased connection use?
3. Check the slow-query log via `psql -c "SELECT query, calls, mean_exec_time FROM pg_stat_statements ORDER BY mean_exec_time DESC LIMIT 10"`: any query suddenly slow?
4. Check application logs for new error patterns.

## Mitigation
- Immediate (under 1 minute): scale the API pods up by 50% via `kubectl scale deployment api --replicas=&#x3C;new>`. Each pod has its own pool, so more pods = more total capacity.
- If recent deploy suspected: rollback via `./scripts/rollback.sh &#x3C;deploy-id>`.
- If slow query suspected: kill the query via `psql -c "SELECT pg_terminate_backend(&#x3C;pid>);"` for the offending pid (from `pg_stat_activity`).

## Escalation
If mitigation does not stabilize within 15 minutes, page the DBA on-call (via PagerDuty schedule "db-ops").

## Recovery verification
- `active_connections` drops below 70% of `max_connections`.
- Latency P99 returns to baseline (&#x3C; 500ms).
- Error rate returns to baseline (&#x3C; 0.1%).
- Wait 15 minutes after metrics normalize before closing the incident.
```


The runbook is specific, actionable, and tested under fire. Engineers on call follow it without needing to reason from first principles.


### Runbook maintenance


A runbook becomes stale fast. The infrastructure changes; the alert names change; the kubectl commands change. The discipline is to update runbooks as part of the changes that affect them:


- Every incident triggers a runbook review; if the runbook missed something, update it.
- Every infrastructure change touching a runbook's scenario updates the runbook.
- Quarterly: an on-call review of all runbooks; outdated entries are flagged and fixed.


Without maintenance, runbooks are worse than no runbooks; they mislead the on-call engineer into wrong actions. The discipline is to either maintain or delete.


## 17.6 Documentation that ages well versus rots


The fundamental distinction in documentation discipline:


### Documentation that ages well


- **Decisions and their reasoning** (ADRs): the reasoning is durable; the context shifts predictably.
- **Operational procedures** (runbooks): maintained in sync with the operations.
- **Project orientation** (READMEs): updated when the project's basic shape changes.
- **API contracts** (autogenerated): autogenerated from code; stays in sync by construction.


### Documentation that rots


- **Implementation details written as prose**: the code is the documentation of itself; prose duplicates and rots.
- **Tutorials that depend on specific environments**: the environments change; the tutorials break.
- **FAQs that nobody maintains**: the questions change; the answers stale.
- **Design proposals that were never adopted but never archived**: the codebase moves; the proposals become misleading.


The discipline is to write documents in the first category and to avoid documents in the second. Engineers writing prose documentation of implementation details are doing two jobs (write the code, write the prose); the prose rots; the rot is harmful. And the corollary: *delete* the documentation that has gone stale, do not leave it as a historical artifact. A repository with one well-maintained README, ten well-maintained ADRs, and three well-maintained runbooks is better-documented than a repository with five hundred stale wiki pages. The stale pages actively mislead readers; the focused documentation actively helps. Volume is not the metric.


## 17.7 The AI-Layer: AI as first-draft engine


In 2026, AI agents can generate first drafts of ADRs, RFCs, runbooks, and READMEs. The drafts are usually structurally correct (they follow the format) but require human attention to be useful.


### What AI does well


- **Structural compliance**: the AI produces documents in the right format. Sections, headings, lists are correct.
- **Synthesis from context**: the AI can read PRs, commits, and conversation logs and produce a coherent ADR-shaped narrative.
- **Boilerplate**: the AI handles the routine parts (status lines, conventional opening paragraphs, links) quickly.


### What AI does not do well


- **Identifying the *interesting* alternatives considered**: the AI lists obvious alternatives but may miss the one that was the real contender. Human knowledge of the team's history is needed.
- **Capturing *why* not just *what***: the AI describes what was decided but is shallow on the underlying motivation. The "Why" section needs human strengthening.
- **Recognizing when *not* to document**: the AI happily writes documentation for trivial decisions that did not warrant an ADR. The human's judgment is needed.
- **Updating documents as context shifts**: the AI can update on request but does not proactively notice when an ADR has been superseded by recent changes.


### The workflow


A reasonable 2026 ADR workflow:


1. The engineer drafts the ADR's first sentence in each section, capturing the key points.
2. The agent expands the draft into a full ADR following the template.
3. The engineer reads, strengthens the "Why," adjusts the "Alternatives considered" to reflect what was actually debated, removes any AI-generated platitudes.
4. The team reviews async; the ADR is accepted, modified, or rejected.


The AI's role is acceleration; the human's role is depth and judgment. The CLAUDE.md (Chapter 22) can specify documentation conventions to anchor the AI's output:


```
## Documentation conventions

- ADRs follow the Nygard format in `docs/adrs/`. Numbered sequentially.
- The "Why" section is the most important; explain the underlying motivation,
  not just the immediate trigger.
- The "Alternatives considered" section names the real contenders and why
  they were rejected, not exhaustive but informative.
- ADRs are immutable once accepted; new decisions supersede via new ADRs.
- Runbooks follow the template in `docs/runbooks/_template.md`.
```


With the convention specified, the AI's first drafts are closer to the team's house style; the human's polish is less invasive.


## 17.8 A worked example: an ADR for the Drizzle vs Prisma choice


Aki's team at Helix considered replacing Drizzle with Prisma in early 2025. The decision was significant (it would touch hundreds of files), so an RFC was opened, discussed for two weeks, and ultimately rejected. The RFC was archived; the existing decision (use Drizzle) was reaffirmed in a new ADR.


```
# ADR-018: Stay on Drizzle ORM (Reaffirming ADR-002)

Status: Accepted (2025-03-10). Reaffirms ADR-002.

## Context
ADR-002 chose Drizzle as the ORM in 2023. In Q1 2025, three engineers proposed
migrating to Prisma (RFC-014). The arguments for Prisma:
- Larger community; more StackOverflow answers.
- Better TypeScript inference in nested queries.
- More mature migration tooling.

The arguments against migration:
- 200 hours of estimated work to migrate ~400 query sites.
- Drizzle's bundle size is smaller; matters for our Cloudflare Workers deployment.
- Drizzle's SQL-like API has been working well for the team.
- Prisma's runtime requires a separate engine binary; complicates our build pipeline.

After two weeks of RFC discussion, the team consensus was that the migration
cost exceeds the benefit. Drizzle's pain points are real but tolerable; Prisma's
benefits would be welcome but not transformative.

## Decision
Stay on Drizzle. The 200 engineering hours that would have gone to migration
will instead address the specific Drizzle pain points (RFC-014 lists three
concrete improvements to the Drizzle wrappers in `src/db/`).

## Consequences
- No migration work; engineering capacity preserved for product work.
- Drizzle's pain points addressed via targeted wrapper improvements (issue #1842).
- If Drizzle is abandoned by its maintainers or Prisma's advantages grow
  significantly, re-evaluate (suggest target date: Q1 2026).

## Alternatives considered
- Migrate to Prisma (RFC-014): rejected due to cost.
- Migrate to a third option (Kysely, TypeORM, raw SQL): not seriously considered;
  the choice was Drizzle vs Prisma.
- Maintain Drizzle wrappers as proposed in RFC-014: accepted as part of this ADR.
```


The ADR is two pages. It captures the question, the decision, the consequences, and the alternatives. A future engineer reading it (in 2027, say) knows what happened in 2025 and why. If Drizzle's situation changes, the re-evaluation has a starting point.


The investment to write the ADR was about three hours including the RFC discussion synthesis. The payoff is durable: this decision will not need to be re-discussed from scratch.


## 17.9 Exercises


### Concept Check


**Q1.** Your team is at three stages of decisions, and you need to advise which artifact to write for each:


(a) The Platform and Data teams are debating whether to standardize on Kafka or RabbitMQ for the next 5 years. Six engineers across two teams have opinions; nothing is decided.


(b) The Platform team has decided (in a 60-minute meeting last week) to drop support for the legacy XML API by Q3. Some engineers were not in the meeting and will ask "why?" repeatedly over the coming months.


(c) An engineer writes a 12-line shell helper that fetches a customer's data for support tickets. They name the variables clearly.


For each, decide: ADR, RFC, code comment, or no document. Justify.


Hint
ADR = accepted decision with durable reasoning. RFC = proposal under discussion. Some decisions are too small for either.


**Answer:**


(a) **RFC.** This is a proposal still in discussion; the team has not converged. Write the RFC (Context: current state, what's broken, why now; Proposal: Kafka or RabbitMQ; Alternatives: each one's case); circulate; collect async comments; the result is either (i) acceptance and the RFC becomes an ADR with status "Accepted," or (ii) revision and re-circulation, or (iii) rejection with an archived note. Without the RFC, the discussion happens in chat threads that no one finds in 18 months when someone questions the choice.


(b) **ADR.** A decision has been made; the meeting minutes have already evaporated; future engineers will ask "why did we drop XML support?" — multiple times over the next year. Write ADR-N (Context: who used XML, what fraction of traffic, what the migration cost would be; Decision: drop by Q3; Consequences: short-term customer pain offset by long-term maintenance savings; Alternatives: keep + deprecate + migrate, each rejected with reason). The ADR is immutable once written; future questions get answered by linking to it.


(c) **No document.** A 12-line shell helper with clear variable names *is* the documentation. An ADR would be pattern-tax for documentation: ceremonial layering with no real reader benefit. If the helper is non-obvious, a code comment suffices. ADRs are for cross-cutting decisions with downstream consequences, not for "I wrote a small helper" judgments.


The general rule: ADR when the decision is architectural, cross-cutting, and likely to be re-questioned. RFC when the decision is still under team debate. Code comment for small local decisions; nothing for the trivial. Choosing the right artifact saves the team from documenting trivia *and* from leaving important decisions undocumented.


**Q2.** A new engineering manager joins your team in 2028 and reviews the ADR repository. They find ADR-003 from 2025 documenting the decision to use Drizzle ORM, and notice the team is now actually using Prisma. The manager opens a PR titled "Update ADR-003 to reflect current state" that edits ADR-003 to say "We chose Prisma over Drizzle because..." Walk through *exactly* why this PR is wrong, even though the manager's instinct (keep docs current) is normally a good one. Propose the right action instead.


Hint
ADRs are immutable not for ceremony but because they record *the reasoning at the time of the decision*. Mutation destroys that record.


**Answer:** The manager's instinct is wrong in this specific case because ADRs are not "current state documentation"; they are *chronological decisions with reasoning*. Editing ADR-003 to say "we chose Prisma" would:


1. **Erase the actual 2025 decision**: in 2025 the team chose Drizzle (with reasons). That decision was *correct for its context* in 2025. Erasing it leaves no record that the choice was ever made.
2. **Hide the transition**: a future engineer reading the modified ADR-003 would think "we have always used Prisma," which is false. The story of *why* we moved from Drizzle to Prisma is the actually-interesting thing, and the edit destroys it.
3. **Conflate "current" with "correct"**: the manager is treating ADRs like code (must stay current). But ADRs are like *minutes of a meeting* — correct for the time they were written.


**The right action**: write a new ADR (e.g., ADR-127 in 2028) titled "Migrate from Drizzle to Prisma" with status "Accepted (2028-04-15). Supersedes ADR-003." The Context section explains *what changed* between 2025 and 2028 that made Drizzle no longer the right choice (e.g., Drizzle's typing improvements stalled while Prisma matured; team frustration with X feature; new requirement Y); the Decision says migrate; Consequences list the migration cost. Mark ADR-003 with a one-line note: "Superseded by ADR-127." Do not edit ADR-003's body.


What a future reader gets from this discipline:


- A clear history: in 2025 we chose Drizzle for reason X; in 2028 we moved to Prisma because Y changed.
- The ability to learn from the trajectory: under what conditions does our team change ORMs? What were our successful and unsuccessful migrations?
- Immunity to "we have always done it this way" thinking: every decision has a context and an expiration date; the ADR chain shows both.


The general rule: ADRs are append-only. Currency is achieved by writing new ADRs that supersede old ones, not by editing old ones. Treat them like Git commits: once landed, immutable; the way forward is more commits, not amending history.


**Q3.** What kinds of documentation tend to rot, and why?


Hint
§17.6's distinctions.


**Answer:** Implementation-detail prose rots because the code is the documentation of itself; the prose duplicates and drifts. Tutorials rot because they depend on specific environments that change. FAQs rot because the questions evolve. Stale design proposals rot because the codebase moves past them.


The common thread: documentation that is closely coupled to *details that change* will rot at the rate of those details. The fix is either to remove the documentation (delete the FAQ if no one maintains it) or to autogenerate it (API references from code).


Documentation that does not rot at the same rate: decisions (the reasoning is durable), operations (maintained in sync with operations), orientation (updated when shapes change), contracts (autogenerated). The discipline is to write the durable kinds and to delete the rotting kinds.


**Q4.** Why is a runbook's audience more demanding than other documentation's audience?


Hint
When is the runbook read?


**Answer:** The runbook is read under stress, at off hours, by an engineer who may not have written it and may not have all the context. The reader may be tired, half-asleep, or panicking. The runbook must work for this reader; documentation that requires a fresh, knowledgeable, patient reader will fail.


This is why runbooks must be: specific (not "investigate the cause" but "run this exact command"), actionable (not "consider whether to escalate" but "page DBA on-call after 15 minutes without recovery"), and tested (the team simulates incidents periodically to verify the runbook works).


Other documentation has a more forgiving audience: README readers are fresh and curious; ADR readers are deliberate and have time. Runbook readers have neither luxury.


### Application Problems


**Q5.** Audit your codebase's documentation. For each of the four types (README, ADRs, RFCs, runbooks), report: do you have them? Are they maintained? What is the gap?


Hint
The gap is the action item.


**Answer:** This is an open exercise. Common findings:


- README exists but is stale; setup steps no longer work.
- A few ADRs exist for major decisions but most architectural decisions are undocumented.
- RFCs are not a regular practice; design proposals happen in chat and disappear.
- Runbooks exist for the most critical scenarios but not for all alerts.


The gaps suggest action items: update the README in the next PR that touches the repo; write ADRs for the most significant undocumented decisions (one per sprint); adopt the RFC practice for the next major design; expand the runbook coverage one alert at a time. The work is incremental; the goal is steady progress over six months.


**Q6.** Write an ADR for a decision your team has made in the last quarter. Use the Nygard format. Include the "Why," the "Alternatives considered," and the "Consequences."


Hint
The "Alternatives considered" section is often the most informative for future readers.


**Answer:** This is an open exercise. The exercise produces value in two ways: (a) the ADR itself preserves the decision's reasoning; (b) the act of writing it surfaces parts of the decision that were not explicit. Engineers often discover, while writing the ADR, that the "Alternatives considered" section is hard to fill in because the real alternatives were not articulated at the time.


The lesson: writing the ADR retrospectively reveals gaps in the original decision process. The next time, those gaps can be addressed before the decision is made.


**Q7.** Write a runbook for a real production scenario in your codebase. Use the template from §17.5. Have a teammate review it; have them imagine they are on call at 2am and follow the runbook. Where does it break down?


Hint
The breakdowns are the runbook's bugs.


**Answer:** This is an open exercise. Common breakdowns:


- The runbook assumes the reader knows what tool to use; specify the exact command.
- The runbook's diagnostic step requires context the on-call engineer may not have; provide enough context inline.
- The runbook's mitigation step has a side effect the runbook does not mention; add the warning.
- The runbook's escalation path is unclear; specify the exact person or schedule to page.


The review-and-iterate cycle is part of the runbook's discipline. A runbook that has not been reviewed by someone other than the author is untested; testing it under simulated stress reveals the gaps.


### Think Deeper


**Q8.** Defend or refute: "In 2026 with AI agents, code documentation is becoming less important because agents can explain code on demand."


**Discussion:** For: an engineer who can ask an AI to explain a function gets an explanation in seconds; written documentation may not be needed for code-level explanation. The AI's explanations are tailored to the asker's questions; they are more efficient than reading documentation that may not address the asker's specific need.


Against: code-level explanations are not the same as design documentation. The AI can explain *what* a function does; it cannot reliably explain *why* the function was designed that way (the AI does not have the historical context). ADRs capture the why; they remain irreplaceable.


Furthermore, the AI's explanations depend on the AI's continued availability. If the model is deprecated, the explanations evaporate. The written documentation persists. For long-term codebases (5+ years), the written documentation is the durable substrate; the AI is the runtime convenience.


The synthesis: low-level code documentation (function-level prose) is increasingly redundant with AI explanations. High-level documentation (ADRs, RFCs, runbooks, READMEs) is *more* important in 2026, not less, because the AI cannot reliably reproduce the historical reasoning. The shift is in *which* documentation matters: away from the implementation-level prose, toward the decision-level reasoning.


**Q9.** Map the relationship between ADRs (this chapter) and the disciplines from previous chapters (testing, refactoring, patterns, architecture, review). How do ADRs support those disciplines?


**Discussion:**


- **Testing**: an ADR can record a team-wide testing convention (e.g., "we use property-based testing for all pure functions in the core"). The ADR is the durable explanation; new engineers learn the convention from the ADR.
- **Refactoring**: an ADR for a major refactor (Chapter 11) records the target architecture, the rationale, the timeline. The ADR is the artifact that survives the migration.
- **Patterns**: an ADR can record the team's pattern preferences (e.g., "we prefer dependency injection over Singleton; we prefer pattern matching over Visitor"). Future engineers reading the ADR understand why these conventions exist.
- **Architecture (Chapter 14)**: the hexagonal architecture choice is exactly the kind of decision that warrants an ADR. The ADR explains why; the code shows how.
- **Review (Chapter 15)**: when a reviewer says "this PR violates ADR-018," the team has a shared reference. Without ADRs, the reviewer's argument is "I prefer it this way," which is weaker.


The compounding: ADRs are the team's *memory* of why the codebase is the way it is. Without that memory, every decision must be re-debated; with it, the team builds on past decisions rather than re-deriving them. The investment in ADR discipline pays back over years; a team without it spends extra time re-litigating settled questions.


## Chapter Summary


The four documentation types (§17.1): README (orientation), ADRs (decisions), RFCs (proposals), runbooks (operations). Each has its purpose, its lifecycle, and its discipline. A team with these four well-maintained has the documentation core; everything else is supplementary.


READMEs (§17.2) orient first-time readers in ten minutes. Keep them short; link to dedicated documents for details. The discipline is *first-read*, not *comprehensive*.


ADRs (§17.3) record decisions with their reasoning. The Nygard format (Context, Decision, Consequences, Alternatives) is the standard. ADRs are immutable; superseding decisions are new ADRs.


RFCs (§17.4) are proposals before they become ADRs. Used for decisions that benefit from discussion across teams or stakeholders. The discussion is async (Chapter 16).


Runbooks (§17.5) are operational documentation read under stress. Must be specific, actionable, and tested. Maintained in sync with operations; stale runbooks are worse than no runbooks.


The aging distinction (§17.6): decisions, operations, orientation, and contracts age well; implementation-detail prose, tutorials, FAQs, and unadopted proposals rot. Write the durable kinds; delete the rotting kinds.


The AI-Layer (§17.7) is that AI generates structurally correct first drafts but is shallow on the "Why" and unreliable at recognizing what should not be documented. The workflow is AI for drafts, humans for depth and judgment.


Chapter 18 takes naming as the parallel topic: naming as the act that crystallizes design. With documentation (this chapter) and naming (next) together, Part VII is the documentation craft.


### Three Takeaways


1. **Write one ADR this week for a decision your team made in the last quarter.** Use the Nygard format (Context / Decision / Consequences / Alternatives). Even retrospectively. The exercise reveals gaps in the original decision process and gives the team a template for future decisions.
2. **Test your team's most-critical runbook by simulating the incident.** At 2am, half-asleep, can a teammate follow the runbook to recovery? If they get stuck at any step, the runbook has a bug. Fix it before the real 2am call.
3. **Delete one piece of stale documentation this sprint.** A README section that no longer applies, an FAQ no one maintains, a tutorial that requires a deprecated environment. Stale docs are worse than no docs; deletion is a contribution.

© Socratopia — socratopia.app← PreviousPR Conventions, Async Engineering, and Pair / Mob with AI in the RoomNext →Naming as Design — The Most Underrated Engineering Skill•*Three concrete moves: write one retrospective ADR this week, simulate a 2am incident to test your most-critical runbook, and delete one stale piece of documentation. Which doc on your team would actually be a contribution to delete?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Naming as Design — The Most Underrated Engineering Skill


A Trellis billing module in 2024 had a class called `OrderManager`. The class had thirty methods. The methods did three roughly distinct things: validating order inputs, applying business rules to compute the final order shape, and persisting orders to the database. Engineers reading the code could not predict which method did which thing from the names; every navigation required reading the body.


In late 2024, the team held a renaming workshop. Asher led it. The team listed all thirty methods, classified each by what it actually did, and proposed better names. They also reconsidered the class itself: `OrderManager` was too generic. They split it into three classes: `OrderValidator`, `OrderRuleEngine`, `OrderRepository`. Each method got a name that described its specific behavior. No production code changed semantically; only names changed.


The next sprint, a new engineer joined the team and was asked to add a feature in the billing module. The new engineer was productive in three days. The previous new engineer (who had joined before the renaming) had taken three weeks. The difference, the team agreed in retrospect, was the naming. The names told the new engineer what the code did; the previous version required them to read the bodies.


This chapter is about naming as design. The argument is that naming is the most underrated engineering skill because its cost is invisible (paid distributed across all readers) and its leverage is enormous (every reader of every file pays the naming tax forever). The 2026 angle is that AI assistants often produce passable but generic names; the engineer's renaming work is high-leverage.


## 18.1 Naming as the act that crystallizes design


A name encodes a *concept*. The concept exists in the code regardless of the name; the name is the externalization of the concept for the reader. Good names match the concept the code expresses; bad names mismatch, leaving the reader to discover the concept by reading the body.


### Definition: Naming as Design


Naming is the act of choosing words that crystallize the *concept* a piece of code expresses. The name is not the code; the name is the *contract* the code makes with future readers. A good name allows the reader to understand the code's purpose without reading the body; a bad name forces them to read.


In plain language: naming is design because the act of naming forces you to decide what the code *is*. If you cannot name it, you do not yet understand it.


### The "if you cannot name it" test


A useful diagnostic: try to name what a function does in a five-word phrase. If the phrase comes easily, the function has a clear purpose; the name should match the phrase. If the phrase is hard or requires "and" or "or" to capture multiple things, the function may be doing too much; consider splitting it (Chapter 9's Extract Function).


Examples:


- `calculate_late_fee_for_invoice`: clear. The function does one thing.
- `process_order_and_send_email`: ambiguous. The function does two things; split it.
- `handle_request`: generic. The function's purpose is hidden; rename or split.
- `manage_inventory`: generic. The function's purpose is hidden.


The discipline is to *not accept* the generic names. Every time you encounter a "Manager," "Handler," "Processor," "Engine" in code, ask: what does it actually do? If the answer is "many things," that is itself a signal.


## 18.2 The renaming workshop


The Trellis renaming workshop is a specific practice the team adopted. The format:


1. **Identify a module or class with naming problems.** Common targets: classes called `XxxManager`, `XxxHandler`, methods with generic verbs.
2. **List every name** in the target. Methods, classes, variables, parameters.
3. **For each name**, ask: what does this actually do? Write the answer in 5-10 words.
4. **Propose a new name** based on the answer. The new name should be specific, accurate, and follow the codebase's conventions.
5. **Apply the renames.** With IDE support or AI assistance, the mechanical work is fast.
6. **Run the tests.** Renaming should preserve behavior; tests should pass.
7. **Commit per logical group** (Chapter 3 atomic commits).


The workshop is typically 1-2 hours for a substantial module. It is done by 2-3 engineers together (one driver, others as reviewers). The output is a refactor PR with many renames.


### Why a workshop format


Naming is inherently subjective; different engineers will propose different names. The workshop format produces *team consensus* on the names; the agreed names are then enforced by the renaming PR. Without the workshop, individual engineers rename in different directions, and the codebase becomes inconsistent.


The workshop also surfaces *latent design issues*. A class that resists being renamed (no one can agree on what it does) is a class that has a design problem; the workshop reveals it. The team can then choose to split, redesign, or accept the ambiguity with a documented reason.


### A worked example: the OrderManager rename


The opening vignette in concrete detail. The original `OrderManager` had methods:


```
OrderManager:
  validateAddress
  validateItems
  validateCustomer
  validatePayment
  computeSubtotal
  computeDiscount
  computeTax
  computeTotal
  applyRule
  enrichWithCustomerData
  serialize
  save
  update
  delete
  loadById
  findByCustomer
  notifyCustomer
  scheduleReminder
  archiveOld
  ... (and 10 more)
```


The team's classification:


- **Validation** methods (4): `validateAddress`, `validateItems`, `validateCustomer`, `validatePayment`.
- **Rule application** methods (5): `computeSubtotal`, `computeDiscount`, `computeTax`, `computeTotal`, `applyRule`.
- **Persistence** methods (6): `serialize`, `save`, `update`, `delete`, `loadById`, `findByCustomer`.
- **Other** (15): a mix of notification, scheduling, archiving, and odd helpers.


The renaming workshop's output:


```
OrderValidator:
  validateAddress, validateItems, validateCustomer, validatePayment
  -> retained names (already specific)

OrderRuleEngine:
  computeSubtotal, computeDiscount, computeTax, computeTotal
  applyRule -> applyDiscountRule (specific)
  enrichWithCustomerData -> applyCustomerSpecificDiscounts

OrderRepository:
  serialize -> serializeForStorage
  save -> insert
  update -> updateExisting
  delete -> deleteById
  loadById -> findById
  findByCustomer -> findActiveByCustomer

OrderNotificationService:
  notifyCustomer -> sendOrderConfirmation
  scheduleReminder -> schedulePaymentReminder

OrderArchiver:
  archiveOld -> archiveOlderThan90Days

(remaining helpers moved to appropriate locations or extracted)
```


The renames are more specific. The class splits surface the implicit design (validation, rules, persistence, notification, archiving are different responsibilities). The codebase becomes navigable: an engineer looking for "where do we apply discounts" goes to `OrderRuleEngine.applyDiscountRule`; an engineer looking for "where do we save orders" goes to `OrderRepository.insert` or `.updateExisting`.


The total mechanical work: about three days of refactoring distributed across two sprints. The total cognitive payoff: every future read, every future modification, every future debugging session benefits. The investment is recovered within weeks.


## 18.3 Domain language alignment


Naming benefits enormously from using the domain's vocabulary. If the business calls something a "renewal," the code should say "renewal" not "recurring_purchase." If the team's product team uses "tenant" to mean a customer organization, the code should use "tenant" not "customer" for that concept.


### Why domain language matters


Two reasons:


- **Conversation alignment**: when an engineer discusses code with a product manager, sales person, or customer-support engineer, the names in the code should match the names everyone uses. Cross-team conversation requires shared vocabulary; the code is part of the conversation.
- **Reading comprehension**: domain language carries connotation; technical generics do not. "Renewal" implies recurring, time-bounded, possibly auto-extending; "recurring_purchase" implies less. The code that uses "renewal" reads with the domain's meaning baked in.


### The Eric Evans school of domain-driven design


Eric Evans's 1990s-2000s work on domain-driven design (DDD) emphasized aligning code structure with domain language as a primary design tool. The Ubiquitous Language concept: every concept in the domain has one name, used consistently by the code, the team, and the product documentation.


In 2026, full DDD is heavy ceremony for many teams, but the Ubiquitous Language principle remains broadly useful. The discipline is: when a domain concept is named, use that name everywhere; do not invent technical synonyms.


### A worked example: tenant vs customer


Helix's product team used "tenant" to refer to a customer organization (since Helix's product is multi-tenant). The early code (written when the team was smaller and less product-aligned) used "customer" for the same concept. The mismatch caused confusion: when a product manager filed a ticket about "tenant onboarding," engineers had to translate to "customer onboarding" in the code; new product managers were similarly confused in reverse.


The 2025 rename: every code reference to "customer" (in the tenant sense) was renamed to "tenant." The rename touched hundreds of files; the IDE handled the mechanical work; the PR was reviewed for cases where "customer" had been correctly used (an individual customer, not a tenant organization). The result: the code and the product conversation aligned. Onboarding conversations got shorter; the cognitive overhead of translation disappeared.


The lesson: a naming mismatch with the domain is a debt that pays interest every conversation. The fix is incremental rename PRs over time; the payoff is faster, clearer cross-team work.


## 18.4 Common naming antipatterns


A small catalog of antipatterns that should be recognized and refused.


### The Generic Noun


Names like `data`, `info`, `value`, `item`, `result`, `output`, `manager`, `handler`, `processor`, `engine`. These do not crystallize a concept; they accept whatever the code does without comment. Diagnostic: the name does not change the reader's expectation. Replace with a domain-specific term.


### The Implementation Detail in the Name


Names like `OrderDataAccessObjectImpl`, `CustomerServiceImpl`, `BillingControllerImpl`. The `Impl` suffix is a Java-era artifact; in modern languages, the impl is just the class. The `DataAccessObject` is a generic technical term; "Repository" is more specific to the role.


### The Type Encoded in the Name


Names like `customer_list`, `order_array`, `tenant_dict`. The type is already in the static type; the name should encode the *purpose*, not the type. `active_customers` is better than `customer_list`; `orders_by_status` is better than `order_dict`.


### The Negative-Sense Boolean


Variables like `is_not_disabled`, `is_not_invalid`, `is_not_empty`. Double negatives confuse the reader. Use the positive sense: `is_enabled`, `is_valid`, `has_items`.


### The Verbose Acronym Expansion


Names like `RequestForCommentsDocument` when the team's vocabulary is "RFC." The verbose form is harder to read and write; the acronym is more familiar in context. Use the acronym when the team uses it.


### The Hungarian Notation Survival


Names like `strFirstName`, `iAge`, `arrCustomers`. Hungarian notation (prefix indicating type) was a 1990s convention that has aged badly with modern type systems. Use the static type; do not encode it in the name.


### The Misleading Name


A name that suggests one thing while the code does another. `validateOrder` that also modifies the order; `getActiveCustomers` that returns inactive ones too; `is_admin` that is sometimes True for non-admins. Misleading names are the worst antipattern because readers trust them. Fix immediately.


### Common Misconception


A common misconception is "names should be short." The mistake is conflating *short* with *clear*. A short name that is unclear is worse than a longer name that is clear. `cstm_lkup` is short and unclear; `find_customer_by_id` is longer and clear. The discipline is *clarity first, brevity second*.


A second common misconception is "names should describe the implementation." The mistake is naming the *how* rather than the *what*. A function named `sort_orders_by_total_using_quicksort` exposes the implementation; if you change to mergesort, the name is wrong. Name the *what* (`sort_orders_by_total`); the implementation is the body.


## 18.5 The AI-Layer: redirecting LLMs from generic names


LLMs in 2026 produce passable but generic names. The pattern is consistent: variables named `data`, `result`, `temp`, `value`; classes named `Manager`, `Handler`, `Service`, `Processor`; methods named `process`, `handle`, `execute`, `run`.


### Why this happens


The training corpus includes many tutorial codebases that use generic names because the tutorials are language-agnostic; the tutorial's `User` is just any user, not a specific domain concept. The LLM has seen `data` as a parameter name millions of times; it defaults to `data`. The LLM has no domain knowledge of *your* codebase; it cannot know that your domain calls the concept "renewal" rather than "subscription."


The fix is twofold: explicit CLAUDE.md guidance (Chapter 22) and active renaming during code review.


### The CLAUDE.md discipline


Specify the team's naming conventions and vocabulary:


```
## Naming conventions

- Use domain terms: tenant (not customer), renewal (not recurring_purchase),
  permission_set (not roles).
- Do not use generic suffixes: Manager, Handler, Processor, Engine, Service.
  Use specific role nouns: Validator, RuleEngine, Repository, Adapter.
- Function names are verb phrases: calculate_late_fee, find_active_subscribers.
- Predicate names start with is_ or has_ and are in the positive sense:
  is_enabled (not is_not_disabled), has_items (not is_not_empty).
- Type encoding in names is forbidden: active_customers, not customer_list.
```


With the convention specified, the AI's defaults shift. The remaining failure modes are caught in code review (Chapter 15).


### Renaming AI output


A common 2026 workflow: the AI proposes code with generic names; the human reviews and renames before merging. The renames are often:


- `processItem` → `validateLineItem`
- `data` → `customer_record`
- `OrderManager` → `OrderRuleEngine`
- `handle` → `applyRefundRule`


Each rename is a one-line change; collectively, they transform the code's readability. The AI does the mechanical writing; the human does the naming. This is the same human-judgment / AI-mechanics split we have seen throughout the book; naming is the part where human judgment matters most.


## 18.6 Naming variables, parameters, and constants


Beyond classes and methods, names matter for the smaller scale: variables, parameters, constants.


### Variables


A variable name should describe what the value *represents*, not how it was computed. `customer_total_after_discount` is better than `t2` or `final`. The lifetime of the variable affects how much investment the name deserves: a one-line local variable can be short (`i` for a loop index); a variable used across thirty lines should be specific (`unprocessed_invoices`).


### Parameters


Parameter names appear in function signatures and call sites; they should be clear at both. A parameter named `customer` is fine; a parameter named `c` is too short for most cases. The exception: when the type is obvious (a constructor with a single parameter of an obvious type), short names are acceptable.


### Constants


Constants get the most investment: they appear in many places and may be the only documentation of what the constant means. `LATE_FEE_RATE = 0.05` is much better than `RATE = 0.05` or just an inline `0.05`. The constant's name should be the concept it represents.


### Common Misconception (revisited)


A common misconception is "variable names in short functions can be short because the function is small." The mistake is forgetting that the function may grow. A variable named `t` in a 5-line function is fine; the same variable is bad in a 50-line function. Since you do not know when the function will grow, default to clear names; the cost is small, and the future-self benefits.


## 18.7 The renaming as ongoing discipline


Naming is not a one-time activity; it is an ongoing discipline applied at every PR. The team that names well never finishes naming; they incrementally improve.


### The Boy Scout naming rule


The Boy Scout Rule (Chapter 20 preview) says "leave the code a little better than you found it." Applied to naming: every PR that touches a function with a generic or misleading name is an opportunity to improve. The PR includes the rename as part of the substantive change; the reviewer notes the improvement.


Carmen at Currents has tracked this metric over a year: the percentage of methods named with the generic patterns (Manager, Handler, etc.) versus specific names. The metric improved from 22% generic to 8% generic over the year, without any dedicated renaming sprint; the Boy Scout discipline applied per PR was enough.


### Renaming as part of code review


A reviewer who notices a generic name in a PR can suggest the rename. The author either accepts (and renames in the PR) or declines (and explains). Either is fine; the conversation is the value. Over many PRs, the team's vocabulary aligns; the codebase converges on better names.


The discipline is to *care* about names enough to bring them up in review. A team that reviews many PRs without mentioning a single name is missing the leverage of naming-as-design.


## 18.8 A worked example: a Currents renaming workshop


Carmen ran a renaming workshop at Currents in early 2025 on a module named `DataIngestionService`. The class had eighteen methods and four nested classes, all with generic names.


The workshop's output:


```
Original:
  DataIngestionService
    process_record
    handle_batch
    manage_stream
    execute_pipeline
    DataProcessor
    BatchHandler
    StreamManager
    PipelineExecutor

Renamed:
  EventIngestionService (because Currents ingests events, not generic data)
    parse_event
    deduplicate_batch
    multiplex_stream
    apply_transformations
    EventParser
    BatchDeduplicator
    StreamMultiplexer
    TransformationApplier
```


Each rename made the code's purpose visible. The "process_record" method became "parse_event" because it parses incoming events into Currents's internal Event type. The "handle_batch" became "deduplicate_batch" because that is what it does: removes duplicate events. The "manage_stream" became "multiplex_stream" because the class actually multiplexes multiple input streams.


The new engineer who joined the next month was productive in the ingestion subsystem within a week. The previous new engineer (before the rename) had taken three weeks. The investment in renaming: one day of workshop plus three days of PR work. The payoff: every engineer who reads the ingestion code, forever, has a faster understanding.


## 18.9 Exercises


### Concept Check


**Q1.** Your team's quarterly review is approaching and your engineering manager asks each engineer to nominate one "high-leverage" investment they want the team to make next quarter. A peer pitches "automate one more part of CI"; another pitches "speed up the test suite"; you want to pitch "spend two days renaming the 30 worst-named classes in our codebase." The manager pushes back: "That doesn't ship features. Why would I invest two engineer-days in this versus the other proposals?" Quantify, as best you can, the actual return on the renaming investment. What metrics could the manager measure to verify the return six months from now?


Hint
A name is read many more times than written. Cost: bad name × every reader × every read. Multiply.


**Answer:**


**Cost-benefit calculation:** the team is 6 engineers; the codebase will exist for ~3 more years; assume each badly-named class is read on average 10 times per year per engineer (some are read more, some less; the average is conservative). So one bad name across 6 engineers × 10 reads × 3 years = 180 reads of a misleading or generic name. If each read costs 15–30 seconds of mental translation ("what does `OrderManager` actually do?"), that is 45–90 minutes of cumulative team time per badly-named class. Multiply by 30 classes: **22.5 to 45 hours of team time saved**, against a **16-hour investment** (two engineer-days). Return: 1.4× to 2.8× in the same period as the investment, growing thereafter.


The peer's CI proposal probably has a higher *visibility* return (CI is what management sees); the speed-up-tests proposal has a higher *daily-felt* return (engineers feel slow tests). But the rename has a return that compounds *every time someone reads the codebase*; which is most of the engineering work. The investment is silent; the payoff is silent; that is why it gets de-prioritized despite being high-leverage.


**Metrics the manager could measure six months later:**


1. **Time-to-productivity for new engineers**: new hires onboarded *after* the rename will reach feature-shipping faster than new hires onboarded before. Track first-PR-merged date and first-substantive-PR-merged date. A 1-day-shorter onboarding for one new engineer per quarter pays for the rename within the first hire.


2. **Frequency of "what does this do?" questions in team chat or PR review**: a baseline metric (count of questions matching that pattern per week, pre-rename) versus the same metric post-rename. Reduction in this pattern is direct evidence of reduced translation tax.


3. **Time-on-task in code review for unfamiliar modules**: if reviewers spend less time understanding *what code is supposed to do* and more time evaluating *whether it does it correctly*, the rename is paying back. Some teams track this; others can sample.


The honest pitch: "This investment is invisible to outside observers and silent in its returns. But it compounds for every engineer who reads the codebase, every day, for the codebase's lifetime. The CI and test-speed investments are also worth doing; rank-order them however you want. But do not let the rename slip just because it is silent; silent is what makes it under-invested industry-wide."


**Q2.** What is the "if you cannot name it" test, and what does it diagnose?


Hint
§18.1 introduces it.


**Answer:** The test: try to name what a function does in a five-word phrase. If the phrase comes easily and is clear, the function has a coherent purpose; the name should match the phrase. If the phrase is hard, requires "and," or is generic, the function may be doing too much or be poorly defined.


The test diagnoses *unclear function purpose*. A function that resists being named is a function that does not have a clear purpose; either it does multiple things (split it via Chapter 9's Extract Function), or its purpose is implicit and needs to be made explicit (rename to capture the purpose).


The deeper insight: naming and design are the same activity. If you cannot name it, you do not understand it; if you do not understand it, the code is unclear; the unclarity propagates to every reader.


**Q3.** A customer-support engineer files a ticket: "Tenant X reports that their renewal didn't roll over. Can you check what happened?" You open the codebase and search for "tenant"; no matches; search for "renewal"; no matches. After some digging you find: tenants are called `customers` in the code (despite the product calling them tenants); renewals are called `recurring_purchases`. Walk through *exactly* what the cost of this mismatch is, and propose a one-quarter migration plan that captures the *full* domain-language fix without disrupting feature work.


Hint
Costs accumulate at every cross-team conversation. Mitigation is incremental, not big-bang.


**Answer:**


**The cost of the mismatch:**


1. **Every cross-team conversation incurs a translation tax.** Support says "tenant"; you mentally translate to "customer"; you say "customer" back; support translates again. The translation is small (~10 seconds per turn) but happens *every interaction*. Across a support team of 8 people × 5 engineer-customer conversations per day × ~250 working days = 10,000 translations per year. Even at 10 seconds each, that is ~28 hours of translation tax annually.
2. **Onboarding new engineers takes longer.** A new engineer reads product docs (which say "tenant" / "renewal"), then reads code (which says "customer" / "recurring_purchase"), and has to build a private mental glossary to translate. Adds ~half a day to their effective onboarding.
3. **Search and grep fail.** As the scenario above shows, you searched for "tenant" and found nothing. Searches across the codebase return false negatives because the engineer searches in domain terms (correctly) but the code uses technical synonyms. Time lost: variable, often hours per investigation.
4. **Cross-team documents become inconsistent.** PRs talk about "customer renewal logic"; the ticket says "tenant renewal"; the ADR uses one term; the runbook uses the other. The codebase fragments.


**One-quarter migration plan (without disrupting feature work):**


- **Week 1**: Audit the mismatch. Grep all uses of `customer` and `recurring_purchase`; count call sites; identify the ones that are truly cross-cutting (the entity types and their primary methods) versus incidental (a local variable here, a comment there).
- **Week 2**: Write an ADR (Chapter 17). Decision: codebase term shifts from `customer` to `tenant`, and from `recurring_purchase` to `renewal`. Note the migration approach (rename in place); state the deletion of the old terms.
- **Weeks 3–4**: Apply IDE rename to the two entity types and their primary methods. Run the test suite; fix any callers that don't use the rename tool (e.g., string-based references in tests). Land in 2–3 PRs (atomic commits). This is mostly mechanical work; the IDE does the heavy lifting; the agent (Chapter 9) can help across hundreds of files.
- **Weeks 5–8**: Boy-Scout the remaining incidental uses (local variables, comments, log strings) as you touch each file for other reasons. Do not open a sweep PR; let it land naturally with the team's existing PR cadence.
- **Weeks 9–12**: Update cross-team artifacts (PR template, runbooks, internal product docs) to use the same terms. Add the terms to CLAUDE.md so future AI sessions use the new vocabulary.


**Outcome at end of quarter**: codebase, product, and team all speak the same domain language. Every future conversation is shorter; every future search succeeds; every future onboarding is faster. The investment was ~2 engineer-weeks distributed across the quarter; the payoff compounds across the codebase's remaining lifetime.


**Q4.** What are three antipatterns from §18.4, and how would you correct each?


Hint
The catalog includes generic nouns, type encoding, double negatives.


**Answer:**


- **Generic noun** (`OrderManager`): correct by identifying what it actually does and renaming to a specific role (`OrderValidator`, `OrderRuleEngine`, etc.). Often involves splitting the class.
- **Type encoded in name** (`customer_list`): correct by removing the type encoding and using a purpose-describing name (`active_customers`, `unprocessed_customers`). The static type system already captures the type.
- **Double negative boolean** (`is_not_disabled`): correct by inverting to the positive sense (`is_enabled`). Double negatives slow the reader; the positive sense reads naturally.


The general rule: name the *purpose* (in domain terms), not the *implementation* (in technical generics) or the *type* (already in the type system).


### Application Problems


**Q5.** Identify five generic names in your codebase (Manager, Handler, Processor, etc.). For each, propose a specific name based on what the code actually does.


Hint
Read the body; the specific name often emerges from the dominant behavior.


**Answer:** This is an open exercise. Common findings:


- `OrderManager` → `OrderValidator` (after splitting; the manager did several things).
- `RequestHandler` → `LoginRequestHandler` (specific to login flow; other handlers had their own names).
- `DataProcessor` → `CsvImportProcessor` (the data was CSV; the processing was import).
- `Service` (just "Service") → `EmailNotificationService` (the service sent email notifications).
- `Engine` → `PricingRuleEngine` (the engine applied pricing rules).


Each rename is a small PR; collectively, they transform the codebase's navigability.


**Q6.** Hold a renaming workshop with your team on a module with naming problems. Document the renames, the discussion, and the outcome. What did the workshop reveal beyond the renames themselves?


Hint
Workshops often surface design issues; note them.


**Answer:** This is an open exercise. Common findings beyond renames:


- The workshop reveals that the class does multiple things; the workshop concludes with a class split.
- The workshop reveals disagreement about what a concept *is*; the disagreement is the design issue. Resolving it (with input from product or domain experts) is the real value.
- The workshop reveals inconsistencies in the team's vocabulary (different engineers use different terms for the same concept). The workshop produces team consensus.
- The workshop reveals dead code that no one can name; the dead code is removed.


The renames themselves are the visible output; the design alignment and dead-code removal are the often-larger value.


**Q7.** Take a piece of AI-generated code in your codebase. Audit the names. How many are generic? How many are specific? Update CLAUDE.md to reduce the recurrence in future AI generations.


Hint
The CLAUDE.md update is the durable fix.


**Answer:** This is an open exercise. Common findings: 30-60% of AI-generated names are generic (data, result, item, manager, handler, processor); the CLAUDE.md update specifies the team's naming conventions and forbidden generics.


After the update, the next batch of AI-generated code has noticeably more specific names. The remaining generics are caught in code review; over time, the rate drops.


The lesson: AI defaults can be shifted by explicit guidance. The team that does not write the guidance lives with the AI's defaults; the team that does shifts the defaults toward their own conventions.


### Think Deeper


**Q8.** Argue: "In 2026 with AI generating code, naming becomes more important because the AI's defaults are generic and the human must compensate." Counter-argue: "Naming becomes less important because the AI explains code on demand, regardless of the names."


**Discussion:** For naming-more-important: the AI defaults to generic names; the volume of generic names in a codebase compounds; the human's renaming work is high-leverage and irreplaceable. The codebase that uses the AI's defaults uncritically becomes harder to maintain over time; the codebase that renames as part of review compounds in clarity.


For naming-less-important: an engineer can ask the AI to explain code regardless of names; the AI can rename on demand; the human's investment in naming may be less leveraged than before. Furthermore, if the AI's explanations are good enough, the names need not be the primary documentation; the names are convenience, the AI is the substantive doc.


The synthesis: the AI helps with code-level understanding but does not eliminate the need for good names. Names are still the *first line of documentation*; they are what readers see at the speed of skimming, while AI explanations require asking. Names are still the *durable substrate*; AI models will be deprecated, and the names will outlast them. Naming becomes *more* important because the AI multiplies code volume and the AI's defaults are weak; the human's compensating work is the differentiator.


The 2026-honest position: invest in naming discipline more, not less. The AI is a tool; the names are the codebase's identity.


**Q9.** Map the relationship between naming (this chapter) and the other compounding disciplines named in Chapter 1. How does naming support each?


**Discussion:**


- **Reading old code (Chapter 2)**: well-named code is faster to read. Reading time drops by perhaps 30-50% in a well-named codebase compared to a poorly-named one. The reading skill itself is multiplied by naming discipline.
- **Testing (Chapters 5-8)**: well-named functions are easier to test because the test name can match the function name (`test_calculate_late_fee_for_30_days`). The clarity of names propagates to the clarity of tests.
- **Refactoring (Chapters 9-11)**: well-named code is easier to refactor because the engineer can see what each function does without reading it. Refactoring under test is faster when the names guide the eye to the right places.
- **Code review (Chapter 15)**: well-named code is easier to review because the reviewer can scan the structure quickly. Time-to-understand drops; review SLAs are easier to meet.
- **ADRs (Chapter 17)**: well-named concepts make ADRs clearer; the ADR can reference the concept by name and the reader knows what is meant.
- **AI-collaboration (Chapter 22)**: well-named codebase guides the AI to better outputs; the AI imitates the names it sees. A codebase with consistent good names produces AI output with good names; a codebase with generic names produces AI output with generic names. The naming compounds the AI's effectiveness.


The general lesson: naming is a foundation skill that compounds every other discipline. Investing in naming pays back across all the disciplines simultaneously; neglecting it limits the leverage of every other skill.


## Chapter Summary


Naming is the act that crystallizes design (§18.1). The "if you cannot name it" test diagnoses unclear function purpose; the name is the contract the code makes with readers.


The renaming workshop (§18.2) is a team practice that produces consensus on names and often surfaces latent design issues. The Trellis OrderManager example illustrates the substantial productivity gain.


Domain language alignment (§18.3) makes the code a participant in cross-team conversation. The Ubiquitous Language principle from DDD is broadly applicable: use the domain's vocabulary; do not invent technical synonyms.


Antipatterns (§18.4): generic nouns, implementation details in names, type encoding, double negatives, verbose acronyms, Hungarian notation, misleading names. Each has a correction; recognizing them is the start.


The AI-Layer (§18.5): LLMs produce generic names by default; CLAUDE.md guidance and active renaming during review shift the defaults. The naming work remains the human's most distinctive contribution.


Naming at smaller scales (§18.6): variables, parameters, constants. The longer the lifetime, the more investment in clarity.


Renaming as ongoing discipline (§18.7): every PR is an opportunity. The Boy Scout naming rule produces gradual improvement without dedicated sprints.


Chapter 19 opens Part VIII (Technical Debt and Codebase Sustainability) with technical debt as a real concept. The naming, documentation, testing, and refactoring disciplines from Parts III-VII are the *prevention* of debt; Chapter 19 onwards is about understanding and managing the debt that accumulates despite the prevention.


### Three Takeaways


1. **Apply the five-word phrase test to one of your team's generic-named classes this week.** `OrderManager` / `RequestHandler` / `DataProcessor`; what does it actually do, in five words? Use the answer as the new name. The rename is a 10-minute PR; the readability gain compounds across every future read.
2. **Schedule a 60-minute renaming workshop with two teammates.** Pick a module nobody loves. List every name. For each: what does it actually do? Propose better. The output is one rename-only PR; the durable output is shared vocabulary the team carries into all future PRs.
3. **Run a CLAUDE.md naming-conventions update after the next AI PR with generic names.** When the agent ships `data` / `result` / `Manager`, update the file to specify your domain's vocabulary. The next session's defaults shift; review burden drops within a week.

© Socratopia — socratopia.app← PreviousDocumentation That Actually HelpsNext →Technical Debt — A Real Concept, Not a Slogan•*Three takeaways: run the five-word phrase test on one generic-named class this week, schedule a 60-minute renaming workshop with two teammates, and update CLAUDE.md the next time the agent ships data / result / Manager. Which one fits your week best?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: Technical Debt — A Real Concept, Not a Slogan


Aki at Helix tracked an interesting metric across 2025: the time her team's engineers spent on "feature work" versus "incidental work." Feature work was building new things the product needed; incidental work was fixing flaky tests, untangling deployment issues, debugging emergent behavior, working around legacy decisions. In Q1 2025, the split was 60/40 feature/incidental. By Q4 2025, the split was 40/60. The team's productive output had dropped without anyone working less hard.


The reason was technical debt. Helix had grown fast, made expedient decisions, and let some of them rot. The debt was now consuming engineering capacity. Aki ran a debt-quantification analysis (the techniques in §19.3) and produced a report: roughly one engineer-year of total team time per year was being consumed by debt. The team made a deliberate plan to address it; over Q1 2026, the incidental work dropped back to 35%; the team shipped more features in Q1 2026 than in Q4 2025 despite having the same headcount.


This chapter is about technical debt: what it actually is (Ward Cunningham's original framing, not the colloquial slogan), how to quantify it, and the new debt category that AI-generated code creates. The previous chapters were about preventing debt; this one is about understanding and managing the debt that accumulates anyway.


## 19.1 Cunningham's original framing


Ward Cunningham coined "technical debt" in 1992 in a specific, narrow sense. The framing has been widely flattened over the years; the original is more useful.


### Definition: Technical Debt (Cunningham)


Technical debt is a *deliberate* trade-off: an engineer chooses to ship code that does not yet fully match their understanding of the domain, with the explicit intention to refactor as understanding improves. The debt is the gap between current code and what the engineer now knows is correct. The interest payment is the friction of maintaining the gap.


In plain language: debt is when you knew better and shipped anyway, with a plan to fix later. The debt is the gap; the interest is the cost of the gap.


This is *not* the colloquial sense of "bad code." Bad code written without understanding is not debt; it is just bad code. Debt requires the *deliberate* trade-off and the *intention to refactor*. Cunningham's metaphor extends financial debt: you borrow knowingly to make a payment now, with a plan to pay back later.


### Why the original framing matters


The flattened version ("debt is bad code") conflates two different things:


- **Deliberate debt**: a known trade-off, with a known cost, with a plan to fix. This is debt in Cunningham's sense. It is sometimes the right choice.
- **Inadvertent debt**: bad code from inexperience, missed deadlines, or shifting requirements. This is not debt; it is just unfinished work or technical mistakes.


The two categories require different responses:


- Deliberate debt is managed by the plan to fix. The team knows the debt exists; they monitor the interest; they pay back when the cost-benefit favors it.
- Inadvertent debt is addressed by improving the underlying causes (training, processes, deadlines, understanding). Refactoring the code is necessary but not sufficient.


Treating both as "debt" leads to muddled thinking. The team that calls everything debt cannot prioritize what to fix; the team that distinguishes can.


## 19.2 The four-quadrants model


Martin Fowler extended Cunningham's framing in 2009 with a four-quadrants model, splitting debt by *intentionality* and *prudence*.


### Definition: The Four Quadrants of Technical Debt


- **Deliberate-Prudent**: "We must ship now and deal with the consequences." The team knows the trade-off and accepts it for good reasons.
- **Deliberate-Reckless**: "We do not have time for design." The team knows better but skips the work anyway.
- **Inadvertent-Prudent**: "Now we know how we should have done it." The team did their best at the time; in hindsight, a different approach would have been better.
- **Inadvertent-Reckless**: "What's layering?" The team did not know better; the resulting code has problems that experienced engineers would have anticipated.


### Why the quadrants matter


The quadrants prescribe different responses:


- **Deliberate-Prudent debt**: schedule the payback. The team made the right call; now they execute the plan.
- **Deliberate-Reckless debt**: change the team's culture. The team is choosing to skip design when they shouldn't; the fix is upstream of any specific code.
- **Inadvertent-Prudent debt**: refactor as you learn. The team's understanding has improved; the code can be improved with it.
- **Inadvertent-Reckless debt**: invest in the team's skill. The team needs to learn what they did not know; mentoring, training, or hiring is the answer.


Each quadrant has a different remediation. Pretending all debt is one thing leads to wrong responses; classifying the debt leads to right ones.


### Common Misconception


A common misconception is "all debt should be paid back." The mistake is treating debt as universally bad. Cunningham's framing explicitly includes *prudent* debt: trade-offs that were the right call at the time and remain the right call. The team's job is not to eliminate all debt but to *manage* it: pay back the costly debt, accept the cheap debt, prevent the reckless debt.


A second common misconception is "debt is just bad code." Cunningham's framing distinguishes deliberate trade-off from accidental mess. The two require different responses. Conflating them leads to either over-prescription (try to eliminate all imperfection) or under-prescription (accept all messes as just-how-things-are).


## 19.3 Quantifying technical debt


A standard objection to debt-talk is that it is impressionistic. "We have a lot of debt" is not actionable; it does not tell the team what to fix or how to measure progress. Quantification makes the conversation concrete.


### Three quantitative signals


Three metrics that track debt cost without requiring agreement on what debt is. These are the same metrics the DORA team (Nicole Forsgren and colleagues) validated across thousands of teams in the *Accelerate* research program and the annual *State of DevOps Report* (2014 onward; the 2024 edition specifically called out AI's effect on each). DORA frames them as performance metrics; we use them here as debt diagnostics, but the metrics are the same:


- **Lead time per change**: how long does it take, from idea to production, to ship a typical change in this module? A module with debt has high lead time because every change is harder than it should be.
- **Defect rate**: how many bugs per month surface from this module? A module with debt has high defect rates because the structure obscures bugs.
- **On-call burden**: how many on-call incidents originate in this module per month? A module with debt is fragile in production. (DORA calls a related metric "Mean Time to Restore"; the on-call rate is the input that drives it.)


The three metrics together form a debt signature. A module with low scores on all three is healthy (or under-used). A module with high scores on all three is debt-laden and a payback candidate. A module with mixed signals (high lead time but low defects, say) is interesting and worth investigating.


### The Helix Q1 2025 analysis (illustrative)


The numbers in this and the §19.6 follow-up tables are from a composite fictional scenario, not a published industry study; their purpose is to show what the *shape* of a debt-quantification report looks like when a team takes the cycle seriously. Real teams will see their own distributions; the pattern (one outlier module dragging the rest) is the durable lesson.


Aki's analysis at Helix tracked these metrics across six modules:


| Module | Lead time (median days) | Defects per month | On-call incidents per month |
|---|---|---|---|
| billing | 12 | 8 | 5 |
| pricing | 4 | 2 | 1 |
| ingest | 8 | 4 | 3 |
| auth | 3 | 1 | 0 |
| ui | 6 | 5 | 0 |
| reporting | 9 | 2 | 1 |


The billing module was the clear outlier: high on all three. Aki's plan: address billing first; expected payback within two quarters; expected impact on team capacity is significant.


The investigation of billing revealed:


- Deliberate-prudent debt from 2023 (a known shortcut that was right then, and is still right; not the issue here).
- Inadvertent-prudent debt from 2024 (the team had learned more about the domain since; the code did not reflect the new understanding).
- Inadvertent-reckless debt from late 2024 (a few engineers had pushed code that experienced reviewers would have caught; the team's review discipline had been weak that quarter).
- Deliberate-reckless debt from Q1 2025 (the team had been skipping design under pressure; recent code reflected the skipping).


Each quadrant got a different response. The inadvertent-prudent debt was addressed by refactoring. The inadvertent-reckless debt was addressed by re-engaging the review discipline. The deliberate-reckless debt was addressed by team conversation about design pressure (the deadlines that had caused the skipping were less urgent than they had seemed). The deliberate-prudent debt was left alone.


### Common Misconception (revisited)


A common misconception is "we cannot quantify debt." The mistake is conflating *imprecise* with *not measurable*. Lead time, defect rate, and on-call burden are all measurable; the team that does not measure them is choosing not to. The measurements are imperfect; they are still vastly better than the impression-based alternative.


A second common misconception is "the metrics will be gamed." The mistake assumes the metrics are used punitively. If lead time is the team's evaluation metric, engineers will cut corners to ship faster, gaming the metric. If lead time is the team's *diagnostic* metric, used to identify debt-laden modules for investment, no one games it. The framing matters: metrics-as-diagnostic are useful; metrics-as-evaluation are dangerous.


## 19.4 The AI-Layer: unreviewed plausibility as a new debt category


The 2026-specific debt category that did not exist before AI assistants: *unreviewed plausibility*.


### Definition: Unreviewed Plausibility


Unreviewed plausibility is code that appears correct, passes tests, and ships, but was not understood deeply enough by any human reviewer to confirm correctness. The code may genuinely be correct; the team has no way to know. Future maintainers will treat it as authoritative because it has been in production; the apparent stability is not the same as verified correctness.


In plain language: AI generates code; the team approves it because the tests pass; nobody really understands the code; the code is debt because the team is now dependent on something they did not validate.


### Why this is debt


The cost is paid when something goes wrong. A bug surfaces in the code; the engineer investigating it has no mental model (the code was generated, never deeply understood, and the original author may not remember why it was structured that way); investigation takes much longer than it would for human-authored code with the same complexity.


The cost is also paid when the code needs to change. An engineer who needs to extend or modify the AI-generated code starts from scratch in understanding it; the implicit assumptions in the code are not documented; the changes risk breaking what the original tests did not cover.


### How to limit the debt


- **Review discipline**: apply the Thread C checklist (Chapter 15) rigorously to AI-generated code. The reviewer's understanding becomes the team's understanding.
- **ADRs for non-obvious AI decisions**: when the AI makes a decision (which library, which structure, which trade-off), the human writes an ADR (Chapter 17) capturing the reasoning. The ADR survives the model deprecation.
- **Test the human's understanding, not just the AI's output**: a review that ends with "the tests pass" without the reviewer understanding why they pass is incomplete. The reviewer should be able to predict what would break if specific lines were changed; if they cannot, they have not understood.
- **Mutation testing on AI-generated code** (Chapter 6): mutation testing reveals whether the AI's tests genuinely test or merely cover. Mutation testing is the quantitative check; the human's review is the qualitative check.


### The debt accumulates fastest where review is weakest


A pattern observed across teams in 2025-2026: the modules with the highest unreviewed-plausibility debt are the ones where the team's review discipline is weakest. The AI generates code at speed; if review keeps up, the debt is bounded; if review does not keep up, the debt accumulates per-PR and compounds.


The fix is upstream of any specific module: invest in review discipline (Chapter 15), keep PR sizes manageable (Chapter 16), maintain CLAUDE.md (Chapter 22). With these in place, AI-generated code is reviewed at the depth that prevents the debt; without these, debt accrues faster than ever before.


## 19.5 The strategic debt-management cycle


A team that takes debt seriously has a cycle:


1. **Measure**: track lead time, defect rate, on-call burden per module. Quarterly or continuously.
2. **Identify**: find the modules where the metrics are degrading or are highest. These are the debt-laden modules.
3. **Investigate**: classify the debt by the four-quadrants model. Determine which quadrant dominates.
4. **Plan**: schedule remediation appropriate to the quadrant. Refactoring for inadvertent-prudent; review discipline for unreviewed-plausibility; team conversation for deliberate-reckless; training for inadvertent-reckless.
5. **Execute**: do the remediation work. Track progress.
6. **Re-measure**: confirm the metrics improved. If not, the remediation was wrong or insufficient.


The cycle repeats. Teams that cycle quarterly tend to keep debt under control; teams that wait until debt is overwhelming spend much more effort to recover.


### When to pay back debt


Three signals suggest debt should be paid back now:


- **The interest is consuming engineering capacity.** When the team's incidental-work percentage exceeds 40-50%, debt is the dominant constraint on velocity. Pay back the biggest sources.
- **The debt is blocking a needed change.** When a feature cannot be built because the underlying code makes it impractical, the debt must be addressed before the feature.
- **The debt has known compounding cost.** When a debt is known to grow worse over time (a deprecated dependency that will be unsupported, a security issue that will eventually be exploited), paying back early is cheaper than paying back later.


### When to leave debt alone


- **The debt is in a rarely-touched module.** Refactoring code that no one touches has poor return on investment.
- **The debt is deliberate-prudent and the trade-off still holds.** The team made the right call; the call is still right.
- **The remediation cost exceeds the interest cost.** Some debt is cheaper to live with than to pay back.


The discipline is to *choose*. Refactoring everything is wasted effort; refactoring nothing accumulates problems. The cycle is the choice mechanism.


## 19.6 Working example: the Helix billing refactor decision


Aki's Q1 2025 debt analysis identified billing as the debt hotspot. Before starting on remediation, she wrote a single failing test that encoded what success would look like: a billing-module change of typical size, opened on a Monday, merged before Friday with no rollback. Not a unit test of code, but an executable expectation about the team's behavior. She would not consider the remediation done until that test (run against the team's PR history) passed. This is the same discipline she applies to agent sessions; *write the test that defines success first*; extended to organizational work.


The remediation:


- **Q1 2025**: deeper analysis. Confirmed the four quadrants. Identified the specific code areas that contributed most to the metrics.
- **Q2 2025**: review-discipline reset. The team committed to applying the Thread C checklist to billing-related PRs; PR sizes were enforced; AI-generated code was reviewed at depth. This addressed the unreviewed-plausibility component.
- **Q2-Q3 2025**: a big refactor (Chapter 11). The parallel-paths strategy migrated billing from the legacy structure to a cleaner one. This addressed the inadvertent-prudent debt.
- **Q3 2025**: training for the engineers who had produced the inadvertent-reckless debt. Mentoring on the patterns they had missed; pair-programming with senior engineers.
- **Q4 2025**: team conversation about deadline pressure. The product team and engineering team agreed on a slightly slower cadence in exchange for less deliberate-reckless work.


By Q4 2025, the billing metrics had improved:


| Metric | Q1 2025 | Q4 2025 |
|---|---|---|
| Lead time (days) | 12 | 4 |
| Defects/month | 8 | 2 |
| On-call/month | 5 | 1 |


In this illustrative scenario, the investment is roughly two engineer-quarters distributed across the year, and the payoff is a noticeable expansion of the team's effective capacity as the worst hotspot stops consuming it. The specific percentages are not the point; the *direction* (the metrics move together, in the same direction, on a quarter timescale) is. Real teams seeing their own metrics move this way after similar interventions can read this as confirmation; teams seeing nothing move should investigate whether the remediation matched the debt quadrant.


The lesson: debt remediation is a multi-front program, not a single refactor. Code refactoring addresses inadvertent-prudent debt; review discipline addresses unreviewed-plausibility; team conversation addresses deliberate-reckless; training addresses inadvertent-reckless. A program that does only one of these and ignores the others will leave debt sources active and the metrics will not improve.


## 19.7 The Trellis Asher case: managing debt in an 8-year codebase


Asher's role at Trellis is in part a debt-management role. The 8-year codebase has accumulated debt of all four kinds; Asher's job (and the staff engineering function generally) is to keep the debt under control without halting feature work.


Asher's pattern, observed across 2025:


- **Continuous monitoring**: Asher checks the team's metrics monthly. Modules trending worse get attention before they become emergencies.
- **Targeted refactors**: every quarter, Asher leads one focused refactor on a debt-laden module. The refactors are small enough to fit in a quarter (Chapter 11 sized).
- **Review of design proposals**: Asher reviews ADRs and RFCs to catch deliberate-reckless trade-offs before they become code.
- **Mentoring**: Asher pairs with newer engineers on the modules he understands; the pairing transfers knowledge and prevents inadvertent-reckless debt. The first thing he teaches in any pairing session is the question he asks of every surprising line: *what was the author worried about?* New engineers initially treat surprising code as wrong; Asher's framing turns the surprise into a question.
- **Acceptance of some debt**: Asher does not try to fix everything. Some debt is left alone because the cost of remediation exceeds the cost of living with it.


The discipline is *ongoing*, not episodic. Trellis has not had a "big debt-cleanup sprint" in years; the debt is managed continuously. The codebase remains workable despite its age because the management is constant.


---


**Thread B; `calculateRefund`, stage 3: after first bug**


Eight months after the first review, a production incident arrived. A support ticket described "double-charged refunds": some orders showed a refund processed, with the order still marked as `PARTIAL` rather than `FULL`, causing the accounting system to believe further refunds were pending. Two customers had received incorrect confirmation emails as a result.


The post-mortem traced the bug to a status-determination logic error. The function computed:


```
status=RefundStatus.FULL if remaining_after == 0 else RefundStatus.PARTIAL
```


But `remaining_after` was computed using `order.total_refunded` from the database at request time. For orders with a prior partial refund, the current request's amount could be exactly the remaining balance, but if the database read and the refund write were not atomic, a race condition left `total_refunded` stale. The status check passed; the accounting write used the stale value; the order stayed `PARTIAL`.


The four-quadrants classification: **inadvertent-prudent**. The original author knew refund status was important (they had added the status field deliberately), but did not anticipate the concurrency edge case, which required production-scale load that staging never saw to manifest. Not reckless. Not deliberate. Inadvertent and, in hindsight, avoidable with a row-level lock or an optimistic-concurrency check.


The remediation: a database-level constraint that prevented a `PARTIAL` status when `total_refunded + amount == total`, plus a test that simulated the concurrent request in the test suite. The fix was four lines; the investigation was three hours. The ADR recorded: refund finalization requires a serializable transaction, not optimistic reads.


---


## 19.8 Exercises


### Concept Check


**Q1.** Two engineers describe the same legacy module differently in your team's chat:


- Engineer X: "The payment module is full of technical debt. We should rewrite it."
- Engineer Y: "The payment module has tech debt from 2022 when we shortcut the refund logic for a deadline, and we said we'd come back. We never did. Also there's some code in there from an engineer who left that nobody understands. But that's just bad code, not debt."


Whose framing is closer to Cunningham's original definition, what is the practical difference, and how does the difference change what the team should *do* about each issue?


Hint
Cunningham's debt is a *deliberate* trade-off with an *intention to fix later*. Bad code from inexperience or accident is not debt in his sense.


**Answer:** Engineer Y is closer to Cunningham's original definition; Engineer X is using the colloquial flattening that treats "any bad code" as "debt."


**The practical difference matters because the remediation is different:**


The 2022 shortcut Engineer Y describes is *deliberate-prudent* debt (§19.2's four quadrants): the team consciously made a trade-off, knew the cost, intended to pay back. The fix is to **schedule the payback** when the cost makes sense. This is what "debt" actually means in Cunningham's framework, and what the metaphor is useful for.


The "code from an engineer who left that nobody understands" is *not Cunningham's debt*. It is one of:


- **Inadvertent-prudent debt**: the team did their best at the time; in hindsight, better choices exist. Fix: refactor as understanding improves; the four-quadrants model applies.
- **Inadvertent-reckless debt**: the original engineer did not know better. Fix: not refactoring per se, but *training the current team* in the patterns the original missed.
- **Unreviewed-plausibility debt** (§19.4): if the code was AI-generated and never deeply reviewed. Fix: review discipline; mutation testing.


Engineer X's flat "it's all debt, rewrite it" misses these distinctions and would lead the team to a big rewrite (Chapter 21 explains why this is usually wrong) when the right answer is a *multi-front program*: schedule the 2022 payback this sprint; pair-program through the orphan code to understand it before deciding; introduce review discipline so new orphan code does not accumulate.


The general lesson: words matter. "Technical debt" is overloaded in industry chat to mean "code I don't like." Cunningham's original is narrower (deliberate + intention-to-fix) and more useful, because it tells you *what to do*. When your team uses the word "debt," ask: is this Cunningham debt (deliberate trade-off, plan to fix), or is it bad code (which has its own different remediations)? Different categories, different responses.


**Q2.** Apply the four-quadrants model to a real piece of code in your codebase. Classify it; what response does the classification suggest?


Hint
The two axes are intentional/inadvertent and prudent/reckless.


**Answer:** This is an open exercise. Common findings:


- A "shortcut" introduced under a deadline that has stayed for two years: deliberate-prudent (the shortcut was right then) or deliberate-reckless (the team should have come back; they did not). Either way, the response is to schedule the payback if the cost still justifies it.
- A "weird" structure introduced by an engineer who has since left: probably inadvertent-prudent (the engineer did their best; we have learned more since). Refactor when the code is touched anyway.
- A "messy" subsystem that nobody really understands: possibly inadvertent-reckless (the original engineers did not know better) or unreviewed plausibility (it was AI-generated; nobody reviewed deeply). The response depends on classification; training or review-discipline reset, respectively.


The exercise produces value in the classification itself, regardless of what response is chosen. Naming the kind of debt clarifies the conversation.


**Q3.** Six months ago, your team merged 47 agent-generated PRs into the `payments` module. The PRs all passed CI, were "approved" by reviewers within an average of 4 minutes each, and shipped without incident. Today a production bug surfaces: refunds for a specific currency combination produce wrong amounts. You investigate; the bug is in a file that was created in those 47 PRs. You ask three of the engineers who reviewed those PRs to explain the function; none of them can. The tests pass; the bug is real. Diagnose what kind of debt this is, why it is uniquely a 2026 phenomenon, and prescribe a specific remediation for *this* module that does not require a moratorium on AI-generated PRs.


Hint
The tests pass, the reviewers approved, and nobody actually understood. That gap is what §19.4 names.


**Answer:** This is **unreviewed-plausibility debt** (§19.4) at scale. The code looked plausible enough that the 4-minute reviews approved it; the tests covered the structure that existed (because the agent wrote both); nobody on the team built a real mental model of what the function does. The team has accepted a maintenance obligation (the code is in production) without having paid the understanding cost. The bug is what that gap looks like when it bites.


**Why 2026 specifically?** Pre-AI, code was written *by* engineers who at minimum had to mentally compile what they typed. Even sloppy 2018 code had a primary author who could explain it. AI-generated code at volume breaks that assumption: the human reviewer is the only person on the team who saw the code with intent, and if their review was 4 minutes long, that "seeing" was shallow. Multiply by 47 PRs and the team is now maintaining code that nobody actually understands — not the author (an agent that has been deprecated), not any reviewer.


**Specific remediation for this module (not a moratorium):**


1. **Triage the remaining un-understood code**: identify the files in the module that came from those 47 PRs. Estimate the percentage of code-by-line that no current team member can explain.
2. **Mutation testing on the module** (Chapter 6): the mutation score directly measures "do the tests actually test, or do they just execute?" Low mutation score = the tests were also generated by the agent and pass without testing. Strengthen tests where the surviving mutants point.
3. **Pair-debug session on the bug**: two engineers, one bug, write the failing test first, then read the function line-by-line until both can explain it. Document the function's behavior in a short ADR; that ADR is now durable institutional memory for code that previously had none.
4. **Update CLAUDE.md** with what you learned about *this codebase's failure modes*: the currency combination edge case. Future AI sessions on this module will at least be warned.
5. **Reset review discipline** for new AI-generated PRs in this module: Thread C checklist mandatory; reviewer must be able to predict what would break if specific lines changed (the "test the human's understanding" rule); 4-minute reviews are no longer acceptable for `payments`.


This is multi-front remediation (§19.5's cycle). Notice that none of it requires banning AI PRs; what it requires is the *supporting discipline* the team skipped in the original 47 PRs. The lesson is sequencing (also in ch-22 Veridian case study): the AI workflow earns its keep only when the review discipline that supports it earns its keep too.


**Q4.** When is debt remediation justified, and when should debt be left alone?


Hint
§19.5's signals.


**Answer:** Remediation justified when:


- The interest is consuming engineering capacity (incidental work exceeds 40-50%).
- The debt is blocking a needed change.
- The debt has compounding cost (a deprecated dependency, a known security issue).


Left alone when:


- The debt is in a rarely-touched module (low return on investment).
- The debt is deliberate-prudent and the trade-off still holds.
- The remediation cost exceeds the interest cost.


The choice is a quantitative trade-off. The team that quantifies (lead time, defects, on-call) has the data; the team that does not is making the decision impressionistically and often gets it wrong.


### Application Problems


**Q5.** Track the three debt metrics (lead time, defects, on-call) for your team's modules over a month. Identify the worst-performing module. Apply the four-quadrants analysis to its debt; propose a remediation plan.


Hint
The analysis is the half; the plan is the other half.


**Answer:** This is an open exercise. A representative outcome:


- Worst module: payments. Lead time 11 days; defects 6/month; on-call 3/month.
- Quadrant analysis: 60% inadvertent-prudent (the codebase has learned); 25% unreviewed-plausibility (AI-generated, weakly reviewed); 10% deliberate-prudent (a known shortcut still right); 5% deliberate-reckless (recent under-pressure work).
- Plan: a Q2 refactor for the inadvertent-prudent component (Chapter 11 sized); a review-discipline reset for the unreviewed-plausibility component (apply Thread C checklist); team conversation about Q1 pressure for the deliberate-reckless.


The plan is multi-front; no single intervention addresses all the debt. Track the metrics over the next quarter to verify improvement.


**Q6.** Identify a piece of code in your codebase that is unreviewed plausibility (AI-generated, weakly reviewed). Apply the Thread C checklist now. What did the original review miss?


Hint
Retrospective review often surfaces gaps.


**Answer:** This is an open exercise. Common findings: the original review missed untested edge cases (Lie #1), inconsistent style (Lie #3), or over-mocking (Chapter 7). The retrospective review catches these now; the team can update the original PR or open a follow-up to address them.


The deeper lesson: retrospective reviews are a useful debt-management tool. The team that periodically reviews old AI-generated code (sampling rather than exhaustively) catches gaps before they become incidents.


**Q7.** Conduct a debt classification exercise with your team. Identify five debt items; for each, classify by quadrant; agree on a response. Compare the classifications across team members; where you disagree, discuss why.


Hint
Disagreements often reveal different assumptions about what was known when.


**Answer:** This is an open exercise. Common patterns:


- Team members agree on the most-obvious cases (clear deliberate-prudent, clear inadvertent-reckless).
- Team members disagree on the middle cases (was this deliberate or inadvertent? was this prudent or reckless?).
- Disagreements reveal different assumptions about team history (was the team's understanding here in 2023?).
- Discussion of the disagreements produces shared understanding and better future classifications.


The exercise is valuable for the discussion more than for the specific classifications. The team's calibration on debt becomes a shared skill.


### Think Deeper


**Q8.** Defend or refute: "In 2026, technical debt is a more dangerous problem than in 2016 because AI generates plausible-looking code faster than humans can validate it."


**Discussion:** For: AI accelerates code volume; review discipline must keep up; teams that have not adapted are accumulating unreviewed-plausibility debt at rates that did not exist before; the cost surfaces over time but the accumulation is happening now.


Against: AI also accelerates review (Chapter 15) and refactoring (Chapter 10); the same speedup that produces volume can address it. Teams with good discipline are using AI to both produce and validate at higher rates; the net effect is faster shipping with controlled debt. The "more dangerous" framing assumes static review discipline; in practice, the discipline is itself evolving.


The synthesis: AI is a multiplier in both directions. With strong review discipline, AI accelerates both code production and debt prevention; net debt may not grow faster. Without strong review discipline, AI accelerates production while leaving debt prevention behind; net debt grows faster than ever. The variance between teams in 2026 is larger than in 2016; the well-disciplined teams are pulling ahead, the poorly-disciplined teams are accumulating debt faster than they can recover.


The actionable conclusion: the team's review discipline is the variable. Investing in it is the highest-leverage 2026 craft investment for managing debt.


**Q9.** Map the relationship between debt management (this chapter) and the disciplines from Parts III-VII. How do those disciplines prevent debt? Which kinds?


**Discussion:**


- **Testing (Chapters 5-8)** prevents inadvertent-reckless debt: tests catch the bugs that less-experienced engineers would have missed. Mutation testing prevents unreviewed-plausibility debt: it quantifies whether the tests genuinely test, which catches the AI's weak assertions.
- **Refactoring (Chapters 9-11)** prevents inadvertent-prudent debt: the codebase keeps improving as understanding grows; the gap between current code and current understanding stays small.
- **Patterns (Chapters 12-13)** prevent over-engineering: avoiding pattern-tax prevents one form of inadvertent-reckless debt; recognizing when patterns apply prevents under-engineering.
- **Architecture (Chapter 14)** prevents tangled code: the hexagonal frame catches I/O leaks into the core early; the structure prevents one kind of inadvertent-prudent debt.
- **Code review (Chapter 15)** prevents unreviewed-plausibility debt directly: rigorous review is the antidote.
- **Documentation (Chapter 17)** prevents the *recurrence* of decisions: ADRs preserve the reasoning so future engineers do not re-make the same trade-off without understanding it.
- **Naming (Chapter 18)** prevents the slowdown that comes with poor names: better names mean faster reading, less debt-by-confusion.


The disciplines together form a *prevention* layer. Debt still accumulates despite them (the world changes; team understanding improves; deliberate trade-offs are made). But the rate of accumulation is bounded by the disciplines; teams with strong discipline pay less interest and have more capacity for the deliberate-prudent debt they choose to take.


## Chapter Summary


Cunningham's debt (§19.1) is a deliberate trade-off, not a colloquial label for bad code. The original framing distinguishes deliberate from inadvertent and prudent from reckless; the four-quadrants model (§19.2) operationalizes the framing.


Quantification (§19.3) makes debt actionable: lead time, defect rate, on-call burden are measurable signals. The metrics inform which debt to address and when.


The AI-Layer debt category (§19.4) is unreviewed plausibility: code that appears correct, passes tests, and ships, but was not understood deeply enough by humans. The mitigation is rigorous review discipline (Chapter 15), ADRs for AI decisions (Chapter 17), and mutation testing (Chapter 6).


The strategic cycle (§19.5) is measure, identify, investigate, plan, execute, re-measure. Teams that cycle quarterly keep debt under control; teams that wait until overwhelmed spend much more effort recovering.


The Helix billing example (§19.6) illustrates a multi-front remediation program: code refactoring for inadvertent-prudent; review-discipline reset for unreviewed-plausibility; training for inadvertent-reckless; team conversation for deliberate-reckless. The metrics improved dramatically over the year.


The Trellis ongoing pattern (§19.7) is continuous debt management as a staff-engineering function: monitoring, targeted refactors, design review, mentoring, acceptance of some debt. The codebase remains workable despite its age because the management is constant.


Chapter 20 takes the practical patterns for paying down debt: the Boy Scout Rule, the Strangler Fig pattern, and Branch-by-Abstraction. The patterns are the *how*; this chapter has covered the *what* and *why*.


### Three Takeaways


1. **Measure the three metrics (lead time, defect rate, on-call burden) for your team's top three modules this month.** Whatever you find is the baseline. The trend over the next quarter is the diagnostic; the worst module is the candidate for investment.
2. **Classify every "debt" the team complains about into a quadrant before discussing remediation.** Deliberate-prudent gets payback when the cost makes sense; inadvertent-prudent gets refactoring; deliberate-reckless gets culture change; inadvertent-reckless gets training. Different responses; muddled classifications produce muddled fixes.
3. **For every AI-generated PR merged in the last month, ask whether anyone could explain it line-by-line.** If not, that is unreviewed-plausibility debt accumulating. Schedule a retrospective review pass on the riskiest modules before the debt compounds.

© Socratopia — socratopia.app← PreviousNaming as Design — The Most Underrated Engineering SkillNext →Boy Scout Rule, Strangler Fig, and the Decomposition Story•*Three closing moves: measure lead time, defect rate, and on-call burden for your top three modules; classify every complaint into a quadrant before discussing fixes; and ask whether anyone can explain every AI-generated PR merged last month line-by-line.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: Boy Scout Rule, Strangler Fig, and the Decomposition Story


A Trellis engineer was assigned to fix a bug in a customer-data module that had not been touched in eight months. The bug was a small off-by-one in date arithmetic; the fix was three lines. The engineer's PR contained the three-line fix and seven additional small changes: a renamed variable that had been misleading, a deleted dead conditional, an extracted helper function, an updated docstring, a removed `// TODO` from 2022 that the original author had since left the company. The reviewer asked: why all the extras? The engineer's answer: "Boy Scout Rule."


This chapter is about the three patterns for incremental debt remediation: the Boy Scout Rule for small continuous improvement, the Strangler Fig pattern for incremental migration, and Branch by Abstraction as the alternative. Each pattern produces gradual improvement without requiring the big-refactor commitment of Chapter 11. Each is more sustainable than scheduled debt-cleanup sprints.


## 20.1 The Boy Scout Rule


The Boy Scout Rule, originally from scouting and popularized in software by Robert C. Martin, is the discipline of leaving the code a little better than you found it on every PR that touches it.


### Definition: The Boy Scout Rule


The Boy Scout Rule states: every time you touch a piece of code (for any reason), leave it a little cleaner than you found it. The improvements are small (a rename, a deleted dead branch, an extracted helper); they are bundled with the substantive work; they accumulate across the team's PRs.


In plain language: do not just fix the bug; also fix one small adjacent thing while you are there.


### Why the discipline works


Three operational reasons:


- **The cost is bounded per PR**: a Boy Scout improvement is a few minutes; the substantive work is hours; the proportional overhead is small.
- **The improvements accumulate**: across hundreds of PRs across years, the codebase gets meaningfully cleaner without anyone scheduling a refactor sprint.
- **The discipline travels with the engineer**: an engineer who has internalized the rule applies it in every codebase they touch; the habit compounds across their career.


### What counts as a Boy Scout improvement


Appropriate Boy Scout work:


- **Rename a misleading variable** to match what it represents.
- **Delete a dead conditional** whose branch can no longer be taken.
- **Extract a helper function** from a section of inline logic.
- **Update a stale comment** that no longer matches the code.
- **Delete a stale `// TODO`** whose author has left and whose target is no longer relevant.
- **Add a missing test** for a behavior the bug fix touched.
- **Remove an unused import** or unused variable.


Each is a small change; each takes a few minutes; each leaves the code measurably better.


### What does not count


The discipline is *small* improvements. Larger work belongs in dedicated PRs:


- **Refactoring an entire class**: too big for Boy Scout; open a separate PR.
- **Rewriting a subsystem**: definitely too big.
- **Renaming a public API across many files**: too big.
- **Restructuring a folder**: too big.


The rule of thumb: a Boy Scout improvement should not require its own PR description section. If you need to explain it, it is too big; open a separate PR.


### Common Misconception


A common misconception is "the Boy Scout Rule justifies scope creep." The mistake is conflating *small improvement* with *unbounded refactoring*. A PR that arrived to fix a three-line bug and now contains 300 lines of refactoring is not Boy Scout; it is scope creep. The reviewer will (rightly) push back; the engineer should split.


The discipline is *small and aligned*: the improvement is small enough to fit within the PR's scope and aligned with what the PR is doing. A PR fixing a bug in date arithmetic can fix a related misleading comment; it should not refactor the entire date module.


## 20.2 The Boy Scout Rule with AI


In 2026, AI agents can identify and apply small improvements at speed. The Boy Scout discipline scales with AI: the agent can scan the file you are editing for improvement opportunities, apply them mechanically, and present them for review.


### The workflow


1. The human opens the file to fix a bug or add a feature.
2. The human asks the AI: "while you are in this file, identify three small Boy Scout improvements that align with what we are doing."
3. The AI proposes the improvements with rationale.
4. The human reviews and accepts the ones that fit (typically two of three; one is often overreach).
5. The AI applies them as separate commits within the PR.
6. The reviewer sees the substantive change and the Boy Scout improvements as distinct commits.


The cost to the human is minimal; the cost to the codebase is negative (it gets cleaner); the cost to the reviewer is small (the improvements are visible per commit and easy to evaluate).


### The CLAUDE.md discipline


A CLAUDE.md entry that captures the Boy Scout norm:


```
## Boy Scout improvements

When working on a file, identify small adjacent improvements:
- Renaming misleading variables.
- Deleting dead conditionals.
- Extracting small helpers.
- Updating stale comments.
- Deleting stale TODOs.

Apply these as separate commits within the PR. Do not include
improvements unrelated to the substantive change; those belong
in separate PRs.
```


The instruction sets the norm; the AI follows it; the team's Boy Scout rate increases without each engineer remembering to apply the discipline.


## 20.3 The Strangler Fig pattern


The Strangler Fig pattern, named by Martin Fowler in 2004, is the technique of migrating from one system to another by gradually replacing the old with the new, in place, while both coexist.


### Definition: Strangler Fig


The Strangler Fig pattern migrates a system by growing the new system around the old, redirecting functionality piece by piece from old to new, until the old is fully replaced and can be removed. The transition is incremental; both systems coexist during the migration; the migration completes when no functionality remains in the old system.


In plain language: do not rewrite; gradually replace, one piece at a time, with the old as the safety net throughout.


### The mechanics


The Strangler Fig has three phases per piece of functionality:


1. **New implementation alongside old**: the new code is written; the old code remains active. Requests still go to the old.
2. **Redirection**: requests for the migrated functionality go to the new code; the old code is no longer the active path but remains as a fallback.
3. **Deletion**: after the new code has been stable for some period (weeks or months), the old code is deleted.


Repeat for each piece of functionality until the old system is empty. Then delete the empty shell.


### A worked example


Trellis migrating a legacy reporting service to a modern one:


```
Initial state:
  All reports served by LegacyReportingService.

Phase 1 (Month 1-2):
  ModernReportingService is built. Two reports (Customer Activity and
  Revenue Summary) are implemented in it. The Modern service is deployed
  but no traffic routes to it yet.

Phase 2 (Month 3):
  Traffic for Customer Activity and Revenue Summary is routed to Modern.
  All other reports still served by Legacy.

Phase 3 (Month 4-6):
  Additional reports migrated to Modern, one at a time, with monitoring
  between each.

Phase 4 (Month 7):
  All reports served by Modern. Legacy code path is dead.

Phase 5 (Month 8):
  Legacy code is deleted. The migration is complete.
```


At each phase, the old system is the safety net. If the new system has bugs, the team rolls back to the old. Only after the new is proven over weeks of production does the old get deleted.


### How Strangler Fig differs from a big rewrite


A big rewrite (Chapter 21) builds a complete new system, then switches over in one event. The risks: the new system is unproven at switchover; the old is irretrievable after switchover; the project commits to months or years of no shipping.


Strangler Fig is the opposite: each piece is small (one report's worth of work); the old is irretrievable only after each piece's stability is proven; the project ships continuously throughout the migration.


The cost of Strangler Fig is the *coexistence overhead*: for the duration of the migration, both systems exist and must be maintained. The cost is real but bounded; the alternative (big rewrite) has different and usually larger risks.


## 20.4 Branch by Abstraction


Branch by Abstraction is an alternative migration pattern by Paul Hammant. The difference from Strangler Fig is the placement of the abstraction.


### Definition: Branch by Abstraction


Branch by Abstraction introduces an abstraction layer between the application and the implementation it depends on; the old implementation satisfies the abstraction; the new implementation is built behind the same abstraction; traffic is gradually routed to the new implementation; when complete, the old implementation is deleted (the abstraction itself may also be removed).


In plain language: extract an interface; the old code implements it; build the new code behind the same interface; swap implementations one piece at a time.


### Branch by Abstraction versus Strangler Fig


The two patterns have similar shapes but different emphases:


- **Strangler Fig**: routes *requests* between old and new. The decision happens at the request boundary.
- **Branch by Abstraction**: routes *operations* between old and new implementations. The decision happens at the abstraction boundary inside the system.


For a stateless service (like a reporting API), Strangler Fig is natural: route at the HTTP layer. For a stateful component (like a database access layer), Branch by Abstraction is natural: route at the interface inside the application.


The two patterns can combine. A migration might use Branch by Abstraction for the database layer (the application calls `IDataAccess`; old and new implement it) and Strangler Fig for the HTTP layer (some endpoints route to the new, some to the old).


### A worked example: Aki migrates Helix from Diesel to Drizzle


Helix originally used Diesel (Rust ORM) for database access. In 2024, the team decided to migrate to a TypeScript service using Drizzle. Branch by Abstraction was the right pattern:


1. The Rust service exposed a typed interface for database operations (the existing Diesel calls).
2. The new TypeScript service implemented the same interface using Drizzle.
3. The Rust service's database calls were routed through a gateway that could dispatch to either the local Diesel implementation or the remote TypeScript service.
4. One operation at a time, the gateway was reconfigured to route to the new service. Each migration was a small flag flip.
5. After all operations were migrated, the Rust service's Diesel code was deleted; the gateway became a simple HTTP client to the new service.


Total migration time: about four months. The risk profile: each operation's migration was independent; problems with one did not affect others; rollback was a flag flip.


## 20.5 When to refactor opportunistically versus when to schedule


A team has two modes for paying down debt:


- **Opportunistic**: the Boy Scout Rule applied per PR. Small improvements bundled with substantive work. No dedicated time.
- **Scheduled**: a planned refactor (Chapter 11 size) with allocated team time. Strangler Fig or Branch by Abstraction may be the vehicle.


Both modes have their place. The discipline is to know which fits the situation.


### When opportunistic is enough


- The debt is distributed across many files; no single hotspot dominates.
- The codebase is small enough that opportunistic improvements compound visibly.
- The team's PR throughput is high; small improvements add up fast.
- The metrics (Chapter 19) are stable or improving.


### When scheduled is necessary


- The debt is concentrated in one or two large subsystems; opportunistic improvements would not converge.
- The codebase has a structural problem (architectural debt; Chapter 14) that requires coordinated change.
- The metrics are degrading and the team's capacity is being consumed.
- A specific upcoming change requires the debt to be addressed first.


### The mixed mode


Most teams operate in a mixed mode: opportunistic improvements continuously, scheduled refactors for the larger items. The mix's exact balance depends on the team's situation; the discipline is to use both rather than defaulting to one.


Asher's pattern at Trellis (Chapter 19) is mixed: continuous Boy Scout via the team's PRs, one scheduled refactor per quarter led by Asher or another staff engineer. The continuous work keeps the codebase from rotting; the scheduled work addresses the concentrated debt.


## 20.6 Common pitfalls


A small inventory of patterns to avoid:


### The Boy Scout Rule as scope creep


A PR that arrived to fix a three-line bug and contains 300 lines of refactoring is not Boy Scout; it is scope creep. The improvements should be *small* and *aligned* with the substantive change. Anything else belongs in separate PRs.


### The "while we are here" refactor


An engineer touches a function and decides to refactor it from scratch. The result: a PR that mixes a small fix with a large refactor, neither well-scoped. The reviewer cannot evaluate the changes independently; the bug fix is delayed by the refactor's review; the refactor is rushed by the bug fix's urgency. Split.


### The neverending Strangler Fig


A Strangler Fig migration that started in 2023 and is still partial in 2026 is a problem: the team is permanently maintaining two systems, the migration's promised payoff is deferred forever. The discipline is to *commit* to the migration's completion within a planned timeline; if the team cannot commit, do not start.


### The abstraction without a second implementation


Branch by Abstraction with one implementation is just an extra layer of indirection. The pattern justifies itself when the second implementation exists; until then, the abstraction is pattern-tax (Chapter 13). The discipline is to introduce the abstraction *as part of* the migration, not in anticipation of a hypothetical second case.


### The migration that destabilizes the existing system


A poorly-executed migration touches the old system in ways that break it. The team is now fighting fires in the old system while building the new; the migration's cost is much higher than planned. The mitigation: the migration should *minimize* changes to the old system; the new system grows alongside, not by modifying the old.


### Common Misconception (revisited)


A common misconception is "the team should pay down debt aggressively whenever possible." The mistake is treating debt remediation as universally good. Refactoring rarely-touched code has poor return; over-investing in debt-cleanup at the expense of features hurts the business; the right *amount* of debt-work is what matches the actual cost of the debt. A team paying back deliberate-prudent debt that is not actually consuming capacity is wasting effort; a team that ignores genuinely costly debt is letting it compound.


The discipline is *calibrated effort*: measure (Chapter 19), prioritize, execute appropriately. The team that calibrates ships features and manages debt simultaneously; the team that does not calibrate either over- or under-invests.


## 20.7 The AI-Layer: agent-assisted incremental migration


AI agents are highly useful for the mechanical work of Strangler Fig and Branch by Abstraction migrations.


### What AI does well


- **Implement the new path against the old as spec**: the agent reads the old implementation, the tests, and the interface; produces a new implementation that satisfies them.
- **Apply renames and moves consistently across many files**: a migration that touches dozens of call sites is mechanical work the agent handles in minutes.
- **Generate shadow-comparison code**: per Chapter 11, the comparison logic between old and new is itself code; the agent can generate it from the interface.
- **Update CLAUDE.md as the migration progresses**: documenting which subsystems have moved to the new path is the kind of work the agent maintains.


### What AI does not do well


- **Decide which piece to migrate next**: prioritization is human work; the agent can analyze but the decision is judgment.
- **Investigate shadow mismatches**: when the comparison reveals differences between old and new, the human investigates whether the difference is a bug or a benign formatting variation.
- **Decide when to delete the old**: after the new is stable, the human decides when to delete the old. The agent can do the mechanical deletion; the decision is human.
- **Maintain two implementations under behavioral drift**: if the old system gets bug fixes during the migration, the agent does not automatically mirror them into the new system; the human catches the drift in review.


### The combined workflow


A 2026 Strangler Fig migration with AI:


1. Human plans the migration's pieces and order.
2. For each piece:
- **Week 1**: Aki opens four PRs (substantive feature work). Each includes 2-3 Boy Scout improvements aligned with the work.
- **Week 2**: One PR's review surfaces a discussion about a generic name in adjacent code. Aki opens a small renaming PR to address the naming; the discussion is closed.
- **Week 3**: Aki notices the metrics for the `ingest` module are degrading. She runs the debt classification analysis (Chapter 19); identifies inadvertent-prudent debt accumulating from the team's recent learning. Plans a small refactor for the next sprint.
- **Week 4**: The refactor lands (Chapter 9 style, applied to several files in the `ingest` module). The metrics improve over the following weeks.


No big refactor sprint; no debt-cleanup event; just continuous incremental improvement bundled with the substantive work. The codebase improves; features continue to ship; the team's capacity is preserved.


This is the discipline at scale. A team where every engineer practices it produces a codebase that ages well; a team where no one practices it produces a codebase that rots.


## 20.9 Exercises


### Concept Check


**Q1.** Two engineers are working on the same bug-fix PR (a 3-line fix to a date-parsing function). They both interpret "Boy Scout Rule" differently and propose adding adjacent improvements:


**Engineer A's PR**: the 3-line bug fix, plus a renamed variable in the same function (was `d`, now `parsed_date`), a deleted stale `// TODO 2022` comment in the same file, and an extracted helper from a 25-line block. Three commits, ~30 lines beyond the fix.


**Engineer B's PR**: the 3-line bug fix, plus a refactor of the entire date-parsing module (split into three files), plus renaming an unrelated function in another file, plus 14 new tests for unrelated functions, plus updating the README. Twelve commits, ~600 lines beyond the fix.


Which one is doing Boy Scout Rule correctly? What is the *diagnostic* the reviewer should apply to decide on similar future PRs?


Hint
Size and alignment, both. The diagnostic: would the improvement need its own description in the PR summary?


**Answer:**


**Engineer A is doing it right.** Three improvements, each small (a few minutes of work each), each *aligned* with the substantive change (touching the same function or file). The reviewer can evaluate the bug fix without being distracted; the improvements compound across PRs without slowing this one.


**Engineer B is committing scope creep**, not Boy Scout. Six hundred lines of "while I'm here" work in a bug-fix PR has three problems:


1. The reviewer cannot evaluate the bug fix without first evaluating the 600 lines of refactor. Review time inflates 10×.
2. The refactor itself deserves its own review, its own PR description, its own ADR if structural. Burying it inside a bug fix means none of those happen.
3. If the refactor introduces a regression, reverting "the bug fix PR" reverts both. The atomic-commit principle (Chapter 3) breaks down because the PR is no longer about one conceptual change.


**The diagnostic to apply** (the line between Boy Scout and scope creep): *would the improvement need its own description in the PR summary?* If yes, it is too big for Boy Scout — open a separate PR. If no (the rename, the dead comment, the small helper), it belongs in this PR.


A second diagnostic: a Boy Scout improvement is *aligned* with the substantive change (same function, same file, same conceptual area). An improvement in an unrelated file or unrelated function is scope creep by definition; bundle it elsewhere.


**The reviewer's correct response** to Engineer B's PR: "Please split this. Land the 3-line bug fix as PR 1 (today); open PR 2 for the date-parsing refactor (this week, with its own description); open PR 3 for the unrelated rename and tests (whenever)." Engineer B may resist (it feels like "extra work"); the discipline is to insist. The team's review capacity is the bottleneck (Chapter 15); splitting preserves that capacity.


**Q2.** Compare the Strangler Fig pattern with the big rewrite alternative. What makes Strangler Fig the safer choice?


Hint
The risk profile of each.


**Answer:** Strangler Fig migrates piece by piece; the old system remains as the safety net throughout; the team ships features continuously during the migration; each piece is reversible. The big rewrite builds a complete new system, then switches over in one event; the new system is unproven at switchover; the project commits to a long period of no shipping; the old is irretrievable after switchover.


Strangler Fig's safety comes from: (a) the small step size (each piece is bounded), (b) the safety net (the old works if the new breaks), (c) the continuous shipping (the team gets feedback throughout), (d) the reversibility (each step can be rolled back).


The big rewrite's risk comes from the opposites: large step, no safety net, no shipping, one-shot. Joel Spolsky's "Things You Should Never Do, Part I" essay (Chapter 21) names this as the canonical failure mode of software engineering. Most big rewrites take much longer than estimated and end either in abandonment or in a hybrid worse than either original.


**Q3.** Three migration scenarios. For each, decide whether Strangler Fig or Branch by Abstraction is the right pattern. Briefly justify.


(a) Your team's monolith exposes a `/api/v1/reports/*` HTTP API to external customers. You are building a new reporting service from scratch with a cleaner API. Customers cannot be asked to migrate URLs immediately; the old API must continue working for at least 12 months.


(b) Your internal authentication module currently uses bcrypt for password hashing. The security team wants to migrate to Argon2id, but the application code that calls `auth.verify_password(...)` should not change. The migration must handle existing users (bcrypt hashes in the database) and new users (Argon2id hashes going forward).


(c) Your team is replacing the existing in-process job queue (custom Python code) with a hosted queue service (e.g., Amazon SQS). Application code that publishes jobs should keep its existing API; consumers may change.


Hint
Strangler Fig: route requests at the *external boundary*. Branch by Abstraction: route operations at an *internal interface*.


**Answer:**


(a) **Strangler Fig.** The migration is at an *external boundary* (HTTP API consumed by customers). Each `/api/v1/reports/&#x3C;name>` endpoint migrates independently: the old monolith continues to serve traffic for endpoints not yet migrated; the new reporting service serves the migrated ones; an HTTP gateway (or DNS routing) dispatches per-endpoint. After 12 months when all endpoints are migrated and customers have moved, the monolith's reporting code is deleted.


(b) **Branch by Abstraction.** The migration is at an *internal interface* (`auth.verify_password`). The application code that calls this function should not change; only the implementation behind it does. Define a `PasswordHasher` protocol; the bcrypt impl handles legacy hashes; the Argon2id impl handles new ones; the orchestration logic ("which hasher for this user's stored hash format?") sits behind the protocol. The application calls `auth.verify_password` the same way before, during, and after the migration.


(c) **Branch by Abstraction** (with a small Strangler Fig component). The publishing side is internal — application code that calls `queue.publish(job)` should not change; that is Branch by Abstraction. The *consumer* side may be external (separate processes), which makes the consumer-side migration look more like Strangler Fig (each consumer migrated independently). Both patterns combine: BBA inside the publisher; Strangler Fig at the consumer-process boundary.


**The general rule**: ask *where the migration's decision point is*. External HTTP boundary, message-queue boundary, anything that crosses a network or process? Strangler Fig — route requests. Internal interface within one application? Branch by Abstraction — route operations behind the interface. The two patterns can combine in larger migrations; do not feel obligated to pick exactly one if the migration crosses multiple boundary types.


**Q4.** When is opportunistic refactoring (Boy Scout) sufficient, and when must the team schedule a dedicated refactor?


Hint
§20.5's signals.


**Answer:** Opportunistic is sufficient when:


- Debt is distributed across many files; no hotspot.
- PR throughput is high enough that small improvements compound.
- Metrics are stable or improving.


Scheduled is necessary when:


- Debt is concentrated in one or two large subsystems.
- The codebase has structural debt requiring coordinated change.
- Metrics are degrading.
- An upcoming change requires the debt to be addressed first.


Most teams operate in a mixed mode: continuous Boy Scout, one or two scheduled refactors per quarter for the larger items. The mix's balance depends on the team's situation; the discipline is to use both.


### Application Problems


**Q5.** Audit your last 10 PRs. Identify which contained Boy Scout improvements and which did not. For the ones that did not, would there have been an opportunity? Track this for a month and try to increase the rate.


Hint
The improvement rate is the metric.


**Answer:** This is an open exercise. Common findings: 30-50% of PRs contain Boy Scout improvements unprompted; another 20-30% had clear opportunities that the engineer missed. The deliberate practice over a month often raises the rate to 70-80%.


The improvements often align with what the engineer is reading anyway: while reading a file, they notice the misleading name or the dead branch. The investment is minimal; the cumulative effect is substantial.


**Q6.** Plan a small Strangler Fig migration for a module in your codebase that is due for replacement. Identify the pieces to migrate; sequence them; estimate the timeline. What is the smallest first piece?


Hint
The first piece sets the pattern; pick something small with clear interface.


**Answer:** This is an open exercise. A reasonable plan:


- The smallest first piece is usually a stateless operation with few callers (a single endpoint, a single utility function).
- Migrate that piece end-to-end first; verify the migration pattern works for the team; resolve any infrastructure issues (flag service, comparison logic).
- Subsequent pieces follow the pattern; each is similar in shape.
- The timeline depends on the team's capacity; a 10-piece migration might be one piece per sprint, so 10 sprints (5 months) at a moderate pace.


The first-piece selection matters because it tests the team's infrastructure. A small, isolated piece succeeds quickly; a complex piece can stall the whole migration on infrastructure issues.


**Q7.** Use an AI agent to apply Boy Scout improvements to a file you are editing. Have the agent identify three improvements; evaluate which are appropriate; commit them as separate commits. Report how the workflow went.


Hint
The CLAUDE.md instruction in §20.2 is the lever.


**Answer:** This is an open exercise. Common findings:


- The agent identifies three improvements with reasonable rationale.
- One or two are clearly good; you accept.
- One is overreach (the agent proposes refactoring an adjacent function that does not need it); you decline.
- The accepted improvements land as separate commits within the PR.
- Total time investment: a few minutes; cumulative codebase improvement over a quarter is significant.


The lesson: AI is a multiplier on Boy Scout discipline. The engineer who uses it well produces a measurably cleaner codebase than the engineer who does not.


### Think Deeper


**Q8.** Argue: "The Boy Scout Rule scales to large codebases because the improvements compound; the alternative (scheduled refactors only) does not scale because the codebase grows faster than scheduled time."


**Discussion:** For: a codebase touched by many engineers across many PRs accumulates improvements faster than any scheduled refactor can. The compound effect is enormous: 1000 PRs per month, each with two small improvements, produces 2000 improvements per month, far more than a scheduled refactor's output. Boy Scout is *parallel*; scheduled refactor is *serial*.


The opposite framing (only scheduled refactors): an engineer who never improves while passing through accumulates no cleanup; the scheduled refactor must address everything; the scheduled refactor's scope is overwhelming and never completes. The team either accepts the rot or commits to an unrealistic refactor.


The synthesis: both are needed. Boy Scout handles the distributed improvements; scheduled refactors handle the concentrated and structural ones. Either alone is insufficient; together, they keep the codebase clean at scale.


The 2026 angle: AI makes Boy Scout cheaper and more effective; the discipline scales further than it did in 2016. Teams that adopt AI-assisted Boy Scout pull ahead in codebase quality.


**Q9.** Map the relationship between this chapter's patterns (Boy Scout, Strangler Fig, Branch by Abstraction) and Chapter 19's debt categories. Which patterns address which kinds of debt?


**Discussion:**


- **Boy Scout** addresses *distributed inadvertent-prudent debt*. The team has learned; the codebase incorporates the learning incrementally. Each small improvement reflects current understanding.
- **Boy Scout** also addresses *unreviewed-plausibility debt*: the engineer reading the code as part of touching it deepens their understanding; the code becomes less unreviewed.
- **Strangler Fig** addresses *concentrated inadvertent-prudent debt*: a subsystem the team would design differently today is migrated to the new shape, piece by piece. The migration is the structured version of Boy Scout at module scale.
- **Strangler Fig** also addresses *deliberate-prudent debt that has matured*: the original trade-off was right; it is no longer right; the migration replaces the trade-off with the current best understanding.
- **Branch by Abstraction** addresses the same debt as Strangler Fig but is appropriate for internal components rather than external boundaries.
- **None of these patterns directly address *deliberate-reckless* or *inadvertent-reckless* debt**: those are team-culture and training issues, addressed by the disciplines from earlier chapters (review, mentoring, documentation).


The general pattern: structural debt is addressed by structural patterns (Strangler Fig, Branch by Abstraction). Distributed debt is addressed by distributed practice (Boy Scout). Behavioral debt is addressed by behavioral change (review discipline, training). Treating all debt as the same kind leads to wrong responses; matching the pattern to the debt category produces results.


## Chapter Summary


The Boy Scout Rule (§20.1) is the discipline of small continuous improvement on every PR. Improvements are bounded and aligned; scope creep is the failure mode. The discipline accumulates across hundreds of PRs and produces gradual codebase improvement without dedicated refactor sprints.


Boy Scout with AI (§20.2) scales the discipline: the agent identifies and applies small improvements at speed; the human reviews and accepts. The CLAUDE.md anchors the convention.


The Strangler Fig pattern (§20.3) migrates systems incrementally: new alongside old, gradual redirection, deletion when stable. The pattern is the safer alternative to the big rewrite; the cost is the coexistence overhead during the migration.


Branch by Abstraction (§20.4) is the internal-component variant: route through an abstraction layer that has old and new implementations behind it. Suitable for stateful components inside an application; Strangler Fig is suitable for external service boundaries; the two patterns can combine.


When to opportunistic versus scheduled (§20.5): opportunistic for distributed debt; scheduled for concentrated and structural debt. Most teams operate in a mixed mode.


Common pitfalls (§20.6): Boy Scout as scope creep; the neverending migration; the unjustified abstraction; the destabilizing migration. Each has a discipline that prevents it.


The AI-Layer (§20.7) accelerates the mechanical work of all three patterns; the human's role is concentrated in planning, decision, and review.


Chapter 21 closes Part VIII with the migration alternative the chapter has avoided: the big rewrite. The chapter examines when (rarely) it works, when (mostly) it fails, and why the Strangler Fig is the better default. With Chapters 19, 20, and 21 in place, the debt-management discipline is complete.


### Three Takeaways


1. **Apply the Boy Scout Rule on your next PR.** Identify one small adjacent improvement (rename, dead-branch removal, extracted helper, stale TODO cleanup); commit it separately within the PR. Three Boy Scout improvements per PR, across hundreds of PRs, compounds without ever scheduling a "refactor sprint."
2. **For the next migration your team considers, draft the Strangler Fig version on paper *before* the rewrite version.** Identify the pieces, sequence them, name the first piece. If the Strangler Fig is feasible, it is almost always the right call; only if it is infeasible does the rewrite earn consideration.
3. **Commit to a deletion deadline before starting the migration.** "All functions migrated by Q4; old code deleted in Q1 next year." Open-ended migrations become permanent dual-system tax; deadlines are the only discipline that prevents this.

© Socratopia — socratopia.app← PreviousTechnical Debt — A Real Concept, Not a SloganNext →Migrations and the Big Rewrite Question (and Why It Usually Fails)•*Three concrete moves: apply the Boy Scout Rule on your next PR, draft the Strangler Fig version on paper before any rewrite, and commit to a deletion deadline before starting the migration. Want to pick one to try?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21: Migrations and the Big Rewrite Question (and Why It Usually Fails)


In 2002, Joel Spolsky wrote an essay titled "Things You Should Never Do, Part I" arguing that big rewrites of working software are almost always a mistake. The essay's primary example was Netscape, which spent 1998-2000 rewriting its browser from scratch and effectively lost the browser market to Internet Explorer during the rewrite. Spolsky's claim was strong: rewriting working software discards the most valuable thing in the codebase, which is the *bug fixes accumulated over years*. Even ugly code embodies lessons learned the hard way; throwing it away to start fresh loses those lessons.


The essay has been re-read and re-debated for two decades. Many engineers have shared the "rewrite failed" experience: spending months or years rebuilding a system, accumulating new bugs the original system had already fixed, and either abandoning the rewrite or shipping a worse version of the original.


A smaller number of engineers have shared the "rewrite succeeded" experience: the rare cases where the rewrite was the right call and produced a system meaningfully better than the original. Netflix's migration from Oracle to Cassandra in 2010-2012 is one. Apple's silicon migration is another. These cases share specific properties; identifying them is part of the discipline.


This chapter is about that question: when does the big rewrite work, when does it fail, and why is Strangler Fig the safer default. With Chapters 19 (understanding debt) and 20 (incremental patterns) in place, this chapter completes Part VIII.


## 21.1 The Spolsky argument


Spolsky's argument has three main parts:


### Part 1: Code embodies bug fixes


A codebase that has been in production for years has been hit by many bugs. Each bug was found, debugged, and fixed; the fix is now in the code. The fix is often invisible (a special case, a defensive check, a careful ordering) but load-bearing (without it, the bug returns).


A rewrite starts from the *concept* of what the system should do, not from the *accumulated learning* of how it was actually used. The rewrite produces a codebase that is conceptually clean but has not been hit by the bugs the original had. The bugs will be hit, one by one, in the new codebase; each will be debugged from scratch; the cumulative debugging cost is significant.


### Part 2: The rewrite consumes the team's capacity


A rewrite that takes 18 months is 18 months of no shipping. The product does not get new features; competitors continue to ship; users either wait or migrate to alternatives. The opportunity cost is real.


In Spolsky's Netscape example, the rewrite consumed 1998-2000 while Internet Explorer continued to ship. The result was IE's dominance for nearly a decade. The rewrite's technical merits did not matter because the market had moved by the time the rewrite shipped.


### Part 3: The rewrite is usually overconfident


Engineers proposing rewrites often underestimate the original system's complexity. The original has been touched by many engineers, contains many edge cases, and reflects many decisions whose context is not obvious. The rewrite team plans for the *visible* complexity (the features the system has, the API surface) and is surprised by the *invisible* complexity (the edge cases, the historical decisions).


The result is the canonical "we are 90% done; the last 10% will take 90% of the time" pattern. The visible work was completed on schedule; the invisible work consumed the remaining time, multiplied by some unpredictable factor.


## 21.2 When the rewrite was right


Spolsky's argument is strong but not universal. A small number of rewrites have succeeded. Their common properties:


### The rewrite was driven by a structural impossibility


The original system's architecture fundamentally could not accommodate a required new behavior. The rewrite was not a preference for cleaner code; it was a necessity for new functionality.


Netflix's Oracle-to-Cassandra migration was driven by the fundamental incompatibility of Oracle's licensing and scaling characteristics with Netflix's growth trajectory. The migration was not optional; the rewrite was the only path forward.


### The team had explicit, sustained organizational commitment


The rewrite was approved at the executive level; the timeline was multi-year; the team was protected from feature-work demands during the rewrite; the risk was acknowledged and accepted.


Apple's silicon migration in 2020-2022 had this property: the company committed to the migration, accepted that some products would have transition costs, and protected the engineering team to complete the work. The migration shipped because the organization was aligned.


### The new system was provably better in concrete ways


The rewrite was justified by specific, measurable improvements: cost reduction, scale, performance, regulatory compliance. The improvements were not aesthetic; they were quantifiable.


Cassandra versus Oracle for Netflix: significantly lower per-query cost, better horizontal scaling, no vendor lock-in. The improvements were quantifiable; the team could project the payback period; the executive sponsor could approve based on numbers.


### The rewrite was done by the same team


The team that wrote the new system was largely the same as the team that maintained the old. They knew the old system's edge cases; they had been on call for its bugs; they could anticipate the invisible complexity that the rewrite would expose.


Twitter's 2011 transition from Ruby on Rails to Scala for the core timeline service was led by engineers who had maintained the Ruby system; their knowledge of its quirks informed the Scala design. The transition succeeded; subsequent transitions led by less-knowledgeable teams have not been as successful.


## 21.3 When the rewrite usually fails


Many more rewrites have failed. Their common properties (often inverse to §21.2):


### The rewrite was driven by aesthetic dissatisfaction


The original system was "messy" or "old" or "not how we would write it today." The rewrite was proposed to clean up; the cleanup was the goal, not the means.


Aesthetic rewrites usually fail because the original's "mess" turns out to encode learnings the rewrite re-derives. The rewrite team is repeatedly surprised; the timeline slips; the rewrite never ships.


### The team had limited or unsustained commitment


The rewrite was approved tentatively; the team also had feature commitments; the timeline was assumed to be shorter than realistic. When the rewrite ran into difficulty, the team's capacity was divided between rewrite and features; both suffered.


The 1998-2000 Netscape rewrite had this pattern in part: the team was not fully insulated from competitive pressure; the rewrite slowed as feature pressure mounted.


### The "improvements" were vague


The rewrite was justified by general improvements (better performance, easier maintenance, modern stack) without specific, measurable targets. When the rewrite shipped, the improvements were marginal at best; the team's investment did not pay back.


### The new system was built by a different team


A new team built the rewrite; the original team maintained the old. The new team did not know the old system's edge cases; the rewrite was repeatedly surprised by them; the timeline slipped.


This is the most common failure mode in 2026. A startup hires a "rewrite team" specifically to replace a legacy system; the rewrite team is unfamiliar with the legacy; the rewrite takes 3× the planned time and produces a system that has bugs the original had already fixed.


## 21.4 The Strangler Fig as the alternative


For most cases where a rewrite is being considered, the Strangler Fig pattern (Chapter 20) is the safer alternative. The mapping:


- **Concern**: the original system has accumulated bug fixes that a rewrite would lose.


- **Strangler Fig response**: the original system remains active during the migration; each piece is migrated only when the new piece is proven; the bug fixes are not lost because the original is the safety net throughout.


- **Concern**: the rewrite consumes 18 months of no shipping.


- **Strangler Fig response**: the migration ships continuously; each piece's migration is a small, shippable change.


- **Concern**: the rewrite is overconfident about complexity.


- **Strangler Fig response**: each piece is small enough to estimate accurately; the team's accuracy improves as they migrate; misestimates affect one piece, not the whole.


The Strangler Fig substitutes incremental risk for catastrophic risk. The total cost of the migration may be similar; the variance is much lower. For most teams in most situations, the lower variance is worth the (marginal) higher mean cost.


## 21.5 The conditions for considering a rewrite


If you are tempted to propose a rewrite, the disciplined checklist:


1. **Is a Strangler Fig migration feasible?** If yes, prefer it. The threshold for "feasible" is low: even messy legacy systems are usually amenable to Strangler Fig if you are willing to design the abstraction layer.
2. **Is the motivation a structural impossibility?** If the new requirement cannot be implemented in the old system at any reasonable cost, rewrite is justified. If the motivation is aesthetic, it is not.
3. **Does the organization have sustained commitment?** A multi-year rewrite needs executive sponsorship; without it, the rewrite will be undermined by feature pressure.
4. **Is the improvement measurable and substantial?** "Cleaner code" is not a justification; "30% lower hosting cost" or "5× throughput" is.
5. **Is the rewrite team the same team that maintains the legacy?** If yes, they bring the knowledge. If no, plan for the rewrite team's discovery cost of the legacy's complexity.


If all five answers favor rewrite, the rewrite is defensible. If any one does not, reconsider.


This book takes a stronger position than "reconsider": **if any one of the five does not hold, do not rewrite.** The failed rewrites in §21.3 each violated one or two criteria, not all five; the threshold of "all five must hold" is what would have caught them. Teams that allow "we have four out of five" through the door usually discover during execution that the missing one was the load-bearing one. Five-of-five is not over-restrictive; it is the historical bar that distinguishes the rewrites that shipped from the rewrites that did not. Hold the bar.


### Common Misconception


A common misconception is "the codebase is so bad that rewrite is the only option." The mistake is treating "bad" as a property of the code rather than the team's relationship to it. A codebase that no one understands is bad *for this team*; the same codebase might be fine for engineers who knew it. The fix is often training or hiring, not rewriting. Spolsky's "things you should never do" is partly about resisting the impulse to fix a team-knowledge problem with a code rewrite.


A second common misconception is "the new technology is so much better that we must rewrite to use it." The mistake is overvaluing the new technology and undervaluing the old code's accumulated learnings. New technology is rarely as transformative as it appears; old code is rarely as bad. A modest gradient of improvement does not justify a multi-year rewrite.


## 21.6 The migration-via-Strangler-Fig alternative in detail


When a rewrite is tempting but a Strangler Fig is feasible, the Strangler Fig version of the same migration:


### Step 1: identify the migration's pieces


Decompose the system into pieces that can be migrated independently. The pieces should be:


- **Bounded**: a piece is one specific functionality (one endpoint, one subsystem, one operation).
- **Independent**: pieces can be migrated in any order without dependencies.
- **Shippable**: each piece's migration produces a stable system.


For a system that is hard to decompose this way, the Strangler Fig is harder; the rewrite is more tempting. But "hard" is rarely "impossible"; the team's design work is to find the decomposition.


### Step 2: build the new path for one piece


Implement the new system for the first piece. Use the old as a specification (the new should behave equivalently). Add comparison logic (per Chapter 11) to verify equivalence.


### Step 3: migrate traffic to the new path


For the first piece, route traffic to the new path. Monitor for differences. Roll back if necessary.


### Step 4: iterate


For each remaining piece, repeat steps 2 and 3. Each piece is a complete migration cycle.


### Step 5: delete the old


After all pieces are migrated and stable, delete the old system.


The total work is comparable to a rewrite; the risk profile is dramatically lower. Each piece's risk is bounded; the whole migration's risk is the sum of bounded risks, not a single catastrophic risk.


## 21.7 A worked example: the Trellis billing decision


Trellis considered a rewrite of its billing subsystem in late 2024. The proposal: replace the legacy 2018-era code with a modern implementation, in a multi-month project.


Asher led the analysis. He applied the §21.5 checklist:


1. **Is Strangler Fig feasible?** Yes. The billing subsystem had clear boundaries (charge, refund, subscription change, webhook). Each could be migrated independently.
2. **Is the motivation structural?** Mostly aesthetic. The legacy code worked; it was unpleasant to work in but not blocking new features.
3. **Sustained commitment?** Unclear. Leadership was open but had not committed to protecting a multi-month rewrite from feature pressure.
4. **Measurable improvement?** Vague. The team expected "cleaner code"; no specific metrics.
5. **Same team?** Mostly. The proposed rewrite team was largely the same as the maintenance team.


The conclusion: Strangler Fig was feasible; the rewrite's motivation was aesthetic; commitment was uncertain; improvements were vague. The disciplined answer was the Strangler Fig version (which Chapter 11 described). The team adopted that approach.


The Strangler Fig migration took six months and shipped continuously. The legacy code was deleted at the end. The team's velocity in the billing subsystem improved significantly. A full rewrite would have taken longer, would have lost the legacy's accumulated bug fixes, and would have consumed the team's capacity during a competitive period.


The lesson: rewrite is rarely the right call. When it is tempting, the discipline is to apply the checklist; the answer is almost always Strangler Fig.


## 21.8 The AI-Layer: AI and migration scope


AI changes the migration calculation in specific ways.


### AI lowers the implementation cost of either approach


For both rewrite and Strangler Fig, AI accelerates the mechanical implementation. A rewrite's implementation cost is lower than it was in 2020; a Strangler Fig's per-piece implementation is also lower. The relative ratio is similar; both options are faster than before.


### AI does not lower the discovery cost of the legacy's complexity


The legacy's edge cases must still be discovered. AI can read the legacy code and produce a re-implementation, but it does not know which edge cases are load-bearing and which are vestigial. The human's investigation work (Chapter 2 reading discipline) remains.


### AI changes the verification cost


For both approaches, AI-assisted shadow comparison (per Chapter 11) makes verification more thorough. The team can compare old and new across millions of inputs; differences surface that would have been invisible in human-only verification. Both rewrite and Strangler Fig benefit; Strangler Fig benefits more because the verification per piece is more local.


### AI does not change the organizational calculus


Sustained commitment, measurable improvements, and team continuity remain the determining factors. AI is a tool; the team and the organization are the system. A rewrite that would have failed in 2020 due to organizational issues would still fail in 2026 with AI assistance; the technical work was not the bottleneck.


### The 2026 recommendation


For most migrations, Strangler Fig remains the safer choice. AI's speedup applies to both approaches; the Strangler Fig's risk profile is unchanged but its execution speed is faster. The rewrite's risk profile is also unchanged; the speedup does not compensate for the higher variance.


The rare cases where rewrite is justified (§21.2's properties) are largely independent of AI. Some teams will use AI to make a 24-month rewrite into an 18-month rewrite, but the rewrite's success probability is the same; the variance is the same. The disciplined choice is the same.


## 21.9 Exercises


### Concept Check


**Q1.** A team lead at your company sends this proposal in Slack: "The `inventory` module is 8 years old, the code is messy, and a new engineer joining the team takes a month to understand it. I propose we spend Q3 rewriting it in TypeScript. Modern stack, clean architecture, faster onboarding." You have read Spolsky's "Things You Should Never Do, Part I." Construct a one-paragraph reply that surfaces *each* of Spolsky's three concerns specifically against this proposal, and propose the next conversation the team should have.


Hint
Spolsky's three: (1) code embodies bug fixes, (2) rewrites consume capacity, (3) rewrites are usually overconfident. Each applies here.


**Answer:**


Suggested reply:


> "I think there's a real problem with new-engineer onboarding, but I want to push back on rewrite as the answer because of three patterns I have seen go wrong before. **First**, 8 years of inventory-module code includes 8 years of bug fixes; every special case for a customer SKU edge case, every workaround for a vendor quirk, every defensive check after the 2020 incident. A rewrite re-encounters all of those bugs in production from scratch; the 'cleaner' code we ship will re-discover them over months. **Second**, Q3 of rewrite is a quarter of no shipping in `inventory`, while competitors and customer requests keep coming. The opportunity cost is real, and our experience with prior rewrites (the 2023 auth-service rewrite stretched from 'one quarter' to two and shipped with regressions) suggests we may be over-confident about the timeline. **Third**, the onboarding-difficulty problem may actually be a *naming* and *documentation* problem more than a *code-shape* problem. Renaming 30 misleading classes (Chapter 18) and writing a few ADRs (Chapter 17) would also reduce onboarding time; for two engineer-weeks of work, not a quarter."
> "Next conversation: let's apply the §21.5 five-criteria checklist to the rewrite proposal honestly. If all five hold, I will support it; if any do not, I propose we evaluate the Strangler Fig alternative or the lighter naming/documentation intervention first."


The reply hits all three Spolsky concerns (bug fixes, capacity, overconfidence), references team-specific evidence (the 2023 auth rewrite), and proposes a constructive next step (apply the checklist) rather than just blocking. This is the disciplined response: not "no" but "let's verify the case before we commit."


**Q2.** Three rewrite proposals come up in industry discussion. For each, apply the §21.2 success-properties test (structural impossibility / sustained commitment / measurable improvement / same team continuity) and decide: is this case more likely to succeed or fail? What is the riskiest property in each?


(a) A 12-engineer startup proposes to rewrite their Ruby-on-Rails monolith into Go because "RoR doesn't scale and Go is the future." The CEO is excited; the existing team will lead it; the migration is estimated at 4 months. No specific scaling problem has hit them yet.


(b) Netflix in ~2010 announced they would migrate from Oracle databases to Cassandra over 18 months. The migration was driven by Oracle's licensing costs being projected to exceed Netflix's affordable infrastructure spend within 2 years; the same database team led the migration; executive commitment was explicit; specific metrics (cost per query, scaling characteristics) defined success.


(c) A 200-engineer enterprise SaaS company hires a new VP of Engineering who proposes rewriting their 6-year-old Java backend in Rust to "modernize the stack." A new team is hired to do the rewrite; the existing team continues to maintain the Java codebase during the migration; timeline is "as long as it takes."


Hint
Strong proposals have all four properties; weak ones miss one or more. Apple silicon and Netflix Oracle-to-Cassandra had all four; most failed rewrites had one or two.


**Answer:**


**(a) Likely to fail.** Only same-team holds. Structural impossibility (no, RoR scales fine for most companies; the rewrite is hype-driven), measurable improvement (no, "doesn't scale" is not a metric), and sustained commitment (weak, 12-engineer startup will let feature pressure interfere) all fail. Riskiest: *measurable improvement* — without a target the team will not know when they have succeeded.


**(b) Strong proposal, succeeded historically.** All four hold: Oracle licensing was structurally incompatible with Netflix's growth; cost-per-query and scaling were measurable; executive backing was explicit; the database team migrated their own work.


**(c) Likely to fail.** Three of four are weak. Structural impossibility (no, aesthetic); measurable improvement (vague); sustained commitment (split between rewrite team and maintenance team); same team (**no** — new team hired). The same-team violation is the most directly fatal: the new team does not know the Java codebase's edge cases and will discover them in production, late and expensively.


**The general lesson**: all four properties must hold (per §21.5). Most failed rewrites had two or three. The same-team property is the most commonly violated and the most directly fatal; if you have to bring in a "rewrite team" separate from the maintenance team, the rewrite has already started losing.


**Q3.** When is a rewrite a worse choice than a Strangler Fig migration that would accomplish the same goal?


Hint
Compare the risk profiles.


**Answer:** Almost always. The rewrite has higher variance: the project either succeeds spectacularly or fails catastrophically. The Strangler Fig has lower variance: each piece's risk is bounded; the team ships throughout; the legacy is the safety net.


For the rewrite to be justified, the Strangler Fig must be *infeasible*. The threshold for infeasibility is high: even messy legacy systems are usually amenable if the team is willing to design the abstraction.


The narrow cases where rewrite is right (§21.2) involve genuine structural impossibility (the legacy cannot be extended at all) or specific organizational support that makes the variance acceptable. Most cases that *feel* like they justify rewrite actually do not; the disciplined answer is Strangler Fig.


**Q4.** Why does the chapter argue that AI does not change the rewrite-vs-Strangler-Fig calculation?


Hint
§21.8's reasoning.


**Answer:** AI lowers the implementation cost of both approaches; the relative ratio is similar. AI does not lower the discovery cost of legacy complexity, the verification cost of large changes, or the organizational cost of multi-month projects. The factors that determine which approach succeeds are largely AI-independent.


A rewrite that would have failed in 2020 due to organizational issues (lack of commitment, aesthetic motivation, vague improvements) would still fail in 2026 with AI. The 2026-honest position is that AI accelerates execution but does not change the strategic choice; the discipline of preferring Strangler Fig is the same.


The single caveat: AI makes large-scale shadow comparison much cheaper, which helps both approaches but is more impactful for Strangler Fig (where the comparison is local) than for rewrite (where the comparison is end-to-end). This shifts the relative attractiveness slightly toward Strangler Fig, not toward rewrite.


### Application Problems


**Q5.** Apply the §21.5 checklist to a hypothetical rewrite proposal for a subsystem in your codebase. Score each question; based on the scores, recommend rewrite, Strangler Fig, or "do nothing."


Hint
The checklist is binary per question; the recommendation depends on the count.


**Answer:** This is an open exercise. A common pattern:


- Strangler Fig feasible? Usually yes.
- Structural motivation? Often no; the motivation is aesthetic or generic.
- Sustained commitment? Uncertain; rarely fully committed.
- Measurable improvement? Often vague.
- Same team? Often yes for small companies, no for larger ones.


The recommendation is usually Strangler Fig. If all five answers favor rewrite, rewrite is defensible; otherwise, Strangler Fig. The checklist's discipline is to slow down the "let's rewrite" impulse and force explicit answers.


**Q6.** Analyze a past rewrite (in your team's history or a public case) using the §21.2 and §21.3 frameworks. Did it succeed or fail? Which properties of the success or failure cases apply?


Hint
Public cases (Netscape, Twitter, etc.) have written analyses to reference.


**Answer:** This is an open exercise. A common pattern for public cases: most public rewrites that succeeded match §21.2's properties; most that failed match §21.3's. The retrospective analysis confirms the framework; the framework is itself confirmed by the retrospectives.


For team-internal rewrites: the analysis often reveals that the team's prior rewrites failed for the reasons §21.3 names; the team is better positioned to avoid those reasons in future migrations.


**Q7.** Plan a Strangler Fig migration for the same subsystem you considered in Q5. Identify the pieces; sequence them; estimate the timeline. Compare to what a rewrite of the same scope would entail.


Hint
The Strangler Fig should be shorter or comparable, with much lower variance.


**Answer:** This is an open exercise. A common pattern:


- The Strangler Fig timeline is comparable to the rewrite's optimistic estimate (e.g., both estimated 6 months).
- The Strangler Fig's actual timeline tracks the estimate closely (variance bounded per piece).
- The rewrite's actual timeline is often 1.5-3× the estimate (variance is the full project).
- The Strangler Fig ships continuously; the rewrite has no shipping until completion.


The lesson: the rewrite's *expected value* is similar to the Strangler Fig's; the rewrite's *variance* is much higher. For most teams, the lower variance is worth the marginal additional cost of the Strangler Fig.


### Think Deeper


**Q8.** Defend or refute Joel Spolsky's "Things You Should Never Do, Part I" position in 2026 light. Have AI assistants and modern tooling changed the calculation?


**Discussion:** For Spolsky's position: the fundamental arguments (code embodies bug fixes, rewrites consume capacity, rewrites are overconfident) are about code and organizations, not about tooling. AI does not change them. The rewrites that fail in 2026 fail for the same reasons rewrites failed in 2002.


Against: AI lowers the cost of re-implementation, which makes some rewrites feasible that were not in 2002. AI's shadow comparison capability lowers the verification risk. AI's code-generation speed compresses the rewrite's "no shipping" period. The calculation shifts marginally toward rewrites being more feasible.


The synthesis: Spolsky's argument was correct in 2002 and remains largely correct in 2026. AI shifts the calculation by maybe 10-20% in favor of rewrites; the rare cases where rewrites are right become slightly less rare. For the vast majority of cases, Strangler Fig remains the correct call. The discipline of preferring Strangler Fig is durable; the marginal cases where rewrite is justified are still narrow.


The 2026-honest position: Spolsky's essay remains required reading; AI does not make it obsolete; the temptation to rewrite is still mostly wrong; the discipline of preferring incremental migration is more important than ever as the volume of legacy code grows.


**Q9.** Trace the relationship between Chapters 19, 20, and 21. How do they together form a complete debt-management discipline?


**Discussion:**


- **Chapter 19** (debt as concept) provides the *vocabulary and measurement*: what debt is, how to classify it, how to quantify it. Without this, the team cannot talk about debt or measure its cost.
- **Chapter 20** (Boy Scout, Strangler Fig, Branch by Abstraction) provides the *incremental remediation patterns*: how to pay back debt without big disruptions. Most debt should be addressed this way.
- **Chapter 21** (the rewrite question) provides the *escape valve and its limits*: when (rarely) the incremental approach is wrong; the discipline for evaluating the rare cases.


Together: the team measures debt (Chapter 19), addresses it incrementally (Chapter 20), and reserves the rewrite option for the rare cases where the incremental approach is genuinely infeasible (Chapter 21).


The completion: a team with this full discipline keeps debt under control without overinvesting in cleanup. The codebase ages well; features ship continuously; the variance is bounded. The team that lacks any one of the three runs into trouble: without Chapter 19, they cannot prioritize; without Chapter 20, they cannot execute incrementally; without Chapter 21, they over-rewrite. With all three, the discipline is complete.


This is the durable craft of 2026 codebase stewardship. Part IX (Chapters 22-23) takes the next step: the AI-collaborative workflow itself and the working engineer's synthesis. With Part VIII in place, the codebase is sustainable; with Part IX, the engineer working in it is sustainable too.


## Chapter Summary


Spolsky's argument (§21.1) against rewrites: code embodies bug fixes; rewrites consume capacity; rewrites are usually overconfident. The argument survives 2026 scrutiny.


The successful rewrites (§21.2) share specific properties: structural impossibility motivation, sustained organizational commitment, measurable substantial improvement, same team continuity. Netflix Oracle-to-Cassandra and Apple silicon are canonical examples.


The failed rewrites (§21.3) share inverse properties: aesthetic motivation, limited commitment, vague improvements, different team. Netscape 1998-2000 is canonical.


The Strangler Fig (§21.4) is the safer alternative for most cases. It substitutes incremental risk for catastrophic risk; the variance is bounded; the team ships throughout.


The §21.5 checklist disciplines the rewrite-vs-Strangler decision: feasibility, motivation, commitment, measurability, team continuity. Five strong yeses justify rewrite; fewer favor Strangler Fig.


The Trellis billing example (§21.7) illustrates the discipline applied: rewrite was tempting but the checklist favored Strangler Fig; the team chose Strangler Fig; the migration succeeded.


The AI-Layer (§21.8): AI lowers implementation cost for both approaches but does not change the strategic calculation. The factors that determine success are largely AI-independent.


Chapter 22 opens Part IX (AI-Collaborative Workflow + Synthesis) with the 2026 AI workflow itself: agent mode, the spec-driven workflow, the prompting patterns that work, the CLAUDE.md / AGENTS.md convention, and the AI code-review tools. With Parts III-VIII covering the craft disciplines, Part IX integrates them with the AI collaborator who is now part of the team.


### Three Takeaways


1. **Apply the §21.5 five-criteria checklist the next time someone proposes a rewrite.** All five must hold; if any one is weak, the answer is Strangler Fig. The checklist is the historical bar that distinguishes the rewrites that shipped from the ones that did not.
2. **Re-read Spolsky's "Things You Should Never Do, Part I" essay every time you are tempted by a rewrite.** It is short. It is old. It is right more often than not. Twenty-three years after publication, the failure mode it described is still the dominant failure mode of proposed rewrites in 2026.
3. **When you do greenlight a rewrite, demand the same engineers who maintained the legacy lead it.** The other engineers in the room will discover the legacy's complexity *during* the rewrite; at the worst possible time. The team-continuity criterion is the most overlooked, and the one most likely to sink an otherwise-justified rewrite.

© Socratopia — socratopia.app← PreviousBoy Scout Rule, Strangler Fig, and the Decomposition StoryNext →Coding with AI — The 2026 Workflow•*Three sharp takeaways: run §21.5's five-criteria checklist against every rewrite proposal, re-read Spolsky each time you're tempted, and if you do greenlight one, demand the legacy maintainers lead it. Want to take a system you've been itching to rewrite and walk it through the checklist together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22: Coding with AI — The 2026 Workflow


In April 2026, Aki shipped a 1,200-line feature in one afternoon. The feature was a new pricing rule type for Helix's customers: a usage-based tier with rollover credits. Aki wrote no code herself; she did what she now did at the start of every non-trivial agent session: wrote the failing tests first, refused to open Claude Code until they were red. The habit had formed the hard way the previous autumn, when an agent had produced six hundred plausible-looking lines that passed her shallow tests and still managed to corrupt webhook state in staging; the recovery took two days and a Sunday. Eight tests this time. Only then did she open the agent in agent mode and let it work. Two hours later, the implementation passed all eight tests. Aki reviewed every commit (the agent had produced eleven), strengthened two tests with property-based variants, asked the agent to refactor one section that had drifted from the codebase's style, and merged.


The same feature in 2022 would have taken Aki a week of writing, reviewing, debugging, and iterating. The compression was not 5× because Aki was faster; she was actually slower at the coding-keyboard step. The compression was 5× because the agent did the coding-keyboard step, and Aki's time was concentrated in the parts that compound: writing the spec, reviewing the output, strengthening the tests.


This chapter is about that workflow: agent mode, the spec-driven workflow, the prompting patterns that work, the CLAUDE.md / AGENTS.md convention, the AI code-review tools, and the broader pattern of human-as-reviewer / agent-as-implementer. With Chapters 1-21 covering the craft disciplines, this chapter integrates them with the AI collaborator who has become part of the team.


## 22.1 Agent mode


The defining 2026 capability is *agent mode*: an AI tool that can read your codebase, run commands, write code, run tests, and iterate, all without per-step human approval.


### Definition: Agent Mode


Agent mode is an AI tool configuration where the agent operates autonomously across multiple steps: it can read files, modify files, execute shell commands, observe results, and decide the next action. The human sets the goal; the agent executes; the human reviews the results.


In plain language: the agent gets to drive for a while; the human watches and steers.


### Key agent-mode tools in 2026


- **Cursor agent**: integrated into the Cursor editor; specialized for refactoring, feature work, and codebase navigation.
- **Claude Code**: Anthropic's CLI-based agent; well-suited for terminal-driven workflows, complex multi-step tasks, and integration with existing toolchains.
- **Devin**: agentic in a more sandboxed environment; specialized for ticket-to-PR workflows where the agent does the full cycle.
- **v0**: Vercel's UI-focused agent; specialized for frontend work.


Each tool has different strengths. A team might use Cursor agent for IDE-bound work, Claude Code for terminal-bound work, Devin for autonomous ticket execution. The choice depends on the work shape.


> **A note on tool names**: this book names specific tools (here and elsewhere: Cursor, Claude Code, Devin, v0, Greptile, CodeRabbit, GitHub Copilot Review, LaunchDarkly, Statsig, Unleash, Flipt) because they are the ones working engineers actually use in 2026. By 2027–2028, this list will look dated: tools get renamed, acquired, retired; new ones appear. The *shape* of agent mode (autonomous multi-step execution under human direction) and the *shape* of an AI review tool (deep codebase indexing, per-line feedback, platform-integrated review) are durable. The specific names are not. When you read this book in 2028, mentally substitute whatever your team is using; the disciplines transfer.


### What agent mode does well


- **Mechanical multi-step work**: refactoring across many files, applying renames consistently, generating tests from specifications.
- **Self-verification**: running tests, observing failures, fixing the failures, iterating until tests pass.
- **Codebase navigation**: reading many files, understanding patterns, applying the team's conventions (when conventions are specified).
- **Pattern-based implementation**: implementing features that follow a known template the agent has seen.


### What agent mode does not do well


- **Novel architectural decisions**: the agent does not know your domain, your team's history, or your strategic constraints. The agent picks defaults; humans choose strategy.
- **Investigating non-deterministic bugs**: an agent given "this is flaky" tries the obvious approaches; the genuinely hard bugs require human investigation.
- **Negotiating trade-offs**: the agent does what the spec says; the human decides what the spec should be.
- **Maintaining institutional memory**: the agent forgets between sessions; ADRs and CLAUDE.md are the durable record.


## 22.2 The spec-driven workflow


The dominant 2026 workflow combines tests-as-spec (Chapter 8) with agent mode:


1. **Human writes the spec**: failing tests that describe the desired behavior.
2. **Human invokes the agent**: with the spec, the codebase, and any relevant context.
3. **Agent implements**: writes code, runs tests, iterates.
4. **Human reviews**: when the agent reports completion, the human reviews the diff line by line.
5. **Human iterates**: requests changes (rename this, strengthen this test, refactor that section).
6. **Human merges**: when satisfied.


The workflow's key property is that the human's role is *spec-writing and review*, not *coding*. The agent does the typing; the human does the thinking.


### Why the workflow works


Three mechanisms compound:


- **The spec is precise**: failing tests are unambiguous; the agent's success criterion is clear. Vague prompts produce vague code; tests produce specific code.
- **The cycle is fast**: the agent's iteration is seconds; the human's review is minutes; the total feedback loop is much faster than human-only coding.
- **The human's attention is where it should be**: on the spec (what the code should do) and the review (whether the code does it correctly). The mechanics of writing are delegated; the judgment stays with the human.


### Common Misconception


A common misconception is "spec-driven means the human just writes prompts." The mistake conflates *spec* with *prompt*. A prompt is natural language; the agent interprets and may misinterpret. A spec is a test that the agent's output must pass; there is no interpretation slack. Spec-driven specifically means failing tests; prompt-driven is a weaker version that produces vaguer code.


A second common misconception is "tests-as-spec works only for pure functions." The mistake is overgeneralizing from the easy cases. Tests-as-spec works for any code with verifiable behavior: HTTP endpoints, database operations, queue consumers. The tests describe inputs and expected outputs; the spec is whatever those tests check.


## 22.3 Prompting patterns that work


The agent's quality depends on the prompt. Some patterns produce better results than others; the patterns are learnable.


### Pattern 1: Provide context


A prompt with relevant context produces better results than a prompt without. Context includes: the failing test, the relevant existing code, the team's conventions (cite CLAUDE.md), the constraints (do not modify file X, use library Y).


Weak prompt: "Add a function to compute late fees."


Stronger prompt: "Add a function `calculate_late_fee(invoice, current_date)` that returns a Decimal. Specs: see the failing tests in `tests/test_late_fee.py`. The function should follow the conventions in CLAUDE.md (use Decimal not float; raise InvalidInvoiceError for bad inputs; conform to the pure-function style in `core/decisions/`). Do not modify the InvoiceRepository class."


The stronger prompt is more text but produces better output; the agent has the constraints it needs.


### Pattern 2: Ask for tests


A prompt that includes "and add tests" produces tests; a prompt that does not may not. The test request should be specific: "add property-based tests for invariants" or "add tests for the edge cases (negative amount, zero amount, currency mismatch)."


### Pattern 3: Iterate explicitly


When the agent's first output is partially right, do not start over. Iterate: "the implementation is correct but the test for currency mismatch is too weak; strengthen it to verify the specific error message."


The agent handles iteration well. The human's role is to identify what needs improvement and to ask specifically.


### Pattern 4: Constrain scope


A prompt with broad scope produces broad output, often beyond what was intended. A prompt with narrow scope produces narrow output.


Broad: "Refactor the billing module to be cleaner."


Narrow: "In `billing/refund.py`, apply Extract Function to lines 45-72; name the new function `compute_proration_for_partial_refund`. Do not modify other files."


The narrow version is reliable; the broad version is risky.


### Pattern 5: Ask for the plan first


For non-trivial work, ask the agent to propose a plan before implementing. "What steps would you take to add the rollover-credit feature? Do not implement yet; propose the steps."


The plan reveals the agent's understanding. If the plan is wrong, refine it before implementation. If the plan is right, "implement the plan."


### Patterns that do not work


- **Vague prompts**: "Make this better" produces unpredictable results.
- **No context**: prompts that do not reference the codebase produce generic code that does not fit.
- **No success criterion**: prompts without failing tests or measurable outcomes produce code the human cannot evaluate easily.
- **One-shot over multi-step**: trying to fit everything in one prompt for a multi-day project is fragile; break into steps with reviews between.


## 22.4 The CLAUDE.md / AGENTS.md convention


A pattern that emerged in 2025 and consolidated in 2026: a file at the project root (typically named `CLAUDE.md`, `AGENTS.md`, or both) that the agent reads at the start of every session.


### Definition: The CLAUDE.md Convention


CLAUDE.md (or AGENTS.md) is a project-root file that captures the team's conventions, anti-patterns, and context for AI agents. The agent reads it before any session; the conventions become the agent's defaults for the project.


In plain language: write down what you want the agent to know; the agent reads it; the agent's outputs match the team's expectations.


### What belongs in CLAUDE.md


A useful CLAUDE.md typically includes:


- **Codebase orientation**: what the project is, where the key folders are, how to run tests.
- **Naming conventions**: §18.5's discipline made explicit.
- **Test conventions**: which framework, where fixtures live, which style of doubles to use (§7.6).
- **Pattern preferences**: §13.5's discipline made explicit.
- **Anti-patterns**: things never to do (use Singleton, use Visitor, etc.).
- **Architectural shape**: hexagonal or other; where ports live, where adapters live (§14.6).
- **Git conventions**: commit message format, branching, PR template (§4.6).
- **Specific gotchas**: areas of the codebase that the team has learned the hard way.


### Why it works


Without CLAUDE.md, the agent's defaults reflect training data: generic names, common patterns, popular libraries. With CLAUDE.md, the agent's defaults shift toward the team's specific conventions. The output is more consistent and requires less correction in review.


The file is also a *durable artifact* (Chapter 17): a new engineer reading it learns the conventions; an old engineer updating it captures recent decisions. The file serves both the agent and the humans; it is the team's living onboarding document.


### Maintaining CLAUDE.md


A few practices for keeping it useful:


- **Update when conventions change**: a team decision that affects the codebase should land in CLAUDE.md as part of the same PR.
- **Update when the agent produces wrong output**: if the agent does X when the team wants Y, the gap is a CLAUDE.md gap; update.
- **Review periodically**: quarterly or per-release, read the file end-to-end; remove stale entries; consolidate redundancy.
- **Keep it short**: aim for under 300 lines. Longer files are skipped by the agent (and by humans); shorter files are read.


## 22.5 AI code review tools (revisited)


Chapter 15 introduced AI code review tools (Greptile, CodeRabbit, Copilot Review). In the 2026 workflow, these tools are part of the spec-driven cycle: the agent produces the PR; the AI review tool checks it; the human reviews after the AI has surfaced tactical issues.


### How the tools fit the workflow


- **Greptile**: deep codebase indexing; understands cross-file context; well-suited for catching consistency issues across the codebase.
- **CodeRabbit**: per-line feedback; faster turnaround; well-suited for tactical issues like null checks, error handling, common bug patterns.
- **Copilot Review**: integrated with GitHub Workflows; tight coupling to the platform.


Each tool has strengths and weaknesses; teams typically adopt one based on integration and PR shape. The choice is mostly path-dependent (the team's existing tooling) and somewhat workflow-dependent (the PR's typical content).


### The combined review workflow


A 2026 PR with both an implementing agent and a reviewing AI tool:


1. Human writes spec.
2. Agent implements; PR is opened.
3. CI runs; tests pass.
4. AI review tool posts comments on the PR.
5. Human reads the AI review's comments; addresses easy ones immediately (often by asking the agent to revise).
6. Human reviews the PR substantively, applying the Thread C checklist (Chapter 15).
7. Human merges when satisfied.


The total time is significantly less than human-only review of a human-implemented PR. The bottleneck is the human's review; everything else is fast.


## 22.6 The agent-commits-the-PR workflow


A 2025-2026 emerging pattern: the agent opens the PR, not just implements the code.


### The workflow


1. Human writes a ticket or spec.
2. Human invokes the agent in PR mode with the spec.
3. Agent works on a branch, makes commits, runs tests, writes a PR description, opens the PR.
4. Human reviews the PR like any other.
5. Human and agent iterate via PR comments.
6. Human merges.


The agent acts as a junior engineer who takes a ticket from the queue and produces a PR. The human acts as the senior engineer who reviews and shepherds the PR to merge.


### What this enables


A team running this workflow can have many parallel PRs in flight, each driven by an agent, each reviewed by a human. The team's throughput is multiplied; the human's role concentrates on review.


### What this requires


The team must have:


- A clear ticket-writing discipline (the agent's input is the ticket; vague tickets produce bad PRs).
- A CLAUDE.md with strong conventions (the agent's output reflects the conventions).
- Strong review discipline (the human's review is the quality gate; weak review produces a flood of pattern-tax PRs).
- Infrastructure for many parallel branches (CI capacity, merge queue, conflict management).


Without these, the workflow produces volume without quality. With them, it produces throughput.


### When the workflow does not fit


- Critical changes that need a human author: security fixes, complex architectural changes, business-critical features.
- Novel work where the spec is uncertain: the agent does what it is told; uncertain specs produce uncertain output.
- Small teams that cannot scale review: more PRs need more reviewers; a team of three engineers cannot review 30 agent PRs per day.


For these, the human-as-implementer workflow remains. The agent-commits-PR is one pattern, not a universal default.


### A position worth taking: do not adopt agent-commits-PR on teams under ten engineers


The workflow's payoff is throughput; many agent-PRs in flight, each reviewed in parallel. Below roughly ten engineers, the team does not have the reviewer capacity to consume the throughput; the agent's PRs queue, the reviews degrade under volume pressure, and the unreviewed-plausibility debt (Chapter 19) accumulates faster than the team can pay it back. The workflow that *looks* like a force-multiplier for a small team is, in practice, a debt-multiplier.


The recommendation: small teams (under ten engineers) should use the agent in pair-programming mode (Chapter 16 §16.5), where the human is the author of each PR and the agent is the assistant. The agent-commits-PR pattern earns its keep when there are enough humans to keep up with what it produces. Set the threshold explicitly; do not drift into it.


## 22.7 Anti-patterns of AI-assisted engineering


A few patterns to avoid:


### Trusting the agent's "tests pass"


The agent reports tests pass. The reviewer skims; merges. The tests were AI-generated; they pass because they happen to test what the implementation does, not what the requirements specify. The implementation is wrong; the tests are wrong; the PR is wrong; the production is wrong.


The discipline: read the diff, including the tests. The reviewer's understanding is the quality gate, not the agent's.


### Accepting first drafts as final


The agent produces a first draft in seconds. The human accepts it because it works. But the first draft is rarely the best version; iteration improves it. Skipping iteration produces lower-quality code at the same speed.


The discipline: iterate at least once. Ask the agent to improve specific aspects; the second draft is reliably better.


### Letting the agent design


The agent is asked to "decide what architecture to use." The agent picks defaults that may not fit the team. The codebase drifts toward generic patterns; the team's distinctive design is lost.


The discipline: the human designs; the agent implements. Architectural decisions belong in ADRs (Chapter 17); the agent reads the ADR and applies the decision.


### CLAUDE.md neglect


The team writes a CLAUDE.md and never updates it. The agent's outputs reflect outdated conventions; the team's reviewers correct each PR individually instead of updating the file.


The discipline: update CLAUDE.md as part of the PRs that exercise new conventions. The file is a living artifact, not a one-time setup.


### Ignoring the cost of agent invocations


A team that adopts the agent-commits-PR workflow (§22.6) at scale is making a recurring API-cost commitment that is easy to underestimate. At 2026 LLM pricing, a single agent session for a moderate-sized feature is not free; a team running dozens of such sessions per engineer per week sees a real line item on their cloud bill. The trap is that the cost lands on a different budget than the one the engineering manager controls, so it stays invisible until finance asks.


The discipline: at minimum, track agent-session cost per engineer per week and surface it on the same dashboard as the productivity gains. Make the trade-off explicit. If the cost-per-shipped-feature dwarfs the savings-in-engineer-time, the workflow is not paying back for your team's cost basis; reconsider.


### Sending sensitive code to third-party AI providers


A subtler anti-pattern: the team uses an external AI provider (cloud-hosted Claude, GPT, Cursor) without considering what the provider sees. Source code is sent; the provider may log; the logs may be retained; the retention may exceed your contract with your own customers about data residency. Regulated environments (healthcare, finance, EU customers under GDPR) and codebases containing trade secrets are particularly exposed. "We use the enterprise tier with logging disabled" is the right starting point, not the end of the conversation.


The discipline: confirm with your security and legal team which provider, which tier, and which regions are approved before adopting agent mode broadly. For sensitive codebases, evaluate self-hosted or in-region inference; for codebases with no special sensitivity, document the choice in an ADR (Chapter 17) so the next engineer does not re-derive the question.


### Treating the disciplines as temporary scaffolding


The deepest anti-pattern of all: assuming the disciplines this chapter describes are workarounds for current limitations and will become unnecessary as agents improve. They are not. They are the workflow that maximizes the team's value regardless of the agent's capabilities. A future agent that is twice as good still benefits from clear specs, good CLAUDE.md, and disciplined review; more so, because the agent will produce more output that needs reviewing. The disciplines do not become obsolete as the model improves; they become more leveraged. Teams that wait for "the agent to get good enough" before adopting the disciplines arrive at the future without the muscle memory; teams that adopt the disciplines now compound advantages as model capability grows.


---


**Failure case study: when agent-commits-PR went wrong at a fictional fintech**


The disciplines in this chapter prevent specific failure modes. To make those concrete: a fictional fintech (call them "Veridian"), 8-engineer team in Q4 2025, adopted the agent-commits-PR workflow (§22.6) without first adopting the supporting disciplines. The story is composite (every element is a thing that has actually happened to teams that have shared their post-mortems publicly in 2025), and the result is the textbook failure case.


**What happened.** Veridian's CTO read about the workflow, was excited, told the team to use it. Within four weeks the team was opening 40+ agent-generated PRs per day across the eight engineers. The reviewer rotation could not keep up; PRs queued; engineers approved at a glance to clear the queue; the merge-then-revert rate climbed to 27%. In week 6, an agent-generated PR introduced a payment-processing change that passed a thin set of agent-written tests but had a subtle off-by-one in interest accrual (Thread C Lie #5). The bug shipped, accrued over a weekend, and required a five-figure customer reimbursement. The post-mortem revealed: no CLAUDE.md (the agent was inventing conventions from scratch each session), no mutation testing on the changed module, the reviewer who approved the PR spent under three minutes on it because their queue had eleven other waiting PRs.


**What the team did next.** They paused agent-commits-PR for a quarter. Wrote a CLAUDE.md. Added mutation testing on the payments module. Reinstated the Thread C checklist (Chapter 15) as a mandatory review step. Switched, for the moment, to the pair-programming-with-AI mode (Chapter 16 §16.5) where the human is the PR author and the agent is the assistant. By Q2 2026 they tentatively returned to agent-commits-PR, but only on modules with mutation score above 75%, with a documented CLAUDE.md, with PR-size limits enforced (no agent PR over 600 lines without an explicit waiver). Merge-then-revert rate dropped to 4%.


**The lesson.** Agent-commits-PR is a force multiplier when the supporting disciplines are in place. Without them it is a debt accelerator. The §22.6 recommendation ("not under ten engineers") is not arbitrary; it is the threshold below which the supporting disciplines cannot keep up with the throughput. Veridian's mistake was sequencing: adopting the workflow before adopting the disciplines. Teams reading this should sequence correctly: disciplines first, workflow second, throughput third.


This failure case is included because the book otherwise reads as a sequence of success stories. The disciplines work; teams that skip them produce stories like Veridian's. Both halves are true; both halves belong in the book.


---


## 22.8 Working example: a Helix feature shipped in one afternoon


The opening vignette in detail. Aki's task: add a new pricing rule type (usage-based with rollover credits) to Helix.


### Step 1: Write the tests (30 minutes)


Aki opens `tests/test_usage_based_pricing.py` and writes eight failing tests:


```
def test_usage_below_tier_charges_at_unit_price(): ...
def test_usage_at_tier_boundary_uses_lower_price(): ...
def test_rollover_credit_consumed_before_new_charges(): ...
def test_rollover_credit_expires_after_12_months(): ...
def test_negative_usage_raises_error(): ...
def test_zero_usage_returns_zero_charge(): ...
def test_currency_consistency_with_customer(): ...
def test_property_based_total_equals_charge_minus_credits(): ...
```


The tests describe the rule's behavior precisely. Aki runs them; all eight fail because the implementation does not exist.


### Step 2: Invoke the agent (5 minutes)


Aki opens Claude Code in agent mode. The prompt:


"Implement the usage-based pricing rule type with rollover credits. Specs: failing tests in `tests/test_usage_based_pricing.py`. Conventions: CLAUDE.md. Code lives in `core/pricing/rules/`. Use Decimal not float. Use property-based testing where applicable. Make all tests pass."


### Step 3: Agent works (90 minutes of agent time, 0 minutes of Aki time)


The agent reads CLAUDE.md, the failing tests, and the existing rules in `core/pricing/rules/`. It implements:


- A `UsageBasedRule` class in `core/pricing/rules/usage_based.py`.
- A helper `apply_rollover_credits(usage, credits, current_date)` as a pure function.
- A registration of the new rule type in the rules registry.
- 12 commits, each atomic, with Conventional Commits messages.


The agent runs the tests; all eight pass. The agent reports completion.


### Step 4: Aki reviews (45 minutes)


Aki reads each commit. The implementation looks reasonable; the tests pass; the style matches the codebase. Aki applies the Thread C checklist:


- Untested edge cases: the agent did not test what happens when rollover credits exceed usage (negative effective usage). Aki adds a test; the test passes (the implementation handles it correctly, but the test was missing).
- Over-abstraction: none observed.
- Inconsistent style: one variable named `c` for clarity in a comprehension; Aki leaves it (acceptable for short scope).
- Wrong error handling: the agent raises `ValueError` for negative usage; the codebase convention is `InvalidUsageError`. Aki asks the agent to fix; the agent fixes in one commit.
- Off-by-one: the rollover-credit-expires-after-12-months test uses `&#x3C;` and the implementation uses `>=`. Aki investigates: the implementation is correct, the test was using `&#x3C;` to test the boundary at exactly 12 months. The semantics align.
- Hallucinated APIs: none observed.


Aki strengthens the property-based test with one additional invariant. Asks the agent to add the new test; the agent does. The total work in this step: 45 minutes.


### Step 5: Merge (5 minutes)


Aki runs the tests one more time; opens the PR; the AI review tool posts comments; Aki addresses the easy ones; merges.


### Total time: about two and a half hours of Aki's time


For a 1,200-line feature with full tests, property-based coverage, conventional commits, and a clean PR. In 2022, the same feature would have taken Aki perhaps a week of focused work. The compression is not magical; it is the result of the workflow:


- Aki's time is concentrated where it has the most leverage (spec, review).
- The agent's time handles the mechanical bulk.
- The codebase's preparation (CLAUDE.md, conventions, hexagonal shape) allows the agent to produce code that fits.


The lesson: the 2026 workflow is not "AI replaces engineers"; it is "AI multiplies engineers who have invested in the supporting disciplines." Engineers without CLAUDE.md, without review discipline, without test discipline cannot get this multiplier. Engineers who have invested in those disciplines see the multiplier directly.


## 22.9 Exercises


### Concept Check


**Q1.** A teammate has been using AI for 3 years. They describe their workflow: "I write a function header, then I write `# what this should do` as a comment, and Copilot autocompletes the body line by line. I review each suggestion before pressing Tab. Sometimes the suggestion is wrong and I fix it manually." They ask whether this is "agent mode." Walk through the distinction between their workflow and agent mode in 2026: what is each one good at, what risks each carries, and when each is the right choice.


Hint
Per-step approval (autocomplete) vs autonomous multi-step execution (agent mode). Both have their place.


**Answer:** The teammate's workflow is **autocomplete-with-human-approval-per-step**, not agent mode. Both are useful; they fit different work.


**Their workflow's properties:**


- The human reviews and accepts/rejects each suggestion before it lands.
- Failure mode: a wrong suggestion gets rejected immediately; no downstream effect.
- Cycle time: per-line (seconds to a minute per suggestion).
- Best for: small, well-understood code where the human's mental model is complete; the AI is producing the next line, not the next *decision*.


**Agent mode's properties:**


- The human sets a goal (often a failing test); the agent autonomously reads files, writes code, runs the test suite, iterates, and reports back when done.
- Failure mode: a wrong implementation can land along with the right ones; the human's review is at the *end*, not at each step.
- Cycle time: minutes to hours per task.
- Best for: well-scoped multi-step work where the goal can be precisely stated (tests-as-spec, mechanical refactors across many files, applying a known pattern).


**The trade-off is *speed-to-completion versus per-step-control*.** Autocomplete is slower per task but the human catches errors immediately; agent mode is faster but the human's catching is concentrated at review time, and bad code can ship if the review is shallow.


**When each is the right choice:**


- **Autocomplete** wins when:


The work is novel or in unfamiliar code (the human is building their own mental model as they go).
- The work touches sensitive code (security, payments, data) where each line matters.
- The agent's training data is weak in this area (rare languages, internal frameworks).


**Agent mode** wins when:


- The work is mechanical and the goal is precisely specifiable (failing tests, named refactoring move).
- The work spans many files in a uniform way (rename across 87 call sites; apply pattern X across module Y).
- The human is the reviewer; the spec is sharp; the cycle of "test → agent → review" is faster than typing the implementation.


Most working engineers use both. The teammate is doing autocomplete well; they may benefit from adding agent mode for the specific kind of work where the spec is precise enough. Neither replaces the other; the discipline is choosing per task.


**Q2.** What is the spec-driven workflow, and why does it produce better results than prompt-driven workflows?


Hint
The spec is verifiable; the prompt is interpretable.


**Answer:** Spec-driven means the human writes failing tests describing the desired behavior; the agent's job is to make the tests pass. Prompt-driven means the human writes natural-language instructions; the agent interprets them and produces code.


The spec is verifiable: the agent's output either passes the tests or does not. The prompt is interpretable: the agent may misinterpret, produce code that does not match the human's intent, and the human must compare the result against their own mental model.


Spec-driven produces better results because the verification is automatic; the agent's success criterion is unambiguous; iteration converges quickly. Prompt-driven is fuzzier; iteration is harder because each attempt may be interpreting the prompt differently.


The spec-driven workflow is the operationalization of Chapter 8's tests-as-spec applied to AI implementation.


**Q3.** Your team has been using Claude Code agent mode for a month. Each engineer types similar context preludes at the start of every session: "We use pytest. Use Decimal not float. No Singletons. Tests live in tests/. Prefer fakes to mocks." The team has not yet written a CLAUDE.md. What specific problems does this prompt-prelude-per-session pattern create? Construct the case for moving the same content into CLAUDE.md, including what the team *gains* beyond just "saving keystrokes."


Hint
Prompt preludes are session-local and reinvented each time. CLAUDE.md is durable and team-shared.


**Answer:**


**Problems the prompt-prelude pattern creates:**


1. **Drift between engineers.** Engineer A types "Use Decimal not float; no Singletons"; Engineer B types "Money values use Decimal; avoid Singletons unless..." The same intent expressed slightly differently produces slightly different agent behavior across the team. The codebase ends up with subtly different conventions in code authored via Engineer A's sessions vs Engineer B's.


2. **No team review.** Prompt content is invisible to the rest of the team. If Engineer A is missing a key convention ("we always use ULID for IDs, not UUID"), nobody on the team can review their prompt and catch the omission. Each engineer's prompt is their own.


3. **No version history.** When a convention changes ("we are migrating from float to Decimal for money values; new code should use Decimal"), there is no place where this update lands. Each engineer eventually hears about the change in different ways; some prompts get updated, others don't.


4. **Length pressure.** Each prompt session has limited context. As preludes grow ("here's the framework, here's the conventions, here's the anti-patterns, here's where things live..."), prompt length eats into the actual task-context budget. The longer the prelude, the less room for the actual task.


5. **Lost institutional memory.** New engineers must re-derive the prelude by asking around or by trial-and-error with AI sessions. The team's hard-won "do not use library X, it has a known bug" knowledge lives in nobody's prompt and gets re-learned.


**What CLAUDE.md gains beyond keystroke-savings:**


- **Team-reviewable, version-controlled, durable.** The file is a normal git artifact: reviewed in PRs, tracked over time, updated as the team learns. The transition from "Engineer A's lore" to "team's standing context" is the durability lift.


- **The agent reads it once per session.** No prompt-length pressure; the task-context budget is fully available for the actual task.


- **New engineer onboarding.** New engineers read CLAUDE.md and start with the team's full context; same as a senior engineer. The "trial and error" learning curve compresses.


- **Failure-mode learning.** When a Thread C lie sneaks through review and ships a bug, the team updates CLAUDE.md ("we do not import this package; it has been hijacked"). Future AI sessions across the team avoid the same lie. The team's bugs become the team's collective immunity.


- **The file serves humans too.** A CLAUDE.md is also a one-page codebase orientation. Engineers reading it learn the team's conventions; the agent reading it learns the team's conventions; both audiences benefit from the same investment.


The general rule: prompts are tactical; CLAUDE.md is strategic. Tactical context (this specific task's constraints) belongs in the prompt. Strategic context (team conventions, anti-patterns, where things live) belongs in CLAUDE.md. Engineers using only prompts re-invent the strategic context every session; teams that codify it in CLAUDE.md compound the investment.


**Q4.** Name three prompting patterns that work and three that do not.


Hint
§22.3 lists both.


**Answer:**


Work:


- **Provide context**: cite CLAUDE.md, include relevant existing code, name constraints.
- **Ask for tests explicitly**: specify the kind of tests (property-based, edge cases) and the framework.
- **Iterate explicitly**: when partial output is wrong, refine specifically rather than starting over.


Do not work:


- **Vague prompts**: "make this better" produces unpredictable results.
- **No success criterion**: prompts without failing tests or measurable outcomes are hard to evaluate.
- **One-shot for multi-day projects**: fitting too much into one prompt produces fragile execution.


The discipline is to write prompts that maximize the agent's chance of producing the right output. Vague prompts are not the agent's failure; they are the human's failure to specify.


### Application Problems


**Q5.** Write or update a CLAUDE.md for your codebase. Include the seven categories from §22.4. Run an AI session before and after; compare the output quality.


Hint
The before-and-after comparison is the value.


**Answer:** This is an open exercise. Common findings:


- The "before" CLAUDE.md (if any) is generic; the "after" is specific to the codebase's conventions.
- The agent's output before-CLAUDE.md uses generic patterns and names; the output after-CLAUDE.md matches the codebase's conventions.
- The review time per AI-generated PR drops after CLAUDE.md is in place, because there are fewer corrections to make.


The cost of writing CLAUDE.md is modest (a half-day for the first version); the payoff is on every subsequent AI session.


**Q6.** Implement a small feature using the spec-driven workflow. Write the tests first, invoke the agent, review the output. Record the time spent on each step and any issues you encountered.


Hint
The breakdown reveals where the human's time is concentrated.


**Answer:** This is an open exercise. A typical breakdown for a moderate-sized feature:


- Test-writing: 30-60 minutes.
- Agent invocation and execution: 5 minutes of human time (the agent runs while the human does other work).
- Review: 30-60 minutes.
- Iteration: 15-30 minutes.
- Merge: 5 minutes.


Total human time: 1.5-3 hours for a feature that would take a full day or more without the workflow. The human's time is concentrated in test-writing and review; coding-time is delegated.


**Q7.** Use the agent-commits-PR workflow (per §22.6) for a small ticket. The agent opens the PR; you review. Did the workflow work? Where did it break down?


Hint
The breakdowns are the learning.


**Answer:** This is an open exercise. Common findings:


- The agent opens a PR with reasonable description, atomic commits, and passing tests.
- The PR may include scope creep (the agent decides to "improve" adjacent code); the human pushes back.
- The PR's tests may have weak assertions that mutation testing would reveal; the human strengthens.
- The agent does not know the team's architectural decisions; the human catches violations of conventions not yet in CLAUDE.md.


Each breakdown is a CLAUDE.md update opportunity. After a few iterations, the workflow's break-down rate drops; the team's CLAUDE.md captures more of the team's tacit knowledge.


### Think Deeper


**Q8.** Argue: "In 2026, the engineer's value is measured by the quality of their specs and reviews, not by the code they write." Counter-argue: "The engineer's value is still measured by understanding the system deeply; that understanding requires writing code, not just reviewing it."


**Discussion:** For specs-and-reviews: the agent handles writing; the human's distinctive contribution is the specification and the review; the value moves up the abstraction stack. The engineer who is best at writing precise specs and rigorous reviews is the most productive in the 2026 workflow.


Against: writing code is how engineers learn the system. An engineer who only specs and reviews never builds the deep mental model that comes from typing through the implementation. The agent does the work; the human's expertise atrophies; the team becomes dependent on the agent in a way that is fragile.


The synthesis: both are partially right. The engineer of 2026 writes less code than the engineer of 2020, but does not write zero code. Writing code remains the way to understand a system deeply; reviewing code is necessary but not sufficient. The right balance is perhaps 30% writing (for understanding, for the parts AI cannot handle), 70% specifying and reviewing (for leverage). The engineer who writes nothing loses the understanding; the engineer who reviews nothing loses the leverage.


The discipline is to *write deliberately*: when learning a new area, when debugging a hard problem, when designing a novel system. Otherwise, specify and review.


**Q9.** Map the dependency between this chapter and the previous 21. Which earlier chapters does the 2026 workflow most depend on?


**Discussion:**


The workflow's prerequisites:


- **Chapter 1** (the 2026 frame): the workflow makes sense only if you understand why AI changed the equation.
- **Chapter 2** (reading old code): the human's review is reading; the discipline transfers.
- **Chapter 3** (atomic commits): the agent's commits should be atomic; the convention is enforced via CLAUDE.md.
- **Chapter 5-8** (testing): the spec is tests; without test discipline, the workflow cannot work.
- **Chapters 9-11** (refactoring): the agent does mechanical refactors at speed; the human directs and reviews.
- **Chapters 12-13** (patterns): the agent applies patterns; the human catches over-application.
- **Chapter 14** (hexagonal): the agent generates code that fits the shape only if the shape is specified.
- **Chapter 15-16** (review): the human's role is review; the discipline is the chapter's content.
- **Chapter 17** (documentation): ADRs and CLAUDE.md are the durable substrate.
- **Chapter 18** (naming): the agent's names are guided by CLAUDE.md naming conventions.
- **Chapters 19-21** (debt): the workflow accelerates production; without debt discipline, production outruns review.


Every chapter is a prerequisite. The 2026 workflow does not stand alone; it is the integration of every craft skill in the book. Engineers who skip earlier chapters and try to adopt the workflow find that they cannot direct or review the agent well; the workflow produces volume without quality.


The lesson: the AI multiplier is real but requires the multiplied skills. The book's structure (craft first, AI workflow last) reflects this; the book's reader who internalized the early chapters is positioned to maximize the 2026 workflow's leverage.


## Chapter Summary


Agent mode (§22.1) is the defining 2026 capability: AI tools operate autonomously across multiple steps under human direction. Cursor agent, Claude Code, Devin, v0 are the main tools.


The spec-driven workflow (§22.2) combines tests-as-spec with agent mode: human writes failing tests, agent implements, human reviews. The workflow concentrates the human's time on spec-writing and review; the agent handles the mechanics.


Prompting patterns (§22.3) that work: provide context, ask for tests, iterate explicitly, constrain scope, ask for a plan first. Patterns that do not: vague prompts, no context, no success criterion, one-shot for multi-day work.


CLAUDE.md (§22.4) is the project-root convention: a file the agent reads at session start. It captures codebase orientation, conventions, anti-patterns, and gotchas. The file shifts the agent's defaults toward the team's specific norms.


AI code review tools (§22.5) complement the human review: tactical issues at scale, freeing the human to focus on architecture and context.


The agent-commits-PR workflow (§22.6) lets the agent take a ticket and produce a PR; the human reviews. The workflow requires strong ticket discipline, CLAUDE.md, and review capacity; not all teams or tasks fit.


Anti-patterns (§22.7): trusting "tests pass" blindly, accepting first drafts, letting the agent design, neglecting CLAUDE.md. Each has a discipline that prevents it.


The Helix worked example (§22.8): a 1,200-line feature shipped in one afternoon. The human's time is concentrated in spec and review; the agent's time handles the mechanics. The workflow is the integration of every prior chapter's discipline.


Chapter 23 closes the book with the working engineer's craft mental model: the synthesis across all 22 chapters, the three protagonists converging, and the trajectory of craft from 2026 forward.


### Three Takeaways


1. **Write a CLAUDE.md for your codebase this week.** Seven sections: orientation, naming conventions, test conventions, pattern preferences, anti-patterns, architectural shape, Git conventions. Aim for under 300 lines. Every AI session afterward gets your defaults instead of training-data defaults.
2. **Adopt the spec-driven workflow on your next non-trivial feature.** Failing tests first, agent second, review third. Even if you normally test-after. The cycle is faster than describing the work in prose; the resulting tests are real tests, not coverage filler.
3. **Sequence correctly: disciplines first, workflow second, throughput third.** Veridian's failure case study is in this chapter for a reason. Teams that adopt agent-commits-PR before adopting Chapter 15's review discipline accelerate debt accumulation; teams that sequence in order compound advantages.

© Socratopia — socratopia.app← PreviousMigrations and the Big Rewrite Question (and Why It Usually Fails)Next →The Working Engineer's Craft Mental Model + Where Craft Is Going•*Write a CLAUDE.md for your codebase this week — seven sections, under 300 lines. Run the spec-driven workflow on your next non-trivial feature. And sequence in order: disciplines first, workflow second, throughput third — Veridian's failure case is in this chapter for a reason.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 23: The Working Engineer's Craft Mental Model + Where Craft Is Going


In March 2026, Trellis, Helix, and Currents collaborated on an unusual project: a joint customer-data migration. A regulatory change required all three companies (which served overlapping customer bases through different products) to update how customer consent was recorded, propagated, and audited. The change was deep: it touched billing systems, data pipelines, audit logs, customer-facing interfaces, and every downstream consumer.


The three companies' staff engineers led the cross-organization effort: Asher Goldman from Trellis, Aki Tanaka from Helix, Carmen Ortiz from Currents. Each brought a different organizational context, a different stack, a different set of constraints. They were also working on different aspects of the same broader problem: Asher coordinated the legacy-codebase implications at Trellis; Aki led the AI-collaborative implementation at Helix; Carmen managed the team-level coordination at Currents. The project completed in five months, on schedule, with no customer-visible incidents.


This chapter is the synthesis. It traces the disciplines from Parts I-IX through that joint project, articulates the working engineer's craft mental model, and considers where craft is going in 2026-2028. With Chapter 22's AI workflow in place and the prior chapters covering the supporting disciplines, this chapter is the book's closing argument: craft in 2026 is not what it was in 2016; the disciplines that compound have shifted; the working engineer who internalizes the new compounding skills compounds over a career.


## 23.1 The seven disciplines that compound


The book has covered many disciplines. The ones that *compound* over a career, named for the seven core skills the book has developed:


1. **Tests as spec** (Chapters 5-8): the discipline of writing tests that document and verify intent. Compounds because every well-tested function is a foundation for future change.
2. **Refactoring under test** (Chapters 9-11): the discipline of restructuring code with a safety net. Compounds because every refactor leaves the codebase a little better than it was, and the safety net keeps the work safe.
3. **Naming as design** (Chapter 18): the discipline of crystallizing concepts through names. Compounds because every reader of every file benefits forever from a good name.
4. **ADRs** (Chapter 17): the discipline of recording decisions with reasoning. Compounds because every future engineer who reads an ADR understands the past without re-deriving it.
5. **Code review as discipline** (Chapter 15): the discipline of catching bugs and architectural drift at the PR level. Compounds because every PR reviewed well is a piece of the codebase that does not need to be reviewed badly later.
6. **Version-control craft** (Chapters 3-4): the discipline of atomic commits, clean history, conventional commits, feature flags. Compounds because every well-shaped commit is a piece of history that future engineers can navigate.
7. **AI as collaborator** (Chapter 22): the discipline of directing AI agents through specs and reviews, with CLAUDE.md and disciplined workflows. Compounds because every AI session is more productive when the team's preparation is better.


These seven are the chapter's argument for what to invest in. They are not the only valuable skills (debugging, performance work, security, observability, etc., are also valuable), but they are the ones with the highest compound rate over a 2026-2030 career.


### Why these seven compound


Each shares two properties:


- **The investment is per-PR or per-decision, not per-codebase**: the discipline is exercised continuously rather than in big projects.
- **The benefit is durable beyond the model that wrote the code**: AI models will be deprecated; the disciplines persist; the disciplines are what makes the codebase survive model transitions.


The seven are *codebase-permanent* skills. They produce artifacts (tests, refactors, names, ADRs, reviews, commits, AI-collaboration habits) that compound across the codebase's life. Other skills (language proficiency, framework expertise, vendor SDK knowledge) are codebase-temporary; they depreciate as the technology evolves. The seven compound; the depreciating skills do not.


## 23.2 The three protagonists converge


The book has used Asher, Aki, and Carmen as illustrative figures for three different engineering contexts. The joint migration project is where they converged.


### Asher's role (Trellis context)


Asher's daily reality is the 8-year codebase. For the joint migration, Asher's job was the *legacy implications*: which parts of Trellis's existing billing and audit systems would need to change; what the migration cost in his codebase would be; what could be done with Strangler Fig (Chapter 20) and what required deeper rework.


Asher applied the disciplines from earlier chapters:


- **Reading old code** (Chapter 2): two weeks of reading the relevant Trellis subsystems before proposing any changes. He asked his standard question (*what was the author worried about?*) at every defensive check, every magic constant, every load-bearing comment in the legacy consent code. The question saved the team an estimated week of investigation that would otherwise have gone into "fixing" code that was deliberate compatibility shimming.
- **ADR** (Chapter 17): the migration's effect on Trellis was documented in ADR-241, with the alternatives considered (rewrite the audit system; Strangler Fig migration; modify in place).
- **Strangler Fig** (Chapter 20): the chosen approach for the audit system, allowing continuous shipping during the migration.
- **Refactoring under test** (Chapter 10): characterization tests for the existing audit behavior before any changes.
- **Code review** (Chapter 15): every cross-team PR reviewed by Asher and at least one other staff engineer; the Thread C checklist applied rigorously.


### Aki's role (Helix context)


Aki's daily reality is the AI-collaborative workflow. For the joint migration, Aki's job was the *implementation pace*: leveraging AI to ship Helix's portion fast, while maintaining quality through review.


Aki applied:


- **CLAUDE.md** (Chapter 22): updated for the migration's conventions (specific consent-record formats, audit-event schemas).
- **Spec-driven workflow** (Chapter 22): each Helix-side change was tested first; the agent implemented; Aki reviewed. Aki kept her habit even for the cross-organization work; no agent session opened until a failing test for that session's intended outcome was already red on her screen. The discipline scaled from solo work to a multi-team migration without modification.
- **Property-based testing** (Chapter 6): the consent-propagation logic was inherently combinatorial; property tests caught edge cases that example tests would have missed.
- **Hexagonal architecture** (Chapter 14): the new consent module was a hexagonal addition to Helix's core, with ports for the data pipeline, the audit service, and the customer-facing API.
- **Naming as design** (Chapter 18): the team's vocabulary for consent-related concepts was agreed and codified before any code was written.


### Carmen's role (Currents context)


Carmen's daily reality is the team-level workflow at 50-person scale. For the joint migration, Carmen's job was the *coordination*: making the three-company collaboration possible across teams, time zones, and organizational priorities.


Carmen applied:


- **Async-first engineering** (Chapter 16): the cross-organization communication was almost entirely async; written documents and PR comments were the primary medium; the few synchronous meetings were focused and productive. Her label-first convention spread to the other two companies during the migration: by the third week, Asher's Trellis team and Aki's Helix team had quietly adopted the same `**Blocking:**` / `**Suggestion:**` / `**Decision needed:**` shape for cross-team comments, because Carmen's were so much easier to act on than the alternatives. A small habit, copied; the convergence Carmen most valued.
- **Trunk-based development** (Chapter 4): Currents shipped its portion via small PRs through the migration; trunk-based was the model that scaled to the migration's parallel work.
- **Feature flags** (Chapter 4): the migration's rollout used flags; each company could enable the new consent behavior independently of the others.
- **PR conventions** (Chapter 16): a cross-organization PR template was agreed and used by all three teams; the consistency reduced review friction.
- **AI code review tools** (Chapter 15): all three companies used AI review tools; the tools caught tactical issues across team boundaries.


### What the convergence shows


The same disciplines applied to three different contexts produced three different but compatible workflows. Asher's heavy reliance on Chapter 2 (reading old code) and Chapter 20 (Strangler Fig) reflects his codebase's age; Aki's heavy reliance on Chapter 22 (AI workflow) reflects her team's AI-native culture; Carmen's heavy reliance on Chapters 4 and 16 (team practices) reflects her team's scale. None of them used all of the book's chapters equally, but each used the chapters that fit their context.


The lesson: the book's disciplines are a *toolkit*. Different engineering contexts emphasize different tools. The 2026 working engineer knows the toolkit and chooses what to apply; the toolkit is not a recipe to follow universally.


---


**Thread B; `calculateRefund`, stage 5: five years later (2031)**


The `calculateRefund` function whose evolution we followed through chapters 2, 10, 15, and 19 still exists in 2031. It does not, however, exist as a single function. The Helix billing subsystem grew over five years; pressure accumulated; three distinct concerns inside the function diverged enough that keeping them together became friction. The 2031 shape:


```
# core/refund/validator.py
class RefundValidator:
    def validate(self, order: Order, request: RefundRequest) -> ValidatedRefundRequest: ...
        # NaN guard, refund-status check, currency consistency,
        # tenant-policy enforcement (added 2028 for the multi-tenant migration).

# core/refund/calculator.py  (pure)
def compute_refund_amount(order: Order, validated: ValidatedRefundRequest,
                          rules: list[RefundRule]) -> RefundAmount: ...
    # Pure decision: amount + proration + rule attribution.
    # Property-based tested with thousands of generated orders.

# core/refund/persister.py
class RefundPersister:
    def persist(self, order: Order, amount: RefundAmount) -> RefundResult: ...
        # Serializable transaction (the fix from the 2026 incident).
        # Idempotency key (added 2027 after the retry-storm incident).
        # Event publication to the audit bus (added 2029).
```


The split happened in three ADRs across the five years, each justifying one extraction:


- **ADR-094 (2027)**: extract `RefundValidator`. Rationale: validation logic grew when the tenant-policy concept arrived; combining it with calculation made both harder to test in isolation.
- **ADR-121 (2028)**: extract `compute_refund_amount` as a pure function. Rationale: property-based testing of refund math kept hitting the orchestrator's I/O dependencies; the pure-function extraction was the right move under Chapter 14's FC/IS shape.
- **ADR-156 (2029)**: extract `RefundPersister`. Rationale: the persistence step accumulated three concerns (the 2026 race-condition fix, idempotency, audit events) that did not belong with computation.


What the five-year story shows: a function that started as a 55-line monolith in 2025 is not "still the same function, refactored prettier" in 2031. It has become *three* functions with three ADRs explaining each split, and the splits map onto the book's compounding disciplines; characterization tests (Chapter 10) made the first refactor safe; the post-bug debt classification (Chapter 19) drove the persister extraction; the property-based testing pressure (Chapter 6) drove the pure-function extraction; the ADR discipline (Chapter 17) made all three reversible later.


Future maintainers reading the 2031 code do not need to re-derive any of this. The ADRs explain it. The model that wrote the 2025 first draft has been deprecated for years; the model that wrote the 2027 extraction has been deprecated for years; the code is maintainable by humans reading code, which was the point.


This is the long-arc payoff of the disciplines this book has taught. Each chapter's discipline contributed one slice of the five-year journey; the journey is what produces a codebase that does not rot.


---


## 23.3 The working engineer's craft mental model


Synthesizing the seven disciplines and the three convergences, the working engineer's mental model in 2026:


### The three-year question


From Chapter 1: *in three years, when someone debugs this code at 2am, will they thank you or curse you?* The single most useful framing for any technical decision. Every chapter of the book has applied this question to its discipline.


### Code as liability, asset as user value


Also from Chapter 1: every line of code is something you must maintain; the asset is what the code does for users. Producing more lines per hour without producing more user value per hour is a net loss. Craft is what keeps the asset-to-liability ratio sane.


### The bottleneck moved, not disappeared


The 2026 engineering bottleneck is not typing code; it is reviewing, integrating, and maintaining code. AI handles the typing; humans handle the rest. The skills that compound are the ones that operate on the second category.


### The codebase outlives the model


The AI model that wrote the code in 2024 has been deprecated by 2026. The code remains. The codebase that is maintainable by humans reading code (not by AI continuing to assist) is the codebase that survives model transitions. Craft is what makes code maintainable by humans.


### Discipline over dogma


Every rule has its reasoning and its when-to-break-it. The engineer who knows when to skip TDD is more valuable than the engineer who applies it religiously; the engineer who knows when to apply TDD is more valuable than the engineer who refuses it on principle. Both extremes are easy; the middle is craft.


### Long-term thinking


Every chapter has asked "what happens to this in three years?" The compounding disciplines are the ones that pay back over years, not weeks. The working engineer in 2026 invests in long-term compounding skills even when shorter-term skills feel more immediately rewarding.


### Vocabulary as multiplier


Shared vocabulary (patterns, anti-patterns, principles) makes design conversations fast and precise. The team that has shared vocabulary discusses designs at speeds that teams without it cannot match. The investment in learning the vocabulary pays back over every subsequent conversation.


## 23.4 Where craft is going (2026-2028)


The book has emphasized the 2026 frame. A working engineer should also think about where the disciplines are going.


### AI-pair-programming as default


By 2027-2028, AI pair-programming will likely be the default for most engineering tasks. Engineers who work without AI assistance will be the exception rather than the rule. The discipline of effective AI collaboration (Chapter 22) will be foundational; engineers without it will be at a measurable disadvantage.


### Tests-as-spec as the canonical workflow


The spec-driven workflow (Chapter 22) is consolidating. By 2027-2028, writing tests first and asking AI to implement may be the dominant pattern for most backend work. Engineers who can write strong specs will be the most productive.


### Code review focused on intent, not mechanics


As AI handles more of the mechanical correctness (and AI review tools catch more tactical issues), human review will concentrate on *intent*: does the code solve the right problem? Does it fit the architecture? Are the trade-offs deliberate? The review skill becomes more strategic, less tactical.


### The 10x engineer myth dies


The "10x engineer" was an artifact of an era when typing speed and code-mechanics expertise produced large productivity gaps. With AI multiplying everyone's mechanics, the gap shifts to skills that are harder to multiply: strategic judgment, architectural taste, domain expertise. Variance still exists but the shape is different; the "10x" framing becomes obsolete.


### Sustained codebases as the differentiator


Companies that can sustain a codebase for 5-10 years (Trellis-style) will outperform companies that cannot. The reason: AI-augmented teams ship features faster, so codebases grow faster, so the cost of poor sustainability is paid sooner. The disciplines of this book (testing, refactoring, naming, ADRs, review, debt management) are exactly what enables long-term sustainability.


### The craft skills compound; the depreciating ones depreciate faster


The trend from Chapter 1's compounding/depreciating table accelerates. Memorizing API signatures, filling in CRUD templates, writing happy-path tests: these become less valuable faster. Reading old code, naming as design, refactoring under test, AI direction: these become more valuable faster. The barbell deepens.


## 23.5 The book's argument in one paragraph


The argument across the book: craft in 2026 is not what it was in 2016. AI generates plausible code at near-zero per-line cost; the cost of reviewing, integrating, and maintaining that code is unchanged. The bottleneck moved from typing to reviewing. The compounding disciplines (tests as spec, refactoring under test, naming as design, ADRs, code review, version-control craft, AI direction) are the ones that pay back over years and that the working engineer should invest in. The depreciating skills (API memorization, CRUD-filling, lint enforcement) are not worth career investment. Every PR is an opportunity to practice the compounding disciplines; every PR is an opportunity to neglect them. Over a five-year career, the difference between the engineer who practiced and the engineer who neglected is enormous. The book has given the disciplines and the case for each; the rest is the reader's practice.


## 23.6 A closing exhortation


The reader who has finished this book has read about a lot of disciplines. The temptation is to try to adopt them all at once. This produces overwhelm and abandonment.


The discipline this book most wants to leave you with: *adopt one at a time*. Pick the discipline you find most compelling; practice it on the next month of work; integrate it into your reflexes. Then pick another. Over a year, you can deeply internalize five or six disciplines; over a career, you internalize all of them and continuously refine.


The working engineer's craft mental model is not built in a week. It is built in years of deliberate practice, one discipline at a time, with feedback from real codebases and real teammates. The book is the map; the practice is the journey.


Carmen Ortiz at Currents said something at the end of the joint migration that the team adopted as a slogan: "Craft is what you do when no one is watching." The agent is not watching; the metrics are not watching; the manager is not watching. You are watching. The discipline you apply when no one is watching is the craft you bring to the work; that craft is what compounds over years and what makes you the kind of engineer the rest of the team wants to work with.


## 23.7 Exercises


### Concept Check


**Q1.** A friend three years into their engineering career asks for your honest advice: "I want to invest in becoming a better engineer over the next 5 years. I have limited time; maybe 4 focused hours per week beyond my actual job. Which of the seven compounding disciplines (§23.1) should I invest in first, second, third? Why that order specifically for someone at year three of their career?"


Hint
Some disciplines are prerequisites for others. Some pay back faster. Your friend has limited bandwidth; sequence matters.


**Answer:**


Recommended order for a year-3 engineer with 4 hours/week:


**First: Reading old code + code review as discipline (~3 months).** These are the foundation skills (Chapters 2 + 15). A year-3 engineer is reading more code than they are writing; investing in reading skill compounds on every PR they review and every new module they explore. Practice: pick one open-source codebase to read for 30 minutes each week; in their day job, apply the Thread C checklist (Appendix D) on every AI-generated PR. Returns are immediate: better reviews, better mental models, less time lost to "what does this do?"


**Second: Tests as spec + refactoring under test (~3 months).** Once reading is sharper, the next skill is the prerequisite for safe change. Practice: on every new function, write the failing test first (even if the team does test-after); for legacy refactor work, write characterization tests before changing anything. These two disciplines compound on each other; better testing makes safer refactoring; safer refactoring teaches sharper testing.


**Third: ADRs + naming as design (~3 months).** Now the engineer has read enough code and changed enough code to know which decisions matter. Practice: write one ADR per quarter for a decision the team made; in every PR, rename one misleading name. These two are slower-payoff than the first six months — the leverage is on future readers, not on the engineer doing the work today — but they are what separates a year-5 engineer from a year-3 engineer with the same hours logged.


**Fourth: AI as collaborator + version-control craft (~3 months and ongoing).** These are skills that compound *with* the other five; doing them first without the foundation produces volume without quality. By month 10, the engineer's review and refactoring instincts can keep up with the speed an AI workflow produces, and their commit history can support the disciplined Git work that makes the rest of the team's life easier.


The order is **reading → testing → reasoning about decisions → AI collaboration**. Each builds on the prior. The mistake to avoid: investing in AI collaboration first (it is shiniest, it feels modern, it shows the fastest "look, I shipped a thing"). Without the foundation, AI collaboration produces unreviewed-plausibility debt (Chapter 19); fast output the engineer cannot maintain. With the foundation, AI collaboration is a force multiplier on durable skills.


At year 8 your friend will look back and notice that the disciplines they invested in early are the ones now feeling like reflexes; the disciplines they put off are the ones still feeling like work. That observation is the compounding.


**Q2.** Open your last merged PR. Apply the three-year question to each substantive change in it: in 2029, when an engineer (possibly not you) debugs this code at 2am during an incident, will they thank you or curse you? For each *thank* or *curse*, identify the specific feature of your code that produced the answer. Then propose one concrete change you could make to a future similar PR; *not* this one, going forward; that would shift at least one curse into a thank-you.


Hint
The three-year question is a personal audit, not a theoretical exercise. Pick the actual PR.


**Answer:** This is an open exercise; the answer is yours. A common pattern from working engineers who do this honestly:


**Likely thank-yous in a well-written PR:**


- A test that names a specific edge case (e.g., `test_refund_with_currency_mismatch`); at 2am the test name tells the engineer what the function is supposed to do.
- A clear name on a function (`validate_refund_eligibility` rather than `check`); the engineer reads the call site and knows the intent.
- An ADR linked from the PR description; when the 2am engineer wonders "why is this so complicated?", the ADR has the answer.


**Likely curses:**


- A magic number with no constant name (`if days_late > 30` rather than `if days_late > LATE_FEE_THRESHOLD_DAYS`); the 2am engineer has to guess whether 30 is a business rule or just a default.
- A function called `process` or `handle` or `data`; semantic generic, no signal about purpose.
- A bug fix with no test; the 2am engineer is debugging a regression; they cannot tell if the regression hit *this* fix or something else.
- An "ad hoc" workaround with no comment explaining what was being worked around; the 2am engineer is tempted to "clean it up" and re-introduce the original bug.


**One concrete change for future PRs**: pick one of your common curses and commit to fixing it on the next PR. For most engineers, "name one generic variable" or "add one explanatory comment near a non-obvious workaround" is the highest-leverage change to start with. You can practice all the disciplines this book describes by improving one habit at a time across PRs. The three-year question is the personal audit that surfaces which habit to improve next.


The book's argument compressed into one practice: every PR is a letter to a 2029 engineer who may be you. Write accordingly.


**Q3.** Why does the chapter argue that the "10x engineer" framing becomes obsolete in 2026-2028?


Hint
What multiplies what?


**Answer:** The 10x engineer framing assumed that some engineers were 10× more productive than others, primarily through typing speed and code-mechanics expertise. AI multiplies everyone's mechanics; the gap that came from mechanics shrinks.


The gap that remains is in skills that AI cannot multiply: strategic judgment, architectural taste, domain expertise, review discipline, communication. These are real but less amenable to the "10x" framing because their gains are harder to attribute to one person.


The future engineer who is genuinely outstanding is one whose specs are sharper, whose reviews catch more issues, whose architectural decisions are better, whose teams ship more sustainably. The variance still exists but the shape changes from "fast typist" to "wise director." "10x" is not the right vocabulary for the latter.


**Q4.** What is "discipline over dogma," and how does the book apply it?


Hint
Every rule has its reasoning and its when-to-break-it.


**Answer:** Discipline over dogma is the principle that every rule comes with its reasoning and its when-to-break-it clause. The book applies it by treating every discipline as context-dependent: TDD when appropriate (Chapter 8), feature flags when justified (Chapter 4), patterns when applicable (Chapters 12-13), rewrites when rarely (Chapter 21).


The opposite (dogma over discipline) is the failure mode: applying every rule universally, treating exceptions as moral failings, and producing engineers who follow recipes rather than think.


The deeper purpose: engineering is judgment-bound. Rules are heuristics that guide judgment; they are not substitutes for it. The engineer who knows the rules deeply enough to know when to break them is the engineer the book aims to produce.


### Application Problems


**Q5.** Take your last quarter of work and audit it against the seven disciplines. For each discipline, rate your practice on a scale of 1-5. What is the lowest-rated discipline? What is one habit you could adopt to raise it?


Hint
The lowest score is the highest leverage.


**Answer:** This is an open exercise. Common findings:


- High in coding mechanics (refactoring, version-control); lower in the more strategic disciplines (ADRs, naming as design, AI direction).
- The lowest-rated is often the one the engineer has not consciously practiced.
- A specific habit: for whichever discipline is lowest, commit to applying it once per PR for the next month. The habit becomes reflexive after a few weeks of intentional practice.


The deeper lesson: improvement in the lowest-rated discipline produces the most leverage because the other disciplines are already mostly in place; raising the floor is more valuable than raising the ceiling.


**Q6.** Choose one discipline from §23.1 to invest in deeply over the next quarter. Write a plan: what specific habits will you adopt, how will you measure progress, who will give you feedback?


Hint
A specific plan is more durable than a vague intent.


**Answer:** This is an open exercise. A reasonable plan structure:


- **Discipline chosen**: e.g., naming as design.
- **Habits to adopt**: in every PR I open, identify at least one name that could be improved and rename it; in every PR I review, comment on at least one naming decision; once a month, lead a small renaming workshop with a teammate.
- **Progress measurement**: track the renames per PR; track the team's general code-clarity perception (survey monthly).
- **Feedback source**: a senior engineer who reviews my PRs and gives feedback on naming quality.


The plan is specific enough to execute; the measurement is concrete enough to evaluate. Adjust at the end of the quarter based on what worked.


**Q7.** Lead a synthesis discussion with your team. Identify the disciplines your team practices well and the ones it neglects. What is the team's plan for the disciplines it neglects?


Hint
Team-level discussion produces team-level commitment.


**Answer:** This is an open exercise. Common findings:


- Teams typically practice 3-5 disciplines well and 2-4 poorly.
- The neglected ones often correlate (a team that does not do ADRs also does not do strong reviews because both require deliberate process).
- The team's plan should address the disciplines that block other improvements: a team that does not do ADRs is making decisions that will be re-debated; addressing ADRs unblocks better debt management, better onboarding, better review.


The team-level discussion produces commitment that individual-level commitment cannot. The disciplines compound at the team level; the practice is collective.


### Think Deeper


**Q8.** Argue: "By 2030, the craft disciplines this book describes will be largely automated; humans will direct AI at a higher abstraction level." Counter-argue: "The craft disciplines are not automatable because they require human judgment about what good means; they will remain human work."


**Discussion:** Pro-automation: AI has improved rapidly; many tasks that seemed irreducibly human in 2020 are now automated; by 2030, more will be. The craft disciplines (review, naming, ADR-writing) involve judgment but the judgment may be learnable from training data; future AI may handle them well.


Pro-human: judgment is grounded in *context* that the AI does not have: the team's history, the customer's needs, the company's strategy, the engineer's experience. Even a future AI with broader context will not have the human's lived understanding of the team's decisions. The craft disciplines remain human because the judgment is human.


The synthesis: some craft work will automate over time; some will remain human. The automated portion expands the human's leverage; the human concentrates on the part that cannot be automated. The trajectory is one of *concentration*, not *replacement*. Engineers who internalize the craft disciplines are positioned to ride the wave: as more of the lower-level work automates, their leverage on the higher-level work increases.


The 2030-honest position: AI will be more capable; the craft disciplines will be more leveraged, not less; the working engineer's value continues to compound. Investing in the disciplines now is investing in a long career.


**Q9.** Trace the book's argument from start to finish. How does each chapter contribute to the synthesis?


**Discussion:**


- **Chapter 1** establishes the frame: AI changed the equation; the disciplines that compound have shifted.
- **Chapter 2** opens the practice: reading old code is the foundation skill.
- **Chapters 3-4** are version-control craft: local and team.
- **Chapters 5-8** are testing: the foundation of all later disciplines.
- **Chapters 9-11** are refactoring: how to improve code safely under test.
- **Chapters 12-14** are patterns and architecture: the vocabulary and frame.
- **Chapters 15-16** are review and team workflow: how the code becomes maintainable across the team.
- **Chapters 17-18** are documentation and naming: how decisions and concepts persist.
- **Chapters 19-21** are debt and migrations: how to manage the inevitable accumulation.
- **Chapter 22** is the AI workflow: how to integrate the AI collaborator.
- **Chapter 23** is the synthesis: the seven compounding disciplines and where craft is going.


Each chapter builds on its predecessors. The synthesis is what emerges when all the chapters are internalized: a working engineer who has the seven compounding disciplines as reflexes, who applies them across diverse codebases and team contexts, who continues to compound their value over years.


The book's structure is the dependency order. The reader who reaches this chapter has the foundation; the practice over the next career years builds on it.


## Chapter Summary


The seven compounding disciplines (§23.1): tests as spec, refactoring under test, naming as design, ADRs, code review, version-control craft, AI as collaborator. These compound over a career; the depreciating skills (API memorization, mechanics) do not.


The three protagonists converge (§23.2) in the joint migration project. Asher (legacy, Strangler Fig), Aki (AI workflow, hexagonal), Carmen (team, async): different emphases, same disciplines.


The working engineer's craft mental model (§23.3): the three-year question, code as liability, the bottleneck moved, the codebase outlives the model, discipline over dogma, long-term thinking, vocabulary as multiplier.


Where craft is going (§23.4): AI-pair-programming as default, tests-as-spec as canonical, review focused on intent, the 10x engineer myth's obsolescence, sustained codebases as the differentiator. The compounding/depreciating barbell deepens.


The book's argument in one paragraph (§23.5): craft in 2026 is the set of disciplines that minimize the cost of reviewing, integrating, and maintaining code, which is the cost that did not collapse when AI lowered the cost of writing.


The closing exhortation (§23.6): adopt one discipline at a time; practice deliberately; integrate over years. Craft is what you do when no one is watching.


The book closes here. The disciplines are the map; the practice is the journey. The reader who internalizes the disciplines over the next five years will be the kind of engineer the next decade rewards; the reader who does not will see their value erode as AI eats the depreciating skills. The choice is yours; the time is now; the disciplines are the way.


### Three Takeaways


1. **Pick one of the seven compounding disciplines and practice it deliberately for the next month.** Not all seven; one. Whichever felt most undeveloped during your read. After a month, pick the next. Over a year you internalize five or six; over a career you internalize all seven and refine continuously.
2. **Schedule a quarterly self-audit against the disciplines.** Twenty minutes per quarter. Where am I strong? Where am I weak? What is one habit I will add next quarter? The audit is the discipline that prevents drift.
3. **Read this book again in 2028.** The tools will be different; the disciplines will not. Mentally substitute whatever your team is using; the framework holds. If a section reads stale, it is mine, not yours; the disciplines are what compound.

© Socratopia — socratopia.app← PreviousCoding with AI — The 2026 WorkflowNext →Appendices•*Three closing moves: pick one of the seven compounding disciplines and practice only that one for a month; schedule a twenty-minute quarterly self-audit; re-read this book in 2028 — the tools will be different, the disciplines won't.

Download FreeSocratopia · No reading required · No language barrier

---

# Appendices


The book ends with four appendices. Each is designed to be useful after you have finished the book, not while reading it. Keep them somewhere you can find them when you need them.


---


## Appendix A — Reading List


Fifteen books and essays that compound with this book's disciplines. Read whichever fits the discipline you are deepening.


### On testing and refactoring


1. **Kent Beck — *Test-Driven Development by Example* (2002).** The canonical TDD text. Beck himself frames TDD as a thinking tool, not a religion; this is the book Chapter 8 cites.
2. **Martin Fowler — *Refactoring: Improving the Design of Existing Code* (2nd ed., 2018).** The catalog of refactorings; far longer than the twelve in Chapter 9, but the same disciplines extended.
3. **Michael Feathers — *Working Effectively with Legacy Code* (2004).** The bridge between Chapters 9–11 and the worst real codebases. Characterization tests (Chapter 10) and "seams" are from this book.
4. **Kent Beck — *Tidy First?* (2023).** Beck's late-career reframing of refactoring as small, continuous tidying. Pairs with Chapter 20's Boy Scout Rule.


### On craft and pragmatism


1. **Andrew Hunt and David Thomas — *The Pragmatic Programmer* (2nd ed., 2019).** The 1999 first edition is the classic; the 2019 anniversary edition is current. Many disciplines in this book are descendants of Hunt and Thomas's "pragmatic" framing.
2. **John Ousterhout — *A Philosophy of Software Design* (2nd ed., 2021).** Ousterhout's "deep modules" and "tactical tornado" concepts complement Chapters 13, 14, and 19.
3. **Steve McConnell — *Code Complete* (2nd ed., 2004).** Older but durable; the granular mechanics of writing code well, beneath the architectural concerns of this book.


### On engineering organizations


1. **Will Larson — *An Elegant Puzzle* (2019)** and **Will Larson — *The Engineering Executive's Primer* (2024).** The team-level and org-level patterns behind Chapters 4, 15, and 16. Carmen's playbook at Currents reads like one of Larson's case studies.
2. **Camille Fournier — *The Manager's Path* (2017).** The other essential engineering-management text. Code review culture, mentoring, and the staff-engineer role appear throughout the book.
3. **Frederick Brooks — *The Mythical Man-Month* (1975, anniversary ed. 1995).** Still right about most things. The "no silver bullet" essay applies to AI in 2026 as well as it did to tooling in 1986.
4. **Nicole Forsgren, Jez Humble, and Gene Kim — *Accelerate* (2018).** The DORA metrics that Chapter 19 leans on for debt quantification.


### On architecture and design


1. **Eric Evans — *Domain-Driven Design* (2003).** The Ubiquitous Language concept from Chapter 18 is from this book. Evans's broader framework is heavier than most teams adopt; the naming-as-design lesson is universal.
2. **Martin Kleppmann — *Designing Data-Intensive Applications* (2017).** Architecture-shaped questions this book deliberately did not cover. Pairs with Chapter 14 when the codebase grows past a single service.
3. **Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides — *Design Patterns* (1994).** The "Gang of Four" book. Read for vocabulary; treat the implementations as 1994-Java idioms, not 2026 prescriptions. Chapter 12 covers the six patterns from this book that survived.


### On the moment


1. **Hillel Wayne — essays at hillelwayne.com.** Not a book but a body of work; Wayne's pieces on property-based testing (Chapter 6) and software engineering as a discipline (Chapter 8) are the modern complement to the older texts above. Particularly relevant: "Are We Really Engineers?" and the property-based-testing series.


---


## Appendix B — The 12 Refactorings Pocket Reference


Quick-reference card for the twelve refactorings from Chapter 9. Use it during code review; tape it to the wall.


| # | Name | Signal | Mechanical move |
|---|---|---|---|
| 1 | Extract Function | Function over 30–50 lines; sections separated by comments that read like function names | Lift the section into a named function; pass the inputs it uses; return what the caller needs |
| 2 | Inline Function | Function adds no semantic value over its body; called once; name does not clarify the call site | Replace the call with the body; delete the function |
| 3 | Rename | Name is misleading, generic, or out of date (`data`, `info`, `Manager`, `handle`) | Use the IDE's rename tool (or the agent's) — verify the change is purely mechanical, not cross-system |
| 4 | Move | Function is in the wrong file; uses more of another module's data than of its current module's | Move the function; update imports; run tests |
| 5 | Replace Conditional with Polymorphism | Long if/elif/switch on a type tag, repeated in many places | Define a protocol; one class per case implementing it; dispatch via a registry |
| 6 | Replace Magic Number with Constant | Literal value appears with no obvious meaning | Hoist to a named constant near the place of use; not every literal needs naming — only the unexplained ones |
| 7 | Extract Class | Class has methods that divide into clear sub-groups, each using a different subset of the class's fields | Split the class into one per responsibility; keep the original as a thin facade if callers depend on its public API |
| 8 | Replace Inheritance with Composition | Class inherits from another to *share implementation*, not because it *is-a* the parent | Make the parent a member rather than a base; or use a trait/mixin/dataclass approach |
| 9 | Introduce Parameter Object | Function takes 5+ parameters, some conceptually grouped | Group the cohesive parameters into a dataclass; pass the object |
| 10 | Replace Loop with Pipeline | Loop builds a list by filtering and transforming with intermediate accumulators | Convert to a comprehension, `filter`/`map`, or the language's fluent collection API |
| 11 | Combine Functions into Class | Multiple functions take the same data and operate on it in related ways | Construct a class around the data; the functions become methods; the data lives in one place |
| 12 | Decompose Conditional | Condition logic and branch action are tangled; the reader must understand both at once | Extract the condition into a named predicate; extract each branch into a named action |


**The deliberate-practice rule**: keep this card visible for the first two-to-three months. Look for the signals during every PR; apply the matching refactoring; commit it as a separate atomic commit (Chapter 3). After a quarter, the list is in your head and the card becomes unnecessary.


**The AI-Layer rule**: agents excel at the mechanical execution of all twelve. They are unreliable at recognizing *when* a refactoring applies and at the *granularity* (the agent tends to over-extract small helpers and over-apply polymorphism). The 2026 workflow is *human identifies, agent executes, human reviews* (Chapter 9 §9.13).


---


## Appendix C — Minimum Glossary


A focused, alphabetical glossary of ~55 terms the book uses repeatedly. Not the originally-planned 300-entry exhaustive reference; that scope was deferred. This minimum covers the core vocabulary a reader needs to navigate later parts of the book and to use the disciplines in conversation. The chapter reference points to the primary discussion; cross-references are noted where the term appears in multiple chapters.


**ADR (Architecture Decision Record).** A record of an architectural decision, its context, and its consequences, written once in the Nygard format (Status / Context / Decision / Consequences / Alternatives). ADRs are immutable once accepted; superseding decisions are new ADRs that reference the old one. Chapter 17 §17.3.


**Adapter (pattern).** A wrapper that translates an external system's interface into the application's expected interface. Distinct from Strategy: Adapter is about *external translation*; Strategy is about *alternative algorithms within the application*. Chapters 12 §12.2, 14 §14.2.


**Agent mode.** An AI tool configuration where the agent autonomously reads files, modifies files, runs commands, and iterates across multiple steps without per-step human approval. The human sets the goal and reviews the result. Chapter 22 §22.1.


**Atomic commit.** A commit satisfying three properties: (1) one conceptual change; (2) the tree at the commit builds and passes tests; (3) a message that states what changed and why in imperative mood. Chapter 3 §3.1.


**Boy Scout Rule.** The discipline of leaving the code a little cleaner than you found it on every PR. Improvements are small (a rename, a deleted dead branch, an extracted helper) and aligned with the substantive change. The line between Boy Scout and scope creep is *small + aligned*. Chapter 20 §20.1.


**Branch by Abstraction.** A migration pattern where an abstraction layer sits between the application and its dependency; old and new implementations satisfy the same abstraction; traffic is gradually routed to the new. Suitable for migrations at internal interfaces. Chapter 20 §20.4.


**Characterization test.** A test written after the code, with no opinion about correctness, whose purpose is to lock in current behavior so refactoring preserves it. Distinct from a regression test (which assumes the prior behavior was wrong) and a unit test (which asserts intended behavior). Chapter 10 §10.2.


**CLAUDE.md / AGENTS.md.** A file at the project root that AI agents read at the start of each session. Captures the team's conventions, anti-patterns, architectural shape, and codebase-specific gotchas. Shifts the agent's defaults toward the team's specific norms. Chapter 22 §22.4.


**Code review labels.** The four-label vocabulary (`**Blocking:**`, `**Suggestion:**`, `**Nit:**`, `**Praise:**`) for review comments, used by Carmen at Currents. The label tells the author what action is required before reading any prose. Chapter 15 §15.4.


**Code review SLA.** A documented turnaround time the team commits to for each step of the PR review cycle (first response, author response, re-review). At Currents: 4 business hours / 1 business day / 4 business hours, with escalation after 5 days. The SLA is an engineering culture artifact, not a manager metric — engineers who review promptly are enabling team velocity. Chapter 4 §4.5.


**Compounding discipline.** A skill whose value grows over a career because the world rewards more of it each year. The book's seven: tests as spec, refactoring under test, naming as design, ADRs, code review, version-control craft, AI as collaborator. Contrast: *depreciating skills* (API memorization, CRUD-filling). Chapter 1 §1.3; Chapter 23 §23.1.


**Cunningham's debt (original framing).** Ward Cunningham's 1992 definition of technical debt: a *deliberate* trade-off in which an engineer ships code that does not yet match their understanding of the domain, with the explicit intention to refactor as understanding improves. Distinct from the colloquial flattening that calls any bad code "debt." Each form of debt requires a different remediation (Chapter 19 §19.1).


**Conventional Commits.** A commit-message format with a fixed type-and-scope prefix (`feat`, `fix`, `refactor`, `chore`, etc.). Enables automatic changelog generation, automatic semver bumps, and queryable history. Chapter 4 §4.2.


**DORA metrics.** Four key delivery performance metrics from the *Accelerate* / *State of DevOps Report* research: lead time for changes, deployment frequency, change failure rate, mean time to restore. Used in this book as debt diagnostics. Chapter 19 §19.3.


**Driver port / Driven port.** In Hexagonal Architecture, *driver ports* are how the outside enters the core (HTTP routes, CLI commands, event consumers). *Driven ports* are how the core acts on the outside (database access, vendor SDKs, message publishing). Chapter 14 §14.2.


**Dummy / Stub / Fake / Spy / Mock.** The five Meszaros test doubles, in order of sophistication. Dummies satisfy signatures; stubs return canned values; fakes have working logic with shortcuts; spies record interactions; mocks add expectations to stubs. Chapter 7 §7.1.


**FC/IS (Functional Core / Imperative Shell).** Gary Bernhardt's pattern: the application's core is pure functions; an imperative shell handles I/O, side effects, and orchestration. A stricter form of Hexagonal Architecture. Chapter 14 §14.3.


**Feature flag.** A runtime conditional under external control that allows code to be shipped in a deactivated state and activated gradually after deployment. Decouples *deploying code* from *releasing functionality*. Chapter 4 §4.4.


**Four-quadrants model (of debt).** Martin Fowler's extension of Cunningham's debt framing along two axes: *deliberate* vs *inadvertent* (intentionality) and *prudent* vs *reckless* (judgment). Each of the four quadrants has a different remediation. Chapter 19 §19.2.


**Hexagonal Architecture (Ports and Adapters).** Alistair Cockburn's pattern: application's business logic at the core, external systems at the perimeter, connections via abstract *ports* (defined by the core) and concrete *adapters* (implementations). Chapter 14 §14.1.


**Mutation score.** The fraction of mechanically-generated code alterations (mutants) that the test suite detects (kills). Measures whether tests genuinely test or merely cover. High coverage + low mutation score = tests execute the lines but do not catch changes. Chapter 6 §6.4.


**Mutation testing.** A technique that mechanically alters production code in small ways (changing `&#x3C;` to `&#x3C;=`, removing a return, replacing a constant) to produce *mutants*, then runs the test suite against each. The mutation *score* is the fraction killed by the suite. Reveals whether tests genuinely test or merely cover. Chapter 6 §6.4.


**Nygard format.** The standard ADR format introduced by Michael Nygard: Title, Status, Context, Decision, Consequences, Alternatives. Used throughout the book. Chapter 17 §17.3.


**Pair programming / Mob programming.** Two engineers (or one engineer + an AI agent) working on the same code in real time, one driving and the other navigating (pair); or three+ engineers with frequent role rotation (mob). Earns its keep for complex problems, knowledge sharing, AI collaboration; overhead for routine work. Chapter 16 §16.4, §16.5, §16.6.


**Parallel paths.** The technique used in big refactors where the new and old implementations run simultaneously, with traffic routed by feature flag and outputs compared in shadow mode. Substitutes incremental risk for catastrophic risk. Chapter 11 §11.2.


**Pattern-tax.** The overhead of design patterns applied speculatively for hypothetical flexibility that never arrives. Common forms: multi-layer factories, abstract base classes with one concrete subclass, interfaces with one implementation, generic class names. Thread C lie #2. Chapter 13 §13.3.


**Port.** See *Driver port / Driven port*. The abstract interface defined by the core in Hexagonal Architecture.


**Property-based testing.** Testing by stating a property that must hold for all inputs in some class, then having the framework generate many inputs to try to falsify the property. Tools: Hypothesis (Python), fast-check (JS/TS), Proptest (Rust). Chapter 6 §6.1.


**PR template.** A standard structure for pull request descriptions: What / Why / How / Testing / Risk / Reviewer note. A forcing function for the author to think about reviewer needs. The "Why" is the most often weak and the highest-leverage to strengthen. Chapter 16 §16.2.


**Pure function.** A function with no hidden inputs or outputs beyond its named arguments and return value; given the same inputs, it produces the same output, with no side effects. The unit on which property-based testing and FC/IS depend. Stricter than "no I/O"; nondeterminism (clock reads, randomness, hidden state) also breaks purity. Chapter 14 §14.3.


**Reading with intent.** The practice of approaching unfamiliar code with a specific question in mind, with a defined exit condition (you know what counts as an answer; you stop when you have it). Distinct from reading-by-scrolling. Chapter 2 §2.1.


**Refactoring under test.** The discipline of restructuring code while a test suite continuously verifies that behavior is preserved. Tests are the oracle; a refactor that breaks tests is by definition not behavior-preserving and must be revisited. The combination of Chapter 9's twelve refactorings with Chapter 10's characterization-test pattern. Chapter 10 §10.1.


**Reflog (`git reflog`).** Git's local history of every state HEAD and branches have been in. Two retention windows: 90 days for reachable refs (`gc.reflogExpire`), 30 days for unreachable / orphaned commits (`gc.reflogExpireUnreachable`). The safety net for destructive operations like `reset --hard`. Chapter 3 §3.4.


**Repository pattern.** A pattern where each domain entity has a small typed interface (typically `find`, `save`, `delete`, and a few queries); application code depends on the interface, not on the storage technology. Makes fakes ergonomic for testing. Chapter 7 §7.3.


**Runbook.** Operational documentation for a production scenario, intended for an engineer on call at 2am. Must be specific, actionable, and tested. Components: trigger, diagnosis steps, mitigation, escalation, recovery verification. Chapter 17 §17.5.


**Semantic versioning (semver).** A versioning contract: MAJOR for incompatible API changes, MINOR for backward-compatible new features, PATCH for backward-compatible bug fixes. The right contract for libraries and CLIs; usually the wrong contract for continuously-deployed SaaS. Chapter 4 §4.3.


**Shadow read.** During a parallel-paths refactor, running both implementations in production and comparing outputs without affecting the user-facing response. Surfaces differences between old and new before traffic is routed to new. Chapter 11 §11.2.


**Snapshot testing.** A testing technique that captures the output of a function on a given input and stores it; subsequent runs compare against the stored output. Appropriate for large structured deterministic outputs where the team reads the diff. Becomes ritual (and worse than no testing) when the team approves snapshot updates without reading them. Chapter 5 §5.3.


**Spike.** A deliberate exploratory implementation, often thrown away. Used to confirm a design is viable before committing to a production-quality version. Tests come *after* the spike has revealed the right shape; tests during the spike are usually wasted. Chapter 8 §8.4.


**Spec-driven workflow.** A 2026 workflow combining tests-as-spec with agent mode: humans write failing tests as a precise spec; AI implements; humans review and iterate. The book's position: tests-as-spec is TDD with a different driver, not a new workflow. Chapter 22 §22.2; Chapter 8 §8.5.


**Strangler Fig.** Martin Fowler's pattern for migrating from one system to another: grow the new system around the old, redirect functionality piece by piece, delete the old when fully replaced. The safer alternative to the big rewrite. Chapter 20 §20.3.


**Strategy (pattern).** A pattern defining a family of interchangeable algorithms, each in its own class implementing a common interface. Distinct from Adapter: Strategy organizes a family of internal algorithms; Adapter wraps an external system. Chapter 12 §12.1.


**TDD (Test-Driven Development).** Kent Beck's discipline: write a failing test, write the minimum code to make it pass, refactor with the tests as the safety net. The cycle (red-green-refactor) is the discipline, not the order. Chapter 8 §8.1.


**Test pyramid.** The heuristic test-suite shape: ~60-70% unit tests, ~20-30% integration tests, ~5-10% end-to-end tests. Preserves CI feedback speed, localizes failures, minimizes brittleness. Variants: hourglass, diamond. Chapter 5 §5.1.


**Tests-as-spec.** A workflow where failing tests describe the desired behavior precisely; the human writes the tests; the AI implements the code that makes them pass; the human reviews. The book's position: this is TDD with the agent as the driver of the green step. Chapter 22 §22.2; Chapter 8 §8.5.


**Thread B.** A recurring sidebar in the book following the `calculate_refund` function across five maturity stages: first draft (ch-2), after first review (ch-15), after first bug (ch-19), after first refactor (ch-10), five years later (ch-23). Demonstrates how disciplines compound on the same lump of code.


**Thread C (the seven lies).** The seven characteristic patterns of bugs in AI-generated code: (1) untested edge cases; (2) over-abstraction / pattern-tax; (3) inconsistent style; (4) wrong error handling; (5) off-by-one / boundary errors; (6) hallucinated APIs; (7) plausible-looking insecure code. Appendix D consolidates the checklist. Chapter 15 §15.5.


**Three-pass technique.** A reading discipline for new codebases: first a *breadth pass* (every directory, every top-level file; output: one-page sketch); then a *depth pass* (read three or four core modules in full); finally a *query-driven pass* (extend the model per question). Most engineers skip directly to pass 3; the first two passes are what produce a model that holds across tasks. Chapter 2 §2.5.


**Three-year question.** The book's central framing: *in three years, when someone debugs this code at 2am, will they thank you or curse you?* Applied throughout to test, refactor, name, ADR, review, commit, AI session. Chapter 1 §1.6.


**Trunk-based development.** A branching model where all engineers commit to a single long-lived branch (usually `main`) multiple times per day, with feature flags hiding incomplete work. Requires fast CI, feature flags, and small PRs. Chapter 4 §4.1.


**Ubiquitous Language.** Eric Evans's principle from *Domain-Driven Design*: every concept in the domain has one name, used consistently by the code, the team, and the product documentation. Mismatches between code names and product names create translation tax. Chapter 18 §18.3.


**Unreviewed-plausibility debt.** The 2026 debt category Cunningham did not predict: code that appears correct, passes tests, and ships, but was not deeply understood by any human reviewer. Forms when AI-generated code outruns review capacity. Chapter 19 §19.4.


**Visitor (pattern).** A 1995 pattern for adding new operations to a class hierarchy without modifying the classes (double-dispatch via accept methods). Largely obsolete in 2026 languages with pattern matching over sum types; remains appropriate where the language lacks pattern matching. Chapter 13 §13.2.


---


*© SocraLab LLC. Appendices part of the published book.*


## Appendix D — AI Code Review Checklist (Thread C, Consolidated)


The seven characteristic failure modes of AI-generated code in 2026. Run through them on every AI-generated PR; the first few times this is slow, after a month it is reflexive. Bug-catch rate beats unaided review by a meaningful margin (Chapter 15 §15.5).


### The seven lies


#### 1. Plausible-but-untested edge cases


Happy-path bias. The function works for the input the agent imagined; it does not work for NaN, empty list, empty string, unicode, timezone, very large or very small numbers, negative numbers, zero.


**Ask:** *What input would I try if I wanted to break this?* If no test covers that input, the code is exposed.


#### 2. Over-abstraction (pattern tax)


`UserRepositoryFactoryProvider` when `get_user(id)` would have worked. Abstract base classes with one concrete subclass. Interfaces with one implementation. Strategy applied to a two-case conditional. Generic names: `Handler`, `Manager`, `Processor`, `Engine`.


**Ask:** *What does this abstraction add over the simpler alternative? Is there a real second case that justifies it?* If not, simplify.


#### 3. Inconsistent style with surrounding code


Different naming convention. Different error-handling idiom. Different test fixture style. Different imports. Different file organization than the rest of the codebase.


**Ask:** *Does this PR look like the rest of our codebase?* If not, the agent missed conventions — fix this PR and update CLAUDE.md so the next session does not repeat the miss.


#### 4. Missing or wrong-granularity error handling


Bare `except:` clauses. `try / except Exception` that swallows everything. `try { ... } catch (e) { console.log(e); return null; }`. Retry without backoff. Error messages without context.


**Ask:** *What does this code do when its dependency fails? Is that the right behavior?*


#### 5. Subtle off-by-one or boundary errors


Comparisons with `&#x3C;` versus `&#x3C;=` near boundaries. Loop bounds. Array indexing. Date math (especially timezone or DST). Rounding behavior. Integer division. The worst kind of bug: almost-right code.


**Ask:** *What happens at the boundary?* Mentally trace the code with inputs that are exactly at the boundary; verify the behavior matches the intent. Then mutation-test (Chapter 6).


#### 6. Hallucinated library APIs


Imports from library names you do not recognize. Function calls with signatures that look unfamiliar. Method names that sound plausible but might not exist. Deprecated or outdated API usage.


**Ask:** *Does this API actually exist?* Verify against current library documentation or by running the code locally. Special caution: typosquatted package names that look like the real library but resolve to malicious or abandoned packages — verify character-for-character.


#### 7. Plausible-looking insecure code


SQL strings concatenated rather than parameterized. Hardcoded secrets, tokens, or credentials. Weak default crypto (MD5 for passwords, ECB mode). Missing authorization checks on new endpoints. `eval` / `exec` / `os.system` / `child_process.exec` on attacker-influenced input. Unsigned webhook handlers.


**Ask:** *If an attacker controls every variable in this function, what is the worst they can do?* If you cannot answer or the answer is bad, fix or escalate to security review before merge.


### The two-minute checklist (printable)


For each AI-generated PR, run through these seven prompts in order. Each is fast; the discipline is that you actually do all seven, every time, until it is reflex:


1. **Edge cases:** What input would break this? Tested?
2. **Abstraction:** Does any layer here exist without justification?
3. **Style:** Does it look like the codebase?
4. **Errors:** What happens when the dependency fails?
5. **Boundaries:** What happens at exactly the boundary?
6. **APIs:** Are all the imports and signatures real?
7. **Security:** What does an attacker controlling the inputs achieve?


If any answer concerns you, comment **Blocking** (Chapter 15 §15.4). If you are unsure, comment **Suggestion** and ask. Do not merge until the seven prompts come back clean.


### Why this works


The seven prompts compress what an experienced reviewer does silently. The novice reviewer asks none of them; the senior reviewer asks all seven without thinking; the engineer with this checklist asks all seven deliberately and ramps to senior-level review thoroughness in a few months. The checklist is the externalized form of an internalized discipline.


---


## Appendix E — Templates


The book gives you the disciplines and the reasoning behind them. This appendix gives you the *starting artifacts* — four templates you can copy into your repo today and adapt to your team's specifics. Each template is intentionally short. The longest single template fits on one screen. Adapt rather than abandon: a too-long template that no one fills in is worse than a short one that the team uses reflexively.


### Template 1: `~/.gitmessage` — commit message template


```
# Subject: imperative mood, ≤ 50 chars, no trailing period
#
# Why this change is needed (not what it does — the diff shows that).
# Wrap at 72 chars.
#
# Refs: TICKET-123
```


Enable with `git config --global commit.template ~/.gitmessage`. From Chapter 3 §3.8 Q7.


### Template 2: `.github/pull_request_template.md` — PR description template


```
## What
&#x3C;One sentence summary of the change.>

## Why
&#x3C;The motivation. What problem does this solve? Link to ticket, ADR, or incident.>

## How
&#x3C;Brief overview of the approach. Anything non-obvious about the implementation.>

## Testing
&#x3C;What was tested. What was not. If manual testing was done, what scenarios.>

## Risk
&#x3C;What could go wrong. Rollback plan. Behind a feature flag? Which one?>

## Reviewer note
&#x3C;Specific areas the author wants reviewer attention, if any.>
```


The "Why" is the highest-leverage section and the one most often weak; treat it as required. From Chapter 16 §16.2.


### Template 3: `CLAUDE.md` (or `AGENTS.md`) — codebase conventions for AI agents


```
# Project conventions for AI agents

## Codebase orientation
&#x3C;What this project is. Where the key folders are. How to run tests.>

## Commit conventions
Use Conventional Commits.
Allowed types: feat, fix, refactor, test, docs, chore, perf, ci.
Allowed scopes: &#x3C;enumerate>.
Subject line ≤ 50 chars. Body wrapped at 72.

## PR conventions
One atomic change per PR. Target `main`. Use the template at `.github/pull_request_template.md`.
Behind a feature flag if user-visible. Flag name follows `&#x3C;scope>_&#x3C;feature>_&#x3C;verb>`.

## Naming conventions
Use domain terms (list a few critical ones: e.g. `tenant` not `customer`, `renewal` not `recurring_purchase`).
Function names are verb phrases. Predicates start with `is_` or `has_` in the positive sense.
Generic suffixes are forbidden: Manager, Handler, Processor, Engine, Service (use specific role nouns instead).

## Test conventions
Framework: &#x3C;pytest / vitest / jest / etc>.
Fixtures live in &#x3C;fixtures path>; do not introduce new test frameworks.
Prefer fakes over mocks for stateful dependencies. Use in-memory implementations in `tests/fakes/`.
Cover happy path, at least one error path, and at least one boundary case.

## Pattern preferences
Prefer plain functions to classes when a class has no state and one method.
Prefer concrete types to interfaces when there is only one implementation.
Prefer constructor injection (DI) to Singletons.
Prefer pattern matching to Visitor where the language supports it.
Introduce abstractions when a second concrete case exists, not before.

## Anti-patterns to avoid
- Do not introduce a new HTTP client; the codebase uses &#x3C;existing client>.
- Do not introduce a Singleton; use the existing DI container.
- Do not catch the base Exception type; catch specific exceptions only.
- Pattern-tax (Factory Factory, Provider Factory, single-impl interfaces) is forbidden.

## Architectural shape
We use Hexagonal Architecture (or whichever applies):
- Business logic lives in `src/core/`.
- Ports (Protocols) are defined in `src/core/ports/`.
- Adapters live in `src/adapters/&#x3C;system>/`.
- Decision logic should be pure functions in `src/core/decisions/`.

## Where to look first
- Tests are in &#x3C;tests path>.
- Domain models are in &#x3C;models path>.
- Entry points are in &#x3C;entry points path>.

## Codebase-specific gotchas
&#x3C;List specific historical decisions or risks. E.g.:
- The `legacyRoundScore` function in `src/scoring/` exists for backward compatibility with pre-2021 accounts; do not "simplify" it without reading ADR-018.
- Package `pii-redactor` looks similar to `pii-redact` (typosquatted on npm in 2024); use only the former.>
```


Adapt to your codebase. Aim for under 300 lines total. From Chapter 22 §22.4.


### Template 4: ADR — Architecture Decision Record (Nygard format)


Filename convention: `docs/adrs/NNN-short-title.md`, e.g. `docs/adrs/018-drizzle-vs-prisma.md`.


```
# ADR-NNN: &#x3C;Short decision title>

Status: Proposed | Accepted (YYYY-MM-DD) | Superseded by ADR-MMM

## Context
&#x3C;What is the problem? What are the constraints? What forces are at play?
This is where the *Why* lives. Future readers need to understand what made the
decision necessary, what the existing state was, and what would happen if no
decision were made.>

## Decision
&#x3C;What we decided. State it once, clearly, in a few sentences.>

## Consequences
&#x3C;What this decision implies — positive, negative, and neutral.
Be honest about the costs. The decision still passes the cost-benefit test;
the costs are what the team committed to live with.>

## Alternatives considered
&#x3C;What else we considered. For each: one paragraph on why we did not choose it.
The point is to record the *real* contenders, not exhaustive completeness.
A reader in 2028 should be able to see what we weighed.>
```


ADRs are immutable once accepted. Superseding decisions are new ADRs that reference the old one. From Chapter 17 §17.3.


### Template 5: Runbook — operational documentation


Filename convention: `docs/runbooks/&#x3C;scenario>.md`, e.g. `docs/runbooks/database-failover.md`.


```
# Runbook: &#x3C;Scenario name>

## Trigger
&#x3C;How is this situation detected? What alert fires? What does the dashboard look like?>

## Diagnosis (target: 5 minutes)
&#x3C;Specific steps to determine the cause. Each step should be one exact command
or one exact dashboard check. No abstractions; no "investigate the issue.">

1. &#x3C;Step 1: specific command or check.>
2. &#x3C;Step 2: specific command or check.>
3. &#x3C;Step 3: specific command or check.>

## Mitigation
&#x3C;How to stop the impact. Often distinct from fixing the root cause.
Each option should have a specific command. State the expected outcome
of each option so the on-call engineer knows when to escalate.>

- Immediate (under 1 minute): &#x3C;exact command>
- If &#x3C;cause X> suspected: &#x3C;exact command>
- If &#x3C;cause Y> suspected: &#x3C;exact command>

## Escalation
&#x3C;When to wake up someone else. Be specific about timing and who.>

If mitigation does not stabilize within &#x3C;N> minutes, page &#x3C;role> on-call via &#x3C;pager system>.

## Recovery verification
&#x3C;How to confirm the impact is resolved. Specific metrics and thresholds.>

- &#x3C;Metric 1 returns to &#x3C;threshold>.>
- &#x3C;Metric 2 returns to &#x3C;threshold>.>
- Wait &#x3C;N> minutes after metrics normalize before closing the incident.
```


Runbooks are read under stress at 2am. Specific, actionable, tested. From Chapter 17 §17.5.


---


The five templates together cover most of a team's standing artifacts. Once they are in place, the disciplines in this book have the substrate they need. The templates are starting points; teams customize and add over time. The most valuable customizations are the *codebase-specific gotchas* in CLAUDE.md and the *real production scenarios* in runbooks — both of which only your team can write.


---


---


*© SocraLab LLC. Appendices part of the published book.*


---


*This book is AI-generated and published on [Socratopia](https://socratopia.app) for personal learning only. © SocraLab LLC in the selection, arrangement, and compilation. The content is provided "as is" without warranty of accuracy, completeness, or originality, and SocraLab LLC disclaims all liability for errors or third-party intellectual property claims. Redistribution or commercial use requires written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousThe Working Engineer's Craft Mental Model + Where Craft Is Going•*The five templates are starting points for a team's standing artifacts; the most valuable customizations are codebase-specific gotchas in CLAUDE.md and real production scenarios in runbooks — only your team can write those. Want to pick one template and fill in your team's version together?

Download FreeSocratopia · No reading required · No language barrier

---