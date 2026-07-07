# Chapter 6: Functional Dependencies and Normalization


In Chapter 2 we found that **uncontrolled redundancy** in a schema produces the update, deletion, and insertion anomalies. In Chapter 3 we fixed the specific anomalies by splitting `enrollments.csv` into separate tables. In Chapter 5 we formalized the design process with ER modeling.


But one nagging question remains: **how do we *know* a schema is anomaly-free?** Eyeballing it and saying "looks good" works when the schema has four tables and obvious relationships. It does not work for a hospital records system with 150 tables where hidden dependencies lurk in innocuous-looking fields.


This chapter gives us the formal answer. We introduce **functional dependencies** — a precise way of saying "attribute X determines attribute Y" — and **normal forms**, which are conditions on the schema that guarantee specific anomaly classes cannot occur. Along the way we meet Armstrong's axioms, attribute closure, candidate key derivation via closure, the minimal cover, and the two normal forms that matter most in practice (3NF and BCNF).


By the end of this chapter, Thread A's Chapter 3 schema is provably anomaly-free. And the flip side — when denormalization is *correct* — becomes a principled choice rather than a sin.


## 6.1 Functional Dependencies


> ### Definition: Functional Dependency


A **functional dependency** (FD) from attribute set $X$
In plain language, $X \rightarrow Y$
Let's make this concrete on our university schema. Consider the (bad) denormalized enrollments table from Chapter 2:


```
Enrollments_Bad(student_id, student_name, course_id, course_title, instructor, credits, grade)
```


Plausible FDs:


Two things to notice:


1. **FDs are claims about *meaning*, not about the current instance.** "$\text{student\_id} \rightarrow \text{student\_name}$
2. **FDs are directional.** $\text{student\_id} \rightarrow \text{student\_name}$


### Trivial vs Non-Trivial FDs


A functional dependency $X \rightarrow Y$
Trivial FDs always hold (they are tautologies) and carry no real information. The FDs we care about are **non-trivial**: $X \rightarrow Y$
## 6.2 Armstrong's Axioms


Given a set of FDs, what other FDs are logically implied? Armstrong (1974) gave us three rules — Armstrong's axioms — that are *sound and complete*: from any set of FDs, applying the axioms derives exactly the FDs that are logically implied.


> ### Definition: Armstrong's Axioms


**A1 — Reflexivity.** If $Y \subseteq X$
**A2 — Augmentation.** If $X \rightarrow Y$
**A3 — Transitivity.** If $X \rightarrow Y$
Three useful derived rules:


You will use Union and Decomposition constantly. You will invoke Armstrong's three axioms directly less often, but they are the foundation that makes the derived rules sound.


### Common Misconception


Students often think Armstrong's axioms are a "computational procedure" for finding all FDs. They aren't — they are logical implication rules. To *compute* implications efficiently, we don't apply the axioms blindly; we use **attribute closure** (Section 6.3), which is a dynamic-programming algorithm that answers "what does a given attribute set determine?" in linear time.


## 6.3 Closures


### Attribute Closure


Given a relation schema $R$
Informally, $X^+$
#### Algorithm: Computing $X^+$

```
X_plus = X
repeat:
  for each FD Y -> Z in F:
    if Y ⊆ X_plus:
      X_plus = X_plus ∪ Z
until X_plus stops changing
return X_plus
```


Worked example. Consider relation $R(A, B, C, D, E)$


Compute $\{A, C\}^+$
Start: $\{A, C\}$
So $\{A, C\}^+ = \{A, B, C, D, E\}$
### Using Closure to Find Candidate Keys


Definition (recap): a candidate key of $R$


Worked example, continuing from above ($R(A, B, C, D, E)$
Start with $\{A, B, C, D, E\}$


Candidate key: $\{A, C\}$
If you need to find *all* candidate keys (not just one), you search systematically: try attribute subsets of increasing size, checking closures. For small schemas, this is feasible by hand. For large schemas, it is done mechanically.


## 6.4 Minimal Cover


When you have many FDs, some of them are redundant. A **minimal cover** (or *canonical cover*) of a set of FDs $F$
> ### Definition: Minimal Cover


A set $F_c$


### Algorithm: Computing a Minimal Cover


```
1. Decompose each FD X -> Y into separate FDs X -> A for each attribute A of Y.
2. For each FD X -> A, for each attribute B in X:
     if (X - {B}) -> A is implied by the current FD set, remove B from X.
3. Remove each redundant FD (one whose removal doesn't change the implications).
```


Worked example. $F = \{A \rightarrow BC, B \rightarrow C, AB \rightarrow D\}$
**Step 1** (single attributes on the right):
$F_1 = \{A \rightarrow B, A \rightarrow C, B \rightarrow C, AB \rightarrow D\}$
**Step 2** (prune LHS extras). Examine $AB \rightarrow D$
**Step 3** (remove redundant FDs). Examine each FD for redundancy:


**Final minimal cover:** $F_c = \{A \rightarrow B, B \rightarrow C, AB \rightarrow D\}$
This cover is what we use for normalization decisions. Normal-form definitions reference the "non-trivial FDs"; having them in minimal form keeps the analysis clean.


## 6.5 Normal Forms: 1NF, 2NF, 3NF, BCNF


Normal forms are progressively stricter conditions on a schema. Each higher form rules out more classes of anomalies by requiring the schema to avoid certain structural patterns.


> ### Definition: First Normal Form (1NF)


A relation is in **1NF** if every attribute value is atomic — no arrays, no repeating groups, no nested relations as column values. Every cell holds a single indivisible value.


In plain language, 1NF is "flat tables only." A column cannot hold `['a', 'b', 'c']` or `{name: 'Alice', age: 20}`. If you need multiple values, you need a separate row or a separate table.


1NF is the baseline for every relational schema. The relational model assumes it. The ER-mapping Rule 2 (multi-valued attributes become their own table) is the operational cure.


Subtle point: SQL databases support ARRAY and JSON column types, which technically violate 1NF. These are pragmatic concessions that work well for *opaque* data (you store the array as a blob, never query inside it) but undermine relational reasoning when the inside of the array has meaning.


> ### Definition: Second Normal Form (2NF)


A relation is in **2NF** if it is in 1NF and every non-key attribute is fully functionally dependent on the entire primary key (not just part of it).


In plain language, 2NF rules out **partial dependencies** — where a non-key attribute depends on only part of a composite primary key.


2NF is only interesting when the primary key is composite. If the primary key is a single attribute, 2NF is automatic (there is no "part" of a single attribute to depend on).


#### Example of a 2NF Violation


Consider:


```
BadEnrollments(student_id, course_id, student_name, course_title, grade)
Primary key: (student_id, course_id)
```


FDs:


`student_name` is fully determined by `student_id` alone; it does not need `course_id` to be determined. That is a partial dependency, and it is what causes redundancy — Alice's name appears in every one of her enrollment rows.


**Fix (decomposition):**


```
Students(student_id, student_name)  -- student_name is fully dependent on student_id
Courses(course_id, course_title)    -- course_title fully dependent on course_id
Enrollments(student_id, course_id, grade)  -- grade fully dependent on the pair
```


After this decomposition, every table is in 2NF: every non-key attribute depends on the whole primary key.


> ### Definition: Third Normal Form (3NF)


A relation is in **3NF** if it is in 2NF and there are no **transitive dependencies** of non-key attributes on the key. Formally: for every non-trivial FD $X \rightarrow A$


In plain language, 3NF rules out "non-key attribute determining another non-key attribute" — the transitive dependency pattern.


#### Example of a 3NF Violation


Consider:


```
Courses(course_id, title, credits, instructor_id, instructor_name, instructor_office)
PK: course_id
```


FDs:


`instructor_id` is not a superkey (it doesn't determine `course_id` and all the course-specific info). So the FD $\text{instructor\_id} \rightarrow \text{instructor\_name}$
- LHS not a superkey (fail condition 1).
- RHS (`instructor_name`) not part of any candidate key (fail condition 2; `course_id` is the only candidate key).


3NF violated.


**Fix (decomposition):**


```
Instructors(instructor_id, instructor_name, instructor_office)
Courses(course_id, title, credits, instructor_id)
```


Now every FD has the "X is a superkey" property:


Both tables are in 3NF.


> ### Definition: Boyce-Codd Normal Form (BCNF)


A relation is in **BCNF** if for every non-trivial FD $X \rightarrow Y$
BCNF is 3NF with the "or RHS is prime" escape hatch removed. It is strictly stronger than 3NF.


#### When Does BCNF Differ From 3NF?


Most practical schemas that are in 3NF are also in BCNF. The difference appears when the schema has **overlapping candidate keys** and an FD where the RHS is a prime attribute but the LHS is not a full candidate key.


Classic example:


```
R(city, street, zip)
```


> **Domain caveat — read this before the example.** The following analysis assumes US 5-digit ZIP codes, where every ZIP lies in exactly one city. This FD (`zip → city`) **fails for UK postcodes, German PLZ (Postleitzahl), Canadian postal codes, and most other postal systems**, where a single code spans multiple localities or municipalities. Functional dependencies are *domain-specific claims*, not logical truths. Before applying normalization to real data, verify that the FDs you're using actually hold in your region, organization, and time period. The ZIP example is popular in textbooks precisely because it's clean and US-centric; it has misled many international students into designing broken schemas.


Suppose — **assuming a postal system where each zip lies in exactly one city, such as US ZIP codes**:


Candidate keys: $\{\text{city, street}\}$
FD $\text{zip} \rightarrow \text{city}$
Is this a "real" violation? It still causes redundancy: every row with the same zip must repeat the same city. Change a city's zip assignment and you must update every row.


BCNF decomposition:


```
ZipCity(zip, city)
StreetZip(street, zip)
```


But now we've lost the original FD $\{\text{city, street}\} \rightarrow \{\text{zip}\}$
### 3NF vs BCNF: The Pragmatic Choice


- **3NF** is always achievable without losing any FD (there's a guaranteed algorithm).
- **BCNF** is always achievable in a lossless-join way, but may require losing FDs.


Practical consensus:


- Aim for BCNF where you can.
- Settle for 3NF when BCNF would lose a meaningful constraint.
- In either case, most operational schemas built via ER modeling land in BCNF naturally, so the distinction rarely bites you in practice.


## 6.6 Lossless-Join Decomposition and Dependency Preservation


When we decompose a relation to satisfy a normal form, we need two properties of the decomposition to hold.


### Lossless-Join Decomposition


> ### Definition: Lossless-Join Decomposition


A decomposition of relation $R$
In plain language, lossless-join means "we can reconstruct the original without inventing or losing tuples when we join back." This is non-negotiable — any decomposition we use must be lossless-join, or we have changed the data's meaning.


The **lossless-join test** for a two-relation decomposition $R \rightarrow (R_1, R_2)$
### Dependency Preservation


> ### Definition: Dependency-Preserving Decomposition


A decomposition is **dependency-preserving** if every FD in the original $F$
In plain language, dependency preservation means "after decomposition, the database engine can still check every FD using local table constraints." If the decomposition is not dependency-preserving, enforcing some FDs requires joining tables at insert/update time, which is expensive and often impossible to do atomically.


BCNF decompositions are always lossless-join but not always dependency-preserving. 3NF decompositions (via the standard synthesis algorithm) are always both.


## 6.7 Thread A: Proving the Schema is Anomaly-Free


Let's formally verify that Thread A's Chapter 3 schema is in BCNF.


```
Students(id PK, name, email UNIQUE)
Instructors(id PK, name, office, phone)
Courses(id PK, title, credits, instructor_id FK → Instructors)
Enrollments(student_id FK, course_id FK, grade, PK (student_id, course_id))
```


**Students.** FDs:


Both LHS's are superkeys. BCNF ✓.


**Instructors.** FD: $\text{id} \rightarrow \text{id, name, office, phone}$
**Courses.** FD: $\text{id} \rightarrow \text{id, title, credits, instructor\_id}$
Are there any other FDs? Could `title` determine `instructor_id`? No — two courses can have the same title taught by different instructors over time. Could `title` determine `credits`? Maybe in some domain, but not generally. We assume no other FDs. BCNF ✓.


**Enrollments.** FD: $\{\text{student\_id}, \text{course\_id}\} \rightarrow \text{grade}$
Could there be others? $\text{grade} \rightarrow \text{student\_id}$
All four tables are in BCNF. Therefore, by the 3NF/BCNF anomaly theorems:


- **No update anomaly** — each fact lives in one row.
- **No insertion anomaly** — we can insert facts about students, instructors, courses independently.
- **No deletion anomaly** — deleting an enrollment doesn't erase unrelated facts.
- **Lossless-join** — we can reconstruct any multi-table query by joining.
- **Dependency-preserving** — every FD holds within a single table's PK constraint.


This is exactly what Chapter 2 showed us *needed* to happen, and what Chapter 3 delivered structurally. Chapter 6 now gives us the formal proof.


## 6.8 When to Denormalize


Normalization theory says "go to BCNF, always." Real engineering says "mostly yes, sometimes no." Let's be specific about when.


### Denormalization Cases Where It's Correct


1. **Historical snapshots.** `Orders.item_price_snapshot` denormalizes the current item price into the order — but intentionally, because the historical price at order time is an independent fact. Not an anomaly source, because updates to the `Items` table should *not* propagate.


2. **Analytical / OLAP tables.** Star schemas (Chapter 19) deliberately denormalize dimensions into fact tables. The data is rewritten in batch; no concurrent in-place updates; no anomaly exposure.


3. **Performance-critical read paths.** A product detail page that reads 5 related tables 10 million times a day may materialize the needed data into a denormalized view, refreshed periodically. Cost: write complexity. Gain: 10-100× faster reads.


4. **Hierarchical closures.** Storing a materialized "ancestors" list on a tree node is redundant (you could recompute from the tree), but makes descendant queries O(1) instead of O(depth).


5. **Counters.** `Posts.like_count` stored alongside `Posts` is redundant (you could `COUNT(*)` from Likes), but avoids aggregating millions of rows on every page load. Maintained by trigger or app code.


### Denormalization Cases That Are Usually Bugs


1. **"It saves a join."** Saving a join is rarely worth taking on anomalies. Most joins are cheap with proper indexes (Chapter 10). Premature denormalization is a common mistake.


2. **"The ORM is slow."** If your ORM issues N+1 queries, fix the ORM usage or add an index. Denormalizing the schema to hide ORM inefficiency pushes the complexity into a worse place.


3. **"We might need this data in one place eventually."** Speculative denormalization is speculative design. Wait for a real workload signal.


### The Principle


**Denormalize with eyes open.** Any denormalization trades anomaly-proof structure for some other benefit. Document the trade. Maintain the redundancy via automated mechanisms (triggers, app logic, batch rebuilds). Test that the denormalized data stays consistent. When you later forget why the redundancy exists, the documentation is what saves you.


### Common Misconception


"Normalization is a performance sin — real databases should always be denormalized for speed." This is overstated. In a modern relational database with proper indexes, 3NF/BCNF schemas typically *outperform* naive denormalizations, because normalized tables are smaller, better cached, and joined efficiently. Denormalization wins only for specific workloads (read-heavy, analytical, write-controlled) — not as a default. Starting with normalization and denormalizing only where data shows it's needed is almost always the right posture.


## 6.9 The 3NF Synthesis Algorithm (Optional Depth)


For completeness, here is the canonical algorithm for producing a 3NF decomposition from a set of FDs. It is useful when you need to design a schema rigorously from a given set of constraints.


**Input:** relation $R$
**Output:** a set of relations, each in 3NF, whose decomposition is lossless-join and dependency-preserving.


```
1. Compute minimal cover F_c of F.
2. For each FD X -> A in F_c, if X has not yet produced a relation,
   create relation R_X with schema X ∪ A.
   Otherwise merge A into the existing R_X relation.
3. If no relation created so far includes a candidate key of R, create
   one more relation containing exactly the attributes of a candidate
   key of R.
4. Eliminate any relation whose attributes are a subset of another
   relation's attributes.
```


The result is a set of relations, each in 3NF, with dependency preservation and lossless-join guaranteed.


For BCNF, there is no universal synthesis algorithm that guarantees dependency preservation — you decompose iteratively, and accept that some FDs may cease to be enforceable within a single relation. Most production schemas choose 3NF-or-better when the choice matters.


## Tradeoffs Summary


- **Higher normal forms trade query convenience for update safety.** A fully decomposed schema has no update anomalies, but every non-trivial report needs joins. Reports are CPU; anomalies are data loss. The trade is rarely close for transactional systems.
- **BCNF trades dependency preservation for a stronger anomaly guarantee.** BCNF removes every redundancy caused by a non-trivial FD, but some FDs may span the decomposed tables and require a CHECK or trigger to enforce. 3NF keeps all FDs inside single tables at the cost of allowing a narrow class of redundancy.
- **The 3NF synthesis algorithm trades local optimization for a lossless, dependency-preserving guarantee.** It mechanically produces a correct decomposition from any FD set — the schema may not be the one a human would design, but it is provably sound.
- **Denormalization trades anomaly immunity for read speed or historical accuracy.** A snapshot column (`item_price_snapshot`), a counter (`like_count`), or a materialized closure all deliberately duplicate data. Acceptable when updates do not propagate or are maintained mechanically; dangerous as a casual "saves a join" optimization.
- **Functional-dependency reasoning trades manual inspection for algorithmic closure computation.** Computing $X^+$
**Normalization as a default trades short-term performance intuition for long-term correctness.** Starting at 3NF/BCNF and denormalizing only where a measured workload demands it almost always beats starting denormalized — the anomalies you avoid never become incidents, and modern engines usually join normalized tables faster than people expect.


## 6.10 Exercises


### Concept Check


**Q1.** For each of the following, say whether it is a functional dependency in the Chapter 3 university schema, and briefly justify.
(a) $\{\text{Students.id}\} \rightarrow \{\text{Students.name}\}$
**Answer:**
(a) **Yes.** Each student id corresponds to one student, who has one name.
(b) **No.** Two students can share a name.
(c) **Yes.** Email is declared UNIQUE NOT NULL, so each email corresponds to at most one student and thus determines the id.
(d) **No.** A student (say id = 1001) has many enrollments in different courses, each potentially with a different grade. `student_id` alone does not determine `grade`; the pair `(student_id, course_id)` does.


**Q2.** Compute $\{A\}^+$
**Answer:**
Start: $\{A\}$
$\{A\}^+ = \{A, B, C, D\}$
**Q3.** State the definitions of 2NF, 3NF, and BCNF. For each, give a one-sentence description of what kind of redundancy it eliminates.


**Answer:**


- **2NF:** every non-key attribute is fully dependent on the whole primary key (no partial dependencies on composite keys). *Eliminates redundancy from non-key attributes depending on only part of a composite key.*


**Q4.** A relation has FDs $\{A \rightarrow B, B \rightarrow C, C \rightarrow A\}$
**Answer:** First, compute closures of singletons:


All three singletons are superkeys, and each is minimal (cannot be shrunk — they're already single attributes). So there are **three candidate keys**: $\{A\}$
For BCNF: every non-trivial FD must have a superkey LHS.


All FDs have superkey LHS. The relation is in **BCNF**.


### Application Problems


**Q1.** Consider the relation:


```
EnrollmentLog(student_id, student_name, course_id, course_title,
              instructor_id, instructor_name, enrollment_date, grade)
```


with FDs:


(a) What are the candidate keys?
(b) Is this schema in 2NF? 3NF? BCNF? Explain.
(c) Decompose into BCNF. Check that your decomposition is lossless-join and dependency-preserving.


Hint
(a) Start with the attributes that are never on the right-hand side of any FD — those must be in every candidate key.


**Answer:**


**(a) Candidate keys.** `student_id` and `course_id` never appear on any RHS. They must be in every candidate key. Compute $\{\text{student\_id, course\_id}\}^+$


Closure covers all attributes. $\{\text{student\_id, course\_id}\}$
**(b) Normal forms.**


- **2NF?** `student_name` depends only on `student_id` (a partial dep on the composite key). Violation. Not in 2NF.
- **3NF?** Fails 2NF, so fails 3NF by inclusion.
- **BCNF?** Fails 3NF, so fails BCNF.


**(c) BCNF decomposition.** Decompose on each problematic FD:


- Separate `student_name` out via $\text{student\_id} \rightarrow \text{student\_name}$
Separate `course_title`, `instructor_id` via $\text{course\_id} \rightarrow \text{course\_title, instructor\_id}$
Separate `instructor_name` via $\text{instructor\_id} \rightarrow \text{instructor\_name}$
Remainder:

```
Enrollments(student_id, course_id, enrollment_date, grade)
```


Check BCNF on each:


**Lossless-join:** joining the four tables back on their shared attributes (student_id linking Students ↔ Enrollments; course_id linking Courses ↔ Enrollments; instructor_id linking Instructors ↔ Courses) reconstructs the original relation. Lossless because each decomposition step had a shared attribute that was a superkey of one side. ✓


**Dependency-preserving:** each original FD is enforceable within a single decomposed table:


**Cross-chapter connection:** This result is nearly identical to Thread A's Chapter 3 schema — which we arrived at by intuition in Chapter 3, by ER modeling in Chapter 5, and now by normalization theory in Chapter 6. Three different paths, one answer. That convergence is confirmation the answer is robust.


**Q2.** The denormalized e-commerce row from Chapter 2 Exercise 2.10 Q2:


```
OrderLog(order_id, customer_name, customer_email, item_id, item_name,
         item_price, quantity, ship_to_address, order_date)
```


with plausible FDs:


(a) What are the candidate keys?
(b) Decompose into BCNF.
(c) The Chapter 3 exercise solution introduced a `price_snapshot` column that duplicates `item_price` at order time. Which FD does `price_snapshot` violate, and why is keeping it still the right design decision?


Hint
(c) asks you to reason about when controlled redundancy is superior to strict normalization.


**Answer:**
**(a) Candidate keys.** `order_id` and `item_id` don't appear on any RHS, so they must be in every candidate key. $\{\text{order\_id, item\_id}\}^+$
**(b) BCNF decomposition.**


```
Customers(customer_email, customer_name)           -- from customer_email -> customer_name
Orders(order_id, customer_email, ship_to_address, order_date)
                                                  -- ship_to_address is arguably per-order, not per-customer
Items(item_id, item_name, item_price)
OrderItems(order_id, item_id, quantity)
```


All four are in BCNF (each non-trivial FD has a superkey LHS within its respective table).


**(c) `price_snapshot` and the design decision.** If we add a `price_snapshot` column to `OrderItems`, it duplicates `Items.item_price` at the time of the order. The FD "item_id → item_price" would no longer hold in a combined view (different rows could have different price_snapshots for the same item).


Is this a normalization violation? In the strict sense, yes — `price_snapshot` is derivable from (item_id, order_date) if we maintain price history, so it could be lifted out. But the pragmatic answer: **the historical price is semantically independent from the current price.** Once an order is placed, its item price must not change, even when the item's current price changes. Treating `price_snapshot` as a distinct fact (a per-OrderItem attribute) is not a redundancy mistake — it's a deliberate modeling choice that captures immutable historical state.


A stricter alternative is to maintain a `PriceHistory(item_id, effective_from, price)` table and always look up the historical price by (item_id, order_date). This is more elegant from a normalization standpoint but operationally slower and more complex. Most real e-commerce systems choose the `price_snapshot` approach as a pragmatic trade.


This is a clean example of "denormalization as capture of historical state" — Section 6.8, case 1.


**Q3.** Find a minimal cover of $F = \{AB \rightarrow C, A \rightarrow D, D \rightarrow C, AB \rightarrow D\}$

Hint
Step 1: single-attribute RHS. Step 2: prune LHS extras. Step 3: remove redundant FDs. Use attribute closure.


**Answer:**


**Step 1.** FDs already have single-attribute RHS. $F_1 = \{AB \rightarrow C, A \rightarrow D, D \rightarrow C, AB \rightarrow D\}$
**Step 2.** Prune extraneous LHS attributes.


After Step 2: $F_2 = \{A \rightarrow C, A \rightarrow D, D \rightarrow C\}$
**Step 3.** Remove redundant FDs.


**Minimal cover:** $F_c = \{A \rightarrow D, D \rightarrow C\}$
Sanity check: does this imply the original $AB \rightarrow C$
Does it imply $AB \rightarrow D$
Two FDs captured all four originals. This is why minimal cover matters — it exposes the irreducible structure.


### Think Deeper


**Q1.** Normalization guarantees anomaly-freedom but sometimes produces schemas that require more joins. The query optimizer (Chapter 12) can efficiently execute joins when indexes are present. Is there still a workload where normalization is genuinely worse for performance? Describe it.


**Discussion:** Yes — analytical workloads over very large data.


Consider a data warehouse with a billion rows of fact data, joined to four or five dimension tables (customer, product, date, store). A fully normalized schema means every analytical query — "revenue by product category by month by region" — joins all five tables. With indexes, each join is efficient, but the join overhead multiplies: five joins over a billion fact rows is billions of index lookups.


The **star schema** (Chapter 19) is the OLAP answer: keep the fact table, but *denormalize* the dimensions' frequently-used attributes into it. Product category lives in the fact table, not just in the Products dimension. Region lives in the fact table, not just in Stores. Now the analytical query reads only the fact table — no joins. The fact table is bigger (more bytes per row), but the query is dramatically faster because sequential scans of a fat fact table beat five-way joins at this scale.


The cost: anomalies on update. But OLAP workloads don't update the fact table in place — they rebuild it nightly from the normalized OLTP source. Anomaly exposure is zero because there are no live updates.


Lesson: normalization is right for OLTP (transactional, update-heavy, correctness-critical). Denormalization is right for OLAP (read-heavy, batch-updated, performance-critical). Chapter 19 shows this explicitly.


**Q2.** A coworker says "normal forms are a 1970s academic exercise — modern databases don't need them because we have indexes and query optimizers." What's the charitable read of this claim, and what's wrong with it?


**Discussion:**


**Charitable read:** modern query optimizers really *are* much better than 1970s databases. Joins that would have required hand-tuning then are now optimized automatically. The purely-performance argument for denormalization is genuinely weaker than it once was. So the case "we need to denormalize for performance reasons" rings hollow much of the time.


**What's wrong:** normalization is not fundamentally about performance. It's about **correctness** — specifically, anomaly-freedom. A denormalized schema is not "slightly riskier" — it is a schema where certain kinds of data corruption are structurally possible, where a single logical fact may exist in many rows that can disagree. Indexes and optimizers don't help with that. They speed up *queries*; they don't enforce *invariants*.


Another way to put it: normalization is a statement about the shape of your data's truth. A normalized schema says "each fact is here, in one row, period." A denormalized schema says "each fact is here and also here and also here, and we hope they agree." The latter requires ongoing enforcement machinery (triggers, application code, batch reconciliation) that the former gets for free.


A mature engineer's posture: **normalize by default, denormalize with cause.** The cause should be a real performance or operational problem, not a speculative one. And when you denormalize, you're explicit about what enforcement replaces the structural guarantee. This posture wasn't available in 1970 because optimizers weren't good enough; it's the correct posture in 2026.


**Q3.** ER modeling (Chapter 5) and normalization (this chapter) can produce the same schema. Do they always agree? When might they disagree, and which should win?


**Discussion:** They usually agree for well-modeled domains, because both are tools for finding the same underlying structure — ER approaches it from "what are the entities?" and normalization from "what are the FDs?"


They disagree when:


1. **Missing FDs in the mental model.** An ER model might not have explicitly represented a constraint like "zip → city". The schema mapped from that ER model might violate BCNF in a way the ER diagram doesn't capture. Normalization analysis catches it.


2. **ER ambiguity.** ER notation is coarse — cardinalities and participation are shown, but fine-grained constraints like "subject to this rule, three columns must be unique together" are harder to express. Normalization's FD-based analysis is more precise.


3. **Semantic vs syntactic thinking.** An ER model says "a Course has exactly one Instructor." Normalization says "$\text{course\_id} \rightarrow \text{instructor\_id}$


Which should win? Normalization wins as the *audit*. Use ER for first-pass design (fast, communicable, good for conversations), then audit with FD / normalization analysis (precise, catches subtleties, gives guarantees). If the two disagree, the disagreement is a signal — somewhere in the domain there's a rule that's in your head but not yet on paper. Write it down, then proceed.


The deeper pattern: multiple overlapping tools (ER, FDs, relational algebra, SQL) *should* converge on the same answer for well-designed schemas. When they don't, you haven't finished understanding the domain yet.


## Chapter Summary


This chapter turned schema design into a formal discipline. A **functional dependency** $X \rightarrow Y$
**Normal forms** give us structural conditions that eliminate anomaly classes:


- **1NF** — atomic values; no nested structures.
- **2NF** — no partial dependencies on composite keys.
- **3NF** — no transitive dependencies of non-keys on keys (or RHS is prime).
- **BCNF** — every non-trivial FD has a superkey LHS.


**Decomposition** must be lossless-join (the original is reconstructible by joining) and ideally dependency-preserving (every FD is enforceable locally). BCNF is always achievable as lossless-join, sometimes at the cost of dependency preservation; 3NF is always achievable as both.


Thread A's Chapter 3 schema was formally verified BCNF — every table's non-trivial FDs have superkey LHS, every anomaly class is structurally impossible. The schema that emerged from intuition (Ch 3), from ER modeling (Ch 5), and from normalization theory (this chapter) agrees. That convergence is the validation.


Denormalization is a deliberate trade against anomaly-proof structure, correct in specific workloads (historical snapshots, OLAP, hot read paths) and usually a mistake in others. The right posture: normalize by default, denormalize with documented cause and explicit enforcement.


Looking ahead: the next three chapters are the relational pipeline's deeper machinery. Chapter 7 introduces **relational algebra**, the mathematical operators that SQL compiles to and that query optimizers think in. Chapter 8 covers advanced SQL (subqueries, views, window functions, CTEs). Chapter 9 opens the black box of storage. Normalization is the structural correctness layer; the next chapters tell us how that structure is executed efficiently.

© Socratopia — socratopia.app← PreviousEntity-Relationship ModelingNext →Relational Algebra•*The chapter ends by calling denormalization a principled trade, not a sin — if you had a real write-heavy schema, want to work through together when you'd actually choose to break BCNF deliberately?

Download FreeSocratopia · No reading required · No language barrier