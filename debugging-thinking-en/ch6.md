# Chapter 6: The Minimal Reproducible Example


You've been debugging a problem for an hour. The application is huge — thousands of files, dozens of services, millions of lines of code. The bug lurks somewhere in this vast ecosystem, and every time you try to isolate it, the complexity overwhelms you. There are too many moving parts, too many interactions, too many possible causes.


Now imagine you could wave a magic wand and strip away everything irrelevant — every service, every module, every line of code that doesn't contribute to the bug. What would be left? Maybe 20 lines. Maybe 5. Maybe a single function call with the wrong argument. That tiny, stripped-down version that still shows the bug — that's a **minimal reproducible example**, and creating one is often the fastest path to understanding and fixing a bug.


## 6.1 What Is a Minimal Reproducible Example?


### Definition: Minimal Reproducible Example (MRE)


A minimal reproducible example (also called a minimum working example, MVCE, or reprex) is the smallest possible piece of code, configuration, or system setup that still demonstrates the bug. It contains *only* the elements necessary to trigger the problem — nothing more.


In plain language: strip away everything that isn't the bug. If you can remove a line, a file, a service, a configuration option, and the bug still appears — remove it. When you can't remove anything else without the bug disappearing, you have your MRE.


An MRE has three properties:


1. **Minimal**: It's as small as possible. No extra imports, no extra functions, no extra services. Every remaining element is necessary.
2. **Reproducible**: It produces the bug consistently. Someone else could follow your setup and see the same problem.
3. **Complete**: It includes everything needed to reproduce the bug. No missing dependencies, no assumed context, no "and then you have to do this other thing too."


## 6.2 Why MREs Are So Powerful


The MRE is a debugging technique, but it's also something more: it's a *thinking* technique. The process of building an MRE often *solves the bug*, because simplification forces you to confront every component and ask "is this necessary?"


Here's why:


**Simplification reveals the cause.** When you strip away layers of complexity, the bug has fewer places to hide. In a 10,000-line application, the bug could be anywhere. In a 20-line MRE, you can read every line and understand every interaction. Often, by the time you've finished building the MRE, the cause is obvious.


**Removal is a test.** Each time you remove a component and check if the bug persists, you're running a binary search (Chapter 5) — eliminating that component as a contributor. If removing the database connection doesn't affect the bug, the database is innocent. If removing a specific import makes the bug disappear, that import is involved.


**MREs clarify your thinking.** The act of deciding what to keep and what to remove forces you to understand the system. "Do I need this middleware? What does it do? Could it be relevant?" These questions are debugging questions — you're investigating the system's behavior at a detailed level.


**MREs are shareable.** If you can't solve the bug yourself, an MRE is the most effective way to ask for help. It lets someone else reproduce the bug without understanding your entire codebase. This is why StackOverflow requires minimal examples — it's not pedantry, it's recognition that MREs are the most efficient communication format for bugs.


## 6.3 Building an MRE: The Subtraction Method


There are two approaches to building an MRE:


**Top-down (subtraction):** Start with the full system and remove things one at a time until you have the smallest version that still has the bug.


**Bottom-up (addition):** Start from scratch and add things one at a time until you can reproduce the bug.


The subtraction method is usually faster when the bug is in an existing system:


**Step 1:** Make a copy of the project (or a branch). You're going to be destructive.


**Step 2:** Remove the largest chunk you can think of that seems unrelated to the bug. Delete an entire module, disable a service, comment out a large block of code. Test — does the bug still occur?


- If yes: that chunk was irrelevant. Leave it removed and continue.
- If no: that chunk is involved. Put it back and try removing a smaller piece from within it.


**Step 3:** Repeat until you can't remove anything without the bug disappearing.


**Step 4:** Simplify what remains. Replace complex data with hardcoded values. Replace real API calls with static responses. Reduce nested logic to flat sequences if possible.


Let's walk through an example:


> **Bug:** An API endpoint returns a 500 error when called with certain inputs.


Starting point: a full web application with 50 routes, a database, authentication, logging, caching, and rate limiting.


1. Remove all routes except the failing one. Bug persists? Yes → 49 routes eliminated.
2. Remove authentication middleware. Bug persists? Yes → auth is irrelevant.
3. Remove logging. Bug persists? Yes → logging is irrelevant.
4. Remove caching. Bug persists? No! → caching is involved.
5. Put caching back. Remove rate limiting. Bug persists? Yes → rate limiting is irrelevant.
6. Now: one route + caching. Simplify the route to its minimum — replace the database query with hardcoded data. Bug persists? Yes → the database is irrelevant.
7. Simplify the caching configuration — use defaults instead of custom settings. Bug persists? No! → the custom cache settings are the cause.
8. MRE: one route + one custom cache setting. The cache TTL is set to `0`, which causes a division-by-zero in the cache invalidation logic.


Seven steps. Started with a 50-route application; ended with a 10-line reproduction. The cause was invisible in the full system but obvious in the MRE.


## 6.4 Building an MRE: The Addition Method


The addition method works best when you suspect a specific component but aren't sure how it interacts with the rest:


**Step 1:** Create a blank project. Literally empty.


**Step 2:** Add the minimum code needed to trigger the area where the bug lives. Just the one function, the one API call, the one component.


**Step 3:** Run it. Does the bug appear?


- If yes: you've already found the MRE. The bug is in this isolated component.
- If no: the bug needs something else. Add the next most likely dependency.


**Step 4:** Repeat until the bug appears. The last thing you added is (at least partly) responsible.


The addition method is particularly useful for bugs that involve interactions between components. Each addition lets you ask: "Does adding THIS make the bug appear?"


## 6.5 The "Is This Part Necessary?" Test


The core mental discipline of building an MRE is asking, for every component: **"Is this part necessary for the bug?"**


This question has four possible answers:


1. **Definitely unnecessary.** The component is completely unrelated (e.g., the email sending module has nothing to do with a CSS layout bug). Remove it.


2. **Definitely necessary.** The bug disappears when you remove this component. Keep it.


3. **Possibly necessary.** You're not sure. Test it — remove the component and check.


4. **Necessary but simplifiable.** The component is needed, but a simpler version would work. Replace the real database with an in-memory store. Replace the real API with a mock. Replace 1000 lines of business logic with 10 lines that produce the same data.


Category 4 is where most of the power lies. Often, a bug requires a database connection, but it doesn't require YOUR database with YOUR data. A mock database with one table and one row might reproduce the bug just as well — and be far easier to reason about.


### Common Misconception


**"Building an MRE is a waste of time — I should just fix the bug directly."** This is almost always wrong. Building an MRE typically takes 15-30 minutes and often *reveals* the bug in the process. "Fixing the bug directly" without understanding it often takes hours and frequently results in a fix that addresses a symptom rather than the root cause. The MRE investment pays for itself many times over. Think of it this way: would you rather search for a needle in a haystack, or first remove all the hay?


## 6.6 MREs for Different Bug Types


### Web Application Bugs


Strip the application down to: one page, no authentication, hardcoded data, and the minimum CSS/JS needed.


```
&#x3C;!-- MRE: button click handler doesn't fire on mobile -->
&#x3C;!DOCTYPE html>
&#x3C;html>
&#x3C;body>
  &#x3C;div onclick="alert('clicked')">Click me&#x3C;/div>
&#x3C;/body>
&#x3C;/html>
```


This MRE reveals: a `&#x3C;div>` with an `onclick` handler doesn't reliably fire on mobile devices. The fix: add `cursor: pointer` CSS or use a `&#x3C;button>` element instead. You'd never find this in a full application with hundreds of elements — but in a 5-line MRE, it's obvious.


### API Bugs


Strip to: one endpoint, no middleware, hardcoded response.


```
// MRE: API returns empty body despite data
const express = require('express');
const app = express();
app.get('/data', (req, res) => {
  res.json({ items: getItems() });
});
app.listen(3000);

function getItems() {
  const items = fetchFromDB();
  // Bug: forgot to return!
  // items is fetched but not returned
}
```


The MRE makes the missing `return` statement obvious. In the full application with 50 endpoints and layers of middleware, this would be much harder to spot.


### Data Processing Bugs


Strip to: one transformation step, one row of data.


```
# MRE: prices are wrong after currency conversion
price = 19.99
rate = 1.13
converted = round(price * rate, 2)
# Expected: 22.59
# Actual: 22.59 — wait, this works?

# Try with the ACTUAL problematic value:
price = 0.1 + 0.2  # 0.30000000000000004
converted = round(price * rate, 2)
# Now the floating point error propagates
```


By stripping to one calculation, the MRE reveals that the issue isn't in the conversion logic but in how the price is computed upstream — floating-point arithmetic is creating imprecise values that then get amplified by the conversion.


### Everyday Troubleshooting


The MRE principle extends beyond software into any domain where complexity obscures a problem. If your bread always comes out flat and dense, you have a reproducibility problem in your kitchen — but you can still build an MRE: set aside your complex recipe with twelve ingredients and special techniques. Bake the simplest possible loaf: flour, water, yeast, salt, and nothing else. If the simple loaf rises correctly, your problem is somewhere in the extra ingredients or steps. If the simple loaf is also flat, you've isolated the failure to the fundamentals — temperature, yeast freshness, or flour type. That plain loaf is your MRE: the minimum setup that still shows the failure.


The same approach applies to debugging a network connection, a car that won't start, or a workout routine that stopped producing results. Strip out the variables one at a time, test each removal, and converge on the minimum configuration that still shows the problem.


## 6.7 When the MRE Process IS the Fix


Sometimes, the act of building an MRE solves the bug before you finish:


**Scenario 1: The disappearing bug.** You start removing components, and the bug disappears when you remove module X. You put module X back and the bug returns. You've found the culprit without finishing the MRE.


**Scenario 2: The obvious cause.** You strip the code down to 15 lines and the bug is on line 8 — a simple typo, a wrong operator, a missing condition. The MRE made it visible.


**Scenario 3: The "wait, that can't be right" moment.** While deciding what to remove, you look at a component closely for the first time and realize it's doing something unexpected. "Why is this function mutating its input? That shouldn't be happening." The investigation into what to keep and remove forces you to actually read the code — something you might have been avoiding in the full system because the codebase is intimidating.


This is why the MRE is not just a debugging technique — it's a *forcing function for understanding*. You can't build an MRE without understanding what each component does, and that understanding is often exactly what you need to find the bug.


## 6.8 Debugging Mystery: The Sorting Surprise


**Debugging Mystery: Why Does Sorting Break the Search?**


A web application has a list of products with search and sort functionality. Users report that after sorting the product list by price, the search feature stops working — searching returns no results even for products that are clearly visible in the list.


**Clues revealed step by step:**


**Clue 1:** Building an MRE — a simple HTML page with a JavaScript array of 5 products, a sort function, and a search function — reproduces the bug. The search works before sorting and breaks after sorting.


**Clue 2:** Adding `console.log(products)` after sorting shows the products array looks correct — all products are present and in price order.


**Clue 3:** The search function searches a SEPARATE array called `searchIndex` that was built when the page loaded. Sorting mutates the main array but `searchIndex` still references the original order. The search function compares by array index.


**Your task:** What's the root cause, and how would the MRE have helped you find it faster than debugging the full application?


**Solution:** The search function uses array indices to match products. When the page loads, `searchIndex[0]` maps to the first product in its original order. After sorting, `products[0]` is a different product (the cheapest), but `searchIndex[0]` still points to the original first product. The index mismatch means searches look up the wrong products. The fix: either rebuild the search index after sorting, or use product IDs instead of array indices for matching.


The MRE helped because: in the full application, the search and sort systems are in separate files with layers of abstraction. The index-based mapping is hidden behind function calls. In the 30-line MRE, both systems are visible on one screen, making the shared-index dependency obvious.


## 6.9 Exercises


### Concept Check


**Q1.** Define the three properties of a minimal reproducible example: minimal, reproducible, and complete. Why is each important?


**Answer:** (1) **Minimal** — contains only elements necessary for the bug. Important because extra elements hide the cause and waste investigation time. (2) **Reproducible** — produces the bug consistently. Important because you need to test whether your changes fix the bug, and intermittent reproduction makes testing unreliable. (3) **Complete** — includes everything needed so someone else can reproduce it. Important because if you're asking for help (or even if you're debugging tomorrow after losing context), missing pieces prevent reproduction and waste time reconstructing the setup.


**Q2.** Explain the difference between the subtraction method and the addition method for building an MRE. When would you use each?


**Answer:** **Subtraction** starts with the full system and removes components until only the bug-relevant parts remain. Use this when you have a working (buggy) system and want to trim it down — most practical debugging scenarios. **Addition** starts from nothing and adds components until the bug appears. Use this when you suspect a specific component/interaction but need to confirm it, or when the full system is too complex to effectively subtract from (too many dependencies, too coupled to remove things cleanly). Subtraction is usually faster for application-level bugs; addition is better for library/framework bugs or interaction bugs.


**Q3.** Why does the process of building an MRE often reveal the bug before the MRE is complete?


Hint
Think about what mental operations you perform when deciding what to keep and what to remove.


**Answer:** Building an MRE requires you to examine each component and decide "is this necessary for the bug?" This examination forces you to: (1) Actually read and understand code you might have been skimming. (2) Think about each component's role and interactions. (3) Test hypotheses constantly (each removal is a test). (4) Confront assumptions — "I assumed this module was irrelevant, but removing it fixes the bug." This intensive engagement with the code naturally surfaces the root cause. It's essentially a structured version of the debugging loop (Chapter 2) where each subtraction step is a hypothesis test.


**Q4.** How does building an MRE relate to binary search debugging (Chapter 5)?


**Answer:** Each removal step in MRE construction is a form of binary search. When you remove a component and check if the bug persists, you're splitting the system into "this component" and "everything else" and determining which side the bug lives on. The subtraction method is essentially binary search applied to the *component space* rather than to code lines or commits. The main difference: binary search implies a systematic halving strategy, while MRE construction often removes the largest or most suspicious chunk first (which may not be exactly half). But the core principle — eliminate half the possibilities with each test — is the same.


### Application Problems


**Q1.** A React application has a bug: a form validation message appears immediately when the page loads, instead of waiting until the user submits the form. The application has 40 components, Redux state management, custom hooks, and a CSS-in-JS library. Describe, step by step, how you would build an MRE for this bug using the subtraction method.


Hint
Start by identifying what's definitely unrelated. The bug is about form validation timing — what can you immediately exclude?


**Answer:** Step-by-step MRE construction:


1. **Remove all non-form pages/routes.** The bug is in the form — the other 35 pages are irrelevant. Test: does the bug persist with only the form page? Almost certainly yes.


2. **Remove unrelated services.** Authentication, analytics, notifications — none of these affect form validation rendering. Remove them all.


3. **Simplify the form.** If the form has 15 fields, reduce to 2 — one that has validation and one that doesn't. Test: does the validation message still appear on load?


4. **Remove CSS-in-JS.** Replace styled components with plain HTML. If the bug persists, CSS isn't involved.


5. **Simplify state management.** Replace Redux with local component state (`useState`). If the bug persists, Redux isn't the cause. If it disappears, the Redux state initialization is involved.


6. **Remove custom hooks.** If the form uses `useFormValidation()`, inline its logic directly. This exposes the validation trigger logic.


7. **Examine what's left.** At this point you likely have: one component, one form field, one validation rule, and local state. The bug is now in ~30 lines of code. The most likely cause: the validation is triggered on render (in a `useEffect` without proper dependency array, or the initial state already includes validation errors) rather than on submit.


**Q2.** You're trying to ask for help on StackOverflow about a bug where your Python script crashes when reading a specific CSV file. The CSV is a 50MB file with 200,000 rows and 45 columns from a production database. How would you create an MRE that's appropriate for posting publicly? What concerns do you need to address beyond minimality?


**Answer:** Creating a public MRE from production data requires several steps:


**Step 1 — Minimize the data:**


- Start with the full CSV. Does the bug occur with just the first 100 rows? 10 rows? 1 row?
- Once you find the minimal row count, check: does the bug occur with just the relevant columns? Remove columns until only the necessary ones remain.
- Goal: a CSV with maybe 3 rows and 3 columns that still shows the bug.


**Step 2 — Anonymize/synthesize the data:**


- NEVER post production data publicly. Replace real values with synthetic ones that have the same characteristics. If the bug is caused by a special character in a name field, create a fake name with that character.
- Ensure the synthetic data still reproduces the bug.


**Step 3 — Minimize the code:**


- Strip the script to only the CSV reading and the failing operation. Remove all business logic, error handling, and output formatting that isn't related to the crash.


**Step 4 — Make it complete:**


- Include the CSV data inline (embed it as a string or multiline variable) so the MRE is self-contained — the reader shouldn't need to download a file.
- Include the exact Python version and library versions.
- Include the exact error message and stack trace.


**Concerns beyond minimality:** (1) **Privacy/security** — no real names, emails, financial data, or proprietary information. (2) **Licensing** — don't post proprietary code; recreate the minimal logic. (3) **Completeness** — inline the data so readers can copy-paste and run it immediately.


### Think Deeper


**Q1.** There's a philosophical tension in MRE construction: removing components can eliminate the bug by removing its *trigger* rather than its *cause*. For example, if the bug is a race condition that only manifests under high load, reducing to an MRE with minimal load might make the race condition disappear. How would you handle this?


**Discussion:** This is a real and important limitation of the MRE approach. Several strategies:


**Preserve the trigger conditions.** When simplifying, ask "is this component necessary for the bug?" but ALSO "is this component necessary for the CONDITIONS that trigger the bug?" If high load is the trigger, maintain the load level while simplifying everything else. Use a load-testing tool on your simplified system instead of trying to reproduce with a single request.


**Simulate the trigger.** You might not need real load — you might need to simulate the specific condition. For a race condition, adding explicit thread interleavings or `sleep()` calls can force the timing that triggers the bug without requiring the full system load.


**Use the MRE as a confirmation tool.** Build the MRE to test your HYPOTHESIS about the cause, not just to reproduce the symptom. If you suspect a race condition in module X, build a minimal test that specifically tests module X under concurrent access — even if the original bug requires the full system to manifest naturally.


**Accept that some bugs resist minimization.** Distributed system bugs, performance bugs under load, and emergent behavior bugs may require near-production conditions to reproduce. For these, the MRE approach shifts from "build a tiny reproduction" to "identify and isolate the relevant subsystem while maintaining realistic conditions."


**Q2.** StackOverflow's requirement for minimal reproducible examples is sometimes criticized as gatekeeping — requiring expertise that beginners don't have in order to get help with problems that experts would solve easily. Do you agree? How would you balance accessibility with the practical benefits of MREs?


**Discussion:** There's truth to the criticism. Building a good MRE requires:


- Understanding what components are relevant (which is hard if you're a beginner)
- Knowing how to strip a project down (which requires knowing how it's built)
- Being able to test each removal (which requires knowing how to run the system)


A beginner who can't build an MRE is often in a catch-22: they need help because they don't understand the system, but they need to understand the system to ask for help effectively.


However, the MRE requirement also *teaches* debugging. Many StackOverflow users report that they solved their own problem while building the MRE to ask about it. The requirement is not just gatekeeping — it's a forcing function for the kind of thinking that solves bugs.


Balance: Communities could (1) offer help building MREs rather than just rejecting questions without them, (2) provide templates for common MRE patterns, (3) accept "I tried to minimize but here's the smallest version I could make, which is still X lines" — honest effort even if imperfect, (4) have experienced users help refine poorly-minimized examples rather than closing questions.


The deeper point: MREs are a communication skill. Like all skills, beginners need guidance, not just standards.


## Chapter Summary


The minimal reproducible example is one of the most powerful debugging techniques because it attacks the fundamental obstacle in debugging: complexity. By systematically removing everything irrelevant — through subtraction (removing from the full system) or addition (building up from nothing) — you reduce the problem to its essence. Often, this process itself reveals the cause, because simplification forces you to examine every component and ask "is this necessary?" This technique complements binary search (Chapter 5): where binary search narrows WHERE the bug is, the MRE narrows WHAT the bug is by stripping away everything that isn't the bug.


Back to our running mystery — the login bug with some users unable to authenticate. If we were to build an MRE, we'd want the simplest possible login form, the simplest possible server, and the simplest possible authentication check. We'd need a test user whose password fails. By applying the "is this necessary?" test to the failing passwords themselves, a pattern emerges: passwords with special characters — `&#x26;`, `#`, `@`, `+` — always fail. Simple alphanumeric passwords always succeed. The MRE has given us a critical clue: the bug involves special characters. In Chapter 8, we'll work backwards from this clue to trace exactly where those special characters get lost between the user's keyboard and the server's comparison.

© Socratopia — socratopia.app← PreviousBinary Search DebuggingNext →Rubber Duck Debugging and the Power of Explanation•*Next bug report you file — private or public — lead with the MRE. You'll get answers faster and sometimes solve it yourself while writing it.

Download FreeSocratopia · No reading required · No language barrier