# Chapter 6: React 19 + The React Compiler — Why Manual Memoization Is Now Legacy


In 2026, if you find yourself typing `useMemo` or `useCallback`, *stop and ask whether the Compiler isn't supposed to do this for you*. The answer is almost always yes. The rest of this chapter is the argument and the new hooks that come with it.


React 19 (stable 2024) and the React Compiler (opt-in 2024; in Next.js 15 it is still opt-in via `experimental.reactCompiler: true` in `next.config.mjs`, and is production-ready in many codebases by 2026 even though it has not become the default) together represent the biggest change to how React is written since hooks shipped in 2018. The change has two distinct halves. First, the *language* of React grew: new hooks (`use`, `useOptimistic`, `useActionState`) and a new primitive (Actions) make several previously awkward patterns straightforward. Second, the *machinery* of React grew: the Compiler analyzes your code and automatically memoizes values and callbacks, removing the need for most manual `useMemo` and `useCallback` calls.


These two halves matter for opposite reasons. The new hooks let you express *new* patterns more easily. The Compiler lets you express *old* patterns with less ceremony. Together they shrink React code by a meaningful amount while making it both faster and more correct.


This is also the chapter where Lena's worked migration shows up explicitly: she walks a team through removing manual memoization from a 4,000-line component tree at *Currents* and we will follow her process. Dan Abramov's writing voice — direct, mechanical-respect, allergic to magic — is the implicit anchor for the chapter. If you want to read more in that voice after this, his blog (overreacted.io) is the canonical source.


## 6.1 The Problem With Manual Memoization


Before we celebrate the Compiler, we should understand what it replaced. Why was manual memoization a problem worth automating?


### Cost 1: Dependency arrays are a footgun


Every `useMemo` and `useCallback` takes a dependency array. Forget a dependency and the memoized value goes stale: it captures an old closure and returns the wrong result. Add a dependency that changes every render and the memoization does nothing; you've added ceremony for no benefit.


```
const filtered = useMemo(
  () => items.filter(item => item.tag === tag),
  [items], // forgot `tag` — filter uses stale `tag` from first render
);
```


`react-hooks/exhaustive-deps` catches the most common cases at lint time. But the rule isn't perfect: it can't always tell whether a dependency truly affects the output, and it sometimes wants you to add things that look unnecessary. Teams develop a habit of silencing the rule with `// eslint-disable-next-line` when it seems wrong. Now you've added bugs.


### Cost 2: Memoization that doesn't help


A common pattern: wrap an object literal in `useMemo` because "this is passed as a prop and I don't want it to change identity."


```
const config = useMemo(() => ({ maxItems: 10, sortBy: 'date' }), []);

return &#x3C;List config={config} />;
```


This works. But the `&#x3C;List>` itself isn't wrapped in `React.memo`, so its parent re-renders re-render `&#x3C;List>` regardless of `config`'s identity. The memoization did nothing. This is the *cargo-cult* pattern: wrap things in `useMemo` because the linter or a colleague told you to, without analyzing whether the memoization changes anything.


A second common cargo-cult: wrapping every callback in `useCallback` "for performance." If the callback is passed to a non-memoized child, again no benefit. If it's passed to a memoized child, fine — but the developer rarely verifies which. The result is a codebase peppered with `useCallback` that adds no value and obscures the code.


### Cost 3: Reading the code is harder


Compare:


```
const filtered = items.filter(item => item.tag === tag);
const onSelect = (id: string) => setSelected(id);
```


versus:


```
const filtered = useMemo(
  () => items.filter(item => item.tag === tag),
  [items, tag],
);
const onSelect = useCallback(
  (id: string) => setSelected(id),
  [setSelected],
);
```


Both versions do the same thing at runtime. The first reads like ordinary JavaScript. The second adds a memoization dance the reader has to mentally skip past to find the actual logic. Multiplied across a 200-line component, the noise is real.


### Cost 4: Mistakes are silent


Wrong `useMemo` dependencies produce wrong values (stale data). Wrong `useCallback` dependencies produce stale-closure bugs (event handlers that fire with old state). These bugs don't crash; they silently misbehave. They show up in production as "sometimes the wrong user's data appears" or "the save button uses the form from before I made changes." Debugging them takes hours.


A compiler that does this work *and verifies it during compilation* eliminates this class of bug entirely.


## 6.2 The React Compiler


The React Compiler is a separate package — `babel-plugin-react-compiler` for build pipelines that run Babel, plus the dedicated `eslint-plugin-react-compiler` for editor-time diagnostics. Next.js wires the Babel plugin in automatically when you enable `experimental.reactCompiler` in `next.config.mjs`; for non-Babel toolchains the React team has not yet shipped a first-party port as of 2026, though community swc and Rspack passes exist. However it is invoked, the Compiler analyzes your component code at build time, identifies values and callbacks that can be memoized safely, and inserts the memoization for you. The output is plain React: there's no runtime cost, no special syntax in your source, no opt-in per call site. You write clean code; the Compiler produces the optimized version.


### What the Compiler does


For each component, the Compiler:


1. **Identifies expressions whose value depends on the component's inputs**: props, state, hooks, captured variables. Each is a candidate for memoization.
2. **Computes the dependency set** for each expression: the exact set of inputs that, when unchanged, mean the expression's value can be reused.
3. **Inserts memoization**: emits code equivalent to `useMemo(() => expr, [deps])` for each memoizable expression, using its own internal cache primitive (faster than `useMemo` in practice).
4. **Skips expressions it can't prove safe to memoize**: anything with side effects, anything that calls custom hooks the Compiler can't analyze, anything inside a loop body that the Compiler can't unroll.


The output is a transformed React component that, given identical inputs, produces identical output as the source, with re-renders that skip identical work and prop identities that stay stable.


### What the Compiler doesn't do


Important caveats:


1. **It doesn't speed up the first render.** Memoization is for re-renders. The first render still does all the work.
2. **It doesn't fix incorrect code.** If your component is buggy, the Compiler preserves the bug — possibly more visibly, since fewer renders mean fewer "accidental" recoveries.
3. **It doesn't handle code that violates the rules of React.** If you mutate props, call hooks conditionally, or perform side effects during render, the Compiler may bail out (not memoize the component) or, in some cases, produce incorrect optimizations. The fix is to follow the rules.
4. **It doesn't replace `useEffect` or `useState`.** Those hooks are still primary; the Compiler just removes manual `useMemo` and `useCallback`.


### Verifying the Compiler


Two tools to verify the Compiler is doing what you expect:


1. **React DevTools profiler**: shows which components re-rendered and why. After enabling the Compiler, run a typical interaction; expensive components that previously re-rendered should now skip.
2. **The `eslint-plugin-react-compiler`**: lints code shapes that the Compiler can't analyze. Errors mean "the Compiler will bail out on this component"; fixing them ensures the Compiler can do its job.


A team adopting the Compiler in 2026 typically: turns it on, runs the lint plugin, fixes the violations (often a quarter to half of components have minor issues), and verifies via DevTools that hot paths now memoize. Total time investment is days to weeks for a medium-large codebase. The payoff is permanent.


## 6.3 Lena's Migration at Currents


The *Currents* codebase had ~4,000 lines of React, with manual memoization scattered throughout — about 200 `useMemo` calls, 350 `useCallback` calls. Lena's task: enable the Compiler, validate, and remove manual memoization from the codebase.


### Phase 1: Enable


She added `babel-plugin-react-compiler` to the Next.js 15 build config. The Compiler was on; the existing manual memoization was now redundant but harmless.


### Phase 2: Validate


Ran `eslint-plugin-react-compiler`. 47 components had violations. Of those:


- 12 mutated props directly. (Fix: copy before mutating.)
- 18 called hooks conditionally or in loops. (Fix: restructure.)
- 9 had side effects during render. (Fix: move to event handlers or effects.)
- 8 used patterns the Compiler couldn't analyze. (Fix: restructure or accept that the Compiler will skip these.)


She fixed all 47 over two weeks. None of the fixes were large; each was a small structural cleanup.


### Phase 3: Remove manual memoization


A codemod (`react-codemod` includes one for this) removed `useMemo` and `useCallback` calls and their imports. The codemod is conservative: it doesn't remove memoization in components that have hot lint violations or in code shapes where it can't prove safety. After the codemod ran, the codebase was down by ~480 lines.


### Phase 4: Verify


Lena profiled three hot interactions: the podcast list scroll, the episode card hover, and the audio scrub bar. All three were faster than before (slightly: the manual memoization had been mostly correct, and the Compiler's memoization is faster but not dramatically so) and *no slower*. She shipped.


### What changed in day-to-day code


Before:


```
function PodcastList({ episodes, filter }: PodcastListProps) {
  const filtered = useMemo(
    () => episodes.filter(ep => ep.tag === filter.tag),
    [episodes, filter.tag],
  );

  const handlePlay = useCallback(
    (id: string) => {
      console.log('play', id);
    },
    [],
  );

  return (
    &#x3C;ul>
      {filtered.map(ep => (
        &#x3C;PodcastCard key={ep.id} episode={ep} onPlay={handlePlay} />
      ))}
    &#x3C;/ul>
  );
}
```


After:


```
function PodcastList({ episodes, filter }: PodcastListProps) {
  const filtered = episodes.filter(ep => ep.tag === filter.tag);

  function handlePlay(id: string) {
    console.log('play', id);
  }

  return (
    &#x3C;ul>
      {filtered.map(ep => (
        &#x3C;PodcastCard key={ep.id} episode={ep} onPlay={handlePlay} />
      ))}
    &#x3C;/ul>
  );
}
```


The component is simpler. The reader sees the actual logic immediately. The Compiler handles memoization. The team's new-hire ramp-up is faster because the code is more direct. Multiplied across 4,000 lines, this is a real productivity win — not from "more code shipped" but from "less cognitive overhead per line read."


## 6.4 The `use` Hook


React 19 introduced a new hook called simply `use`. It does two things, and the two are subtle but worth understanding:


1. **Unwrap a Promise**: `use(promise)` suspends rendering until the promise resolves, then returns its value.
2. **Read a Context value**: `use(MyContext)` is equivalent to `useContext(MyContext)`, but `use` can be called conditionally (the one hook that breaks the "no conditional hooks" rule).


### use(Promise) and Suspense


The first form is the interesting one. Before React 19, integrating a Promise with React required either:


- A custom hook that managed loading/error state (lots of boilerplate).
- A data-fetching library (TanStack Query, SWR).
- An external Suspense-compatible source (relay-react, swr in Suspense mode).


`use(promise)` makes Suspense the default. The component "suspends" — pauses its render — until the Promise resolves. The nearest `&#x3C;Suspense>` boundary catches the suspension and renders its `fallback` until the Promise resolves, at which point React re-renders the component with the resolved value.


```
// app/episodes/[id]/EpisodeView.tsx — Client Component
'use client';
import { use } from 'react';
import type { Episode } from '@/lib/types';

export function EpisodeView({ episodePromise }: { episodePromise: Promise&#x3C;Episode> }) {
  const episode = use(episodePromise);
  return &#x3C;h2>{episode.title}&#x3C;/h2>;
}
```


```
// app/episodes/[id]/page.tsx — Server Component
// Server Components run once per request on the server; the Promise below is
// created on the server (not in a client render) and is stable for that request.
import { Suspense } from 'react';
import { EpisodeView } from './EpisodeView';

async function fetchEpisode(id: string) {
  const res = await fetch(`/api/episodes/${id}`);
  return res.json() as Promise&#x3C;Episode>;
}

export default async function EpisodePage({ params }: { params: Promise&#x3C;{ id: string }> }) {
  const { id } = await params;
  // Created on the server, per request; never re-evaluated on the client.
  const promise = fetchEpisode(id);
  return (
    &#x3C;Suspense fallback={&#x3C;div>Loading…&#x3C;/div>}>
      &#x3C;EpisodeView episodePromise={promise} />
    &#x3C;/Suspense>
  );
}
```


Two cautions worth absorbing immediately:


1. **The Promise must not be created inside the suspending Client Component**, because it would be recreated on every render and suspend forever. The safe pattern is what we just showed: create the Promise in a Server Component (which runs once per request on the server) and pass it as a prop to the Client Component that calls `use()`. If you must do this entirely on the client, hoist the Promise to a parent that doesn't re-render, or — more typically — use TanStack Query / SWR instead.


2. **`use(promise)` is most useful in Server Components**, where the Promise comes from a server-side fetch and the suspending component runs on the client. Outside of RSC, you usually want TanStack Query or SWR — they offer caching, retries, and many other features `use` doesn't.


### use(Context) — the conditional Context read


```
function Avatar({ id }: { id: string }) {
  const theme = id ? use(ThemeContext) : null;
  return &#x3C;img className={theme?.dark ? 'dark' : ''} src="/avatar.png" />;
}
```


This is the only hook in React that can be called conditionally. The motivation: sometimes you want to read a Context only in certain branches. Before `use`, you had to either call `useContext` unconditionally (wasteful but cheap) or refactor the component into two. With `use`, conditional Context reads are sanctioned.


In practice this comes up rarely. Most components either need a Context or they don't. The expansion of the rules-of-hooks for this one case is worth knowing about, not worth memorizing as a daily idiom.


## 6.5 Actions and useActionState


React 19 introduced **Actions**, a model for handling async work triggered by user interactions. The motivating use case is form submission, but Actions work for any async-with-pending-state pattern.


### Actions in a `&#x3C;form>`


```
async function submitNewsletterSignup(formData: FormData) {
  'use server';
  const email = formData.get('email') as string;
  // ... save to database
}

function SignupForm() {
  return (
    &#x3C;form action={submitNewsletterSignup}>
      &#x3C;input name="email" type="email" required />
      &#x3C;button type="submit">Subscribe&#x3C;/button>
    &#x3C;/form>
  );
}
```


The `action` prop on `&#x3C;form>` accepts a function that takes a `FormData` object. React handles the submission: prevents default, calls the function, manages the pending state. The `'use server'` directive (Chapter 18) marks the function as a Server Action — it runs on the server.


### useActionState — pending + error + result


`useActionState` is a hook that wraps an action and gives you back the current state, an action you can pass to a form, and a pending flag:


```
type SignupResult =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'success' };

async function signup(
  prevState: SignupResult,
  formData: FormData,
): Promise&#x3C;SignupResult> {
  'use server';
  const email = String(formData.get('email') ?? '');
  if (!email.includes('@')) {
    return { status: 'error', message: 'Invalid email' };
  }
  try {
    await db.subscribers.create({ email });
    return { status: 'success' };
  } catch (err) {
    return { status: 'error', message: 'Something went wrong' };
  }
}

function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, { status: 'idle' });

  return (
    &#x3C;form action={formAction}>
      &#x3C;input name="email" type="email" required disabled={pending} />
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Subscribing…' : 'Subscribe'}
      &#x3C;/button>
      {state.status === 'error' &#x26;&#x26; (
        &#x3C;p role="alert">{state.message}&#x3C;/p>
      )}
      {state.status === 'success' &#x26;&#x26; (
        &#x3C;p role="status">Welcome aboard!&#x3C;/p>
      )}
    &#x3C;/form>
  );
}
```


What this code gets you, all from React 19 primitives:


1. **Pending state managed automatically**: `pending` is true while the action is in flight.
2. **Result state**: `state` is whatever the action returned.
3. **Form-data handling**: the action receives a typed `FormData`; no manual `useState` for each field.
4. **Progressive enhancement**: `&#x3C;form action={...}>` submits even with JavaScript disabled; the page reloads with the result. (We'll see this more in Chapter 18.)


This replaces a previously typical pattern:


```
// Pre-React 19 equivalent (many more lines)
const [email, setEmail] = useState('');
const [pending, setPending] = useState(false);
const [error, setError] = useState&#x3C;string | null>(null);
const [success, setSuccess] = useState(false);

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setPending(true);
  setError(null);
  try {
    await fetch('/api/signup', { method: 'POST', body: JSON.stringify({ email }) });
    setSuccess(true);
  } catch (err) {
    setError('Something went wrong');
  } finally {
    setPending(false);
  }
}
```


The React 19 version is shorter, more correct (no possibility of forgetting to clear the pending state), and progressively enhanced. We will revisit Server Actions in depth in Chapter 18.


## 6.6 useOptimistic


A common pattern: when the user clicks a "like" button, you want the UI to update immediately (the heart fills in) and then send the request to the server in the background. If the server fails, the UI rolls back.


Before React 19, this was a hand-rolled pattern with `useState` and try/catch. React 19's `useOptimistic` is the hook designed for it.


```
import { useOptimistic, useState } from 'react';

type Episode = { id: string; likes: number; likedByMe: boolean };

function LikeButton({ episode }: { episode: Episode }) {
  const [optimistic, setOptimistic] = useOptimistic(
    episode,
    (current, action: { liked: boolean }) => ({
      ...current,
      likedByMe: action.liked,
      likes: current.likes + (action.liked ? 1 : -1),
    }),
  );

  async function handleClick() {
    const next = !optimistic.likedByMe;
    setOptimistic({ liked: next });
    try {
      await fetch(`/api/episodes/${episode.id}/like`, {
        method: 'POST',
        body: JSON.stringify({ liked: next }),
      });
    } catch (err) {
      // useOptimistic auto-reverts on error if used inside an Action;
      // otherwise re-fetch or accept the rollback semantics of your data layer
    }
  }

  return (
    &#x3C;button
      type="button"
      aria-pressed={optimistic.likedByMe}
      onClick={handleClick}
    >
      {optimistic.likedByMe ? '♥' : '♡'} {optimistic.likes}
    &#x3C;/button>
  );
}
```


How `useOptimistic` works:


1. It takes the *current* (server) state and a reducer that applies an optimistic update.
2. Inside an Action (or during a transition), you call the setter with the optimistic update; the UI reflects the update immediately.
3. When the underlying state finally updates (via revalidation, refetch, etc.), the optimistic state automatically resyncs.
4. If the Action fails or the state doesn't update as expected, the optimistic state reverts on the next render.


This is the pattern Diego uses at *Loom* for optimistic updates in collaborative editing. We will see it again in Chapter 12 alongside TanStack Query's `onMutate`, which handles the same problem at a different layer.


## 6.7 Transitions — useTransition and startTransition


React 18 introduced transitions; React 19 refined them. The motivation: some state updates are "urgent" (typing in an input, clicking a button — the user expects an instant response) and some are "transitions" (filtering a long list, switching tabs — slight delay is okay if the urgent update isn't blocked).


```
import { useTransition, useState } from 'react';

function FilterableList({ items }: { items: Item[] }) {
  const [filter, setFilter] = useState('');
  const [deferredFilter, setDeferredFilter] = useState('');
  const [isPending, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent&#x3C;HTMLInputElement>) {
    setFilter(e.target.value); // urgent — input updates immediately
    startTransition(() => {
      setDeferredFilter(e.target.value); // transition — list re-renders later
    });
  }

  const filtered = items.filter(item => item.name.includes(deferredFilter));

  return (
    &#x3C;>
      &#x3C;input value={filter} onChange={handleChange} />
      {isPending &#x26;&#x26; &#x3C;span>Filtering…&#x3C;/span>}
      &#x3C;ul>
        {filtered.map(item => &#x3C;li key={item.id}>{item.name}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/>
  );
}
```


`startTransition` marks the wrapped update as a transition. React can interrupt or defer the re-render that the transition triggers if a more-urgent update comes in. The user types, the input updates immediately, and the list filtering happens in the background without blocking input.


The closely-related `useDeferredValue` does similar work for a single value:


```
const deferredFilter = useDeferredValue(filter);
```


Both are 2026 staples for performance-sensitive interactions. Use transitions when you have an expensive render that depends on a fast-changing input.


## 6.8 The 2026 Hook Decision Tree


A short cheat sheet for "which hook do I reach for?":


| Need | Hook |
|---|---|
| Local state for one or a few values | `useState` |
| State with multiple discrete states | `useReducer` |
| State outside re-rendering (DOM, timers) | `useRef` |
| Subscribe to external system | `useEffect` (the one legitimate case) |
| Sync URL/storage with state | `useEffect` (carefully) |
| Read Context | `use(Context)` or `useContext` |
| Unwrap a Promise (with Suspense) | `use(promise)` (typically passed from RSC) |
| Form / async action submission | `useActionState` + `&#x3C;form action={...}>` |
| Optimistic UI update | `useOptimistic` |
| Mark an update as low-priority | `useTransition` or `useDeferredValue` |
| Memoize a value | **Don't** — let the Compiler |
| Memoize a callback | **Don't** — let the Compiler |
| Compose reusable logic | Custom hook |


The last two rows are the new 2026 advice. Removing `useMemo` and `useCallback` from your active vocabulary is a small but real cognitive shift. You will catch yourself reaching for them by reflex; let the reflex pass.


## 6.9 Common Mistakes With React 19 Features


Even the new features have pitfalls.


### Creating Promises inside use()


```
// WRONG
function MyComponent({ id }: { id: string }) {
  const data = use(fetch(`/api/${id}`).then(r => r.json())); // new Promise every render!
  return &#x3C;div>{data.name}&#x3C;/div>;
}
```


This creates a new Promise on every render. The component suspends, the Promise resolves, the component re-renders, creates a new Promise, suspends again, forever. The Promise must come from a stable source — typically passed as a prop from a Server Component or memoized once at a higher level.


### Forgetting Suspense boundaries


`use(promise)` without a `&#x3C;Suspense>` ancestor errors. The component has nothing to suspend into.


### useOptimistic outside an Action


`useOptimistic` is designed to work inside Actions and Transitions, which provide automatic rollback semantics. Using it outside (in a plain event handler) requires you to manage rollback manually. Easy mistake to make.


### Treating `useActionState`'s state as primary


`useActionState`'s state is the *result* of the last action. It's not where you put your form fields' values; those should be uncontrolled (`name="email"`) and read from `FormData` on submit. Mixing controlled inputs with `useActionState` works but produces messy code.


### Common Misconception


A common misconception is that the React Compiler optimizes *all* React code by some inscrutable magic. It doesn't — it specifically auto-memoizes values and callbacks. It doesn't speed up first renders, it doesn't make data fetching faster, it doesn't optimize CSS, it doesn't reduce bundle size. Its scope is precise: the manual memoization layer. Setting unrealistic expectations leads to disappointment ("we enabled the Compiler and our page is still slow"); the Compiler is a real win but it solves one specific problem.


A second common misconception is that the Compiler "removes the need to think about performance." It doesn't — it removes the need to *manually annotate* memoization. You still have to:


- Avoid unnecessary state.
- Keep components focused.
- Move state down or children up to constrain re-renders.
- Profile to identify real bottlenecks.


The Compiler is a partner in performance work, not a replacement.


## 6.10 Exercises


### Concept Check


**Q1.** Explain in one paragraph why manual `useMemo` is mostly legacy in 2026. Include both the Compiler argument and the cost-of-manual-memoization argument.


Hint
Compiler does it automatically; manual is error-prone.


**Answer:** Manual `useMemo` was the way to stabilize a value's identity across renders, so that downstream React.memo or `useEffect` dependencies could skip work. But manual memoization is error-prone — wrong dep arrays cause stale values, missing deps go unnoticed, and unnecessary memoization adds ceremony without benefit. The React Compiler analyzes your code at build time and inserts memoization automatically and correctly, covering more cases than humans typically remember to annotate, and using a faster cache primitive than `useMemo`. The net effect: the Compiler does the work better than a human, and removing manual memoization makes code shorter and clearer. Manual `useMemo` survives only in pre-Compiler codebases, in unusual cases the Compiler bails out on, or in measured hotspots where a developer has profiled and decided manual control is needed — a rare situation in 2026.


**Q2.** When is `use(promise)` the right choice vs TanStack Query for client-side data? Give one case for each.


Hint
Promise source, feature set, simplicity.


**Answer:**


**`use(promise)` is right when**: the Promise comes from a Server Component (i.e., you're integrating server-fetched data with a client component that wants Suspense semantics), or when you have a single one-shot Promise without needing caching, retries, refetching, or dedup. It is intentionally simple and stays out of your way.


**TanStack Query is right when**: the data has cache semantics (multiple consumers should share results), needs polling/refetching, needs optimistic mutations with rollback, should retry on error, should deduplicate concurrent requests, or should integrate with the broader data layer (mutations invalidating queries). For most client-side data on a 2026 app, TanStack Query is the right tool because real apps want most of these features.


The dividing line: `use(promise)` for "I have this Promise; resolve it with Suspense and move on"; TanStack Query for "I have a data layer with cache and mutation semantics."


**Q3.** Why does `useActionState` produce simpler form code than manual `useState` for each field?


Hint
Pending state, FormData, error handling.


**Answer:** `useActionState` handles three things that manual `useState`-per-field versions all have to hand-roll: the pending state during submission (one boolean, automatically managed), the action result (success or error data returned from the server), and FormData parsing on the server (the action receives a typed FormData, no need for `useState` on each field). The form inputs themselves can be *uncontrolled* (`&#x3C;input name="email" />`) — React doesn't need a state setter for each field because the browser already captures the values in FormData on submit. The result: a `useActionState` form has 1 hook for state vs N+1 (`useState` per field plus a pending state) in the manual version, no `e.preventDefault()` boilerplate, no manual try/catch around the submission, and built-in progressive enhancement (the form works without JS). Multiply across a 15-field form and the difference is dramatic.


**Q4.** What does the React Compiler *not* do? Give two specific things it doesn't help with.


Hint
First render, side effects, bundle size, fetching.


**Answer:**


1. **The first render.** Memoization is for re-renders. The Compiler doesn't make initial page loads faster. If your component takes 200 ms to render the first time because of an expensive computation, the Compiler does nothing — it only helps on subsequent renders of the same component with the same inputs.


2. **Side-effect-heavy code or rule-violating code.** If your component mutates props, performs I/O in render, calls hooks conditionally, or otherwise violates the rules of React, the Compiler may bail out (not memoize the component at all) or produce buggy memoization. The Compiler is not a fix for incorrect code; it's an optimizer for correct code.


(Bonus 3: bundle size — the Compiler adds a tiny runtime utility but doesn't shrink your code; in fact, it often makes the compiled output slightly larger than your source. Bonus 4: data fetching — it doesn't speed up network requests, only the React work around them.)


The Compiler is a specific tool with a specific scope. Knowing what it isn't is as important as knowing what it is.


**Q5.** Why is `useOptimistic` typically used inside an Action or Transition rather than a plain event handler?


Hint
Automatic rollback when the action fails or the underlying state changes.


**Answer:** `useOptimistic`'s rollback semantics are tied to the lifecycle of the Action or Transition that triggered the update. Inside an Action, when the action finishes (success or failure), React automatically resyncs the optimistic state with the underlying state — successful actions update the underlying state and the optimistic value matches; failed actions leave the underlying state unchanged and the optimistic value reverts. Outside an Action, there's no automatic lifecycle, so the optimistic update "sticks" until something else triggers a state change. You can use it outside Actions but you have to manage rollback manually, which defeats much of the point. The hook was designed for the Action model; using it elsewhere is possible but suboptimal. In 2026 production code, almost every use of `useOptimistic` is paired with `useActionState` or a `startTransition` wrapping a server mutation.


**Q6.** A team enables the React Compiler. After two weeks they notice no performance improvement. What are three plausible explanations?


Hint
Compiler bailouts, no measured hotspots, wrong layer of the stack.


**Answer:**


1. **Most components were already memoized correctly by hand.** If the codebase had thorough `useMemo`/`useCallback` and was small enough that manual annotations were maintained, the Compiler's automatic version is no faster than the manual one. The wins from the Compiler in this case are *code cleanliness* and *future maintenance ease*, not *runtime performance*.


2. **The performance bottleneck isn't render work.** If pages are slow because of network requests, large bundles, or expensive imperative work (canvas, third-party libraries), no amount of render-memoization moves the needle. The Compiler doesn't help here. The team needs to profile first — RUM data, Lighthouse, DevTools Performance panel — to identify what's actually slow.


3. **The Compiler bailed out on the components that matter.** If the slow components have rule-of-React violations (prop mutation, side effects in render, conditional hooks), the Compiler skips them. Enabling the `eslint-plugin-react-compiler` would show this — there would be warnings on the relevant files. Fixing those would let the Compiler do its job.


A fourth possibility: **the team's apps aren't render-bound in real-world usage.** Lots of apps look fine on developer machines but are bottlenecked by network on real users. The Compiler is a render-layer optimization; for many apps, render is not the limit.


The lesson: profile before and after; don't assume the Compiler is a silver bullet. It is a real but specific improvement, and benefits are measurable when render-layer work is what's slow.


### Application Problems


**Q1.** Rewrite Lena's `PodcastList` from §6.3 to use `useActionState` for handling the play action with server-side recording of play events. The action should record the play on the server and return a success/error state; the button should disable while pending.


Hint
useActionState wraps the action; pass formAction to the button via a form.


**Answer:**


```
import { useActionState } from 'react';

type PlayResult =
  | { status: 'idle' }
  | { status: 'success'; playedAt: string }
  | { status: 'error'; message: string };

async function recordPlay(
  _prev: PlayResult,
  formData: FormData,
): Promise&#x3C;PlayResult> {
  'use server';
  const episodeId = String(formData.get('episodeId') ?? '');
  try {
    await db.plays.create({ episodeId, at: new Date() });
    return { status: 'success', playedAt: new Date().toISOString() };
  } catch (err) {
    return {
      status: 'error',
      message: err instanceof Error ? err.message : 'Failed',
    };
  }
}

type PlayButtonProps = {
  episodeId: string;
};

export function PlayButton({ episodeId }: PlayButtonProps) {
  const [state, formAction, pending] = useActionState(recordPlay, { status: 'idle' });

  return (
    &#x3C;form action={formAction}>
      &#x3C;input type="hidden" name="episodeId" value={episodeId} />
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Recording…' : 'Play'}
      &#x3C;/button>
      {state.status === 'error' &#x26;&#x26; (
        &#x3C;span role="alert">{state.message}&#x3C;/span>
      )}
    &#x3C;/form>
  );
}
```


Notes:


- The hidden input carries the episode ID into FormData.
- `pending` automatically tracks the request lifecycle; the button disables during.
- No `useState` for local state; the action's result is the source of truth.
- Progressive enhancement: with JS disabled, the form still submits and the action runs on the server (with a page reload).
- The error is displayed inline with `role="alert"` so screen readers announce it.


This is the 2026 idiom for any action-triggered server work. Chapter 18 covers Server Actions in depth, including error boundaries and revalidation; this is the form-side use.


**Q2.** Profile and verify the Compiler.


Take this small component and predict, without running it, which expressions the Compiler would memoize. Then list two ways to verify your prediction.


```
function EpisodeRow({
  episode,
  onPlay,
  showDescription,
}: {
  episode: { id: string; title: string; description: string };
  onPlay: (id: string) => void;
  showDescription: boolean;
}) {
  const formatted = formatTitle(episode.title);
  const handleClick = () => onPlay(episode.id);

  return (
    &#x3C;li onClick={handleClick}>
      &#x3C;h3>{formatted}&#x3C;/h3>
      {showDescription &#x26;&#x26; &#x3C;p>{episode.description}&#x3C;/p>}
    &#x3C;/li>
  );
}
```


Hint
Compiler memoizes values and callbacks; verify via DevTools or by inspecting compiled output.


**Answer:**


Predictions:


1. **`formatted`**: depends only on `episode.title`. The Compiler will memoize this so it only recomputes when `episode.title` changes.
2. **`handleClick`**: captures `onPlay` and `episode.id`. The Compiler will memoize the closure so its identity is stable as long as `onPlay` and `episode.id` are stable.
3. **The JSX tree**: the Compiler may memoize parts of the JSX (the `&#x3C;h3>` for instance) so the React reconciler can skip diffing when inputs haven't changed.


Two ways to verify:


1. **React DevTools Profiler**: install React DevTools, open the Profiler tab, record a parent re-render that passes new props that *don't* change `episode.title` or `onPlay`. With the Compiler enabled, `EpisodeRow` should appear as "did not render" (or as having skipped reconciliation). Without the Compiler, it would appear as re-rendered.


2. **Inspect the Compiler's output**: with `babel-plugin-react-compiler` enabled, the compiled JavaScript shows the memoization machinery. For a single component, you can run the Compiler in isolation (there's a CLI/Babel API) and inspect the output. You'll see `useMemoCache` calls inserted by the Compiler with cache slots for each memoizable expression.


The verification matters because the Compiler's documentation is good but not exhaustive; for hot paths in your app, knowing exactly what's memoized lets you make informed decisions if you ever need to manually intervene.


**Q3.** AI sub-question. An LLM produced this code. Four issues; rewrite using 2026 idioms.


```
function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setPending(true);
    setError('');
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error('Signup failed');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }, [email, password]);

  const emailValid = useMemo(() => email.includes('@'), [email]);

  return (
    &#x3C;form onSubmit={handleSubmit}>
      &#x3C;input value={email} onChange={e => setEmail(e.target.value)} />
      &#x3C;input type="password" value={password} onChange={e => setPassword(e.target.value)} />
      &#x3C;button type="submit" disabled={pending || !emailValid}>
        {pending ? 'Submitting...' : 'Sign up'}
      &#x3C;/button>
      {error &#x26;&#x26; &#x3C;p>{error}&#x3C;/p>}
    &#x3C;/form>
  );
}
```


Hint
useActionState, drop manual memoization, FormData over controlled state, role="alert".


**Answer:** Four issues:


1. **Manual `useState`-for-each-field + manual `useCallback` + manual `useMemo`** — all replaced by `useActionState` and the Compiler.
2. **`err: any`** — should be `unknown` with a type narrowing.
3. **`{error &#x26;&#x26; &#x3C;p>{error}&#x3C;/p>}`** — should be `role="alert"` for screen readers.
4. **`e.preventDefault()` and `onSubmit`** — can be replaced with `action={...}` and uncontrolled inputs (`FormData` reads them in the action).


Rewrite:


```
import { useActionState } from 'react';

type SignupResult =
  | { status: 'idle' }
  | { status: 'error'; message: string }
  | { status: 'success' };

async function signupAction(
  _prev: SignupResult,
  formData: FormData,
): Promise&#x3C;SignupResult> {
  'use server';
  const email = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');
  if (!email.includes('@')) {
    return { status: 'error', message: 'Invalid email' };
  }
  if (password.length &#x3C; 12) {
    return { status: 'error', message: 'Password too short' };
  }
  try {
    await db.users.create({ email, passwordHash: await hash(password) });
    return { status: 'success' };
  } catch (err) {
    return {
      status: 'error',
      message: err instanceof Error ? err.message : 'Signup failed',
    };
  }
}

export function SignupForm() {
  const [state, formAction, pending] = useActionState(
    signupAction,
    { status: 'idle' },
  );

  return (
    &#x3C;form action={formAction}>
      &#x3C;label>
        Email
        &#x3C;input name="email" type="email" required autoComplete="email" />
      &#x3C;/label>
      &#x3C;label>
        Password
        &#x3C;input
          name="password"
          type="password"
          required
          minLength={12}
          autoComplete="new-password"
        />
      &#x3C;/label>
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Signing up…' : 'Sign up'}
      &#x3C;/button>
      {state.status === 'error' &#x26;&#x26; (
        &#x3C;p role="alert">{state.message}&#x3C;/p>
      )}
      {state.status === 'success' &#x26;&#x26; (
        &#x3C;p role="status">Welcome aboard!&#x3C;/p>
      )}
    &#x3C;/form>
  );
}
```


Improvements:


- One hook (`useActionState`) replaces four `useState` and one `useCallback` and one `useMemo`.
- Validation runs on the server (more secure; not bypassable).
- Native HTML validation (`required`, `minLength`, `type="email"`) gives basic client-side feedback for free.
- `autoComplete` lets password managers and autofill work.
- `role="alert"` and `role="status"` make screen readers announce results.
- Progressive enhancement: works without JS.
- No `useCallback` or `useMemo`: the Compiler handles whatever stability matters.


Line count: roughly the same, but the responsibility split is cleaner (UI in the component; logic in the action) and the correctness is higher (server-side validation, no race in pending state, screen-reader announcements). This is the kind of refactor Lena does on every form review.


### Think Deeper


**Q1.** Defend (a) "Server Actions and useActionState replace 80% of API routes"; (b) "Server Actions are useful but most apps still need REST APIs"; (c) "The right boundary is task-specific — form-driven mutations should be Server Actions; external clients should use REST." Use 2026 evidence.


**Discussion:**


(a) The "Server Actions replace APIs" case: most apps' API routes exist to handle UI mutations — submit a form, create a record, update a field. Server Actions handle exactly this case more elegantly: no separate route file, no JSON parsing, no FormData manual handling, automatic CSRF protection (Next.js implements it), automatic revalidation of dependent data. For most internal app code, Server Actions are simpler, safer, and more productive. The 2024–2025 Next.js app router push toward Server Actions reflects this — many recent Next.js apps have very few API routes.


(b) The "still need APIs" case: not every consumer is a browser. Mobile apps, third-party integrations, webhooks, programmatic clients all need stable HTTP endpoints with JSON bodies, versioning, OpenAPI documentation, and rate limiting. Server Actions are framework-internal; they can't be the API for an iOS app or a Stripe webhook. Plus, even within the web app, some mutations (e.g. autocomplete suggestions, file uploads with progress, complex multi-step flows) don't fit the form-action shape and need direct API control.


(c) The task-specific case: ask "who calls this?" If only the web app's own forms call it, it's a Server Action. If anything else might call it — mobile, third party, webhooks, internal scripts, future API consumers — it's a REST or RPC endpoint. The two coexist. Many 2026 apps have ~80% Server Actions for UI work and ~20% REST/RPC for external boundaries. We will see this distinction in Chapter 19.


(c) is the right call here. (a) gets the direction right but skips the consumer question — *some* APIs are unavoidably external (Stripe webhooks, mobile clients, third-party integrations). (b) gets the universe right but the boundary wrong — *most* internal mutations are genuinely better as Server Actions. The senior judgment makes the boundary an explicit decision per endpoint: "is this consumed by anything other than this app's forms?" If yes, REST; if no, Server Action.


**Q2.** Defend (a) "The React Compiler should be on by default in every new project"; (b) "The Compiler should be opt-in until 2027 when it's fully proven"; (c) "On by default for new apps; opt-in for existing apps." Anchor in real adoption data.


**Discussion:**


(a) Opt in from day one on new projects: the Compiler is production-ready and Next.js 15 ships with first-class opt-in (`experimental.reactCompiler: true`); Vercel's own deployments run on it; Meta runs many internal apps on it. The technology is proven at scale. For a 2026 new project, the cost of *not* enabling the Compiler is real (writing manual `useMemo`s you don't need) and the cost of enabling it is near-zero. New projects don't have legacy code to migrate; they start clean — flip the flag in `next.config.js` on day one.


(b) Wait-until-2027: the Compiler is still evolving. Edge cases continue to surface. Bailout behavior is not fully documented. A team that hits a Compiler regression has a hard debug path because the Compiler's optimization is invisible at the source-code level. Conservative teams may prefer to wait until the maturity is undeniable.


(c) Hybrid: opt-in for new apps now; recommend it for an existing app once `eslint-plugin-react-compiler` is clean on the hot paths. This is the actual 2026 practice: new Next.js 15 projects flip `experimental.reactCompiler` from day one; existing Next.js 14 → 15 upgrades run the ESLint plugin first, fix violations, then enable it on hot paths with profiling at each step.


In 2026 the right call is (a). Position (b) was reasonable in 2024 but is now hard to defend: the Compiler has shipped, stabilized, and ships in Vercel's and Meta's own production apps. Position (c)'s caution about legacy migrations is real, but the *default decision for a new project* is unambiguously "opt in to the Compiler." The cost of *not* enabling it is real (writing manual `useMemo`s you don't need); the cost of enabling it is near-zero on a clean codebase. Existing apps are a different conversation: run the ESLint plugin, fix the violations, enable it with profiling at each step. But that's a migration playbook, not a rebuttal to the default.


**Q3.** Defend (a) "All async data should be fetched on the server via RSC or Server Actions, never on the client"; (b) "Client-side fetching is still essential — many apps have real-time, interactive, or user-driven data needs"; (c) "Server-fetch by default; client-fetch by exception with a clear reason." Anchor in 2026 patterns and Diego's Loom use case.


**Discussion:**


(a) Server-only: most data is read on initial load. RSC fetches at server render time, eliminates the client round trip, makes pages faster and smaller. Mutations should be Server Actions for the same reason — they integrate with revalidation and progressive enhancement. The client-side fetch is a 2018-era pattern; 2026 apps should not need it for the common case.


(b) Client-fetch is essential: real-time apps (Diego's Loom) need WebSocket connections and continuous data flow. User-driven interactions (autocomplete, infinite scroll, search-as-you-type) need responsive client-side fetching with debouncing, dedup, and caching. TanStack Query exists because these needs are real and ongoing. Saying "always server" ignores the entire interactive-app category.


(c) The hybrid view: the default is server-fetch for initial state; client-fetch is *the exception* with a clear motivating reason — real-time data, user-driven dynamic queries, optimistic mutations, or data shared across components. Each client-fetch should be justifiable.


Take (c). (a) is too pure — real apps have client-side data needs (autocomplete, infinite scroll, real-time presence) that no amount of RSC ideology eliminates. (b) is correct about the existence of those needs but understates how many apps over-use client-fetching for things that should be server-rendered (`useEffect` + `setUser` for data the server could have rendered in one round trip). The senior judgment is procedural: when designing a new feature, *start* with the question "can this be a Server Component?" If yes (most reads), do that. If no (real-time, interactive, user-driven), use TanStack Query. The default is server; the exception is justified.


For Diego at *Loom*: most of his data is real-time collaborative state, which must be client-side (WebSocket-driven). But the *initial* state (the document on first load, the user's profile, the list of collaborators) is all RSC-fetched. The boundary is well-defined: static-or-initial data is server; live-collaborative data is client. The two layers compose cleanly.


## Chapter Summary


React 19 and the React Compiler together represent the biggest change to how React is written since hooks. The Compiler auto-memoizes values and callbacks, retiring manual `useMemo` and `useCallback` for ~95% of cases. React 19 adds new hooks — `use`, `useActionState`, `useOptimistic`, refined `useTransition` — that make several previously awkward patterns straightforward, especially form actions, async unwrapping, and optimistic updates. The combined effect is shorter code that is also more correct.


Lena's worked migration at *Currents* showed the migration shape: enable the Compiler, run the lint plugin, fix violations, codemod-remove manual memoization, verify with DevTools. Net result on a 4,000-line codebase: ~480 lines removed, code clearer, runtime no slower (sometimes faster). The pattern generalizes; expect this in 2026 codebases.


Lie-2 (Old data-fetching patterns) and Lie-5 (Missing loading/error states) both saw indirect resolution. `use(promise)` + Suspense and `useActionState` provide first-class loading and error states without the manual `useState`-for-pending dance. AI-generated code that still produces the manual dance is recognizable as 2022-vintage; the senior reviewer's job is to update on review (Chapter 28).


Looking forward: Chapter 7 introduces React Server Components — the 2026 default mental model. The `use(promise)` hook from this chapter is where RSC's data fetching meets client components, so understanding `use` matters before Chapter 7 dives in. Chapter 8 then completes the picture with the boundary, streaming, and the worked migration. By the end of Chapter 8 you'll have the full 2026 React mental model. Chapters 9-29 then turn that model into a working app, with framework, state management, forms, deployment, performance, accessibility, and AI-collaborative UI generation.


Dan Abramov's voice — direct about tradeoffs, mechanical-respect for the framework's design, allergic to magic — informs the chapter and the next two. If you internalize one Dan-style habit, let it be this: *prefer obvious code that the framework can optimize over clever code that you've optimized by hand.* The Compiler is the framework keeping its end of the bargain.

© Socratopia — socratopia.app← PreviousReact Components, Hooks, and the Mental ModelNext →React Server Components — The 2026 Default Mental Model•*Hold onto Dan's rule: prefer obvious code the framework can optimize over clever code you optimized by hand. Next chapter we plug use(promise) into Server Components — want to walk into RSC together?

Download FreeSocratopia · No reading required · No language barrier