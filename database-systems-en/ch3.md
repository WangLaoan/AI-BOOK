# Chapter 3: The Relational Model


Chapter 2 left us with wreckage — three anomalies, dangling references, a file-system data layer that corrupts itself under light use. This chapter introduces the idea that quietly replaced the wreckage in the 1970s and still underwrites every mainstream database in 2026: the **relational model**.


The relational model's insight is almost philosophical. Instead of asking "how do I store my data?" (which produces files, structures, pointers, indexes), ask "what is the *shape* of my data, independent of storage?" Answer: sets of tuples, each tuple a flat collection of values, each value drawn from a known domain. That's it. The relational model says data *is* a collection of sets of tuples, and anything else — pages, B-trees, buffer pools — is just the storage engine's problem.


This abstraction is what makes databases a discipline rather than a collection of tricks. The same three anomalies that plagued Chapter 2's CSV files become structurally *impossible* under a properly designed relational schema. That is the claim we will make precise in this chapter and prove (formally) in Chapter 6.


## 3.1 Relations: The Central Concept


A **relation** is, in the mathematical sense, a set. Specifically, a set of **tuples**, where each tuple has the same structure — same attributes, same number of values, drawn from the same domains.


For our university registration system from Chapter 2, the `Students` relation might be written:


```
Students(id INTEGER, name VARCHAR, email VARCHAR)
```


And a particular instance of this relation might be the set:


```
{ (1001, "Alice Wong",   "alice.wong@uni.edu"),
  (1002, "Bob Khan",     "bob.khan@uni.edu"),
  (1003, "Carlos Silva", "carlos.silva@uni.edu") }
```


Notice three consequences of "relation is a set":


1. **No order.** The three tuples above could be listed in any order — the relation is the same. If you write SQL that depends on row order ("give me the first student"), you have misunderstood the model. (To get order, you ask for order: `ORDER BY`.)
2. **No duplicates.** Strictly speaking, a relation cannot contain two identical tuples. In SQL — a bag model, not a strict set model — duplicates are possible, but candidate keys and uniqueness constraints exist precisely to let you enforce set semantics when you need them.
3. **Every tuple has the same attributes.** There is no "row-level schema" that varies per tuple. This is a principled decision — it constrains flexibility but enables everything from type-checked queries to index structures.


> ### Definition: Relation


A **relation** is a set of tuples, all sharing the same schema — i.e., all with the same attributes drawn from the same domains. A relation's schema is the pairing of attribute names with their domains; a relation instance is the particular set of tuples present at a given moment.


In plain language, a relation is a table where rows are unordered, duplicates aren't meaningful, and every row has the same columns of the same types. "Table" is the SQL name; "relation" is the mathematical name. We will use them interchangeably but, when precision matters, "relation" signals we care about the abstract set, not the storage layout.


### The Three Terminologies


You will encounter three parallel vocabularies for the same concepts. They are used interchangeably in literature, so it pays to know all three:


| Mathematical | Logical | Physical (file-system era) |
|---|---|---|
| Relation | Table | File |
| Tuple | Row | Record |
| Attribute | Column | Field |
| Domain | Type | Field type |
| Relation schema | Table schema | File format |
| Relation instance | Table contents | File contents |


The left column is the formal (mathematical) vocabulary. The middle column is what SQL uses. The right column is how the same concepts were named in the era before databases. If you read a 1972 paper on databases, expect the right column; a 1995 textbook, the middle column; a 2026 theory paper, the left column.


### Attributes and Domains


Each attribute draws its values from a **domain** — a named set of permissible values. For example, the `credits` attribute of the `Courses` relation might have domain `INTEGER` (or, more strictly, `INTEGER IN [1, 12]` if the registrar wants to enforce that no single course is worth more than a semester's worth of credits).


Domains serve two purposes:


1. They **type-check** the data at insertion time. A DBMS will reject `'four'` for an `INTEGER` column.
2. They **constrain queries**. The SQL engine knows that comparing two `INTEGER` columns with `&#x3C;` is meaningful, but comparing an `INTEGER` with a `VARCHAR` is either coerced or forbidden depending on strictness settings.


Most SQL databases offer a fixed set of built-in domains (INTEGER, VARCHAR, TEXT, BOOLEAN, DATE, TIMESTAMP, NUMERIC(p,s)) plus mechanisms to extend them (ENUM types, CHECK constraints, user-defined types). PostgreSQL's type system is famously rich; SQLite's is famously loose.


## 3.2 The Registrar's Schema, Properly


Let's rebuild the university registration system from Chapter 2 in the relational model. The anomalies of Chapter 2 arose when unrelated facts were co-stored; the relational fix is to put each kind of fact in its own relation.


```
Students(
  id       INTEGER     PRIMARY KEY,
  name     VARCHAR(100) NOT NULL,
  email    VARCHAR(100) UNIQUE NOT NULL
)

Instructors(
  id       INTEGER      PRIMARY KEY,
  name     VARCHAR(100) NOT NULL,
  office   VARCHAR(50),
  phone    VARCHAR(20)
)

Courses(
  id            INTEGER     PRIMARY KEY,
  title         VARCHAR(200) NOT NULL,
  credits       INTEGER      NOT NULL CHECK (credits BETWEEN 1 AND 12),
  instructor_id INTEGER      NOT NULL REFERENCES Instructors(id)
)

Enrollments(
  student_id INTEGER NOT NULL REFERENCES Students(id),
  course_id  INTEGER NOT NULL REFERENCES Courses(id),
  grade      VARCHAR(3),
  PRIMARY KEY (student_id, course_id)
)
```


This schema encodes, in its very structure, the cure for all three anomalies from Chapter 2:


- **Update anomaly cured.** Dr. Park's name lives in exactly one row of `Instructors`. A name change is one `UPDATE`.
- **Deletion anomaly cured.** Deleting a course does not touch the instructors table. Deleting Bob's enrollment does not touch the courses or instructors tables.
- **Insertion anomaly cured.** A new course with no enrolled students is a straightforward `INSERT` into `Courses` — enrollments are an independent concern.
- **Referential integrity.** A typo `INSERT INTO Enrollments (student_id, course_id) VALUES (1099, 109)` fails at the database level because there is no student 1099 and no course 109.


We will walk through each of these constructs — keys, references, constraints — in Sections 3.3 through 3.6.


## 3.3 Keys: Superkeys, Candidate Keys, Primary Keys


Keys are the relational model's mechanism for identifying tuples. They are the single most important structural feature of a relation, and they come in a hierarchy.


> ### Definition: Superkey


A **superkey** of a relation is a set of attributes whose values, taken together, uniquely identify every tuple. That is: if two tuples have the same values on the superkey's attributes, they must be the same tuple.


In plain language, a superkey is any combination of columns whose values never repeat across two rows.


For the `Students` relation, every one of these is a superkey:


- `{id}`
- `{email}`
- `{id, name}`
- `{id, email}`
- `{id, name, email}`


The superkey concept is permissive: every attribute of `Students` could reasonably be different for every student, so many combinations uniquely identify a tuple. We want a stricter version.


> ### Definition: Candidate Key


A **candidate key** is a superkey *no proper subset of which is itself a superkey*. That is, a minimal superkey — removing any attribute destroys its uniqueness property.


In plain language, a candidate key is a *minimal* combination of columns that still uniquely identifies a row.


For `Students`, the candidate keys are `{id}` and `{email}`. Neither can lose any attribute and still be unique (they each have only one attribute). `{id, name}` is a superkey but not a candidate key — you can drop `name` and `{id}` still uniquely identifies.


A relation may have more than one candidate key. The relation designer chooses **one** candidate key to be the **primary key**; the others are called *alternate* candidate keys.


> ### Definition: Primary Key


A **primary key** is the single candidate key designated by the relation's designer as the canonical identifier for tuples. A primary key must be:


1. **Unique:** no two tuples share a primary key value.
2. **Non-null:** the primary key is never `NULL` — this is called **entity integrity**.
3. **Stable:** the primary key value should not change over the tuple's lifetime. (Changing a primary key forces every foreign-key reference to be updated in lockstep.)


In plain language, the primary key is how the database (and you) refer to a specific row. Entity integrity — "no primary key is NULL" — exists because you cannot have a real entity without a real identity.


### Natural vs Surrogate Keys


A **natural key** is a candidate key derived from the data's own meaning — e.g., `email` for `Students`, or `ISBN` for books. A **surrogate key** is an arbitrary identifier invented by the database — typically an auto-generated integer or a UUID.


Which should you use? This is a real design question. Arguments:


- **Natural keys** feel elegant and save a column of storage. But they often turn out not to be stable (people change email addresses, books get re-ISBN'd, company names change). When the natural key changes, every foreign-key reference to it must cascade.
- **Surrogate keys** are stable by construction because they carry no real-world meaning. The tradeoff is: you need a second column for the natural key to preserve its uniqueness, and joining by surrogate key is slightly less intuitive than joining by "real" identifiers.


The modern consensus: use surrogate keys (`id INTEGER` or `id UUID`) for the primary key in almost all operational schemas, and add a `UNIQUE` constraint on the natural key if it exists. This gives you stability *and* preserves the natural key's uniqueness. This is exactly what we did in our `Students` schema above: `id` as primary key, `email` with `UNIQUE`.


### Common Misconception


Many novices think "the primary key makes the row unique." The primary key doesn't *make* rows unique — the **uniqueness constraint** enforces uniqueness, and the primary key happens to have that constraint automatically. The distinction matters because you can have many unique columns (each with a `UNIQUE` constraint) even though only one of them is the primary key. The special role of the primary key is that (a) it is non-null, and (b) foreign keys from other tables reference it by default.


## 3.4 Foreign Keys and Referential Integrity


The mechanism that makes the relational model actually coherent — that prevents the dangling-reference bug from Chapter 2 — is the **foreign key**.


> ### Definition: Foreign Key


A **foreign key** in relation `T` is a set of attributes whose values must match the primary key values of some row in another relation `U` (or be `NULL`, if nulls are permitted). The relation `U` is called the **referenced** (or *parent*) relation; `T` is the **referencing** (or *child*) relation.


In plain language, a foreign key is "this column points to a row in that other table, and the database will prevent it from pointing to nothing."


In our schema:


- `Courses.instructor_id` is a foreign key to `Instructors.id`.
- `Enrollments.student_id` is a foreign key to `Students.id`.
- `Enrollments.course_id` is a foreign key to `Courses.id`.


Foreign keys do two things:


1. **Reject invalid inserts and updates.** If you try to insert `(1099, 101, 'A')` into `Enrollments` and no student 1099 exists, the DBMS refuses.
2. **Decide what happens on parent delete or update.** If you try to delete student 1001 while they have enrollments pointing to them, what should happen? Three common answers, each chosen at schema-design time:


### Referential Actions


When a referenced row is deleted (or its primary key is updated), the database can be told to do one of the following:


- **RESTRICT / NO ACTION (default).** The delete is *refused* if any child row still references the parent. This is the safest default: you must explicitly clean up dependent data before the parent can go.
- **CASCADE.** Deleting the parent also deletes all child rows that reference it. Useful when the child rows are meaningless without the parent (e.g., deleting an order deletes its order-line-items).
- **SET NULL.** The child's foreign key is set to `NULL`, marking the reference as "used to exist but no longer." Requires the foreign key column to allow nulls.
- **SET DEFAULT.** The child's foreign key is set to a default value (e.g., a "deleted-user" placeholder).


Choosing among these is a design decision, and it is often the most consequential one in a schema. Example:


```
Enrollments(
  student_id INTEGER NOT NULL
    REFERENCES Students(id) ON DELETE RESTRICT,
  course_id INTEGER NOT NULL
    REFERENCES Courses(id) ON DELETE RESTRICT,
  ...
)
```


Here we are saying "don't let a student be deleted while they still have enrollments, and don't let a course be deleted while it still has enrollments." The registrar must explicitly clean up enrollments first. This prevents accidental data loss but requires discipline.


Contrast:


```
OrderLineItems(
  order_id INTEGER NOT NULL
    REFERENCES Orders(id) ON DELETE CASCADE,
  ...
)
```


When an order is deleted, its line items are meaningless, so they cascade. This is safe because line items have no independent identity — they exist only as part of an order.


> ### Definition: Referential Integrity


**Referential integrity** is the property that every foreign key value in the database matches a primary key value in the referenced relation (or is `NULL` where permitted). The DBMS enforces referential integrity automatically on every insert, update, and delete — by rejecting the change or by applying the declared referential action.


In plain language, referential integrity means "no dangling pointers, ever, guaranteed by the system, not by programmer discipline."


This is the answer to the fourth DBMS promise from Chapter 1. The CSV version (Chapter 2) had no way to enforce referential integrity; the relational DBMS does, automatically, by virtue of foreign-key declarations in the schema.


## 3.5 Integrity Constraints More Generally


Foreign keys are one kind of integrity constraint. There are several.


> ### Definition: Integrity Constraint


An **integrity constraint** is a rule that every database instance must satisfy. The DBMS enforces constraints automatically: any operation that would leave the database violating a constraint is rejected (or triggers a cascade).


The five most common kinds of constraints in real schemas:


1. **Domain constraints** — attribute values must lie within the declared domain. `credits` is an `INTEGER` means you cannot insert `'four'`.
2. **`NOT NULL` constraints** — attribute must have a value (no nulls allowed). Useful for mandatory fields like `name`, `email`, `created_at`.
3. **Uniqueness constraints** — the value (or combination of values) must not repeat across tuples. Primary keys are a special case; `UNIQUE` columns and `UNIQUE` multi-column declarations are the general form.
4. **Referential (foreign-key) constraints** — as above.
5. **`CHECK` constraints** — arbitrary boolean conditions. `CHECK (credits BETWEEN 1 AND 12)` is a check constraint. `CHECK (grade IN ('A', 'A-', 'B+', 'B', ...))` enforces valid grades.


A well-constrained schema pushes as much of the data's *logic* into the schema as possible. Business rules expressed as constraints cannot be circumvented by a bug in the application code; business rules expressed only in application code *will* be circumvented eventually, usually under deadline pressure.


### Common Misconception


Application developers sometimes argue "we should enforce validation in the application, not the database — that way validation logic lives in one place and uses the language we're comfortable in." This is an expensive mistake. The database is usually accessed by *more than one* client: the main application, a batch job, a data-migration script, a manual psql session by the on-call engineer, a third-party reporting tool. Any of these can bypass application validation. The only place *all* clients must funnel through is the DBMS itself. Schema-level constraints are cheap, machine-enforced, and invariant across clients. Duplicate the validation in application code for a nice UX if you like — but do not omit it from the database.


## 3.6 NULL and Three-Valued Logic


NULL in the relational model represents "no value" — unknown, inapplicable, or not-yet-known. It is not zero, not the empty string, not false. It is its own thing, and interacting with it produces surprises unless you understand the rule:


> ### Definition: Three-Valued Logic


SQL's boolean logic has three values: `TRUE`, `FALSE`, and `UNKNOWN`. Any expression involving `NULL` evaluates to `UNKNOWN`. `UNKNOWN` propagates through boolean operations according to strict rules, and it is treated as "not true" in `WHERE` clauses (rows with `UNKNOWN` conditions are filtered out).


The truth tables:


| P | Q | P AND Q | P OR Q |
|---|---|---|---|
| T | T | T | T |
| T | F | F | T |
| T | U | U | T |
| F | F | F | F |
| F | U | F | U |
| U | U | U | U |


Key consequences:


1. `NULL = NULL` evaluates to `UNKNOWN`, not `TRUE`. To test for null, use `IS NULL`, never `= NULL`.
2. `grade = 'A'` is `UNKNOWN` when `grade IS NULL`. A query `WHERE grade = 'A'` omits all `NULL` grades, which is usually what you want — but `WHERE grade != 'A'` *also* omits all `NULL` grades, which is often a surprise.
3. Aggregate functions skip nulls. `AVG(grade_points)` averages non-null grade points only. `COUNT(*)` counts rows including those with null columns; `COUNT(grade)` counts rows where grade is not null.


NULL is a pragmatic concession — real data is incomplete, and the relational model must handle "we don't know Alice's grade yet" somehow. But every NULL in your schema is a potential source of subtle query bugs. Minimize NULLs where you can. Use `NOT NULL` aggressively. Provide defaults (`DEFAULT 'pending'`) when the semantics of "not yet known" can be captured by a sentinel value.


## 3.7 Thread A: Anomalies Dissolve


Let's trace Thread A — the university registration system — through the three anomalies of Chapter 2 and verify each is now structurally impossible.


### Update anomaly (Dr. Park's name change)


Chapter 2: Dr. Park's name appeared 301 times (once in `courses.csv`, 300 times in the denormalized `enrollments.csv`). Update required editing all 301 occurrences.


Relational schema: Dr. Park's name lives in exactly one row of `Instructors`.


```
UPDATE Instructors SET name = 'Dr. Soo-min Park' WHERE id = 42;
```


One row changed. Every query that joins to `Instructors` now sees the new name. Anomaly structurally eliminated.


### Deletion anomaly (Dr. Navarro vanishing)


Chapter 2: Bob Khan's sole enrollment in course 103 was the only row containing Dr. Navarro's info. Deleting the enrollment silently deleted the instructor.


Relational schema: Bob's enrollment lives in `Enrollments`; Dr. Navarro lives in `Instructors`; they are in separate tables. Deleting Bob's enrollment:


```
DELETE FROM Enrollments WHERE student_id = 1002 AND course_id = 103;
```


touches only the enrollments table. `Instructors` is unaffected. Dr. Navarro remains.


### Insertion anomaly (new course, no students)


Chapter 2: Course 104 could not be inserted without inventing NULL `student_id` / `course_id` values in the denormalized file.


Relational schema: Courses are independent of enrollments. Creating the new course is trivial:


```
INSERT INTO Courses (id, title, credits, instructor_id)
VALUES (104, 'Database Internals', 4, 71);
```


No enrollment row needed. Anomaly structurally eliminated.


### Referential integrity (typos)


Chapter 2: `1099,Alice Wong,109,...` could be written into the CSV with no complaint.


Relational schema: the foreign keys on `Enrollments.student_id` and `Enrollments.course_id` catch the typo at insert time:


```
INSERT INTO Enrollments (student_id, course_id) VALUES (1099, 109);
-- ERROR: insert or update on table "Enrollments" violates
-- foreign key constraint — Key (student_id)=(1099) is not
-- present in table "Students".
```


The bad row never lands. The operator sees the error and retries with the correct IDs.


Four Chapter 2 failures, four Chapter 3 structural fixes. This is why the relational model was a revolution.


## 3.8 The Relational Model as a Teaching Device


Throughout the rest of this book, we will sometimes speak of "the relational model" and sometimes of "SQL". These are not the same thing:


- **The relational model** (Codd, 1970) is the mathematical abstraction: sets of tuples, operated on by relational algebra (Chapter 7). It is clean and orthogonal.
- **SQL** (commercial, ~1974–present) is the language implementations converged on. It is not purely relational — it permits duplicates (bag semantics), it has NULLs with three-valued logic, it has procedural features — but it is the interface every mainstream relational DBMS uses.


Why the divergence? Three reasons:


1. Duplicates are easier to produce and reason about in many common operations. Strict set semantics requires extra work on the engine's part.
2. Three-valued logic is a concession to the fact that real-world data has holes.
3. SQL evolved under commercial pressure and accumulated features (window functions, recursive queries, JSON support) that the original relational model did not anticipate.


For the next three chapters (3, 4, 7), we lean on the clean mathematical abstraction when it helps reasoning, and on SQL when we need to show real code. By Chapter 8, SQL and the relational model will diverge further (window functions are not purely relational), and we will be explicit about that.


## Tradeoffs Summary


- **Set semantics (pure relational model) trades expressive convenience for mathematical cleanliness.** Sets give you simple equivalence laws for the optimizer to exploit; SQL's bag semantics gives you `COUNT` and `SUM` that work the way users expect. Nearly every real system kept the bag.
- **Surrogate keys trade meaning for stability.** A numeric `id` never changes when a student's name, email, or major changes, so foreign keys never dangle — but the key carries no information on its own, and you need a separate uniqueness constraint on whatever attribute the humans actually use.
- **Foreign-key constraints trade write flexibility for referential integrity.** An insert or delete that would produce an orphan is rejected outright; you cannot accidentally point at a nonexistent row, but bulk loads and schema migrations must now respect the dependency order.
- **`ON DELETE CASCADE` trades safety for convenience.** Deleting a student automatically deletes their enrollments, which is what you usually want — and exactly what you catastrophically don't want the day someone deletes the wrong student. `RESTRICT` forces you to acknowledge the fan-out.
- **Three-valued logic (NULL) trades Boolean simplicity for honest handling of missing data.** `x = NULL` is UNKNOWN, not FALSE, so `WHERE` clauses quietly drop rows you might have expected; in exchange, you can represent "we don't know yet" without inventing sentinel values that break arithmetic.
- **Declaring `NOT NULL` where possible trades schema flexibility for query predictability.** Every nullable column is a future three-valued-logic surprise. Make columns nullable only when "missing" is a real state of the world, not just a default.


## 3.9 Exercises


### Concept Check


**Q1.** For the `Students` relation with attributes `(id, name, email, birthdate)`, list:
(a) Two superkeys that are *not* candidate keys.
(b) Two candidate keys.
(c) State which candidate key you would choose as the primary key, and why.


Assume email is unique per student and that no two students have the same id.


Hint
Candidate keys are minimal superkeys. A superkey that has a proper subset which is also a superkey is not minimal.


**Answer:**
(a) `{id, name}` and `{email, birthdate}` are both superkeys but not candidate keys. The first is a superkey because `{id}` alone is a superkey, so adding `name` preserves uniqueness but isn't minimal. The second is a superkey because `{email}` alone is a superkey.


(b) `{id}` and `{email}`. Both uniquely identify, and neither contains a proper subset that does.


(c) Use `{id}` as the primary key. `id` is a surrogate integer: stable, not meant to change, cheap to index, and cheap to reference from other tables (a 4-byte integer is cheaper than a 50-byte email string). `email` becomes a `UNIQUE NOT NULL` column, preserving its uniqueness without dragging around a heavy, user-controlled value as the canonical row identifier.


**Q2.** Consider the `Enrollments` relation with primary key `(student_id, course_id)`. Suppose a student enrolls in the same course twice (say, they failed and re-took it). Does the current primary key support this?


**Answer:** No. The composite primary key `(student_id, course_id)` enforces that each (student, course) pair appears at most once. A second attempt at course 101 by student 1001 would violate the primary key constraint.


Fix: extend the primary key to include a `semester` or `term_id` attribute: `PRIMARY KEY (student_id, course_id, term_id)`. This lets the same student take the same course in different terms. The schema now models "enrollment of student X in course Y during term Z" rather than the simpler "student X is or was enrolled in course Y." The choice reflects what the business rule actually wants.


**Q3.** Why does SQL have `IS NULL` as a separate construct instead of letting us write `x = NULL`? What would go wrong if `= NULL` returned `TRUE` for rows where x is null?


**Answer:** Because NULL means "unknown", not "the value null". If `NULL = NULL` returned `TRUE`, we'd be asserting "two unknowns are definitely equal" — which is the opposite of what "unknown" means. Two rows with null `grade` might actually have different grades once we find out; we just don't know yet. So comparisons involving NULL must return "unknown" (SQL's third boolean value), and `IS NULL` exists as an explicit test for the "no value" state, separate from comparisons for actual value equality. This is the essence of three-valued logic.


If `= NULL` returned `TRUE`, queries like `WHERE grade = target_grade` would silently match rows where the grade is unknown whenever `target_grade` happens to be null — producing phantom matches that have nothing to do with the actual data.


**Q4.** What are the four possible referential actions on delete, and what does each mean in one sentence? For each, give a one-line example of when it's the right choice.


**Answer:**


- **RESTRICT / NO ACTION:** block the delete if any child row references the parent. *Example:* don't let a student be deleted while they still have current enrollments.
- **CASCADE:** delete the parent and all child rows that reference it. *Example:* delete an order and its order line items together — the line items have no meaning without the order.
- **SET NULL:** delete the parent and null out the references in child rows. *Example:* a user deletes their account; their posts remain but show "deleted user" as author (FK set to null).
- **SET DEFAULT:** delete the parent and set the child references to a default value. *Example:* a category is deleted; affected products are reassigned to a "Miscellaneous" category.


Choose RESTRICT for relationships where the dependent data must not be accidentally erased; CASCADE for strictly parent-owned data; SET NULL / SET DEFAULT for relationships where the reference is incidental, not essential.


### Application Problems


**Q1.** Reread the orders example from Chapter 2's Exercise 2.10 Q2:


```
order_id, customer_name, customer_email, item_id, item_name, item_price, quantity, ship_to_address, order_date
```


Design a normalized relational schema for this data. Include primary keys, foreign keys, `NOT NULL` where appropriate, and a reasonable referential action for each foreign key. Comment briefly on any design decisions (especially around `item_price` and `ship_to_address`).


Hint
The domain has four natural entity types (customers, items, orders, order items). Put each in its own relation.


**Answer:**


```
Customers(
  id       INTEGER PRIMARY KEY,
  name     VARCHAR(100) NOT NULL,
  email    VARCHAR(100) UNIQUE NOT NULL
)

Items(
  id       INTEGER PRIMARY KEY,
  name     VARCHAR(200) NOT NULL,
  current_price NUMERIC(10,2) NOT NULL CHECK (current_price >= 0)
)

Orders(
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES Customers(id) ON DELETE RESTRICT,
  order_date  DATE    NOT NULL,
  ship_to_address_snapshot VARCHAR(500) NOT NULL  -- snapshotted at order time
)

OrderItems(
  order_id      INTEGER NOT NULL REFERENCES Orders(id) ON DELETE CASCADE,
  item_id       INTEGER NOT NULL REFERENCES Items(id)  ON DELETE RESTRICT,
  quantity      INTEGER NOT NULL CHECK (quantity > 0),
  price_snapshot NUMERIC(10,2) NOT NULL,  -- snapshotted at order time
  PRIMARY KEY (order_id, item_id)
)
```


**Design comments:**


- **`price_snapshot`** in `OrderItems` duplicates the item's price at the time of the order. This *looks* like denormalization, but it's intentional: the historical price is a distinct fact from the item's current price. If the item's price changes next month, we must not revise historical order totals. This is controlled redundancy, not an anomaly source.
- **`ship_to_address_snapshot`** in `Orders` similarly snapshots the shipping address at order time. (We could alternatively model addresses as a separate table with versioning; for most workloads, a snapshot string is simpler and good enough.)
- **`ON DELETE CASCADE`** on `OrderItems.order_id`: deleting an order deletes its line items, which is appropriate — the line items have no meaning without the order.
- **`ON DELETE RESTRICT`** on `OrderItems.item_id` and `Orders.customer_id`: we don't want to silently lose order history if an item or customer is deleted. If you truly need to delete a customer for privacy/compliance reasons, the application must explicitly handle the cascade in code — not let the database silently orphan everything.


**Cross-chapter connection:** This exercise previews Chapter 6 (we will prove formally that this schema is in BCNF) and Chapter 8 (historical snapshots are a motivation for temporal tables and versioning patterns in advanced SQL).


**Q2.** A library database has two relations:


```
Books(isbn, title, author, copies_available)
Loans(book_isbn, borrower_id, due_date)
```


Identify two integrity constraints this schema needs (beyond the primary keys). Write them as SQL CHECK or REFERENCES constraints. For one of them, describe what goes wrong if you omit it.


Hint
Think about what states are invalid in the real world.


**Answer:** (At least two constraints.)


1. **Referential integrity on loans:**


```
Loans(
  book_isbn   VARCHAR(20) NOT NULL REFERENCES Books(isbn),
  borrower_id INTEGER     NOT NULL REFERENCES Borrowers(id),
  ...
)
```


Without it: a loan can reference a book that doesn't exist — a phantom loan. The library's "outstanding loans" report includes books that aren't in the catalog.


2. **Copies available is non-negative:**


```
Books(
  ...
  copies_available INTEGER NOT NULL CHECK (copies_available >= 0)
)
```


Without it: a bug in the application's "check out" logic can decrement `copies_available` below zero — and now the library claims to have minus 2 copies of a book. The CHECK constraint makes this structurally impossible at the database level, so even a buggy check-out script cannot corrupt the count.


Additional constraints worth considering:


- `due_date > CURRENT_DATE` at insert time (usually enforced in application — CHECK constraints with `CURRENT_DATE` are tricky because the constraint is evaluated at insert/update, but the row remains valid later when `due_date` is in the past).
- A consistency constraint linking `copies_available` to the number of active loans — this is *not* easily expressible as a simple constraint and is usually maintained by triggers or by the application's check-out/return logic.


**Q3.** Consider this SQL snippet:


```
SELECT COUNT(*)     FROM Enrollments;  -- returns 80,000
SELECT COUNT(grade) FROM Enrollments;  -- returns 62,000
```


What do these two results tell you about the data? Write a query that finds all students with at least one enrollment whose grade has not yet been assigned.


**Answer:** `COUNT(*)` counts every row in `Enrollments`, while `COUNT(grade)` counts only rows where `grade IS NOT NULL`. The difference (18,000) is the number of enrollments with a null grade — most plausibly, enrollments in the current, in-progress semester for which grades haven't been assigned yet.


Students with at least one ungraded enrollment:


```
SELECT DISTINCT s.id, s.name
FROM Students s
JOIN Enrollments e ON s.id = e.student_id
WHERE e.grade IS NULL;
```


**Cross-chapter connection:** The use of `IS NULL` here (not `= NULL`) is the practical application of Section 3.6's three-valued logic. In Chapter 11, we'll revisit how this query is executed — the `DISTINCT` clause often changes the plan the optimizer chooses.


### Think Deeper


**Q1.** The relational model insists that every tuple in a relation has the same attributes. Modern "NoSQL" document databases (MongoDB, Chapter 20) allow each document to have different fields. What does this flexibility cost, and what does it gain? When is each the right choice?


**Discussion:** The relational model's uniform-schema requirement costs flexibility: every row of `Students` must have an email attribute even if the email field is empty for some students. Document databases let each student have a different shape — some have emails, some have phone numbers, some have both, some have neither. That flexibility is real, and in early-stage systems where the schema is still being discovered, it removes friction.


What it costs:


1. **Query-time type checking.** In a relational DB, `SELECT AVG(salary)` fails fast if `salary` turns out to be a string. In a document DB, the query may run and return garbage (or silently skip rows with missing or wrongly typed fields).
2. **Optimizer knowledge.** The query planner (Chapter 12) relies on statistics about columns — histograms, distinct value counts, null rates. Those statistics are harder to maintain over heterogeneous documents.
3. **Referential integrity across documents.** Document DBs typically do not enforce foreign keys, so dangling references are back.


When is document-first the right choice? When (a) the schema genuinely varies between documents (think: medical records where some patients have allergies, others have chronic conditions, others have pregnancy history), and (b) you access documents by a known key rather than by ad-hoc queries across shapes. Chapter 20 will take this up in depth.


The deeper point: "schemaless" is a misnomer. There is always a schema — the question is *who maintains it*. In a relational DB, the schema is machine-enforced and lives in the database. In a document DB, the schema lives in the application code and in everyone's head. Neither is wrong — they're different tradeoffs for different workloads.


**Q2.** Codd's original 1970 paper argued the relational model would "free" applications from depending on storage details — the so-called *data independence* principle. Did this actually happen? What does your answer say about how evolution happens in computing?


**Discussion:** Partly. The relational model did succeed spectacularly in one form of independence: logical-physical independence. The application says `SELECT title FROM Courses WHERE id = 101`; the database decides whether to use a B-tree index, a hash index, a sequential scan, or a clustered table. The app doesn't care. When a DBA adds an index, the app's queries get faster without any code change. This is a huge win and is why relational databases dominate.


But the application is still coupled to the *logical* schema — if `Courses` gets a column renamed or a table split in two, the app breaks. This is the form of independence the relational model *didn't* fully deliver: logical-conceptual independence. Modern systems add views (Chapter 8) as a partial answer — an app queries a view, and the view insulates it from schema changes — but in practice, production apps are tightly coupled to the exact relational schema.


Lesson: **abstraction tends to work at the boundary you target most carefully.** Codd cared about storage details and freed apps from them. He didn't focus as much on insulating apps from schema evolution, and that aspect wasn't solved. Similar stories play out in nearly every area of computing — languages abstract away memory but not cache hierarchy, operating systems abstract away devices but not network latency, containers abstract away machines but not filesystem paths. The abstractions that stuck were the ones where the designers specifically worked hard to get that boundary right.


**Q3.** A pragmatic engineer says: "I don't need the relational model — I can represent the same data as a Python dict of lists, and it's faster to query in memory." Under what conditions is this correct? Under what conditions is it catastrophically wrong?


**Discussion:** Correct when:


- The data is small (fits in memory).
- The data is read-mostly (rare writes).
- The workload is single-process (no concurrency).
- The queries are well-known and fixed at development time.
- Crash safety is not required (the dict lives only in RAM).
- Integrity constraints are not required (the application controls all writes and is bug-free, famously a safe assumption).


Under these conditions, a dict-of-lists genuinely is competitive with a database, and often faster. This is why tools like Pandas exist — for interactive data science, "the whole dataset is a dict in memory" is the right mental model.


Catastrophically wrong when:


- Data grows past memory (you need paging and the dict can't do it).
- Concurrent writers exist (you get the Chapter 13 lost-update problem).
- Crash recovery is required (the dict vanishes on restart).
- New queries arise at runtime (you have to re-implement each one in imperative code).
- Multiple applications touch the data (now the dict is serialized through some IPC channel, and it's not really a dict anymore — it's a poorly designed database).


This thought experiment is useful because it makes explicit what a DBMS actually *gives* you — durability, concurrency, constraint enforcement, declarative queries — beyond simple storage. When the engineer's workload doesn't need those, a dict is fine. When it needs even one of them, a dict is a disaster waiting to happen. Chapter 22 will revisit this as the "polyglot persistence" question: matching workload to tool.


## Chapter Summary


This chapter introduced the relational model as the structural cure for the anomalies of Chapter 2. A **relation** is a set of tuples with a common schema, drawn from declared domains. **Keys** (superkeys, candidate keys, primary keys) give us the mechanism to identify rows and, via **foreign keys**, to express references between relations that the DBMS enforces automatically — **referential integrity**. Along with **domain**, **`NOT NULL`**, **uniqueness**, and **`CHECK`** constraints, this machinery pushes the "rules of your data" into the schema, where the DBMS guarantees them, rather than into application code, where they decay over time.


We traced Thread A through the three anomalies of Chapter 2 and verified each becomes structurally impossible under the relational schema. This is the fundamental win of the relational model — not that it is easier to query (that comes next chapter with SQL) but that it eliminates entire classes of data-corruption bugs by *design*.


We also met **three-valued logic** — NULL as "unknown" interacting with `TRUE` and `FALSE` to produce `UNKNOWN` — and flagged it as a routine source of bugs for engineers who forget that `x = NULL` is not `TRUE`.


Looking ahead: Chapter 4 gives us SQL, the language for writing queries against these relations. Chapter 5 zooms *out* to ER modeling — how to decide what the relations should be in the first place. Chapter 6 formalizes exactly when a schema is "good enough" via functional dependencies and normal forms — and proves that the anomalies of Chapter 2 disappear if and only if the schema is in a particular normal form (BCNF). Chapter 7 introduces relational algebra, the mathematical operations on relations that SQL is a syntactic sugaring of. And throughout, the relational model's discipline — data as sets, identity via keys, consistency via constraints — will keep paying dividends.

© Socratopia — socratopia.app← PreviousThe Naive Approach — Files, Anomalies, and the Birth of the Relational ModelNext →SQL Fundamentals•*The relational model turns data corruption from a careless programmer mistake into a structural impossibility — the anomalies can't happen by design. Ready to start asking these relations questions in SQL next chapter?

Download FreeSocratopia · No reading required · No language barrier