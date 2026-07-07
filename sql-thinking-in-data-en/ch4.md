# Chapter 4: SELECT, FROM, WHERE — The Core Loop


Open a SQL session and the first useful thing you can do is ask a question of a table. The shape of that question is, by overwhelming statistical convention, four clauses:


```
SELECT some_columns
FROM some_table
WHERE some_predicate
ORDER BY some_column;
```


Variants and elaborations exist (you can add JOIN, GROUP BY, HAVING, LIMIT, OFFSET), but this four-clause shape is the spine. Ninety percent of the queries you will write in your career are SELECT-FROM-WHERE plus joins or aggregation. The other ten percent are this shape with a twist. If you internalize the four-clause spine, the rest is decoration.


This chapter is the foundational tour of that spine. We will write the spine carefully, treat each clause as a precise relational-algebra operation, and then build up to a Binding Workflow that runs end to end with `EXPLAIN ANALYZE`. By the end you will be able to look at any SELECT-FROM-WHERE query and read it in your head as a sequence of operations on sets.


## 4.1 SELECT: projection, in algebra terms


The `SELECT` clause is *projection* (π in the relational algebra). It takes a relation and returns a relation that has only the named columns. In set-algebraic terms, if `R` has attributes `{a, b, c, d}` and you write `SELECT a, c FROM R`, you get a new relation with attributes `{a, c}`, containing every tuple from `R` with the `b` and `d` values discarded.


This is the simplest example:


```
SELECT email FROM users;
```


The output is a one-column relation containing the email of every user.


You can project multiple columns, in any order:


```
SELECT email, id, created_at FROM users;
SELECT id, email FROM users;
```


The column order in the output matches the order in the SELECT list, not the order in the original table. This makes the SELECT list a place where you control the *shape* of the result.


### Expressions in SELECT


The columns in SELECT do not have to be plain column references. They can be expressions:


```
SELECT email, length(email) AS email_length FROM users;
SELECT id, amount_cents, amount_cents / 100.0 AS amount_dollars FROM orders;
SELECT id, created_at, EXTRACT(year FROM created_at) AS year_created FROM users;
```


The `AS` clause names the output column. Without it, the engine assigns a default name (often the function name or a synthetic identifier). The convention: name every computed column with `AS`. It makes the query readable and stable across engine versions, which sometimes differ in default naming.


Postgres allows `AS` to be omitted in the FROM list (column aliases) and elsewhere; we keep `AS` explicit throughout this book for clarity. In the SELECT list, the syntax `column expression alias` (no `AS`) is legal in Postgres but ambiguous in some engines, so always write `AS`.


### SELECT *


`SELECT *` returns every column. Convenient for exploration in a psql session; harmful in production code, for three reasons.


First, the column list is unstable. If someone adds a column to the table next week, your query returns one more column than before. If your application code expects a specific shape, the change breaks downstream.


Second, the row width is bigger than necessary. Pulling columns you do not need wastes network bandwidth and client memory.


Third, the query plan may be worse. The optimizer can sometimes avoid touching a table at all if all the columns it needs come from indexes (an "index-only scan"). If you `SELECT *`, the engine must visit every row's actual storage, which is more expensive.


The discipline: every SELECT in production code names its columns explicitly. `SELECT *` is for psql sessions and CTE intermediates where you genuinely want every column to flow through.


### DISTINCT and ALL


By default, SELECT returns every matching row, even duplicates. `SELECT DISTINCT` removes duplicates:


```
SELECT DISTINCT country FROM users;
```


This returns the set of distinct country values, one per row. `SELECT ALL` (rarely used) is explicit-default behavior: keep duplicates.


`DISTINCT` is a set operation; it requires a sort or a hash. On a column with high cardinality and many rows, it is expensive. If you find yourself reaching for `DISTINCT` to fix duplicate rows that surprise you, stop and ask why the duplicates exist. Often the join shape is wrong (a one-to-many join is producing repeats), and the right fix is to fix the join, not to mask the problem with `DISTINCT`.


`DISTINCT ON` is a Postgres-specific extension that returns the first row of each group as ordered by an ORDER BY. We will see it in §4.5 below.


## 4.2 FROM: the source relation


The `FROM` clause names the relation you are querying. In its simplest form, a single table:


```
SELECT id, email FROM users;
```


`FROM` accepts several kinds of operand:


- A base table: `FROM users`
- A view: `FROM active_users`
- A subquery: `FROM (SELECT ... ) AS subname`
- A function returning a set: `FROM generate_series(1, 10) AS g(n)`
- A CTE referenced from a WITH clause: `WITH x AS (...) SELECT * FROM x`
- A join of any of the above: `FROM users u JOIN orders o ON o.user_id = u.id`


The `FROM` clause produces a single relation, which the rest of the query then filters, projects, and aggregates. The single-relation framing matters: even a complex multi-table join produces one logical relation that flows into WHERE, GROUP BY, and SELECT.


Aliases in FROM let you give a short name to a long table or subquery:


```
SELECT u.email, o.placed_at
FROM users u
JOIN orders o ON o.user_id = u.id;
```


`u` and `o` are aliases that you reference throughout the query. Aliases are mandatory when you use the same table twice (a self-join) and conventional when you have multiple tables in a join. They also disambiguate columns that have the same name in multiple tables: `u.id` and `o.id` are distinct, while bare `id` would be ambiguous.


## 4.3 WHERE: selection, in algebra terms


The `WHERE` clause is *selection* (σ). It takes the source relation and returns the subset of tuples satisfying a predicate.


```
SELECT email FROM users WHERE country = 'US';
```


The engine evaluates the predicate `country = 'US'` against every row in `users` and keeps the rows where the predicate is true. Rows where the predicate is false or NULL are dropped.


Predicates compose:


```
SELECT email FROM users
WHERE country = 'US'
  AND created_at >= '2026-01-01'
  AND (status = 'active' OR status = 'pending');
```


The boolean operators `AND`, `OR`, `NOT` follow the three-valued logic we established in Chapter 2. Pay attention to NULLs: predicates involving columns that can be NULL need explicit handling (`IS NULL`, `IS DISTINCT FROM`, `COALESCE`).


### Predicate forms


The most common predicates:


- Equality: `column = value`, `column = other_column`
- Inequality: `column &#x3C;> value`, `column != value`
- Range: `column BETWEEN a AND b` (inclusive)
- Set membership: `column IN (a, b, c)`, `column IN (SELECT ...)`
- Pattern matching: `column LIKE 'prefix%'`, `column ILIKE 'case-insensitive%'` (Postgres)
- NULL check: `column IS NULL`, `column IS NOT NULL`
- Existence: `EXISTS (SELECT 1 FROM ... WHERE ...)`
- Negation: `NOT predicate`


`IN` with a parenthesized list is equivalent to a chain of `OR` equalities; the engine treats them identically. `IN` with a subquery is more flexible:


```
SELECT email FROM users WHERE id IN (SELECT user_id FROM orders);
```


This returns users who have at least one order. We will see how to write this with `EXISTS` (which is often clearer and sometimes faster) in §4.6.


### Predicate ordering and short-circuiting


Within a WHERE clause, you can list predicates in any order. The optimizer decides the order of evaluation based on cost estimates: cheap filters first, expensive function calls last, index-friendly predicates surfaced into index conditions where possible. There is *no* guaranteed short-circuit evaluation in standard SQL — the SQL specification leaves evaluation order to the engine — so even if you write `WHERE a = 1 AND expensive_function(b) = 2`, the engine is free to evaluate `expensive_function` first if it thinks that will be more selective.


In practice on modern Postgres (12+), the optimizer is good at this. Cost estimates drive it to evaluate `a = 1` first when `a` is indexed or has a selective constant predicate, and to defer `expensive_function(b)` until after the cheap filter has narrowed the row set. You almost never need to fight the optimizer here. If you suspect it is wrong, run `EXPLAIN ANALYZE` and look at where the filter time accumulates.


Two patterns that *used* to be common — wrapping the cheap predicate in a subquery to "hide" it from the optimizer, or rewriting as `WHERE CASE WHEN a = 1 THEN expensive_function(b) = 2 END` — are no longer recommended. Modern Postgres inlines simple subqueries and reorders predicates inside CASE expressions; both rewrites are now subject to the same optimizer pass, so neither gives you a portable guarantee. The standard *also* does not promise CASE is short-circuit: the SQL spec permits an engine to evaluate every WHEN branch eagerly, and aggregate functions inside CASE WHEN are not guaranteed to be skipped. If you genuinely need an expression to be evaluated only on a subset of rows — for example, to call a function that errors on certain inputs — the discipline is to put a strict guard inside the function itself, or to run the function in a deliberate two-step pipeline (compute the cheap-filtered set first, then operate on it in a second statement). Don't rely on syntactic gymnastics to enforce evaluation order.


The honest summary: in almost every real query, listing your predicates in WHERE in any sensible order and letting the optimizer do its job will produce the plan you wanted. The cases where you need to fight it are rare; when they happen, `EXPLAIN ANALYZE` will tell you what to do.


## 4.4 ORDER BY: making the result ordered


A relation has no inherent order. SQL relaxes this for query results: if you write `ORDER BY column`, the result rows come back in that order. Without ORDER BY, the result order is *unspecified* and may vary from run to run, especially under parallel execution.


```
SELECT email, created_at FROM users ORDER BY created_at DESC;
SELECT email, created_at FROM users ORDER BY created_at DESC, email ASC;
```


The first orders by `created_at` descending (most recent first). The second orders primarily by `created_at` descending, with ties broken by `email` ascending.


You can order by:


- A column name: `ORDER BY created_at`
- A column position: `ORDER BY 2` (the second column in SELECT; legal but considered poor style)
- An expression: `ORDER BY LENGTH(email)`
- An alias: `ORDER BY email_length` (where `email_length` is defined in SELECT)


`ASC` is the default; `DESC` reverses. `NULLS FIRST` and `NULLS LAST` control where NULL values sort:


```
SELECT * FROM orders ORDER BY shipped_at DESC NULLS LAST;
```


Without `NULLS LAST`, Postgres defaults to NULLs last for DESC and NULLs first for ASC; other engines vary, so make it explicit if you care.


### ORDER BY and performance


ORDER BY can be expensive. If the column being ordered has an index in the right direction, the engine can use the index to read rows in order (an "index scan"); otherwise, the engine sorts the result, which can spill to disk for large results.


`LIMIT` combined with `ORDER BY` lets the engine stop early once it has the top-N rows; this is the "top-K" pattern, and it is one of the cases where index-supported ordering dramatically outperforms full sort.


```
SELECT email FROM users ORDER BY created_at DESC LIMIT 10;
```


With an index on `created_at`, this query is constant-time regardless of table size. Without, it sorts the full table to find the top ten, which is linear in table size. Indexes for top-N queries are one of the cheapest performance wins.


## 4.5 LIMIT, OFFSET, and the pagination patterns


`LIMIT n` returns the first n rows of the result. `OFFSET m` skips the first m rows. Together, they implement pagination:


```
SELECT email FROM users ORDER BY id LIMIT 20 OFFSET 0;   -- page 1
SELECT email FROM users ORDER BY id LIMIT 20 OFFSET 20;  -- page 2
SELECT email FROM users ORDER BY id LIMIT 20 OFFSET 40;  -- page 3
```


This is *offset pagination*, and it is the dominant pagination pattern in CRUD applications. Easy to implement, well-supported, predictable behavior.


Offset pagination has two problems. First, performance degrades linearly with offset: to return page 100, the engine reads rows 1 through 2000 and discards the first 1980. On a million-row table, deep pagination is expensive. Second, results can shift between pages: if a new row is inserted between page 1 and page 2 requests, a user can see the same row twice (the inserted row pushed the previously-last-on-page-1 row to the start of page 2), or miss a row.


*Keyset pagination* (also called cursor pagination) fixes both problems:


```
-- Page 1
SELECT id, email FROM users ORDER BY id LIMIT 20;
-- Last id on page 1 is, say, 537.
-- Page 2
SELECT id, email FROM users WHERE id > 537 ORDER BY id LIMIT 20;
-- Last id on page 2 is, say, 1182.
-- Page 3
SELECT id, email FROM users WHERE id > 1182 ORDER BY id LIMIT 20;
```


The "cursor" is the id of the last row on the previous page. Each query is constant-time (one index lookup plus 20 reads) regardless of how deep you paginate. Inserted rows do not shift the result, because the cursor is anchored to a specific row.


The trade-off: keyset pagination requires a deterministically ordered, unique column (or composite key) to use as the cursor. For users ordered by id, this is trivial; for orders ordered by `placed_at DESC`, you need (placed_at, id) as the composite cursor to break ties. The API contract is also slightly different: instead of "give me page 5," the client says "give me the next 20 after cursor X."


In 2026 best practice, keyset pagination is the default for any sortable list with more than a few hundred items, and offset pagination is reserved for small lists or admin tools. We will revisit pagination in Chapter 22 when we discuss performance at scale.


### DISTINCT ON (Postgres)


For one common case, Postgres has a special syntax. To return the most-recent order per user, the standard SQL approach uses a window function or a correlated subquery:


```
-- Standard SQL via window function
SELECT user_id, placed_at, amount_cents
FROM (
    SELECT user_id, placed_at, amount_cents,
           ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS rn
    FROM orders
) t
WHERE rn = 1;
```


The Postgres-specific form is `DISTINCT ON`:


```
SELECT DISTINCT ON (user_id) user_id, placed_at, amount_cents
FROM orders
ORDER BY user_id, placed_at DESC;
```


`DISTINCT ON (user_id)` keeps the first row for each user_id, in the ORDER BY direction. Compact and idiomatic Postgres. The two queries return identical results; choose based on your portability needs.


## 4.6 JOINs in their simplest form


We will spend all of Chapter 5 on joins as a set-operation discipline. For now, the minimum you need:


A join combines rows from two tables based on a join condition. The most common form is the INNER JOIN:


```
SELECT u.email, o.placed_at, o.amount_cents
FROM users u
INNER JOIN orders o ON o.user_id = u.id
WHERE o.placed_at >= '2026-01-01';
```


Read it: for each user row, find every order row where `orders.user_id = users.id`; emit one result row for each (user, order) pair; filter by date.


The `INNER` keyword is optional in Postgres; `JOIN` alone defaults to INNER. We write `INNER JOIN` explicitly throughout this book to keep the semantics obvious.


If a user has no matching orders, INNER JOIN drops the user from the result. If you want users to appear even when they have no orders (with NULL in the order columns), use LEFT JOIN:


```
SELECT u.email, o.placed_at, o.amount_cents
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;
```


We will systematize INNER, LEFT, RIGHT, FULL, CROSS, semi, anti, and LATERAL joins in Chapter 5. The pattern to learn now: the join produces a single relation that the rest of the query treats uniformly.


### EXISTS vs IN vs JOIN for "users with at least one order"


Three ways to express the same set:


```
-- Using JOIN with DISTINCT
SELECT DISTINCT u.id, u.email
FROM users u
JOIN orders o ON o.user_id = u.id;

-- Using IN with subquery
SELECT id, email FROM users
WHERE id IN (SELECT user_id FROM orders);

-- Using EXISTS with correlated subquery
SELECT id, email FROM users u
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);
```


All three return the same result. The optimizer in modern Postgres treats them similarly (it knows about the EXISTS / IN / semi-join equivalence and picks the same plan for all three on standard schemas). Style preference: I prefer `EXISTS` because it expresses intent (we are testing for existence, not joining for data), and it scales cleanly to more complex predicates (`EXISTS (SELECT 1 FROM orders WHERE user_id = u.id AND placed_at > '2026-01-01' AND amount_cents > 10000)`). DISTINCT-JOIN is a common alternative; IN is fine for simple cases but does not extend as naturally to multi-column tests.


For the *opposite* question, "users with NO orders":


```
SELECT id, email FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);
```


Or via LEFT JOIN with a NULL check (the "antijoin via outer join"):


```
SELECT u.id, u.email
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;
```


Both work. `NOT EXISTS` is cleaner. Avoid `id NOT IN (SELECT user_id FROM orders)` because of NULL semantics: if the subquery contains any NULL, `NOT IN` returns NULL for every row, dropping them all. This is one of the surprising NULL traps in SQL; we covered it in Chapter 2 and you will encounter it often.


## 4.7 Binding Workflow #1: SELECT/JOIN/WHERE/ORDER with EXPLAIN ANALYZE


Let us put it all together with a realistic scenario from Naomi's Helix BioData work. Naomi is investigating which customer organizations placed the most orders in January 2026 across their pharmacology platform. The schema is small:


```
CREATE TABLE orgs (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    region TEXT NOT NULL
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    org_id INTEGER NOT NULL REFERENCES orgs(id),
    email TEXT NOT NULL UNIQUE
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    placed_at TIMESTAMPTZ NOT NULL,
    amount_cents BIGINT NOT NULL CHECK (amount_cents >= 0)
);

CREATE INDEX orders_user_id_placed_at_idx ON orders (user_id, placed_at);
CREATE INDEX orders_placed_at_idx ON orders (placed_at);
CREATE INDEX users_org_id_idx ON users (org_id);
```


Seed with realistic data:


```
INSERT INTO orgs (name, region) VALUES
    ('Acme Pharma', 'NA'),
    ('Biocon Labs', 'AP'),
    ('Polaris Research', 'EU'),
    ('Helix Internal', 'NA');

INSERT INTO users (org_id, email)
SELECT (g % 4) + 1, 'user' || g || '@example.com'
FROM generate_series(1, 10000) g;

INSERT INTO orders (user_id, placed_at, amount_cents)
SELECT
    (random() * 10000)::int + 1,
    timestamptz '2026-01-01 00:00:00' + (random() * interval '60 days'),
    (random() * 100000)::bigint
FROM generate_series(1, 200000) g;

ANALYZE;
```


The question: which orgs placed the most orders in January 2026, by count, with their total revenue?


The five-question thinking pass:


1. **Source set:** orders, joined to users for org_id, joined to orgs for name.
2. **Predicate:** `placed_at` in January 2026.
3. **Partition:** by `orgs.id, orgs.name`.
4. **Projection/aggregation:** count of orders, sum of amount.
5. **Ordering/limit:** by count descending, top 10.


The query:


```
SELECT o.id, o.name, COUNT(*) AS order_count, SUM(ord.amount_cents) AS total_cents
FROM orgs o
JOIN users u ON u.org_id = o.id
JOIN orders ord ON ord.user_id = u.id
WHERE ord.placed_at >= '2026-01-01'
  AND ord.placed_at &#x3C;  '2026-02-01'
GROUP BY o.id, o.name
ORDER BY order_count DESC
LIMIT 10;
```


Run it and you get four rows (since there are only four orgs, all show up). For the binding workflow, run `EXPLAIN ANALYZE`:


```
EXPLAIN ANALYZE
SELECT o.id, o.name, COUNT(*) AS order_count, SUM(ord.amount_cents) AS total_cents
FROM orgs o
JOIN users u ON u.org_id = o.id
JOIN orders ord ON ord.user_id = u.id
WHERE ord.placed_at >= '2026-01-01'
  AND ord.placed_at &#x3C;  '2026-02-01'
GROUP BY o.id, o.name
ORDER BY order_count DESC
LIMIT 10;
```


A representative plan:


```
Limit  (cost=14523.81..14523.83 rows=10 width=...)
  -> Sort  (cost=14523.81..14523.82 rows=4 width=...)
       Sort Key: (count(*)) DESC
       -> HashAggregate  (cost=14523.71..14523.75 rows=4 width=...)
            Group Key: o.id, o.name
            -> Hash Join  (cost=312.50..13852.30 rows=134283 width=...)
                 Hash Cond: (u.id = ord.user_id)
                 -> Hash Join  (cost=1.09..274.60 rows=10000 width=...)
                      Hash Cond: (u.org_id = o.id)
                      -> Seq Scan on users u  (cost=0.00..223.00 rows=10000 width=...)
                      -> Hash  (cost=1.04..1.04 rows=4 width=...)
                           -> Seq Scan on orgs o  (cost=0.00..1.04 rows=4 width=...)
                 -> Hash  (cost=8765.42..8765.42 rows=99999 width=...)
                      -> Bitmap Heap Scan on orders ord  (cost=2150.42..8765.42 rows=99999 width=...)
                           Recheck Cond: ((placed_at >= '2026-01-01'...) AND (placed_at &#x3C; '2026-02-01'...))
                           -> Bitmap Index Scan on orders_placed_at_idx  (cost=0.00..2125.42 rows=99999 width=0)
                                Index Cond: ((placed_at >= '2026-01-01'...) AND (placed_at &#x3C; '2026-02-01'...))
```


Read it bottom up.


1. The leaves are scans. Orders is scanned via the `orders_placed_at_idx` index (a bitmap index scan returning roughly 100,000 rows for January). Orgs and users are sequentially scanned because they are small.
2. The middle of the plan is two hash joins. First, orgs joins with users (small + medium). Second, the result joins with orders (medium + large).
3. The HashAggregate groups the joined rows by (org id, name) and computes count and sum.
4. A Sort orders by count descending, and Limit takes the top 10.


The plan tells you what the engine did and roughly how fast. The `(actual time=...)` annotations that appear with `ANALYZE` tell you what really happened. For this query, on the seeded data, total execution time is around 50 milliseconds on a 2024-vintage laptop. The bottleneck is the orders scan; 100,000 row reads in 50 ms is healthy.


What would *make* this query slow? If the index on `placed_at` were missing, the engine would sequentially scan all 200,000 orders. If the users table had a million rows, the join order might change to scan orders first and probe users. If we had no statistics (the table just loaded, no ANALYZE), the optimizer would guess and the plan might be wrong. The discipline of running `EXPLAIN ANALYZE` after writing a query is the discipline of checking that your assumption about the plan matches the engine's choice.


We will treat plan reading systematically in Chapters 12 and 22. For this chapter, the takeaway: write the query, run `EXPLAIN ANALYZE`, read the plan from the bottom up, and confirm that the engine is using the indexes you expected. If it is not, you have a question to answer.


### Common Misconception


A common misconception is that the SELECT clause determines which columns the engine reads from disk. The beginner intuition is "I asked for `email`, so the engine pulls `email` off the page and ignores the rest." That is wrong, and the wrongness matters because it obscures one of the most important performance patterns in Postgres: the Index Only Scan.


The engine does not read columns. It reads *pages*, either from the heap (the table file) or from an index. A heap page contains the entire row — every column, NULL bitmap, and TOAST pointers — packed together. When the executor decides to fetch row 42 from the heap, it pays the cost of reading the whole row regardless of how many columns SELECT mentions. The SELECT list controls projection (what comes back to the client), not what hits the disk. Projection is the last step in the pipeline, applied after the row has already been materialized.


The exception is what makes this worth knowing. If an index *covers* the query — meaning every column referenced in WHERE, JOIN, ORDER BY, and SELECT is present in the index itself — Postgres can perform an Index Only Scan. It reads the index pages, never touches the heap, and projects the columns directly from the index entry. For a table with thirty wide columns where you only need two, a covering index can be ten times faster than a heap scan, not because SELECT got smarter but because the read pattern changed.


This is also why `SELECT *` and `SELECT email` are sometimes equally fast (heap scan, same pages either way) and sometimes drastically different (one allows Index Only Scan, the other forces a heap fetch). The SELECT list is a hint to the planner about what columns the index needs to cover; it is not an instruction to the storage layer.


The mental model: SELECT is projection, applied late. The storage layer reads whatever the chosen access path gives it. Indexes can change the access path. SELECT cannot.


## 4.X Exercises


### Concept Check


**Q1.** Name the seven logical clauses of a SELECT statement in their *logical execution order*. For each, explain in one sentence what relational-algebra operation it performs.


Hint
FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.


**Answer:** (1) FROM builds the source relation by combining tables, subqueries, and join operations. (2) WHERE applies a selection predicate, keeping rows where the predicate is true. (3) GROUP BY partitions the rows into groups by the named columns. (4) HAVING applies a selection predicate to the groups, keeping groups where the predicate is true. (5) SELECT performs projection, computing the output columns including any aggregates over the groups. (6) ORDER BY sorts the result rows by the named columns or expressions. (7) LIMIT slices the result, returning at most N rows. The order matters because clauses can only reference what earlier clauses have produced; this is why WHERE cannot reference a SELECT alias and HAVING can reference aggregates but WHERE cannot.


**Q2.** Why is `SELECT *` discouraged in production code? List three concrete problems.


Hint
Stability, bandwidth, and plan quality.


**Answer:** First, the output shape changes whenever someone adds a column to the table, breaking application code that depends on a stable shape. Second, the row width is bigger than necessary, wasting network bandwidth and client-side memory when only a few columns are needed. Third, the optimizer may have used an "index-only scan" if all required columns are in an index; `SELECT *` forces it to visit each row's actual storage, which is more expensive. A fourth, less obvious problem: code review is harder. A reader cannot tell which columns the query consumer actually uses, so they cannot judge whether a schema change is safe.


**Q3.** Explain the difference between offset pagination and keyset pagination. When does each shine?


Hint
Offset is `LIMIT n OFFSET m`. Keyset is `WHERE id > $cursor LIMIT n`.


**Answer:** Offset pagination uses `LIMIT n OFFSET m` to skip rows. It is easy to implement and supports "jump to page N" but degrades linearly with offset (the engine reads and discards m rows before returning n) and can produce inconsistent results if rows are inserted between page requests. Keyset pagination uses a cursor anchored to a unique value from the previous page (`WHERE id > $last_id ORDER BY id LIMIT n`). It is constant-time regardless of depth, robust against concurrent inserts, but does not support "jump to page N" directly. Offset shines for small total result sets (a few hundred items) and admin UIs where deep pagination is rare. Keyset shines for infinite-scroll feeds, large result sets, and any UI where the user paginates linearly forward.


**Q4.** Three forms express "users with at least one order": `JOIN ... DISTINCT`, `WHERE id IN (...)`, `WHERE EXISTS (...)`. Compare their semantic clarity and performance.


Hint
The three are usually equivalent in modern optimizers. Semantically, EXISTS expresses intent best.


**Answer:** Semantically, `EXISTS (SELECT 1 FROM orders WHERE o.user_id = u.id)` is the clearest: it directly expresses the intent "there exists at least one order for this user." `WHERE id IN (SELECT user_id FROM orders)` is also clear but reads more like a set-membership test. `JOIN ... DISTINCT` mixes two concerns: the join is used to filter, but the join also produces duplicate rows that DISTINCT then removes; the intent is obscured by the mechanics. Performance-wise, modern optimizers (Postgres 12+, every other major engine) treat all three as semi-join candidates and produce similar plans. In earlier versions or in some less-tuned engines, `IN` with a subquery could be slower because the subquery was materialized; `EXISTS` was usually fastest because the engine could short-circuit at the first match per outer row. In 2026, prefer `EXISTS` for clarity; use `IN` for simple cases where the predicate is a single column; avoid `JOIN ... DISTINCT` because the DISTINCT signals confusion.


**Q5.** Explain why `column NOT IN (subquery)` is dangerous when the subquery may return NULL, and how to rewrite it safely.


Hint
NOT IN with a NULL in the subquery returns NULL for every row. Use NOT EXISTS instead.


**Answer:** `NOT IN (subquery)` is equivalent to "for every value in the subquery, the row's column is not equal to it." If the subquery contains a NULL, then `column = NULL` evaluates to NULL for every row, the conjunction of the NOT-equal tests includes a NULL, and the overall predicate evaluates to NULL. The WHERE clause drops rows where the predicate is NULL, so the entire result is empty. Concrete example: `SELECT id FROM users WHERE id NOT IN (SELECT user_id FROM orders)`. If `orders.user_id` is nullable and contains a NULL row, the entire result is empty even when there are users with no orders. The safe rewrite is `NOT EXISTS`: `SELECT id FROM users u WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id)`. `NOT EXISTS` handles NULLs correctly because it tests for the absence of a matching row, not for "not equal to any value in a list." This is the most consequential NULL trap in WHERE clauses; every senior practitioner has been burned by it once and never again.


### Application Problems


**Q1.** Against the Helix BioData schema in §4.7, write a query that returns the top three users by total revenue in January 2026, with their email, the count of their orders, and their total order amount in dollars (cents / 100).


**Sub-question (AI collaboration):** What two ambiguities in the natural-language prompt would you expect an LLM to resolve incorrectly without explicit instruction? Cite the relevant lies from Thread C.


Hint
Filter by date, JOIN users to orders, GROUP BY user, ORDER BY total DESC, LIMIT 3.


**Answer:**


```
SELECT u.email,
       COUNT(*) AS order_count,
       SUM(o.amount_cents) / 100.0 AS total_dollars
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.placed_at >= '2026-01-01'
  AND o.placed_at &#x3C;  '2026-02-01'
GROUP BY u.id, u.email
ORDER BY total_dollars DESC
LIMIT 3;
```


Three rows are returned: the top three users by January revenue. Note `GROUP BY u.id, u.email` even though `u.id` is the primary key; the explicit double-grouping is portable across engines that do not implement SQL:1999 functional-dependency relaxation.


AI-collaboration sub-question. Two ambiguities. First, "top three users by total revenue" can mean "users whose orders sum to the highest total" (INNER JOIN, exclude users with no orders) or "for each user, the sum of their orders, top three by that sum" (LEFT JOIN, include users with zero revenue who would still be NULL-sorted to the bottom). The LLM may pick LEFT JOIN by default and produce a query with NULL totals at the top under `NULLS FIRST` defaults, which is the wrong answer. This is Thread C's Lie #2 (wrong join semantics). Second, "in January 2026" admits inclusive-end ambiguity: `BETWEEN '2026-01-01' AND '2026-01-31'` excludes the last hours of January 31 (because '2026-01-31' as a timestamp is midnight, not end-of-day). The half-open form `placed_at >= '2026-01-01' AND placed_at &#x3C; '2026-02-01'` is the safe idiom and what production code should use. The LLM often emits `BETWEEN` because it is simpler, but the off-by-one in date filtering is a common production bug. Explicit prompting: "use a half-open date range with `&#x3C;` on the upper bound" eliminates the ambiguity.


**Q2.** Run the query from Q1 with `EXPLAIN ANALYZE`. Identify the two most expensive operators in the plan and explain what they are doing. Then add a hypothetical index that would speed up the query, and reason about whether the optimizer would use it.


Hint
Look for Bitmap Heap Scan on orders and Hash Join. Consider `(user_id, placed_at)` as an index.


**Answer:** The two most expensive operators are typically (a) the scan on orders, which reads all rows matching the date predicate, and (b) the hash join between orders and users, which builds a hash table on users and probes for each order row. The scan dominates when orders is large (millions of rows in January); the hash join dominates when users is large.


A composite index `CREATE INDEX orders_placed_at_user_id_idx ON orders (placed_at, user_id)` would let the engine scan the index range for January and read user_id directly from the index (an "index-only scan"), avoiding the heap lookup for the join. The optimizer will use it if the cost model judges the index-only path cheaper than the bitmap-heap-scan path; for highly selective date ranges (a small fraction of all orders), the index path wins. For broad date ranges (most of the year), the optimizer may prefer the bitmap path because it can read the heap in disk order. The discipline: try the index, run `EXPLAIN ANALYZE` again, see if the new plan uses it. Postgres' planner is excellent at this judgment, but the only way to be sure is to measure.


**Q3.** Write three different formulations of "users who have placed at least one order in January 2026": using DISTINCT-JOIN, using `IN`, and using `EXISTS`. Run `EXPLAIN ANALYZE` on each and compare.


**Sub-question (AI collaboration):** An LLM is more likely to emit DISTINCT-JOIN by default. Prompt the LLM with a request that nudges it toward `EXISTS` instead.


Hint
Same intent; different syntactic vehicles. The optimizer treats them as semi-joins.


**Answer:**


DISTINCT-JOIN form:


```
SELECT DISTINCT u.id, u.email
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.placed_at >= '2026-01-01' AND o.placed_at &#x3C; '2026-02-01';
```


IN form:


```
SELECT id, email FROM users
WHERE id IN (
    SELECT user_id FROM orders
    WHERE placed_at >= '2026-01-01' AND placed_at &#x3C; '2026-02-01'
);
```


EXISTS form:


```
SELECT id, email FROM users u
WHERE EXISTS (
    SELECT 1 FROM orders o
    WHERE o.user_id = u.id
      AND o.placed_at >= '2026-01-01'
      AND o.placed_at &#x3C;  '2026-02-01'
);
```


All three return the same rows. Modern Postgres produces similar plans for all three (it recognizes them as semi-joins and picks the same Hash Semi Join or Nested Loop Semi Join based on cost). Older optimizers or other engines may treat them differently.


AI-collaboration sub-question. To nudge the LLM toward `EXISTS`: "Write a query that returns users with at least one order in January 2026. Use `EXISTS` with a correlated subquery rather than a JOIN with DISTINCT, so the intent of `existence test` is explicit." The phrase "with a correlated subquery" and "intent of existence test" gives the LLM enough signal to pick `EXISTS`. Without that nudge, LLMs tend to emit DISTINCT-JOIN because it is the most-common pattern in training corpora.


**Q4.** Implement keyset pagination over `orders` ordered by `placed_at DESC, id DESC`. Show the queries for page 1 and page 2, and explain how the cursor is constructed.


Hint
The cursor is the (placed_at, id) of the last row of the previous page. Use a row-comparison predicate.


**Answer:**


Page 1:


```
SELECT id, user_id, placed_at, amount_cents
FROM orders
ORDER BY placed_at DESC, id DESC
LIMIT 50;
```


Suppose the last row of page 1 has `placed_at = '2026-02-28 22:15:00+00'` and `id = 198432`. The cursor is the pair `(2026-02-28 22:15:00+00, 198432)`.


Page 2 uses the cursor to anchor:


```
SELECT id, user_id, placed_at, amount_cents
FROM orders
WHERE (placed_at, id) &#x3C; ('2026-02-28 22:15:00+00', 198432)
ORDER BY placed_at DESC, id DESC
LIMIT 50;
```


The row-comparison `(placed_at, id) &#x3C; (...)` is shorthand for "placed_at &#x3C; x, or (placed_at = x AND id &#x3C; y)" and is the cleanest way to express compound-key cursors in Postgres, DuckDB, and the SQL standard. SQLite supports it. MySQL and older engines may not; in those, expand the row comparison manually:


```
WHERE placed_at &#x3C; '2026-02-28 22:15:00+00'
   OR (placed_at = '2026-02-28 22:15:00+00' AND id &#x3C; 198432)
```


The result is constant-time per page (one index seek plus 50 reads), regardless of how deep the pagination goes. Compare with `OFFSET 1000000`, which would be linear in offset depth.


### Think Deeper


**Q1.** The chapter argues that SELECT * is harmful in production but acceptable in psql sessions. Where exactly is the line, and is it the same line for every team? Consider a CTE intermediate, an analytical script that runs once, a unit-test fixture, and a stored procedure.


**Discussion:** The line is genuinely team-dependent and context-dependent, but the principle is "is the query consumed by code that depends on the column list?" A psql session is consumed by a human who reads the rows; the column list is what it is, no fragility. A CTE intermediate is consumed by the rest of the same query; if the CTE wraps a single table and the outer SELECT names specific columns, the CTE's `SELECT *` is harmless. An analytical script that runs once and prints to a notebook is closer to a psql session; the human reads it and adjusts. A unit-test fixture that asserts specific values is fragile against SELECT *; if a column is added, the fixture may pass or fail unexpectedly. A stored procedure that returns rows to application code is the strictest case: SELECT * is dangerous because the application's deserialization depends on column order and presence. The team policy I would recommend: SELECT * is acceptable in interactive sessions, analytical notebooks, and CTE intermediates within a single query; SELECT * is forbidden in application code, stored procedures, and any query whose output is consumed by automated processes. The discipline is to know which side of the line each query is on.


**Q2.** Offset pagination is widely deprecated by senior practitioners, yet remains the default in most CRUD frameworks. Why does it persist? What would have to change in framework design for keyset pagination to become the default?


**Discussion:** Offset pagination persists because (a) it is trivially expressible as `LIMIT n OFFSET m`, which maps cleanly to a `page` parameter in a URL; (b) it supports "jump to page N," which keyset pagination does not; (c) frameworks default to it because their abstraction (an ActiveRecord-like `paginate(page: 5, per_page: 20)`) matches offset semantics; (d) most applications have small datasets where the performance penalty is invisible. For keyset to become default, three changes would be needed: (1) framework abstractions that take a cursor (opaque to the client, signed to prevent tampering) rather than a page number; (2) UI patterns that work with infinite-scroll or "next/previous" navigation rather than numbered pages; (3) education in the database community to make the trade-offs visible. The shift is partial: GraphQL's connection pattern (with `edges`, `cursor`, `pageInfo`) is keyset by design and has spread the model. REST API design guides increasingly recommend keyset for large lists. Application engineers in 2026 should treat keyset as default for any list with more than a few hundred items; offset as the exception, not the rule.


**Q3.** The chapter argues that the logical execution order (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT) is fixed regardless of the written order. But most engines support some flexibility: BigQuery lets you reference SELECT aliases in WHERE; CTEs can be referenced before they are defined in some dialects. Argue for and against allowing flexible reordering. What is the trade-off?


**Discussion:** For flexibility: programmer convenience. Beginners often try to write `WHERE alias_from_select` and are confused when it fails; allowing it reduces friction. Aliases in WHERE also save retyping the expression. Against flexibility: clarity and portability. The strict execution order makes the language predictable; once you internalize it, you can reason about *what* the engine does at each clause. Letting WHERE see SELECT aliases blurs the boundary and forces the engine to do alias-expansion or two-pass parsing, which complicates the optimizer and creates dialect divergence. Portability suffers: a query written against BigQuery's permissive scope rules fails against Postgres. The trade-off is between *welcoming surface* and *predictable internals*. Different engines pick different points on this spectrum; the practitioner should default to the strict standard form (no aliases in WHERE) for portability and use dialect extensions only when they make a genuine difference. The deeper lesson: every "convenience" in a language is a small reduction in portability and a small increase in dialect lock-in. Decide which side you want to be on, and decide deliberately.


## Chapter Summary


The four-clause spine of SQL is SELECT-FROM-WHERE-(JOIN-ORDER BY-LIMIT-GROUP BY-HAVING). SELECT projects columns; FROM names the source; WHERE filters rows; ORDER BY sorts; LIMIT slices. The logical execution order is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT, regardless of how the clauses are written. Predicates compose with AND, OR, NOT under three-valued logic. NULL handling is the most consequential subtle issue: `= NULL` is never true, and `NOT IN` with a NULL-bearing subquery returns empty. Use `IS NULL`, `IS DISTINCT FROM`, `NOT EXISTS` to handle NULL safely.


`EXISTS` is usually the cleanest way to express "rows where some condition holds in a related table"; `IN` and DISTINCT-JOIN are alternatives but less expressive of intent. Offset pagination is easy but degrades and can be inconsistent; keyset pagination is the modern default for large lists. `EXPLAIN ANALYZE` is the entry point for plan reading; we will do this systematically in Chapters 12 and 22. SELECT * is acceptable in psql but harmful in production code: it makes the output shape unstable, wastes bandwidth, and may prevent index-only scans.


Binding Workflow #1 walked through a realistic SELECT-JOIN-WHERE-ORDER-LIMIT query with `EXPLAIN ANALYZE` against a 200,000-row orders table. The plan reads from the bottom up: scans at the leaves, joins in the middle, aggregate and sort near the root. Reading the plan tells you what the engine is doing; running `ANALYZE` tells you whether the engine's estimates match reality.


Chapter 5 deepens the JOIN story: INNER, LEFT, RIGHT, FULL, CROSS, semi, anti, and LATERAL joins as set operations on relations. Chapter 6 brings GROUP BY and HAVING into the picture. By the end of Part II (Chapter 7), you will have the full set-of-tuples toolkit for any non-trivial query.

© Socratopia — socratopia.app← PreviousSQL as a Declarative LanguageNext →Joins as Set Operations•*We ran EXPLAIN ANALYZE on Naomi's 200k-row orders table — plans read bottom-up, scans at the leaves, joins in the middle, aggregates near the root. Chapter 5 takes joins seriously as set operations. Want to dive in together?

Download FreeSocratopia · No reading required · No language barrier