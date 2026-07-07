# Chapter 5: React Components, Hooks, and the Mental Model


Lena Petrović has a Monday-morning code review queue. She opens it; six pull requests from three engineers; all are React components. Within fifteen minutes she has approved two, requested changes on three, and one she has flagged for a working session because "this is going to require a real conversation."


Watch over her shoulder. The component that needs the conversation has a `useEffect` that fetches data, depends on a callback prop, and the prop's identity changes on every parent render. So the effect runs on every parent render, which fetches the data on every parent render, which causes the parent to re-render, which changes the callback's identity, which runs the effect again. The component is a loop. The author didn't see it because the rule that connects all four observations is *the dependency-array trap*, and in Lena's team's RUM data and review queue it is the most common source of React bugs by a wide margin.


This is what Chapter 5 is about. Not "what is `useState`?" — you can find that in any introduction. The chapter is about the *mental model* that lets a senior engineer like Lena read a 300-line component in two minutes, point at three lines, and say "here, here, and here are the problems." The mental model has four parts: what re-renders when, what state belongs where, how effects interact with rendering, and what the hook rules are protecting you from. Every hook fits into one of those four.


We will use Lena's *Currents* podcast app as the running example. By the end of the chapter you should be able to write components that don't end up in her "needs a working session" pile.


## 5.1 Components, Once More — But Concretely


A React component is a JavaScript function that takes props as an argument, optionally calls hooks (for state and effects), and returns JSX (which compiles to a tree-of-objects describing the desired UI). The framework's job is to call this function with the right inputs, compare the output to last time, and update the DOM accordingly.


Two things distinguish a component from a normal function:


1. It can call **hooks** — functions like `useState`, `useEffect`, `useMemo` whose names start with `use`. Hooks let the function remember state across calls, schedule side effects, and access framework-managed values like context or refs.


2. It must follow the **rules of hooks**:


- Refs (`useRef`) — changing `ref.current` does not trigger re-render. This is the entire point of refs: state outside the render cycle.
- DOM events firing — events that don't call setters don't trigger re-render.
- Network requests resolving — until you call a setter to update state, nothing re-renders.


### The subtree-rerender trap


Here's the bug Lena saw at the start of the chapter, isolated:


```
function Parent() {
  const [count, setCount] = useState(0);

  return (
    &#x3C;>
      &#x3C;button onClick={() => setCount(c => c + 1)}>+&#x3C;/button>
      &#x3C;ExpensiveChild />
    &#x3C;/>
  );
}

function ExpensiveChild() {
  const items = useExpensiveData();
  return &#x3C;div>{items.length} items&#x3C;/div>;
}
```


Click the button, `count` increments, `Parent` re-renders, `ExpensiveChild` re-renders, `useExpensiveData` runs again. If `useExpensiveData` is genuinely expensive (e.g. a 50 ms computation), the button feels laggy.


The fix is one of:


1. **Move state down**. If `count` is only used in the button, extract a `&#x3C;Counter />` component that owns it.
2. **Move children up**. Pass `&#x3C;ExpensiveChild />` as a prop or `children` from a grandparent that doesn't re-render.
3. **Memoize the child**. `const MemoChild = React.memo(ExpensiveChild)`. Now the child only re-renders if its props change.
4. **Use the React Compiler**. With it on (Chapter 6), the Compiler auto-memoizes children whose props are stable. This is the 2026 default and removes most of the manual `React.memo` work.


The Compiler is the 2026 answer for most cases. We will see it in detail in Chapter 6. For now, the mental model is: *the subtree re-renders by default; the Compiler may auto-skip parts; you can verify with the React DevTools profiler.*


### Common Misconception


A common misconception is that "if I write `React.memo` around a component, it won't re-render when its parent re-renders." That's not quite right. `React.memo` re-renders the component *when its props are different* by shallow comparison. If a parent passes a new object literal or a new function on every render — `&#x3C;Child onClick={() => save()} />` — the prop's identity changes every render, so `React.memo` doesn't skip anything. Adding `React.memo` without also stabilizing the props is a common cargo-culted optimization that doesn't actually help.


Before 2024 the answer was: wrap the function in `useCallback` and the object in `useMemo` so their identity is stable across renders. After 2024, with the React Compiler on, the Compiler does this for you automatically. The Compiler's job is precisely to stabilize prop identities so `React.memo` (and its internal equivalent) work. By 2026, the Compiler is the right answer for ~95% of cases.


## 5.4 useReducer — When State Has Shape


When state has a state-machine flavor (multiple discrete states with allowed transitions), `useReducer` is cleaner than `useState`:


```
type FormState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'error'; message: string }
  | { status: 'success' };

type FormAction =
  | { type: 'submit' }
  | { type: 'error'; message: string }
  | { type: 'success' }
  | { type: 'reset' };

function reducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'submit':
      return state.status === 'idle' || state.status === 'error'
        ? { status: 'submitting' }
        : state;
    case 'error':
      return state.status === 'submitting'
        ? { status: 'error', message: action.message }
        : state;
    case 'success':
      return state.status === 'submitting'
        ? { status: 'success' }
        : state;
    case 'reset':
      return { status: 'idle' };
  }
}

function SignupForm() {
  const [state, dispatch] = useReducer(reducer, { status: 'idle' });

  async function handleSubmit() {
    dispatch({ type: 'submit' });
    try {
      await fetch('/api/signup', { method: 'POST' });
      dispatch({ type: 'success' });
    } catch (err) {
      dispatch({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unknown error',
      });
    }
  }

  return (
    &#x3C;form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
      {/* fields go here */}
      &#x3C;button type="submit" disabled={state.status === 'submitting'}>
        {state.status === 'submitting' ? 'Signing up…' : 'Sign up'}
      &#x3C;/button>
      {state.status === 'error' &#x26;&#x26; &#x3C;p role="alert">{state.message}&#x3C;/p>}
      {state.status === 'success' &#x26;&#x26; &#x3C;p>Welcome aboard!&#x3C;/p>}
    &#x3C;/form>
  );
}
```


Three things `useReducer` gives you that `useState` doesn't:


1. **Centralized transitions**: the reducer is the only place state changes, so the rules are auditable.
2. **Impossible-state detection**: TypeScript narrows on `state.status` and the compiler catches "you can't be in `error` and `success` at the same time."
3. **Action log**: easy to add logging in one place (the reducer) for every state change. Useful for debugging and for analytics.


A rule of thumb: if a `useState`'s state has three or more discrete states *or* if you find yourself writing helper functions to update it consistently, switch to `useReducer`. Otherwise `useState` is simpler.


React 19 added a closely related hook: `useActionState` (formerly `useFormState`), which is `useReducer` specialized for async actions. We will see it in Chapter 6.


## 5.5 useEffect — The Hook You Should Reach for Less Often


`useEffect` schedules a side effect to run *after* the component renders. The signature:


```
useEffect(() => {
  // setup: runs after render
  return () => {
    // cleanup: runs before next setup, and on unmount
  };
}, [dependencies]);
```


The dependency array controls when the effect re-runs. The cleanup function (if returned) runs before the next setup and on unmount.


### When to use useEffect


The honest 2026 list of legitimate `useEffect` use cases:


1. **Subscriptions to external systems**: WebSocket, IntersectionObserver, window resize, MutationObserver, browser APIs that need attach/detach lifecycles.
2. **Imperative DOM interactions**: focusing an element after a state change, scrolling to a position, integrating with a non-React library.
3. **Synchronizing React state with external state**: `localStorage`, URL params, document title.
4. **Logging**: analytics events that should fire on specific state transitions.


That's about it. Notice what's *not* on the list: data fetching. In 2026, data fetching belongs in Server Components (Chapter 7), TanStack Query / SWR (Chapter 12), or `use()` (Chapter 6), not in `useEffect`. The `useEffect` data fetching pattern is **Lie-2** in its most pure form.


A note on the chapter's worked rewrites: anywhere this chapter shows a `useEffect`-based rewrite alongside a TanStack Query or RSC version (the Hannah Cursor anecdote in §5.5, the Lena audio-player vignette in §5.9, the Application Q2 drill), the `useEffect` form is kept only so the *rest* of the component rewrite — types, error handling, accessibility, key props — has something to compare against. Chapter 7 then retires the data-fetching `useEffect` definitively. Don't copy the `useEffect`-fetch versions verbatim into 2026 production code.


This is the spot in the book where Lie-2 stops being theoretical and starts being a chore. Hannah at *Sketchpad* runs Cursor in agent mode for most new components — "wire up a tag filter for the episode grid," and let the agent stub the file. Roughly seven prompts out of ten still come back with `useEffect(() => { fetch(...).then(setData); }, [])` at the top of the component, complete with the missing-loading-state and the missing-error-state and the missing-cleanup. The model has read fifteen years of blog posts that taught the pattern, and the 2026 React docs telling it not to are a smaller share of its training distribution. Hannah's working rule now is *every Cursor-generated component gets read for `useEffect` before it gets read for anything else*; if she sees the pattern, she stops the agent, pastes "this should be a Server Component or `useQuery` — try again," and the second attempt is usually fine. The component-by-component cost is small. The cost of *not* checking is a slow accumulation of Lie-2 across the codebase that no single PR will be big enough to fix.


### The dependency array trap


This is the bug that ate Lena's morning. The dependency array tells React "re-run the effect when any of these change (by reference)." If you list an object or function whose identity changes every render, the effect re-runs every render.


```
function PodcastList({ filter }: { filter: { tag: string } }) {
  const [episodes, setEpisodes] = useState&#x3C;Episode[]>([]);

  useEffect(() => {
    fetch(`/api/episodes?tag=${filter.tag}`)
      .then(r => r.json())
      .then(setEpisodes);
  }, [filter]); // ← filter is a new object every render

  return /* ... */;
}
```


If the parent re-renders, `filter` is a new object literal (assuming the parent constructs `&#x3C;PodcastList filter={{ tag: 'tech' }} />`), so `filter` has a new identity, the effect re-runs, fetches, sets state, re-renders, parent re-renders again, new filter object, effect re-runs… loop.


The fixes:


1. **Depend on primitives**, not objects: `useEffect(..., [filter.tag])` — `filter.tag` is a string; its identity is stable when the string is.
2. **Stabilize the object** with `useMemo` or move it up the tree to where it doesn't change every render. (The React Compiler does this automatically.)
3. **Better: get rid of the effect.** Move data fetching to a Server Component or TanStack Query.


### Cleanup matters


If you set up something that needs tearing down — an event listener, a subscription, a timer — the cleanup function must remove it. Otherwise you leak listeners across re-renders, which is a real memory and bug source.


```
useEffect(() => {
  const handler = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);
```


Forgetting cleanup is the second-most-common effect bug. The pattern: every `addEventListener` needs a paired `removeEventListener`; every subscription needs an unsubscribe; every timer needs a clear.


### StrictMode and double-invocation


In development, React's StrictMode double-invokes effects (mount → unmount → mount). This is intentional: it surfaces missing cleanup. If your effect's cleanup is correct, double-invocation is a no-op; if it isn't, you see the bug immediately. The 2026 default is StrictMode on; never disable it.


### Common Misconception


A common misconception is that `useEffect(() => {...}, [])` "runs once when the component mounts." It runs *after the first render* — that's a subtle but important difference. By the time the effect runs, the DOM is committed, the user has seen the rendered output, and the effect is "later." This is exactly the round-trip-after-paint pathology of Lie-2: by the time `useEffect` runs and triggers a fetch, the page has already painted without the data.


A second misconception is "if I forget a dependency, the effect captures stale values." That's correct, but the lint rule will catch it (`react-hooks/exhaustive-deps`). The right response is *not* to silence the lint — that just hides the bug — but to refactor so the effect either really doesn't need the dependency (rare) or so the value is stabilized at a higher level. Silencing exhaustive-deps is the third-most-common effect bug.


## 5.6 useMemo and useCallback — Less Useful Than You Think


These two hooks memoize values and functions across renders. Their original purpose: prevent expensive recomputation on every render, and stabilize prop identity so memoized children skip re-renders.


In the 2026 post-Compiler world, *manual* `useMemo` and `useCallback` are mostly legacy. The React Compiler auto-memoizes both. Writing them by hand:


1. Pollutes the code with dependency arrays you have to maintain.
2. Is often *wrong* (forgotten or stale dependencies).
3. Provides no benefit over the Compiler's automatic version.


When you might still reach for them in 2026:


- The codebase doesn't have the Compiler enabled (yet).
- You have measured a real perf issue the Compiler isn't catching.
- You need predictability for a critical hot path and don't want to rely on the Compiler's analysis.


For new code in 2026: skip them by default; let the Compiler do its job; profile if you suspect a problem; reach for them only after measurement.


Chapter 6 covers the Compiler in depth. The mental shift to internalize now: stop writing `useMemo` and `useCallback` by default; write the code without them; let the Compiler decide what needs memoization.


## 5.7 useRef — State Outside Rendering


`useRef` returns a mutable object with a `.current` property. Changing `.current` does **not** trigger a re-render. The two main uses:


### Accessing DOM nodes


```
import { useRef, useEffect } from 'react';

export function FocusOnMount() {
  const inputRef = useRef&#x3C;HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return &#x3C;input ref={inputRef} type="text" />;
}
```


`ref` is the prop you pass to a DOM element to capture its node. The ref object's `.current` is set by React before effects run.


### Storing mutable values that don't trigger re-render


```
const intervalRef = useRef&#x3C;number | undefined>(undefined);

useEffect(() => {
  intervalRef.current = window.setInterval(tick, 1000);
  return () => window.clearInterval(intervalRef.current);
}, []);
```


Use refs for "I need to remember this across renders but it shouldn't *cause* a re-render when it changes." Timers, subscription handles, previous values, focus targets: all are ref territory.


### When NOT to use useRef


If a value *should* trigger re-render when it changes — anything user-visible — it's state, not a ref. The common bug is using refs for what should be state, then wondering why the UI doesn't update. Heuristic: if the JSX reads it, it's state; if only effects/handlers read it, it's probably a ref.


Diego at *Loom* uses refs heavily for one specific reason: the document editor receives WebSocket messages at ~30 Hz during live collaboration, and most of those messages do not need to trigger React renders — they update cursors, attribute selections, lock indicators, and other ephemera that get drawn directly to a canvas overlay. The pattern is `const cursorsRef = useRef(new Map())`, then a single `useEffect` subscribes to the WebSocket, mutates `cursorsRef.current` on each message, and calls `requestAnimationFrame` to repaint the overlay. State is reserved for the small set of things that *do* need rendering — the current user's selection, the document title, the connection status. The discipline is what keeps *Loom* responsive at 30 Hz: refs absorb the firehose; state stays sparse.


## 5.8 Custom Hooks — The Composition Primitive


Custom hooks are how you extract reusable logic. The contract: a custom hook is a function whose name starts with `use` and which can call other hooks.


```
import { useState, useEffect } from 'react';

export function useWindowWidth(): number {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return width;
}

// Usage in a component:
function ResponsiveCard() {
  const width = useWindowWidth();
  return &#x3C;div>{width &#x3C; 600 ? 'narrow' : 'wide'}&#x3C;/div>;
}
```


Custom hooks compose: they call other hooks, expose any return shape they want (a value, a tuple, an object), and let components use them anywhere a normal hook can be called.


### When to extract a custom hook


The trigger is *repetition with shared logic*. If two components do similar `useEffect` + state management work, extract the shared part into a custom hook. The rule "Don't repeat yourself" applies — but only when the duplication has shared meaning, not when two unrelated effects happen to look similar.


A useful guideline: a custom hook's name should describe *what it does*, not *what it returns*. `useWindowWidth` is good; `useStateAndEffect` is bad.


### A 2026 caveat: data-fetching custom hooks are mostly obsolete


A common 2018–2022 pattern: write `useFetch(url)` that wraps `useState` + `useEffect` + fetch. In 2026, this pattern is obsolete. Use TanStack Query (Chapter 12), which provides caching, retries, deduplication, loading states, and a hundred features your custom hook lacks. Or use Server Components, which fetch at render time on the server.


If you find yourself writing a fetching custom hook, you're rebuilding TanStack Query (or fighting the framework's data layer). Step back. Use the existing tool.


## 5.9 Lena's Currents — A Worked Component


To tie the chapter together, here is the *Currents* player component as Lena built it. It demonstrates state, refs, an effect (justified — it's a subscription, not data fetching), and clean prop typing.


```
import { useState, useEffect, useRef } from 'react';

type AudioPlayerProps = {
  src: string;
  initialVolume?: number;
  onProgress?: (seconds: number) => void;
};

export function AudioPlayer({
  src,
  initialVolume = 1,
  onProgress,
}: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef&#x3C;HTMLAudioElement>(null);

  // Sync volume when prop changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = initialVolume;
    }
  }, [initialVolume]);

  // Keep the latest `onProgress` in a ref so the subscription effect
  // does not have to re-run (and re-attach DOM listeners) every time
  // the parent passes a new callback identity. This is the canonical
  // 2026 fix for the "callback prop in the dependency array" trap.
  //
  // Why a ref and not `useCallback` at the parent? Two reasons. First,
  // the ref pattern is *local and bulletproof*: this component stays
  // stable no matter what the parent does, so a forgetful parent can't
  // break the player by passing a new callback every render. Second,
  // in the Compiler era we don't ask parents to remember `useCallback` —
  // the Compiler memoizes what it can, but the parent might be a Server
  // Component or an interop boundary the Compiler doesn't see. Storing
  // the latest callback in a ref puts the fix where the constraint lives
  // (inside the primitive that owns the subscription) instead of asking
  // every caller to participate in the stability contract.
  const onProgressRef = useRef(onProgress);
  useEffect(() => {
    onProgressRef.current = onProgress;
  }, [onProgress]);

  // Subscribe to progress events once (per audio element).
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    function handleTimeUpdate() {
      if (!audio) return;
      const next = audio.currentTime;
      setProgress(next);
      onProgressRef.current?.(next);
    }

    function handleEnded() {
      setPlaying(false);
    }

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      await audio.play();
      setPlaying(true);
    }
  }

  return (
    &#x3C;div className="audio-player">
      &#x3C;audio ref={audioRef} src={src} preload="metadata" />
      &#x3C;button
        type="button"
        onClick={togglePlay}
        aria-pressed={playing}
        aria-label={playing ? 'Pause' : 'Play'}
      >
        {playing ? '⏸' : '▶'}
      &#x3C;/button>
      &#x3C;span className="audio-player__progress" aria-live="polite">
        {formatTime(progress)}
      &#x3C;/span>
    &#x3C;/div>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
```


Things this gets right:


1. **Typed props** with optional fields and a callback prop.
2. **Two state variables** for two independent concepts (`playing`, `progress`).
3. **A ref** for the imperative `&#x3C;audio>` element.
4. **Two effects**, both with cleanup. Both legitimate: one syncs an imperative API, one subscribes to events.
5. **Semantic button** with `aria-pressed` and `aria-label`.
6. **`aria-live="polite"`** so screen readers announce progress.


Things it does *not* do: no `useMemo`, no `useCallback`, no `React.memo`. The Compiler handles whatever optimization is needed. The code is short and clear.


This is the component shape Lena approves. The "needs a working session" pile has `useEffect` data fetching, prop-drilled callbacks without memoization, `useState` with bundled objects mutated in place, missing cleanups, and `&#x3C;div onClick>` buttons. Most of those are Thread C lies (Chapter 28).


## 5.10 Exercises


### Concept Check


**Q1.** Explain why "the dependency array trap" most often manifests as an infinite loop. What's the chain of cause-and-effect?


Hint
Effect runs → state changes → re-render → new prop identity → effect runs.


**Answer:** The chain has four steps that close into a loop. (1) An effect lists an object or function in its dependency array (`[filter]` or `[onSave]`). (2) The effect runs and calls a setter, changing state. (3) State change triggers a re-render. (4) During re-render, the parent (or this component) constructs a new object/function literal, so the dependency's identity is different from last render. (5) React compares dependencies by reference; the new identity ≠ the old; React decides the effect needs to re-run. Back to step 2. The loop runs until the page hangs or the browser tab consumes a CPU. The fix is always one of: depend on primitives instead of objects, stabilize the dependency's identity (Compiler does this automatically), or remove the effect entirely (e.g. data fetching → Server Component or TanStack Query). Recognizing this chain in code is one of the most useful pattern-matching skills a React reviewer can develop.


**Q2.** When should you reach for `useReducer` over `useState`? Give two specific signals.


Hint
Number of discrete states; complexity of transitions.


**Answer:** Two signals.


First, **the state has three or more discrete states** with allowed transitions between them. Examples: form (idle / submitting / error / success); video player (loading / paused / playing / ended); fetch result (idle / loading / success / error). Each state has different valid fields (success has data; error has message); each transition has rules (you can't go directly from idle to success). Modeling this with `useState` requires either a single object with optional fields (and discipline to update consistently) or multiple `useState`s (and discipline to keep them in sync). `useReducer` centralizes the transitions and lets TypeScript enforce impossible-state-impossible.


Second, **state updates require coordinated changes to multiple fields**. If every "submit" must set `submitting: true`, clear `error`, and increment `attemptCount`, doing that consistently across multiple call sites with `useState` invites drift. A reducer makes the transition atomic.


A third softer signal: if you find yourself wanting an action log (for debugging or analytics), reducers give you that for free — log every action in the reducer.


**Q3.** Why is `useEffect` for data fetching considered Lie-2 in 2026? List three replacements and when each is appropriate.


Hint
RSC, TanStack Query, use().


**Answer:** `useEffect` data fetching fetches *after* the page paints, requires manual handling of loading/error states, has no caching or deduplication, and ties data lifetime to component lifetime (unmounted components throw away their data). It is structurally inferior to the modern options. Three replacements:


1. **React Server Components** (Chapter 7): when the data is needed for initial render and the codebase uses an RSC-capable framework (Next.js App Router, Waku). The data fetches at server render time; the HTML includes the result; no client-side round trip. *Appropriate for:* most read-only initial loads on a page.


2. **TanStack Query (or SWR)** (Chapter 12): when the data is fetched after initial load, may change, needs caching, or is shared across components. *Appropriate for:* polling, infinite scroll, optimistic mutations, anything mutating that needs cache-coherent updates.


3. **The `use()` hook with a Promise** (Chapter 6): when you want to integrate Suspense with a fetched Promise without TanStack Query's full feature set. *Appropriate for:* RSC chapters where Promises are passed from server to client; simple cases where you want Suspense without an external library.


The fallback "useEffect for fetching" is only acceptable for *truly* effect-driven cases: a one-off non-cacheable fetch in response to a user action that produces no shared state. Those cases exist but are far rarer than 2018-era patterns assume.


**Q4.** Why is calling `setState` inside render a bad idea? What happens?


Hint
Setters trigger re-renders.


**Answer:** A setter call schedules a re-render. If you call a setter during render, you've scheduled another render before the current one finishes. React will then run the next render, which will call the setter again, scheduling yet another, and so on. React catches this in development with the error "Too many re-renders", but the underlying point is structural: render must be pure (no side effects), and calling a setter is a side effect. State changes in response to user input, effects, or external events; not during render itself.


The exception is *during initial render* via a deferred update mechanism — but for that the right pattern is `useEffect` (deferred) or `useState`'s lazy initializer, not a direct setter call. If you genuinely need state to depend on props in a way that requires a setter, the answer is almost always "you don't — derive the value during render instead of storing it as state." A common smell is `useState(props.value)` followed by `useEffect(() => setValue(props.value), [props.value])` — that's a synchronization loop that should just be `const value = props.value` (or a derived computation).


**Q5.** Compare `useRef` and `useState`. When should you use each?


Hint
What triggers re-render? What's the visibility to JSX?


**Answer:** `useState` holds values that, when changed, must trigger a re-render — anything the user sees, anything in the JSX. `useRef` holds values that change but don't need to trigger a re-render — DOM nodes, timer handles, subscription handles, "I need to remember the previous value" caches.


A useful heuristic: if you read the value in JSX (the return statement of the component), it's state. If you read the value only in event handlers, effects, or imperative methods, it's probably a ref.


A common pattern that mixes them correctly: a video player has `playing: boolean` (state, visible in the button label) and `audioRef.current.currentTime` (the imperative audio element, accessed via ref). The boolean drives the UI; the ref provides imperative access without re-rendering whenever `currentTime` ticks. That separation is the right shape.


A common mistake: using a ref to "avoid the cost of re-rendering" when the value should be state. The user expects the UI to update when this thing changes. Don't bypass React's render model to optimize — first establish that there's a real performance problem.


**Q6.** Why do hooks have to be called at the top level of a component? What goes wrong if you call them conditionally?


Hint
React tracks hook calls by order.


**Answer:** React tracks hooks by their call order, not their names. When a component renders, React maintains a list: "first hook is `useState` with current value X; second hook is `useEffect` with deps Y; …" On every subsequent render, React expects the *same hooks in the same order*. If you call hooks conditionally — `if (props.show) { useState(0); }` — the order changes when `props.show` flips. React thinks the `useState` call is now a different hook (a `useEffect` or `useRef`), the wires get crossed, and state corruption follows.


In practice, the error message is "Rendered fewer hooks than expected" or similar. ESLint's `react-hooks/rules-of-hooks` rule catches conditional hook calls at lint time, before they break things.


The fix is structural: if you need conditional behavior, do it *inside* the hook (e.g. `useEffect(() => { if (show) { … } }, [show])`) or split the component (the parent decides whether to render the child; the child unconditionally calls hooks). Both are clean; the broken version isn't.


### Application Problems


**Q1.** Lena's debt-fix queue, component 1.


Here is the bad version of a search box. Identify three issues and rewrite.


```
function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    onSearch(query);
  }, [query]);

  return (
    &#x3C;input
      value={query}
      onChange={e => setQuery(e.target.value)}
    />
  );
}
```


Hint
Effect for a derived call, missing dependency, no debouncing, no accessibility.


**Answer:** Three issues:


1. **Effect for a synchronous derived call.** Calling `onSearch(query)` in an effect is unnecessary — there's no async work, no cleanup, no subscription. It belongs in the change handler.
2. **Missing dependency.** ESLint will flag `onSearch` missing from the dep array. Adding it triggers the dependency-array trap (re-fires whenever the parent passes a new function).
3. **No debouncing.** Every keystroke triggers a search. For a 100-char query the parent gets 100 calls.
4. **No accessibility.** No label, no input type, no role.


Rewrite:


```
import { useState, useEffect, useRef } from 'react';

type SearchBoxProps = {
  onSearch: (q: string) => void;
  label?: string;
  debounceMs?: number;
};

export function SearchBox({
  onSearch,
  label = 'Search',
  debounceMs = 300,
}: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const timerRef = useRef&#x3C;number | undefined>(undefined);

  function handleChange(e: React.ChangeEvent&#x3C;HTMLInputElement>) {
    const next = e.target.value;
    setQuery(next);
    clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => onSearch(next), debounceMs);
  }

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    &#x3C;label className="search-box">
      &#x3C;span>{label}&#x3C;/span>
      &#x3C;input
        type="search"
        value={query}
        onChange={handleChange}
        autoComplete="off"
      />
    &#x3C;/label>
  );
}
```


What changed:


- Search-fire moved to the change handler with debouncing.
- A ref holds the timer (no re-render needed).
- Cleanup effect clears the timer on unmount.
- Semantic `&#x3C;label>`, `type="search"` (gives clear-button on most browsers), `autoComplete="off"`.


The debounce pattern is so common it's worth extracting as a custom hook, but for one use, inline is fine.


**Q2.** AI sub-question. An LLM produced this `&#x3C;UserDashboard>` component. Find five issues and rewrite.


```
function UserDashboard({ userId }) {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/users/${userId}`).then(r => r.json()),
      fetch(`/api/users/${userId}/orders`).then(r => r.json()),
    ]).then(([u, o]) => {
      setUser(u);
      setOrders(o);
      setLoading(false);
    });
  }, [userId]);

  if (loading) return &#x3C;div>Loading...&#x3C;/div>;

  return (
    &#x3C;div>
      &#x3C;h2>{user.name}&#x3C;/h2>
      &#x3C;ul>
        {orders.map(o => &#x3C;li onClick={() => alert(o.id)}>{o.product}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/div>
  );
}
```


Hint
Types, Lie-2, error handling, key prop, accessibility.


**Answer:** Five issues:


1. **No TypeScript types.** Props, state, response shapes all `any`-equivalent. Lie-4 enabler.
2. **`useEffect` for data fetching.** Classic Lie-2. Should be a Server Component or TanStack Query.
3. **No error handling.** If a fetch fails, `loading` never clears; the user sees "Loading…" forever.
4. **`&#x3C;li onClick>`** — Lie-3. Should be a button inside the li.
5. **Missing `key` prop on `&#x3C;li>`.** React warns; performance and correctness suffer for list updates.
6. **(Bonus) `alert(o.id)`** — should be a real handler.
7. **(Bonus) `user.name` could throw** if user is unexpectedly null even after loading.


A 2026 rewrite using TanStack Query (Server Component version comes in Chapter 7):


```
import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

const User = z.object({ id: z.string(), name: z.string() });
const Order = z.object({ id: z.string(), product: z.string() });
const OrdersResponse = z.array(Order);

type User = z.infer&#x3C;typeof User>;
type Order = z.infer&#x3C;typeof Order>;

type UserDashboardProps = {
  userId: string;
  onOrderClick: (orderId: string) => void;
};

export function UserDashboard({ userId, onOrderClick }: UserDashboardProps) {
  const userQ = useQuery({
    queryKey: ['user', userId],
    queryFn: async () => {
      const r = await fetch(`/api/users/${userId}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return User.parse(await r.json());
    },
  });

  const ordersQ = useQuery({
    queryKey: ['orders', userId],
    queryFn: async () => {
      const r = await fetch(`/api/users/${userId}/orders`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return OrdersResponse.parse(await r.json());
    },
  });

  if (userQ.isLoading || ordersQ.isLoading) {
    return &#x3C;div role="status">Loading…&#x3C;/div>;
  }
  if (userQ.isError || ordersQ.isError) {
    return (
      &#x3C;div role="alert">
        Couldn't load dashboard. {userQ.error?.message ?? ordersQ.error?.message}
      &#x3C;/div>
    );
  }

  return (
    &#x3C;section aria-labelledby="dashboard-heading">
      &#x3C;h2 id="dashboard-heading">{userQ.data!.name}&#x3C;/h2>
      &#x3C;ul>
        {ordersQ.data!.map(o => (
          &#x3C;li key={o.id}>
            &#x3C;button type="button" onClick={() => onOrderClick(o.id)}>
              {o.product}
            &#x3C;/button>
          &#x3C;/li>
        ))}
      &#x3C;/ul>
    &#x3C;/section>
  );
}
```


Fixes:


- Typed props, typed responses (via Zod).
- TanStack Query replaces the `useEffect`+state dance; gives caching, retries, error states for free.
- Loading and error UIs are explicit and accessible (`role="status"`, `role="alert"`).
- `&#x3C;button>` inside `&#x3C;li>` for accessibility.
- `key={o.id}` on each list item.
- `aria-labelledby` ties the section to its heading.
- The alert is replaced with a passed-in callback so the parent decides what to do.


This is the kind of rewrite Lena does in every PR review at *Currents*. The pattern repeats: AI-generated component, multiple Thread C lies, line count grows on rewrite but correctness multiplies.


**Q3.** Extract a custom hook.


Two unrelated components both need: subscribe to `window` resize events, keep the current width in state, debounce updates to once per 100 ms. Extract this into a custom hook `useDebouncedWindowWidth(debounceMs?)`. Then show one component using it.


Hint
useState + useEffect + a debounced handler; clean up on unmount.


**Answer:**


```
import { useState, useEffect, useRef } from 'react';

export function useDebouncedWindowWidth(debounceMs = 100): number {
  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 0 : window.innerWidth,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let timer: number | undefined;
    function handleResize() {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        setWidth(window.innerWidth);
      }, debounceMs);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, [debounceMs]);

  return width;
}

// Usage:
function ResponsiveLayout() {
  const width = useDebouncedWindowWidth();
  return (
    &#x3C;div>
      Layout: {width &#x3C; 600 ? 'narrow' : width &#x3C; 1024 ? 'medium' : 'wide'}
    &#x3C;/div>
  );
}
```


Notes:


- Initial state uses the lazy initializer pattern (`() => window.innerWidth`) so it's safe to call on the server (returns `0` if `window` is undefined).
- The effect's cleanup removes both the listener and any pending timer.
- The hook is reusable in any component and composes with other hooks.
- One option for further hardening: use `matchMedia` for breakpoint-based queries — `useDebouncedWindowWidth` is for raw pixel needs; container queries (Chapter 2) are usually better for component-scoped responsiveness. Knowing which tool to reach for is the difference between "I have a hammer" and "I have a toolbox."


### Think Deeper


**Q1.** Defend (a) "Custom hooks make code more reusable and should be extracted aggressively"; (b) "Custom hooks are mostly an indirection layer that hides logic and should be used sparingly"; (c) "Custom hooks are great for cross-cutting concerns (auth, subscriptions, debouncing) and bad for business logic — the distinction matters." Use 2026 evidence.


**Discussion:** All three see real teams.


(a) Aggressive extraction: every place two components share logic is a chance to extract a custom hook. The DRY argument: duplicate code rots independently and drifts. Custom hooks lift the shared part into one place; future changes ripple correctly. Teams that don't extract aggressively pay maintenance cost on duplicated logic that diverges over time. In a 50-component codebase, the cost of finding-and-fixing-each-copy of a bug is real.


(b) The skeptic: extraction adds indirection. A reader of the consumer component now has to jump to the hook to understand what's happening. Premature extraction creates poor abstractions — the second use case usually doesn't fit the first's shape cleanly, and the hook gets refactored to handle both, growing complexity. The "rule of three" applies: don't extract until you have three real usages with genuinely the same shape.


(c) The categorical view: cross-cutting concerns (subscriptions, debouncing, theme, auth, feature flags) are *good* candidates for custom hooks because the abstraction barrier is clean — these things have an identifiable interface ("give me the current value of X"). Business logic ("compute the total of an order with discounts") is a *bad* candidate because business logic varies in ways that don't fit a hook's `(input) => state` pattern; it belongs in plain functions, not hooks.


The 2026 honest answer is (c). Position (a) often produces over-abstracted hook hierarchies. Position (b) understates the value of cross-cutting hooks (look at the success of `useQuery`, `useSession`, `useFeatureFlag`). The categorical distinction in (c) is what experienced teams actually do: cross-cutting hooks proliferate because they're genuinely reusable; business-logic functions stay as plain functions.


A practical rule: a hook is useful when (i) it encapsulates state-and-effect, (ii) the encapsulation is meaningful (you can describe what it does in one sentence), and (iii) it composes with React's lifecycle. If any of those fails, write a plain function instead.


**Q2.** Defend (a) "useMemo and useCallback should be removed from new code in 2026 in favor of the React Compiler"; (b) "Manual memoization remains useful for predictability — relying on a compiler is risky"; (c) "Compiler-first by default, manual memoization for verified hotspots." Use Chapter 6's preview.


**Discussion:**


(a) Compiler-first: the Compiler is mature, on by default in Next.js 15+, and produces memoization more thoroughly and more correctly than human-written annotations. Manual `useMemo`/`useCallback` are noise that adds maintenance cost without benefit. Codebases that have removed them report cleaner reviews and faster development. By 2026, the Compiler's hit rate on common patterns is high enough that manual memoization is mostly redundant work.


(b) The conservative: the Compiler is a black box. Its rules are documented but not fully formal; it can fail to memoize code shapes the developer expects to be optimized. Relying on it without verification is faith-based engineering. Manual memoization is predictable: the developer knows when something is memoized. For critical performance hotspots, predictability beats optimism.


(c) Hybrid: default to Compiler-first to keep code clean and to trust the platform. Profile critical paths. Where the Compiler doesn't catch an optimization that matters, reach for manual memoization — but rarely. The discipline is "trust but verify": trust the Compiler in the common case; verify in measured hotspots.


The 2026 consensus and the right answer is close to (a) for new code with (c)'s verification discipline. Position (b) is reasonable but overstates the Compiler's risk; large-scale 2025 deployments (Vercel, Meta) report few Compiler regressions. The honest move: enable the Compiler, write code without manual memoization by default, profile with React DevTools when something feels slow, only then reach for `useMemo`. Chapter 6 details the Compiler's behavior and verification tools.


**Q3.** Defend (a) "useEffect is over-used and most components should have zero effects"; (b) "useEffect is a load-bearing primitive — components routinely need subscriptions, integrations, and side effects"; (c) "The right answer depends on the layer — components above the data layer should have few effects; components close to imperative APIs (DOM, WebSocket, audio) need them." Use 2026 patterns.


**Discussion:**


(a) Over-used: most `useEffect` usage in 2024-era code falls into three categories of misuse — data fetching (should be Server Component or TanStack Query), state synchronization (should be derived or rendered directly), and "do this once on mount" (often should be done before the component renders or moved up the tree). A clean 2026 component has at most one or two effects, often none. The presence of multiple effects is a smell.


(b) Load-bearing: many real components need effects. Audio players need event subscriptions; chart libraries need imperative initialization; resize observers need attach/detach; auth state needs sync with `localStorage`. These cases are not avoidable. Eliminating `useEffect` in favor of higher-level abstractions just moves the effect into a custom hook or a library — the effect still happens, somewhere.


(c) Layered: the upper layer (page components, route components, business UI) should have few effects because most of what those components do is derive UI from data, and data should come from the framework's data layer (RSC, TanStack Query) rather than from effect-driven fetches. The lower layer (UI primitive components that wrap imperative APIs — audio players, chart wrappers, focus managers) legitimately uses effects because that's where the imperative world meets React. The two layers have different effect-densities, and that's correct.


Take (c). (a) reads as the right *aspiration* but breaks at the lower layer — "zero effects" is achievable for page-level UI, impossible for primitives wrapping audio players, charts, focus managers. (b) is correct that effects are load-bearing but overstates how widely they should be used at the upper layer; most teams' `useEffect` count in their feature code halves once they apply the layered rule rigorously.


The practical rule: when you reach for `useEffect`, ask "what am I doing with this effect?"


- *Data fetching* → wrong tool, use RSC or TanStack Query.
- *Syncing two states* → wrong tool, derive instead.
- *Updating the DOM imperatively* → right tool.
- *Subscribing to an external system* → right tool.
- *Logging a state transition* → use a callback in the setter, not an effect.


Each "wrong tool" answer points to the right tool. Doing this audit on every `useEffect` you write produces components that are simpler, faster, and more correct.


## Chapter Summary


Chapter 5 covered React's daily writing tools: components as functions of state, the rules of hooks, the workhorse `useState`, the state-machine `useReducer`, the (mostly should-not-be-used-for-fetching) `useEffect`, the (mostly Compiler-replaced) `useMemo` and `useCallback`, the imperative `useRef`, and the composition primitive of custom hooks. The mental model is "what re-renders when": state change re-renders the component and its subtree; props passed by reference matter; the Compiler stabilizes most of what manual memoization used to do.


Lie-2 (Old data-fetching patterns) appeared throughout — `useEffect` for fetching is the textbook expression; the chapter's Application Q2 was a full Thread C drill (Lie-2, Lie-3, Lie-4 in one snippet). Lie-3 (Inaccessible markup) appeared again in the `&#x3C;div onClick>` and `&#x3C;li onClick>` smells. Both lies will be reviewed exhaustively in Chapter 28.


Looking forward: Chapter 6 introduces React 19's new hooks (`use`, `useOptimistic`, `useActionState`, Actions) and the React Compiler. The mental model from Chapter 5 — render is pure, hooks at the top, the subtree re-renders unless something stops it — is the substrate for everything Chapter 6 builds. Chapter 7 then introduces Server Components, which retires `useEffect` for data fetching definitively and changes the locus of "what re-renders when" to "what runs where." Chapter 8 stitches client and server together with the boundary, Suspense, and `use()`.


Lena will reappear in Chapter 6 with a worked migration from `useMemo`-heavy code to Compiler-trusting code, and again in Chapters 7–8 with the RSC migration story that started in Chapter 1. The chapters compose; each builds on what came before. Don't try to skip ahead — every chapter after 5 assumes the mental model from this one.

© Socratopia — socratopia.app← PreviousWhy React Won (and What That Costs)Next →React 19 + The React Compiler — Why Manual Memoization Is Now Legacy•*Want to take Application Q2 — the one snippet that braids Lie-2, Lie-3, and Lie-4 together — and walk through it line by line before Chapter 6 hands the memoization job over to the Compiler?

Download FreeSocratopia · No reading required · No language barrier