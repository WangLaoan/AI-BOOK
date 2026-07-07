# Chapter 3: REST Principles and Richardson Maturity Honestly


In 2000, Roy Fielding submitted his doctoral dissertation, *Architectural Styles and the Design of Network-based Software Architectures*. Chapter 5 of that dissertation, "Representational State Transfer (REST)," gave the web's dominant architectural style its name and its formal description. Twenty-six years later, REST is the term of art for "an HTTP API that uses URLs for resources and HTTP methods for operations," but most APIs called REST are not REST in Fielding's sense. The gap between Fielding's REST and what the industry calls REST is one of the most consequential, and most misunderstood, areas of API design. This chapter is about closing the gap honestly.


We will read Fielding's six constraints, walk Leonard Richardson's maturity model (the most widely cited reading of REST in practice), and arrive at a defensible position: most APIs in 2026 should aim for Richardson Level 2 with disciplined extensions, and Level 3 (HATEOAS) is the most-honored-in-breach principle in API design. We will explain why Level 3 is uncommon, why it nevertheless has surviving advocates, and where its principles still apply even when its mechanics do not.


A note on voice: this chapter borrows from Roy Fielding — precise about terminology, suspicious of fashion, willing to say "most of what people call X is not X." Fielding's 2008 essay *REST APIs must be hypertext-driven* sets the tone we use here — direct, technical, willing to correct industry misuse of the term he coined.


## 3.1 Fielding's Six Constraints


Fielding does not define REST as a set of rules; he defines it as an *architectural style*, derived from six constraints applied to a network-based system. Each constraint is itself the absence of certain assumptions. The style emerges as the intersection. We list the six, briefly, with a 2026 reading.


**Constraint 1: Client-Server.** Separate concerns: the user interface (client) and the data storage (server) evolve independently. By 2026 this is unremarkable; every web API satisfies it. The constraint was directed at the 1990s-era practice of distributing user interface code with the data, which is no longer common.


**Constraint 2: Stateless.** Each request from client to server contains all the information needed to understand and process it. The server keeps no session state about the client between requests. In practice, this is the constraint that makes API servers horizontally scalable: any server can handle any request. The constraint is sometimes relaxed for performance (server-side caches of authorization decisions) but the *logical* contract remains: a request alone, plus the server's persistent state, is sufficient. We will see in Chapter 24 how OAuth bearer tokens express statelessness elegantly: the token carries the identity, no session lookup required.


**Constraint 3: Cacheable.** Responses must explicitly or implicitly indicate whether they are cacheable, so clients (and intermediaries) can reuse them. HTTP gives us `Cache-Control`, `ETag`, `Last-Modified`, and the conditional-request machinery. In practice, most modern APIs use these headers far less than they could; we will revisit this in Chapter 25 when we cover gateways and CDN caching of API responses.


**Constraint 4: Uniform Interface.** The defining constraint of REST. Resources are addressed by URLs. Resources are manipulated through representations (JSON, XML, MessagePack) carried in requests and responses. Messages are self-describing (the `Content-Type` header tells the recipient how to parse the body). And — the controversial one — *hypermedia as the engine of application state* (HATEOAS): clients navigate the application by following links embedded in responses, not by hard-coding URL patterns.


**Constraint 5: Layered System.** A client cannot tell whether it is connected to the end server or an intermediary (a CDN, a load balancer, an API gateway). The constraint allows for the entire ecosystem of intermediaries that the web has developed; in 2026, every serious API has at least a load balancer and usually a gateway in front of it.


**Constraint 6: Code-on-Demand (optional).** Servers may extend client functionality by transferring executable code (JavaScript). This is the only optional constraint, and the web obviously satisfies it for browsers. For machine-to-machine APIs it is rarely relevant.


The interesting constraints for API design are Stateless, Cacheable, and especially Uniform Interface. The next section walks the uniform-interface constraint as Richardson's maturity model reads it, which is the most common way the industry encounters REST.


## 3.2 Richardson's Maturity Model


Leonard Richardson, in a 2008 talk and follow-on writing, proposed a four-level model for how "RESTful" an API is. The model is not Fielding's; Fielding has been ambivalent about it. It is, however, the most widely used framework for talking about REST in practice, and it gives us useful vocabulary.


**Level 0: The Swamp of POX.** "Plain Old XML" over HTTP. One endpoint, one HTTP method (typically POST), every operation tunneled through the body. This is RPC over HTTP with HTTP used as a transport, not as an architecture. SOAP, in its early-2000s deployments, was Level 0. The criticism is not that Level 0 is wrong (it works) but that it ignores everything HTTP provides above the transport layer.


**Level 1: Resources.** The API distinguishes resources. `POST /users` creates a user; `POST /users/{id}/orders` creates an order for a user; these are different endpoints addressing different resources. But Level 1 still uses POST for everything; the HTTP method is not part of the semantic.


**Level 2: HTTP Verbs.** The API uses HTTP methods semantically. `GET /users/{id}` reads; `POST /users` creates; `PUT /users/{id}` replaces (though PATCH is now the more common update method in practice; we develop this in Chapter 4); `PATCH /users/{id}` partially updates; `DELETE /users/{id}` removes. The verbs carry the semantics, which in turn enables caching (GET is cacheable), retry safety (GET, PUT, DELETE are idempotent), and intermediary policy (a gateway can rate-limit writes differently from reads). This is where most APIs in the wild operate, and where the rest of Part II will focus.


**Level 3: Hypermedia (HATEOAS).** Responses include links to related resources and to the next operations the client can perform. The client navigates the API by following links rather than by hard-coding URL templates. A `GET /users/{id}` response includes links to `self`, `orders`, `edit`, `delete`; a `GET /orders/{id}` response includes links to `customer`, `items`, `pay`, `cancel`. The intent is that the client need not know URL patterns; it only needs to know which link relations to follow.


We will spend the rest of this section on Level 3, because it is the most contested and the least well-understood level.


### Why Level 3 Is Honored in Breach


Hypermedia controls were the centerpiece of Fielding's REST. In his 2008 essay *REST APIs must be hypertext-driven*, he wrote: *"if the engine of application state (and hence the API) is not being driven by hypertext, then it cannot be RESTful and cannot be a REST API."* By this definition, most APIs called REST in 2026 are not REST APIs. Stripe is not. Twilio is not. Most internal microservices are not. None of them is hypertext-driven; all of them require the client to know URL templates.


So what happened? Why did the industry adopt the name "REST" while ignoring the central constraint?


Several reasons, none of them stupid. First, **typed clients beat dynamic clients in practice**. The HATEOAS model assumes a client that can interpret link relations and make decisions about what to follow, which works well for a human browsing a web site but works badly for a Go program calling a payments API. The Go program wants strongly typed bindings: it wants to know at compile time that `client.Charges.Create(req)` returns a `Charge` with specific fields. The dynamic, link-following model resists static typing, and the static-typing-first toolchain (SDKs, code generators) won the practical battle.


Second, **the documentation problem flips**. A Level 2 API documents URL templates and request/response schemas; a Level 3 API documents link relations and state-machine transitions. The latter is, in principle, more discoverable at runtime, but in practice it is harder to write good docs for, harder to generate SDKs from, and harder to test. The 2026 API toolchain has matured around Level 2 docs (OpenAPI being the canonical example) and the Level 3 docs (the most common formats are HAL and JSON:API, plus the Siren and Mason variants) lag.


Third, **the discoverability promise doesn't pay off**. The advertised benefit of HATEOAS is that the API can evolve URLs without breaking clients, because clients follow links rather than hard-coding paths. In practice, almost no real evolution happens at the URL level alone; when an API evolves, the schema, the semantics, or the workflow changes too, and link-following alone does not insulate clients from these changes. The promised benefit is real but small; the cost (more complex clients, harder SDKs, less mature tooling) is real and larger.


Fourth, **the agent era reopens the question, but not in HATEOAS's favor**. One might think that LLM agents, which can read prose and make decisions about what to follow, would be natural HATEOAS clients. In practice, agents are better served by *static* tool schemas (Chapter 27) that describe operations declaratively at agent-startup time, rather than by *dynamic* hypermedia that the agent must interpret on every call. The agent reads the tool schema once, plans, and acts. HATEOAS would require the agent to plan from each response, which is more inference cost and more variance. The agent era reinforces the case for Level 2 over Level 3, perhaps surprisingly.


### Where Level 3 Principles Still Apply


This is not a wholesale rejection of HATEOAS. Several Level 3 ideas have survived and remain best practice in 2026 APIs that are otherwise Level 2.


**Sunset and Deprecation headers.** When an endpoint is being retired, the response should include `Sunset` and `Deprecation` headers (RFC 8594, RFC 9745) indicating when it will be removed. This is the spirit of hypermedia: the response tells the client about future state, not just current state. Chapter 20 develops this.


**Pagination links.** A paginated response returns `next_cursor` (or, in older designs, a `Link` header with `rel="next"`). The client follows the link to get the next page. This is a form of HATEOAS — the server is telling the client *where* the next page is, rather than the client constructing the URL itself. Chapter 6 develops this.


**Action links in workflows.** An order in a `pending` state has different available actions than an order in a `shipped` state. A disciplined API can return, alongside the order resource, the set of action endpoints currently available (`{ "_links": { "ship": "/orders/123/ship", "cancel": "/orders/123/cancel" } }`). This gives the client a state-aware view of what it can do, without requiring the client to know the full state machine. Few REST APIs do this; some workflow-heavy APIs (Atlassian, GitHub for some surfaces) do, and it works well where adopted.


**Discovery endpoints.** A root URL that returns the catalog of available endpoints: `{ "users": "/v1/users", "orders": "/v1/orders", ... }`. This is the lightest form of HATEOAS and is essentially free to implement; it gives clients (and human readers) a one-stop entry point.


The honest summary: Level 3 in its full form is rare, but Level 3 *patterns* (response-embedded state hints, action links, sunset headers, pagination links) survive and are good practice. The rest of Part II will assume Level 2 with these specific Level 3 patterns layered on selectively.


### Definition: Richardson Maturity Levels


In plain language, the four **Richardson maturity levels** describe how much of HTTP an API uses:


- **Level 0**: HTTP as transport only (one endpoint, one method, semantics in the body).
- **Level 1**: HTTP for resource addressing (many endpoints, one method).
- **Level 2**: HTTP for resource addressing *and* operation semantics (many endpoints, semantic methods).
- **Level 3**: All of the above, plus hypermedia controls in responses for navigation.


The pragmatic target for most APIs in 2026 is **Level 2 with selected Level 3 patterns** (sunset headers, pagination links, sometimes action links). The reasoning is that Level 2 captures the practical benefits of HTTP (caching, idempotency, semantic method dispatch, intermediary policy) and the surviving Level 3 patterns capture the discoverability benefits, without forcing the client into the dynamic, link-following architecture that has consistently lost to typed SDKs.


## 3.3 The Constraints, Re-read in 2026


We close the chapter by re-reading Fielding's six constraints with 2026 reality in mind. Some have aged perfectly; some have shifted; one (HATEOAS) has been replaced in practice by alternatives that achieve similar goals through different means.


**Stateless** has aged perfectly. The discipline of "every request must contain all the information to process it" has survived as the unquestioned default in API design. The cost (the request size grows; the server must validate the token on every request) is paid every day and judged worth it. Where statefulness sneaks in, it sneaks in as performance optimization (the server caches a token validation for a few minutes) rather than as logical state. The contract remains stateless.


**Cacheable** has aged unevenly. Public APIs that use `Cache-Control` and `ETag` correctly are uncommon; many APIs default to `Cache-Control: no-store` because they have not thought about it, sacrificing real performance wins. The maturity-model framing tends to underemphasize this constraint, and APIs that take it seriously (`If-None-Match` on read-mostly resources, `Vary` headers correctly set) measurably outperform those that don't. We will revisit this in Chapter 25 when we discuss CDN caching of API responses.


**Uniform interface** at Level 2 is now industry default; at Level 3 it is rare. As discussed above, this is a reasonable evolution.


**Layered system** is now overdetermined: every API has a CDN, a load balancer, a gateway, sometimes a service mesh. The constraint that "the client should not know whether it is talking to the origin or an intermediary" is satisfied by construction in every modern deployment.


**Code-on-demand** has aged into something the framers did not anticipate. The "code" that browsers download is now React, Vue, or Svelte bundles, which dwarf the textual content they manipulate. Whether this trend is healthy for the web is a separate debate; the constraint itself is satisfied. For machine-to-machine APIs, code-on-demand has no role.


The synthesis: REST in 2026 is *Fielding's six constraints minus Level-3 HATEOAS, plus mature tooling (OpenAPI), plus disciplined Level-3 patterns (sunset, pagination links) selectively applied*. The label "REST" has come to mean "HTTP API with semantic methods and resource URLs," which is Level 2 in the maturity model. The label is loose, but the underlying engineering discipline remains worth taking seriously, because it is what makes APIs cacheable, evolvable, and intermediary-friendly.


A final point worth making, because it returns throughout the rest of the book. Fielding's REST was a *description* of the architectural style behind the web. It was not a prescription for every API. There are workloads where REST is the wrong choice (low-latency internal services where the verbosity of HTTP and JSON hurts; multi-client aggregation queries where GraphQL wins; binary streaming where gRPC wins). The job of Chapters 4 through 12 is to give you enough fluency in each protocol that you can make this choice well, rather than defaulting to REST out of habit or to GraphQL out of fashion.


## 3.4 A Reader's Guide to the Rest of Part II


This is the conceptual chapter of Part II. The next three chapters get concrete:


- **Chapter 4** covers resource design, URI patterns, and the HTTP methods, treating Level 2 as the working assumption. We will design real URIs and reason about PATCH vs. PUT.
- **Chapter 5** covers status codes and error responses, with RFC 9457 Problem Details as the modern standard. The "AI Consumer Lens" sidebar begins here: agents need machine-readable errors more than humans do.
- **Chapter 6** covers pagination, filtering, and sorting, where Thread C Lie #3 ("just use offset") makes its first appearance.


By the end of Part II, you should be able to design a coherent REST API for a real domain (we will use Vert's payments API as the running example), write its OpenAPI document, and reason confidently about its evolution. Part III will then ask: when should you reach for GraphQL or type-safe RPC instead?


## 3.X Exercises


### Concept Check


**Q1.** In one sentence each, state the practical engineering benefit of moving from Level 1 to Level 2 in the Richardson maturity model.


Hint
Think about what HTTP methods (GET, POST, PUT, PATCH, DELETE) let intermediaries and clients do that POST-everything denies.


**Answer:** Moving from Level 1 to Level 2 unlocks: (a) **caching**, because GET responses can be cached by CDNs and intermediaries based on HTTP-standard semantics; (b) **safe retries**, because idempotent methods (GET, PUT, DELETE) can be retried freely by clients and load balancers, while POST cannot; (c) **intermediary policy**, because gateways can apply different rate limits and authorization rules to reads vs. writes by inspecting the method; (d) **observability**, because tracing and metrics tools key on method and produce useful aggregations (`GET /charges` p99 latency) that Level 1's POST-everything cannot produce; (e) **conditional requests**, because GET supports `If-None-Match`/`If-Modified-Since`, letting clients avoid downloading unchanged resources. Any one of these is enough to justify Level 2; together they constitute the practical case for "REST" in the everyday sense.


**Q2.** Hypermedia controls (Level 3, HATEOAS) promise that clients can navigate the API by following links rather than hard-coding URL templates. The chapter argues this promise has not paid off in practice. List three reasons.


Hint
Think about (a) what kinds of API changes link-following actually insulates clients from, (b) what kinds of API changes it does not, and (c) the toolchain economics of typed SDKs.


**Answer:** Three reasons:


1. **Link-following insulates against URL changes only, and URL changes are not the dominant kind of API evolution.** When an API evolves, the schema changes, the semantics change, or new fields appear. None of these are addressed by link-following; a client following a `cancel` link still has to know what fields the cancel endpoint accepts. The promised insulation is real but small.


2. **Typed SDKs are too valuable to give up.** A Go or TypeScript SDK with `client.Charges.Create(req)` and a `Charge` return type catches errors at compile time and provides IDE completions. The HATEOAS architecture resists this kind of typing because the client is supposed to be dynamic. The industry has consistently chosen typed SDKs over dynamic clients, and the toolchain (OpenAPI generators, Stainless, Speakeasy) has matured around the former.


3. **The documentation problem is harder.** Level 2 docs describe URL templates and schemas; Level 3 docs describe link relations and state-machine transitions. The latter are harder to write well, harder to generate from machine-readable sources, and harder to consume. The 2026 documentation toolchain (OpenAPI, ReDoc, Stoplight, Speakeasy) has standardized around Level 2 and Level 3 has lagged.


A teaching note: the third reason is the most under-appreciated. APIs do not just have to *work*; they have to be *learnable*, by humans and (now) by agents reading their tool schemas. Level 2 is more learnable because the toolchain has been built up around it.


**Q3.** Fielding says an API is not a REST API unless its "engine of application state" is driven by hypertext. By this definition, is Stripe a REST API? Defend your answer.


Hint
What does Stripe's API actually look like at the wire level? Does the client follow links, or does it use URL templates?


**Answer:** By Fielding's definition, Stripe is **not** a REST API. Stripe's API is Level 2 in Richardson's model: it uses HTTP verbs semantically (`GET /v1/charges/{id}`, `POST /v1/charges`, `DELETE /v1/customers/{id}`), it has resource-oriented URLs, and it uses appropriate status codes, but it does not deliver hypermedia controls in its responses. Clients call `stripe.Charges.Create(...)` with knowledge of the URL pattern; clients do not navigate from one resource to another by following links.


By the industry's everyday usage of the word "REST," Stripe is the *exemplar* of REST done well: clean resource URLs, semantic methods, well-documented errors, predictable conventions, mature SDKs. Stripe's API is what most teams mean when they say they want to "build a REST API like Stripe."


The right framing is to call Stripe a Level-2 RESTful HTTP API. It is not REST by Fielding's purist definition, and it has chosen this deliberately: the costs of Level 3 (dynamic clients, harder SDKs, harder tooling) were judged to exceed the benefits, and the result has been one of the most-emulated public APIs in the industry. This case study supports the chapter's claim that Level 2 with selected Level 3 patterns is the right target for most APIs in 2026.


**Q4.** Why does the chapter argue that the agent era reinforces Level 2 over Level 3 rather than the reverse?


Hint
Think about how an LLM agent processes a tool surface: at agent startup, the agent loads a tool schema and plans. Where does HATEOAS fit?


**Answer:** LLM agents are best served by *static* tool schemas — typically JSON Schema in MCP, OpenAI's function-calling schema, or similar — that the agent reads at agent startup or at session start. The schema describes the operations available, their inputs, their outputs, and their semantics. The agent plans against this static surface and acts.


HATEOAS would require the agent to read the *response* on every call and decide which links to follow next, repeating planning on every step. This has three costs the static model avoids: (a) more inference cost per step; (b) higher variance in agent behavior, because the agent's planning is conditioned on response data that varies; (c) harder agent debugging, because the agent's "plan" is not stable across runs.


The static-schema model also has a fit problem with HATEOAS: a tool schema is a closed description of operations, but HATEOAS is open — the response *adds* operations dynamically. To bridge these, the publisher would either (a) collapse HATEOAS-style state to closed enums in the schema (defeating the dynamism), or (b) leave operations unspecified and rely on the agent to discover them at runtime (defeating the schema). Both fail. The static, Level-2-with-selected-extensions model is the natural fit for agents, just as it has been for typed SDKs.


This is one of the chapter's most counter-intuitive points: the agent era, which one might think favors dynamic discovery, in fact favors static, schema-first APIs.


### Application Problems


**Q1.** You inherit an internal API at your company that is Level 1: every endpoint is a POST, the URL distinguishes the operation (e.g., `POST /api/get_user`, `POST /api/update_user`, `POST /api/delete_user`). Write a brief migration plan from Level 1 to Level 2, prioritizing the work and naming the tradeoffs.


Hint
You cannot turn off the Level 1 endpoints immediately because consumers depend on them. How would you live in both worlds, and for how long?


**Answer:** A defensible migration plan:


**Phase 1 (week 1–2): publish the Level 2 surface alongside the Level 1 surface.** For each Level 1 endpoint, design the Level 2 equivalent: `POST /api/get_user` becomes `GET /api/users/{id}`; `POST /api/update_user` becomes `PATCH /api/users/{id}`; `POST /api/delete_user` becomes `DELETE /api/users/{id}`. Implement them as thin shims over the existing handlers so behavior is identical. Publish an OpenAPI document describing the new surface. Both surfaces are live; consumers can choose.


**Phase 2 (weeks 3–8): drive consumer migration.** Update internal SDKs to call the Level 2 endpoints. For each external consumer, identify them (from access logs), reach out, and offer a migration window. Set a deprecation date on the Level 1 surface (say, six months out) and emit `Deprecation` and `Sunset` headers from the Level 1 endpoints (Chapter 20 covers this).


**Phase 3 (month 6+): remove the Level 1 surface.** Once consumers have migrated and access-log traffic to the Level 1 endpoints is near zero, return `410 Gone` from them and remove the implementation in a subsequent release.


**Tradeoffs:**


- *Cost:* maintaining two parallel surfaces during the migration window doubles the surface area to test and document. The cost is bounded by the migration window length; do not let it become permanent.
- *Risk:* the new surface might have subtle semantic differences from the old (e.g., `GET` is cacheable; a consumer might be surprised when a stale cached response shows up). Document differences explicitly.
- *Benefit:* the Level 2 surface is cacheable, retry-safe for reads, idempotent for upserts and deletes, and serves both human SDKs and agent tool schemas naturally. The migration pays for itself across a year if the API is heavily used.


**Counter-recommendation:** if the API is small, has stable internal consumers only, and is unlikely to expose to external developers or agents, the migration may not pay off. Level 1 works; "RESTful" is not a moral imperative. The decision is engineering, not theology.


**Q2.** Design a Level 3 (HATEOAS-style) response for a `GET /orders/{id}` endpoint, where the order can be in one of these states: `draft`, `pending_payment`, `paid`, `shipped`, `delivered`, `cancelled`. Use a `_links` block to surface the available next actions. Show two examples: one for a `pending_payment` order, one for a `shipped` order.


Hint
The available actions depend on the state. A `pending_payment` order can be paid or cancelled; a `shipped` order can be tracked or perhaps returned.


**Answer:** For a `pending_payment` order:


```
{
  "id": "ord_abc123",
  "status": "pending_payment",
  "amount": 4999,
  "currency": "USD",
  "items": [
    { "sku": "BOOK-001", "qty": 1, "price": 4999 }
  ],
  "_links": {
    "self": { "href": "/orders/ord_abc123" },
    "customer": { "href": "/customers/cus_xyz" },
    "pay": { "href": "/orders/ord_abc123/pay", "method": "POST" },
    "cancel": { "href": "/orders/ord_abc123/cancel", "method": "POST" }
  }
}
```


For a `shipped` order:


```
{
  "id": "ord_abc123",
  "status": "shipped",
  "amount": 4999,
  "currency": "USD",
  "items": [
    { "sku": "BOOK-001", "qty": 1, "price": 4999 }
  ],
  "_links": {
    "self": { "href": "/orders/ord_abc123" },
    "customer": { "href": "/customers/cus_xyz" },
    "tracking": { "href": "/shipments/shp_xyz/tracking" },
    "return": { "href": "/orders/ord_abc123/return_request", "method": "POST" }
  }
}
```


The HATEOAS payoff here is real: the client does not need to know that "you can only pay or cancel a `pending_payment` order, and you can only track or return a `shipped` order." The server reflects the state machine into the available links, and the client renders buttons or surfaces actions accordingly.


The cost: the client still needs to know what each link relation *means* (what `pay` does, what `cancel` does), and the schema of the request body for each action endpoint, none of which is in the response. Pure HATEOAS would also embed these schemas; HAL and JSON:API offer formal vocabularies for this. In practice, most teams document the relations and schemas separately in OpenAPI (with an `x-` extension for the link relations) and use the `_links` block as a state-aware *signal*, not a complete description.


This pattern is one of the surviving Level 3 patterns mentioned in §3.2: it gives consumers and agents a state-aware view of what is available without committing to full HATEOAS.


**Q3.** Read the response below from a (fictional) API. Identify two ways the response is consistent with REST principles and two ways it is not.


```
HTTP/1.1 200 OK
Content-Type: application/json

{
  "ok": true,
  "data": {
    "user_id": 12345,
    "name": "Alice",
    "create_user_url": "/api/create_user"
  }
}
```


Hint
Look for things that violate Stateless, Uniform Interface, or Cacheable, and things that satisfy them.


**Answer:** **Consistent with REST principles:**


1. The response uses an appropriate status code (`200 OK`) and explicit `Content-Type` (`application/json`), satisfying the self-describing-messages part of the uniform-interface constraint.
2. The response is stateless: it does not reference any server-side session; everything the client needs to interpret it is in the response itself.


**Inconsistent with REST principles:**


1. The `ok: true` field is an antipattern. The HTTP status code (`200`) is already the success signal; the body envelope (`ok: true`) duplicates it. In a Level 2 API, errors are signaled by 4xx/5xx status codes with Problem Details bodies (Chapter 5), not by a `200 OK` with `ok: false` in the body. The pattern shown here is Level-0-style "tunnel everything through the body" leaking into a nominally Level 2 response.
2. The `create_user_url: "/api/create_user"` field, embedded in the response to a `GET /users/{id}` endpoint, suggests a Level-1-style URL — `POST /api/create_user` rather than `POST /api/users`. The verb is in the URL, not the method. A Level 2 API would create users at `POST /api/users` with no `create_` prefix. Worse, the URL is being passed back as data; if it is intended as a hypermedia control, it should be in a `_links` block with a relation name; if it is not, it should not be in the response at all.


**Bonus observation:** `user_id: 12345` is a numeric ID, which is harder to evolve than an opaque string ID. The contract has implicitly committed to sequential-integer semantics; consumers will sort by it, range-query it, and embed it in URLs as `/users/12345`. When the API later wants to switch to UUIDs or Snowflake IDs, all of these uses break. The Chapter 2 convention of opaque-string IDs avoids this.


The exercise teaches a general habit: when reviewing an API response, look not just at what is there but at *what conventions the response is implicitly committing the publisher to*.


### Think Deeper


**Q1.** The chapter argues that Level 2 with selected Level 3 patterns is the right target for most APIs in 2026. Are there workloads where full Level 3 (HATEOAS) is the right target? Defend with an example.


**Discussion:** Yes, with caveats. Workloads where full HATEOAS pays off tend to share three properties: (a) the API is internal and the client is a single team's responsibility; (b) the workflow is genuinely state-machine-heavy with many states and many transitions; (c) the client is a UI rather than a programmatic SDK.


A defensible example: an internal *workflow management* API for a financial back-office. Cases move through states (`new`, `triaged`, `under_review`, `escalated`, `approved`, `rejected`, `closed`). At each state, a different set of actions is available, with different permission requirements. The UI rendering the cases needs to know *what actions are currently available to this user, on this case, in this state*, which is exactly what HATEOAS expresses cleanly: the response includes only the action links the current user has permission to invoke on this case in this state.


Without HATEOAS, the UI would have to encode the state-machine logic and the permission matrix locally, which means changes to the workflow require coordinated UI changes. With HATEOAS, the workflow logic and the permission policy stay on the server; the UI renders whatever actions the server tells it are available. The cost (more complex UI; harder to type-check) is paid back by the elimination of state-machine duplication.


In a public API or a programmatic SDK context, this benefit is much smaller, because the client is not a UI rendering buttons; it is a program that has the state machine compiled into its logic. There, Level 2 with selected patterns (sunset, pagination, sometimes action links) wins.


**Q2.** Fielding's REST was a description of the web (the human web). Is HTTP-based API design in 2026 served by carrying over Fielding's constraints, or by re-deriving constraints from scratch given the differences (typed SDKs, agent consumers, microservice architectures)?


**Discussion:** Most of the constraints carry over and were always correct: statelessness, layered system, cacheability. These are properties of HTTP at the transport layer and don't depend on whether the client is a browser or a Go program; they buy us the same benefits in either case.


The constraint that *should* be re-derived is uniform interface, specifically the hypermedia controls. The constraint was justified in 1999 by the observation that web browsers were the canonical client and that they were navigating links. Both observations are now false for most APIs. A re-derived 2026 uniform-interface constraint might say: "Resources are addressed by URLs; methods are semantic; responses carry self-describing media types; static schemas (OpenAPI, JSON Schema) describe the surface for SDK generation and agent consumption." This is Level 2 plus contract-first; it is not Fielding's Level 3, and it is honest about what has changed.


**Q3.** A junior engineer says: "If Stripe is so successful and it's not 'real REST,' then REST isn't useful and we should just call our APIs 'HTTP APIs.'" Take a position and defend it.


**Discussion:** The engineer has a point about the label and a misreading about the substance. The label "REST" is loose in industry usage; it does mean "HTTP API with semantic methods and resource URLs," not Fielding's purist definition. To this extent, the engineer is right: "RESTful HTTP API" or simply "HTTP API" would be more precise and less misleading.


The misreading is in the conclusion. REST as Fielding described it gave the industry a *vocabulary* and a *set of design intuitions* that, even when the full constraints are not satisfied, lead to better APIs than the alternatives. Resources as nouns, methods as verbs, status codes as signals, cacheability as default — these are valuable design heuristics, and they came from the REST conversation. Throwing out the label would not throw out the substance; the substance is what makes Stripe successful.


A balanced position: it is fine to call APIs "HTTP APIs" when precision matters, and "REST APIs" when communicating with a broad audience that uses the term loosely. What matters is that the design discipline — Level 2 with selected extensions, contract-first, cacheability where it earns its keep, sunset and deprecation headers, idempotency on writes — is real and useful, whatever it is called.


The exercise tests whether the reader can hold two ideas at once: the label is imprecise *and* the underlying engineering is sound. A reader who can hold both is better-equipped for the rest of the book, which will use "REST" as a term of art without pretending it means exactly what Fielding meant.


## Chapter Summary


This chapter read Fielding's REST honestly. The six constraints (client-server, stateless, cacheable, uniform interface, layered system, code-on-demand) describe an architectural style, of which the web is the canonical instance. Richardson's maturity model offers a useful, if non-Fieldian, vocabulary: Level 0 (HTTP-as-transport), Level 1 (resources), Level 2 (semantic methods), Level 3 (hypermedia controls).


Most APIs in 2026 are Level 2 by Richardson's framework. Level 3 (HATEOAS) is rare in practice, for three reasons: typed SDKs have beaten dynamic clients in toolchain economics; the documentation problem is harder at Level 3; and the promised insulation against URL changes does not address most real API evolution. The agent era, perhaps surprisingly, reinforces Level 2 over Level 3, because agents are best served by static tool schemas rather than dynamic response-driven discovery.


Several Level 3 patterns nevertheless survive: sunset and deprecation headers (the response telling the client about future state); pagination links (the response telling the client where the next page is); action links for state-machine-heavy workflows; discovery endpoints. The honest 2026 target is Level 2 with these specific Level 3 patterns layered on selectively.


Fielding's constraints, re-read for 2026: stateless has aged perfectly; cacheable has aged unevenly (most APIs underuse it); uniform interface at Level 2 is default and at Level 3 is rare; layered system is overdetermined; code-on-demand has evolved into a different beast for the web and is irrelevant for machine-to-machine APIs.


The chapter closed with a reader's guide to the rest of Part II: Chapter 4 designs concrete URIs and methods; Chapter 5 designs error responses (RFC 9457); Chapter 6 designs pagination, filtering, and sorting, where the "just use offset" anti-pattern (Thread C Lie #3) makes its debut. Together they give us a working REST design fluent enough to underwrite the rest of the book.


Looking back to Chapter 1's four bindings: this chapter has been an exercise in *failure-first* and *AI-era* thinking applied to REST. We refused to take HATEOAS at face value; we asked where the discipline pays off and where it does not; we reasoned about agent consumers explicitly. Looking forward, this is the working method of the book.

© Socratopia — socratopia.app← PreviousThe Wire as ContractNext →Resource Design, URI Patterns, HTTP Methods•*The counter-intuitive finding: the agent era reinforces Level 2 over Level 3 because static tool schemas beat dynamic discovery — want to reason through together why that turns out to be the case?

Download FreeSocratopia · No reading required · No language barrier