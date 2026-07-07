# Chapter 1: Why JavaScript Won the Web (and What That Costs)


Priya Iyer's first week at Lumen Edge ended with a deploy at 2:47 in the morning. The deploy itself took eleven seconds. The artifact was a single `.js` file, a few hundred kilobytes. It went out to two hundred and seventy-five data centers across six continents. Within forty seconds, the inference proxy was answering requests in Sydney, in São Paulo, in Stockholm, with cold-start latencies measured in single-digit milliseconds.


Priya had spent four years writing Go at her previous job. Go is a good language. It compiles cleanly. Its standard library is sane. Its concurrency model is, by all reasonable measures, better than JavaScript's. And yet here she was, the senior backend engineer at an edge-AI startup, writing TypeScript that compiled to JavaScript that ran inside V8 isolates managed by Cloudflare's runtime. There was no Go option for what Lumen Edge needed. There was barely a Rust option, and the Rust option required a separate compiler toolchain and would not have shipped to two hundred and seventy-five locations in forty seconds.


JavaScript won. That is the situation a working programmer faces in 2026, and that is the question this book takes seriously: not "is JavaScript good," which is a question for people who have the luxury of choosing, but "what does it mean that JavaScript won, and what does a thoughtful person do with that fact?"


This first chapter sets the stakes. We will look at how JavaScript came to be the only language that runs everywhere; what its standards process actually is; how to set up a modern environment in 2026 (Node, Bun, Deno, and the edge runtimes); and what costs come bundled with universal adoption. By the end you should feel something other people feel when they first read about the JavaScript story: that it is genuinely strange, that this language should not have won, and that the fact that it did tells you something useful about how technology actually spreads.


## 1.1 The Ten-Day Language


In May 1995, Netscape hired a 33-year-old engineer named Brendan Eich to put a scripting language into their browser. The original brief was to embed Scheme, Eich's preference, and a perfectly reasonable language to put in a browser if you happened to be inventing the web from scratch. But Sun Microsystems had recently announced Java, and Netscape's management decided the new browser language had to look like Java. Eich was given ten days to produce a prototype.


He did not write Scheme. He did not write Java. He wrote something that wore Java's surface syntax, `if (x > 0) { ... }`, the curly braces, the C-family operators, while underneath being a Scheme-influenced functional language with prototype-based object inheritance borrowed from Self, a Smalltalk descendant from Sun's research division. The first version was called Mocha, briefly LiveScript, and by December 1995 had been renamed JavaScript, a marketing decision that has confused people for thirty years.


Ten days is not enough time to design a programming language. It is barely enough time to read about programming language design. Eich has been clear about this in retrospect: the language we have is the language he wrote in ten days — plus thirty years of careful work by hundreds of people on top of that foundation, all of whom had to preserve compatibility with the original ten-day decisions. The quirks you will encounter in this book, the `typeof null` returning `"object"`, the existence of both `==` and `===`, the way `this` rebinds depending on call site, the hoisting of `var` declarations, are not bugs. They are decisions made in May 1995 that the entire web is now built on top of.


### Definition: Quirks-as-design


When we say JavaScript has "quirks," we do not mean accidents that should be filed away. We mean specific behaviors that arose from specific constraints, the ten-day deadline, the Java-look mandate, the influence of Scheme and Self, and that, once shipped, became part of the contract every browser had to honor.


In plain language: a "quirk" in JavaScript is a feature that another language would consider a bug, but that JavaScript cannot remove because too much code depends on it. The web is unforgiving. Anything you ship survives forever.


Consider the first quirk most beginners hit. Type `typeof null` into a console. You will get the string `"object"`. Null is not an object. Null is the absence of a value. The reason `typeof null` returns `"object"` is that in the original implementation, values were tagged with a few bits indicating their type, and the tag for "object" happened to be `000`, and the binary representation of null was all zeros. A junior implementer wrote the `typeof` operator to check those tag bits without specially handling null. By the time anyone noticed, code on the web had started relying on this behavior. So we keep it. Forever. Every JavaScript engine in the world, V8, SpiderMonkey, JavaScriptCore, reproduces this bit-level accident from 1995 because to change it would break the web.


```
typeof null;           // 'object'
typeof undefined;      // 'undefined'
typeof 42;             // 'number'
typeof 'hello';        // 'string'
typeof true;           // 'boolean'
typeof Symbol();       // 'symbol'
typeof 42n;            // 'bigint'
typeof function(){};   // 'function'
typeof {};             // 'object'
typeof [];             // 'object'  (arrays are objects too)
```


You will notice `typeof []` also returns `"object"`. Arrays are objects with a few extra properties. This too is not a mistake; it is a consequence of the Self-style object model Eich brought in. We will spend Chapter 2 building the mental model that makes these behaviors feel less arbitrary.


### Common Misconception


A common misconception about JavaScript's history is that the language was poorly designed because Eich rushed. The honest version is that Eich was given an impossible brief, "design and implement a complete programming language in ten days that looks like Java but does what Scheme does", and produced something that, given the constraints, was technically remarkable. The poor design decisions came later, when committees standardized the rushed prototype and added features without removing anything, because removing anything would have broken existing pages on the web.


If you have ever heard someone say "JavaScript was a mistake," they are usually expressing frustration with the web's compatibility commitment, not with Eich's original work. The mistake, if there was one, was the decision in 1996 to put a programming language inside a document format. Once that decision was made, the language was going to grow into something nobody had originally planned for. JavaScript today has classes, modules, generators, async functions, optional types via TypeScript, and a standards body that ships new features every year, none of which were in the ten-day prototype.


## 1.2 The Web's Compatibility Commitment


Why can't we just remove the bad parts? This is a question every programmer asks within their first week of JavaScript. The answer is the most important thing to internalize about the language — **the web does not break**.


When Tim Berners-Lee designed HTTP and HTML in 1989, he made a decision that turned out to be load-bearing for everything that followed. He decided that browsers should be liberal in what they accept. An HTML page from 1994 still renders in a 2026 browser. A JavaScript script from 1996 still runs in a 2026 browser. There is no way to write a web page that "requires" a specific browser version, because every browser has to render every page, going back to the dawn of the medium.


This has consequences. It means TC39, the committee that governs JavaScript, cannot remove features. They can add features, they can deprecate features, they can recommend against features, but they cannot delete them. `var` is still in the language. `with` blocks are still in the language. The comma operator is still in the language. The infamous `==` is still in the language and will be in the language a hundred years from now if there is still a web.


The reason this matters for you, the working programmer in 2026, is that JavaScript has accumulated thirty years of these decisions. You will encounter all of them. When you read a codebase, you will see modern code next to old code. When you read documentation, you will find advice that was correct in 2010 and is wrong in 2026, and advice that was correct in 2020 and is partially wrong in 2026, and advice that is correct now but assumes you have a specific runtime, a specific bundler, a specific TypeScript configuration.


This book's job is to give you the map. We will not pretend the old features don't exist. We will tell you which ones are alive, which are zombies, and which are landmines.


### The TC39 Process


TC39, Technical Committee 39 of Ecma International, is the body that governs JavaScript. It meets six times a year. Its members include representatives from Google (who care about V8), Apple (who care about JavaScriptCore), Mozilla (who care about SpiderMonkey), Microsoft (who care about TypeScript and Edge), and a rotating cast of independent contributors. Each new feature passes through six stages (a Stage 2.7 was added in 2024):


1. **Stage 0, Strawperson.** Anyone can propose anything. No commitment.
2. **Stage 1, Proposal.** A champion takes ownership; the committee agrees the problem is worth solving.
3. **Stage 2, Draft.** A precise specification is being written.
4. **Stage 2.7, Test.** Spec is done; implementations should begin. (Added in 2024 to clarify the gap between spec-stable and ready-to-ship.)
5. **Stage 3, Candidate.** Spec is complete, awaiting at least two implementations and real-world validation.
6. **Stage 4, Finished.** Two implementations exist; tests pass; the feature ships in the next ECMAScript edition.


When a 2026 article tells you "the Temporal API is stage 3," it means: Temporal is specified, browsers are shipping it, but it has not been ratified as part of an ECMAScript edition yet. In practice, stage 3 means "you can use it now, and the committee is unlikely to make breaking changes." Stage 4 means "this is forever."


The TC39 process is slow on purpose. The committee learned from early JavaScript missteps that putting features into the language is much easier than getting them out. So they overcorrect. The Pipe Operator has been at stage 2 since 2017. The Decorators proposal has been worked on for a decade. The Records and Tuples proposal, value-type immutable objects, has been alive for years and still has not shipped. This frustrates people. It also means that when something does ship, it has been thought about by hundreds of working engineers across multiple browsers.


Helena Kowalski, whose voice we will hear most clearly in Chapters 3, 4, 8, 10, 18, 19, and 21, follows TC39 the way some people follow politics. She reads the meeting notes. She has opinions about the Pipe Operator. When her library Crucible adds support for a new feature, it is often because she watched the proposal move from stage 2 to stage 3 and decided the API was stable enough to bet on. This is what active library maintainers do. You do not need to do it yourself, but you should know it happens, because it explains why the JavaScript you read in 2026 looks the way it does.


## 1.3 The Runtime Quadrant


JavaScript in 2026 does not run on one thing. It runs on a small zoo of runtimes, and a working programmer needs to know the difference. We will treat this as Thread B of the book, the runtime quadrant, and revisit it constantly. Here is the orientation.


### Node.js


Node was created in 2009 by Ryan Dahl. It took V8 (Google's JavaScript engine, extracted from Chrome) and married it to libuv, a C library that handles non-blocking I/O across operating systems. Node was an experiment: what if we used JavaScript on the server, with an event-loop architecture that scaled to many simultaneous connections?


The experiment worked. Node became the default JavaScript server runtime. In 2026, Node is at version 22 (LTS as of late 2024) with version 24 as the current line. It has a built-in test runner, a watch mode, native `.env` file loading, a `--run` flag for package.json scripts, and an experimental `--experimental-strip-types` flag that runs TypeScript files directly (slated for stable status in 2026). Node ships with `npm`, the original package manager, though most working teams use `pnpm` instead for reasons we will get into in Chapter 19.


We will install Node first because it remains the default. Almost every job posting in 2026 that says "JavaScript backend" assumes Node unless it specifies otherwise.


### Bun


Bun appeared in 2022. Jarred Sumner, its creator, wrote it in Zig, a low-level systems language, and made the entire toolchain (runtime, package manager, test runner, bundler) a single statically linked binary. Bun is fast. It installs `npm` packages roughly an order of magnitude faster than `npm` does. It runs TypeScript natively without configuration. It starts up in milliseconds.


In 2026, Bun is at version 1.x and stable. Many TypeScript shops adopt Bun as a toolchain, using it for `bun install`, `bun test`, and `bun --hot` in development, even when their production deployment still runs on Node. This is the distinction Marcus Chen at Verdant draws: **Bun-as-toolchain** is widely adopted; **Bun-as-runtime in production** is adopted by a smaller (growing) set of teams that have validated their workload runs identically on both. We will cover this in Chapter 15.


### Deno


Deno also came from Ryan Dahl, in 2018. It was his second take on the same problem: build a JavaScript server runtime, but this time get the things right that Node got wrong. Deno is TypeScript-native (no configuration, no transpile step). It has a permission model (a Deno program cannot read your filesystem unless you pass `--allow-read`). It aligns aggressively with web standards: `fetch`, `Request`, `Response`, `ReadableStream` are all native and behave the same way they do in browsers.


Deno's distinguishing feature in 2026 is JSR, the JavaScript Registry. JSR is a TypeScript-first package registry that competes with npm. JSR packages can be imported in Deno with `jsr:@scope/name` specifiers; Node and Bun consume the same packages via `npx jsr add` (which routes through the npm-compat layer). JSR is increasingly cross-runtime, packages on JSR work in Deno, Node, and Bun. Helena Kowalski publishes Crucible on JSR in addition to npm. We will cover Deno and JSR in Chapters 15 and 19.


### Cloudflare Workers and the Edge


This is where Priya lives. Cloudflare Workers is not Node, not Bun, not Deno. It is a JavaScript runtime built directly on V8 isolates, extremely lightweight V8 contexts that spin up in single-digit milliseconds. There is no Node API surface. There is no filesystem. There is no `process.env` (Workers use `env` bindings instead). The only APIs available are web-standard ones: `fetch`, `Request`, `Response`, `ReadableStream`, `URL`, `crypto`, `caches`. Plus a small set of Cloudflare-specific APIs for Durable Objects, KV, R2, D1, and Hyperdrive, which we will reach in Chapters 16 and 17.


The edge is a real architectural shift. When Priya's inference proxy receives a request from a user in Sydney, that request never travels to a US-east data center. It hits the Cloudflare data center in Sydney, where a V8 isolate spins up, runs Priya's TypeScript, makes any necessary outbound calls (to D1, to OpenAI, to a Hyperdrive-pooled Postgres in a region), assembles a response, and sends it back. The whole loop is single-digit milliseconds plus the cost of the LLM call.


Workers are not the only edge runtime. Deno Deploy, Vercel Edge Functions, Fastly Compute@Edge all exist. They mostly share the same constraint: web-standards-only API surface, V8-isolate or Wasm-based execution, no Node compatibility (or partial Node compatibility through shims). When we say "the edge" in this book, we mean this architectural pattern, with Cloudflare Workers as the most-developed instance.


### Why this quadrant matters


You will write code that runs on more than one of these runtimes. Almost every modern library, Hono, Drizzle, the Vercel AI SDK, supports multiple. When you write a function that reads an environment variable, the right way to do it depends on which runtime you are in:


```
// Node
const apiKey = process.env.API_KEY;

// Bun
const apiKey = Bun.env.API_KEY;  // or process.env.API_KEY (Bun supports both)

// Deno
const apiKey = Deno.env.get('API_KEY');

// Cloudflare Workers
// You don't read env at module load time; you receive it in the request handler:
export default {
  async fetch(request: Request, env: Env): Promise&#x3C;Response> {
    const apiKey = env.API_KEY;
    // ...
  }
};
```


A working programmer in 2026 learns to think first: *which runtime am I in?* Then: *what is the right API for this runtime?* This is exactly Thread C lie #1, wrong runtime APIs, which we will meet again in Chapter 29.


## 1.4 Setting Up Your Environment


Here is the setup you need to follow along with this book. We will be using all four runtimes at various points. You do not need all of them on day one, but you should install Node and one alternative (Bun is recommended).


### Installing Node 22+


The official Node site provides a download. On macOS or Linux, prefer a version manager so you can switch Node versions per-project:


```
# Recommended: fnm (fast, written in Rust)
brew install fnm                          # macOS
# or: curl -fsSL https://fnm.vercel.app/install | bash  # Linux

fnm install 22                            # Install Node 22 LTS
fnm use 22                                # Activate it
node --version                            # v22.x.x
```


Older version managers like `nvm` still work and are widely deployed. If you have `nvm` already, you do not need to switch. We mention `fnm` because new setups in 2026 lean toward Rust-based tools (faster, no shell-startup penalty).


Once Node is installed, you have `npm` for free. We will switch to `pnpm` in Chapter 19 for monorepo work. For now `npm` is fine.


### Installing Bun


```
curl -fsSL https://bun.sh/install | bash
bun --version                             # 1.x.x
```


Bun is a single binary. No version manager needed (Bun manages itself, `bun upgrade`). On Windows, Bun is native; you do not need WSL.


### Installing Deno


```
curl -fsSL https://deno.land/install.sh | sh
deno --version                            # deno 2.x.x
```


Deno 2.x is a major rewrite from Deno 1.x. The 2.x line gained npm-package compatibility, which made Deno viable for projects that depend on the existing npm ecosystem. If a tutorial you find online uses Deno 1.x APIs, the syntax may have changed; check the official Deno docs for the 2.x equivalents.


### Installing the Cloudflare Workers CLI (wrangler)


This is optional for Chapter 1 but needed by Chapter 16. The `wrangler` CLI manages Cloudflare Workers projects.


```
npm install -g wrangler
wrangler --version
```


You will also need a Cloudflare account (free tier suffices for everything in this book). We will defer the actual deploy work to Chapter 17.


### A working REPL


Every runtime has a REPL. The Node REPL is the one you will use most often. Open a terminal and type `node`:


```
$ node
Welcome to Node.js v22.10.0.
Type ".help" for more information.
> 1 + 1
2
> typeof null
'object'
> const greet = (name) => `Hello, ${name}`
undefined
> greet('Priya')
'Hello, Priya'
> .exit
```


The Node REPL supports TypeScript via `npx tsx` (we will cover `tsx` in Chapter 20). For now, plain JavaScript REPL is fine.


Bun also has a REPL with similar ergonomics:


```
$ bun repl
Welcome to Bun v1.x
> Bun.version
"1.x"
```


Deno launches with `deno repl`. All three accept multi-line input, support tab-completion, and remember history.


## 1.5 Hello, JavaScript in Each Runtime


Let's write the same script four ways. Create a file `hello.js`:


```
const name = process.argv[2] ?? 'world';
console.log(`Hello, ${name}!`);
```


Run it in Node:


```
node hello.js Priya
# Hello, Priya!
```


Run it in Bun:


```
bun hello.js Priya
# Hello, Priya!
```


Bun supports the `process.argv` API for compatibility. Now try Deno:


```
deno run hello.js Priya
# Hello, Priya!
```


In Deno 2.x `process` is implicitly available as a global (the Node-compat layer exposes it), so this script runs unchanged. The idiomatic Deno-native form, however, uses `Deno.args`:


```
const name = Deno.args[0] ?? 'world';
console.log(`Hello, ${name}!`);
```


If you prefer the explicit Node-compatibility import (also supported), write:


```
import process from 'node:process';
const name = process.argv[2] ?? 'world';
console.log(`Hello, ${name}!`);
```


This is the runtime-quadrant thinking in action. The "same" code is not actually the same across runtimes. You need to know the differences, and you need to know which library code you import will hide those differences for you.


Now let's try writing the same thing as a Cloudflare Worker:


```
// worker.ts
export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext): Promise&#x3C;Response> {
    const url = new URL(request.url);
    const name = url.searchParams.get('name') ?? 'world';
    return new Response(`Hello, ${name}!\n`);
  }
};
```


This is not the same shape at all. A Worker is a request handler, not a script with a `main` function. It receives a `fetch` event for every incoming HTTP request. There is no `process.argv` because there is no command line. The "input" is the HTTP request URL.


The shift from script to event handler is the edge mental model. We will spend Chapter 16 on it. For now, notice: the same intuitive task, "say hello to the user", has four different shapes across the runtime quadrant. The shapes matter, because the wrong shape in the wrong runtime is the most common AI-generated bug (Thread C lie #1).


## 1.6 What Universal Adoption Costs


JavaScript runs everywhere. That is the win. It also costs you something, and an honest book has to be clear about the costs.


**Cost 1: You inherit thirty years of compatibility.** You will encounter `var`. You will encounter `==`. You will encounter `with` (rarely, but you will). You will encounter ES5-style class implementations using prototype chains and `function` constructors, because there is a generation of code that was written before ES6 classes and that nobody has converted. The language is bigger than any single book can cover, and most of it is historical. Our approach: we will teach you the modern language and tell you about the historical features as landmines to recognize, not as alternatives to use.


**Cost 2: You inherit the runtime fragmentation.** Python has CPython, and minor variants (PyPy, MicroPython) that almost no production code targets. JavaScript has at least four runtimes you will actually deploy to (Node, Bun, Deno, Workers) and a handful of others (Hermes for React Native, JerryScript for embedded). Your code's portability is your responsibility.


**Cost 3: You inherit the type-system retrofit.** JavaScript was never designed with static types. TypeScript bolts them on, and the bolts are visible. There are corners of TypeScript that exist purely to express JavaScript runtime quirks in a type system (`unknown`, `never`, `any`, discriminated unions, narrowing). Other languages built their type system from the start; you cannot avoid the seams in TypeScript. We will spend all of Part II on this and we will be honest about where the seams show.


**Cost 4: You inherit the build-tool layer.** Modern JavaScript ships through bundlers and transpilers. Node 22 added enough native support that small projects can skip the build step entirely. Most production projects cannot. Bundle-size discipline, source maps, transpile targets, these are problems Python and Go programmers rarely face and that you will face every week. Chapter 20 is dedicated to this.


These are the costs. The benefits are real too: JavaScript is the only language with a true client-server-edge story, the only language whose ecosystem has a credible bid for every layer of the web stack, the only language a thoughtful person in 2026 can reasonably claim to need regardless of specialization. The costs are the price.


### AI Collaboration Sidebar: Prompt-Comparison


Priya's first day at Lumen Edge, she asked Claude (the LLM, not the principle) to write her a "minimal Hello World on Cloudflare Workers." Here are two prompts she tried and what she got back.


**Prompt A (weak):**


> "Write a hello world cloudflare worker."


The response was an Express-style handler:


```
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello'));
app.listen(3000);
```


This is wrong. Workers do not have `require`. There is no `app.listen`. Express does not run on Workers. The LLM defaulted to the most common Node-shape pattern in its training data and ignored the Workers context.


**Prompt B (strong):**


> "Write a minimal Cloudflare Workers handler in TypeScript using the modern ES module syntax (`export default { fetch }`). Use web-standard Request/Response types. Do not use Node APIs. Do not use Express. Assume `wrangler dev` will run this."


The response was the correct shape:


```
export default {
  async fetch(request: Request): Promise&#x3C;Response> {
    return new Response('Hello, World!');
  }
};
```


What changed: the second prompt told the LLM (a) the runtime, (b) the module shape, (c) which APIs to avoid, and (d) the deploy context. Lazy prompts get lazy code that defaults to the most common pattern. Specific prompts get specific code. The Thread C six-lies framework will return to this constantly: **the LLM's job in 2026 is not to know what you want; it is to write the code you describe well enough that you can review it.**


## 1.7 Priya's First Day at Lumen Edge


Priya joined Lumen Edge in January 2026 as the second backend hire. The company had thirty engineers total, mostly frontend specialists who had built the original product (a Cloudflare-hosted inference proxy that routes LLM requests intelligently to the cheapest available model). The backend team was small because most of the backend was a Cloudflare Worker. There were no Kubernetes clusters. There was no Postgres replica fleet. There was a Worker, some Durable Objects, a D1 database for metadata, an R2 bucket for cached responses, and a Hyperdrive pool for the customer-billing Postgres.


Her first task was a code review. The founder, who had written most of the initial codebase himself in 2024, asked Priya to look at the request-routing module. She opened the file. It was 350 lines of TypeScript. She did not understand most of it on first read.


She did not understand Durable Objects. She did not understand the WebSocket hibernation API. She did not understand why the file imported `AsyncLocalStorage` from `node:async_hooks`, wait, that's a Node API; how does that run on Workers? She did not understand why some functions returned `Promise&#x3C;Response>` and others returned `Response | Promise&#x3C;Response>`, or why the type inference said it didn't matter.


This is the position you are likely in too. JavaScript and TypeScript have so much surface area that no single reading makes you fluent. What you are reading right now is the orientation. We are not going to teach you everything about Durable Objects in Chapter 1. We are going to give you the map.


The map says: Priya's confusion has a structure. The Node API on Workers is a shim, Workers' compatibility flags let you import a subset of Node APIs that the runtime emulates. The two Response return types are equivalent because TypeScript narrows them. The Durable Objects file makes sense once you understand the actor model. Every confusion is solvable, but only if you have the right mental model in mind when you look.


The book's promise is: by Chapter 17 you will be able to read Priya's code. You will understand the WebSocket hibernation pattern. You will know what `AsyncLocalStorage` does on Workers and why. You will be able to write your own Durable Object. We get there by building the mental model in Chapters 2 through 16 first.


## 1.8 What's Coming


The next three chapters complete Part I. Chapter 2 builds the core JavaScript mental model: everything is an object, functions are values, prototypes are how inheritance works under the surface even when you write `class`. Chapter 3 covers values, coercion, and equality, the rules that govern when `0 == "0"` is true and `0 === "0"` is false, and why both rules exist. Chapter 4 addresses scope, hoisting, `this`, and closures, the four ideas that, taken together, explain how JavaScript actually executes.


Then Part II tackles TypeScript. We treat TypeScript as a design tool, not a religion. The book's official position, which we will defend across six chapters: strict TypeScript for new applications, pragmatic gradual typing for migrations, JSDoc-typed JavaScript for OSS libraries that want zero build steps, vanilla JS only for genuine scripting or learning contexts.


Part III handles async, the event loop, Promises, AbortController, Streams. Part IV handles the runtimes (Node, Bun, Deno, Workers) in depth. Part V handles modules and tooling. Part VI handles the web platform. Part VII handles building services. Part VIII handles AI integration, what LLMs do well in JS/TS, what they lie about, the 2026 workflow. Part IX synthesizes everything into production discipline.


Thirty-one chapters. About fifteen hundred pages. If you are starting fresh, you can read it linearly. If you have JavaScript experience, you can skip to the parts you need; we have written each chapter to stand on its own where possible, with explicit cross-references back to the foundation when not.


By the end, you will not be a JavaScript expert. Becoming a JavaScript expert takes a decade and there is always a corner of the language you do not know. You will, however, be a thoughtful JavaScript user, someone who can read any modern JS/TS codebase, direct an LLM to produce JS/TS that meets professional standards, and decide where in the ecosystem to specialize next.


That is the goal. Let's begin.


## 1.X Exercises


### Concept Check


**Q1.** Why does `typeof null` return `"object"`?


Hint
Think about the original V8 (well, original Mocha) implementation. What does the tag-bit pattern for null look like, and what type does that tag-bit pattern correspond to?


**Answer:** In the original 1995 implementation, JavaScript values were stored with a type tag in their low bits. The tag for "object" was `000`. The binary representation of null was all zeros, including those tag bits. The `typeof` operator was written to inspect the tag bits without specially handling null, so it returned `"object"` for null. By the time the inconsistency was noticed (within a year or two), production web code already depended on the behavior. Removing it would have broken pages. TC39 has chosen, repeatedly, to leave it alone. The web's compatibility commitment means: if you ship a bug widely enough, the bug becomes the spec.


**Q2.** What is the difference between TC39 stage 3 and stage 4?


Hint
What is the practical question a working developer should ask before using a stage 3 vs stage 4 feature?


**Answer:** Stage 3 means the feature is fully specified and at least one implementation has shipped (browsers should begin implementing). Stage 4 means at least two implementations exist, official tests pass, and the feature has been validated in real-world use, so it ships in the next ECMAScript edition. In practice: stage 3 features are usually safe to adopt (the committee is unlikely to make breaking changes at this point), but a developer might want to feature-detect or polyfill in case of older runtimes. Stage 4 features are guaranteed permanent. The Temporal API is a current example, at stage 3 in early 2026, shipping in browsers, but technically not yet ratified.


**Q3.** A teammate writes code that uses `process.env.API_KEY` and asks you to "make it work on Cloudflare Workers." What three changes does it need?


Hint
The Workers runtime does not provide `process` natively. How does Workers expose environment variables instead? Where in the code does that mechanism live?


**Answer:** First, Workers do not expose `process.env`. Configuration comes through a per-request `env` binding, not a module-level global. Second, you cannot read configuration at module load time on Workers, bindings are only available inside the `fetch` handler (and other entry handlers). Third, the type of `env` is project-specific; you generate types via `wrangler types --x-include-runtime` (which emits a `worker-configuration.d.ts` by convention) to get TypeScript completion on the bindings declared in `wrangler.jsonc` (`wrangler.toml` is still parsed but `.jsonc` is the canonical 2026 form). Concretely: change `const apiKey = process.env.API_KEY` to receive `env` as a handler parameter (`async fetch(request, env, ctx)`) and read `env.API_KEY` inside that function. This is Thread C lie #1 (wrong runtime APIs) in miniature.


**Q4.** A junior teammate asks: "Why don't we just remove `var` from JavaScript?" Give the one-sentence answer and then explain in three sentences.


Hint
The answer is the same answer to every "why don't we just remove…" question in JavaScript.


**Answer:** Because the web does not break. Every browser must render every page back to the 1990s; every JavaScript engine must execute every script back to ES1. TC39 can deprecate features (mark them not-recommended in style guides), but the runtime cannot remove them, because removing them would break code on production websites that nobody has authority to modify. `var` is in JavaScript for the same reason `typeof null === "object"` is in JavaScript: too much code depends on the behavior, so the language is stuck with it.


**Q5.** What is the practical difference between Bun-as-toolchain and Bun-as-runtime?


Hint
A team can use Bun for some things without using Bun for everything. Which "things" tend to be safe to migrate first, and which require more validation?


**Answer:** "Bun-as-toolchain" means using Bun's installer (`bun install`), test runner (`bun test`), and development server (`bun --hot`) while production still deploys to Node. The toolchain pieces are cleanly isolable: they operate on your source code without changing what runs in production. "Bun-as-runtime" means executing your application code in Bun's actual JavaScript runtime, which is a different engine from Node's V8, different microtask scheduling timing, slightly different module-resolution corner cases, different built-in API implementations. Many teams in 2026 use Bun's toolchain widely and the runtime more selectively, often for new services where they can validate behavior parity before committing.


### Application Problems


**Q1.** Set up Node 22 LTS and Bun on your machine. Verify both are installed by running `node --version` and `bun --version`. Then write a script `greet.js` that takes a name from the command line and prints `Hello, NAME!`. Run it under Node, then under Bun. Both should produce the same output. Report any differences.


**AI-collaboration sub-question:** If you asked Claude to "write a Node script that greets someone by name from the command line," what specific instructions would you add to ensure it produced ESM-style code (using `import` rather than `require`) and worked on Node 22's native ESM?


Hint
For the script: use `process.argv`, note that `process.argv[0]` is the path to Node itself, `process.argv[1]` is the script path, and `process.argv[2]` is the first user-provided argument. For the AI question: think about what defaults the LLM is likely to apply and how to override them.


**Answer:**
The script:


```
const name = process.argv[2] ?? 'world';
console.log(`Hello, ${name}!`);
```


Run under Node: `node greet.js Priya` → `Hello, Priya!`
Run under Bun: `bun greet.js Priya` → `Hello, Priya!`


Both should be identical because Bun emulates the Node `process.argv` API for compatibility. If you see a difference, it likely means Bun's emulation has diverged from Node for some edge case (worth reporting to the Bun project).


For the AI-collaboration sub-question: to get ESM-style code, add explicit constraints to your prompt: "use ESM (`import` syntax, not `require`); assume the script will run on Node 22 with `"type": "module"` in package.json; do not use any external dependencies." Without these constraints, the LLM might default to CommonJS (`const fs = require('fs')`) because the bulk of older Node code in its training data is CommonJS. The 2026 default for new code is ESM, but the LLM is averaging across all training data, much of which predates ESM-by-default.


**Q2.** The same script as Q1, but make it work on Deno. You cannot use `process.argv` directly. Write the Deno version, then write a single script that runs correctly under both Node and Deno using only ESM-standard imports.


**AI-collaboration sub-question:** Suppose you describe the cross-runtime requirement to an LLM and it produces a script with `try { /* node code */ } catch { /* deno code */ }`. Is that a good pattern? Why or why not?


Hint
For the script: Deno exposes args at `Deno.args`. The Node-compatibility shim available in Deno 2.x is `import process from 'node:process'`. For the AI question: think about how `try/catch` interacts with reference errors versus runtime behavior.


**Answer:**
Deno version:


```
const name = Deno.args[0] ?? 'world';
console.log(`Hello, ${name}!`);
```


Cross-runtime version using Node's compatibility shim (works in Deno 2.x):


```
import process from 'node:process';
const name = process.argv[2] ?? 'world';
console.log(`Hello, ${name}!`);
```


Deno 2.x adopted `node:` specifier compatibility, so the above script runs on Node, Bun, and Deno. Each runtime resolves `node:process` to its own implementation of the Node process module.


For the AI-collaboration sub-question: `try { /* node code */ } catch { /* deno code */ }` is a bad pattern. Reference errors at module load time are not caught by `try/catch` in the way the LLM is suggesting; the module fails to parse before the `try` runs. Even if the code were inside a function body, you would be relying on a thrown error to detect runtime, which is slow, brittle, and conceptually wrong. The correct pattern is feature detection (`typeof process !== 'undefined'` for Node, `typeof Deno !== 'undefined'` for Deno), or to import from a runtime-neutral specifier (`node:process` as above). LLMs often produce `try/catch`-based runtime detection because it pattern-matches code they have seen for browser-feature-detection, where the patterns are different.


**Q3.** Read this Worker code. Identify three ways it is wrong, and write the corrected version.


```
// worker.js (broken)
const apiKey = process.env.API_KEY;
const fs = require('fs');

export default {
  async fetch(request) {
    const userData = JSON.parse(fs.readFileSync('./users.json'));
    return new Response(JSON.stringify(userData));
  }
};
```


Hint
The handler receives multiple arguments. Workers do not have a filesystem in the way Node does. The module shape is wrong in two places.


**Answer:**
Three things wrong:


1. **`process.env.API_KEY` at module top-level.** Workers do not have `process`. Configuration arrives through the `env` parameter of the `fetch` handler, not as a module-load-time global. Also, Workers handlers are evaluated once per isolate; reading config inside the handler is normal and not a performance concern (the isolate reuses across requests).


2. **`require('fs')`.** Workers do not have CommonJS, do not have Node's `fs` module, and do not have a filesystem at all. There is no concept of "the local disk on the Worker", Workers run in V8 isolates spawned on demand, with no persistent local state. To bundle static data, you would either embed it as a JS import (which the bundler inlines) or store it in R2 or KV.


3. **Mixed module syntax.** The code uses CommonJS `require` and ESM `export default` in the same file. This does not parse. Workers require ESM throughout.


Corrected version:


```
// worker.ts (corrected)
import users from './users.json';  // bundler inlines this at build time

interface Env {
  API_KEY: string;
}

export default {
  async fetch(request: Request, env: Env): Promise&#x3C;Response> {
    const apiKey = env.API_KEY;
    return new Response(JSON.stringify(users), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
```


The `import users from './users.json'` works because `wrangler` (or the Workers Vite plugin) bundles the JSON as a JavaScript value at build time. For dynamic data, use R2 (`env.MY_BUCKET.get('users.json')`) or KV.


**AI-collaboration sub-question:** This is exactly the kind of code an LLM produces when you ask "write a Cloudflare Worker that reads users from a JSON file with auth." The LLM combines patterns from Node tutorials with the Worker handler signature. What single sentence in your prompt would have prevented all three errors?


**Answer (sub-question):** Add "Do not use any Node APIs (`process`, `require`, `fs`, `http`); use only web-standard APIs and Workers `env` bindings." That single sentence rules out `process.env`, `require`, and `fs.readFileSync`. The remaining work (loading JSON, returning a response) the LLM can do correctly with web APIs.


**Q4.** Install `wrangler` and create a minimal Worker project (`wrangler init` will scaffold one). Run `wrangler dev` and verify you can `curl http://localhost:8787` and get a response. Then modify the Worker to return the request method and path. Verify with `curl -X POST http://localhost:8787/hello`.


**AI-collaboration sub-question:** Suppose you ask Claude "how do I deploy this to Cloudflare?" and it tells you to push to a Git repository connected to Cloudflare Pages. Is that the right answer for a Worker? When would it be the right answer for something else?


Hint
Workers and Pages are different products with different deploy stories. Pages is for static sites with optional server functions. Workers are for general server code. The deploy command is different.


**Answer:**
The script modification:


```
export default {
  async fetch(request: Request): Promise&#x3C;Response> {
    const url = new URL(request.url);
    return new Response(`Method: ${request.method}\nPath: ${url.pathname}\n`);
  }
};
```


`curl -X POST http://localhost:8787/hello` should print `Method: POST\nPath: /hello\n`.


For deployment, `wrangler deploy` is the command for Workers. Cloudflare Pages with Git-push deployment is the right model for static sites or framework-rendered sites (Next.js, Astro, SvelteKit on Pages). Workers Sites and Pages Functions exist at the seam, they overlap conceptually with Workers, but the canonical "I wrote a Worker, how do I ship it" answer is `wrangler deploy`.


The LLM's confusion here is real: in 2026 the Cloudflare deployment story has Workers, Workers Sites, Pages, Pages Functions, and Workers for Platforms, all overlapping. The right answer depends on what you started with. If you ran `wrangler init`, you have a Worker, and `wrangler deploy` is the answer. If you ran `npm create cloudflare`, the tool asks which template; the answer depends on the template.


### Think Deeper


**Q1.** JavaScript's compatibility commitment ("the web does not break") has shaped every TC39 decision for thirty years. Argue that this is an asset. Then argue that it is a liability. Which side do you find more persuasive, and under what circumstances?


**Discussion:** The asset case: anyone deploying JavaScript can be sure it will run on user devices for years, possibly decades. Libraries do not need to ship multiple version-specific builds. Browsers do not need to ship multiple JavaScript engines. The economic value of forward compatibility is enormous; it is one of the reasons the web won as a platform over native applications. Compare to mobile platforms, where iOS and Android break compatibility every few years and developers spend significant effort maintaining version skews.


The liability case: every misfeature is permanent. `var` will outlive every reader of this book. `typeof null === "object"` will outlive the language as we know it. TypeScript and modern JavaScript style guides recommend strict equality, `let`, and ESM, but the bad alternatives remain accessible and continue to appear in LLM training data. The language cannot streamline. It can only grow.


Which is more persuasive depends on your role. A library maintainer (Helena) feels the asset side more strongly, her users span runtimes and Node versions across multiple years. A language designer feels the liability side more strongly, the burden of carrying past mistakes constrains every new feature. A working application developer (Marcus, Priya) probably feels both, with a slight lean toward "asset" because their work depends on shipping into a stable platform.


A reasonable mature view: compatibility is the right commitment for a platform of the web's scope, but it has a cost paid by language designers and educators (it makes JavaScript hard to teach), and that cost is rising as the language ages. The 2026 alternative, TypeScript-by-default for new code, with ESLint/Biome flagging the historical features as warnings, is the working compromise. The language cannot be fixed; the workflow around the language can be tightened.


**Q2.** Compare JavaScript's "won by accident in the browser" story to Python's "won deliberately in scientific computing." Which language's success is more durable, and why?


**Discussion:** JavaScript won by accident, Eich had ten days, the language was the only option in the browser, network effects compounded. Python won by deliberate effort over decades: Guido van Rossum's careful design, the deliberate cultivation of the scientific Python ecosystem (NumPy in 2006, pandas in 2008, the Anaconda distribution, the conda-forge community), the matplotlib-Jupyter-scikit-learn stack, and then deep learning frameworks (PyTorch, TensorFlow) that consolidated AI work onto Python.


The "won by accident" story has a defensive moat: nothing else runs in the browser. The web platform is so large that JavaScript's position is essentially unassailable for client-side code. Server-side JavaScript could be displaced (Go, Rust, Bun's own ambitions), but the client side is locked in.


The "won deliberately" story has a different kind of moat: the ecosystem is irreplaceable. Even if a hypothetical new language were technically superior to Python for scientific computing, the cost of porting NumPy, pandas, scikit-learn, PyTorch, JAX, and the millions of scientific papers built on top of them would be prohibitive. Python's moat is the library ecosystem; JavaScript's moat is the runtime monopoly in browsers.


Both moats are deep. JavaScript's moat depends on the web continuing to exist as a dominant platform; if the world shifted decisively to native mobile or some new substrate, the moat erodes. Python's moat depends on the scientific community continuing to value Python's existing tools more than any successor's improvements; this seems robust for the foreseeable future.


A working programmer's response: learn both. They are not in competition; they are in complementary positions. The thoughtful 2026 engineer is fluent in both Python and TypeScript and uses each where its strengths fit.


**Q3.** This chapter said TypeScript is a "type-system retrofit" that bolts onto an untyped language, and that "the bolts are visible." Argue that this visibility is a feature, not a bug. Then argue the opposite. Which view does the book's author seem to hold, based on the prose?


**Discussion:** Argue for visibility as a feature: TypeScript's seams (`unknown`, `any`, structural typing, discriminated unions, narrowing, `as` assertions) are themselves teachable concepts. They give the programmer fine-grained control over how strictly the type system applies. A language with a built-in type system (Rust, Haskell, Go) does not let you turn off strictness for a single value; TypeScript does, via `any`. This is a power feature. When TypeScript was new (2012-2015), many critics thought structural typing was a hack; in retrospect, it turned out to be exactly the right choice for JavaScript's prototype-based, duck-typed runtime semantics. The retrofit succeeded because it embraced what was already there.


Argue for visibility as a bug: every seam is a place where the type system and the runtime disagree. TypeScript will tell you that a value is `string`; the runtime will hand you `null` because some upstream library lied in its type definitions. `any` is contagious. `as` cast bypasses checks the type system would otherwise enforce. Languages built with types from the start (Rust, OCaml) do not have these escape hatches because they don't need them, the types are the spec, not a layer over the spec.


The book's author's view, reading between the lines of this chapter and the description of Part II: the seams are real and worth understanding, but they are also a fair price for getting a usable type system onto a thirty-year-old untyped language. The chapter mentions "the bolts are visible" in a neutral tone, not as a criticism. Later chapters (especially Ch 5, 9) defend TypeScript-first as the 2026 doctrine, which is incompatible with thinking the retrofit is a fundamental mistake. So: feature, with eyes open. Not religion, not hostility.


## Chapter Summary


JavaScript was a ten-day prototype by Brendan Eich in May 1995, made to look like Java for marketing reasons, made to behave like Scheme and Self for engineering reasons. Once shipped, it became the only language that runs in every browser, which made it the only language anyone could put on the client side of the web. The web's compatibility commitment, the principle that pages from the 1990s must still render in 2026 browsers, means TC39 can add features but never remove them. The quirks you will encounter (`typeof null === "object"`, `==` vs `===`, hoisting, `this`-rebinding) are not mistakes to be cleaned up. They are the language's foundation; the modern features are layered on top.


JavaScript in 2026 runs on a runtime quadrant: Node (the default), Bun (the modern toolchain that some teams also run in production), Deno (TypeScript-native, web-standards-aligned, JSR-publishing), and Cloudflare Workers (the edge runtime built directly on V8 isolates with no Node API surface). Knowing which runtime your code targets is the first question a working JS engineer asks every day. The same intuitive task has different shapes across the runtimes; writing portable JS requires either using runtime-neutral APIs (web standards) or accepting that your code is single-target. This is Thread B, the runtime story we revisit throughout the book.


We met Priya Iyer, the second backend engineer at Lumen Edge, whose Cloudflare-Workers-and-edge-storage stack is the running case for several chapters; we met Marcus Chen at Verdant and Helena Kowalski with her Crucible library briefly, and we will return to them throughout. We saw a first example of Thread C lie #1, an LLM that defaulted to Node-shape Express code when asked to write a Worker, and the prompt discipline that prevents it.


Looking ahead: Chapter 2 builds the mental model that makes JavaScript's quirks coherent. Everything is an object. Functions are values. Prototypes underlie classes. Once you can hold those three ideas in your head, half of JavaScript's apparent strangeness resolves into design choices. Chapters 3 and 4 finish Part I by working out the consequences for values, equality, scope, and `this`. Then Part II takes us into TypeScript.


If you finish Chapter 1 with one feeling, let it be this: JavaScript is genuinely strange, the strangeness is structural, and a thoughtful person can hold the strangeness in their head once they have the right map. The book's promise is the map.

© Socratopia — socratopia.app← PreviousPrefaceNext →The JS Mental Model: Objects, Prototypes, First-Class Functions•*The strangeness is structural but it resolves once you have the right map — Chapter 2 draws that map starting with what class actually does under the hood; want to walk into it together?

Download FreeSocratopia · No reading required · No language barrier