# Chapter 2: The Naive Approach — Files, Anomalies, and the Birth of the Relational Model


At the end of Chapter 1 we promised to break a CSV-based database within half an hour. Let's make good on that.


This chapter is a guided tour of failure. We build the university registration system from Chapter 1 as plain CSV files, we use it for a bit, and we watch it corrupt itself in ways that each have a name: **update anomaly**, **deletion anomaly**, **insertion anomaly**. These three anomalies are the reason the relational model (Chapter 3) exists. By the time we finish this chapter, the next chapter's solution will feel inevitable — not as an invention, but as the only sane response to pain we have already felt.


Threading A starts here. We will carry the university registration system forward through 10+ chapters. The specific CSV schema we wreck in this chapter will be rebuilt (cleaner) in Chapter 3, queried in Chapter 4, re-modeled in Chapter 5, normalized in Chapter 6, stored on pages in Chapter 9, indexed in Chapter 10, and made crash-safe in Chapter 17. The point is not that CSVs are bad — the point is that every correction we apply in later chapters maps directly to a pain we discovered in this one.


## 2.1 The Schema We're About to Regret


The registrar's office at a small university needs to track three things: students, courses, and which student is enrolled in which course (with the grade, once assigned). Someone on the staff — let's call her Registrar — says "let's just keep it as a spreadsheet." She produces three files:


**`students.csv`**


```
id,name,email
1001,Alice Wong,alice.wong@uni.edu
1002,Bob Khan,bob.khan@uni.edu
1003,Carlos Silva,carlos.silva@uni.edu
```


**`courses.csv`**


```
id,title,credits,instructor
101,Introduction to Databases,4,Dr. Chen
102,Operating Systems,4,Dr. Park
103,Linear Algebra,3,Dr. Navarro
```


**`enrollments.csv`**


```
student_id,course_id,grade
1001,101,A
1001,102,B+
1002,101,A-
1002,103,B
1003,102,A
```


Notice this is *already* a small improvement over one giant file. Registrar has, by intuition, separated her data into three tables by topic. If she had put everything in a single CSV — one row per enrollment with student name, email, course title, instructor, credits, grade — her first problem would have been finding anything. Splitting by topic is the first move toward the relational model, and Registrar made it for free.


But this structure is not yet safe. Let's watch.


## 2.2 The Update Anomaly


Three weeks into the semester, Dr. Park publishes a paper and changes his preferred name to "Dr. Soo-min Park". Registrar opens `courses.csv` and is about to change row 102... then she notices something terrifying.


Wait, where does Dr. Park's name appear? Let's grep the files.


In Registrar's actual production files — not our tiny sample above — a year later, the enrollments data has accumulated to 80,000 rows. Sensibly, to save the registrar from needing to open two files every time someone asks "what courses is Alice enrolled in?", an earlier staffer "denormalized" the enrollments file. They added convenience columns:


**`enrollments.csv`** (the real production version)


```
student_id,student_name,course_id,course_title,instructor,credits,grade
1001,Alice Wong,101,Introduction to Databases,Dr. Chen,4,A
1001,Alice Wong,102,Operating Systems,Dr. Park,4,B+
1002,Bob Khan,101,Introduction to Databases,Dr. Chen,4,A-
1002,Bob Khan,103,Linear Algebra,Dr. Navarro,3,B
1003,Carlos Silva,102,Operating Systems,Dr. Park,4,A
... 79,995 more rows ...
```


Why did they do this? Because every time anyone ran a report ("who is enrolled in Operating Systems?"), they didn't have to consult multiple files — all the information is in this one file. This is the most natural thing in the world to do when you only have a text editor and no query engine. Chapter 11 will have *a lot* to say about why this instinct exists and why a proper database makes it unnecessary.


Now back to Dr. Park's name change. His name appears in:


- `courses.csv`, once, in row 102.
- `enrollments.csv`, in **every single row** for every course he has ever taught. If Dr. Park has taught 300 students across six semesters, that is 300 rows.


To correctly update Dr. Park's name, Registrar must edit 301 rows. Miss a single one and her database now asserts two contradictory facts: Dr. Park's name is "Park" according to rows 1–200 of his enrollments, and "Soo-min Park" according to rows 201–301. Any report she generates will depend on which file it reads.


> ### Definition: Update Anomaly


An **update anomaly** occurs when a single real-world fact is stored in multiple places and at least one of those places is not updated when the fact changes, producing contradictory data.


In plain language, an update anomaly is "the same fact in many rooms" — change it in one room, forget another, and now the database cannot decide what's true. It is not a mistake by the editor; it is a structural property of how the data is laid out.


The update anomaly grows with *redundancy* — the number of times the same fact is stored. If Dr. Park's name appears once in the entire database, no update anomaly is possible. If it appears 301 times, update becomes a 301-operation transaction, and a lapse anywhere in those 301 operations breaks integrity.


This is the first concrete appearance of the tradeoff theme from Chapter 1. The staffer who denormalized `enrollments.csv` *gained* query convenience (one file contains all the information) at the *cost* of safety against update anomalies. The same tradeoff — normalization versus denormalization — reappears formally in Chapter 6.


## 2.3 The Deletion Anomaly


Semester ends. The Linear Algebra course, 103, is discontinued. Dr. Navarro is the only instructor who ever taught it, and the single enrolled student, Bob Khan, has graduated and been removed from `students.csv`.


Registrar does the natural thing: she deletes the row for course 103 from `enrollments.csv`. And in the "production" denormalized version, that means she deletes Bob Khan's row — which was the only row containing Dr. Navarro's information.


Dr. Navarro, along with the course title "Linear Algebra" and credits "3", has now vanished from the database *even though she is still employed and might teach again next year*. The problem wasn't that we wanted to forget Dr. Navarro — we wanted to forget Bob's enrollment in 103. But because Dr. Navarro's information was co-stored with Bob's enrollment, deleting the enrollment silently deleted the instructor.


> ### Definition: Deletion Anomaly


A **deletion anomaly** occurs when removing one piece of information forces the deletion of other, logically independent information that was only stored in the same row.


In plain language, a deletion anomaly is "forgetting more than you meant to." Because Bob's enrollment row was the only place Dr. Navarro appeared, deleting Bob's enrollment silently deleted the instructor.


The pattern to notice: deletion anomalies arise when one logical fact ("Bob is enrolled in 103") and a different, independent fact ("Dr. Navarro is an instructor") share the same storage row. If those two facts lived in separate rows — or better, separate tables — we could delete one without touching the other.


This is the core insight Chapter 3 will formalize: facts about *different entities* should live in *different tables*. Mixing them, as our denormalized `enrollments.csv` does, is structurally dangerous.


## 2.4 The Insertion Anomaly


Spring semester is about to start. The university hires Dr. Lam to teach a brand-new course, 104, "Database Internals", credits 4. Registrar wants to record this in her spreadsheet.


But where?


- `enrollments.csv` (denormalized) has a row per enrollment. With no students enrolled in the course yet, there is no enrollment to write.
- `courses.csv` exists and could hold the course — but then we've split Dr. Lam across two places (appearing in `courses.csv` but not in `enrollments.csv` until a student signs up). In the single-file version, or in any system that has fused courses with enrollments, there is no way to record "course 104 exists, taught by Dr. Lam" without also inventing a phantom enrollment. Registrar writes:


```
NULL,NULL,104,Database Internals,Dr. Lam,4,NULL
```


Now the database thinks there is an enrollment with no student and no grade. This is ugly but it's worse than ugly: it also breaks every query. "Count the number of enrollments in 104" says 1 when the truth is 0. "Who teaches 104?" returns "Dr. Lam" but via a phantom enrollment row that shouldn't exist.


> ### Definition: Insertion Anomaly


An **insertion anomaly** occurs when a new fact cannot be added to the database without inventing artificial related data — typically `NULL` values or placeholder rows — because the schema forces unrelated facts into the same row.


In plain language, an insertion anomaly is "I cannot tell you about the instructor without telling you about a student" — the schema demands two independent facts to travel together even when you only have one of them.


### Common Misconception


Students sometimes think NULLs are "just a database thing" with no cost beyond a storage bit. Wrong. NULLs interact with query logic in three-valued ways — an expression comparing to NULL is `UNKNOWN`, not `TRUE` or `FALSE`. This means aggregate functions, joins, and `WHERE` clauses can behave counterintuitively when NULLs are present. Chapter 3 will formalize this; for now, notice that the NULL Registrar was forced to invent *above* carries real semantic damage: "the number of students enrolled" and "the number of enrollment rows" now disagree by 1.


The three anomalies — update, deletion, insertion — are not three different kinds of bugs. They are **three symptoms of one disease**: data redundancy driven by schemas that mix unrelated facts into the same rows. Cure the disease (by splitting facts across multiple tables, as we will in Chapter 3) and all three symptoms disappear together.


## 2.5 Referential Integrity Without a DBMS


So far our examples have been purely about mutating data. Now consider a subtler failure.


Registrar, in a hurry, types an enrollment row:


```
1099,Alice Wong,109,Advanced Cryptography,Dr. Boerner,4,
```


There is no student 1099 (Alice is 1001), and there is no course 109. Both are typos. In a relational DBMS, this row would be *rejected at insert time* — the foreign keys from `enrollments.student_id` to `students.id` and from `enrollments.course_id` to `courses.id` would prevent the write.


A CSV file has no such guard. The row enters the file. Tomorrow, when a report pulls "all courses Alice is enrolled in", it finds her in course 109 that does not exist — a **dangling reference**. The report either silently drops her, errors out, or displays "Advanced Cryptography" as a real course even though the system has no other record of it.


> ### Definition: Referential Integrity


**Referential integrity** is the property that every reference in the database points to a row that actually exists. When table T has a foreign key referring to table U, referential integrity means: for every row in T, the referenced row in U is present, not deleted, not typo'd.


In plain language, referential integrity is "no dangling references" — every pointer actually goes somewhere real. A DBMS enforces this automatically through foreign-key constraints (Chapter 3); a file system does not, because it has no language for expressing the constraint in the first place.


Referential integrity is the fourth DBMS promise from Chapter 1 made concrete. A CSV file cannot make this promise because it does not know what a reference is. The DBMS does.


## 2.6 Concurrent Access, File-Style


Two staffers, Xia and Yannick, are processing enrollment edits on a Monday morning. Both open `enrollments.csv` in their favorite editor.


- Xia edits the grade for student 1001 in course 101 from A to A+.
- Yannick, in parallel, adds a new row for student 1050 in course 104.


Both save the file back. Whoever saves second wins. If Yannick saves second, Xia's grade edit is silently erased — because Yannick's editor loaded the file before Xia's save, modified it (adding the new row), and wrote the whole file back. Xia's grade change never made it into the version Yannick was editing, so Yannick's save reverses it.


This is the **lost update** problem, and it is exactly the bank-account scenario we will return to in Chapter 13 as Threading C. The CSV version and the bank-account version are the same structural bug: two readers loaded the *same* data, made independent changes, and wrote back, with the second write silently clobbering the first.


The "solution" at the file level — take an exclusive lock on the whole file during any edit — scales catastrophically. If Xia is editing for five minutes, Yannick is blocked for five minutes. In the university's actual workflow with twelve staffers during enrollment week, this means eleven people are always waiting. Single-writer files cannot scale to multiple users. This is why Chapter 13 onward takes concurrency so seriously.


## 2.7 Crash Recovery, File-Style (It Doesn't Exist)


Registrar is processing the weekly enrollment batch — a legitimate 2,000-row insert into `enrollments.csv`. Halfway through, the server's power supply fails.


What is the state of the file?


Probably: a partially-written final row (`1843,Sarah Lee,10`). Possibly: the file is truncated — the OS had buffered the write and only flushed some of it. Possibly: nothing at all — the OS flushed none of it. Registrar has no way to know without reading every row and checking it parses.


Worse: suppose the 2,000-row batch was supposed to be *atomic* — either all 2,000 rows are present or none are. There is no way to express that guarantee over a file. If the crash hit after row 1,500, Registrar has to figure out, by hand, which 1,500 actually landed, reverse them, and redo the batch. Without careful manual accounting, she will end up with duplicates or gaps.


A DBMS turns this from "manual forensics" into a single API call (`BEGIN TRANSACTION`, then 2,000 inserts, then `COMMIT` — or on crash, automatic rollback). Chapter 17 will show how this is actually implemented with a Write-Ahead Log. The key takeaway here: **atomicity is a structural property the storage layer must support.** A bare CSV file cannot. Even a CSV file plus the OS's sync calls cannot, because there is no language for grouping many writes into one all-or-nothing unit.


## 2.8 Why a Query Language Matters


Let's return to one of our original questions from Chapter 1: "The average grade of all students enrolled in courses taught by Dr. Chen."


In a proper relational database, this is one sentence:


```
SELECT AVG(e.grade)
FROM enrollments e
JOIN courses c ON e.course_id = c.id
WHERE c.instructor = 'Dr. Chen';
```


In a CSV world, this is:


1. Write a script (Python, awk, spreadsheet) that reads `courses.csv` and filters to Dr. Chen's courses.
2. Take the resulting `course_id`s and filter `enrollments.csv` to only those.
3. Average the grades — but grades are letter grades; first convert to a numeric scale, which requires another table (`grade_points.csv`? that doesn't exist yet).
4. Return the number.


Each of those steps is doable but requires *imperative code* that describes *how* to compute the answer. Every new question demands a new script.


The relational model plus SQL is **declarative**: you describe *what* answer you want, and the engine decides *how*. This is the single biggest win of switching from files to a database. It is what makes a DBMS feel like a programming language for data, not a storage system.


### Common Misconception


Some engineers (especially those who learned SQL after deep experience with imperative code) think declarative querying is "just convenience" — "I could write the same thing in Python, it would just be longer." This underestimates the win. The optimizer (Chapter 12) uses the *freedom* of declarativity to pick a plan that is sometimes 1000× faster than the most obvious Python. You could *in principle* write the same plan in Python, but you would have to re-derive it for every query, for every change in data size, for every new index. Declarativity is not a quality-of-life improvement; it is the interface that lets the engine do the optimization work that humans cannot do at scale.


## 2.9 The Relational Shape of the Problem


Look back at Registrar's three original files at the start of this chapter:


- `students.csv` — facts about *students*.
- `courses.csv` — facts about *courses*.
- `enrollments.csv` — facts about the *relationship between a student and a course*.


This decomposition was the right instinct. The anomalies we explored in this chapter arose when a later well-meaning staffer *added redundancy* to `enrollments.csv` — duplicating the student's name, the course's title, and the instructor's name into the enrollment rows. Undo that denormalization, and:


- **Update anomaly disappears.** Dr. Park's name lives in `courses.csv` and nowhere else. One edit to one row.
- **Deletion anomaly disappears.** Dr. Navarro lives in `courses.csv`; Bob's enrollment lives in `enrollments.csv`. Deleting Bob's enrollment doesn't touch the courses file.
- **Insertion anomaly disappears.** Course 104 with Dr. Lam is inserted into `courses.csv` without any enrollment row needed.


What Registrar has just derived, by negative example, is the **relational principle**: store each kind of fact in its own table, and link tables by references (foreign keys) rather than by repeating data.


Three things are still missing before this is a real database:


1. **A way to enforce referential integrity** — the CSVs can still contain `student_id = 1099` for a nonexistent student. Chapter 3 introduces foreign-key constraints.
2. **A query language** over the normalized tables — otherwise every report is a fresh Python script. Chapter 4 introduces SQL.
3. **Concurrency control and crash recovery** — because even perfectly normalized CSVs still suffer the multi-writer and crash-mid-write problems. Chapters 13–17 tackle these.


But the *shape* of the solution — "split your data into tables, each representing one kind of thing, and link them by references" — is now visible. That shape is called the relational model, and it is the subject of Chapter 3.


## Tradeoffs Summary


- **Denormalized CSVs trade update safety for read locality.** Keeping a student's name and instructor's name inside every enrollment row makes a single-file report trivial but guarantees update, deletion, and insertion anomalies the moment the data changes.
- **File-level locking trades concurrency for simplicity.** You can prevent lost writes on `books.csv` by locking the whole file, but then no one else can read it either — the only safe multi-writer file system is a single-writer file system.
- **Whole-file rewrites trade crash safety for implementation effort.** Writing a temp file and renaming is easy and almost atomic, but mid-write crashes still leave you torn between the old and new version with no bounded recovery story. A DBMS spends Chapter 17's machinery specifically to avoid this.
- **Putting integrity in application code trades enforcement guarantees for flexibility.** Every caller must remember every rule; one forgotten check leaves an orphan row. A DBMS moves the rules into the schema so that no caller can bypass them.
- **Ad-hoc Python scripts trade a query language for raw control.** You can compute anything, but every new question is a new program. SQL gives up some imperative power in exchange for a declarative interface the engine can optimize.
- **The relational decomposition trades query-side join cost for write-side anomaly immunity.** Splitting facts into separate tables means reports need joins; it also means one edit touches one row, not hundreds. For anything that gets updated, this trade almost always pays.


## 2.10 Exercises


### Concept Check


**Q1.** In one sentence each, define the update anomaly, deletion anomaly, and insertion anomaly. Your definitions should make clear what is common to all three.


Hint
Try to identify the single structural cause underlying all three.


**Answer:**


- **Update anomaly:** when the same fact is stored in many rows, changing the fact in one row while missing others produces contradictory data.
- **Deletion anomaly:** when deleting one fact (an enrollment) unintentionally erases another logically independent fact (the instructor) because they were co-stored in the same row.
- **Insertion anomaly:** when a new fact cannot be recorded without inventing NULLs or phantom related rows because the schema forces unrelated facts to live together.


Common cause: *redundancy driven by schemas that mix unrelated facts into the same row.* All three anomalies are symptoms of the same underlying disease; removing redundancy cures all three at once.


**Q2.** Which of the following does a CSV-based "database" *not* provide on its own? Mark each as provided / not provided and give a one-line reason.


(a) Schema-level type checking (e.g., "`credits` must be an integer").
(b) Prevention of duplicate primary keys.
(c) Atomic multi-row updates.
(d) Human readability.
(e) Referential integrity (foreign-key enforcement).
(f) Cross-platform portability.


**Answer:**
(a) **Not provided.** A CSV is text. Storing "not a number" in the `credits` column produces no error until something tries to interpret it.
(b) **Not provided.** Nothing enforces uniqueness of the `id` column — you can have two students with `id = 1001` and the file system is happy.
(c) **Not provided.** No notion of transactions; any multi-row operation is a sequence of independent writes that can be interrupted.
(d) **Provided.** CSVs are plain text, open in any editor.
(e) **Not provided.** No foreign-key concept; `enrollments.csv` can reference nonexistent students and no one will notice.
(f) **Provided.** CSV is about as portable a data format as exists.


CSVs trade almost all correctness guarantees for maximum simplicity and portability. That trade is occasionally the right one — for static data exports, archival, human-editable config — but not for operational data.


**Q3.** Registrar keeps one instructor-email field on each course row in `courses.csv`. One instructor teaches three courses. The instructor changes her email address. How many rows must be updated? What kind of anomaly is this, and what would fix it structurally?


**Answer:** Three rows must be updated, one per course the instructor teaches. This is an **update anomaly**: the same fact (the instructor's email) is stored redundantly across multiple rows. The structural fix is to introduce a fourth table, `instructors(id, name, email)`, and change `courses.csv` to reference `instructor_id` instead of embedding the instructor's name and email. Now the email lives in exactly one row, and editing it is a one-row change. (Chapter 3 introduces foreign keys for this; Chapter 6 proves formally why this arrangement eliminates the anomaly.)


**Q4.** A colleague argues: "We can avoid update anomalies in a CSV just by being careful — whenever we change a fact, we'll grep the whole file and fix every occurrence." Why is this argument weak?


**Answer:** Three problems.


1. It doesn't scale. One careful person can handle a file of 100 rows; the same person cannot reliably handle 80,000 rows, especially under time pressure. Humans are not atomic transactions.
2. It doesn't handle concurrency. If two people are running "careful grep-and-fix" in parallel, their edits can interleave and lose changes (Section 2.6).
3. Most importantly, it moves the correctness property from the system to a human policy. "Being careful" is a policy, not a guarantee. The whole point of a DBMS is to convert policies (things we hope humans will do) into structural guarantees (things the system prevents from going wrong). A properly normalized schema makes update anomalies *structurally impossible*, which is a different species of guarantee from "we promise to be careful".


### Application Problems


**Q1.** Registrar has a fourth file, `instructor_offices.csv`:


```
instructor_name,office,phone
Dr. Chen,Building A-214,x4421
Dr. Park,Building B-105,x4587
Dr. Navarro,Building A-310,x4309
```


She is considering whether to merge this data back into `courses.csv` (one row per course, with office and phone duplicated for each course the same instructor teaches) "for convenience". Describe two realistic anomalies that would appear within one month if she does so, and describe what a relational DBMS would do differently.


Hint
Think about what changes from month to month: offices, phone extensions, new courses, cancelled courses.


**Answer:**
**Anomaly 1 (update).** Dr. Park moves from Building B-105 to Building B-220. His phone extension also changes. In the merged version, his office and phone are duplicated across every course he teaches (say 5 courses) — now we must update 5 rows. Miss even one, and the database says Dr. Park is in two offices simultaneously.


**Anomaly 2 (deletion).** Dr. Navarro's only course this semester is Linear Algebra, 103, which is cancelled for lack of enrollment. Registrar deletes row 103 from `courses.csv`. Because Dr. Navarro's office and phone were only co-stored with that row, they vanish — even though Dr. Navarro is still a faculty member who will likely teach next semester. Dr. Navarro's office now exists only as institutional memory, not in the database.


**What a relational DBMS would do differently.** Keep the schema normalized: `instructors(name, office, phone)` as one table, `courses(id, title, credits, instructor_name)` with a foreign key referencing `instructors`. Dr. Park's office moves: one row changes. Dr. Navarro's course is cancelled: the instructors table is untouched; only the courses row is removed. In both cases, one edit, one row, no redundancy to manage. And the foreign key constraint prevents a typo from creating a dangling reference.


**Q2.** Consider this single row from a hypothetical denormalized `orders.csv` for an e-commerce site:


```
order_id, customer_name, customer_email, item_id, item_name, item_price, quantity, ship_to_address, order_date
2213, Sofia Ruiz, sofia.r@example.com, 7741, USB-C Cable, 14.99, 2, 18 Elm St, 2026-03-15
```


Identify at least five redundancies. For each, describe the anomaly it exposes and give a one-line example of the anomaly triggering.


Hint
Every time the same fact appears in more than one row of the real data, it's a redundancy.


**Answer:**


1. **`customer_name`** — appears in every order Sofia places. *Update:* Sofia changes her last name; five orders must be updated. *Deletion:* Sofia's last order is cancelled; her customer record vanishes.
2. **`customer_email`** — same redundancy pattern. *Update:* email change requires touching every historical order row.
3. **`item_name`** — appears in every order containing that item. *Update:* item is renamed from "USB-C Cable" to "USB-C Cable 1m"; hundreds of historical orders must be touched.
4. **`item_price`** — appears redundantly in every order. *Deletion:* if the item is discontinued and all its orders are cancelled, the historical price is gone; we cannot compute "what was the average USB-C Cable price in 2025?"
5. **`ship_to_address`** — likely redundant across a customer's orders. *Update:* customer moves; which orders' addresses do we update? (Hint: probably *not* historical ones — the shipping address at the time of the order is a historical fact — which itself suggests item_price and ship_to_address are correctly placed here *for historical orders*. The real schema should separate "the customer's current address" from "the shipping address snapshot at order time", a distinction the denormalized file cannot make.)


**Cross-chapter connection:** this exercise is a preview of Chapter 6 (normalization) and Chapter 23 (the capstone design review). It also raises a subtle point — some "redundancies" are actually desired snapshots of historical fact, which is why normalizing an e-commerce schema requires real judgment, not a mechanical rule.


**Q3.** Write a single Python script that, given the `students.csv` and `enrollments.csv` from the start of the chapter, produces a report "Number of courses each student is enrolled in, sorted descending". Then write the equivalent SQL. Compare the two and discuss: (a) which is easier to write, (b) which is easier to modify if the question changes ("also exclude students with 0 enrollments"), and (c) which is easier for the engine to optimize.


Hint
Count rows per student_id in enrollments.csv, join with students.csv on id, sort by count descending.


**Answer:**


Python (one reasonable version):


```
import csv
from collections import Counter

with open('enrollments.csv') as f:
    counts = Counter(row['student_id'] for row in csv.DictReader(f))

with open('students.csv') as f:
    students = {row['id']: row['name'] for row in csv.DictReader(f)}

report = sorted(
    ((students[sid], cnt) for sid, cnt in counts.items()),
    key=lambda x: -x[1]
)

for name, cnt in report:
    print(f"{name}: {cnt}")
```


SQL (the same question):


```
SELECT s.name, COUNT(*) AS course_count
FROM students s
JOIN enrollments e ON s.id = e.student_id
GROUP BY s.name
ORDER BY course_count DESC;
```


(a) **Easier to write:** SQL, clearly. The Python code must explicitly express *how* to compute the aggregation (count, join, sort). The SQL expresses *what* we want.


(b) **Easier to modify:** SQL. To exclude students with zero enrollments, the SQL `JOIN` already does that (it's an inner join). To *include* them, change to `LEFT JOIN` and the rest is unchanged. In Python, handling zero-enrollment students requires restructuring the code — iterating over `students` rather than `counts`, using `counts.get(sid, 0)`, etc. Every modification of the question requires re-writing the procedure.


(c) **Easier to optimize:** SQL, by a huge margin. A DBMS with an index on `enrollments.student_id` will use that index to make the count fast, while a secondary index and pre-sorted statistics might let it skip the sort entirely. The Python version has no such knowledge and reads every row of both files linearly. As data grows from 3 students to 3 million, the SQL version stays fast and the Python version gets slower linearly. This is the optimization freedom declarative queries give us, and it is the topic of Chapter 12.


### Think Deeper


**Q1.** We said "every concept is a tradeoff." The denormalization in Section 2.2 — where the staffer embedded student and course info into `enrollments.csv` — is a tradeoff too: query convenience against update safety. Can you think of a realistic case where denormalization is *correct*? What would need to be true about the workload?


**Discussion:** Yes, several. The most common cases where deliberate denormalization wins:


1. **Read-heavy, write-rare workloads.** An analytics table that is rebuilt nightly and queried thousands of times during the day. Updates don't happen during business hours; they happen during the nightly rebuild when no one is reading. Update anomalies cannot occur in this workflow because the table is never updated in place — it's rewritten whole. This is the core logic behind star schemas and data warehouses (Chapter 19).


2. **Historical snapshots.** An `orders` table that records "what was the product's price *at the time of the order*?" — this is denormalized (the price is duplicated from the `products` table), but intentionally, because the historical price is an independent fact that must survive even if the current price changes. Denormalizing here doesn't *cause* an update anomaly; the field simply is not meant to track the products table.


3. **Extreme read-latency requirements.** A page that must render in 50ms over a globally distributed database might denormalize to avoid any joins. Cassandra users (Chapter 21) routinely denormalize for this reason.


The pattern: denormalization is correct when either (a) the fact is historical and should *not* track a source row, or (b) the write path is controlled enough that update anomalies cannot happen. In most OLTP workloads, neither is true, and normalization wins. This is a Chapter 6 topic that you're previewing here.


**Q2.** This chapter framed CSV files as obviously inferior. But CSVs remain very common in 2026 — for data interchange between systems, for exports, for ML training datasets. Why do CSVs persist despite their weaknesses? What does this tell you about when "the best tool" and "the right tool" diverge?


**Discussion:** CSVs persist because their tradeoffs, in specific contexts, are *correct*:


- **Interchange.** A CSV parses with 20 lines of code in any language. Every database, every spreadsheet, every analytics tool reads them. Portability is maximal. Where the workload is "move data from system A to system B", CSV's lack of concurrency control and crash recovery simply does not matter — we are not doing concurrent writes during interchange.
- **Human editability.** A data scientist wants to hand-correct three rows in a dataset. Opening a PostgreSQL database requires installation, credentials, SQL; opening a CSV in a text editor requires nothing.
- **Simplicity at the small scale.** For a static dataset of 500 rows that changes once a month and has one human editor, the full machinery of a DBMS is overkill.


The deeper lesson: **"best" is always relative to a workload.** A DBMS is unambiguously better than a CSV for operational data — data that is concurrently modified, must survive crashes, and is queried in varied ways. For interchange, archival, and one-editor-small-scale, the CSV's tradeoff profile can be superior: simpler, more portable, no infrastructure dependency, infinitely compatible.


This reflects a principle we will return to throughout the book, especially in Chapter 22 (choosing the right database): *the right tool depends on the workload you actually have, not the workload you imagine.* Many startups over-engineer their initial data architecture because they assume "we'll scale to billions of rows" when the realistic 12-month workload is "50,000 rows, two writers." For that workload, SQLite or even a CSV-plus-backups can be the correct answer.


**Q3.** The three anomalies (update, deletion, insertion) all arise from *redundancy*. Can we conclude "therefore databases should have no redundancy"? Where in this book might you expect to meet deliberate redundancy, and why?


**Discussion:** No, we cannot. Redundancy is a tool, and like all tools, it is right for some jobs and wrong for others. You will meet deliberate redundancy in this book in at least three places:


1. **Indexes (Chapter 10).** An index is, strictly speaking, redundant storage — the same data, organized differently, so that certain queries are fast. The cost is write amplification: every insert updates both the table and all its indexes. The gain is read speed. This is an intentional space-and-write-cost versus read-speed tradeoff.


2. **Replication (Chapter 18).** A replicated database stores the same row on multiple machines. That is pure redundancy. The cost is coordination complexity and the CAP-theorem tradeoffs. The gain is availability and read throughput.


3. **Materialized views and caches (Chapters 8, 20).** Pre-computed query results, stored redundantly, refreshed periodically. Cost: staleness and refresh complexity. Gain: sub-second query response.


The lesson: redundancy is not bad; *uncontrolled* redundancy is bad. The anomalies of this chapter arose not because of redundancy itself but because the redundancy was *unmanaged* — no mechanism existed to keep duplicated facts in sync. A DBMS's indexes, replicas, and materialized views are all redundant *by design* and come with explicit machinery (index maintenance, replication protocols, view refresh) to keep the redundancy consistent. "Controlled redundancy with machine-enforced consistency" is a recurring motif of this book, starting formally in Chapter 10.


## Chapter Summary


This chapter walked through the death of the file-system database. We built the university registration system (Thread A's first appearance) as three CSV files and watched every one of the four DBMS promises from Chapter 1 break within normal use: **update anomalies** (Dr. Park's name), **deletion anomalies** (Dr. Navarro vanishing with the cancelled course), **insertion anomalies** (Dr. Lam's new course without students), **dangling references** (the mis-typed student/course IDs), **lost updates** from concurrent editing, and **no atomicity** on crash.


The three anomalies are not three different problems; they are three symptoms of one disease — **uncontrolled redundancy from schemas that mix unrelated facts into the same rows**. Cure the disease and all three symptoms disappear together. That cure is the **relational model** of Chapter 3.


We also introduced the **query language argument**: declarative queries (SQL) are not merely convenient; they are the interface that lets the engine apply optimization knowledge humans cannot match at scale. This foreshadows Chapter 12.


Key ideas that recur later:


- The update / deletion / insertion anomaly framework returns in Chapter 6, where we prove formally (via functional dependencies and normal forms) when anomalies are structurally impossible.
- The lost-update concurrent-editing problem returns in Chapter 13 as the bank-account scenario and drives Chapters 14–16.
- The crash-mid-write problem returns in Chapter 17 with the ARIES recovery algorithm.
- The observation that "controlled redundancy" is fine — indexes, replicas, materialized views — returns in Chapters 10, 18, and 20.


Next chapter: we fix all of this with the relational model. Rows become tuples, tables become relations, references become foreign keys, and the three anomalies become structurally preventable. Chapter 3 is the formal introduction to the idea this chapter proved by negative example.

© Socratopia — socratopia.app← PreviousWhy Databases?Next →The Relational Model•*Three anomalies, one shared disease: uncontrolled redundancy. The relational model cure that's coming next chapter fixes all three together. Want to see just how clean and inevitable that fix turns out to be?

Download FreeSocratopia · No reading required · No language barrier