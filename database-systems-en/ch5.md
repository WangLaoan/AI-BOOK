# Chapter 5: Entity-Relationship Modeling


Chapter 4 taught us the mechanics of writing SQL against an existing schema. But where did the schema come from? We have been acting as though the `Students`, `Courses`, `Instructors`, `Enrollments` decomposition was obvious. It wasn't — someone designed it, probably by thinking before they wrote any DDL.


This chapter is about that step back: how do you design a schema *before* you type `CREATE TABLE`? The answer, in the mainstream relational tradition, is **Entity-Relationship (ER) modeling**. ER modeling is a way of thinking — and drawing — that separates "what kinds of things are in my domain and how do they relate?" from "what tables should I create?". The first question is a domain-modeling question. The second is a schema-mapping question. Running them together is a classic source of poor schema design.


Thread A reappears in a new role. In Chapters 2 and 3 we *reverse-engineered* the registration system — we had a CSV, we observed the anomalies, we rebuilt the tables. In this chapter we will *forward-engineer* it: start from the registrar's description in plain English, produce an ER model, and derive the relational schema mechanically. If everything worked, we should produce something very close to the Chapter 3 schema. The goal is to see the process, not just the result.


## 5.1 Why Model First?


Imagine you are given this description: "Build a system for the university registrar. Track students, their enrollments, the courses, the instructors, the departments, the prerequisites, and the transfer credits."


If you jump straight to DDL, within 20 minutes you will have created eight tables — and halfway through you will realize three of them overlap awkwardly, one of them has fields that should be in a separate table, and you forgot a relationship altogether. You will retract and redo. Multiple times. This is how most bad schemas arise: the schema accretes incrementally, without a design phase, and ends up reflecting the order in which the developer happened to think of things.


ER modeling intervenes before DDL. You identify *entities* (the "things" in the domain), *relationships* between them, and *attributes* of each. You decide cardinalities ("a student can take many courses; a course can have many students"). You decide what has independent existence and what doesn't. Then — and only then — do you mechanically map the ER model to tables, applying a set of standard rules.


This sounds like a lot of process for a simple schema. In practice, for a small system, ER modeling might take 15 minutes on a whiteboard and save you days of refactoring later. For a large system (the Chapter 23 capstone scenario, for example), ER modeling is the difference between a schema you can hand to other teams and one you must constantly defend.


## 5.2 Entities


> ### Definition: Entity


An **entity** is a distinguishable thing in the domain that has independent existence — real-world (a student, a book) or abstract (an order, a reservation, a transaction). An **entity type** (also called an entity set) is a category of similar entities; an **entity instance** is one specific entity of that type.


In plain language, an entity is a noun. Students are entities. Courses are entities. Enrollments are entities too — even though "enrollment" sounds like a relationship, each specific enrollment (Alice's enrollment in course 101) has its own independent identity (a grade, a date).


How do you identify entity types? A practical technique: read the domain description, and list every noun that the system will need to remember. Then ask, for each noun: "Does this thing have its own identity and its own independent attributes? Or is it just describing something else?"


- `student` → yes, has its own identity (id, name, email), persists independently of any course.
- `email address` → no, it's an attribute of a student, not an entity in its own right. (Unless emails have their own life cycle — forwarding rules, aliases — in which case yes.)
- `course` → yes.
- `credit hour` → no, it's an attribute of a course.
- `enrollment` → gray area. In our design, yes — each enrollment has its own grade, date, and possibly withdrawal status. In a simpler system, enrollment might be just a line item with no attributes, in which case it's better modeled as a relationship, not an entity.


### Attributes


Attributes are the properties of an entity. ER modeling recognizes several kinds:


- **Simple (atomic)** — a single indivisible value. `student.id` (integer), `course.credits` (integer).
- **Composite** — a value with internal structure. `student.name` might decompose into (first_name, middle_name, last_name).
- **Multi-valued** — an attribute whose value is a set. A course can have multiple `prerequisites`. A student can have multiple `phone_numbers`.
- **Derived** — an attribute that is computable from other data, not stored. A student's `age` is derived from their `birthdate` and today's date.
- **Key attributes** — attributes (possibly composite) that uniquely identify the entity. We met these in Chapter 3 as candidate keys.


Why does this taxonomy matter? Because each kind maps differently to relational tables:


- Simple attributes → a column.
- Composite attributes → either one column (storing "Alice Wong") or several columns (`first_name`, `last_name`). Choose based on whether you need to query the pieces independently.
- Multi-valued attributes → cannot be stored in a single column in the relational model (breaks 1NF, Chapter 6). They require a separate table.
- Derived attributes → not stored; computed by queries or views.
- Key attributes → primary key of the resulting table.


### Weak Entities


Sometimes an entity has no identity of its own — its identity depends on another entity. These are called **weak entities**.


Classic example: an order line item. A line item has (item_id, quantity, price), but "line item 47" on its own is meaningless — you need to know which order it belongs to. The line item's primary key is (order_id, line_number), not line_number alone. The line item exists only as part of its parent order; delete the order, delete all its line items.


> ### Definition: Weak Entity


A **weak entity** is an entity whose existence and identity depend on another entity (the *identifying* or *owner* entity). A weak entity's primary key includes the primary key of its identifying entity, plus a *discriminator* that distinguishes weak entities belonging to the same owner.


In plain language, a weak entity is "a thing that only makes sense in the context of its parent." The parent's key is part of the child's key.


Not every child entity is weak. There are two distinct, related questions:


1. *"Does this thing have independent identity?"* — can it be named/identified on its own, or only via its parent's key?
2. *"Does this thing survive the deletion of its parent?"* — can it meaningfully exist if we delete the owner?


A **weak entity** answers *no* to both. A line item's identity is "line 3 of order 17"; delete order 17 and line 3 is meaningless.


### Domain Modeling Pro Tip


When you are reading a domain description and identifying entities, two questions force clarity:


- *"Does this thing have attributes or behavior of its own, independent of its relationships?"* If yes, it's an entity. If no, it's probably an attribute or a relationship.
- *"If I delete this thing's parent, what happens to this thing?"* If it ceases to make sense, this is a weak entity of that parent.


### Is Enrollment Weak? The Honest Answer


Three modeling choices are all defensible for `Enrollment`, and different textbooks pick differently. Let us be explicit about which we will use and why:


| Modeling | When used | Key |
|---|---|---|
| **(a) Relationship with attribute**: Enrolls is a many-to-many relationship between Student and Course with attribute `grade`. | Classical ER approach when the relationship has few attributes and no lifecycle. | Composite key (student_id, course_id) in the mapping table. |
| **(b) Weak entity** of Student *or* Course (pick one as owner). | When you want ER diagrams to show the lifecycle ("delete a student, delete all their enrollments"). | Composite key with the owner's key. |
| **(c) Strong entity** with surrogate PK `enrollment_id`, and two foreign keys. | When Enrollment gains a lifecycle of its own (withdrawal date, partial credit, grade appeals, audit trail). | Surrogate primary key; (student_id, course_id) becomes a UNIQUE constraint. |


**This book uses (a)** in the early chapters (clean conceptual mapping) and **(c)** in Chapter 23 (realistic production systems need the surrogate key for audit and workflow). We mostly avoid (b) because it forces an arbitrary choice of owner — enrollments depend on *both* Student and Course equally, so calling it "weak of Student" is asymmetric.


**What all three agree on:** the composite `(student_id, course_id)` (plus semester/term in real schemas) must be *either* the primary key or a unique constraint — you cannot have two enrollments of the same student in the same course in the same term. The choice between (a), (b), (c) is about how the conceptual diagram is drawn and whether a surrogate PK exists, not about which rows are allowed.


## 5.3 Relationships


> ### Definition: Relationship


A **relationship** connects two (or more) entities and represents a meaningful association between them. A relationship type is the category; a relationship instance is a specific association between specific entity instances.


In plain language, if entities are nouns, relationships are verbs. *Enrolls* is a relationship between Students and Courses. *Teaches* is a relationship between Instructors and Courses. *Enrolls* may carry its own attributes (grade, date), which is what makes the enrollment example a gray area between "relationship" and "entity".


### Degree of a Relationship


The **degree** is the number of entity types participating in a relationship.


- **Binary** (degree 2) — the vast majority of relationships. Student *enrolls in* Course.
- **Ternary** (degree 3) — relationships involving three entities, none of which can be factored out. "Student + Course + Semester" might form a ternary if the relationship attributes depend on all three.
- **Unary** (degree 1, also called recursive) — a relationship of an entity to itself. Employee *manages* Employee. Course *is a prerequisite of* Course.


Ternary and higher relationships are often better decomposed into multiple binaries, but sometimes the ternary form is genuinely needed — don't decompose prematurely.


### Cardinality


Cardinality specifies *how many* entity instances on one side may be related to instances on the other side. For binary relationships, three cases:


- **1 : 1 (one-to-one)** — each instance on side A relates to at most one instance on side B, and vice versa. Example: `Person has Passport` (one person has at most one passport; each passport belongs to exactly one person). 1:1 is rare in practice; usually the two entities should be merged into one.
- **1 : N (one-to-many)** — each instance on side A relates to many (possibly zero) instances on side B, but each instance on side B relates to at most one A. Example: `Instructor teaches Course` — one instructor teaches many courses; each course has exactly one instructor (in our simplified model).
- **N : M (many-to-many)** — each instance on side A can relate to many instances on side B, and each instance on side B can relate to many A. Example: `Student enrolls in Course` — a student takes many courses; a course has many students.


Side note: "many" usually means "zero or more", not "strictly more than one". Be careful when informal English says "many"; in ER, we mean "any number, possibly zero."


### Participation


Orthogonal to cardinality is **participation** — whether every instance on one side must participate in the relationship, or may not.


- **Total participation** — every instance *must* participate. "Every course must have an instructor" → Course has total participation in the Teaches relationship.
- **Partial participation** — instances may exist without participating. "A student may have zero enrollments when they first sign up" → Student has partial participation in the Enrolls relationship.


In diagrams, cardinality and participation are usually shown with arrow styles, boxes, numbers ("0..1", "1..*"), or whatever notation the book or tool uses. The specific notation is less important than being precise about the semantics.


## 5.4 Modeling the Registrar's System Step by Step


Let's walk through a complete ER modeling pass for the university registration system. This is the forward-engineering exercise promised in the introduction.


**Domain description (English):**


> "The university has many students and many instructors. Each student is identified by an ID and has a name and an email. Each instructor has an ID, a name, an office, and a phone number.


> The university offers many courses. Each course has an ID, a title, a number of credits, and a single assigned instructor. Each course is taught by exactly one instructor; each instructor may teach multiple courses.


> Students enroll in courses. A student can enroll in many courses; a course can have many students. When a student enrolls, the enrollment eventually receives a grade. It is possible for a new student to have no enrollments yet, and a new course to have no students yet."


**Step 1: identify entities.**


Nouns with independent attributes and identity:


- Student (id, name, email) — entity.
- Instructor (id, name, office, phone) — entity.
- Course (id, title, credits) — entity. We haven't yet decided where the instructor_id lives.
- Enrollment — attribute "grade"; gray area as discussed. Provisionally, treat as a relationship with its own attribute.


**Step 2: identify relationships.**


- *Teaches* — between Instructor and Course. "Each course is taught by exactly one instructor; each instructor may teach multiple courses." → 1:N from Instructor to Course. Course has total participation (every course must have an instructor); Instructor has partial participation (an instructor may teach zero courses this semester).
- *Enrolls* — between Student and Course. "A student can enroll in many courses; a course can have many students." → M:N. Enrolls has an attribute `grade` (nullable). Both Student and Course have partial participation.


**Step 3: identify attributes on each entity and relationship.**


- Student: id (key), name, email. email has a UNIQUE constraint; we'll note that separately from the primary key.
- Instructor: id (key), name, office, phone.
- Course: id (key), title, credits.
- Teaches (relationship): no extra attributes beyond the linkage.
- Enrolls (relationship): grade (nullable).


**Step 4: identify constraints.**


- Course must have an instructor (total participation in Teaches).
- Credits is in [1, 12] (domain constraint).
- Email is UNIQUE (a uniqueness constraint on a non-primary-key attribute).
- Grade, when present, is in a specific set of valid grade strings.


**Step 5: sketch the ER diagram verbally.** Since this book is text-only, here is the structured description:


```
Entities:
  Student [id*, name, email (UNIQUE)]
  Instructor [id*, name, office, phone]
  Course [id*, title, credits]

Relationships:
  Teaches : Instructor ---&#x3C; Course
    - Instructor side: partial participation, 1
    - Course side: total participation, N
  Enrolls : Student >---&#x3C; Course
    - Student side: partial participation, M
    - Course side: partial participation, N
    - Attributes on Enrolls: grade (nullable)
```


The `*` marks the primary key. `---&#x3C;` is "one-to-many"; `>---&#x3C;` is "many-to-many." (If you're producing a diagram in a real tool, adopt whatever notation the tool uses — Crow's Foot, UML, Chen notation — and be consistent.)


This is the whole ER model. The next step converts it to relations.


## 5.5 ER-to-Relational Mapping Rules


Now the mechanical part. There are five standard rules. Applied consistently, they turn an ER model into a relational schema with no design judgment required at this point — the judgment all happened in the ER modeling phase.


### Rule 1: Each Strong Entity Becomes a Table


For each strong entity, create a table with one column per simple attribute. The primary key attribute becomes the primary key of the table. Composite attributes decompose (if you want the pieces queryable) or are stored as a single column (if you want to treat them as opaque). Derived attributes are omitted.


From our ER model:


```
Students    (id, name, email)
Instructors (id, name, office, phone)
Courses     (id, title, credits)
```


Primary keys are `id` in each case.


### Rule 2: Multi-Valued Attributes Become Their Own Table


A multi-valued attribute cannot live in a single column. Create a new table with:


- A foreign key back to the owning entity.
- A column for the multi-valued attribute's value.
- A primary key that is (owner_key, value).


Our current domain has no multi-valued attributes, but if a Course could have multiple `keyword` tags:


```
CourseKeywords (course_id REFERENCES Courses(id), keyword, PRIMARY KEY (course_id, keyword))
```


### Rule 3: 1:N Relationships Become a Foreign Key on the "N" Side


For a 1:N relationship between entities A and B (where "many B's per A"), add a foreign key to B referencing A's primary key. Any attributes on the relationship also go into B.


From our ER: Teaches is 1:N from Instructor to Course. So we add `instructor_id` to Courses:


```
Courses (id, title, credits, instructor_id REFERENCES Instructors(id))
```


If Teaches had a `since` attribute (date the instructor first taught that course), it would go into the Courses table:


```
Courses (id, title, credits, instructor_id, since)
```


Total participation on the Course side (every course must have an instructor) → `NOT NULL` on `instructor_id`.


### Rule 4: M:N Relationships Become Their Own Table


For an M:N relationship between A and B, create a new table — called a *junction table* or *associative table*. Its columns are:


- A foreign key to A's primary key.
- A foreign key to B's primary key.
- All attributes of the relationship itself.


The primary key is the pair of foreign keys (or an extended key if the relationship can repeat, e.g., enrollments across multiple semesters).


From our ER: Enrolls is M:N between Student and Course, with attribute `grade`:


```
Enrollments (
  student_id REFERENCES Students(id),
  course_id  REFERENCES Courses(id),
  grade,
  PRIMARY KEY (student_id, course_id)
)
```


This is why enrollment is a table, not a column. The M:N nature of the relationship demanded it.


### Rule 5: Weak Entities Become a Table with a Composite Key


For a weak entity E whose owner is W:


- Create a table for E.
- Include all of W's primary key as a foreign key (forming part of E's primary key).
- Include E's discriminator (the attribute that distinguishes weak entities sharing the same owner).
- Primary key of E's table = (W's primary key) + E's discriminator.


Our current model has no weak entities. An example from e-commerce:


```
Orders (order_id*, customer_id, date, total)
OrderLineItems (
  order_id    REFERENCES Orders(order_id),
  line_number,            -- discriminator
  item_id, quantity, price,
  PRIMARY KEY (order_id, line_number)
)
```


An order line item has no identity on its own — "line item 5" has no meaning without knowing its order.


### Applying All the Rules: Our Resulting Schema


Putting the five rules together on our university registration ER model, we get:


```
Students (id, name, email UNIQUE)
Instructors (id, name, office, phone)
Courses (id, title, credits CHECK (1..12), instructor_id REFERENCES Instructors(id) NOT NULL)
Enrollments (student_id, course_id, grade, PRIMARY KEY (student_id, course_id))
```


This is essentially identical to Chapter 3's schema. The mapping worked.


Notice what the ER process *didn't* have to choose:


- Surrogate vs natural key — the ER model just says "id"; our DDL chose surrogate integer. That's a DDL-stage decision, not an ER-stage decision.
- Index design — no indexes in the ER; we'll decide those later based on workload (Chapter 10).
- Storage engine (MySQL InnoDB vs MyISAM; PostgreSQL table vs foreign table) — also a DDL-stage choice.


ER is about *shape*. Implementation details live one layer down.


## 5.6 A Harder Example: The Library


To see ER modeling handle more complexity, let's do a quick forward pass on a library system. Domain description:


> "A library has books. Each book has a title, an author, and an ISBN. The library owns multiple physical copies of each book; each copy has a unique barcode and a location on the shelf. Members of the library borrow copies. Each loan has a due date; when the copy is returned, the loan records the return date. A member can have multiple loans simultaneously; a copy is on loan to at most one member at a time (though its loan history has many entries)."


**Entities:**


- Book (ISBN*, title, author) — conceptual, one per title.
- Copy (barcode*, location) — physical, many per Book.
- Member (id*, name, email)
- Loan — has its own attributes (due_date, return_date). Entity.


**Relationships:**


- *Book has Copy* — 1:N, total participation on Copy side (every copy belongs to a book).
- *Member borrows Loan* — 1:N from Member to Loan (a member has many loans; each loan belongs to one member).
- *Copy is lent via Loan* — 1:N from Copy to Loan (a copy has many historical loans; each loan involves one copy).


**Weak-entity consideration: two cases, two different answers.**


- **Case 1: barcodes are globally unique** (typical in modern libraries, where barcodes are issued from a shared pool or printed with the ISBN encoded). Copy's identity stands alone — `barcode` alone locates a copy. Copy is a **strong entity** with `barcode` as PK and `isbn` as a foreign key. This is the model we will use below.
- **Case 2: barcodes are unique only within a book** (older systems where each book was barcoded independently, e.g., "book 47 copy 3"). Copy *is* a weak entity of Book. Its primary key is the composite `(isbn, barcode)`, and deleting the Book cascades to its Copies.


The distinction is not stylistic — it determines whether a query like `SELECT * FROM Copies WHERE barcode = '100000017'` returns one row (Case 1) or needs to be qualified by ISBN (Case 2). Pick the model that matches the physical reality of your barcode system.


**Deriving the schema (Rules 1–5):**


```
Books   (isbn VARCHAR PRIMARY KEY, title VARCHAR, author VARCHAR)
Copies  (barcode VARCHAR PRIMARY KEY, isbn REFERENCES Books(isbn), location VARCHAR)
Members (id INTEGER PRIMARY KEY, name VARCHAR, email VARCHAR UNIQUE)
Loans   (
  id         INTEGER PRIMARY KEY,
  member_id  REFERENCES Members(id),
  barcode    REFERENCES Copies(barcode),
  due_date   DATE,
  return_date DATE,  -- NULL until returned
  INDEX (member_id),
  INDEX (barcode, return_date)  -- finds current loan of a copy
)
```


Design notes:


- We used surrogate integer primary key on `Members` and `Loans`, ISBN on `Books` (ISBN is already a stable, globally unique natural key), barcode on `Copies` (also a stable natural key).
- The "at most one active loan per copy at a time" constraint is harder — it's a condition on the data over time. We cannot easily express it as a simple UNIQUE constraint (because historical loans for the same copy are fine). Modern PostgreSQL supports partial UNIQUE indexes for exactly this case:

```
CREATE UNIQUE INDEX ON Loans(barcode) WHERE return_date IS NULL;
```


Now no two loans of the same copy can have `return_date IS NULL` simultaneously.
- Alternatively, some designs have a separate `ActiveLoans` table that holds only open loans, and a `LoanHistory` table for closed ones. Both approaches work; the first is simpler, the second is faster for "show me all active loans" queries on large loan history.


The tradeoff theme (Chapter 1) is showing up: "enforce the constraint in SQL with a partial unique index" versus "split into two tables" have different performance and operational profiles. ER modeling alone doesn't force the choice — that's a schema-level tradeoff you make after the ER model is stable.


### Common Misconception


New engineers often think "the ER model gives you the one right schema." It doesn't. The ER model captures the *shape* of the domain, but the final schema involves more choices: surrogate vs natural keys, whether to combine several small tables or keep them separate, how to handle historical data, how to express constraints the ER diagram glosses over. The ER model is the *input* to schema design, not the *output*. Two different engineers given the same ER model may produce slightly different schemas, and both can be correct for different workloads.


## 5.7 When an Attribute Should Become an Entity


One of the most common ER-modeling refactors: realizing that something you first modeled as an attribute should really be its own entity.


Symptom: the attribute starts growing. It has a name, then a name plus a description, then a name plus a description plus a display order. Other entities want to reference it. The same value repeats redundantly across many rows.


Example: in our university model, `Course.credits` is just an integer. But suppose someone says: "Actually, credits are measured differently by department — Arts measures in semester hours, Engineering in quarter hours, Graduate courses have a different scale." Suddenly credits isn't a plain integer but something that must be interpreted in context.


At that point, `credits` should probably become a reference to a `CreditSystem` entity:


```
CreditSystems (id, department, unit_name, scale_factor)
Courses (id, title, credit_value, credit_system_id REFERENCES CreditSystems(id), ...)
```


The symptom is: "my attribute has started to have attributes of its own." That's the moment to promote it to an entity. In practice, doing this too early adds complexity you don't need; doing it too late forces a migration later. Judgment.


Another example: in an e-commerce system, `order.shipping_address` starts as a string. Then you realize customers have multiple addresses. Then you want to validate against a postal database. Then you want to track delivery-status updates per address. Shipping address has become an entity (`Addresses`), and orders reference it.


This pattern — "attribute grows into entity" — is one of the most common database-refactoring stories, especially in systems that started simple and grew over years.


## 5.8 Thread A, Revisited


We started this chapter with the promise of *forward-engineering* Thread A. We did:


1. Read the registrar's description in English.
2. Identified entities: Student, Instructor, Course. Decided Enrollment was a relationship with an attribute (or, equivalently, a weak entity of both Student and Course).
3. Identified relationships: Teaches (1:N), Enrolls (M:N).
4. Applied the five mapping rules.
5. Produced the Chapter 3 schema with only mechanical work at step 5.


The point of the exercise is not that "you should always ER-model even simple schemas" (for this scale, most engineers can skip the formal step). The point is that **when the schema gets hard, this is the process.** A 30-entity schema for a hospital's electronic medical record system is not going to emerge from a whiteboard session unless someone works through entities, relationships, cardinalities, and mapping rules systematically. And when two teams must share a schema, an ER diagram is the contract — a shared understanding of shape that outlasts any specific DDL.


## Tradeoffs Summary


- **ER modeling trades up-front time for schema clarity.** For a five-table schema you can often skip straight to DDL; for a 30-entity system, an ER diagram is the only way to expose missing relationships and wrong cardinalities before they are baked into tables.
- **Surrogate keys trade human-readability for stability.** A numeric `id` protects every foreign key from churn when the "natural" key (email, ISBN, SSN) changes or turns out not to be unique after all. The cost is a column that means nothing to the humans reading the data.
- **Natural keys trade stability for built-in uniqueness and free joins.** A schema keyed on `(isbn)` needs no extra `id` column and joins read naturally, but the day the ISBN format changes — or you discover two editions with the same ISBN — your keys become a migration project.
- **Weak entities trade a standalone identity for ownership semantics.** Modeling `Enrollment` as weak-to-(`Student`, `Course`) says "this row cannot exist without its parents" and lets `ON DELETE CASCADE` do the right thing automatically. You give up the ability to talk about an enrollment that outlives its student.
- **Modeling a relationship with attributes as its own entity trades diagram simplicity for M:N flexibility.** The moment `Enrolls` carries a `grade`, it must become a table; treating it as a pure link loses the attribute. Any relationship of higher than 1:1 cardinality with its own data becomes an entity.
- **ER-to-relational mapping rules trade mechanical rigidity for reproducibility.** Following the five rules gives the same schema every time, which is what you want when two people must produce compatible DDL from the same diagram — at the cost of ignoring workload-specific tuning the rules cannot see.


## 5.9 Exercises


### Concept Check


**Q1.** For each of the following, classify as entity, attribute, or relationship, and justify in one sentence:
(a) "User" in a social media app.
(b) "Like" on a social media post.
(c) "Location" of a user.
(d) "Friendship" between two users.
(e) "Tag" on a photograph.


Hint
Ask: does it have independent existence and its own attributes? Does it connect two things?


**Answer:**
(a) **Entity.** Has identity (user_id), independent attributes (name, email, bio), independent lifecycle.
(b) **Entity** (with a relationship flavor). A Like has attributes: timestamp, possibly reaction type. It *relates* a User to a Post, so it's the archetypal M:N relationship — and in SQL, that becomes a junction table. You can also model it as a relationship with attributes; both are valid.
(c) **Attribute** on User, almost always. Unless locations are tracked historically (user moves; old location preserved) or have attributes of their own (time zone, postal code validity), in which case location becomes an entity.
(d) **Relationship.** Connects two Users; in the simplest form, it's M:N (unary, since both ends are Users). Often modeled with attributes: friendship_since, status (pending, accepted, blocked), which again pushes it toward "junction table that is itself an entity."
(e) **Gray area.** If a Tag is just a string ("#vacation"), it's an attribute on the photo. If tags have attributes (creator, usage count, translations), they're entities referenced via an M:N junction table (PhotoTags).


The pattern: "gray area" is common in ER modeling. The question isn't "what is this really?" but "what does my system need to remember and change about this thing?" If the answer grows over time, what you modeled as an attribute becomes an entity.


**Q2.** A 1:1 relationship exists in a schema. When should you merge the two entities into one table, and when should you keep them separate?


**Answer:** **Merge** if:


- The two entities always appear together (same lifecycle — created together, deleted together).
- No other entities reference them separately.
- Querying usually needs data from both.


**Keep separate** if:


- One side is optional. `User` always exists; `PremiumSubscription` exists for some users. A 1:1 here lets you avoid NULLs on all the premium-only columns for free users.
- The data has different access patterns. If one side is read 1000× more often than the other, separating them reduces the hot table's page size and improves cache behavior.
- The data has different sensitivity. `User` has public fields; `UserSSN` is highly sensitive and access-controlled. Separate for security.
- Historical/versioning differs. One side changes often; the other is nearly immutable.


Most 1:1 relationships in practice fall into the "keep separate" camp for one of these reasons, which is why true "merge-able" 1:1 is rare.


**Q3.** The *Enrolls* relationship between Student and Course carries the attribute `grade`. If we added a second attribute, `enrollment_date`, and a third, `withdrawn_on` (nullable, set if the student withdraws), would you reconsider modeling Enrollment as an entity rather than a relationship? Why or why not?


**Answer:** Yes — this is exactly the "attribute grows into entity" pattern from Section 5.7. Once the relationship has three attributes, each with its own semantics and own update pattern, it has become a thing worth naming. Treating it as an entity called `Enrollment` (rather than a nameless relationship) makes the model clearer and lets you attach further attributes or relationships to it naturally (e.g., linking an enrollment to a payment record, or tracking the grade change history).


In the relational schema, the end result is the same: a table named `Enrollments` with the four columns. But in the ER diagram — and in conversations with other engineers — "Enrollment is an entity" is more honest to the domain than "Enrolls is a relationship that happens to carry three attributes."


### Application Problems


**Q1.** Forward-engineer a small blog platform. Domain description:


> "Users write posts. Each post has a title, body, publication date, and an author. Users can comment on any post. Comments have a body, a date, and a commenter. Comments can be replies to other comments (threaded). Users can 'like' posts. Posts have tags (free-form strings)."


Produce:
(a) The list of entities with their attributes.
(b) The list of relationships with their cardinalities and any attributes.
(c) The resulting relational schema (DDL-level sketch — column names, primary keys, foreign keys).


Hint
Threaded comments are a unary (self-referential) relationship. Tags start as "free-form strings" but may be ambiguous.


**Answer:**


**(a) Entities:**


- `User` (id*, name, email, joined_date)
- `Post` (id*, title, body, published_at)
- `Comment` (id*, body, commented_at)
- `Like` — entity or relationship? An M:N between User and Post, no attributes beyond "did like / did not like." Modeled as a junction table.
- `Tag` — free-form strings are attributes on Post initially. But if tags could be listed, ranked, or given attributes later, promote to entity.


**(b) Relationships:**


- `User writes Post` — 1:N from User to Post. Every post has exactly one author (total participation on Post side).
- `User comments on Post` — this is a 1:N relationship if each Comment has one commenter and one post. But Comment is an entity with its own attributes, so we express this as two 1:N relationships: *User commented* and *Post has comment*.
- `Comment is reply to Comment` — unary, 1:N (each comment has at most one parent comment).
- `User likes Post` — M:N, no attributes.
- `Post has Tag` — M:N, no attributes (if tags are free-form strings, no Tag entity; instead just a multi-valued attribute on Post).


**(c) Schema:**


```
Users (
  id INTEGER PRIMARY KEY,
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  joined_date DATE NOT NULL
);

Posts (
  id INTEGER PRIMARY KEY,
  author_id INTEGER NOT NULL REFERENCES Users(id),
  title VARCHAR NOT NULL,
  body TEXT NOT NULL,
  published_at TIMESTAMP NOT NULL
);

Comments (
  id INTEGER PRIMARY KEY,
  post_id INTEGER NOT NULL REFERENCES Posts(id) ON DELETE CASCADE,
  commenter_id INTEGER NOT NULL REFERENCES Users(id),
  parent_comment_id INTEGER REFERENCES Comments(id),  -- NULL for top-level
  body TEXT NOT NULL,
  commented_at TIMESTAMP NOT NULL
);

Likes (
  user_id INTEGER NOT NULL REFERENCES Users(id) ON DELETE CASCADE,
  post_id INTEGER NOT NULL REFERENCES Posts(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, post_id)
);

PostTags (
  post_id INTEGER NOT NULL REFERENCES Posts(id) ON DELETE CASCADE,
  tag VARCHAR NOT NULL,
  PRIMARY KEY (post_id, tag)
);
```


Notes:


- `Comments.parent_comment_id` self-references. Chapter 7 and 8 will cover how to query recursive structures (Common Table Expressions / recursive queries).
- `PostTags` holds the multi-valued tag attribute as a separate table (Rule 2). If later we wanted tags to have attributes (color, follower count), we'd add a `Tags` entity table and change `PostTags.tag` to `PostTags.tag_id REFERENCES Tags(id)`.
- All the "child" relationships use `ON DELETE CASCADE` where the child is meaningless without its parent.


**Cross-chapter connection:** this schema has no indexes yet. Chapter 10 will return to it and decide which columns benefit from indexes (almost certainly `Posts(author_id)`, `Comments(post_id)`, `Likes(post_id)` for counting likes, `Comments(parent_comment_id)` for threading).


**Q2.** Consider a hospital system:


> "Patients visit doctors. Each visit is at a specific clinic, on a specific date, with a specific doctor. A doctor works at one clinic. A patient can visit many doctors over time; a doctor sees many patients. During a visit, the doctor prescribes medications (zero or more per visit). A medication is identified by a name and dosage; many patients may receive the same medication."


Identify:
(a) The entities.
(b) Any weak entities.
(c) A ternary relationship (if one genuinely exists) and whether it should be decomposed into binaries.


Hint
"Visit" has attributes and carries the relationship — what is it? Is the prescription itself an entity?


**Answer:**
(a) **Entities:** Patient, Doctor, Clinic, Visit, Medication, Prescription.


(b) **Weak entities:** `Prescription` is a weak entity of `Visit` — a prescription exists only in the context of a specific visit. Its key is (visit_id, medication_id) or (visit_id, prescription_number) if a visit can prescribe the same medication twice at different dosages.


(c) **Is there a true ternary?** Consider "Patient visits Doctor at Clinic on Date". The naive read says this is a ternary — Patient + Doctor + Clinic all participate in Visit.


But: `Doctor works at Clinic` is already a 1:N relationship (each doctor works at one clinic). So once you know the doctor, you know the clinic. The clinic is functionally determined by the doctor. This means the "ternary" decomposes: Visit is really between Patient and Doctor, with the clinic inferrable from the doctor.


If the rule were different — "a doctor may work at multiple clinics, and a specific visit is at a specific one of them" — then Visit is a genuine ternary between Patient, Doctor, Clinic, and cannot be decomposed without losing information.


This is the kind of subtlety ER modeling forces you to confront. "Are these three things genuinely intertwined, or is one derivable from another?" is a question that only gets asked when you model carefully.


The resulting schema (brief):


```
Clinics (id, name, address)
Doctors (id, name, clinic_id REFERENCES Clinics)
Patients (id, name, dob)
Visits (id, patient_id, doctor_id, visit_date)
Medications (id, name, dosage)
Prescriptions (visit_id REFERENCES Visits, medication_id REFERENCES Medications,
               PRIMARY KEY (visit_id, medication_id))
```


**Q3.** Consider your own favorite app (social media, email client, online banking, game, etc.). Spend 10 minutes sketching the entities and relationships you think it must have internally. You don't need to list all attributes — just entity types and relationship cardinalities. Reflect: where do you think the modeling gets hardest for real-world systems?


Hint
Be concrete; a banking app probably has Account, Transaction, Customer. The hard parts are usually time-varying attributes, historical data, and permissions.


**Discussion (partial answer, demonstrating the reflection step):**


Take an email client. Entities: User (account holder), Email (one specific message), Contact (address book entry), Label / Folder, Thread.


Relationships:


- User has Email — 1:N (User owns many emails). Total participation on Email side.
- Email in Thread — M:1 typically (each email belongs to one thread; a thread has many emails).
- Email has Label — M:N (an email can have many labels; a label has many emails). Junction table.
- Contact references Email (by the address field, perhaps as an attribute).


Where it gets hard:


- **Time-varying state.** Is this email read or unread? Archived? Starred? Each of these is per-user state. If the email itself is shared (e.g., mail server stores one copy, two recipients have their own read-status), you need a per-user-per-email state table.
- **Permissions.** Who can see what. Permissions often cut across entities and are a major source of bugs.
- **Versioning / history.** If a user renames a label, do historical emails still show up under the old name? (Usually not — labels are mutable.) But some labels might have history you want to preserve.
- **Denormalization pressure.** Threads often duplicate the "most recent message preview" into the Thread table for fast listing. This is deliberate redundancy, paid back by dramatically faster inbox queries.


The general point: the surface ER model is a 15-minute exercise. The real complexity in production systems is in the cross-cutting concerns (time, permissions, denormalization) that don't fit cleanly into pure ER and usually require explicit design discussion. This is a recurring pattern you'll see again in Chapter 23's capstone review.


### Think Deeper


**Q1.** An ER model expresses structural relationships, but says nothing about how the data will be queried. Should query patterns influence ER modeling? Or should ER be pure structure, with performance considerations applied only at the schema/indexing phase?


**Discussion:** Pure theory says: ER is structure, performance is separate. The argument is clean — if we let performance leak into ER, we confuse two concerns, and the model becomes implementation-coupled.


Pure theory sometimes produces schemas that are painful to operate. Example: a strict ER-derived schema for an e-commerce site might have a `ProductImages` table that stores image URLs, referenced by `Products`. Structurally correct. But every time you list 20 products on a category page, you do 20 extra joins to fetch the primary image. A pragmatic schema collapses the primary image URL into `Products.primary_image_url` as a denormalized convenience column, updated by trigger or by the application when the primary image changes. Impure but vastly faster.


Middle path: **model ER purely, then evaluate the schema under realistic workloads, and denormalize only where the evidence demands it.** This gives you a clean baseline you can justify to a new engineer ("we started here, because this is structurally correct; we deviated here because this query is a known hot path, and the denormalization is maintained by &#x3C;trigger / application code / nightly rebuild>"). The deviation is documented and explicable, not an accident.


The deeper principle: abstractions and performance are in tension, and in good design you pick abstractions first, then pay the performance rent where you have to. Jumping straight to performance-optimized schemas without an abstraction tends to produce systems that no one fully understands.


**Q2.** Codd published the relational model in 1970; Chen published the ER model in 1976. Why do you think we still teach ER modeling as a separate step, rather than teaching relational modeling directly?


**Discussion:** Two reasons, both practical.


First: the relational model is *too low-level* for the initial design conversation. When you're sketching "we have students, courses, and enrollments," you don't want to be arguing about whether enrollments should have a composite primary key or a surrogate id. You want to agree on the *shape* first. ER modeling gives that shape a vocabulary — entities, relationships, cardinalities — that lives above the DDL decisions.


Second: ER modeling produces a diagram, and diagrams are communication artifacts. You can point at an ER diagram in a meeting and say "we're modeling this as a M:N relationship with these two attributes" and everyone in the room understands. The equivalent conversation about relational schemas is "we have tables X, Y, Z, and Z has these two foreign keys" — which requires more context and doesn't communicate cardinalities as cleanly.


The practical consequence: even engineers who have been writing SQL for 20 years still sketch ER diagrams (or some informal equivalent) before DDL on any non-trivial schema. The ER model is a thinking tool that outlasts the "I'll just write the tables" phase of one's career.


**Q3.** In some domains, you can't determine all entities and relationships upfront — new kinds of data arrive over years. What does this mean for ER modeling? Should we ER-model incrementally? Should we use a different approach altogether for open-ended domains?


**Discussion:** This is the central challenge in any long-lived system. Three common strategies:


1. **Iterative ER modeling.** You ER-model what you know today, then revise the model as the domain reveals itself. The schema gets migrated alongside. This is the standard approach — every production schema evolves this way.


2. **Extensible attribute columns (EAV, "entity-attribute-value").** One table holds `(entity_id, attribute_name, value)` rows. Each row is one attribute of one entity, and you can add new attributes by adding new rows, no schema change needed. This trades schema rigidity for queryability (EAV queries are painful to optimize and often lose type safety). Used in medical records, CRM customization, where "every customer has different custom fields" is a business reality.


3. **Document or schema-less storage (Chapter 20).** Store entities as JSON documents; each document has whatever shape it needs. This trades schema rigidity for flexibility even more radically than EAV. Right for genuinely heterogeneous data; wrong for most operational systems where schema gives you integrity.


The right answer depends on *how much* variation is expected and *how often* it will be queried ad-hoc. A schema that changes once a quarter (e-commerce) → iterative ER modeling with migration discipline. A schema where every customer has different attributes (healthcare EHR) → EAV or a hybrid. A schema where the data is genuinely document-shaped (user-generated rich content, variable web crawl data) → document store.


ER modeling is not the wrong approach for open-ended domains — it's just not the *complete* approach. You still need an ER model (for the stable core) plus an extension mechanism (for the variable part). This hybrid is what most mature systems converge to, which Chapter 22 will return to as the polyglot persistence question.


## Chapter Summary


This chapter taught ER modeling — the discipline of designing a schema before writing DDL. We identified **entities** (things with independent existence and attributes), **relationships** (associations between entities, characterized by degree, cardinality, and participation), and the types of **attributes** (simple, composite, multi-valued, derived, key). We walked through the **five ER-to-relational mapping rules** and applied them to forward-engineer Thread A's university registration schema, arriving at essentially the same schema we had already reverse-engineered in Chapter 3.


The key insight: ER modeling separates *shape* from *implementation*. The shape is what you argue about in design meetings — what things exist, how they connect, what's mandatory. The implementation details (surrogate vs natural keys, index choices, denormalization) are one layer down, informed by workload. Conflating the two produces bad schemas because the DDL-level decisions leak into the abstraction.


We also met the "attribute grows into entity" refactor — one of the most common real-world schema evolutions, where something initially modeled as an attribute accumulates enough attributes of its own that it deserves to be a table.


Looking ahead: Chapter 6 asks a sharper question about our resulting schema. Is it *good enough*? Are there lurking dependencies that would cause anomalies? **Normalization theory** (functional dependencies, minimal cover, 3NF, BCNF) gives us a formal answer, and will let us prove — not just argue — that Thread A's Chapter 3 schema is structurally safe.

© Socratopia — socratopia.app← PreviousSQL FundamentalsNext →Functional Dependencies and Normalization•*ER modeling separates shape from implementation — next chapter asks the harder question: is this schema actually good? Functional dependencies give a formal answer. Want to keep going with that?

Download FreeSocratopia · No reading required · No language barrier