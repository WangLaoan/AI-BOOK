# Chapter 8: Advanced SQL — Subqueries, Views, and Window Functions


> **A note on exercise style.** Starting with this chapter, exercises no longer come with inline answers. In Chapters 1–7 we wrote out full solutions so you could verify your understanding of foundational material (relations, SQL syntax, ER, normalization). From Chapter 8 onward, the material is richer and has more defensible approaches; working through exercises *without* the answer at the bottom of the page — then discussing your reasoning with the Socratopia AI companion, a study partner, or in a workshop — is where the learning actually happens. The companion has access to the reference solutions and can guide you toward them Socratically rather than hand them over. Resist the temptation to look up the "right answer"; the point is the path.


Chapter 4 taught the shape of a SELECT statement: FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. That vocabulary answers "give me rows that match these conditions and aggregate them this way." It does not, by itself, answer questions that require comparing a row to *another* row in the same result, or reusing a query as if it were a table, or computing a running total.


This chapter adds three instruments that turn SQL from a filtering language into an analytical language: **subqueries**, **views**, and **window functions**. Each one pays a price. Subqueries give us composability but can explode in cost if the optimizer cannot flatten them. Views give us abstraction but can hide performance cliffs behind innocent-looking names. Window functions give us cross-row computation but force the engine to sort or partition the data in ways a plain GROUP BY does not.


We stay with the same university schema from Chapter 7, and we will write queries that foreshadow what the optimizer will do with them in Chapter 12.


## 8.1 Why We Need More Than SELECT-FROM-WHERE


Consider three questions a registrar might ask.


1. "List every student whose GPA is above the average GPA of their department."
2. "For each course, show the enrollment in the previous semester next to the enrollment this semester."
3. "Give me the top three students per department by GPA."


Try to write the first one with only the Chapter 4 vocabulary. You need the average GPA *per department* (a GROUP BY aggregate), and then you need to compare each student's GPA to that aggregate. But GROUP BY collapses rows — if you group by department, you lose the individual students. If you do not group, you cannot compute the per-department average. You are stuck.


SQL's answer to questions like these is to let a query appear *inside* another query. That inner query — a **subquery** — is what we build first.


### Common Misconception


Beginners often think a subquery is always more expensive than the "equivalent" JOIN. This is true in some dialects and false in others. PostgreSQL, MySQL 8, and SQL Server all routinely flatten subqueries into joins during optimization. The cost difference between `WHERE id IN (SELECT ...)` and `INNER JOIN (...)` is often zero after the planner is done with it. Do not choose syntax based on folklore; read `EXPLAIN`.


## 8.2 Scalar, Row, and Table Subqueries


A subquery returns a value. The shape of that value determines where it can appear.


### Definition: Scalar subquery


A **scalar subquery** returns exactly one column and at most one row. It may appear anywhere a single value is expected — in SELECT expressions, in WHERE comparisons, in ORDER BY.


```
SELECT s.id, s.name,
       (SELECT AVG(grade) FROM Enrollments WHERE student_id = s.id) AS gpa
FROM Students s;
```


For each student row, the scalar subquery runs and yields one average. If the inner query accidentally returned two rows, the database would raise a runtime error — "subquery returned more than 1 row."


### Definition: Row subquery


A **row subquery** returns one row with multiple columns. It is compared against a tuple.


```
SELECT * FROM Students
WHERE (year, major) = (SELECT year, major FROM Students WHERE id = 42);
```


Row subqueries are elegant but uncommon. Most dialects implement them; tune for readability.


### Definition: Table subquery


A **table subquery** returns a full relation and must appear in a context where a table makes sense: inside FROM, inside IN, inside EXISTS, inside ANY/ALL.


```
SELECT d.name, t.avg_gpa
FROM Departments d
JOIN (
  SELECT s.dept_id, AVG(e.grade) AS avg_gpa
  FROM Students s JOIN Enrollments e ON s.id = e.student_id
  GROUP BY s.dept_id
) AS t ON d.id = t.dept_id;
```


The table subquery in the FROM clause is often called an **inline view** or a **derived table**. The alias `AS t` is mandatory — a table without a name has no columns anyone can reference.


### Tradeoff: placement and reuse


A table subquery in FROM runs once and produces a result the outer query scans. A scalar subquery in SELECT *may* run once per outer row. "May," because the optimizer sometimes lifts constant subqueries out. When the subquery depends on the outer row, the optimizer has less freedom — which brings us to correlation.


## 8.3 Correlated Subqueries


A subquery is **correlated** if it references a column from the enclosing query. The inner query cannot run to completion until it knows the outer row.


```
SELECT s.id, s.name
FROM Students s
WHERE s.gpa > (
  SELECT AVG(s2.gpa)
  FROM Students s2
  WHERE s2.dept_id = s.dept_id      -- correlation
);
```


Read that as: "For each student `s`, check whether `s`'s GPA exceeds the average of the department `s` belongs to."


### Definition: Correlation


A subquery is **correlated** when it refers to at least one column or alias from the outer query's FROM list. A subquery with no such reference is **uncorrelated** — it can be evaluated once and its result substituted.


### The naive execution cost


The obvious way to execute a correlated subquery is to run it once per outer row. Ten thousand students means ten thousand runs of the inner query. Each run scans or indexes into `Students`. That is potentially $O(n^2)$
Modern optimizers often rewrite the correlated subquery into a join against a pre-aggregated subquery:


```
SELECT s.id, s.name
FROM Students s
JOIN (
  SELECT dept_id, AVG(gpa) AS dept_avg FROM Students GROUP BY dept_id
) d ON s.dept_id = d.dept_id
WHERE s.gpa > d.dept_avg;
```


This runs in $O(n)$
### Common Misconception


"Correlated subqueries are always slow, so use JOINs." The truth is narrower: **un-rewritten** correlated subqueries are slow. When the planner rewrites them, performance is identical. The fix is to read the plan, not to avoid the syntax.


### When Decorrelation Fails


Decorrelation is not always possible. The optimizer cannot flatten a correlated subquery into a join in several cases:


**1. Subquery uses LIMIT or OFFSET.**


```
SELECT s.id FROM Students s
WHERE s.id = (
  SELECT e.student_id FROM Enrollments e
  ORDER BY e.enrolled_at DESC
  LIMIT 1
);
```


The `LIMIT 1` means the inner query depends on which rows are returned, which changes per-outer-row context. Decorrelation would need to pre-compute "the last-enrolled student for each outer row," which is not a simple group-by — it's a per-group top-N. Some optimizers (PostgreSQL 14+) can handle this with lateral joins; older ones cannot.


**2. Non-deterministic function inside the correlated subquery.**


```
-- Each outer row must get a different random threshold; cannot pre-compute once.
SELECT s.name FROM Students s
WHERE s.gpa > (
  SELECT AVG(g.score) * (1 + random() * 0.1)   -- ← random() inside the subquery
  FROM Grades g
  WHERE g.student_id = s.id
);
```


The `random()` inside the subquery means the result must differ each time the inner query runs. If the planner decorrelated this into a pre-aggregated join, it would compute `random()` once (at the wrong granularity), changing the per-row semantics. Note: `random()` in the *outer* WHERE clause (not inside the subquery) would not prevent decorrelation — the optimizer only cares about what is inside the correlated subquery itself.


**3. Scalar subquery in SELECT that returns NULL on no-match.**


```
SELECT s.name, (SELECT MAX(g.score) FROM Grades g WHERE g.student_id = s.id) AS best
FROM Students s;
```


This is almost always decorrelated by modern planners (PostgreSQL converts it to a LEFT JOIN with aggregation). But if the inner query has multiple correlated predicates that prevent a clean join condition, some planners fall back to per-row evaluation. Always check the plan.


**The diagnostic rule:** If `EXPLAIN ANALYZE` shows `(cost=…) (actual rows=N, loops=M)` where M equals the number of outer rows and the inner operator is a full scan, decorrelation has not occurred — each outer row is running the full inner query. Rewrite manually as a pre-aggregated join and compare.


## 8.4 EXISTS vs IN vs JOIN — the NULL minefield


Three common ways to express "student has at least one enrollment":


```
-- A: EXISTS
SELECT s.* FROM Students s
WHERE EXISTS (SELECT 1 FROM Enrollments e WHERE e.student_id = s.id);

-- B: IN
SELECT s.* FROM Students s
WHERE s.id IN (SELECT student_id FROM Enrollments);

-- C: JOIN + DISTINCT
SELECT DISTINCT s.* FROM Students s JOIN Enrollments e ON e.student_id = s.id;
```


When `Enrollments.student_id` is declared NOT NULL and has a foreign key to `Students`, all three return identical results and plans after optimization. They diverge — sometimes shockingly — when NULLs are possible.


### The NULL trap in NOT IN


Suppose `Enrollments.student_id` can be NULL (bad schema, but people ship it). Consider:


```
SELECT s.* FROM Students s
WHERE s.id NOT IN (SELECT student_id FROM Enrollments);
```


If *any* row in `Enrollments` has `student_id = NULL`, this query returns **zero rows**. Not "all students without enrollments" — zero. The reason is three-valued logic (Chapter 3): `s.id NOT IN (..., NULL, ...)` reduces to `s.id &#x3C;> NULL AND ...`, and any comparison with NULL yields UNKNOWN, which the WHERE clause treats as false.


NOT EXISTS has no such trap:


```
SELECT s.* FROM Students s
WHERE NOT EXISTS (SELECT 1 FROM Enrollments e WHERE e.student_id = s.id);
```


EXISTS checks for the presence of rows; no NULL comparison is performed.


### Definition: Rule of thumb


Use **EXISTS / NOT EXISTS** for existence checks. They are NULL-safe and almost always optimize to the same plan as a semi-join. Use **IN** for checking membership against a finite, NULL-free list. Reserve **JOIN + DISTINCT** for when you actually need columns from the joined table.


### Tradeoff


EXISTS can stop reading as soon as the first matching row is found (a semi-join). JOIN must build the full join result and then de-duplicate it. For tables with many matching rows per outer row, EXISTS is often cheaper. The optimizer will usually convert between them, but giving it a hint through idiomatic syntax never hurts.


## 8.5 Common Table Expressions (CTEs)


A **Common Table Expression** is a named subquery that lives at the top of a query.


```
WITH dept_avg AS (
  SELECT dept_id, AVG(gpa) AS gpa FROM Students GROUP BY dept_id
)
SELECT s.id, s.name, s.gpa, d.gpa AS dept_gpa
FROM Students s JOIN dept_avg d ON s.dept_id = d.dept_id
WHERE s.gpa > d.gpa;
```


CTEs improve readability. They let you name an intermediate result and use it multiple times in one statement. They also allow **recursion**, which plain subqueries cannot express.


### Definition: Recursive CTE


A **recursive CTE** computes a fixed point: start from a base case, repeatedly apply a recursive case, and stop when no new rows are produced.


```
-- Prerequisite chain: course → its prerequisites → their prerequisites → ...
WITH RECURSIVE prereq_chain(course_id, prereq_id, depth) AS (
    SELECT course_id, prereq_id, 1
    FROM Prerequisites
  UNION ALL
    SELECT p.course_id, pr.prereq_id, c.depth + 1
    FROM prereq_chain c JOIN Prerequisites p ON c.prereq_id = p.course_id
)
SELECT * FROM prereq_chain;
```


The recursion stops when `Prerequisites` has no further ancestors to contribute. Graph traversals, organizational hierarchies, bill-of-materials expansions — all naturally expressed here.


### Tradeoff: CTE materialization


Different databases treat CTEs differently. PostgreSQL, before version 12, *always* materialized the CTE — it ran, wrote its result to a temporary structure, and the outer query read it back. This "fence" prevented the optimizer from pushing predicates down into the CTE, and a CTE that appeared cleaner was often slower than the inline subquery. Version 12 changed the default: non-recursive CTEs are inlined unless you write `WITH x AS MATERIALIZED (...)`. MySQL 8 and SQL Server inline by default as well. Know your engine's version.


### Common Misconception


"CTEs are always faster than subqueries." Sometimes they are slower because of materialization fences. Sometimes identical. Use CTEs for clarity and recursion; trust the optimizer for the rest, and verify with EXPLAIN when performance matters.


## 8.6 Views


A **view** is a named SELECT statement that behaves like a table.


```
CREATE VIEW active_students AS
SELECT s.id, s.name, s.dept_id, s.year
FROM Students s
WHERE s.status = 'active';

SELECT * FROM active_students WHERE dept_id = 3;
```


The engine does not store the result of a view. When you query the view, the engine substitutes the view's definition into your query and optimizes the combined statement. The substitution is called **view expansion** or **inlining**.


### What views are for


1. **Abstraction.** A complex join over six tables can be packaged as `enrollment_summary`. Application code reads one view.
2. **Access control.** Grant a user SELECT on `active_students` without granting SELECT on the full `Students` table. The view filters columns and rows the user is not allowed to see.
3. **Schema evolution.** Rename a column? Add a view with the old name that maps to the new one. Clients keep working while you migrate.


### The performance hazard


A view looks like a table but is not one. A query like


```
SELECT * FROM active_students a JOIN Enrollments e ON a.id = e.student_id
WHERE a.year = 4;
```


expands to a query with `Students s WHERE s.status='active'` joined to Enrollments and filtered by year. The planner then decides whether to push `year = 4` into the scan, whether to use an index on `status`, and so on. A well-written view is invisible to the planner. A view with a non-trivial DISTINCT, a GROUP BY, or a window function creates an optimization barrier — the planner cannot push predicates past aggregation.


### Definition: Updatable view


A view is **updatable** if UPDATE/INSERT/DELETE against it can be unambiguously translated to operations on the underlying tables. Standard updatable views must:


- Reference exactly one base table,
- Have no DISTINCT, GROUP BY, HAVING, UNION, aggregate, or window function,
- Include the primary key of the base table in the SELECT list,
- Not use derived columns in the INSERT path.


A view over a join is generally **not** updatable — the engine cannot know which base table to write to. Updatable views are convenient when they apply and a footgun when they do not.


### Materialized views


A **materialized view** stores the view's result as a real table. It must be refreshed when the underlying data changes.


```
CREATE MATERIALIZED VIEW dept_stats AS
SELECT dept_id, COUNT(*) AS n_students, AVG(gpa) AS avg_gpa
FROM Students GROUP BY dept_id;

REFRESH MATERIALIZED VIEW dept_stats;
```


### Tradeoff: read speed vs freshness vs write speed


- **Regular view**: zero storage cost, no staleness, but recomputed on every query. Good for small/cheap queries.
- **Materialized view**: fast reads, can be indexed, but stale until refreshed. Some engines (Oracle, SQL Server indexed views) refresh eagerly on each underlying write, at the cost of every write paying the refresh tax.


Use a materialized view when the underlying query is expensive, staleness is tolerable, and reads vastly outnumber writes. A dashboard showing yesterday's top ten courses: perfect fit. A view backing a live booking system: dangerous.


## 8.7 Window Functions


A **window function** computes a value across a set of rows related to the current row, without collapsing the result into a single aggregate row.


Compare a plain aggregate:


```
SELECT dept_id, AVG(gpa) FROM Students GROUP BY dept_id;
```


with a windowed aggregate:


```
SELECT id, name, dept_id, gpa,
       AVG(gpa) OVER (PARTITION BY dept_id) AS dept_avg
FROM Students;
```


The second query returns **one row per student** (no collapse) and attaches the department average to each. This is the cleanest answer to the question we opened the chapter with.


### Anatomy of OVER


`OVER` has three optional clauses:


```
function(args) OVER (
  PARTITION BY col1, col2, ...   -- divide rows into groups
  ORDER BY col3, col4 [ASC|DESC] -- order rows within each partition
  ROWS BETWEEN ... AND ...       -- define the frame
)
```


- **PARTITION BY** is like GROUP BY but does not collapse rows. Each window evaluation is scoped to the partition.
- **ORDER BY** defines the row sequence within a partition — required for `RANK`, `ROW_NUMBER`, `LAG`, running totals.
- **ROWS BETWEEN** defines the **frame**: which rows, relative to the current row, the function sees. Defaults depend on whether ORDER BY is present.


### Common window functions


- **Ranking**: `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE(n)`.
- **Aggregates**: `SUM()`, `AVG()`, `COUNT()`, `MIN()`, `MAX()` — all valid as window functions.
- **Offset**: `LAG(expr, n)` and `LEAD(expr, n)` return `expr` from a row `n` positions before / after the current row within the partition.


### Example: running total of fees


```
SELECT student_id, term, amount,
       SUM(amount) OVER (PARTITION BY student_id ORDER BY term) AS balance
FROM Fees;
```


For each student, the balance column shows the cumulative fee through that term. No self-join, no correlated subquery.


### Example: top 3 per department


```
SELECT id, name, dept_id, gpa
FROM (
  SELECT id, name, dept_id, gpa,
         RANK() OVER (PARTITION BY dept_id ORDER BY gpa DESC) AS r
  FROM Students
) t
WHERE r &#x3C;= 3;
```


Without window functions, this query is miserable to write (correlated subqueries counting rows with higher GPA in the same department, or self-joins, neither scalable). With window functions it is three lines.


> **Window functions are not allowed in WHERE or HAVING.** The reason is evaluation order: `WHERE` filters rows before the window computation runs. To filter *on* a window function result, wrap the query in a subquery or CTE, as shown above, and apply `WHERE` on the outer query.


### RANK vs DENSE_RANK vs ROW_NUMBER


| Function | Behavior on ties |
|---|---|
| `ROW_NUMBER()` | Assigns 1, 2, 3, ... arbitrarily breaking ties. |
| `RANK()` | Ties share a rank; next rank skips — 1, 1, 3. |
| `DENSE_RANK()` | Ties share a rank; next rank does not skip — 1, 1, 2. |


For "top 3," `RANK` may return more than 3 rows when students tie for third. `ROW_NUMBER` always returns exactly 3 but picks one tied student arbitrarily. Choose the one whose semantics match the business question.


### Frames


Imagine a query over a seven-day sliding window of enrollment counts:


```
SELECT date, COUNT(*) OVER (
  ORDER BY date
  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
) AS rolling_week
FROM daily_enrollments;
```


The frame `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` defines a 7-row sliding window. Without the explicit frame, the default when ORDER BY is present is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` — every row from the start of the partition up to the current row. Different defaults make running totals work "naturally" but can surprise you when you expected a fixed-width window.


### ROWS vs RANGE: the difference you *must* understand


`ROWS` and `RANGE` both take the same syntax (`BETWEEN ... PRECEDING AND ...`) but mean fundamentally different things:


- **`ROWS`** is **position-based**. "3 PRECEDING" means "the three rows physically preceding this one in the sort order," full stop. Ties are irrelevant.
- **`RANGE`** is **value-based**. "3 PRECEDING" means "all rows whose ORDER BY value is between (current_value − 3) and current_value, inclusive." Ties in the ORDER BY value all get the same frame.


This matters most at the default. Consider a running sum ordered by score:


```
SELECT name, score,
       SUM(score) OVER (ORDER BY score)                       AS sum_default_range,
       SUM(score) OVER (ORDER BY score ROWS UNBOUNDED PRECEDING) AS sum_rows
FROM players;
```


Table `players` contains `(Alice, 100), (Bob, 100), (Carol, 90), (Dan, 80)`. Note that `ORDER BY score` is **ascending** by default (add `DESC` for a leaderboard sort); the window function therefore sweeps from the lowest score upward.


| name | score | sum_default_range | sum_rows |
|---|---|---|---|
| Dan | 80 | 80 | 80 |
| Carol | 90 | 170 | 170 |
| Alice | 100 | **370** | **270** |
| Bob | 100 | **370** | **370** |


Look at Alice's row. The default (`RANGE UNBOUNDED PRECEDING AND CURRENT ROW`) includes *every row whose score ≤ 100*, so Bob (also 100) is pulled into Alice's frame even though he appears after her. With `ROWS`, Alice's frame stops at her physical position in the sort and excludes Bob. **The running total for Alice differs by 100** — a real bug source when you intended a strict running sum. (The ROWS column also depends on the tie-breaking order for equal scores, which is engine-defined unless you specify it explicitly; that unpredictability is a further argument for being explicit about both ROWS/RANGE and secondary ORDER BY keys.)


**Rule of thumb**: if your window is "a running sum where each row sees itself and everything before," use `ROWS UNBOUNDED PRECEDING`. If your window is "everything with a comparable value up to here," use `RANGE`. The default is `RANGE`, which is almost never what you want for running totals.


### The execution cost


Window functions cost at least one sort per distinct `PARTITION BY + ORDER BY` specification. The engine groups rows by partition key, sorts within each partition, then sweeps the frame. If you have three window functions with the same `OVER` clause, the engine sorts once and reuses. Different OVER clauses mean multiple sorts — watch your plans.


## 8.8 EXPLAIN — reading what the engine actually does


Every DBMS exposes an `EXPLAIN` or `EXPLAIN ANALYZE` command that shows the plan. A plan is a tree of operators — the physical version of the logical expression we saw in Chapter 7.


PostgreSQL output for the "students above department average" query:


```
Hash Join  (cost=25.00..500.00 rows=800 width=40)
  Hash Cond: (s.dept_id = d.dept_id)
  Join Filter: (s.gpa > d.avg_gpa)
  ->  Seq Scan on Students s
  ->  Hash
        ->  HashAggregate
              Group Key: dept_id
              ->  Seq Scan on Students
```


Read bottom up. The inner `Seq Scan` feeds a `HashAggregate` computing the per-department averages. The result is hashed. The outer `Seq Scan` probes the hash and applies the filter `s.gpa > d.avg_gpa`. The optimizer decorrelated the subquery automatically.


`EXPLAIN ANALYZE` additionally runs the query and shows actual row counts and timings. It is the single most valuable command a working database engineer learns.


We are not at indexes or cost models yet — those come in Chapters 10 and 12. The point here is cultural: SQL without plan reading is folklore. Every advanced construct in this chapter has a plan. Learn to look.


### Common Misconception


"EXPLAIN means the query runs." It does not — unless you add `ANALYZE`. Plain `EXPLAIN` shows the estimated plan. `EXPLAIN ANALYZE` executes and measures. On production, the difference matters: accidentally adding `ANALYZE` to an `EXPLAIN UPDATE` performs the update.


## 8.9 Putting the pieces together — a realistic query


A registrar asks: "Show me each department's top-3 students by GPA, but only departments with at least 20 students, and attach each student's most recent course grade."


```
WITH dept_large AS (
  SELECT dept_id FROM Students GROUP BY dept_id HAVING COUNT(*) >= 20
),
ranked AS (
  SELECT s.id, s.name, s.dept_id, s.gpa,
         RANK() OVER (PARTITION BY s.dept_id ORDER BY s.gpa DESC) AS r
  FROM Students s
  WHERE s.dept_id IN (SELECT dept_id FROM dept_large)
),
latest_grade AS (
  SELECT e.student_id, e.grade
  FROM (
    SELECT student_id, grade,
           ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY term DESC) AS rn
    FROM Enrollments
  ) x WHERE rn = 1
)
SELECT r.name, r.dept_id, r.gpa, g.grade AS latest_grade
FROM ranked r LEFT JOIN latest_grade g ON r.id = g.student_id
WHERE r.r &#x3C;= 3
ORDER BY r.dept_id, r.gpa DESC;
```


Every construct in this chapter appears: CTEs, a nested window function for "one row per group," a subquery in IN, a LEFT JOIN to preserve students with no grades. The query is long but linear to read — and, crucially, a single EXPLAIN shows the engine's full plan.


## 8.10 Thread B Check-In


Recall the stubborn 20-minute query:


```
SELECT s.name, c.title, i.name
FROM Students s JOIN Enrollments e ON s.id = e.student_id
JOIN Courses c ON e.course_id = c.id
JOIN Instructors i ON c.instructor_id = i.id
WHERE s.year = 4;
```


With the tools of this chapter, we can *rephrase* the question but not yet fix it. For example:


```
SELECT s.name, c.title, i.name
FROM Students s
WHERE s.year = 4
  AND EXISTS (SELECT 1 FROM Enrollments e
              JOIN Courses c ON e.course_id = c.id
              JOIN Instructors i ON c.instructor_id = i.id
              WHERE e.student_id = s.id);
```


This existence form returns fewer columns (losing `title` and `name`, which we actually want), but it shows how `EXISTS` trades information for speed when we only care "is there?" The real fix still waits for storage (Chapter 9), indexes (Chapter 10), and join algorithms (Chapter 11). Advanced SQL alone does not make queries fast. It makes them *expressible*. Speed is an engineering problem, not a syntax problem.


## Tradeoffs Summary


- **Correlated subqueries trade plan efficiency for expressive clarity.** A correlated `(SELECT MAX(gpa) ... WHERE dept_id = s.dept_id)` reads naturally but, if the optimizer cannot decorrelate it, runs once per outer row. When you can write it as a join or a window function, do so; when you can't, accept the nested plan.
- **`NOT EXISTS` vs `NOT IN` trades surprise-freeness for terseness.** `NOT IN` silently returns zero rows when the subquery contains any NULL; `NOT EXISTS` handles NULLs correctly. They are not interchangeable — prefer `NOT EXISTS` whenever the inner column is nullable.
- **Views trade query abstraction for performance opacity.** A non-materialized view is a macro the optimizer expands and pushes predicates into — cheap and transparent. A materialized view trades storage and staleness for precomputed results; pick materialization only when the freshness budget and refresh cost both fit the workload.
- **CTEs trade readability for (sometimes) an optimization fence.** Modern PostgreSQL inlines non-recursive CTEs; older engines and some dialects treat them as an optimization barrier that forces materialization. A clean query with a 10× slowdown is still a slow query.
- **Window functions trade one mandatory sort for row-level context alongside aggregates.** `MAX(gpa) OVER (PARTITION BY dept_id)` gives every row its department's top GPA without collapsing rows — paid for by at least one sort or one hash per partition, unless a covering index pre-sorts the data.
- **Recursive CTEs trade memory footprint for transitive-closure expressiveness.** You can compute a 30-level prerequisite tree in one query, but the engine must keep growing the working set every iteration. For deep hierarchies, schema-side help (closure tables, materialized paths) beats unbounded recursion.
- **`EXPLAIN` trades "SQL as pure declaration" for mechanical honesty.** Reading a plan means you are no longer thinking only in terms of what the query asks — you are thinking about what the engine does. That is the cost of performance work, and there is no way around it.


## 8.11 Exercises


### Concept Check


1. Give a single sentence that distinguishes a scalar subquery from a table subquery. Where in a SELECT statement can each appear?
2. Explain in your own words why `WHERE x NOT IN (subquery)` can silently return zero rows when the subquery contains NULLs.
3. Why must a derived table in FROM have an alias, but a subquery in IN does not?
4. State the difference between `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` using a small example: six students with GPAs 3.9, 3.9, 3.8, 3.7, 3.7, 3.5.
5. Describe one situation where a view improves maintainability and one situation where a view degrades performance.
6. What is the default frame for a windowed aggregate when ORDER BY is present but ROWS BETWEEN is omitted?


### Application Problems


1. Rewrite the following correlated subquery as a join:


```
SELECT s.id, s.name
FROM Students s
WHERE s.gpa = (SELECT MAX(gpa) FROM Students WHERE dept_id = s.dept_id);
```


State whether the rewrite is equivalent in all cases, and what happens if two students in a department tie for the top GPA.


2. Write two SQL statements that both answer "list every course that currently has zero enrollments," one using `NOT EXISTS` and one using `LEFT JOIN ... WHERE ... IS NULL`. Which is safer when `Enrollments.course_id` is nullable, and why?


Hint
Think about what each form actually checks. `NOT EXISTS` tests whether any matching row exists for this course; `LEFT JOIN ... IS NULL` tests that the joined right side produced no match. Now ask: what does each form do when `Enrollments.course_id` itself is NULL for some row?


1. Write a single SQL query using a window function that, for each student, shows their current GPA alongside their best GPA ever recorded (assume a `gpa_history(student_id, term, gpa)` table). Use `MAX(gpa) OVER (PARTITION BY student_id)`.


2. A view `recent_enrollments` is defined as `SELECT * FROM Enrollments WHERE term >= '2025-Fall'`. A query `SELECT * FROM recent_enrollments WHERE student_id = 42` runs. Does the engine scan all of Enrollments or only rows from 2025-Fall onward? Explain the predicate pushdown.


3. A `CREATE MATERIALIZED VIEW` takes eight hours to refresh over a 200 GB transactional database. Propose two strategies to keep the view reasonably fresh without an eight-hour daily outage.


Hint
What part of the 200 GB actually changes between refreshes? If only a small fraction does, the question becomes how to avoid recomputing the rest. Consider partitioning by time and swapping partitions, or maintaining the view incrementally as writes arrive.


1. Using the schema `Orders(order_id, customer_id, order_date, amount)`, write a window query that returns, for each order, the running total of that customer's spending across orders, ordered by date. Then modify it to a **7-day sliding window sum** instead.


Hint
Both forms share the same `PARTITION BY customer_id ORDER BY order_date`. The difference is in the frame clause: the default frame for a running total is `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. For the 7-day window, you need a RANGE-based frame measured in time, not in rows.


### Think Deeper


1. The optimizer will usually decorrelate a correlated subquery. Construct a correlated subquery that *cannot* be decorrelated automatically — one where the outer row and inner aggregation genuinely require nested execution. What structural feature blocks decorrelation?


Hint
Decorrelation replaces "run once per outer row" with a group-by-then-join. What kind of inner expression defeats that rewrite? Consider non-equi correlations (inequalities on the outer row) or aggregations whose grouping key depends on an arbitrary expression of the outer row.


1. Consider two queries that return the same rows:


```
SELECT s.* FROM Students s WHERE s.id IN (SELECT student_id FROM Enrollments);
```


vs


```
SELECT DISTINCT s.* FROM Students s JOIN Enrollments e ON e.student_id = s.id;
```


Describe a situation where they differ in cost by more than 10×, and explain which operator in the plan causes the gap.


2. A developer argues: "We should replace all aggregate queries with window functions because they return row-level information too." Name two costs of that policy — one in execution time, one in readability — that should make you push back.


3. A materialized view backs a live dashboard. The underlying tables change at 100 writes/second. You have three options: (a) refresh the view every 60 seconds on a timer, (b) refresh incrementally on each write, (c) keep the view as a regular non-materialized view. Sketch the cost/freshness tradeoff for each and name the scenario that would make you pick each one.


4. Recursive CTEs can compute transitive closures, but deeply recursive chains can blow up memory. Propose a design choice (schema or query-shape) that lets a very deep recursion — say a course-prerequisite tree 30 levels deep — still terminate quickly. Hint: think about what state the engine must keep between iterations.


Hint
A recursive CTE re-derives the closure every time the query runs. What if the closure were stored instead of derived? Look up "closure table" or "materialized path" patterns, and compare the write-side cost (every edge change updates many rows) against the read-side win (one indexed lookup).


1. Window functions require at least one sort. Indexes can sometimes eliminate that sort. Sketch the condition under which a B-tree index on `(dept_id, gpa DESC)` would eliminate the sort for a query that partitions by `dept_id` and orders by `gpa DESC`. We will see the mechanism in Chapter 10; try to reason it now.


## Chapter Summary


This chapter added the three instruments that make SQL analytically complete. **Subqueries** compose queries as values, tables, or rows; correlated subqueries reference the outer row, and modern optimizers usually decorrelate them. **EXISTS**, **IN**, and **JOIN** look interchangeable but diverge on NULL semantics and on stopping behavior — pick by intent, verify by plan. **CTEs** package named subqueries and enable recursion; whether they impose an optimization fence depends on your engine's version. **Views** abstract and gate access, and materialized views trade staleness for read speed. **Window functions** compute across related rows without collapsing, and cost at least one sort per unique OVER clause.


Every construct here is a logical statement about what to compute. How fast the engine computes it is the subject of Chapters 9–12: storage, indexes, join algorithms, and the optimizer. Thread B's 20-minute join will not get faster through syntax alone. The next chapter opens the engine box.

© Socratopia — socratopia.app← PreviousRelational AlgebraNext →Storage, Pages, and the Buffer Pool•*The chapter closes by reminding us that no SQL elegance fixes Thread B's join — the engine box opens in Chapter 9. Want to run EXPLAIN on a query you've written and read the plan together?

Download FreeSocratopia · No reading required · No language barrier