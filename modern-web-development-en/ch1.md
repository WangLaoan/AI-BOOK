# Chapter 1: HTTP, Browsers, and the Modern Web Platform


Three engineers wake up on a Monday morning in spring 2026.


Lena Petrović opens her laptop at *Currents*, a real-time podcast-and-newsletter platform. Her ticket says "Lighthouse score is 95 but real users in São Paulo say the home page feels slow." She opens Chrome DevTools.


Diego Morales opens his laptop at *Loom*, a real-time collaborative whiteboard. His ticket says "WebSocket reconnection storm at 9:02 a.m. UTC when our customers in Frankfurt come online." He opens his terminal.


Hannah Kim opens her laptop at *Sketchpad*, a one-person company that ships pitch-deck templates with AI-generated UI. Her ticket says "Stripe webhook didn't process last night's payment." She opens Vercel logs.


Three very different stacks. Three very different days. But every one of those problems is a problem about HTTP: what a browser asked, what a server answered, and where the bytes went on the wire. This book starts at the wire because every chapter that follows is a chapter built on top of HTTP. If you cannot think in HTTP, you cannot debug Web Vitals, you cannot reason about RSC streaming, you cannot diagnose the WebSocket storm, and you cannot read the Vercel log.


So let us begin where the web begins: with a request, a response, and a browser that knows what to do with them.


## 1.1 The Request/Response Cycle, 2026 Edition


If you have written any web code at all, you have seen the request/response cycle described as a handshake: client asks, server answers, done. That description was already lossy in 2010 and is comically wrong in 2026. A modern HTTP exchange between a browser and a Next.js app on Vercel typically looks like this, in real wall-clock time:


```
T=0ms     User types "currents.fm" and presses Enter.
T=4ms     Browser checks its HSTS list; rewrites http://currents.fm → https://currents.fm.
T=8ms     Browser asks the OS resolver for the IP; resolver has a fresh A record cached.
T=12ms    Browser opens a TCP socket to 76.76.21.21:443.
T=28ms    TLS 1.3 handshake completes (0-RTT for resumed sessions; 1-RTT for first contact).
T=29ms    Browser sends HTTP/2 HEADERS frame with :method GET, :path /, :authority currents.fm.
T=110ms   Edge server (Vercel) responds with status 200; HEADERS frame; DATA frames begin streaming.
T=112ms   First chunk of HTML arrives — enough &#x3C;head> for the parser to start.
T=115ms   Parser sees &#x3C;link rel="preconnect"> for fonts; opens a parallel TLS connection.
T=120ms   Parser sees &#x3C;link rel="stylesheet">; requests the CSS over the same HTTP/2 connection.
T=180ms   CSS finishes; render tree builds; first paint at 220ms.
T=240ms   &#x3C;script type="module"> at the bottom starts evaluating.
T=320ms   React hydration completes; the page is interactive.
T=400ms   Suspense boundary 1 resolves; second HTML chunk streams in.
T=580ms   Suspense boundary 2 resolves; final chunk; page complete.
```


Notice three things in that trace. First, the cycle is not a single round-trip; it is dozens of staged events the browser interleaves on your behalf. Second, the page becomes interactive *before* the response finishes streaming; the body is delivered in chunks, and Suspense boundaries fill in progressively. Third, the wire protocol is HTTP/2 (sometimes HTTP/3), not HTTP/1.1, and the difference matters: HEADERS and DATA travel as binary frames multiplexed over a single connection, which is why a 2026 home page can request thirty resources without paying thirty TCP handshakes.


So when a user says "the page feels slow," the right question is never "is the server slow?" The right question is: *where in this 580-millisecond chain did time get spent, and which spend is the user actually perceiving?*


### Definition: HTTP Request


An HTTP request is a structured message that a client sends to a server identifying what the client wants. It consists of a **method** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`), a **target** (a URL path), a **version** (`HTTP/1.1`, `HTTP/2`, `HTTP/3`; note that in HTTP/2 and HTTP/3 the "version" is implicit at the transport layer), a set of **headers** (key-value metadata), and an optional **body** (payload bytes for methods that carry one).


In plain language, this means a request is a list of stated wishes: *which verb I am performing, on which resource, with what extra information attached, and possibly with some data I am uploading.*


### Definition: HTTP Response


An HTTP response is the server's reply to one request. It consists of a **status code** (a three-digit number whose first digit broadly classifies the reply: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error), a set of **response headers**, and a **body** (the payload).


In plain language, this means a response is the server saying: *here is whether your wish succeeded, here is information about my answer, and here is the answer itself if I have one.*


### A worked request


Open a terminal and type this:


```
curl -v https://example.com/ -o /dev/null
```


You will see something like:


```
> GET / HTTP/2
> Host: example.com
> User-Agent: curl/8.7.1
> Accept: */*
>
&#x3C; HTTP/2 200
&#x3C; content-type: text/html; charset=UTF-8
&#x3C; etag: "84238dfc8092e5d9c0dac8ef93371a07:1736799080.121"
&#x3C; last-modified: Mon, 13 Jan 2025 20:11:20 GMT
&#x3C; cache-control: max-age=600
&#x3C; date: Mon, 13 May 2026 09:00:00 GMT
&#x3C; content-length: 1256
```


That is the entire conversation, on the wire. The `>` lines are what curl sent; the `&#x3C;` lines are what the server returned. Notice the lowercase header names: HTTP/2 *requires* lowercase header field names (per RFC 7540 §8.1.2); HTTP/1.1 was case-insensitive but conventionally Title-Case. Notice the `etag` and `last-modified`; these enable conditional requests, which is how a 200 response can become a "304 Not Modified" on the next visit. Notice the `cache-control: max-age=600`: for ten minutes, the browser may skip the server entirely.


### Status codes you must know cold


For 2026 web development, the following status codes earn permanent residency in your head:


- **200 OK**: the request succeeded; the body is the resource.
- **201 Created**: a `POST` or `PUT` created a new resource; the `Location` header points to it.
- **204 No Content**: the request succeeded but there is no body (common for `DELETE`).
- **301 Moved Permanently**: the resource has moved; caches should update.
- **302 Found** / **303 See Other** / **307 Temporary Redirect** / **308 Permanent Redirect**: varying flavors of "look elsewhere." The differences matter for HTTP method preservation: 307 and 308 preserve the method (a `POST` becomes a `POST` at the new location); 302 and 303 historically did not.
- **304 Not Modified**: used with conditional requests; the cached copy is still good.
- **400 Bad Request**: the request is malformed; the client should not retry without fixing it.
- **401 Unauthorized**: the client must authenticate first.
- **403 Forbidden**: the client authenticated but is not allowed.
- **404 Not Found**: the resource does not exist (or the server pretends it doesn't, often to hide existence from unauthorized clients).
- **409 Conflict**: the request collides with the current state (e.g. concurrent edit).
- **422 Unprocessable Content**: syntactically valid but semantically wrong (commonly used by form-validation libraries).
- **429 Too Many Requests**: rate limit hit; usually paired with a `Retry-After` header.
- **500 Internal Server Error**: the server's fault, no narrower diagnosis offered.
- **502 Bad Gateway**: a proxy upstream failed.
- **503 Service Unavailable**: the server is overloaded or in maintenance.
- **504 Gateway Timeout**: a proxy waited too long for an upstream server.


### Common Misconception


A common mistake is to treat **401 Unauthorized** and **403 Forbidden** as synonyms. They are not. 401 means "I don't know who you are; log in." 403 means "I know who you are, and you're not allowed." Mixing them up confuses users, breaks retry logic in clients (a 401 should trigger a login flow; a 403 should not), and complicates security review. When in doubt: if a fresh login could plausibly fix the situation, the answer is 401; if not, the answer is 403.


A second common mistake is to think **POST** is "for creating" and **PUT** is "for updating." The actual distinction is **idempotency**: a `PUT /users/42` with the same body should produce the same state every time, no matter how often you repeat it; a `POST /users` with the same body should create a new user every time. Retrying a failed `PUT` is safe; retrying a failed `POST` may produce duplicates. Worth carrying with you forever.


## 1.2 What HTTP/2 and HTTP/3 Changed


For a decade, "how the web works" was dominated by HTTP/1.1's head-of-line blocking. To fetch six images in parallel, browsers opened six TCP connections per origin. Pages stuffed sprites and CSS shards to dodge the connection limit. Every senior frontend engineer in the early 2010s had memorized the trick of sharding image URLs across `img1.example.com`, `img2.example.com`, etc.


That world is gone. HTTP/2 (RFC 7540, finalized 2015) and HTTP/3 (RFC 9114, finalized 2022) changed the runtime so deeply that the tricks of 2014 are now anti-patterns.


### HTTP/2 in one paragraph


HTTP/2 keeps the semantics of HTTP/1.1 (same methods, same status codes, same headers) but replaces the textual wire protocol with a binary frame protocol multiplexed over a single TCP connection. Each request becomes a *stream*; streams interleave on the wire; both endpoints can push frames at any time. The browser uses one TCP connection per origin instead of six, and you can request thirty resources without paying for thirty handshakes. Header compression (HPACK) shrinks repetitive header sets by 80% or more on a long page.


### What about HTTP/2 server push?


You will sometimes read that "HTTP/2 lets the server push resources before the client asks." This was the original pitch. **In practice it died.** Chrome removed support for server push in 2022; the feature did not deliver on its promise. Modern alternatives (`103 Early Hints`, `&#x3C;link rel="preload">`, `&#x3C;link rel="modulepreload">`) handle the same use cases more cleanly. If a tutorial from 2017 tells you to use HTTP/2 push, ignore it.


### HTTP/3 in one paragraph


HTTP/3 keeps the semantics of HTTP/2 (streams, multiplexing, header compression) but replaces TCP underneath with QUIC, a transport that runs over UDP. The motivation is real: TCP's head-of-line blocking (one lost packet stalls all streams on that connection) doesn't disappear in HTTP/2; QUIC eliminates it because each stream is independently flow-controlled at the transport level. HTTP/3 also includes connection migration (your laptop hops from Wi-Fi to LTE and the connection survives) and a faster handshake (1-RTT or 0-RTT with session resumption).


In 2026, every major CDN (Cloudflare, Fastly, Vercel's edge) speaks HTTP/3 by default to compatible clients. Chrome, Firefox, Safari, and Edge all negotiate HTTP/3 transparently if the server offers `alt-svc`. You will not write HTTP/3 code; you will only notice that connections to mobile users get faster.


### A practical mental model


When you are building a Next.js app in 2026, the operational reality is:


1. Every connection from a modern browser to your origin is **one** multiplexed HTTP/2 or HTTP/3 stream-pool, not many.
2. Bundling CSS into one giant file is no longer a performance win; it can be a loss, because you cannot stream a single 300 KB CSS bundle the way you could stream four 75 KB bundles in parallel.
3. **Domain sharding is an anti-pattern.** Don't do it. Putting your images on `cdn.example.com` is fine if you have other reasons; but splitting them across `img1.`, `img2.`, `img3.` will *hurt* performance because each shard pays its own connection cost.
4. The browser's "six connections per origin" limit no longer applies; it was an HTTP/1.1 rule.


## 1.3 What Lives in a Browser


A browser is not a passive viewer of HTML. It is a multi-process, multi-threaded operating system specialized for one job: turn network bytes into a running interactive document. Understanding its internals will pay off every time you debug performance or behavior.


### Definition: Rendering Pipeline


The browser's rendering pipeline is the staged process by which network bytes become a painted, interactive page. The canonical stages, in order, are: **parse** (HTML and CSS into trees), **style** (compute every element's styles), **layout** (compute every element's position and size), **paint** (turn computed boxes into draw commands), and **composite** (assemble layers into the final frame on the GPU).


In plain language, this means the browser breaks the work of "show a page" into a strict sequence of stages, and any stage can be re-entered when something changes. A click that toggles a class can trigger only style + paint + composite (cheap), or it can trigger layout + paint + composite (expensive). Knowing which is the difference between a 60 fps app and a 24 fps stutter.


### The processes inside Chrome


In modern Chrome (Firefox and Safari are structurally similar), the browser runs as multiple OS processes:


1. **Browser process**: the parent. Owns the UI chrome, the address bar, the bookmark store. Coordinates everything.
2. **Renderer process**: *per site*. One process renders all tabs from `currents.fm`; another renders all tabs from `news.ycombinator.com`. This is site isolation, and it is your primary defense against Spectre-class attacks.
3. **GPU process**: one process talks to the GPU on behalf of all renderers.
4. **Network process**: one process handles all network I/O for all renderers.
5. **Utility processes**: short-lived helpers for audio, video decoding, storage, etc.


When you write `fetch()` in JavaScript, the renderer process serializes the request and ships it to the network process. The network process opens the socket, manages the TLS handshake, sends the bytes, receives the response, and ships the body back to the renderer. Your JavaScript never touches a socket directly. This separation is why you can't make raw TCP connections from a web page — the browser deliberately doesn't expose that ability.


### Threads inside a renderer


Inside a renderer process, the work splits across threads:


1. **Main thread**: runs JavaScript, parses HTML/CSS, computes layout, fires events. *All your application logic runs here.* It is single-threaded, and when it is busy, the page is unresponsive.
2. **Compositor thread**: assembles already-painted layers into frames. This is why CSS transforms and opacity changes can stay smooth even when the main thread is jammed: they can run entirely on the compositor.
3. **Raster threads**: turn paint commands into pixels. Several of them, in parallel.
4. **Worker threads**: Web Workers, Service Workers. JavaScript that you explicitly off-loaded from the main thread.


The most important number in browser performance is **how long the main thread is blocked.** A "long task" (anything over 50 ms blocking the main thread) is the unit in which INP (Interaction to Next Paint) is degraded. The first weapon against long tasks is *less JavaScript*; the second is *break it up*; the third is *move it to a worker.*


### The event loop


JavaScript in a browser runs in an **event loop**. The loop's pseudocode looks roughly like this:


```
while (true) {
  task = next_task_from_queue();
  execute(task);
  while (microtask_queue.not_empty()) {
    microtask = microtask_queue.dequeue();
    execute(microtask);
  }
  if (should_render_frame()) {
    render_frame();
  }
}
```


A **task** is the unit of synchronous work the loop runs at once: a `setTimeout` callback, an event handler, a script tag's evaluation. A **microtask** is a smaller unit that runs *immediately after the current task* but before the next render: a Promise resolution, a `queueMicrotask()` call, the body of an `async` function after `await`.


This is why this code prints `1, 4, 3, 2`:


```
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
```


`1` and `4` are synchronous; they print first. `3` is a microtask queued during the current task; it does *not* interleave with the synchronous code — it runs after the entire current task completes (after `4` prints) but *before* the next task and before the next render. `2` is queued as a new task (via `setTimeout`); it runs last.


This matters in practice when you are diagnosing "my Promise resolved but my UI didn't update." A microtask runs before the browser yields to render, so it cannot defer work past a paint. If you want to defer something to the next frame, `requestAnimationFrame` schedules the callback for the next frame *before* the browser's style/layout/paint step; `setTimeout(..., 0)` queues a task for the next event-loop iteration (which the browser may, but is not guaranteed to, run after a paint). `Promise.resolve().then(...)` does neither — it just runs at the end of the current task.


### Storage tiers


The browser exposes several storage tiers, each with different scope, capacity, persistence, and API ergonomics:


1. **Cookies**: small (4 KB), sent with every same-origin request automatically. Used historically for session IDs. In 2026, prefer signed JWT or session cookies set with `Secure`, `HttpOnly`, and `SameSite=Lax`.
2. **localStorage / sessionStorage**: synchronous, string-only, per-origin, ~5 MB. Synchronous access blocks the main thread, so use sparingly for large payloads.
3. **IndexedDB**: asynchronous, structured-clone, per-origin, gigabytes. The right home for offline data caches, large blobs, or anything bigger than 100 KB.
4. **Cache Storage** (`caches`): the API the Service Worker uses to cache network responses. Persistent, per-origin, gigabytes.
5. **Origin Private File System** (OPFS): a per-origin sandboxed file system. Newer API; great for SQLite-in-the-browser and similar.


The first rule of browser storage is: *think about whether the data is yours to keep.* Every modern browser has eviction policies, and on iOS Safari, all origin storage can be wiped after seven days of inactivity. Treat the browser as a cache, not a database.


## 1.4 The Modern Web Platform APIs


A useful framing for 2026: the Web Platform is the set of APIs every modern browser exposes by default, no library required. A senior web engineer reaches for the platform before reaching for an npm package. The platform in 2026 is substantially richer than it was in 2018.


### Definition: Fetch API


The Fetch API is the modern, Promise-based HTTP client built into every browser. It accepts a URL (or a `Request` object) and an options bag (method, headers, body, credentials, cache hints), and returns a Promise resolving to a `Response` object.


In plain language, this means `fetch()` is the function you use to make HTTP requests from JavaScript, and it is built into the browser — you do not need axios, ky, got, or anything else for the basics.


A complete `fetch` example with proper error handling:


```
type User = { id: string; email: string };

async function getUser(id: string): Promise&#x3C;User> {
  const res = await fetch(`/api/users/${id}`, {
    method: 'GET',
    headers: { 'accept': 'application/json' },
    credentials: 'same-origin',
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) {
    throw new Error(`getUser failed: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise&#x3C;User>;
}
```


Notice four things here. First, the URL is a relative path; the browser fills in the origin. Second, `credentials: 'same-origin'` is the safe default — cookies are sent only on same-origin requests. Third, `AbortSignal.timeout(5000)` is the modern way to time out a request without a `setTimeout` race. Fourth, `res.ok` is the boolean for "status 200–299"; we throw on non-OK responses so the caller's `try/catch` can handle them uniformly.


### Worked example: typed fetch wrapper


In production, you will not call raw `fetch` everywhere. You will wrap it. Here is the wrapper pattern Lena uses at *Currents*:


```
import { z } from 'zod';

type FetchOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record&#x3C;string, string>;
  signal?: AbortSignal;
};

class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: string,
  ) {
    super(`HTTP ${status}: ${body.slice(0, 200)}`);
  }
}

export async function api&#x3C;T>(
  path: string,
  schema: z.ZodType&#x3C;T>,
  options: FetchOptions = {},
): Promise&#x3C;T> {
  const { method = 'GET', body, headers = {}, signal } = options;
  const res = await fetch(path, {
    method,
    headers: {
      'accept': 'application/json',
      ...(body ? { 'content-type': 'application/json' } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'same-origin',
    signal: AbortSignal.any([signal, AbortSignal.timeout(8000)].filter((s): s is AbortSignal => s !== undefined)),
  });

  if (!res.ok) {
    throw new HttpError(res.status, await res.text());
  }

  const json: unknown = await res.json();
  return schema.parse(json);
}
```


The Zod schema (more on Zod in Ch 3) does the runtime validation. The type parameter `T` flows from the schema, so callers get a fully typed response with no `any` and no manual cast. Compare with naked `fetch`:


```
const userSchema = z.object({ id: z.string(), email: z.string().email() });
const user = await api('/api/users/42', userSchema);
// user is { id: string; email: string }, validated at the boundary.
```


This pattern — *validate at the boundary, trust types inside* — is the single most important code-organization habit in a 2026 TypeScript app. Every value crossing the network or coming back from a database becomes a candidate for schema validation.


### Definition: FormData


`FormData` is a built-in browser class representing a key-value collection of form fields, suitable for sending as a request body. It works with both URL-encoded forms (`application/x-www-form-urlencoded`) and multipart forms (`multipart/form-data`, which is the only encoding that can carry file uploads).


In plain language, this means `FormData` is the bridge between an HTML `&#x3C;form>` element and a network request — you can construct one from a `&#x3C;form>` element directly, mutate it, and send it.


```
const form = document.querySelector('form#signup') as HTMLFormElement;
const data = new FormData(form);
data.append('utm_source', 'newsletter');

await fetch('/api/signup', { method: 'POST', body: data });
```


Note that we do **not** set `Content-Type` ourselves. When `fetch` sees a `FormData` body, it sets `multipart/form-data; boundary=...` automatically with the correct boundary value. If you set it manually you will get the boundary wrong and the server will reject the body.


In 2026, FormData is also the format React Server Actions receive — `formData.get('email')` is how you read a field on the server. We will return to this in Chapter 14 and Chapter 18.


### Definition: URL


The `URL` class is a built-in parser and builder for absolute and relative URLs, with named accessors for protocol, host, port, pathname, search params, and hash. The companion `URLSearchParams` class handles the query string with proper percent-encoding.


```
const u = new URL('/api/search?q=react', 'https://currents.fm');
u.searchParams.set('limit', '20');
u.searchParams.set('q', 'react server components');
console.log(u.toString());
// → https://currents.fm/api/search?q=react+server+components&#x26;limit=20
```


Use these classes instead of string concatenation. Concatenating query strings by hand is one of the highest-frequency bugs in web code: spaces, ampersands, plus signs, and Unicode all have specific encoding rules. `URLSearchParams` gets every case right.


### Definition: Web Crypto


The Web Crypto API (`window.crypto.subtle`) is the browser-native cryptography library. It exposes hash functions, HMAC, AES, RSA, ECDSA, key derivation, and random-number generation.


The "subtle" name was deliberate: cryptography is subtle, and the API forces you to think about what you are doing. The most common production uses are:


```
// Hash a string (e.g. for ETag or cache key)
async function sha256(text: string): Promise&#x3C;string> {
  const buf = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(digest))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Generate a cryptographically random ID (preferred over Math.random)
const id = crypto.randomUUID();
```


Web Crypto runs in both browsers and most server JS runtimes (Node 19+, Bun, Deno, Cloudflare Workers), so the same hash function works on both sides of an RSC boundary.


## 1.5 The DevTools Waterfall — Reading the Truth


Lena's Monday-morning ticket says "Lighthouse is 95 but São Paulo is slow." Time to teach her tool of choice: the DevTools Network panel waterfall.


A waterfall is a horizontal-bar chart of every network request your page made, lined up by start time. Each bar is divided into segments — DNS, TCP, TLS, Wait (TTFB), Receive — and the segment widths tell you exactly which phase of the request consumed time.


### Reading the segments


The five bar segments in the Chrome DevTools waterfall (with the colors as of Chrome 130) are:


1. **Stalled / Queueing** (gray): time the request spent in the browser's queue before it was issued. A long gray here usually means you saturated the connection limit (now a non-issue under HTTP/2) or the main thread was too busy to start the request.
2. **DNS Lookup** (teal): time to resolve the domain to an IP. Long DNS is usually a missing `&#x3C;link rel="dns-prefetch">` or an uncached resolver.
3. **Initial Connection / TLS** (orange): TCP handshake + TLS handshake. Long here, on a new origin, means you can save round trips with `&#x3C;link rel="preconnect">`.
4. **Waiting (TTFB)** (green): time between request sent and first byte of response received. This is the *server's processing time* plus the latency to the user. A long TTFB on a static asset means your CDN cache missed; a long TTFB on an HTML response usually means your origin server is slow or far away.
5. **Content Download** (blue): time to receive the response body. Big files have long blue bars; the right fix is to make the file smaller or move it closer.


### Worked example: diagnosing the São Paulo slowness


Lena opens *currents.fm* from a local browser, runs Lighthouse — 95. She opens DevTools, switches to "Network" panel, and uses the throttling dropdown to pick "Slow 4G" plus a *latency override* of 250 ms (São Paulo to Vercel's `iad1` edge is roughly 200 ms RTT; she rounds up). She reloads.


The waterfall shows:


```
1. GET /                          [████ DNS 30ms ][██ TLS 110ms ][████ TTFB 300ms ][█ Body 50ms]
2. GET /_next/static/css/app.css  [█ Wait queue 200ms ][████ TTFB 280ms ][█ Body 40ms]
3. GET /_next/static/chunks/page.js
                                   [█ Wait queue 200ms ][████ TTFB 290ms ][█ Body 60ms]
4. GET /_next/image?url=hero.jpg  [█████████ Wait queue 350ms ][████ TTFB 300ms ][███ Body 800ms]
5. GET /api/episodes              [██████████████ Wait queue 700ms ][████ TTFB 350ms ][█ Body 50ms]
```


*(Bar widths above are not to scale — read the millisecond labels, not the block lengths. In a real DevTools waterfall, the bars are pixel-accurate.)*


Three observations leap out. First, every TTFB is around 300 ms — that's the round-trip cost of São Paulo → Virginia. The static assets should not be paying that. Lena's CDN is misconfigured; the assets are coming from origin, not from a São Paulo edge. *Action: verify that the CDN's edge POPs include São Paulo.*


Second, the hero image is requested late and downloads slowly. Its byte size is fine, but it is being optimized through `/_next/image?url=...`, which is generating it on the fly at the edge. *Action: serve it as a static AVIF with `priority` so it lands in the initial preload set.*


Third, `/api/episodes` is being requested from the client and is blocking time-to-interactive. This is the Lie-2 anti-pattern: useEffect-driven data fetching when a Server Component could have fetched at build/render time. *Action: move `/api/episodes` into a Server Component fetch, eliminating the round trip entirely.*


That's how a DevTools waterfall produces an action list. The Lighthouse score is the headline; the waterfall is the truth.


### Common Misconception


A common misconception is that the Lighthouse score and the real-user experience are the same thing. They are not. Lighthouse runs on a simulated 4G network from a fixed location with a known device profile; real users span thousands of network conditions and devices. The score is a *floor* — if Lighthouse hates your page, real users will hate it more — but a 95 score in a lab can correspond to a 4-second LCP in São Paulo. The truth lives in the field-data tools: the `web-vitals` library (Chapter 24), Vercel Analytics RUM, PostHog, or whatever you have wired up to Real User Monitoring. Always trust field data over synthetic.


## 1.6 Caching — The First Tool


Caching is the single most powerful tool in web performance. It is also the one most often misapplied: people add a `cache-control` header without thinking through invalidation, and end up with users seeing stale HTML for days.


The caching model in HTTP has five participants, in order from the client to the server:


1. **Browser memory cache**: in-process, in-RAM, lives until the tab closes.
2. **Browser disk cache**: survives tab close, lives until the browser evicts it.
3. **Service Worker cache**: application-controlled, lives until the SW evicts it.
4. **CDN edge cache** (Cloudflare, Fastly, Vercel's edge): closer to the user than origin.
5. **Origin server cache**: Redis, Varnish, or the framework's data cache.


A request walks down this chain and stops at the first cache that has a fresh copy. Most of your job is to set the right `cache-control` header so that each tier knows what to keep and for how long.


### The vocabulary


`Cache-Control` is the header. Its directives include:


- **`public`**: the response may be cached by any cache, including shared CDN caches.
- **`private`**: the response may be cached only by the user's browser, never by a shared cache.
- **`max-age=&#x3C;seconds>`**: the response is fresh for this many seconds; after that it is stale.
- **`s-maxage=&#x3C;seconds>`**: same, but applies only to shared caches (CDNs). Lets you say "browser keeps for 60 s, CDN keeps for 3600 s."
- **`stale-while-revalidate=&#x3C;seconds>`**: after the freshness window, the cache may serve a stale copy *while* fetching a fresh one in the background. This is the secret weapon of SWR-style apps.
- **`must-revalidate`**: caches must check the origin before serving past the freshness window.
- **`no-cache`**: caches may store the response but must revalidate before serving (note: this does *not* mean "don't cache"; the directive name is famously misleading).
- **`no-store`**: caches must not store the response at all. Use for genuinely sensitive content.
- **`immutable`**: the response will never change at this URL; the browser may skip revalidation entirely.


### The hashed-asset pattern


The 2026 default for serving JavaScript and CSS bundles is **immutable, content-hashed URLs**. Next.js, Vite, Remix, and Astro all do this automatically: your bundle is built and served at `/_next/static/chunks/page-a8f3c1.js` where the `a8f3c1` part is a hash of the file's contents. Because the URL changes when the content changes, the browser can cache the file forever:


```
cache-control: public, max-age=31536000, immutable
```


That's one year. Combined with the hash-on-content URL, this means: any user who already downloaded this file *never* re-downloads it as long as the content is unchanged. Combined with the CDN edge, this means: 99% of asset requests never reach origin.


You should adopt the same pattern for any image, font, or static asset you serve. *Mutable URLs are caching kryptonite.*


### Conditional requests — ETag and Last-Modified


For resources that have to live at a stable URL — your `/api/episodes` endpoint, say — caching gets subtler. You want the browser to *check* whether the resource changed, without paying for the body if it didn't.


The mechanism is conditional requests:


```
Request:  GET /api/episodes
Response: 200 OK
          etag: "v7-2026-05-12-abc123"
          cache-control: private, max-age=300
          [body 24 KB]

Request:  GET /api/episodes
          if-none-match: "v7-2026-05-12-abc123"
Response: 304 Not Modified
          etag: "v7-2026-05-12-abc123"
```


The 304 has no body. The browser uses its cached body instead. Net network cost: a single request/response header pair, maybe 1 KB. For an API endpoint that's queried hundreds of times an hour by the same user, this is a 95% bandwidth savings with one header.


`Last-Modified` works the same way with a date instead of an opaque token, and the request header is `If-Modified-Since`. Use whichever is easier to compute — ETags can be content hashes; Last-Modified is convenient when the underlying data has a natural timestamp.


## 1.7 Cookies, Origins, and the Same-Origin Policy


Every URL has an **origin** — the triple `(scheme, host, port)`. Two URLs share an origin if and only if all three components match. `https://currents.fm:443/episodes` and `https://currents.fm/library` share an origin; `https://currents.fm` and `https://api.currents.fm` do not (different hosts); `https://currents.fm` and `http://currents.fm` do not (different schemes).


### Definition: Same-Origin Policy


The Same-Origin Policy is the browser's foundational security boundary: a script running on one origin cannot, by default, read responses from a different origin. The policy is what prevents a malicious page from reading your Gmail inbox in the background; the script could *make* the request (cross-origin requests are not forbidden), but it could not *read* the response.


In plain language, this means the browser sandboxes scripts by origin: making a request is one thing; reading the answer is another, and the answer is blocked unless the other origin explicitly opts in.


### CORS in one paragraph


**CORS** — Cross-Origin Resource Sharing — is the opt-in. A server that wants to allow cross-origin reads sends an `Access-Control-Allow-Origin` header naming the origin (or `*` for "anyone"). For non-simple requests (anything beyond `GET`/`POST` with simple headers), the browser first sends a **preflight** `OPTIONS` request asking permission, and the server's response with `Access-Control-Allow-Methods` and `Access-Control-Allow-Headers` either authorizes or rejects the actual request.


A CORS misconfiguration causes more "why isn't my API working" tickets than any other single source. The diagnostic checklist:


1. The browser console shows "blocked by CORS policy" — the server did not return the right headers.
2. Open the Network panel and find the failed request; look at the *response headers* (not request).
3. If `Access-Control-Allow-Origin` is missing or doesn't match your origin → fix the server.
4. If there's a preflight `OPTIONS` request that returned non-200 → the server isn't handling preflights; route `OPTIONS` to a 204-returning handler.


### Cookies and the SameSite attribute


A cookie is a piece of state the server sets on the client, automatically sent back on subsequent requests to the same site. Every cookie has attributes:


- **`Secure`**: only sent over HTTPS. Always set.
- **`HttpOnly`**: not readable from JavaScript. Always set for session cookies (prevents XSS-based session theft).
- **`SameSite=Strict` / `Lax` / `None`**: controls when the cookie is sent on cross-site requests.

`Strict`: cookie is sent only on same-site requests. Most secure; can break inbound links from other sites that expect the user to be logged in.
- `Lax`: cookie is sent on top-level navigations but not on cross-site subrequests. The 2026 default for browsers when `SameSite` is unspecified.
- `None`: cookie is sent on every request. Requires `Secure`. Use only when you genuinely need cross-site state (e.g. third-party authentication widgets).


A safe modern session cookie looks like:


```
Set-Cookie: session=eyJhbGciOi...;
            Path=/;
            Max-Age=2592000;
            HttpOnly;
            Secure;
            SameSite=Lax
```


This is what Auth.js (Chapter 15) will set for you by default. Knowing what each attribute means is what lets you debug it when something goes wrong.


## 1.8 The Three Protagonists' Day-One Problem


Let us return to where we started: three engineers, three Monday-morning tickets, and ask: what does each of them need from this chapter?


### Lena's diagnosis


Lena's "São Paulo is slow" turned into three actions in the waterfall section: fix the CDN edge configuration, serve the hero image as a static AVIF, and move `/api/episodes` into a Server Component fetch. Notice that two of those three are *not* JavaScript optimizations. They are HTTP-layer optimizations. You will see this pattern repeatedly: most perceived performance gains live in the wire and in the cache, not in the code.


### Diego's diagnosis


Diego's "WebSocket reconnection storm" looks like a real-time problem but is actually a connection-management problem. At 9:02 a.m. UTC, hundreds of customers in Frankfurt opened their laptops simultaneously, and every client reconnected at the same instant. Diego will need to know HTTP/3 (because his Cloudflare Workers serve over QUIC), the Same-Origin Policy (because his frontend on `loom.app` opens a WebSocket to `realtime.loom.app`, and the CORS rules for `wss://` use the same machinery), and the cookie rules (because session resumption from the cached JWT cookie is what makes reconnection cheap). The chapters that follow will give him the rest: Server Components (Ch 7), TanStack Query (Ch 12), Auth.js with edge tokens (Ch 15), deployment with Workers (Ch 21).


### Hannah's diagnosis


Hannah's "Stripe webhook didn't process" is a 5xx-class problem on her ingress route. To diagnose it she will need to know what a Vercel function log looks like; that a webhook is a `POST` from Stripe's IP range to her `/api/webhook/stripe` endpoint; that webhook bodies are usually raw (not JSON-parsed) so the signature can be verified against the raw bytes; and that idempotency requires her to dedupe by Stripe's `Idempotency-Key` header. Most of her debugging tools will be HTTP-layer thinking. She will reach for v0, Cursor, and Claude Code (Ch 27) to scaffold the webhook handler, but the *thinking* — what request, what response, what's the signature, what's the retry — is hers.


### What this chapter has bought you


By the end of Chapter 1, the following should be in your head as muscle memory:


- The HTTP request/response cycle as a streamable, multi-stage process — not a single round trip.
- HTTP/2 multiplexing as the runtime: one connection per origin, many parallel streams.
- The browser as a multi-process operating system with a strict rendering pipeline.
- The event loop with its task/microtask distinction.
- The Fetch / FormData / URL / Crypto APIs as the platform.
- Reading a DevTools waterfall to find where time was spent.
- The five-tier caching chain and the syntax of `cache-control`.
- Origins, CORS, and the SameSite cookie attributes.


The rest of the book builds on this. Chapter 2 takes the HTML and CSS that HTTP delivers and shows what modern documents look like. Chapter 3 adds TypeScript, the third leg of the runtime stool. Then Part II — five chapters of React in 2026 — turns those primitives into the component model that powers your apps. You will be back at the HTTP layer many times: in Chapter 9 (Next.js caching), Chapter 22 (Core Web Vitals), Chapter 24 (observability). HTTP is the spine of the book.


Now to the exercises.


## 1.9 Exercises


### Concept Check


**Q1.** A developer says: "I added a `&#x3C;link rel="preload">` to my CSS file, so it should download faster." Why is this claim slightly off? What is `&#x3C;link rel="preload">` actually doing, and when does it help?


Hint
Think about *when* the browser discovers a resource and *what priority* it gets. Preload doesn't change download speed per se — it changes when the browser starts.


**Answer:** `&#x3C;link rel="preload">` does not make a file *download* faster; it changes when the browser *starts* downloading it and what priority the browser assigns. Without preload, the browser discovers a CSS file when it parses the `&#x3C;link rel="stylesheet">` tag in `&#x3C;head>`, which is already early — preload won't help much for that case. Where preload matters is for resources the browser would otherwise discover late: a font referenced by a CSS file (which the browser doesn't see until CSS parsing completes), an image discovered by JavaScript, a critical script loaded by another script. Preload tells the browser "I know about this resource and need it soon; start fetching it now, in parallel with everything else." Misuse (preloading everything) hurts: it inflates the critical-path competition and can actively delay the resources the browser already prioritizes correctly. The rule: preload only what the browser would otherwise discover late and what the page genuinely cannot render without.


**Q2.** Compare a 200 response with `cache-control: max-age=3600` against a 200 response with `cache-control: max-age=3600, stale-while-revalidate=86400`. A user visits the page after the page is two hours old. What does each policy produce, and which is better for perceived performance?


Hint
Walk through the user's request in each case. Where does the request go? What does the user see and when?


**Answer:** Under `max-age=3600` alone: the cached copy is stale (one hour past freshness). The browser must revalidate before serving. The user pays one round trip (a conditional request that may return 304) before seeing anything. If the server is slow or far away, the user perceives that delay. Under `max-age=3600, stale-while-revalidate=86400`: the cached copy is stale, but the directive authorizes the cache to *serve the stale copy immediately* while making the revalidation request in the background. The user sees content with zero perceived delay; the cache updates silently for the next visitor. The second policy is better whenever your content can tolerate brief staleness — most pages, most assets, most read-only API responses. The first policy is appropriate when the content *must* be fresh (e.g. a logged-in user's account balance). `stale-while-revalidate` is the simplest single performance lever in HTTP caching; it costs nothing and removes perceived latency for stale content.


**Q3.** An LLM generates this React component (Lie-2 callback):


```
function UserCard({ id }: { id: string }) {
  const [user, setUser] = useState&#x3C;User | null>(null);
  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then(r => r.json())
      .then(setUser);
  }, [id]);
  if (!user) return &#x3C;div>Loading…&#x3C;/div>;
  return &#x3C;div>{user.email}&#x3C;/div>;
}
```


Explain — using only HTTP-layer reasoning — why this pattern is wasteful and what the 2026 pattern is.


Hint
Trace the request timeline. Where does the request originate? When does it run?


**Answer:** Trace the request timeline. The user navigates to the page. The HTML arrives. The browser parses it and starts evaluating JavaScript. React hydrates. The `UserCard` mounts. The `useEffect` runs. *Now* the browser issues `GET /api/users/${id}`. The server processes the request. The response comes back. React re-renders. The user finally sees the email. That is one extra full round trip — DNS-cached and TLS-cached, true, but still one round trip — *after* the initial page was already loaded. From the wire's perspective, the request could have been part of the initial render, fetched at the server, and inlined into the HTML the browser received. The 2026 pattern is to move the fetch into a Server Component (Chapter 7), which means the data is fetched at request time on the server and the HTML the browser receives already contains the rendered `UserCard`. Zero additional round trips, no loading spinner, no hydration flash. The HTTP-layer argument is identical to the React-layer argument: every avoidable client-side round trip is a wasted round trip.


**Q4.** A user reports that the favicon (`/favicon.ico`) keeps re-downloading every page load even though nothing has changed. The server response includes `cache-control: no-cache`. Why is the file re-downloading, and is the directive name misleading?


Hint
Read the `no-cache` directive's actual semantics — what does it tell caches to do?


**Answer:** The name `no-cache` is famously misleading. It does *not* mean "do not cache." It means "you may cache this, but you must revalidate with the origin before serving from cache." So the browser is caching the favicon — but on every request it sends a conditional `If-None-Match`/`If-Modified-Since` to the origin and waits for the 304 before serving. That's not a *download*, technically — the body isn't transferred — but it is a round trip every page load, which feels like one. To genuinely cache without revalidation, use `cache-control: public, max-age=31536000, immutable` (and rename the file to include a content hash so you can change it later). The directive that means "do not cache at all" is `no-store`, not `no-cache`.


**Q5.** You are at a coffee shop on Wi-Fi. You open a tab to your bank's website, log in, and start reading. Five minutes later you connect to your phone's hotspot. You refresh the bank tab. The session survives. Now repeat: at the coffee shop you open a tab to your bank, log in. Five minutes later you connect to the hotspot. You refresh — the session survives, but the page takes longer to load than it would have at the coffee shop. Explain both outcomes in terms of TCP, TLS, and HTTP/3.


Hint
The session cookie survives because... why? And the connection survives or doesn't survive because... why?


**Answer:** The *session* survives because the session cookie is stored on the client (in your browser), not on the network connection. Switching networks doesn't lose your cookies. Whether the *connection* survives is a transport-layer question. Under TCP (HTTP/1.1 or HTTP/2), an existing connection is bound to a `(source IP, source port, dest IP, dest port)` four-tuple; when your laptop changes networks, the source IP changes, the TCP connection dies, and the browser silently opens a new connection (paying a fresh TLS handshake). Under HTTP/3 (QUIC), connections are identified by a *connection ID* rather than the four-tuple; QUIC supports **connection migration**, so the same connection survives the IP change and avoids the TLS handshake. This is one of the practical reasons HTTP/3 matters on mobile: every Wi-Fi-to-LTE switch is a performance hit under TCP, and a no-op under QUIC.


**Q6.** Why is `crypto.randomUUID()` preferred over `Math.random()` for generating IDs? Give two distinct reasons.


Hint
Think about predictability and uniqueness.


**Answer:** First, `Math.random()` is not cryptographically secure — its output is predictable enough that an attacker who sees several outputs can guess subsequent ones. For any ID that could be used as a guessable token (session ID, password reset link, share-link key), this is a security failure. `crypto.randomUUID()` is generated from the operating system's cryptographically secure random source. Second, `Math.random()` returns a 64-bit double, of which only ~52 bits are randomness; even if you used all of it, the chance of collision in a large set is non-trivial. `crypto.randomUUID()` returns a 128-bit UUID (122 bits of randomness after the version/variant fields), giving a collision probability of effectively zero for any practical number of generated IDs. The rule: never derive an ID from `Math.random()` if there is any chance it will be used in a security-sensitive context; default to `crypto.randomUUID()` (or `crypto.getRandomValues()` for raw bytes).


### Application Problems


**Q1.** Diego's WebSocket reconnection storm — a connection-management primer.


At 9:02 a.m. UTC, 8,000 Frankfurt-based users open their laptops within a 30-second window. Each laptop's browser auto-reconnects WebSockets to `wss://realtime.loom.app`. Diego's server gets a burst of 8,000 connect attempts in 30 seconds. The server queue overflows; some clients fail to connect, retry, and amplify the storm.


Design a client-side reconnection strategy that uses HTTP-layer thinking to spread the load. Your solution should:


1. Avoid synchronized retries (the "thundering herd").
2. Reuse session state so reconnect is cheap.
3. Set appropriate retry caps so the client gives up cleanly when the server is genuinely down.


Provide the full TypeScript code and explain each design choice.


Hint
Exponential backoff is the start; jitter is what kills the herd.


**Answer:**


```
type ReconnectOptions = {
  url: string;
  maxRetries?: number;
  baseDelayMs?: number;
  maxDelayMs?: number;
  jitterMs?: number;
};

export class ReconnectingSocket {
  private ws: WebSocket | null = null;
  private attempts = 0;
  private closed = false;

  constructor(private readonly opts: ReconnectOptions) {
    this.opts.maxRetries ??= 10;
    this.opts.baseDelayMs ??= 500;
    this.opts.maxDelayMs ??= 30_000;
    this.opts.jitterMs ??= 5_000;
    this.connect();
  }

  private async connect() {
    if (this.closed) return;
    if (this.attempts > (this.opts.maxRetries ?? 10)) {
      this.onGiveUp();
      return;
    }

    try {
      this.ws = new WebSocket(this.opts.url);
      this.ws.addEventListener('open', () => {
        this.attempts = 0;
      });
      this.ws.addEventListener('close', () => {
        if (!this.closed) this.scheduleReconnect();
      });
      this.ws.addEventListener('error', () => {
        if (this.ws) this.ws.close();
      });
    } catch {
      this.scheduleReconnect();
    }
  }

  private scheduleReconnect() {
    this.attempts += 1;
    const exp = Math.min(
      this.opts.baseDelayMs! * 2 ** (this.attempts - 1),
      this.opts.maxDelayMs!,
    );
    const jitter = Math.random() * this.opts.jitterMs!;
    const delay = exp + jitter;
    setTimeout(() => this.connect(), delay);
  }

  close() {
    this.closed = true;
    this.ws?.close();
  }

  private onGiveUp() {
    // Report failure to the UI; let the user trigger a manual retry.
  }
}
```


Design choices, each tied to the storm pathology:


1. **Exponential backoff (`base * 2^n`)**: each failed attempt doubles the next wait. This spreads retries over time so the second wave isn't as concentrated as the first.
2. **Jitter (`+ Math.random() * jitterMs`)**: this is the critical line. Without it, 8,000 clients with the same exponential schedule retry at exactly the same instants and the storm repeats at each doubling. Random jitter desynchronizes the herd.
3. **Cap (`maxDelayMs`)**: keeps the backoff from growing past 30 seconds. Beyond that the user notices.
4. **Retry limit (`maxRetries`)**: prevents indefinite retrying when the server is truly down. After 10 attempts, the UI prompts the user to retry manually.
5. **Reset on success (`attempts = 0` on `open`)**: a successful connection is a clean slate; if the *next* disconnect is just a transient blip, we don't wait 30 s before retrying.


This is the same pattern AWS calls "exponential backoff with full jitter" in their SDK docs. It is the right starting template for any client-side reconnect.


**Q2.** Build a typed Fetch wrapper.


Write a production-quality `api()` function in TypeScript that:


1. Takes a URL path, a Zod schema for the response, and options (method, body, headers, signal, timeout).
2. Sends JSON when a body is provided; otherwise no body.
3. Sets `accept: application/json` always.
4. Throws a typed `HttpError` on non-OK responses, including the response body.
5. Validates the response with the schema and returns the typed value.
6. Times out after 8 seconds by default.
7. Sends `credentials: same-origin` by default.


Provide the code plus three usage examples (GET, POST, error case).


Hint
Start from the wrapper sketch earlier in the chapter and harden it.


**Answer:**


```
import { z } from 'zod';

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ApiOptions = {
  method?: Method;
  body?: unknown;
  headers?: Record&#x3C;string, string>;
  signal?: AbortSignal;
  timeoutMs?: number;
  credentials?: RequestCredentials;
};

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly statusText: string,
    public readonly body: string,
  ) {
    super(`HTTP ${status} ${statusText}: ${body.slice(0, 200)}`);
    this.name = 'HttpError';
  }
}

export async function api&#x3C;T>(
  path: string,
  schema: z.ZodType&#x3C;T>,
  options: ApiOptions = {},
): Promise&#x3C;T> {
  const {
    method = 'GET',
    body,
    headers = {},
    signal,
    timeoutMs = 8000,
    credentials = 'same-origin',
  } = options;

  const combinedSignal = AbortSignal.any(
    [signal, AbortSignal.timeout(timeoutMs)].filter((s): s is AbortSignal => s !== undefined)
  );

  const res = await fetch(path, {
    method,
    headers: {
      accept: 'application/json',
      ...(body !== undefined ? { 'content-type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    credentials,
    signal: combinedSignal,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new HttpError(res.status, res.statusText, text);
  }

  const json: unknown = await res.json();
  return schema.parse(json);
}
```


Usage examples:


```
// GET
const userSchema = z.object({ id: z.string(), email: z.string().email() });
const user = await api(`/api/users/${id}`, userSchema);

// POST
const createInput = { email: 'a@b.com', name: 'Alice' };
const createResponseSchema = z.object({ id: z.string() });
const { id: newId } = await api('/api/users', createResponseSchema, {
  method: 'POST',
  body: createInput,
});

// Error handling at the call site
try {
  const u = await api(`/api/users/${id}`, userSchema);
} catch (err) {
  if (err instanceof HttpError) {
    if (err.status === 404) {
      // show "user not found"
    } else if (err.status === 401) {
      // redirect to login
    } else {
      // log and show generic error
    }
  } else if (err instanceof DOMException &#x26;&#x26; err.name === 'TimeoutError') {
    // timeout — show retry UI
  } else {
    throw err;
  }
}
```


`AbortSignal.any([...])` (a 2024 platform addition) lets us combine a caller-provided cancel signal with our timeout. The wrapper validates at the boundary with Zod, so downstream code can trust the types. The `HttpError` class carries status, statusText, and body — enough to make a real diagnostic. This is the wrapper Lena uses every day; it is 50 lines and replaces an axios dependency.


**Q3.** Read this `cache-control` chain and predict behavior.


Your Next.js app serves three different URLs with these response headers:


```
A) GET /                       cache-control: private, no-cache
B) GET /api/episodes           cache-control: public, max-age=60, stale-while-revalidate=300
C) GET /_next/static/main.js   cache-control: public, max-age=31536000, immutable
```


For each URL, describe:


1. What the browser cache will store.
2. What the CDN edge cache will store.
3. What happens when a user requests it for the second time, 10 minutes after the first request.


Hint
Walk each directive token by token.


**Answer:**


**A) `/` with `private, no-cache`**


1. Browser caches the response (yes — `no-cache` does not mean "don't store").
2. CDN does **not** cache (because `private` disqualifies shared caches).
3. On the second request 10 min later: the browser sends a conditional request (`If-None-Match` if there's an `ETag`). The origin either returns 304 (and the browser uses the stored body) or 200 (and replaces the cached body). Either way, every request reaches origin. Use this for HTML that varies per user.


**B) `/api/episodes` with `public, max-age=60, stale-while-revalidate=300`**


1. Browser caches.
2. CDN caches.
3. On the second request 10 min later: the cache is past its 60 s `max-age` and within its 300 s `stale-while-revalidate` window. The cache serves the stale copy *immediately* (zero perceived latency) and fetches a fresh copy in the background to replace it. Net: the user sees a slightly stale response with no round-trip cost; the next user sees the fresh response. This is the "perceived-fast" sweet spot for read-mostly API endpoints.


**C) `/_next/static/main.js` with `public, max-age=31536000, immutable`**


1. Browser caches for a year.
2. CDN caches for a year.
3. On the second request 10 min later: the browser does not even ask. It serves directly from disk with no network round trip. The `immutable` directive lets the browser skip the conditional revalidation that some browsers would otherwise do on certain reloads. This is the magic that makes content-hashed bundle URLs essentially free on revisit.


The takeaway: the difference between policy A and policy C is a single network round trip per asset. For a page with 20 static assets, that is 20 round trips saved on the second visit — typically 200–500 ms of perceived latency on mobile.


### Think Deeper


**Q1.** Defend (a) "Lighthouse-driven optimization is the right discipline because it provides objective feedback"; (b) "Lighthouse-driven optimization actively harms real users because it optimizes for the wrong metric"; (c) "Lighthouse is a useful floor but real-user monitoring is the truth." Use 2026 evidence — Core Web Vitals, INP, the Lena story.


**Discussion:** All three positions have honest defenders.


(a) The case for Lighthouse: it is reproducible, free, and runs in CI. Teams that don't have RUM (most teams without a paid analytics product) get a useful signal. Lighthouse's Performance score is a weighted average of LCP, INP, CLS, TTFB, FCP, Speed Index, and TBT — every component is a real metric tied to real user perception. A 95 score from Lighthouse correlates positively with field-data success.


(b) The case against Lighthouse-as-discipline: Lighthouse runs from a fixed location with a synthetic network. Real users span a global distribution of geography, device, network, and intent. A page that's 95 in the lab can be 30 in the field for users on flaky 4G in São Paulo, as Lena saw. Worse, teams optimize for the score and not the user — gaming individual metrics (e.g. failing to preload the LCP image with `&#x3C;link rel="preload" as="image" fetchpriority="high">` because the lab score happens not to penalize the omission) can leave real users staring at a slow hero while the Lighthouse number looks fine. The discipline isn't wrong; the misuse of it is.


(c) The synthesis (the honest 2026 answer): Lighthouse is the *floor* — a tool you run in CI to catch regressions, where the absolute score matters less than the trend. RUM (Vercel Analytics, PostHog, the `web-vitals` library wired up by hand) is the *ceiling* — what actually happened to real users. Use both. Treat Lighthouse score drops as smoke (investigate); treat RUM regressions as fire (fix now). Don't optimize for Lighthouse; optimize for users and trust Lighthouse to come along.


The 2026 consensus has moved decisively toward (c). The pure-Lighthouse position (a) is harder to defend in shops with mature monitoring; the pure-anti-Lighthouse position (b) ignores the CI value. A senior engineer in 2026 holds both numbers in their head and uses the one that fits the question being asked.


**Q2.** Defend (a) "HTTP/3 will replace HTTP/2 within five years"; (b) "HTTP/2 will outlive HTTP/3"; (c) "Both protocols will coexist indefinitely." Use the structural arguments — TCP infrastructure, QUIC adoption barriers, mobile usage growth — not "I prefer one."


**Discussion:**


(a) HTTP/3 replaces HTTP/2: mobile is now > 60% of web traffic; QUIC's connection migration and reduced handshake cost shine brightest on mobile; every major CDN and browser supports it; the cost of running HTTP/3 alongside HTTP/2 is small and the benefit is large; once a critical mass of clients defaults to HTTP/3, origins flip the default and HTTP/2 fades. The timeline is plausible: TCP itself didn't disappear when HTTP/2 arrived, but HTTP/1.1 became a fallback within five years. HTTP/2 will follow the same arc.


(b) HTTP/2 outlives HTTP/3: corporate networks block UDP frequently (HTTP/3 runs over UDP), so HTTP/2 remains the universally compatible protocol; some load balancers and firewalls don't speak QUIC at all; the cost of debugging an HTTP/3 connection is higher (encrypted, harder to packet-capture) than an HTTP/2 one; in practice, the marginal performance gain on stable Wi-Fi or fiber is tiny, so the upgrade pressure is low for most server-side teams. HTTP/2 stays as the workhorse; HTTP/3 stays as the mobile-special-case.


(c) Both coexist: protocol negotiation (via ALPN + `alt-svc`) lets a server speak both simultaneously, picking per-client. There's no pressure to pick one. The CDN handles both transparently. Origin servers may not even know the difference. The "fight" is illusory; protocols layer.


The honest 2026 answer leans toward (c) with a side of (a). Coexistence is the operational reality — every major CDN does both — but the trend line is unmistakably toward HTTP/3 default. Position (b) understates how fast QUIC penetration has happened on mobile. Position (a) overstates the death of HTTP/2 for non-mobile and corporate-firewalled use cases. A senior engineer designs services that work over both and doesn't waste time debating.


**Q3.** Lena, Diego, and Hannah have very different relationships to HTTP. Lena is a frontend specialist who needs deep DevTools fluency. Diego is a full-stack engineer working at the edge who needs to think about transport-layer details. Hannah is an AI-native solo founder who wants to ship features fast and not become an HTTP expert. For each protagonist, defend a position on "how much of this chapter does this person need to internalize?" — and where you would set the floor.


**Discussion:**


Lena's floor is high. She needs muscle-memory fluency with the DevTools waterfall (every segment), the caching directives (every common case), and the CORS preflight (every diagnostic step). Why: her job is to find performance regressions and a11y violations in shipped code; she will be staring at waterfalls weekly. A senior frontend engineer who cannot read a waterfall is structurally underpowered.


Diego's floor is even higher in transport, lower in browser internals. He needs HTTP/2 and HTTP/3 in his bones (his WebSocket storm story is a QUIC story); he needs CORS, cookies, and SameSite cold (his edge auth depends on them); he can be more cursory on the rendering pipeline since he rarely paints. A senior full-stack engineer at the edge in 2026 is structurally a network engineer.


Hannah's floor is the *understanding* level — not muscle memory. She needs to recognize what an HTTP-layer bug looks like, well enough to write the right Claude Code prompt or ask the right question of Cursor. She does not need to be able to write the typed Fetch wrapper from scratch; she does need to recognize "this is a caching problem" when she sees one in her Vercel logs. AI-native development does not eliminate the need to understand the stack; it changes the cognitive bar from "could you write it" to "could you recognize and direct."


The general principle: as the stack gets higher and more AI-assisted, the *recognition* skill rises in importance and the *production* skill falls. But the recognition skill cannot be faked. You cannot recognize an HTTP-layer bug if you don't know what an HTTP-layer bug looks like — and you cannot learn that recognition by reading; you learn it by debugging real systems. Hannah's path to maturity is shorter (she can lean on AI to write the code) but *not* skippable (she still has to develop the instinct to know what to ask).


## Chapter Summary


Modern web development begins at the wire. Every framework, every component model, every performance discipline you will encounter in the remaining 28 chapters rests on the HTTP request/response cycle, the browser's rendering pipeline, the platform's Fetch / FormData / URL / Crypto APIs, the caching chain from browser to CDN to origin, and the security primitives of origins, CORS, and SameSite cookies. The chapter introduced the three protagonists — Lena at *Currents*, Diego at *Loom*, Hannah at *Sketchpad* — and put one Monday-morning problem on each of their desks; the chapter showed how every problem reduces to HTTP-layer thinking.


Looking back: this chapter is the spine. Looking forward: Chapter 2 dives into HTML and CSS in 2026 — the documents and styles that HTTP delivers; Chapter 3 adds TypeScript, the third leg of the platform. Then Part II (Ch 4–8) takes those primitives into React's component model, where you will return to the HTTP layer repeatedly: in Chapter 7 (RSC fetches data on the server, eliminating the round-trip Lie-2 anti-pattern we sketched here), in Chapter 9 (Next.js caching layers extend the chain we just learned), in Chapter 22 (Core Web Vitals are HTTP-layer metrics measured at the user), and in Chapter 24 (frontend observability piping `web-vitals` measurements back through the wire to the dashboards that close the loop on Lena's "São Paulo is slow" ticket).


Lie-2 ("Old data-fetching patterns") got its first appearance in this chapter and will get a full treatment in Chapter 7 and a worked review in Chapter 28. The recognition that LLMs default to `useEffect`-fetching is one of the small habits that compound across a year of code review — start noticing it now, and Chapter 28 will feel like a culmination instead of a revelation.

© Socratopia — socratopia.appNext →HTML and CSS in 2026•*Want to circle back to Lena's São Paulo waterfall together before Chapter 2 picks up the document side of the wire, and treat that one screenshot as our first joint debugging exercise?

Download FreeSocratopia · No reading required · No language barrier