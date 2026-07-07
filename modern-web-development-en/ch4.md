# Chapter 4: Why React Won (and What That Costs)


Open any production web app in 2026 — at *Currents*, at *Loom*, at *Sketchpad*, and at nine out of ten companies you would consider applying to — and you will find React. Not Vue. Not Svelte. Not Angular. Not Solid. React. State of JS 2024 shows React remains dominant, with Vue and Svelte as the most-discussed alternatives; every other choice is in single-digit territory among professional respondents.


This is a fact worth taking seriously instead of skipping over. React won. The question for an honest book is: *why*, and *what are we paying for it?* Frameworks win for reasons that are sometimes technical, sometimes social, and almost always a mix. Picking a stack without understanding why involves accepting tradeoffs you cannot articulate.


This chapter does three things. First, it walks the 2013–2026 history honestly — what was the world before React, what did React change, and what came after. Second, it states the component model in one paragraph without referring to any framework, so you can recognize the *idea* across implementations. Third, it itemizes React's costs — they are real, and they show up in your code every day — and tells you when React is not the right tool. By the end you should hold two thoughts at once: *React is the 2026 default for good reasons; React is also a set of tradeoffs you live with.*


## 4.1 The Twelve-Year History, Honestly


To see why React won, you have to remember what came before. In 2013, building a web UI was an exercise in coordination: you wrote HTML that the server rendered, then JavaScript that mutated the HTML in response to events. Every interaction was a "find the right DOM node, then write the right code to change it." Large apps drowned in this coordination — the bigger the UI, the more places mutated each other, and the more bugs that came from one mutation being out of sync with another.


### 2010–2013: jQuery and Backbone


jQuery (peak ~2011) ruled the early web for one reason: it made DOM manipulation tolerable across browsers. `$('.btn').on('click', fn)` worked. But jQuery itself was not a framework — it had no opinion about how state should flow, where data should live, or how a large app should be structured. Teams built large jQuery apps, but the structure was idiosyncratic per team, and the code typically rotted past 10,000 lines.


Backbone.js (released 2010) added a thin model-view-collection structure to jQuery. It was the first popular attempt at a "frontend MVC." Backbone's contribution was real — separation of model state from view code, event-driven re-renders — but its rendering model was still manual: when a model changed, you wrote a `render()` method that re-stamped the view's HTML and reattached event listeners. As models grew, render methods grew, and re-render bugs grew with them.


### 2013–2015: Angular 1, Ember, and the framework wars


Angular 1 (released 2010, popular 2013–2015) was Google's bet on a full-featured frontend framework with two-way data binding, dependency injection, directives, and a templating language. For about 18 months it looked like the future. Then teams hit the limits: two-way data binding made it nearly impossible to reason about *where* a state change came from; performance degraded as the digest cycle grew; the templating language fought the JavaScript ecosystem; the migration from Angular 1 to Angular 2 (a complete rewrite) burned community trust irrecoverably.


Ember.js (2011) made a different bet (convention-over-configuration, like Rails) and built a loyal but small following. It survives in 2026 in pockets (LinkedIn famously uses it), but it never crossed into mainstream.


### 2013: React appears


Facebook open-sourced React in May 2013 at JSConf US. The initial reaction was skepticism: JSX (JavaScript embedded with HTML-like syntax) violated the "separation of concerns" doctrine the web community had spent a decade preaching. The talk was met with applause and equal-measure puzzlement.


What React actually shipped was three ideas, each individually unremarkable, that combined to change the field:


1. **Components as functions of state**. A component is a function that takes input (props), reads from state, and returns a description of UI. Render the same inputs, get the same output — pure as long as state is local.


2. **The virtual DOM**. Render produced not real DOM nodes but a JavaScript description of the desired tree. React's reconciler computed the diff between the new tree and the previous tree and applied only the changes. Developers stopped writing imperative DOM mutations entirely.


3. **One-way data flow**. Data flowed top-down: parents passed props to children; children fired events back up. No two-way bindings, no mysterious magic.


The combination was the breakthrough. You wrote "what the UI should look like given state X," and React figured out how to get there. The cognitive load on the developer dropped dramatically. Apps that would have been thousands of lines of jQuery-style coordination became hundreds of lines of declarative components.


### 2015–2018: Redux, Hooks, and the maturation


For its first few years, React shipped with a known weak spot: state management for large apps. Local state in components worked fine; sharing state across many components required either prop-drilling (passing values through many layers) or third-party libraries (Flux, Redux, MobX). Redux (2015) became dominant by accident — Dan Abramov's three-day-conference-talk-as-library hit the sweet spot of "predictable state with a single source of truth" — and for the next several years, "React + Redux" was the default enterprise stack.


The next inflection came in 2018: Hooks. The original React component model used classes (`class MyComponent extends React.Component`) with `state`, `props`, and lifecycle methods (`componentDidMount`, `componentDidUpdate`). Hooks rewrote the model around functions: `useState`, `useEffect`, `useMemo`. The mental model shifted from "component lifecycle events" to "function-call composition." Hooks are now the canonical model; classes are legacy. Hooks have flaws — the dependency-array trap, stale closures, the rule-of-hooks restrictions — but the trade has been worth it.


### 2019–2022: The framework explosion


By 2019, React's dominance was clear but its limits were visible. Two pressures emerged.


First, the *meta-framework* problem: React was a library, not a framework; it didn't tell you how to do routing, data fetching, SSR, code splitting, image optimization, or any of the dozen other concerns a real web app has. Teams ended up assembling each app's stack from a dozen libraries (React Router, react-helmet, react-query, Next.js, react-image, Suspense polyfills…). This was good for flexibility, bad for consistency. **Next.js** (2016) was the first credible "React, but with the framework parts included" answer; by 2020 it had become the de-facto React framework. **Remix** (2021) and **Gatsby** (which faded) competed for the same niche.


Second, the *runtime cost* problem: React shipped a meaningful amount of JavaScript to the browser, and hydration (the work of attaching React behavior to server-rendered HTML) was expensive. New entrants — **Svelte** (compile-away), **Solid** (fine-grained reactivity), **Qwik** (resumability), **Astro** (zero-JS by default) — each picked a specific aspect of React's runtime cost and built a framework optimized for it. The competitive pressure forced React itself to evolve.


### 2022–2024: Server Components and the rethink


React Server Components (RSC), introduced experimentally in 2020 and stable in 2023, were React's response to the competitive pressure. The idea: components can run on the server during rendering, fetch data directly, and stream their output as part of the HTML. They do not ship to the client. Hydration costs only what the *client* components actually use. RSC is the largest architectural change to React since its launch.


Next.js 13 (2022, app router) shipped RSC as the default model. Next.js 14 and 15 hardened it. By 2025, RSC was no longer "experimental, opt-in"; it was the recommended baseline for new Next.js apps and several other meta-frameworks (Waku, Redwood) had adopted similar models.


### 2024–2026: React 19, the Compiler, and consolidation


React 19 (2024) shipped four substantial changes. First, the `use()` hook for unwrapping Promises and Context — a unifying primitive that streamlined Suspense. Second, Actions, a model for handling form submissions and async state transitions. Third, `useOptimistic` and `useActionState`, hooks designed around Actions. Fourth, the React Compiler (separately released, opt-in in 2024, on-by-default in many 2025 codebases), an automatic memoization pass that obviates most manual `useMemo` and `useCallback`.


By 2026, the React stack has consolidated. The "React vs the alternatives" debate has cooled because the alternatives have either narrowed their pitches (Svelte and Solid as specialty choices), pivoted to compatibility (Vue's composition API now mirrors hooks closely), or stayed as platforms-for-experts (Qwik). React has not won by being technically perfect; it has won by adopting the best ideas its competitors pioneered while maintaining a massive community, library ecosystem, and corporate backing.


## 4.2 The Component Model in One Paragraph


Strip away the framework names. What does the component model actually mean?


A **component** is a function that takes inputs (props), reads from some local state, returns a description of UI, and possibly schedules side effects. The framework is responsible for: calling the function with the right inputs, comparing outputs across renders, applying the difference to the actual UI, and managing the side effects. The developer writes "what UI should look like given inputs"; the framework figures out "how to get there."


That paragraph describes React. It also describes Vue (with the composition API), Solid, Svelte 5 (with runes), Preact, Inferno, and a dozen others. The component model is the genuinely powerful idea; the framework competition is fights over how best to implement it.


### Why declarative beats imperative


Consider the same UI in two styles. The imperative version (jQuery-era):


```
const list = document.querySelector('#episodes');
list.innerHTML = '';
for (const episode of episodes) {
  const li = document.createElement('li');
  li.textContent = episode.title;
  if (episode.isPlaying) li.classList.add('playing');
  li.addEventListener('click', () => playEpisode(episode.id));
  list.appendChild(li);
}
```


And the declarative version:


```
function EpisodeList({ episodes }: { episodes: Episode[] }) {
  return (
    &#x3C;ul>
      {episodes.map(ep => (
        &#x3C;li
          key={ep.id}
          className={ep.isPlaying ? 'playing' : ''}
          onClick={() => playEpisode(ep.id)}
        >
          {ep.title}
        &#x3C;/li>
      ))}
    &#x3C;/ul>
  );
}
```


Two differences matter. First, the imperative version has to *clear and rebuild* the entire list on every update — or write more code to compute diffs by hand. The declarative version describes the desired state; the framework computes the diff. For a 1000-item list with one item changed, the imperative version rebuilds 1000 nodes; the declarative version updates one.


Second, the imperative version mixes "what" (the list structure) with "how" (DOM operations, event attachment). The declarative version separates them: the *what* is pure rendering; the *how* is the framework's job. As the UI grows, the *how* stays fixed (it's the framework's code) while the *what* grows linearly with the feature set. This is the productivity story React tells, and it is essentially true.


### Definition: Pure Render Function


A component's render is **pure** if, given the same props and state, it produces the same output and triggers no side effects during rendering. Purity is the property that lets the framework call render repeatedly (during reconciliation, during Concurrent Mode tearing, during dev StrictMode double-invocation) without breaking anything.


In plain language, this means: render returns UI; render does not mutate anything outside itself; render does not perform I/O. Side effects happen in `useEffect`, in event handlers, in Server Actions — not in render. Violating purity produces flaky bugs that are hard to reproduce and harder to fix.


### Why one-way data flow beats two-way


Two-way data binding (Angular 1, Vue 2's `v-model`) was a 2014–2018 fad. The pitch: bind a variable to a UI element; when one changes, the other updates automatically. In practice, two-way binding made it hard to know *where* a change came from — when a value mutated, did the user change the UI, did some code change the model, did some derived computation update?


One-way data flow inverts this: data flows top-down through props; events flow bottom-up through callbacks. To change state, you call a setter; the setter changes the state; React re-renders the tree; the new state propagates down via props. Every state change has *one* origin, traceable to one line of code. The mental model is harder to learn but vastly easier to maintain.


By 2020, every major framework had adopted one-way flow as the default. Vue 3's composition API works this way; Svelte 5's runes work this way; Solid works this way. Two-way binding survives as a convenience for form inputs (where it's harmless), and that's it.


## 4.3 The Real Costs


Now the honest part. React is not free.


### Cost 1: JavaScript bundle size


A blank React 19 app, with React DOM, ships approximately 40–55 KB of JavaScript gzipped depending on bundler and tree-shaking (a representative blank-app number is ~45 KB) before you write a line of code. That's the floor — your app sits on top. Add a router (~10 KB), a state library (5–30 KB), an icon library (5–50 KB), a form library (10–25 KB), a UI component library (50–200 KB), and you are routinely shipping 200–400 KB of compressed JavaScript to render a page that may not need most of it.


For comparison: a Svelte app's runtime is ~3 KB; a Solid app's runtime is ~7 KB; an Astro page that doesn't use any framework can ship ~0 KB of JS. React is heavy.


Mitigations: code splitting (Chapter 3 §3.4), tree-shaking (most libraries are tree-shakeable in 2026), React Server Components (Chapter 7) which entirely eliminate ship-to-client costs for server-only components, and aggressive use of dynamic imports for rarely-used features. With discipline, a 2026 React app can keep first-load JS under 100 KB. Without discipline, it balloons fast.


### Cost 2: Hydration


Hydration is the work React does when a server-rendered page arrives in the browser: it walks the rendered HTML, attaches event listeners, restores component state, and brings the page to interactive. Hydration is *not free*. For a page with 1000 interactive elements, hydration may take 200–500 ms on a mobile device. During that window, the page is visible but unresponsive — clicks queue or are dropped.


React 18+ introduced selective hydration and streaming SSR, both of which mitigate but don't eliminate the cost. React Server Components push the lever further by ensuring that server-only components are never hydrated at all. By 2026, hydration cost is manageable for most apps but still a concern for the largest ones.


### Cost 3: Mental model complexity


React has accumulated complexity over twelve years:


- Class components (legacy but still in many codebases).
- Hooks rules (no conditional hooks, no hooks in loops).
- The dependency-array trap of `useEffect`.
- Stale closures.
- Concurrent rendering semantics (transitions, deferred values).
- Server Components versus Client Components versus shared modules.
- Streaming and Suspense boundaries.
- Server Actions and the `use server` directive.
- React Context's performance pitfalls.
- The Compiler's auto-memoization and how to verify it.


Each of these is learnable. Together they form a real cognitive load. A new hire in 2026 starting on a React codebase takes 2–4 weeks to internalize the model, and senior engineers regularly debug bugs that turn out to be subtle interactions among hooks rules.


The competitors are not always simpler in absolute terms, but they tend to be simpler in *specific* dimensions. Svelte avoids the dependency-array trap entirely (its reactivity is automatic). Solid's render-once model removes the "why did my component re-render" question. Vue's `ref` and `reactive` are arguably easier to teach than `useState` and `useReducer`. React's complexity is the cost of its flexibility.


### Cost 4: Churn


The React community has churned aggressively across twelve years: from classes to hooks, from create-react-app to Vite to frameworks-only, from Redux to Context to Zustand to TanStack Query, from getServerSideProps to App Router, from `useEffect` for data fetching to Server Components, from `useMemo` everywhere to the React Compiler. Each migration broke documentation, tutorials, and team habits.


The cost of churn shows up most visibly in LLM-generated code: training data spans multiple React eras, and an LLM in 2026 still cheerfully produces 2018-style class components, 2020-style `useEffect` data fetching, and 2022-style `getServerSideProps` if you don't pin it carefully. Lie-2 (Old data-fetching patterns) is fundamentally a churn artifact: the LLM remembers patterns from when its training data was current, not from 2026.


### Cost 5: Ecosystem fragmentation


The React ecosystem is enormous and fragmented. Want a form library? React Hook Form, Formik, TanStack Form, react-final-form, conform-to. Want a data-fetching library? TanStack Query, SWR, RTK Query, urql, Apollo. Want state management? Redux (Toolkit), MobX, Zustand, Jotai, Recoil, XState, Valtio. Each has adherents; each is incompatible with the others; each comes with its own docs and learning curve.


The Svelte ecosystem is smaller and more curated. Vue has Pinia (state) and Vue Router as the obvious choices. React's ecosystem is fragmented because React is unopinionated, and unopinionated tools attract competing solutions. This is a real cost for teams: every project starts with stack-picking debates that don't add user value.


## 4.4 When React Is the Right Tool — and When It Isn't


A 2026 decision framework:


**React (with Next.js / Remix / TanStack Start) is right when:**


- You are building an interactive app with substantial state.
- Your team is hireable and React skills are abundant (this is the labor-market argument, which is real).
- You need a large ecosystem of components, integrations, and tooling.
- You expect to use AI coding tools heavily — React has the densest training-data representation.
- You want RSC's "server-first" model and accept its complexity for the win.


**React is the wrong tool when:**


- Your site is content-first with minimal interactivity (blog, docs site, marketing). **Astro** is a better fit.
- Your team has deep expertise in a different framework (Vue, Svelte) and there's no labor-market pressure to switch.
- You are building for low-end devices in markets where bundle size is critical and hydration cost is unacceptable. **Solid, Qwik, or HTMX** may be better.
- You need maximum runtime performance for a complex visualization or game UI. The component model has overhead; consider direct WebGL/WebGPU or a non-VDOM framework.
- You are a solo developer building a tiny prototype and the framework setup overhead exceeds the project size.


In practice, React is the right answer for ~80% of professional web projects in 2026. The remaining ~20% have a clear better-fit. The honest argument is not "React is always right" but "React is usually right, and when it isn't, here's how to tell."


Diego at *Loom* lived through exactly this decision last quarter. Loom's real-time collaboration layer pushes cursor positions, selection ranges, and per-keystroke deltas at 60 Hz across a document with hundreds of subscribed clients; the React tree under that traffic was thrashing through reconciliation on every frame, and the team flagged Solid's fine-grained signal model as a structural answer (Solid's render runs once, then signals update DOM nodes in place with no diff). Diego spent a Friday afternoon spiking the document canvas in Solid. The runtime numbers were real — frame budget dropped 35–40% — but every adjacent system Loom depends on (Sentry's React error boundaries, Storybook's Loom-internal component library, the AI-pair tools the rest of the team relies on, the candidate pool he hires from) was React-shaped, and the cost of forking the rendering layer would have rippled through six other teams. He stayed with React and pushed the perf work into memoization, transitions, and a `useSyncExternalStore` bridge to the live cursor channel. Chapter 11 returns to the Solid-vs-React question with the islands and fine-grained-reactivity lens; for now, Diego's call is the senior-engineer template — *measure the ecosystem cost alongside the runtime win, and don't let one number drive a stack switch.*


## 4.5 What This Book Picks and Why


This book teaches React-with-Next.js as the default stack — not because it's the only viable choice but because:


1. It is by far the most common in 2026 hiring. Skills you build here transfer to most jobs.
2. The 2026 React stack (RSC, Compiler, Server Actions) is genuinely state-of-the-art for full-stack web; learning it teaches the broader principles.
3. AI tools (Cursor, Claude Code, v0) work best in React+Next.js due to training-data density.


Chapter 10 will give you an honest tour of Remix, TanStack Start, and Solid Start so you can transfer when needed. Chapter 11 covers Astro for content-heavy work and HTMX as the legitimate "no React" path. The capstone in Chapter 29 uses Next.js because Lena, Diego, and Hannah all do — but the principles you learn are not Next.js-specific.


## 4.6 Common Misconceptions About React


### Common Misconception


A common misconception is that React's virtual DOM is what makes it fast. It isn't. The virtual DOM was originally a *correctness* tool — letting developers write declarative renders without manual diffing — not a *speed* tool. Modern Svelte and Solid render *faster* than React for most benchmarks because they avoid the virtual DOM entirely. React's selling point is the developer experience, not raw runtime speed. If you ever hear someone say "React is fast because of the virtual DOM," gently correct: React is *fast enough* and *productive*, and the virtual DOM is a means to the second goal more than the first.


A second misconception is that "React is just a library, not a framework." This was true in 2015. By 2026 it is no longer useful. The way you ship React in 2026 is with a meta-framework (Next.js, Remix, TanStack Start), which gives you routing, data fetching, SSR/RSC, build tooling, deployment integration, and dozens of other framework concerns. Treating React as "just a library" produces a stack-picking exercise that wastes weeks; treating it as "the underlying component layer of your full framework" is the 2026 reality.


A third misconception is that "JSX is HTML." It isn't. JSX is *JavaScript expression syntax* that *looks like* HTML; it compiles to function calls (`React.createElement(...)` or, since the 2020 transform, `jsx(...)`). The HTML-like syntax is a tactical choice (familiar visual layout), not a semantic one. JSX attributes follow JavaScript naming (`className`, not `class`; `onClick`, not `onclick`), accept JavaScript expressions (`&#x3C;div style={{color: 'red'}}>`), and can express things HTML cannot (passing components as values, conditional rendering with `&#x26;&#x26;`, lists with `.map`).


## 4.7 Threading the Next Chapters


Chapter 5 — next — dives into React components and hooks: the daily writing of React in 2026. We will build the mental model of "what re-renders when?" and recognize the standard hook patterns. Chapter 5 introduces Lena's first appearance as a working protagonist in a worked migration.


Chapter 6 introduces React 19 specifically and the React Compiler. The argument *manual memoization is now mostly legacy* is the headline; we will see why and how to verify Compiler behavior on your own code.


Chapter 7 introduces React Server Components — the 2026 default mental model. By the end of Chapter 7, you will understand "the component runs on the server" not as a special feature but as the new normal.


Chapter 8 is the boundary chapter: where exactly does the server end and the client begin, how does streaming work, what is the `use()` hook doing, and what does a real RSC-to-Client migration look like? It is the densest chapter of Part II and the lynchpin for everything after.


All four chapters use TypeScript as the default; all four assume the platform from Chapters 1–3. We will return to HTTP-level thinking constantly — RSC is, after all, a network-payload reorganization, and Chapter 7's mental model rests on Chapter 1's wire.


## 4.8 Exercises


### Concept Check


**Q1.** Explain in two sentences why declarative rendering beats imperative DOM manipulation for large UIs. Then give a single concrete example where imperative manipulation is *still* the right answer in 2026.


Hint
Diff computation, separation of concerns; then think about where the framework's overhead exceeds the benefit.


**Answer:** Declarative rendering lets the developer describe *what* the UI should look like given current state; the framework computes the diff against the previous state and applies only the minimal DOM changes. Imperative code mixes the "what" and "how," forcing the developer to compute diffs and manage event attachment by hand — which scales linearly with UI size in code and bug count.


Concrete case where imperative is still right: a Canvas or WebGL animation with thousands of objects per frame. The component model's overhead (virtual DOM diff per object) is far too expensive for 60 fps rendering. The right pattern is a single React `&#x3C;canvas>` component whose `useEffect` sets up a render loop that draws imperatively to the canvas context. The component model wraps it; the inner rendering is direct. This is how every 2026 React-based game UI, charting library, or 3D scene works.


**Q2.** A junior developer says: "If React is so heavy, why don't we just use Svelte?" Give the three strongest arguments for picking React anyway in 2026.


Hint
Labor market, ecosystem, AI tooling.


**Answer:** Three strongest:


1. **Labor market and hireability.** React skills are vastly more abundant than Svelte skills. For any team that expects to hire (which is most teams), React produces a deeper candidate pool, faster onboarding, and lower per-hire training cost. Even an objectively better framework is the wrong choice if it triples your hiring funnel time.


2. **Ecosystem and tooling.** Almost every UI library, design system, integration, and SaaS component (Stripe Checkout, Auth.js, payment, charts, dnd) ships React-first. Svelte has good libraries but a fraction of the surface area. The cost of "we'll write it ourselves" or "we'll port it" adds up across an app's lifetime.


3. **AI assistance.** Cursor, Claude Code, v0, and GitHub Copilot all perform measurably better on React because React has the densest training-data representation. A 2026 solo founder choosing Svelte over React is leaving 30–50% of AI productivity on the table — not because Svelte is worse but because the models trained on Svelte are.


A note: none of these is "React is technically better." Svelte 5's runes are arguably a more elegant reactive model; Solid is faster; Astro has lower runtime cost for static content. The argument for React is structural — labor, ecosystem, tooling — not technical. A senior engineer is honest about this distinction. There are projects where Svelte's *technical* advantages decisively outweigh React's structural advantages, and on those projects, picking React is wrong.


**Q3.** Why is "render must be pure" a load-bearing rule for React? What goes wrong if a developer mutates a global during render?


Hint
React calls render multiple times in different scenarios.


**Answer:** React calls render multiple times: during initial mount, on every state change, during Concurrent Mode tearing (where renders are speculatively started, paused, and possibly thrown away), and in development under StrictMode (which double-invokes renders to surface impurities). If render mutates a global counter, increments a server log, or writes to `localStorage`, those side effects fire multiple times — sometimes more than expected, sometimes duplicated, sometimes orphaned. Concretely: a counter that should reach 5 reaches 10 in StrictMode; a logging call meant to record one impression records three; a `localStorage.setItem` during render writes during a render that gets thrown away. These bugs are *non-deterministic*; they appear in dev but not prod, or in production but not dev, or only on slow networks. They are some of the hardest React bugs to track down because they don't reproduce reliably. The rule "render is pure" is what makes React's render-many-times model safe; the rule is enforced by convention (and partially by StrictMode), not by the language.


**Q4.** React 19 deprecated several APIs (e.g. legacy Context, string refs, certain lifecycle methods). Why do framework authors deprecate working APIs? Give the cost-and-benefit argument from React's perspective.


Hint
Deprecation creates churn; the framework has to weigh churn against complexity carried forward.


**Answer:** The cost of deprecation is real: it breaks existing code, invalidates documentation, requires migration work, churns the community, and produces a window during which old and new APIs coexist confusingly. Many teams skip a major version because of migration cost.


The benefit, from the framework author's perspective: every legacy API is a corner of the system that has to be maintained, tested, documented, and supported across all new features. As the framework adds features (Concurrent Mode, Server Components, Actions), the legacy APIs make every new feature harder to design and harder to validate. Legacy string refs interact awkwardly with Concurrent Mode; legacy Context can't be optimized the same way new Context can; certain lifecycle methods are unsound under streaming. The framework's *evolutionary capacity* is constrained by the size of its public surface.


The cost-benefit calculation favors deprecation when (a) the legacy API has a clean migration path, (b) the legacy surface materially blocks new features, and (c) the community can absorb the churn. React 19's deprecations are aggressive because the React team judges that Concurrent + Server Components + Actions + Compiler is a coherent new model worth a clean break from legacy artifacts.


The lesson generalizes: every long-lived framework has to periodically deprecate to remain evolvable. Frameworks that refuse to deprecate (Backbone, jQuery) become unable to add modern features; frameworks that over-deprecate (Angular 1 → Angular 2) lose community trust. React's path — measured, signposted, with codemods — is the well-engineered middle road.


**Q5.** What is the difference between a React "framework" (Next.js) and the React "library"? Why does it matter whether you treat React as one or the other in 2026?


Hint
Library = pieces; framework = opinionated stack with framework concerns handled.


**Answer:** The React *library* is what `npm install react` gives you: a component model, hooks, the reconciler, and a small handful of utilities. It does not include routing, data fetching primitives, SSR machinery, code splitting, build tooling, image optimization, font handling, or any of the dozen other concerns a real web app needs. To build an app with just the library, you assemble those concerns yourself from a dozen independent libraries.


A React *framework* (Next.js, Remix, TanStack Start) provides all of those concerns in one cohesive package, with consistent conventions. Routing comes from the file system; data fetching comes from a typed API; SSR/SSG/RSC is the default; the build pipeline is configured; image optimization, font optimization, deployment, and caching are all wired in.


Why it matters in 2026: the "assemble yourself" path is no longer competitive. You will spend weeks picking a router, a data-fetching library, a build setup, an SSR strategy, and an image optimizer — and the result will be worse than what `npx create-next-app` produces in three minutes. The React docs themselves now recommend a framework as the starting point for "any new app you'd actually deploy." Treating React as a library in 2026 (`create-react-app`-style spa) produces apps that are slow, hard to maintain, and increasingly hard to hire for. The framework is no longer optional.


**Q6.** Give an honest 2026 case where Astro is the right choice and React is the wrong choice. Be specific about the constraints.


Hint
Content-first sites, minimal interactivity, performance budgets.


**Answer:** A documentation site for a 2026 developer tool — say, *Currents'* API docs at `docs.currents.fm`. The site has 200 pages of mostly-prose content, navigation, search, and a few interactive widgets (a code-runner, a copy-button, an interactive example). Performance budget: &#x3C; 50 KB JS on initial load, mobile Lighthouse 95+, sub-200 ms LCP on 4G.


Astro is the right tool because:


1. **Most pages have minimal or no JS.** Astro ships zero JS by default; only the interactive components (`&#x3C;CodeRunner client:load />`) hydrate.
2. **Content is the main payload.** Astro's `.astro` files mix Markdown, frontmatter, and component composition naturally; React requires more ceremony.
3. **Build is fast.** 200 pages build in seconds; Astro's per-page SSG output is HTML + tiny JS islands.
4. **The performance budget is achievable.** A React+Next.js docs site routinely ships 150+ KB of JS even when most pages don't need it.


React+Next.js would *work* but would ship more JS than needed and fight the developer's intent (hydration on pages that don't need it). The right move is Astro for the prose-heavy site and React (in Astro islands) for the genuinely interactive widgets. This is the kind of decision a 2026 senior engineer makes on day one of a project; getting it right saves months of optimization later. Chapter 11 covers Astro in depth.


### Application Problems


**Q1.** Sketch the imperative-then-declarative migration of a small UI. Below is an imperative (jQuery-style) implementation of an episode-like-button. Convert it to a React component with full TypeScript types and proper state management.


```
// Imperative version
$('.like-btn').each(function() {
  const $btn = $(this);
  const id = $btn.data('episode-id');
  let liked = $btn.data('initial-liked') === 'true';

  function render() {
    $btn.text(liked ? '♥ Liked' : '♡ Like');
    $btn.toggleClass('liked', liked);
  }

  $btn.on('click', async function() {
    liked = !liked;
    render();
    try {
      await $.post('/api/episodes/' + id + '/like', { liked });
    } catch (err) {
      liked = !liked;  // rollback
      render();
      alert('Failed to toggle like');
    }
  });

  render();
});
```


Hint
State, optimistic UI with rollback on error, accessibility, types.


**Answer:**


```
import { useState } from 'react';

type LikeButtonProps = {
  episodeId: string;
  initialLiked: boolean;
};

export function LikeButton({ episodeId, initialLiked }: LikeButtonProps) {
  const [liked, setLiked] = useState(initialLiked);
  const [error, setError] = useState&#x3C;string | null>(null);

  async function handleClick() {
    const next = !liked;
    setLiked(next);
    setError(null);
    try {
      const res = await fetch(`/api/episodes/${episodeId}/like`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ liked: next }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      setLiked(!next);
      setError(err instanceof Error ? err.message : 'Failed to toggle like');
    }
  }

  return (
    &#x3C;>
      &#x3C;button
        type="button"
        aria-pressed={liked}
        onClick={handleClick}
        className={liked ? 'like-btn liked' : 'like-btn'}
      >
        {liked ? '♥ Liked' : '♡ Like'}
      &#x3C;/button>
      {error &#x26;&#x26; &#x3C;span role="alert" className="like-btn__error">{error}&#x3C;/span>}
    &#x3C;/>
  );
}
```


Migration notes:


1. **State lives in `useState`**: no manual `render()` call; React re-renders when state changes.
2. **Optimistic UI**: we update `liked` immediately, then revert if the request fails. Same pattern as the imperative version, expressed declaratively.
3. **`aria-pressed`**: the button now announces its toggled state to screen readers. The imperative version had no a11y signal.
4. **`role="alert"`** on the error: screen readers announce errors immediately.
5. **Types**: `LikeButtonProps` makes the contract explicit; the AI's next refactor or a fresh teammate sees the shape immediately.
6. **No `alert()`**: replaced with an inline error message, far better UX.


The 2026 enhancement, which we will see in Chapter 6, is `useOptimistic`: a hook designed precisely for the "show optimistic update, rollback on failure" pattern. The hand-rolled version above is a few lines longer than the hook version but conveys the same idea. Worth getting comfortable with the manual pattern first; the hook builds on it.


**Q2.** A team has a 2018-era React app — class components, Redux, prop drilling, `axios` for fetching, `react-router` v3, custom CSS files. They want to modernize to 2026. Sketch a phased migration plan with three to five phases, in order. Justify the ordering.


Hint
Lowest-risk migrations first, foundational changes before dependent ones, separate codebase migrations from product feature work.


**Answer:**


**Phase 1: TypeScript everywhere** (4–8 weeks for a medium app). Add TypeScript without changing runtime behavior; turn on `strict` incrementally; convert files one at a time (rename `.js` → `.tsx`). Why first: every later phase benefits from types, and types catch mistakes during the subsequent migrations.


**Phase 2: Classes → Hooks** (2–6 weeks). Convert class components to functional + hooks. Codemods exist (`react-codemod`); they handle ~80% of cases. Why second: classes are deprecated but functional, and the hooks-first model is required by React 19 features and the React Compiler.


**Phase 3: Modern state management** (4–8 weeks). Replace Redux + prop drilling with a 2026 stack: TanStack Query for server state, Zustand or Context for client state, plus React Query / SWR for data. Why third: state management is the heaviest legacy code; doing it after the hooks migration lets you use modern primitives. Redux still works but pays churn cost on every change; TanStack Query halves the data-fetching code.


**Phase 4: Routing and SSR** (3–6 weeks). Migrate from `react-router` v3 to a framework with file-system routing (Next.js or TanStack Router with TanStack Start). Why fourth: the routing migration depends on the data-fetching model; doing it before Phase 3 means double migration of fetching logic.


**Phase 5: RSC and the modern data model** (8–12 weeks, mostly incremental). Once on Next.js App Router, migrate components that fetch data on the client into Server Components that fetch on the server. This is the biggest perf and DX win and should be done last because it requires all the earlier infrastructure.


Total: roughly a year for a medium app. Parallelizable per team. The phasing matters: doing them in a different order means redoing work. Many teams attempt Phase 5 first ("let's go to RSC!") and get bogged down because their state management and routing are still 2018-era.


A critical orthogonal phase: **don't stop shipping features.** Each migration phase must coexist with normal product work. The plan above is realistic only if you commit ~30% of engineering capacity to migration and ~70% to product, sustained over a year. Less than 30% means migration never finishes; more than 30% causes business pushback.


**Q3.** AI sub-question. An LLM generated this React component:


```
class EpisodeCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = { liked: false };
    this.handleClick = this.handleClick.bind(this);
  }

  componentDidMount() {
    fetch(`/api/episodes/${this.props.id}/likes`)
      .then(r => r.json())
      .then(data => this.setState({ liked: data.liked }));
  }

  handleClick() {
    this.setState({ liked: !this.state.liked });
    fetch(`/api/episodes/${this.props.id}/likes`, {
      method: 'POST',
      body: JSON.stringify({ liked: !this.state.liked })
    });
  }

  render() {
    return (
      &#x3C;div onClick={this.handleClick}>
        {this.state.liked ? 'Liked' : 'Like'}
      &#x3C;/div>
    );
  }
}
```


Identify five 2026-era smells and rewrite as a modern functional component. (Bonus: which "Lie" from Thread C does each smell match?)


Hint
Class component, no types, useEffect-style fetch, div-as-button, race condition.


**Answer:** Five smells:


1. **Class component**: React 19 features assume function components; classes are legacy. (Churn cost; not a Lie per se.)
2. **No TypeScript**: `props` has no type; `data` from the fetch is untyped. (Implicit Lie-4 risk: hard to test, hard to refactor.)
3. **`componentDidMount` for data fetching**: equivalent to `useEffect(..., [])` in hooks land. This is **Lie-2** (Old data-fetching patterns); should be a Server Component or a TanStack Query call.
4. **`&#x3C;div onClick={...}>`**: should be `&#x3C;button>`. This is **Lie-3** (Inaccessible markup).
5. **Race condition in `handleClick`**: `this.setState({ liked: !this.state.liked })` is async; `JSON.stringify({ liked: !this.state.liked })` reads the *old* state. A rapid double-click sends both as `liked: true`. Bug.


A 2026 rewrite (still client-side; we'll see the Server Component version in Chapter 7):


> **Caveat — read before you copy.** The rewrite below *keeps* `useEffect(() => fetch(...), [])` for data loading even though Lie-2 (Old data-fetching patterns) calls that out as a smell. We are doing it on purpose: this exercise is about converting a class component into a function component, fixing the click race condition, and adopting accessible markup. The data-fetching aspect is deferred to Chapter 7, where the proper fix — moving the initial read to a Server Component and passing the result in as a prop — is shown in full. Treat everything in this rewrite as the **Lie-2 floor**, not the ceiling.


```
import { useState, useEffect } from 'react';

type EpisodeCardProps = {
  id: string;
};

export function EpisodeCard({ id }: EpisodeCardProps) {
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/episodes/${id}/likes`)
      .then(r => r.json() as Promise&#x3C;{ liked: boolean }>)
      .then(data => {
        if (!cancelled) {
          setLiked(data.liked);
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [id]);

  async function handleClick() {
    const next = !liked;
    setLiked(next);
    await fetch(`/api/episodes/${id}/likes`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ liked: next }),
    });
  }

  if (loading) return &#x3C;button type="button" disabled>…&#x3C;/button>;

  return (
    &#x3C;button
      type="button"
      aria-pressed={liked}
      onClick={handleClick}
    >
      {liked ? 'Liked' : 'Like'}
    &#x3C;/button>
  );
}
```


Fixes:


- Functional + hooks.
- TypeScript on props and on the fetch response.
- Race condition fixed: `next` is captured in the closure; both the optimistic update and the POST use the same value.
- `&#x3C;button>` instead of `&#x3C;div>`; `aria-pressed` for screen readers.
- Effect cleanup with `cancelled` flag, so an unmount during fetch doesn't set state on an unmounted component.


The deeper fix, which we'll see in Chapter 7, is to *not fetch the like state in the component* — it should come from a Server Component that has already queried the database, so the initial render already knows. The client component would then only handle the toggle. That's the 2026 ceiling; the version above is the 2026 floor.


### Think Deeper


**Q1.** Defend (a) "React's dominance is technical — it really is the best component framework"; (b) "React's dominance is structural — it's the best because of its ecosystem and labor market, not because of its design"; (c) "React's dominance is a path-dependent accident — at multiple points other frameworks could have won, and the field would be better off if they had." Take a position; defend it with 2026 evidence.


**Discussion:**


(a) The technical-merit view: React's component model, while not unique, is well-engineered. Hooks are an elegant primitive. The reconciler is fast and correct. The Server Components model is a genuine innovation that no competitor has matched at React's scope. React 19's `use()` hook, Actions, and the Compiler are state-of-the-art. The framework has consistently shipped technical advances ahead of competitors. From a pure design lens, React is at or near the top of the field.


(b) The structural view: React is "best" not technically but logistically. Svelte's reactive model is arguably cleaner. Solid is technically faster. Vue's composition API is technically as good as hooks and arguably easier to learn. React's win is not "this framework is best designed"; it is "this framework has the largest community, most libraries, most jobs, most training material, most AI assistance, and most institutional momentum." Those structural advantages are real and decisive — but they are different from technical merit. A team picking React is buying ecosystem more than design.


(c) The path-dependent view: at several historical inflection points, the competitive landscape could have gone differently. If Angular 2 hadn't broken backwards compatibility (2016), Angular might have retained its lead. If Vue had launched in the US sooner (it grew first in China), it might have caught React. If Facebook had not invested its developer-relations weight (conferences, talks, free training), React's adoption curve would have been gentler. The dominance is "real" in that it's locked in for years to come, but it is not *inevitable*. Other paths existed.


The honest 2026 answer is a synthesis of (a), (b), and (c) — and the proportions matter. Position (a) overweights technical purity; position (b) overweights logistics and underweights design. Position (c) is correct *historically* but irrelevant *operationally* — knowing that React could have lost in 2016 doesn't help you pick a framework in 2026.


The senior synthesis: React is "best" in the sense that *all things considered* — design, ecosystem, hiring, AI tooling, framework integration, deployment — it is the right default for ~80% of professional web work in 2026. It is *not* "best" in any single technical dimension; it is "best on the integral." The remaining ~20% of projects have legitimate reasons to pick differently. A senior engineer in 2026 knows React intimately *and* knows when to pick something else, and can articulate the reasoning in either case. That's the honest stance.


**Q2.** Defend (a) "Server Components are the most important change to React since hooks"; (b) "Server Components are an over-engineered solution to a problem the platform already addresses (HTMX, MPA, Astro islands)"; (c) "Server Components are a real win but the framework complexity has not yet stabilized — wait two more years before betting on them." Anchor in 2026 production evidence.


**Discussion:**


(a) The "biggest since hooks" case: RSC eliminates an entire class of problems — the client-server data-fetching round trip — by moving data fetching to the server-render moment. The bundle size win is real: server-only components ship zero JS. The mental model is genuinely new: components are functions of state *plus the place they run*. The pattern composes with streaming, with Suspense, with Server Actions, and with the platform's caching primitives. By 2026, every new Next.js app uses RSC by default, and most teams report meaningful perf and DX wins. The case for "biggest change since hooks" is empirical and gaining strength.


(b) The "over-engineered" case: the underlying need — render content on the server, ship less JS — is solved by HTMX (hypermedia + minimal JS), by Astro (zero JS by default), by MPA architectures (each navigation is a server-rendered page), and by older Next.js patterns (`getServerSideProps`). RSC's complexity — the use client / use server boundary, the serialization rules, the streaming-and-Suspense semantics, the framework-coupling — is real, and it produces a stack of new failure modes. Some 2024–2025 production teams reported significant time lost to RSC-specific bugs. The argument: the same outcomes are achievable with simpler tools.


(c) The "wait" case: RSC is technically promising but the framework ecosystem has not finished evolving. Next.js 14 fixed real RSC bugs that hit teams in 2023; Next.js 15 fixed more. The semantics of caching, partial pre-rendering, and Server Actions changed substantially between 2023 and 2025. Teams that bet early paid debug-the-framework costs. The conservative move is to wait for the model to stabilize — by 2027, the rough edges will be smoothed.


The 2026 honest answer leans toward (a) with a side of (c). Position (b) is the strongest critique but understates the *composability* win of RSC inside React — getting the same benefits with HTMX requires leaving the React ecosystem entirely, and that has its own large costs. Position (c)'s caution was correct in 2023 but is much weaker in 2026: the framework has stabilized, and the migration cost from non-RSC to RSC is now low enough that most teams will recoup the investment within a year.


Position (a) reflects the empirical reality of where new 2026 apps are being built and how they perform. The senior engineering judgment: adopt RSC for new apps now; migrate existing apps incrementally over the next 12–18 months; understand the failure modes (Chapter 7–8) so you don't get caught.


**Q3.** Defend (a) "The React Compiler obsoletes manual memoization; teams should remove `useMemo` and `useCallback` proactively"; (b) "The React Compiler is a useful auto-optimization but manual memoization remains a legitimate tool"; (c) "The React Compiler is overhyped; verify it actually optimizes your code before trusting it." Use 2026 evidence about real Compiler behavior.


**Discussion:**


(a) The "remove the manual stuff" case: the React Compiler auto-memoizes both values and callbacks. In codebases that have adopted it (Vercel's, Meta's internal apps, several large 2025 launches), manual `useMemo` and `useCallback` were largely redundant. Removing them simplified code, reduced visual noise, and made performance characteristics clearer (the compiler's output is more predictable than hand-rolled memoization). The case: trust the compiler, remove the boilerplate.


(b) The "manual memoization is still legitimate" case: the Compiler has rules and limits; it cannot memoize things that have side effects, things outside its analysis scope, or expensive computations whose stability the developer knows but the compiler cannot prove. There are genuine cases where `useMemo` is still the right tool — particularly when the work being memoized is so expensive that even a small chance of compiler missed-optimization is unacceptable. The honest position: trust the compiler by default; reach for manual memoization when you have measured a hot spot and verified the compiler isn't catching it.


(c) The "verify before trusting" case: the Compiler is a new piece of infrastructure. Its rules are not fully documented. It can be defeated by code shapes the compiler doesn't recognize as memoizable. Some real production codebases that adopted the Compiler reported worse performance because the compiler's auto-memoization defeated their intentional non-memoization (e.g. components that *should* re-render frequently because they read from a fast-changing store). The argument: don't trust the marketing; profile.


The 2026 honest answer is closest to (b), with rigor from (c). Position (a) is too aggressive in production; position (c) underestimates how mature the Compiler has become by mid-2025. The senior engineering practice: enable the Compiler; remove `useMemo` and `useCallback` from new code; do not preemptively remove them from old code that has been working; use the Compiler's debug output to verify that previously-memoized hotspots remain memoized; profile any place performance regresses.


There is a structural lesson here: a new framework feature should be adopted by *new* code first, validated, and only then migrated into old code. Premature wholesale migration of `useMemo` and `useCallback` from an established codebase is the kind of work that produces no user value, risks regressions, and ties up engineering time. New code reaps the benefit immediately; old code reaps it on the natural cadence of feature work.


## Chapter Summary


React won the web for reasons that are part technical, part structural, and part historical. Chapter 4 walked the 2013–2026 history honestly, stated the component model as a framework-agnostic idea, and itemized React's real costs: bundle size, hydration, mental-model complexity, churn, and ecosystem fragmentation. The case for picking React in 2026 is empirical (labor market, ecosystem density, AI tooling), not "React is technically best." The case for picking something else exists for specific project profiles (content-heavy → Astro; ultra-low JS budget → Solid or Qwik; deep team expertise in alternatives), and a senior engineer recognizes those cases on day one.


Looking back: Chapters 1–3 established the platform; Chapter 4 chose the abstraction that sits on top. Looking forward: Chapter 5 introduces components and hooks as the daily writing of React, with Lena's first worked appearance — she will start a migration story that runs through Chapter 8. Chapter 6 introduces React 19 and the Compiler; Chapter 7 introduces RSC; Chapter 8 introduces the client/server boundary. Together they are the 2026 React mental model in full.


Lie-2 (Old data-fetching patterns) appeared explicitly in the Q3 rewrite: the LLM-generated class component with `componentDidMount` fetching was its textbook expression. We will see it again in Chapter 5 (where it manifests as `useEffect` fetching) and in Chapter 7 (where the RSC alternative finally retires the pattern). Lie-3 (Inaccessible markup) appeared in the `&#x3C;div onClick>` smell. Both lies have their full treatment in Chapter 28. Recognizing them now, at every component you write or review, is the discipline that compounds.

© Socratopia — socratopia.app← PreviousJavaScript and TypeScript for the WebNext →React Components, Hooks, and the Mental Model•*Chapter 5 finally hands the mic to Lena and starts a migration arc that runs to Chapter 8 — before we get there, want to honestly score your own current project against the React-is-right checklist?

Download FreeSocratopia · No reading required · No language barrier