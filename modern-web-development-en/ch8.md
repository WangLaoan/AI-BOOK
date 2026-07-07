# Chapter 8: Client/Server Boundary, Streaming, and Suspense


Lena is sitting across from a junior engineer at *Currents*. The engineer wrote a component that worked in development but produced an opaque error in production: "Functions cannot be passed directly to Client Components unless you explicitly expose them by marking them with 'use server'." She points at the offending line. The engineer's eyes go wide; they recognize the boundary they crossed without seeing it. The next twenty minutes is a worked walk through what's happening on each side of the line and why the line exists.


That conversation is this chapter.


Chapter 7 introduced the *idea* of Server Components and Client Components. Chapter 8 makes the boundary precise. We will walk through the exact rules of `'use client'`, the serialization protocol that lets Server Components pass data to Client Components, how Suspense composes with the boundary, what streaming actually does on the wire, the `use()` hook's role bridging the two, and finally a complete worked migration of a 2020-style component tree to the 2026 RSC model. This is the densest chapter of Part II and the chapter you will refer back to most often.


## 8.1 The `'use client'` Directive — What It Actually Marks


The `'use client'` directive is a string literal at the top of a JavaScript or TypeScript file. It looks like this:


```
'use client';

import { useState } from 'react';

export function LikeButton(...) { ... }
```


What it marks is not "this file is a Client Component." It marks something more precise: *this file is the entry point to the client bundle*. Everything imported from this file — by either Client Components or Server Components — and any code that this file imports, becomes part of the client JavaScript bundle.


Three concrete implications:


### 1. The directive applies to the whole file


If you put `'use client'` at the top of `LikeButton.tsx`, every export from that file is a Client Component (or client-side utility). You cannot mix Server and Client Components in the same file.


### 2. The directive transitively pulls dependencies into the client bundle


If `LikeButton.tsx` imports from `formatTime.ts`, and `formatTime.ts` doesn't have a directive of its own, `formatTime.ts` becomes part of the client bundle. The directive on the top-level file determines the bundle target for the whole import subtree (recursively, until another `'use client'` or `'use server'` is found).


### 3. Dependencies that need to stay server-only must not be imported from client files


If `db.ts` imports the Prisma client and exports `db`, and a Client Component imports `db.ts`, the build will fail. The framework forbids server-only modules from entering the client bundle. The error message points at the import chain. The fix: don't import server-only things from Client Component files.


In Next.js you can mark a file as "server-only" with `import 'server-only'` at the top. Any attempt to import that file from a client bundle errors at build time. The complementary `import 'client-only'` does the inverse. Use these guard imports for modules with environment-specific assumptions.


## 8.2 Where the Boundary Goes


In a well-organized App Router project, the file structure makes the boundary visible:


```
app/
  layout.tsx                  -- Server Component (default)
  page.tsx                    -- Server Component
  episodes/
    [id]/
      page.tsx                -- Server Component
      LikeButton.tsx          -- Client Component ('use client')
      ShareDialog.tsx         -- Client Component ('use client')
      EpisodeStats.tsx        -- Server Component
      utils.ts                -- shared utilities (run in both contexts)
```


The page is a Server Component; the interactive widgets are Client Components; shared utility code lives in plain files without directives and is bundled into whichever side imports it.


### Naming conventions


Some teams adopt naming conventions: `*.client.tsx` for Client Components, `*.server.tsx` for Server-only (helpful for grepping). Next.js doesn't enforce these — the directives do — but the conventions are useful when scanning a codebase.


Another convention worth adopting: organize a route's tree as `page.tsx` (the Server Component entry) + a `components/` subdirectory or sibling files for the Client widgets. The directory shape reveals what runs where.


### Pushing the boundary down


A common refactor: when you add interactivity to a previously-static page, *don't* convert the whole page to a Client Component. Instead, extract just the interactive part and mark *that* file as `'use client'`. The page itself stays a Server Component; the new Client Component becomes a child.


Example: a podcast detail page is a Server Component. Product asks for a "play count" badge that increments on play. The badge must be client (it needs state and event handling). Refactor:


```
// app/episodes/[id]/page.tsx — stays Server
import { PlayCountBadge } from './PlayCountBadge';

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  return (
    &#x3C;article>
      &#x3C;h1>{episode.title}&#x3C;/h1>
      &#x3C;PlayCountBadge episodeId={episode.id} initialCount={episode.plays} />
    &#x3C;/article>
  );
}
```


```
// app/episodes/[id]/PlayCountBadge.tsx — new Client Component
'use client';
import { useState } from 'react';

export function PlayCountBadge({
  episodeId,
  initialCount,
}: {
  episodeId: string;
  initialCount: number;
}) {
  const [count, setCount] = useState(initialCount);
  // ... logic to increment on play event
  return &#x3C;span>{count.toLocaleString()} plays&#x3C;/span>;
}
```


This pattern — push the boundary *as deep as possible* — is the discipline that keeps client bundles small. The wrong move is to mark the entire page as `'use client'` because "I need state somewhere." The right move is to identify exactly what needs state and isolate it.


## 8.3 Serialization Across the Boundary


When a Server Component renders a Client Component and passes it props, the framework serializes the props as part of the RSC payload. The Client Component, when it hydrates in the browser, deserializes them.


The serialization protocol (Flight, in Next.js internal terminology) handles more than JSON:


| Type | Supported |
|---|---|
| `string`, `number`, `boolean`, `null`, `undefined` | Yes |
| Plain objects and arrays of supported types | Yes |
| `Date` | Yes |
| `Map`, `Set` | Yes |
| Typed arrays (`Uint8Array`, etc.) | Yes |
| `BigInt` | Yes |
| `Promise` (resolves on the client via `use(promise)`) | Yes |
| JSX elements / React elements | Yes |
| Server Reference (Server Action) | Yes (as a special opaque token) |
| Regular function | **No** |
| Class instance with methods | **No** |
| `Symbol` (most) | **No** |
| `Error` | Stringified message only |


When you try to pass an unsupported type, the framework errors at build time (most cases) or at request time (some edge cases) with a clear message. The fix is usually to (a) move the function into the Client Component file so it doesn't need to be passed as a prop, or (b) replace it with a Server Action.


### Why functions can't be passed


A Server Component renders on the server. If it defines `const handleClick = () => doStuff()` and tries to pass `handleClick` to a Client Component, the function exists in the server's memory but not in the browser's. The browser doesn't have access to it; the closure can't be reconstituted across the wire.


The fix is to use a Server Action (Chapter 18). A Server Action is a function marked with `'use server'` that the framework treats specially: it's serialized as a *reference* (an opaque identifier), and when the Client Component invokes it, the framework makes an HTTP call to the server to actually run the function. The Client Component sees what looks like a regular function; under the hood it's an RPC call.


```
// app/episodes/[id]/page.tsx — Server Component
async function recordPlay(episodeId: string) {
  'use server';
  await db.plays.create({ episodeId });
}

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  return &#x3C;PlayButton episodeId={id} onPlay={recordPlay} />;
}
```


Here `recordPlay` is a Server Action. The page passes it as a prop to `&#x3C;PlayButton>`. When the button's `onClick` calls `onPlay(...)`, an HTTP request fires to the server, which runs `recordPlay` for real and returns the result. The Client Component doesn't know or care that it's an RPC; it just sees a function.


## 8.4 Streaming SSR — The Wire Picture


A key 2026 capability: the Server-rendered HTML doesn't have to arrive all at once. The framework can stream chunks, sending parts of the page as soon as they're ready.


### What gets streamed


Three things drive streaming:


1. **The page's static shell** (header, navigation, layout) arrives first as HTML.
2. **Server Components that finish rendering fastest**: their HTML follows as soon as their data resolves.
3. **Server Components with slow data**: their `&#x3C;Suspense>` placeholders arrive first, then their content arrives later in the same response, after the data resolves.


The browser receives the response progressively. The header paints; the navigation is interactive; a "Loading…" placeholder shows where slow content will arrive; then the slow content streams in and replaces the placeholder. No new HTTP request, no JavaScript hand-off — just one HTTP response that's still being written when the user starts seeing the page.


### The wire protocol in brief


The RSC stream uses a chunked HTTP response with a custom serialization format. Each chunk carries:


- HTML for a region of the page.
- Or a reference to a Client Component plus its props.
- Or a marker that a previously-placeholdered region is now ready.
- Or, occasionally, additional metadata (e.g. cache hints).


The browser's React runtime parses these chunks and updates the DOM. The user sees content arrive as the response streams. No client-side fetches are involved; the entire page is one streamed HTTP response.


This is what Chapter 1's "T=400ms Suspense boundary 1 resolves; second HTML chunk streams in" was talking about. The single HTTP response delivers content over time.


### Streaming benefits


1. **Faster Time to First Byte (TTFB).** The first chunk goes out as soon as the layout renders, before slow data resolves.
2. **Faster Largest Contentful Paint (LCP).** Above-the-fold content arrives first; slow below-the-fold content streams later.
3. **No blocking on slow data.** A page with one slow database query doesn't delay the rest of the page.


The pre-streaming pattern was: render the whole page, including all data fetching, and only then send the response. Slow queries blocked everything.


## 8.5 Suspense Boundaries — Where Loading Lives


A `&#x3C;Suspense>` boundary is the declaration: "below this point, if anything suspends, show this fallback until it's ready."


```
import { Suspense } from 'react';

export default async function EpisodePage({ params }: { params: Promise&#x3C;{ id: string }> }) {
  const { id } = await params;
  return (
    &#x3C;article>
      &#x3C;Suspense fallback={&#x3C;HeaderSkeleton />}>
        &#x3C;EpisodeHeader id={id} />
      &#x3C;/Suspense>

      &#x3C;Suspense fallback={&#x3C;BodySkeleton />}>
        &#x3C;EpisodeBody id={id} />
      &#x3C;/Suspense>

      &#x3C;Suspense fallback={&#x3C;StatsSkeleton />}>
        &#x3C;EpisodeStats id={id} />
      &#x3C;/Suspense>
    &#x3C;/article>
  );
}
```


Each `&#x3C;Suspense>` is independent. If `&#x3C;EpisodeHeader>` finishes first, its content streams in while the others still show their skeletons. The page becomes useful incrementally.


### Where to put boundaries


Granularity decisions:


- **Coarse boundary** (one Suspense for the whole page): simplest; one skeleton; doesn't degrade gracefully if part of the page is slow.
- **Fine-grained boundaries** (one per component): each component independently loads; user sees content as fast as possible; more visual churn as multiple regions resolve.
- **Mid-grained** (one per major section): balance of simplicity and progressive UX.


The Next.js App Router convention adds a `loading.tsx` file at each route segment, which acts as an implicit Suspense boundary wrapping the route. Page-level loading is automatic; intra-page loading is explicit via `&#x3C;Suspense>`.


### Nested Suspense


Boundaries nest. An inner `&#x3C;Suspense>` catches its own children's suspensions; an outer `&#x3C;Suspense>` catches anything that bubbles past inner ones. This lets you express "this whole section has a skeleton; inside it, this specific table has its own finer-grained skeleton."


```
&#x3C;Suspense fallback={&#x3C;DashboardSkeleton />}>
  &#x3C;DashboardHeader />
  &#x3C;Suspense fallback={&#x3C;TableSkeleton />}>
    &#x3C;DataTable />
  &#x3C;/Suspense>
&#x3C;/Suspense>
```


If `DashboardHeader` suspends, the outer fallback shows. Once `DashboardHeader` resolves but `DataTable` is still loading, the outer fallback is replaced with the rendered header + the inner `TableSkeleton`. The user sees the header appear, then the table.


### Common Misconception


A common misconception is that a Suspense boundary "shows the fallback while data fetches." It's slightly more precise than that: the boundary shows the fallback while anything inside it is *suspended*. Suspension can be triggered by:


- A Server Component awaiting data.
- A `use(promise)` call in a Client Component with an unresolved Promise.
- A lazy-loaded component (`React.lazy`) whose chunk hasn't downloaded.
- Some React internal operations during Concurrent rendering.


The fallback shows until *nothing* inside the boundary is still suspended. If you have three components inside one boundary, the fallback stays until all three resolve. Hence the "split into multiple boundaries" pattern when you want progressive resolution.


## 8.6 use(promise) — The Bridge from Server to Client


In Chapter 6 we introduced `use(promise)`. Now we can see how it fits.


The pattern: a Server Component starts fetching data but doesn't await it. It passes the *Promise* (not the awaited value) to a Client Component. The Client Component calls `use(promise)`, which suspends until the Promise resolves. The Suspense boundary catches the suspension and shows a fallback.


```
// app/dashboard/page.tsx — Server Component
import { Suspense } from 'react';
import { StatsView } from './StatsView';

export default function Dashboard() {
  const statsPromise = fetch('https://slow-api.example.com/stats')
    .then(r => r.json());

  return (
    &#x3C;main>
      &#x3C;h1>Dashboard&#x3C;/h1>
      &#x3C;Suspense fallback={&#x3C;p>Loading stats…&#x3C;/p>}>
        &#x3C;StatsView promise={statsPromise} />
      &#x3C;/Suspense>
    &#x3C;/main>
  );
}
```


```
// app/dashboard/StatsView.tsx — Client Component
'use client';
import { use } from 'react';

type Stats = { totalUsers: number; activeUsers: number };

export function StatsView({ promise }: { promise: Promise&#x3C;Stats> }) {
  const stats = use(promise);
  return (
    &#x3C;dl>
      &#x3C;dt>Total users&#x3C;/dt>
      &#x3C;dd>{stats.totalUsers.toLocaleString()}&#x3C;/dd>
      &#x3C;dt>Active users&#x3C;/dt>
      &#x3C;dd>{stats.activeUsers.toLocaleString()}&#x3C;/dd>
    &#x3C;/dl>
  );
}
```


Why pass the Promise instead of awaiting in the Server Component? Because awaiting in the Server Component would block the response. Passing the Promise lets the rest of the page render while the data fetches; the Suspense boundary shows a fallback until the Promise resolves; then the data streams in.


If you don't need this concurrency benefit — the rest of the page doesn't depend on the data resolution timing — you can simply `await` in the Server Component and pass the resolved value. The `use(promise)` pattern is for the cases where you want *non-blocking* server-side data fetching, where rendering continues while the slow Promise resolves in parallel.


### A common pitfall: creating Promises inside Client Components


```
// WRONG — creates new Promise every render
'use client';
function StatsView({ apiUrl }: { apiUrl: string }) {
  const stats = use(fetch(apiUrl).then(r => r.json())); // new Promise each render!
  return /* ... */;
}
```


The Promise is created in the render function, so every re-render creates a new one. The new Promise suspends; the resolved one is thrown away; new suspension begins; infinite loop. The Promise must come from a stable source (props from a parent that doesn't change it, or `useMemo` to stabilize, or — in this case — a Server Component that creates it once per request).


## 8.7 Server Actions — The Reverse Bridge


Server Components can pass functions to Client Components only via Server Actions. We saw the mechanism in §8.3; let's see a fuller example.


```
// app/episodes/[id]/page.tsx — Server Component
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { CommentForm } from './CommentForm';

async function addComment(episodeId: string, formData: FormData) {
  'use server';
  const text = String(formData.get('text') ?? '').trim();
  if (!text) return { ok: false, error: 'Empty comment' };

  await db.comments.create({ data: { episodeId, text } });
  revalidatePath(`/episodes/${episodeId}`);
  return { ok: true };
}

export default async function EpisodePage({ params }: { params: Promise&#x3C;{ id: string }> }) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  const comments = await db.comments.findMany({ where: { episodeId: id } });

  return (
    &#x3C;article>
      &#x3C;h1>{episode!.title}&#x3C;/h1>
      &#x3C;CommentForm action={addComment.bind(null, id)} />
      &#x3C;ul>
        {comments.map(c => &#x3C;li key={c.id}>{c.text}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/article>
  );
}
```


```
// app/episodes/[id]/CommentForm.tsx — Client Component
'use client';
import { useActionState } from 'react';

type CommentFormProps = {
  action: (formData: FormData) => Promise&#x3C;{ ok: boolean; error?: string }>;
};

export function CommentForm({ action }: CommentFormProps) {
  const [state, formAction, pending] = useActionState(
    async (_prev: { ok: boolean; error?: string }, formData: FormData) => {
      return action(formData);
    },
    { ok: true },
  );

  return (
    &#x3C;form action={formAction}>
      &#x3C;textarea name="text" required disabled={pending} />
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Submitting…' : 'Post'}
      &#x3C;/button>
      {state.error &#x26;&#x26; &#x3C;p role="alert">{state.error}&#x3C;/p>}
    &#x3C;/form>
  );
}
```


What's happening:


1. The page is a Server Component. It defines `addComment` as a Server Action via `'use server'`.
2. It partially applies `addComment` with the episode ID using `.bind`, producing a function that takes only `FormData`.
3. The Client Component (`CommentForm`) receives this function as a prop. From its perspective, it's a regular async function.
4. When the form submits, the Client Component calls the function. Behind the scenes, the framework makes an RPC call to the server, runs `addComment`, and returns the result.
5. `revalidatePath` (called in the action) invalidates the cached page; the comment list re-fetches.


This is the bidirectional boundary: data flows from server to client via serialized props; mutations flow from client to server via Server Actions. The two halves compose into a complete data-flow story.


## 8.8 Context Across the Boundary


A common question: can I use React Context inside a Server Component? *No.* Context is a client concern; it requires state that updates as the user interacts. Server Components are stateless.


But you *can* use Context in Client Components, and a Context Provider can be a Client Component that wraps Server Component children.


```
// app/Providers.tsx — Client Component
'use client';
import { createContext, useState } from 'react';

type ThemeContext = { dark: boolean; toggle: () => void };
export const ThemeContext = createContext&#x3C;ThemeContext | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    &#x3C;ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      {children}
    &#x3C;/ThemeContext.Provider>
  );
}
```


```
// app/layout.tsx — Server Component
import { Providers } from './Providers';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    &#x3C;html>
      &#x3C;body>
        &#x3C;Providers>{children}&#x3C;/Providers>
      &#x3C;/body>
    &#x3C;/html>
  );
}
```


The Provider is a Client Component (because it has state). The layout is a Server Component. Server Component children are passed *through* the Provider as `children` (we saw this composition rule in Chapter 7). Inside the children tree, any descendant Client Component can `useContext(ThemeContext)`.


The Server Components themselves never see the theme; they can't, since they have no notion of "client state." Anything that depends on theme must be a Client Component. This is correct: a Server Component renders once per request, before the user's theme preference even arrives.


## 8.9 The Worked Migration — Lena's Sidebar


Lena is migrating *Currents'* sidebar from a 2020 client-only React component to a 2026 RSC structure. The original:


```
// 2020 version — entirely client-rendered
'use client';
import { useState, useEffect } from 'react';

export function Sidebar({ userId }: { userId: string }) {
  const [subscriptions, setSubscriptions] = useState&#x3C;Sub[]>([]);
  const [history, setHistory] = useState&#x3C;HistoryItem[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(true);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    fetch(`/api/users/${userId}/subscriptions`)
      .then(r => r.json())
      .then(data => {
        setSubscriptions(data);
        setLoadingSubs(false);
      });
    fetch(`/api/users/${userId}/history`)
      .then(r => r.json())
      .then(data => {
        setHistory(data);
        setLoadingHistory(false);
      });
  }, [userId]);

  return (
    &#x3C;aside className={collapsed ? 'sidebar collapsed' : 'sidebar'}>
      &#x3C;button onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? 'Expand' : 'Collapse'}
      &#x3C;/button>
      &#x3C;section>
        &#x3C;h3>Subscriptions&#x3C;/h3>
        {loadingSubs ? &#x3C;p>Loading…&#x3C;/p> : (
          &#x3C;ul>
            {subscriptions.map(s => &#x3C;li key={s.id}>{s.name}&#x3C;/li>)}
          &#x3C;/ul>
        )}
      &#x3C;/section>
      &#x3C;section>
        &#x3C;h3>Recently Played&#x3C;/h3>
        {loadingHistory ? &#x3C;p>Loading…&#x3C;/p> : (
          &#x3C;ul>
            {history.map(h => &#x3C;li key={h.id}>{h.title}&#x3C;/li>)}
          &#x3C;/ul>
        )}
      &#x3C;/section>
    &#x3C;/aside>
  );
}
```


### Step 1: Identify what is genuinely client


The collapse/expand button is interactive; it needs `useState`. Everything else is data display.


### Step 2: Split — Server Component for data, Client Component for collapse state


```
// components/sidebar/Sidebar.tsx — Server Component (called from layout)
import { Suspense } from 'react';
import { SidebarShell } from './SidebarShell';
import { SubscriptionsList } from './SubscriptionsList';
import { HistoryList } from './HistoryList';

export async function Sidebar({ userId }: { userId: string }) {
  return (
    &#x3C;SidebarShell>
      &#x3C;Suspense fallback={&#x3C;p>Loading subscriptions…&#x3C;/p>}>
        &#x3C;SubscriptionsList userId={userId} />
      &#x3C;/Suspense>
      &#x3C;Suspense fallback={&#x3C;p>Loading history…&#x3C;/p>}>
        &#x3C;HistoryList userId={userId} />
      &#x3C;/Suspense>
    &#x3C;/SidebarShell>
  );
}
```


```
// components/sidebar/SidebarShell.tsx — Client Component (the collapse state)
'use client';
import { useState } from 'react';

export function SidebarShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    &#x3C;aside className={collapsed ? 'sidebar collapsed' : 'sidebar'}>
      &#x3C;button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        aria-expanded={!collapsed}
      >
        {collapsed ? 'Expand' : 'Collapse'}
      &#x3C;/button>
      {children}
    &#x3C;/aside>
  );
}
```


```
// components/sidebar/SubscriptionsList.tsx — Server Component
import { db } from '@/lib/db';

export async function SubscriptionsList({ userId }: { userId: string }) {
  const subscriptions = await db.subscription.findMany({ where: { userId } });
  return (
    &#x3C;section>
      &#x3C;h3>Subscriptions&#x3C;/h3>
      &#x3C;ul>
        {subscriptions.map(s => &#x3C;li key={s.id}>{s.name}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/section>
  );
}
```


```
// components/sidebar/HistoryList.tsx — Server Component
import { db } from '@/lib/db';

export async function HistoryList({ userId }: { userId: string }) {
  const history = await db.history.findMany({
    where: { userId },
    orderBy: { playedAt: 'desc' },
    take: 10,
  });
  return (
    &#x3C;section>
      &#x3C;h3>Recently Played&#x3C;/h3>
      &#x3C;ul>
        {history.map(h => &#x3C;li key={h.id}>{h.title}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/section>
  );
}
```


### Step 3: Compare


| Property | 2020 client version | 2026 RSC version |
|---|---|---|
| Client JS for sidebar | ~3 KB (entire component) | ~0.5 KB (SidebarShell only) |
| Round trips | 1 page + 2 API calls = 3 | 1 page (with data) = 1 |
| Time to data visible | ~1.2 s (after API calls) | ~150 ms (in initial response) |
| Loading state code | manual `useState` × 2 | declarative `&#x3C;Suspense>` × 2 |
| Total line count | ~50 | ~70 (split into 4 files) |
| Cognitive overhead | All in one place, but messy | Spread across 4 files, but each is clear |


The 2026 version is faster, ships less code, and is easier to maintain. The cost: it lives in four files instead of one, which is a small overhead in file management for a substantial overhead reduction in mental model.


The pattern Lena uses: split the original into "the part that needs state" (becomes Client) and "the parts that fetch data" (become Server). Wrap data-fetching parts in Suspense. Pass server-rendered children into the Client wrapper. Done.


## 8.10 The Boundary Bugs You Will Hit


A short list of bugs new RSC adopters hit, in roughly descending frequency:


1. **"Functions cannot be passed directly to Client Components."** You tried to pass a non-Server-Action function as a prop from a Server Component to a Client Component. Fix: define the function in the Client Component, or mark it as a Server Action.


2. **"useState/useEffect/etc. used in a Server Component."** A file is unmarked (Server Component by default) and tries to use a client hook. Fix: add `'use client'` to the top of the file, or move the hook usage into a separate file marked `'use client'`.


3. **"Cannot import a Client Component's children prop and pass it back."** Some recursive composition patterns confuse the bundler. Usually you can restructure to flatten the recursion.


4. **Hydration mismatches.** The server-rendered HTML differs from the client-rendered HTML. Common causes: `Date.now()` or `Math.random()` in the render, conditional rendering based on `window`, third-party scripts that mutate the DOM before hydration.


5. **Promise created in a Client Component being passed to `use()`.** New Promise on every render = infinite suspension. Fix: create the Promise at a stable point (Server Component, useMemo, or initial state).


6. **A Server-only module imported by a Client Component.** The bundler errors with a chain showing the import path. Fix: `import 'server-only'` on the server module to make the error message clearer, then refactor so the Client Component doesn't depend on it.


7. **Forgetting `revalidatePath` after a mutation.** The mutation succeeds but the page still shows old data. Fix: call `revalidatePath` or `revalidateTag` in the Server Action.


8. **`use()` outside a Suspense boundary.** The component has nothing to suspend into. Fix: add a `&#x3C;Suspense fallback={...}>` ancestor.


9. **Missing loading and error states around async boundaries.** A route fetches data, suspends, and… has no `&#x3C;Suspense fallback>` wrapping it (so the whole page hangs blank) or no `error.tsx` for the segment (so failures crash the tree with the framework's default error UI). The component "works" in dev when everything is fast and the database never errors; in production, slow networks and timeouts make the gap visible. Fix: pair every meaningful async unit with a Suspense fallback *and* a sibling error boundary.


> **Thread C — Lie-5 (Missing loading/error states) first appearance.**
> This is the LLM characteristic failure pattern that gives Lie-5 its name. When an LLM scaffolds a React/Next.js page, it readily produces the happy path: fetch data, render it, return JSX. What it omits — silently and consistently — is the *unhappy path*: the skeleton while data loads, the `&#x3C;Suspense fallback>` that gives the skeleton a place to live, the `error.tsx` (or `&#x3C;ErrorBoundary>`) that catches thrown responses, the empty-state copy when a query returns nothing. The reason is structural: the happy path is one branch; the unhappy paths are several, each requiring its own UI decision, and LLM training corpora are saturated with happy-path tutorials. Lie-5 is "the code looks right because the visible behavior in the demo case is right, but every off-axis condition is unhandled." We will treat this systematically in Chapter 28 §28.6, where Lie-5 sits in the Six Lies spine; for now, when you read AI-generated route code, the *first* checklist item is "where are the loading and error states?"


A 2026 senior engineer recognizes each of these on sight and prescribes the fix in seconds. The patterns repeat across teams; learning them once pays off forever.


## 8.11 Exercises


### Concept Check


**Q1.** Explain in one sentence what the `'use client'` directive marks. Then explain why it applies transitively to all imports.


Hint
Entry point to the client bundle.


**Answer:** The `'use client'` directive marks a file as the entry point to the client JavaScript bundle — every export from this file is a Client Component or client-side utility, and every module it imports (recursively, until another directive intervenes) is included in the client bundle. The transitive application exists because the bundler must produce a client bundle that can actually run in the browser: if a Client Component imports a utility, the utility's code must travel with the client bundle. The bundler walks the import graph from each `'use client'` entry point and bundles everything reachable. This is also why importing a server-only module (something with database access, secrets, or `fs`) from a Client Component file causes a build error — it would force server code into the client bundle.


**Q2.** Why does a function passed from a Server Component to a Client Component fail to serialize? What's the fix?


Hint
Closures don't survive the wire.


**Answer:** A function in JavaScript is a closure — code plus a reference to its lexical scope. Closures exist as runtime objects in a specific JavaScript engine's memory; they cannot be serialized to JSON or any other wire format because their behavior depends on the in-memory references they capture. A Server Component's function exists in the server's Node.js process; there's no way to ship it to the browser as data and reconstitute it. The framework therefore refuses to serialize functions as props and errors at build time.


The fix is to use a **Server Action**: mark the function with `'use server'` so the framework treats it specially. Server Actions are serialized as opaque *references* (an ID that tells the framework "this is server function X"). The Client Component receives what looks like a function; when invoked, the function makes an RPC call to the server, which actually runs the action and returns the result. The illusion of a regular function is preserved; the underlying mechanism is RPC.


**Q3.** Why does streaming SSR improve perceived performance even when total response time is the same?


Hint
Time to first paint, progressive disclosure.


**Answer:** Streaming SSR lets the browser receive and render the first parts of the page while the rest is still being prepared on the server. Without streaming, the entire response (including any slow data) must finish before the browser sees anything — total response time is the same as the slowest data dependency. With streaming, the static shell (header, layout, navigation) appears as soon as it's ready; below-the-fold or slow content shows skeletons; the slow content streams in later, replacing the skeletons.


For perceived performance, the key metric is **Time to First Contentful Paint** (FCP) and **Largest Contentful Paint** (LCP), both of which depend on when *something useful* is visible. Streaming moves the FCP earlier — sometimes by hundreds of milliseconds — without changing the total wall-clock time the user spends waiting for the full page. The user's experience is "this page started loading quickly" vs "this page was blank for two seconds and then appeared." The first feels faster even if the second technically finished sooner; users overwhelmingly prefer progressive disclosure.


A secondary benefit: progressive content lets the user start *reading* before everything is loaded. Lighthouse rewards this with higher scores; real users reward it with lower bounce rates.


**Q4.** A Suspense boundary contains three sibling Server Components, two of which are fast (resolve in 50 ms) and one slow (resolves in 800 ms). Describe the rendering timeline.


Hint
The fallback shows until everything in the boundary resolves.


**Answer:** The fallback shows for the duration of the slowest component inside the boundary. Timeline:


- T=0: Server begins rendering the page. The Suspense boundary's three children begin rendering in parallel.
- T=50: Two fast components finish; their JSX is ready. But they're inside a Suspense, and the third sibling is still suspended.
- T=800: The slow component finally resolves; the Suspense's contents are all ready.
- The framework streams the fully-resolved boundary content to the browser, replacing the fallback.


The user sees the fallback from T=0 to T=800, then all three components appear at once.


If you wanted the two fast components to appear at 50 ms while the slow one shows a separate placeholder, you would split into multiple Suspense boundaries — one for each, or one for the slow one and let the fast ones render inline. The granularity is a design decision: coarse boundaries give one unified loading state; fine boundaries give progressive disclosure with more visual churn.


A common pattern: wrap each "data dependency" in its own `&#x3C;Suspense>` so each component appears as soon as its own data is ready. The framework handles the rest.


**Q5.** Explain why `use(promise)` requires the Promise to be created in a stable location (not inside the suspending component's render).


Hint
Promise identity, re-render loop.


**Answer:** `use(promise)` works by suspending the component until the Promise resolves. When the Promise resolves, the component re-renders. If the re-render *creates a new Promise* (because the Promise expression is in the render function), the new Promise is unresolved, the component suspends again, and we have an infinite suspension loop. The Promise must have *stable identity* across renders so that subsequent renders see the same (now-resolved) Promise.


Stable identity comes from:


- A Server Component creating the Promise once per request and passing it as a prop.
- A `useMemo` in a parent Client Component, with appropriate dependencies.
- An external cache (like TanStack Query) that returns the same Promise for the same input.


The pattern that *doesn't* work: creating the Promise inline in the render function. Most LLM-generated `use(promise)` examples make this mistake — they look similar to the `useState` pattern but suspend differently. Recognizing the difference is part of internalizing the model.


**Q6.** A Client Component wants to access user-specific theme settings stored in a cookie. The Server Components have already read the cookie. How should the data flow?


Hint
Pass via props or Context.


**Answer:** The Server Component reads the cookie (only the server has direct access to request cookies in App Router), determines the theme, and passes it down as either a prop or via a Context Provider that wraps the children.


Pattern A, props:


```
// Server
const theme = (await cookies()).get('theme')?.value === 'dark' ? 'dark' : 'light';
return &#x3C;ClientApp theme={theme} />;

// Client
'use client';
function ClientApp({ theme }: { theme: 'light' | 'dark' }) {
  // use theme
}
```


Pattern B, Context (when many components need the theme):


```
// Server (layout.tsx)
const theme = (await cookies()).get('theme')?.value === 'dark' ? 'dark' : 'light';
return &#x3C;ThemeProvider initial={theme}>{children}&#x3C;/ThemeProvider>;

// Client (ThemeProvider.tsx)
'use client';
function ThemeProvider({ initial, children }: { initial: 'light' | 'dark'; children: React.ReactNode }) {
  const [theme, setTheme] = useState(initial);
  return &#x3C;ThemeContext.Provider value={{ theme, setTheme }}>{children}&#x3C;/ThemeContext.Provider>;
}
```


Pattern B is more useful because it can hold *both* the initial server-read value and the user's runtime toggle changes in one Context. The server provides the seed; the client provides the live state.


The key boundary rule: the *reading* of the cookie is server-side (Server Components have request access; Client Components don't, in App Router). The *use* of the value can be either side. Data flows server → client via props; never the reverse for request-level data like cookies.


### Application Problems


**Q1.** Take this 2020 Pages Router page and migrate to RSC App Router with appropriate Suspense boundaries.


```
// pages/dashboard.tsx
import { GetServerSideProps } from 'next';
import { useState, useEffect } from 'react';

type Props = { user: User };

export default function Dashboard({ user }: Props) {
  const [stats, setStats] = useState&#x3C;Stats | null>(null);
  const [activity, setActivity] = useState&#x3C;Activity[] | null>(null);

  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setStats);
    fetch('/api/activity').then(r => r.json()).then(setActivity);
  }, []);

  return (
    &#x3C;main>
      &#x3C;h1>Welcome, {user.name}&#x3C;/h1>
      &#x3C;section>
        &#x3C;h2>Stats&#x3C;/h2>
        {stats ? &#x3C;p>{stats.total} total events&#x3C;/p> : &#x3C;p>Loading…&#x3C;/p>}
      &#x3C;/section>
      &#x3C;section>
        &#x3C;h2>Activity&#x3C;/h2>
        {activity ? (
          &#x3C;ul>{activity.map(a => &#x3C;li key={a.id}>{a.action}&#x3C;/li>)}&#x3C;/ul>
        ) : &#x3C;p>Loading…&#x3C;/p>}
      &#x3C;/section>
    &#x3C;/main>
  );
}

export const getServerSideProps: GetServerSideProps&#x3C;Props> = async (ctx) => {
  const user = await getUserFromSession(ctx.req);
  return { props: { user } };
};
```


Hint
Page is Server; data fetches in components; each independent fetch gets its own Suspense.


**Answer:**


```
// app/dashboard/page.tsx — Server Component
import { Suspense } from 'react';
import { getUserFromSession } from '@/lib/auth';
import { StatsSection } from './StatsSection';
import { ActivitySection } from './ActivitySection';

export default async function Dashboard() {
  const user = await getUserFromSession();

  return (
    &#x3C;main>
      &#x3C;h1>Welcome, {user.name}&#x3C;/h1>
      &#x3C;Suspense fallback={&#x3C;p>Loading stats…&#x3C;/p>}>
        &#x3C;StatsSection />
      &#x3C;/Suspense>
      &#x3C;Suspense fallback={&#x3C;p>Loading activity…&#x3C;/p>}>
        &#x3C;ActivitySection />
      &#x3C;/Suspense>
    &#x3C;/main>
  );
}
```


```
// app/dashboard/StatsSection.tsx — Server Component
import { db } from '@/lib/db';

export async function StatsSection() {
  const stats = await db.events.aggregate({ _count: true });
  return (
    &#x3C;section>
      &#x3C;h2>Stats&#x3C;/h2>
      &#x3C;p>{stats._count} total events&#x3C;/p>
    &#x3C;/section>
  );
}
```


```
// app/dashboard/ActivitySection.tsx — Server Component
import { db } from '@/lib/db';

export async function ActivitySection() {
  const activity = await db.activity.findMany({
    orderBy: { at: 'desc' },
    take: 20,
  });
  return (
    &#x3C;section>
      &#x3C;h2>Activity&#x3C;/h2>
      &#x3C;ul>
        {activity.map(a => &#x3C;li key={a.id}>{a.action}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/section>
  );
}
```


Changes:


1. `getServerSideProps` removed; data fetching is in the Server Components themselves.
2. Two `useEffect` fetches replaced with two Server Components that `await` directly.
3. Two `&#x3C;Suspense>` boundaries, one per data dependency, so they stream independently.
4. The page is much shorter and runs zero client JavaScript for this content.


If the dashboard's stats or activity were slow (e.g. 500 ms), the user would see the user name + a "Loading stats…" / "Loading activity…" placeholder immediately, then each section would fill in as its data resolves. Vs. the 2020 version's behavior: blank page until JS loads, then the user name appears, then two simultaneous client fetches start, then both sections fill in (often at slightly different times). The 2026 version is faster across every metric.


**Q2.** Server Action with a Client Component form.


Build a "subscribe to podcast" feature: a Server Action `subscribePodcast(podcastId, formData)` that creates a subscription record; a Client Component `&#x3C;SubscribeButton>` that wraps `useActionState` and shows pending / error / success states. The Server Component renders the button bound to a specific podcast ID.


Hint
Server Action with 'use server'; useActionState in the client; bind for partial application.


**Answer:**


```
// app/podcasts/[id]/page.tsx — Server Component
import { db } from '@/lib/db';
import { auth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { SubscribeButton } from './SubscribeButton';

type SubscribeResult =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string };

async function subscribePodcast(
  podcastId: string,
  _prev: SubscribeResult,
  _formData: FormData,
): Promise&#x3C;SubscribeResult> {
  'use server';
  const user = await auth.user();
  if (!user) return { status: 'error', message: 'You must be logged in' };

  try {
    await db.subscription.create({
      data: { userId: user.id, podcastId },
    });
    revalidatePath(`/podcasts/${podcastId}`);
    return { status: 'success' };
  } catch (err) {
    return {
      status: 'error',
      message: err instanceof Error ? err.message : 'Subscribe failed',
    };
  }
}

export default async function PodcastPage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const podcast = await db.podcast.findUnique({ where: { id } });
  if (!podcast) return &#x3C;div>Not found&#x3C;/div>;

  const action = subscribePodcast.bind(null, id);

  return (
    &#x3C;article>
      &#x3C;h1>{podcast.title}&#x3C;/h1>
      &#x3C;SubscribeButton action={action} />
    &#x3C;/article>
  );
}
```


```
// app/podcasts/[id]/SubscribeButton.tsx — Client Component
'use client';
import { useActionState } from 'react';

type SubscribeResult =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string };

type SubscribeButtonProps = {
  action: (state: SubscribeResult, formData: FormData) => Promise&#x3C;SubscribeResult>;
};

export function SubscribeButton({ action }: SubscribeButtonProps) {
  const [state, formAction, pending] = useActionState&#x3C;SubscribeResult, FormData>(
    action,
    { status: 'idle' },
  );

  return (
    &#x3C;form action={formAction}>
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Subscribing…' : state.status === 'success' ? 'Subscribed' : 'Subscribe'}
      &#x3C;/button>
      {state.status === 'error' &#x26;&#x26; &#x3C;p role="alert">{state.message}&#x3C;/p>}
    &#x3C;/form>
  );
}
```


Key points:


1. The Server Action `subscribePodcast` is marked with `'use server'`.
2. It's *partially applied* with `.bind(null, params.id)` in the Server Component, producing a 2-arg function (state, formData) matching `useActionState`'s expected signature.
3. The Client Component receives the action as a prop, treating it as a regular async function.
4. `useActionState` manages pending and state automatically.
5. `revalidatePath` invalidates the page so a re-render shows the updated subscription status.
6. Progressive enhancement works: the form submits without JavaScript via the standard HTTP form mechanism.


**Q3.** AI sub-question. An LLM produced this attempt at composing a Server Component and Client Component. Identify three issues and fix.


```
// app/feed/FeedPage.tsx
'use client';
import { useState, useEffect } from 'react';
import { Suspense } from 'react';

export default function FeedPage() {
  const [posts, setPosts] = useState&#x3C;Post[]>([]);

  useEffect(() => {
    fetch('/api/posts').then(r => r.json()).then(setPosts);
  }, []);

  function handleClick(id: string) {
    console.log('clicked', id);
  }

  return (
    &#x3C;main>
      &#x3C;Suspense fallback={&#x3C;p>Loading…&#x3C;/p>}>
        &#x3C;PostList posts={posts} onClick={handleClick} />
      &#x3C;/Suspense>
    &#x3C;/main>
  );
}

// app/feed/PostList.tsx
import { db } from '@/lib/db';
export async function PostList({ posts, onClick }: any) {
  const enrichedPosts = await db.posts.enrich(posts);
  return (
    &#x3C;ul>
      {enrichedPosts.map((p: any) => (
        &#x3C;li key={p.id} onClick={() => onClick(p.id)}>{p.title}&#x3C;/li>
      ))}
    &#x3C;/ul>
  );
}
```


Hint
Boundary violation, useEffect-fetch, async Server Component imported by Client Component, types, accessibility.


**Answer:** Issues:


1. **Boundary violation.** `FeedPage` is marked `'use client'` (Client Component), but it imports `PostList`, which is an `async` function — i.e., a Server Component. A Client Component cannot directly import a Server Component. Build will fail.


2. **`useEffect` for fetching.** Lie-2. The page is also unnecessarily a Client Component just because of the fetch.


3. **`&#x3C;li onClick>`**: Lie-3, not a button.


4. **`any` types**: Lie-4 setup. No type safety.


5. **`Suspense` around a component receiving client-fetched data.** `Suspense` doesn't suspend on data that's loaded into `useState`; it only suspends on `await`s in Server Components, `use(promise)`, or lazy-loaded components. The `&#x3C;Suspense>` here does nothing useful.


Rewrite:


```
// app/feed/page.tsx — Server Component (the page)
import { Suspense } from 'react';
import { PostList } from './PostList';
import { handlePostClick } from './actions';

export default function FeedPage() {
  return (
    &#x3C;main>
      &#x3C;Suspense fallback={&#x3C;p>Loading posts…&#x3C;/p>}>
        &#x3C;PostList />
      &#x3C;/Suspense>
    &#x3C;/main>
  );
}
```


```
// app/feed/PostList.tsx — Server Component
import { db } from '@/lib/db';
import { PostItem } from './PostItem';

export async function PostList() {
  const posts = await db.posts.findMany({ take: 50 });
  return (
    &#x3C;ul>
      {posts.map(p => (
        &#x3C;PostItem key={p.id} id={p.id} title={p.title} />
      ))}
    &#x3C;/ul>
  );
}
```


```
// app/feed/PostItem.tsx — Client Component (only the click is client)
'use client';

type PostItemProps = { id: string; title: string };

export function PostItem({ id, title }: PostItemProps) {
  return (
    &#x3C;li>
      &#x3C;button type="button" onClick={() => console.log('clicked', id)}>
        {title}
      &#x3C;/button>
    &#x3C;/li>
  );
}
```


Fixes:


1. The page is a Server Component; no `'use client'` directive at the page level.
2. `PostList` is a Server Component that fetches posts directly.
3. `PostItem` is a tiny Client Component for the click handler.
4. The button is a real `&#x3C;button>`, not a `&#x3C;div>` or unhandled `&#x3C;li>`.
5. Types are explicit; no `any`.
6. The `&#x3C;Suspense>` boundary now actually catches the server-side `await db.posts.findMany`.


The line count is roughly the same as the original but split across three files, each with a clear role. The bundle ships only the small `PostItem` bundle. This is the typical 2026 shape.


### Think Deeper


**Q1.** Defend (a) "Every form mutation should be a Server Action in 2026"; (b) "Server Actions are great for internal forms but external APIs still need REST"; (c) "The right rule is by-consumer: Server Action for browser-only consumers, REST for non-browser." Use 2026 evidence.


**Discussion:**


(a) Server-Action-everywhere: forms are the primary mutation interface for browser users; Server Actions handle them with less code, better progressive enhancement, automatic CSRF protection, and integration with cache revalidation. By 2026, any form mutation that has only a browser consumer is structurally better as a Server Action.


(b) APIs still needed: not every mutation is form-driven. Webhooks (Stripe, Slack), mobile apps, third-party integrations, internal microservices all need stable HTTP endpoints. Server Actions are framework-internal; they can't be the integration point. Plus, even within a web app, some mutations don't fit the FormData shape (file uploads with progress, real-time WebSocket sends, complex multi-step transactions).


(c) By-consumer: if the only consumer is the browser, Server Action. If a non-browser consumer exists, REST or RPC endpoint. The two coexist; the boundary is at "who calls this?" Many 2026 apps have ~70% Server Actions for UI work and ~30% REST/RPC for external boundaries (webhooks, mobile, third-party).


The 2026 honest answer is (c). Position (a) overstates; some mutations have external consumers. Position (b) understates how much of an app's mutation surface is internal-only. The senior judgment: make the consumer question explicit per endpoint. If you would document this endpoint in an OpenAPI spec for outside consumers, it's REST; otherwise it's a Server Action.


For Diego at *Loom*: collaborative document edits are WebSocket-driven (not Server Actions); user profile updates are Server Actions; the Stripe webhook is a REST POST handler; the iOS app talks to a Hono RPC endpoint. Four distinct mutation surfaces for four distinct consumer profiles. The senior judgment matches the surface.


**Q2.** Defend (a) "Suspense boundaries should be fine-grained — one per data dependency for maximum progressive disclosure"; (b) "Suspense boundaries should be coarse — one per page or per major section for predictability"; (c) "The right granularity depends on perceived performance budget and user attention." Use 2026 patterns.


**Discussion:**


(a) Fine-grained: each independent data dependency gets its own Suspense, so each component appears as soon as its own data resolves. Maximizes progressive disclosure; minimizes time-to-first-useful-content. The visual churn (regions appearing at different times) is usually acceptable and sometimes welcome (it signals "the page is actively loading").


(b) Coarse-grained: too many independent loading regions feels chaotic. A single Suspense per major section means one unified loading skeleton, fewer cumulative layout shifts (which hurt CLS), and a cleaner user perception. The slight delay until everything finishes is usually outweighed by the visual stability.


(c) Context-dependent: the right granularity depends on (i) the perceived performance budget (above-the-fold content should appear as fast as possible — fine-grained), (ii) user attention (below-the-fold content can afford coarser granularity since users scroll down only after the top is ready), (iii) the data shape (independent fetches can stream independently; coordinated fetches should share a boundary).


The 2026 honest answer is (c). The practical rule: use fine-grained Suspense for above-the-fold critical content (don't make the user wait); use coarse-grained Suspense for below-the-fold (visual stability matters more than progressive disclosure when the user isn't looking yet); pin the decision per-section per-page rather than picking a global policy.


For Lena at *Currents*: the home page hero is fine-grained (each podcast tile in its own boundary, so they stream as DB returns them); the user's library page is coarse-grained (one Suspense for the whole library list, so the layout stays stable); the player page is fine-grained for the metadata, coarse for the comments. The choices reflect the page's primary purpose and the user's attention pattern at each section.


**Q3.** Defend (a) "RSC + Server Actions essentially replace the traditional REST API for web apps"; (b) "RSC is great for reading data; REST is still better for complex mutations"; (c) "The split is not data-vs-mutation but UI-vs-non-UI." Use 2026 production patterns.


**Discussion:**


(a) RSC + Server Actions replace REST: for the typical web app, the read path is "user navigates → page renders → data fetched at render time" (RSC handles this perfectly), and the write path is "user submits form → mutation → revalidation → updated page" (Server Actions handle this perfectly). REST APIs are vestigial for these cases. Many 2026 Next.js apps have very few `/api/*` routes.


(b) REST for complex mutations: file uploads with progress, batch operations, real-time mutations, streaming responses, multi-step workflows with intermediate state — these don't fit neatly into Server Actions, which assume a one-shot form-style mutation. Complex apps still need REST endpoints for these cases.


(c) UI-vs-non-UI is the real cut: anything consumed only by the web app's UI can be Server Action or RSC. Anything consumed by something *other than* the web app's UI (mobile, webhooks, batch jobs, external integrations) needs a REST or RPC endpoint with a stable contract, versioning, and documentation. The dimension is *consumer*, not *data-vs-mutation*.


Take (c). The reason: both (a) and (b) get the *category* of error wrong. (a) understates the existence of non-UI consumers — Stripe webhooks, mobile clients, internal scripts all need stable HTTP endpoints. (b) misidentifies the boundary by anchoring on complexity: it's not "complex mutation" that needs REST, it's "non-UI consumer." The senior framing organizes the codebase so the consumer-of-this-endpoint is the explicit organizing question. If UI-only, Server Action or RSC. If anything else, REST.


We will return to this question in Chapter 19 with a fuller framework for "API routes and the backend boundary."


## Chapter Summary


Chapter 8 closed Part II. The 2026 React mental model is now in place: components run on the server by default and ship no JavaScript; Client Components handle interactivity and are explicitly marked with `'use client'`; props serialize across the boundary; Server Actions provide the reverse direction (RPC from client to server); Suspense boundaries declare loading states; streaming SSR sends the page progressively over one HTTP response; `use(promise)` bridges server-fetched data into client-side Suspense; and the boundary discipline — push it as deep as possible — keeps client bundles small.


The chapter walked Lena's worked migration of the *Currents* sidebar from a 2020 client-only component into a 2026 RSC structure with one Client Component (the collapse toggle) and three Server Components (the data fetches). The result: faster initial paint, smaller bundle, declarative loading via Suspense. The cost: four files instead of one, which is a small price for the structural improvement.


Lie-1 (Client-component when server-component is right) saw its full treatment here. The AI sub-question in §8.11 Application Q3 was the textbook case: a page unnecessarily marked `'use client'` because of one fetch, when the fetch should have been Server-side and the click handler should have been the only Client Component. Recognizing this in code review is a daily 2026 senior skill.


Looking forward: Chapter 9 introduces Next.js as the framework that packages RSC, Server Actions, routing, caching, metadata, and deployment into a coherent stack. The mental model from Chapters 4–8 is the substrate; Next.js is one specific frame the substrate. Chapter 10 then introduces Remix and TanStack Start as the alternatives, and Chapter 11 covers Astro for content sites. By the end of Part III you'll have framework fluency on top of the React fluency.


The chapters from 12 onward apply this fluency to specific domains: state (Ch 12–13), forms (Ch 14), auth (Ch 15), styling (Ch 16–17), Server Actions in depth (Ch 18), API routes (Ch 19), testing (Ch 20), deployment (Ch 21), performance (Ch 22), accessibility (Ch 23), observability (Ch 24), SEO (Ch 25), i18n (Ch 26), AI-collaborative UI (Ch 27), Lie review (Ch 28), capstone (Ch 29). Each builds on what came before. Lena's migrations, Diego's edge work, and Hannah's AI workflows will run through them all.

© Socratopia — socratopia.app← PreviousReact Server Components — The 2026 Default Mental ModelNext →Next.js as the 2026 Default•*Splitting the sidebar into one Client and three Server pieces — that's the canonical 2026 refactor. Next chapter Next.js packages it all into one coherent framework. Ready to ship?

Download FreeSocratopia · No reading required · No language barrier