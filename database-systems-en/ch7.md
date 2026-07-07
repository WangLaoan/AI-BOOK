# Chapter 7: Relational Algebra


So far we have asked questions of relations in SQL. SQL is the language everyone writes. But SQL is not the language the query *optimizer* thinks in. When PostgreSQL or MySQL reads your query, it immediately translates it into a more austere, more mathematical language — **relational algebra** — and then reasons about that internal form: "what if I swap these two operators? what if I push this filter down? what if I choose this join order?"


Relational algebra is the lingua franca of the database internals. Every optimization chapter after this one (especially Chapters 11 and 12) will reason in algebraic terms. Every textbook explanation of "why did the query planner choose this plan?" will start with "the algebra is…". Without relational algebra, the rest of the book has no vocabulary.


This chapter is also the first appearance of **Thread B: The Join That Didn't Come Back** — a query that runs for 20 minutes on a 100,000-row database. We will meet it here as an algebraic expression, study its structure, discover it has many logically equivalent forms, and name the specific *equivalences* a query optimizer exploits. Chapter 11 will trace the naive execution; Chapter 12 will show how the optimizer's algebraic rewriting turns 20 minutes into 2 seconds.


## 7.1 The Operators


Relational algebra has six **primitive operators** and several derived ones. The primitives:


| Symbol | Name | Unary/Binary | Intuition |
|---|---|---|---|
| σ | Selection | Unary | Filter rows by a condition |
| π | Projection | Unary | Pick columns; drop the rest |
| × | Cross product | Binary | Cartesian product of two relations |
| ∪ | Union | Binary | Set union |
| − | Difference | Binary | Set difference (rows in A but not B) |
| ρ | Rename | Unary | Rename a relation or its attributes |


And the most important *derived* operator (it can be built from σ and ×):


| Symbol | Name | Binary | Intuition |
|---|---|---|---|
| ⋈ | Join (natural / theta) | Binary | Combine rows from two relations matching a condition |


Plus two more useful derived operators:


| Symbol | Name | Binary | Intuition |
|---|---|---|---|
| ∩ | Intersection | Binary | Rows in A *and* B |
| ÷ | Division | Binary | "Rows in A related to *every* row in B" |


Let's walk through each with examples from Thread A's university schema:


```
Students(id, name, email, year)
Instructors(id, name, office, phone)
Courses(id, title, credits, instructor_id)
Enrollments(student_id, course_id, grade)
```


We'll also introduce the year attribute on Students (a simple integer 1–4) to make some queries more realistic for Thread B.


### Selection: σ


> ### Definition: Selection (σ)


The **selection** operator $\sigma_\theta(R)$
In plain language, selection is the algebraic counterpart of SQL's `WHERE` clause. $\sigma_{\text{year} = 4}(\text{Students})$
Examples:


The condition $\theta$
### Projection: π


> ### Definition: Projection (π)


The **projection** operator $\pi_{A_1, \ldots, A_n}(R)$
In plain language, projection is the algebraic counterpart of SQL's `SELECT` column list (plus `DISTINCT`). $\pi_{\text{name}, \text{email}}(\text{Students})$
Examples:


Notice the composition: $\pi_{\text{title}}(\sigma_{\text{credits} \geq 4}(\text{Courses}))$
Important: strict (set-semantic) projection eliminates duplicates. SQL's `SELECT` does *not* eliminate duplicates by default; you need `SELECT DISTINCT`. This is one of the places where SQL's bag semantics and pure relational algebra diverge.


### Cross Product: ×


> ### Definition: Cross Product (×)


The **Cartesian product** $R \times S$
In plain language, cross product is "every combination of left and right". On its own, it's rarely useful — the cross product of two tables is usually enormous. But combined with selection, it produces joins.


### Union, Intersection, Difference


For $R \cup S$


Example. Suppose we have a second table, `AlumniStudents(id, name, email, year)` — schema-compatible with Students. Then:


### Rename: ρ


> ### Definition: Rename (ρ)


The **rename** operator $\rho_{A \rightarrow B}(R)$
Rename is needed primarily to disambiguate attributes when joining a relation with itself, or when joining two relations that share attribute names but the names mean different things. The SQL equivalent is the `AS` alias.


### Join: ⋈


Join is the workhorse of relational queries. Two flavors:


> ### Definition: Theta Join (⋈_θ)


The **theta join** $R \bowtie_\theta S$
> ### Definition: Natural Join (⋈)


The **natural join** $R \bowtie S$
For our schema, $\text{Students} \bowtie \text{Enrollments}$
In most of our algebraic expressions, we will use the theta-join form for clarity, because natural joins require careful attention to attribute naming. Example:


$\text{Students} \bowtie_{\text{Students.id = Enrollments.student\_id}} \text{Enrollments}$← PreviousFunctional Dependencies and NormalizationNext →Advanced SQL — Subqueries, Views, and Window Functions•*Selection pushdown alone gives Thread B a 4× speedup, but the optimizer has much more to apply — want to reason through what other rewrites might help before Chapter 12 shows the full answer?

Download FreeSocratopia · No reading required · No language barrier