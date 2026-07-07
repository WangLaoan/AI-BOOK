# Chapter 9: Type-Safe RPC — tRPC, Hono RPC, ts-rest


We have REST (Chapters 3–6) and GraphQL (Chapters 7–8). Chapter 12 will set up the decision matrix between them and gRPC; this chapter introduces the third contender for internal APIs in 2026: **type-safe RPC**. The dominant exemplar is tRPC, born around 2020 for the TypeScript-everywhere stack; Hono RPC and ts-rest are the two most-discussed alternatives. We will read tRPC as the contract-first language for the TS-monorepo workload, see how it competes with GraphQL and REST, and walk Workflow 4 (a working tRPC + Hono RPC type-safe API).


Two figures anchor this chapter's design choices: Alex Johansson (tRPC originator, whose original "What if we just shared types between server and client?" framing is the chapter's animating idea) and Yusuke Wada (Hono author, whose stance that HTTP servers should be small, ergonomic, and edge-deployable runs through the Hono examples).


This chapter is the first appearance of our third protagonist, **Maya Sundaram**, platform engineer at Lattice AI. Maya's stack is TypeScript end-to-end, and tRPC + Hono RPC is the internal-API choice. She returns in Chapters 13, 17–19, and 27–29.


## 9.1 What "Type-Safe RPC" Means


A type-safe RPC framework provides:


1. **Server-side definition** of procedures (functions exposed over the network), with TypeScript types for inputs and outputs.
2. **Client-side calling** of those procedures with full end-to-end type inference. The client knows, at compile time, what each procedure takes and returns.
3. **Transport** over HTTP (typically POST with JSON), WebSocket, or both. Transport is largely invisible to the developer.
4. **No code generation step.** The server's types flow to the client through TypeScript's structural typing (the rule that two types are compatible if their shapes match, regardless of nominal naming — a property TS shares with Go interfaces but contrasts with Java/C# nominal generics), not through a separate codegen pipeline.


The "no codegen" property is what distinguishes tRPC from OpenAPI-based SDK generation. OpenAPI requires a build step (`openapi-generator-cli generate`); the generated SDK is a separate artifact. tRPC uses TypeScript's type system to import the server's types directly into the client as type-only imports (which are erased at runtime). The client and server share their TypeScript types via the source tree (typically a monorepo), and the client's call site is type-checked against the server's procedure definitions at compile time.


The cost: this only works when the client and server are both in TypeScript and share a build tree (or at least share npm packages). For polyglot or cross-organization use, the property doesn't hold and a real schema-and-codegen workflow (gRPC, OpenAPI) is needed. tRPC is unapologetically *internal* TypeScript-shop technology.


## 9.2 A Minimal tRPC Example


Server-side procedure definition:


```
// server/router.ts
import { initTRPC } from "@trpc/server";
import { z } from "zod";

const t = initTRPC.create();

export const appRouter = t.router({
  charge: t.router({
    create: t.procedure
      .input(z.object({
        customerId: z.string(),
        amount: z.number().int().positive(),
        currency: z.string().length(3),
        source: z.string(),
        idempotencyKey: z.string()
      }))
      .mutation(async ({ input }) => {
        // Business logic here
        const result = await chargesService.create(input);
        return result; // typed by chargesService's return type
      }),

    get: t.procedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return chargesService.get(input.id);
      }),

    list: t.procedure
      .input(z.object({
        customerId: z.string().optional(),
        cursor: z.string().optional(),
        limit: z.number().int().min(1).max(100).default(20)
      }))
      .query(async ({ input }) => {
        return chargesService.list(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
```


Client-side calling:


```
// client/payments.ts
import { createTRPCClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../server/router";

const client = createTRPCClient&#x3C;AppRouter>({
  links: [httpBatchLink({ url: "https://api.lattice.example.com/trpc" })]
});

// Type-safe call:
const charge = await client.charge.create.mutate({
  customerId: "cus_abc",
  amount: 4999,
  currency: "USD",
  source: "src_xyz",
  idempotencyKey: "ik_unique"
});
// `charge` is fully typed: TypeScript knows its shape from the server.

const page = await client.charge.list.query({ customerId: "cus_abc", limit: 50 });
// `page` is typed; IDE completion shows `.data`, `.nextCursor`, etc.
```


The `type AppRouter = typeof appRouter` export is the contract. The client imports it as a type-only import; at runtime no router code reaches the client. At compile time, the client knows every procedure, its input shape, and its return shape.


The input validation is via [Zod](https://zod.dev/), which doubles as a runtime validator and a TypeScript type-inference source. The Zod schema `z.object({ ... })` produces a TypeScript type via `z.infer&#x3C;typeof schema>` that the procedure's input parameter is typed to. The same schema validates incoming requests at runtime, returning structured errors on validation failures.


### Thread B Sidebar: Fetch a User's Orders — the tRPC Shape


The same "fetch a user's orders" operation we sketched in REST (Chapter 4) and GraphQL (Chapter 7), in tRPC:


```
// Server (procedures composed in the orders sub-router)
const ordersRouter = t.router({
  list: t.procedure
    .input(z.object({
      userId: z.string().min(1),
      cursor: z.string().optional(),
      limit: z.number().int().min(1).max(100).default(20),
      status: z.enum(["pending", "fulfilled", "cancelled"]).optional(),
    }))
    .query(async ({ input, ctx }) => {
      await assertCanReadOrders(ctx.actor, input.userId);
      const { rows, nextCursor } = await ctx.db.listOrders(input);
      return { data: rows, nextCursor };
    }),
});

// Client
const page = await client.orders.list.query({
  userId: "usr_abc",
  limit: 20,
  status: "fulfilled",
});
// `page.data` is Order[]; `page.nextCursor` is string | null. Both typed at the call site.
```


What changes from REST and GraphQL:


- No URL, no schema file: the procedure name (`orders.list`) and the Zod input schema are the contract. The client sees the input and return types via a type-only import of `AppRouter`.
- Cursor pagination semantics identical to Chapter 4; the wire is JSON-over-HTTP under the hood.
- Authorization sits in `ctx`; errors are thrown as `TRPCError` (mapped to HTTP status codes by the adapter, retaining the structured `code`/`message`/`data` shape).


This is the inside-the-monorepo TS shape; for polyglot exposure of the same operation, Chapter 10 shows the gRPC shape.


## 9.3 What tRPC Gets Right


1. **End-to-end type safety without codegen.** Renaming a server field renames the client call site automatically (with TypeScript's "Rename Symbol" propagating through the type-only import). No codegen step; no out-of-sync SDK; no version drift.


2. **Excellent developer experience.** IDE completion works against server procedures by their actual names; calls fail to compile if the input shape is wrong; the round-trip from server change to client call site is seconds, not minutes.


3. **Zod (or Yup / Valibot) integration for input validation.** The validation schema is the input contract. Runtime errors for invalid inputs are structured and consistent.


4. **Batching.** The `httpBatchLink` batches multiple client calls in the same tick into one HTTP request, reducing round trips for highly-relational client code.


5. **WebSocket subscriptions.** Procedures of type `subscription` return an `Observable` over WebSockets, suitable for real-time feeds.


6. **Lightweight.** The server is a thin layer on Express, Fastify, Next.js API routes, or Hono. No GraphQL gateway, no schema language to learn, no resolver dispatch overhead.


## 9.4 What tRPC Doesn't Get Right


1. **TypeScript-only.** This is the deal-breaker for cross-language consumers. If your mobile app is in Swift, your data pipeline is in Python, or your enterprise customer is on Java, tRPC is unavailable. You ship a separate REST or gRPC surface for them.


2. **Monorepo-coupling.** The type-only import requires the client and server to share a source tree (or at least the types via an npm package). Across organizations, this is awkward; across a single shop's monorepo, it is natural.


3. **No standard schema artifact.** There is no OpenAPI document, no .proto file. The "schema" is TypeScript types, which is fine for TypeScript consumers but offers nothing for documentation tools, API explorers, or non-TS clients. (tRPC-OpenAPI extensions exist and partially close this gap.)


4. **Versioning is unsolved.** tRPC has no built-in deprecation model; you handle versioning via parallel procedures (`charge.create.v1`, `charge.create.v2`) or by branching in business logic. This is fine for internal use where coordinated deployment is possible; harder for surfaces with external consumers.


5. **Observability and tooling lag.** Per-operation tracing, latency histograms by procedure name, and error-rate dashboards exist but are less polished than for REST or GraphQL.


The summary: tRPC wins the internal-TS-everywhere niche by a wide margin. Outside that niche, it has structural limitations.


## 9.5 Hono RPC: The Other End of the Spectrum


Hono is a lightweight Web Standards-based web framework (Cloudflare Workers, Deno, Bun, Node.js). Hono RPC is its companion type-safe client.


The difference from tRPC: Hono RPC routes are *plain HTTP routes* (with paths and methods); the type safety is on top of them. The contract is a Hono `app` object; the client uses `hc&#x3C;typeof app>` to construct a type-safe HTTP client.


A Hono RPC route:


```
// server/app.ts
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono()
  .post(
    "/charges",
    zValidator("json", z.object({
      customerId: z.string(),
      amount: z.number().int().positive(),
      currency: z.string().length(3),
      source: z.string(),
      idempotencyKey: z.string()
    })),
    async (c) => {
      const input = c.req.valid("json");
      const charge = await chargesService.create(input);
      return c.json(charge);
    }
  )
  .get(
    "/charges/:id",
    async (c) => {
      const id = c.req.param("id");
      const charge = await chargesService.get(id);
      return c.json(charge);
    }
  );

export type AppType = typeof app;
```


Hono RPC client:


```
// client/payments.ts
import { hc } from "hono/client";
import type { AppType } from "../server/app";

const client = hc&#x3C;AppType>("https://api.lattice.example.com");

// Type-safe HTTP call:
const res = await client.charges.$post({
  json: {
    customerId: "cus_abc",
    amount: 4999,
    currency: "USD",
    source: "src_xyz",
    idempotencyKey: "ik_unique"
  }
});
const charge = await res.json();
```


The differences from tRPC:


- **HTTP-native paths.** `POST /charges`, not `client.charge.create`. The wire is REST-shaped; intermediaries (load balancers, caches, gateways) see normal HTTP traffic.
- **Standard fetch response.** The client returns a `Response` object; the developer calls `.json()` or `.text()` as appropriate. This is slightly more verbose than tRPC's direct return but follows web standards.
- **Edge-friendly.** Hono is designed for edge runtimes (Cloudflare Workers, Vercel Edge, Deno Deploy); the small runtime footprint matters there.


Hono RPC is what Maya uses for Lattice AI's *public-facing* internal API surface (the API her platform exposes to enterprise customers). The HTTP-native shape integrates with customer gateways and observability without translation. She uses tRPC internally for service-to-service calls within the LLM platform itself, where the procedure-call ergonomics dominate.


## 9.6 ts-rest: Contract-First Type-Safe RPC


ts-rest is the third option: a contract-first library where the API contract is a TypeScript object using a small DSL (compatible with Zod schemas), and the server and client are generated from the contract.


A ts-rest contract:


```
// shared/contract.ts
import { initContract } from "@ts-rest/core";
import { z } from "zod";

const c = initContract();

export const chargesContract = c.router({
  create: {
    method: "POST",
    path: "/charges",
    body: z.object({
      customerId: z.string(),
      amount: z.number().int().positive(),
      currency: z.string().length(3),
      source: z.string(),
      idempotencyKey: z.string()
    }),
    responses: {
      201: z.object({ id: z.string(), amount: z.number(), status: z.enum(["succeeded", "failed", "pending"]) }),
      422: z.object({ type: z.string(), title: z.string(), code: z.string() })
    }
  },
  get: {
    method: "GET",
    path: "/charges/:id",
    pathParams: z.object({ id: z.string() }),
    responses: {
      200: z.object({ id: z.string(), amount: z.number(), status: z.enum(["succeeded", "failed", "pending"]) }),
      404: z.object({ type: z.string(), title: z.string() })
    }
  }
});
```


Server implementations match the contract; clients consume the contract directly via type imports. The difference from tRPC: ts-rest's contract is the standalone artifact; it can be shared independently of the server implementation, can be documented with auto-generated OpenAPI, and supports response-status-typed returns (the client knows that a 201 has shape X and a 422 has shape Y).


ts-rest is the choice when:


- You want **explicit HTTP semantics** (paths, methods, status codes) preserved in the contract.
- You want **automatic OpenAPI generation** for documentation and non-TS consumers.
- You want **typed response status codes** rather than tRPC's flatter return-or-throw model.


ts-rest is less ergonomic for pure-TS-monorepo cases (you write more contract boilerplate) but produces cleaner public APIs when needed.


## 9.7 When tRPC vs Hono RPC vs ts-rest


A decision rubric for internal type-safe RPC in TS:


| Property | tRPC | Hono RPC | ts-rest |
|---|---|---|---|
| End-to-end TS typing | ✓ | ✓ | ✓ |
| HTTP-native wire | partial | ✓ | ✓ |
| Standalone contract | no | no | ✓ |
| Auto OpenAPI generation | extension | extension | ✓ |
| Subscriptions / WS | ✓ | partial | no |
| Edge runtime fit | partial | ✓ | partial |
| Boilerplate level | low | low | medium |


For Maya's stack at Lattice AI:


- **tRPC** for service-to-service calls within the platform (low boilerplate; subscription support useful for inference progress streaming).
- **Hono RPC** for the customer-facing internal API where edge deployment matters.
- **ts-rest** for the rare external-customer integration that needs both TS-type-safety on her side and OpenAPI on the customer's side.


This is not a forced choice. Many shops use one and live happily. The point of the rubric is that the three have genuinely different sweet spots; do not pick one as universal.


## 9.8 Workflow 4: A Working tRPC + Hono RPC API


The promised Workflow 4: a complete type-safe internal API for Lattice AI's inference-job orchestration.


**The domain.** Lattice AI customers submit inference jobs; the platform queues them, runs them on GPUs, returns results. The internal API exposes job submission, status, and result fetch.


**Internal (tRPC) — service-to-service within the platform.**


```
// platform/internal/router.ts
import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { observable } from "@trpc/server/observable";

const t = initTRPC.create();

export const internalRouter = t.router({
  job: t.router({
    submit: t.procedure
      .input(z.object({
        customerId: z.string(),
        model: z.enum(["claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5-20251001"]),
        prompt: z.string(),
        maxTokens: z.number().int().min(1).max(1000000).default(1024)
      }))
      .mutation(async ({ input }) => {
        const job = await jobService.submit(input);
        return { jobId: job.id, status: job.status };
      }),

    get: t.procedure
      .input(z.object({ jobId: z.string() }))
      .query(async ({ input }) => {
        return jobService.get(input.jobId);
      }),

    streamProgress: t.procedure
      .input(z.object({ jobId: z.string() }))
      .subscription(({ input }) => {
        return observable&#x3C;{ status: string; tokensGenerated: number }>((emit) => {
          const unsubscribe = jobService.onProgress(input.jobId, (progress) => {
            emit.next(progress);
            if (progress.status === "complete" || progress.status === "failed") emit.complete();
          });
          return () => unsubscribe();
        });
      })
  })
});

export type InternalRouter = typeof internalRouter;
```


**Customer-facing (Hono RPC) — at the edge.**


```
// platform/edge/app.ts
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { internalRouter } from "../internal/router";

const app = new Hono()
  .post(
    "/v1/inference/jobs",
    zValidator("json", z.object({
      model: z.enum(["claude-opus-4-7", "claude-sonnet-4-6", "claude-haiku-4-5-20251001"]),
      prompt: z.string(),
      maxTokens: z.number().int().min(1).max(1000000).default(1024)
    })),
    async (c) => {
      const customerId = c.get("customerId"); // from auth middleware
      const input = c.req.valid("json");
      const result = await internalRouter.createCaller({}).job.submit({ customerId, ...input });
      return c.json(result, 201);
    }
  )
  .get(
    "/v1/inference/jobs/:id",
    async (c) => {
      const id = c.req.param("id");
      const job = await internalRouter.createCaller({}).job.get({ jobId: id });
      return c.json(job);
    }
  );

export type AppType = typeof app;
```


The customer-facing edge service is a thin Hono RPC wrapper over the internal tRPC router. Authentication is handled by Hono middleware; the customer-facing endpoints validate and pass through to internal procedures. The internal procedures are tRPC-typed across the service mesh; the customer-facing endpoints are HTTP-typed and documentable.


A customer's client:


```
import { hc } from "hono/client";
import type { AppType } from "@lattice/edge";

const lattice = hc&#x3C;AppType>("https://api.lattice.example.com");

const job = await (await lattice.v1.inference.jobs.$post({
  json: { model: "claude-opus-4-7", prompt: "Summarize this transcript...", maxTokens: 2048 }
})).json();

console.log(job.jobId);
```


This is Workflow 4. Type safety end-to-end internally; HTTP-native at the edge; standard fetch from the customer's perspective.


## 9.9 AI Consumer Lens: tRPC and Agents


Agents are not natural tRPC consumers. They are not TypeScript; they do not share a build tree with the server; they cannot use the type-only import that gives tRPC its ergonomic edge. For the agent surface, tRPC's benefits do not apply.


Maya's pragmatic 2026 stance: **expose the agent surface as MCP tools** (Chapter 27), backed by tRPC procedures internally. The agent reads MCP tool schemas; the MCP server is a thin tRPC client that translates tool calls into procedure calls. The agent sees JSON Schema for inputs and outputs; the server gets type safety. Both consumers are served.


```
[Agent]  -->  [MCP server]  -->  [tRPC procedure]  -->  [database]
            (JSON Schema)     (TS types)
```


The translation from tRPC procedures to MCP tool schemas is straightforward when the procedure's input is a Zod schema: Zod-to-JSON-Schema conversion is a library function. The MCP tool name is the procedure path (`job.submit` becomes `tool: job_submit`). The tool's input schema is the procedure's Zod input converted to JSON Schema.


In this design, tRPC is the developer-facing internal contract; MCP is the agent-facing external contract. The two coexist; neither needs to compromise. Chapter 27 will deepen the MCP side.


## 9.X Exercises


### Concept Check


**Q1.** Why is tRPC "internal TypeScript only" rather than a universal protocol?


Hint
What does the client need to call a tRPC procedure?


**Answer:** tRPC's type safety depends on the client *importing the server's TypeScript types* (`type AppRouter = typeof appRouter`). This requires the client to be TypeScript and to share a build tree or npm package with the server. Across languages (Swift, Kotlin, Python, Go) the type import is unavailable; tRPC degrades to a typeless HTTP-RPC client. Across organizational boundaries (a third party building against your API), the type-only import is awkward (you publish an SDK package; the third party installs it; the version drift problem returns).


The constraint is structural: tRPC is built on TypeScript's structural typing, and structural typing crosses neither language boundaries nor most organizational ones.


**Q2.** Hono RPC and tRPC both give end-to-end TypeScript type safety. Name two situations where Hono RPC is preferable.


Hint
Think about wire shape and runtime environment.


**Answer:**


1. **Edge runtime deployment.** Hono is designed for Cloudflare Workers, Deno Deploy, Bun, and other edge runtimes with small runtime footprints. tRPC works on edges but is heavier; for cold-start-sensitive deployments, Hono wins.


2. **HTTP-native intermediaries.** Hono RPC routes are normal HTTP paths and methods (`POST /charges`, `GET /charges/:id`). API gateways, CDNs, observability platforms, and rate limiters key on URL and method; they work out of the box. tRPC's batched RPC endpoint at `/trpc` is opaque to these intermediaries; you lose URL-keyed observability and caching.


A third (less central): when your team is comfortable with HTTP semantics and writes documentation in HTTP terms, Hono RPC reads more naturally; tRPC's `client.foo.bar.mutate(...)` is a different mental model.


**Q3.** Why does ts-rest exist alongside tRPC? What use case does it serve?


Hint
Standalone contracts; auto OpenAPI; typed status codes.


**Answer:** ts-rest exists for the case where the API contract is a *first-class artifact* separable from the server implementation. tRPC's contract is `typeof appRouter`, which is tightly bound to the server source; ts-rest's contract is a standalone TypeScript object that the server, the client, and the OpenAPI generator all consume independently.


The use cases:


1. **External-facing TS APIs.** The contract can be shared with external consumers as a TypeScript package, and an auto-generated OpenAPI document serves non-TS consumers from the same source of truth.


2. **Typed response status codes.** ts-rest types each response status code separately (`201 → shape A; 422 → shape B`), letting the client branch on status with type safety. tRPC flattens success/failure into a single return-or-throw model.


3. **Documentation-first cultures.** Teams that want the API spec in a single reviewable artifact (rather than spread across procedure definitions) prefer ts-rest's centralized contract.


The cost of ts-rest: more boilerplate per endpoint than tRPC; less natural for pure-internal use cases. The choice is a workload question, not a quality question.


### Application Problems


**Q1.** Convert the following tRPC procedure to a Hono RPC route. Identify what changes and what stays the same.


```
// tRPC
const router = t.router({
  user: t.router({
    get: t.procedure
      .input(z.object({ id: z.string() }))
      .query(async ({ input }) => {
        return userService.get(input.id);
      })
  })
});
```


Hint
The Zod schema and the business logic stay; the wire shape changes.


**Answer:**


```
// Hono RPC
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono()
  .get(
    "/users/:id",
    zValidator("param", z.object({ id: z.string() })),
    async (c) => {
      const { id } = c.req.valid("param");
      const user = await userService.get(id);
      return c.json(user);
    }
  );

export type AppType = typeof app;
```


**What changes:**


- **Wire shape.** `client.user.get.query({id})` becomes `GET /users/:id` on the HTTP layer. Intermediaries see a normal GET request.
- **Path parameter location.** tRPC put `id` in the input object; Hono moves it to the URL path (`:id`).
- **Response wrapping.** tRPC returned the user directly; Hono wraps it in `c.json(user)`.


**What stays:**


- **Input validation via Zod.** Same Zod schema; same runtime validator behavior.
- **Business logic.** `userService.get(id)` is unchanged.
- **Type safety end-to-end.** The Hono RPC client gets the same TypeScript types as the tRPC client; the inference works through the `AppType` export rather than the `AppRouter` export.


The conversion is mechanical when the Zod schemas are well-factored. The point of the exercise is to see that tRPC and Hono RPC are stylistically different but functionally close; the choice between them is mostly about wire shape and runtime fit, not about substance.


**Q2.** A teammate proposes using tRPC for a new public API. Critique the proposal and recommend an alternative if appropriate.


Hint
Think about who the consumers are and what languages they will be in.


**Answer:** **Critique:**


1. **Public APIs have unknown consumers in unknown languages.** A public API for a SaaS product will be consumed by developers in TypeScript, Python, Ruby, Go, Java, Swift, and more. tRPC's TypeScript-only type benefit serves only the TS subset; everyone else gets a typeless HTTP-RPC client and a worse experience than they would get from REST or gRPC.


2. **Public APIs have integration tooling expectations.** Customers expect: a published OpenAPI document; SDKs in their language (generated or hand-written); an API explorer (Stripe-style "try it now" in docs); cURL-friendly endpoints. tRPC's wire shape (batched RPC at `/trpc`) is awkward for the API-explorer use case and unfamiliar to most integrators.


3. **Public APIs have long-lived integrations.** Customers integrate against the API once and then stay; the publisher cannot easily ask them to upgrade to a new client library every quarter. tRPC's lack of a standalone schema artifact makes long-term contract stability harder to enforce.


**Recommendation:** REST with OpenAPI 3.1 + auto-generated SDKs (Speakeasy, Stainless, Fern) in the major languages. This gives external consumers an industry-standard wire shape, language-native SDKs in their stack, and the documentation tooling they expect. Internally, the team can still use tRPC for service-to-service calls; the public API is a separate, REST-shaped surface that the tRPC services back.


An alternative recommendation: if the team specifically wants type safety in TS clients and standardness in everyone else's, **ts-rest** is the bridge. The contract is a standalone TS artifact; the OpenAPI generator produces docs and SDKs for non-TS consumers; TS consumers consume the contract directly. This is more boilerplate than pure tRPC but is the better fit for a TS-favoring public API.


**Q3.** Sketch the MCP tool schema generated from this tRPC procedure:


```
job.submit: t.procedure
  .input(z.object({
    customerId: z.string(),
    model: z.enum(["claude-opus-4-7", "claude-sonnet-4-6"]),
    prompt: z.string(),
    maxTokens: z.number().int().min(1).max(1000000).default(1024)
  }))
  .mutation(...)
```


Hint
Map the Zod schema to JSON Schema; pick a tool name from the procedure path.


**Answer:**


```
{
  "name": "job_submit",
  "description": "Submit an inference job for processing.",
  "inputSchema": {
    "type": "object",
    "required": ["customerId", "model", "prompt"],
    "properties": {
      "customerId": { "type": "string" },
      "model": {
        "type": "string",
        "enum": ["claude-opus-4-7", "claude-sonnet-4-6"]
      },
      "prompt": { "type": "string" },
      "maxTokens": {
        "type": "integer",
        "minimum": 1,
        "maximum": 1000000,
        "default": 1024
      }
    }
  }
}
```


The Zod schema is translated mechanically to JSON Schema (the `@anatine/zod-to-json-schema` library or equivalent does this). The procedure path `job.submit` becomes the snake-case tool name `job_submit`. The description is the procedure's documentation comment, if present, or a generated stub.


For the agent's wrapping MCP server, calling the tool means making an internal tRPC call:


```
async function callTool(name: string, args: any) {
  if (name === "job_submit") {
    return internalRouter.createCaller({}).job.submit(args);
  }
  // ... other tools
}
```


The agent sees JSON Schema; the server gets TS type safety. This is the bridge pattern between MCP and tRPC.


### Think Deeper


**Q1.** tRPC's design assumes a TS monorepo and falls apart outside that niche. Is this a fundamental constraint, or could a "tRPC for polyglot systems" succeed?


**Discussion:** The constraint is fundamental in the strict sense: tRPC's no-codegen property depends on TypeScript's structural typing. Across languages with different type systems (Go's nominal types, Python's dynamic typing, Rust's traits), the type-only import is not available; the developer must serialize types to a schema artifact (Protobuf, JSON Schema) and re-import them on the consumer side, which is *exactly* what gRPC and OpenAPI codegen already do.


A "polyglot tRPC" reduces to a schema-and-codegen workflow with TS as one of many supported clients, which is what tRPC-OpenAPI extensions already provide (and what gRPC has done since 2015). The thing that makes tRPC ergonomic for TS specifically — type-only import without codegen — is what cannot generalize.


A more interesting question: is the TS niche big enough to justify tRPC as a permanent fixture? Yes. The TS-everywhere stack (Next.js + Hono / tRPC + Postgres) is a major architectural pattern in 2026 for product teams, and tRPC's ergonomic win is enough to make it the default within that niche. It does not have to win outside the niche to be valuable.


**Q2.** GraphQL solves the same problem (typed end-to-end API) at the wire level, requiring no language-specific type imports. Why don't TS shops adopt GraphQL instead of tRPC?


**Discussion:** Three reasons:


1. **Operational complexity.** GraphQL brings a schema language, a query parser, resolver dispatch, N+1 mitigations, query-cost analysis, persisted queries, federation considerations — most of which a small TS shop doesn't need. tRPC is two function calls and a Zod schema. The ergonomic delta at small scale is large.


2. **Type safety is delivered differently.** GraphQL gives you type safety via codegen against the schema (graphql-codegen). The codegen step is the cost; the generated SDK is the artifact. tRPC skips both. For a team that values "no build step between server change and client call site," tRPC is a tighter loop.


3. **GraphQL's strength isn't the dominant problem.** GraphQL excels at multi-client aggregation; in a TS-everywhere monorepo with one or two clients, the aggregation benefit is small. The features that earn GraphQL's complexity don't fire.


Many TS shops do adopt GraphQL, when their workload tilts toward aggregation. The point is that tRPC is the better fit for many TS shops *not* because GraphQL is bad but because GraphQL's costs exceed its benefits at that scale.


**Q3.** Suppose tRPC keeps growing in adoption and becomes the de facto internal API standard for new TS-everywhere products. What second-order effects on the broader API ecosystem do you predict?


**Discussion:** Several plausible second-order effects:


1. **GraphQL retreats further to the multi-client aggregation niche.** Without internal TS shops to fuel its adoption, GraphQL becomes more clearly a specialized tool — used by Shopify-shaped products that need multi-client aggregation, less common in everyday backend choice. The 2018-era "GraphQL everywhere" claims fade.


2. **REST + OpenAPI hardens for public APIs.** Internal TS use cases migrate to tRPC; REST becomes more clearly the public-API standard. OpenAPI tooling (SDK generators, contract testing, mock servers) gets more investment because that's where the standardization payoff is.


3. **Polyglot teams adopt gRPC.** With internal TS shops on tRPC and TS-everywhere niches dominant, polyglot internal systems (Go + Python + Rust + Java backends) gravitate to gRPC for the codegen + typing + binary-efficiency stack. This is roughly where we already are; the trend continues.


4. **MCP becomes the cross-cutting agent surface.** Regardless of underlying internal protocol (tRPC, GraphQL, gRPC, REST), the agent surface unifies at MCP. The "what protocol do you use internally" question becomes orthogonal to the "what does the agent see" question.


5. **Schema-language wars settle.** OpenAPI for REST, Protobuf for gRPC, GraphQL SDL for GraphQL, TS types for tRPC, MCP JSON Schemas for agents — the field becomes a set of complementary schema languages with clear niches, rather than a contest where one displaces all others. This is roughly the 2026 reality already; the trend reinforces.


A defensible reading: the next five years see fewer protocol revolutions and more *fit-for-purpose* protocol adoption, with the four bindings of contract-first/versioning-default/failure-first/AI-era-threaded as the cross-cutting disciplines. tRPC's success contributes to this stabilization rather than disrupting it; it occupies a clear niche and lets adjacent niches stabilize too.


## Chapter Summary


This chapter introduced type-safe RPC as the third internal-API option for TypeScript-everywhere shops in 2026. tRPC is the dominant exemplar: server procedures expose TS types via `typeof appRouter`; clients import the types and call procedures with full end-to-end type inference; no codegen step. Hono RPC offers similar typing with HTTP-native paths and methods, edge-runtime friendliness, and intermediary compatibility. ts-rest separates the contract from the implementation, supports auto OpenAPI generation, and types response status codes.


What tRPC gets right: ergonomic dev experience, runtime + compile-time validation via Zod, batching, subscriptions, lightweight runtime. What it doesn't: TypeScript-only, monorepo-coupling, no standalone schema artifact, weak versioning story, lagging observability tooling.


Maya Sundaram at Lattice AI uses all three: tRPC internally for service-to-service, Hono RPC for customer-facing edge APIs, ts-rest for the rare external integration needing both TS and OpenAPI. The three are not in competition for the same problem; they have genuinely different sweet spots.


Workflow 4 walked a complete tRPC + Hono RPC API for Lattice AI's inference-job orchestration: tRPC procedures internally with subscription support for progress streaming; Hono RPC at the edge with REST-shaped HTTP semantics; customer clients consume the edge surface via the type-only import.


The AI Consumer Lens: agents are not natural tRPC consumers (no TS type import). The 2026 pattern is to expose the agent surface as MCP tools backed by tRPC procedures; Zod schemas convert to JSON Schemas for the MCP layer. Both consumers are served.


Looking ahead, Chapters 10–11 turn to gRPC for the binary-protocol, cross-language case. Chapter 12 assembles the decision matrix comparing REST, GraphQL, gRPC, and tRPC. By the end of Part IV we have the full set of protocol options; Parts V and VI then move beyond synchronous APIs to event-driven communication, real-time, webhooks, and sagas.


Looking back, this chapter applied the four bindings to a new technology family. Contract-first: the procedure definitions are the contract, with Zod schemas as input validators. Versioning-default: parallel procedures or branching by version. Failure-first: Zod schemas validate inputs and return structured errors; procedures throw `TRPCError` with codes that map to HTTP status. AI-era: the MCP-on-top pattern serves agents without compromising the TS-internal ergonomics.

© Socratopia — socratopia.app← PreviousGraphQL at Scale: Federation, N+1, Persisted QueriesNext →gRPC Mental Model + Protobuf•*Maya doesn't pick one and ditch the others — she uses all three at Lattice AI for different surfaces, plus MCP on top for agents. Want to map your own product surfaces against this rubric together?

Download FreeSocratopia · No reading required · No language barrier