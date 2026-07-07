# Chapter 9: JSON in SQL


The history of JSON in relational databases is the history of a compromise. The relational model wants every attribute to live in a typed column with a defined domain; JSON is a self-describing tree of arbitrary nested values. For two decades, the relational community refused to put JSON into databases on the grounds that "if you have JSON, use a document store; if you have relations, use a relational store." The community lost. By 2014, when Postgres released JSONB (binary-encoded JSON with operators and indexing), the consensus had shifted: JSON belongs inside the relational database, indexed and queryable, when the application needs schemaless flexibility for some data and relational rigor for the rest. By 2026, JSON support is universal across major engines, and the "schemaless inside schemafull" pattern is one of the canonical reasons to choose Postgres for a new project.


This chapter is about that pattern. We cover the JSON and JSONB types, the operator set for navigating JSON values (`->`, `->>`, `#>`, `#>>`, `@>`, `?`, `?|`, `?&#x26;`), the standardization of JSON path expressions (JSONPath in Postgres 12+ via `jsonb_path_query`), the indexing strategies (GIN on JSONB, expression indexes on extracted values), the MERGE / upsert family (Postgres `ON CONFLICT`, MySQL `ON DUPLICATE KEY`, ANSI `MERGE`), and the production patterns and anti-patterns for storing JSON alongside relational data.


By the end you should know when JSON-in-SQL beats a separate document store, how to index it for performance, and how to migrate from "everything is a JSON blob" to a properly normalized schema when the time comes.


## 9.1 JSON vs JSONB: the type distinction


Postgres has two JSON types. `json` stores the JSON text verbatim, preserving whitespace, key order, and duplicate keys. `jsonb` parses the JSON into a binary representation that strips whitespace, normalizes key order, and silently keeps only the **last** value for any duplicated key (it does not reject the input — there is no SQLSTATE error; the earlier value is just discarded). The distinction matters in three practical ways, and the duplicate-key behavior matters specifically for security: if you round-trip a signed JSON payload through a `jsonb` column, signatures over the original text will not verify against the re-emitted JSON, because the input the signer signed and the output you get back may differ.


First, `jsonb` is faster to query because it does not need to reparse on every access. Operators run against the binary representation directly.


Second, `jsonb` supports indexing via GIN, while `json` does not. For any column you intend to query by JSON contents, you almost always want `jsonb`.


Third, `json` preserves the exact serialization, which matters if you need to retrieve and round-trip the original text (e.g., for signature verification or audit trails). `jsonb` normalizes, so retrieving and re-emitting may produce different text.


The 2026 rule: use `jsonb` for almost all production use cases. Use `json` only when you need exact text preservation and never query the contents.


Other engines:


- **DuckDB**: has a `JSON` type backed by a text representation with path-extraction operators — functionally similar to Postgres' `jsonb` for most query patterns, but the on-disk storage is closer to Postgres' `json` (the text form). For analytical workloads the difference rarely matters. The function set also differs slightly from Postgres.
- **SQLite**: introduced the `JSONB` type in 3.45 (2024); previously, JSON was stored as TEXT and parsed at query time.
- **BigQuery**: has a native `JSON` type with strong support; uses BigQuery-specific functions.
- **Snowflake**: uses `VARIANT` as the JSON container; semi-structured data is a first-class concern.
- **MySQL**: `JSON` type since 5.7; functional indexes since 8.0.


The cross-dialect lesson: every major engine has a JSON type in 2026, and the operator sets are similar but not identical. We focus on Postgres syntax and note divergences as we go.


## 9.2 Storing JSON: the columns and the schema


A canonical schema for an event log:


```
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    event_type TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    payload JSONB NOT NULL DEFAULT '{}'::jsonb
);
```


The `payload` column holds arbitrary JSON associated with the event. Some events might have `{"page": "/checkout", "duration_ms": 1450}`; others might have `{"product_id": 42, "quantity": 2, "discount_code": "SAVE10"}`. The schema does not constrain the payload's shape, but the engine still validates that the value is valid JSON.


The pattern: relational columns for what is *always* present (id, user_id, event_type, occurred_at) and a JSONB column for what is *sometimes* present (payload, varying by event_type). This is the schemaless-inside-schemafull pattern.


Insert:


```
INSERT INTO events (user_id, event_type, payload) VALUES
    (1, 'page_view', '{"page": "/home", "duration_ms": 1200}'),
    (1, 'add_to_cart', '{"product_id": 42, "quantity": 1}'),
    (1, 'purchase', '{"order_id": 12345, "total_cents": 4599}');
```


The string literal is cast to JSONB on insert. You can also build JSONB from SQL values:


```
INSERT INTO events (user_id, event_type, payload) VALUES
    (1, 'page_view', jsonb_build_object('page', '/home', 'duration_ms', 1200));
```


`jsonb_build_object` takes alternating keys and values and constructs a JSONB object. Useful when the values come from SQL parameters.


## 9.3 Navigation: ->, ->>, #>, #>>


Four core operators navigate JSONB.


`->` returns the value at a key, as JSONB:


```
SELECT payload -> 'page' FROM events;
-- Result: "/home" (as JSON string)
```


`->>` returns the value at a key, as text:


```
SELECT payload ->> 'page' FROM events;
-- Result: /home (as plain text)
```


`#>` returns a value at a path (array of keys), as JSONB:


```
SELECT payload #> '{user, address, city}' FROM events;
```


`#>>` returns a value at a path, as text:


```
SELECT payload #>> '{user, address, city}' FROM events;
```


The convention: use `->` and `#>` when you want to keep navigating (the result is JSONB and can be operated on further); use `->>` and `#>>` when you are pulling out a final scalar value for comparison or display.


A common mistake: comparing `->` results to text, which fails type-wise.


```
-- This does not work as expected:
SELECT * FROM events WHERE payload -> 'page' = '/home';
-- '/home' is text, payload -> 'page' is JSONB. The comparison may fail or coerce unexpectedly.

-- This works:
SELECT * FROM events WHERE payload ->> 'page' = '/home';
-- Both sides are text. Equality is straightforward.

-- Or with explicit JSONB:
SELECT * FROM events WHERE payload -> 'page' = '"/home"'::jsonb;
-- The JSON-string literal is "/home" (with quotes), cast to JSONB.
```


Note the nested quotes: `'"/home"'` is a JSON string literal embedded in a SQL string literal. The outer single-quotes are SQL; the inner double-quotes are the JSON string syntax. Many engineers get tripped up by this.


The `->>` form is usually the cleanest for scalar comparisons.


## 9.4 Predicates and containment: @>, ?, ?|, ?&#x26;


The `@>` operator tests "left contains right" semantically:


```
SELECT * FROM events WHERE payload @> '{"page": "/home"}'::jsonb;
```


This returns events whose payload has `page = "/home"` (regardless of other keys). The right side is a JSONB "containment template"; the left must contain every key-value pair in the right.


`@>` is the most powerful JSONB operator because it supports indexing via GIN. We will see this in §9.6.


The `?` operator tests "left has key right":


```
SELECT * FROM events WHERE payload ? 'discount_code';
-- Events that have a 'discount_code' key in their payload.
```


`?|` tests "has any of these keys":


```
SELECT * FROM events WHERE payload ?| ARRAY['discount_code', 'promo_id'];
```


`?&#x26;` tests "has all of these keys":


```
SELECT * FROM events WHERE payload ?&#x26; ARRAY['product_id', 'quantity'];
```


These operators also support GIN indexing.


## 9.5 JSON path queries


For more complex queries inside JSON values, Postgres 12 introduced JSON path expressions, which are a SQL-standardized way to describe paths through JSON structures. The `jsonb_path_query` and related functions accept a JSON path string and evaluate it:


```
-- Find events where any item in 'items' array has quantity > 5
SELECT * FROM events
WHERE jsonb_path_exists(payload, '$.items[*] ? (@.quantity > 5)');
```


The path syntax is similar to JSONPath. `$` is the root; `.key` navigates; `[*]` iterates an array; `?(@.expression)` filters; `@` refers to the current element.


This is more expressive than `@>` for queries that involve array elements or nested conditions. For simple key-equality queries, `@>` is usually sufficient and indexable.


## 9.6 Indexing JSONB


JSONB columns can be indexed in two ways: GIN (Generalized Inverted Index) on the whole column, or expression indexes on extracted values.


### GIN indexes


A GIN index supports the `@>`, `?`, `?|`, `?&#x26;` operators:


```
CREATE INDEX events_payload_gin ON events USING GIN (payload);
```


Queries like:


```
SELECT * FROM events WHERE payload @> '{"page": "/home"}';
SELECT * FROM events WHERE payload ? 'discount_code';
```


are accelerated. The structure of the index depends on which operator class (opclass) you choose. There are two for JSONB, and they index different things:


**`jsonb_ops` (the default)**: indexes every key and every leaf value in the JSONB as separate index entries. The result is a large index that supports the full operator set: `@>` containment, `?` key-existence, `?|` any-of, `?&#x26;` all-of. This is what you get if you write `USING GIN (payload)` without an opclass — it is the more flexible choice but also the larger one.


**`jsonb_path_ops` (specialized)**: indexes the hash of each *path-to-value*, treating the JSONB document as a set of (path, value) pairs. It supports only `@>` containment lookups (the most common JSONB query), is roughly half the size of `jsonb_ops`, and is faster for containment-only workloads:


```
CREATE INDEX events_payload_gin_path ON events USING GIN (payload jsonb_path_ops);
```


`jsonb_path_ops` is the right default when your workload is dominated by "find rows whose JSON contains this sub-document" queries (the canonical pattern). Reach for `jsonb_ops` only when you also need key-existence checks (`?`, `?|`, `?&#x26;`).


### Expression indexes


For a specific extracted value that you query often, an expression index is more efficient:


```
CREATE INDEX events_payload_page ON events ((payload ->> 'page'));
```


Now `WHERE payload ->> 'page' = '/home'` uses a B-tree index, like any regular indexed column. Expression indexes are smaller, faster, and more selective than GIN for specific lookups.


The discipline: use GIN for general containment queries; use expression indexes for specific frequently-queried paths. Many production schemas use both.


## 9.7 Aggregating into JSON


The aggregate functions `jsonb_agg`, `jsonb_object_agg`, and similar build JSON from rows:


```
SELECT user_id, jsonb_agg(jsonb_build_object('id', id, 'event_type', event_type, 'occurred_at', occurred_at)) AS events
FROM events
GROUP BY user_id;
```


For each user, build a JSON array of their events. Useful for API endpoints that return nested structures.


`jsonb_object_agg` builds objects:


```
SELECT user_id, jsonb_object_agg(event_type, count) AS counts_by_type
FROM (
    SELECT user_id, event_type, COUNT(*) AS count
    FROM events
    GROUP BY user_id, event_type
) t
GROUP BY user_id;
```


For each user, a JSON object mapping event_type to count.


These aggregates are extremely useful for "shape the result like JSON" patterns. The alternative (returning rows and shaping in application code) is more flexible but less efficient when the shaping logic can be expressed in SQL.


## 9.8 Unpacking JSON: jsonb_array_elements, jsonb_each, jsonb_to_record


To go the other direction, from JSON to rows:


`jsonb_array_elements(jsonb)` returns one row per element of a JSON array:


```
SELECT id, elem
FROM events,
LATERAL jsonb_array_elements(payload -> 'items') AS elem
WHERE event_type = 'order';
```


For each order event, unnest the `items` array into one row per item.


`jsonb_each(jsonb)` returns one row per key-value pair of a JSON object:


```
SELECT id, key, value
FROM events,
LATERAL jsonb_each(payload) AS kv;
```


`jsonb_to_record` and `jsonb_to_recordset` convert JSON objects to typed rows:


```
SELECT id, item.product_id, item.quantity, item.price_cents
FROM events,
LATERAL jsonb_to_recordset(payload -> 'items') AS item(product_id INT, quantity INT, price_cents INT)
WHERE event_type = 'order';
```


The trailing column-type spec tells the engine how to interpret each JSON field. This is powerful for "shred a JSON column into proper columns at query time" patterns.


## 9.9 Updating JSONB: jsonb_set, ||, -


To update a JSONB value, use functions or operators:


`jsonb_set(target, path, value, create_missing)` replaces or sets a value at a path:


```
UPDATE events
SET payload = jsonb_set(payload, '{page}', '"/checkout"'::jsonb)
WHERE id = 1;
```


`||` merges two JSONB objects, with the right side overwriting matching keys:


```
UPDATE events
SET payload = payload || '{"reviewed": true, "reviewer": "admin"}'::jsonb
WHERE id = 1;
```


`-` removes a key:


```
UPDATE events
SET payload = payload - 'temporary_field'
WHERE event_type = 'page_view';
```


`#-` removes a value at a path:


```
UPDATE events
SET payload = payload #- '{user, password}'
WHERE payload #> '{user, password}' IS NOT NULL;
```


These are atomic at the column level: an UPDATE rewrites the whole JSONB value. There is no "update just one key" optimization at the heap level — a JSONB UPDATE always rewrites the whole JSONB value in the row. For very large JSONB values stored out-of-line via TOAST, the engine does sometimes reuse unchanged chunks, but the general rule for application code is: a JSONB UPDATE = a full JSONB rewrite.


## 9.10 The MERGE / upsert family


Upsert is "insert if not present, update if present." It is one of the most common operations in application code, and SQL standardized it as `MERGE` in SQL:2003. The dialects diverge.


### Postgres: ON CONFLICT


Postgres uses `INSERT ... ON CONFLICT`:


```
INSERT INTO users (id, email, last_seen_at)
VALUES (1, 'naomi@example.com', now())
ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    last_seen_at = EXCLUDED.last_seen_at;
```


The `ON CONFLICT (column_list)` names a unique constraint or unique index that, if violated by the insert, triggers the UPDATE clause instead. `EXCLUDED` refers to the row that would have been inserted; you can pick which columns to update.


`ON CONFLICT (id) DO NOTHING` is the "insert-if-absent, otherwise silently skip" variant:


```
INSERT INTO users (id, email) VALUES (1, 'naomi@example.com')
ON CONFLICT (id) DO NOTHING;
```


Useful for idempotent imports.


### MySQL: ON DUPLICATE KEY UPDATE


MySQL has its own syntax:


```
INSERT INTO users (id, email, last_seen_at)
VALUES (1, 'naomi@example.com', NOW())
ON DUPLICATE KEY UPDATE
    email = VALUES(email),
    last_seen_at = VALUES(last_seen_at);
```


The conflict is detected on any UNIQUE constraint (no column specification). `VALUES(col)` was the legacy way to reference the would-be-inserted values; it has been deprecated since MySQL 8.0.20 (April 2020) in favor of the row-alias form, which gives the incoming row an alias you can name directly:


```
INSERT INTO users (id, email, last_seen_at)
VALUES (1, 'naomi@example.com', NOW()) AS new
ON DUPLICATE KEY UPDATE
    email = new.email,
    last_seen_at = new.last_seen_at;
```


The row alias (`AS new` here — the name is yours to choose) replaces `VALUES(col)`. On MySQL 8.0.20 and later, prefer the row alias; on older MySQL, you have no choice but `VALUES(col)`.


### Standard MERGE


The SQL standard `MERGE`:


```
MERGE INTO users AS target
USING (VALUES (1, 'naomi@example.com', now())) AS source(id, email, last_seen_at)
ON target.id = source.id
WHEN MATCHED THEN UPDATE SET email = source.email, last_seen_at = source.last_seen_at
WHEN NOT MATCHED THEN INSERT (id, email, last_seen_at) VALUES (source.id, source.email, source.last_seen_at);
```


Postgres added MERGE in 15 (Oct 2022), but the initial implementation was incomplete in two ways that matter for upsert workflows: there was no `RETURNING` clause (so you could not get back the row that was inserted or updated, which is half the value of upsert in application code), and there was no `WHEN NOT MATCHED BY SOURCE` branch (the inverse direction, useful for delete-during-merge). `RETURNING` for MERGE arrived in Postgres 17 (Sept 2024). The practical effect: for application-code upsert in Postgres, `INSERT ... ON CONFLICT` remains the better choice on Postgres 15 and 16, and is still the more concise choice even on 17+. Reserve MERGE for the cases where you genuinely need the multi-branch logic — bulk reconciliation jobs that insert, update, and delete in a single pass.


DuckDB, BigQuery, Snowflake, and SQL Server all support MERGE with the full standard surface. SQLite supports `INSERT ... ON CONFLICT` but not MERGE.


The 2026 portable choice: use the engine's native upsert syntax for application code (`ON CONFLICT` for Postgres / DuckDB / SQLite, `ON DUPLICATE KEY UPDATE` for MySQL, `MERGE` for BigQuery / Snowflake / SQL Server). MERGE is the most expressive but the syntactic verbosity makes it heavy for simple upserts.


### Batch upsert: VALUES with ON CONFLICT


The Postgres pattern for batched upserts:


```
INSERT INTO products (id, name, price_cents)
VALUES
    (1, 'Reef Field Guide', 4500),
    (2, 'Coral Photo Atlas', 7200),
    (3, 'Marine Biology Textbook', 9999)
ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name,
    price_cents = EXCLUDED.price_cents;
```


One round-trip, batched insert-or-update of all three rows. This is the right pattern for sync jobs that bring an external dataset into the database.


## 9.11 When to use JSON, when to normalize


The single most consequential schema decision in many production systems is "should this be a JSONB column or a separate table?" The rule I use:


**Use JSONB when:**


- The shape varies across rows in genuinely heterogeneous ways (event payloads, settings, plugin configs).
- The data is queried by the application as a whole, rarely by individual fields.
- You expect the schema to evolve rapidly and you do not want migrations for every new field.
- The data is "configuration-like": small, infrequently changed, accessed alongside the row.


**Normalize into separate tables when:**


- The data has a stable shape across rows (every order has the same fields).
- You query individual fields in WHERE / JOIN / aggregate.
- You need referential integrity (foreign keys).
- The data is "transactional": growing, frequently updated, central to the application.


The mistake to avoid: starting with JSONB "for flexibility" and ending up with a JSONB column that is queried by ten different paths, each with its own expression index, each migration painful. At that point, the schemaless flexibility has cost you more than it saved. Refactor into normalized tables.


The opposite mistake: normalizing too aggressively when the data is genuinely heterogeneous. A `event_properties` table with `(event_id, key, value)` rows works but is awkward to query and slow to write at scale. JSONB is often the right answer.


The intermediate pattern: store the canonical fields in normalized columns and use JSONB for the variable extras. The `events` table from §9.2 is the canonical example.


## 9.12 Binding Workflow #4: JSONB queries on real-world documents


Suppose the events table from §9.2 has a million rows. The product team asks: "for users who placed an order in January 2026 with a discount code, what was the total revenue per discount code?"


```
-- Step 1: index for the @> queries
CREATE INDEX events_payload_gin ON events USING GIN (payload);
-- And a B-tree index on (event_type, occurred_at) for the date filter
CREATE INDEX events_type_time ON events (event_type, occurred_at);

-- Step 2: the query
SELECT
    payload ->> 'discount_code' AS discount_code,
    COUNT(*) AS order_count,
    SUM((payload ->> 'total_cents')::bigint) / 100.0 AS total_dollars
FROM events
WHERE event_type = 'purchase'
  AND occurred_at >= '2026-01-01' AND occurred_at &#x3C; '2026-02-01'
  AND payload ? 'discount_code'
GROUP BY payload ->> 'discount_code'
ORDER BY total_dollars DESC;
```


Read it: filter by event_type and time (cheap, B-tree index). Filter to events with a `discount_code` key (using `?`, GIN-indexable but the prior filter already narrows enough). Group by discount code (extracted via `->>`). Sum the total_cents (cast from JSON string to bigint).


`EXPLAIN ANALYZE` shows the GIN index used for the `?` predicate, the B-tree used for the time predicate, and a HashAggregate for the GROUP BY. The query completes in tens of milliseconds on a million-row table.


The pattern: filter with relational columns first (cheap, well-indexed), then drill into JSONB with extracted columns. The combination of relational and JSON queries is the strength of the schemaless-inside-schemafull design.


## 9.13 Five Dialects sidebar: JSON across engines


**PostgreSQL**: `JSONB`, operators `-> ->> #> #>> @> ? ?| ?&#x26;`, functions `jsonb_set`, `jsonb_build_object`, `jsonb_agg`, `jsonb_array_elements`, etc. JSON path queries via `jsonb_path_query`. GIN indexing.


**DuckDB**: `JSON` type. Operators similar to Postgres. Functions named differently in some cases (`json_extract`, `json_array_length`). No GIN; uses different indexing strategy under the columnar engine.


**SQLite**: `JSONB` type since 3.45 (2024). Functions `json_extract`, `json_object`, `json_array`, `json_each`. No native indexing on JSON contents; use expression indexes.


**BigQuery**: `JSON` type. Functions `JSON_VALUE`, `JSON_QUERY`, `JSON_EXTRACT_ARRAY`. Path syntax with `$`. No `@>` operator; use `JSON_VALUE(payload, '$.key') = ...`.


**Snowflake**: `VARIANT` type (semi-structured). Dot-notation access: `payload:page::string`. Functions `OBJECT_AGG`, `FLATTEN`. Very different surface from Postgres but expressive.


The portable subset is small: extracting a value as text (`->>` in Postgres, `JSON_VALUE` in BigQuery, `:field::string` in Snowflake). For cross-dialect JSON code, use a compatibility layer like `pgloader` or write each dialect's query separately.


### Common Misconception


A common misconception is that JSON in SQL is "the worst of both worlds": neither the rigor of relational nor the flexibility of a document store. This view is dated. In 2026, JSON in Postgres is genuinely a first-class citizen: GIN-indexed, queryable with full SQL semantics, joinable with relational columns, atomic in transactions. The performance gap with dedicated document stores (MongoDB, Couchbase) has narrowed substantially. For applications that already have a relational database and need to add some schemaless data, "use Postgres' JSONB" is almost always the right answer; reaching for a separate document store introduces operational complexity (two databases to back up, two consistency models, two query languages) that rarely pays off.


The opposite misconception: "JSONB lets me skip schema design." This is a trap. JSONB makes schema changes cheap, but it does not make schemas unnecessary. The data inside the JSONB still has a shape; that shape is encoded in application code and in the queries you write. Without explicit documentation, the implicit shape drifts; new developers write code that disagrees with old code; production bugs result. Treat JSONB as a controlled-flexibility mechanism, not a "no schema" license.


## 9.X Exercises


### Concept Check


**Q1.** What is the difference between `json` and `jsonb` in Postgres? When should you choose each?


Hint
Text vs binary, indexable vs not.


**Answer:** `json` stores the JSON as text, preserving whitespace, key order, and duplicate keys. It is not indexable for content queries. `jsonb` parses JSON into a binary representation, normalizes it (no duplicates, no whitespace), and supports GIN indexing for content queries. Choose `jsonb` for almost all production use cases. Choose `json` only when you need exact text preservation (e.g., for cryptographic verification or audit trails) and never query the contents.


**Q2.** What do `->` and `->>` do, and when do you use each?


Hint
Both extract a value at a key. -> returns JSONB; ->> returns text.


**Answer:** Both extract the value at a key. `->` returns the value as JSONB (suitable for further JSON operations). `->>` returns the value as text (suitable for string comparisons, display, or further casting). Use `->` when you want to keep navigating into JSON structure: `payload -> 'user' -> 'address' ->> 'city'`. Use `->>` at the end when you need a scalar value out of JSON.


**Q3.** What does the `@>` operator test, and what is its main advantage?


Hint
Containment; GIN-indexable.


**Answer:** `@>` tests whether the left side contains the right side semantically. `payload @> '{"page": "/home"}'` returns true if the payload has a "page" key with value "/home", regardless of other keys. Its main advantage is GIN-indexability: a GIN index on a JSONB column accelerates `@>` queries to milliseconds even on tables with millions of rows. This makes JSONB practical for filtering at scale.


**Q4.** Compare the upsert syntax of Postgres (`ON CONFLICT`) and MySQL (`ON DUPLICATE KEY UPDATE`). Name one practical difference beyond syntax.


Hint
Conflict target specification.


**Answer:** Postgres' `ON CONFLICT` requires you to name the conflict target (a column or constraint): `ON CONFLICT (id) DO UPDATE`. This makes the conflict semantics explicit and unambiguous. MySQL's `ON DUPLICATE KEY UPDATE` does not name a target; the conflict is detected against any UNIQUE constraint, which can be ambiguous when a row would violate multiple unique constraints. The practical difference: Postgres' form fails fast and clearly if you specify the wrong target, while MySQL's form may surprise you by triggering an UPDATE you did not anticipate. For multi-unique-constraint tables, Postgres' explicit target is safer.


**Q5.** When should you reach for JSONB versus normalizing into separate tables?


Hint
Stable vs varying shape, queried-by-field vs queried-as-whole.


**Answer:** Use JSONB when the data shape varies genuinely across rows, the application accesses the value as a whole, the schema evolves rapidly, and the data is configuration-like rather than transactional. Normalize into separate tables when the data shape is stable, you query by individual fields, you need referential integrity, or the data is central and transactional. A common intermediate pattern is to normalize the canonical fields and store the variable extras in JSONB; the `events` table with relational `(id, user_id, event_type, occurred_at)` and JSONB `payload` is the canonical example.


### Application Problems


**Q1.** Against the events schema in §9.2, write queries that answer: (a) all events with payload containing `{"page": "/checkout"}`; (b) all events whose payload has a `discount_code` key with any value; (c) the average `duration_ms` across all page_view events; (d) events with at least 3 items in the `items` array.


**Sub-question (AI collaboration):** For (c), what type-coercion gotcha will an LLM commonly miss?


Hint
Use @>, ?, ->> with cast, jsonb_array_length.


**Answer:**


(a)


```
SELECT * FROM events WHERE payload @> '{"page": "/checkout"}';
```


(b)


```
SELECT * FROM events WHERE payload ? 'discount_code';
```


(c)


```
SELECT AVG((payload ->> 'duration_ms')::int) AS avg_duration_ms
FROM events
WHERE event_type = 'page_view'
  AND payload ? 'duration_ms';
```


(d)


```
SELECT * FROM events
WHERE jsonb_array_length(payload -> 'items') >= 3;
```


AI-collaboration sub-question. For (c), the LLM commonly forgets the type cast. `AVG(payload ->> 'duration_ms')` would fail with a type error in strict modes or coerce to text-based averaging in loose modes; the explicit `::int` (or `::numeric`) is required. The LLM may also forget the `payload ? 'duration_ms'` guard, causing NULL results from missing-key extractions to be included in the average. Both are common bugs in AI-generated JSONB queries.


**Q2.** Write a query that, for each user, produces a JSON object mapping each event_type to the count of events of that type. Use `jsonb_object_agg`.


Hint
Nested aggregation: group by (user, event_type), then aggregate to object per user.


**Answer:**


```
SELECT user_id,
       jsonb_object_agg(event_type, event_count) AS counts_by_type
FROM (
    SELECT user_id, event_type, COUNT(*) AS event_count
    FROM events
    GROUP BY user_id, event_type
) t
GROUP BY user_id;
```


The inner GROUP BY computes counts per (user, event_type). The outer `jsonb_object_agg` aggregates the per-type counts into a JSON object per user.


**Q3.** A `users` table has a `preferences JSONB` column storing user preferences like `{"theme": "dark", "newsletter": true, "language": "en"}`. Write an upsert that creates a user if absent or updates their preferences if present, merging the new preferences with existing ones (rather than overwriting wholesale).


Hint
INSERT ... ON CONFLICT DO UPDATE SET preferences = preferences || EXCLUDED.preferences.


**Answer:**


```
INSERT INTO users (id, email, preferences)
VALUES (1, 'naomi@example.com', '{"theme": "dark"}'::jsonb)
ON CONFLICT (id) DO UPDATE SET
    preferences = users.preferences || EXCLUDED.preferences;
```


The `users.preferences || EXCLUDED.preferences` merges the existing preferences with the new ones, with new keys winning where both have the same key. The `users.` qualifier on the left is required to refer to the row being updated (as opposed to the row from EXCLUDED). For deeper merges (nested objects), use `jsonb_set` or write a helper function.


**Q4.** A `posts` table has a `tags JSONB` column storing an array of tag strings. Write a query that returns the top 10 most-used tags by count, treating tags case-insensitively.


Hint
jsonb_array_elements_text + lower + GROUP BY.


**Answer:**


```
SELECT lower(tag) AS tag, COUNT(*) AS usage_count
FROM posts,
LATERAL jsonb_array_elements_text(tags) AS tag
GROUP BY lower(tag)
ORDER BY usage_count DESC
LIMIT 10;
```


`jsonb_array_elements_text` unnests a JSON array into one text row per element. The implicit LATERAL (Postgres allows the comma-with-set-function form) lets each post contribute one row per tag. The outer `lower` and GROUP BY case-folds and counts.


### Think Deeper


**Q1.** The chapter argues that JSON in SQL has become "first-class" in 2026. Construct the strongest counter-argument: where does JSON in Postgres fall short compared to a dedicated document store like MongoDB?


**Discussion:** Several real shortcomings. First, sharding: Postgres scales by reading replication and partitioning, but native cross-shard sharding is not as mature as MongoDB's sharded clusters; for genuinely document-database-scale workloads (billions of documents, geographic distribution), MongoDB's operational model is more refined. Second, ad-hoc indexing: MongoDB allows declaring indexes on arbitrary JSON paths dynamically; Postgres' expression indexes are more rigid. Third, query expressiveness for arrays of objects: MongoDB's array operators (`$elemMatch`, `$all`, dot-notation through arrays) are smoother than Postgres' JSON path expressions for some queries. Fourth, schema validation: MongoDB has JSON Schema validation built in; Postgres requires CHECK constraints with `jsonb_path_exists` for similar effect. The counter-points: most applications do not actually need any of these MongoDB advantages, and the cost of operating two databases is significant. The 2026 default for "I have a relational app and want some schemaless data" is Postgres' JSONB; the case for MongoDB is now narrower than it once was.


**Q2.** Many teams adopt a "store everything in JSONB" approach early and regret it later. Speculate on the path from "JSONB makes everything easy" to "we are migrating off JSONB." What are the typical signs that a JSONB column should be normalized?


**Discussion:** The path: start with JSONB for an evolving feature. Add one query that filters by a JSON path. Add an expression index. Add another query, another path, another index. After a year, the JSONB column has six expression indexes, and queries against it are 80% of the time the application spends in the database. A new developer cannot tell, from the schema, what fields exist; they must read application code. Refactors take three days because every change to the implicit shape touches a dozen call sites. The pain point: the JSONB column has become a de facto schema, but without the tools (foreign keys, NOT NULL constraints, type checks) that a real schema provides. The signs that it is time to normalize: (1) more than three or four expression indexes on the column; (2) queries that filter by JSONB content in production; (3) developers writing utility functions to extract specific fields with type coercion; (4) the JSON structure is documented separately (in code comments or wiki pages). When you see these signs, schedule a migration. The migration is painful but the long-term win is large.


**Q3.** The chapter discusses upsert with three syntaxes: Postgres' `ON CONFLICT`, MySQL's `ON DUPLICATE KEY UPDATE`, and standard `MERGE`. Why does the SQL community not converge on one of them? What does this tell you about standardization?


**Discussion:** Postgres' `ON CONFLICT` is concise and explicit; MySQL's `ON DUPLICATE KEY UPDATE` is concise but ambiguous; standard `MERGE` is explicit but verbose. Postgres adopted `ON CONFLICT` in 9.5 (2015) because the standard `MERGE` was deemed too complex for the common case; MySQL's `ON DUPLICATE KEY UPDATE` predates the standard by years. Convergence is rare in SQL because (a) each major engine has decades of installed code that depends on its existing syntax; (b) breaking changes are not on the table; (c) the standard MERGE is more general but not better for the common case. The lesson is that SQL standardization is asymptotic: the core (SELECT/JOIN/GROUP BY/CTE) is highly standardized; the edges (UPSERT, JSON, vectors) are dialect-specific. Practitioners learn to operate in this fragmented landscape, and tools like SQLGlot exist to translate between dialects. Standardization is less important than the existence of a clear, well-documented dialect; the SQL community has accepted that one-language convergence is not the goal.


## Chapter Summary


JSONB is Postgres' binary JSON type, indexable via GIN, supporting the operator set `-> ->> #> #>> @> ? ?| ?&#x26;` for navigation and predicates. The `@>` containment operator is the most powerful for filtering at scale because it is GIN-indexable. Expression indexes on specific extracted paths are more efficient for specific frequent queries.


The schemaless-inside-schemafull pattern uses relational columns for stable fields and a JSONB column for variable extras. This pattern is the canonical reason to choose Postgres for new projects in 2026 over a separate document store: you get one database for both kinds of data, with full SQL queries, full transactional semantics, and good performance.


Upsert syntax diverges across dialects. Postgres' `ON CONFLICT (target) DO UPDATE SET col = EXCLUDED.col` is the conventional choice. MySQL uses `ON DUPLICATE KEY UPDATE`. Standard `MERGE` is supported by Postgres 15+, DuckDB, BigQuery, Snowflake. For application code, prefer the engine's native syntax; for cross-engine portability, use a tool like SQLGlot.


The decision rule for JSONB vs normalized tables: JSONB when shape varies and the data is accessed as a whole; normalize when shape is stable and you query by individual fields. The intermediate pattern (relational columns + JSONB extras) is the most common in practice.


Binding Workflow #4 ran a JSONB-backed analytics query on a million-row events table: filter relationally first (event_type, time), then drill into JSON with extracted paths and GIN-indexable predicates. The combination is what makes JSONB practical at scale.


Chapter 10 closes Part III with full-text search and vector similarity: how Postgres' tsvector and pgvector replace dedicated search and vector stores for many use cases, and how the modern SQL surface integrates AI-era retrieval into the same database that holds your application data.

© Socratopia — socratopia.app← PreviousWindow Functions — The Most Under-Leveraged FeatureNext →Full-Text Search and Vectors•*Binding Workflow #4 ran that JSONB analytics query on a million-row events table: filter relationally first, then drill into JSON with GIN-indexable predicates. Want to walk through why that ordering is what makes JSONB practical at scale?

Download FreeSocratopia · No reading required · No language barrier