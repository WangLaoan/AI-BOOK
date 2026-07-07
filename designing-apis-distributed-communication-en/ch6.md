# Chapter 6: Pagination, Filtering, Sorting — the Three Patterns


We have URIs (Chapter 4) and errors (Chapter 5). The third piece of a working REST design is the *iteration* surface: how a consumer reads many results without breaking. This chapter is about pagination first (the hard part), then filtering and sorting (which build on it). It is also the first chapter where **Thread C Lie #3** ("just use offset") appears in earnest: offset pagination is what LLMs reach for by default, it is what most quick-tutorial blog posts demonstrate, and it produces silently-wrong results at scale. We will build the alternative (cursor pagination), implement it as Workflow 2, and confront the failure modes of offset honestly.


The AI Consumer Lens sidebar in this chapter is especially load-bearing. Agents read many pages in a session; they make decisions based on aggregated reads; they retry pages that timed out. Offset's failure modes are exactly the ones that look like silent data corruption rather than visible error. We will see why.


## 6.1 Why Pagination Is the Center of the API


Any list endpoint (`GET /v1/charges`, `GET /v1/users`, `GET /v1/messages`) returns a *page* of results, not the whole list. The page boundary is the most common operation a consumer performs against your API after the basic CRUD on individual resources. Pagination touches:


- **Performance**: pages limit the data per request and the server's per-request work.
- **Caching**: pages with stable boundaries can be cached; pages that shift cannot.
- **Consistency**: a consumer reading page 2 needs to know what state the page is relative to.
- **Resumability**: a consumer that crashed after page 5 must be able to resume at page 6.
- **Concurrency**: writes happen while reads are paginating; the iteration must handle this.
- **Agent behavior**: agents traverse pages many at a time; subtle drift is invisible and toxic.


Get pagination right and every list endpoint Just Works. Get it wrong and you ship an API that produces wrong answers at scale, where the wrongness is hard to detect and hard to fix without a breaking change.


## 6.2 Three Pagination Patterns


There are three patterns in wide use. We summarize each and then walk the tradeoffs.


### 6.2.1 Offset Pagination *(Thread C Lie #3 — "Just Use Offset")*


The consumer asks for "page N of size 20" or equivalently "starting at offset N×20, return 20 results." The server runs a query equivalent to `SELECT ... ORDER BY x LIMIT 20 OFFSET N*20`.


```
GET /v1/charges?page=3&#x26;page_size=20
GET /v1/charges?offset=40&#x26;limit=20
```


**Failure modes (the reason Thread C calls this a lie):**


1. **Skipped or duplicated results under concurrent writes.** Suppose you paginate `ORDER BY created_at DESC`. At page 1, the newest 20 charges are returned. Between page 1 and page 2, three new charges are created. At page 2, the offset is now 20, but the underlying data has shifted: the three new charges have pushed the original 21st charge to position 24, and the offset-20 query returns what *was* at position 23 (now position 20), which the consumer has not seen, and *misses* what was at position 18 (now position 21), which the consumer has seen. The consumer sees three duplicates and misses three results, with no error raised.


2. **Performance degrades linearly with offset depth.** `OFFSET 1000000` requires the database to scan one million rows and discard them. For deep paginations (large reports, full exports), offset queries take longer with each page, eventually timing out.


3. **No resumability across schema changes.** If the publisher changes the underlying sort order (a new column is added, the index changes), the offsets shift. Consumers retrying from a saved offset see different results.


4. **Agent-specific failure: silent drift.** An LLM agent paginating a payment list to compute "total charges in the last 24 hours" will, under concurrent writes, get an answer that is *plausibly close* to the right one but wrong by a small amount. The agent will not raise an alarm because the result looks reasonable. The error compounds across many decisions. This is exactly the kind of failure that motivates Thread C Lie #3.


**When is offset acceptable?** When the dataset is small (under a few hundred items), bounded (no concurrent writes during the iteration), and human-driven (a UI paginator where users see "page 3 of 8" and tolerate the occasional duplicate). For everything else, offset is wrong.


### 6.2.2 Cursor Pagination


The consumer fetches the first page; the server returns the results *and* a `next_cursor` opaque token. The consumer requests the next page by passing the cursor back. The server uses the cursor to resume the query at the precise position where the previous page ended, regardless of subsequent inserts or deletes.


```
# First page
GET /v1/charges?limit=20

# Response
{
  "data": [ /* 20 charges */ ],
  "next_cursor": "eyJpZCI6ImNoX2FiYzEyMyIsImNyZWF0ZWQiOiIyMDI2LTA1LTE5VDA5OjMwOjE1WiJ9",
  "has_next": true
}

# Next page
GET /v1/charges?limit=20&#x26;cursor=eyJpZCI6ImNoX2FiYzEyMyIsImNyZWF0ZWQiOiIyMDI2LTA1LTE5VDA5OjMwOjE1WiJ9
```


The cursor is **opaque** to the consumer; the publisher decides what to encode (typically a base64-encoded JSON object containing the sort field's value and a unique tiebreaker). The query the server runs is equivalent to:


```
SELECT ... WHERE (created_at, id) &#x3C; ($cursor_created_at, $cursor_id)
ORDER BY created_at DESC, id DESC LIMIT 20
```


The `WHERE (created_at, id) &#x3C; ($cursor_created_at, $cursor_id)` is the **keyset** condition: it picks up exactly where the previous page ended, using a tuple comparison. The composite `(created_at, id)` ensures uniqueness even when two charges share the same `created_at` value.


**Properties:**


1. **No skipped or duplicated results under concurrent writes.** A new charge inserted after page 1 is fetched will appear on page 1's next refresh, but never in the middle of an ongoing iteration. The cursor pins to a specific position in the sort order.


2. **Constant performance with depth.** Each page does an index lookup plus a sequential scan of `limit` rows. Depth does not matter; the database does not scan and discard.


3. **Resumability.** The cursor encodes the resume point; saving the cursor to durable storage lets a consumer resume after a crash exactly where it left off.


4. **Agent-friendly.** Drift is impossible; the agent's cross-page aggregation produces a stable answer (modulo writes during the iteration, which are bounded and explainable).


**Costs:**


1. **No "page N of M" UI.** Cursor pagination does not naturally support "jump to page 5." The consumer can only advance one page at a time. For UIs that need page numbers, this is a real limitation.


2. **Cursor opacity requires trust.** The consumer cannot inspect or construct cursors; if the publisher changes the encoding, all in-flight cursors are invalidated. Publishers must commit to cursor stability (with a generous migration window) or accept consumer churn on changes.


3. **Sort must be deterministic.** The sort key must produce a stable ordering, which requires a unique tiebreaker. A sort by `created_at` alone is insufficient if two rows share a millisecond; add `id` as the tiebreaker.


**When is cursor right?** For any list endpoint where the data is unbounded, concurrent writes are possible, or consumers may paginate deeply. This is most list endpoints in 2026 APIs.


### 6.2.3 Keyset Pagination (explicit)


A variant where the cursor is *not* opaque; the consumer passes the actual sort-key value(s). This is sometimes called "seek pagination."


```
GET /v1/charges?after_created_at=2026-05-19T09:30:15Z&#x26;after_id=ch_abc123&#x26;limit=20
```


**Why prefer keyset (explicit) over cursor (opaque)?** Two cases:


1. **The consumer wants to bookmark and resume.** With opaque cursors, the bookmark is the cursor blob; with explicit keysets, the bookmark is a meaningful timestamp + ID that the consumer can store, query against, and reason about.


2. **The consumer wants to start at an arbitrary point.** Opaque cursors require the consumer to have first reached that point (you cannot construct a cursor from nothing); explicit keysets let the consumer say "start at this date" without first paginating from the beginning.


**Why prefer cursor (opaque) over keyset (explicit)?** Three cases:


1. **The publisher wants flexibility to change the sort order.** Opaque cursors hide the sort columns; the publisher can change them in a major version without consumers noticing on the cursor side (consumers only see "cursor in, cursor out").


2. **The publisher uses composite sort keys.** Three or four sort columns produce three or four query parameters; opaque cursors collapse them into one.


3. **The publisher wants to encode additional state.** Opaque cursors can encode page size, sort direction, filter snapshot, etc., for stable resumption across all parameters.


The 2026 default is **opaque cursor**. Stripe, Twitter, GraphQL Connections (Chapter 7) all use opaque cursors. Keyset is fine where the bookmarking or arbitrary-start use cases dominate; in mixed cases, opaque cursors plus a separate "start_at" parameter for arbitrary-point use cases are common.


## 6.3 Designing Vert's List Endpoints (Workflow 2)


We apply cursor pagination to Vert's list endpoints, completing Workflow 2.


Request:


```
GET /v1/charges?limit=20&#x26;cursor=eyJjcmVhdGVkIjoiMjAyNi0wNS0xOVQwOTozMDoxNVoiLCJpZCI6ImNoX2FiYzEyMyJ9
```


Response:


```
HTTP/1.1 200 OK
Content-Type: application/json

{
  "data": [
    {
      "id": "ch_xyz999",
      "status": "succeeded",
      "amount": 4999,
      "currency": "USD",
      "created": "2026-05-19T09:25:14Z"
    },
    ...19 more charges...
  ],
  "pagination": {
    "next_cursor": "eyJjcmVhdGVkIjoiMjAyNi0wNS0xOVQwODoxMjozMVoiLCJpZCI6ImNoX21wcTQyNyJ9",
    "has_next": true,
    "limit": 20
  }
}
```


**Design decisions:**


1. **The cursor is a base64-encoded JSON document** containing `created_at` (the sort key) and `id` (the tiebreaker). The encoding is internal; consumers treat it as opaque.


2. **The envelope is `{ data, pagination }`**, not flat or with the cursor at the top level. The `pagination` object groups iteration metadata, making it explicit and extensible (we can add `total_estimate`, `has_previous`, etc. without polluting the top-level namespace).


3. **`has_next` is a boolean**, populated by the server. Consumers loop while `has_next` is true. Some APIs use `next_cursor: null` as the end-of-pages signal; both work, but explicit `has_next` is clearer (the consumer does not have to check for a specific null value, and an empty page can still have `has_next: false` without the cursor being null).


4. **`limit` is echoed in the response**, so the consumer knows the page size the server used (which may have been capped if they requested more than the maximum).


5. **No `total` field.** Counting the full collection on every page is expensive; cursor pagination is designed for unbounded collections where the total is unknown or expensive to compute. If consumers need an approximate count, expose a separate `GET /v1/charges/count?...filters` endpoint that runs an approximation query (e.g., Postgres `count_estimate`). Do not bake it into the paginated response.


**Default page sizes:**


- Minimum: 1
- Default: 20
- Maximum: 100


The maximum is enforced by the server; requests for `limit=10000` return `limit=100` with a header or note (`X-Limit-Capped: true`) explaining the cap. This prevents accidental abuse and is the discipline most large APIs apply.


**Backward-only paging by default; forward-and-backward optional.** Most cursor implementations support only forward pagination. Backward pagination (give me the page *before* this cursor) is supportable but doubles the cursor surface and is rarely needed; add it only if consumers request it. GraphQL's Relay-style Connections specify a more elaborate forward+backward+endpoints model (Chapter 7).


## 6.4 Filtering


Filtering is "show me only the results that match these criteria." Three common patterns.


### 6.4.1 Simple Key-Value Filters


The most common pattern: each filter is a query parameter.


```
GET /v1/charges?customer=cus_abc&#x26;status=succeeded&#x26;currency=USD
```


Multiple values can be expressed as repeated params or comma-separated lists:


```
GET /v1/charges?status=succeeded,failed
GET /v1/charges?status=succeeded&#x26;status=failed   # equivalent in many frameworks
```


The publisher commits to a finite set of filterable fields. Filters that are not supported should be rejected (`400 Bad Request`) rather than silently ignored — silent ignore lets consumers think a filter is working when it isn't.


### 6.4.2 Comparison Operators


For range queries (timestamps, amounts), the convention is `field.operator=value`:


```
GET /v1/charges?created.gte=2026-01-01&#x26;created.lt=2026-02-01&#x26;amount.gt=10000
```


Operators: `gt`, `gte`, `lt`, `lte`, `ne`. The dot-separator is a Stripe-popularized convention; some APIs use `[op]` brackets (`created[gte]=...`) or square brackets in another style. Pick one and document.


### 6.4.3 Full Filter DSLs


When filters need to combine with OR, NOT, or arbitrary boolean structure, simple query parameters become awkward. Two patterns:


1. **A `q=` parameter with a small DSL.** GitHub's search API: `q=is:open+author:alice+label:bug`. The DSL is documented; consumers compose strings.


2. **A `POST /resource/search` endpoint with a structured query body.** Used when the query is complex enough to deserve JSON Schema: filter trees with AND/OR, nested clauses, etc. The cost is that this is a POST that reads, violating GET-as-read, but it scales to arbitrarily complex queries.


The Stripe and Twilio approach is simple key-value plus comparison operators; this covers ~95% of real consumer needs. The full DSL is reserved for genuinely search-style endpoints. Do not adopt a DSL preemptively; the maintenance cost is high.


## 6.5 Sorting


Sort follows simpler conventions:


```
GET /v1/charges?sort=created                    # ascending by default
GET /v1/charges?sort=-created                   # descending (minus prefix)
GET /v1/charges?sort=created.desc               # explicit direction
GET /v1/charges?sort=created,-amount            # multiple keys (Stripe style)
```


The minus-prefix convention is widespread and readable. Multi-key sort is rare in practice; most APIs sort by one key plus a tiebreaker that the publisher chooses.


**Sort interacts with pagination.** The cursor encodes the sort, so consumers cannot switch sort orders mid-iteration. If the consumer wants a different sort, they re-start from the beginning. This is enforced by the server: passing a cursor with a different `sort=` parameter than the cursor encodes returns `409 Conflict` with `code: "cursor_sort_mismatch"` — the cursor and the sort parameter are in inconsistent state, which is what 409 expresses (Chapter 5's framework reserves 400 for HTTP-level malformed requests).


**Default sort matters.** The default sort for a list endpoint should be documented and stable; consumers depend on it (implicitly even when not specified). For event-style lists (charges, messages, log lines), descending by `created_at` is the universal default. For name-style lists (users, products), ascending by name or by an explicit "rank" field is common.


## 6.6 AI Consumer Lens: Pagination for Agents


Agents traverse paginated lists in specific patterns that human consumers do not. Three patterns to design for:


1. **"Read everything in the last N hours."** An agent computing a daily summary paginates until `created &#x3C; cutoff`. Cursor pagination supports this cleanly: the agent loops `while next_cursor &#x26;&#x26; results[-1].created >= cutoff`, breaking when the cutoff is crossed. With offset, the agent has no stable "where did I leave off" signal under concurrent writes, and the daily summary becomes flaky.


2. **"Find the specific item matching X."** An agent paginates looking for a specific result and stops when found. Cursor pagination's resumability lets the agent cache the cursor of the last-checked page; if the call times out, the agent resumes precisely.


3. **"Aggregate across all results."** An agent computing a sum, count, or distribution paginates the entire collection. Cursor pagination's consistency guarantee (no duplicates or skips) is essential here; offset would produce wrong aggregates under writes.


A specific anti-pattern to avoid in the AI Consumer Lens: a paginated endpoint where the **page boundary is not stable**. If two consecutive calls with the same cursor return different results (because the cursor was not designed to be deterministic), the agent's resume logic produces wrong results. Test this property explicitly: re-fetching a cursor must return the same results in the same order.


A second anti-pattern: **silent truncation**. If the server caps a request at 100 results but does not signal that capping happened, the agent will iterate further than expected and miss results in the gap. Always signal the cap explicitly, both in the response (`pagination.limit` echoed) and in the contract (the OpenAPI document declares the max).


A third anti-pattern: **opaque cursors that aren't actually opaque**. Some implementations base64-encode the offset, which makes the cursor *look* opaque but still has all of offset's drift problems. Test by mutating the cursor and observing whether the server detects tampering; a real cursor implementation hashes or signs the cursor content so tampering produces a `400 Bad Request`, not a silently-different result.


## 6.X Exercises


### Concept Check


**Q1.** Explain in three to four sentences why offset pagination produces silently-wrong results under concurrent writes, while cursor pagination does not.


Hint
Think about what each scheme uses as the "position" in the iteration.


**Answer:** Offset pagination uses a *positional* index ("the 41st through 60th result in current sort order"). When the underlying list changes between page fetches (new inserts at the head, deletions in the middle), the positions shift, so offset-40 on the second fetch points to a different row than it would have on the first fetch. The consumer sees some rows twice and misses others; no error is raised.


Cursor pagination uses a *keyset* condition ("rows whose sort-key tuple is after this exact value"). The condition is anchored to specific row contents, not to a position in the list, so inserts and deletions elsewhere in the list do not shift the resume point. The page boundary stays exactly where the previous page left off.


The two are not just different in performance: they are different in *correctness* under writes. Offset is correct only when writes do not happen during iteration, which is rare in real systems.


**Q2.** A new colleague asks why your team uses opaque cursors when explicit keysets would let consumers bookmark and resume more flexibly. Give a defensible reason to prefer opaque cursors.


Hint
Think about what changes the publisher might want to make to the sort scheme, the encoding, or additional state.


**Answer:** A defensible reason: **publisher flexibility to evolve the iteration without breaking consumers**. With opaque cursors, the publisher can change the sort key, add a tiebreaker, encode filter state in the cursor, switch the cursor's encoding (base64 vs. base58), or move to a different storage backend (Postgres → some columnar store), and consumers see no change. With explicit keysets, every one of these changes is a breaking change because the consumer is constructing the cursor with knowledge of the publisher's sort scheme.


The cost of opacity is real (consumers cannot construct or inspect cursors; bookmarks must store the blob), but for most APIs the cost is small and the publisher-side flexibility pays for itself across years.


A pragmatic synthesis used by some APIs: opaque cursors as the default *plus* an optional `start_at=YYYY-MM-DD` parameter for the specific case of "begin iteration from this date." This covers the explicit-keyset use case (date-bookmarking) without committing the publisher to a fully transparent cursor scheme.


**Q3.** Why does the chapter recommend always echoing `pagination.limit` in the response, even when the server applied the consumer's requested limit unchanged?


Hint
Think about what happens when the server *does* cap the requested limit, and how the consumer notices.


**Answer:** Echoing `limit` in the response always (capped or not) means the consumer's parsing code is uniform: read `pagination.limit`, regardless of what was requested. The consumer does not need conditional logic ("if I asked for 50 and the cap is 100, then limit is 50; if I asked for 200, then limit is 100"). Uniform fields are simpler to consume and harder to get wrong.


Echoing only on cap-applied responses creates a category of subtle bugs: a consumer who reads `pagination.limit` and expects it to be set will get `undefined` on uncapped responses, and the bug appears only when their tests exercise the capped path (which they often don't). Always-echo is cheap, removes the ambiguity, and serves humans and agents identically.


**Q4.** Why does the chapter recommend a separate `GET /resource/count?...filters` endpoint instead of including `total` in the paginated response?


Hint
Think about the cost of `SELECT COUNT(*)` versus `SELECT ... LIMIT 20`.


**Answer:** Counting the full filtered set requires the server to scan or aggregate every matching row, which is expensive for unbounded collections (a year of charge data may be millions of rows). Including `total` in *every* paginated response forces this cost on every page fetch, even when the consumer needed only the count once (or never). Most consumers paginate without needing the count; only a few (reports, dashboards) need it.


Separating the count into its own endpoint lets:


- The expensive count run only when requested.
- The count be an approximation (Postgres `count_estimate`, a sampled aggregate) when exact is too costly; the endpoint documents the precision.
- The pagination response stay cheap and consistent.


A few APIs offer `?include_total=true` as a query parameter that opts into the expensive count on a per-request basis; that is a reasonable middle ground if the count is wanted often.


### Application Problems


**Q1.** Implement (in pseudocode or a real language of your choice) the server-side logic for the next page of `GET /v1/charges` with cursor pagination, sorted descending by `created_at` with `id` as a tiebreaker. The cursor is a base64-encoded JSON document with fields `created` and `id`.


Hint
Decode the cursor, run the keyset query, encode the next cursor from the last result, set `has_next` based on whether you got a full page.


**Answer:**


```
import base64
import json
from typing import Optional

DEFAULT_LIMIT = 20
MAX_LIMIT = 100

def list_charges(cursor: Optional[str], limit: int, filters: dict) -> dict:
    limit = max(1, min(limit or DEFAULT_LIMIT, MAX_LIMIT))

    if cursor:
        try:
            decoded = json.loads(base64.urlsafe_b64decode(cursor).decode("utf-8"))
            cursor_created = decoded["created"]
            cursor_id = decoded["id"]
        except Exception:
            raise BadRequest(code="invalid_cursor", detail="Cursor is malformed.")
        keyset_clause = (
            "AND (created_at, id) &#x3C; (%(cursor_created)s, %(cursor_id)s) "
        )
        params = {"cursor_created": cursor_created, "cursor_id": cursor_id}
    else:
        keyset_clause = ""
        params = {}

    where, where_params = build_where(filters)
    params.update(where_params)
    params["limit"] = limit + 1  # fetch one extra to detect has_next

    rows = db.query(
        f"""
        SELECT id, status, amount, currency, created_at
        FROM charges
        WHERE 1=1 {where} {keyset_clause}
        ORDER BY created_at DESC, id DESC
        LIMIT %(limit)s
        """,
        params,
    )

    has_next = len(rows) > limit
    page = rows[:limit]

    next_cursor = None
    if has_next and page:
        last = page[-1]
        next_cursor = base64.urlsafe_b64encode(
            # strftime with explicit Z ensures the cursor's timestamp matches the
            # API response format; .isoformat() would emit +00:00 instead of Z.
            json.dumps({"created": last["created_at"].strftime("%Y-%m-%dT%H:%M:%SZ"), "id": last["id"]}).encode("utf-8")
        ).decode("utf-8").rstrip("=")

    return {
        "data": [serialize_charge(r) for r in page],
        "pagination": {
            "next_cursor": next_cursor,
            "has_next": has_next,
            "limit": limit,
        },
    }
```


**Design notes:**


1. The `+ 1` trick: fetch one row more than the requested page size, then trim. If the trimmed row exists, `has_next` is true; if not, this was the last page. This avoids a separate `SELECT COUNT` to detect the end.


2. The keyset clause uses a *tuple comparison* `(created_at, id) &#x3C; (cursor_created, cursor_id)`. Postgres supports this directly; other databases may need an explicit OR expansion: `(created_at &#x3C; $c OR (created_at = $c AND id &#x3C; $i))`. Both express the same condition but tuple syntax is cleaner.


3. The cursor decoding wraps errors as `400 Bad Request` with `code: "invalid_cursor"`. A real implementation might also HMAC-sign the cursor to detect tampering and to allow safe rotation of the signing key.


4. `next_cursor` is built from the *last row's* sort-key values, which is the resume point for the next page. If the page is empty (no results matched the filters from this point), `next_cursor` is null and `has_next` is false.


5. The `WHERE 1=1 {where} {keyset_clause}` pattern keeps the SQL composable; production code uses a query builder rather than string interpolation to avoid SQL injection.


This is Workflow 2: a complete cursor pagination implementation that the rest of the book assumes throughout.


**Q2.** Write the OpenAPI 3.1 fragment for `GET /v1/charges` covering the query parameters (cursor, limit, customer, status, currency, created.gte, created.lt, sort) and the response shape.


Hint
Use `$ref` for the Charge schema. The dot-separated filter params can be expressed with explicit `name: "created.gte"`.


**Answer:**


```
paths:
  /v1/charges:
    get:
      summary: List charges
      operationId: listCharges
      parameters:
        - name: cursor
          in: query
          schema: { type: string }
          description: Opaque cursor returned in a previous response's pagination.next_cursor.
        - name: limit
          in: query
          schema: { type: integer, minimum: 1, maximum: 100, default: 20 }
        - name: customer
          in: query
          schema: { type: string }
          description: Filter by customer ID (e.g., cus_abc).
        - name: status
          in: query
          schema:
            type: string
            enum: [succeeded, failed, pending]
        - name: currency
          in: query
          schema: { type: string, pattern: "^[A-Z]{3}$" }
        - name: created.gte
          in: query
          schema: { type: string, format: date-time }
          description: Return charges created at or after this ISO 8601 timestamp.
        - name: created.lt
          in: query
          schema: { type: string, format: date-time }
        - name: sort
          in: query
          schema: { type: string, enum: [created, -created, amount, -amount], default: -created }
      responses:
        "200":
          description: Page of charges
          content:
            application/json:
              schema:
                type: object
                required: [data, pagination]
                properties:
                  data:
                    type: array
                    items: { $ref: "#/components/schemas/Charge" }
                  pagination:
                    type: object
                    required: [next_cursor, has_next, limit]
                    properties:
                      next_cursor: { type: [string, "null"] }
                      has_next: { type: boolean }
                      limit: { type: integer }
        "400":
          description: Bad request (invalid cursor, invalid limit)
          content:
            application/problem+json:
              schema: { $ref: "#/components/schemas/Problem" }
        "409":
          description: Conflict (cursor and sort parameter inconsistent)
          content:
            application/problem+json:
              schema: { $ref: "#/components/schemas/Problem" }
```


The OpenAPI fragment captures the parameter ranges (limit min/max, sort enum), the response envelope (`{data, pagination}`), and the error path. Filter parameters with dots (`created.gte`) require explicit `name:` entries; OpenAPI supports them but some older generators have rough edges.


**Q3.** A teammate proposes that the API include a `total` field in every paginated response, computed via `SELECT COUNT(*)`. Write a memo arguing against this with three concrete reasons. Then describe under what condition you would relent.


Hint
Think about per-request cost, what most consumers do with the count, and what they ask for instead.


**Answer:**


**Memo:**


I recommend against including `total` in every paginated response of `GET /v1/charges`. Two concrete reasons:


1. **Per-request cost.** `SELECT COUNT(*) FROM charges WHERE ...filters` requires the database to scan the entire filtered set every time we serve a paginated request. For a customer with 10M charges and a filter that matches 2M of them, this is a 2M-row aggregate on every page fetch, even when the consumer is just paginating to read the first 100 results. Across a million paginated requests per day, the cost is real.


2. **Most consumers don't use `total`.** Cursor pagination is designed for unbounded iteration: "give me the next 20." Consumers fetching pages rarely care about `total`; they fetch until they have what they need (a date cutoff, a specific item, a sufficient sample). The few consumers who do care (admin dashboards, reports) are willing to make a separate request for the count, especially if the count is approximate.


**Alternative proposal:**


- Expose a separate endpoint `GET /v1/charges/count?...filters` that returns the approximate or exact count.
- Or expose `GET /v1/charges?include_total=true` as an opt-in query parameter; consumers who need the count opt in explicitly and absorb the cost.


**When would I relent?** If the dataset is *bounded* (say, charges in a single statement period, which never exceeds a few thousand) and the count is needed by the dominant consumer (the user-facing UI showing "X charges this month"). In that case, the count is cheap and ubiquitously useful; including it in the response simplifies the consumer's life. The judgment depends on the dataset shape and the consumer's needs; we shouldn't generalize a UI-driven count requirement to every paginated endpoint.


The memo demonstrates a habit: API decisions are not absolute; they depend on the dataset, the consumer, and the cost. Knowing when to relent is part of the engineering.


### Think Deeper


**Q1.** Offset pagination is "the LLM default" — when an LLM is asked to write paginated code, it almost always reaches for offset. Why is this? What does it tell us about how to defend against the lie?


**Discussion:** Several reinforcing reasons LLMs default to offset:


1. **Tutorial corpus.** Most pagination tutorials (Stack Overflow, Medium posts, framework documentation) use offset because it is the simplest to explain and demonstrate. The training corpus is overwhelmingly offset.
2. **Simplicity.** Offset is genuinely simpler than cursor at the SQL level (`LIMIT N OFFSET M` is one line; cursor is a multi-column tuple comparison). LLMs gravitate toward simple solutions.
3. **No exposure to failure modes.** The tutorials rarely cover concurrent-write drift. The LLM has not been shown the failure mode in its training data, so it does not weight cursor higher.


**How to defend against the lie:**


- **In your own code:** treat any LLM-generated pagination as a code review checkpoint. The fix is small (rewrite to cursor) but easy to skip.
- **In your API contracts:** make cursor the only option for paginated endpoints. Offset parameters (`page=`, `offset=`) do not exist at the API surface; an LLM consumer cannot use them because they are not in the schema. This is contract-first protection.
- **In your tool schemas (Chapter 27):** the MCP tool description for `list_charges` should describe pagination as cursor-based and explicitly note that no `offset` parameter exists. This pre-emptively corrects the LLM's default.
- **In your docs:** open the pagination section with a short note: "Vert uses cursor pagination, not offset. The reasons and consequences are described below." Set the LLM's context before it generates.


This is the *general defense pattern* against Thread C lies: shape the contract to make the lie impossible, and document the rationale so consumers (human or agent) understand. The combined effect is robust against the LLM's default-to-easy-but-wrong tendency.


**Q2.** GraphQL's Relay Connection specification (Chapter 7) defines a more elaborate pagination model with `pageInfo` having `startCursor`, `endCursor`, `hasNextPage`, `hasPreviousPage`, and edges carrying `cursor` per node. Is this elaboration worth the cost?


**Discussion:** The Relay Connection spec was designed for GraphQL's typical use case (multi-client mobile/web aggregation) where:


- Both forward and backward pagination are common (infinite-scroll-up and infinite-scroll-down).
- Mobile clients may want to peek at cursors of intermediate items, not just the page boundaries.
- The graph nature of GraphQL means multiple paginated subqueries may appear in a single response, each needing its own envelope.


For these use cases, the elaboration earns its complexity. For a plain REST API where pagination is forward-only and consumers are mostly server-side, the Relay envelope is over-engineered: the simple `{data, pagination: {next_cursor, has_next, limit}}` covers ~95% of real consumer needs at a fraction of the schema complexity.


A defensible synthesis: use the simpler REST envelope by default; if you find yourself building features that the Relay envelope would have given you for free (per-edge cursors for "skip to here in this list," bidirectional pagination, cursor stability across paginated subqueries), adopt the more elaborate envelope at that time. Do not adopt preemptively because GraphQL did it.


The deeper lesson: the right pagination envelope depends on the consumer pattern. Mobile UIs with infinite scroll need different things from server-side aggregators. The 2026 API designer chooses the envelope to fit the dominant pattern; "fancier" is not always better.


**Q3.** Suppose an agent's pagination loop has been running for an hour and is on page 200. The publisher rotates the cursor signing key (a security operation that invalidates all existing cursors). The agent's next call fails with `invalid_cursor`. What does the publisher owe the agent (and the human running it), and how should the API help the agent recover?


**Discussion:** What the publisher owes:


1. **A non-zero migration window.** Cursors signed with the old key should remain valid for a period (an hour, a day, depending on the security posture) after the rotation. This is the analog of token rotation overlap. Hard cutovers break long-running consumers.


2. **A specific error code.** `code: "cursor_expired"` or `code: "cursor_signed_with_rotated_key"` tells the agent "this cursor was once valid; the system has rotated and you cannot resume." Differentiating from `code: "invalid_cursor"` (which suggests the cursor was always malformed) lets the agent decide whether to retry-from-scratch or to escalate.


3. **A documented recovery path.** The docs should describe what to do on cursor invalidation: re-run the query from the beginning, or (if the consumer kept the filter parameters) re-run with the original filters. The agent's wrapping code can implement this once for all paginated endpoints.


How the API helps the agent recover:


- **Stateless filter parameters.** If the agent stored the *filter* parameters (e.g., `created.gte=2026-05-19T00:00:00Z`) alongside the cursor, the agent can re-run the query from scratch without losing the iteration boundary. The cursor was a *cache* of the resume position; the filter is the durable bookmark.
- **Clear semantics for "since cursor X."** If the agent had been iterating until reaching a certain cutoff, the agent's loop can be re-expressed as "iterate from the beginning, skipping rows already processed." The agent needs to know which rows it has already processed; the publisher can help by ensuring the sort key is deterministic and the consumer can track "the last `created_at` I processed" independent of the cursor.


This exercise illustrates a deeper point: cursors are *ephemeral* artifacts; the *contract* of "iterate this filtered list" is durable, and the API design should give agents a path to recover when the ephemeral artifact breaks. A team that treats cursors as part of the durable contract (and never rotates signing keys) accepts a real security cost; a team that rotates without consumer-facing recovery breaks agents silently. The right answer is "rotate with a window, surface the rotation explicitly, document the recovery."


## Chapter Summary


This chapter completed the iteration surface of Vert's REST API. Three pagination patterns: offset (Level 0 of pagination, breaks under writes, the Thread C Lie #3 default), cursor (opaque, stable under writes, the 2026 default), and explicit keyset (transparent, useful for bookmarking, sometimes preferred). Cursor wins by default; explicit keyset is an option for the bookmarking use case.


Workflow 2: a complete cursor-pagination implementation for `GET /v1/charges`, with the `{data, pagination: {next_cursor, has_next, limit}}` envelope, base64-encoded JSON cursors carrying `(created_at, id)`, server-enforced page-size caps, and the "+1 trick" for has_next detection. The OpenAPI fragment for the endpoint declares cursor as the only pagination interface; offset does not exist at the contract level, which pre-empts the LLM default.


Filtering uses simple key-value parameters with dot-separated comparison operators (`created.gte=...`) for the common cases, and full DSLs only when consumers genuinely need them. Sorting uses minus-prefix descending and the cursor encodes the sort, so consumers cannot switch sort orders mid-iteration without restart.


The AI Consumer Lens sidebar identified three agent patterns (read until cutoff, find specific item, aggregate-across-all) and three anti-patterns (unstable page boundary, silent truncation, fake-opaque cursors). Cursor pagination is the only honest defense against agent drift; offset pagination produces *plausibly close but wrong* aggregates under concurrent writes, which is the worst failure mode an agent can encounter.


Looking ahead, Chapter 7 introduces GraphQL as the alternative-shaped contract for cases where REST's resource-per-endpoint model strains: multi-client aggregation, complex relational queries, multi-step waterfalls collapsing to one round trip. We will see when GraphQL is right and when it isn't, and we will leverage cursor pagination's lessons via the Relay Connection spec.


Looking back, Part II is now nearly complete: clean URIs (Chapter 4), structured errors (Chapter 5), stable iteration (Chapter 6). Vert's REST surface for payments works end-to-end. The remaining chapters of Part II have been left to other parts (versioning is Chapter 20; idempotency is Chapter 22; auth is Chapter 24); the design is in good shape to start handing the API to consumers, who will discover what we missed.

© Socratopia — socratopia.app← PreviousStatus Codes, Error Responses, RFC 9457 Problem DetailsNext →GraphQL: When It Wins, When It Doesn't•*Agents traverse pages by the dozen and offset's drift is invisible to them; cursor pagination is the only honest defense — want to retrofit one of your list endpoints together to see what changes?

Download FreeSocratopia · No reading required · No language barrier