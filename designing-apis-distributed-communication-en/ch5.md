# Chapter 5: Status Codes, Error Responses, RFC 9457 Problem Details


If chapter 4 was about the happy path, this chapter is about everything else. Most APIs spend ninety percent of their design attention on success responses and the remaining ten on errors, but consumers spend roughly the inverse ratio of their time on the two. Every successful request looks the same; every failure is its own small story that the consumer must read, classify, and act on. The quality of the error model is therefore the quality of the consumer's failure-handling experience, which is the quality of the API in production.


This chapter standardizes on **RFC 9457 Problem Details for HTTP APIs**, the 2023 update to the older RFC 7807. We will design the Problem envelope, pick HTTP status codes carefully, design an extensible code taxonomy that agents can act on, and walk Beatriz's payment-error taxonomy at Vert as a worked example. We will also see, for the first time in this book, the **AI Consumer Lens sidebar** in earnest: agents need machine-readable errors more than humans do, and the reasons compound.


The voice this chapter borrows is the IETF/RFC tradition: precise, prescriptive, willing to call out the difference between "what HTTP allows" and "what disciplined APIs should do." Mark Nottingham's RFCs on HTTP semantics (RFC 9110 *HTTP Semantics*, RFC 9111 *HTTP Caching*, and the working-group output that became RFC 9457 *Problem Details*) are the load-bearing references; his blog at mnot.net is where the practitioner-facing arguments appear. The Sentry team's writing on structured error payloads informs the production-instrumentation side.


## 5.1 HTTP Status Codes Honestly *(Thread C Lie #1 — Wrong HTTP Status Codes)*


HTTP defines five classes of status codes:


- **1xx (Informational):** intermediate responses. `100 Continue`, `101 Switching Protocols`, `103 Early Hints`. Rare in REST APIs; relevant in WebSocket upgrades (Chapter 17) and HTTP/3 0-RTT.
- **2xx (Success):** the request succeeded. `200 OK`, `201 Created`, `202 Accepted`, `204 No Content`.
- **3xx (Redirection):** further action is needed. `301 Moved Permanently`, `302 Found`, `304 Not Modified`, `307 Temporary Redirect`, `308 Permanent Redirect`.
- **4xx (Client Error):** the request was malformed or unauthorized. `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `410 Gone`, `422 Unprocessable Content`, `429 Too Many Requests`.
- **5xx (Server Error):** the server failed. `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`.


The class is the most important signal. A client cannot recover from a 5xx by changing the request (the failure was on the server); it can sometimes recover from a 4xx (by fixing the request); it should follow a 3xx (by following the redirect); it has succeeded on a 2xx.


The within-class code is the secondary signal. Many APIs use only a handful of codes (`200`, `201`, `400`, `401`, `404`, `500`) and let the body carry the rest. The more disciplined practice is to use the codes accurately, because intermediaries (CDNs, load balancers, monitoring) key on them.


A few code choices that matter:


**`400` vs. `422`.** Both are "the request is bad," but they differ in *why*. `400 Bad Request` means the request is malformed at the HTTP level — invalid JSON, missing required header, content type mismatch. `422 Unprocessable Content` (originally specified as "Unprocessable Entity" in WebDAV / RFC 4918; registered for general HTTP use and renamed to "Unprocessable Content" in RFC 9110 §15.5.21) means the request is syntactically well-formed but semantically invalid — the JSON parses, but the values violate business rules (`amount: -50`, `currency: "ZZZ"`, `source: unknown_source`). Using `400` for both is common but loses information; the consumer cannot tell whether to fix their request formatter or their data validation. Use `422` for semantic validation errors and `400` for syntactic ones.


**`401` vs. `403`.** `401 Unauthorized` means "we don't know who you are" — the request lacked credentials or the credentials were invalid (expired token, wrong API key). `403 Forbidden` means "we know who you are, but you can't do this" — the credentials are valid but the principal lacks permission. These have different remediation paths (re-authenticate vs. request access), and conflating them sends the consumer down the wrong path.


**`404` vs. `410`.** `404 Not Found` means "this resource does not exist (we make no claim about whether it ever did)." `410 Gone` means "this resource existed and is permanently removed." The distinction matters for deprecation lifecycles: an endpoint that has been sunset should return `410` so consumers know to stop calling (Chapter 20).


**`409 Conflict`.** Used for state conflicts: trying to delete a resource that has dependent resources, trying to update with a stale `ETag`, trying to create a resource where one already exists with the same natural key. Often paired with `412 Precondition Failed` for ETag-based optimistic concurrency.


**`429 Too Many Requests`.** Rate limiting. Always paired with a `Retry-After` header indicating when the consumer may retry. Chapter 23.


**`500 Internal Server Error` vs. `502/503/504`.** `500` is generic; `502 Bad Gateway` indicates an upstream failure; `503 Service Unavailable` indicates the service is temporarily down (maintenance, overload) and may include `Retry-After`; `504 Gateway Timeout` indicates an upstream timeout. Consumers retry 502/503/504 with backoff (Chapter 22); they may not retry `500`, because the cause is unknown.


The discipline: pick the most specific applicable code. Generic `400`s and `500`s waste a signal that the HTTP protocol gave you for free.


### Common Misconception


A common misconception is that returning `200 OK` with `{"error": "..."}` in the body is acceptable because the request "succeeded at the HTTP layer" and only the business logic failed. The reasoning is that HTTP is about transport, not semantics, and the body is where semantics live.


The reasoning is wrong for several reasons:


1. **Intermediaries lie.** Load balancers, gateways, CDNs, and monitoring tools key on the status code. A `200 OK` with `error` in the body looks like success to all of them; your error rate dashboard reads 0, your SLO does not fire, and you discover the problem only when consumers complain. The status code is the contract for *everything that reads HTTP*, not just the application.


2. **Consumer libraries dispatch on status.** Most HTTP client libraries (axios, requests, OkHttp, reqwest) treat 4xx and 5xx as errors and 2xx as success, applying retry and error-handling logic accordingly. A `200 OK` with body-encoded error bypasses all of this and forces every consumer to write custom error-detection logic.


3. **Agents bypass error handling too.** An LLM agent that receives `200 OK` from a tool will treat the call as successful and continue with the (corrupt) result. The error stays invisible until it produces a wrong answer downstream.


The discipline: use HTTP status codes as the primary error signal. The body's job is to give *detail*, not to *announce* the error.


## 5.2 RFC 9457 Problem Details *(Thread C Lie #5 — Unstructured Error Responses)*


RFC 9457 ("Problem Details for HTTP APIs," 2023, replacing RFC 7807 from 2016) standardizes a JSON envelope for error responses. The envelope is the recommended default for any HTTP API in 2026 and is widely supported by SDK generators, contract testing tools, and observability platforms.


The minimal Problem Details body:


```
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json

{
  "type": "https://errors.vert.example.com/insufficient_funds",
  "title": "Insufficient funds",
  "status": 422,
  "detail": "The card on file does not have sufficient available balance to charge $49.99.",
  "instance": "/v1/charges/ch_abc123"
}
```


The five standard fields:


- **`type`** (URI, optional but recommended): a URI identifying the error type. The URI is the primary identifier for the error class; it is stable, machine-readable, and globally unique. The conventional pattern is `https://errors.{your-domain}.com/{error-slug}`, where `error-slug` matches the `code` extension field (e.g., `https://errors.vert.example.com/insufficient_funds`). The URI SHOULD resolve to a human-readable documentation page, but RFC 9457 treats it as an opaque identifier first — resolution is strongly recommended but not required for compliance.
- **`title`** (string, required): a short, human-readable summary of the error type. SHOULD be the same for every occurrence of the same error type.
- **`status`** (integer, required): the HTTP status code, repeated in the body for ease of access.
- **`detail`** (string, optional): a human-readable explanation specific to this occurrence (with concrete amounts, IDs, reasons).
- **`instance`** (URI, optional): a URI identifying this specific occurrence. Two formats are acceptable: (a) as a URL, use the request URL (`/v1/charges/ch_abc123`) or a log-query link; (b) as an opaque identifier, use a publisher-scoped URN such as `urn:vert:request:req_9k4mP3xQwTzR8vN2` — if you specifically want a UUID-shaped identifier, use the `urn:uuid:` scheme with a real RFC 4122 UUID (e.g., `urn:uuid:550e8400-e29b-41d4-a716-446655440000`). Pick one format and use it consistently; the URL form is more human-friendly in browser-surfaced errors.


The envelope is **extensible**: any number of additional fields may be added. This is where the design discipline lives.


### 5.2.1 Recommended Extensions


A disciplined Problem Details body for a 2026 API includes these extensions:


```
{
  "type": "https://errors.vert.example.com/insufficient_funds",
  "title": "Insufficient funds",
  "status": 422,
  "detail": "The card on file does not have sufficient available balance to charge $49.99.",
  "instance": "/v1/charges/ch_abc123",
  "code": "insufficient_funds",
  "request_id": "req_9k4mP3xQwTzR8vN2",
  "retry": false,
  "retry_after_seconds": null,
  "errors": [
    {
      "field": "amount",
      "code": "exceeds_available_balance",
      "message": "Available balance is $12.50; requested $49.99."
    }
  ],
  "documentation_url": "https://docs.vert.example.com/errors/insufficient_funds"
}
```


Each extension carries its weight:


- **`code`**: machine-readable error code, distinct from `type` (which is a URI). Often the last path segment of `type`. Consumers branch on `code` because it is shorter and more ergonomic in code (`if err.code === "insufficient_funds"`).
- **`request_id`**: opaque server-side correlation ID for support tickets. The consumer reports this to support; the publisher looks it up in logs. The header `Request-Id` (or `X-Request-Id`) carries the same value for non-error responses.
- **`retry`**: boolean indicating whether retrying the same request might succeed. `false` for permanent errors (`insufficient_funds`, `invalid_card`); `true` for transient ones (`network_unavailable`, `service_temporarily_unavailable`).
- **`retry_after_seconds`**: if `retry` is `true`, how long the client should wait before retrying. Mirrors the `Retry-After` header.
- **`errors`**: per-field validation errors for `422 Unprocessable Content` cases. Each entry has `field`, `code`, `message`. Consumers map these to form-field error displays.
- **`documentation_url`**: a stable URL to docs for this error type. Consumers and humans following error responses can land directly on the explanation.


The discipline: every error response includes `type`, `title`, `status`, `code`, `request_id`. Most include `detail` and `retry`. Validation errors include `errors`. The publisher commits to this envelope in the OpenAPI document, and the running service is contract-tested against it (Chapter 21).


### 5.2.2 AI Consumer Lens — Why Agents Need This More Than Humans


Throughout the book, Parts II through VII chapters include an **AI Consumer Lens sidebar** addressing the agent-consumer side of the discipline. This is the first.


Humans handling an API error read the `title` and `detail`, decide what to do, and act. They tolerate prose because they are general-purpose interpreters of natural language. If the error says "Sorry, something went wrong," the human can investigate; if the error says "card declined," the human knows to update the card; the prose-to-action mapping happens inside the human's head, and the API publisher does not have to make it explicit.


Agents cannot do this reliably. An LLM agent reading "Sorry, something went wrong" has nothing to act on. The agent will either: (a) re-ask the LLM to interpret the error, which costs inference and produces variance; (b) treat the error as terminal and abandon the workflow, even when retry would succeed; (c) hallucinate a retry strategy that doesn't match the actual failure mode. None of these is what the developer who deployed the agent wanted.


The fix is to put the action information in machine-readable fields. `code: "insufficient_funds"` lets the agent's wrapping code branch deterministically. `retry: false` tells the agent not to waste calls retrying a permanent failure. `retry_after_seconds: 30` tells the agent exactly how long to wait. The agent's wrapping code (an MCP server, a function-calling layer, a tool dispatcher) can implement these branches once and the agent benefits across all calls.


A practical consequence: when designing an API in 2026, the error model serves *both* audiences with *one* envelope. The `title` and `detail` are for humans; the `code` and `retry` are for agents. Both fields are populated on every response. Neither audience is shortchanged. This is what we mean by "AI-era communication threaded": the agent's needs are not a separate chapter at the end of the book; they shape the design of every chapter, starting with errors.


Two specific anti-patterns to avoid:


1. **Stringly-typed `code` fields with prose interpolated.** Some APIs return `"code": "Insufficient funds in your account for \$49.99 charge."` This is prose masquerading as a code; agents cannot branch on it (the string changes per request) and humans cannot identify the error type at a glance. Keep the `code` as a stable, machine-readable token; put the interpolated prose in `detail`.


2. **Codes that change between minor versions.** If `code: "card_declined"` becomes `code: "payment_card_declined"` in v1.4 of the API, every agent's branch logic breaks silently. Treat error codes as part of the contract: additive evolution only, deprecate before remove, document the lifecycle. Chapter 20 generalizes this.


### Definition: Problem Details Envelope


The **Problem Details envelope** is the JSON body of an error response, conforming to RFC 9457. It contains a standard set of fields (`type`, `title`, `status`, `detail`, `instance`) plus extensions (`code`, `request_id`, `retry`, `errors`, etc.) that the publisher commits to in the API contract.


In plain language, this means: every error response from your API has the same body shape, with a stable set of fields, regardless of which endpoint returned it or what specifically went wrong. Consumers can write *one* error handler that works for every error, branching on `code` for specific behaviors. Humans see consistent prose; agents see consistent machine-readable fields.


The envelope's content type is `application/problem+json`, distinct from `application/json`. Intermediaries (gateways, contract validators) can identify Problem responses by content type and apply policy.


## 5.3 Designing an Error Code Taxonomy


The hardest part of Problem Details design is the taxonomy of `code` values. This section gives a framework for building one.


**Step 1: Enumerate failure modes by working backward from the operation.** For each endpoint, ask: *what are all the reasons this could fail?* For `POST /v1/charges`:


- `invalid_request`: the request body or parameters are malformed (HTTP 400)
- `validation_failed`: the request is well-formed but violates rules (HTTP 422)

`amount_below_minimum`, `amount_above_maximum`, `unsupported_currency`, `invalid_source`, ...


`unauthorized`: no credentials or invalid credentials (HTTP 401)
`forbidden`: credentials valid but no permission (HTTP 403)
`idempotency_key_in_use`: the key is currently processing another request (HTTP 409)
`idempotency_key_conflict`: the key was used with a different request body (HTTP 422)
`card_declined`: payment processor declined (HTTP 422)
- `card_declined.insufficient_funds`, `card_declined.expired_card`, `card_declined.invalid_cvc`, ...


`velocity_check_failed`: fraud rules blocked (HTTP 422)
`service_temporarily_unavailable`: payment processor down (HTTP 503)
`rate_limited`: too many requests (HTTP 429)

**Step 2: Group into a hierarchy.** Two layers of hierarchy work well: a *category* (`card_declined`) and a *specific* code (`card_declined.insufficient_funds`). The category is what most consumers branch on; the specific code is for consumers who want to handle each case differently. Use dot notation or a separate `subcategory` field. Stripe famously uses `decline_code` alongside `code` for this two-layer split.


**Step 3: Define the contract.** Publish the full enumeration in OpenAPI as a JSON Schema enum. Commit to additive evolution: you may add new codes; you may not remove or rename existing codes without a deprecation window.


**Step 4: Document the consumer's action for each.** Each code in the catalog has a stable "what should the consumer do?" recommendation: retry with backoff, retry with new idempotency key, surface to user with prompt to update card, escalate to support, ignore.


The taxonomy is now an artifact that agents read at agent-startup time (the enum is in the OpenAPI document, which is the basis for the MCP tool schema in Chapter 27) and that humans consult when integrating. The same taxonomy serves both.


## 5.4 Beatriz's Payment-Error Taxonomy at Vert


We apply the framework to Vert's `POST /v1/charges` endpoint. Beatriz's team has worked through the failure modes and produced this catalog (abbreviated for the chapter; the production catalog has roughly forty entries):


| Code | HTTP | Retry? | Consumer action |
|---|---|---|---|
| `invalid_request` | 400 | no | Fix request body; report to developer |
| `unauthorized` | 401 | no | Refresh access token; re-authenticate |
| `forbidden` | 403 | no | Request access; do not retry |
| `idempotency_key_in_use` | 409 | yes (with backoff) | Same request will return same result once complete |
| `idempotency_key_conflict` | 422 | no | Use a new idempotency key; existing key locked to a different request |
| `amount_below_minimum` | 422 | no | Increase amount to ≥ minimum for this currency |
| `unsupported_currency` | 422 | no | Use one of the supported currencies (see docs) |
| `invalid_source` | 422 | no | Re-create source; existing token expired or invalid |
| `card_declined` | 422 | no | Surface to user; prompt to update card |
| `card_declined.insufficient_funds` | 422 | no | Surface to user; suggest different card |
| `card_declined.expired_card` | 422 | no | Surface to user; prompt for new card |
| `card_declined.invalid_cvc` | 422 | no | Surface to user; prompt to re-enter card details |
| `velocity_check_failed` | 422 | no | Manual review queue; do not retry |
| `processor_unavailable` | 503 | yes (with backoff) | Retry with exponential backoff and jitter |
| `rate_limited` | 429 | yes (Retry-After) | Wait the indicated period; then retry |


A sample response for the most common case:


```
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json
Request-Id: req_9k4mP3xQwTzR8vN2

{
  "type": "https://errors.vert.example.com/card_declined/insufficient_funds",
  "title": "Card declined: insufficient funds",
  "status": 422,
  "detail": "The card ending in 4242 was declined for insufficient funds.",
  "instance": "/v1/charges/ch_abc123",
  "code": "card_declined.insufficient_funds",
  "request_id": "req_9k4mP3xQwTzR8vN2",
  "retry": false,
  "documentation_url": "https://docs.vert.example.com/errors/card_declined",
  "processor": {
    "name": "Visa",
    "decline_code": "51"
  }
}
```


Notice the extras: a `processor` block carrying the payment processor's own decline code, for consumers who need that information for reconciliation; a `documentation_url` so the human reading the response in their browser can land on the explanation page in one click; a `Request-Id` header *and* a `request_id` field, for consumers and intermediaries that look in either place.


A second sample, for a validation failure:


```
HTTP/1.1 422 Unprocessable Content
Content-Type: application/problem+json
Request-Id: req_J7nQ4zM2vXwY1pK8

{
  "type": "https://errors.vert.example.com/validation_failed",
  "title": "Validation failed",
  "status": 422,
  "detail": "Two fields in the request failed validation.",
  "instance": "/v1/charges",
  "code": "validation_failed",
  "request_id": "req_J7nQ4zM2vXwY1pK8",
  "retry": false,
  "errors": [
    {
      "field": "amount",
      "code": "amount_below_minimum",
      "message": "Minimum amount for USD is 50 cents."
    },
    {
      "field": "currency",
      "code": "unsupported_currency",
      "message": "Currency 'ZZZ' is not supported. Supported: USD, EUR, GBP, BRL, JPY."
    }
  ]
}
```


Now an agent receiving this can:


1. Read `status: 422` and `code: "validation_failed"`.
2. Iterate `errors` and learn the specific field-level failures.
3. Branch deterministically: `amount_below_minimum` means "fix the amount to ≥ 50"; `unsupported_currency` means "pick from the supported list."
4. Either retry with corrections, or surface to the user with concrete prompts.


A human receiving this can:


1. Read `title: "Validation failed"` and `detail: "Two fields..."`.
2. Read the `errors` array and understand each issue.
3. Fix the request and try again.


Both consumer categories are served by the same envelope.


## 5.5 What to Do When Things Are Truly Unknown


Sometimes a request fails for reasons the publisher cannot or does not want to enumerate. The fallback codes:


- **`unknown_error` (HTTP 500)**: an unhandled exception escaped the application. The Problem body includes `code: "unknown_error"`, the `request_id`, and *no detail beyond what is safe to expose*. The publisher commits to investigating and may eventually convert this into a specific code in a later version.
- **`upstream_error` (HTTP 502)**: an upstream dependency failed (the catch-all when the specific upstream isn't named). `retry: true` with backoff. When the upstream is named — e.g., the payment processor — the specific code is `processor_unavailable` (HTTP 503) as in §5.4's taxonomy: `processor_unavailable` for the named, narrower case; `upstream_error` for the unnamed catch-all.
- **`maintenance` (HTTP 503)**: planned maintenance. `retry: true` with `Retry-After`.


The discipline: even fallback errors carry the envelope. Consumers always see the same shape; they always have a `request_id` to escalate; they always have a machine-readable code, even if it is generic. Bare `500 Internal Server Error` with no body is the antipattern.


## 5.X Exercises


### Concept Check


**Q1.** A teammate proposes returning `200 OK` with `{"success": false, "error": "card_declined"}` for declined charges, with the reasoning that the HTTP call "succeeded" and only the business logic failed. List three problems with this proposal.


Hint
Think about intermediaries, retry libraries, and agents.


**Answer:**


1. **Intermediary blindness.** Load balancers, gateways, and CDNs key on HTTP status. A `200 OK` looks like success to all of them: error rate dashboards read zero, SLO breach alarms do not fire, and the team discovers the problem only when consumers complain. The status code is the contract for every layer of the stack that reads HTTP, not just the application.


2. **Client library mismatch.** Most HTTP client libraries (axios, requests, OkHttp) treat 4xx and 5xx as errors and 2xx as success. A 200-with-error-body bypasses the built-in error path; every consumer must write custom error-detection logic, and consumers who forget have silent failures.


3. **Agent failure mode.** An LLM agent receiving `200 OK` from a tool will treat the call as successful and continue with the (corrupt) result. The error is invisible until it produces a wrong answer downstream, and the agent's trace shows no failed calls. Status codes are the agent's first-pass error signal; bypassing them produces silent data corruption.


A fourth (bonus): the convention is so universal that an API returning `200`-with-error-body advertises to integrators that the API is unfamiliar with HTTP conventions, which damages credibility and slows integration.


**Q2.** Why is `422 Unprocessable Content` preferred over `400 Bad Request` for semantically-invalid requests?


Hint
What information is lost when both are conflated to 400?


**Answer:** `400 Bad Request` covers requests that are malformed at the HTTP level (invalid JSON, missing required headers, wrong content type). `422 Unprocessable Content` covers requests that are syntactically well-formed but semantically invalid (the JSON parses correctly, but the values violate business rules: `amount: -50`, `currency: "ZZZ"`, `source: unknown_source`).


The distinction matters because the remediation differs. A `400` tells the consumer's developer to fix their request formatter (something is wrong before the data layer). A `422` tells the consumer's developer to fix their validation or business logic (the data layer is sending invalid values). Conflating both to `400` forces every consumer to dig into the body to learn what category of fix is needed; using both codes gives them a free first-pass classifier from the status code alone.


The `422` code was originally from WebDAV (RFC 4918) and was promoted to general use in RFC 9110. It is well-supported by modern frameworks and tooling.


**Q3.** RFC 9457 specifies a `type` field as a URI. Why a URI rather than a short string code?


Hint
Think about uniqueness and what happens when two different APIs use the same code name for different errors.


**Answer:** A URI is **globally unique** by construction; a short string code is unique only within the scope of one API. If two services (one for payments, one for shipping) both return `code: "insufficient_funds"`, a consumer aggregating errors from multiple services has no way to tell them apart. URIs sidestep this: `https://errors.vert.example.com/insufficient_funds` and `https://errors.shipspeed.example.com/insufficient_funds` are unambiguously different.


A URI is also **resolvable**. The URL can be visited in a browser and lead to a documentation page; the URL can be used as a key in a registry; the URL can carry a version (`/v1/errors/insufficient_funds`) without ambiguity. Short string codes have none of these properties.


The practical practice in 2026: keep both. The `type` field is the URI (canonical, globally unique, resolvable to docs); the `code` extension is the short string (ergonomic for branching in code). Consumers branch on `code` because it is shorter; observability and contract-testing tools key on `type` because it is unique. Two fields, two purposes, low cost.


**Q4.** Why does the chapter recommend including `retry: false` (or `true`) explicitly in the Problem Details body when the consumer could in principle infer it from the status code?


Hint
Think about specific cases where the status code is the same but retry behavior differs.


**Answer:** Several `422` errors are not retriable (validation failures, declined cards), but a few might be (transient validation failures from race conditions). Similarly, most `5xx` errors are retriable, but `500 Internal Server Error` with an unhandled exception may not be (retrying produces the same exception). The status code is correlated with retry behavior but does not determine it precisely.


Including `retry` explicitly closes the inference gap. The agent or SDK does not have to guess; the publisher tells it directly. This eliminates a class of subtle bugs where the consumer's retry policy disagrees with the publisher's intent (over-retrying permanent failures and burning quota, or under-retrying transient failures and giving up too soon).


A second reason is documentation: the contract becomes explicit about which errors are retriable. Changes to retry behavior become contract changes, with the visibility and lifecycle that brings. Without an explicit `retry` field, retry behavior is encoded only in prose docs, where it tends to drift from reality.


### Application Problems


**Q1.** Design the Problem Details envelope for a `POST /v1/users` endpoint that creates a user account. Enumerate at least six failure modes with their HTTP status, `code`, and consumer action.


Hint
Think about: validation failures, duplicate detection, authorization, rate limiting, and service-level failures.


**Answer:**


| HTTP | Code | Retry? | Consumer action |
|---|---|---|---|
| 400 | `invalid_request` | no | Fix request body or headers; the JSON did not parse or required header was missing |
| 422 | `validation_failed` | no | Read `errors` for per-field issues; fix and resubmit |
| 409 | `email_already_in_use` | no | Suggest sign-in instead of sign-up; or use the password-reset flow (§5.1: 409 is the right code when a resource already exists with the same natural key) |
| 422 | `password_too_weak` | no | Surface password requirements; re-prompt user |
| 401 | `unauthorized` | no | Refresh credentials; this endpoint requires authentication for admin-creation flows |
| 403 | `forbidden` | no | Caller lacks permission to create users on this account |
| 429 | `rate_limited` | yes (Retry-After) | Wait the indicated period; then retry |
| 503 | `service_temporarily_unavailable` | yes (backoff) | Service is degraded; retry with exponential backoff |
| 500 | `unknown_error` | no (escalate) | Report `request_id` to support; do not auto-retry |


A sample response for `email_already_in_use`:


```
HTTP/1.1 409 Conflict
Content-Type: application/problem+json
Request-Id: req_K2pM7zNxQ4vT9wL5

{
  "type": "https://errors.example.com/email_already_in_use",
  "title": "Email already in use",
  "status": 409,
  "detail": "An account with email alice@example.com already exists.",
  "instance": "/v1/users",
  "code": "email_already_in_use",
  "request_id": "req_K2pM7zNxQ4vT9wL5",
  "retry": false,
  "documentation_url": "https://docs.example.com/errors/email_already_in_use"
}
```


The consumer's UI can branch on `code: "email_already_in_use"` and surface a "Sign in instead?" link; the agent can branch the same way and propose sign-in as the next step. Both serve their users without coupling to prose strings.


**Q2.** A teammate complains: "We have forty error codes. The taxonomy is too complex. Can we just have five?" Respond with a defense of the larger taxonomy *and* an acknowledgment of where the concern is legitimate.


Hint
Think about whether the codes need to be branched on by every consumer, or whether they are needed for specific consumers' use cases.


**Answer:** **Defense of the larger taxonomy.** Forty codes is not "complex" if they are organized hierarchically (a half-dozen top-level categories, each with subcodes). Most consumers branch only on the top-level category (`if err.code.startsWith("card_declined")` covers all card-decline cases). The subcodes exist for consumers who need finer behavior: a sophisticated checkout UI might surface different prompts for `card_declined.expired_card` vs `card_declined.invalid_cvc`; a reconciliation tool needs all the codes; a compliance audit needs the full taxonomy.


The taxonomy is also a *contract* with the publisher's own future: each named code is a thing the publisher commits to producing in specific circumstances. Generic codes invite generic responses, which lose information.


**Where the concern is legitimate.** If forty codes have grown organically without curation, some are likely synonyms (multiple codes covering the same underlying condition), some are over-specific (codes that no consumer branches on differently), and some are leaky (codes that expose internal implementation details). The fix is not to collapse to five codes; the fix is to:


1. **Audit the codes.** Which codes have consumers branched on differently? Which codes have never been seen in production? Merge synonyms; deprecate dead codes.
2. **Document the hierarchy.** If the taxonomy is two-layer (`card_declined.insufficient_funds`), make the structure explicit so consumers know they can branch at either layer.
3. **Define stability levels.** Some codes are "stable contract" (publisher commits to never remove); others are "informational" (publisher reserves the right to consolidate, but they will not break a `code.startsWith("card_declined")` check).


The synthesis: keep the granularity but invest in curation. A taxonomy that grew without thinking is bad; a taxonomy that grew with discipline is exactly what consumers and agents need.


**Q3.** Read the following error response and identify three improvements consistent with the chapter's principles.


```
HTTP/1.1 500 Internal Server Error
Content-Type: application/json

{ "error": "Failed", "msg": "Something went wrong. Please try again." }
```


Hint
Status code? Content type? Body shape?


**Answer:**


1. **Wrong status code for the failure mode.** `500 Internal Server Error` should be reserved for unhandled exceptions on the server side, not for any general failure. If the failure is recoverable (a transient backend timeout), use `502/503/504`. If the failure is the consumer's fault (validation, auth), use `4xx`. Inspect the underlying cause; pick the specific code.


2. **Non-standard content type and body shape.** The `Content-Type: application/json` and the ad-hoc `{error, msg}` envelope mean consumers cannot use any of the RFC 9457 tooling (validators, observability platforms, contract tests). Switch to `Content-Type: application/problem+json` and the standard envelope with `type`, `title`, `status`, `detail`, `code`, `request_id`.


3. **No actionable information.** The body has no error code, no request ID, no retry hint, no documentation link. Both human and agent consumers are stuck. Add a `code` for branching, a `request_id` for support escalation, a `retry` boolean, and a `documentation_url`. A fixed-up version:


```
HTTP/1.1 503 Service Unavailable
Content-Type: application/problem+json
Request-Id: req_3xQzM8nT7vK9wR4P
Retry-After: 30

{
  "type": "https://errors.example.com/service_temporarily_unavailable",
  "title": "Service temporarily unavailable",
  "status": 503,
  "detail": "The downstream payment processor is currently unreachable.",
  "instance": "/v1/charges",
  "code": "service_temporarily_unavailable",
  "request_id": "req_3xQzM8nT7vK9wR4P",
  "retry": true,
  "retry_after_seconds": 30,
  "documentation_url": "https://docs.example.com/errors/service_temporarily_unavailable"
}
```


The fixed-up response gives consumers and agents everything they need: status code for intermediaries, content type for tooling, code for branching, request ID for escalation, retry hint for client behavior. The cost of writing this is small; the cost of *not* writing it compounds across every error every consumer sees.


### Think Deeper


**Q1.** The chapter argues that error codes are "part of the contract" and should evolve only additively. Is this strict view always right? Are there cases where renaming or removing an error code is justified?


**Discussion:** The strict view is right almost always, for the reasons the chapter gives: consumers branch on codes, and silent changes break branches.


The rare cases where renaming or removing is justified:


- **A code was always wrong.** If `code: "card_declined"` was being returned for failures that were not card declines (an off-by-one bug in the error mapper), fixing the bug *is* a behavioral change consumers depend on. The fix should ship with a clear deprecation notice and a long sunset window: "Starting v1.5, requests that previously returned `card_declined` for non-card reasons will return the more specific code." Consumers can prepare; the eventual cutover is documented.


- **A code exposed an internal implementation detail.** If `code: "redis_connection_timeout"` is being returned because the publisher's cache layer is Redis, but Redis is being replaced with a different cache, the code is leaky. Replace it with `code: "service_temporarily_unavailable"` and deprecate the old code on a normal lifecycle.


- **A code merged.** Two codes turn out to be synonyms (`code: "expired_card"` and `code: "card_expired"` somehow both shipping). Pick one as canonical, alias the other for a window, remove the alias on a sunset schedule.


In all three cases, the change goes through a deprecation lifecycle (Chapter 20), not a silent edit. The discipline is "additive by default, with named exceptions through versioning," not "additive always with no escape."


A consumer-facing question: when reading another team's error catalog, look for the *deprecation lifecycle* documentation. A team that maintains a deprecation table for error codes is a team that takes the contract seriously; a team that has only the current catalog with no history is a team you should integrate with cautiously.


**Q2.** The AI Consumer Lens argues agents need machine-readable errors more than humans do. Is there a workload where the reverse is true — where prose errors are more useful than codes?


**Discussion:** Two candidates:


1. **Conversational interfaces where the agent's wrapping layer is itself an LLM.** A chat-style assistant that wraps a tool may translate `code: "insufficient_funds"` back into prose for the user (`"It looks like the card on file doesn't have enough balance..."`). In this case, the prose `detail` field is what the user ultimately reads; the `code` is an intermediate signal. Having a high-quality `detail` field matters for the user's experience. The chapter's recommendation here is *both* fields populated: `code` for the agent's branching, `detail` for the user-facing prose. Not one or the other.


2. **Developer debugging.** A human developer staring at a failed API call wants prose: the *story* of what went wrong, ideally with enough specifics to debug. The `detail` field carries this. The `code` is useful for grep'ing logs and reading dashboards but is not what the developer reads first.


The synthesis: prose and codes serve different audiences and different moments. The chapter's recommendation is to have both. A failure mode of API design is to have only one: only prose (the agent failure mode) or only codes (the developer-debugging failure mode). The defensible position is "yes, agents need codes more, *and* humans still need prose, *and* the envelope easily supports both, so always populate both."


**Q3.** Suppose your team has just inherited an API with two hundred endpoints, no Problem Details envelope, and a mix of ad-hoc error shapes across endpoints. Write a migration plan that is realistic about the cost.


**Discussion:** A defensible plan:


**Phase 0 (week 0): inventory.** Run a script across the API surface (or against a corpus of recorded responses) to enumerate every distinct error shape currently in use. The output is a table: endpoint × HTTP status × current body shape × example. The inventory typically reveals fewer distinct shapes than expected; the migration is often less ambitious than feared.


**Phase 1 (weeks 1–2): define the target envelope and code taxonomy.** Adopt RFC 9457 as the target. Build the error code catalog by mapping each currently-distinct error to a canonical `code`. Publish the catalog as a draft for team review.


**Phase 2 (weeks 3–8): build the response middleware.** A single middleware function (per language; usually one per service) catches every error response and rewrites it into the canonical envelope, preserving the original status code, mapping the ad-hoc shape to `type`/`title`/`code`/`detail`. Feature-flag the middleware so it can be rolled out per endpoint.


**Phase 3 (months 2–6): roll out per endpoint, contract-test, publicly announce.** For each endpoint, turn on the middleware in staging, run contract tests (Chapter 21) against the spec, then promote to production. Publicize the change in the changelog. The `Content-Type: application/problem+json` change is *additive* — consumers parsing the old shape will fail more loudly than they previously did, so this needs careful communication.


**Phase 4 (months 6–12): deprecate the legacy shape.** Once all endpoints are migrated, set a sunset date for legacy clients that depend on the old shape (mostly via the old `Content-Type`). Run deprecation campaigns. Cut over on the date.


**Realistic costs:** This is six to twelve months of effort for a team of three to five engineers. The benefit is real but not flashy: consumers stop writing custom error handlers per endpoint; agents start working reliably; SLO dashboards become accurate. The migration pays back over a year or two.


**A pragmatic alternative:** if the API is mature and consumers are stable, leave the legacy shape in place and roll out RFC 9457 *only on new endpoints*. The mixed surface is uglier, but the migration cost is much lower. A defensible choice for a small team; less defensible for a high-touch public API.


A reader who can write this plan and acknowledge the cost-versus-benefit honestly is better prepared for real migration work than one who treats every cleanup project as urgent.


## Chapter Summary


This chapter built the error model that the rest of Part II assumes. HTTP status codes were used precisely: 400 for syntactic problems, 422 for semantic ones, 401 vs. 403 for authentication vs. authorization, 404 vs. 410 for not-found vs. gone, 429 for rate-limited, 502/503/504 for upstream and transient failures. The status code is the contract for everything that reads HTTP, not just the application; conflating success and failure (the `200`-with-`error`-in-body antipattern) breaks intermediaries, client libraries, and agents.


RFC 9457 Problem Details is the standard envelope: `type`, `title`, `status`, `detail`, `instance`, with extensions for `code`, `request_id`, `retry`, `retry_after_seconds`, `errors`, `documentation_url`. The content type is `application/problem+json`. The envelope serves both humans (via `title`/`detail`) and agents (via `code`/`retry`).


The AI Consumer Lens sidebar made its first appearance: agents cannot interpret prose reliably, so the machine-readable fields are essential. The two anti-patterns to avoid are stringly-typed `code` fields (codes with prose interpolated, which agents cannot branch on) and unstable codes (codes that change between minor versions, which break agent branches silently).


Designing an error taxonomy is the harder part of the work. The framework: enumerate failure modes by working backward from each operation; group into a category-and-specific hierarchy; publish the enumeration in OpenAPI; document the consumer action for each code; commit to additive evolution. Vert's payment-error taxonomy at Beatriz's team is the worked example, with about a dozen named codes in two layers.


Looking ahead, Chapter 6 covers pagination, filtering, and sorting — including the first explicit Thread C lie ("just use offset"). The chapter will further sharpen the AI Consumer Lens: agents reading paginated lists drift across pages in ways humans rarely notice, and cursor pagination is the only honest defense. By the end of Part II we will have a complete REST design for Vert's API: clean URIs (Chapter 4), structured errors (this chapter), and stable iteration (Chapter 6).


Looking back at the four bindings: this chapter exemplified *failure-first* (the whole chapter is about failure), *contract-first* (the envelope is in OpenAPI), and *AI-era* (the codes serve agents as first-class consumers). Versioning-default appears in passing (additive code evolution; deprecation lifecycle for the rare rename) and will be developed in Chapter 20.

© Socratopia — socratopia.app← PreviousResource Design, URI Patterns, HTTP MethodsNext →Pagination, Filtering, Sorting — the Three Patterns•*Stringly-typed codes and unstable codes are silent agent killers; want to walk through your current error payload together and check carefully whether either of those anti-patterns has quietly slipped in already without anyone noticing?

Download FreeSocratopia · No reading required · No language barrier