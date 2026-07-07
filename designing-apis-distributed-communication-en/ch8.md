# Chapter 8: GraphQL at Scale: Federation, N+1, Persisted Queries


The previous chapter framed GraphQL as a workload-fit choice and introduced three operational concerns: the N+1 problem, query-cost DoS, and the difficulty of public-API exposure. This chapter is on the three engineering disciplines that make production GraphQL work at scale in 2026: **Apollo Federation v2** (composing graphs across services), the **DataLoader pattern** (the standard N+1 fix), and **persisted queries** (the security and performance discipline that makes GraphQL safe at the edge).


By the end you will have walked Workflow 3 (a GraphQL schema with Federation v2 + DataLoader + persisted queries) end to end. The chapter continues the Lee Byron framing from Chapter 7 — schema-as-long-lived-contract, scale concerns honestly named.


## 8.1 Federation v2: The "One Graph, Many Services" Pattern


A single GraphQL schema works well for a single backend. At scale, the backend is many services owned by many teams. The naive options — one giant schema in one service owned by one team (the "monolith schema"), or many GraphQL services each at a different URL (`/graphql/users`, `/graphql/charges`) consumed via API gateway calls — both fail for predictable reasons. Monolith schemas become bottlenecks; per-service GraphQL endpoints lose the single-query benefit.


Federation is the third option: many services each own a slice of the schema; a federation **gateway** composes them into one logical schema that clients see as a single endpoint.


### 8.1.1 The Federation Mental Model


Each service is a **subgraph** that exposes part of the overall type system. The gateway parses the federated schema (the union of subgraph schemas with federation directives) and routes parts of each query to the right subgraph.


A small example with two subgraphs: `users-service` and `charges-service`.


**users-service subgraph schema:**


```
extend schema
  @link(url: "https://specs.apollo.dev/federation/v2.6", import: ["@key"])

type Customer @key(fields: "id") {
  id: ID!
  email: String!
  name: String!
  createdAt: String!
}

type Query {
  customer(id: ID!): Customer
}
```


**charges-service subgraph schema:**


```
extend schema
  @link(url: "https://specs.apollo.dev/federation/v2.6", import: ["@key"])

type Customer @key(fields: "id") {
  id: ID!
  charges(first: Int = 20, after: String): ChargeConnection!
}

type Charge @key(fields: "id") {
  id: ID!
  amount: Int!
  currency: String!
  status: ChargeStatus!
  customer: Customer!
}

enum ChargeStatus { SUCCEEDED FAILED PENDING }

type ChargeConnection { edges: [ChargeEdge!]!  pageInfo: PageInfo! }
type ChargeEdge { cursor: String!  node: Charge! }
type PageInfo { endCursor: String  hasNextPage: Boolean! }

type Query {
  charge(id: ID!): Charge
  charges(first: Int = 20, after: String, customerId: ID): ChargeConnection!
}
```


The `@key(fields: "id")` directive tells the federation gateway: `Customer` is identified by `id` across subgraphs. The `users-service` *owns* the `Customer` type (it has `email`, `name`, `createdAt`). The `charges-service` *extends* `Customer` with a `charges` field, referencing the same `id` key. (In Federation v2, `@external` is no longer required on the `@key` field of an extending subgraph — it is reserved for fields used by `@requires` / `@provides`. The v1 style still works for backwards compatibility but is not idiomatic v2.)


A query through the gateway:


```
query {
  customer(id: "cus_abc") {
    email
    name
    charges(first: 10) {
      edges { node { id amount status } }
    }
  }
}
```


The gateway:


1. Routes `customer(id: "cus_abc") { email name }` to `users-service`.
2. Routes `customer(id: "cus_abc") { charges { ... } }` to `charges-service`, passing the resolved customer ID.
3. Merges the results into one response.


The client sees one schema, one endpoint, one query. Behind the scenes, the gateway is doing the cross-service stitching.


### 8.1.2 Why Federation Wins Over Alternatives


Federation has three advantages over the alternatives:


1. **Team ownership.** Each subgraph is owned by a service team. Customers belong to the user team; charges belong to the payments team. Neither team coordinates schema changes with the other for additive changes; the gateway composes them.


2. **No central bottleneck.** A monolith schema centralizes ownership in one team, which becomes a coordination point and a deployment bottleneck. Federation distributes ownership.


3. **Per-subgraph evolution.** Subgraphs deploy independently. A breaking change to one subgraph triggers a federation composition error; the build catches it before deploy. The Apollo composition tooling, Hive, GraphQL Mesh, and similar provide schema-check CI integrations.


### 8.1.3 The Costs


Federation is not free:


1. **Operational complexity.** The gateway is now a critical-path service that must be highly available, low-latency, and observable. The 2026 recommendation is **Apollo Router** (Rust, fast, actively developed); the older Apollo Gateway (Node.js) is in maintenance-only status and Apollo's docs route new deployments to Router.


2. **Cross-service request fanout.** A single query can fan out to many subgraphs. Each fanout adds latency. Federation queries can be slower than monolith-schema queries if not designed carefully.


3. **N+1 across services.** The N+1 problem from a single schema multiplies across subgraphs: 100 customers × 10 charges each can mean 100 `charges-service` requests if the gateway doesn't batch. Apollo Router supports per-subgraph entity caching and batched entity resolution; subgraph services must implement batched-key resolution (Q: "give me charges for these 100 customers" returns batched results in one call).


4. **Schema review process needed.** With many teams owning slices, schema drift can occur (`User.email` vs `Customer.email` conflicts, duplicate types). A federated graph needs governance: a schema-review process, naming conventions, a glossary of canonical types.


Federation is the right design for large organizations with many service teams and a shared multi-client UI. For a small shop with one team, a monolith schema is fine and federation is over-engineering.


## 8.2 The N+1 Problem and DataLoader


Recall from Chapter 7: a GraphQL query selecting a list of parents with their children can trigger N+1 database queries if resolved naively. The fix is the **DataLoader** pattern, originally from Facebook and now standard in every major GraphQL implementation.


### 8.2.1 How DataLoader Works


DataLoader is a per-request batching and caching layer, instantiated per parent-child relationship (one DataLoader per parent-type/child-type pair; see §8.2.3 for the discipline). The mental model:


1. When a resolver needs to fetch a child by ID, it does not query the database directly. Instead, it calls `dataLoader.load(id)`.
2. `dataLoader.load(id)` does not execute immediately. It queues the ID and returns a promise.
3. At the end of the current event-loop tick (or at the resolver-pause boundary), DataLoader executes a single batch query: `WHERE id IN (queued_ids)`.
4. Each queued promise resolves with its corresponding row.


The result: N resolver calls trigger one database query.


### 8.2.2 A Concrete Example


Without DataLoader (N+1 problem):


```
const resolvers = {
  Customer: {
    charges: async (customer) => {
      // BAD: one query per customer
      return db.charges.findMany({ where: { customerId: customer.id } });
    }
  }
};
```


For a query selecting 100 customers, this fires 100 separate database queries.


With DataLoader:


```
const chargesByCustomerLoader = new DataLoader(async (customerIds) => {
  const charges = await db.charges.findMany({
    where: { customerId: { in: customerIds } }
  });
  // Group by customerId, preserving the order of customerIds
  const byCustomer = new Map(customerIds.map(id => [id, []]));
  for (const charge of charges) byCustomer.get(charge.customerId).push(charge);
  return customerIds.map(id => byCustomer.get(id));
});

const resolvers = {
  Customer: {
    charges: (customer) => chargesByCustomerLoader.load(customer.id)
  }
};
```


For a query selecting 100 customers, DataLoader collects the 100 IDs, fires one `WHERE customerId IN (...)` query, and returns the right charges per customer.


### 8.2.3 DataLoader Discipline


A few rules to follow:


**One DataLoader per request, not per process.** DataLoader caches results within a single request; sharing across requests would leak data (one user seeing another's data) and stale results. The standard pattern is to instantiate fresh DataLoaders in the request context.


**One DataLoader per (parent-type, child-type) relationship.** `chargesByCustomerLoader`, `customerByIdLoader`, `refundsByChargeLoader`. Each loader knows how to fetch its specific relationship in batch.


**Return arrays in the same order as the input keys.** The DataLoader contract is: input is `[k1, k2, k3]`; output is `[v1, v2, v3]` in the same order. Returning a differently-ordered or shorter array causes silent mis-association. Test this property explicitly.


**Cache the loader.** DataLoader caches by key within the request; subsequent `load(id)` calls for the same `id` return the cached value without re-batching. This is what makes deeply-nested queries efficient: `Customer → charges → refunds → charge` traversing back to the original charge hits the cache.


**Handle errors.** If the batch fetch fails, every promise in the batch rejects. Wrap the batch function with proper error handling so individual key failures (missing rows, foreign key violations) do not poison the whole batch.


DataLoader is a small library (Node.js: dataloader; Python: aiodataloader; Go: dataloaden; Rust: dataloader-rs) but the pattern is independent of language; you can implement it in fifty lines.


## 8.3 Persisted Queries: The Production Discipline


A GraphQL endpoint that accepts arbitrary queries is a denial-of-service vector and a security risk. **Persisted queries** solve both problems by requiring queries to be pre-registered, with each query identified by a hash.


### 8.3.1 The Mechanic


The flow:


1. **Build time.** The client's GraphQL queries are extracted (via build tooling — `rover persisted-queries publish` is the 2026 Apollo CLI; Relay uses `relay-compiler`; the older `apollo client:codegen` is deprecated), each query is hashed (SHA-256), and the (hash → query string) mapping is uploaded to the server.
2. **Runtime.** The client sends only the hash, not the query: `POST /graphql {"id": "abc123...", "variables": {...}}`.
3. **Server.** The server looks up the query string by hash, executes it, returns the result.


A client that tries to send an arbitrary query (not in the registered set) gets `400 Bad Request` or `403 Forbidden`.


### 8.3.2 The Three Benefits


1. **Query-cost DoS impossible.** Every query in the registered set has been reviewed; query costs are bounded by the registration discipline. An attacker cannot construct a new amplification query because the server refuses unknown hashes.


2. **Caching at the HTTP layer becomes practical.** A request `POST /graphql {"id": "abc", "variables": {"customerId": "cus_x"}}` has stable shape: same id+variables produces same response. CDNs and HTTP caches can be configured to cache by `id + variables`, recovering the cacheability advantage REST has.


3. **Schema evolution is safer.** When a field is deprecated, the persisted-query catalog reveals exactly which queries use that field. The team can identify affected clients and plan the deprecation. With ad-hoc queries, the publisher cannot know what clients depend on.


### 8.3.3 Two Variants


**Automatic Persisted Queries (APQ).** The client tries the hash first; if the server doesn't have it cached, the client sends the full query in a follow-up request, and the server caches the hash for future calls. This is the older Apollo pattern; it preserves the "any client can send any query" semantics while getting most of the bandwidth and caching benefits. The DoS-resistance benefit is partial (an attacker can still register new queries by simply sending them).


**Strict Persisted Queries.** The server has a closed registered set; unknown hashes are rejected. This is the production-hardening mode and is the 2026 best practice for public-facing GraphQL surfaces. The registered set is built and reviewed in CI; deployments include the latest set.


### 8.3.4 Workflow 3 Assembled


We can now sketch the production-shape GraphQL deployment promised in the syllabus as Workflow 3:


1. **Subgraph services** own their slices of the schema (`users-service`, `charges-service`, `payments-service`). Each service exposes its subgraph schema with `@key` directives.
2. **Federation gateway** (Apollo Router) composes the subgraphs into one schema, available at `/graphql`.
3. **Each subgraph implements DataLoader** for its child relationships. The `charges` resolver inside `charges-service` uses a `chargesByCustomerLoader` to batch DB queries.
4. **Persisted queries** are extracted from the client at build time, hashed, and pushed to the gateway. The gateway is configured in strict mode: unknown hashes are rejected.
5. **Cost analysis** is layered as defense in depth: even within the persisted set, each registered query has been audited for cost; queries above a budget are rejected at registration time, not just at runtime.
6. **Observability**: per-operation latency, per-field latency, error rates per operation name. The persisted-query naming convention is the unit of observability; persistent identifiers make dashboards stable.


A simplified version for a smaller team: monolith schema (skip federation) + DataLoader + APQ + cost analysis. This gives most of the benefits without the operational complexity of federation, and is the right shape for products where a single backend team owns the GraphQL surface.


## 8.4 AI Consumer Lens: Persisted Queries as Agent Tool Surface


We previewed this in Chapter 7. Now we make it concrete. The persisted-query catalog *is* the agent tool surface for a GraphQL backend:


```
Tool: chargesForCustomer
  Description: Returns the most recent charges for a customer.
  Parameters:
    - customerId: string (required)
    - first: integer (default 20, max 100)
    - after: string (cursor)
  Persisted query hash: abc123def456...
  Cost: ~50 units (1 for customer, 50 for charges with N=50)
  Returns: ChargeConnection
```


The agent's wrapping layer (MCP server, function-calling dispatcher) registers each persisted query as a tool. The agent calls `chargesForCustomer({ customerId: "cus_abc" })`; the wrapping layer sends `POST /graphql {"id": "abc123def456", "variables": {"customerId": "cus_abc"}}`; the response is returned.


This gives the agent:


- A **finite, curated** surface of operations (no arbitrary query construction).
- **Cost budgeting** per call (the agent's quota manager knows each operation's cost).
- **Observable behavior** (each operation's latency and error rate is tracked, debuggable, alertable).
- **Schema evolution safety** (deprecating an operation triggers a migration plan; the persisted-query catalog is the audit list).


The cost: each agent operation needs to be registered, just like a client operation. New agent capabilities require new persisted queries. This is the same engineering discipline that production-facing client teams already do; the agent fits the existing process.


The contrast with a "give agents the full schema" approach: that approach has the DoS, cost, and observability problems of any open-GraphQL design, multiplied by agent unpredictability. Persisted queries are the disciplined surface; the schema is the developer artifact.


## 8.X Exercises


### Concept Check


**Q1.** Explain Federation v2 in three sentences. What does it solve that a monolithic GraphQL schema does not?


Hint
Think about team ownership and deployment independence.


**Answer:** Federation v2 lets many GraphQL subgraphs — each owned by a different team and deployed independently — be composed into one logical schema that clients see as a single endpoint. The federation gateway routes parts of each incoming query to the appropriate subgraph and merges the results. This solves the team-ownership and deployment-bottleneck problems a monolithic schema creates: the customer team owns `Customer.email`; the payments team owns `Customer.charges`; both ship without coordination on additive changes.


The monolithic alternative either becomes a central bottleneck (one team owns the whole schema and gates every team's evolution) or fragments into per-service GraphQL endpoints (`/graphql/users`, `/graphql/charges`) that lose the single-query benefit. Federation is the third path.


**Q2.** Why must DataLoader be instantiated per-request rather than per-process?


Hint
Think about what DataLoader's cache contains.


**Answer:** DataLoader caches results by key within its lifetime. If a DataLoader were shared across requests, then a request that loads `Customer(id: cus_abc)` would cache the result, and a subsequent request would see the cached value — possibly with stale data (the customer changed in between) or, worse, with cross-tenant data leakage (the second request was for a different tenant who lacks permission to see `cus_abc`).


The discipline is: instantiate fresh DataLoaders in the request context, so each request has its own cache. The cache is short-lived (the request's lifetime) and request-local (no cross-request data leakage). Process-level caches are achievable but require different patterns (e.g., a separate cache layer with explicit invalidation rules); they are not DataLoader's job.


**Q3.** Persisted queries make GraphQL DoS-resistant. Are they also free? Name two ongoing costs.


Hint
Build tooling, schema evolution.


**Answer:** Two ongoing costs:


1. **Build-tooling integration.** Client builds must extract queries, hash them, upload the catalog to the server, and version the catalog with deployments. The tooling exists (Apollo CLI, Hive) but configuring it across many client teams and many environments is real engineering work.


2. **Persisted-query lifecycle management.** When a query is deprecated (the client no longer uses it), the catalog entry must be removed or the surface becomes a museum of unused queries. When the schema evolves (a field is deprecated), the persisted-query catalog must be scanned to identify affected queries and migration planned. The persisted-query catalog is a real artifact with a CRUD lifecycle of its own.


A third cost (less obvious): **agent-tool surface management**. If persisted queries are also the agent tool surface (§8.4), then adding a new agent capability is a coordinated change across client teams, the GraphQL gateway, and the agent's MCP server. The discipline is real; the trade-off is justified by the security and operational benefits.


### Application Problems


**Q1.** Implement (pseudocode) the DataLoader for fetching `Refund` rows by `chargeId`, given a `db.refunds.findMany` API. Demonstrate the input/output ordering contract.


Hint
Group the refunds by chargeId, then map the input chargeIds to their grouped arrays.


**Answer:**


```
const refundsByChargeLoader = new DataLoader(async (chargeIds) => {
  // Batch fetch
  const refunds = await db.refunds.findMany({
    where: { chargeId: { in: chargeIds } }
  });

  // Group by chargeId
  const byCharge = new Map();
  for (const id of chargeIds) byCharge.set(id, []);
  for (const r of refunds) byCharge.get(r.chargeId).push(r);

  // Return in the same order as input
  return chargeIds.map(id => byCharge.get(id));
});

// Usage in resolver
const resolvers = {
  Charge: {
    refunds: (charge) => refundsByChargeLoader.load(charge.id)
  }
};
```


**Ordering contract demonstration:**


Input: `["ch_001", "ch_002", "ch_003", "ch_004"]`
DB result (in arbitrary order): `[   {chargeId: "ch_003", id: "re_a"},   {chargeId: "ch_001", id: "re_b"},   {chargeId: "ch_001", id: "re_c"},   {chargeId: "ch_002", id: "re_d"} ]`


After grouping: `{"ch_001": [re_b, re_c], "ch_002": [re_d], "ch_003": [re_a], "ch_004": []}`


Output (matching input order): `[[re_b, re_c], [re_d], [re_a], []]`


`ch_004` had no refunds; the output for that key is an empty array, not missing. This preserves the per-key 1-to-1 contract. Returning `undefined` or omitting the entry would break DataLoader's promise resolution.


A test for this: pick input keys with a mix of present and absent values; assert the output array has the same length and the same ordering as the input.


**Q2.** A persisted-query catalog has grown to 800 entries over three years. The team suspects many are unused (queries from removed client features). Propose a process for identifying and removing dead persisted queries safely.


Hint
Observability data, sunset window, two-phase rollout.


**Answer:**


**Phase 1: identify candidates.** Use the GraphQL gateway's observability data to find persisted queries that have not been called in (say) 90 days. Build a list of candidates for removal. The threshold (90 days) covers seasonal patterns; for less-trafficked use cases, extend to 180 or 365 days.


**Phase 2: announce.** Publish the candidates to a depcrecation list (internal Slack, an `#api-deprecations` channel, the API changelog). Give consumer teams 30 days to object. Some candidates may turn out to be needed (a back-office tool that runs quarterly; a customer-support workflow that fires once a month) and the team identifies them.


**Phase 3: mark and warn.** Mark surviving candidates as "deprecated" in the gateway. Continue to serve them, but emit a `Deprecation` header and log every call (so any new calls discovered during the warning period are visible).


**Phase 4: shadow.** After 30 days of warnings, switch the candidates to "shadow" mode: requests get the result but a metric is emitted that records the call. Any consumer who is silently using the query is now visible.


**Phase 5: remove.** After 30 days of shadow, remove the candidates from the catalog. Requests for the removed hashes now return `400 Bad Request` with `code: "persisted_query_not_found"`. The catalog shrinks; the team's surface-management cost decreases.


**Safeguards:**


- Never remove a query that has been called within the last 30 days, even if it survived earlier phases.
- Keep a removal audit log (which queries were removed when, who approved, why) so post-mortems can reconstruct decisions.
- Maintain a "rollback" capability: if a removed query is needed urgently, the catalog entry can be restored in minutes.


The process is a small bureaucracy; it scales. Teams that do not invest in it accumulate dead persisted queries indefinitely, which complicates schema evolution and obscures observability.


**Q3.** Sketch a federation breaking-change scenario: the customer team wants to rename `Customer.email` to `Customer.emailAddress`. Two subgraphs reference `Customer.email`. What process and tooling protects clients from breaking?


Hint
Composition checks, deprecation, dual-population, persisted queries.


**Answer:**


**Step 1: composition check.** Before the customer team merges the rename, the federation tooling (Apollo Studio, Hive, GraphQL Mesh) runs a composition check across all subgraphs. The check fails because `charges-service` (and possibly others) reference `Customer.email` in resolver definitions or in subgraph SDL. The PR is blocked.


**Step 2: dual-population.** The customer team adds the new field alongside the old: both `Customer.email` and `Customer.emailAddress` exist; both return the same value; `Customer.email` is annotated with `@deprecated(reason: "Use emailAddress")`.


**Step 3: composition succeeds with deprecation.** The composition check now passes (both fields exist). The federated schema deploys.


**Step 4: identify affected clients.** Persisted queries are scanned for usage of `Customer.email`. The team produces a list of client operations that use the old field. They are notified (via the deprecation channel) and given a migration window (60 days is common).


**Step 5: client migration.** Each affected client team updates their persisted queries to use `Customer.emailAddress`. The new persisted queries are registered; the gateway no longer sees the old field in the active set after migration.


**Step 6: remove the old field.** Once the persisted-query scan shows no remaining usage (and the 60-day window has elapsed), the customer team removes `Customer.email` from their subgraph. The composition check passes; the federated schema no longer exposes the old field.


**Tooling required:**


- Federation composition checks in CI (blocks the initial rename).
- Persisted-query usage scanning (identifies affected clients).
- Schema-evolution change-log integration (announces the deprecation to consumer teams).
- Deprecation lifecycle conventions (60-day window, deprecation channel, etc.).


The whole process is roughly a quarter of calendar time for a non-trivial field. It is slow but safe. The alternative — silently rename, break clients — is unacceptable for the same reasons Chapter 1 outlined for any breaking change. Federation does not exempt the team from breaking-change discipline; it makes the discipline visible (via composition checks) and tooling-supported (via persisted-query scans).


### Think Deeper


**Q1.** Federation v2's benefits depend on a critical mass: enough subgraphs and teams that the operational complexity of the gateway is amortized. At what scale does federation become worth its overhead?


**Discussion:** A useful rule of thumb: federation is worth the overhead when (a) there are at least three to five distinct service teams each owning a slice of the data graph, and (b) at least one client team needs to consume across those slices in single queries. Below that, the operational burden of running the gateway, managing composition CI, and maintaining federation governance exceeds the benefit.


For one or two service teams, a monolithic schema works fine and is simpler. For a single shop where the same team owns both the API and the consumer, type-safe RPC (Chapter 9) may be a better fit than GraphQL at all.


The middle ground — three to five teams — is where federation starts to earn its keep. The customer team, the payments team, and the orders team each own a clean slice; the mobile app and web app consume across all three. Without federation, you build either three GraphQL endpoints and a client-side stitching layer, or one monolithic schema with three teams stepping on each other. Federation gives you team autonomy and consumer-side simplicity.


At very large scale (dozens to hundreds of subgraphs), federation also has limits: gateway latency compounds, composition CI takes minutes per check, schema governance becomes an organizational function rather than a tooling concern. The very-large-scale teams (Meta, Netflix, Shopify) have invested in custom tooling beyond stock Apollo Federation; smaller teams should not be discouraged by the scaling stories, but should also not over-invest preemptively.


**Q2.** Persisted queries reduce GraphQL's flexibility advantage by curating the operations. At the limit, "every operation is a persisted query" makes GraphQL look like REST with a query body. Is the residual GraphQL benefit then worth the complexity?


**Discussion:** A defensible argument that the residual benefit is real:


1. **Schema-driven typing across many operations.** Even with persisted queries, the schema gives the publisher one shared type system from which all operations derive. Type changes propagate; new operations leverage existing types; type safety is end-to-end. Repeated REST endpoints duplicate the type information at each endpoint.


2. **Composition.** A persisted query can compose multiple types in one response (`customer + charges + refunds`). REST cannot match this without explicit aggregator endpoints, each of which is a separate maintenance surface.


3. **Federation.** If you've adopted federation, the GraphQL machinery is already paid for; persisted queries are the security/performance discipline on top, not a replacement for the protocol.


4. **Tooling.** GraphQL's IDE plugins, query autocompletion, schema browsers, and developer-experience tools are mature in a way REST's are catching up to (OpenAPI tooling is better than it was in 2018, but still less ergonomic for client developers than GraphQL).


A defensible argument that the residual benefit is small:


1. **For a small shop**, REST + OpenAPI + Speakeasy/Stainless SDKs give you most of the typing benefits without the GraphQL machinery.
2. **For internal TS-everywhere**, tRPC (Chapter 9) gives you full end-to-end typing without the GraphQL learning curve.
3. **For server-to-server**, gRPC (Chapter 10) is faster and more compact.


The synthesis: GraphQL with persisted queries is worth the complexity *when the team has multi-client aggregation as the dominant workload AND has invested in the operational maturity*. It is not the right default for every API; it earns its keep in specific shapes.


This is the chapter's central honest stance: GraphQL is a tool, not a religion. The 2026 teams that succeed with it have clear-eyed views of when and how it pays off.


**Q3.** Suppose you are coaching a team migrating from a monolithic GraphQL backend (one team, one schema, ad-hoc queries) to a production-hardened deployment (federation + DataLoader + persisted queries). Sketch the order of work.


**Discussion:** A defensible order:


1. **DataLoader first.** This is the lowest-risk, highest-value change. Every resolver that fetches children gets a DataLoader. No client-visible behavior changes; latency drops noticeably; N+1 incidents stop. Two to four weeks for a moderate-sized schema.


2. **Cost analysis next.** Add cost annotations to schema fields; layer in `graphql-cost-analysis` (or equivalent) to reject queries above a budget. Set the budget high initially (say, 10,000) to avoid breaking existing clients; lower over weeks as you observe legitimate query costs. Two weeks.


3. **Automatic persisted queries (APQ) third.** Enable APQ on the gateway. Clients gain caching and bandwidth benefits without behavioral change. The persisted-query catalog grows organically. Two to four weeks for client-side integration.


4. **Strict persisted queries fourth.** Once APQ is solid and the catalog represents the active operations, transition to strict mode for public-facing surfaces. Internal surfaces may stay APQ. Two to four weeks plus careful communication.


5. **Federation last.** This is the big lift. Identify natural subgraph boundaries (customer, payments, orders, etc.). Split the schema service team by service team. Set up the gateway. Migrate persisted queries to point at the gateway. Two to six months depending on scale.


Why this order? Each step yields value independently. Stopping after step 2 leaves you with a hardened monolith, which is fine for many teams. Stopping after step 4 leaves you with a hardened, persisted-query-only monolith, which is the best small-team deployment. Federation is the final lift, justified only when the team-ownership structure demands it.


The wrong order: federation first (you build the gateway before solving DataLoader, and your federated queries are dog-slow). Persisted queries before APQ (you force every client to convert at once instead of opting in).


## Chapter Summary


This chapter took the GraphQL framing from Chapter 7 and made it production-shaped. Three disciplines:


**Federation v2** composes subgraphs into one logical schema. `@key` directives identify shared entities; the gateway routes parts of each query to the right subgraph. Federation earns its overhead when three to five team-owned subgraphs need composition; smaller teams should stay monolith.


**The DataLoader pattern** batches per-relationship database queries into one. One DataLoader per relationship per request; input/output ordering is the contract; cache lifetimes are per-request. DataLoader on every traversed relationship is the always-on N+1 fix.


**Persisted queries** make GraphQL DoS-resistant, CDN-cacheable, and schema-evolution-safe. The 2026 best practice is strict persisted queries for public surfaces, APQ for internal; cost analysis is defense in depth. The persisted-query catalog is also the natural agent tool surface: each persisted query is an MCP tool the agent can call, with bounded cost.


Workflow 3 (the syllabus's third workflow) is now complete: federated subgraphs + DataLoader + persisted queries + cost analysis, with observability per-operation. This is what production GraphQL looks like in 2026.


The AI Consumer Lens reinforced the persisted-queries-as-agent-tools pattern. Agents call curated operations with bounded cost; the schema is the developer artifact, not the agent surface.


Looking ahead, Chapter 9 introduces type-safe RPC (tRPC, Hono RPC, ts-rest) as a third option for internal TypeScript-everywhere shops, often a simpler fit than GraphQL when the cross-language aggregation problem isn't acute. Chapter 12 will then assemble the decision matrix comparing all four protocols. Chapter 10–11 will turn to gRPC for the binary-protocol use case.


Looking back, this chapter exemplified all four bindings in production form: contract-first (the federated schema), versioning-default (the deprecation lifecycle for fields and persisted queries), failure-first (the cost-analysis and DoS defense), and AI-era (persisted queries as the agent surface).

© Socratopia — socratopia.app← PreviousGraphQL: When It Wins, When It Doesn'tNext →Type-Safe RPC — tRPC, Hono RPC, ts-rest•*The persisted-query catalog is naturally the agent tool surface — each query is a bounded-cost MCP tool — want to sketch together what your GraphQL-as-agent-tools layer would actually look like in production?

Download FreeSocratopia · No reading required · No language barrier