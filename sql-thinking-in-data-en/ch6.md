# Chapter 6: Aggregation, GROUP BY, HAVING


A data engineer at Naomi's company recently told me about a bug that took her two days to find. She had written a dashboard query that returned the count of clinical-trial events per study, broken down by event severity. The numbers looked plausible. They shipped. A month later, an auditor noticed that the totals across severity categories did not add up to the study-level totals. After two days of staring at the query, the engineer found the bug. She had joined her events table to a `event_categories` lookup that, for some events, had multiple matching category rows. The join was multiplying her counts. The query was, technically, correct SQL. It was answering a different question than she had thought she was asking.


This bug is, in its essence, a Chapter 6 bug. Aggregation in SQL is the operation that reduces a set of rows to a smaller set, partitioned by grouping columns, with aggregate functions applied per partition. Misunderstanding what the source set is, or what the partition is, or what counts as a single row, produces wrong answers that pass syntactic review. The discipline of aggregation is the discipline of being explicit about all three.


This chapter develops that discipline. We will cover GROUP BY and HAVING, the standard aggregate functions, the FILTER clause for conditional aggregation, GROUPING SETS / ROLLUP / CUBE for multi-level aggregation, and Thread C's Lie #4 in its characteristic forms. By the end you will be able to read any aggregation query and predict its output shape, and you will know the verification steps that catch grouping bugs before they ship.


## 6.1 What aggregation does, in algebra terms


Aggregation is the operator that takes a relation, partitions it into groups by the values of one or more grouping columns, and applies aggregate functions per group, producing a relation with one row per group.


The standard form:


```
SELECT grouping_columns, aggregate_function(other_column)
FROM source
GROUP BY grouping_columns;
```


Example:


```
SELECT user_id, COUNT(*) AS order_count, SUM(amount_cents) AS total_cents
FROM orders
GROUP BY user_id;
```


The source set is `orders`. The grouping columns are `user_id`. The aggregate functions are `COUNT(*)` and `SUM(amount_cents)`. The result has one row per distinct `user_id`, with the count of orders and the sum of amounts for that user.


The rule that every SELECT-list column must be either a grouping column or an aggregate function is the most common source of beginner errors. The reason is straightforward: after GROUP BY, the "row" is a *group*, not an individual tuple. Asking for `user.email` in the SELECT (without grouping by it) is ambiguous: which email, from which row? SQL refuses to guess. You must either GROUP BY email (so the email is part of the group identity) or aggregate it (e.g., `MAX(email)`, though that is rarely sensible).


Postgres relaxes this rule only for primary-key-based functional dependencies: if you `GROUP BY` a table's PRIMARY KEY (or, in current versions, a UNIQUE-NOT-NULL column set declared on the table), you can `SELECT` any other column from that same table without listing it in `GROUP BY`, because the primary key already identifies the row. Postgres does not, however, recognize arbitrary functional dependencies — it will not, for example, accept `SELECT zip, city, COUNT(*) ... GROUP BY zip` on the strength of a real-world "zip determines city" relationship, because that dependency is not declared in the schema. We treat even the primary-key relaxation with skepticism: it is not portable to all engines (BigQuery and older MySQL disagree), and explicit GROUP BY is clearer to the next reader.


## 6.2 The aggregate function family


The aggregate functions universal to SQL, with notes on when each earns its keep:


- `COUNT(*)`: count of rows in the group. The default reach when the question is "how many rows did the group produce." Use it when row identity is what matters, including in LEFT-JOIN contexts where NULL-padded rows still count as rows.
- `COUNT(column)`: count of non-NULL values. Reach for this when you want "how many of these rows have a meaningful value for column X." The classic pairing with `COUNT(*)` exposes the non-NULL rate.
- `COUNT(DISTINCT column)`: count of distinct non-NULL values. The right tool for "how many unique customers / products / tenants" questions; the wrong tool when you simply want a row count. Expensive on large groups because the engine must materialize a distinct set per group.
- `SUM(column)`: total of non-NULL numeric values; NULL if all are NULL. The workhorse for revenue, quantity, latency-budget kinds of questions. Wrap with `COALESCE(..., 0)` when downstream code treats NULL and 0 differently.
- `AVG(column)`: average of non-NULL values. Useful for "typical" measures on well-behaved data; deceptive on heavy-tailed distributions (latency, revenue), where the median or a high percentile tells a more honest story.
- `MIN(column)`, `MAX(column)`: extremes within the group. The most common production use is not the actual extreme value but rather "the timestamp of the first / last event per entity" (`MIN(created_at)`, `MAX(updated_at)`).
- `STRING_AGG(column, separator)`: concatenate the group's values into one delimited string. Reach for this when you want to flatten a one-to-many into a single cell — comma-separated tags, an audit log "actors involved," a CSV export's denormalized columns. Pair with `ORDER BY` inside the aggregate (`STRING_AGG(name, ', ' ORDER BY name)`) when the output order matters.
- `ARRAY_AGG(column)`: collect the group's values into an array (or DuckDB's `LIST`, BigQuery's `ARRAY`). The senior-practitioner move when the next step is "pass these into a function" or "store the bag itself" rather than rendering text. Cheaper than `STRING_AGG` if the consumer is another SQL layer that can iterate the array; useful with `UNNEST` for stash-and-explode patterns.
- `BOOL_AND(column)`, `BOOL_OR(column)`: "are all rows in this group X" / "is any row in this group X." Cleaner than `COUNT(*) FILTER (WHERE NOT predicate) = 0`; reads exactly like the English question being asked.
- `PERCENTILE_CONT(p) WITHIN GROUP (ORDER BY column)`: percentile by linear interpolation between adjacent values. The right tool for "p95 latency," "median revenue," "p99 query time" — any time the average is misleading because the distribution is skewed. The continuous form is what statisticians mean by "the 95th percentile" on real-valued data.
- `PERCENTILE_DISC(p) WITHIN GROUP (ORDER BY column)`: percentile by selecting an actual row at rank p. Use this when the answer must be a value that *actually occurred* (e.g., a clinical-trial dose, a discrete error code) rather than an interpolated number that may not exist in the data.


`COUNT(*)` vs `COUNT(column)` is the most consequential distinction. `COUNT(*)` counts rows, including those with NULLs. `COUNT(column)` ignores NULLs. In a LEFT JOIN context:


```
SELECT u.id, COUNT(*) AS row_count, COUNT(o.id) AS order_count
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id;
```


For users with zero orders, the LEFT JOIN produces one NULL-padded row. `COUNT(*)` returns 1; `COUNT(o.id)` returns 0. The engineer who wants "number of orders" must write `COUNT(o.id)`. The engineer who writes `COUNT(*)` and gets 1 for empty users either has a bug or is computing a different quantity.


`SUM`, `AVG`, `MIN`, `MAX` ignore NULLs. `AVG(score)` over a group with five rows, three of which have NULL scores, divides by 2 (the number of non-NULL scores), not 5. If you want NULLs treated as zero, use `AVG(COALESCE(score, 0))`.


`SUM` of an empty group is NULL, not 0. If you want zero for empty groups, wrap with `COALESCE`: `COALESCE(SUM(amount_cents), 0)`. This matters in reports that present "0" rather than blank for missing data.


`COUNT(*)` of an empty group is 0, not NULL. This is the one aggregate function that returns a non-NULL value for empty inputs.


## 6.3 GROUP BY: partition then aggregate


`GROUP BY` partitions the source relation into groups. Each group is the set of rows with the same value for every column in the GROUP BY list. The aggregate functions in SELECT are evaluated per group.


```
SELECT country, COUNT(*) AS user_count
FROM users
GROUP BY country;
```


The result has one row per distinct country value, with the count of users in that country.


Group by multiple columns:


```
SELECT country, signup_channel, COUNT(*) AS user_count
FROM users
GROUP BY country, signup_channel;
```


One row per (country, signup_channel) pair.


Group by expressions, not just column names:


```
SELECT EXTRACT(year FROM created_at) AS signup_year, COUNT(*)
FROM users
GROUP BY EXTRACT(year FROM created_at);
```


The expression in GROUP BY must match the SELECT expression. Some engines let you write `GROUP BY 1` (the first SELECT column) as shorthand; this is legal but considered poor style because it couples the GROUP BY to column-list position.


### GROUP BY and NULL


NULLs are treated as a single group. All rows with NULL in the grouping column form one group. If you want to exclude NULLs, add `WHERE column IS NOT NULL`. The handling is consistent across engines: NULL is its own group, included unless filtered.


### GROUP BY with no aggregates


You can `GROUP BY` without aggregating. This is equivalent to `DISTINCT`:


```
SELECT country FROM users GROUP BY country;
-- Equivalent to:
SELECT DISTINCT country FROM users;
```


The optimizer treats these identically in most engines. Style: prefer `DISTINCT` when you genuinely want unique values; prefer `GROUP BY` when aggregates may be added later or when the query reads more naturally as a grouping.


## 6.4 HAVING: filtering after aggregation


`HAVING` is to GROUP BY what WHERE is to FROM: it filters the result. The difference is timing. WHERE filters individual rows *before* grouping; HAVING filters groups *after* grouping.


```
SELECT country, COUNT(*) AS user_count
FROM users
WHERE created_at >= '2026-01-01'
GROUP BY country
HAVING COUNT(*) >= 100;
```


Read it in execution order: select users created since 2026 (WHERE), group by country (GROUP BY), keep only groups of size 100+ (HAVING), project country and count (SELECT).


The most common HAVING use cases:


- Filter to groups with sufficient size: `HAVING COUNT(*) >= 100`.
- Filter to groups whose sum exceeds a threshold: `HAVING SUM(amount_cents) > 1000000`.
- Filter to groups satisfying a constructed predicate: `HAVING SUM(score) / COUNT(*) > 75`.


HAVING can reference aggregate functions; WHERE cannot. WHERE can reference columns; HAVING can reference columns *only* if they are in the GROUP BY list (and even then, it is usually clearer to put non-aggregate predicates in WHERE). The rule: put non-aggregate predicates in WHERE, aggregate predicates in HAVING.


## 6.5 FILTER: conditional aggregation in 2026 SQL


The `FILTER` clause is an extension that lets you aggregate over a subset of rows per group. Standardized in SQL:2003, supported in Postgres, DuckDB, SQLite (3.30+), BigQuery (as `COUNTIF` for COUNT), and Snowflake (which added native `FILTER` clause support in 2024).


The classic pattern is "count of X and count of Y in one query":


```
SELECT country,
       COUNT(*) AS total_users,
       COUNT(*) FILTER (WHERE created_at >= '2026-01-01') AS new_in_2026,
       COUNT(*) FILTER (WHERE status = 'active') AS active_users
FROM users
GROUP BY country;
```


Each aggregate has its own FILTER predicate. The aggregate sees only the rows where the FILTER is true.


Before FILTER, the same query required CASE expressions inside aggregates:


```
SELECT country,
       COUNT(*) AS total_users,
       SUM(CASE WHEN created_at >= '2026-01-01' THEN 1 ELSE 0 END) AS new_in_2026,
       SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active_users
FROM users
GROUP BY country;
```


Both work. FILTER is more idiomatic, more readable, and slightly more efficient (the aggregate function can short-circuit; SUM-CASE always evaluates the CASE).


FILTER works with any aggregate function:


```
SELECT user_id,
       SUM(amount_cents) AS total_cents,
       SUM(amount_cents) FILTER (WHERE placed_at >= '2026-01-01') AS recent_cents,
       AVG(amount_cents) FILTER (WHERE status = 'completed') AS avg_completed_cents,
       COUNT(DISTINCT product_id) AS distinct_products
FROM orders
GROUP BY user_id;
```


The FILTER clause is one of the cleanest improvements in modern SQL. In 2026, prefer FILTER over SUM(CASE WHEN ...) wherever your engine supports it.


## 6.6 GROUPING SETS, ROLLUP, CUBE


For multi-dimensional aggregation, the SQL standard offers `GROUPING SETS`, `ROLLUP`, and `CUBE`. They are syntactic shorthand for queries that would otherwise require multiple GROUP BYs UNIONed together.


### GROUPING SETS


`GROUPING SETS` lets you specify multiple groupings in one query. The result is the UNION of separate GROUP BYs:


```
SELECT country, signup_channel, COUNT(*) AS user_count
FROM users
GROUP BY GROUPING SETS (
    (country, signup_channel),
    (country),
    (signup_channel),
    ()
);
```


The result has four kinds of rows: one per (country, signup_channel) pair; one per country (aggregated over channels); one per channel (aggregated over countries); one grand total (signup_channel and country both NULL). This is one query returning four levels of aggregation, which would otherwise be four separate queries with UNION.


The NULL marker is how the result indicates "this column was not part of the grouping." If you have legitimate NULLs in your data, distinguishing "this row aggregates over all values of column X" from "this row has NULL in column X" requires the `GROUPING()` function:


```
SELECT
    CASE WHEN GROUPING(country) = 1 THEN '(all)' ELSE country END AS country,
    CASE WHEN GROUPING(signup_channel) = 1 THEN '(all)' ELSE signup_channel END AS channel,
    COUNT(*)
FROM users
GROUP BY GROUPING SETS (
    (country, signup_channel),
    (country),
    (signup_channel),
    ()
);
```


`GROUPING(column)` returns 1 when the column is being aggregated over (not part of this grouping set) and 0 when it is part of the grouping.


### ROLLUP


`ROLLUP` is the common case of hierarchical grouping. `ROLLUP (a, b, c)` is shorthand for `GROUPING SETS ((a, b, c), (a, b), (a), ())` — every prefix of the column list, plus the grand total.


```
SELECT country, region, city, COUNT(*)
FROM users
GROUP BY ROLLUP (country, region, city);
```


The result has rows at four levels: (country, region, city), (country, region), (country), and total. Useful for hierarchical reports like "users per city, with subtotals per region, country, and grand total."


### CUBE


`CUBE` is the all-combinations form. `CUBE (a, b)` is shorthand for `GROUPING SETS ((a, b), (a), (b), ())` — every subset of the column list.


```
SELECT country, signup_channel, COUNT(*)
FROM users
GROUP BY CUBE (country, signup_channel);
```


The result has rows for every combination of grouped and aggregated dimensions. CUBE grows exponentially with the number of columns (2^N grouping sets); use it only for low-cardinality, low-dimension aggregations.


## 6.7 The naomi-style multiplying-join bug


Let us return to the bug from the chapter's opening. Naomi's engineer had:


```
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    study_id INTEGER,
    occurred_at TIMESTAMPTZ,
    severity TEXT
);

CREATE TABLE event_categories (
    event_id INTEGER REFERENCES events(id),
    category TEXT
);
```


Each event has one row in events. Some events have multiple rows in event_categories (events can be in multiple categories).


The dashboard query was:


```
SELECT e.study_id, e.severity, COUNT(*) AS event_count
FROM events e
JOIN event_categories ec ON ec.event_id = e.id
WHERE ec.category = 'adverse_reaction'
GROUP BY e.study_id, e.severity;
```


The intent: count adverse-reaction events per (study, severity). The result was inflated because some adverse-reaction events appeared in *multiple* category rows (a single event might be both `adverse_reaction` and `serious_adverse_reaction`). Each duplicate row contributed to the count.


The fix is one of two patterns. First, `COUNT(DISTINCT e.id)` to deduplicate the events:


```
SELECT e.study_id, e.severity, COUNT(DISTINCT e.id) AS event_count
FROM events e
JOIN event_categories ec ON ec.event_id = e.id
WHERE ec.category = 'adverse_reaction'
GROUP BY e.study_id, e.severity;
```


Second, restructure the join to filter via EXISTS, avoiding the multiplication:


```
SELECT e.study_id, e.severity, COUNT(*) AS event_count
FROM events e
WHERE EXISTS (SELECT 1 FROM event_categories ec WHERE ec.event_id = e.id AND ec.category = 'adverse_reaction')
GROUP BY e.study_id, e.severity;
```


The second form is preferable because it expresses the intent more directly: events that have a category of adverse_reaction, counted once each. The first form (COUNT DISTINCT) is a defensive measure when the join shape is correct but the source data may have duplicates.


The general principle: when you JOIN tables in a one-to-many or many-to-many relationship and then aggregate, the joined relation has more rows than the original "main" table. Aggregating directly multiplies the counts. The fixes are: (a) COUNT DISTINCT on the main table's key, (b) restructure as EXISTS or as a separate aggregation subquery, or (c) push the join into a CTE that aggregates first.


Thread C's Lie #4 is this kind of error: aggregation without correct grouping. An LLM may emit the multiplying join and the wrong aggregate; the human reviewer must catch it. The verification check: count the rows in the main table that satisfy the predicate, by hand, and compare to the aggregation result. If the aggregation total exceeds the row count, the join is multiplying.


## 6.8 Aggregation and joins: the order question


When a query has both joins and aggregates, the order in which they happen affects performance and sometimes correctness.


The logical execution order (Chapter 4) is FROM (including JOINs), WHERE, GROUP BY, HAVING, SELECT. The optimizer can rearrange in specific cases: it can push aggregation through joins when the aggregation is on the "one" side of a one-to-many join (sometimes called "early aggregation" or "decorrelation"), and it can push filters through joins (predicate pushdown). The result is logically equivalent but physically faster.


You can also write the aggregation first, explicitly, in a CTE or subquery:


```
WITH user_totals AS (
    SELECT user_id, SUM(amount_cents) AS total
    FROM orders
    WHERE placed_at >= '2026-01-01'
    GROUP BY user_id
)
SELECT u.email, t.total
FROM users u
JOIN user_totals t ON t.user_id = u.id
WHERE t.total > 100000
ORDER BY t.total DESC;
```


This computes user totals first, then joins to users for the email. The pattern is especially useful when:


- The aggregation is expensive and the join would multiply rows unnecessarily.
- The aggregation involves a subset of columns that you do not want to drag through the join.
- The query is clearer when broken into named steps.


Modern optimizers handle most of these cases automatically, but writing the aggregation explicitly is often clearer and gives you control if the optimizer chooses poorly.


## 6.9 Window aggregates: aggregation without GROUP BY


A short preview of Chapter 8. Aggregate functions can also be used as *window* functions, computing per-row aggregates over a partition without collapsing the rows:


```
SELECT user_id, placed_at, amount_cents,
       SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at) AS running_total,
       COUNT(*) OVER (PARTITION BY user_id) AS user_total_orders
FROM orders;
```


Every row of `orders` is preserved; new columns are added with the running total and the user's total order count. This is fundamentally different from GROUP BY, which collapses groups into single rows. We will cover window functions in depth in Chapter 8.


For now, the distinction: GROUP BY collapses; window functions decorate. When the result needs to remain row-level but include group-level statistics, reach for window functions, not GROUP BY.


## 6.10 Five Dialects sidebar: aggregate compatibility


The standard aggregates (COUNT, SUM, AVG, MIN, MAX) are universal. The interesting variations:


**Postgres**: `STRING_AGG(column, ',')`, `ARRAY_AGG(column)`, `JSONB_AGG(column)`, `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY column)`. Rich aggregate library; FILTER clause supported.


**DuckDB**: same as Postgres for the most part. `LIST(column)` for arrays. `MEDIAN(column)` as a direct function.


**SQLite**: `GROUP_CONCAT(column, ',')` for string concatenation. No ARRAY_AGG (no array type). PERCENTILE via extension functions.


**BigQuery**: `STRING_AGG(column, ',')`. `ARRAY_AGG(column)`. `APPROX_QUANTILES(column, n)` for percentiles. `COUNTIF(predicate)` as shorthand for COUNT FILTER.


**Snowflake**: `LISTAGG(column, ',')` for string concatenation. `ARRAY_AGG(column)`. `MEDIAN(column)` direct. FILTER supported.


The portable subset: COUNT, SUM, AVG, MIN, MAX, plus FILTER for conditional aggregation. Engine-specific aggregates like JSONB_AGG (Postgres) or APPROX_QUANTILES (BigQuery) are powerful but tie you to the engine.


### Common Misconception


A common misconception is that `COUNT(DISTINCT x)` and `COUNT(*) ... GROUP BY x` count the same thing. They do not.


`COUNT(DISTINCT x)` returns the number of distinct non-NULL values of `x` in the group. It is a single number.


`COUNT(*) GROUP BY x` returns one row per distinct `x` value with the count of rows in that group. It is a relation with N rows.


The first is an aggregate scalar; the second is a relation. They serve different purposes:


```
-- "How many distinct users have placed orders?"
SELECT COUNT(DISTINCT user_id) FROM orders;

-- "How many orders has each user placed?"
SELECT user_id, COUNT(*) FROM orders GROUP BY user_id;
```


The first returns one row with one number. The second returns one row per user. Beginners sometimes conflate them, especially when reading a query without context. The fix is to read each clause for what it does: COUNT(DISTINCT x) is a single scalar over all rows in the source (or in the WHERE-filtered subset); COUNT(*) ... GROUP BY x is the per-group count.


## 6.X Exercises


### Concept Check


**Q1.** Explain in two sentences the rule that every SELECT-list column must be either in GROUP BY or aggregated. Why does this rule exist?


Hint
After GROUP BY, the row is a group, not a tuple. Non-aggregated, non-grouped columns are ambiguous.


**Answer:** After GROUP BY, the result rows represent groups, not individual source rows. A SELECT-list column that is neither in GROUP BY (so its value identifies the group) nor inside an aggregate function (so its value is reduced from the group) has no defined value for the group, because different source rows in the group may have different values for that column. The rule prevents ambiguity by forcing every column to have a defined value at the group level: either it identifies the group (in GROUP BY) or it is reduced to a single value (via an aggregate).


**Q2.** Why does `COUNT(*)` return 1 for a user with no orders when using LEFT JOIN, while `COUNT(o.id)` returns 0?


Hint
LEFT JOIN produces one NULL-padded row for an unmatched left row. COUNT(*) counts rows; COUNT(column) ignores NULLs.


**Answer:** LEFT JOIN preserves unmatched left-side rows by emitting one row with NULLs in the right-side columns. For a user with no orders, the result has one row with `o.id = NULL`, `o.placed_at = NULL`, etc. `COUNT(*)` counts that row as 1 because it counts rows regardless of NULLs. `COUNT(o.id)` ignores NULLs in its argument column, so it counts 0 for the user. The engineer who wants "number of orders" must write `COUNT(o.id)` (or `COUNT(o.*)`, or `COUNT(*) FILTER (WHERE o.id IS NOT NULL)`). Writing `COUNT(*)` and treating its output as "order count" is a common bug.


**Q3.** What does FILTER do? Give an example that produces total, recent, and active counts in one query.


Hint
FILTER restricts the rows seen by a specific aggregate.


**Answer:** FILTER restricts the rows visible to a specific aggregate function. It is applied per aggregate, after GROUP BY partitions. Example:


```
SELECT country,
       COUNT(*) AS total_users,
       COUNT(*) FILTER (WHERE created_at >= '2026-01-01') AS recent_users,
       COUNT(*) FILTER (WHERE status = 'active') AS active_users
FROM users
GROUP BY country;
```


Each aggregate sees only the rows where its FILTER predicate is true. Before FILTER, the same query required `SUM(CASE WHEN predicate THEN 1 ELSE 0 END)` patterns, which work but are less idiomatic.


**Q4.** When you JOIN a "main" table to a one-to-many or many-to-many secondary table and then aggregate, the result can be inflated by the join's multiplication. Explain the bug and two patterns to fix it.


Hint
COUNT DISTINCT, or restructure as EXISTS / aggregation subquery.


**Answer:** When the main table has N rows and the secondary table has on average K rows per main-table row, the joined relation has roughly N×K rows. If you aggregate (`COUNT(*)`, `SUM(...)`) on the joined relation grouped by main-table columns, the aggregate sees N×K rows instead of N, inflating counts and sums by factor K. The bug is most visible when K varies by row, producing unexpectedly large groups. Two fixes: (1) `COUNT(DISTINCT main.id)` to deduplicate by main-table key, which works for COUNT but is awkward for SUM (you cannot SUM DISTINCT amounts meaningfully). (2) Restructure as `WHERE EXISTS (SELECT 1 FROM secondary WHERE secondary.main_id = main.id AND predicate)`, which filters main rows without joining-then-aggregating; or aggregate the secondary table in a CTE first, then join the pre-aggregated result back. The second pattern is generally preferable because it preserves the main table's row identity and makes the aggregation semantics explicit.


**Q5.** What is the difference between `GROUP BY` and `DISTINCT`? When would you prefer each?


Hint
GROUP BY supports aggregation; DISTINCT does not. Behavior on unique columns is identical.


**Answer:** Without aggregate functions, `SELECT col GROUP BY col` and `SELECT DISTINCT col` are equivalent: both return the distinct values of `col`. Modern optimizers produce identical plans. The difference shows up when you add aggregates: `GROUP BY` allows you to compute per-group aggregates, while `DISTINCT` does not. Use `DISTINCT` when the only goal is uniqueness and you are not aggregating. Use `GROUP BY` when you are aggregating, or when you anticipate adding aggregates later. Stylistically, `GROUP BY` is also clearer in queries with joins, because it makes the partition explicit.


### Application Problems


**Q1.** Against the Helix BioData schema from Chapter 4, write a query that returns, per organization, the count of orders in January 2026, the count of orders in February 2026, the count of users with at least one order in January, and the total revenue across both months. Use FILTER.


Hint
JOIN orgs, users, orders. GROUP BY org. Use FILTER for the per-month metrics.


**Answer:**


```
SELECT o.id, o.name,
       COUNT(*) FILTER (WHERE ord.placed_at >= '2026-01-01' AND ord.placed_at &#x3C; '2026-02-01') AS jan_orders,
       COUNT(*) FILTER (WHERE ord.placed_at >= '2026-02-01' AND ord.placed_at &#x3C; '2026-03-01') AS feb_orders,
       COUNT(DISTINCT ord.user_id) FILTER (WHERE ord.placed_at >= '2026-01-01' AND ord.placed_at &#x3C; '2026-02-01') AS jan_users,
       SUM(ord.amount_cents) FILTER (WHERE ord.placed_at >= '2026-01-01' AND ord.placed_at &#x3C; '2026-03-01') AS two_month_revenue_cents
FROM orgs o
JOIN users u ON u.org_id = o.id
JOIN orders ord ON ord.user_id = u.id
WHERE ord.placed_at >= '2026-01-01' AND ord.placed_at &#x3C; '2026-03-01'
GROUP BY o.id, o.name
ORDER BY two_month_revenue_cents DESC;
```


The outer WHERE filters to the two-month window so the join is small. Each FILTER then further restricts to one month or to a specific condition. `COUNT(DISTINCT ord.user_id)` counts unique users per month per org.


*AI-collab sub-question.* Ask Cursor (or Claude Code) for "total order value per customer this year" against the Helix BioData schema. The LLM will almost always emit:


```
SELECT user_id, SUM(order_amount) AS total
FROM orders
WHERE placed_at >= '2026-01-01'
GROUP BY user_id;
```


Two things to verify. First, NULL handling: `SUM(order_amount)` returns NULL for groups where every `order_amount` is NULL, and the downstream dashboard may render that as a blank rather than `\$0`. Wrap with `COALESCE(SUM(order_amount), 0) AS total`. Second, the GROUP BY: if you SELECT `u.email` alongside `user_id` (because the dashboard needs a human label), the LLM often forgets to add `u.email` to GROUP BY and the query errors — or, worse, on a Postgres that has the functional-dependency relaxation, runs but ties you to a non-portable rule (§6.1). Diagnostic: count rows in `orders` matching the WHERE versus the sum of per-user counts in the result; they should be equal. Corrected query: `SELECT u.id, u.email, COALESCE(SUM(o.order_amount), 0) AS total FROM users u LEFT JOIN orders o ON o.user_id = u.id AND o.placed_at >= '2026-01-01' GROUP BY u.id, u.email`.


**Q2.** A "users without orders" query is the canonical anti-join. Write it three ways: with NOT EXISTS, with LEFT JOIN ... IS NULL, and (carefully) with NOT IN. Then explain why one of them is dangerous in production.


Hint
NOT IN fails when the subquery contains NULL.


**Answer:**


NOT EXISTS:


```
SELECT id, email FROM users u
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);
```


LEFT JOIN ... IS NULL:


```
SELECT u.id, u.email
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;
```


NOT IN:


```
SELECT id, email FROM users
WHERE id NOT IN (SELECT user_id FROM orders);
```


The NOT IN form is dangerous because if `orders.user_id` is nullable and contains any NULL, the entire result becomes empty. The predicate `id != NULL` evaluates to NULL, which propagates through the conjunction implicit in NOT IN, producing NULL for every row. WHERE drops NULL-valued rows. The fix: either use NOT EXISTS / LEFT JOIN, or ensure the subquery is NULL-free (`SELECT user_id FROM orders WHERE user_id IS NOT NULL`). The lesson: NOT IN is fine on hard-coded lists (`column NOT IN (1, 2, 3)`) but dangerous with subqueries unless you guarantee NULL-freedom.


**Q3.** Write a query that returns the median order amount per user. Use PERCENTILE_CONT in Postgres syntax.


Hint
PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount_cents).


**Answer:**


```
SELECT user_id,
       COUNT(*) AS order_count,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount_cents) AS median_cents,
       AVG(amount_cents) AS mean_cents
FROM orders
GROUP BY user_id
HAVING COUNT(*) >= 5
ORDER BY median_cents DESC;
```


`PERCENTILE_CONT(0.5)` is the continuous median: it interpolates between the two middle values for groups with even cardinality. `PERCENTILE_DISC(0.5)` is the discrete median: it returns one of the actual rows (the lower middle). The `HAVING COUNT(*) >= 5` filters out users with too few orders to compute a meaningful median.


Equivalent in BigQuery: `APPROX_QUANTILES(amount_cents, 100)[OFFSET(50)]` for an approximate median. In SQLite, use the `median()` aggregate from the `extension-functions` module or fall back to computing manually with window functions.


*AI-collab sub-question.* First ask Cursor: "Per product, how many orders did we see last quarter?" The LLM typically emits `SELECT product_id, COUNT(*) AS orders FROM order_items GROUP BY product_id`. Now ask the follow-up: "Change this to count distinct customers per product." A surprising fraction of the time the LLM will edit `COUNT(*)` to `COUNT(DISTINCT customer_id)` *but leave the FROM table as `order_items`*, which means it is now counting distinct customer IDs in the line-item table — fine if `order_items` has a `customer_id` column, badly wrong if the customer ID lives only on `orders` and a join is needed. The Common Misconception in §6.10 is exactly this confusion: `COUNT(DISTINCT x)` and `COUNT(*) ... GROUP BY x` are different shapes. Diagnostic: compare `COUNT(DISTINCT customer_id)` against `COUNT(*)` per product; if they are equal, every order has a unique customer (unlikely on a repeat-buyer product); if they differ wildly, the query may be reading the wrong table. Corrected: `SELECT oi.product_id, COUNT(DISTINCT o.customer_id) AS distinct_customers FROM order_items oi JOIN orders o ON o.id = oi.order_id WHERE o.placed_at >= '2026-01-01' GROUP BY oi.product_id`.


**Q4.** Write a query that returns user counts at four levels: per (country, signup_channel), per country, per signup_channel, and grand total. Use GROUPING SETS, and use the `GROUPING()` function to distinguish "all values aggregated" from "NULL value in the column."


Hint
GROUPING SETS with four groupings; GROUPING() flag for each column.


**Answer:**


```
SELECT
    CASE WHEN GROUPING(country) = 1 THEN '(all)' ELSE country END AS country,
    CASE WHEN GROUPING(signup_channel) = 1 THEN '(all)' ELSE signup_channel END AS channel,
    COUNT(*) AS user_count
FROM users
GROUP BY GROUPING SETS (
    (country, signup_channel),
    (country),
    (signup_channel),
    ()
)
ORDER BY GROUPING(country), GROUPING(signup_channel), country, channel;
```


Each row in the result is labeled `(all)` when the row aggregates over a column, or the actual value otherwise. The ORDER BY uses GROUPING() to put detailed rows first and aggregated rows last, which is the conventional presentation order. The same query can be written more compactly with `ROLLUP (country, signup_channel)` if you only want the hierarchical levels (without the per-channel aggregation across countries), or with `CUBE (country, signup_channel)` for the same four levels.


*AI-collab sub-question.* Ask Cursor: "Give me a single query that returns user counts by (country, signup_channel), by country alone, by signup_channel alone, and the grand total." LLMs frequently miss the GROUPING SETS syntax entirely; common failure modes include (a) emitting four separate queries `UNION ALL`-ed together with hand-written NULLs (which works but is verbose and easy to misalign), (b) writing `GROUP BY country, signup_channel WITH ROLLUP` in MySQL/BigQuery syntax that does not run on standard Postgres, or (c) writing `GROUP BY GROUPING SETS ((country, signup_channel), country, signup_channel, ())` — note the inner parentheses on the single-column sets are required by some engines and optional in others. Diagnostic: count rows in the result and verify it equals `(countries × channels) + countries + channels + 1`. If you see fewer rows, a grouping set is missing. Corrected query is the one above, with the explicit four-tuple `GROUPING SETS ((country, signup_channel), (country), (signup_channel), ())` and `GROUPING()` flags so legitimate NULL values are distinguished from "this column was aggregated over."


### Think Deeper


**Q1.** The chapter argues that JOINs combined with aggregates produce a common class of bugs (multiplying joins). Some teams adopt a policy: never aggregate directly on the result of a multi-table join; always aggregate in a CTE first. Argue for and against this policy.


**Discussion:** For: the policy prevents an entire bug class by forcing the engineer to think about aggregation grouping separately from join semantics. It also makes the query's structure more visible: the CTE that computes the aggregate is named, and downstream queries can join to it as if it were a table. The cost is a small amount of verbosity. Against: the policy is overbroad. Many aggregation-join queries are not multiplying (e.g., joining users to a one-to-many orders table and grouping by user is the canonical correct shape, and aggregating directly is fine). The policy would force engineers to write CTEs they do not need, adding noise. The deeper rule, which is more defensible than the policy: any time you aggregate after a JOIN, mentally trace the join's row-count expansion and verify your aggregation accounts for it. Some shops codify this as a code-review check rather than a hard rule; others trust senior engineers to spot the pattern. The strict policy is a useful training wheel for teams with many junior engineers and a history of multiplying-join bugs in production.


**Q2.** FILTER is a 2003 standard but only became widely available in the late 2010s. Many SQL practitioners reach for SUM(CASE WHEN ... THEN 1 ELSE 0 END) reflexively. Construct an argument for keeping the CASE pattern (for portability or readability) and an argument for switching to FILTER.


**Discussion:** Argument for keeping CASE: portability. Some engines do not support FILTER (older MySQL, older SQL Server). Code written with CASE runs everywhere. CASE also generalizes to multi-condition expressions (`CASE WHEN ... THEN 1 WHEN ... THEN 2 ELSE 0`), where FILTER is restricted to boolean predicates. Argument for switching to FILTER: readability. The intent of FILTER is immediately clear: "this aggregate counts only rows where the FILTER is true." CASE inside an aggregate requires the reader to recognize the pattern ("count of 1s and 0s is a count of trues"), which is one extra step of inference. FILTER also avoids the off-by-one bug of writing `SUM(CASE WHEN x THEN 1 END)` (no ELSE) when you wanted `SUM(CASE WHEN x THEN 1 ELSE 0 END)`; FILTER cannot produce that subtle bug. In 2026, all major engines except very old MySQL versions support FILTER; the portability argument is weak. Prefer FILTER unless you are writing for a specific engine that lacks it.


**Q3.** A team has a dashboard that joins five tables and aggregates. The query takes 30 seconds. A junior engineer rewrites it as five CTEs that each aggregate a subset of the data, then a final join over the CTEs; the rewrite takes 800 milliseconds. Explain three possible reasons the rewrite is faster.


**Discussion:** First, the rewrite may avoid the multiplying-join problem by aggregating each table first; the joined intermediate is smaller. Second, the rewrite may give the optimizer better hints about what to compute when; CTEs can be materialized (in Postgres, with `WITH ... AS MATERIALIZED`), forcing the optimizer to compute each CTE once and reuse it, which is sometimes faster than re-deriving the aggregation within a fused plan. Third, the rewrite may eliminate redundant work: a single big query may compute the same scan or sort multiple times if the optimizer cannot fuse it; named CTEs make the dependency explicit and may let the engine reuse intermediate results. The deeper observation is that the optimizer is not omniscient; how you structure your query matters. Senior practitioners learn when restructuring helps and when it does not, and they confirm with `EXPLAIN ANALYZE` rather than guessing.


## Chapter Summary


Aggregation collapses a relation by grouping columns into one row per group, with aggregate functions computed per group. The aggregate function family includes COUNT, SUM, AVG, MIN, MAX, plus engine-specific extensions (STRING_AGG, ARRAY_AGG, percentile functions). `COUNT(*)` vs `COUNT(column)` matters in LEFT JOIN contexts: `COUNT(*)` counts rows including NULL-padded ones, `COUNT(column)` ignores NULLs.


GROUP BY partitions the source relation; HAVING filters the resulting groups (aggregate-aware) while WHERE filters source rows (pre-aggregation). FILTER is the modern syntax for conditional aggregation, replacing SUM-CASE patterns. GROUPING SETS, ROLLUP, and CUBE enable multi-level aggregation in a single query.


The multiplying-join bug is when a many-to-many or one-to-many join inflates aggregates. Fixes: COUNT DISTINCT on the main key, EXISTS instead of JOIN, or aggregate in a CTE first. Thread C's Lie #4 (aggregation with mismatched grouping) manifests as exactly this kind of error in AI-generated SQL.


`COUNT(DISTINCT x)` and `COUNT(*) ... GROUP BY x` are different: the first is a scalar aggregate, the second is a relation. Window aggregates (Chapter 8) decorate without collapsing, when GROUP BY is too aggressive a reduction.


Chapter 7 closes Part II with subqueries, CTEs, and recursive CTEs. After Chapter 7, you will have the full querying core: selection, projection, join, aggregation, and recursive composition. Part III (Chapters 8–10) then adds the modern SQL surface: window functions, JSON, full-text and vector search.

© Socratopia — socratopia.app← PreviousJoins as Set OperationsNext →Subqueries, CTEs, and Recursive Queries•*Thread C's Lie #4 — aggregation with mismatched grouping — is now on the table, with three fixes: COUNT DISTINCT on the key, EXISTS instead of JOIN, or aggregate inside a CTE first. Want to head into CTEs and recursive queries together?

Download FreeSocratopia · No reading required · No language barrier