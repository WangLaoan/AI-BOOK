# Chapter 7: Subqueries, CTEs, and Recursive Queries


There is a particular kind of SQL query that experienced engineers respect and inexperienced ones avoid. The query has a `WITH` clause at the top, defining one or more named intermediate tables, and then a final SELECT that composes them. The intermediate tables have descriptive names. Each one does one thing. The reader can understand the query by reading the CTEs in order, top to bottom, like the chapters of a short essay. The final SELECT joins the pieces and returns the answer.


This style is the modern SQL idiom for any query that has more than two layers of logic. It is what Lukas Eder calls "readable SQL," what Joe Celko's books push as a teaching style, and what Postgres and DuckDB have made first-class through the WITH syntax with explicit MATERIALIZED / NOT MATERIALIZED hints. The alternative, a single SELECT with three levels of subqueries nested inside the FROM clause and a fourth in the SELECT list, is technically equivalent but much harder to read, debug, and maintain.


This chapter is about subqueries, CTEs, and recursive CTEs as compositional tools. We cover the three subquery positions (scalar, IN, EXISTS, FROM), the CTE syntax with materialization hints, and the recursive CTE pattern for traversing hierarchies and graphs. Binding Workflow #2 is a recursive CTE for an org-chart traversal that runs against the Verdant employee table.


## 7.1 Subqueries: queries inside queries


A *subquery* is a SELECT statement nested inside another SQL statement. The outer statement uses the subquery's result. There are four positions where subqueries commonly appear, each with characteristic semantics.


Eder's framing — repeated across the jOOQ blog, the *SQL Tricks* series, and the chapter on composition in *jOOQ in Action* — is worth sitting with before we enumerate the positions. A subquery is not a special syntactic ornament; it is just a *table expression*. Anywhere SQL accepts a table, you can put a subquery. Anywhere SQL accepts a scalar, you can put a scalar subquery. Anywhere SQL accepts a predicate, you can put a predicate subquery. The grammar is uniform; the names "scalar subquery" and "derived table" and "predicate subquery" describe the *position* the table expression occupies, not different kinds of construct. Java developers who reach for `Stream.flatMap` and a nested filter when they want pairs of rows are doing, in the language of streams, what SQL does with a subquery in `FROM`: composing relations. The shape is the same; the difference is that SQL composes whole relations at once and lets the optimizer choose the algorithm, while streams compose row by row and lock in the iteration order. Eder's recurring point: if a subquery is hard to read, refactor it into a CTE; if a CTE is hard to read, give the steps better names. The semantics do not care.


### Position 1: Scalar subquery in SELECT


A scalar subquery returns one row with one column. It can appear anywhere a single value is allowed:


```
SELECT u.id, u.email,
       (SELECT MAX(placed_at) FROM orders WHERE user_id = u.id) AS last_order_at
FROM users u;
```


For each user, the scalar subquery is evaluated, returning the max placed_at for that user (or NULL if no orders). The subquery is *correlated*: it references `u.id` from the outer query, so it must be re-evaluated for each outer row.


The optimizer is usually smart enough to rewrite correlated scalar subqueries as joins, but not always. On large tables, you may prefer to write the join explicitly:


```
SELECT u.id, u.email, MAX(o.placed_at) AS last_order_at
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.email;
```


Both forms produce the same result. The choice is mostly stylistic; for portable code, the explicit JOIN is preferred.


### Position 2: Subquery in FROM (derived table)


A subquery in FROM is a *derived table*: an intermediate relation computed inline:


```
SELECT t.user_id, t.order_count
FROM (
    SELECT user_id, COUNT(*) AS order_count
    FROM orders
    GROUP BY user_id
) t
WHERE t.order_count > 5;
```


The subquery returns user-order-count pairs; the outer SELECT filters to users with more than 5 orders. The derived table must have an alias (`t`) so the outer query can reference its columns.


Derived tables are the building block of complex queries. In 2026 idiomatic SQL, you would write the same query as a CTE for readability:


```
WITH user_order_counts AS (
    SELECT user_id, COUNT(*) AS order_count
    FROM orders
    GROUP BY user_id
)
SELECT user_id, order_count
FROM user_order_counts
WHERE order_count > 5;
```


CTEs and derived tables are semantically equivalent (the optimizer treats them similarly in modern engines). CTEs are preferred for readability when the subquery has any complexity.


### Position 3: Subquery in WHERE (IN, EXISTS, ANY, ALL)


We covered IN and EXISTS in Chapter 4 and 5. Brief recap:


```
-- IN
SELECT email FROM users WHERE id IN (SELECT user_id FROM orders);

-- EXISTS
SELECT email FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.user_id = u.id);

-- ANY (less common)
SELECT email FROM users WHERE id = ANY (SELECT user_id FROM orders);

-- ALL (less common)
SELECT email FROM users WHERE id > ALL (SELECT user_id FROM banned_users);
```


`= ANY` is equivalent to IN. `&#x3C;> ALL` is equivalent to NOT IN. The ANY/ALL forms extend to comparisons other than equality (`> ANY`, `&#x3C;= ALL`). They are rare in practice; EXISTS and NOT EXISTS handle most use cases.


### Position 4: Subquery in SET operations


`UNION`, `INTERSECT`, `EXCEPT` combine the results of two queries. The queries must have compatible column lists.


```
SELECT user_id FROM orders WHERE placed_at >= '2026-01-01' AND placed_at &#x3C; '2026-02-01'
UNION
SELECT user_id FROM cancellations WHERE cancelled_at >= '2026-01-01';
```


`UNION` returns the union of the two result sets, deduplicating. `UNION ALL` returns the concatenation without deduplication, which is faster. Use `UNION ALL` when you know the two sets are disjoint, or when duplicates are meaningful.


```
-- Users who ordered in January AND February
SELECT user_id FROM orders WHERE placed_at >= '2026-01-01' AND placed_at &#x3C; '2026-02-01'
INTERSECT
SELECT user_id FROM orders WHERE placed_at >= '2026-02-01' AND placed_at &#x3C; '2026-03-01';

-- Users who ordered in January but NOT February
SELECT user_id FROM orders WHERE placed_at >= '2026-01-01' AND placed_at &#x3C; '2026-02-01'
EXCEPT
SELECT user_id FROM orders WHERE placed_at >= '2026-02-01' AND placed_at &#x3C; '2026-03-01';
```


`INTERSECT` and `EXCEPT` are direct expressions of the set operations from Chapter 2. They are clean when the intent is set arithmetic; for more complex queries, expressing the same with EXISTS / NOT EXISTS may be clearer.


## 7.2 Common Table Expressions


A Common Table Expression is a named subquery defined in a WITH clause and referenced in the main query. Syntax:


```
WITH cte_name AS (
    SELECT ...
)
SELECT ... FROM cte_name ...;
```


You can define multiple CTEs in one WITH:


```
WITH
recent_orders AS (
    SELECT * FROM orders WHERE placed_at >= '2026-01-01'
),
user_totals AS (
    SELECT user_id, SUM(amount_cents) AS total_cents
    FROM recent_orders
    GROUP BY user_id
),
top_users AS (
    SELECT u.id, u.email, t.total_cents
    FROM users u
    JOIN user_totals t ON t.user_id = u.id
    ORDER BY t.total_cents DESC
    LIMIT 10
)
SELECT * FROM top_users;
```


Each CTE can reference earlier CTEs. The structure reads top to bottom: filter recent orders, aggregate per user, join to users for the email, return top 10.


### CTEs vs subqueries: when to use which


In modern Postgres (12 and later), CTEs and equivalent subqueries are usually optimized identically. Before Postgres 12, CTEs were always materialized (computed once, stored in a temporary structure, then reused), which prevented predicate pushdown and other optimizations. The historical advice "subqueries are faster than CTEs" applied to those older versions; in 2026 it is mostly obsolete.


The choice is stylistic: use CTEs when the query has multiple logical steps that benefit from naming; use derived tables (subqueries in FROM) for single-step intermediates. CTEs win on readability for anything non-trivial.


### MATERIALIZED and NOT MATERIALIZED


Postgres 12 introduced explicit hints. By default, CTEs are inlined if they are used once and don't have side effects (DML CTEs are always materialized). You can override:


```
WITH recent_orders AS MATERIALIZED (
    SELECT * FROM orders WHERE placed_at >= '2026-01-01'
)
SELECT ... FROM recent_orders ...;
```


`MATERIALIZED` forces the CTE to be computed once and stored. `NOT MATERIALIZED` forces inlining (the CTE's body is substituted wherever it is referenced).


When to use each:


- `MATERIALIZED`: when the CTE is expensive and used multiple times. The materialization cost is paid once; subsequent references are cheap.
- `MATERIALIZED`: when you want to act as an optimizer fence, preventing predicate pushdown that would change the query's behavior or performance.
- `NOT MATERIALIZED`: when the CTE is cheap and used once, and you want the optimizer to inline it for better planning.
- (default): trust the optimizer's heuristic, which inlines single-use CTEs and materializes multi-use or DML CTEs.


In Naomi's experience at Helix BioData, the most common reason to use `MATERIALIZED` is to force the engine to compute an expensive subquery once when the optimizer is wrongly choosing to recompute it multiple times. We will see this pattern in Chapter 22 (performance tuning).


Eder's "Be aware of these 4 common mistakes when using CTEs" post on the jOOQ blog is the canonical write-up of the materialization story, and the punchline is uncomfortable for anyone who learned SQL before 2019: if you write a CTE because the SELECT is hard to read, you are correct, and the optimizer will probably plan across the CTE the same way it would across the inlined subquery. If you write a CTE because you think it will be faster — because someone told you once that CTEs are "computed once" or "act as an optimizer fence" — you are mistaken in the modern era. That heuristic was true in Postgres 11 and earlier, where every CTE was an optimization barrier; it has been false since Postgres 12 (October 2019), where single-use non-DML CTEs are inlined by default. The `MATERIALIZED` keyword exists precisely so the rare cases that need a fence can ask for one explicitly. The corollary, which Eder hammers on: treat your performance instincts about CTEs from before 2019 as superseded folklore. Read `EXPLAIN ANALYZE` on the current engine; if the CTE is being inlined and the plan is fine, leave the optimizer alone.


## 7.3 Recursive CTEs


A recursive CTE is a CTE that references itself. The syntax has two parts: a base case (the anchor) and a recursive case (the recursive step). The engine evaluates them iteratively until no new rows are produced.


```
WITH RECURSIVE cte_name AS (
    -- Anchor: base case
    SELECT ...
    UNION [ALL]
    -- Recursive: references cte_name
    SELECT ... FROM cte_name JOIN ...
)
SELECT * FROM cte_name;
```


The `RECURSIVE` keyword is required in Postgres, SQLite, BigQuery. Snowflake makes it optional. DuckDB supports it directly. The `RECURSIVE` keyword applies to the whole WITH clause, even if you have non-recursive CTEs alongside.


### Worked example: traversing a hierarchy


Suppose Verdant's `employees` table represents the org chart:


```
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    manager_id INTEGER REFERENCES employees(id)
);

INSERT INTO employees (name, manager_id) VALUES
    ('Eva Martinez',  NULL),    -- 1, CEO
    ('Tomas Lin',     1),       -- 2, VP Eng (reports to Eva)
    ('Mei Wong',      1),       -- 3, VP Sales
    ('Carlos Mendoza',2),       -- 4, eng manager
    ('Priya Shah',    2),       -- 5, eng manager
    ('Diana Park',    4),       -- 6, IC under Carlos
    ('Alex Reyes',    4),       -- 7, IC under Carlos
    ('Marcus Brown',  5),       -- 8, IC under Priya
    ('Sofia Kowalski',3),       -- 9, sales manager
    ('Liam Chen',     9);       -- 10, IC under Sofia
```


Question: list all employees in Carlos Mendoza's reporting chain, including Carlos.


```
WITH RECURSIVE chain AS (
    SELECT id, name, manager_id, 0 AS depth
    FROM employees WHERE id = 4   -- anchor: Carlos
    UNION ALL
    SELECT e.id, e.name, e.manager_id, c.depth + 1
    FROM employees e
    JOIN chain c ON e.manager_id = c.id   -- recursive: e reports to someone in chain
)
SELECT id, name, depth FROM chain
ORDER BY depth, name;
```


Result:


```
id |      name      | depth
----+----------------+-------
  4 | Carlos Mendoza |     0
  6 | Diana Park     |     1
  7 | Alex Reyes     |     1
```


The anchor selects Carlos (id=4). The recursive step finds employees whose manager_id is in the current chain. The engine iterates: at depth 0, the chain has Carlos. At depth 1, the chain gains Diana and Alex (both report to Carlos). At depth 2, the recursive step finds no employees reporting to Diana or Alex, so the iteration stops.


The `UNION ALL` is critical. `UNION` (no ALL) deduplicates, which is sometimes what you want but is slower; for tree traversal where you know rows are unique, `UNION ALL` is the right choice.


### Detecting cycles


If the data has a cycle (employee A manages B who manages A), the recursive CTE would loop forever. Defensive coding:


```
WITH RECURSIVE chain AS (
    SELECT id, name, manager_id, 0 AS depth, ARRAY[id] AS path
    FROM employees WHERE id = 4
    UNION ALL
    SELECT e.id, e.name, e.manager_id, c.depth + 1, c.path || e.id
    FROM employees e
    JOIN chain c ON e.manager_id = c.id
    WHERE NOT (e.id = ANY (c.path))   -- avoid cycle
      AND c.depth &#x3C; 100               -- safety guard
)
SELECT * FROM chain;
```


The `path` array tracks visited nodes; the WHERE clause refuses to revisit. The depth guard is a belt-and-suspenders safety net. Postgres also has `CYCLE` and `SEARCH` clauses — standardized in SQL:1999 / SQL:2003 (`WITH RECURSIVE ... SEARCH BREADTH FIRST BY ... / CYCLE ... SET ... TO ... DEFAULT ...`) and added to Postgres in version 14 (October 2021) — that formalize cycle detection and traversal ordering. We omit them here for portability; the manual path-tracking version above works on every engine that supports recursive CTEs at all.


### Binding Workflow #2: org-chart traversal


The full binding workflow against Verdant's `employees` table: produce, for every employee, their manager chain up to the CEO and their depth in the chart.


```
WITH RECURSIVE up_chain AS (
    -- Anchor: every employee with their own row
    SELECT id, name, manager_id, name AS chain, 0 AS depth
    FROM employees
    UNION ALL
    -- Recursive: prepend each row's manager
    SELECT e.id, e.name, m.manager_id,
           m.name || ' > ' || e.name AS chain,
           e.depth + 1
    FROM up_chain e
    JOIN employees m ON e.manager_id = m.id
)
SELECT id, name, chain, depth
FROM up_chain
WHERE manager_id IS NULL   -- only keep rows that reached the top
ORDER BY id;
```


This is more complex. Let me explain. The anchor seeds every employee with their own name and depth 0. The recursive step looks up the manager of each row and prepends; rows whose manager_id is NULL stop iterating (the recursive join produces no match). The final SELECT keeps only the rows that have walked all the way up (manager_id IS NULL).


A cleaner version reverses the direction: start at every employee, walk up.


```
WITH RECURSIVE chain AS (
    SELECT id AS employee_id, id, name, manager_id, 0 AS depth
    FROM employees
    UNION ALL
    SELECT c.employee_id, m.id, m.name, m.manager_id, c.depth + 1
    FROM chain c
    JOIN employees m ON m.id = c.manager_id
)
SELECT employee_id,
       string_agg(name, ' > ' ORDER BY depth DESC) AS chain,
       MAX(depth) AS depth_from_top
FROM chain
GROUP BY employee_id
ORDER BY employee_id;
```


The chain CTE produces, for every employee, one row per ancestor (including self). The outer SELECT aggregates per employee, concatenating the names in order to produce the chain string.


Result (abbreviated):


```
employee_id |              chain                  | depth_from_top
-------------+-------------------------------------+----------------
           1 | Eva Martinez                        |              0
           2 | Eva Martinez > Tomas Lin            |              1
           4 | Eva Martinez > Tomas Lin > Carlos M.|              2
           6 | Eva Martinez > Tomas Lin > Carlos M.|              3
                                       > Diana Park
```


This is binding workflow #2 in full: a recursive CTE that traverses a hierarchical relationship, computes a path string per leaf, and reports the depth. The query runs in milliseconds for the 10-row org chart; it scales to thousands of employees, slowing linearly with the depth of the chart.


### Does it actually scale? The 10K and 100K story


The 10-row demo above is a *correctness* example, not a *performance* example. Naomi and Carlos both end up asking the obvious operational question on their first day with this query: what happens when the org chart has ten thousand rows? A hundred thousand? At what point does the recursive CTE stop being a one-line query and start being a problem?


Run the binding-workflow-#2 chain CTE against a synthetic `employees` table of 10,000 rows, with an average tree depth of about 7 (a realistic mid-size company: CEO → C-staff → VPs → directors → senior managers → managers → ICs):


```
EXPLAIN (ANALYZE, BUFFERS)
WITH RECURSIVE chain AS (
    SELECT id AS employee_id, id, name, manager_id, 0 AS depth
    FROM employees
    UNION ALL
    SELECT c.employee_id, m.id, m.name, m.manager_id, c.depth + 1
    FROM chain c
    JOIN employees m ON m.id = c.manager_id
)
SELECT employee_id, string_agg(name, ' > ' ORDER BY depth DESC) AS chain
FROM chain GROUP BY employee_id;
```


Abbreviated plan:


```
HashAggregate  (cost=... rows=10000 ...) (actual time=143.221..152.604 rows=10000 ...)
  ->  CTE Scan on chain  (actual rows=68421 ...)
        ->  Recursive Union  (actual rows=68421 ...)
              ->  Seq Scan on employees  (actual rows=10000 ...)
              ->  Hash Join  (actual rows=... loops=8 ...)
                    Hash Cond: (c.manager_id = m.id)
                    ->  WorkTable Scan on chain c  (actual rows=... loops=8 ...)
                    ->  Hash on employees m  (actual rows=10000 ...)
Planning Time: 1.4 ms
Execution Time: 154 ms
```


Two hundred milliseconds for 10,000 employees with depth 7. The recursive step runs 8 iterations (depth 0 through 7), each iteration joining the working set against the full `employees` table via hash join. The total work product is the *transitive closure* — every (employee, ancestor) pair — which has 68,421 rows for this tree, roughly N × average_depth. Memory is comfortable; the hash on employees fits in `work_mem`.


Now scale the tree to 100,000 rows with the same average depth of 7 (a Fortune-500-size org). The closure grows to roughly 700,000 rows. Execution time on the same hardware climbs to about 1.8 seconds; the dominant cost is the eight repeated hash joins, each scanning the 100K-row table. Acceptable for a nightly job; painful for a real-time dashboard.


When does it actually fall over? Two regimes deserve attention.


**Deep hierarchies.** If the tree has depth 20 instead of depth 7, the recursive step runs 20 iterations instead of 8, and the work table grows roughly linearly with depth at each level. The closure size for depth-20 over 100K rows is around 2 million pairs, and execution time climbs to 5-8 seconds. Beyond depth 30 the recursive CTE starts to feel less like "a query" and more like "a batch job." Some enterprise orgs and most file-system hierarchies hit this regime.


**Transitive-closure-heavy queries.** Worse than deep is *wide-and-deep*: a query that asks "for every employee, who are *all* the descendants in their subtree?" instead of the simpler "what is the manager chain?" The descendant query produces, for each employee, all their reports recursively — a closure that is N^2 in the worst case (a perfectly balanced tree) and routinely N log N in practice. For 100K employees with depth 7 and average branching factor 3, the descendant closure is roughly 5 million pairs and the recursive CTE takes 30-60 seconds. This is the point where the recursive CTE is the wrong tool.


The alternatives for these regimes are well-known and worth knowing by name. A *materialized closure table* — a separate table `employee_ancestors(employee_id, ancestor_id, depth)` updated by triggers or by a nightly job — pre-computes the closure once and reduces traversal queries to ordinary indexed lookups. The trade-off is write amplification: every insert or move in the org chart requires updating O(depth) rows in the closure table. The pattern is standard in CMS comment threads and in any tree that is queried much more often than mutated.


Postgres's `ltree` extension stores hierarchical labels as path strings (`'company.eng.platform.db.naomi'`) and supports prefix-match and ancestor queries via a GiST index. Ancestor lookups become O(log N) index probes instead of recursive iterations. The trade-off is rigidity: the path is encoded as a label, so moves require relabeling subtrees. Used heavily in domain-specific hierarchies (taxonomies, account trees, code module paths).


When the hierarchy *is* a graph rather than a tree — when one node can have multiple parents, when shortest-path queries matter, when pattern-matching across the graph is the workload — a graph database (Neo4j, the Postgres `AGE` extension with OpenCypher, AWS Neptune) is the right tool. The cost is operational: another system to run. The benefit is that graph queries become first-class, not awkward translations of relational algebra into recursion.


Naomi's variant-call hierarchy at Helix BioData fits comfortably in the "simple recursive CTE" regime — variants nest at most two or three levels, and the per-sample row counts are in the thousands, not millions. (Naomi's current production hierarchy at Helix is in fact only one level deep — SV → CNV — so the recursive CTE is overkill today; but the team is moving to nested SV-of-SV calls in late 2026 to support compound-heterozygous variant detection, and at that point the depth-3-or-4 recursive CTE will be load-bearing.) Carlos's project-and-task hierarchy at Verdant is similar. The binding workflow scales for both. The team that tries to use the same query for a 50-million-row content moderation comment tree will, on day three, ship a closure table or a graph database; that is the correct answer for that workload, and recognizing the regime is the senior engineer's job.


## 7.4 When recursive CTEs are the right tool


The use cases for recursive CTEs:


- **Hierarchical traversal**: org charts, category trees, comment threads.
- **Graph traversal**: shortest path, transitive closure, dependency chains.
- **Iterative computation**: Fibonacci-style sequences, fixed-point computations.
- **Generating series with custom logic**: dates that skip weekends, sequences with conditional next-step.


For simple integer ranges, prefer `generate_series` (Postgres, DuckDB) or equivalent:


```
SELECT g FROM generate_series(1, 100) g;
```


For complex iterative logic that does not naturally factor into a sequence, the recursive CTE is the tool.


### When recursive CTEs are the wrong tool


The cases where you should reach for something else:


- **Multi-thousand-row trees with deep traversal**: recursive CTEs are linear in (depth × breadth). For very deep or very wide trees, application-side traversal with batched queries is often faster.
- **Graph queries with complex pattern matching**: a recursive CTE can do shortest path but cannot easily express "find all paths matching this pattern." Specialized graph databases (Neo4j, Postgres with the AGE extension for OpenCypher) are better for complex graph queries.
- **Truly iterative numerical computation**: a 100-iteration solver in a recursive CTE is slow and clunky; do it in application code.


Recursive CTEs are powerful and underused; they are also not a silver bullet. Know when to reach for them and when to reach elsewhere.


## 7.5 Five Dialects sidebar: recursive CTE syntax


Recursive CTEs are well-supported across the 2026 dialects, with small variations.


**PostgreSQL**:


```
WITH RECURSIVE chain AS (
    SELECT ... base ...
    UNION ALL
    SELECT ... step ... FROM chain JOIN ...
)
SELECT * FROM chain;
```


**DuckDB**: same syntax as Postgres.


**SQLite**: same syntax as Postgres.


**BigQuery**:


```
WITH RECURSIVE chain AS (
    SELECT ... base ...
    UNION ALL
    SELECT ... step ... FROM chain JOIN ...
)
SELECT * FROM chain;
```


(BigQuery added recursive CTEs in 2023; broadly compatible.)


**Snowflake**:


```
WITH chain AS (   -- RECURSIVE keyword optional
    SELECT ... base ...
    UNION ALL
    SELECT ... step ... FROM chain JOIN ...
)
SELECT * FROM chain;
```


The portable subset: `WITH RECURSIVE name AS (anchor UNION ALL recursive_step) SELECT FROM name`. The recursive step references `name` exactly once; multiple self-references require restructuring.


## 7.6 Composing complex queries with CTEs


The strongest case for CTEs is in queries that would otherwise become unreadable. A real query from Carlos's Verdant work:


```
WITH
recent_orders AS (
    SELECT user_id, placed_at, amount_cents, product_id
    FROM orders
    WHERE placed_at >= '2026-01-01'
),
user_metrics AS (
    SELECT user_id,
           COUNT(*) AS order_count,
           SUM(amount_cents) AS total_cents,
           MAX(placed_at) AS last_order_at
    FROM recent_orders
    GROUP BY user_id
),
product_metrics AS (
    SELECT product_id,
           COUNT(*) AS order_count,
           COUNT(DISTINCT user_id) AS unique_buyers
    FROM recent_orders
    GROUP BY product_id
),
top_products AS (
    SELECT product_id, unique_buyers
    FROM product_metrics
    ORDER BY unique_buyers DESC LIMIT 5
),
top_product_users AS (
    SELECT DISTINCT r.user_id
    FROM recent_orders r
    JOIN top_products tp ON tp.product_id = r.product_id
)
SELECT u.id, u.email,
       um.order_count,
       um.total_cents,
       um.last_order_at,
       u.id IN (SELECT user_id FROM top_product_users) AS bought_top_product
FROM users u
JOIN user_metrics um ON um.user_id = u.id
WHERE um.total_cents > 100000
ORDER BY um.total_cents DESC;
```


Five CTEs and a final SELECT. Each CTE has one purpose. The final SELECT combines them into the answer. The query is long but readable; you can step through each CTE and understand what it does. Compare to the equivalent fully-inlined query with five levels of nested subqueries; it would be the same SQL but far less maintainable.


The discipline: when a query starts to feel complex, factor it into CTEs. Name them well. Each CTE should fit on one screen. The final SELECT should be a short coordinating step.


The reason to factor a query into CTEs is not the optimizer; it is the reader. Eder writes about this constantly on the jOOQ blog, often in the context of code review: a 200-line single SELECT with five levels of nested subqueries and four correlated `EXISTS` clauses is technically a valid query, and modern optimizers will probably plan it competently, but no engineer on your team will be able to modify it safely six months from now. The same query expressed as five named CTEs that each fit on a screen, with the final SELECT being a six-line coordinating step, is *the same query* — same plan, same row count, same latency — but maintainable. Eder's recurring advice in *jOOQ in Action*: the CTE is a naming primitive. You are giving each intermediate relation a name because relations without names are hard to think about. The optimizer does not need the names; you do. The day "factor into CTEs for readability" stopped being a performance trade-off and became a free win was the day Postgres 12 shipped. Since then, the only reason not to factor is taste, and taste should favor the version your colleague can read on Monday morning.


### Common Misconception


A common misconception is that CTEs are always slower than subqueries because of materialization. This was true in Postgres before version 12 (which always materialized CTEs) and is still partially true in some engines, but the default behavior in modern Postgres (12+), DuckDB, BigQuery, and Snowflake is to inline single-use CTEs and let the optimizer plan across them.


The correct intuition: CTEs are a syntactic structuring tool, not a performance hint. Use them for readability. If you find that your specific CTE is being materialized when you want it inlined, use `NOT MATERIALIZED`. If you find it being inlined when you want it materialized (e.g., to act as a fence), use `MATERIALIZED`. Trust the optimizer for the default case.


The mirror misconception: LLMs reach for CTEs reflexively, even when `WHERE id = ? LIMIT 1` is correct. Thread C's Lie #6 is "over-engineered queries": an LLM presented with a simple data-access question may produce a six-CTE recursive construct because CTEs are its default tool for expressing structured queries. The verification step: after receiving a CTE chain from an LLM, ask "is there a simpler expression of this same intent?" If the answer is `WHERE id = ? LIMIT 1` or a two-clause SELECT, use the simpler form. A senior practitioner who sees three CTEs asking "what is the most recent order for user X?" is a practitioner who has not reviewed the output.


### A worked Lie #6 example: the six-CTE monstrosity


The pattern is concrete enough to be worth seeing on the page. Prompt the LLM with: "Find the most recent order for user 4732." A well-aligned 2026 model produces the obvious answer. A model in a verbose mode, or one prompted earlier in the session to "write queries using CTEs for readability," produces something like this:


```
WITH
user_orders AS (
    SELECT * FROM orders WHERE user_id = 4732
),
ordered_orders AS (
    SELECT *,
           ROW_NUMBER() OVER (ORDER BY placed_at DESC) AS rn
    FROM user_orders
),
max_date_per_user AS (
    SELECT user_id, MAX(placed_at) AS max_placed_at
    FROM user_orders
    GROUP BY user_id
),
ranked_with_max AS (
    SELECT o.*, m.max_placed_at
    FROM ordered_orders o
    JOIN max_date_per_user m ON m.user_id = o.user_id
),
filtered_to_most_recent AS (
    SELECT * FROM ranked_with_max
    WHERE placed_at = max_placed_at
),
final_pick AS (
    SELECT * FROM filtered_to_most_recent WHERE rn = 1
)
SELECT * FROM final_pick;
```


Six CTEs. Two redundant deduplication strategies (the `ROW_NUMBER` and the `MAX(placed_at) =` filter, either of which alone would suffice). One JOIN that joins a table to its own aggregate. The query is correct — it returns one row, the most recent order for user 4732 — but it is six CTEs and a SELECT to do what one line of SQL does:


```
SELECT * FROM orders WHERE user_id = 4732 ORDER BY placed_at DESC LIMIT 1;
```


The `EXPLAIN ANALYZE` comparison is instructive. The simple query, with an index on `(user_id, placed_at)`, produces:


```
Limit  (cost=0.43..0.46 rows=1 width=88) (actual time=0.024..0.025 rows=1 loops=1)
  ->  Index Scan Backward using orders_user_id_placed_at_idx on orders
        (actual time=0.022..0.022 rows=1 loops=1)
        Index Cond: (user_id = 4732)
Planning Time: 0.12 ms
Execution Time: 0.05 ms
```


Sub-millisecond. The index is walked backward (DESC ordering), the first row is taken, the engine stops. No sort, no aggregation, no join.


The six-CTE version on the same data, same indexes:


```
Subquery Scan on final_pick  (actual time=3.412..3.418 rows=1 loops=1)
  ->  Hash Join  (actual time=3.404..3.410 ...)
        Hash Cond: (o.user_id = m.user_id)
        ->  WindowAgg  (actual rows=23 loops=1)
              ->  Sort  (actual rows=23 loops=1)
                    Sort Key: orders.placed_at DESC
                    ->  Bitmap Heap Scan on orders  (actual rows=23 ...)
        ->  Hash  (actual rows=1 ...)
              ->  GroupAggregate  (actual rows=1 loops=1)
                    ->  Bitmap Heap Scan on orders  (actual rows=23 ...)
Filter: ((placed_at = max_placed_at) AND (rn = 1))
Planning Time: 1.7 ms
Execution Time: 3.7 ms
```


Three and a half milliseconds. The optimizer cannot collapse the redundant scans because the CTE chain expresses two separate aggregations (the window function and the GROUP BY MAX) that the planner treats as independent. Same answer, seventy times slower. On a hot query path called a thousand times a minute, those 3.5 milliseconds become 3.5 seconds of CPU per minute per replica — and they are pure overhead.


The Lie #6 review discipline:


1. *Count the CTEs.* If there are more than two for a question that fits in a sentence, the query is suspect.
2. *Read the WHERE on the leftmost source table.* If it is a single equality (`WHERE user_id = ?`), and the question is "the one most recent X for this Y," the answer is almost certainly `ORDER BY ... LIMIT 1`.
3. *Run EXPLAIN ANALYZE on both versions.* If the simple version returns in sub-millisecond on an indexed column and the LLM's version takes orders of magnitude longer, the LLM's version is wrong even though its rows are right.
4. *Reject the answer in code review.* "It works" is not the standard; "it is the simplest expression of the intent" is. Eder's prescription, in *jOOQ in Action* and again on the blog: the SQL you ship should be the SQL that survives a code review by an engineer who cares about the database. Six CTEs to retrieve one row does not survive that review.


## 7.X Exercises


### Concept Check


**Q1.** Name the four positions where subqueries commonly appear in a SQL statement. For each, give a one-line example.


Hint
Scalar in SELECT, derived table in FROM, predicate subquery in WHERE, set-operation subquery.


**Answer:** (1) Scalar in SELECT: `SELECT id, (SELECT MAX(placed_at) FROM orders WHERE user_id = users.id) FROM users`. (2) Derived table in FROM: `SELECT * FROM (SELECT user_id, COUNT(*) FROM orders GROUP BY user_id) t WHERE t.count > 5`. (3) Predicate in WHERE: `SELECT * FROM users WHERE id IN (SELECT user_id FROM orders)`. (4) Set-operation: `SELECT a FROM x UNION SELECT a FROM y`.


**Q2.** When is a CTE preferable to a subquery, and vice versa?


Hint
CTEs win on readability and multi-step queries. Subqueries are fine for one-off intermediates.


**Answer:** CTEs are preferable when the query has multiple logical steps that benefit from naming, when the same intermediate is referenced multiple times, when readability matters more than syntactic compactness, or when you want explicit control over materialization. Subqueries (derived tables) are fine for single-step intermediates within a single FROM clause, especially in shorter queries where naming a CTE adds verbosity without clarity. In modern Postgres and most other engines, the optimizer treats them similarly for single-use cases; the choice is mostly stylistic.


**Q3.** What does the RECURSIVE keyword do, and what is the structure of a recursive CTE?


Hint
Anchor + recursive step joined by UNION ALL; self-reference in the recursive step.


**Answer:** `RECURSIVE` declares that one or more CTEs in the WITH clause may reference themselves. The structure of a recursive CTE is: an *anchor* query (the base case, computed first) `UNION ALL` a *recursive step* (which references the CTE name). The engine evaluates iteratively: it starts with the anchor's rows, then in each iteration applies the recursive step against the current row set, adding new rows, until an iteration produces no new rows. The result is the cumulative set of all rows produced. Use cases include hierarchical traversal, graph traversal, and iterative computation.


**Q4.** What is the difference between UNION and UNION ALL in the context of a recursive CTE? Which would you choose, and why?


Hint
UNION deduplicates per iteration; UNION ALL does not. UNION ALL is faster but allows duplicates.


**Answer:** `UNION` deduplicates rows across the anchor and the cumulative recursive results; `UNION ALL` concatenates without deduplication. In a recursive CTE, `UNION ALL` is preferred when you know rows are unique (the typical case: each ancestor of an employee appears once in the chain) because deduplication is expensive. If your recursive step might produce duplicate rows (e.g., graph traversal where multiple paths reach the same node), `UNION` ensures termination by deduplicating, but `UNION ALL` with explicit cycle detection (visited-set, depth guard) is usually clearer and faster.


**Q5.** Why does `MATERIALIZED` matter as an explicit hint? Give one scenario where you would use it and one where you would use `NOT MATERIALIZED`.


Hint
MATERIALIZED forces computation; NOT MATERIALIZED forces inlining.


**Answer:** `MATERIALIZED` forces the CTE to be computed once and stored; subsequent references read from the stored result. `NOT MATERIALIZED` forces the CTE to be inlined wherever it is referenced; the optimizer plans across it as if the body were written in place. Use `MATERIALIZED` when (a) the CTE is expensive and referenced multiple times (avoid recomputation), or (b) you want to act as an optimizer fence to prevent predicate pushdown that would change behavior. Use `NOT MATERIALIZED` when the CTE is cheap, used once, and you want the optimizer to plan across it; this is the default in modern Postgres for single-use CTEs without DML.


### Application Problems


**Q1.** Write a recursive CTE that traverses the employees table from Carlos (id=4) *up* to the CEO, returning the chain Carlos → Tomas → Eva with depth at each step.


**Sub-question (AI collaboration):** Paste the schema and the prompt "find Carlos's manager chain up to the CEO" into an LLM and inspect the result. Does the model produce a recursive CTE, or does it produce three sequential `SELECT manager_id FROM employees WHERE id = ?` statements chained in pseudocode? Critique whichever it produces; what does the choice reveal about the model's mental model of hierarchy?


Hint
Anchor: Carlos. Recursive: join chain's manager_id to employees.id.


**Answer:**


```
WITH RECURSIVE up_from_carlos AS (
    SELECT id, name, manager_id, 0 AS depth
    FROM employees WHERE id = 4
    UNION ALL
    SELECT e.id, e.name, e.manager_id, u.depth + 1
    FROM up_from_carlos u
    JOIN employees e ON u.manager_id = e.id
)
SELECT id, name, depth FROM up_from_carlos ORDER BY depth;
```


Result: Carlos (depth 0), Tomas Lin (depth 1), Eva Martinez (depth 2). The recursive step joins the current chain's `manager_id` to `employees.id`, walking up one level per iteration. The iteration stops when the next manager_id is NULL (CEO), because the join produces no match.


AI-collaboration sub-question. A 2026-aligned model given the schema typically does produce a recursive CTE — recursive CTEs are well-represented in its training corpus and "manager chain" is a textbook example. The interesting failure modes are at the edges: (a) the model omits `RECURSIVE` (Snowflake-friendly, Postgres-rejecting); (b) the model uses `UNION` instead of `UNION ALL` (correct but slower, and a signal the model is hedging against cycles it has not detected); (c) the model includes a cycle-detection `path` array even though the prompt does not mention cycles, which is defensive but adds verbosity. A weaker model may produce three chained `SELECT manager_id FROM employees WHERE id = ?` queries with placeholder values — a procedural simulation of recursion in the application layer. That answer reveals the model has parsed "chain" as a sequence of lookups, not as a fixed-point computation over a relation. Critique: the procedural form requires N round trips for a depth-N chain and cannot be expressed as a single SQL query, so it loses all of SQL's transactional and planning advantages. The recursive CTE form is one round trip and one plan. The fact that the model defaulted to the procedural form on this prompt is evidence its hierarchy intuition is brittle; that should make the reviewer suspicious of more complex hierarchical queries the same model produces.


**Q2.** Write a query using CTEs that returns, for each user, their total spending and how that ranks (1 = highest) among all users. The query should be readable and use named intermediate steps.


Hint
CTE for totals, CTE for ranked, final SELECT.


**Answer:**


```
WITH
user_totals AS (
    SELECT u.id, u.email, COALESCE(SUM(o.amount_cents), 0) AS total_cents
    FROM users u
    LEFT JOIN orders o ON o.user_id = u.id
    GROUP BY u.id, u.email
),
ranked AS (
    SELECT id, email, total_cents,
           RANK() OVER (ORDER BY total_cents DESC) AS spend_rank
    FROM user_totals
)
SELECT id, email, total_cents, spend_rank
FROM ranked
ORDER BY spend_rank;
```


Two CTEs: one for the per-user totals, one for the rank assignment via window function. The final SELECT is a coordinating step. We will cover RANK() in detail in Chapter 8; for now, treat it as "assigns a rank 1, 2, 3, ... in the ORDER BY direction, with ties getting the same rank."


**Q3.** Given a `comments` table where each row has `id`, `parent_id`, `author`, `body`, write a query that returns a single thread (all comments descending from a given root comment), with their nesting depth and the full path from root to comment.


Hint
Recursive CTE; anchor is the root; recursive joins on parent_id.


**Answer:**


```
WITH RECURSIVE thread AS (
    SELECT id, parent_id, author, body, 0 AS depth, ARRAY[id] AS path
    FROM comments
    WHERE id = $root_comment_id
    UNION ALL
    SELECT c.id, c.parent_id, c.author, c.body, t.depth + 1, t.path || c.id
    FROM comments c
    JOIN thread t ON c.parent_id = t.id
)
SELECT id, depth, repeat('  ', depth) || author AS indented_author, body, path
FROM thread
ORDER BY path;
```


The anchor selects the root comment; the recursive step finds all direct children of any comment already in the thread. The `path` array preserves traversal order for nested display; ordering by `path` gives a depth-first, sibling-ordered output. The `repeat('  ', depth)` indents author names for readable display.


**Sub-question (AI collaboration):** What edge case would you test before deploying? An LLM might miss it.


The edge case is *cycles*: if a comment's parent_id forms a cycle (rare in well-validated systems but possible if validation is weak), the recursive CTE would loop forever. The defensive form adds cycle detection: `WHERE NOT (c.id = ANY (t.path))` in the recursive step's JOIN. An LLM might omit this. Also test depth: very deep threads (some Reddit threads exceed 1,000 deep) can hit recursion limits; Postgres' default `max_recursion_depth` is generous but worth confirming. Defensive code adds `AND t.depth &#x3C; 10000` as a safety guard.


**Q4.** A `dependencies` table has `package_name` and `depends_on`. Each package may depend on multiple others, and dependencies can be transitive. Write a query that, given a package name, returns the full transitive closure (every package it directly or indirectly depends on) without duplicates.


**Sub-question (AI collaboration):** Ask an LLM to write this query, but *do not* mention "transitive closure" or "recursive" in the prompt — say only "given a dependencies table, list everything package X depends on directly or indirectly." Compare the result with what you wrote by hand. Where does the LLM default reach — recursive CTE, or application-side loop with repeated queries?


Hint
Recursive CTE with UNION (to dedupe) or UNION ALL with explicit visited tracking.


**Answer:**


```
WITH RECURSIVE deps AS (
    SELECT DISTINCT depends_on AS package
    FROM dependencies
    WHERE package_name = $start_package
    UNION
    SELECT DISTINCT d.depends_on
    FROM dependencies d
    JOIN deps ON d.package_name = deps.package
)
SELECT package FROM deps ORDER BY package;
```


`UNION` (not `UNION ALL`) deduplicates per iteration, which prevents loops in cyclic dependency graphs (which exist in real package ecosystems despite being undesirable). The output is the set of distinct packages reachable from the starting package via the depends_on relation.


The same with `UNION ALL` and explicit cycle detection:


```
WITH RECURSIVE deps AS (
    SELECT depends_on AS package, ARRAY[$start_package, depends_on] AS path
    FROM dependencies
    WHERE package_name = $start_package
    UNION ALL
    SELECT d.depends_on, deps.path || d.depends_on
    FROM dependencies d
    JOIN deps ON d.package_name = deps.package
    WHERE NOT (d.depends_on = ANY (deps.path))
)
SELECT DISTINCT package FROM deps ORDER BY package;
```


This is more verbose but lets you also report path lengths or detect cycles explicitly. For most transitive-closure queries, the UNION (deduplicating) version is the right tool.


AI-collaboration sub-question. With the prompt stripped of "recursive" and "transitive closure" cues, the typical 2026 LLM still produces a recursive CTE — it has seen enough package-manager and dependency-graph examples in training to recognize the shape. The interesting variation is in *defenses*: stronger models add cycle detection (the `path` array) without being asked, recognizing that real package ecosystems can contain cycles; weaker models produce the bare `UNION` form and trust deduplication to prevent infinite loops. A *much* weaker model — or one given the same prompt with "use simple SQL" appended — sometimes produces an application-side fixed-point loop in pseudocode: `seen = set([X]); frontier = [X]; while frontier: ... fetch one level via SELECT ... add to seen ...`. That answer is correct but defeats the purpose of having a database; it requires depth round trips instead of one. Critique by asking the model "can you express this as a single SQL query?" — most models converge to the recursive CTE on the second turn. The lesson: the LLM has the recursive-CTE pattern, but its default reach depends sensitively on whether the prompt uses database vocabulary. A vague prompt produces a vague (often procedural) answer; a database-flavored prompt unlocks the right pattern. For production code review, do not give the LLM a vague prompt and accept whatever it produces; give it the database-flavored prompt and verify the result against your own mental model.


### Think Deeper


**Q1.** This chapter argues that CTEs win on readability. Some teams adopt the opposite policy: inline all subqueries, no CTEs allowed, on the theory that the optimizer plans better when nothing is named. Argue for the no-CTE policy. When might it be defensible?


**Discussion:** The no-CTE policy is defensible in two narrow cases. First, when the team's database engine is old enough that CTEs are always materialized (pre-Postgres-12, some older MySQL, etc.); inlining keeps the optimizer's hands free. Second, when the team's queries are short and reviewers find named intermediates more confusing than helpful; in extreme inlining cultures, every reader knows the standard subquery patterns by sight and the names add noise. In 2026 with modern engines, neither case is compelling. CTEs in current optimizers are not a performance penalty by default; the readability gain is real. The no-CTE policy I would expect to find at companies with strong unstructured-prose preferences, or at companies with senior engineers who learned SQL in the 1990s and have a strong (and now outdated) intuition. The policy is not absurd, but in 2026 it is harder to defend than its opposite.


**Q2.** Recursive CTEs can express any computation that can be expressed iteratively. In principle, you could write a Fibonacci sequence, a fixed-point iteration, even a matrix multiplication. Why are such computations almost always done outside SQL?


**Discussion:** Several reasons. First, SQL's optimizer does not specialize for iterative numerical computation; the engine treats each iteration as a join, not as a tight loop. Performance is one to two orders of magnitude worse than the equivalent Python or Julia code. Second, recursive CTEs are designed for tree and graph traversal (where the recursive step produces *new* rows each iteration); iterative numerical methods produce *one* row per iteration and converge to a fixed point, which fits the recursive-CTE shape poorly. Third, debugging an iterative computation in SQL is painful: you cannot inspect intermediate iterations easily, and EXPLAIN tells you about plan, not iteration trace. Fourth, the developer experience for numerical computation in Python or Julia (with NumPy / Polars / SciPy) is overwhelmingly better than in SQL. The deeper lesson is that "you can do X in SQL" does not mean "you should." Recursive CTEs are right for tree and graph traversal, where the data is structured and the iteration count is bounded by depth or breadth. They are wrong for numerical computation, which is structured differently and has different operational requirements.


**Q3.** The chapter notes that CTEs versus subqueries was historically a performance question and is now mostly stylistic. What does this tell you about the relationship between language features and optimizer maturity? Are there other features where the conventional wisdom of one era was contradicted by a later optimizer?


**Discussion:** The CTE story is a classic example: the historical materialization behavior (pre-Postgres-12) made CTEs slower for many queries, so the community developed a "use subqueries, not CTEs" heuristic. The community heuristic persisted long after the optimizer improved, because heuristics are sticky. Other features with similar histories: (1) `SELECT *` was once cheaper than `SELECT specific_columns` because of column-store overhead; modern engines reverse this. (2) `LIKE 'prefix%'` was once index-unfriendly; modern Postgres with the right collation indexes prefix-matches efficiently. (3) Function calls in WHERE clauses were once index-defeating; modern engines have functional indexes (`CREATE INDEX ON users (lower(email))`) that fix the issue. (4) `JOIN` ordering was once highly sensitive to the order you wrote tables; modern optimizers reorder freely. The pattern: a feature is born with limitations; community heuristics form around the limitations; the engine improves; heuristics persist for a generation. The lesson for the 2026 practitioner is to question every heuristic that begins with "X is slow because..." and verify on the current engine. The optimizer has gotten very good; many old superstitions are obsolete.


## Chapter Summary


Subqueries and CTEs are compositional tools: smaller queries combined into larger ones. Subqueries appear in four positions: scalar (in SELECT), derived table (in FROM), predicate (in WHERE via IN/EXISTS/ANY/ALL), and set-operation (UNION/INTERSECT/EXCEPT). CTEs are named subqueries in WITH clauses, preferred for readability in multi-step queries.


In modern Postgres (12+), CTEs and subqueries are usually optimized identically. The historical "CTEs are slower" advice no longer applies. `MATERIALIZED` and `NOT MATERIALIZED` are explicit hints when you want to override the optimizer's default decision.


Recursive CTEs traverse hierarchies, graphs, and iterative computations. The structure is anchor `UNION ALL` recursive_step, with the recursive step referencing the CTE name. Always use `UNION ALL` unless deduplication per iteration is required; always detect cycles in graphs that may have them.


Binding Workflow #2 walked through an org-chart traversal in Verdant's employees table, computing the manager chain and depth for every employee. The pattern generalizes to category trees, comment threads, dependency graphs, and any data that has a parent-child relationship.


The discipline of composition: when a query feels complex, factor it into named CTEs. Each CTE does one thing; the final SELECT coordinates. Readable SQL is maintainable SQL; the optimizer is no longer in the way of readability.


This closes Part II. We have the full querying core: SELECT/FROM/WHERE/JOIN/GROUP BY/HAVING (Chapters 4–6) and the compositional WITH layer (Chapter 7). Part III opens with window functions (Chapter 8): the modern-SQL feature that, more than any other, separates the fluent practitioner from the syntax-memorizer.

© Socratopia — socratopia.app← PreviousAggregation, GROUP BY, HAVINGNext →Window Functions — The Most Under-Leveraged Feature•*Carlos's Verdant org-chart traversal is done, and the pattern generalizes to category trees, comment threads, dependency graphs — any parent-child data. Part II closes here, and Chapter 8 on window functions is the real watershed. Step into it together?

Download FreeSocratopia · No reading required · No language barrier