# Chapter 2: The Relational Mental Model


Suppose you walked into a small library, the kind run by a single librarian who knows every book on every shelf. You hand her a slip of paper with three words on it: "books about coral." A few minutes later she returns with seven books. You look at them, satisfied. You put one back, ask for one more, and leave.


Now suppose you wrote those same three words on a slip of paper and handed it to a database. The database does not know what "books about coral" means. It does not even know what "books" means. What it knows is exactly what you taught it when you defined the schema. If you defined a table named `books` with columns named `id`, `title`, `subject`, `published_year`, and `isbn`, then the database knows that a "book" is a tuple containing those five values. If you defined a table named `subjects` with columns named `name` and `description`, then the database knows that a "subject" is a tuple containing those two values. If you connected the two tables by adding `subject_id` to `books` and pointing it at `subjects.id`, then the database knows that books and subjects are related, but only in that specific structural sense.


This is the relational mental model in miniature. The database is a small, disciplined librarian whose entire knowledge consists of formal definitions: what a tuple looks like, what tables exist, what foreign keys connect them, what predicates can be evaluated. Within that disciplined universe, you can ask astonishingly powerful questions, and the librarian will answer them with absolute precision. Outside that universe, the librarian is helpless.


The job of this chapter is to teach you how to think *inside* that universe. By the end you will know what a relation is in the precise sense, what NULL means and how three-valued logic propagates through it, what the "closed-world assumption" forces you to design for, and why "everything is a table" is a mental move that beginners resist and experts cannot live without. The rest of the book builds on this scaffolding.


## 2.1 What a relation is, precisely


The word "relation" in everyday English suggests connection: two people in a relationship, two ideas in relation to each other. In Codd's relational model the word is used differently and more narrowly. A *relation* is a set of tuples, where every tuple has the same shape, and the shape is described by an *attribute set* with named columns drawn from specified *domains*.


Let me unpack each piece, because every piece matters.


A *tuple* is a fixed-arity record of named values. The tuple `(id: 1, email: 'naomi@helixbiodata.example', created_at: 2026-01-04 09:00:00+00)` has three attributes (`id`, `email`, `created_at`), each with a name and a value. The order of attributes does not matter; what matters is the names. Two tuples with the same attribute names and the same values are the same tuple, regardless of how you list them. This is different from how a Python list or C struct works; in the relational world, attributes are addressed by name, not by position.


A *domain* is the set of legal values for a given attribute. The domain of `id` might be the positive integers. The domain of `email` might be "strings that match an email regular expression, up to 320 characters." The domain of `created_at` might be "timestamps with timezone." When you write `CREATE TABLE users (id SERIAL PRIMARY KEY, email TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL)`, you are telling the database what domain each attribute lives in. The database will enforce the domain. If you try to insert `'not an email at all'` into `email`, the database accepts it (because `TEXT` is its declared domain), but if you had declared a stricter domain via a CHECK constraint or a custom type, the database would reject it.


A *relation* is then a *set* of tuples, all sharing the same attribute set. "Set" means three things: no duplicates, no ordering, and — depending on which relational theorist you ask — no NULLs. That third clause is not as settled as the other two. Codd's 1970 paper allows missing-value handling, and his 1979 *RM/V2* extensions doubled down on NULL by proposing *two* distinct NULL marks (one for "value applicable but unknown," one for "value not applicable"). C. J. Date, in contrast, has argued for decades that NULL has no place in a clean relational theory — that the right move is to model "missing" by introducing additional relations rather than by polluting the value space. We are siding with Date on the pedagogical point: treat NULL as a controlled exception, not as a first-class value. SQL relaxes the first and second set-properties as well — SQL tables can have duplicates, and the rows usually come back in an order determined by insertion or by index traversal, though that order is implementation-incidental and not part of the relation — and SQL admits NULL in a way we will treat carefully in §2.3.


The schema you write in DDL is the *intension* of the relation: its name and its attribute set with domains. The rows that exist at any moment are the *extension* of the relation: the actual set of tuples currently in the table. The intension is fixed by the schema; the extension changes every time you insert, update, or delete.


A relation has a special property called *key*. A key is a minimal subset of attributes whose values are unique across the relation. The `id` column in `users` is typically the *primary key*: its values are unique by definition, and no two tuples can have the same id. Other columns can also be unique (the `email` column in `users` is a *candidate key*; SQL lets you mark it with `UNIQUE`). The point of a key is that, given a key value, you can identify exactly one tuple. If a relation has no key, it has no way to refer to individual tuples, which makes joins and updates ambiguous. Every well-designed relation has at least one key.


A relation *relates* to other relations through *foreign keys*. A foreign key is an attribute (or set of attributes) in one relation that holds values from a key of another relation. The `user_id` column in `orders` is a foreign key into `users.id`. Foreign keys are how you reconstruct the relationships between tuples without storing them redundantly. The relational mental move, the one that will become reflex as you read this book, is:


> If two pieces of information are related, store them in separate tables connected by a foreign key. Do not nest one inside the other. Do not duplicate either one. Let the join express the relationship at query time.


This is the *non-redundancy* discipline. It is one of the reasons relational databases age well: changes to one tuple in one table do not require coordinated updates to copies of that tuple elsewhere, because the copies do not exist.


### Worked example: building a small library


Let us build the library schema we sketched in the opening. We need books, subjects, and a connection.


```
CREATE TABLE subjects (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    subject_id INTEGER REFERENCES subjects(id),
    published_year INTEGER,
    isbn TEXT UNIQUE
);

INSERT INTO subjects (name, description) VALUES
    ('marine biology', 'study of marine organisms'),
    ('astronomy', 'study of celestial objects'),
    ('history', 'study of past human events');

INSERT INTO books (title, subject_id, published_year, isbn) VALUES
    ('Coral Reefs: A Natural History', 1, 2018, '978-0691166889'),
    ('Reef Life', 1, 2021, '978-1426220869'),
    ('A Brief History of Time', 2, 1988, '978-0553380163'),
    ('Sapiens', 3, 2014, '978-0062316097');
```


Now the question "books about coral" is answered by a join:


```
SELECT b.title, b.published_year
FROM books b
JOIN subjects s ON s.id = b.subject_id
WHERE s.name = 'marine biology'
  AND b.title ILIKE '%coral%';
```


Look at what happened mentally. We did not store "coral books" anywhere. We stored books, we stored subjects, we stored the foreign-key connection, and we let the join reconstruct the answer to a question we did not anticipate when we designed the schema. That is the relational pivot: design for the data, not for the queries; the queries follow.


## 2.2 Predicates: the language of selection


If a relation is a set of tuples, then asking a question of a relation is, mathematically, asking which tuples satisfy a predicate. A *predicate* is a boolean function: it takes a tuple and returns true or false. The relation that results from "ask the predicate of every tuple, keep the ones that returned true" is a new relation, the *selection*.


This is what SQL's `WHERE` clause is doing under the hood. When you write `WHERE published_year >= 2010 AND subject_id = 1`, you are defining a predicate on books, and the query engine evaluates that predicate against every tuple in the source relation, keeping the tuples that pass.


Predicates can be simple (column comparisons), compound (combined with `AND`, `OR`, `NOT`), or quantified (`EXISTS`, `IN`, `ALL`, `ANY`). The compound and quantified forms are how SQL composes selection with the other set operations (joins, subqueries, EXISTS-based filters). We will see all of this in Chapter 4 and beyond. For now, the point is the framing: every selection is a predicate, every predicate evaluates against a tuple, and the result of selection is a relation, not a stream or a list.


The discipline of writing predicates well is the heart of SQL fluency. A clear predicate is one that says exactly what you mean. An unclear predicate is one that admits surprising interpretations under edge cases, the chief edge case being NULL.


## 2.3 NULL and three-valued logic


The single source of half of all SQL bugs is the fact that NULL exists. The other half is divided among everything else combined.


In Codd's original relational model, NULL did not exist. A relation was a clean set of tuples, every attribute had a value drawn from its domain, and predicates evaluated to true or false. SQL, in its long evolution through the seventies and eighties, added NULL as a way to represent "this attribute has no value." The motivation was practical: real data has gaps. A user might not have provided their phone number. An order might not yet have a shipping date. A measurement might be missing for a particular row. To force every attribute to have a value, the SQL designers reasoned, would require fabricating sentinel values (zero, empty string, the year 1900) that lie about the data.


So NULL was introduced as a special marker meaning "no value here, no information." And then the logical consequences of that decision rippled outward in ways that surprise every working SQL programmer for the rest of their career.


Here is the foundational rule: any arithmetic or comparison operation involving NULL produces NULL. Not false. Not zero. Not an error. NULL.


```
SELECT 1 + NULL;            -- returns NULL
SELECT 1 = NULL;            -- returns NULL
SELECT 1 = 1;               -- returns true
SELECT NULL = NULL;         -- returns NULL, not true
SELECT NULL &#x3C;> NULL;        -- returns NULL, not true
SELECT 'abc' || NULL;       -- returns NULL (string concat)
SELECT length(NULL);        -- returns NULL
```


This is called *three-valued logic*: a predicate can return true, false, or *unknown* (which SQL represents as NULL). The truth tables for AND, OR, NOT generalize from two values to three:


| A | B | A AND B | A OR B |
|---|---|---|---|
| true | true | true | true |
| true | false | false | true |
| true | NULL | NULL | true |
| false | true | false | true |
| false | false | false | false |
| false | NULL | false | NULL |
| NULL | true | NULL | true |
| NULL | false | false | NULL |
| NULL | NULL | NULL | NULL |


The pattern: AND absorbs false (false AND anything is false) and OR absorbs true (true OR anything is true). Everything else involving NULL produces NULL, because the predicate is genuinely undetermined.


NOT also behaves three-valued:


| A | NOT A |
|---|---|
| true | false |
| false | true |
| NULL | NULL |


The WHERE clause keeps a row only when the predicate evaluates to *true*. Rows where the predicate evaluates to false or to NULL are both dropped. This is the crucial subtlety. Consider:


```
SELECT * FROM employees WHERE manager_id != 5;
```


This query excludes rows where `manager_id` is exactly 5. It also excludes rows where `manager_id` is NULL, because `NULL != 5` evaluates to NULL, not true. If you wanted "all employees whose manager is not 5, including those with no manager," you would write:


```
SELECT * FROM employees WHERE manager_id != 5 OR manager_id IS NULL;
```


Or equivalently in some engines:


```
SELECT * FROM employees WHERE manager_id IS DISTINCT FROM 5;
```


The `IS DISTINCT FROM` operator is two-valued: it treats NULL as a distinct value, returning true when one side is NULL and the other is not. Postgres, DuckDB, BigQuery, Snowflake, and the SQL:1999 standard all support it directly. SQLite, since version 3.39 (released 2022), also supports the standard `IS DISTINCT FROM` and `IS NOT DISTINCT FROM` spellings; older SQLite (pre-3.39) extends the `IS` / `IS NOT` operators to non-NULL operands, so `manager_id IS NOT 5` works as a two-valued comparison there, but the `IS NOT` form is non-standard and we recommend `IS DISTINCT FROM` everywhere if your SQLite is current. The portability story is: use `IS DISTINCT FROM` when you can, fall back to `(x != y OR x IS NULL OR y IS NULL)` only when targeting truly ancient engines, and never write bare `= NULL` or `!= NULL` in a WHERE clause expecting it to mean anything.


This is Thread C's Lie #3. An LLM emitting `WHERE status = NULL` is producing a query that is syntactically valid but always returns zero rows. The correct check is `WHERE status IS NULL`. Make a habit, when you read AI-generated SQL, of grepping for `= NULL` and `!= NULL`. Finding one is finding a bug.


A related NULL trap: aggregate functions ignore NULLs in their argument column. `COUNT(*)` counts rows. `COUNT(column)` counts non-NULL values in that column. These are not the same:


```
CREATE TABLE phones (id INTEGER, number TEXT);
INSERT INTO phones VALUES (1, '555-0001'), (2, NULL), (3, '555-0003');
SELECT COUNT(*) FROM phones;            -- 3
SELECT COUNT(number) FROM phones;       -- 2
SELECT COUNT(DISTINCT number) FROM phones;  -- 2
```


`SUM` and `AVG` also ignore NULLs: `AVG` divides the sum of non-NULL values by the count of non-NULL values. The user who writes `AVG(score) WHERE student_id = 5` and expects "average across all assignments, treating missing scores as zero" is wrong; the average is across non-NULL scores only. If you want to treat NULL as zero, use `AVG(COALESCE(score, 0))`.


### COALESCE and the NULL-replacement idioms


`COALESCE(a, b, c, ...)` returns the first non-NULL argument from the left. It is the bread-and-butter idiom for "use a default when the value is missing":


```
SELECT id, COALESCE(phone, 'no phone on file') AS phone FROM users;
```


`NULLIF(a, b)` returns NULL when `a = b`, otherwise returns `a`. Useful for "treat zero as missing":


```
SELECT id, score / NULLIF(attempts, 0) AS rate FROM tests;
-- avoids division by zero; returns NULL when attempts is 0
```


The other building blocks are `IS NULL` and `IS NOT NULL` (universal across every SQL engine), and `IS [NOT] DISTINCT FROM` (NULL-aware equality, covered above). `NULLIF(a, b)` and `COALESCE` are related but not generalizations of each other: `COALESCE` selects the first non-NULL argument from a list (any arity ≥ 1); `NULLIF` is a specialized two-argument inverse that *introduces* a NULL when two values are equal. They cover the two reciprocal idioms — "replace NULL with a fallback" and "treat a sentinel value as NULL" — and the working SQL programmer reaches for them in different situations.


### When to allow NULL, when to forbid it


A schema design decision you face on every column: should this column allow NULL? The default in SQL is yes, NULL is allowed. The default discipline you should adopt is: only allow NULL when the absence of a value carries meaning that "zero" or "empty string" or "the start of time" cannot carry.


A user's middle name can be NULL, because "no middle name" is genuinely different from an empty string. A user's signup timestamp should not be NULL, because every signed-up user signed up at a time; if the timestamp is NULL, the data is broken. An order's shipping date can be NULL until the order ships. An employee's manager_id can be NULL for the CEO, who has no manager.


Decide column by column. Mark every non-nullable column with `NOT NULL` in the DDL. This makes the engine reject inserts that violate the constraint, catching bugs at write time rather than at read time. A schema where most columns are NULL because you forgot to mark them NOT NULL is a schema you will spend years debugging.


## 2.4 The closed-world assumption


A subtle but consequential aspect of the relational model is the *closed-world assumption*. The database does not say "I know that X is true and I do not know whether Y is true." It says "X is in the table, so X is a fact; Y is not in the table, so Y is not a fact." Absence from the database equals absence in the world.


Consider a `subscriptions` table that lists which users are currently subscribed to which products. If user 17 does not appear in any row of that table, the database concludes that user 17 has no subscriptions. The database does not entertain "user 17 might have a subscription we forgot to record." The database knows what is in the table; everything else is, by assumption, false.


The closed-world assumption simplifies querying enormously. It is what lets you write `SELECT * FROM users WHERE NOT EXISTS (SELECT 1 FROM subscriptions WHERE user_id = users.id)` and trust that the result is the set of users with no subscription. It is also a discipline that forces you to keep the database faithful to reality. If your application sometimes fails to record a subscription, the closed-world assumption silently lies to every query that depends on subscriptions.


Practitioners deal with the closed-world assumption in three ways. First, they design schemas where every fact that matters is *recorded*; absence really does mean "did not happen." Second, when absence is genuinely ambiguous (the fact might exist but we did not capture it), they introduce explicit "we do not know" markers rather than relying on NULL or absence. A `subscription_status` column with values `active`, `cancelled`, `expired`, `unknown` is preferable to relying on the presence/absence of rows in a subscriptions table when the data might be incomplete. Third, they implement *integrity constraints* (NOT NULL, CHECK, foreign keys, unique constraints) that prevent the database from drifting into states where the closed-world assumption is wrong.


The contrast with the *open-world assumption*, which RDF, OWL, and some triple-store query languages adopt, is illuminating. In an open-world reasoner, the absence of a fact means "we do not know," not "it is false." This is useful for knowledge representation but disastrous for application-database querying, because every "where this is not present" question becomes hedged and slow. SQL chose closed-world from the beginning, and the choice is one of the reasons SQL is fast and predictable.


## 2.5 "Everything is a table"


The mental move I want you to internalize, more than any other in this chapter, is this: in SQL, everything is a table.


A table is a table, obviously. A view is a table. A subquery's result is a table. A CTE is a table. The result of a join is a table. The result of a GROUP BY is a table. The result of a window function is a table. The output of an INSERT ... RETURNING is a table. The materialized output of an analytical engine is a table.


Why does this matter? Because it means *anything that produces a table can be composed with anything that consumes a table*. A subquery in a FROM clause is consuming a table that another query produces. A view is a saved query whose result is treated as a table by everything that references it. A CTE in a WITH clause is a named subquery whose result is a table.


The practical consequence: you can build complex queries by composing simple ones. You do not need to write everything as a single monolithic SELECT. You can write a CTE that produces an intermediate table, then a second CTE that consumes the first and produces another, and a final SELECT that consumes them all. We will see this pattern systematically in Chapter 7.


A second practical consequence: when an engine offers a new feature, it usually plugs into the "everything is a table" model. Window functions take a table partition and produce a table column. JSON operators take a JSON value out of a table cell and let you treat its structure as if it were a virtual table (`jsonb_to_recordset` in Postgres). Vector similarity operators consume a vector column from a table and produce a distance column, treated like any other column. The composability is the engine's contract.


A third practical consequence: when you find yourself wanting to do something that does not fit the "table in, table out" model, ask first whether you have framed the problem wrong. Most of the time, you have. "I need to iterate over rows" almost always becomes "I need to express the per-row computation as a column expression or a window function." "I need to maintain state across rows" almost always becomes "I need a CTE that orders the rows and a window function that carries state forward via `lag` or running aggregates." The set-based formulation is almost always more elegant once you find it. The exceptions exist (procedural extensions like PL/pgSQL exist for a reason), but they are rare in practice and tend to indicate that the problem belongs in application code, not in SQL.


### Common Misconception


A common misconception that engineers carry from imperative languages: that the order of operations in a SELECT statement matches the order they are written. The written order is:


```
SELECT ... FROM ... JOIN ... ON ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT ...
```


The logical execution order is:


```
1. FROM and JOIN (build the source relation)
2. WHERE (filter rows by predicate)
3. GROUP BY (partition the rows into groups)
4. HAVING (filter groups by predicate)
5. SELECT (project columns and aggregates)
6. ORDER BY (sort the result)
7. LIMIT / OFFSET (slice the result)
```


This is why you cannot reference a column alias defined in SELECT inside WHERE in most engines: WHERE is evaluated before SELECT. It is also why HAVING and WHERE are not the same: WHERE filters rows before grouping; HAVING filters groups after grouping. Misunderstanding this order is the source of many beginner queries that "look right but return wrong results." Carry the logical order in your head as you read every query.


## 2.6 Functional dependency, briefly


A *functional dependency* is a fact about a relation: given the value of column A (or a set of columns), the value of column B is determined. In a `users` table where `id` is the primary key, `id` determines every other column: given the `id`, you can look up the `email`, the `created_at`, everything. This is written as `id → email, created_at` and read as "id functionally determines email and created_at."


Functional dependencies are the foundation of normalization, which we will treat in detail in Chapter 11. For now, the relevant point is that a well-designed relation has all its non-key attributes functionally dependent on the primary key, and on nothing else. If you have a `users` table with `id`, `email`, `created_at`, `manager_id`, `manager_name`, then `manager_name` is functionally dependent on `manager_id`, not on `id`. Storing `manager_name` alongside the user is redundant and prone to drift: change the manager's name in one row, and rows for other users who share that manager still show the old name. The fix is to factor out the dependency: move `manager_name` to a `managers` table keyed by `manager_id`, and let the user-table reference it through a foreign key.


This is the relational habit of mind. You see a column that depends on another non-primary-key column, and you reach for a table extraction. The schema becomes cleaner, redundancy goes down, integrity goes up, and the queries that need the joined view simply join. The cost is one join at query time; the benefit is a schema that ages well across many years and many feature changes.


## 2.7 Operators and the relational algebra core


The relational model comes with a small algebra of operations. Every SQL query you write is, ultimately, a composition of these operators. Knowing the algebra by name makes SQL legible, because each clause maps to one or two operators.


The classical relational operators:


**Selection (σ)**. Take a relation, return a subset of its tuples that satisfy a predicate. SQL: `WHERE` clause.


**Projection (π)**. Take a relation, return a relation with only the named columns. SQL: the column list in `SELECT`.


**Cross product (×)**. Take two relations, return every tuple-pair (a from R, b from S). SQL: `FROM R, S` or `R CROSS JOIN S`.


**Join (⋈)**. A cross product followed by a selection that matches up matching columns. SQL: `R JOIN S ON R.x = S.y`.


**Union (∪)**. Take two relations with the same schema, return the set of tuples in either. SQL: `R UNION S`.


**Intersection (∩)**. Take two relations with the same schema, return the set of tuples in both. SQL: `R INTERSECT S`.


**Difference (\)**. Take two relations with the same schema, return the tuples in the first that are not in the second. SQL: `R EXCEPT S` (in some engines, `R MINUS S`).


**Rename (ρ)**. Take a relation, return a relation with one or more columns renamed. SQL: `AS` clause.


**Aggregation (γ)**. Take a relation, partition it by grouping columns, apply aggregate functions per group. SQL: `GROUP BY` with aggregate functions in `SELECT`.


These eight operators form a complete algebra. Every standard relational query can be expressed as a composition of them. SQL adds syntactic shortcuts (window functions, subqueries, CTEs, JOIN variants), but every shortcut is, semantically, a re-expression of the algebra.


The reason to know this list is not pedantry. It is that when you face a complex query, you can decompose it mentally: "this is a selection composed with a join composed with an aggregation." That decomposition tells you what SQL clauses to use, in what order, and how to verify each piece is correct. The decomposition is the planning step that precedes typing.


Lukas Eder, who built the jOOQ library that compiles type-safe Java into SQL, makes the case that SQL is the lingua franca of data manipulation precisely because it sits on top of a clean algebra. Every other language that touches data, eventually, either generates SQL or rebuilds a partial version of the algebra to manipulate its own collections. Python's pandas is one such rebuild. NumPy's broadcasting is another. The list comprehension is a smaller version of selection plus projection. The set comprehension is even closer. SQL is the form of the language where the algebra is exposed.


### Sidebar: Celko on auxiliary tables and the procedural reflex


Joe Celko spent four decades on the ANSI X3H2 SQL standards committee. Read enough of *SQL for Smarties* (5th ed.), *Trees and Hierarchies in SQL*, and *SQL Programming Style* and his voice gets into your head. So let him speak for himself for thirty lines. The italics are mine; the register is his.


*There is no "physical order" of rows. A table is a set. Sets do not have order. If you wrote code that depends on row order — without an `ORDER BY` — you wrote non-portable code. Fix it. Do not argue with me about what your current engine happens to do this week.*


*GROUP BY is set partitioning. It cuts the table into disjoint subsets keyed by the grouping columns and produces one row per subset. If you read it as "sort the rows, then iterate, then break on key change," you are programming COBOL with SQL syntax. Stop. Read Codd, 1970. The partitioning is the operation. The sort is the optimizer's problem, not yours.*


*Relational theory was completed in 1970. Almost everything you have been told since is a rediscovery, usually by someone who did not read the source. NoSQL was a rediscovery of pre-relational file systems. Document stores were a rediscovery of hierarchical databases circa 1968. Graph queries are a rediscovery of network databases circa 1969. The relational model already absorbed all three. It still does.*


*Now the example. "For each `orders` row, classify day-of-week and month for the report." The procedural reflex types `CASE WHEN extract(dow FROM placed_at) = 0 THEN 'Sun' …` and a parallel `CASE` for months. The expression grows. The same expression shows up in five reports. Every report's labels drift. This is COBOL.*


*The relational move is one line of design and one line of SQL. Build a `calendar(date_value, day_name, day_of_week, month_name, quarter, fiscal_quarter, is_business_day, …)` table once. Populate it for two hundred years. That is half a megabyte. Join to it. The classification is a join. The labels live in one place. When the CFO says "also break this out by fiscal quarter," you add a column to `calendar` and every report inherits it. You did not touch the reports.*


*This generalizes. Sequences, calendars, status codes, even a `series` table standing in for `generate_series` on engines that lack it — all the same move. Replace a per-row procedural expression with a join to a pre-built relation. The procedural version is shorter to type. The relational version ages, optimizes, and reads better. Pick the second one.*


*And the names. Tables are plural. `users`, not `user`, not `User`, not `usr`. The surrogate key is `id`. No abbreviations. No Hungarian prefixes. No reserved-word collisions. A schema in which `usr`, `User`, and `users` all appear is a schema written by people who do not know what contract the schema offers to its callers. See *SQL Programming Style* �� the rules are not aesthetics. They are part of the relational discipline.*


The tone is irascible. He is also, on every point above, correct. When you find yourself reaching for a twelve-branch `CASE`, ask whether the twelve branches belong in a table. Most of the time they do.


## 2.8 Constraints: making the schema enforce reality


A constraint is a rule the database enforces on the data. Constraints are the third pillar of the relational mental model, after relations themselves and predicates. They are how you make the schema say things like "every order has a user" or "every user's email is unique" or "no order has a negative amount."


Five constraint types are universal across SQL engines:


**NOT NULL**. The column may not contain NULL. Use it on every column where absence has no meaning.


**UNIQUE**. The column (or combination of columns) must have unique values across all tuples in the relation. Primary keys are NOT NULL plus UNIQUE.


**PRIMARY KEY**. The column (or combination) is the primary key of the relation. NOT NULL and UNIQUE by construction; also signals to the optimizer that the column is the canonical identifier.


**FOREIGN KEY**. The column's values must exist in another relation's primary key. Use it to enforce referential integrity (every order's user_id corresponds to a real user).


**CHECK**. A boolean expression that every tuple must satisfy. Use it for domain-level invariants (e.g., `CHECK (amount_cents > 0)`).


Some engines (Postgres, but not SQLite or MySQL) also support:


**EXCLUSION constraints**. Generalization of UNIQUE for non-equality comparisons. Useful for "no two bookings overlap in time."


**Deferrable constraints**. Constraints that can be deferred to commit time, allowing temporary violations inside a transaction.


The discipline: write every constraint that is true about your data. The database becomes a contract that the application code cannot violate. A bug in the application that tries to insert a duplicate email gets a constraint violation, not a silent corruption. A bug that tries to delete a referenced user gets a foreign-key violation, not an orphaned order. The cost is a few seconds of design thought up front; the benefit is years of bugs that the database catches for you.


Carlos at Verdant learned this the hard way in his first quarter. The proximate cause was a customer-import script that pulled organization records from a partner CRM, normalized the names, and inserted them. The script ran nightly. The slug column on `orgs` was generated from the name with a `lower(regexp_replace(name, '[^a-z0-9]+', '-', 'g'))` expression at insert time. It was not marked UNIQUE. The schema author had relied on the application's de-duplication logic, which checked for an existing row and inserted only if absent. That check was a `SELECT` followed by an `INSERT` with no transactional guarantee — the classic check-then-act race.


The data loss surfaced over two weeks. The first sign was a support ticket: a customer reported that their dashboard had "split in half" — half the projects under one organization, half under another, both named "Verdant Foods" with the slugs `verdant-foods` and `verdant-foods` (yes, identical; the duplicates were exact). Two rows in `orgs` with the same slug. Every downstream query that joined on `org_id` was correct only for one of the two; queries that joined on slug returned ambiguous results, and the application's caching layer keyed on slug, so requests intermittently routed to the wrong org. The blast radius was small (a handful of customers) but the diagnostic time was substantial: the engineer on call spent a Saturday morning reading import-script logs and reconstructing the order of inserts.


The post-mortem was sharp. The team's first reaction was to fix the import script — add a `ON CONFLICT DO NOTHING` to the INSERT, scope the de-duplication transaction more tightly, log the conflict. Carlos pushed back: the script was a symptom, the schema was the cause. If `slug` had been UNIQUE from the start, the second duplicate INSERT would have failed loudly at write time, the import job would have errored out, and a human would have looked at the failure within the hour. Instead, the violation had been silently committed for fourteen days. The lesson the team wrote into its post-mortem document was the one this section makes: every invariant you can express as a constraint should be expressed as a constraint, because the database catching the bug at write time is incomparably cheaper than your customer catching it at read time.


The migration that fixed it ran in two phases. First, a cleanup query identified the duplicate slugs (`SELECT slug, COUNT(*) FROM orgs GROUP BY slug HAVING COUNT(*) > 1`), and the team manually merged the duplicates after consulting the affected customers about which of the two `orgs` rows to keep. Second, after the data was clean, a one-line DDL: `ALTER TABLE orgs ADD CONSTRAINT orgs_slug_unique UNIQUE (slug)`. The cleanup took a week (the manual merges required customer sign-off); the schema change took six seconds. Going forward, the import script's `ON CONFLICT (slug) DO NOTHING` clause became a documentation of intent rather than a load-bearing safety net — the safety net was the constraint, and the application's behavior on conflict was a separate question.


Carlos uses this story when he interviews engineers. The question he asks is "how would you have prevented this." Candidates who say "add a UNIQUE constraint" pass. Candidates who propose elaborate retry logic, queue-based serialization of the import job, or a distributed lock are diagnosed as having the procedural reflex Celko warns about: solving with code what the schema should solve with a constraint.


## 2.9 The relational model is older than relational databases


A historical note that helps the conceptual landscape. The relational *model* (Codd's 1970 paper) is a mathematical object. It is a set of definitions, axioms, and operations that exist independently of any implementation. The relational *database* is a software system that implements the model, with practical compromises and additions: NULL, transactions, durability, query optimization, dialect-specific extensions.


A consequence: you can apply relational thinking to data that lives outside any relational database. A pandas DataFrame is a relation; you can join, project, select, aggregate on it. A Parquet file is a relation; you can query it with DuckDB. A list of JSON objects is, if you squint, a relation with a fixed attribute set; you can flatten it into a table and query it. A spreadsheet is a relation. The mental model travels.


This is why investing in relational thinking pays off so broadly. The thinking is portable; the SQL is portable; the engines change, but the model does not. Once you can decompose a problem into "what is the source set, what is the predicate, what is the projection, what is the aggregation, what is the join shape," you can solve the problem in any tool that touches data. SQL is the most direct expression of the thinking, but the thinking precedes the tool.


C. J. Date, who has been writing about the relational model since the seventies and who served as Codd's collaborator at IBM, makes this point explicitly in his textbook *An Introduction to Database Systems*: the relational model is the theory, SQL is the practical compromise, and the two should not be confused. SQL has flaws (NULLs are a deviation from pure relational theory, duplicates in result rows are a deviation, the column-order sensitivity of UNION is a deviation), and a good practitioner understands which flaws to live with and which to work around. The practitioner who treats SQL as "the relational model in code" will be confused; the practitioner who treats SQL as "the practical implementation of a mostly-relational theory, with these specific gotchas" will be wise.


## 2.X Exercises


### Concept Check


**Q1.** Define "relation" precisely as the relational model uses the word, distinguishing it from the everyday English meaning. Then explain what the "intension" and "extension" of a relation are, and how they relate to a SQL `CREATE TABLE` versus actual rows.


Hint
A relation is a set of tuples sharing an attribute set. Intension is the schema; extension is the rows.


**Answer:** In the relational model, a relation is a set of tuples, where every tuple has the same attribute set, and every attribute's value is drawn from a specified domain. This is narrower than the everyday meaning of "relation" as "connection between things." The *intension* of the relation is its schema: name, attribute names, attribute domains, constraints. The *extension* is the set of tuples currently in the relation. The DDL statement `CREATE TABLE users (id SERIAL PRIMARY KEY, email TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL)` defines the intension. Every `INSERT`, `UPDATE`, `DELETE` mutates the extension while leaving the intension fixed (until you `ALTER TABLE`).


**Q2.** Explain three-valued logic in SQL. Give an example of a WHERE clause that returns no rows because of NULL propagation, and rewrite it to return the rows the author probably intended.


Hint
`NULL = NULL` is NULL, not true. WHERE keeps a row only when the predicate is true.


**Answer:** Three-valued logic means a predicate can return true, false, or NULL (unknown). Any operation involving NULL produces NULL: `1 = NULL`, `NULL = NULL`, `'a' || NULL` all return NULL. The WHERE clause keeps a row only when the predicate evaluates to true; rows where the predicate is false or NULL are both dropped. An example that fails:


```
SELECT * FROM employees WHERE manager_id != 5;
```


This drops rows where `manager_id` is NULL, because `NULL != 5` evaluates to NULL, not true. If the intent is "employees whose manager is not 5, including those with no manager," rewrite as:


```
SELECT * FROM employees WHERE manager_id IS DISTINCT FROM 5;
-- or, portably:
SELECT * FROM employees WHERE manager_id != 5 OR manager_id IS NULL;
```


**Q3.** What is the closed-world assumption, and why does it matter for designing schemas? Give an example of a schema decision that depends on whether you trust the closed-world assumption for the data in question.


Hint
Absence in the database equals absence in the world. What happens if your application sometimes fails to record a fact?


**Answer:** The closed-world assumption is the rule that absence from the database equals absence in the world: if no row in `subscriptions` records that user 17 is subscribed, then user 17 is not subscribed, period. This lets `NOT EXISTS` and `LEFT JOIN ... WHERE other.id IS NULL` patterns be definitive: they return the set of facts that are genuinely false in the world. It matters because if your data is incomplete (e.g., a webhook sometimes fails to land), the closed-world assumption silently lies. An example schema decision: when modeling subscription status, you can either rely on row presence in `subscriptions` (closed-world: no row means not subscribed) or maintain an explicit `subscription_status` column with `active`, `cancelled`, `expired`, `unknown`. If your ingestion is reliable, presence-based modeling is cleaner; if your ingestion has gaps, an explicit `unknown` status protects you from concluding "not subscribed" when the truth is "we do not know."


**Q4.** "Everything is a table" is the mental move this chapter emphasizes. Give three concrete examples of things in SQL that are tables in the technical sense, beyond actual base tables. For each, explain why thinking of it as a table lets you compose it with other queries.


Hint
Views, CTEs, subqueries, join results, GROUP BY results, window-function outputs, function results that return SETOF rows.


**Answer:** First, a view: `CREATE VIEW active_users AS SELECT * FROM users WHERE deleted_at IS NULL` creates an object you can `SELECT FROM` exactly as if it were a base table; the engine substitutes the underlying query at parse time. Composing with another query (e.g., `SELECT a.email, COUNT(o.id) FROM active_users a LEFT JOIN orders o ON o.user_id = a.id GROUP BY a.email`) works because views are tables. Second, a CTE: `WITH recent_orders AS (SELECT * FROM orders WHERE placed_at > now() - interval '7 days') SELECT user_id, SUM(amount_cents) FROM recent_orders GROUP BY user_id`; the CTE result is a table, and the outer SELECT consumes it as one. Third, a subquery in FROM: `SELECT t.user_id, t.order_count FROM (SELECT user_id, COUNT(*) AS order_count FROM orders GROUP BY user_id) t WHERE t.order_count > 5`; the inner SELECT produces a table that the outer SELECT filters. The composability principle is that any table-producing expression plugs into any table-consuming clause; SQL is composable in exactly this way.


**Q5.** Functional dependency is a fact about a relation. Give an example of a poorly designed table where a non-key column is functionally dependent on another non-key column, and describe how you would refactor it.


Hint
A `users(id, email, manager_id, manager_name)` schema has `manager_name` functionally dependent on `manager_id`.


**Answer:** Consider the schema `users(id PK, email, manager_id, manager_name)`. Here `manager_name` is functionally dependent on `manager_id`: given the manager's id, the name is determined. This violates the relational discipline that non-key attributes should depend only on the primary key. The redundancy invites drift: if the manager's name changes, you must update every user row whose `manager_id` points at that manager; if you forget, some users show the old name. The refactor is to factor out the functional dependency into a separate table:


```
CREATE TABLE managers (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    manager_id INTEGER REFERENCES managers(id)
);
```


Now manager names live in one place. A query that needs the user with their manager's name joins:


```
SELECT u.email, m.name AS manager_name
FROM users u LEFT JOIN managers m ON m.id = u.manager_id;
```


This is the classic 2NF/3NF refactor, formalized in Chapter 11.


**Sub-question (AI collaboration):** Paste the original `users(id, email, manager_id, manager_name)` schema into an LLM and prompt: "Is this schema well-designed? If not, refactor it." Compare the LLM's response to the refactor above. Does it identify the functional dependency by name, or does it gesture vaguely at "redundancy"? Does it preserve the foreign-key direction (`users.manager_id` referencing `managers.id`, not the other way around)? Does it remember to add `NOT NULL` and `UNIQUE` where appropriate?


Hint
LLMs reliably spot the redundancy but inconsistently produce the precise FK and constraint set.


**Answer:** A competent LLM will identify the redundancy and produce a two-table refactor; the failure modes cluster around precision. Three to check for. First, the FK direction: a confused completion may produce `managers(id, name, user_id REFERENCES users(id))`, which inverts the relationship — a manager is described as belonging to a single user. The correct direction is users-pointing-at-managers, because many users share one manager. Second, constraint completeness: many LLM completions omit `NOT NULL` on `managers.name` and omit `UNIQUE` on `users.email` even when those constraints were implicit in the original (where `email` was treated as an identifier). Third, naming and conventions: completions sometimes call the new table `manager` (singular) or `user_managers` (junction-style), neither of which matches the convention §11.6 will codify. The verification check is to read the LLM's output as if you were reviewing a colleague's pull request: every constraint that should exist must be visible, every relationship must point the right way, and the names must be consistent with the rest of the schema. The LLM produces the structural sketch; the human writes the contract.


### Application Problems


**Q1.** Create the following schema in PostgreSQL. Then write the queries described below.


```
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    department_id INTEGER REFERENCES departments(id),
    manager_id INTEGER REFERENCES employees(id),
    salary_cents BIGINT NOT NULL,
    hired_at DATE NOT NULL
);

INSERT INTO departments (name) VALUES
    ('Engineering'), ('Sales'), ('Operations');

INSERT INTO employees (name, department_id, manager_id, salary_cents, hired_at) VALUES
    ('Naomi', 1, NULL,  18000000, '2022-04-01'),
    ('Carlos',1, 1,     15000000, '2023-02-15'),
    ('Sam',   1, 1,     14000000, '2024-06-01'),
    ('Lin',   2, NULL,  17000000, '2021-08-10'),
    ('Diego', 2, 4,     12000000, '2023-11-22'),
    ('Mira',  3, NULL,  16000000, '2022-10-05');
```


(a) Return the name and department of every employee whose manager is NOT Naomi, including employees with no manager.
(b) Return the count of employees per department, including departments with no employees.
(c) Return every employee whose salary is at least the average salary of their own department.


**Sub-question (AI collaboration):** For part (a), what is the most likely failure mode if an LLM is prompted "return every employee whose manager is not Naomi"? Which lie from Thread C does it engage?


Hint
(a) is the classic NULL-handling trap. (b) is the LEFT JOIN aggregation pattern. (c) is the per-department-comparison pattern, which uses a window function or a correlated subquery.


**Answer:**


(a) Naomi's id is 1. The intent "manager is NOT Naomi" includes employees with no manager (manager_id IS NULL). The correct query:


```
SELECT e.name, d.name AS department
FROM employees e
JOIN departments d ON d.id = e.department_id
WHERE e.manager_id IS DISTINCT FROM 1;
```


Result: Naomi (no manager), Lin (no manager), Diego (manager is Lin, not Naomi), Mira (no manager). Four rows. If you wrote `WHERE e.manager_id != 1`, you would lose Naomi, Lin, and Mira (all NULL managers), keeping only Diego. That is Thread C's Lie #3 in action: NULL handling.


(b) The LEFT JOIN aggregation pattern:


```
SELECT d.name, COUNT(e.id) AS headcount
FROM departments d
LEFT JOIN employees e ON e.department_id = d.id
GROUP BY d.id, d.name
ORDER BY d.name;
```


Result: Engineering 3, Operations 1, Sales 2. Note `COUNT(e.id)` not `COUNT(*)`: when the LEFT JOIN produces no employee match, `e.id` is NULL and is not counted, giving 0 for empty departments. `COUNT(*)` would give 1 for empty departments because the LEFT JOIN still produces one row per department. Critical distinction.


(c) Per-department comparison using a window function:


```
SELECT name, department_id, salary_cents, dept_avg
FROM (
    SELECT name, department_id, salary_cents,
           AVG(salary_cents) OVER (PARTITION BY department_id) AS dept_avg
    FROM employees
) e
WHERE salary_cents >= dept_avg;
```


Or equivalently using a correlated subquery:


```
SELECT e.name, e.department_id, e.salary_cents
FROM employees e
WHERE e.salary_cents >= (
    SELECT AVG(salary_cents)
    FROM employees e2
    WHERE e2.department_id = e.department_id
);
```


Both return Naomi, Lin, Mira (each at or above their department's average).


AI-collaboration sub-question. The LLM, prompted "return every employee whose manager is not Naomi," is most likely to produce `WHERE e.manager_id != 1` (or `WHERE manager.name != 'Naomi'` via a join) without considering NULL. This engages Thread C's Lie #3 (NULL handling). The verification check: count the rows. The correct answer has four; the buggy answer has one. If the LLM emits the buggy form, the fix is `manager_id IS DISTINCT FROM 1` or `(manager_id != 1 OR manager_id IS NULL)`.


**Q2.** Identify the functional dependencies in the following table, and refactor it into a relational schema with no redundancy. Show the resulting `CREATE TABLE` statements.


```
orders_dump:
order_id | customer_id | customer_name      | customer_country | product_id | product_name      | product_price_cents | quantity | placed_at
---------+-------------+--------------------+------------------+------------+-------------------+---------------------+----------+----------
1        | 100         | Naomi Brooks       | US               | 50         | Reef Field Guide  | 4500                | 1        | 2026-01-15
2        | 100         | Naomi Brooks       | US               | 51         | Coral Photo Atlas | 7200                | 1        | 2026-02-20
3        | 101         | Carlos Mendoza     | MX               | 50         | Reef Field Guide  | 4500                | 2        | 2026-01-10
```


**Sub-question (AI collaboration):** If you asked an LLM to "normalize this schema," what would you expect it to produce? Where would it likely under-normalize or over-normalize?


Hint
`customer_name`, `customer_country` depend on `customer_id`. `product_name`, `product_price_cents` depend on `product_id`. Factor each into its own table.


**Answer:** The functional dependencies are:


- `order_id → customer_id, product_id, quantity, placed_at` (order_id is the primary key of an order)
- `customer_id → customer_name, customer_country` (customer attributes)
- `product_id → product_name, product_price_cents` (product attributes)


The refactored schema separates the three entities:


```
CREATE TABLE customers (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    country TEXT NOT NULL
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price_cents INTEGER NOT NULL CHECK (price_cents >= 0)
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id),
    product_id INTEGER NOT NULL REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    placed_at TIMESTAMPTZ NOT NULL
);
```


Three tables, no redundancy. Naomi's name lives in one row; if her country changes, you update one row, not one row per order. The product price is the *current* price; if the price changes, all orders show the new price, which may not be what you want. In production, you typically store the historical price on the order itself (`price_at_order_time_cents`) to preserve the order's snapshot semantics. This is a classic *temporal modeling* refinement that 3NF does not capture directly. We will revisit it in Chapter 11.


AI-collaboration sub-question. An LLM prompted "normalize this schema" will typically produce the three-table split shown above. Where it may under-normalize: it may keep `customer_name` denormalized as a `customer_name_at_order` column on `orders` "for performance," even when the prompt did not ask for that. Where it may over-normalize: it may insist on splitting `country` into its own `countries` table (`id`, `name`) even though country is a short string and the extraction adds joins without preventing real redundancy. The judgment is which dependencies are *causing harm* (a customer renames themselves and history breaks) versus which are *theoretically redundant but practically fine* (a country code is a stable identifier and does not need extraction). The fluent practitioner asks "what would change if?" rather than mechanically applying the rules.


**Q3.** Three-valued logic exercise. For each of the following predicates and a row where `x = NULL`, `y = 5`, `z = NULL`, state whether the predicate evaluates to true, false, or NULL. Show your reasoning.


(a) `x = y`
(b) `x IS NULL`
(c) `x IS NOT NULL`
(d) `x = y OR y > 3`
(e) `x = y AND y > 3`
(f) `x IS DISTINCT FROM y`
(g) `NOT (x = y)`
(h) `COALESCE(x, 0) = y`
(i) `x = z`


Hint
NULL = anything is NULL. IS NULL is two-valued. OR absorbs true; AND absorbs false. COALESCE replaces NULL with the next non-NULL.


**Answer:**


(a) `NULL = 5` → NULL.
(b) `NULL IS NULL` → true. `IS NULL` is two-valued.
(c) `NULL IS NOT NULL` → false. Two-valued.
(d) `NULL OR (5 > 3)` = `NULL OR true` → true. OR absorbs true.
(e) `NULL AND (5 > 3)` = `NULL AND true` → NULL. AND with NULL and true is NULL.
(f) `NULL IS DISTINCT FROM 5` → true. `IS DISTINCT FROM` treats NULL as a distinct value.
(g) `NOT (NULL = 5)` = `NOT NULL` → NULL. NOT propagates NULL.
(h) `COALESCE(NULL, 0) = 5` = `0 = 5` → false. COALESCE replaces NULL with 0; equality is two-valued at that point.
(i) `NULL = NULL` → NULL. Even two NULLs are not equal under `=`.


The lesson: any time you write a predicate involving a column that *could* be NULL, work through the cases. The WHERE clause will silently drop rows where the predicate is NULL, and that drop is often the bug you spend a Friday afternoon chasing.


**Sub-question (AI collaboration):** Ask Claude Code (or any general-purpose LLM) to write a query against `employees(id, name, manager_id)` that returns "employees whose manager is not employee 5." Inspect the generated WHERE clause. Does it handle the NULL case? If not, name the lie from Thread C it engaged and rewrite the predicate to be correct.


Hint
The bare prompt almost always elicits `WHERE manager_id != 5` or `WHERE manager_id &#x3C;> 5`. Both drop NULL managers.


**Answer:** A typical LLM completion produces `SELECT * FROM employees WHERE manager_id != 5` or `WHERE manager_id &#x3C;> 5`. Both forms are wrong by the predicate-evaluates-to-NULL rule covered in this chapter: rows where `manager_id` is NULL evaluate the predicate to NULL, and the WHERE clause drops them. This engages Thread C's Lie #3 (NULL is not equal to anything, including itself). The fix is one of two equivalent rewrites: `WHERE manager_id IS DISTINCT FROM 5` (SQL:1999 standard, supported by Postgres, DuckDB, BigQuery, Snowflake, and SQLite 3.39+), or the portable `WHERE manager_id != 5 OR manager_id IS NULL`. The verification check, which you should make a habit of: count the rows the LLM's query returns, then count the rows the corrected query returns. If the counts differ, the difference is the set of employees the LLM silently dropped, and you have just confirmed the bug in production-relevant data.


**Q4.** Write a constraint-rich `CREATE TABLE` for a `bookings` table that satisfies the following invariants. Use as many of the five universal constraints (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK) as appropriate.


- Every booking has an id, a user, a room, a start time, an end time, and a number of attendees.
- The id is the primary key.
- User and room must reference existing users and rooms.
- Start time must be strictly less than end time.
- Attendees must be at least 1 and at most 50.
- The same room cannot be booked more than once at the same start time.


**Sub-question (AI collaboration):** Which invariant is hardest to express with the universal five? What kind of constraint would express it cleanly?


Hint
The "same room at same start time" is uniqueness over a column pair. The harder version, "no two bookings overlap in time for the same room," needs an exclusion constraint.


**Answer:**


```
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    room_id INTEGER NOT NULL REFERENCES rooms(id),
    start_at TIMESTAMPTZ NOT NULL,
    end_at TIMESTAMPTZ NOT NULL,
    attendees INTEGER NOT NULL CHECK (attendees BETWEEN 1 AND 50),
    CHECK (start_at &#x3C; end_at),
    UNIQUE (room_id, start_at)
);
```


All six invariants are expressed. NOT NULL on every required column. FOREIGN KEY on user_id and room_id. CHECK on attendees and on start/end ordering. UNIQUE on (room_id, start_at) to prevent same-room-same-start-time duplicates.


AI-collaboration sub-question. The hardest invariant, which the prompt does not explicitly request but which a real bookings system needs, is *temporal overlap*: no two bookings for the same room may overlap in time, even if their start times differ. This cannot be expressed with the universal five, because uniqueness across an *interval* is not standard. Postgres expresses it with an EXCLUSION constraint and a `tstzrange` (timestamp-with-timezone range) type:


```
CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    room_id INTEGER NOT NULL REFERENCES rooms(id),
    during TSTZRANGE NOT NULL,
    attendees INTEGER NOT NULL CHECK (attendees BETWEEN 1 AND 50),
    EXCLUDE USING gist (room_id WITH =, during WITH &#x26;&#x26;)
);
```


The `EXCLUDE USING gist` reads as "no two rows may have equal `room_id` and overlapping `during`." Beautiful, but Postgres-specific. SQLite, MySQL, and most other engines require enforcing temporal-overlap invariants at application level or via stored procedures. The lesson: the universal five constraints are powerful, but real schemas often need vendor-specific features for the last 5% of invariants.


### Think Deeper


**Q1.** This chapter argues that NULL is the source of half of all SQL bugs. Imagine a hypothetical SQL dialect that abolished NULL: every column must have a value, no exceptions. What would change about how you design schemas, write queries, and reason about data? What would be lost? What would be gained?


**Discussion:** A NULL-free SQL would force schema designers to represent absence explicitly: a `phone_number` column would become a separate table (`user_phones(user_id, number)`) where the absence of a row means the user has no phone; a `manager_id` column would be required, perhaps with a sentinel "no manager" value or a separate `has_manager` boolean. Queries would gain in clarity: three-valued logic would collapse to two-valued logic, every predicate would evaluate to true or false, and the entire class of "I forgot to handle NULL in this WHERE clause" bugs would disappear. The cost would be schema verbosity (more tables, more joins) and a loss of the ability to express "we are recording this fact partially" inline. Codd himself, in later writings, argued that NULL was a mistake in the SQL standard and that the relational model is cleaner without it; C. J. Date has spent decades making the same case. The practical compromise in 2026 is that NULL is here to stay, and the discipline is to know exactly where you use it and exactly what it means in each case. The exercise teaches you to *see* NULL as a design decision, not an accident.


**Q2.** The closed-world assumption is the rule that absence equals false. Imagine you are designing a system where this assumption is dangerous. Describe three real-world scenarios where you would intentionally violate the closed-world assumption with explicit "unknown" markers, and three where you would lean into it.


**Discussion:** Scenarios where you want explicit "unknown" markers: (a) Sensor data from IoT devices, where a missing reading might mean "the sensor was offline" rather than "the value was zero" or "no event occurred." An explicit `data_quality` column with values `present`, `missing`, `interpolated` is safer than relying on row presence. (b) Medical records, where the absence of a diagnosis might mean "the patient does not have the condition" or "we have not tested for it." Conflating the two is a clinical safety issue. An explicit `tested_for` table tracks what was checked. (c) Survey responses, where a non-response might mean "the respondent declined" or "the survey skipped this question due to branching logic." Different "no answer" semantics need different markers. Scenarios where closed-world is the right choice: (a) Application user roles, where the absence of a `user_roles` row genuinely means "no role." Roles are explicitly granted; absence is meaningful. (b) Order fulfillment status, where the absence of a `shipment` row means "not yet shipped." Shipping is an explicit event the application creates. (c) Subscription state, where the absence of an `active_subscription` row means "not subscribed." The application's invariant is that every active subscription is recorded; if not, the application is broken in a way that should be loud. The pattern is: closed-world is right when the data is generated by the application under your control; open-world (explicit unknown) is right when the data comes from messy external sources.


**Q3.** "Everything is a table" is presented as a foundational mental move. Consider three programming paradigms where the analogous statement is "everything is X": "everything is an object" (Smalltalk, Ruby), "everything is a function" (Haskell, Lisp), "everything is a file" (Unix). For each, identify what is gained and what is lost compared to "everything is a table." What does this tell you about why SQL succeeded?


**Discussion:** "Everything is an object" gains uniform message-passing and encapsulation; it loses the ability to apply set-operations uniformly across data, because every object has its own method dispatch. "Everything is a function" gains compositionality and referential transparency; it loses the ability to reason naturally about mutable state and large collections, because functions over collections need explicit traversal. "Everything is a file" gains a uniform byte-stream interface that lets Unix tools compose via pipes; it loses structure (a file is bytes, not tuples), so set-operations require parsing the bytes into a structured form first. "Everything is a table" gains both structure *and* compositionality: tables have a fixed shape (so set operations are well-defined), and they compose freely (so complex queries are built from simple ones). The lesson is that SQL succeeded because tables hit a sweet spot: structured enough to support a rich algebra, simple enough to compose freely, abstract enough to span engines and storage formats. The other "everything is X" paradigms succeeded in their domains for analogous reasons. The exercise teaches you to recognize when a paradigm has chosen the right foundational metaphor and to ask, when you face a new domain, what its right metaphor is.


## Chapter Summary


In this chapter we formalized what Chapter 1 introduced as a slogan. A relation is a set of tuples sharing an attribute set, drawn from specified domains. Predicates are boolean functions over tuples; selection is the application of a predicate; the WHERE clause is selection in SQL. NULL exists as a marker for "no value," propagates through three-valued logic, and is the source of a vast number of subtle bugs that the disciplined practitioner learns to spot at write-time. The closed-world assumption says that absence from the database equals absence in the world; it makes SQL fast and forces you to design for completeness. "Everything is a table" is the mental move that makes SQL composable: tables, views, CTEs, subqueries, join results, GROUP BY results, window-function results, all compose because they all share the same shape. Functional dependencies are facts about which columns determine which other columns; the discipline of factoring out non-key dependencies into separate tables is the heart of normalization. Constraints (NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK) make the schema enforce reality and catch bugs at write time. The relational algebra core (selection, projection, cross product, join, union, intersection, difference, rename, aggregation) is the small set of operations that SQL compositions ultimately reduce to.


Chapter 3 closes the conceptual foundation by digging into the declarative-vs-imperative distinction: what it means to write SQL that says *what* not *how*, and how the optimizer translates your declarative intent into an executable plan. We will then have the full mental model in place; from Chapter 4 onward, we start writing real SQL at scale, every clause grounded in this scaffolding.


If you can hold three things in your head at the end of this chapter, hold these. First, NULL is the absence of a value, and `IS [NOT] NULL` is the only way to test for it. Second, every well-designed column has a single functional dependency on the primary key, and nothing else. Third, when you face a complex query, decompose it into the relational algebra core: what is the selection, what is the projection, what is the join, what is the aggregation. The decomposition is the planning step that precedes typing, and it makes everything that follows much easier.

© Socratopia — socratopia.app← PreviousWhy SQL Won (and Why It Will Keep Winning)Next →SQL as a Declarative Language•*Three things to carry into Chapter 3: NULL is the absence of a value, every non-key column has one functional dependency on the key, and complex queries decompose into selection, projection, join, aggregation. Want to take those into the optimizer chapter together?

Download FreeSocratopia · No reading required · No language barrier