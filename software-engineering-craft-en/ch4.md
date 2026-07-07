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