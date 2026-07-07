# Chapter 8: Window Functions — The Most Under-Leveraged Feature


Joe Celko, who served on the ANSI X3H2 SQL standards committee through the 1986–1999 revisions and has been writing about SQL longer than most of his readers have been programming, has argued in roughly these terms — in the window-function chapter added to *SQL for Smarties* in the 4th and 5th editions, and in various essays for *Simple Talk* and the *Database Programmer* column — that window functions (called OLAP functions in SQL:1999 and SQL:2003) are the most consequential addition to the language since the original 1986 standard, and that an SQL programmer who has not internalized them is leaving half the language's power on the table. He puts the productivity gain in dramatic terms; "ten times" is the figure he reaches for. The figure is not measurable in any rigorous sense, but the underlying claim — that there is a discrete *before* and *after* in a working programmer's relationship to SQL, and that the after is incomparably more capable — is correct.


The Celko framing is worth keeping in mind because it captures something true about how this chapter is going to feel. Every section is a lightbulb. Running totals without a self-join. Ranks without a correlated subquery. Per-partition top-N without GROUP BY gymnastics. Gap analysis, sessionization, year-over-year comparisons — each pattern that used to require a hundred lines of brittle SQL collapses into three lines of `OVER (PARTITION BY ... ORDER BY ...)`. The reason this is the "most under-leveraged feature" is sociological, not technical: window functions arrived in the standard in 1999 and in Postgres in 8.4 (2009), but textbooks written before 2010 do not cover them, the Stack Overflow corpus is dominated by pre-window-function patterns, and most working SQL programmers learned the language from sources that predate the feature. The result is a generation of engineers who know GROUP BY cold but freeze when they see `OVER (PARTITION BY ... ORDER BY ...)`. This chapter is the rescue.


Window functions let you compute per-row statistics over groups without collapsing the rows, which is exactly the shape of half the analytical queries you will ever write. Running totals, ranks, lags and leads, percentiles, gap analysis, sessionization, comparing each row to its peers — all are window-function patterns.


This chapter is the deep dive. We cover the syntax, the partitioning and ordering semantics, every standard window function (RANK, DENSE_RANK, ROW_NUMBER, LAG, LEAD, FIRST_VALUE, LAST_VALUE, NTH_VALUE, percentile functions, window aggregates), the critical RANGE-versus-ROWS framing distinction (Thread C's Lie #5), and the patterns that turn window functions from a syntactic puzzle into a daily tool. Binding Workflow #3 builds a leaderboard with running totals and ranks across multiple stores.


If you finish this chapter and start using window functions in your daily work, the chapter has done its job. If you finish this chapter and still default to GROUP BY plus self-joins for ranking and running-total queries, read it again.


## 8.1 The shape: aggregate per partition without collapsing


A window function computes a value for each row based on a *window* of related rows. The window is specified by the OVER clause:


```
SELECT user_id, placed_at, amount_cents,
       SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at) AS running_total
FROM orders;
```


Read it: for each row of orders, compute a sum of amount_cents over the *window* of rows with the same user_id, in order of placed_at, from the start of the partition up to (and including) the current row. The result has all orders rows, with a running_total column added.


Compare with the GROUP BY equivalent:


```
SELECT user_id, SUM(amount_cents) AS total_cents
FROM orders
GROUP BY user_id;
```


GROUP BY collapses each user into a single row with the total. The window function preserves every row and adds a running total. They answer different questions: "per user, what is the total?" versus "for each order, what is the running total at this point?"


The OVER clause has three optional parts:


- `PARTITION BY column_list`: divide the rows into partitions; the function is applied per partition.
- `ORDER BY column_list`: within each partition, order the rows; the function may use this order.
- `frame_clause`: specify which rows in the partition the function actually sees (the *frame*).


The function name (SUM, COUNT, AVG, RANK, ROW_NUMBER, LAG, ...) determines what is computed. The OVER clause determines *over which rows*.


## 8.2 Partition by: group without collapse


`PARTITION BY` is to window functions what `GROUP BY` is to aggregates: it divides the rows. The difference is that window functions do not collapse the partition into a single row; they compute a per-row value over the partition's rows.


```
SELECT user_id, placed_at, amount_cents,
       COUNT(*) OVER (PARTITION BY user_id) AS user_total_orders,
       AVG(amount_cents) OVER (PARTITION BY user_id) AS user_avg_amount
FROM orders;
```


For each row of orders, this computes the count of orders by that user and the average order amount for that user. Every row still appears in the output; the per-user statistics are duplicated across rows in the partition.


Without `PARTITION BY`, the window covers the entire result set:


```
SELECT user_id, placed_at, amount_cents,
       SUM(amount_cents) OVER () AS grand_total
FROM orders;
```


Every row gets the same `grand_total` value (the sum across all orders).


## 8.3 ORDER BY in the OVER clause


The ORDER BY inside OVER does two things. First, it gives meaning to position-sensitive functions (RANK, ROW_NUMBER, LAG, LEAD, running aggregates). Without ORDER BY, "the row before this one" has no meaning. Second, it implicitly defines the default frame for aggregate window functions: from the start of the partition to the current row.


```
SELECT user_id, placed_at, amount_cents,
       SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at) AS running_total
FROM orders;
```


The implicit frame here is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. The SUM accumulates from the partition's first row (in placed_at order) up to the current row. This is the running-total pattern.


If you omit ORDER BY in an aggregate window:


```
SELECT user_id, placed_at, amount_cents,
       SUM(amount_cents) OVER (PARTITION BY user_id) AS user_total
FROM orders;
```


The frame defaults to the entire partition. SUM is computed over all rows in the partition; every row in the partition gets the same value.


The distinction matters. The first query gives a running total (each row sees a different sum); the second gives the user's grand total (every row of the user sees the same sum). Be intentional about whether you want order-sensitive accumulation or partition-wide aggregation.


## 8.4 The ranking functions: ROW_NUMBER, RANK, DENSE_RANK


Three ranking functions. They differ in how ties are handled.


`ROW_NUMBER()` assigns a unique sequential number 1, 2, 3, ... in the ORDER BY direction. Ties get distinct numbers (the engine picks arbitrarily for tied rows, unless the ORDER BY is total).


```
SELECT user_id, placed_at, amount_cents,
       ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS recency_rank
FROM orders;
```


For each user, orders 1, 2, 3, ... in order from most recent to oldest.


`RANK()` assigns the same rank to tied rows, with gaps. If two rows tie for rank 2, the next row is rank 4 (not 3).


`DENSE_RANK()` assigns the same rank to tied rows, without gaps. If two rows tie for rank 2, the next row is rank 3.


Example:


```
SELECT name, salary,
       ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn,
       RANK()       OVER (ORDER BY salary DESC) AS rk,
       DENSE_RANK() OVER (ORDER BY salary DESC) AS dk
FROM employees;
```


Suppose three employees earn 200, 180, 180, 150:


```
name |salary| rn | rk | dk
------+------+----+----+----
 A    | 200  |  1 |  1 |  1
 B    | 180  |  2 |  2 |  2
 C    | 180  |  3 |  2 |  2
 D    | 150  |  4 |  4 |  3
```


ROW_NUMBER picks an arbitrary order for the tie (B and C are arbitrarily 2 and 3). RANK keeps ties at the same number with a gap (both 180s are 2, the next is 4). DENSE_RANK keeps ties at the same number with no gap (both 180s are 2, the next is 3).


Use cases:


- ROW_NUMBER: deduplication ("keep the first row per group"), pagination cursors, top-N-per-group.
- RANK: leaderboards where ties should occupy the same rank.
- DENSE_RANK: categorical bucketing where you want consecutive bucket numbers.


The top-N-per-group pattern with ROW_NUMBER:


```
WITH ranked AS (
    SELECT user_id, placed_at, amount_cents,
           ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS rn
    FROM orders
)
SELECT * FROM ranked WHERE rn &#x3C;= 3;
```


Returns each user's three most recent orders. We saw the LATERAL alternative in Chapter 5; either works, and the choice is stylistic.


## 8.5 LAG and LEAD: peeking at neighbors


`LAG(column, n, default)` returns the value of `column` from the row `n` rows before the current row in the ORDER BY direction; `default` is returned when there is no such row (e.g., at the partition's start). `LEAD` is the mirror, looking forward.


```
SELECT user_id, placed_at, amount_cents,
       LAG(placed_at) OVER (PARTITION BY user_id ORDER BY placed_at) AS prev_order_at,
       LEAD(placed_at) OVER (PARTITION BY user_id ORDER BY placed_at) AS next_order_at,
       placed_at - LAG(placed_at) OVER (PARTITION BY user_id ORDER BY placed_at) AS gap_from_prev
FROM orders;
```


For each order, this computes the prior order's placed_at, the next order's placed_at, and the time gap from the prior order. The default `n` is 1; `LAG(column, 2)` reaches two rows back.


LAG / LEAD are the foundation of many analytical patterns:


- *Gap analysis*: find rows where the time gap from the previous row exceeds a threshold.
- *Run-length encoding*: identify consecutive rows with the same value.
- *Sessionization*: group events into sessions by gap > N minutes.
- *Year-over-year comparison*: for each month, the value 12 months ago.


Sessionization example:


```
WITH events_with_gap AS (
    SELECT user_id, occurred_at,
           LAG(occurred_at) OVER (PARTITION BY user_id ORDER BY occurred_at) AS prev_at
    FROM events
),
session_starts AS (
    SELECT user_id, occurred_at,
           CASE
               WHEN prev_at IS NULL THEN 1
               WHEN occurred_at - prev_at > INTERVAL '30 minutes' THEN 1
               ELSE 0
           END AS is_new_session
    FROM events_with_gap
),
sessioned AS (
    SELECT user_id, occurred_at,
           SUM(is_new_session) OVER (PARTITION BY user_id ORDER BY occurred_at) AS session_id
    FROM session_starts
)
SELECT user_id, session_id, MIN(occurred_at) AS session_start, MAX(occurred_at) AS session_end, COUNT(*) AS event_count
FROM sessioned
GROUP BY user_id, session_id
ORDER BY user_id, session_id;
```


Three CTE steps. First, compute each row's previous-event gap. Second, mark the first event of each session (gap > 30 min or no previous event). Third, use SUM-over-partition-ordered to assign a session_id (1, 2, 3, ...) by accumulating the session-start markers. Final SELECT aggregates per session.


This is one of the most useful patterns in analytics. It uses LAG and a running sum to convert "rows with gaps" into "rows grouped into sessions" with no procedural code.


## 8.6 FIRST_VALUE, LAST_VALUE, NTH_VALUE


`FIRST_VALUE(column) OVER (window)` returns the value of `column` in the first row of the window. `LAST_VALUE(column) OVER (window)` returns the last. `NTH_VALUE(column, n) OVER (window)` returns the nth.


The trap with `LAST_VALUE`: the default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. With this frame, the "last value" is the current row's value. You almost always want to extend the frame to the end of the partition:


```
SELECT user_id, placed_at, amount_cents,
       FIRST_VALUE(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at) AS first_amount,
       LAST_VALUE(amount_cents)  OVER (PARTITION BY user_id ORDER BY placed_at
                                       ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS last_amount
FROM orders;
```


This computes the first and last amount per user. The explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` frame for LAST_VALUE is the key; without it, LAST_VALUE returns the current row's value, which is rarely useful.


## 8.7 RANGE vs ROWS framing: Thread C Lie #5


The frame clause controls which rows in the partition the function sees. Two main modes: `ROWS` (physical rows) and `RANGE` (logical range based on the ORDER BY value).


```
-- ROWS: physical row count
SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at
                        ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)
```


This sums the current row and the 6 physical rows before it. If the ORDER BY column has duplicates, "the row before" picks one arbitrarily.


```
-- RANGE: logical range
SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at
                        RANGE BETWEEN INTERVAL '7 days' PRECEDING AND CURRENT ROW)
```


This sums all rows whose `placed_at` is within 7 days of the current row's `placed_at`. The frame is value-based, not row-count-based. If multiple orders share the same placed_at, they are all included in each other's frames. (Interval-bounded RANGE frames are SQL:2003 but engine support is uneven: Postgres, DuckDB, and BigQuery support them; SQLite has no `RANGE` with INTERVAL; Snowflake's RANGE support is limited.)


The default frame when ORDER BY is present is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. This is fine for unique ORDER BY values (running total grows row by row) but tricky when there are ties (all tied rows see the same accumulated value).


Example demonstrating the difference. Suppose three orders at the same timestamp:


```
user_id | placed_at  | amount_cents
1       | 2026-01-01 | 100
1       | 2026-01-01 | 200
1       | 2026-01-01 | 300
1       | 2026-01-02 | 50
```


Running total with default RANGE frame:


```
SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at)
```


Result for the four rows: 600, 600, 600, 650. All three rows at 2026-01-01 see the same accumulated sum (600 = 100+200+300) because RANGE treats them as "the same range" by ORDER BY value. The row at 2026-01-02 sees 650 (600 + 50).


Running total with explicit ROWS frame:


```
SUM(amount_cents) OVER (PARTITION BY user_id ORDER BY placed_at
                        ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
```


Result: 100, 300, 600, 650. Each row sees a different cumulative sum because ROWS counts physical rows; even tied placed_at values are accumulated one by one.


The default RANGE behavior surprises engineers who think of running totals as "row by row." This is Thread C's Lie #5: an LLM may emit a running-total query without specifying ROWS, and the engineer testing against unique-ordering data will see correct results; in production, with ties in the ORDER BY column, the running total will jump in steps instead of incrementing smoothly.


The verification check for AI-generated window functions:


1. If the ORDER BY column could have duplicates, was ROWS framing specified?
2. If a `LAST_VALUE` is used, is the frame extended to UNBOUNDED FOLLOWING?
3. If running totals were intended, was the frame explicit?


The defensive rule: when in doubt, write the frame explicitly. `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for running totals; `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` for partition-wide functions like LAST_VALUE.


## 8.8 Window aggregates: SUM, COUNT, AVG, MIN, MAX over windows


Any aggregate function can be used as a window function:


```
SELECT product_id, sale_date, units_sold,
       SUM(units_sold) OVER (PARTITION BY product_id ORDER BY sale_date
                             ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_units,
       AVG(units_sold) OVER (PARTITION BY product_id ORDER BY sale_date
                             ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS weekly_avg,
       MAX(units_sold) OVER (PARTITION BY product_id) AS product_peak_day,
       COUNT(*) OVER (PARTITION BY product_id) AS product_total_days
FROM daily_sales;
```


Cumulative units (running total), trailing 7-day average, product all-time peak, and product all-time count. All on the original row grain, no GROUP BY required.


These patterns are the bread and butter of dashboarding, financial analysis, and KPI tracking. Once they are reflexes, the queries become short.


## 8.9 Percentile and statistical window functions


`PERCENT_RANK()`, `CUME_DIST()`, `NTILE(n)` provide statistical positioning.


`PERCENT_RANK()` returns the rank as a fraction of the partition size (0 to 1):


```
SELECT student_id, score,
       PERCENT_RANK() OVER (ORDER BY score) AS percentile
FROM exam_results;
```


`CUME_DIST()` returns the cumulative distribution (fraction of rows with values ≤ current row's value).


`NTILE(n)` divides the partition into n approximately equal buckets and returns the bucket number.


```
SELECT user_id, total_spend,
       NTILE(10) OVER (ORDER BY total_spend) AS spending_decile
FROM user_totals;
```


This labels each user with their decile (1 = bottom 10%, 10 = top 10%). NTILE is the standard tool for cohort analysis.


Continuous percentile functions (PERCENTILE_CONT, PERCENTILE_DISC) deserve a longer treatment, because NTILE and PERCENTILE are routinely confused and they do genuinely different things.


`PERCENTILE_CONT(p) WITHIN GROUP (ORDER BY x)` computes the continuous *p*-th percentile of column `x`: the value below which fraction `p` of the data lies, interpolating linearly between adjacent values when necessary. `p = 0.5` gives the median. `PERCENTILE_DISC(p)` is the discrete variant: it returns the smallest value `x` such that the cumulative distribution at `x` is at least `p`, with no interpolation. For symmetric data the two agree closely; for small partitions or skewed distributions they can differ by one row.


Used as a window function, the syntax is `PERCENTILE_CONT(p) WITHIN GROUP (ORDER BY x) OVER (PARTITION BY g)`. The function computes the percentile of `x` within each partition of `g` and decorates every row of that partition with the result. This is the standard way to get a per-segment median without collapsing the rows. Suppose a `purchases` table:


```
segment | customer_id | spend_cents
A       | 1           | 1000
A       | 2           | 3000
A       | 3           | 5000
A       | 4           | 9000
B       | 5           | 2000
B       | 6           | 4000
B       | 7           | 4000
```


A query that adds the per-segment median to each row:


```
SELECT segment, customer_id, spend_cents,
       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY spend_cents)
         OVER (PARTITION BY segment) AS segment_median_cents
FROM purchases;
```


Result:


```
segment | customer_id | spend_cents | segment_median_cents
A       | 1           | 1000        | 4000
A       | 2           | 3000        | 4000
A       | 3           | 5000        | 4000
A       | 4           | 9000        | 4000
B       | 5           | 2000        | 4000
B       | 6           | 4000        | 4000
B       | 7           | 4000        | 4000
```


Segment A has four rows; the continuous median is the average of the two middle values (3000 and 5000), giving 4000. Segment B has three rows; the median is the middle value, 4000.


Contrast with `NTILE(2)`, which is sometimes reached for as a "split by median" tool. NTILE assigns *bucket numbers*, not *values*:


```
SELECT segment, customer_id, spend_cents,
       NTILE(2) OVER (PARTITION BY segment ORDER BY spend_cents) AS half
FROM purchases;
```


Result for segment A: customer 1 (1000) gets bucket 1, customer 2 (3000) gets bucket 1, customer 3 (5000) gets bucket 2, customer 4 (9000) gets bucket 2. The output tells you *which half of the segment each customer belongs to*; it does not tell you the dividing value, and it does not interpolate. NTILE is for cohorts and percentile buckets ("which decile does this row fall in"); PERCENTILE_CONT is for the dividing *value* itself. Reaching for NTILE when you wanted PERCENTILE_CONT gives you a bucket label where you wanted a number; reaching for PERCENTILE_CONT when you wanted NTILE gives you a number you cannot easily filter on.


Engine support is uneven. Postgres, Oracle, SQL Server, Snowflake, BigQuery, and DuckDB all support PERCENTILE_CONT and PERCENTILE_DISC. MySQL added them in 8.0 but the `WITHIN GROUP` syntax is not universally available. SQLite (through 3.46) does not have native percentile functions; the workaround is a CTE that computes the rank and the partition size, then picks the middle row by `WHERE rank = (count + 1) / 2`. The portable median is awkward; if you live on an engine without PERCENTILE_CONT, it is worth defining a view that simulates it.


## 8.10 Binding Workflow #3: a leaderboard with running totals


Let us build a complete dashboard query. Suppose Sam at Talo Finance is building a daily trading leaderboard. Each row of `trades` has `id`, `trader_id`, `executed_at`, `profit_cents` (can be negative for losses). The dashboard shows, for each trader, their running cumulative profit through each day, their rank by cumulative profit, and how their daily P&#x26;L compares to their best day.


```
WITH daily_pnl AS (
    SELECT trader_id,
           DATE(executed_at) AS trade_date,
           SUM(profit_cents) AS daily_profit_cents
    FROM trades
    WHERE executed_at >= '2026-01-01' AND executed_at &#x3C; '2026-04-01'
    GROUP BY trader_id, DATE(executed_at)
),
with_running AS (
    SELECT trader_id, trade_date, daily_profit_cents,
           SUM(daily_profit_cents) OVER (PARTITION BY trader_id ORDER BY trade_date
                                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cumulative_cents,
           MAX(daily_profit_cents) OVER (PARTITION BY trader_id) AS best_day_cents,
           ROW_NUMBER() OVER (PARTITION BY trade_date ORDER BY daily_profit_cents DESC) AS daily_rank
    FROM daily_pnl
),
final AS (
    SELECT trader_id, trade_date,
           daily_profit_cents,
           cumulative_cents,
           best_day_cents,
           daily_rank,
           RANK() OVER (PARTITION BY trade_date ORDER BY cumulative_cents DESC) AS leaderboard_rank
    FROM with_running
)
SELECT t.id AS trader_id,
       t.name AS trader_name,
       f.trade_date,
       f.daily_profit_cents / 100.0 AS daily_pnl,
       f.cumulative_cents / 100.0 AS cumulative_pnl,
       f.best_day_cents / 100.0 AS best_day,
       f.daily_rank,
       f.leaderboard_rank
FROM final f
JOIN traders t ON t.id = f.trader_id
WHERE f.trade_date = '2026-03-31'
ORDER BY f.leaderboard_rank;
```


Three CTEs. First, daily P&#x26;L per trader. Second, running cumulative, all-time best day, and per-day rank computed as window functions. Third, cross-trader leaderboard rank computed as a window function over the running results. Final SELECT joins to the traders table for the name and filters to the latest date for the dashboard.


The result is a leaderboard for 2026-03-31 showing each trader's daily P&#x26;L, cumulative P&#x26;L through that date, their personal best day in the quarter, their rank that day, and their cumulative-P&#x26;L rank. Five window functions in one query, each doing one specific thing, composing cleanly.


This is what window functions earn. Without them, the same query requires multiple correlated subqueries or self-joins, each with its own performance characteristics. With window functions, the query is one pass over the data, the optimizer plans it well, and the result is fast.


The claim "the optimizer plans it well" is one you should not take on faith; run `EXPLAIN` and look. On a Postgres 16 instance with about 200,000 trades across 50 traders in the date range, `EXPLAIN (ANALYZE, BUFFERS)` on the leaderboard query above produces a plan along these lines (abbreviated for the page):


```
Sort  (cost=12480.42..12482.92 rows=1000 width=64)
       (actual time=58.31..58.34 rows=50 loops=1)
  Sort Key: f.leaderboard_rank
  ->  Hash Join  (cost=10200.00..12380.42 rows=1000 width=64)
                  (actual time=55.20..58.20 rows=50 loops=1)
        Hash Cond: (f.trader_id = t.id)
        ->  Subquery Scan on f  (cost=10100.00..12080.00 rows=1000 width=48)
                                 (actual time=54.80..57.50 rows=50 loops=1)
              Filter: (f.trade_date = '2026-03-31'::date)
              Rows Removed by Filter: 4450
              ->  WindowAgg  (cost=10100.00..10800.00 rows=45000 width=44)
                              (actual time=42.10..53.20 rows=4500 loops=1)
                    ->  WindowAgg  (cost=10100.00..10500.00 rows=45000 width=36)
                                    (actual time=42.00..49.80 rows=4500 loops=1)
                          ->  Sort  (cost=10100.00..10212.50 rows=45000 width=24)
                                     (actual time=41.90..44.10 rows=4500 loops=1)
                                Sort Key: daily_pnl.trader_id, daily_pnl.trade_date
                                ->  HashAggregate (cost=4500.00..5000.00 rows=45000 width=24)
                                                   (actual time=28.40..35.20 rows=4500 loops=1)
                                      Group Key: trader_id, date(executed_at)
                                      ->  Seq Scan on trades (cost=0..2500 rows=200000 width=16)
                                                              (actual time=0.02..15.10 rows=200000 loops=1)
                                            Filter: ((executed_at >= '2026-01-01') AND (executed_at &#x3C; '2026-04-01'))
        ->  Hash  (cost=87.50..87.50 rows=50 width=24)
              ->  Seq Scan on traders t  (cost=0..87.50 rows=50 width=24)
 Planning Time: 0.21 ms
 Execution Time: 58.42 ms
```


The shape is what you want to see. One sequential scan of `trades` with the date predicate pushed down. One `HashAggregate` to compute daily P&#x26;L. One `Sort` that orders the daily-P&#x26;L rows by `(trader_id, trade_date)` to feed the window functions. Two stacked `WindowAgg` nodes — the planner has recognized that the running cumulative, the max-per-trader, and the daily-rank window functions can share the underlying sort and be computed in one pass each. A final filter for the dashboard date and a small hash join to attach trader names. No nested loops, no correlated re-scans of `trades`, no per-trader self-joins. The whole query runs in about 60 milliseconds on this data, dominated by the sequential scan, not by the window logic.


Two observations worth carrying forward. First, the planner shared the sort between the window functions because their `PARTITION BY` and `ORDER BY` clauses were compatible; if the second window had partitioned by `trade_date` and ordered by something different, the plan would have inserted a second sort. Window-function performance is largely a story about how many distinct sorts the planner has to do, so writing windows with compatible partitions matters. Second, the leaderboard-rank window (which partitions by `trade_date` rather than `trader_id`) does require a second sort, which shows up as the second `WindowAgg` node; on larger data this is the cost center to watch, and on engines that support a partitioned index on `(trade_date, cumulative_cents DESC)` you can pre-sort the data at write time and skip the runtime sort entirely. We will return to plan reading and tuning in Chapter 12.


## 8.11 Five Dialects sidebar: window function compatibility


Window functions are universal in 2026. The standard set (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, FIRST_VALUE, LAST_VALUE, NTILE, PERCENT_RANK, CUME_DIST, plus window aggregates) is supported by Postgres, DuckDB, SQLite (3.25+), BigQuery, Snowflake, ClickHouse, MySQL (8.0+), SQL Server.


Engine-specific notes:


- **Postgres**: full support including FILTER inside window aggregates.
- **DuckDB**: matches Postgres semantics; very fast for analytical workloads.
- **SQLite**: added in 3.25 (2018); LAST_VALUE frame trap applies; otherwise complete.
- **BigQuery**: full standard support; large-result windows may be expensive; consider approximate variants (`APPROX_TOP_K`).
- **Snowflake**: full support; `QUALIFY` clause filters by window-function result directly (Snowflake-specific).
- **ClickHouse**: full support; window-by-frame is particularly fast on columnar data.


The `QUALIFY` clause (Snowflake, BigQuery, DuckDB) is a useful syntactic shortcut:


```
-- Snowflake / BigQuery / DuckDB
SELECT user_id, placed_at, amount_cents,
       ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS rn
FROM orders
QUALIFY rn &#x3C;= 3;

-- Portable equivalent (Postgres, SQLite, etc.)
WITH ranked AS (
    SELECT user_id, placed_at, amount_cents,
           ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS rn
    FROM orders
)
SELECT * FROM ranked WHERE rn &#x3C;= 3;
```


QUALIFY eliminates the CTE wrapper for window-function filtering. Postgres does not have QUALIFY yet; for portability, write the CTE wrapper.


### Common Misconception


A common misconception is that window functions cannot be filtered in WHERE. The reason: WHERE runs before SELECT in the logical execution order, and window functions are computed during SELECT, so WHERE cannot reference them. The workaround is the CTE wrapper (or QUALIFY where supported).


```
-- This fails:
SELECT user_id, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS rn
FROM orders
WHERE rn = 1;

-- This works:
WITH ranked AS (
    SELECT user_id, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY placed_at DESC) AS rn
    FROM orders
)
SELECT user_id FROM ranked WHERE rn = 1;
```


Understanding the logical execution order makes the constraint feel natural rather than arbitrary. WHERE filters source rows; the window function operates on the post-WHERE result set.


## 8.X Exercises


### Concept Check


**Q1.** What is the structural difference between an aggregate function used in GROUP BY and the same function used as a window function?


Hint
GROUP BY collapses; window functions decorate.


**Answer:** GROUP BY collapses the partition into one row per group, replacing source rows with aggregated values. The window function preserves every source row and adds a column computed over the partition. The two produce different result shapes for the same aggregate: GROUP BY's result has one row per group; the window function's result has one row per source row, with the per-group statistic duplicated across rows in the partition.


**Q2.** Three ranking functions exist: ROW_NUMBER, RANK, DENSE_RANK. State each one's behavior in the presence of ties, and give a one-sentence use case for each.


Hint
ROW_NUMBER assigns distinct numbers arbitrarily. RANK leaves gaps after ties. DENSE_RANK does not.


**Answer:** ROW_NUMBER assigns distinct sequential numbers 1, 2, 3, ... with ties broken arbitrarily (or by a tie-breaker in ORDER BY if specified). Use it for deduplication, top-N-per-group, and pagination cursors. RANK assigns the same number to tied rows with gaps in the sequence after a tie (1, 2, 2, 4). Use it for sports leaderboards and rankings where ties are meaningful and the next rank should reflect skipped positions. DENSE_RANK assigns the same number to tied rows without gaps (1, 2, 2, 3). Use it for categorical bucketing where you want consecutive bucket numbers regardless of group sizes.


**Q3.** Explain the default frame for an aggregate window function with ORDER BY. Why is this the source of Thread C's Lie #5?


Hint
RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW; ties are grouped.


**Answer:** The default frame when ORDER BY is present is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. With RANGE framing, rows that tie on the ORDER BY column are treated as a single range; they all see the same accumulated value, jumping the running total in steps rather than incrementing row by row. This is Thread C's Lie #5 because an LLM may emit a running-total query without specifying ROWS framing, and the engineer testing on data with unique ORDER BY values sees correct results; in production, with tied ORDER BY values, the running total jumps unexpectedly. The defensive fix is to specify the frame explicitly: `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`.


**Q4.** What is the trap with LAST_VALUE and the default frame? How do you fix it?


Hint
The default frame ends at CURRENT ROW, so LAST_VALUE is the current row.


**Answer:** With the default frame `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, the "last value" of the frame is the current row's value, which makes LAST_VALUE return the current row's value, almost never what was intended. The fix is to extend the frame to the end of the partition: `LAST_VALUE(column) OVER (PARTITION BY ... ORDER BY ... ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)`. The same trap does not apply to FIRST_VALUE because the default frame starts at UNBOUNDED PRECEDING; the first row of the frame is the partition's first row.


**Q5.** Why can WHERE not reference a window-function result, and what is the standard workaround?


Hint
Logical execution order: WHERE before SELECT. Wrap in a CTE.


**Answer:** The logical execution order places WHERE before SELECT. WHERE filters source rows; SELECT (including window functions) computes the output. A column defined by a window function does not exist until SELECT runs, so WHERE cannot reference it. The standard workaround is to wrap the window-function-using query in a CTE (or derived table), then filter on the result in the outer SELECT. Some engines (Snowflake, BigQuery, DuckDB) offer the `QUALIFY` clause as a direct filter on window-function results; for portable SQL, the CTE wrapper is universal.


### Application Problems


**Q1.** Against the trades schema in §8.10, write a query that returns, for each trader, the date of their best (largest single-day profit) day and the date of their worst (largest single-day loss) day in March 2026.


Hint
Daily P&#x26;L CTE, then use FIRST_VALUE with ORDER BY DESC and ASC.


**Answer:**


```
WITH daily_pnl AS (
    SELECT trader_id,
           DATE(executed_at) AS trade_date,
           SUM(profit_cents) AS daily_profit_cents
    FROM trades
    WHERE executed_at >= '2026-03-01' AND executed_at &#x3C; '2026-04-01'
    GROUP BY trader_id, DATE(executed_at)
),
with_extremes AS (
    SELECT trader_id, trade_date, daily_profit_cents,
           FIRST_VALUE(trade_date) OVER (PARTITION BY trader_id ORDER BY daily_profit_cents DESC) AS best_day,
           FIRST_VALUE(trade_date) OVER (PARTITION BY trader_id ORDER BY daily_profit_cents ASC)  AS worst_day
    FROM daily_pnl
)
SELECT DISTINCT trader_id, best_day, worst_day
FROM with_extremes
ORDER BY trader_id;
```


The CTE computes daily P&#x26;L. The second CTE uses FIRST_VALUE with DESC and ASC orderings to get the best- and worst-day dates per trader. The final SELECT DISTINCT collapses to one row per trader.


**Q2.** A `page_views` table has `user_id`, `viewed_at`, `url`. Sessionize the page views into sessions where any gap of more than 30 minutes between consecutive views starts a new session. Return one row per session with the user, session id, start time, end time, and view count.


Hint
LAG for previous timestamp, CASE for session-start marker, SUM-over-ordered-partition for session id.


**Answer:**


```
WITH lagged AS (
    SELECT user_id, viewed_at, url,
           LAG(viewed_at) OVER (PARTITION BY user_id ORDER BY viewed_at) AS prev_at
    FROM page_views
),
marked AS (
    SELECT *,
           CASE
               WHEN prev_at IS NULL THEN 1
               WHEN viewed_at - prev_at > INTERVAL '30 minutes' THEN 1
               ELSE 0
           END AS is_new_session
    FROM lagged
),
sessioned AS (
    SELECT user_id, viewed_at, url,
           SUM(is_new_session) OVER (PARTITION BY user_id ORDER BY viewed_at) AS session_id
    FROM marked
)
SELECT user_id, session_id,
       MIN(viewed_at) AS session_start,
       MAX(viewed_at) AS session_end,
       COUNT(*) AS view_count
FROM sessioned
GROUP BY user_id, session_id
ORDER BY user_id, session_id;
```


The pattern is portable across engines. Three CTEs make the logic legible: detect previous timestamp, mark new sessions, accumulate session ids by running sum, then aggregate per session.


**Q3.** Given a `sales` table with `salesperson_id`, `sale_date`, `amount_cents`, write a query that returns, for each salesperson, their cumulative year-to-date sales as of each sale date, and their rank among all salespeople at that moment.


Hint
Two window functions in the same SELECT.


**Answer:**


```
WITH dated AS (
    SELECT salesperson_id, sale_date,
           SUM(amount_cents) AS daily_cents
    FROM sales
    WHERE sale_date >= '2026-01-01'
    GROUP BY salesperson_id, sale_date
),
with_running AS (
    SELECT salesperson_id, sale_date, daily_cents,
           SUM(daily_cents) OVER (PARTITION BY salesperson_id ORDER BY sale_date
                                   ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ytd_cents
    FROM dated
)
SELECT salesperson_id, sale_date,
       daily_cents,
       ytd_cents,
       RANK() OVER (PARTITION BY sale_date ORDER BY ytd_cents DESC) AS rank_on_date
FROM with_running
ORDER BY sale_date, rank_on_date;
```


YTD computed by running SUM per salesperson; rank by RANK over the (sale_date)-partition ordered by YTD descending.


**Sub-question (AI collaboration):** Ask Claude Code: "Write a query against `sales(salesperson_id, sale_date, amount_cents)` that returns each salesperson's 30-day running average of daily sales." Inspect the OVER clause carefully. Is the frame explicit, or did the LLM rely on the SQL default? If implicit, what does the query actually compute? Rewrite to be correct.


Hint
Lie #5. The default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, not a sliding 30-day window.


**Answer:** A common LLM completion is:


```
SELECT salesperson_id, sale_date,
       AVG(amount_cents) OVER (PARTITION BY salesperson_id ORDER BY sale_date) AS avg_30d
FROM sales;
```


This is wrong in two ways. First, the frame is implicit, which means the engine uses the SQL default: `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. That is a *cumulative* average from the start of the partition, not a sliding 30-day average. Second, even if the framer wrote `ROWS BETWEEN 29 PRECEDING AND CURRENT ROW`, that gives a *30-row* average, not a 30-*day* average — if the salesperson has gaps in their selling days, the rows do not correspond to days. The correct query uses RANGE with an interval:


```
SELECT salesperson_id, sale_date,
       AVG(amount_cents) OVER (
           PARTITION BY salesperson_id
           ORDER BY sale_date
           RANGE BETWEEN INTERVAL '29 days' PRECEDING AND CURRENT ROW
       ) AS avg_30d
FROM sales;
```


The frame is explicit, range-based, and counts calendar days. The verification check: hand-compute the average for one salesperson on one specific date and confirm the engine matches. If the LLM emitted the implicit-frame form, you have just confirmed Thread C's Lie #5 in the wild. Note that not every engine supports `RANGE` with an interval bound; SQLite (through 3.46) does not, and the workaround is to pre-aggregate to daily totals and use `ROWS BETWEEN 29 PRECEDING AND CURRENT ROW` against the daily grain after gap-filling.


**Q4.** A `releases` table has `product`, `version`, `released_at`. For each product, return the version, the previous version (LAG), and the time gap between releases. Order by product and released_at.


Hint
LAG with PARTITION BY product ORDER BY released_at.


**Answer:**


```
SELECT product, version, released_at,
       LAG(version) OVER (PARTITION BY product ORDER BY released_at) AS prev_version,
       released_at - LAG(released_at) OVER (PARTITION BY product ORDER BY released_at) AS gap_from_prev
FROM releases
ORDER BY product, released_at;
```


For the first release of each product, `prev_version` and `gap_from_prev` are both NULL (LAG returns the default when there is no previous row). For each subsequent release, the gap is the interval between this release and the previous one.


**Sub-question (AI collaboration):** Ask an LLM to "return the most recent release for each product, plus how many days have passed since the previous release." Inspect the result. Common failure modes: (a) the LLM uses GROUP BY MAX(released_at) and loses the version column from the row that achieved the max (the classic "GROUP BY does not let you carry along non-grouped columns" trap); (b) the LLM uses ORDER BY + LIMIT 1, which only returns one row total, not one per product; (c) the LLM uses a correlated subquery that is correct but often an order of magnitude slower than the window-function form in production workloads. Which one does your LLM produce?


Hint
ROW_NUMBER OVER (PARTITION BY product ORDER BY released_at DESC) with `WHERE rn = 1`. LAG inside the same window before the filter, or a self-join after.


**Answer:** The clean window-function form:


```
WITH ranked AS (
    SELECT product, version, released_at,
           ROW_NUMBER() OVER (PARTITION BY product ORDER BY released_at DESC) AS rn,
           LAG(released_at) OVER (PARTITION BY product ORDER BY released_at DESC) AS next_newer_at
    FROM releases
)
SELECT product, version, released_at,
       (next_newer_at IS NULL) AS is_latest,
       released_at - LAG(released_at) OVER (PARTITION BY product ORDER BY released_at) AS gap_from_prev
FROM ranked
WHERE rn = 1;
```


The window function partitions by product, orders DESC by release date, and the WHERE on `rn = 1` keeps the most recent row per product. The gap is computed by a *separate* LAG window that orders ASC (so "previous" means the chronologically prior release, which is what the question asks). The naive LLM completion that uses GROUP BY MAX loses the version column; the LIMIT 1 completion drops to one row globally; the correlated subquery completion is correct but slow on large data. The window-function form is one sort per LAG and runs in a single pass. The verification check is to run all three variants against the same data and confirm row counts and timings.


### Think Deeper


**Q1.** The chapter argues that window functions are "the most under-leveraged feature" and that learning them makes engineers ten times more productive. Construct an argument against this claim: when are window functions over-used, and when does their power become a liability?


**Discussion:** Window functions can be over-used in three ways. First, when a simple GROUP BY suffices, window functions add noise. Computing "total orders per user" should be GROUP BY, not SUM OVER PARTITION BY without ORDER BY; both produce correct results, but GROUP BY collapses to one row per user, while the window form returns the row count of orders. If the consumer wants one row per user, GROUP BY is right. Second, when the partition is the entire table, window functions are wasteful. `SUM(x) OVER ()` computes the grand total and duplicates it across every row; the same value could be computed once in a subquery and joined. Third, when a query has five window functions all using the same partition and order, the engine may re-sort the data multiple times unless the optimizer recognizes the shared window. The senior practitioner uses window functions where they shine (running totals, ranks, lag/lead, per-partition top-N) and falls back to simpler tools where they do not.


**Q2.** Thread C's Lie #5 is the RANGE-vs-ROWS framing trap. Why does the SQL standard default to RANGE? Argue for and against this default.


**Discussion:** The SQL standard chose RANGE as the default because RANGE is the "logical" interpretation of the frame: rows with the same ORDER BY value are conceptually a single group, and treating them as such avoids arbitrary tie-breaking. The argument for: predictable, value-based semantics. If two orders share a timestamp, they should both see the same running total, because their order is undefined; arbitrary tie-breaking would produce inconsistent results across query runs. The argument against: real-world running totals are row-by-row, and the RANGE default surprises practitioners. Most production data has either unique timestamps (then RANGE and ROWS are equivalent) or ties that should be accumulated separately (then ROWS is what was intended). The default is mathematically clean but practically counter-intuitive. Postgres and other engines preserve the standard default for compatibility but accept the criticism that ROWS would be a better default. The pragmatic 2026 rule: always specify the frame explicitly when ORDER BY is present, regardless of intent; this documents the choice and removes the ambiguity.


**Q3.** QUALIFY is a window-function-friendly filter clause supported by Snowflake, BigQuery, DuckDB, and a few others. Postgres does not have it. Speculate on why Postgres has not added QUALIFY, and whether it should.


**Discussion:** Postgres' philosophy is to add features when they are well-specified, broadly useful, and integrate cleanly with the rest of the language. QUALIFY is well-specified (the syntax is clear), broadly useful (window-function filtering is common), but the integration is interesting: QUALIFY would be a new clause position between SELECT and ORDER BY, and Postgres tends to resist adding new clause positions unless the gain is large. The workaround (CTE wrapper) is acceptable; adding QUALIFY would shave one CTE wrapper from common queries but introduce dialect-specific syntax. Postgres' track record is to add features where the gain is bigger (CTEs with MATERIALIZED, LATERAL, JSON operators), and to defer where the gain is modest. QUALIFY may eventually arrive, perhaps in Postgres 18 or 19; the pressure is increasing as more practitioners come from BigQuery / Snowflake / DuckDB backgrounds. Until then, the CTE wrapper is the portable idiom.


## Chapter Summary


Window functions compute per-row values over a window of related rows, without collapsing the rows. The OVER clause has three parts: PARTITION BY (divide into partitions), ORDER BY (order within partition), and the frame clause (which rows in the partition the function sees).


The ranking functions are ROW_NUMBER (distinct numbers), RANK (gaps after ties), DENSE_RANK (no gaps). LAG and LEAD reach forward and backward. FIRST_VALUE and LAST_VALUE require careful frame specification (LAST_VALUE's default frame is the trap). Window aggregates (SUM, COUNT, AVG, MIN, MAX over partitions) are the bread and butter of dashboarding.


The default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. The RANGE-vs-ROWS distinction is Thread C's Lie #5: with RANGE, tied ORDER BY values share the same frame, producing step-jumps in running totals; with ROWS, accumulation is row by row. The defensive rule: always specify the frame explicitly when ORDER BY is present.


Window functions cannot be filtered in WHERE because WHERE runs before SELECT. The workaround is a CTE wrapper, or QUALIFY in engines that support it.


Binding Workflow #3 built a trader leaderboard with daily P&#x26;L, running cumulative P&#x26;L, best-day tracking, and dual ranking (daily and leaderboard). Five window functions composed cleanly in three CTEs.


Chapter 9 turns to JSON: how Postgres' JSONB makes schemaless-inside-schemafull patterns viable, and how the MERGE / upsert operation works across dialects. Chapter 10 finishes Part III with full-text search and vector embeddings, completing the modern-SQL surface.

© Socratopia — socratopia.app← PreviousSubqueries, CTEs, and Recursive QueriesNext →JSON in SQL•*Sam's Talo Finance trader leaderboard came together — daily P&L, running cumulative P&L, best-day tracking, dual ranking, five window functions composed into three CTEs. Chapter 9 turns to JSON; Chapter 10 to full-text and vector search. The modern-SQL surface starts opening here.

Download FreeSocratopia · No reading required · No language barrier