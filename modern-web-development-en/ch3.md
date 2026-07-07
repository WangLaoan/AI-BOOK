# Chapter 3: JavaScript and TypeScript for the Web


A senior engineer in 2026 starting a new web project does one of two things. They reach for TypeScript. Or they reach for TypeScript with React. The third option — plain JavaScript — survives in two narrow niches: tiny scripts where a tsconfig is overhead, and legacy codebases too large to migrate. For new app code, TypeScript is the default.


This was not always so. In 2019 the JS-vs-TS argument was real. By 2022 the major frameworks had picked sides — Next.js, Remix, Astro, TanStack Start, Solid Start, Svelte 5 — all default to TypeScript out of the box. By 2024 the React docs themselves were dual-tabbed (`JS / TS`) and most examples appeared in TypeScript. By 2026 the question on a team is not "should we use TypeScript?" but "how strictly?" The shift is complete.


So this chapter does two jobs. First, it teaches enough TypeScript to ship a 2026 web app: interfaces, generics, narrowing, the bits of the type system you reach for daily. Second, it teaches the modern runtime story: ES modules, dynamic imports, import maps, the browser-vs-Node distinction. Both halves matter; both are platform-level material that the framework chapters (Part II onward) will assume you know.


## 3.1 Why TypeScript Won the Web


The first time most developers tried TypeScript, it felt like a tax — every value needed a type, every function needed annotations. The annotations got in the way. Then their codebase grew. A rename broke three files no one remembered touching. A function's contract changed and three callers silently shipped bugs. A new hire couldn't tell what shape an object had without grepping the codebase. At some point, the tax started looking like an investment.


By 2026 the consensus is the investment paid off three times over:


1. **Refactoring at scale**. Rename a property; the compiler tells you every site that needs to change. Change a function's parameter; the compiler enumerates every caller. JavaScript refactors involve grep, hope, and prayer; TypeScript refactors involve fix-the-errors.


2. **Editor support**. The TypeScript Language Server powers VS Code, Cursor, JetBrains, and Zed. Autocomplete, inline error squiggles, jump-to-definition, find-references, automated refactors; all work because the editor understands your types. Working in a typed codebase doubles the per-keystroke information density of your editor.


3. **API boundaries**. The largest 2026 frameworks (Next.js, Remix, TanStack Start) infer types from your data layer all the way to your UI. A typo in a property name in a Server Component fails the build, not your Friday evening pager. The teams that adopt this discipline rarely look back.


A second-order benefit, less often celebrated: types are the lingua franca for AI-assisted development. When Cursor, Claude Code, or v0 generates code, they read your types as context. A well-typed component description gives the model a much better signal than a JSDoc comment, and the generated code is correspondingly better. This becomes critical in Chapter 27: AI-collaborative development assumes a typed substrate.


## 3.2 The Type System You Actually Need


You do not need to be a TypeScript savant to ship 2026 apps. You need a working command of the parts that come up daily. The list, in roughly the order you encounter them:


### Primitive types


```
// Annotated form — verbose, shown here for teaching only:
let title: string = 'Currents';
let count: number = 42;
let isPublished: boolean = true;
let publishedAt: Date = new Date();
let tags: string[] = ['tech', 'podcast'];
let user: null | { id: string } = null;
```


In practice, you rarely write these annotations; TypeScript infers them from initializers. The block above is the *annotation-heavy* form, written this way only to make each primitive visible to the reader. In real code you write `const title = 'Currents'` and TypeScript infers `string`; you reserve annotations for *function parameters*, *function return types*, and *empty-array initializers* (`const tags: string[] = []`) where inference can't see what the slot will hold.


### Interfaces and type aliases


```
interface Episode {
  id: string;
  title: string;
  description: string;
  publishedAt: Date;
  durationSec: number;
  tags?: string[];      // optional
  readonly slug: string; // immutable
}

type EpisodeId = string;  // alias

type Status = 'draft' | 'published' | 'archived'; // string literal union
```


The interface-vs-type distinction is mostly stylistic in 2026. Some teams use `interface` for object shapes and `type` for unions and primitives. Others use `type` for everything. Pick a convention and stick with it.


### Union types and narrowing


```
type ApiResult&#x3C;T> =
  | { status: 'ok'; data: T }
  | { status: 'error'; message: string };

function handle(result: ApiResult&#x3C;Episode>) {
  if (result.status === 'ok') {
    // TypeScript knows result.data is Episode here.
    console.log(result.data.title);
  } else {
    // TypeScript knows result.message exists here.
    console.log(result.message);
  }
}
```


This is **discriminated unions**, and they are the single most useful pattern in 2026 TypeScript. You model your data as "one of these shapes," tag each shape with a discriminator field (`status` above), and let the compiler narrow based on the discriminator. This pattern shows up everywhere: form states, fetch results, event payloads, Redux actions, RSC streaming states.


### Generics


```
function first&#x3C;T>(list: T[]): T | undefined {
  return list[0];
}

const headline = first(['a', 'b', 'c']); // T = string, returns string | undefined
const num = first([1, 2, 3]);            // T = number, returns number | undefined
```


A generic function takes a type parameter and uses it in its signature. The caller (or inference) supplies the parameter, and the function's behavior is type-safe across all calls. You don't write generics often, but you read them constantly: every React hook signature, every data-fetching library, every form library uses them heavily.


### Utility types


TypeScript ships built-in generic types for common transformations:


| Type | Meaning |
|---|---|
| `Partial&#x3C;T>` | Every property optional |
| `Required&#x3C;T>` | Every property required |
| `Readonly&#x3C;T>` | Every property readonly |
| `Pick&#x3C;T, K>` | Subset of `T` keeping only keys `K` |
| `Omit&#x3C;T, K>` | Subset of `T` excluding keys `K` |
| `Record&#x3C;K, V>` | Object where keys have type `K` and values type `V` |
| `Awaited&#x3C;T>` | Strips Promise wrapping — `Awaited&#x3C;Promise&#x3C;X>>` is `X` |
| `ReturnType&#x3C;F>` | Return type of function `F` |
| `Parameters&#x3C;F>` | Tuple of parameter types of `F` |


A practical example:


```
interface Episode {
  id: string;
  title: string;
  description: string;
  publishedAt: Date;
}

type EpisodeDraft = Omit&#x3C;Episode, 'id' | 'publishedAt'>;
// { title: string; description: string }

type EpisodePatch = Partial&#x3C;EpisodeDraft>;
// { title?: string; description?: string }
```


You derive draft and patch types from your canonical entity type without restating fields. One source of truth.


### `unknown` vs `any`


```
let badThing: any = JSON.parse(text);
badThing.foo.bar.baz; // compiles but blows up at runtime

let goodThing: unknown = JSON.parse(text);
goodThing.foo.bar.baz; // compile error: Object is of type 'unknown'
```


`any` opts out of type checking; `unknown` says "I don't know what this is, prove the shape before using it." The 2026 rule: **`unknown` at boundaries, `any` essentially never.** The right pattern for `JSON.parse` is to parse it as `unknown` and validate with Zod or a hand-rolled type guard before treating it as a known shape. We will see this pattern over and over.


### Type guards


A type guard is a function whose return type uses the `is` keyword to narrow a union:


```
function isEpisode(x: unknown): x is Episode {
  if (typeof x !== 'object' || x === null) return false;
  // Narrow to a record once, then read fields off the narrowed value.
  // No `as any` — `as Record&#x3C;string, unknown>` is the legitimate hatch
  // for the "I know it's an object, let me probe its keys" pattern.
  const obj = x as Record&#x3C;string, unknown>;
  return typeof obj.id === 'string' &#x26;&#x26; typeof obj.title === 'string';
}

const parsed: unknown = JSON.parse(text);
if (isEpisode(parsed)) {
  // parsed is Episode here
  console.log(parsed.title);
}
```


Hand-rolled type guards are tedious; you mostly use Zod (`z.object(...)`) or a similar schema validator to generate them. But the underlying mechanism is worth understanding.


### Common Misconception


A common mistake is to write TypeScript like JavaScript with type annotations, using `any` whenever a type gets complicated, `as` to silence errors, and `@ts-ignore` to suppress build failures. Each escape hatch silently disables the protection you were paying for. A codebase saturated with `any` and `as` is no more type-safe than plain JavaScript, but pays the upfront annotation cost.


The 2026 discipline: treat `any`, `as`, and `@ts-ignore` as **smells**. Each one is a place you couldn't (or didn't bother to) prove a property. Sometimes they are correct, as the type system is undecidable in places and escape hatches exist for a reason, but each is a signal worth defending in code review. Some teams enforce this with `eslint-plugin-@typescript-eslint`'s `no-explicit-any` and `no-unsafe-*` rules. Worth turning on.


A second mistake is to over-annotate. Writing:


```
let title: string = 'Currents';
```


…is noise. TypeScript already knows `'Currents'` is a `string`. The annotation buys nothing. Annotate where inference can't see: function parameters, function return types when complex, top-level constants where the inferred type is too narrow or too wide.


## 3.3 TypeScript at the Edges — Zod and Schema Validation


The most important habit in 2026 TypeScript is *validate at the boundary*. Types are a compile-time fiction; they describe what you *believe* about a value but cannot enforce at runtime. The moment a value crosses a boundary — over the network, from `localStorage`, from a form, from a database query, from `JSON.parse` — the compiler's beliefs are unverified. A schema validator like Zod (introduced fully in Chapter 14) is the runtime check that confirms beliefs.


### Definition: Zod Schema


A Zod schema is a runtime-checkable description of a value's shape. From a Zod schema, you can both validate a value at runtime (`schema.parse(unknown)` returns the typed value or throws) and derive a TypeScript type (`z.infer&#x3C;typeof schema>`). The schema is the single source of truth for both compile-time and runtime correctness.


A practical example:


```
import { z } from 'zod';

const Episode = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string(),
  publishedAt: z.coerce.date(),
  durationSec: z.number().int().positive(),
  tags: z.array(z.string()).optional(),
});

type Episode = z.infer&#x3C;typeof Episode>;
// { id: string; title: string; description: string; ...}

async function getEpisode(id: string): Promise&#x3C;Episode> {
  const res = await fetch(`/api/episodes/${id}`);
  const json: unknown = await res.json();
  return Episode.parse(json); // throws ZodError on shape mismatch
}
```


Two things in this snippet earn permanent residency in a 2026 dev's toolkit. First, the schema is reused for the type, with no separate `interface Episode` to drift. Second, `z.coerce.date()` automatically converts a JSON string like `"2026-05-13T09:00:00Z"` into a real `Date` object. Schemas are not just guards; they are also normalizers.


The other place this pattern bites is the WebSocket inbox, which is where Diego at *Loom* spends most of his Tuesdays. Loom's collaboration channel multiplexes maybe ten message kinds — `cursor:move`, `selection:set`, `comment:add`, `presence:join`, `presence:leave`, and so on — over a single socket. The naive handler is a `switch (msg.type)` with one branch per kind, and Diego's first version trusted the wire: he typed the incoming message as a discriminated union and called it a day. Then, last month, a collaborator on a flaky train Wi-Fi sent a half-truncated `comment:add` whose `body` was a number, and the renderer crashed for everyone in the room. Diego rewrote the inbox with a Zod discriminated union: `z.discriminatedUnion('type', [CursorMove, SelectionSet, CommentAdd, ...])`. Every frame goes through `.safeParse()`; anything that fails is dropped to a logger with the offending shape, and the union's *exhaustive* type-narrowing inside the switch became the single source of truth for both the runtime check and the compile-time guarantee. One subtlety: TypeScript's exhaustiveness check on the switch is not free — Diego had to close the loop himself, either by enabling `noFallthroughCasesInSwitch` in tsconfig or by writing an explicit exhaustive default arm that throws on any unhandled message type. Without one of those, adding a new message kind to the union silently slips through. The full diff was forty lines and removed the last cross-collaborator crash class from Loom's incident log.


We will see Zod again in Chapter 14 (forms) and Chapter 18 (Server Actions). The pattern is universal: schema at the boundary, types inside.


## 3.4 Modules — ESM, Dynamic Import, and Import Maps


For the first decade of serious JavaScript, "modules" meant "the various ad-hoc systems people invented because the language didn't have any": CommonJS for Node, AMD for the browser, UMD for both, and a forest of bundler-specific module formats. The standard, **ECMAScript Modules (ESM)**, has been the language-level answer since 2015 and is now the universal default. Node speaks ESM. Browsers speak ESM. Deno, Bun, and Cloudflare Workers speak ESM. Bundlers (esbuild, webpack, vite, turbopack, rspack) all input ESM and output ESM (with CommonJS interop for backwards compat).


### ESM in one paragraph


```
// math.ts
export function add(a: number, b: number) { return a + b; }
export function mul(a: number, b: number) { return a * b; }
export const PI = 3.141592653589793;
export default function identity&#x3C;T>(x: T) { return x; }

// app.ts
import identity, { add, mul, PI } from './math.ts';
import * as math from './math.ts';

console.log(add(1, 2));
console.log(math.PI);
```


Named exports (`export function add`) and default exports (`export default`) coexist. Imports either name specific exports or import the whole namespace as an object. The `from './math.ts'` is a *module specifier* — a string that identifies the module to load. In Node, that string is resolved against `package.json` exports, the file system, and `node_modules`; in browsers, that string is resolved as a URL (relative or absolute).


### Dynamic import


A static `import` is hoisted and evaluated at module load. Sometimes you want lazy loading — bring in a module only when needed. The `import()` expression does this:


```
button.addEventListener('click', async () => {
  const { renderChart } = await import('./chart.ts');
  renderChart(document.getElementById('chart'));
});
```


`import()` returns a Promise resolving to the module's exports. Bundlers see this and *code-split* automatically: `./chart.ts` and its dependencies go into a separate chunk that downloads on demand. This is the foundation of route-based code splitting in every modern web framework: Next.js, Remix, and TanStack Start all turn each route into a dynamic import internally.


The performance argument is clear: the user pays bytes for code they use, not code they might use. A 2 MB charting library that 5% of users open is 1.9 MB of unused download — code-splitting reclaims that.


### Import maps


For applications that ship without a bundler (rare for new apps in 2026 but real for some content sites), the browser needs a way to map bare specifiers (`'react'`) to actual URLs (`'https://esm.sh/react@19'`). Import maps are the answer:


```
&#x3C;script type="importmap">
  {
    "imports": {
      "react": "https://esm.sh/react@19",
      "react-dom/client": "https://esm.sh/react-dom@19/client"
    }
  }
&#x3C;/script>

&#x3C;script type="module">
  import { createRoot } from 'react-dom/client';
  // resolves to https://esm.sh/react-dom@19/client
&#x3C;/script>
```


Import maps unlock no-build development for prototypes, demos, and content sites. They are supported in every modern browser. For production apps using a framework, you still use the framework's bundler — but understanding import maps clarifies what bundlers actually *do* (they precompute the import-map mapping for you and stitch the modules together).


## 3.5 Two Runtimes — Browser vs Node (and Friends)


A perennial source of confusion: "JavaScript" is not one runtime. It is at least two and increasingly three.


### The browser


The runtime in every browser tab. Provides:


- DOM (`document`, `window`)
- Web Platform APIs (`fetch`, `URL`, `FormData`, `crypto`, `localStorage`, `IndexedDB`, `WebSocket`, `Worker`, `ServiceWorker`)
- Strict same-origin sandbox
- Single main thread + workers
- ES module loading from URLs


Does **not** provide:


- Filesystem access (except via OPFS, sandboxed)
- Raw sockets
- Process-level operations
- Most of the Node `fs`, `path`, `os`, `child_process` APIs


### Node.js


The runtime on a server. Provides:


- Filesystem (`fs`)
- Network (raw sockets, HTTP server)
- Process operations (`process`, `child_process`)
- Built-in modules (`path`, `url`, `crypto`, `stream`)
- ES module loading from filesystem and `node_modules`
- (Since Node 18) `fetch`, `URL`, `FormData`, `crypto.subtle` — the Web Platform APIs gradually adopted on the server too


Does **not** provide:


- DOM
- `window`, `document`, `localStorage`
- Service Workers


### Edge runtimes (Cloudflare Workers, Vercel Edge, Deno Deploy)


A more recent runtime, designed for serverless functions at the edge:


- Web Platform APIs as primary surface (`fetch`, `URL`, `FormData`, `crypto`, `Request`, `Response`)
- No filesystem
- No long-lived state (each request gets a fresh context)
- Strict CPU and memory limits per request
- ES module loading from a bundle


Edge runtimes are *intentionally browser-compatible*: code written against `fetch`, `Request`, `Response` runs in the browser, in an edge function, and in modern Node (18+). This is the platform alignment that makes Next.js's "this code runs on the edge or in Node" pragma work.


### Why this matters


When you write `fetch('/api/data')` in 2026, it might run:


- In a browser tab (the obvious case).
- In a Server Component on the server (Node or edge).
- In a Server Action handling a form submission.
- In a Vercel Edge Function or Cloudflare Worker.
- In a Vitest test.


The good news: the same `fetch` API works in all five. The platform alignment is real. The bad news: subtle differences remain — `localStorage` is browser-only, `process.env` is Node/edge-only, `document` is browser-only. Code that mixes them in a single module breaks in one of the runtimes. Even within `fetch` itself the alignment is mostly-but-not-quite seamless: Node's `fetch` is built on undici, which differs slightly from browser `fetch` at the boundaries — defaults around keep-alive, header casing on certain responses, and a handful of streaming edge cases. Same API, same shape, occasionally different behavior; if a request works in the browser but not in a Server Component (or vice versa), the keep-alive/header-casing seam is a good first place to look.


The 2026 framework pattern (Next.js especially) tags files to declare which runtime they target:


```
// runtime: 'edge' | 'nodejs'
export const runtime = 'edge';
```


And uses `'use client'` and `'use server'` directives (Chapter 7, Chapter 18) to mark which side of the boundary code lives on.


For most app code, the takeaway is simpler: **use the Web Platform APIs by default.** They work in every runtime. Reach for Node-specific APIs (`fs`, `path`, `child_process`) only when you have to, and isolate that code in clearly-marked server-only modules.


## 3.6 TypeScript Config — The 2026 Defaults


A `tsconfig.json` controls how the TypeScript compiler treats your code. The defaults shipped by `npm create next-app` or `create-vite` in 2026 are roughly:


```
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "preserve",

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,

    "esModuleInterop": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "allowJs": false,

    "noEmit": true,
    "incremental": true
  }
}
```


The flags that matter most:


- **`strict: true`**: turns on every strict check. The 2026 default. Includes `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, and friends. Never disable.
- **`noUncheckedIndexedAccess: true`**: makes `array[0]` typed as `T | undefined` instead of `T`. Catches a category of off-by-one and missing-key bugs.
- **`exactOptionalPropertyTypes: true`**: treats `{ x?: string }` and `{ x: string | undefined }` as different (the former cannot have `x: undefined` written explicitly). Subtle but right.
- **`moduleResolution: "bundler"`**: the 2024 setting that says "let the bundler decide how to resolve modules"; matches how Next.js, Vite, and esbuild actually resolve. Replaces the older `"node"`.
- **`isolatedModules: true`**: every file must be independently compilable. Required for esbuild, swc, and Babel-style fast compilers.
- **`noEmit: true`**: TypeScript only type-checks; the bundler emits. The 2026 norm because the bundler is faster.


A practical thing every senior engineer keeps in their head: the compiler's `tsc --noEmit` is your **type-check command**. CI runs it. The bundler runs JS-without-types. The two are independent steps; in 2026 you do both.


## 3.7 Types Across the Network Boundary


The hardest typing problem in a web app is the network boundary: the *same* data exists on both sides (the database, the server's response, the client's display), and you want a single type for both. Three approaches, each with adherents:


### Approach 1: Schema-first, type-derived


Define the shape once as a schema (Zod, Valibot, Effect Schema). Derive the type. Validate at the network boundary on both sides. This is what most 2026 codebases do.


```
// shared/episode.ts
import { z } from 'zod';

export const Episode = z.object({
  id: z.string().uuid(),
  title: z.string(),
  publishedAt: z.coerce.date(),
});
export type Episode = z.infer&#x3C;typeof Episode>;
```


Both the server (when responding) and the client (when receiving) validate against `Episode`. Drift is impossible: change the schema, both sides update.


### Approach 2: Type-first, schema-derived


Define the type. Use a tool (`zod-to-ts`, `ts-to-zod`) to generate the schema. Less common; the types-as-source-of-truth approach loses runtime validation by default.


### Approach 3: RPC with type inference (tRPC, Hono RPC)


Define the procedures on the server with types; the client imports the *type* and gets full inference without a separate schema. This is the 2024–2026 elegance: write the server, get the client's types for free.


```
// server.ts
import { initTRPC } from '@trpc/server';
const t = initTRPC.create();

export const appRouter = t.router({
  episode: t.procedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      const ep = await db.episode.findUnique({ where: { id: input.id } });
      if (!ep) throw new Error('not found');
      return ep;
    }),
});

export type AppRouter = typeof appRouter;
```


```
// client.ts
import type { AppRouter } from '../server.ts';
import { createTRPCClient, httpBatchLink } from '@trpc/client';

const trpc = createTRPCClient&#x3C;AppRouter>({
  links: [httpBatchLink({ url: '/trpc' })],
});

const ep = await trpc.episode.query({ id: 'abc' });
// ep is fully typed: { id: string; title: string; publishedAt: Date }
```


We will see this approach again in Chapter 19. Each approach has merit; teams pick by team size, project type, and aesthetic. The thing they all share: **a single source of truth across the network boundary**, no hand-written type duplicates on each side. This is the discipline that makes large web apps tractable.


## 3.8 The 2026 TypeScript-Specific Mistakes


A short field guide to TypeScript mistakes that LLMs make in 2026, in roughly descending frequency:


1. **Using `any` instead of `unknown` at boundaries**. LLM-generated `fetch` wrappers routinely declare `Promise&#x3C;any>` and treat the response as any. Push back: it should be `Promise&#x3C;unknown>` plus schema validation, returning the typed value.


2. **`as` casts instead of type guards or schemas**. `const user = data as User;` is a lie the compiler cannot check. Use Zod's `parse` or a hand-rolled type guard.


3. **Optional chaining on values that should always exist**. `user?.email` written everywhere because the LLM doesn't know whether `user` is nullable. Often the type makes the nullability clear; if it doesn't, fix the type, not the call site.


4. **Generics that don't earn their keep**. `function getUser&#x3C;T>(id: T): User { ... }` — `T` is unused. The function isn't generic; the LLM thought generics would make it more "professional."


5. **Re-defining types instead of using utility types**. LLM writes `EpisodePatch` as a hand-typed copy of `Episode` with all fields optional, instead of `Partial&#x3C;Episode>`. Drift inevitable.


6. **Forgetting `Awaited`** when typing the result of a Promise-returning function. `ReturnType&#x3C;typeof getEpisode>` is `Promise&#x3C;Episode>`; `Awaited&#x3C;ReturnType&#x3C;typeof getEpisode>>` is `Episode`. Subtle but ubiquitous.


7. **String unions instead of enums (sometimes correct!)**. The 2026 idiom prefers `type Status = 'draft' | 'published'` over `enum Status { ... }` — string unions are simpler, narrower, and don't generate runtime code. LLMs default to `enum` because their training data is older.


Recognizing these is the start of Lie-4 (Hard-to-test components) and the broader category of AI-generated code review. Chapter 28 codifies the discipline.


## 3.9 Browser-Specific JavaScript You Still Write


TypeScript doesn't remove the need to know the runtime. Below is a short tour of the browser-side patterns that come up daily in a 2026 web app — separate from the framework you're using.


### Async iteration over streamed responses


The Fetch API can return a *streaming* body. Reading it as it arrives:


```
const res = await fetch('/api/episodes/stream');
if (!res.body) throw new Error('no body');

const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  console.log('chunk:', value);
}
```


This is the foundation of Server-Sent Events, LLM streaming responses, and React 19's Suspense streaming. Knowing the pattern in raw form makes the framework abstractions less mysterious.


### AbortController and cancellation


Almost every fetch should be cancellable. AbortController is the platform's standard:


```
const ctrl = new AbortController();
setTimeout(() => ctrl.abort(), 5000);

try {
  const res = await fetch('/api/slow', { signal: ctrl.signal });
  // ...
} catch (err) {
  if (err instanceof DOMException &#x26;&#x26; err.name === 'AbortError') {
    console.log('aborted');
  }
}
```


In 2024 the platform added `AbortSignal.timeout(ms)` (a one-shot timeout signal) and `AbortSignal.any([...signals])` (combine multiple). Use them; they replace the manual setTimeout-AbortController dance.


### Intersection Observer


For lazy loading, scroll-triggered animations, and "infinite scroll" pagination:


```
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        loadMore();
      }
    }
  },
  { rootMargin: '200px' },
);

observer.observe(document.querySelector('#sentinel')!);
```


Far cheaper than scroll-event handlers because the browser only fires when an element actually enters the viewport. Every framework's "lazy load on scroll" hook is built on this.


### structuredClone


For deep-copying anything that isn't a function or DOM node:


```
const copy = structuredClone(original);
```


Replaces the old `JSON.parse(JSON.stringify(x))` trick, which loses Dates, Maps, Sets, and typed arrays. Universally available since 2022. Use it.


### Crypto.subtle for hashing and randomness


We saw this in Chapter 1. For HMAC, AES, RSA, ECDSA: the cryptography primitives are all on `crypto.subtle`. In 2026 every browser, every Node 19+, and every edge runtime exposes the same API.


## 3.10 What You Have After Three Chapters


You now have the platform: HTTP and the browser (Ch 1), HTML and CSS as the structural and stylistic baseline (Ch 2), and JavaScript with TypeScript as the runtime and the type system (Ch 3). Every chapter that follows assumes these. When Chapter 7 introduces React Server Components, the "fetched on the server, streamed to the client" story is grounded in the streaming response pattern you just saw. When Chapter 14 builds a form, the Zod schema you just learned does the validation. When Chapter 22 measures Core Web Vitals, the `web-vitals` library uses `PerformanceObserver`, an API of the same family as Intersection Observer.


The three protagonists:


- **Lena** at Currents has TypeScript strict mode on by default, container queries everywhere, and a Zod schema for every API boundary. Her codebase is large and the discipline pays for itself daily.
- **Diego** at Loom writes most of his code targeting the edge runtime. He thinks "is this code Web Platform API only?" reflexively because Cloudflare Workers run only the platform subset.
- **Hannah** at Sketchpad ships in TypeScript not because she loves type theory but because Cursor and Claude Code give her dramatically better completions when her types are good. Every hour of type annotation buys her two hours of AI-assisted feature work.


The next chapter introduces React — finally — but you should now be able to read a 2026 codebase and recognize most of what you see. The framework chapters add idioms on top of this base; they do not replace it.


## 3.11 Exercises


### Concept Check


**Q1.** Explain the difference between `any` and `unknown` to a JS-only colleague who is skeptical of TypeScript. Use a concrete example where `any` lets a bug through and `unknown` catches it.


Hint
What happens when you try to use a property on each type?


**Answer:** `any` is "I'm opting out of type checking on this value — let me do anything." `unknown` is "this value's type is unknown — I have to *prove* the shape before using it." Concrete bug: a function fetches `/api/user` and returns the JSON.


```
async function getUser(): Promise&#x3C;any> {
  const res = await fetch('/api/user');
  return res.json();
}

const u = await getUser();
console.log(u.emial); // typo — but compiles, fails at runtime
```


With `unknown`:


```
async function getUser(): Promise&#x3C;unknown> {
  const res = await fetch('/api/user');
  return res.json();
}

const u = await getUser();
console.log(u.emial); // compile error: Object is of type 'unknown'
```


The compiler refuses to let you access `u.emial` (or `u.email`) without first proving `u`'s shape, typically via a Zod schema or a type guard. The `any` version compiled and lied to you; the `unknown` version refused until you did the work. In 2026 TypeScript, treat every value that crosses a boundary (network, storage, `JSON.parse`, user input) as `unknown` by default — never `any`. The annotation cost is one validation per boundary; the bug-prevention payoff compounds.


**Q2.** What does the `noUncheckedIndexedAccess` compiler flag do, and why is it worth turning on? Give an example of a bug it catches.


Hint
What is the inferred type of `array[0]` with and without this flag?


**Answer:** Without the flag, `array[0]` is typed as `T` (the element type). With the flag, `array[0]` is typed as `T | undefined`. The flag forces you to handle the case where the index is out of bounds (or, for objects, the key is absent). Example bug:


```
const users: { name: string }[] = []; // empty
const first = users[0];
console.log(first.name); // runtime: TypeError: Cannot read 'name' of undefined
```


Without `noUncheckedIndexedAccess`, this compiles fine. The compiler believes `first` is `{ name: string }`. With it on:


```
const first = users[0]; // typed as { name: string } | undefined
console.log(first.name); // compile error: Object is possibly 'undefined'
```


You're forced to either check (`if (first) console.log(first.name)`) or use optional chaining (`first?.name`). The cost is a few extra conditional checks; the benefit is catching off-by-one and missing-key bugs at compile time. Worth it in any non-trivial codebase. The 2026 default in Next.js, Vite-create-app, and most boilerplates.


**Q3.** Why is a string union (`type Status = 'draft' | 'published'`) usually preferred over a TypeScript `enum` in 2026? Give two reasons.


Hint
Think about what code each generates at runtime.


**Answer:** Two reasons:


First, **string unions generate no runtime code**. They are erased entirely at compile time; the only runtime values are the strings `'draft'` and `'published'` you write directly. A TypeScript `enum`, by contrast, compiles to a JavaScript object — `{ Draft: 'Draft', Published: 'Published' }` or similar — which adds bytes to your bundle and a layer of indirection. For a single enum the cost is tiny; multiplied across a codebase it becomes noticeable.


Second, **string unions interoperate better with the platform.** Values from JSON, from URL params, from form fields are strings. A string union can be assigned directly: `const status: Status = json.status as Status`. An enum requires conversion: `Status[json.status as keyof typeof Status]`, which is awkward. The same goes for the reverse direction (serializing to JSON).


A third reason worth mentioning: const-enum-vs-enum, numeric-vs-string-enum, declaration-merging, and other TypeScript-enum peculiarities have been a constant source of confusion. String unions have one obvious behavior; enums have a dozen subtle ones. Pick the simpler tool.


The exception: when you genuinely need iteration over the values, or when you need a runtime mapping (e.g. UI labels per status), an `enum` or a `Record&#x3C;Status, string>` map is cleaner. Use the right tool, but default to string unions.


**Q4.** A junior developer asks: "Why bother with Zod when TypeScript already gives me types?" Write the one-paragraph answer.


Hint
Compile-time vs runtime; trust vs verification.


**Answer:** TypeScript types are compile-time fictions: beliefs about a value's shape that the compiler checks during build but cannot enforce at runtime. The instant a value comes from outside your code — a network response, a form submission, `localStorage`, `JSON.parse`, a database query — the compiler's beliefs are *unverified assertions*. Zod is the runtime verification: a Zod schema is both a TypeScript type (via `z.infer&#x3C;typeof schema>`) and a runtime function (`schema.parse(value)`) that throws if the actual value doesn't match the schema. So you get the same shape definition in both places, derived from one source. Without Zod (or an equivalent like Valibot, Effect Schema, ArkType), you're casting `unknown` to a type and *hoping* the cast is correct — which works until your API changes a field name, your form library starts returning slightly different shapes, or an upstream service returns malformed data. Each of those events corresponds to a real production bug somewhere. Zod's cost is one schema declaration per boundary; its payoff is converting "silent runtime corruption" into "loud, debuggable validation error."


**Q5.** Compare an ES module's static `import` with a dynamic `import()` expression. When should you use each? Give two specific cases.


Hint
Eager vs lazy, mandatory vs optional, route-split vs always-loaded.


**Answer:** Static `import` is **eager and hoisted**: the bundler/runtime loads the module when the importing module is loaded. The module's code is in the same bundle as its importer (or in a chunk that ships with it). Use it for modules you *always* need.


Dynamic `import()` is **lazy and async**: the module loads when the expression is evaluated, returning a Promise resolving to the module's exports. The bundler typically code-splits dynamic imports into separate chunks. Use it for modules you *might* need.


Two specific cases:


1. **Route-based code splitting**. Every framework's per-route bundle is internally a dynamic import of the route component. The home page doesn't ship the admin dashboard's code; the user pays for the dashboard only if they navigate there.


2. **Conditional heavy libraries**. The PDF export button at *Currents* loads a 400 KB PDF generation library only when the user clicks "Export PDF." The 95% of users who never click pay 0 KB. Without dynamic import, every page paid 400 KB for an unlikely feature.


Don't use dynamic import for everything; the indirection has a real cost (an extra network request, a coordination cost in the framework). Use static for things you definitely need; dynamic for things you might.


**Q6.** Explain the difference between "the same JavaScript runs in the browser, in Node, and on the edge" (mostly true) and "the same code runs everywhere" (mostly false). Give one API that is browser-only, one that is Node-only, and one that works everywhere.


Hint
Web Platform APIs vs Node built-ins vs DOM.


**Answer:** The language is the same: ES2022, TypeScript types, the basic syntax. The *runtime* differs. Most modern runtimes expose the Web Platform APIs (`fetch`, `URL`, `FormData`, `crypto`, `Request`, `Response`) — that's why a `fetch` call works in a browser, Node 18+, and Cloudflare Workers. But each runtime adds its own surface, and code that touches a runtime-specific API only works there.


- **Browser-only**: `document` and `window`. The DOM is the browser's stage; Node and edge runtimes have no document.
- **Node-only**: `fs.readFile` (and most of the `fs` module). Filesystem access requires a real operating system; edge runtimes (no FS) and browsers (sandboxed) cannot do it.
- **Works everywhere**: `fetch`. Available in every modern browser, Node 18+, Bun, Deno, Cloudflare Workers, Vercel Edge, and most other 2026 JS runtimes. Same API, same behavior, same `Response` object.


The 2026 senior-engineering move is to default to the Web Platform APIs in code that *might* run in multiple environments (Server Components, edge functions, isomorphic libraries), and isolate environment-specific code in clearly-marked modules (`*.server.ts`, files in a `server/` directory, etc.). Frameworks like Next.js add directives (`'use server'`, `'use client'`) to enforce the boundaries automatically. We will see this discipline emerge in Chapter 7.


### Application Problems


**Q1.** Build a typed `localStorage` wrapper that validates with Zod on read and serializes on write. The API: `const store = createStore('user', z.object({ id: z.string(), email: z.string() }));` then `store.get()` returns `User | null`, `store.set(user)` saves it. Reads that fail validation should clear the entry and return `null` instead of throwing.


Hint
`localStorage` only stores strings; Zod schemas validate `unknown`.


**Answer:**


```
import { z } from 'zod';

export function createStore&#x3C;T>(key: string, schema: z.ZodType&#x3C;T>) {
  return {
    get(): T | null {
      const raw = localStorage.getItem(key);
      if (raw === null) return null;
      try {
        const parsed: unknown = JSON.parse(raw);
        return schema.parse(parsed);
      } catch {
        localStorage.removeItem(key);
        return null;
      }
    },

    set(value: T): void {
      const validated = schema.parse(value);
      localStorage.setItem(key, JSON.stringify(validated));
    },

    clear(): void {
      localStorage.removeItem(key);
    },
  };
}
```


Usage:


```
const userStore = createStore(
  'user',
  z.object({ id: z.string(), email: z.string().email() }),
);

userStore.set({ id: '42', email: 'lena@currents.fm' });
const user = userStore.get(); // typed as { id: string; email: string } | null
```


Design notes. First, the `get()` function does *both* JSON parsing and Zod validation in a single try-catch, and on failure it clears the corrupt entry — this handles the common case where you change your schema and old entries become invalid. Second, the `set()` function also validates before writing; if you pass an invalid value, you fail loudly at the write site instead of at the next read. Third, the API is typed via the schema's inferred type, so the caller gets full IntelliSense. This wrapper is 20 lines and replaces a handful of common bugs (corrupt JSON, schema drift, accidental `null` not handled).


**Q2.** Type a discriminated-union state machine for a multi-step signup form.


The states are: `idle` (initial), `submitting` (after user clicks submit), `success` (with `userId: string`), and `error` (with `message: string`). Write a `type FormState` and a `reducer` function that transitions states based on actions `submit`, `success`, `failure`, `reset`. Demonstrate that TypeScript narrows the state inside the handlers.


Hint
The tag field is your friend; switch-on-tag drives narrowing.


**Answer:**


```
type FormState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; userId: string }
  | { status: 'error'; message: string };

type FormAction =
  | { type: 'submit' }
  | { type: 'success'; userId: string }
  | { type: 'failure'; message: string }
  | { type: 'reset' };

function reducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'submit':
      if (state.status === 'idle' || state.status === 'error') {
        return { status: 'submitting' };
      }
      return state; // ignore submit in other states

    case 'success':
      if (state.status === 'submitting') {
        return { status: 'success', userId: action.userId };
      }
      return state;

    case 'failure':
      if (state.status === 'submitting') {
        return { status: 'error', message: action.message };
      }
      return state;

    case 'reset':
      return { status: 'idle' };
  }
}

function renderState(state: FormState): string {
  switch (state.status) {
    case 'idle':       return 'Please sign up.';
    case 'submitting': return 'Submitting…';
    case 'success':    return `Welcome, user ${state.userId}!`;
    case 'error':      return `Error: ${state.message}`;
  }
}
```


The discriminated union ensures three things at compile time:


1. **Exhaustiveness**: if you add a fifth state and forget to handle it in `renderState`, TypeScript flags the missing case (assuming strict mode and `noFallthroughCasesInSwitch`).
2. **Narrowing**: inside the `case 'success':` arm of `renderState`, TypeScript knows `state.userId` exists. You cannot accidentally access `state.message` on a `success` state.
3. **Action-state correspondence**: the reducer's `if (state.status === 'submitting')` narrows `state` correctly so subsequent code can be specific.


This pattern is the foundation for every typed state machine, every reducer, every typed event handler in 2026 web code. The total annotation cost is the four state shapes and four action shapes; the bug-prevention payoff is *every* impossible state being unrepresentable. React 19's `useActionState` (Chapter 6) returns exactly this kind of typed state.


**Q3.** AI sub-question. An LLM generated the following fetch helper. Identify three TypeScript-related issues and rewrite.


```
export async function api(path: string, options?: any): Promise&#x3C;any> {
  const res = await fetch(path, options);
  return await res.json();
}

const user = await api('/api/users/42') as { id: string; email: string };
console.log(user.email);
```


Hint
`any` × 2, `as` × 1, missing validation.


**Answer:** Three issues:


1. `Promise&#x3C;any>`: the return type opts out of type checking entirely. Anything downstream gets `any` and can lie.
2. `options?: any`: the second parameter is `any`; pass garbage and the compiler is fine with it. Should be `RequestInit | undefined`.
3. `as { id: string; email: string }`: an unchecked cast. If the server returns `{ id: 42, name: 'Alice' }`, the code happily proceeds with `user.email === undefined` and you debug a NaN somewhere downstream three minutes later.


The 2026 rewrite:


```
import { z } from 'zod';

export async function api&#x3C;T>(
  path: string,
  schema: z.ZodType&#x3C;T>,
  options?: RequestInit,
): Promise&#x3C;T> {
  const res = await fetch(path, options);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} on ${path}`);
  }
  const json: unknown = await res.json();
  return schema.parse(json);
}

const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
});

const user = await api('/api/users/42', UserSchema);
console.log(user.email); // user is fully typed, runtime-validated
```


Four improvements:


1. **Generic over `T`**: the return type follows the schema, so the caller gets a fully typed response.
2. **Typed `options: RequestInit | undefined`**: the second parameter accepts only valid `fetch` options.
3. **`json: unknown` at the boundary**: the parsed JSON is untyped until the schema validates it.
4. **`schema.parse(json)`**: runtime validation. If the server returns a different shape, the function throws a `ZodError` with details, instead of silently passing bad data downstream.


The line count went from 3 to about 12 — and the trust gained is enormous. This is the wrapper Lena puts in every app at *Currents*; the LLM-generated version is what she finds in every fresh code review. The pattern is so common in 2026 AI-generated code that Lie-2 / Lie-3 / Lie-4 all collide here: bad data fetching pattern, no validation, opaque types. Recognize the smell; rewrite it the same way every time.


### Think Deeper


**Q1.** Defend (a) "TypeScript strict mode should be enabled on every new project"; (b) "TypeScript strict mode is overkill for small projects and slows MVP work"; (c) "Strict mode should be enabled, but adoption can be incremental — start with `noImplicitAny` and add the rest over time." Use 2026 evidence.


**Discussion:**


(a) Strict-from-day-one: every project that survives grows. The annotations you skip on day one become bugs you debug on day 300. Modern editors (Cursor, VS Code) infer most types automatically, so the up-front annotation cost is tiny. The cost of *retrofitting* strict mode onto a year-old non-strict codebase is enormous — every existing `any` becomes a chore. Better to pay the small daily tax than the large one-time refactor. Anecdotally, every senior engineer who's done both prefers the daily-tax version.


(b) The MVP-pragmatist's view: prototypes don't need types. You're throwing the code away in three weeks anyway. Strict mode catches bugs you don't have in code that won't ship. The cognitive overhead of fighting the compiler at 11 p.m. on a Saturday is real; for a one-week throwaway demo, it's not worth it. Pure JavaScript or TypeScript with `// @ts-nocheck` is fine for MVPs.


(c) The incremental view: strict mode is a set of independent flags. Turning them on one by one (`noImplicitAny` first, then `strictNullChecks`, then `strictFunctionTypes`, then `noUncheckedIndexedAccess`) is a phased migration that lets the team learn each flag without the all-at-once shock. Many teams adopt strict mode this way over a quarter, and the gradual approach has less drama than the cold-turkey version.


The honest 2026 answer leans toward (a) for new projects and (c) for retrofits. Position (b) holds only for genuine throwaways — and "throwaway" is a category that grows alarmingly fast. A surprising number of "MVP" demos become production systems; choosing strict at day zero costs almost nothing and prevents the painful retrofit later. The empirical evidence from 2024–2026 strongly supports the daily-tax model: large successful codebases (Linear, Vercel, Cal.com) all use strict from day one.


The senior judgment: default to strict; allow `@ts-nocheck` on truly experimental files (named `*.experimental.ts`, perhaps) so the experiment can move fast; never `@ts-nocheck` shipped code. The default tilts the team toward strictness; the escape valve handles edge cases.


**Q2.** Defend (a) "Zod-style schema validation is overengineering — TypeScript types are sufficient"; (b) "Zod is the floor — every network and storage boundary needs runtime validation"; (c) "Zod's value scales with team size; for solo work it's overkill, for large teams it's essential." Anchor in 2026 production failure modes.


**Discussion:**


(a) The "types are sufficient" case: in many apps, especially with tRPC or similar end-to-end type inference, the same types flow from server to client. If both ends use the same type definition, the type *is* the contract. Adding a second runtime validation layer is paranoia. Many small apps run without Zod and ship fine; the bugs Zod would have caught are caught by other means (integration tests, manual QA).


(b) The "Zod is the floor" case: types are compile-time only; at runtime, the value can be anything. Every "anything" is a possible production bug. Network responses change shape during an API version migration; localStorage entries persist across deploys with old schemas; user input takes shapes you didn't anticipate. In 2024–2026 production post-mortems, "JSON shape didn't match the type we cast it as" is among the top categories of frontend bugs. Zod catches them where they occur (at the boundary), with a debuggable error, rather than three function calls later as a `Cannot read 'foo' of undefined`.


(c) The scaling view: a solo developer who controls both ends of the network may genuinely have all the type knowledge in their head; the boundary check is redundant. A team of 20 engineers shipping concurrent changes definitely doesn't — the boundary check is the audit. Different team sizes face different failure modes, and Zod's value scales with the chance of one part of the team breaking another's assumptions.


The honest 2026 answer: (b) for any team-built or long-lived code, (c) for solo/short-lived code. Position (a) underestimates how often "types match" silently becomes "types diverged." Position (b) is correct in spirit but the absolute "every boundary" can be relaxed for internal-tool-grade code. The senior judgment: validate at every external boundary (third-party APIs, user input, browser storage) and trust types within a single application's controlled internal boundary. Zod is not paranoia; it is professional hygiene.


A nuance worth surfacing: 2026 alternatives to Zod (Valibot, Effect Schema, ArkType) have closed the runtime-perf gap; the historical "Zod is slow" objection is mostly outdated. Pick the schema library by ergonomics, not by performance alone. And if you're in a tRPC + same-repo monorepo where both sides share types directly, you may *already* have schema validation at the network boundary (tRPC uses Zod internally) — count that as your Zod.


**Q3.** AI-collaborative reality check. Hannah at Sketchpad uses TypeScript strict mode not because she loves it but because Cursor's completions are dramatically better in a typed codebase. Defend (a) "AI-assisted development makes TypeScript more valuable, not less"; (b) "AI-assisted development reduces the value of TypeScript because the AI fills in the types anyway"; (c) "AI changes the value proposition — types now serve as instructions to the AI more than as guards for humans." Use 2026 evidence.


**Discussion:**


(a) The "more valuable" case: every modern AI coding assistant uses your types as context. A function signature with `function getUser(id: string): Promise&#x3C;User | null>` gives the AI vastly more information than `function getUser(id)`. Completions inside a typed codebase are better; refactors are safer; the AI's hallucination rate is measurably lower. In 2026, "typed enough for the AI to read" is a tangible productivity multiplier — my own pairing time with Cursor and Claude Code consistently shows a noticeably higher acceptance rate on typed files than on untyped ones, and most teams I have asked report the same qualitative pattern. The argument is empirical: AI works better in TS than in JS.


(b) The "less valuable" case: if the AI is writing most of the code, the AI fills in the types whether you wrote them or not. Cursor will infer types from usage; Claude Code will add types when generating files. The human's role is to review, not to write. So the up-front type annotation work that TypeScript demands is partly offloaded — the AI writes both code and types. Whatever value TypeScript brought relative to JavaScript-with-runtime-tests is being eaten by the AI's ability to maintain JavaScript-with-types-on-the-fly. The strict-typing discipline is less necessary because the AI provides similar guardrails.


(c) The "different value" case: types are now serving two audiences. For humans, they catch bugs and aid refactoring. For AI, they serve as instructions and constraints — "the API I want generated has this shape" — that the model treats as ground truth. The first audience's value is roughly unchanged from 2022; the second is new and large. The total value of types in 2026 is higher than in 2022, but the *composition* of the value has shifted. A team in 2026 invests more in types not because the compiler caught more bugs but because the AI generated better code.


The honest 2026 answer is (a) leaning toward (c). Position (b) is wrong on the merits — AI-generated code in untyped JS is still measurably worse than AI-generated code in TS, both in bug rate and in completion quality. The empirical evidence is overwhelming. Position (c) captures the qualitative shift: types-as-prompts is a real and rising use case, distinct from types-as-guards. The senior judgment is to invest *more* in types in 2026 than you would have in 2022 — the per-hour return on type annotation has gone up, not down, because every annotation now improves both human code review and AI-assisted code generation.


This is part of why Hannah's solo-founder workflow leans heavily on TypeScript: types are her interface to her AI tools, and her AI tools are most of her productivity. A 2026 solo dev who skips TypeScript is leaving 30–50% AI productivity on the table.


## Chapter Summary


Chapter 3 closed the foundation. JavaScript with TypeScript is the runtime language of 2026 web development — strict mode by default, schema validation at boundaries, ES modules everywhere, and a runtime story that spans browser, Node, and edge through the Web Platform APIs. The chapter walked through the parts of the type system you actually use (primitives, interfaces, unions, generics, utility types, narrowing), the boundary discipline (Zod as the runtime-checker, `unknown` instead of `any`, validate at every external surface), the module system (static and dynamic imports, import maps, code splitting), and the multi-runtime reality (the same `fetch` works in five runtimes; the same `process.env` doesn't).


Looking back across Chapters 1–3: you now know the wire (HTTP), the document (semantic HTML and modern CSS), and the runtime language (TypeScript and ESM). These three layers are the platform. Every framework chapter that follows assumes them. Looking forward: Chapter 4 introduces React — finally — and the question shifts from "what is the platform?" to "what abstraction goes on top?" Then Chapters 5–8 take you through the component model, hooks, the React Compiler, and React Server Components — the 2026 React stack in full. Every code sample from Chapter 4 onward is TypeScript by default; every component review for the rest of the book uses the patterns you just learned (boundary validation, discriminated unions, narrowing, generics).


Lie-2 (Old data-fetching patterns) and Lie-4 (Hard-to-test components) appeared in passing in this chapter — both linked to the LLM tendency to write code in older idioms. The fetch-wrapper rewrite in Application Q3 is the canonical small example of all three lies converging in one snippet. Chapter 28 will codify the review discipline; the muscle memory starts here, with the recognition that AI-generated code in 2026 still defaults to 2020 patterns, and a senior engineer's job is to update on review.

© Socratopia — socratopia.app← PreviousHTML and CSS in 2026Next →Why React Won (and What That Costs)•*Keep that fetch-wrapper rewrite warm — before Chapter 4 swings into React, want to run it against a real piece of your own code and see whether Lie-2 is quietly hiding there too?

Download FreeSocratopia · No reading required · No language barrier