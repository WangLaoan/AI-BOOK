# Chapter 7: React Server Components — The 2026 Default Mental Model


The shortest accurate description of React Server Components is one sentence: *components that run on the server, fetch their own data, and stream their output as part of the page's HTML, never shipping to the client.* If you internalize that sentence, the rest of this chapter is detail and consequence.


But the description hides a structural change that took React five years of design work and is still ramifying through the ecosystem. Before RSC, every React component was a client thing. It ran in the browser; it fetched data via `useEffect` or a hook library; it shipped its own JavaScript to make those things happen. The page arrived empty, then JavaScript ran, then data was fetched, then the page filled in. Three round trips and a JavaScript-blocking dance for every page.


RSC says: most of that work can run on the server. Server Components render at request time (or build time, with caching), fetch data directly from the database with normal `await`, and produce HTML that is streamed to the browser as part of the response. The browser receives a fully-rendered page on the first byte. JavaScript only ships for the parts of the page that genuinely need interactivity. The result is faster initial loads, smaller bundles, and a mental model that — once you internalize it — feels more natural than the all-client model that came before.


This chapter is dense. It is also the chapter that, in 2026, finally pays off the HTTP-up thinking from Chapter 1. The RSC payload model is, fundamentally, a clever reorganization of the network payload — what the browser receives and when. By the end of this chapter you should be able to look at any React component and say "this can run on the server" or "this must run on the client," and know why.


## 7.1 The Old Model and Its Costs


To see what RSC changes, let's pin down precisely what the pre-RSC model did.


A 2018-era React app rendered roughly like this:


1. Browser requests the page.
2. Server returns a mostly-empty HTML shell: `&#x3C;div id="root">&#x3C;/div>` and a `&#x3C;script>` tag.
3. Browser downloads, parses, and executes the JavaScript bundle (often 200–400 KB compressed).
4. React mounts and renders the root component. Components with `useEffect`-driven data fetching fire their fetches.
5. The browser fetches data via additional HTTP requests.
6. Data arrives; components re-render with the data.
7. The page is finally visible and interactive.


This is the **Lie-2 pathology** Chapter 1 introduced, in its purest form. Steps 1–7 require four round trips minimum (HTML, JS bundle, API calls, hydration), all serial. Mobile users on slow networks see a blank screen for seconds before any content appears.


The 2020-era SSR pattern improved this:


1. Browser requests the page.
2. Server renders the React app to HTML, fetching data as needed during the render. Returns the rendered HTML plus the JS bundle reference.
3. Browser displays HTML immediately. (First contentful paint is fast.)
4. Browser downloads and executes the JS bundle.
5. React hydrates the server-rendered HTML.
6. The page is interactive.


This was a real improvement. The user sees content quickly. But three problems remained:


1. **The JavaScript bundle still ships everything.** Even components that are static "after server render" — a podcast description, an article body, a footer — ship their code to the client for hydration. The bundle is no smaller.
2. **Hydration is expensive.** Walking the rendered tree and attaching event listeners costs main-thread time, often 200–500 ms on mobile. During hydration, the page looks ready but isn't.
3. **The data-fetching code lives in special functions.** `getServerSideProps` (Next.js Pages Router) or loaders (Remix) are separate from component code. The fetch result is passed as a prop. This is the inversion of "component owns its data" — instead, the *route* owns the data and the components are stateless consumers.


RSC addresses all three.


## 7.2 The RSC Model


In an RSC-enabled framework (Next.js App Router, Waku, Redwood), components are split into two kinds:


- **Server Components**: run only on the server. They can `await` Promises directly, fetch from databases, access secrets, and produce JSX. They ship no JavaScript to the client. The default: every component in a 2026 Next.js `app/` directory is a Server Component unless marked otherwise.


- **Client Components**: run on both the server (during initial render) and the client (after hydration). They can use state, effects, refs, and event handlers. They ship JavaScript to the client. Marked with the `'use client'` directive at the top of the file.


A page is a tree of components, some server, some client. The server-only ones never ship to the client; the client ones do. Hydration only touches the client components. The result: pages with mostly-static content ship near-zero JavaScript; pages with rich interaction ship only what the interactive parts need.


### A first example


```
// app/episodes/[id]/page.tsx — a Server Component (no 'use client' directive)
import { db } from '@/lib/db';
import { PlayButton } from './PlayButton';

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  if (!episode) return &#x3C;div>Not found&#x3C;/div>;

  return (
    &#x3C;article>
      &#x3C;h1>{episode.title}&#x3C;/h1>
      &#x3C;p>{episode.description}&#x3C;/p>
      &#x3C;PlayButton episodeId={episode.id} />
    &#x3C;/article>
  );
}
```


```
// app/episodes/[id]/PlayButton.tsx — a Client Component
'use client';
import { useState } from 'react';

export function PlayButton({ episodeId }: { episodeId: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    &#x3C;button type="button" onClick={() => setPlaying(!playing)}>
      {playing ? 'Pause' : 'Play'}
    &#x3C;/button>
  );
}
```


What ships to the client:


- `&#x3C;article>`, `&#x3C;h1>`, `&#x3C;p>`: pre-rendered HTML. No JavaScript.
- The episode title and description: pre-rendered text. No JavaScript.
- `&#x3C;PlayButton>`: the JavaScript for this Client Component ships. Hydrates and becomes interactive.


What doesn't ship:


- The `EpisodePage` component itself. Its code (the `await db.episode.findUnique(...)`) stays on the server. No database driver in the client bundle. No secret credentials. No code for "the part of the page that's just text."


This is the RSC win in miniature: only the interactive button ships JavaScript; the rest of the page is HTML, streamed from the server.


### Definition: Server Component


A **Server Component** is a React component that runs only on the server during rendering. It can be `async`, can `await` data, can access server-only APIs (filesystem, databases, secrets), and produces a JSX tree that the framework serializes and sends to the client. Its source code never ships to the browser.


In plain language, this means: a Server Component is closer to a backend template engine than to a 2018 React component. It runs once per request (or once at build time for static pages), produces HTML, and that's that. The browser never sees its logic.


### Definition: Client Component


A **Client Component** is a React component that may run on both server (during initial render) and client (after hydration). It is the only place where state, effects, refs, and event handlers can live. A file with `'use client'` at the top marks all components in that file as Client Components.


In plain language, this means: a Client Component is the "old" React component model — the kind you have been writing in Chapters 5–6. Most components in a 2026 app *aren't* Client Components; they're Server Components. The Client Components are the ones that need browser interactivity.


## 7.3 How Data Fetching Changes


The biggest single change for daily coding is data fetching. In the old model:


```
// 2020 React with useEffect
function EpisodePage({ id }: { id: string }) {
  const [episode, setEpisode] = useState&#x3C;Episode | null>(null);
  useEffect(() => {
    fetch(`/api/episodes/${id}`)
      .then(r => r.json())
      .then(setEpisode);
  }, [id]);
  if (!episode) return &#x3C;Loading />;
  return &#x3C;article>{episode.title}&#x3C;/article>;
}
```


In RSC:


```
// 2026 React with Server Components
import { db } from '@/lib/db';

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  if (!episode) return &#x3C;NotFound />;
  return &#x3C;article>{episode.title}&#x3C;/article>;
}
```


Differences:


1. **No `useEffect`.** Data fetching is in the render function. The component is `async`.
2. **Direct database access.** The Prisma/Drizzle/Kysely call runs on the server. No HTTP round trip; no API route.
3. **No loading state in the component.** Loading is handled by Suspense boundaries higher in the tree (we'll see this in Chapter 8).
4. **The fetched data is in the rendered HTML.** The browser receives the title in the initial response; no client round trip.


This change touches every page in your app. In 2026 Next.js codebases, `useEffect` for data fetching is a rare smell, almost always indicating a Lie-2 LLM holdover.


## 7.4 The Component-Tree-as-Network-Payload Model


To really understand RSC you have to see the payload model. When a browser requests an RSC page, the server doesn't send back pure HTML. It sends back a *serialized component tree* — a special format that contains:


1. Static parts (text, attributes, structural HTML) as inline strings.
2. References to Client Components (by id or path) plus their props.
3. Streaming markers for Suspense boundaries.


The browser's React runtime parses this stream and:


1. Renders the static parts as HTML directly.
2. For Client Component references, downloads the Client Component's JavaScript (lazily, code-split per Client Component file) and instantiates it with the supplied props.
3. As streaming markers resolve, fills in the corresponding placeholder regions.


The result: the network payload is *much* smaller than the equivalent client-rendered tree, because Server Components' code doesn't travel. Only their *output* travels.


### A concrete example of payload


Consider a page with:


- A header (Server Component): static text.
- An article body (Server Component): server-fetched markdown.
- Three like buttons (Client Components): each with `useState` for the liked state.


The network payload looks roughly like:


```
[HTML preamble: &#x3C;html>, &#x3C;head>, etc.]

&#x3C;header>
  &#x3C;h1>Currents Podcast&#x3C;/h1>
  &#x3C;nav>...&#x3C;/nav>
&#x3C;/header>

&#x3C;article>
  &#x3C;h2>Episode 142&#x3C;/h2>
  &#x3C;p>The Real Cost of Tabs vs. Spaces&#x3C;/p>
  &#x3C;p>...content...&#x3C;/p>
&#x3C;/article>

[Client Component instantiation: &#x3C;LikeButton id="ep142" initialLiked={false}>]
[Client Component instantiation: &#x3C;LikeButton id="ep143" initialLiked={true}>]
[Client Component instantiation: &#x3C;LikeButton id="ep144" initialLiked={false}>]
```


The Server Component code (the database access, the markdown parser, the layout) is not in the payload. The Client Component code is downloaded once (the `LikeButton` bundle, perhaps 2 KB) and instantiated three times with different props.


If you compare this to the equivalent 2020 client-rendered app, the savings are dramatic. The 2020 app ships the article-rendering code, the database-query code (well, an HTTP fetch to retrieve it), the layout components — *all* of it — to the client, then runs it. The RSC app ships only the like-button code and runs that.


## 7.5 Composition Rules — Who Can Render What


The RSC model has strict rules about which components can render which.


| Parent | Child | Allowed? |
|---|---|---|
| Server Component | Server Component | Yes |
| Server Component | Client Component | Yes (passes props) |
| Client Component | Client Component | Yes |
| Client Component | Server Component (directly imported) | **No** |
| Client Component | Server Component (via `children` prop) | Yes |


The last two rows deserve attention.


A Client Component **cannot directly import a Server Component**. The reason is structural: Client Component code ships to the browser; if it tried to import a Server Component, the browser would try to execute server-only code (database access, secrets, filesystem). The framework forbids this at compile time.


But a Client Component **can render a Server Component** if the Server Component is passed as a `children` prop:


```
// app/dashboard/page.tsx — Server Component
import { ClientPanel } from './ClientPanel';
import { ServerSidebar } from './ServerSidebar';

export default function Dashboard() {
  return (
    &#x3C;ClientPanel>
      &#x3C;ServerSidebar />
    &#x3C;/ClientPanel>
  );
}
```


```
// app/dashboard/ClientPanel.tsx — Client Component
'use client';
import { useState } from 'react';

export function ClientPanel({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    &#x3C;div>
      &#x3C;button onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'}&#x3C;/button>
      {open &#x26;&#x26; children}
    &#x3C;/div>
  );
}
```


Here `&#x3C;ServerSidebar />` is rendered on the server, its JSX produced server-side, and *passed as children* to `&#x3C;ClientPanel>`. The Client Component sees `children` as a piece of pre-rendered React tree. It can decide whether to render it (based on `open`), but it cannot peek inside it or re-render it. This pattern lets you compose server-only content inside client containers.


## 7.6 Why RSC Kills useEffect Data Fetching


We've said this several times; now let's make it precise.


`useEffect` data fetching:


1. Fires *after* render. The component renders empty, the effect runs, the fetch starts.
2. Adds a round trip. The browser → server → response cycle costs time and energy.
3. Forces loading-state management. Every fetched component has to handle `null`/`loading`/`error` cases.
4. Doesn't compose. Two components that each fetch their own data fire two requests in parallel; coordinating them requires explicit code.
5. Re-fires on remount. Navigate away and back, refetch. Worth caching, but each library handles this differently.


RSC data fetching:


1. Fires *during* server render. The data is in the response.
2. No client round trip. The browser sees the rendered HTML on first byte.
3. Loading handled by Suspense: *declaratively at boundaries*, not per component.
4. Composes naturally. Three sibling Server Components that each fetch their own data fetch in parallel (the server does all three concurrently); the framework streams whichever resolves first.
5. Re-fetches on route navigation, with framework-level caching layers.


The RSC pattern is structurally better. The only reason to do client-side fetching in 2026 is when the data genuinely belongs on the client — real-time data (Diego's collaborative whiteboard), user-driven dynamic queries (search-as-you-type with debouncing), or shared state across components (TanStack Query's cache). For initial-render data, RSC is the right answer.


### A migration moment


Here's the LLM-generated 2020-style version of an episode list:


```
'use client';
import { useState, useEffect } from 'react';

export default function EpisodeList({ tag }: { tag: string }) {
  const [episodes, setEpisodes] = useState&#x3C;Episode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/episodes?tag=${tag}`)
      .then(r => r.json())
      .then((data: Episode[]) => {
        setEpisodes(data);
        setLoading(false);
      });
  }, [tag]);

  if (loading) return &#x3C;p>Loading episodes…&#x3C;/p>;

  return (
    &#x3C;ul>
      {episodes.map(ep => &#x3C;li key={ep.id}>{ep.title}&#x3C;/li>)}
    &#x3C;/ul>
  );
}
```


The RSC rewrite:


```
// app/episodes/page.tsx
import { db } from '@/lib/db';

export default async function EpisodeList({
  searchParams,
}: {
  searchParams: Promise&#x3C;{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const episodes = await db.episode.findMany({
    where: tag ? { tag } : {},
  });

  return (
    &#x3C;ul>
      {episodes.map(ep => &#x3C;li key={ep.id}>{ep.title}&#x3C;/li>)}
    &#x3C;/ul>
  );
}
```


What changed:


- No `'use client'`. This is a Server Component.
- No `useState`, no `useEffect`. Data fetched in the render function.
- Direct database access via Prisma.
- No loading state in the component (Suspense handles it from above).
- No `/api/episodes` endpoint needed; the database call is in-process on the server.


The line count dropped by half. The page is faster (no client round trip). The code is more direct. This is the migration shape Lena will run for every list-and-show page at *Currents* in 2026.


## 7.7 What Goes Where — The Decision Tree


For each component, ask: "does this need browser interactivity?"


If **no** (no state, no effects, no event handlers, no refs, no browser APIs): make it a Server Component (the default in Next.js App Router; no directive needed).


If **yes** (`useState`, `useEffect`, `onClick`, `useRef`, `localStorage`, `window`, etc.): make it a Client Component (add `'use client'` at the top).


The default is server. The exception is interactivity.


In practice, a 2026 page often looks like:


- **Server**: the page layout, the navbar, the article body, the metadata, the data fetching.
- **Client**: the like button, the comment form, the audio player, the dropdown menu, the lightbox.


The client surface is typically 10–30% of the total component count. The rest stays on the server.


### What Server Components can do that Client Components can't


- Use `async`/`await` in the component body.
- Access the database, filesystem, or environment secrets directly.
- Import server-only packages (Prisma, Drizzle, Node `fs`, etc.).
- Have their code excluded from the client bundle.


### What Client Components can do that Server Components can't


- Use `useState`, `useEffect`, `useRef`, and event handlers (`onClick`, `onChange`).
- Access `window`, `document`, `localStorage`, and other browser APIs.
- Use browser-only third-party libraries (charting, animations, drag-and-drop).
- React to user input.


### What both can do


- Render JSX.
- Receive props.
- Use Context (with caveats; see Chapter 8).
- Use the `use(promise)` hook for Suspense integration (typically promises created server-side and passed as props).


## 7.8 Props That Cross the Server/Client Boundary


When a Server Component renders a Client Component, the Client Component's props are *serialized* and shipped to the browser. This means props must be serializable.


**Serializable**: strings, numbers, booleans, `null`, `undefined`, arrays of serializables, plain objects of serializables, JSX elements (with caveats), Promises, `Date`, `Map`, `Set`, typed arrays.


**Not serializable**: functions (you can't pass a function from server to client; the server's function reference doesn't exist on the client), class instances with methods (the methods are functions), DOM nodes, request/response objects, database connection objects.


```
// app/page.tsx — Server Component
import { LikeButton } from './LikeButton';

export default function Page() {
  const episodeId = '142';
  return (
    &#x3C;>
      {/* OK: episodeId is a string */}
      &#x3C;LikeButton episodeId={episodeId} />

      {/* NOT OK: passing a function — won't compile */}
      &#x3C;LikeButton onClick={() => console.log('hi')} />
    &#x3C;/>
  );
}
```


If a Client Component needs a callback, the callback must be a Server Action (Chapter 18), which is serialized as a special reference. Or the callback can be defined *in* the Client Component file and not passed as a prop.


## 7.9 Caching, Revalidation, and the Data Cache


Server Components fetch data at request time by default: every navigation hits the database. For most data, this is fine; pages are fast because the database query is fast. For frequently-accessed but slow data (a CMS blog list, a rate-limited third-party API), you can opt in to caching.


Next.js's caching model in 2026 (after Next.js 15's revisions):


1. **Request memoization**: within a single render, fetching the same URL twice returns the cached result. Free deduplication. Always on.
2. **Data cache**: opt-in. As of Next.js 15, `fetch()` is **not** cached by default; you must opt in per call via `cache: 'force-cache'` or `next: { revalidate: N }` / `next: { tags: [...] }`. This reversed the Next.js 14 default, which surprised many teams.
3. **Full route cache**: entire route renders are cached as static HTML when possible (for pages without dynamic data).


When you do want caching, you ask for it explicitly:


```
// Cache for 60 seconds (opt-in)
const data = await fetch('https://api.example.com/data', {
  next: { revalidate: 60 },
});

// Force-cache indefinitely (until manually invalidated)
const data = await fetch('https://api.example.com/data', {
  cache: 'force-cache',
  next: { tags: ['episodes'] },
});

// Invalidate by tag (from a Server Action)
import { revalidateTag } from 'next/cache';
revalidateTag('episodes');
```


Chapter 9 §9.5 covers the layers in depth, including why the default flipped and how the new `"use cache"` directive fits in. The short version: assume nothing is cached unless you opted in.


We will revisit caching in Chapter 9 (Next.js caching layers in depth) and Chapter 22 (caching as a performance lever).


## 7.10 What RSC Doesn't Do


Honesty matters. RSC is not a silver bullet.


- **It doesn't help static sites that don't need data.** Astro is still a better fit for content-first sites (Chapter 11).
- **It doesn't help real-time interactivity.** WebSocket-driven UI must be client-side.
- **It doesn't eliminate client JavaScript.** Apps with rich interactivity still ship meaningful JS — just less than they would have without RSC.
- **It doesn't speed up the server.** If your database query takes 500 ms, RSC makes it 500 ms instead of (500 + round-trip) ms, but not faster than 500.
- **It adds complexity.** The boundary discipline is real; teams new to RSC make mistakes (we'll catalog them in Chapter 8).


The honest 2026 verdict: RSC is a substantial win for ~80% of pages in ~80% of apps. The other 20% (content sites better served by Astro, ultra-interactive apps where every component is client anyway, micro-apps where the framework overhead exceeds the benefit) are real exceptions, and a senior engineer recognizes them.


### Common Misconception


A common misconception is that "Server Components replace SSR." They don't. SSR (server-side rendering) means rendering React to HTML on the server, including Client Components. RSC *also* uses SSR — Client Components are still rendered to HTML on the server during initial response. The difference is that Server Components don't ship their *code* to the client; SSR'd Client Components still ship code (for hydration). RSC adds a category; it doesn't replace SSR. Both happen together in a Next.js App Router request: Server Components render fully, Client Components render to HTML, and the Client Component code ships to hydrate.


A second misconception is that you have to choose: "is this app server-rendered or RSC?" In Next.js 15+, every app is *both* — the framework decides which model applies per component based on the directives. The choice is per-component, not per-app.


## 7.11 Exercises


### Concept Check


**Q1.** State in one sentence why RSC results in smaller client bundles. Then give one example of code that no longer ships to the client.


Hint
Server-only code stays on the server.


**Answer:** RSC results in smaller client bundles because Server Components' source code never ships to the client — only their rendered output (HTML + serialized component tree references) travels over the wire. Example: a Server Component that does `const episodes = await db.episode.findMany()` and renders a `&#x3C;ul>` of episodes contains the Prisma client (or Drizzle, or Kysely), the database connection logic, and the query builder — none of which ship to the browser. The browser receives just the `&#x3C;ul>` and its `&#x3C;li>` children as HTML. In a 2020-era app, the equivalent code would have to fetch from a `/api/episodes` route on the client, and while the database driver itself wouldn't ship, the fetch logic, loading state management, and data parsing would. RSC pushes the entire data-fetching layer to the server side of the boundary.


**Q2.** A Client Component can render a Server Component if and only if the Server Component is passed as a `children` prop. Why?


Hint
Imports vs runtime composition; bundler vs renderer.


**Answer:** The constraint is structural and lives at the bundler level. When a file is marked `'use client'`, the bundler includes that file's code (plus its imports) in the client JavaScript bundle. If a Client Component *imports* a Server Component, the Server Component's code would be pulled into the client bundle — including any server-only dependencies (database drivers, secrets, filesystem access). The result would either be a build error or a runtime explosion when the browser tries to call `db.episode.findUnique()`. The bundler forbids the import to prevent this.


But the `children` pattern works because the Server Component is *rendered* by the parent (also a Server Component, or the framework's render root) and the resulting JSX tree is passed as a prop. The Client Component sees a pre-rendered tree, not the source code; it can decide whether and where to display it but cannot peek inside or re-render it. The render happens on the server, before the Client Component's code runs on the client. This pattern is how you "drop server content into a client wrapper" without violating the bundler rule.


**Q3.** Why does the RSC data-fetching pattern not need explicit loading-state management in the component itself?


Hint
Suspense boundaries handle loading declaratively at a higher level.


**Answer:** RSC data fetching is `await`-based in the render function. When the component awaits a Promise, React's reconciler "suspends" that subtree until the Promise resolves. The nearest `&#x3C;Suspense fallback={...}>` ancestor catches the suspension and renders its fallback (a skeleton, spinner, or whatever) while the data fetches. Once the data resolves, React streams the resolved content into the placeholder, replacing the fallback. The component itself never has to write `if (loading) return &#x3C;Spinner />`; that's the Suspense boundary's job, declared once in a parent or in the route's `loading.tsx` file in Next.js.


The architectural benefit: loading state is *declarative* at the boundary, not per-component. One Suspense around a list of three data-fetching Server Components handles all three. The components themselves are simpler: they only express the success case. This composes elegantly with streaming: each component can be in its own Suspense boundary if you want finer-grained loading UI, or share a parent Suspense if you want one unified loading region.


**Q4.** A developer wants to write a Server Component that uses `useState`. Why doesn't this work? What's the fix?


Hint
Server Components don't have state; they're stateless render functions.


**Answer:** Server Components have no state — they render once per request (or once at build time) and produce output. `useState` is a hook for *client* state that needs to persist across renders and trigger re-renders on change; neither applies to Server Components. The framework will error at build time if you try to use `useState` in a Server Component.


The fix: identify the *interactive part* that needs state, and make *that* a Client Component (a separate file marked `'use client'`). The Server Component can render the Client Component and pass it any initial data as props. The state stays in the Client Component, which is the right place for it.


Concrete refactor:


```
// Wrong — Server Component can't useState
export default async function Page() {
  const [count, setCount] = useState(0); // ERROR
  return &#x3C;button onClick={() => setCount(count + 1)}>{count}&#x3C;/button>;
}

// Right — split into Server Component (data) + Client Component (state)
export default async function Page() {
  const initialCount = await db.counter.get();
  return &#x3C;Counter initial={initialCount} />;
}

// Counter.tsx
'use client';
import { useState } from 'react';
export function Counter({ initial }: { initial: number }) {
  const [count, setCount] = useState(initial);
  return &#x3C;button onClick={() => setCount(c => c + 1)}>{count}&#x3C;/button>;
}
```


This is the canonical pattern: Server Component fetches and lays out; Client Component handles interactivity. The boundary is per-component, not per-page.


**Q5.** What kinds of props can be passed from a Server Component to a Client Component? Give two examples that work and two that don't.


Hint
Serializable vs not.


**Answer:** Props must be serializable across the network. The serialization protocol is similar to JSON plus some extras (Date, Map, Set, typed arrays, Promises, JSX).


Work:


- `episodeId: string`
- `episode: { id: string; title: string; publishedAt: Date }` (object of serializables, including Date)
- `episodes: Episode[]` (array of serializables)
- `&#x3C;EpisodeCard />` as `children` (JSX subtree, pre-rendered by the server)


Don't work:


- `onClick: () => void`: functions aren't serializable across the boundary. Use a Server Action instead.
- `dbConnection: PostgresPool`: class instances with methods. Database connections are server-only.
- `request: Request`: request objects can't be serialized; they're framework-internal.
- `el: HTMLElement`: DOM nodes only exist in the browser.


The framework checks these at build time (most cases) or at runtime (some edge cases) and errors with a clear message. The rule of thumb: if you can `JSON.stringify` it without losing meaning, it probably works.


**Q6.** A team running a 2024 Next.js Pages Router app considers migrating to App Router (RSC). What three benefits should they expect, and what three costs?


Hint
Benefits: smaller bundles, better data model, streaming. Costs: migration time, mental model shift, ecosystem holes.


**Answer:**


Three benefits:


1. **Smaller client bundles.** Server-only logic doesn't ship. Pages that are mostly content (article body, sidebar, footer) drop to near-zero JS for that content; only interactive widgets need JavaScript.


2. **Direct data access from components.** No more `getServerSideProps` or API routes for internal data; the component awaits the database directly. Less indirection, less code to maintain.


3. **Streaming and Suspense for free.** Slow data fetches don't block the whole page; the framework streams ready parts as they resolve.


Three costs:


1. **Migration time.** Moving routes from `pages/` to `app/` requires refactoring every route file. For a 100-page app, expect weeks to months.


2. **Mental-model shift.** The team has to internalize the Server/Client split. New bugs appear ("why doesn't my onClick work in this Server Component?"). Senior engineers spend time on-boarding mid-level engineers.


3. **Ecosystem maturity.** Some libraries don't yet split correctly between server and client; some require careful configuration; some don't work in App Router at all. By 2026 the ecosystem is mostly there but corners remain.


The honest 2026 calculus: for apps that will run for years, the migration is worth it (smaller bundles compound over user-time). For apps in maintenance mode shipping few new features, the migration may not pay back. Each team's answer depends on their forward roadmap.


### Application Problems


**Q1.** Migrate this Pages Router page to App Router with RSC.


```
// pages/episodes/[id].tsx (Pages Router, 2022 style)
import { GetServerSideProps } from 'next';
import { useState } from 'react';

type Props = { episode: Episode };

export default function EpisodePage({ episode }: Props) {
  const [liked, setLiked] = useState(false);
  return (
    &#x3C;article>
      &#x3C;h1>{episode.title}&#x3C;/h1>
      &#x3C;p>{episode.description}&#x3C;/p>
      &#x3C;button onClick={() => setLiked(!liked)}>
        {liked ? '♥ Liked' : '♡ Like'}
      &#x3C;/button>
    &#x3C;/article>
  );
}

export const getServerSideProps: GetServerSideProps&#x3C;Props> = async (ctx) => {
  const id = ctx.params!.id as string;
  const episode = await db.episode.findUnique({ where: { id } });
  if (!episode) return { notFound: true };
  return { props: { episode } };
};
```


Hint
Server Component for the data; Client Component for the like button.


**Answer:**


```
// app/episodes/[id]/page.tsx — Server Component
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { LikeButton } from './LikeButton';

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({
    where: { id },
  });
  if (!episode) notFound();

  return (
    &#x3C;article>
      &#x3C;h1>{episode.title}&#x3C;/h1>
      &#x3C;p>{episode.description}&#x3C;/p>
      &#x3C;LikeButton episodeId={episode.id} />
    &#x3C;/article>
  );
}
```


```
// app/episodes/[id]/LikeButton.tsx — Client Component
'use client';
import { useState } from 'react';

type LikeButtonProps = { episodeId: string };

export function LikeButton({ episodeId }: LikeButtonProps) {
  const [liked, setLiked] = useState(false);
  return (
    &#x3C;button
      type="button"
      aria-pressed={liked}
      onClick={() => setLiked(!liked)}
    >
      {liked ? '♥ Liked' : '♡ Like'}
    &#x3C;/button>
  );
}
```


What changed:


1. The single Pages-Router file split into two App-Router files: the page (Server Component) and the LikeButton (Client Component).
2. `getServerSideProps` is gone; the data fetch is in the component body.
3. The Client Component imports nothing server-specific and only handles the like state.
4. `notFound()` from `next/navigation` replaces the `{ notFound: true }` return, which is semantically cleaner.
5. Added `aria-pressed` for accessibility while we were touching it.


Bundle impact: the page itself ships zero JavaScript (everything in `EpisodePage` is server-side). Only the LikeButton bundle ships (~1 KB). For a content-heavy article page, this is a 90%+ reduction in JS over the Pages Router version.


**Q2.** AI sub-question. An LLM produces this RSC code. Identify two issues and rewrite.


```
'use client';
import { useEffect, useState } from 'react';

export default function EpisodeList() {
  const [episodes, setEpisodes] = useState&#x3C;Episode[]>([]);

  useEffect(() => {
    fetch('/api/episodes').then(r => r.json()).then(setEpisodes);
  }, []);

  return (
    &#x3C;ul>
      {episodes.map(ep => (
        &#x3C;li key={ep.id}>
          &#x3C;a href={`/episodes/${ep.id}`}>{ep.title}&#x3C;/a>
        &#x3C;/li>
      ))}
    &#x3C;/ul>
  );
}
```


Hint
useEffect-data-fetch in a component that doesn't need to be Client.


**Answer:** Two issues:


1. **Marked `'use client'` unnecessarily.** This component doesn't need any browser interactivity: no state for UI, no event handlers (beyond the standard `&#x3C;a>` link, which doesn't need React). It should be a Server Component.


2. **Uses `useEffect` for data fetching.** Classic Lie-2: round trip after paint, manual state management, no caching. With RSC the data should be fetched in the render function.


Rewrite:


```
// app/episodes/page.tsx — Server Component, no 'use client'
import { db } from '@/lib/db';
import Link from 'next/link';

export default async function EpisodeList() {
  const episodes = await db.episode.findMany({
    orderBy: { publishedAt: 'desc' },
    take: 50,
  });

  return (
    &#x3C;ul>
      {episodes.map(ep => (
        &#x3C;li key={ep.id}>
          &#x3C;Link href={`/episodes/${ep.id}`}>{ep.title}&#x3C;/Link>
        &#x3C;/li>
      ))}
    &#x3C;/ul>
  );
}
```


What changed:


- No `'use client'` directive: Server Component.
- Direct database access.
- No loading state: Suspense from above (or the route's `loading.tsx`) handles it.
- `&#x3C;a>` replaced with `&#x3C;Link>` for client-side navigation (Next.js best practice).


Bundle impact: this page now ships zero JavaScript for the list. The Lie-2 anti-pattern is dead in this file. Multiplied across an app, this kind of correction is the main perf win of an RSC migration.


**Q3.** Compose a Server Component inside a Client Component.


Build a `CollapsibleSection` Client Component (a `&#x3C;details>`-like container with an expand/collapse button) and use it to wrap a Server Component called `EpisodeStats` (which fetches and renders a table of episode statistics). The Server Component must render server-side; the Client Component must control visibility.


Hint
Pass the Server Component as children.


**Answer:**


```
// app/episodes/[id]/CollapsibleSection.tsx — Client Component
'use client';
import { useState } from 'react';

type CollapsibleSectionProps = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export function CollapsibleSection({
  title,
  children,
  defaultOpen = false,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    &#x3C;section className="collapsible">
      &#x3C;button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="collapsible__toggle"
      >
        {title} {open ? '−' : '+'}
      &#x3C;/button>
      {open &#x26;&#x26; &#x3C;div className="collapsible__body">{children}&#x3C;/div>}
    &#x3C;/section>
  );
}
```


```
// app/episodes/[id]/EpisodeStats.tsx — Server Component
import { db } from '@/lib/db';

export async function EpisodeStats({ episodeId }: { episodeId: string }) {
  const stats = await db.episodeStats.findUnique({ where: { episodeId } });
  if (!stats) return &#x3C;p>No statistics yet.&#x3C;/p>;

  return (
    &#x3C;table>
      &#x3C;tbody>
        &#x3C;tr>
          &#x3C;th scope="row">Plays&#x3C;/th>
          &#x3C;td>{stats.plays.toLocaleString()}&#x3C;/td>
        &#x3C;/tr>
        &#x3C;tr>
          &#x3C;th scope="row">Unique listeners&#x3C;/th>
          &#x3C;td>{stats.uniqueListeners.toLocaleString()}&#x3C;/td>
        &#x3C;/tr>
        &#x3C;tr>
          &#x3C;th scope="row">Avg. completion&#x3C;/th>
          &#x3C;td>{(stats.avgCompletion * 100).toFixed(0)}%&#x3C;/td>
        &#x3C;/tr>
      &#x3C;/tbody>
    &#x3C;/table>
  );
}
```


```
// app/episodes/[id]/page.tsx — Server Component (the page)
import { CollapsibleSection } from './CollapsibleSection';
import { EpisodeStats } from './EpisodeStats';

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  return (
    &#x3C;article>
      {/* ... main content ... */}
      &#x3C;CollapsibleSection title="Statistics">
        &#x3C;EpisodeStats episodeId={id} />
      &#x3C;/CollapsibleSection>
    &#x3C;/article>
  );
}
```


How this works:


1. The page (Server Component) renders both `CollapsibleSection` and `EpisodeStats`.
2. `EpisodeStats` runs on the server, queries the database, and produces a JSX tree.
3. That tree is passed to `CollapsibleSection` as `children` (a pre-rendered prop).
4. `CollapsibleSection` ships to the client with the children embedded.
5. The user clicks the toggle; the client component shows/hides the pre-rendered stats.


Note that `CollapsibleSection.tsx` doesn't import `EpisodeStats` directly; that would break the rule. Instead, the parent (page.tsx, a Server Component) does the composition.


This is the **server-content-in-client-wrapper** pattern. It is one of the three or four idioms you reach for daily in App Router work.


### Think Deeper


**Q1.** Defend (a) "Every new page in 2026 should use RSC by default"; (b) "RSC adds complexity that isn't worth it for small or simple apps"; (c) "RSC is right for apps that fetch server-side data; for pure-static or pure-client apps it doesn't help." Use 2026 production evidence.


**Discussion:**


(a) RSC-by-default: any new project on Next.js 15 starts in App Router and gets RSC automatically. The benefits (smaller bundles, simpler data fetching, streaming) compound across the project's life. The "complexity" cost is mostly one-time learning; once a team has internalized the boundary, they write RSC code as fast as old-React code. Greenfield projects have no migration tax; they should start in RSC.


(b) Too complex for small apps: a one-page app with a single form genuinely doesn't need server-only rendering for some components and client-only for others; everything is interactive anyway. The boundary discipline imposes more mental overhead than the bundle-size win returns. For genuinely small apps, plain client-only React (Vite + React, or even Pages Router) is simpler and ships faster.


(c) Conditional on data shape: if the app's pages have substantial server-fetched data (CMS-backed sites, dashboards, e-commerce), RSC's data model is a big win. If pages are mostly static (marketing, docs), Astro is better. If pages are mostly client-only (admin panels, internal tools that already require login), RSC adds overhead for little benefit.


The honest 2026 answer is (a) with awareness of (c). Position (b) is right that small apps don't *need* RSC, but for any app that might grow, starting in RSC means no future migration. Position (c) is correct that some specific app shapes are better served by other tools — but in practice most production web apps fit RSC's sweet spot. The senior judgment: default to RSC for new web apps; default to Astro for content sites; default to client-only React for genuinely small interactive tools.


**Q2.** Defend (a) "useEffect data fetching should be deprecated entirely in 2026 — any remaining usage is a smell"; (b) "useEffect data fetching is fine when the data is genuinely client-driven (autocomplete, infinite scroll)"; (c) "The right rule is more subtle — useEffect for fetching is fine if you can defend the choice over RSC or TanStack Query." Use Diego's Loom case.


**Discussion:**


(a) Deprecate entirely: with RSC for initial data and TanStack Query for client-side dynamic data, `useEffect` fetching is structurally inferior to both alternatives. Every place it survives is a place a senior engineer should rewrite during review. The pattern is so reliably wrong that "automatic flag" is a reasonable lint rule.


(b) Useful for client-driven cases: autocomplete on every keystroke, infinite scroll triggered by IntersectionObserver, search-as-you-type with debouncing — these are *interactive* fetches that don't fit the RSC model. TanStack Query is the better tool but it adds a dependency; for a one-off use case, raw `useEffect` + fetch is acceptable.


(c) The defensible-choice rule: when you write `useEffect` with a fetch, you should be able to articulate why it's better than RSC ("the data depends on user interaction that can't be a navigation") and why it's better than TanStack Query ("this is a one-off and I don't want a global cache"). If you can defend both, fine. If you can't, you have Lie-2.


After both rounds of pushback in PR review, the team lands on (c). (a) is the lint rule, but lint rules need a workflow for justified exceptions; "ban entirely" turns into "ban with a hundred ESLint disables." (b) understates the cost of skipping TanStack Query for "small" cases — small cases grow, and the second `useEffect` fetch in a component is when caching, dedup, and refetch-on-focus suddenly all matter. The senior practice: TanStack Query for any client-side data of consequence; raw `useEffect` only for genuinely one-off in-component fetches.


For Diego at *Loom*: the collaborative document state arrives via WebSocket and is held in a Zustand store; not `useEffect`. The initial user profile arrives via RSC. The user-selected document list arrives via TanStack Query. Three distinct data-flow patterns for three distinct data shapes. `useEffect` for fetching does not appear in Diego's codebase, by design.


**Q3.** Defend (a) "The Server/Client split fundamentally improves React's mental model — components now match where they belong"; (b) "The split adds a category of bug ('I used useState in a Server Component') that didn't exist before"; (c) "Both — the model is better long-term, but the learning curve is real and teams underestimate it." Use 2026 onboarding evidence.


**Discussion:**


(a) Better mental model: in 2018 React, every component lived "in the browser, kind of, but also rendered on the server, sometimes." The lifecycle was confusing. RSC clarifies: a Server Component runs on the server, period; a Client Component runs in the browser (and during SSR, on the server, but the same code). The boundary is explicit. New mental hooks like "where does this component run?" produce clearer code.


(b) New bug class: pre-RSC React had its share of bugs (effect dependency traps, stale closures, hooks rules) but didn't have "I used the wrong directive." 2024 codebases routinely had bugs like:


- A component that worked in dev but crashed in build because of a missing `'use client'`.
- A function passed as a prop from server to client (compile error).
- A `useEffect` that synced server-fetched data into client state (anti-pattern).
- A `localStorage` access in a Server Component (runtime error).
Each is a real new category. Junior engineers hit several of these in their first week.


(c) Both true: the long-term mental model is better — clearer, more inspectable, more performant. The short-term learning curve is real and teams that didn't budget for it shipped buggy RSC apps in 2023–2024. The 2025 stabilization narrowed the bug surface; the 2026 best practice is to teach the boundary explicitly during onboarding rather than letting engineers learn by failing.


Here (c) wins on the margins that matter — (a) is correct about the long arc but understates short-term pain, and (b) is correct about the pain but understates the long-term win. The actionable senior judgment is procedural rather than philosophical: budget 2–4 weeks for an engineer to internalize the RSC boundary; pair-program for the first few PRs; pay the on-boarding cost upfront and reap the productivity gain forever.


## Chapter Summary


React Server Components are the 2026 default model. Components run on the server, fetch data directly, and produce HTML that streams to the browser without their source code traveling. Client Components (marked `'use client'`) handle interactivity, state, and effects. The boundary is per-component, not per-page; a typical app is 70–90% Server Components by line count, 10–30% Client Components for the interactive parts.


The structural wins: smaller bundles (server-only code never ships), simpler data fetching (await in the render function, no separate data layer), and Suspense-driven loading (declared at boundaries, not per-component). The structural costs: new bugs (the boundary discipline takes weeks to internalize), some library ecosystem gaps still being closed, and a mental shift away from "useEffect for data."


Lie-1 (Client-component when server-component is right) appeared explicitly in this chapter: the LLM-generated example in Application Q2 was the textbook case. Lie-2 (Old data-fetching patterns) gets its definitive resolution here: in 2026, RSC replaces `useEffect` data fetching for ~80% of cases. Both lies have full treatment in Chapter 28.


Looking forward: Chapter 8 completes the picture with the client/server boundary in depth, covering the `'use client'` directive's semantics, the streaming model, Suspense as composition, `use(promise)` for client-side integration with server Promises, and a complete worked migration. Chapter 9 then introduces Next.js as the framework that puts RSC, Server Actions, caching, routing, and metadata together. By the end of Chapter 9 you'll have a working mental model for shipping 2026 web apps. The chapters from 10 onward apply this model — frameworks, state, forms, auth, styling, testing, deployment, performance, accessibility, observability, SEO, i18n, AI-collaborative UI — to make the model real.

© Socratopia — socratopia.app← PreviousReact 19 + The React Compiler — Why Manual Memoization Is Now LegacyNext →Client/Server Boundary, Streaming, and Suspense•*After this you can point at any component and say server or client and know why. Next chapter we draw the boundary in full detail — Suspense, streaming, use(promise) — ready to go deeper?

Download FreeSocratopia · No reading required · No language barrier