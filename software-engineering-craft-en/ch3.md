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