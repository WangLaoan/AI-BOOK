# Chapter 9: Next.js as the 2026 Default


Open the Vercel job board on any week in 2026 and most of the listings include "Next.js" in the same sentence as "React." Open the Next.js conference's State of Next.js report and 80%+ of new React apps started in 2025–2026 were Next.js apps. Open *Currents'* repository — and Lena's, and Hannah's, and three out of five of the other web codebases in the company portfolio — and you find a `next.config.js`. The dominance is empirical.


There is no metaphysical reason Next.js had to be the default. Remix exists. TanStack Start exists. Astro exists. Each is technically excellent for specific use cases (Chapter 10 covers them honestly). But for general-purpose 2026 web development — interactive apps with real data, real auth, real performance budgets — Next.js is the framework most teams reach for. It is the framework this book teaches by default.


The chapter has a definite shape. First we'll get a working Next.js 15 App Router app on screen — file structure, routing, layouts, the dev loop. Then we'll layer in the features the framework adds on top of React: Server Actions, the caching system, route segments, metadata, Server-only and client-only directives in context. By the end you should have a working mental model for "what does Next.js do that vanilla React doesn't?" and a vocabulary for the parts you'll touch every day. Lee Robinson's voice — Vercel's developer-relations lead through Next.js's growth years — is the implicit anchor. Lee writes like a senior engineer who has seen every shape of bug a team can produce and is patient with all of them.


## 9.1 What Next.js Actually Adds


Strip away the marketing. What does Next.js give you that you would otherwise build yourself?


1. **File-system-based routing.** A folder structure under `app/` becomes URL paths. No router configuration; no `Route` components to wire up.
2. **Layouts and nested routes.** Shared UI (headers, sidebars) lives in `layout.tsx` files and wraps child routes automatically.
3. **Server Components by default.** Every `page.tsx` is a Server Component unless marked otherwise. Data fetching and rendering both happen on the server.
4. **Server Actions integration.** The `'use server'` directive turns functions into RPC endpoints; the framework wires up CSRF, request handling, and revalidation.
5. **A four-layer caching system.** Request memoization, the data cache, the route cache, and the full route cache work together to make repeated requests cheap.
6. **Image, font, and script optimization.** `&#x3C;Image>`, `next/font`, and `&#x3C;Script>` handle the long tail of perf optimizations (LCP-optimized images, preloaded fonts, third-party script management).
7. **Streaming and partial pre-rendering.** Server Components stream over a single response; partial pre-rendering (Next.js 14+) lets you mix static and dynamic regions in one page.
8. **Metadata, SEO, and i18n primitives.** `metadata`, `generateMetadata`, structured-data helpers, and locale-aware routing without external libraries.
9. **Edge runtime support.** Routes can opt into the edge runtime (Vercel Edge / Cloudflare Workers compatible) with one directive.
10. **A build pipeline that just works.** Turbopack (or webpack legacy) handles TypeScript, JSX, CSS, asset processing, and code splitting with no configuration.


That's the surface. The framework's hard part isn't the surface; it's the *coherent* combination of these features. Other frameworks have one or two of them; Next.js has them all, wired together so that adding metadata to a page also affects caching, adding a Server Action invalidates the right cache tags, and so on. The integration is the product.


## 9.2 The File Structure of an App Router Project


A minimal Next.js 15 App Router project:


```
my-app/
├── app/
│   ├── layout.tsx           Root layout (wraps every page)
│   ├── page.tsx             Home route (/)
│   ├── about/
│   │   └── page.tsx         /about
│   ├── episodes/
│   │   ├── page.tsx         /episodes
│   │   └── [id]/
│   │       ├── page.tsx     /episodes/:id
│   │       ├── loading.tsx  Loading UI for /episodes/:id
│   │       └── error.tsx    Error UI for /episodes/:id
│   ├── api/
│   │   └── webhook/
│   │       └── route.ts     POST /api/webhook
│   └── globals.css
├── public/
│   └── favicon.ico
├── next.config.js
├── package.json
└── tsconfig.json
```


Every file under `app/` has a specific role:


- `page.tsx` — the route's page content (a React component).
- `layout.tsx` — a wrapper that persists across navigations within the layout's segment.
- `loading.tsx` — automatic Suspense fallback for the segment.
- `error.tsx` — error boundary for the segment.
- `not-found.tsx` — UI when a route returns 404.
- `template.tsx` — like `layout.tsx` but re-mounts on every navigation (rare).
- `route.ts` — a non-page route handler (REST endpoint).


This convention is the framework's biggest opinion. Once internalized, it makes navigation easy: ask "what URL?" and the file path follows.


### A working `page.tsx`


```
// app/page.tsx
export default function HomePage() {
  return (
    &#x3C;main>
      &#x3C;h1>Welcome to Currents&#x3C;/h1>
      &#x3C;p>A 2026 podcast platform.&#x3C;/p>
    &#x3C;/main>
  );
}
```


That's it. The page is a Server Component by default; visiting `/` renders the function on the server and sends the HTML. No router config; no SSR plumbing; no client-side hydration to wire up.


### A `layout.tsx`


```
// app/layout.tsx
import './globals.css';

export const metadata = {
  title: 'Currents',
  description: 'A 2026 podcast platform.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    &#x3C;html lang="en">
      &#x3C;body>
        &#x3C;header>
          &#x3C;nav>{/* navigation */}&#x3C;/nav>
        &#x3C;/header>
        &#x3C;main>{children}&#x3C;/main>
        &#x3C;footer>© Currents&#x3C;/footer>
      &#x3C;/body>
    &#x3C;/html>
  );
}
```


Every route inherits this layout. The `&#x3C;main>{children}&#x3C;/main>` is where each page's content renders. Navigating from `/` to `/about` keeps the layout (header, footer, body) but swaps the page content. No remount; the header stays.


Nested layouts inherit naturally. `app/episodes/layout.tsx` would wrap every route under `/episodes/...` while still being inside the root layout. The composition is recursive.


## 9.3 Dynamic Routes and `params`


A folder name in square brackets becomes a dynamic segment:


```
app/episodes/[id]/page.tsx
```


The `[id]` matches any value. The page receives it as a prop:


```
// app/episodes/[id]/page.tsx
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';

type Params = { params: Promise&#x3C;{ id: string }> };

export default async function EpisodePage({ params }: Params) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  if (!episode) notFound();

  return (
    &#x3C;article>
      &#x3C;h1>{episode.title}&#x3C;/h1>
      &#x3C;p>{episode.description}&#x3C;/p>
    &#x3C;/article>
  );
}
```


Navigating to `/episodes/142` calls this with `id === '142'` after awaiting `params`. `notFound()` (from `next/navigation`) renders the segment's `not-found.tsx` if defined, or the framework default.


For multiple dynamic segments like `/episodes/[id]/comments/[commentId]`, `params` has both: `{ id: string; commentId: string }`.


Optional catch-all routes (`[[...slug]]`) and required catch-all routes (`[...slug]`) handle nested arbitrary paths; we'll see one in Chapter 25 for blog routing.


## 9.4 Server Actions in Next.js


Chapter 8 introduced Server Actions abstractly. Next.js is the framework that implements them. Three places you can define them:


### As a module-level function


```
// app/actions.ts
'use server';

export async function recordPlay(episodeId: string) {
  await db.plays.create({ data: { episodeId } });
}
```


The `'use server'` at the top marks every export as a Server Action. Import it anywhere (Server Component, Client Component) and call it. The framework handles the RPC.


### As an inline action inside a Server Component


```
// app/episodes/[id]/page.tsx
import { revalidatePath } from 'next/cache';

export default async function EpisodePage({ params }: { params: Promise&#x3C;{ id: string }> }) {
  const { id } = await params;
  async function recordPlay() {
    'use server';
    await db.plays.create({ data: { episodeId: id } });
    revalidatePath(`/episodes/${id}`);
  }

  return (
    &#x3C;form action={recordPlay}>
      &#x3C;button type="submit">Mark as played&#x3C;/button>
    &#x3C;/form>
  );
}
```


The function is defined inside the Server Component and uses `id` (destructured from the awaited `params`) from the closure. The `'use server'` directive *inside the function* marks just this one function as a Server Action. The framework still handles the RPC.


### From a Client Component (passed as a prop)


The pattern from Chapter 8: define the action in a Server Component, pass it to a Client Component as a prop. The Client Component uses `useActionState` (Chapter 6) to manage pending state. We won't repeat the example.


### Revalidation


After a mutation, the data on the page is stale. Next.js gives you three revalidation primitives:


- `revalidatePath(path)` — invalidate the cache for a specific path. The next request re-renders.
- `revalidateTag(tag)` — invalidate every cached `fetch` call tagged with `tag`. Multiple fetches can share a tag.
- `redirect(url)` — after the action, navigate to a new URL (which freshly renders).


In practice you call `revalidatePath` or `revalidateTag` at the end of mutations, and the page magically shows the updated state on the next render. No client-side cache invalidation to think about — the framework's data cache is the source of truth.


We'll see the full Server Actions story in Chapter 18.


## 9.5 The Four-Layer Caching System


Next.js's caching is the source of the most "why is this stale?" tickets in 2026, so it's worth understanding precisely. Four layers:


### Layer 1: Request memoization


Within a single render request, `fetch()` (and React's `cache()` function for non-fetch work) deduplicates calls. If three Server Components in one render call `fetch('/api/me')`, the second and third calls return the first's response without hitting the network.


Lifecycle: one request. The cache is thrown away when the request finishes.


You don't configure this; it's automatic for `fetch`. It exists so you can write idiomatic component code (each component fetches what it needs) without worrying about duplicate requests.


### Layer 2: The data cache


When you call `fetch` with `next: { revalidate: N }` or no opt-out, Next.js caches the response across requests. Subsequent requests for the same URL return the cached response until the revalidate time expires.


```
const data = await fetch('https://api.example.com/data', {
  next: { revalidate: 60 }, // cache for 60 seconds
});
```


For long-lived caching with manual invalidation:


```
const data = await fetch('https://api.example.com/data', {
  next: { tags: ['episodes'] },
});

// elsewhere:
import { revalidateTag } from 'next/cache';
revalidateTag('episodes'); // invalidates all cached fetches with this tag
```


For force-dynamic (never cache):


```
const data = await fetch('https://api.example.com/data', { cache: 'no-store' });
```


Lifecycle: cross-request, until revalidated.


For database calls (not `fetch`), use React's `cache()` to memoize within a request. Cross-request caching of non-`fetch` work used to be done with `unstable_cache`, but that helper is **deprecated** in Next.js 15 — it still works, but the framework is steering teams toward the `"use cache"` directive instead. Old code looks like:


```
// Deprecated in Next.js 15 — kept here so you recognize it in older codebases.
import { unstable_cache } from 'next/cache';

export const getEpisode = unstable_cache(
  async (id: string) => db.episode.findUnique({ where: { id } }),
  ['episode'],
  { revalidate: 60, tags: ['episode'] },
);
```


The forward path is the `"use cache"` directive (canary in Next.js 15; stabilizing in 15.x — opt in via `experimental: { useCache: true }` in `next.config.mjs`). Put it at the top of a function (or file) and the framework caches the function's return value across requests, keyed automatically on the arguments:


```
// lib/episodes.ts
export async function getEpisode(id: string) {
  "use cache";
  return db.episode.findUnique({ where: { id } });
}
```


You combine it with `cacheTag` / `cacheLife` (also under the `"use cache"` umbrella) for tag-based invalidation and TTL — the same revalidation primitives (`revalidateTag`, `revalidatePath`) still apply. The directive form is shorter, type-safer (arguments are part of the cache key by construction), and composes with PPR (next section).


### Layer 3: The route cache (a.k.a. full route cache)


For *static* routes (pages whose content doesn't depend on the request), Next.js caches the entire rendered HTML and serves it like static content. Generated at build time or on first request, then served instantly until invalidated by `revalidatePath`.


Routes opt into static rendering automatically when they don't use dynamic features (cookies, headers, search params, dynamic `revalidate: 0` fetches). The framework analyzes the route at build time and decides.


For routes that *must* be dynamic per request:


```
// app/dashboard/page.tsx
import { cookies } from 'next/headers';

export default async function Dashboard() {
  const session = (await cookies()).get('session');
  // ...
}
```


Reading cookies (or other request-specific data) makes the route dynamic; Next.js renders per request.


You can also force dynamic:


```
export const dynamic = 'force-dynamic';
```


…or force static:


```
export const dynamic = 'force-static';
```


### Layer 4: The client-side router cache


When the user navigates within the app (via `&#x3C;Link>`), Next.js caches the rendered page tree in the browser's memory. Going back/forward, or navigating to a recently-visited page, reuses the cached tree — no server round trip. This is what makes in-app navigation feel instant.


The cache is invalidated on hard navigations (browser back from outside the app, or full page reload).


### The caching mental model


The four layers compose:


1. Browser navigates to a route.
2. Router cache: is the rendered tree cached client-side? If yes, render from cache.
3. Otherwise, request from server. Route cache: is the full route rendered HTML cached? If yes, serve.
4. Otherwise, render the route. Data cache: for each `fetch` / `"use cache"` call (or legacy `unstable_cache` call), is it cached? If yes, use cached.
5. Otherwise, fetch from origin. Within this render, request memoization deduplicates concurrent calls.


For most apps, the defaults are fine. You configure caching when (a) you have specific freshness requirements (real-time data must not be cached) or (b) you have specific performance requirements (slow API should be cached aggressively). The configuration is per-fetch or per-route, not global.


### Common Misconception


A common misconception is that "Next.js always caches everything aggressively." This was somewhat true in Next.js 13-14 and caused real production issues for teams (stale data after deploys, mutations not reflected on the next page load). Next.js 15 substantially tuned the defaults — `fetch` no longer caches by default; routes are dynamic unless they avoid request-specific features. The 2026 defaults are reasonable; you opt into caching for the things you want cached, rather than opting out. Tutorials from 2023 will tell you to be careful about caching; in 2026 it's less of a foot-gun, but still worth understanding.


### Partial Pre-Rendering (PPR)


The four caching layers above answer "what is cached." Partial Pre-Rendering (PPR) is the related answer to "what is *static*." PPR lets a single route be partly static (the shell — header, layout, anything that doesn't depend on the request) and partly dynamic (per-user holes — comments, recommendations, session-aware bits) in the same response.


The mechanism is `&#x3C;Suspense>`. The static shell is rendered at build time. Anything wrapped in `&#x3C;Suspense>` whose children read request-specific data is left as a "hole" in the prerendered HTML; at request time, the server streams the dynamic content into the hole as it resolves. The user sees the shell instantly (CDN-fast) and the holes hydrate progressively.


You opt in globally and per-route:


```
// next.config.mjs
export default {
  experimental: { ppr: 'incremental' },
};
```


```
// app/episodes/[id]/page.tsx — this route opts into PPR
export const experimental_ppr = true;
```


PPR composes naturally with the rest of the App Router: Server Components render the static shell at build; Suspense boundaries demarcate the dynamic holes; Server Actions still mutate and revalidate the same way. The 2026 mental model is "static by default, dynamic where Suspense says so" — a tighter version of the older "static vs. dynamic route" binary.


## 9.6 The Metadata API


Every page can export a `metadata` object (static) or a `generateMetadata` function (dynamic) that controls `&#x3C;head>` content:


```
// app/page.tsx
export const metadata = {
  title: 'Currents — A 2026 podcast platform',
  description: 'The home of long-form podcasts about tech, science, and culture.',
  openGraph: {
    title: 'Currents',
    description: 'A 2026 podcast platform',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function HomePage() { ... }
```


Or dynamically:


```
// app/episodes/[id]/page.tsx
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}): Promise&#x3C;Metadata> {
  const { id } = await params;
  const ep = await db.episode.findUnique({ where: { id } });
  if (!ep) return { title: 'Not found' };
  return {
    title: ep.title,
    description: ep.description,
    openGraph: {
      title: ep.title,
      description: ep.description,
      images: [ep.artwork],
    },
  };
}
```


The framework renders these into the right `&#x3C;head>` tags. No `react-helmet`; no manual `&#x3C;title>` management; no SSR plumbing. The metadata API is one of the quiet wins of App Router — what used to be 50 lines of fragile manual head management is now declarative.


Chapter 25 covers SEO and structured data (JSON-LD, canonical URLs, AI Overviews) in depth using this API.


## 9.7 `&#x3C;Link>` and `&#x3C;Image>` — The Two Components You Use Constantly


### `&#x3C;Link>`


For client-side navigation within the app:


```
import Link from 'next/link';

&#x3C;Link href="/episodes/142">Listen to episode 142&#x3C;/Link>
```


`&#x3C;Link>` prefetches the destination on hover (and on viewport entry for visible links), so the navigation is instant when the user actually clicks. Behind the scenes it's an `&#x3C;a>` tag with interception — the framework hijacks the click and does client-side routing instead of a full page load.


For external URLs, use a normal `&#x3C;a>`. For internal URLs, always use `&#x3C;Link>`. The performance difference is real.


### `&#x3C;Image>`


For images:


```
import Image from 'next/image';

&#x3C;Image
  src="/episodes/ep142.jpg"
  alt=""
  width={1200}
  height={630}
  priority
/>
```


`&#x3C;Image>` automatically:


- Lazy-loads non-priority images.
- Generates `srcset` for multiple device pixel ratios.
- Serves modern formats (AVIF, WebP) when supported.
- Prevents layout shift by reserving space (the `width` and `height` props).
- Optimizes via Next.js's image proxy or Vercel's image API.


For above-the-fold images critical to LCP, add `priority`. For everything else, lazy-load is default. Chapter 22 (Performance as a Discipline) covers image optimization in depth.


## 9.8 The API Route Handler — When You Still Need REST


Server Actions handle most internal mutations, but you still need REST endpoints for external consumers. Next.js provides route handlers:


```
// app/api/episodes/route.ts
import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const tag = url.searchParams.get('tag');
  const episodes = await db.episode.findMany({
    where: tag ? { tag } : {},
  });
  return NextResponse.json(episodes);
}

export async function POST(req: Request) {
  const body = await req.json();
  const created = await db.episode.create({ data: body });
  return NextResponse.json(created, { status: 201 });
}
```


Each HTTP method is a separate exported function. The handler receives a `Request` object and returns a `Response` (or `NextResponse`). This is the right place for webhook receivers, third-party integrations, and any endpoint a non-browser consumer needs.


Chapter 19 covers the API route vs Server Action decision in depth.


## 9.9 Routing Patterns Beyond the Basics


A few more patterns worth knowing:


### Route groups


Folders named with parentheses don't affect the URL but let you group routes:


```
app/
├── (marketing)/
│   ├── about/page.tsx        → /about
│   └── pricing/page.tsx      → /pricing
└── (app)/
    ├── dashboard/page.tsx    → /dashboard
    └── settings/page.tsx     → /settings
```


`/about` and `/dashboard` are siblings in URL space but use different layouts (`(marketing)/layout.tsx` vs `(app)/layout.tsx`).


### Parallel routes


Folders prefixed with `@` create slot props on the parent layout:


```
app/dashboard/
├── layout.tsx        receives `children`, `@stats`, `@activity` as props
├── page.tsx          → /dashboard (children slot)
├── @stats/
│   └── page.tsx      → renders in @stats slot
└── @activity/
    └── page.tsx      → renders in @activity slot
```


This is useful for dashboards where multiple independent regions need to load and update independently.


### Intercepting routes


Folders prefixed with `(.)` (or `(...)`, `(..)`) "intercept" a route, useful for modal patterns where the same URL renders differently depending on how the user navigated to it. We won't go deep here; it's a power feature for specific UX patterns.


For most apps, the basic file structure (page, layout, loading, error) covers 95% of routing needs. Reach for parallel routes and intercepting routes when you actually need them.


## 9.10 The B Thread — Same CRUD Form, Next.js Variant


To honor Thread B (the same feature across frameworks), here's the canonical CRUD form (adding a comment to an episode) in Next.js:


```
// app/episodes/[id]/page.tsx
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { CommentForm } from './CommentForm';

async function addComment(episodeId: string, formData: FormData) {
  'use server';
  const text = String(formData.get('text') ?? '').trim();
  if (!text) return { ok: false, error: 'Empty comment' };
  await db.comment.create({ data: { episodeId, text } });
  revalidatePath(`/episodes/${episodeId}`);
  return { ok: true };
}

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  const comments = await db.comment.findMany({ where: { episodeId: id } });
  const action = addComment.bind(null, id);

  return (
    &#x3C;article>
      &#x3C;h1>{episode!.title}&#x3C;/h1>
      &#x3C;CommentForm action={action} />
      &#x3C;ul>
        {comments.map(c => (
          &#x3C;li key={c.id}>{c.text}&#x3C;/li>
        ))}
      &#x3C;/ul>
    &#x3C;/article>
  );
}
```


```
// app/episodes/[id]/CommentForm.tsx
'use client';
import { useActionState } from 'react';

type CommentFormProps = {
  action: (state: { ok: boolean; error?: string }, formData: FormData)
    => Promise&#x3C;{ ok: boolean; error?: string }>;
};

export function CommentForm({ action }: CommentFormProps) {
  const [state, formAction, pending] = useActionState(action, { ok: true });

  return (
    &#x3C;form action={formAction}>
      &#x3C;textarea name="text" required disabled={pending} />
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Posting…' : 'Post comment'}
      &#x3C;/button>
      {state.error &#x26;&#x26; &#x3C;p role="alert">{state.error}&#x3C;/p>}
    &#x3C;/form>
  );
}
```


What this gets you:


1. **One file** (`page.tsx`) defines both the read path (fetch comments) and the write path (Server Action).
2. **Co-location**: the action is right next to the page that uses it.
3. **Automatic revalidation**: `revalidatePath` invalidates the data cache; the next render shows the new comment.
4. **Progressive enhancement**: the form submits with or without JavaScript.
5. **Type safety**: the action's signature is checked by TypeScript.


This is the canonical Next.js CRUD form. We'll see Remix's loaders-and-actions variant in Chapter 10, Astro's island variant in Chapter 11, and the form-stack deep dive (Hook Form + Zod + Server Actions) in Chapter 14.


## 9.11 The Edge Runtime


Next.js routes can opt into the edge runtime (V8-isolate-based, Web Platform APIs only, no Node built-ins, very fast cold start):


```
// app/api/geo/route.ts
import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function GET(req: Request) {
  const country = req.headers.get('x-vercel-ip-country');
  return NextResponse.json({ country });
}
```


`runtime: 'edge'` makes this route run on Vercel's edge network (or Cloudflare Workers if deployed there) instead of a Node server. Benefits: lower latency, faster cold starts, geographic distribution. Tradeoffs: no `fs`, no `child_process`, limited package ecosystem.


Common edge-friendly tasks: middleware, auth checks, geolocation, simple A/B-test routing, image transformation. Heavy server work (database queries, complex logic, third-party SDKs that require Node) stays on the Node runtime.


Diego at *Loom* uses the edge runtime extensively for real-time auth checks and WebSocket origin handling. Most of *Currents'* routes run on Node because they hit a Postgres database, but the marketing pages run on the edge for global cache locality. Chapter 21 covers deployment and edge in depth.


## 9.12 Common Mistakes With Next.js


A few patterns to recognize and avoid:


### Marking too much as Client


Bad: putting `'use client'` at the top of a page just because one child needs state. The whole page (and its data fetching) becomes client-side; bundle bloats; loses RSC benefits.


Good: keep the page a Server Component; isolate the state into a small Client Component child.


### Forgetting `revalidatePath` after a mutation


Bad: a Server Action creates a comment but doesn't call `revalidatePath`. The comment is in the database but the next render shows old cached data.


Good: every mutation that affects a visible page should be followed by `revalidatePath(...)` or `revalidateTag(...)`.


### Reading `window` in a Server Component


Bad: `if (window.innerWidth &#x3C; 600) ...` in a Server Component. `window` doesn't exist on the server; the page crashes.


Good: do server-side reasoning (cookies, headers) in Server Components; do browser-side reasoning (`window`, `localStorage`, `matchMedia`) in Client Components.


### Importing a Client Component into a Server Component file *and* trying to pass non-serializable props


Bad: `&#x3C;Modal onConfirm={someServerFunction} />` where `someServerFunction` isn't a Server Action.


Good: mark the function with `'use server'` to make it a Server Action, or define the handler inside the Client Component.


### Force-dynamic when you didn't mean to


Bad: reading `await cookies()` in a layout that should be mostly static. The whole layout becomes dynamic; every page renders fresh; perf drops.


Good: only access request-specific data where you need it; consider moving cookie reads into a small isolated Server Component.


## 9.13 Exercises


### Concept Check


**Q1.** A page reads `await cookies()` to display the user's name. Why does this make the route dynamic in Next.js, and what does "dynamic" mean for performance?


Hint
Request-specific data prevents static rendering.


**Answer:** Reading `await cookies()` (or `await headers()`, or `await searchParams` — all three return Promises in Next.js 15+) tells Next.js that the response depends on the specific request — different users have different cookies, so the rendered HTML differs per user. The framework cannot cache a single rendered HTML and serve it to everyone; instead, the route is rendered fresh on each request. This is "dynamic" rendering. For performance, the implication is that each request pays the full render cost (database queries, React rendering) rather than serving cached HTML in microseconds. For most pages this is fine (a 50–200 ms render is still fast), but for high-traffic pages where the per-user variation is small, you may want to consider whether the cookie read is truly needed or whether you can serve a static shell and hydrate the user-specific bits client-side. The framework's Partial Pre-rendering feature (Next.js 14+) targets exactly this — render the static shell at build time, mark the user-specific regions as dynamic, and stream them in per request.


**Q2.** What's the difference between `revalidatePath` and `revalidateTag`? When does each apply?


Hint
Path = one specific route; tag = potentially many fetches across routes.


**Answer:** `revalidatePath(path)` invalidates the cache for *one specific route path*: the next request to that path re-renders from scratch (re-fetching all data the route depends on). Use it when a mutation affects a specific page (e.g., "the user posted a comment to episode 142; revalidate `/episodes/142`").


`revalidateTag(tag)` invalidates every cached `fetch` call (and `"use cache"` block, plus legacy `unstable_cache` block) tagged with the given tag, across the entire app. Multiple fetches across different routes can share a tag. Use it when a mutation affects many pages (e.g., "an episode was updated; revalidate all fetches tagged 'episode-142', which appear on the detail page, the episode list, and the search results").


The choice depends on the granularity of your data dependencies. `revalidatePath` is simpler; `revalidateTag` is more expressive. For complex apps, tags scale better because the mutation handler doesn't need to know every page that displays a piece of data — it just invalidates the tag, and every cached fetch with that tag refreshes on its next request.


A 2026 best practice: tag every `fetch` call with the entity it depends on (`tags: ['episode-142']`), so mutations have surgical invalidation targets. Pages that show episode 142's data — the detail, the list, the search — all share the tag and all refresh when the tag is invalidated.


**Q3.** Why is `&#x3C;Link>` faster than a plain `&#x3C;a>` for internal navigation?


Hint
Prefetching, client-side router cache, no full page load.


**Answer:** Three differences:


1. **Prefetching**: `&#x3C;Link>` prefetches the destination's RSC payload when the link enters the viewport (or, on slower connections, on hover). By the time the user clicks, the content is already in memory. Click → instant render.


2. **Client-side navigation**: clicking a `&#x3C;Link>` doesn't trigger a full page load. The framework intercepts the click, fetches only the new route's RSC payload (not the whole HTML page), and updates the parts of the page that changed. Layouts persist; only the new page content swaps in. The browser doesn't tear down and rebuild the document.


3. **Router cache**: previously-visited routes are kept in client memory. Going back/forward, or revisiting a recent page, hits the cache and renders instantly with no network.


A plain `&#x3C;a>` for an internal URL skips all three: the browser does a full page load, fetches HTML from scratch, hydrates from scratch, and loses the cached state. The difference in perceived speed is large — `&#x3C;Link>`-navigated pages feel like an SPA; `&#x3C;a>`-navigated ones feel like 2010.


The one case for plain `&#x3C;a>` on internal URLs: you genuinely want a hard reload (logout, signing in, switching contexts that require a fresh state). Otherwise always `&#x3C;Link>`.


**Q4.** A team has a `/dashboard` page that includes a real-time chart, a static summary, and a list of recent activity. The chart updates every second; the summary changes daily; the activity changes on user actions. How should each be rendered (RSC, Client, with which caching)?


Hint
Match data freshness to render strategy.


**Answer:**


- **Static summary** (changes daily): Server Component with `fetch(..., { next: { revalidate: 3600 } })`, or wrap a non-fetch data source in a `"use cache"` function with a 1-hour revalidation (legacy `unstable_cache` works too). Cached for an hour; reads are fast; staleness is fine for daily-changing data.


- **Recent activity list** (changes on user actions): Server Component with `fetch(..., { next: { tags: ['activity'] } })`. After any user action that creates activity, the action handler calls `revalidateTag('activity')` to invalidate. The list is always fresh after mutations; otherwise served from cache.


- **Real-time chart** (updates every second): Client Component with WebSocket subscription (or polling via TanStack Query). Real-time data doesn't fit RSC's render-once model; it needs a long-lived client connection. The chart's initial state can come from the server via `use(promise)` for a fast first paint, then take over with live updates.


Composition: the dashboard page is a Server Component that renders the summary (cached SC), the activity list (tagged SC), and the chart Client Component (with initial data passed as a prop). Three different freshness requirements; three different rendering strategies; all in one coherent page.


The 2026 framework lesson: don't pick a "rendering strategy" for the whole page. Pick one per data dependency, and let the framework compose them.


**Q5.** What does `runtime: 'edge'` get you, and what does it cost?


Hint
Lower latency; tighter constraints.


**Answer:**


**Benefits:**


- **Lower latency**: the route runs in a globally-distributed V8 isolate (Vercel Edge, Cloudflare Workers); the user's request is served from a POP near them, not from a single regional Node server.
- **Faster cold starts**: V8 isolates start in &#x3C;5 ms vs Node functions' 200–800 ms cold start.
- **Higher concurrency**: thousands of concurrent requests per worker vs Node functions' typical 100–1000.


**Costs:**


- **No Node built-ins**: no `fs`, `child_process`, `crypto` (Node-style), `net`, etc. The edge runtime is Web Platform APIs only.
- **Limited ecosystem**: many npm packages assume Node and won't work. Common offenders: Prisma (until recently), most ORMs, AWS SDK v2, image-processing libraries.
- **No long-running state**: each request gets a fresh isolate; you can't hold an in-memory cache (use external state like KV or D1).
- **Constrained CPU/memory**: typically 50 ms CPU, 128 MB memory, depending on platform. Long computations fail.


**When to use edge:**


- Middleware (auth checks, redirects, geolocation).
- Simple API routes (auth callbacks, lightweight integrations).
- Marketing pages where global cache locality matters.
- Static pages that need request-specific routing logic.


**When to stay on Node:**


- Database connections (most ORMs need Node).
- Heavy server work (image processing, PDF generation, ML).
- Long-running tasks.
- Anything depending on the broad npm ecosystem.


For Diego at *Loom*: middleware and WebSocket origin handling on the edge; the API layer (Drizzle + Postgres) on Cloudflare Workers (which has a node-compat layer for these); the heavy backend stays in regional functions. Mixing runtimes per route is normal in 2026; the framework lets you pick per-file.


**Q6.** Why does Next.js make Server Components the default rather than Client Components? Give the design argument.


Hint
Most components don't need state; the default should favor the cheaper option.


**Answer:** The framework's design philosophy: defaults should match the *common* case, with opt-ins for the less common. Most components in a typical web app — headers, layouts, navigation, article bodies, lists, detail views — don't need state, effects, or event handlers. They render data and display it. Server Components are the right model for these: zero client JavaScript, direct data access, fast initial render.


The minority of components that *do* need interactivity (buttons, forms, dropdowns, animations) is small enough that making them opt-in (`'use client'`) doesn't add much friction. It also makes the boundary explicit and visible: the directive is a flag that says "this is interactive; the cost ships to the client."


The inverse default (Client by default with `'use server'` for the few components that don't need state) would optimize for the minority case and make the common case more expensive. The framework would also have to invent a way to "downgrade" components from Client to Server, which is a less natural direction.


A practical consequence: when reviewing code, if you see `'use client'`, you immediately know this is an interactive component. The absence of the directive means "static and server-side." The asymmetry makes code review faster. This is a small but real ergonomic win — defaults that match the common case reduce annotation noise in the codebase.


### Application Problems


**Q1.** Build a complete Next.js feature: a `/episodes/[id]` page that displays an episode, allows authenticated users to leave a comment via Server Action, and shows comments below the form. Include proper revalidation and error handling.


Hint
Server Component page; Server Action; Client Component form; revalidatePath.


**Answer:**


```
// app/episodes/[id]/page.tsx
import { db } from '@/lib/db';
import { auth } from '@/lib/auth';
import { notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { CommentForm } from './CommentForm';
import { CommentsList } from './CommentsList';

type AddCommentResult =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string };

async function addComment(
  episodeId: string,
  _prev: AddCommentResult,
  formData: FormData,
): Promise&#x3C;AddCommentResult> {
  'use server';

  const user = await auth.user();
  if (!user) {
    return { status: 'error', message: 'You must be signed in to comment.' };
  }

  const text = String(formData.get('text') ?? '').trim();
  if (text.length === 0) {
    return { status: 'error', message: 'Comment cannot be empty.' };
  }
  if (text.length > 2000) {
    return { status: 'error', message: 'Comment too long (max 2000 chars).' };
  }

  try {
    await db.comment.create({
      data: { episodeId, userId: user.id, text },
    });
    revalidatePath(`/episodes/${episodeId}`);
    return { status: 'success' };
  } catch (err) {
    return {
      status: 'error',
      message: err instanceof Error ? err.message : 'Failed to post comment.',
    };
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  if (!episode) return { title: 'Episode not found' };
  return {
    title: episode.title,
    description: episode.description,
  };
}

export default async function EpisodePage({
  params,
}: {
  params: Promise&#x3C;{ id: string }>;
}) {
  const { id } = await params;
  const episode = await db.episode.findUnique({ where: { id } });
  if (!episode) notFound();

  const action = addComment.bind(null, id);

  return (
    &#x3C;article>
      &#x3C;h1>{episode.title}&#x3C;/h1>
      &#x3C;p>{episode.description}&#x3C;/p>

      &#x3C;section aria-labelledby="comments-heading">
        &#x3C;h2 id="comments-heading">Comments&#x3C;/h2>
        &#x3C;CommentForm action={action} />
        &#x3C;CommentsList episodeId={id} />
      &#x3C;/section>
    &#x3C;/article>
  );
}
```


```
// app/episodes/[id]/CommentForm.tsx
'use client';
import { useActionState } from 'react';

type AddCommentResult =
  | { status: 'idle' }
  | { status: 'success' }
  | { status: 'error'; message: string };

type CommentFormProps = {
  action: (state: AddCommentResult, formData: FormData) => Promise&#x3C;AddCommentResult>;
};

export function CommentForm({ action }: CommentFormProps) {
  const [state, formAction, pending] = useActionState&#x3C;AddCommentResult, FormData>(
    action,
    { status: 'idle' },
  );

  return (
    &#x3C;form action={formAction}>
      &#x3C;label>
        &#x3C;span>Add a comment&#x3C;/span>
        &#x3C;textarea name="text" required maxLength={2000} disabled={pending} />
      &#x3C;/label>
      &#x3C;button type="submit" disabled={pending}>
        {pending ? 'Posting…' : 'Post comment'}
      &#x3C;/button>
      {state.status === 'error' &#x26;&#x26; &#x3C;p role="alert">{state.message}&#x3C;/p>}
      {state.status === 'success' &#x26;&#x26; &#x3C;p role="status">Comment posted.&#x3C;/p>}
    &#x3C;/form>
  );
}
```


```
// app/episodes/[id]/CommentsList.tsx
import { db } from '@/lib/db';

export async function CommentsList({ episodeId }: { episodeId: string }) {
  const comments = await db.comment.findMany({
    where: { episodeId },
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: { user: { select: { name: true } } },
  });

  if (comments.length === 0) {
    return &#x3C;p>No comments yet — be the first.&#x3C;/p>;
  }

  return (
    &#x3C;ul>
      {comments.map(c => (
        &#x3C;li key={c.id}>
          &#x3C;strong>{c.user.name}&#x3C;/strong>: {c.text}
        &#x3C;/li>
      ))}
    &#x3C;/ul>
  );
}
```


Notes:


1. The page is a Server Component; metadata is generated dynamically from the episode.
2. The Server Action validates input, checks auth, writes to DB, and revalidates.
3. `revalidatePath` makes the next render show the new comment.
4. The Client Component form uses `useActionState` for pending/success/error states.
5. The comments list is a Server Component that fetches and renders.
6. Accessibility: `&#x3C;label>` wraps the input; `role="alert"` and `role="status"` announce results; `aria-labelledby` ties the comments section to its heading.


This is the canonical 2026 Next.js feature shape. Roughly 90 lines of focused code; no `useEffect` for data; no separate API route for the mutation; full progressive enhancement.


**Q2.** A team's `/dashboard` page is slow on first load. They suspect the issue is server-side data fetching for three independent widgets. Refactor with Suspense boundaries so each widget streams independently.


Hint
One Suspense per data dependency.


**Answer:** Original (slow because everything blocks on the slowest fetch):


```
// app/dashboard/page.tsx — before
import { db } from '@/lib/db';

export default async function Dashboard() {
  const [stats, activity, recommendations] = await Promise.all([
    db.stats.summary(),
    db.activity.recent(),
    db.recommendations.forUser(),
  ]);

  return (
    &#x3C;main>
      &#x3C;h1>Dashboard&#x3C;/h1>
      &#x3C;StatsView data={stats} />
      &#x3C;ActivityView data={activity} />
      &#x3C;RecommendationsView data={recommendations} />
    &#x3C;/main>
  );
}
```


If `db.recommendations.forUser()` takes 800 ms while the others are fast (50 ms each), the page is blocked for 800 ms total. Refactor:


```
// app/dashboard/page.tsx — after
import { Suspense } from 'react';
import { StatsSection } from './StatsSection';
import { ActivitySection } from './ActivitySection';
import { RecommendationsSection } from './RecommendationsSection';

export default function Dashboard() {
  return (
    &#x3C;main>
      &#x3C;h1>Dashboard&#x3C;/h1>
      &#x3C;Suspense fallback={&#x3C;StatsSkeleton />}>
        &#x3C;StatsSection />
      &#x3C;/Suspense>
      &#x3C;Suspense fallback={&#x3C;ActivitySkeleton />}>
        &#x3C;ActivitySection />
      &#x3C;/Suspense>
      &#x3C;Suspense fallback={&#x3C;RecommendationsSkeleton />}>
        &#x3C;RecommendationsSection />
      &#x3C;/Suspense>
    &#x3C;/main>
  );
}
```


```
// app/dashboard/StatsSection.tsx
import { db } from '@/lib/db';

export async function StatsSection() {
  const stats = await db.stats.summary();
  return &#x3C;StatsView data={stats} />;
}
// Same pattern for ActivitySection, RecommendationsSection.
```


Now the page renders the static shell + three skeletons within 20 ms. The two fast sections stream in at ~70 ms; the slow recommendations section streams in at ~820 ms. The user sees content much earlier; only the slow widget shows a skeleton for the slow duration.


The `loading.tsx` file at `app/dashboard/loading.tsx` could also act as a global fallback for the whole route while the page itself is loading. Both can compose.


**Q3.** AI sub-question. An LLM produced this Next.js page. Identify the issues and rewrite.


```
// app/blog/[slug]/page.tsx
'use client';

import { useEffect, useState } from 'react';

export default function BlogPost({ params }: any) {
  const [post, setPost] = useState&#x3C;any>(null);
  const [comments, setComments] = useState&#x3C;any>([]);

  useEffect(() => {
    fetch(`/api/posts/${params.slug}`).then(r => r.json()).then(setPost);
    fetch(`/api/posts/${params.slug}/comments`).then(r => r.json()).then(setComments);
  }, [params.slug]);

  if (!post) return &#x3C;div>Loading...&#x3C;/div>;

  return (
    &#x3C;article>
      &#x3C;h1>{post.title}&#x3C;/h1>
      &#x3C;div dangerouslySetInnerHTML={{ __html: post.html }} />
      &#x3C;h2>Comments&#x3C;/h2>
      &#x3C;ul>
        {comments.map((c: any) => &#x3C;li>{c.text}&#x3C;/li>)}
      &#x3C;/ul>
    &#x3C;/article>
  );
}
```


Hint
'use client' for a page that should be Server; useEffect for data; missing types; missing key; XSS risk.


**Answer:** Issues:


1. **`'use client'` on the page.** The page doesn't need interactivity; should be a Server Component.
2. **`useEffect` for data fetching.** Lie-2. Should be `await` in a Server Component.
3. **`params: any`** and **`post: any`** and **`(c: any)`**: no types. Lie-4.
4. **Missing `key` on `&#x3C;li>`**: React warning; correctness risk for list updates.
5. **`dangerouslySetInnerHTML`**: XSS risk if `post.html` isn't trusted. Should sanitize or use a Markdown component.
6. **No metadata**: title is just from rendered text; no `&#x3C;title>`, no Open Graph, no SEO.
7. **No error handling**: if the post is not found, the user sees an infinite "Loading…".


Rewrite:


```
// app/blog/[slug]/page.tsx — Server Component
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Markdown } from '@/components/Markdown';
import { Suspense } from 'react';
import { CommentsList } from './CommentsList';

type Params = { params: Promise&#x3C;{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const post = await db.post.findUnique({ where: { slug } });
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPost({ params }: Params) {
  const { slug } = await params;
  const post = await db.post.findUnique({ where: { slug } });
  if (!post) notFound();

  return (
    &#x3C;article>
      &#x3C;h1>{post.title}&#x3C;/h1>
      &#x3C;Markdown source={post.markdown} />
      &#x3C;h2>Comments&#x3C;/h2>
      &#x3C;Suspense fallback={&#x3C;p>Loading comments…&#x3C;/p>}>
        &#x3C;CommentsList slug={slug} />
      &#x3C;/Suspense>
    &#x3C;/article>
  );
}
```


```
// app/blog/[slug]/CommentsList.tsx — Server Component
import { db } from '@/lib/db';

export async function CommentsList({ slug }: { slug: string }) {
  const comments = await db.comment.findMany({
    where: { post: { slug } },
    orderBy: { createdAt: 'desc' },
  });

  if (comments.length === 0) {
    return &#x3C;p>No comments yet.&#x3C;/p>;
  }

  return (
    &#x3C;ul>
      {comments.map(c => (
        &#x3C;li key={c.id}>{c.text}&#x3C;/li>
      ))}
    &#x3C;/ul>
  );
}
```


Fixes:


1. Server Component; no `'use client'`.
2. Data fetched in render functions; no `useEffect`.
3. Typed `Params`; typed Prisma return values; no `any`.
4. `key={c.id}` on each list item.
5. Markdown rendered via a sanitization-aware component (`&#x3C;Markdown>` parses markdown source and produces React elements; no `dangerouslySetInnerHTML`).
6. `generateMetadata` provides title, description, and Open Graph.
7. `notFound()` for missing posts.
8. Comments in their own Suspense boundary so they stream independently.


The line count is roughly the same as the original, but the code is more correct, more performant, more accessible, and more maintainable. This is the kind of cleanup Lena does on every PR review.


### Think Deeper


**Q1.** Defend (a) "Next.js's File-System Routing is the right default for new apps"; (b) "Configuration-based routing (React Router) is more flexible and worth the extra setup"; (c) "Each has a place — file-system for app-style projects, config-based for complex routing requirements." Use 2026 patterns.


**Discussion:**


(a) File-system: zero boilerplate; the file structure is the routing config. New engineers don't have to learn a separate routing language; they just find files. The conventions force a hierarchical mental model that maps well to most apps (sections, sub-sections, dynamic params). For 90% of apps, the additional flexibility of config-based routing isn't needed.


(b) Config-based: routes-as-data lets you generate routes programmatically (e.g. one route per item in a CMS), handle complex nested patterns, and apply meta-routing (auth guards, layout selection) declaratively. The cost of writing the config is small relative to the flexibility gained. Frameworks like TanStack Router (Chapter 10) are config-based and offer better type safety on route params than Next.js's file-system can.


(c) Mixed: for app-style projects with mostly static route definitions, file-system is simpler. For projects with thousands of routes (large CMS sites, generated docs sites), config-based is sometimes necessary. Each has a place.


The 2026 consensus is leaning toward (a) for new web apps, with (c)'s nuance for unusual cases. Position (b) is correct that config-based has real advantages but understates the cognitive simplicity of file-system. The senior judgment: pick file-system unless you have a specific reason that config-based solves better — most teams don't.


**Q2.** Defend (a) "Next.js's caching system is too complex and produces bugs"; (b) "Next.js's caching is one of its biggest wins — most apps don't need to think about caching at all"; (c) "The defaults are reasonable; complexity surfaces only when you customize." Use 2025-2026 release history.


**Discussion:**


(a) Too complex: Next.js 13 (2022) shipped aggressive default caching that surprised many teams — `fetch` was cached by default, leading to stale data in production. The four layers (request memo, data cache, route cache, router cache) interact in non-obvious ways. Debugging "why is this stale?" requires understanding all four. Next.js 15 (2024) walked back the aggressive defaults explicitly because of this feedback.


(b) Biggest win: most apps get good caching behavior with zero configuration. The fetch deduplication alone (request memoization) eliminates a class of N+1 fetch bugs that other frameworks let through. Tag-based revalidation is a clean primitive for cross-route invalidation. When the system works (which is most of the time), you don't think about caching at all — and that's the win.


(c) Reasonable defaults, complex customization: the 2026 defaults (with Next.js 15's revisions) are reasonable. `fetch` doesn't cache unless you ask. Routes are dynamic unless they avoid request-specific features. Mutations revalidate via explicit `revalidatePath`/`revalidateTag`. The complexity surfaces when you customize — and that's when documentation, mental model, and `console.log`s become necessary.


After two years of caching whiplash, the answer is (c) — with one nod to (a). The 2024-2025 stabilization (saner defaults; clearer mental model around `revalidatePath` and `revalidateTag`) earns (a) more credit than the question's framing allows. But the historical record matters: 2023 codebases hit very real production bugs because the caching defaults were aggressive and surprising. (b)'s "Just an old framework wart" reading underweights how much teams paid for those bugs. The senior judgment is now operational: trust the defaults; document custom caching policy explicitly; test cache behavior in CI when it matters.


For Lena: most of *Currents'* pages use defaults — no explicit caching config. A handful of pages with slow external APIs have explicit `revalidate: 300` (5 minutes). Mutations always end with `revalidatePath`. The team's cache-related bug count has been near zero for the last year.


**Q3.** Defend (a) "Next.js's framework lock-in is acceptable because the benefits are large"; (b) "Locking into Vercel's framework is a strategic mistake; teams should prefer framework-agnostic stacks (Vite + React Router)"; (c) "The lock-in is overstated — Next.js is OSS, Cloudflare and others host it well, and migration paths exist." Use 2026 ecosystem data.


**Discussion:**


(a) Lock-in is fine: Next.js gives you so much (RSC, Server Actions, caching, optimization, deployment) that the equivalent stack assembled from independent tools is months of work to wire up and harder to maintain. The "lock-in" is paid once (you can't trivially leave) but the productivity gain is daily. For most teams, the math works.


(b) Lock-in is bad: Next.js is tightly coupled to Vercel (its primary maintainer); Vercel's commercial interest is to push you toward Vercel hosting; some Next.js features work better on Vercel than elsewhere (image optimization, edge runtime). A team that commits to Next.js commits implicitly to Vercel as a hosting partner. Switching frameworks later (to Remix, TanStack Start, or back to a Vite + React Router stack) is a major project.


(c) Overstated: Next.js is open-source and runs on any Node host (AWS, Cloudflare, self-hosted Docker). The framework features that work *best* on Vercel (image optimization, edge functions) also work elsewhere with minor configuration. Migration paths exist (Vite + React Router stays viable for a re-platform; even moving to Remix or TanStack Start is feasible). The "lock-in" is real but not catastrophic.


Take (c). Position (b) reads as principled but is empirically wrong on the substance: Next.js is OSS, runs on Cloudflare via `@opennextjs/cloudflare`, runs on AWS via standalone output, runs self-hosted in Docker. The features that work *best* on Vercel (image optimization, edge runtime, ISR) also work elsewhere with documented configuration. The "Next.js = Vercel hostage" framing was real in 2021; in 2026 it's mostly an inheritance from older debates. Position (a) is closer to the right answer than (b) but skips a piece that does matter — namely, *application* code should stay portable even when the framework doesn't. Keep React components free of Next.js-isms where you can; keep data fetching abstracted; isolate framework-specific code in adapter layers. That discipline is what makes (c) operational rather than rhetorical: the lock-in is overstated *because teams who keep their app logic portable have an exit, even if they never use it*.


For Hannah at *Sketchpad*: Next.js + Vercel is the entire stack. The lock-in is acceptable because she's a solo founder shipping fast; the cost of de-Vercelization in two years would be small relative to the productivity gain today. Different math at different scales.


## Chapter Summary


Next.js is the 2026 default React framework. It packages RSC, Server Actions, routing, caching, metadata, image and font optimization, edge runtime support, and a coherent build pipeline into one framework. The chapter walked the file-system routing model (page, layout, loading, error), the four-layer caching system, the metadata API, `&#x3C;Link>` and `&#x3C;Image>` as everyday components, Server Actions as the primary mutation interface, and the patterns that beginners trip over (over-marking as Client, forgetting revalidation, reading `window` server-side).


Lee Robinson's voice — pragmatic, opinion-having, evidence-based — informs the framework's design philosophy. Many of Next.js's defaults (Server Components default, file-system routing, automatic prefetching on `&#x3C;Link>`, opt-in caching after Next.js 15) reflect "make the common case easy and the uncommon case possible."


The B Thread (same CRUD form across frameworks) got its Next.js variant: the page is one file with co-located action; Server Component reads, Server Action writes, Client Component form, automatic revalidation. The pattern is short and complete.


Looking forward: Chapter 10 introduces Remix and TanStack Start as the alternatives, with honest evaluation of when each is the better choice. Chapter 11 covers Astro for content sites and HTMX as the genuine "no React" path. After Part III, you should be able to look at any new project and pick the right framework rather than reflexively reaching for Next.js. The default is a default, not a rule.


Lie-1 (Client-component when server-component is right) and Lie-2 (Old data-fetching patterns) both surfaced in this chapter's AI sub-question — the LLM-generated blog page marked `'use client'` and used `useEffect` for both fetches. The rewrite is canonical. Chapter 28 codifies the full Six Lies review discipline; recognizing them now on every PR is the muscle memory that compounds.

© Socratopia — socratopia.app← PreviousClient/Server Boundary, Streaming, and SuspenseNext →Remix / TanStack Start as the Alternatives•*Defaults are defaults, not rules. Next chapter we look at Remix and TanStack Start — when each is actually the better answer, honestly. Curious where they win?

Download FreeSocratopia · No reading required · No language barrier