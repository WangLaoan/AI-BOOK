# Chapter 2: The Wire as Contract


In Chapter 1 we argued that an API is a product and that the contract is the central artifact. We left the contract abstract. This chapter makes it concrete. We will look at the four contract languages a 2026 API designer must read fluently (OpenAPI for REST, GraphQL SDL for GraphQL, Protocol Buffers for gRPC, AsyncAPI for events), at the wire formats they sit on top of, and at the modern tooling that has grown up around them. The chapter has a slogan: *the wire is the contract*. That is, whatever bytes your service actually puts on the wire are what consumers will depend on, regardless of what your docs say. Contract languages are the tools we use to make the wire shape explicit, reviewable, and evolvable. When the contract and the wire diverge, the wire wins, because consumers cannot read your contract; they can only read your bytes.


Why open the book with this chapter? Because every subsequent chapter assumes you can read these contract languages and reason about the wire underneath them. Chapter 4 will treat OpenAPI as a primary artifact. Chapter 7 will lean on GraphQL SDL. Chapter 10 will assume `.proto` literacy. Chapter 16 will assume AsyncAPI literacy. If you cannot read these four formats by the end of this chapter, the rest of the book will be harder than it needs to be.


## 2.1 What "the Wire" Means


The wire is the byte stream your service emits and consumes. For an HTTP REST API, the wire is the request line, headers, and body that travel over a TCP connection (or QUIC, in the case of HTTP/3). For a gRPC API, the wire is a sequence of length-prefixed Protobuf frames over HTTP/2. For GraphQL, the wire is typically a JSON-encoded query and response over HTTP POST. For a Kafka event stream, the wire is a binary record format with a header, key, and value, where the value is often Avro, Protobuf, or JSON.


The wire is the only thing the consumer can observe with certainty. Documentation might lie. Schemas might be out of date. SDKs might have bugs. The wire, by definition, is the truth of what the service did. Disciplined API design begins from the wire and works backward: what bytes do I want consumers to see, what schema describes those bytes precisely, what code generates that schema from human-authored sources, and what tests verify the running service emits exactly those bytes?


This framing has practical consequences. When you debug a production API bug, the first artifact you reach for is a packet capture or an HTTP log of the wire, not the source code, because the wire is closer to ground truth than any abstraction. When you design a new API, the first artifact you produce is the wire shape (a sample request and response), not the implementation, because the wire is what consumers will depend on. The wire is primary; everything else is derivative.


### Definition: Wire Format vs. Semantic Contract


A **wire format** is the byte-level encoding of messages on a transport. JSON over HTTP, Protobuf over HTTP/2, Avro in a Kafka record, MessagePack in a WebSocket frame: these are wire formats. Wire formats answer the question, *how are the bytes arranged?*


A **semantic contract** is the meaning of those bytes within the API's domain model. The field `amount` is a non-negative integer in the smallest currency unit; `status` is one of `succeeded`, `pending`, or `failed`; calling `POST /v1/charges` with the same `Idempotency-Key` twice produces exactly one charge. Semantic contracts answer the question, *what do the bytes mean and what guarantees does the publisher make?*


In plain language, this means: the wire format is the syntax; the semantic contract is the semantics. Two APIs can use the same wire format (both JSON over HTTP) and have wildly different semantic contracts. Two APIs can use different wire formats (one JSON, one Protobuf) and express the same semantic contract. Contract languages like OpenAPI, GraphQL SDL, Protobuf, and AsyncAPI try to capture *both* dimensions: the wire format (what bytes go on the wire) and as much of the semantics as the language can express (which fields are required, what types they have, which combinations are valid, sometimes the operational guarantees). The semantic gap that the contract language cannot close (idempotency rules, business invariants, transactional semantics) lives in prose documentation alongside the formal contract, and disciplined publishers minimize that gap.


## 2.2 Four Contract Languages


We now walk the four contract languages an API designer in 2026 must be able to read. We will not teach each of them exhaustively here; the relevant later chapters will do that. The goal of this section is to give you the shape of each language so you can see what kind of contract it expresses, and what it leaves out.


### 2.2.1 OpenAPI 3.1 (REST)


OpenAPI is the dominant contract language for REST APIs. Originally Swagger, then donated to the Linux Foundation, now at version 3.1 (which aligns with JSON Schema 2020-12). An OpenAPI document is a YAML or JSON file that describes paths, operations (HTTP method + path), parameters, request bodies, response shapes, error shapes, authentication schemes, and the data models (schemas) used throughout.


A minimal example, for the `POST /v1/charges` endpoint we have been discussing:


```
openapi: 3.1.0
info:
  title: Vert Payments API
  version: "1.0.0"
paths:
  /v1/charges:
    post:
      summary: Create a charge
      operationId: createCharge
      parameters:
        - name: Idempotency-Key
          in: header
          required: true
          schema: { type: string, maxLength: 255 }
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/ChargeRequest" }
      responses:
        "201":
          description: Charge created (succeeded or failed)
          content:
            application/json:
              schema: { $ref: "#/components/schemas/Charge" }
        "422":
          description: Validation error
          content:
            application/problem+json:
              schema: { $ref: "#/components/schemas/Problem" }
components:
  schemas:
    ChargeRequest:
      type: object
      required: [amount, currency, source]
      properties:
        amount: { type: integer, minimum: 1, description: "Amount in smallest currency unit" }
        currency: { type: string, pattern: "^[A-Z]{3}$", description: "ISO 4217" }
        source: { type: string, description: "Payment source token" }
        metadata: { type: object, additionalProperties: { type: string } }
    Charge:
      type: object
      required: [id, status, amount, currency, created]
      properties:
        id: { type: string }
        status: { type: string, enum: [succeeded, failed, pending] }
        amount: { type: integer }
        currency: { type: string }
        created: { type: string, format: date-time }
        failure_code:
          type: string
          enum: [card_declined, insufficient_funds, velocity_check_failed, network_unavailable]
        failure_message: { type: string }
    Problem:
      type: object
      required: [type, title, status]
      properties:
        type: { type: string, format: uri }
        title: { type: string }
        status: { type: integer }
        detail: { type: string }
        instance: { type: string }
        code: { type: string }
```


What this document expresses well: the request and response shapes; required and optional fields; enumerated values; the difference between success and error response bodies (with the `application/problem+json` content type for errors, which we will cover in Chapter 5); the requirement of an `Idempotency-Key` header.


What this document does *not* express well: the *behavioral* contract. Nowhere does the document say "calling this endpoint twice with the same `Idempotency-Key` produces exactly one charge"; that semantic guarantee lives in prose docs. Nowhere does it say "if you receive `status: failed`, the corresponding `failure_code` field is always populated"; the schema permits the failure_code to be absent on a `failed` charge. OpenAPI 3.1 has some support for conditional schemas (`oneOf`, `anyOf`, `if/then`), and a disciplined publisher uses them to narrow these gaps, but the language cannot express arbitrary invariants. The gap is filled by prose, by examples, by tests, and by tooling that watches the running service.


We will return to OpenAPI as an everyday artifact in Chapter 4 (REST) and Chapter 21 (contract testing).


### 2.2.2 GraphQL SDL


GraphQL's Schema Definition Language is the contract language for GraphQL APIs. Unlike OpenAPI, which lives in YAML or JSON and is interpreted separately from the running service, GraphQL SDL is the schema that the running service introspects and exposes. A GraphQL service is queryable for its own schema; the schema is, in a precise sense, part of the API surface.


A small SDL example:


```
type Query {
  user(id: ID!): User
  charges(userId: ID!, first: Int, after: String): ChargeConnection!
}

type Mutation {
  createCharge(input: ChargeInput!): ChargeResult!
}

input ChargeInput {
  amount: Int!
  currency: String!
  source: String!
  metadata: JSON
}

union ChargeResult = ChargeSuccess | ChargeFailure

type ChargeSuccess {
  charge: Charge!
}

type ChargeFailure {
  code: ChargeFailureCode!
  message: String!
}

enum ChargeFailureCode {
  CARD_DECLINED
  INSUFFICIENT_FUNDS
  VELOCITY_CHECK_FAILED
  NETWORK_UNAVAILABLE
}

type Charge {
  id: ID!
  status: ChargeStatus!
  amount: Int!
  currency: String!
  created: String!
  user: User!
}

enum ChargeStatus { SUCCEEDED FAILED PENDING }

type User {
  id: ID!
  email: String!
  charges(first: Int, after: String): ChargeConnection!
}

type ChargeConnection {
  edges: [ChargeEdge!]!
  pageInfo: PageInfo!
}

type ChargeEdge {
  cursor: String!
  node: Charge!
}

type PageInfo {
  endCursor: String
  hasNextPage: Boolean!
}
```


What GraphQL SDL expresses well that OpenAPI cannot: the *graph* shape. `Charge.user` is a typed relationship to `User`, and consumers can traverse it in a single query. The `ChargeResult` union expresses cleanly that a mutation returns *either* a success *or* a failure with a code, not a 422-or-200 ambiguity. Nullability is built into the type system (`!` denotes non-null), so an unnullable field is always present, with no need for a `required` list.


What GraphQL SDL expresses worse than OpenAPI: *operational* details like authentication, status codes (everything is 200 at the HTTP layer), or rate-limit headers. These live outside the schema, in directives (a GraphQL extension mechanism) or in transport-layer documentation. Federation directives (Chapter 8) add expressiveness but at the cost of schema complexity.


The defining property of GraphQL is that the schema is the API. There is no "what does this endpoint return?" question; the answer is whatever the query selects from the schema. We will see in Chapter 7 why this is a powerful idea and where it begins to creak.


### 2.2.3 Protocol Buffers (gRPC)


Protocol Buffers is the contract language for gRPC. A `.proto` file describes services (collections of RPC methods), messages (the request and response types), and field types. The `.proto` file is compiled to client and server code in any supported language by `protoc`. The compiled code includes serialization, deserialization, and stub method signatures.


A small `.proto` example for the same payments domain:


```
syntax = "proto3";

package vert.payments.v1;

import "google/protobuf/timestamp.proto";

service Payments {
  rpc CreateCharge(CreateChargeRequest) returns (CreateChargeResponse);
  rpc GetCharge(GetChargeRequest) returns (Charge);
  rpc ListCharges(ListChargesRequest) returns (stream Charge);
}

message CreateChargeRequest {
  int64 amount = 1;
  string currency = 2;
  string source = 3;
  map&#x3C;string, string> metadata = 4;
  string idempotency_key = 5;
}

message CreateChargeResponse {
  oneof result {
    Charge charge = 1;
    Failure failure = 2;
  }
}

message Failure {
  FailureCode code = 1;
  string message = 2;
}

enum FailureCode {
  FAILURE_CODE_UNSPECIFIED = 0;
  CARD_DECLINED = 1;
  INSUFFICIENT_FUNDS = 2;
  VELOCITY_CHECK_FAILED = 3;
  NETWORK_UNAVAILABLE = 4;
}

message Charge {
  string id = 1;
  Status status = 2;
  int64 amount = 3;
  string currency = 4;
  google.protobuf.Timestamp created = 5;
}

enum Status {
  STATUS_UNSPECIFIED = 0;
  SUCCEEDED = 1;
  FAILED = 2;
  PENDING = 3;
}

message GetChargeRequest { string id = 1; }
message ListChargesRequest { string user_id = 1; int32 page_size = 2; string page_token = 3; }
```


What `.proto` expresses well: field numbers, which are the wire-level identity of each field (more on this in a moment); enums with explicit `UNSPECIFIED = 0` defaults (a Protobuf convention that prevents the silent-zero-default failure mode); streaming semantics, expressed directly as `stream Charge` on the return type; precise integer types (`int32`, `int64`, `sint32`) chosen for wire efficiency.


What `.proto` does well but you must read carefully: *evolution rules*. Protobuf is designed for additive evolution. Adding a new field with a new field number is always wire-compatible; renaming a field name is fine (only the number is on the wire); changing a field's type is sometimes wire-compatible (`int32` to `int64`) and sometimes not (`string` to `int32`). Removing a field is dangerous if old serializers still emit it; the recommended practice is to mark the field as `reserved` so the field number is never reused. We will cover Protobuf evolution in Chapter 10.


What `.proto` does not express: HTTP semantics, because Protobuf is transport-agnostic. gRPC adds the HTTP/2 transport, but `.proto` files describe the messages, not the transport. (Google's `google.api.http` annotation lets you map RPCs to REST URLs, used by gRPC-Gateway, but that is a layered convention, not a core feature.)


The defining property of Protobuf is that *the field number is the contract*. The field name is human-readable convenience; the wire format references field numbers, not names. This is what makes Protobuf evolvable in ways that JSON-based contracts struggle with, and we will lean on this property heavily in Chapter 20 (versioning).


### 2.2.4 AsyncAPI 3


AsyncAPI is to event-driven APIs what OpenAPI is to REST APIs. Version 3.x reached production maturity in 2024 and is now the de facto standard for describing Kafka, Pulsar, RabbitMQ, NATS, MQTT, and similar event-streaming surfaces. The mental model is similar to OpenAPI's: a document describes channels (topics, queues, subjects), operations (publish, subscribe), message schemas, and authentication, with the difference that messages flow asynchronously between producers and consumers rather than synchronously between clients and servers.


A small example, for an event-driven order workflow we will return to in Chapter 16:


```
asyncapi: 3.0.0
info:
  title: Vert Orders Events
  version: "1.0.0"
servers:
  production:
    host: kafka.prod.vert.example.com:9092
    protocol: kafka
channels:
  orders.created:
    address: orders.created
    messages:
      OrderCreated: { $ref: "#/components/messages/OrderCreated" }
  orders.paid:
    address: orders.paid
    messages:
      OrderPaid: { $ref: "#/components/messages/OrderPaid" }
operations:
  publishOrderCreated:
    action: send
    channel: { $ref: "#/channels/orders.created" }
    messages:
      - $ref: "#/channels/orders.created/messages/OrderCreated"
  consumeOrderCreated:
    action: receive
    channel: { $ref: "#/channels/orders.created" }
    messages:
      - $ref: "#/channels/orders.created/messages/OrderCreated"
  publishOrderPaid:
    action: send
    channel: { $ref: "#/channels/orders.paid" }
    messages:
      - $ref: "#/channels/orders.paid/messages/OrderPaid"
  consumeOrderPaid:
    action: receive
    channel: { $ref: "#/channels/orders.paid" }
    messages:
      - $ref: "#/channels/orders.paid/messages/OrderPaid"
components:
  messages:
    OrderCreated:
      payload:
        type: object
        required: [order_id, customer_id, amount, currency, created_at]
        properties:
          order_id: { type: string, format: uuid }
          customer_id: { type: string, format: uuid }
          amount: { type: integer, minimum: 1 }
          currency: { type: string, pattern: "^[A-Z]{3}$" }
          created_at: { type: string, format: date-time }
    OrderPaid:
      payload:
        type: object
        required: [order_id, charge_id, paid_at]
        properties:
          order_id: { type: string, format: uuid }
          charge_id: { type: string }
          paid_at: { type: string, format: date-time }
```


What AsyncAPI expresses well: the channel topology (which channels exist, what messages flow on them); the producer-consumer relationships (some services send `OrderCreated`, others receive); the message schemas. AsyncAPI 3 cleanly separates *channels* (the addresses) from *operations* (the directed actions), which lets the same channel be both a publish source for one service and a subscribe target for another.


What AsyncAPI does not express: delivery semantics. Whether `orders.created` is at-least-once, at-most-once, or exactly-once; whether ordering is preserved per partition; whether messages may be replayed. These live in operational documentation and the schema registry. We will discuss this gap in Chapter 16.


### A note on what these four leave out


None of the four contract languages above expresses everything you want to express in an API contract. The fields that the languages cannot describe — idempotency, ordering guarantees, freshness windows, rate-limit policies, identity propagation, observability headers — are real, important parts of the contract. They live in prose, in tests, in policy files, and increasingly in machine-readable extensions to the contract languages (OpenAPI extensions, GraphQL directives, Protobuf options, AsyncAPI bindings). The discipline of contract-first design is to formalize as much as the language allows, then write prose alongside for the rest. The goal is not to have a perfect machine-readable contract; the goal is to have a small enough gap between docs and service that consumers can rely on what they read.


## 2.3 Common Threads Across Languages


Despite their differences, the four languages share more than they differ. Recognizing the common patterns lets you transfer skill across languages and notice when a pattern in one is implemented poorly because the designer borrowed conventions from another.


**Identifiers as opaque strings.** All four treat resource identifiers as opaque strings rather than integers, dates, or composite keys. The reason: opaque strings are evolvable. If your ID is currently a sequential integer and you later move to a UUID or a Snowflake ID, consumers who treated the ID as opaque are unaffected; consumers who parsed the integer break.


**Strings for timestamps.** All four use ISO 8601 strings (or, in Protobuf, a `Timestamp` message) for time, never Unix integer epochs. The reason is twofold: timezone and precision become explicit in the wire, and the contract can declare RFC 3339 conformance (a profile of ISO 8601) for unambiguous parsing.


**Money as integers.** All four recommend representing money as integers in the smallest currency unit (cents, satoshi) rather than floating-point decimals. The reason: floating-point rounds; money cannot round.


**Enums for closed sets, strings for open sets.** All four distinguish enumerated values (with a fixed, known set) from open string fields. The discipline of choosing enum vs. string is a versioning discipline: enums are closed-world contracts; strings are open-world contracts. Adding an enum value is usually a breaking change for strict consumers; adding a new string value is non-breaking. Most APIs underuse enums, leaving themselves exposed to typo bugs and incidental-contract creep.


**Pagination as cursor or page-token.** All four support cursor-style pagination as the recommended pattern. We will see why in Chapter 6.


**Optional vs. required, declared explicitly.** All four make required-vs-optional an explicit part of the schema (OpenAPI's `required` array, GraphQL's `!`, Protobuf's `required` field having been removed in proto3 in favor of all-fields-optional with explicit defaults, AsyncAPI's `required` array). The implication for the consumer is that "absent" is a meaningful signal distinct from "null" or "empty string"; the implication for the publisher is that adding a new required field is always a breaking change.


These threads exist because they are *forced* by the realities of long-lived APIs. An API that uses raw integers for IDs and floating-point for money and Unix epochs for timestamps and free-form strings for everything will work fine for six months and then become impossible to evolve. The contract-language conventions encode a decade of accumulated experience about what breaks.


## 2.4 API Design Tooling (Sidebar)


The ecosystem of tools around contract languages has matured considerably since 2020. We list the categories briefly; specific tools come and go.


**API design and documentation platforms.** Stoplight, Postman, Insomnia, Hoppscotch, Bump.sh, Redocly. These let teams author OpenAPI documents collaboratively, render them as human-readable docs, and integrate them with CI. The 2026 norm is that an API has a published Stoplight (or equivalent) workspace, a generated documentation site (often Redoc-style), and a sandbox environment.


**Client SDK generation.** OpenAPI Generator, Speakeasy, Stainless, Fern. From an OpenAPI document, these tools generate typed clients in TypeScript, Python, Go, Java, Ruby, and more. The 2026 best practice is to publish official SDKs in at least the languages your platform team supports, generated from the contract on every release. Hand-written SDKs that lag the contract are an antipattern.


**Mock servers.** Prism, MSW (browser-side), WireMock, Mockoon. From the contract, these tools serve mock responses that match the schema. Consumers can integrate against the mock before the real service ships. We will cover this in Chapter 21.


**Contract testing.** Pact (consumer-driven), Schemathesis (property-based fuzzing), Dredd. These tools check that the running service actually matches its contract. We will cover Pact in Chapter 21.


**Schema registries.** Confluent Schema Registry, Apicurio, AWS Glue Schema Registry. These hold the canonical Avro/Protobuf/JSON Schema definitions for event payloads (Chapter 16) and enforce compatibility rules at publish time.


**API gateways and policy engines.** Kong, Envoy (with extensions), AWS API Gateway, Tyk. These sit in front of services and apply policies (rate limiting, auth, versioning, request transformation) at the contract level. Chapter 25.


The tools change. The pattern does not: a 2026 API team treats the contract as a build artifact, with tooling around it that approaches the level of polish that source code has had for thirty years. If your team treats the contract as an afterthought, every downstream concern (consumer adoption, breaking-change detection, agent integration, documentation freshness) becomes harder than it needs to be.


## 2.5 The Wire and the Contract Can Disagree *(Thread C Lie #6 — Hallucinated Schemas)*


We close the chapter with the failure mode that motivates all of this work: the wire and the contract can disagree. The contract says one thing; the running service does another.


*A note on Thread C.* When the contract is absent or imprecise, the consumer — human or agent — is left to invent a schema. Agents in particular hallucinate fields and types; the wire/contract gap is the surface they hallucinate into. This is Thread C's Lie #6, and Chapter 21 (contract tests) and Chapter 27 (MCP tool schemas) deepen its treatment.


Consumers depend on what the service does, not on what the contract says. When the two disagree, consumers are betrayed.


The disagreement can happen in either direction. Sometimes the **service is more permissive than the contract**: the contract says a field is required, but the service accepts requests where it is absent, defaulting it to something. Consumers learn (by experiment, by reading the running service's behavior) that they can omit the field, and they start omitting it. Then the publisher fixes the bug, the service starts rejecting requests without the field, and the consumers break. From the consumer's perspective: "your API used to accept this; now it doesn't." From the publisher's perspective: "the contract always said this field was required." Both are correct. The wire was the contract that the consumer depended on, even though the document said otherwise.


Sometimes the **service is more restrictive than the contract**: the contract says a `status_code` can be any of three values, but the service only ever returns two of them in practice. Consumers, observing this, write code that handles only the two. The third value is in the contract for theoretical completeness, but no consumer is ready for it. Then a new code path goes live and the service starts returning the third value. Consumers break. Again, the wire was the contract.


The cure is to *test the service against the contract* on every change. Tools like Schemathesis can fuzz the API and verify every response matches the schema. Tools like Pact let consumers declare what they actually depend on, and CI breaks the publisher's build if the service stops satisfying those consumer contracts. We will cover this in Chapter 21. The point for now is: the contract is not a description of the API; the contract is a *promise* the publisher makes, and the service must be tested for compliance the same way any other promise is tested.


The four bindings from Chapter 1 all show up here. *Contract-first*: write the contract before the implementation, so the implementation has a target to hit. *Versioning-default*: when the contract changes, version it; do not edit the existing contract in place and pretend nothing happened. *Failure-first*: the contract describes failure modes as precisely as successes, so consumers can rely on the failure shape. *AI-era*: agents read the contract at inference time, so the contract must be machine-readable end-to-end and the running service must conform to it, because the agent cannot read your changelog.


## 2.X Exercises


### Concept Check


**Q1.** Three different APIs use three different wire formats: JSON, Protobuf, Avro. For each, describe a single property of the wire format that is true for that format and false for the other two.


Hint
Think about: human readability, schema-on-the-wire, schema-required-to-decode.


**Answer:** JSON is **self-describing and human-readable**: a JSON message can be parsed without any schema (you get an untyped dictionary), and a human can read the bytes with no tooling. Protobuf and Avro are binary, opaque, and not parseable without a schema.


Protobuf uses **numeric field tags as the wire-level identity** of each field: field names exist in the `.proto` file but not on the wire, so renaming a field name is free but renaming a field number is catastrophic. JSON uses field names; Avro uses field positions within a writer schema. Protobuf is alone in this name-vs-tag separation.


Avro **embeds (or references) the writer schema with each message** (in the file format) or via a schema registry (in the streaming case): a consumer needs the writer schema, not just the reader schema, to decode. JSON has no schema at all on the wire; Protobuf has only tags and types. Avro's schema-on-the-wire is what makes Avro evolution rules differ from Protobuf's; we will return to this in Chapter 16.


**Q2.** OpenAPI lets you declare a field `required: false`. GraphQL lets you declare a field without a `!`. Protobuf, in proto3, makes all fields optional with defaults. What is the practical consequence for a consumer who receives a response missing one of these "optional" fields?


Hint
Think about what "missing" actually means on the wire in each case.


**Answer:** In all three cases, "missing" maps to a different observable state on the consumer side, and consumers must handle it correctly. In OpenAPI/JSON, missing means the JSON object literally does not contain that key; the consumer's parser will return undefined/null when the field is accessed, and the consumer must check for this. In GraphQL, missing means the resolver returned `null` (or the field was not selected in the query at all); since the schema permits null, the consumer must check.


In Protobuf proto3, the situation is subtler: every field has a default value (zero for numbers, empty string for strings, empty for messages), and "missing on the wire" is observationally indistinguishable from "present with the default value." This is why proto3 introduced the `optional` keyword in 2021 for cases where you genuinely need to know if a field was present versus defaulted. Without `optional`, a consumer cannot tell whether the publisher meant "amount is zero" or "amount was not sent." This wire-level ambiguity is one of the few areas where Protobuf's design is harder to use correctly than OpenAPI's, and disciplined `.proto` authors use `optional` for any field where absent vs. default matters.


**Q3.** The chapter claims that "the wire is the contract" and that contract languages are tools for making the wire shape explicit. Defend the claim with reference to one of the four formats covered.


Hint
Pick the format you find most natural and walk through how a developer would discover the contract from the wire alone.


**Answer:** Consider GraphQL. A GraphQL service, by spec, exposes an `__schema` introspection query that returns the full schema (in SDL form) of the running service. A developer with no documentation can connect to the service, run an introspection query, and reconstruct the SDL exactly as the publisher wrote it. The wire literally *is* the schema; the contract is not a separate artifact one must consult, but a fact about the running service. If a publisher edits their SDL file but does not deploy the change, the running service still reflects the old schema, and consumers will write code against the old schema, because that is what they can observe. The published SDL file is, at best, a snapshot of what the publisher intends; the wire is what the publisher actually delivered.


The same is true (more loosely) for OpenAPI and Protobuf. OpenAPI documents are published artifacts that should match the running service, but consumers can — and do — discover the wire shape by sending probe requests and observing responses. Protobuf `.proto` files generate clients, but the client only works if the server's wire format matches the proto; if the server deviates, the client fails to deserialize, exposing the wire-contract mismatch. In all cases, what the consumer can act on is the wire, and the contract languages are best understood as tools for *describing* the wire shape, not *replacing* it.


**Q4.** Why do all four contract languages prefer integer cents for money over floating-point dollars?


Hint
Think about what happens when you compute `0.1 + 0.2` in IEEE 754 floating point.


**Answer:** Floating-point arithmetic in IEEE 754 cannot represent most decimal fractions exactly. `0.1 + 0.2 = 0.30000000000000004` in every conformant implementation. For money, where transactions must sum to whole cents and audits must reconcile to the penny, this rounding is catastrophic. A merchant accepting twelve transactions of `\$0.10` and seeing the sum `\$1.2000000000000002` cannot reconcile their books.


The fix is to represent money as integers in the smallest currency unit — cents for USD, satoshi for BTC, fen for CNY (1/100 yuan; jiao is 1/10 and is sometimes used in retail rounding, but the smallest unit is fen). Arithmetic on integers is exact. Conversion to human-readable form is a presentation concern handled by the consumer. The contract language constraint (`type: integer, minimum: 1` in OpenAPI; `int64` in Protobuf) makes this convention explicit and prevents accidental floating-point usage.


The convention is so universal in well-designed payment APIs that finding floating-point dollars in a contract is itself a warning sign: it suggests the contract was written without payments domain expertise, and the team will likely accumulate floating-point bugs as they scale.


### Application Problems


**Q1.** You are designing a public REST API for a notes application. Write a minimal OpenAPI 3.1 document covering: `GET /notes` (list with cursor pagination), `GET /notes/{id}`, `POST /notes`, `PATCH /notes/{id}`, `DELETE /notes/{id}`. Include the request body schema for `POST` and `PATCH`, the response schema for the note object, and a Problem Details error shape for `404` and `422`. You may use shorthand for repeated schemas.


Hint
Lean on the `POST /v1/charges` example above for structure. Use `oneOf` or a `$ref` to share the Note schema between endpoints.


**Answer:**


```
openapi: 3.1.0
info:
  title: Notes API
  version: "1.0.0"
paths:
  /notes:
    get:
      summary: List notes
      parameters:
        - { name: cursor, in: query, schema: { type: string } }
        - { name: limit, in: query, schema: { type: integer, minimum: 1, maximum: 100, default: 20 } }
      responses:
        "200":
          description: A page of notes
          content:
            application/json:
              schema:
                type: object
                required: [data, next_cursor]
                properties:
                  data: { type: array, items: { $ref: "#/components/schemas/Note" } }
                  next_cursor: { type: [string, "null"] }
    post:
      summary: Create a note
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/NoteCreateInput" }
      responses:
        "201":
          description: Created
          content: { application/json: { schema: { $ref: "#/components/schemas/Note" } } }
        "422":
          description: Validation error
          content: { application/problem+json: { schema: { $ref: "#/components/schemas/Problem" } } }
  /notes/{id}:
    parameters:
      - { name: id, in: path, required: true, schema: { type: string } }
    get:
      summary: Get a note
      responses:
        "200":
          description: Note
          content: { application/json: { schema: { $ref: "#/components/schemas/Note" } } }
        "404":
          description: Not found
          content: { application/problem+json: { schema: { $ref: "#/components/schemas/Problem" } } }
    patch:
      summary: Update a note
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/NoteUpdateInput" }
      responses:
        "200":
          description: Updated
          content: { application/json: { schema: { $ref: "#/components/schemas/Note" } } }
        "404": { description: Not found, content: { application/problem+json: { schema: { $ref: "#/components/schemas/Problem" } } } }
        "422": { description: Validation error, content: { application/problem+json: { schema: { $ref: "#/components/schemas/Problem" } } } }
    delete:
      summary: Delete a note
      responses:
        "204": { description: Deleted }
        "404": { description: Not found, content: { application/problem+json: { schema: { $ref: "#/components/schemas/Problem" } } } }
components:
  schemas:
    Note:
      type: object
      required: [id, title, body, created_at, updated_at]
      properties:
        id: { type: string }
        title: { type: string, maxLength: 200 }
        body: { type: string }
        tags: { type: array, items: { type: string } }
        created_at: { type: string, format: date-time }
        updated_at: { type: string, format: date-time }
    NoteCreateInput:
      type: object
      required: [title, body]
      properties:
        title: { type: string, maxLength: 200 }
        body: { type: string }
        tags: { type: array, items: { type: string } }
    NoteUpdateInput:
      type: object
      properties:
        title: { type: string, maxLength: 200 }
        body: { type: string }
        tags: { type: array, items: { type: string } }
    Problem:
      type: object
      required: [type, title, status]
      properties:
        type: { type: string, format: uri }
        title: { type: string }
        status: { type: integer }
        detail: { type: string }
        instance: { type: string }
        code: { type: string }
```


Notice the design choices: `Note.id` is an opaque string (not an integer); timestamps are ISO 8601; pagination uses cursor (not offset); the Problem Details error envelope is the same for 404 and 422 with a `code` extension for machine-readable taxonomy; `NoteCreateInput` and `NoteUpdateInput` differ in whether fields are required (`PATCH` is partial-update, so nothing is required at the schema level). This is the kind of OpenAPI document the rest of the book will assume you can write in twenty minutes when starting a new API.


**Q2.** Take the OpenAPI from Q1 and express the same surface as GraphQL SDL. Identify two things GraphQL expresses more cleanly than OpenAPI, and one thing OpenAPI expresses more cleanly than GraphQL.


Hint
Pagination, relationships, and HTTP-specific concerns are the usual fault lines.


**Answer:**


```
type Query {
  note(id: ID!): Note
  notes(first: Int = 20, after: String): NoteConnection!
}

type Mutation {
  createNote(input: NoteCreateInput!): Note!
  updateNote(id: ID!, input: NoteUpdateInput!): Note!
  deleteNote(id: ID!): Boolean!
}

type Note {
  id: ID!
  title: String!
  body: String!
  tags: [String!]!
  createdAt: String!
  updatedAt: String!
}

type NoteConnection {
  edges: [NoteEdge!]!
  pageInfo: PageInfo!
}

type NoteEdge { cursor: String!  node: Note! }
type PageInfo { endCursor: String  hasNextPage: Boolean! }

input NoteCreateInput {
  title: String!
  body: String!
  tags: [String!]
}

input NoteUpdateInput {
  title: String
  body: String
  tags: [String!]
}
```


GraphQL expresses more cleanly: (a) **Nullability**, baked into the type system with `!`, so the consumer sees `title: String!` and immediately knows the field is always present, rather than scrolling to a `required` array in OpenAPI. (b) **Relationships**, by virtue of the graph model: if `Note` had an `author: User!` field, the consumer could query `notes { author { email } }` in one round trip; in OpenAPI, the consumer would call `GET /notes` and then `GET /users/:id` per note, or the publisher would denormalize the user inline.


OpenAPI expresses more cleanly: **HTTP semantics**. The OpenAPI document distinguishes `200`, `201`, `204`, `404`, `422` as distinct response codes; the GraphQL surface returns `200` for everything (errors are nested in the response body), which complicates routing, caching, and observability. Status codes are not "just for humans"; load balancers, CDNs, gateway policies, and metrics dashboards all key on them, and GraphQL forfeits this lever by design. We will see in Chapter 7 when this tradeoff is worth it.


**Q3.** The chapter mentions that Protobuf's evolution rules differ from Avro's because of the schema-on-the-wire difference. Without looking up the rules, predict: when adding a new field to a Protobuf message that an old client will read, what happens to the new field on the old client? Then predict the same scenario for Avro.


Hint
What does the old client's deserializer have to do when it encounters a tag (Protobuf) or position (Avro) it does not recognize?


**Answer:** **Protobuf**: when an old client receives a new field, the new field's tag number is unrecognized. Protobuf clients are designed to skip unknown tags gracefully (older versions discarded them; current versions retain them in an "unknown fields" container so re-serialization preserves them). The old client decodes the message successfully, ignores the new field, and continues. This is what makes Protobuf safe for forward-only evolution: adding fields is non-breaking by construction.


**Avro**: when an old client receives a new field, the reader's schema (the old client's compiled schema) does not have that field. Avro's protocol requires the consumer to know the *writer's* schema as well as the reader's schema; with a schema registry, the consumer can fetch the writer's schema at decode time and apply Avro's resolution rules, which let the consumer skip fields present in the writer schema but absent in the reader schema. Without the schema registry (or in an old-style file-based Avro deployment), the writer's schema must travel with the message, which Avro supports. The net effect is similar to Protobuf for adds: the old client successfully decodes and ignores the new field, but only if it has access to the writer's schema. The infrastructure cost (a schema registry) is higher; the wire efficiency is also higher (no field tags on the wire, just positional encoding under the writer schema).


The reader who works through this exercise begins to feel the central tradeoff of event-driven schemas: where does the schema live, and what does that cost? Chapter 16 will make the tradeoff explicit.


### Think Deeper


**Q1.** The chapter claims contract-language tooling has matured to roughly the level of polish source code has had for thirty years. Is that claim too strong, about right, or too weak? Defend your position.


**Discussion:** The claim is roughly correct but has a few specific weaknesses worth naming. The areas where contract tooling matches source-code tooling: version control (every contract is a git artifact), code review (every contract change is a pull request), continuous integration (contracts are linted, tested, breaking-change-detected on every commit), code generation (contracts are inputs to client SDK generators, mock servers, contract tests), and observability (running services are validated against contracts in production). All of these were rare in 2018 and are now routine on serious API teams.


The areas where contract tooling lags: cross-language refactoring (renaming a field across a contract, generated SDKs in five languages, internal callers, and external docs is still mostly manual); semantic-level diff and merge (the tools detect "this field was removed" but not "this field was renamed," which is the same wire-level event); contract-aware debugging (when a request fails validation, the tools say "field X is invalid" but not "field X was supposed to be in compliance with section Y of the contract, and the running service drifted in commit Z"); and integration testing across many services with many contracts (we have unit tests and contract tests, but cross-service test orchestration is still bespoke).


A defensible position: the foundation is comparable to source code, but the higher-level tooling (refactoring IDEs, debuggers, profilers) is still a generation behind, and the next decade of API-tools innovation will likely close that gap. Readers who carry this view into their work will see opportunities for tool-building rather than treating the current state as final.


**Q2.** Of the four contract languages covered, which is most "honest" about its semantic limitations — that is, which most clearly admits what it cannot express? Defend your choice.


**Discussion:** A defensible answer is **Protobuf**, because the `.proto` language is unapologetically a *message format* language, not a *behavioral contract* language. There are no behavioral assertions in a `.proto` file at all; it describes the messages and the RPC signatures, and everything else (idempotency, ordering, retry semantics, deadlines, propagation) is left to gRPC's runtime conventions and to prose documentation. The honesty is in the limited scope.


An equally defensible answer is **GraphQL SDL**, because the GraphQL community has been forthright that the SDL is the "what" and not the "how" — directives and federation extensions exist for specific extensions, but the language acknowledges from the start that operational concerns live outside the schema.


A less-defensible answer is **OpenAPI**, because OpenAPI's extension mechanism (`x-*` keys, custom vocabularies) has tempted publishers to encode operational semantics inside the contract in ad-hoc ways, which obscures what is and is not actually contractual. AsyncAPI inherits the same temptation.


The exercise teaches a skill more important than the verdict: when reading any contract, ask, *what is this language designed to express, and what am I about to misread as a guarantee?* A consumer who thinks every line of a contract is a promise will be disappointed; a consumer who understands the language's scope will know which lines to depend on and which to corroborate with prose.


**Q3.** The chapter ends with the warning that the wire and the contract can disagree. In an organization with strong contract discipline, the disagreement should be rare. List three organizational practices that, in your judgment, would reduce the rate of disagreement most. (You may invent practices; you do not have to constrain yourself to current industry norms.)


**Discussion:** This is an open question. Three defensible practices, each load-bearing:


1. **Contract is a CI gate.** No service may deploy if its generated runtime behavior diverges from its published contract. Schemathesis (or equivalent) runs against every PR, fuzzing the API against the contract, and the build fails on any divergence. This catches drift before it ships.


2. **Contracts are versioned identically to code.** The contract for the `v1.4.2` release of a service is the contract that *was deployed* with that release; older contracts are retrievable from the same commit hash. This eliminates "the contract has been updated, the code hasn't yet" as a state of the world.


3. **Consumer-driven contract tests in CI.** Every consumer publishes Pact contracts describing what they actually use; the publisher's CI runs every consumer's Pact against the running service. The publisher cannot ship without satisfying every active consumer's contract. This catches "the contract is technically right, but a consumer was depending on observable behavior the contract did not promise" before it ships.


Other defensible practices: contract-as-product (a named owner accountable for the contract, separate from any specific service implementation); contract-aware deprecation tooling (the SDK warns consumers at runtime when they call deprecated endpoints); explicit compatibility test matrices (the publisher's CI runs an SDK from twelve months ago against the current service and breaks the build on incompatibility).


A reader who can produce three such practices and defend each is ready for the rest of the book, where contract discipline shows up everywhere.


## Chapter Summary


This chapter introduced the wire as the contract: the bytes a service emits and consumes are what consumers depend on, and contract languages are tools for making the wire shape explicit. We walked the four contract languages of 2026: OpenAPI 3.1 for REST, GraphQL SDL for GraphQL, Protocol Buffers for gRPC, and AsyncAPI 3 for event-driven systems. Each has strengths (OpenAPI's HTTP semantics, GraphQL's relationship modeling, Protobuf's wire-level evolvability via field numbers, AsyncAPI's channel topology) and gaps (operational guarantees that prose must fill).


We saw common threads across all four: opaque string IDs, ISO 8601 timestamps, integer money in smallest units, enums for closed sets, cursor pagination, explicit required-vs-optional. These conventions are forced by the realities of long-lived APIs; ignoring them costs years of evolution capacity.


We surveyed the tooling ecosystem (API design platforms, SDK generators, mock servers, contract testing, schema registries, API gateways) that lets contract-first practice scale. The pattern that matters is treating the contract as a build artifact, with the tooling polish that source code has had for thirty years.


We closed with the failure mode the rest of the book defends against: the wire and the contract can disagree, in either direction, and the consumer always depends on the wire. The cure is testing the running service against the contract on every change, and shipping contracts with the same discipline as code.


Looking ahead, Chapter 3 turns to REST and re-reads Roy Fielding's 2000 dissertation in light of 2026 reality. We will assess the Richardson Maturity Model honestly, defend HATEOAS where it earns its keep, and concede where it does not. By the end of Part II we will have a working REST design fluent enough to underwrite the rest of the book; this chapter's OpenAPI literacy is the prerequisite.


Looking back, every theme of Chapter 1 is now anchored to artifacts: the contract you cannot edit silently (Chapter 1's compounding cost) is now a YAML document under version control; the two consumer categories (humans and agents) both read the same artifacts but with different reading habits, which we will exploit in the AI Consumer Lens sidebars from Chapter 5 onward.

© Socratopia — socratopia.app← PreviousAPIs as Products: Designed Once, Used ForeverNext →REST Principles and Richardson Maturity Honestly•*When wire and contract disagree, the wire always wins; want to think together about which of your current APIs is most at risk of that quiet drift before we get to Chapter 21's contract tests?

Download FreeSocratopia · No reading required · No language barrier