# Chapter 4: SQL Fundamentals


Chapter 3 gave us the shape of data: relations, tuples, keys, references. This chapter gives us the language for asking questions of that shape and changing it. SQL (Structured Query Language) is the *lingua franca* every major relational database speaks — with dialect differences — and it has outlived every competing query language since 1974.


This is not a SQL reference manual. By the end of this chapter you should read and write SQL that handles 90% of real operational queries, and understand **why SQL is shaped the way it is** — the logical evaluation order, the join types, the `NULL` behavior — well enough that no future SQL construct feels arbitrary. Every example anchors in Thread A (the university registration system from Chapters 2–3):


```
Students(id, name, email)
Instructors(id, name, office, phone)
Courses(id, title, credits, instructor_id → Instructors)
Enrollments(student_id → Students, course_id → Courses, grade)
```


## 4.1 The Two Halves of SQL: DDL and DML


SQL has two layers. **DDL — Data Definition Language** (`CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`, `CREATE INDEX`, `CREATE VIEW`) defines the schema. **DML — Data Manipulation Language** (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) operates on the contents. Day-to-day work is mostly DML, but a careful `SELECT` against a sloppy schema is still wrong.


### DDL — Creating the Schema


The full DDL for our university registration system, built bottom-up so foreign key references are satisfiable:


```
CREATE TABLE Students (
  id    INTEGER PRIMARY KEY,
  name  VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE Instructors (
  id     INTEGER PRIMARY KEY,
  name   VARCHAR(100) NOT NULL,
  office VARCHAR(50),
  phone  VARCHAR(20)
);

CREATE TABLE Courses (
  id            INTEGER PRIMARY KEY,
  title         VARCHAR(200) NOT NULL,
  credits       INTEGER      NOT NULL CHECK (credits BETWEEN 1 AND 12),
  instructor_id INTEGER      NOT NULL REFERENCES Instructors(id)
);

CREATE TABLE Enrollments (
  student_id INTEGER NOT NULL REFERENCES Students(id) ON DELETE RESTRICT,
  course_id  INTEGER NOT NULL REFERENCES Courses(id)  ON DELETE RESTRICT,
  grade      VARCHAR(3),
  CHECK (grade IS NULL OR grade IN
         ('A+','A','A-','B+','B','B-','C+','C','C-','D+','D','D-','F')),
  PRIMARY KEY (student_id, course_id)
);
```


A few things to notice in this DDL:


- `REFERENCES Instructors(id)` creates the foreign key. The default action on delete is typically RESTRICT in most databases, but we state it explicitly on `Enrollments` for clarity.
- `CHECK (credits BETWEEN 1 AND 12)` encodes the business rule ("a course is worth 1–12 credits") directly in the schema. No bug in the application can insert an 800-credit course.
- `CHECK (grade IS NULL OR grade IN (...))` uses the three-valued logic from Chapter 3.6: we permit `NULL` (ungraded) *or* a grade from the valid set.
- `PRIMARY KEY (student_id, course_id)` is a composite primary key. Exactly one row per (student, course) pair.


### `ALTER TABLE` — Evolving the Schema


Schemas change over time. The registrar decides to track enrollment dates:


```
ALTER TABLE Enrollments
  ADD COLUMN enrolled_on DATE;
```


Existing rows get `NULL` for `enrolled_on`. To require the column going forward, backfill first, then tighten:


```
UPDATE Enrollments SET enrolled_on = '2026-01-01'
WHERE enrolled_on IS NULL;

ALTER TABLE Enrollments
  ALTER COLUMN enrolled_on SET NOT NULL;
```


Most production schema migrations are a few carefully ordered steps like this, designed to evolve the schema without breaking running applications.


### `DROP TABLE` — The Most Dangerous SQL


```
DROP TABLE Enrollments;
```


Deletes the table and all its data, instantly and irreversibly, with no confirmation. Production databases should guard `DROP TABLE` behind a migration framework, permissions, or review process — it cannot be undone without a backup, and careless ones have ended careers.


## 4.2 `INSERT`, `UPDATE`, `DELETE`: Writing Data


### `INSERT`


Single row, multi-row, and `INSERT ... SELECT`:


```
INSERT INTO Students (id, name, email)
VALUES (1001, 'Alice Wong', 'alice.wong@uni.edu');
```


```
INSERT INTO Enrollments (student_id, course_id, grade) VALUES
  (1001, 101, 'A'),
  (1001, 102, 'B+'),
  (1002, 101, 'A-'),
  (1002, 103, 'B'),
  (1003, 102, 'A');
```


```
INSERT INTO ArchivedEnrollments (student_id, course_id, grade)
SELECT student_id, course_id, grade
FROM Enrollments
WHERE course_id IN (
  SELECT id FROM Courses WHERE credits = 0 -- discontinued courses
);
```


`INSERT ... SELECT` is how bulk data typically moves between tables — one server-side statement, faster and safer than round-tripping rows through the client.


### `UPDATE`


```
UPDATE Instructors
SET name = 'Dr. Soo-min Park'
WHERE id = 42;
```


A `WHERE` clause is mandatory in any sane production environment. `UPDATE Enrollments SET grade = 'A';` assigns everyone an A — exactly what SQL was told to do. PostgreSQL's `safe-updates` mode rejects unfiltered `UPDATE`/`DELETE` at the client level; use it.


### `DELETE`


```
DELETE FROM Enrollments
WHERE student_id = 1001 AND course_id = 102;
```


Same caution: a `DELETE` without `WHERE` removes every row in the table.


### The Consequences of Missing `WHERE`


A real incident pattern: an engineer means to run `DELETE FROM Customers WHERE id = 47;`, gets distracted mid-statement, and hits Enter at the first `;` — wiping the entire table. If the session was in auto-commit (the default), there is no undo, only backup restore.


### Common Misconception


"`ROLLBACK` will save me" — only if you were in an explicit transaction. Most SQL clients are in auto-commit mode by default, meaning each statement is its own transaction that commits immediately. To have `ROLLBACK` available, you must start a transaction explicitly: `BEGIN;` before your risky statement. (We'll go much deeper into transactions in Chapter 13; for now, the practical advice is: always wrap dangerous statements in `BEGIN ... COMMIT` blocks.)


## 4.3 `SELECT`: The Heart of SQL


`SELECT` is where you spend most of your SQL hours. Its structure, in full:


```
SELECT   [DISTINCT] select_expressions
FROM     table_expression
WHERE    filter_expression
GROUP BY grouping_expressions
HAVING   group_filter_expression
ORDER BY ordering_expressions
LIMIT    n
OFFSET   m
```


You rarely use all seven at once, but knowing they exist — and their evaluation order — is the foundation of SQL that doesn't silently do the wrong thing.


### The Logical Evaluation Order


SQL reads top-to-bottom in the text, but *evaluates* in a different order. Roughly:


1. **FROM** — decide which tables and joins provide the row universe.
2. **WHERE** — filter the rows.
3. **GROUP BY** — partition surviving rows into groups.
4. **HAVING** — filter groups.
5. **SELECT** — compute output columns for each row or group.
6. **DISTINCT** — remove duplicate output rows.
7. **ORDER BY** — sort the output.
8. **LIMIT / OFFSET** — trim the output.


This is a *logical* order; the real query plan can look wildly different (Chapter 11). But the logical order is what determines *correctness*. For example:


- You cannot use a `SELECT`-list alias in a `WHERE` clause, because `WHERE` is evaluated before `SELECT` computes the alias.
- You cannot use a non-aggregated column in `SELECT` alongside a `GROUP BY` unless the column is in the `GROUP BY` — because by then the row identity is lost.
- `ORDER BY` *can* use `SELECT`-list aliases, because it is evaluated after `SELECT`.


### `FROM` and Simple `SELECT`


```
SELECT id, name, email FROM Students;
SELECT * FROM Students;
```


`*` means "all columns" — handy in ad-hoc queries, dangerous in production: a schema change can break application code or deliver unexpected columns. Name columns explicitly in any query that outlives your terminal.


### `WHERE`: Filtering


```
SELECT name FROM Students WHERE id = 1001;
SELECT name FROM Students WHERE name LIKE 'A%';
SELECT * FROM Courses WHERE credits > 3 AND credits &#x3C;= 6;
SELECT * FROM Enrollments WHERE grade IS NULL;
```


Four patterns: exact match (`= 1001`), pattern (`LIKE` with `_` for one character, `%` for any sequence), range (combine comparisons with `AND`/`OR`), and the null test (`IS NULL`/`IS NOT NULL`, never `= NULL`).


### `ORDER BY` and `LIMIT`


```
SELECT name, email FROM Students
ORDER BY name ASC
LIMIT 10;
```


`ASC` is default; `DESC` reverses. Order by multiple columns (`ORDER BY last_name, first_name`) to break ties on the first by the second. `LIMIT` without `ORDER BY` gives "some ten rows, who knows which" — relations are sets with no inherent order.


```
SELECT name FROM Students ORDER BY id LIMIT 20 OFFSET 40;
```


This is the third page of 20. `OFFSET` pagination scales poorly (the engine still scans and discards the first `OFFSET` rows); Chapter 8 discusses keyset pagination as an alternative.


## 4.4 Joins


Joins are where SQL earns its keep. The relational model *relies* on foreign keys for structure (Chapter 3), and joins are the mechanism for following those references.


Our Thread A question: "What courses is Alice Wong enrolled in?"


```
SELECT c.title, c.credits
FROM Students s
JOIN Enrollments e ON s.id = e.student_id
JOIN Courses     c ON e.course_id = c.id
WHERE s.name = 'Alice Wong';
```


We followed two foreign key references: `Enrollments.student_id → Students.id`, and `Enrollments.course_id → Courses.id`. Three tables joined produces rows that have *all* of Alice's enrollments *and* the course information for each.


### The Five Join Types


SQL has five join types. They differ in how they handle rows that *don't* match.


Let's set up two sample tables to make the differences visible:


`A` has rows: `(1), (2), (3)`
`B` has rows: `(2), (3), (4)`


| Join type | Semantics | Result for `A JOIN B ON A.x = B.y` |
|---|---|---|
| `INNER JOIN` | Only rows where the join condition holds | `(2,2), (3,3)` |
| `LEFT OUTER JOIN` | All rows from A; unmatched rows of A get NULLs for B | `(1,NULL), (2,2), (3,3)` |
| `RIGHT OUTER JOIN` | All rows from B; unmatched rows of B get NULLs for A | `(2,2), (3,3), (NULL,4)` |
| `FULL OUTER JOIN` | All rows from both; unmatched get NULLs | `(1,NULL), (2,2), (3,3), (NULL,4)` |
| `CROSS JOIN` | Cartesian product of A and B; no condition | `(1,2), (1,3), (1,4), (2,2), (2,3), (2,4), ...` (9 rows) |


In SQL syntax:


```
SELECT * FROM A INNER JOIN B ON A.x = B.y;
SELECT * FROM A LEFT JOIN  B ON A.x = B.y;  -- "OUTER" is optional
SELECT * FROM A FULL JOIN  B ON A.x = B.y;
SELECT * FROM A CROSS JOIN B;
```


`INNER` and `OUTER` are often omitted: `JOIN` on its own means `INNER JOIN`, and `LEFT JOIN` means `LEFT OUTER JOIN`. The formal names help in mentally distinguishing them.


### When to Use Each


- **INNER JOIN** — the default choice. "Give me rows where the relationship exists." "Find students *who have* enrollments."
- **LEFT JOIN** — "Give me all rows from the left side, whether or not they have matches." "Find *all* students, with their enrollments if any — including students with zero enrollments." Typical for "list X with its related Y" queries where some X's might have no Y.
- **RIGHT JOIN** — the mirror of LEFT. In practice rarely used, because you can always write it as a LEFT JOIN with the table order swapped. Some style guides ban `RIGHT JOIN` outright for consistency.
- **FULL OUTER JOIN** — "Give me everything, matched or not." Used in reconciliation queries: comparing two tables that should match and finding discrepancies.
- **CROSS JOIN** — every row of A with every row of B. Used deliberately for generating combinations (e.g., every student × every course to produce an "eligible enrollment matrix"). Usually followed by a `WHERE` that filters — at which point it is logically equivalent to an INNER JOIN. Prefer explicit `CROSS JOIN` only when that's genuinely what you mean.


> ### Warning: WHERE on the Right Side of a LEFT JOIN Silently Kills the Outer Join
>
>
> This is one of the most common and most silent SQL bugs. Once you see it, you will spot it everywhere.


>
> ```
> -- WRONG: this silently becomes an INNER JOIN!
> SELECT s.name, e.course_id
> FROM Students s
> LEFT JOIN Enrollments e ON s.id = e.student_id
> WHERE e.course_id > 100;   -- ← filters out NULL rows from the left join
> ```
>
>
> Students with no enrollments have `e.course_id = NULL`. The condition `NULL > 100` evaluates to `UNKNOWN` in SQL's three-valued logic, and `WHERE` removes any row that is not `TRUE` — so all the unmatched students disappear. The `LEFT JOIN` has been silently downgraded to an `INNER JOIN`.


> **Fix: move the right-side filter into the `ON` clause.**


>
> ```
> SELECT s.name, e.course_id
> FROM Students s
> LEFT JOIN Enrollments e
>   ON s.id = e.student_id AND e.course_id > 100;
> ```
>
>
> Now the filter applies only to matching rows; unmatched students still appear with `NULL` course_id. The rule: **filters on the *preserved* (left) side go in `WHERE`; filters on the *nullable* (right) side go in `ON`.**


### Thread A Example: Students With and Without Enrollments


```
SELECT s.name, COUNT(e.course_id) AS n_enrollments
FROM Students s
LEFT JOIN Enrollments e ON s.id = e.student_id
GROUP BY s.id, s.name
ORDER BY n_enrollments DESC;
```


If we had used `INNER JOIN`, we would silently omit students with zero enrollments. The `LEFT JOIN` preserves them with `n_enrollments = 0`. This is a common off-by-one-N bug: junior SQL authors write `INNER JOIN` and wonder why their "students ranked by enrollment count" report doesn't include Alice, who hasn't enrolled in anything yet.


### Self-Joins


A self-join is a table joined with itself — useful when a single table encodes relationships among its own rows. Given `Employees(id, name, manager_id)`, to pair employees with managers:


```
SELECT e.name AS employee, m.name AS manager
FROM Employees e
LEFT JOIN Employees m ON e.manager_id = m.id;
```


`LEFT JOIN` handles the CEO (whose `manager_id` is NULL). Aliases (`e`, `m`) are required — both sides are the same table, so they need distinct names.


## 4.5 `GROUP BY` and Aggregation


Aggregates summarize multiple rows into a single value. The five fundamental aggregates:


- `COUNT(*)` — count of rows.
- `COUNT(expr)` — count of rows where `expr` is not null.
- `SUM(expr)` — sum of non-null values.
- `AVG(expr)` — average of non-null values.
- `MIN(expr)` / `MAX(expr)` — extremes of non-null values.


Plus a few less common but important ones:


- `COUNT(DISTINCT expr)` — number of distinct non-null values.
- `STRING_AGG(expr, separator)` / `ARRAY_AGG(expr)` — concatenate or collect into a list.


Across a whole table:


```
SELECT COUNT(*), AVG(credits), MAX(credits)
FROM Courses;
-- 500, 3.42, 6
```


Per group:


```
SELECT instructor_id, COUNT(*), AVG(credits)
FROM Courses
GROUP BY instructor_id;
```


One row per distinct `instructor_id`, each row summarizing that instructor's courses.


### The `GROUP BY` Rule


In a query with `GROUP BY`, every column in the `SELECT` list must be either:


- a column listed in the `GROUP BY`, or
- inside an aggregate function.


Why? Because after grouping, each row in the output corresponds to *many* input rows. "Select `title`" is meaningless — which of the many titles in the group? "Select `COUNT(title)`" or "select `MAX(title)`" makes sense — the aggregate collapses them into one value.


Most databases reject queries that violate this rule. Historical MySQL did not — it silently picked a random row's value, producing notorious bugs; modern MySQL enforces it by default.


### `HAVING`: Filtering Groups


`WHERE` filters rows *before* grouping; `HAVING` filters groups *after*.


```
-- Instructors with at least 5 courses and average credits >= 3
SELECT instructor_id, COUNT(*) AS n_courses, AVG(credits) AS avg_credits
FROM Courses
GROUP BY instructor_id
HAVING COUNT(*) >= 5 AND AVG(credits) >= 3;
```


`HAVING` can reference aggregates; `WHERE` cannot, because aggregates aren't computed yet when `WHERE` runs. The two clauses genuinely differ in what they see — compare:


```
-- "Instructors who teach at least one course worth >= 4 credits"
-- (Filter individual rows: keep only 4+ credit rows; then count groups)
SELECT instructor_id, COUNT(*)
FROM Courses
WHERE credits >= 4
GROUP BY instructor_id;

-- "Instructors whose AVERAGE credits is >= 4"
-- (Group first; then filter groups by their aggregate)
SELECT instructor_id, AVG(credits)
FROM Courses
GROUP BY instructor_id
HAVING AVG(credits) >= 4;
```


The two queries answer genuinely different questions; picking the right one is a skill that comes from catching the bug a few times.


### Common Misconception


Engineers often write:


```
SELECT s.name, e.course_id
FROM Students s JOIN Enrollments e ON s.id = e.student_id
GROUP BY s.name;
```


and get an error or (on loose MySQL) nondeterministic output. The question is ambiguous — "for each name, what course_id?" — and SQL correctly refuses to guess. If you want "one course_id per name", you must tell the query *which* one: `MAX(e.course_id)`, `MIN(e.course_id)`, or aggregate in some other way. This rule forces SQL authors to be explicit about what a "group" means.


## 4.6 `DISTINCT` and Bag vs Set Semantics


Chapter 3 noted that strict relations are sets but SQL uses bag semantics (duplicates permitted). `DISTINCT` collapses them:


```
SELECT student_id FROM Enrollments;           -- 1001 may appear 8 times
SELECT DISTINCT student_id FROM Enrollments;  -- each id at most once
```


`DISTINCT` is not free — it forces a sort or hash to detect duplicates. When you only need "does a match exist?", `EXISTS` (Chapter 8) is usually faster:


```
SELECT s.id, s.name FROM Students s
WHERE EXISTS (SELECT 1 FROM Enrollments e WHERE e.student_id = s.id);
```


## 4.7 Thread A Worked Example: "Who's in Alice's Database Class?"


Let's walk through a realistic multi-join query, translating from English to SQL step by step.


English question: "List the names and emails of all students enrolled in Dr. Chen's Introduction to Databases course, ordered by last name."


Step 1: Which tables do I need? Students (for names and emails), Enrollments (to know who's enrolled), Courses (to identify the specific course), Instructors (to filter by Dr. Chen).


Step 2: How do the tables connect? Students ↔ Enrollments on student_id; Enrollments ↔ Courses on course_id; Courses ↔ Instructors on instructor_id.


Step 3: What are the filters? `Instructors.name = 'Dr. Chen'` and `Courses.title = 'Introduction to Databases'`.


Step 4: What's the output? `Students.name, Students.email`.


Step 5: What's the order? Last name — but the schema stores full name. For simplicity, assume we can sort the whole `name` string alphabetically (real systems with first/last names would split the column).


Writing it:


```
SELECT s.name, s.email
FROM Students s
JOIN Enrollments e ON s.id = e.student_id
JOIN Courses     c ON e.course_id = c.id
JOIN Instructors i ON c.instructor_id = i.id
WHERE i.name = 'Dr. Chen'
  AND c.title = 'Introduction to Databases'
ORDER BY s.name;
```


This is the archetypal operational query: four tables joined, two filters, simple ordering. You will write hundreds like it. Notice the discipline — every table has an alias, every join has an explicit `ON`, every column is qualified with its table alias — which makes the query readable and maintainable.


**Thread A milestone reached:** we can now answer the "what courses is Alice enrolled in?" question (and many cousins) with one SQL statement. Remember in Chapter 2 this took a custom Python script per question. That is the SQL payoff.


**Thread B preview:** the same joins appear in the 20-minute query we'll meet in Chapter 7 — `SELECT s.name, c.title, i.name FROM Students s JOIN Enrollments e JOIN Courses c JOIN Instructors i WHERE s.year = 4`. The *query* is similar; what changes in later chapters is the *physical execution* and its performance implications. At 100,000 rows without indexes, this exact join structure takes 20 minutes.


## 4.8 Transactions: A First Taste


Chapter 13 is the full transactions chapter; here's the preview you need before then. A **transaction** groups SQL statements into an all-or-nothing unit — either every statement takes effect, or none does.


```
BEGIN;
  UPDATE Accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE Accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
```


If the server crashes between the two updates, neither is visible after recovery. If both succeed and you `COMMIT`, both become visible atomically. You also get rollback on demand:


```
BEGIN;
  DELETE FROM Enrollments WHERE grade = 'F';
  -- wait, did I mean that? Let me check.
  SELECT COUNT(*) FROM Enrollments WHERE grade = 'F';
  -- ah, this would delete 4,000 rows, not what I intended.
ROLLBACK;
```


The `DELETE` has been "undone" — never visible to other sessions, and now fully reverted.


**Savepoints** give finer-grained rollback inside a transaction: `SAVEPOINT before_x;` marks a point, and `ROLLBACK TO SAVEPOINT before_x;` undoes only the statements after it while keeping earlier work alive until the final `COMMIT`.


Chapter 13 goes far deeper — isolation, concurrency, ACID. The takeaway for now is that the transaction is the atomic unit, and auto-commit mode has silently destroyed enormous amounts of production data.


## 4.9 Indexes: A First Taste


Indexes get their own chapter (10), but you need a working mental model now. An **index** is a separate data structure the DBMS maintains on a column (or set of columns) to speed up lookups in `WHERE` clauses and joins.


```
CREATE INDEX idx_enrollments_student ON Enrollments(student_id);
```


Now `WHERE student_id = 1001` uses the index instead of scanning all of `Enrollments`. On 80,000 rows this changes 625 page reads (full scan, Chapter 2) into about 4 page reads (B+ tree traversal, Chapter 10).


> **A note on the numbers you will see across chapters.** Thread A mentions several page-read figures; they are not inconsistent, they refer to *different queries*:


> - **625 pages** (Ch 2, §2.1): scanning all Enrollments — the naive single-table scan.
- **4 pages** (this section): a single indexed lookup of one student's enrollments (the B+ tree descent only).
- **8,200 pages** (Ch 9, §9.4): the *full* "find Alice's courses with titles and instructor names" query with *no* indexes — a multi-table nested-loop with re-scanning Enrollments for every Student row and so on.
- **32 pages** (Ch 10, §10.9): the same full multi-table query *with* indexes on `Students(name)`, `Enrollments(student_id)`, and the primary keys of `Courses` and `Instructors`.


> Each number is the cost of a different question at a different point in the design. Keep the scope straight when comparing.


Two caveats: indexes are not free — every one slows `INSERT`/`UPDATE`/`DELETE` because it must be maintained alongside the table. And not every query can use an index (e.g. `WHERE email LIKE '%@uni.edu'` cannot use an index on `email`; Chapter 10 covers the rules). Rule of thumb: index every foreign key and every column frequently used in `WHERE` or `ORDER BY`; Chapter 10 refines this.


## Tradeoffs Summary


- **DDL rigidity trades schema flexibility for machine-checked structure.** Declaring a column `INTEGER NOT NULL` means a future program cannot insert `"n/a"`; it also means adding a new required attribute is a migration, not a dictionary update. Rigid types are why rows stay sane years later.
- **Declarative SQL trades fine-grained control for optimizer freedom.** You describe *what*, not *how*; the engine picks scan order, join algorithm, and index usage. You lose the ability to hand-tune every plan, and gain plans that improve as statistics and hardware change without code edits.
- **Each index trades write throughput for read speed.** Every `INSERT`, `UPDATE`, or `DELETE` must maintain every index on the table. A wisely chosen index on a foreign key pays for itself on reads; a speculative index on a rarely queried column silently taxes every write.
- **Transaction scope (BEGIN/COMMIT boundaries) trades concurrency for atomicity.** A short transaction holds fewer locks but may split a logical operation across commits; a long one guarantees all-or-nothing but starves other writers. The atomic unit must be as small as correctness allows, not smaller.
- **`DISTINCT` and `GROUP BY` trade CPU work (usually a sort or hash) for duplicate-free output.** When the duplicates are real signal (for `AVG`, `COUNT`) keep them; when they are accidental from a join, `DISTINCT` is the right fix — but recognize you just paid for a sort.
- **Outer joins trade plan simplicity for null-preserving output.** A `LEFT JOIN ... WHERE x IS NULL` is how "rows with no match" is expressed, but it also means every later predicate on the right-hand columns must be null-aware. Many subtle bugs live in this conversion.


## 4.10 Exercises


### Concept Check


**Q1.** Rewrite each of these in SQL:
(a) Count the number of courses that have exactly 4 credits.
(b) Find the student with the largest id number.
(c) Find all enrollments with no grade assigned.
(d) Find all students whose name starts with 'B' or 'C'.


Hint
(c) requires the null-aware test. (d) either two conditions joined by OR or a pattern.


**Answer:**
(a) `SELECT COUNT(*) FROM Courses WHERE credits = 4;`
(b) `SELECT * FROM Students ORDER BY id DESC LIMIT 1;`
(c) `SELECT * FROM Enrollments WHERE grade IS NULL;`
(d) `SELECT * FROM Students WHERE name LIKE 'B%' OR name LIKE 'C%';` — or equivalently, `WHERE substring(name, 1, 1) IN ('B', 'C');`. Both are correct; the first often uses an index, the second rarely does.


**Q2.** What is the difference between these two queries? Which one is likely to return more rows?


```
-- Query A
SELECT s.name FROM Students s JOIN Enrollments e ON s.id = e.student_id;

-- Query B
SELECT s.name FROM Students s LEFT JOIN Enrollments e ON s.id = e.student_id;
```


Hint
What happens to students with zero enrollments in each case?


**Answer:** Query A returns one row per enrollment — so a student with five enrollments appears five times, and students with zero enrollments don't appear at all. Query B returns one row per enrollment *plus* one row per enrollmentless student (with null `e`-columns). Query B is at least as big as Query A — strictly larger if there are any students with zero enrollments.


Neither is "right" in general — it depends on the question. For "names of students who are enrolled in something" use DISTINCT on Query A. For "names of students, enrolled or not" use Query B. For "count of enrollments per student", you almost certainly want Query B wrapped in a `GROUP BY + COUNT`.


**Q3.** Why does this query fail?


```
SELECT student_id, course_id, COUNT(*)
FROM Enrollments
GROUP BY student_id;
```


**Answer:** `course_id` is neither in the `GROUP BY` nor inside an aggregate. After grouping by `student_id` alone, each row of the output corresponds to one student — with many courses. SQL cannot tell which course_id to return, so it rejects the query.


Fixes, depending on intent:


- If you want to count enrollments per student: drop `course_id`. `SELECT student_id, COUNT(*) FROM Enrollments GROUP BY student_id;`
- If you want counts grouped by (student, course): add `course_id` to the `GROUP BY`. (This is equivalent to the enrollments table itself, since (student_id, course_id) is the primary key — so `COUNT(*)` is always 1.)
- If you want one *representative* course_id per student: `SELECT student_id, MAX(course_id), COUNT(*) FROM Enrollments GROUP BY student_id;`


**Q4.** In the `Orders` schema from Chapter 3's Exercise 3.9 Q1:


```
Customers, Items, Orders, OrderItems
```


Write the SQL to find "for each customer, the total value of their orders, sorted by total descending". Total value = sum of (price_snapshot × quantity) across their order items.


**Answer:**


```
SELECT c.id, c.name, SUM(oi.price_snapshot * oi.quantity) AS total_value
FROM Customers c
JOIN Orders o     ON o.customer_id = c.id
JOIN OrderItems oi ON oi.order_id = o.id
GROUP BY c.id, c.name
ORDER BY total_value DESC;
```


Note that we're using an inner join, so customers with no orders don't appear. If we wanted them too (with `total_value = 0`), use a `LEFT JOIN` from `Customers` and `COALESCE(SUM(...), 0)` to replace null with 0.


### Application Problems


**Q1.** Write SQL for: "For each course, the average grade (as a GPA on a 4.0 scale) among students who have been graded. Ignore ungraded enrollments. Include only courses with at least 5 graded enrollments."


Use this grade-to-GPA mapping (you may hardcode it in a `CASE` expression):


```
A+=4.0, A=4.0, A-=3.7, B+=3.3, B=3.0, B-=2.7,
C+=2.3, C=2.0, C-=1.7, D+=1.3, D=1.0, D-=0.7, F=0.0
```


Hint
Use `CASE` inside `AVG`. Use `HAVING` for the "at least 5" filter.


**Answer:**


```
SELECT
  c.id,
  c.title,
  AVG(CASE e.grade
        WHEN 'A+' THEN 4.0 WHEN 'A'  THEN 4.0 WHEN 'A-' THEN 3.7
        WHEN 'B+' THEN 3.3 WHEN 'B'  THEN 3.0 WHEN 'B-' THEN 2.7
        WHEN 'C+' THEN 2.3 WHEN 'C'  THEN 2.0 WHEN 'C-' THEN 1.7
        WHEN 'D+' THEN 1.3 WHEN 'D'  THEN 1.0 WHEN 'D-' THEN 0.7
        WHEN 'F'  THEN 0.0
      END) AS avg_gpa,
  COUNT(e.grade) AS n_graded
FROM Courses c
JOIN Enrollments e ON e.course_id = c.id
WHERE e.grade IS NOT NULL
GROUP BY c.id, c.title
HAVING COUNT(e.grade) >= 5
ORDER BY avg_gpa DESC;
```


Notes:


- `AVG` automatically skips NULL values, so even without the explicit `WHERE e.grade IS NOT NULL`, ungraded enrollments wouldn't contribute to the average. But the `WHERE` also keeps them out of `COUNT(e.grade)` — actually `COUNT(e.grade)` already skips nulls, so the `WHERE` is optional here. Including it is harmless and clarifies intent.
- The `CASE` expression is a common way to inline a lookup table when the lookup is small. For large lookups, put the mapping in a real table (e.g., `GradePoints(grade, points)`) and `JOIN`.
- A real system would extract the GPA mapping into a view or a proper table so it's not duplicated across queries. Chapter 8 covers views.


**Cross-chapter connection:** this query uses three Thread A tables. Without indexes, at scale (80,000 enrollments, 500 courses), the query does a hash aggregation over the join result — roughly 80,000 hash probes plus 500 output groups. Chapter 11 will reveal the execution plan.


**Q2.** The university wants a roster: "For Dr. Chen's course 'Introduction to Databases', list all enrolled students with their grade (or `(pending)` if the grade is null). Order by student name."


Hint
`COALESCE` replaces nulls with a given value.


**Answer:**


```
SELECT s.name, s.email, COALESCE(e.grade, '(pending)') AS grade
FROM Students s
JOIN Enrollments e ON s.id = e.student_id
JOIN Courses     c ON e.course_id = c.id
JOIN Instructors i ON c.instructor_id = i.id
WHERE i.name = 'Dr. Chen'
  AND c.title = 'Introduction to Databases'
ORDER BY s.name;
```


This is almost identical to the example in Section 4.7 — the only changes are an extra output column with `COALESCE` for the grade, and the enrollment join now provides the grade. `COALESCE(x, y, z)` returns the first of `x, y, z` that is not null; with two arguments it's "x if not null, else y."


**Q3.** Consider this insert of a batch of new enrollments:


```
BEGIN;
INSERT INTO Enrollments (student_id, course_id, grade) VALUES
  (1001, 201, NULL),
  (1002, 201, NULL),
  (1003, 201, NULL),
  (1099, 201, NULL),  -- student 1099 does not exist
  (1005, 201, NULL);
COMMIT;
```


What happens? Which rows end up in the table? If we change `BEGIN`/`COMMIT` to auto-commit (remove them), does the answer change?


Hint
The foreign key constraint on `student_id` is triggered when the 1099 row is inserted. What happens to the rest of the batch?


**Answer:** The foreign key constraint on `Enrollments.student_id` rejects the 1099 row. In most SQL databases, a multi-row `INSERT` is a *single statement*, so it either succeeds entirely or fails entirely — there's no partial result. The 1099 row fails, the whole `INSERT` fails, and the other four rows are not inserted.


Because we're in a `BEGIN ... COMMIT` transaction, the failure rolls back the whole transaction — no rows are added. If we then `COMMIT`, the commit is a no-op (or some clients error on "commit after failed statement"; PostgreSQL errors).


If we remove `BEGIN ... COMMIT` and run in auto-commit mode: each statement is its own transaction, so the `INSERT` still fails atomically on the 1099 row, and still no rows are inserted.


The answer would change if we issued five *separate* `INSERT` statements instead of one batch:


```
INSERT INTO Enrollments VALUES (1001, 201, NULL);
INSERT INTO Enrollments VALUES (1002, 201, NULL);
INSERT INTO Enrollments VALUES (1003, 201, NULL);
INSERT INTO Enrollments VALUES (1099, 201, NULL);  -- fails
INSERT INTO Enrollments VALUES (1005, 201, NULL);
```


In auto-commit mode, the first three succeed, the fourth fails, the fifth succeeds. Now the `Enrollments` table has four new rows.


In an explicit transaction, if we handle the error (catch it, continue), the same pattern applies — but on `COMMIT`, we commit those four rows. If we let the error propagate and end with `ROLLBACK`, no rows commit.


The deeper point: transaction boundaries matter, and "insert this batch atomically" vs "insert these one at a time" is a real design decision. Chapter 13 will make the atomicity story precise.


### Think Deeper


**Q1.** Why does SQL's `ORDER BY` clause evaluate *after* `SELECT`, but `GROUP BY` evaluates *before*? What would break if the order were swapped?


**Discussion:** `GROUP BY` must operate on source data — it's partitioning rows before they are summarized. If `GROUP BY` ran after `SELECT`, the `SELECT` would have already collapsed the rows (with aggregates) or reshaped them in ways that obscure the grouping keys. You can't group aggregates by an aggregate key that no longer exists.


`ORDER BY`, in contrast, is about presentation — sorting the *output*. It's perfectly sensible to say "compute the output rows, then sort them by the computed values." This is why `ORDER BY` can use `SELECT`-list aliases (`ORDER BY avg_gpa DESC`) but `WHERE` and `GROUP BY` cannot — those run before aliases exist.


If the orders were swapped, you'd get bizarre failures. `ORDER BY avg_gpa DESC` followed by `SELECT AVG(grade) AS avg_gpa` would fail because `avg_gpa` hasn't been computed when `ORDER BY` runs. SQL's logical evaluation order is a carefully designed pipeline where each stage can reference only stages before it.


This is also why `WHERE` cannot reference aggregates and `HAVING` can: `WHERE` runs before aggregation, so aggregates don't exist yet; `HAVING` runs after aggregation, so they do. The constraint is not arbitrary — it's a direct consequence of the pipeline shape.


**Q2.** Consider "find students with no enrollments." There are at least three ways to write this in SQL. List them, and discuss which is likely most performant and why.


**Discussion:** Three common forms:


1. **LEFT JOIN and check for NULL:**


```
SELECT s.id, s.name FROM Students s
LEFT JOIN Enrollments e ON s.id = e.student_id
WHERE e.student_id IS NULL;
```
2. **NOT IN:**


```
SELECT id, name FROM Students
WHERE id NOT IN (SELECT student_id FROM Enrollments);
```
3. **NOT EXISTS:**


```
SELECT id, name FROM Students s
WHERE NOT EXISTS (
  SELECT 1 FROM Enrollments e WHERE e.student_id = s.id
);
```


All three produce the same result (in spirit; see caveat below). Which is fastest depends on the optimizer, but typical behavior:


- **LEFT JOIN anti-join** and **NOT EXISTS** both tend to be optimized into an *anti-join* — a join algorithm specifically designed to return left rows with no match on the right. These are usually tied for best performance.
- **NOT IN** is the most dangerous. If `Enrollments.student_id` can ever be NULL, `NOT IN` silently returns *zero rows* (because `x NOT IN (NULL)` evaluates to `UNKNOWN`, filtered out). This is a subtle correctness bug. Performance-wise, `NOT IN` forces the optimizer to materialize the inner set and sometimes can't use an anti-join strategy.


Recommended default: `NOT EXISTS`. It is always correct under nulls, is usually optimized well, and reads naturally ("keep s only if no matching e exists").


**Cross-chapter connection:** Chapter 8 will cover `EXISTS`/`NOT EXISTS` in depth and explain exactly when the optimizer converts them to anti-joins. Chapter 11 covers the anti-join algorithm itself.


**Q3.** A senior engineer says: "Always write your SQL to take advantage of the query optimizer — you don't need to understand how the query executes." A junior engineer replies: "But if I don't understand the execution, how do I know when the optimizer is going to fail me?" Who's right, and what does each perspective capture?


**Discussion:** Both are right, partially.


The senior engineer's point is *mostly* true: the optimizer in a mature DB (PostgreSQL, MySQL, SQL Server, Oracle) is genuinely sophisticated — it handles most queries well enough that hand-tuning is counterproductive. Spending your career hand-writing execution plans is a waste; the optimizer does it better, and it adjusts as data sizes change. Premature optimization of query execution is a real anti-pattern.


The junior engineer's point is true for the *hard* 5% of queries. When a query is slow, the optimizer has picked a plan. To fix it, you need to understand (a) what plan it picked (`EXPLAIN ANALYZE`), (b) why the plan is bad (missing index? stale statistics? incorrect join order?), and (c) how to nudge it toward a better plan (add an index, rewrite the query in an equivalent form, update statistics, add a hint).


The resolution: **write SQL declaratively, but learn to read execution plans.** In day-to-day work you treat the database as a black box ("tell it what you want"). When something is slow, you open the box and diagnose. The skill is knowing when to look — mostly, not; occasionally, absolutely.


This is the central philosophy of Chapters 11 and 12: the optimizer is powerful *and* imperfect, and real engineers need to understand both sides.


## Chapter Summary


This chapter turned the relational model of Chapter 3 into a working language. **DDL** defines the schema, **DML** operates on the data, and `SELECT`'s logical evaluation order (FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT) determines correctness regardless of how the engine actually executes the query.


**Joins** follow foreign keys; the five types (INNER, LEFT/RIGHT/FULL OUTER, CROSS) control how unmatched rows are handled. The most common bug is silently downgrading a LEFT JOIN to an INNER JOIN by putting a right-side filter in `WHERE` instead of `ON`. **GROUP BY / HAVING** is the aggregation mechanism: every non-aggregated `SELECT` column must appear in `GROUP BY`, and `HAVING` filters groups while `WHERE` filters rows. **NULL** permeates every query — handle it explicitly with `IS NULL` and `COALESCE`, because `=` and `!=` silently drop null rows.


We previewed **transactions** (Chapter 13) and **indexes** (Chapter 10) enough that the rest of the book's SQL examples make sense. Thread A milestone: "what courses is Alice enrolled in?" is now one SQL statement instead of a Python script per question. Thread B foreshadowed: the same joins will soon become a "20-minute query" whose cost Chapters 10–12 explain.


Next chapter: good SQL needs good *schemas*. Chapter 5 introduces Entity-Relationship (ER) modeling — deciding what the relations should be *before* we write DDL. Chapter 6 formalizes when a schema is structurally safe via functional dependencies and normal forms.

© Socratopia — socratopia.app← PreviousThe Relational ModelNext →Entity-Relationship Modeling•*What courses is Alice in? That question went from a full Python script to a single SQL sentence. Want to write a few more real queries together and see what surprises come up?

Download FreeSocratopia · No reading required · No language barrier