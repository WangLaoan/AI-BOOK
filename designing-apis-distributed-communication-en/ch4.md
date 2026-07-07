# Chapter 4: Resource Design, URI Patterns, HTTP Methods


The previous chapter established Level 2 with selected extensions as the working REST target. This chapter gets concrete. We design resources, choose URI patterns, assign HTTP methods, and confront the PATCH-versus-PUT debate that has been simmering in API design circles for fifteen years. By the end, you should be able to walk into a design review for a new REST API and have an opinion, with reasons, about every URI on the table.


The chapter uses Vert's payments API (Workflow 1, continuing into Chapter 5) as the running example. We will not finish Workflow 1 here; the error model is a chapter of its own. We will get far enough that, by the end of this chapter, the request lines and response shells are clean, and the only thing missing is the error envelope.


## 4.1 Resources Are Nouns


The first commitment of Level 2 REST is that the API surface is organized around *resources*, which are nouns describing entities in the domain. Customers, charges, refunds, accounts, balances, transactions, webhooks, products, prices. Methods are not part of the resource name. `POST /create_charge` is wrong; `POST /charges` is right.


The rule sounds trivial. It is not. Engineers reach for verb-in-URL patterns repeatedly, partly because they think in functions, partly because their internal RPC habits leak through. The discipline of resources-as-nouns forces the designer to ask, *what is the entity here, and what is the operation on it?* Sometimes the operation does not have an obvious resource (sending a one-shot notification, triggering a recalculation, validating a coupon), and the temptation to write a verb URL is strongest. We will see in §4.4 how to handle these cases without abandoning the rule.


The nouns chosen should be **plural** and **lowercase**. `/charges`, not `/Charge`. The plural form reflects that the URL refers to a *collection*, and individual items live at `/charges/{id}`. Lowercase is conventional and avoids casing inconsistencies; URIs are case-sensitive at the path level by RFC 3986, so `/Charges` and `/charges` are different resources, and you do not want both to exist.


Resource names should be **stable** in a way that field names within a resource need not be. URL paths are nearly impossible to migrate without versioning: every consumer hardcodes them. Field names within a JSON payload can be migrated more easily (add the new name, deprecate the old, both populated for a window). So choose URL paths once, get them right, and treat them as immutable for the life of the API.


### Definition: Resource


A **resource**, in REST, is a named entity exposed by the API. It has an identifier (a URL), a representation (the JSON document a `GET` returns), and a set of valid operations (the HTTP methods that may be applied to it). A resource is *not* the same as a database row; many APIs expose resources that are computed, aggregated, or filtered views of the underlying storage, and the resource model exists for the convenience of the consumer, not the convenience of the database.


In plain language, this means: when you design the resource layer, you are designing the API's *vocabulary* for talking about the domain. The vocabulary will outlive any specific implementation. Choose it carefully.


### Common Misconception


A common misconception is that the resource layer must mirror the database schema. The reasoning is that consistency is a virtue and the database is the source of truth, so the API should reflect it directly.


The reasoning is wrong because the database schema and the API surface have different consumers with different needs. The database schema is consumed by your own code; it should be normalized, indexable, and easy to migrate. The API surface is consumed by external developers and agents; it should be denormalized where denormalization helps the consumer, aggregated where the consumer needs aggregates, and stable across database refactors.


When Stripe exposes a `Charge` object, the JSON document is not the row from `charges` in their Postgres. It is a denormalized view that combines fields from `charges`, `payment_methods`, `customers`, and probably a few computed fields. The denormalization serves the consumer, who does not want to make four follow-up requests to render a charge in their UI. The database schema underneath can be refactored (and has been, many times) without changing the API surface, because the API is a separate vocabulary.


The discipline: design the resource layer in the consumer's terms, then build the database underneath to support it efficiently. If you reverse the order, you will either expose database internals that you later regret, or end up with a permanent translation layer that nobody can change.


## 4.2 URI Patterns


We can now state the URI patterns that almost all Level 2 REST APIs follow.


**Collections and items.** `/{collection}` for the collection, `/{collection}/{id}` for an item.


```
GET    /charges               List charges
POST   /charges               Create a charge
GET    /charges/{id}          Get a charge
PATCH  /charges/{id}          Update a charge (partial)
DELETE /charges/{id}          Delete a charge
```


**Subresources.** When a collection is owned by or scoped to a parent resource, the URL nests:


```
GET    /customers/{cus_id}/charges          List a customer's charges
POST   /customers/{cus_id}/charges          Create a charge for a customer
GET    /customers/{cus_id}/charges/{id}     Get a specific charge for a customer
```


A few teaching points about nesting. First, nesting *can* extend indefinitely (`/customers/{cus_id}/subscriptions/{sub_id}/invoices/{inv_id}/line_items`), but in practice teams cap nesting at one or two levels and use top-level resources with foreign-key filters for the rest. Stripe, for instance, exposes `/invoices/{inv_id}/lines` but not `/customers/{cus_id}/subscriptions/{sub_id}/invoices/{inv_id}/lines`; instead the consumer reads `/invoices/{inv_id}/lines` and the invoice itself carries `customer` and `subscription` foreign keys. The reason for the cap is that deep nesting makes the URI brittle to ownership changes: if invoices later get associated with `accounts` instead of `customers`, every deeply-nested URI changes, but the flat `/invoices/{inv_id}/lines` does not.


Second, nesting and filters are duals. `/customers/{cus_id}/charges` and `/charges?customer={cus_id}` express the same query. The nested form reads slightly nicer for one-customer use cases; the filtered form generalizes to multi-criteria filters (`/charges?customer={cus_id}&#x26;status=succeeded&#x26;created.gte=2026-01-01`). Most APIs offer both; a few offer only one. The filtered form is the more powerful and is what Stripe leans toward; the nested form is more intuitive and is what GitHub's API leans toward.


**Actions on a resource.** When an operation does not map cleanly to a CRUD method (paying an invoice, capturing a charge, cancelling a subscription), the convention is to use a sub-path action verb:


```
POST /charges/{id}/capture       Capture an authorized charge
POST /charges/{id}/refund        Refund a charge
POST /invoices/{id}/pay          Pay an invoice
POST /subscriptions/{id}/cancel  Cancel a subscription
```


This is a deliberate, narrowly-scoped concession to verbs in URLs. The action sub-path is always a `POST` (since it changes server state), it always sits under the resource it acts on, and it is always a *named transition* in a state machine. The pattern is the most common way to handle state-machine APIs in REST.


An alternative for state-machine APIs is to use `PATCH` with a `status` field: `PATCH /subscriptions/{id} {"status": "cancelled"}`. This is arguably purer REST (everything is a resource update), and some APIs use it. The cost is that the consumer must know the state-machine rules (which status transitions are valid from which states); the action-sub-path makes the rules explicit at the URL level. Both work; action sub-paths are more common.


**Singleton resources.** When a resource is logically singular per parent (a customer has one billing address, an order has one shipping address), use the path without an `{id}`:


```
GET    /customers/{cus_id}/billing_address
PUT    /customers/{cus_id}/billing_address
DELETE /customers/{cus_id}/billing_address
```


The singular form makes the singularity explicit and frees the URL from a meaningless ID.


**Search and complex queries.** `GET /charges?q=...&#x26;filter=...` works for simple queries. For complex queries that exceed URL length limits or that should not appear in logs, some APIs introduce a `POST /charges/search` endpoint where the query body is a JSON object. This is a violation of GET-as-read, but it is a common pragmatic accommodation; document it clearly. (The IETF's `QUERY` method draft — `draft-ietf-httpbis-safe-method-w-body` — is the standards-track answer to this exact problem: a safe, idempotent, cacheable HTTP method that carries a body, addressing the original use case without overloading POST. As of 2026 it remains a working-group draft, not yet in production tooling; watch the space.)


### 4.2.1 Naming Conventions


Field and path naming follows a few stable conventions:


- **snake_case** for JSON field names and URL path segments (most common in REST APIs born after 2015: Stripe, Twilio, GitHub). Some older APIs use **camelCase** (Google's older REST APIs, some Microsoft Azure surfaces). Mixing the two within one API is the antipattern; pick one.
- **Singular nouns** in path segments that refer to one item (`/charges/{id}`); **plural nouns** in path segments that refer to collections (`/charges`).
- **No verbs** in path segments, except for action sub-paths (`/charges/{id}/capture`).
- **No file extensions** (`/charges.json`); use the `Accept` header for content negotiation (Chapter 20) or fix the response content type to one format.
- **No trailing slashes** consistently; either always have them or never have them, and document the choice.


The conventions are not laws. Many successful APIs deviate from one or another. What matters is *consistency within one API*: if you mix snake_case and camelCase, or verbs and noun-only paths, you double the cognitive load on every reader of your docs.


## 4.3 HTTP Methods Semantically


Level 2 REST assigns specific semantics to the HTTP methods. The four important ones, plus two less-common ones, are:


**GET.** Read a resource. Safe (does not modify state) and idempotent (calling repeatedly has the same effect as calling once). Cacheable. Should never have a request body in standard practice (though HTTP allows it, intermediaries handle GET-with-body inconsistently). Returns `200 OK` with the resource representation, or `404 Not Found` for a missing item. For collection GETs (`GET /charges`), an empty collection is `200 OK` with `data: []`, not `404 Not Found` — the collection exists; it just has no members.


**POST.** Create a new resource, *or* perform a state-changing action. Not safe, not idempotent (unless the consumer supplies an `Idempotency-Key`, Chapter 22). Returns `201 Created` with the new resource representation, or `200 OK` for action endpoints, or `4xx`/`5xx` for failures.


**PUT.** Replace a resource (or create it at a known URL). Not safe, but *idempotent*: PUT-ing the same body to the same URL twice has the same effect as PUT-ing once. Returns `200 OK` with the updated resource, or `201 Created` if the resource did not exist before the PUT, or `204 No Content` if the response carries no body.


**PATCH.** Partially update a resource. Not safe. Idempotency depends on the patch semantics (more in §4.4). Returns `200 OK` with the updated resource, or `204 No Content`.


**DELETE.** Remove a resource. Not safe, but *idempotent*: DELETE-ing twice has the same effect as DELETE-ing once (the second returns `404 Not Found` or `204 No Content`, but the resource is gone in either case). Returns `204 No Content` typically, or `200 OK` with a tombstone body.


**HEAD.** Like GET but returns only headers, not the body. Useful for "does this exist?" and "what is its `ETag`?" probes. Cacheable. Most APIs do not implement HEAD explicitly; the HTTP spec says servers SHOULD support it, and many do via framework default.


**OPTIONS.** Returns the allowed methods on a URL and is used by CORS preflight. Most public APIs implement it for CORS purposes only.


The two non-obvious assignments are PUT vs. POST and PUT vs. PATCH.


### 4.3.1 PUT vs. POST


The rule is: PUT replaces at a known URL; POST creates at a server-assigned URL.


When the client knows the URL of the resource before creating it (perhaps because the client assigns the ID, as in `PUT /users/{username}`), PUT is correct. When the server assigns the ID, POST is correct (`POST /charges` returns the new charge at `/charges/ch_abc123`).


POST is more common in 2026 REST APIs, because server-assigned IDs are the dominant pattern. PUT-as-create is found in APIs where the client owns the namespace: storage systems (`PUT /buckets/{name}/{path}`), DNS APIs (`PUT /zones/{domain}/records/{name}`), and similar.


A nuance worth flagging: POST is *not idempotent* by default. The standard behavior of "POST `/charges` with body B" is "create a new charge, even if you've created one with body B before." This is intentional and correct: a payment API must not silently deduplicate two genuinely-intended payments because their bodies happened to match. Idempotency on POST is opt-in via the `Idempotency-Key` header (Chapter 22), where the client supplies a unique key per intended operation and the server returns the same result for repeated calls with the same key.


### 4.3.2 PUT vs. PATCH


This is the harder choice and the one that produces the most argument.


**PUT** replaces the entire resource with the body. If `GET /users/alice` returns `{"name": "Alice", "email": "alice@example.com"}` and you `PUT /users/alice` with body `{"name": "Alice"}`, the spec answer is that `email` is *deleted* (because it was absent from the PUT body, and PUT means replace). PUT requires the client to send the complete resource state, including fields the client may not care about. (In practice, many production frameworks preserve system-managed fields like `id` and `created_at` under PUT — that's a pragmatic deviation from strict-replace, but the spec semantics is what the contract documents.)


**PATCH** applies a partial update. The body describes the changes, not the new state. The body's semantics depend on the patch format:


- **JSON Merge Patch (RFC 7396):** the body is a JSON document whose fields override the corresponding fields in the resource; absent fields are left alone; explicit `null` fields are deletions. Most popular in 2026.


- **JSON Patch (RFC 6902):** the body is an array of operations (`add`, `remove`, `replace`, `move`, `copy`, `test`) on JSON paths. More powerful (atomic ordered operations, conditional `test`), more verbose.


For most APIs in 2026, the choice is PATCH with JSON Merge Patch. The reasoning:


- The client almost always wants partial updates; sending the full body is annoying and error-prone.
- JSON Merge Patch is intuitive: "the body shows what changed."
- JSON Patch's power (atomic ordered ops, conditionals) is rarely needed for typical resource updates; when it is, the more specialized format earns its complexity.


PUT survives as a useful method, but its niche is narrower than its name suggests. PUT is good when:


- The client owns the URL (PUT-as-create).
- The resource is a single value (`PUT /flags/{name}` with body `true` or `false`).
- The semantic of "replace" is exactly what the client wants (uploading a new version of a configuration that should fully overwrite the old one).


For everything else, PATCH wins, and JSON Merge Patch is the body format.


### Common Misconception


A common misconception is that PATCH must use JSON Merge Patch — that "PATCH" implies the Merge Patch semantics. This is wrong. PATCH is method-defined as "partial update," and the format of the partial update is specified by the request's `Content-Type` header. `application/merge-patch+json` is JSON Merge Patch; `application/json-patch+json` is JSON Patch; `application/json` is a server-defined format (typically Merge-Patch-like but not formally so). The publisher should declare the supported format(s) in the OpenAPI document and validate the `Content-Type` on incoming PATCH requests.


The cost of getting this wrong: consumers send what they think is a Merge Patch, the server interprets it as a different format, and the response is silently wrong. The fix is to require the `Content-Type` explicitly and reject requests with the wrong type (`415 Unsupported Media Type`).


## 4.4 Designing Vert's Payments API


We now apply the conventions to design the URI surface for Vert's payments API. We will not yet design the error envelope (Chapter 5) or the pagination (Chapter 6); those have their own depths. We focus on URIs, methods, and resource shapes.


The domain: customers create charges against payment sources, get refunds, manage subscriptions, and receive webhooks.


```
# Customers
GET    /v1/customers                    List customers
POST   /v1/customers                    Create a customer
GET    /v1/customers/{cus_id}           Get a customer
PATCH  /v1/customers/{cus_id}           Update a customer
DELETE /v1/customers/{cus_id}           Delete a customer

# Customer billing address (singleton)
GET    /v1/customers/{cus_id}/billing_address
PUT    /v1/customers/{cus_id}/billing_address
DELETE /v1/customers/{cus_id}/billing_address

# Payment sources
GET    /v1/customers/{cus_id}/sources           List sources for a customer
POST   /v1/customers/{cus_id}/sources           Attach a source to a customer
DELETE /v1/customers/{cus_id}/sources/{src_id}  Detach a source

# Charges (top-level collection)
GET    /v1/charges                              List charges (filterable)
POST   /v1/charges                              Create a charge
GET    /v1/charges/{ch_id}                      Get a charge
POST   /v1/charges/{ch_id}/capture              Capture an authorized charge
POST   /v1/charges/{ch_id}/refund               Refund a charge

# Refunds
GET    /v1/refunds                              List refunds (filterable)
GET    /v1/refunds/{re_id}                      Get a refund

# Subscriptions
GET    /v1/subscriptions                        List subscriptions
POST   /v1/subscriptions                        Create a subscription
GET    /v1/subscriptions/{sub_id}               Get a subscription
PATCH  /v1/subscriptions/{sub_id}               Update a subscription
POST   /v1/subscriptions/{sub_id}/cancel        Cancel a subscription

# Invoices
GET    /v1/invoices                             List invoices
GET    /v1/invoices/{inv_id}                    Get an invoice
POST   /v1/invoices/{inv_id}/pay                Pay an invoice
POST   /v1/invoices/{inv_id}/void               Void an invoice

# Webhook endpoints (Vert calls back to merchants)
GET    /v1/webhook_endpoints                    List configured endpoints
POST   /v1/webhook_endpoints                    Register a new endpoint
GET    /v1/webhook_endpoints/{we_id}            Get an endpoint
PATCH  /v1/webhook_endpoints/{we_id}            Update an endpoint
DELETE /v1/webhook_endpoints/{we_id}            Delete an endpoint
```


A few design choices to defend:


**Why are charges top-level, not nested under customers?** Charges are queryable across customers in real workflows: "show me all failed charges in the last 24 hours," "show me refunds for this campaign." If charges nested under customers, these queries would be awkward (you would either have to list all customers and aggregate, or fall back to a flat `/charges?customer=...` endpoint anyway). Top-level collections with foreign-key filters are the more general pattern.


**Why is `cancel` an action sub-path rather than `PATCH /subscriptions/{id} {"status": "cancelled"}`?** Cancellation has side effects beyond a status flip: prorated refunds may be issued, downstream services may be notified, the cancellation reason may be required. Encoding it as a status patch hides this complexity; the action sub-path makes the operation explicit and lets the request body carry cancellation-specific parameters (`{"reason": "customer_request", "prorate": true}`) without polluting the subscription's update schema.


**Why is `pay` on invoices a POST sub-path rather than a top-level `/payments` collection?** Because the semantic "pay this specific invoice" is more natural as an action on the invoice than as the creation of a new payment resource. The underlying implementation may create a Charge or similar, but the consumer's mental model is "I'm paying invoice X," and the URL should reflect the consumer's model.


**Why is `cus_id` (with prefix) the identifier?** Stripe popularized the convention of prefixed identifiers: `cus_xyz` for customers, `ch_xyz` for charges, `re_xyz` for refunds. The benefit is that the resource type is identifiable from the ID alone, which helps debugging, logging, and prevents categories of bugs where a customer ID is accidentally used as a charge ID. The cost is that the ID is longer and the consumer has to know the prefix conventions. The benefit dominates for any API with more than a handful of resource types.


We will return to this surface in Chapter 5 (errors), Chapter 6 (pagination on the list endpoints), Chapter 20 (versioning, the `/v1/` prefix), Chapter 22 (idempotency on POST `/v1/charges`), and Chapter 24 (authentication). By Chapter 29 we will have a complete, multi-protocol view of this same domain.


### Thread B Sidebar: Fetch a User's Orders — the REST Shape


Before closing the chapter we introduce a cross-protocol benchmark that will recur in five later chapters. The domain shifts briefly from Vert's payments to a generic Users / Orders example, because the same operation needs to be expressed in REST, GraphQL, tRPC, gRPC, events, and MCP, and Vert's payments surface doesn't have an obvious "user's orders" analogue. One operation, six protocol shapes; the REST shape is the baseline.


```
GET /v1/users/{user_id}/orders?limit=20&#x26;cursor={opaque_cursor}&#x26;status=fulfilled HTTP/1.1
Accept: application/json
Authorization: Bearer {token}
```


Response (200 OK):


```
{
  "data": [
    { "id": "ord_K2p9zN7vTxM3", "status": "fulfilled", "total_cents": 4995, "created_at": "2026-05-19T09:30:15Z" },
    { "id": "ord_M4q1xR5wPyN6", "status": "fulfilled", "total_cents": 12300, "created_at": "2026-05-18T11:02:44Z" }
  ],
  "next_cursor": "eyJjcmVhdGVkX2F0IjoiMjAyNi0wNS0xOFQxMTowMjo0NFoifQ"
}
```


Design notes:


- `/users/{user_id}/orders` is a sub-collection; `user_id` carries scope. Alternative top-level form `GET /v1/orders?user_id={user_id}` is also defensible (better when orders are queried by criteria other than user); the sub-collection form privileges the user-centric read.
- Cursor pagination (Chapter 6), not offset. Offset would drift if orders are added or cancelled between pages.
- `status` is an optional filter; the contract documents the closed set of values.
- Errors follow RFC 9457 (Chapter 5): `403 forbidden` if the caller is not the user (or an authorized agent for the user), `404` if the user does not exist.


We will see GraphQL's (Chapter 7), tRPC's (Chapter 9), gRPC's (Chapter 10), event-driven (Chapter 13), and MCP (Chapter 27) renderings of the same operation, and recap the side-by-side in Chapter 29.


## 4.5 The Resource You Cannot Name


A common test of the resource-as-noun discipline is the operation that does not have an obvious resource. Consider:


- **Send an SMS notification.** The notification itself is the resource: `POST /v1/notifications` with body specifying the recipient and message.


- **Run a recalculation job.** The job is the resource: `POST /v1/recalculation_jobs` creates one, `GET /v1/recalculation_jobs/{id}` checks its status.


- **Validate a coupon code without applying it.** This is a query, not a state change: `GET /v1/coupons/{code}/validate`, or simpler, `GET /v1/coupons/{code}` returns the coupon resource with a `valid` field.


- **Send a one-shot password-reset email.** The reset request is the resource: `POST /v1/password_resets` with body specifying the user.


The pattern: when you cannot name the resource immediately, look for the *consequence* of the operation and name *that*. The notification is sent (so the resource is "notifications"); the recalculation runs (so the resource is "jobs"); the password reset is initiated (so the resource is "password_resets"). This pattern works in nearly every case, and the few cases where it does not work cleanly (like coupon validation, which is a pure read) collapse into existing query endpoints.


What you should avoid: verb URLs (`POST /send_sms`, `POST /run_recalculation`). These work, but they fragment your URL space, prevent the Level 2 benefits of GET-as-read and POST-as-create, and signal to readers that the API was designed without resource discipline. If you have ten such verb URLs, you have a Level 1 API by Richardson's framework; if you have one or two, you are usually one design pass away from converting them to resource-action sub-paths.


A few minutes of thought to find the right noun pays off across the API's lifetime.


## 4.X Exercises


### Concept Check


**Q1.** State the difference between PUT and PATCH in one sentence each. Then give one situation where PUT is the better choice and one where PATCH is.


Hint
Think about whether the client knows (and intends to send) the full resource state, or only the fields it wants to change.


**Answer:** **PUT** replaces the resource entirely with the body, requiring the client to send the complete resource state. **PATCH** applies a partial update, with the body describing only what changes (typically in JSON Merge Patch or JSON Patch format).


PUT is better when uploading a complete configuration file that should fully overwrite the previous version, such as `PUT /v1/projects/{id}/config` with the full config blob. The replace semantics match the intent ("this is the new config; throw away the old").


PATCH is better for almost all everyday resource updates, where the client wants to change one or two fields without disturbing the rest. `PATCH /v1/customers/{cus_id} {"email": "new@example.com"}` updates only the email; PUT would require the client to fetch the customer, modify the email, and send the entire resource back, which is more network, more code, and more chances for race conditions.


**Q2.** A teammate proposes the URL `POST /api/customers/{cus_id}/charges/{ch_id}/capture`. Critique this URL by the conventions in the chapter, and propose an alternative if you find a problem.


Hint
Think about the depth of nesting and whether charges are best nested under customers in the first place.


**Answer:** Two related problems with the URL:


1. **Deep nesting.** The URL nests two levels (customer, then charge). If charge ownership later changes (charges become associated with accounts instead of customers, for instance), every URL using this pattern breaks. Most successful payment APIs flatten charges to top-level and use foreign-key filters for cross-cutting queries.


2. **Redundant identification.** The `{ch_id}` already uniquely identifies the charge; the `{cus_id}` in the URL is redundant and creates ambiguity if the IDs disagree (what if the customer ID does not match the charge's customer?). The server has to validate consistency, return an error if they disagree, and document the check, all of which is overhead the flat URL avoids.


The proposed alternative is `POST /v1/charges/{ch_id}/capture`. The charge ID uniquely identifies the charge; the action sub-path expresses the operation; ownership-related queries (list charges for customer X) move to filters on the flat collection: `GET /v1/charges?customer={cus_id}`.


The general principle: nest at most one level, and prefer top-level collections with foreign-key filters for cross-cutting queries.


**Q3.** Why does the chapter recommend opaque-string IDs with type prefixes (e.g., `ch_abc123`) over auto-increment integers?


Hint
Think about (a) what information leaks from integer IDs, (b) what happens when you want to change the ID scheme later, (c) what types of bugs the prefix prevents.


**Answer:** Three reasons:


1. **Integer IDs leak information.** A sequential integer ID tells the consumer (or an attacker scanning IDs) how many resources exist, how fast they are being created, and whether they can enumerate the entire space. For public APIs, this is at minimum embarrassing (revealing your business metrics) and at worst a security issue (enumerating private resources). Opaque strings reveal nothing.


2. **Integer IDs are hard to change.** A consumer who has stored `customer_id: 12345` in their database is implicitly depending on the integer property — they may sort by ID, range-query by ID, or compare two IDs for ordering. When the publisher later wants to switch to UUIDs (perhaps to avoid leaking volume) or to Snowflake IDs (for distributed generation), all of these uses break. Opaque strings make the publisher's freedom to change the underlying scheme an explicit non-breaking property of the contract.


3. **Type prefixes prevent category errors.** With `ch_abc123` for charges and `cus_xyz789` for customers, it is structurally impossible to accidentally use a customer ID where a charge ID was expected; the prefix mismatch shows up immediately in logs, in error messages, and in code review. Bare integer IDs (`12345` for both charges and customers, distinguished only by where they appear) make this category of bug invisible until it produces a wrong answer in production.


The cost of opaque-string prefixed IDs is more bytes on the wire (the prefix is wasted bytes) and the consumer must learn the prefix conventions. Both are minor compared to the benefits, which is why the convention dominates in 2026 API design.


### Application Problems


**Q1.** Design the URI surface for a blog platform with these resources and operations: posts (CRUD), comments on posts (CRUD), users (CRUD), likes on posts (toggle), search across posts. Include the HTTP method for each endpoint. Argue for any non-obvious design decisions.


Hint
Decide whether comments nest under posts (and how deeply), how to express the like-toggle operation, and how search works.


**Answer:**


```
# Users
GET    /v1/users                          List users
POST   /v1/users                          Create a user
GET    /v1/users/{user_id}                Get a user
PATCH  /v1/users/{user_id}                Update a user
DELETE /v1/users/{user_id}                Delete a user

# Posts (top-level)
GET    /v1/posts                          List posts (filter by ?author=, ?status=, ?tag=)
POST   /v1/posts                          Create a post
GET    /v1/posts/{post_id}                Get a post
PATCH  /v1/posts/{post_id}                Update a post
DELETE /v1/posts/{post_id}                Delete a post

# Comments (nested under posts)
GET    /v1/posts/{post_id}/comments       List comments for a post
POST   /v1/posts/{post_id}/comments       Create a comment on a post
GET    /v1/posts/{post_id}/comments/{comment_id}  Get a comment
PATCH  /v1/posts/{post_id}/comments/{comment_id}  Update a comment
DELETE /v1/posts/{post_id}/comments/{comment_id}  Delete a comment

# Likes (action sub-path; toggle)
PUT    /v1/posts/{post_id}/like           Like a post (PUT is idempotent: "set this like to exist")
DELETE /v1/posts/{post_id}/like           Unlike a post (DELETE is idempotent: "ensure this like does not exist")
GET    /v1/posts/{post_id}/likes          List users who liked a post

# Search
GET    /v1/posts?q=...&#x26;author=...&#x26;tag=... Search posts via filters on the collection
```


**Design decisions:**


*Comments nested under posts.* Comments are owned by their post, do not exist outside a post context, and most consumer queries are "comments on this post." Nesting expresses ownership and is the natural URL for the common query. The flat alternative (`/v1/comments?post=...`) is also defensible; the nested form is slightly more idiomatic for owned subresources.


*Likes as `PUT/DELETE /v1/posts/{id}/like`.* The like is a relationship between a user and a post, identified by the current user's identity (from the auth token). PUT is the right verb for "set this relationship to exist" because PUT is idempotent — calling it twice produces the same state as calling it once. POST would also work but is not idempotent at the HTTP level, so retries on flaky networks need extra discipline. DELETE on the same path removes the like; calling it twice still leaves the like absent. Returning `200 OK` with the current like count is a common convenience. The alternative would be `POST /v1/posts/{id}/likes` (treating likes as a sub-collection), which is also fine; the singular PUT form is tighter because there is at most one like per (user, post) pair, and PUT's idempotency matches the toggle semantics naturally.


*Search as filters on the collection rather than a separate `/search` endpoint.* For most use cases, search is filtering: `?q=tag-name&#x26;author=alice&#x26;tag=rust`. Reserving `/search` is appropriate when the query has a separate complex syntax (full-text, faceted, etc.) that does not map cleanly to URL parameters. For a typical blog, filters on `/v1/posts` suffice; a more complex search later can introduce `/v1/search` without breaking the existing surface.


**Q2.** A teammate writes the following endpoint: `POST /v1/users/{user_id}/update_email` with body `{"new_email": "..."}`. Identify three things you would change, in priority order.


Hint
Method? Verb in URL? Body shape?


**Answer:**


1. **Replace the verb-in-URL with a resource update.** `POST /v1/users/{user_id}/update_email` is a Level 1 pattern. The correct REST idiom is `PATCH /v1/users/{user_id}` with body `{"email": "..."}`. The method (PATCH) carries the partial-update semantic; the URL stays clean.


2. **Use the canonical field name.** The body uses `new_email`, but the canonical field on the user resource is `email`. The consumer should be able to read a `User` and write back the same field name; the `new_` prefix introduces a special vocabulary that does not exist elsewhere. A field called `new_email` in the patch body, but `email` in the response, is the kind of inconsistency that costs consumers minutes per integration.


3. **Consider whether email change is a state-machine transition with side effects.** Email changes often require verification (a token sent to the new address, the change applied on click). If so, the operation is not a simple resource patch; it is an action with workflow consequences. The right design might be `POST /v1/users/{user_id}/email_change_requests` to create a verification request, then `POST /v1/email_change_requests/{id}/confirm` (or a `PATCH` with a token) to commit. The original endpoint conflated "change the field" with "initiate a workflow"; separating them makes both clearer.


In a real review, change 1 is non-negotiable; changes 2 and 3 are defensible alternatives depending on team conventions and the actual semantics of the email change.


**Q3.** Your team has an existing API where every endpoint is `POST` and the URL contains verbs (`/api/create_user`, `/api/get_user`, `/api/update_user`, `/api/delete_user`, `/api/list_users`). You have agreement to migrate to Level 2 over the next quarter. Write the migration table mapping each old endpoint to its new endpoint.


Hint
Each old endpoint has exactly one new equivalent. Some of the old endpoints use POST because of habit; the new methods will be more varied.


**Answer:**


| Old | New |
|---|---|
| `POST /api/create_user` | `POST /api/v2/users` |
| `POST /api/get_user` (with `{id}` in body) | `GET /api/v2/users/{id}` |
| `POST /api/update_user` (with `{id, ...fields}` in body) | `PATCH /api/v2/users/{id}` with `{...fields}` |
| `POST /api/delete_user` (with `{id}` in body) | `DELETE /api/v2/users/{id}` |
| `POST /api/list_users` (with filters in body) | `GET /api/v2/users?...filters` |


A few notes on this migration:


*The version prefix changes to `/v2/`.* Even if the old API had a `/v1/` prefix, the new surface is so different (different methods, different URLs) that consumers will treat the migration as a v1-to-v2 migration anyway. Bumping the version makes the discontinuity explicit and the old surface easy to deprecate-and-sunset.


*The filters move from body to query string.* `GET /api/v2/users?status=active&#x26;created_after=2026-01-01` is the idiom. For very complex filters, see the `POST /search` discussion above.


*The body of `POST /api/create_user` may need fields re-named.* If the old API had `{"user": {"name": "..."}}`, the new API likely flattens to `{"name": "..."}` directly. Document the changes.


*Run both surfaces in parallel for at least six months.* The old surface returns `Deprecation` and `Sunset` headers; consumers migrate at their pace; the old endpoints become `410 Gone` only after access logs show near-zero traffic. Chapter 20 covers this lifecycle in detail.


### Think Deeper


**Q1.** The chapter argues that resource design is the API's *vocabulary* for talking about the domain, and that the vocabulary outlives any specific implementation. Is this always true, or are there workloads where the API surface should expect to change shape over time?


**Discussion:** The claim is mostly true for *named*, *durable* domain concepts: customers, charges, orders, users. These concepts have meaning outside any specific application and tend to remain stable for the life of the business. Changing them is expensive but possible (under versioning), and the high cost is what disciplines design.


The claim is *less* true for: (a) **operational resources** like jobs, runs, deployments, builds — these often reflect the current implementation more than the durable domain; their schemas can change relatively cheaply because they are typically read-mostly and short-lived. (b) **analytics resources** — metrics, reports, dashboards — where the underlying data schema evolves rapidly with the business's measurement needs; many APIs treat these as more loosely-typed surfaces (often returning shape-flexible result sets) precisely because the domain is moving. (c) **internal APIs between teams in the same company** where the publisher and consumer can coordinate migrations; here the cost of breaking changes is lower because both sides can move together.


A defensible synthesis: durable domain resources should be designed for permanence; operational and internal resources can be designed for evolution, with explicit looser contracts and faster deprecation lifecycles. The discipline of treating the API as vocabulary still applies, but the vocabulary's expected lifetime varies.


**Q2.** The chapter recommends action sub-paths (`POST /charges/{id}/capture`) over status patches (`PATCH /charges/{id} {"status": "captured"}`) for state-machine transitions. Defend the opposite position: that status patches are better.


**Discussion:** A defensible counter-position:


*Status patches are more uniform.* All state changes go through the same endpoint, with the same auth and rate-limit rules. Action sub-paths require a separate endpoint per transition, multiplying the surface area; status patches keep the surface compact.


*Status patches are easier to evolve.* When a new state is added (`captured` becomes `partially_captured` followed by `fully_captured`), no new endpoint is needed; just new enum values. Action sub-paths require a new endpoint and a new piece of documentation per state.


*Status patches reflect the resource model honestly.* A charge has a `status` field; transitioning between states is updating that field. The action-sub-path framing treats the transition as a separate first-class concept, which is sometimes (but not always) more complex than the underlying reality.


*Where the chapter's recommendation wins.* The chapter wins when the transition has side effects beyond a status flip, when the transition takes parameters (`{"reason": "...", "prorate": true}` for cancellation), or when the publisher wants to apply different rate limits or auth checks to different transitions. In those cases, the action sub-path's explicitness is worth its cost.


*Synthesis.* The choice is engineering, not theology. APIs that lean heavily on state machines with side effects tend to prefer action sub-paths; APIs where state transitions are pure status flips can simplify with status patches. Stripe uses action sub-paths heavily; some workflow APIs use status patches. Both can be successful.


**Q3.** "REST is dead; everyone is moving to GraphQL or gRPC anyway." Take a position on this claim and defend it with evidence from 2024–2026 industry adoption patterns.


**Discussion:** The claim is overstated. REST (in the Level-2-with-extensions sense) remains the dominant pattern for public APIs in 2026. Stripe, Twilio, GitHub, Shopify, Slack, Discord, Notion, Linear, OpenAI, Anthropic — almost every major public API is REST. The reason is not inertia; it is that REST is the *Schelling point* of HTTP-based API design: every language has good HTTP clients, every developer can read a `curl` command, every gateway and intermediary works out of the box, and the contract languages (OpenAPI) are mature.


What has actually grown:


- **GraphQL** has grown in *internal aggregation use cases* (multi-client mobile/web apps that need to aggregate from many backends; Shopify's Storefront API; GitHub's GraphQL surface alongside their REST one). It has *not* displaced REST as the public-API default.
- **gRPC** has grown in *internal microservice communication*, especially in polyglot environments where the codegen benefits compound. It has *not* displaced REST for public APIs (with rare exceptions like gRPC services exposed via gRPC-Web).
- **tRPC and type-safe RPC** (Chapter 9) has grown in *TypeScript-everywhere shops*, especially for the internal API between Next.js front-ends and Node.js back-ends. It has *not* displaced REST for cross-language or public use.
- **MCP** has grown rapidly as the *agent tool surface*, but MCP servers typically front existing REST (or RPC) APIs; MCP is a *layer* on top, not a replacement.


A defensible position: REST is not dead; it is *one of several* options that a 2026 API team chooses among based on workload fit. GraphQL, gRPC, tRPC, and MCP each have niches where they win, and the rest of this book is largely about teaching you to choose. Predicting REST's death has been a recurring genre in API commentary for fifteen years and has never come true; the reason is that REST sits at a Schelling point that the alternatives have not displaced.


## Chapter Summary


This chapter took the abstract Level 2 commitment of Chapter 3 and made it concrete. Resources are nouns (plural, lowercase, snake_case). URLs follow `/collection/{id}` patterns with at most one level of nesting and foreign-key filters for cross-cutting queries. Action sub-paths (`POST /resource/{id}/action`) handle state-machine transitions with side effects; PATCH with JSON Merge Patch handles partial updates. PUT survives in narrow niches (PUT-as-create for client-owned URLs, single-value resources, full replace).


HTTP methods carry semantics: GET (safe, idempotent, cacheable), POST (create or action, not idempotent without `Idempotency-Key`), PUT (replace, idempotent), PATCH (partial update), DELETE (idempotent). Choosing the right method unlocks caching, safe retries, intermediary policy, and observability that Level 1 forfeits.


The "resource you cannot name" pattern — finding a noun for operations that initially seem like pure actions — converts verb URLs to resource-action sub-paths in nearly every case, preserving the design discipline.


We designed the URI surface for Vert's payments API: customers, sources, charges (top-level, with action sub-paths for capture and refund), refunds, subscriptions, invoices (with `pay` and `void` sub-paths), webhook endpoints. We chose opaque-string prefixed IDs (`cus_`, `ch_`, `re_`) and explained why type prefixes prevent a class of category-error bugs. The surface is incomplete; Chapter 5 will add the RFC 9457 error envelope, Chapter 6 will add pagination on the list endpoints, and Chapters 20–24 will add versioning, contract tests, idempotency, and authentication.


Looking ahead, Chapter 5 addresses error responses — the half of the API surface that gets the least design attention and produces the most consumer pain. We will adopt RFC 9457 Problem Details as the standard, design error codes that agents can act on, and see the AI Consumer Lens sidebar in earnest for the first time. The four bindings from Chapter 1 will all be in evidence: contract-first errors (a Problem Details schema in OpenAPI), versioning-default (error codes are extensible without breaking consumers), failure-first (the chapter is *entirely* about failure), and AI-era (machine-readable errors for agents).

© Socratopia — socratopia.app← PreviousREST Principles and Richardson Maturity HonestlyNext →Status Codes, Error Responses, RFC 9457 Problem Details•*Type-prefixed opaque IDs like cus_, ch_, re_ look folksy but prevent a whole class of category-error bugs; want to audit your current ID scheme together and find the quiet traps before they bite?

Download FreeSocratopia · No reading required · No language barrier