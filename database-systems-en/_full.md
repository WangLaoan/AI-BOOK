Most introductions to database systems teach you how to use a database. This one teaches you how to reason about one.


The difference matters. If you have ever written an ORM query that worked beautifully on 10,000 rows and fell over on 10,000,000; if you have ever read about "eventual consistency" and nodded, but could not confidently say what it actually gives up; if you have ever heard "just add an index" and wondered which one, on which columns, in what order — this book is for you. It is a book about the *why*. Every chapter is organized around the tradeoffs a database designer has to make, and why those tradeoffs exist at all.


**The central conviction of the book:** every database feature is a tradeoff. Normalization trades query cost for update simplicity. Indexes trade write throughput for read speed. Strict isolation trades concurrency for correctness. MVCC trades memory for lock-free reads. Replication trades consistency for availability. Columnar storage trades point-lookup latency for scan bandwidth. LSM trees trade read amplification for sequential writes. No engine is strictly better than another — each occupies a point on some tradeoff curve, and the job of a database engineer is to know which point fits which workload.


**What you will find in this book:**


The twenty-three chapters progress through a deliberate arc.


The opening chapters (1-2) establish the problem: what happens to information when we try to manage it with ad-hoc files and application logic? You will see, concretely, how a small university registration system fails at 100 students and breaks at 10,000.


The relational core (Chapters 3-8) builds the foundation: relations, SQL (both fundamental and advanced), ER modeling, normalization, and the relational algebra that underlies every query planner.


The engine chapters (9-12) take you inside: storage layouts, buffer pools, B+ tree indexes, query processing algorithms (nested-loop, sort-merge, hash joins), and the cost-based query optimizer that chooses between them.


The concurrency chapters (13-17) are where most engineers' mental models are weakest and where real systems fail most subtly. We build up transactions, ACID, isolation levels, two-phase locking, multi-version concurrency control, and crash recovery through ARIES — always starting from a concrete failure and showing what the mechanism prevents.


The scale chapters (18-23) extend to distributed systems (CAP and replication), columnar stores for analytics (OLAP), document and key-value stores, wide-column stores and LSM trees, polyglot persistence, and a capstone design review that uses every concept the book has built.


**Three storylines run throughout:**


- **Thread A — The University Registration System.** A small database of students, courses, and enrollments that grows in complexity across the book. The same domain is re-examined through each new lens: CSV files in Chapter 2, normalized tables in Chapter 6, indexed for performance in Chapter 10, transacted in Chapter 13, recovered after crash in Chapter 17, scaled to millions of learners in Chapter 23.
- **Thread B — The Join That Didn't Come Back.** A single 20-minute query that we return to again and again — through relational algebra, indexing, join algorithms, cost-based optimization, and columnar storage — watching it shrink from 20 minutes to 2 seconds to 100 milliseconds as we apply each new idea.
- **Thread C — Two Users, One Account.** A bank account and two concurrent withdrawals. This tiny scenario threads through every concurrency control chapter, revealing lost updates, dirty reads, write skew, lock conflicts, snapshot isolation, and partition-tolerance tradeoffs — all on the same 1000 USD balance.


**How to use this book:**


Each chapter contains:


- **Definitions** boxes that give the precise technical statement of each new concept.
- **Common Misconception** boxes that call out the places where intuition betrays engineers most often.
- **SQL examples throughout** — not confined to the SQL chapters. Indexing shows `EXPLAIN ANALYZE`. Transactions show `BEGIN/COMMIT`. MVCC shows version chains. Storage chapters show how a `SELECT` becomes page reads.
- **Tradeoffs Summary** at the end of every chapter — the point of the book condensed to 4–7 bullets.
- **Exercises in three tiers**: *Concept Check* questions that verify you absorbed the definitions; *Application Problems* that ask you to apply concepts to realistic situations; *Think Deeper* problems that reach across chapters and do not have a single clean answer.
- **Hint blocks** on the harder exercises — Socratic nudges, not answers.


**A note on exercise answers.** Chapters 1–7 include inline worked answers for every exercise, because the foundational material (relations, SQL, ER, normalization) rewards immediate verification. From Chapter 8 onward, exercises are posed without inline answers — the material has more defensible approaches, and working through problems Socratically (with the Socratopia AI companion, a study partner, or a workshop group) is where the learning actually happens. The AI companion has access to reference solutions and can guide you toward them step by step rather than hand them over. Resist the urge to look up "the answer"; the path *is* the point.


Mathematical notation uses `\(…\)` for inline math and `\[…\]` for display math, compatible with standard LaTeX renderers.


**A note on real systems:**


The book refers constantly to real database engines — PostgreSQL (MVCC, extensibility), MySQL/InnoDB (clustered B+ trees, next-key locking), SQLite (embedded simplicity), Redis (in-memory data structures), Cassandra (wide-column + LSM), DuckDB (embedded columnar), MongoDB (documents), ClickHouse and Snowflake (columnar OLAP), Spanner and CockroachDB (distributed SQL). The goal is not vendor expertise but *system literacy*: when you finish this book, you should be able to open the documentation for any production database, recognize the design decisions, and predict the tradeoffs they imply.


**Prerequisites:**


You need basic programming ability and familiarity with data structures at the level of a typical undergraduate data structures course (arrays, trees, hash tables, Big-O). SQL knowledge helps but is not required — Chapter 4 teaches it from scratch. No prior database experience is assumed; no operating systems course is assumed.


**Why this book exists:**


Database systems are not a mystery. Every mechanism in a modern DBMS was designed by engineers solving a specific problem, and the design decisions are almost always the right ones for the tradeoffs they targeted. But the reasoning is rarely explained in the places most engineers first encounter databases (tutorials, ORMs, "pick this database" blog posts). By the end of this book, you should see the whole landscape — row stores and column stores, B+ trees and LSM trees, 2PL and MVCC, synchronous and asynchronous replication — as a single coherent map of tradeoffs, not a bag of unrelated tools.

© Socratopia — socratopia.appNext →Why Databases?•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 1: Why Databases?


Open a text editor. Type out a list of fifty books you have read: title, author, year, your rating. Save it as `books.csv`. Congratulations — you have just built a database.


Or have you?


Now imagine three things happen this afternoon. First, your friend asks to look at the list *while you are editing it*. Second, your laptop's battery dies mid-save. Third, you realize three of the authors appear under different spellings ("J.R.R. Tolkien", "JRR Tolkien", "Tolkien, J.R.R.") and you want a count of unique authors. How well does `books.csv` hold up?


This chapter is a tour of what breaks, why it breaks, and what the rest of this book will teach you to build instead. We will not write any SQL yet — we will diagnose the patient before we prescribe.


## 1.1 The Problem a Database Actually Solves


A database is not a place to *store* data. Plenty of things can store data: disks, files, memory, envelopes. A database is a system that lets you **query**, **modify**, and **protect** data *reliably* even when:


1. The data is too large to fit in memory.
2. Multiple users or programs are accessing it at the same time.
3. The machine or program might crash at any moment.
4. The data has internal structure that must not be violated (every `enrollment` must refer to a real `student` and a real `course`).


If you are not in any of those four situations, you do not need a database. A config file, a CSV, or a Python pickle is fine. Databases exist because all four situations are the norm, not the exception, in real software.


Let's make this concrete with an example we will return to in every single chapter of this book.


### Our Running Example: The University Registration System


A small university wants to track students, courses, and enrollments. The data looks innocent:


| Students | Courses | Enrollments |
|---|---|---|
| id, name, email | id, title, credits | student_id, course_id, grade |


The university has 10,000 students, 500 courses, and each student takes roughly 8 courses per year. That's 80,000 rows of enrollment data. Every semester the data changes: new students enroll, grades are assigned, courses are added. Multiple staff work on this data simultaneously. If the machine crashes during registration, the university cannot afford to lose enrollment records.


This is our "Thread A" scenario. We will return to it throughout the book — first as CSV files that break, then as clean relational tables with SQL, then as a data model, and eventually as a live system with indexes, concurrent users, and crash recovery. By the end of the book, the same innocuous three-table schema will have taught you most of modern data management.


> ### Definition: Database


A **database** is an organized, persistent collection of related data, together with the software — called the **Database Management System (DBMS)** — that lets applications query and modify that data correctly in the presence of concurrency, crashes, and structural constraints.


In plain language, this means: a database is data *plus* the software that guarantees the data stays sensible even under pressure. When people say "use a database", they rarely mean the raw data. They mean the DBMS — the layer of correctness-preserving machinery sitting between applications and bytes on disk.


## 1.2 The Storage Hierarchy (and Why It Dictates Everything)


We cannot talk sensibly about why databases are designed the way they are without understanding *where data lives*. Every single design decision we will see in this book — why B-trees are shaped that way, why query plans count I/Os instead of CPU cycles, why recovery algorithms are written the way they are — descends from a physical reality: **storage is a hierarchy**, and each level is dramatically slower and larger than the one above.


Here are the approximate characteristics of the modern storage hierarchy on a typical server in 2026. The exact numbers change every year; the *ratios* don't.


| Level | Typical size | Access time | Relative cost | Volatile? |
|---|---|---|---|---|
| CPU registers | &#x3C; 1 KB | ~0.3 ns | ∞ / byte | Yes |
| L1 cache | ~64 KB | ~1 ns | Very high | Yes |
| L2 cache | ~1 MB | ~3 ns | High | Yes |
| L3 cache | ~32 MB | ~10 ns | High | Yes |
| DRAM (RAM) | ~64–512 GB | ~100 ns | Moderate | Yes |
| SSD (NVMe) | ~1–4 TB | ~10–100 µs | Low | No |
| HDD (spinning) | ~4–20 TB | ~5–15 ms | Very low | No |
| Tape / cold | Unlimited | seconds+ | Lowest | No |


Focus on two ratios. Register-to-DRAM is about 300×. DRAM-to-SSD is about 1000×. DRAM-to-HDD is about 100,000×. A CPU can execute on the order of **30 million** register operations in the time an HDD returns a single page (§1.6 Q2 works out the arithmetic: 10 ms ÷ 0.3 ns ≈ 3.3 × 10⁷). On SSD the ratio is smaller but still six orders of magnitude — roughly 100,000–200,000 CPU ops per page read.


This tells us three things that shape every chapter ahead:


1. **Databases are bigger than memory.** Most useful databases do not fit in DRAM. We must assume data lives on SSD or HDD and be brought into memory in chunks. Those chunks are called **pages** — a concept we will use from Chapter 9 onward.


2. **I/O is the cost that matters.** When we analyze query costs, we count I/Os, not CPU instructions. The ratios above are why. A join algorithm that takes 100 million CPU operations but 1 page read wins easily against one that takes 1 million CPU operations but 100 page reads.


3. **Volatility is a life-or-death distinction.** Everything above SSD in the table is **volatile** — the data vanishes on power loss. Anything the database promises to "remember" (the D in ACID) must reach non-volatile storage before the promise is kept. This is why crash recovery is one of the four core DBMS responsibilities.


### Common Misconception


New engineers often think "SSDs are fast, so disk-vs-memory doesn't matter much anymore." This is wrong in two ways. First, the DRAM-to-SSD gap is still ~1000×, which is enormous — slow enough that a query that touches SSD 1000 extra times will feel visibly slow to a human user. Second, SSDs have *different* performance characteristics (random reads are fast, random writes wear out cells, sequential writes are much faster than random writes), which is why write-optimized engines like LSM trees optimize specifically for sequential writes. Getting "disk doesn't matter anymore" wrong leads directly to queries that run 100× slower than necessary.


## 1.3 What a File System Cannot Do (A Preview of the Pain)


Let's return to our CSV files. We said "congratulations, you built a database" and then hinted that three things would go wrong this afternoon. Let's enumerate them precisely — not to solve them yet (that is Chapter 2's job), but to name the four problems a DBMS must solve.


**Problem 1: Query language.** Suppose you want "the average rating of all books I read in 2022 with more than 300 pages." In a CSV, you write a Python script, or you read the file line by line in your head. The expressivity of the question is bounded by your patience. A database lets you write `SELECT AVG(rating) FROM books WHERE year = 2022 AND pages > 300`, and the DBMS figures out how to execute it efficiently.


**Problem 2: Concurrent access.** Two processes open `books.csv` at the same time. Process A is appending a new book. Process B is editing an old entry. They both write back — and one of them silently clobbers the other's changes. In a file system, the only way to prevent this is to lock the entire file, which stops anyone else from reading it. A database lets a thousand concurrent users read and modify different rows without stepping on each other's work.


**Problem 3: Crash recovery.** Your laptop dies while saving the file. With 50 books, maybe you lose a few. With 80,000 enrollment records mid-semester, you have a crisis. A database guarantees that either a transaction's changes are fully present after the crash or fully absent — never half-applied.


**Problem 4: Data integrity.** The `enrollments.csv` says student 4218 is in course 907. But there is no student 4218 — it was a typo. There is no course 907 — it was deleted last year. A file system cannot enforce referential integrity because it does not know what a reference is. A DBMS does.


> ### Definition: The Four Promises of a DBMS


A DBMS exists to make four promises that a file system cannot:


1. **Query language** — a declarative way to ask questions about structured data, with the engine figuring out *how* to answer efficiently.
2. **Concurrency control** — correct results even when many users read and write at once.
3. **Crash recovery** — committed data survives; uncommitted data disappears cleanly.
4. **Integrity enforcement** — structural rules (keys, references, types) are machine-enforced, not human-hoped-for.


In plain language: a database is the software that keeps data sane under the four most common things that corrupt data — bad queries, concurrent users, crashes, and typos.


This framing is the skeleton of the entire book. Every chapter addresses some part of some promise:


- Query language: Chapters 3, 4, 5, 6, 7, 8, 11, 12.
- Concurrency: Chapters 13, 14, 15, 16.
- Recovery: Chapters 9, 17.
- Integrity: Chapters 3, 5, 6.


And we revisit all four under distributed systems (Chapter 18), column stores (Chapter 19), and NoSQL (Chapters 20, 21, 22).


## 1.4 Anatomy of a DBMS: From SQL to Bits and Back


Let's open up the black box. Here is what happens, at a conceptual level, when you type a SQL query and press enter in `psql` or a similar client.


1. **Parser.** The text of your SQL is turned into an abstract syntax tree (AST). Syntax errors get caught here.
2. **Rewriter.** The AST is transformed — views are expanded, subqueries are sometimes unnested, some obviously equivalent rewrites are applied.
3. **Optimizer.** The rewritten query is converted into a **query plan**. This is the "how" — which operators (scan, join, sort, aggregate) to run and in what order. The optimizer chooses the plan with the lowest estimated cost (Chapter 12).
4. **Executor.** The plan is run. It calls into the lower levels of the engine to fetch data.
5. **Buffer pool.** The executor needs data from disk? The buffer pool is consulted first — if the page is already in memory, return it directly; otherwise, issue an I/O to load it. When memory runs out, the buffer pool evicts pages using a replacement policy (Chapter 9).
6. **Storage manager.** Pages are read from and written to disk (or SSD). Writes go through the **log** first (the WAL) so that recovery is possible (Chapter 17).
7. **Transaction manager.** Running underneath all of this, the transaction manager decides when to grant locks (Chapter 15) or issue snapshot visibility decisions (Chapter 16), and when a transaction is allowed to commit.


That is most of a DBMS. Not all — we are skipping authentication, the network layer, the client protocol, the system catalogs, vacuuming, replication. But if you understand those seven layers, you understand 80% of what makes PostgreSQL PostgreSQL.


### Real Systems at a Glance


Four systems will appear throughout this book. Meet them briefly:


- **PostgreSQL** — a full-featured relational DBMS with MVCC (Chapter 16), extensibility, and strong SQL compliance. Our primary example for the relational world.
- **MySQL (InnoDB engine)** — a full-featured relational DBMS with clustered B-tree indexes keyed by the primary key (Chapter 10) and a different isolation-level implementation (Chapter 14) from PostgreSQL. Our primary example for "same goal, different design choices".
- **SQLite** — an embedded relational DBMS that lives inside your application process. Uses a B-tree for *everything* (including the table data, not just indexes). Our example for "minimalism is a valid design".
- **Redis** — a key-value store used as a cache or, less often, as a primary datastore. Single-threaded, in-memory, blazingly fast. Our bridge to the NoSQL world (Chapter 20).


Later we meet Cassandra (Chapter 21), MongoDB (Chapter 20), and DuckDB (Chapter 19). Each embodies a different answer to the question "what do you want to trade away in exchange for what?" — and each answer is a chapter of this book.


## 1.5 The Central Theme: Every Concept Is a Tradeoff


Before we go any further, one sentence to hang on the wall:


> **Every major database concept is a tradeoff. The tradeoff IS the lesson.**


Throughout the book, when we introduce a mechanism, we will not just ask "what does it do?" We will ask:


- What does it gain?
- What does it cost?
- Under what workload is the trade worth it?
- Under what workload should you reject it?


For previews:


- **Normalization** (Ch 6) trades query simplicity for update safety. A fully normalized schema has no update anomalies but requires more joins to answer common queries.
- **Indexes** (Ch 10) trade write speed for read speed. Every index you add must be updated on every `INSERT`, `UPDATE`, and `DELETE`.
- **Serializable isolation** (Ch 14) trades concurrency for correctness. A SERIALIZABLE system runs as if every transaction ran one at a time, but in exchange loses the performance benefit of overlapping them.
- **Replication** (Ch 18) trades consistency for availability, sometimes. You can always read *something* even if part of the cluster is down — but what you read might be stale.
- **Column stores** (Ch 19) trade point-lookup speed for analytical query speed. Reading one row costs more; summing a column costs less.


A reader who finishes this book remembers not just the definitions but the *tradeoffs*. The definitions decay; the tradeoffs let you think for yourself when a real system surprises you.


## Tradeoffs Summary


- **The storage hierarchy trades capacity for speed.** Registers are fast and tiny; HDDs are huge and glacial. Every layer above SSD is volatile, which is why durability forces writes down to slow media — you cannot have fast and durable for free.
- **A DBMS trades raw file-system flexibility for four guarantees.** You give up "just open the file and write bytes" in exchange for a query language, concurrency control, crash recovery, and integrity enforcement. For throwaway data, files win; for anything worth keeping, the four promises justify the overhead.
- **Counting I/Os instead of CPU cycles trades modeling precision for honesty.** The DRAM-to-disk gap is ~1000×, so a plan that minimizes CPU but adds a single extra page read usually loses. Cost models ignore CPU noise not because CPU is free but because I/O dominates.
- **The buffer pool trades OS-page-cache simplicity for database-aware control.** The DBMS manages its own cache with policies tuned for query workloads (Chapter 9), rather than delegating to the kernel. The cost is duplicated caching logic; the gain is predictable eviction and write ordering needed for recovery.
- **The layered DBMS architecture (parser → optimizer → executor → buffer pool → storage) trades monolithic speed for replaceable components.** Each layer can be reasoned about and tuned independently, at the cost of cross-layer coordination when something needs to change end-to-end.
- **"Every concept is a tradeoff" trades the comfort of one right answer for the realism of workload-dependent design.** PostgreSQL, MySQL, SQLite, and Redis make different choices because different workloads reward different choices — not because one team got it wrong.


## 1.6 Exercises


### Concept Check


**Q1.** In your own words, what is the difference between a *database* and a *DBMS*? Which one does the term "database" usually refer to in industry conversation?


Hint
Go back to the definition in Section 1.1. Is the data itself software?


**Answer:** A **database** is the organized collection of data. A **DBMS** (Database Management System) is the software that manages that data — parsing queries, enforcing constraints, handling concurrency, ensuring crash recovery, and so on. Strictly speaking, when someone says "we use PostgreSQL as our database", they mean "we use the PostgreSQL DBMS to manage our data." In casual industry speech, "database" is routinely used to mean the DBMS. That ambiguity is harmless in most conversations, but sharpen it to "the DBMS" whenever the distinction matters (e.g., when a colleague says "the database is slow" — they almost always mean the DBMS software and its configuration, not the bits on disk).


**Q2.** The storage hierarchy lists CPU registers at ~0.3 ns and HDD at ~10 ms. Roughly how many register operations can a CPU perform in the time it takes to read one page from an HDD? Show your arithmetic.


Hint
Convert both times to the same unit and divide.


**Answer:** Convert to seconds: 0.3 ns = 3 × 10⁻¹⁰ s; 10 ms = 10⁻² s. The ratio is $\frac{10^{-2}}{3 \times 10^{-10}} \approx 3.3 \times 10^{7}$
**Q3.** Name the four promises a DBMS makes that a file system cannot. For each, give a one-sentence example of what goes wrong without it.


**Answer:**


1. **Query language.** Without it, every ad-hoc question about your data requires new imperative code; a SQL-like system lets you ask declaratively and lets the engine figure out how.
2. **Concurrency control.** Without it, two users editing the same data at once silently overwrite each other's changes — the classic "lost update".
3. **Crash recovery.** Without it, a power failure mid-transaction leaves the database in an inconsistent state (half-written rows, orphaned references), with no automatic way to roll back.
4. **Integrity enforcement.** Without it, typos, deleted parents, and missing foreign keys quietly corrupt the data until someone notices a nonsense report months later.


**Q4.** Which of the following is NOT a reason modern databases use their own buffer pool instead of relying on the OS page cache?


- (a) The database has more knowledge about access patterns than the OS.
- (b) The database's replacement policy can be tailored to its workload (e.g., LRU-K or 2Q for OLTP buffer pools, which outperform the OS page cache's simple LRU on index-heavy workloads).
- (c) The OS page cache cannot store any data at all.
- (d) Writes must be coordinated with the WAL, which is easier if the DBMS owns the buffer.


**Answer:** (c) is the false statement. The OS absolutely does have a page cache. The real reasons databases manage their own are (a), (b), and (d): the DBMS knows which pages are likely to be reused (e.g., index pages are hotter than data pages), it can pick replacement policies matched to its workload (LRU-K, 2Q, or Clock-Pro variants that outperform the OS's simple LRU on skewed workloads), and it needs tight coordination with the WAL for durability (Chapter 17). The OS page cache knows none of this.


### Application Problems


**Q1.** Consider a single-file, multi-user note-taking app. Two users of the same household share one file, `notes.txt`. Describe four distinct things that go wrong — one per DBMS promise from Section 1.3. Be specific: describe a realistic scenario, not just a category name.


Hint
For each of the four promises, imagine the *simplest* possible scenario that violates it.


**Answer:**


1. **Query language.** User A wants "all notes I wrote in March that mention 'doctor'". The app has no query layer, so either User A scrolls through the whole file by hand or the app reloads the entire file into memory and scans with a regex each time. As the file grows, this becomes painful and has no way to use an index.
2. **Concurrency control.** User A is editing note #37 while User B is appending note #52. Both save at the same time; the editor writes the whole file back. Whichever user saved second overwrites the other user's change entirely. (This is the same "lost update" problem we will see in Chapter 13 with bank accounts.)
3. **Crash recovery.** User A is halfway through a big paste — maybe 200 notes imported from a different app — when the laptop dies. The file may be truncated, or contain a half-written final note. There is no mechanism to say "undo everything this import did" because there was never a transaction boundary. On reopen, the app has no way to know the import was incomplete.
4. **Integrity enforcement.** The app stores "linked notes" as a field `linked_to: &#x3C;id>`. User B deletes note #12, but three other notes still say `linked_to: 12`. Nothing in the file system notices or complains. Next time the app tries to follow the link, it crashes, silently drops the link, or shows a ghost note — depending on how carefully the app code handles the error.


**Q2.** The university registration system in Section 1.1 has 10,000 students, 500 courses, and 80,000 enrollments. Each row is roughly 64 bytes. Pages are 8 KB.


(a) How many pages does each table occupy if it is stored as a heap file (rows packed into pages with no wasted space)?
(b) If a query asks "find the title of the course student #4218 is enrolled in for course_id 101", and we have no indexes, how many pages at worst must be scanned?
(c) If the buffer pool has room for 100 pages, does it make a difference to the worst case? Explain.


Hint
Rows per page = page size ÷ row size. Scanning a heap file means reading every page until the end, because you don't know where your target row is.


**Answer:**
(a) Rows per page: $\frac{8192}{64} = 128$
| Table | Rows | Pages |
|---|---|---|
| Students | 10,000 | ~79 |
| Courses | 500 | ~4 |
| Enrollments | 80,000 | ~625 |


(Round up because partial pages still count as a page.)


(b) Worst case, we must find the specific enrollment row for student 4218 in course 101 *and* then look up the course title for course 101.


- Scan Enrollments: up to 625 pages.
- Scan Courses to find course 101: up to 4 pages.
- Total: up to 629 pages.


(c) No, it does not change the *worst case*. The worst case is the first time the query runs and nothing is cached — we still read up to 629 pages from disk. Where the buffer pool helps is *subsequent* queries: if Courses is small enough to stay fully in the buffer pool (4 pages is trivial), the course-title lookup becomes free on the second and later queries. This is the first hint of why buffer-pool management (Chapter 9) and indexing (Chapter 10) are both essential — one helps repeated queries, the other helps the first query.


**Q3.** A junior engineer on your team says: "Let's just use JSON files instead of a database. JSON has a schema, it's easy to read, and we don't need to install anything." Which of the four DBMS promises does this plan concede, and which (if any) does it keep? Under what narrow circumstances could JSON files genuinely be enough?


Hint
Treat each promise independently. Which ones does JSON give you for free? Which ones must you build yourself, poorly?


**Answer:**


- **Query language:** conceded. You will write Python or jq one-off scripts for every question.
- **Concurrency control:** conceded. File locking is all you have, and it's all-or-nothing.
- **Crash recovery:** conceded. A crash during save yields a truncated or half-written JSON file, which may not even parse.
- **Integrity enforcement:** partially kept. JSON has structural schemas (required fields, types, via JSON Schema), but it has no notion of referential integrity between files.


**When JSON is enough:** single-user, mostly-read, small data, no concurrency, no crash-safety requirements. Think: a configuration file, a static dataset shipped with an app, a personal list of 200 bookmarks. The moment your workload gains *any* of (multiple writers, needing to survive power loss, sub-second query latency over large data, enforced references), JSON stops being enough.


### Think Deeper


**Q1.** The storage hierarchy table lists "tape" at seconds of access time. Tape is still in wide use in 2026. What specific workloads justify tape over SSD? What does this tell you about how to think about the claim "storage X is obsolete"?


**Discussion:** Tape is used for archival and compliance workloads: cold backups, regulatory retention (many jurisdictions require 7–10 years of financial records), and very-large-scale scientific archives (particle physics data, long-term astronomy). The dollar-per-terabyte cost of tape is still an order of magnitude below SSD, and tape *unplugged* consumes zero power while still retaining data — a property SSDs do not have. So the workload signature where tape wins is: huge total volume, very infrequent reads (maybe never), long retention, cost-sensitive, no latency requirement.


The deeper lesson: "obsolete" in storage usually means "no longer the right default for the most common workload." It rarely means "no longer useful for any workload." Throughout this book, you will meet older mechanisms (B-trees from 1970, 2PL from 1976, WAL from the 1980s) that are still the right answer for their workload. Always ask "obsolete for whom?"


**Q2.** A startup builds its MVP on a single PostgreSQL instance. Six months later, usage grows and the founders read a blog post arguing they should "immediately migrate to a distributed NoSQL system like Cassandra for scale." What would you advise them to check before they migrate?


**Discussion:** Several things.


First: *is the database actually the bottleneck?* Many "database is slow" problems are really "we have a missing index" or "we have the wrong isolation level" or "our ORM issues N+1 queries" — all fixable without changing the DBMS family. Chapter 12 on query optimization exists precisely because a huge fraction of apparent "scaling problems" are fixable at the query-plan level.


Second: *what properties does the workload need?* Cassandra gives you horizontal scalability and tunable consistency, but it costs you ad-hoc queries, joins, and strong transactional guarantees (Chapter 21). If the startup needs transactions across multiple entities (a typical ORM-backed CRUD app), Cassandra is the wrong tool — the migration makes scaling slightly easier and everything else enormously harder.


Third: *how far does vertical scaling take us?* A single modern PostgreSQL server on beefy hardware can handle billions of rows and tens of thousands of transactions per second. Startups that migrate to distributed NoSQL at 10 million rows routinely regret it. Chapter 22's "polyglot persistence" covers this exact dilemma.


The right first move is usually: measure, index, tune. Consider migration only when you have evidence that you are hitting the specific limits (write throughput, data size) of the current system and not some fixable app-level problem. Premature migration is a very expensive form of yak-shaving.


**Q3.** Throughout this chapter we've said "a DBMS makes four promises". But one could argue there's a fifth: *performance*. Why have we not listed performance as a promise? What is its relationship to the other four?


**Discussion:** Performance is not a promise a DBMS *makes* in the same way. Correctness (the other four) is binary: either the DBMS preserves integrity under concurrency and crashes, or it does not. Performance is a continuum and is deeply workload-dependent. A DBMS does not promise "your queries will be fast"; it promises "your queries will be correct" and offers a toolkit (indexes, query planners, buffer pools, replication) that you, the engineer, combine for your workload to get performance.


Why structure it this way? Because performance is *your* job as a database user. The DBMS gives you the levers — the right index, the right isolation level, the right storage format. Turning the levers requires understanding the tradeoffs, which is precisely what the rest of this book teaches.


A good test: if a DBMS could honestly say "yes, your query will always be fast", you wouldn't need to know any of this. You'd just use it. The reason Chapters 10, 11, 12, 18, 19 exist is that performance is a negotiation between you and the engine, mediated by your knowledge of both.


## Chapter Summary


This chapter motivated the existence of databases from first principles. A DBMS exists to make **four promises** that a file system cannot: a declarative query language, correct concurrent access, crash recovery, and integrity enforcement. Those four promises are the skeleton of the rest of the book.


We introduced the **storage hierarchy** — registers, cache, DRAM, SSD, HDD, tape — and noted that the ratios between levels (especially DRAM-to-SSD and DRAM-to-HDD) dictate most of the design decisions we will see. Database cost models count I/Os because I/Os dominate wall-clock time by four to six orders of magnitude.


We met the **DBMS layered architecture**: parser, rewriter, optimizer, executor, buffer pool, storage manager, transaction manager. Every chapter from now on zooms into one of these layers. Chapters 3–8 build out the query language (parser to executor at the SQL level). Chapter 9 opens the buffer pool and storage manager. Chapters 10–12 build the optimizer's toolkit. Chapters 13–17 are the transaction manager's story. And Chapters 18–22 generalize to the distributed and non-relational worlds.


We also introduced **Thread A (University Registration System)**, the running data example we will return to in every chapter where it helps. We named the **tradeoff theme**: every concept in this book will be framed as what you gain and what you give up, because the tradeoff is the lesson.


Next chapter: we build the university database as CSV files and watch every one of the four promises get broken within half an hour of real use. By the end of Chapter 2, the anomalies will be so obvious that the relational model of Chapter 3 will feel inevitable.

© Socratopia — socratopia.app← PreviousPrefaceNext →The Naive Approach — Files, Anomalies, and the Birth of the Relational Model•*Every concept in this book frames as a tradeoff — what you gain, what you give up, and which workload makes the deal worth it. Want to keep pulling that thread together as we go?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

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

---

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

---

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

---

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

---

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

---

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

---

# Chapter 9: Storage, Pages, and the Buffer Pool


Up to this point the database has been a mathematical abstraction. Relations were sets; operators transformed sets into other sets; the optimizer was free to reorder because any logically equivalent plan produced the same answer. That abstraction is beautiful, and it is a lie.


On a real machine, a relation is a sequence of bytes on a disk. The bytes are grouped into fixed-size blocks that move between disk and memory one block at a time. A query that reads one row of a 10-million-row table does not actually read "one row" — it reads a full block containing that row and many others. The cost model of the whole DBMS flows from this fact.


This chapter descends one layer. We follow a single query — Thread A's "list the courses student Alice is enrolled in" — from the SQL layer through the storage manager to the disk and back. Along the way we meet the **page**, the **buffer pool**, the **file organization**, and the cost metric that controls every decision from Chapter 10 onward: the number of I/Os.


## 9.1 The Storage Hierarchy Revisited


Chapter 1 gave the big picture. Now we make it quantitative.


| Level | Capacity | Latency | Bandwidth | Relative cost/GB |
|---|---|---|---|---|
| CPU registers | $\sim 4$
$\sim 0.3$
5 TB/s | astronomical |
| L1 / L2 / L3 cache | $\sim 1$
1–10 ns | 1–2 TB/s | very high |
| Main memory (DRAM) | GB–TB | 100 ns | 50 GB/s |
| SSD (NVMe) | TB | 50 $\mu\text{s}$
5 GB/s |
| HDD | tens of TB | 10 ms | 200 MB/s |


Two numbers matter more than all the others. DRAM is **100,000 times faster** than an HDD and **200 times faster** than a good SSD for a random access. And a block read or write to either SSD or HDD has a **fixed startup cost** (seek, queueing, device latency) that dwarfs the cost of moving the next byte once it has started — once the arm is positioned, you may as well read a whole block.


These two facts dictate everything about physical database design:


1. Access disk as rarely as possible.
2. When you do access it, move *blocks*, not bytes.


### Definition: The I/O cost model


A DBMS's cost model measures queries in the number of **block reads and writes** it performs. CPU time is a secondary concern — a hundred million CPU instructions cost less than one random block read from spinning disk. Everything that follows — file layouts, indexes, join algorithms — is designed to minimize I/Os.


### Common Misconception


"SSDs are so fast that the old disk-era algorithms no longer matter." Not quite. SSDs do narrow the penalty, but a random 4 KB read on NVMe is still ~50 $\mu$
## 9.2 The Page — The Atomic Unit of I/O


A **page** (sometimes called a **block** or a **frame**) is the fixed-size unit a DBMS reads from and writes to disk.


### Definition: Page


A **page** is a contiguous, fixed-size chunk of disk storage, typically 4 KB, 8 KB, or 16 KB, that a DBMS treats as indivisible for the purposes of I/O. All reads and writes happen at page granularity.


Page sizes by real system:


- PostgreSQL: 8 KB (compile-time constant, rarely changed)
- MySQL InnoDB: 16 KB (tunable at 4/8/16/32/64 KB)
- SQLite: 4 KB by default, configurable up to 64 KB
- SQL Server: 8 KB (fixed)
- Oracle: 8 KB default, tunable per tablespace


Why not 1 byte, or 1 MB? Smaller pages mean more metadata per unit of data and more per-page operations; larger pages mean loading too much irrelevant data when a query wants one row. The OS page size (4 KB on Linux) and the device block size (4 KB on most SSDs) set natural floors. Empirically, 8–16 KB strikes the best balance for transactional workloads; analytical warehouses often use larger pages (64 KB+) because they scan wide swaths anyway.


### Tradeoff: page size


- **Smaller pages** (4 KB): less wasted memory when reading a row, less contention on a hot page, cheaper to checksum. But more pages per table means larger indexes (more internal nodes in a B-tree) and more per-page overhead.
- **Larger pages** (32 KB+): fewer page reads to scan a big table, denser indexes, better sequential scan throughput. But wasted I/O when you only want one small row, and more contention when many transactions hit the same page.


OLTP systems choose small-to-medium pages; OLAP systems choose large.


### Page layout — the slotted page


A page is not just a raw array of rows. Rows can have variable length (VARCHAR columns, nullable fields), so the DBMS uses a **slotted page** layout.


```
┌─────────────────────────────────────────┐
│ Page Header: LSN, checksum, free space  │
│ Slot directory: [s1, s2, s3, ...]       │
│ ...                                     │
│ free space (grows downward)             │
│ ...                                     │
│ Record N                                │
│ ...                                     │
│ Record 2                                │
│ Record 1 (grows upward from the bottom) │
└─────────────────────────────────────────┘
```


The **slot directory** at the top grows down; records at the bottom grow up. Each slot entry holds an offset (and length) pointing to a record. A row is addressed by `(page_id, slot_id)` — the **record identifier** or **RID**.


The slotted layout gains three properties:


1. **Variable-length rows** fit without fragmentation — new rows slot into free space.
2. **Stable addresses**: updating a row's content does not move its RID, because the slot indirects.
3. **Easy deletion**: mark the slot as deleted; compact later during a vacuum or page reorganization.


When you see an identifier like PostgreSQL's `ctid = (42, 7)`, that means "slot 7 of page 42."


### Common Misconception


"Updating a column rewrites the row in place." Often true — when the new value fits. When the updated row no longer fits in the page's free space, the DBMS may move it to another page and leave a **forwarding pointer** (Oracle migrated rows, MySQL's overflow pages, PostgreSQL's new row version). A sequence of such forwards can double the I/O cost of scanning a row. Periodic table reorganization or `VACUUM FULL` fixes this.


## 9.3 Heap Files — The Default Organization


The simplest way to store a table is as a **heap file**: a collection of pages, with rows placed into whichever page has free space.


### Definition: Heap file


A **heap file** is an unordered collection of pages, each containing rows in insertion order or in whatever free-space slot was available. Rows have no global ordering.


When a new row arrives:


1. The free-space manager identifies a page with enough room.
2. If no such page exists, a new page is appended to the file.
3. The row is inserted at the first available slot in the chosen page.


When a row is deleted, the slot is freed; periodically, the DBMS reclaims space and compacts the page.


### Cost of scanning a heap file


A full table scan reads every page once. For Thread A's `Enrollments` table with, say, 800,000 rows at ~80 bytes each and 8 KB pages:


$\text{rows per page} \approx \left\lfloor \frac{8192 - 50}{80} \right\rfloor \approx 100$← PreviousAdvanced SQL — Subqueries, Views, and Window FunctionsNext →Indexing — B+ Trees and Hashing•*Finding Alice's courses costs 8,000+ page reads today — Chapter 10 cuts that to 32 with two indexes. Before you turn the page, what's your intuition for how an index could possibly deliver that improvement?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10: Indexing — B+ Trees and Hashing


Chapter 9 left us with an uncomfortable arithmetic. Thread A's `Enrollments` table has 800,000 rows in 8,000 pages. A question as simple as "what courses is student 4221 enrolled in?" forces a full scan — 8,000 page reads — because the heap file has no ordering we can exploit. Eight thousand page reads to return eight rows is not slow; it is offensively slow. The rows we want are 0.1% of the table. We read the other 99.9% for nothing.


An **index** is the data structure that lets us find rows without scanning. It is the DBMS's most powerful performance tool and its most easily abused one. An unnecessary index costs storage and slows every write. A missing index turns a millisecond query into a minute query. Two wrong indexes can interfere and leave both queries slower than one right index would have made them.


This chapter answers three questions. First, what kinds of access patterns can an index accelerate, and what kinds can it not? Second, how are the two dominant index structures — the **B+ tree** and the **hash table** — actually built and queried? Third, how do we choose among primary, secondary, clustered, covering, partial, and composite indexes?


We stay with Thread A throughout and revisit Thread B's 20-minute query at the end of the chapter with a very different time.


## 10.1 What an Index Is, Precisely


### Definition: Index


An **index** is an auxiliary data structure that maps values of one or more columns to the physical locations (or direct row copies) of the rows containing those values, so that the DBMS can locate matching rows without reading every page of the underlying table.


Three words in that definition carry most of the weight.


- **Auxiliary**: the index is separate from the table. Losing the index would not lose any data — just the ability to find rows fast.
- **Maps values to locations**: the index takes a search key and returns a **RID** (recall Chapter 9: `(page_id, slot_id)`) or a direct row copy.


An index is nothing more than a database for the database. It must be kept in sync with the table: every INSERT, UPDATE that changes the indexed columns, or DELETE must update the index. That maintenance cost is the price we pay for fast reads.


### Common Misconception


"An index always speeds up queries." It speeds up *selective* queries. When a query returns most of the table (say 50%+), the DBMS correctly skips the index and does a sequential scan instead — because following the index back to the heap for every row costs more than just reading the heap. Chapter 12 on the optimizer formalizes this.


## 10.2 Access Patterns and the Indexes That Serve Them


Before choosing a structure, know the query shape.


| Query pattern | Example | Ideal index |
|---|---|---|
| Exact match | `WHERE student_id = 4221` | Hash or B+ tree |
| Range scan | `WHERE gpa BETWEEN 3.5 AND 4.0` | B+ tree |
| Prefix match | `WHERE name LIKE 'Alic%'` | B+ tree |
| Sort avoidance | `ORDER BY credits DESC` | B+ tree (with matching order) |
| Multi-column | `WHERE dept_id = 3 AND year = 4` | Composite B+ tree |
| Uniqueness enforcement | `PRIMARY KEY`, `UNIQUE` | B+ tree |
| Set membership | `WHERE tag IN (...)` | B+ tree |
| Containment of large sets | `WHERE id IN (bitmap of millions)` | Bitmap index |
| Text containment | `WHERE body LIKE '%bankruptcy%'` | Full-text / trigram |


Two observations. First, the B+ tree appears in most rows — it is the default for a reason (range + equality + prefix + sort, all one structure). Second, "LIKE '%substring%'" with a leading wildcard cannot use a B+ tree; it requires a full-text index. Knowing this prevents a common mistake.


## 10.3 Why Not Just a Sorted Array?


The simplest index is a sorted array of `(key, RID)` pairs. Binary search is $O(\log n)$
Done for a read-only database. The moment we INSERT a row, we must insert into the middle of a sorted array — $O(n)$
We need a structure that is **sorted enough** for log-time search and **flexible enough** for log-time updates. The answer is the **B+ tree**.


## 10.4 The B+ Tree


### Definition: B+ tree


A **B+ tree** of order $d$
Three properties matter:


1. **Balanced**: every root-to-leaf path has the same length. All lookups cost the same depth.
2. **High fan-out**: each internal node has many children (hundreds to thousands on real page sizes). Depth grows as $\log_d N$
**Leaves are linked**: a range scan follows leaf pointers, no need to traverse back up the tree.


### Structure on disk


A B+ tree node is one page. For 8 KB pages and a 24-byte entry (16-byte key + 8-byte pointer), a node holds roughly 340 entries. For 16 KB pages and smaller keys, 1000+ entries per node is common.


Leaf layout:


```
[header | (k1, rid1) | (k2, rid2) | ... | (kN, ridN) | next_leaf_ptr]
```


Internal layout:


```
[header | p0 | k1 | p1 | k2 | p2 | ... | kN | pN]
```


where `pi` is a child pointer and `ki` is a separator: keys less than `ki` live in `pi-1`, keys ≥ `ki` live in `pi`.


### Lookup


Search for key $K$
1. Start at root.
2. At each internal node, binary-search the separator array; descend to the appropriate child.


Cost: $O(\log_d N)$
### Range scan


Search for the start key $K_{\text{lo}}$
Cost: $O(\log_d N + R/P)$
### Insert


To insert key $K$
1. Descend to the leaf where $K$
Insert into the leaf, keeping sorted order.
2. If the leaf overflows: **split**. Split allocates a new leaf, moves half the entries, and promotes the smallest key of the right leaf as a separator into the parent.
3. If the parent overflows: split the parent. Propagate up.
4. If the root splits: create a new root. This is the *only* way the tree grows in height.


Cost: $O(\log_d N)$
### Delete


Symmetric. If a leaf underflows (fewer than $d$
### The tree stays balanced automatically


The key guarantee: height only increases when the root splits, and only decreases during a delete that merges to a root that has become empty. Every other operation preserves balance. Unlike a plain BST, a B+ tree has no pathological shape for pathological insertion orders.


### Tradeoff: B+ tree vs plain B-tree


In a **B-tree**, internal nodes also hold RIDs, so a lookup can terminate early if it finds the key in an internal node. Beautiful in theory. In practice, B+ trees dominate because (a) internal nodes hold *more* separators per page (no RID column eats space), so fan-out is higher and depth is smaller; (b) range scans via leaf pointers are a killer feature; (c) simpler concurrency and recovery. "B-tree" in everyday DBMS speak almost always means B+ tree.


## 10.5 Primary, Secondary, and Clustered Indexes


### Primary index


The index on the primary key. Enforces uniqueness. Usually the first index created and, in many engines, the one that controls physical row layout.


### Secondary index


Any non-primary index. Maps indexed column values to RIDs. A secondary-index lookup that needs non-indexed columns must then fetch the row from the heap — an extra I/O per matched row.


### Clustered index


A **clustered index** integrates the index with the table: the leaves of the index *are* the rows. No separate heap. PostgreSQL does not do this by default (but `CLUSTER` command exists, one-shot physical reorg). InnoDB, SQL Server, and Oracle IOTs use clustered indexes for the primary key.


### Non-clustered secondary indexes on a clustered table


In InnoDB, the primary key is clustered. A secondary index on column $X$
### Tradeoff: clustered vs heap+secondary


| Aspect | Heap + secondary index | Clustered (index-organized) |
|---|---|---|
| Primary-key point lookup | 1 traversal + 1 heap fetch | 1 traversal (rows live at leaves) |
| Range on primary key | scattered heap reads | sequential leaf walk |
| Secondary index lookup | traversal + direct RID | traversal + PK lookup + primary-tree traversal |
| Insert | row appended to heap | row inserted into primary tree (may split) |
| Primary-key update | heap row stays; PK index updated | Row *moves* in the tree (very expensive — avoid) |


Choose clustered when most access is by primary key, especially range access. Choose heap+secondary when many indexes compete for "primary access pattern" or when PK updates are common.


### Common Misconception


"PostgreSQL has clustered indexes." PostgreSQL has the `CLUSTER tablename USING indexname` command, which physically sorts the heap once according to an index. After subsequent writes, the ordering drifts. PostgreSQL does **not** have maintained clustered indexes. InnoDB does.


## 10.6 Composite Indexes and the Leftmost-Prefix Rule


A composite index on `(a, b, c)` is a B+ tree whose key is the concatenation of `a`, `b`, `c`.


### Definition: Leftmost-prefix rule


A composite index on `(a, b, c)` can serve queries that filter on a **leftmost prefix** of the key: `a`, `(a, b)`, `(a, b, c)`. It cannot serve queries that filter only on `b` or only on `c` — not efficiently, at least. The tree is sorted primarily by `a`, then by `b` within each `a`, then by `c`.


Concrete implication for Thread A. Suppose we create:


```
CREATE INDEX enrollments_by_student_term
  ON Enrollments(student_id, term, course_id);
```


Queries that benefit:


- `WHERE student_id = 4221` — uses full index.
- `WHERE student_id = 4221 AND term = '2025-Fall'` — uses full index.
- `WHERE student_id = 4221 AND term = '2025-Fall' AND course_id = 42` — uses full index.
- `WHERE term = '2025-Fall'` — **cannot** use the index. `term` is not the leading column.


The leftmost-prefix rule is the single most common source of "my index isn't being used" posts on Stack Overflow. Always put the most selective column first? Not necessarily — put the column you always filter on first. If every query filters by `student_id`, put it first. If half your queries filter only by `term`, you need a separate index on `term`.


### Index-only scan (covering index)


If a query only needs columns that are already in the index, the engine can answer without touching the heap at all.


```
CREATE INDEX ON Students(dept_id, gpa);
SELECT dept_id, gpa FROM Students WHERE dept_id = 3;
```


The B+ tree leaves already contain `(dept_id, gpa, rid)`. We do not need the RID — we already have the answer. This is an **index-only scan** or **covering index**. The query avoids all heap I/O.


PostgreSQL provides an `INCLUDE` clause:


```
CREATE INDEX ON Enrollments(student_id) INCLUDE (grade, term);
```


The leading column is the sort key. `grade, term` are stored in leaves but not used for traversal. Covering indexes are one of the biggest available performance wins for narrow reporting queries.


### Tradeoff


Every additional column in an index grows leaf size, reduces fan-out, deepens the tree by a fraction, and costs write bandwidth on updates. Wide covering indexes pay for themselves for hot queries; they punish write-heavy tables. Measure before adopting.


## 10.7 Hash Indexes


A **hash index** maps a key to a bucket via a hash function. The bucket holds the `(key, RID)` entries for that hash value.


### Structure


- **Static hashing**: fixed number of buckets. Overflow chains when a bucket fills. Simple; suffers when the load factor is too high.
- **Extendible hashing**: a directory of pointers to buckets. Doubling the directory doubles capacity without re-hashing. PostgreSQL's hash indexes use this.
- **Linear hashing**: grow one bucket at a time, amortizing split cost.


### What hash indexes do well


Exact-match lookups, in $O(1)$
### What hash indexes cannot do


- **Range scans**: the hash destroys ordering. Impossible.
- **Prefix matches**: impossible.
- **ORDER BY**: impossible.
- **Multi-column search with `=` on only some columns**: impossible unless you also partition the hash function per-column.


The restriction is so severe that most DBMSs default to B+ trees and only offer hash indexes for very specialized use cases. In Redis and memcached — pure key-value — hash is the whole show. In PostgreSQL, hash indexes are a niche.


### Tradeoff


For most workloads, the one-page advantage of hashing is not worth giving up the rest. Use hash only when you are sure equality is the only query.


### When to use a hash index in PostgreSQL


PostgreSQL hash indexes have been crash-safe (WAL-logged) since PostgreSQL 10 — earlier versions had to be rebuilt after a crash, making them impractical. This removes the main historical objection.


Use a hash index when all three conditions hold:


1. **High cardinality**: the column holds many distinct values (UUIDs, user IDs, API tokens). Low-cardinality columns benefit more from partial indexes (e.g., `WHERE status = 'active'`) or simply a B+ tree, which the query planner can scan efficiently when selectivity is low.
2. **Equality-only queries**: every access to this column is an exact match (`WHERE user_id = \$1`). If any query does a range (`BETWEEN`, `&#x3C;`, `>`) or sorts on this column, a B+ tree is required.
3. **Index size matters**: hash indexes are typically smaller than a B+ tree on the same column because they store only hashes and RIDs, not the full key ordering structure.


**Canonical example**: a `sessions` table with a UUID `token` column used exclusively for `WHERE token = \$1` lookups:


```
CREATE INDEX sessions_token_hash_idx ON sessions USING HASH (token);
```


If you later need `ORDER BY token` or range access, drop it and create a B+ tree. Most workloads should default to B+ tree unless this tradeoff is consciously evaluated.


## 10.8 Bitmap, Partial, and Other Specialized Indexes


### Bitmap indexes


For low-cardinality columns (gender, status, country-code), a **bitmap index** stores one bit vector per distinct value. `SELECT ... WHERE gender = 'F' AND country = 'UK'` computes an AND of two bit vectors — extremely fast, and cheap to store. Bitmap indexes are the staple of data warehouses but are poor for high-cardinality columns (a `user_id` bitmap would be mostly zeros).


### Partial indexes


```
CREATE INDEX ON Orders(customer_id) WHERE status = 'active';
```


The index only holds entries for rows satisfying the predicate. Smaller index, faster maintenance, perfect for "hot subset" queries (most active orders are a tiny fraction of historical orders). PostgreSQL and SQL Server support them; MySQL does not.


### Expression / function-based indexes


```
CREATE INDEX ON Students(LOWER(email));
SELECT * FROM Students WHERE LOWER(email) = 'alice@uni.edu';
```


The index stores the result of the expression. Without it, the function in WHERE would prevent any regular index from being used (non-SARGable predicates — Chapter 12).


### Full-text indexes


For `WHERE body LIKE '%bankruptcy%'` we need an **inverted index**: a map from terms to lists of documents containing them. PostgreSQL's `tsvector` and `GIN` indexes, MySQL's FULLTEXT, Elasticsearch's Lucene — all built on this idea. We will not pursue them further, but know that they exist as a separate family from B+ tree / hash.


## 10.9 Thread A: "Find Alice's Courses" with Indexes


Back to the query we measured in Chapter 9. Without indexes: ~8,200 page reads. Now add:


```
CREATE INDEX ON Students(name);
CREATE INDEX ON Enrollments(student_id);
-- Courses already has a primary-key index on id.
```


> **A word on what "B+ tree lookup is 3 reads" actually means.** Earlier sections say things like "log_B(N) ≈ 3 I/Os to reach a leaf." That counts *only* the tree descent — the page reads that traverse root → internal → leaf levels. It does **not** count (a) reading the actual heap page(s) where the data row lives (unless the index is covering), or (b) reading multiple heap pages if a single key has many matching rows scattered across a heap. So a real indexed query's total page-read cost is:


> **`tree descent` (≈ log_B N, often 3) + `leaf read` (1, sometimes included in the descent) + `heap fetches` (1 per row retrieved, modulated by clustering)**


> For a range query returning *k* rows, the heap-fetch term dominates (k reads for unclustered, 1–⌈k/rows_per_page⌉ for clustered). Keep this decomposition in mind when reading the step-by-step totals below.


Step 1. `WHERE name = 'Alice'`. B+ tree on `Students(name)`: 3 reads to reach a leaf, then one heap fetch for the row. Total: 4 reads.


Step 2. Look up Alice's 8 enrollments using `Enrollments(student_id)`. B+ tree: 3 reads to a leaf, and the 8 matching rows are contiguous (all with `student_id = alice_id`) — likely 1 leaf page. Then 8 heap fetches. But Enrollments is clustered by nobody in particular, so the 8 RIDs point to 8 different heap pages. Total: 3 + 1 + 8 = 12 reads.


Step 3. For each of 8 course_ids, B+ tree lookup on `Courses(id)`. 3 reads each? No — the root and upper levels are in the buffer pool after the first lookup. Subsequent lookups pay 1–2 reads each. Total: 2 + 7 × 2 = 16 reads generously.


Grand total: 32 reads. Down from 8,200. A **250× improvement** on this one query from adding two indexes.


Now the promise of Chapter 9's arithmetic is concrete. This is why indexes exist.


### The cost of those indexes


Each indexed column costs:


- **Disk space**: the index is typically 10–30% the size of the indexed column's data, times a small multiplier for tree overhead.
- **Insert cost**: every INSERT into Enrollments updates two structures instead of one — the heap and the index.
- **Update cost**: an UPDATE that changes the indexed column updates the index (delete+insert).
- **Potentially slower TPC-C-style benchmarks**: write-heavy OLTP can slow down 10–20% per additional secondary index.


A rough but useful guideline: *one index per well-defined query pattern*. If two queries hit the same pattern, share an index. Do not create indexes speculatively. Measure which queries dominate, then build indexes for them.


### Common Misconception


"Index every column, just in case." Over-indexing is a leading cause of slow OLTP systems. Each write pays all the indexes' update costs. Monitor with `pg_stat_user_indexes` or equivalent; indexes that are never read are pure cost.


## 10.10 Index Selectivity and the Optimizer's Decision


The optimizer does not always use an index even when one is available.


### Definition: Selectivity


The **selectivity** of a predicate is the fraction of rows it retains. `WHERE status = 'active'` on a table where 1% of rows are active has selectivity 0.01. `WHERE status = 'active'` on a table where 90% are active has selectivity 0.9.


When selectivity is below a threshold (often 5–20%, engine-specific), an index scan wins: few rows are read from the heap. When selectivity is high, a full sequential scan beats the index — because following the index to the heap costs one random I/O per row, whereas a sequential scan reads many rows per I/O.


### The Selectivity Threshold Formula


The crossover point can be derived from first principles. Let:


- `random_page_cost` = the cost of one random I/O (relative to sequential)
- `rows_per_page` = average number of heap rows per 8 KB page


An **index scan** for a query returning `k` rows costs approximately `k × random_page_cost` (one random heap fetch per matching row, unclustered).


A **sequential scan** for a table of `N` rows costs approximately `N / rows_per_page` (sequential reads of the entire heap, regardless of how many match).


The index wins when:


$k \times \text{random\_page\_cost} &#x3C; \frac{N}{\text{rows\_per\_page}}$← PreviousStorage, Pages, and the Buffer PoolNext →Query Processing — Operators and the Volcano Model•*Two indexes cut Thread A to 32 page reads, but every insert now maintains two B+ trees. For a table with heavy writes, how would you decide which indexes are actually worth keeping?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Query Processing — Operators and the Volcano Model


The SQL parser gives the engine an abstract syntax tree. The algebraic rewriter, Chapter 7, turns it into a tree of relational operators. The optimizer, Chapter 12, picks the physical implementation of each operator. This chapter is about what actually runs.


A database query is not a program in the usual sense. It is a **dataflow**: rows flow through a pipeline of operators, each producing rows for the next. The operators are small, composable, and implemented independently: a scan, a filter, a sort, a join. A plan is a tree of them. The tree is evaluated — typically — by a uniform iterator interface that lets operators be mixed freely without knowing each other.


We will see:


- The **iterator (Volcano) model** that turned query processing into a uniform abstraction.
- The major physical operators: scans, filters, sorts, hashes.
- The three classical **join algorithms** — nested loop, sort-merge, hash join — with their I/O costs.
- How the engine handles GROUP BY, ORDER BY, DISTINCT, aggregate, and set operations physically.
- An alternative execution model — **vectorized processing** — that dominates modern analytical engines like DuckDB and ClickHouse.


We continue tracing Thread B's 20-minute query, this time counting I/Os operator-by-operator.


## 11.1 The Iterator Model


In 1994, Goetz Graefe described a uniform interface that every operator implements:


```
operator.open()      // prepare, open children
operator.next()      // produce the next tuple (or EOF)
operator.close()     // release resources
```


The engine pulls tuples from the root operator, which pulls from its children, which pull from theirs. Execution proceeds one tuple at a time, top-down-requested, bottom-up-delivered.


### Definition: Iterator (Volcano) model


A query execution model in which every operator exposes `open`, `next`, and `close` calls. The root operator is called repeatedly; each `next()` returns one tuple or EOF by pulling tuples from child operators through the same interface. Operators are composable because they only depend on the iterator contract, not on each other's internals.


### A tiny trace


For `SELECT name FROM Students WHERE year = 4`:


```
Project(name)
   └── Filter(year = 4)
         └── SeqScan(Students)
```


Execution:


```
Project.open → Filter.open → SeqScan.open
Project.next → Filter.next → SeqScan.next → (id=1, year=2, ...)
                Filter rejects (year ≠ 4), Filter.next calls SeqScan.next again
              → (id=2, year=4, ...)
                Filter accepts, returns to Project
              Project projects {name}, returns to caller
... repeat until SeqScan.next returns EOF ...
Project.close → Filter.close → SeqScan.close
```


### Why this model won


- **Compositional**: any operator works with any child. Mix scan with filter with join with aggregate in any tree.
- **Memory-frugal**: the pipeline processes one tuple at a time. No intermediate results materialized.
- **Backpressure built in**: if the consumer is slow, the producer blocks on `next` and does no work.


### The cost


- **Function-call overhead**: a tuple passing through 6 operators makes 6 function calls. At billions of tuples, this dominates runtime.
- **Polymorphic dispatch**: each `next` is often a virtual call, disabling the branch predictor.
- **Poor cache behavior**: tuples are processed one at a time; CPU L1/L2 caches go cold between rows.


The Volcano model is the right abstraction for OLTP (many small queries, low-latency). For OLAP (few huge queries, throughput), the **vectorized** and **push-based** models (Section 11.10) outperform it by an order of magnitude. Both models coexist in modern engines.


## 11.2 Scans — Sequential, Index, Index-Only, Bitmap


The leaves of every plan read rows from somewhere.


### Sequential scan


Read every page in order. Throughput king, cost model is simple:


$\text{cost} = N_{\text{pages}} \cdot C_{\text{IO, seq}}$← PreviousIndexing — B+ Trees and HashingNext →Query Optimization•*Thread B's 20-minute query becomes 2 seconds purely by changing the plan — no business logic touched. Want to trace through the operator tree together and count exactly where the I/Os went?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Query Optimization


Chapter 11 ended with a riddle. The same query — Thread B's four-way join — can take 20 minutes or 2 seconds depending on the plan. The two plans differ only in which operator scans which side first, and whether to nested-loop or hash-join. Between them lies the **optimizer**: the component that takes a logical relational expression and decides, among thousands of equivalent physical plans, which one to actually run.


The optimizer is where the biggest wins and the most embarrassing losses of a database live. A missed statistic, a stale histogram, a misestimate by a factor of ten, and the system picks a plan that runs a hundred times slower than the right one. Understanding what the optimizer is doing — what information it uses, what choices it faces, where it can go wrong — is the single most valuable skill for a database engineer beyond writing correct SQL.


This chapter is the capstone of the physical-design arc. It weaves together Chapters 7 (algebra), 9 (storage), 10 (indexes), and 11 (operators) into one question: **given the logical expression, which physical plan is cheapest?** We will see how real systems answer it.


## 12.1 What the Optimizer Does


### Definition: Query optimization


The process of transforming a logically-correct relational expression into an executable plan while considering alternative equivalent expressions, choosing physical operators for each logical operator, and estimating costs to select the cheapest plan.


Three distinct phases happen inside "optimization," often interleaved:


1. **Rewriting**: apply algebraic equivalences (Chapter 7) — push down selections, push down projections, flatten subqueries, transform EXISTS to semi-join, inline CTEs, rewrite OUTER joins where safe.
2. **Enumeration**: generate candidate plans — choose join orders, choose access paths (seq scan, index scan, bitmap), choose join algorithms (NL, SMJ, HJ).
3. **Costing**: estimate the cost of each candidate and pick the minimum.


These are not three sequential stages. A modern optimizer intertwines rewriting and enumeration, using cost estimates to guide rewrite choices.


### Common Misconception


"The optimizer finds the best plan." It finds a plan that is *probably* good among plans it considered, based on *estimated* costs. Both qualifiers matter. It may skip a faster plan because its search heuristic didn't generate it, and it may pick a slower plan because its cost estimates are wrong. Good DBAs know how to read the plan, spot mis-estimates, and nudge the optimizer (hints, statistics refresh, rewritten SQL).


## 12.2 The Cost Model


Every plan candidate has a cost, a scalar number representing expected runtime. The ingredients:


### I/O cost


- Sequential page read: 1.0 (baseline unit).
- Random page read: 4.0–10.0 (engine-dependent tunable; PostgreSQL's `random_page_cost` defaults to 4.0 on HDD, tune down to 1.1–1.5 on SSD).
- Page write: similar to random read but modulated by WAL batching.


### CPU cost


The following numbers **are illustrative PostgreSQL-style defaults** (`cpu_tuple_cost`, `cpu_operator_cost` in postgresql.conf); **every engine uses its own constants**, and within an engine they are *tunable* to match the hardware:


- Tuple processing: 0.01 units per tuple.
- Predicate evaluation: 0.0025 per operator per tuple.
- Hash / sort: higher per-tuple constants.


> **These are PostgreSQL defaults, not universal facts.** MySQL, SQL Server, Oracle, and DuckDB all have their own cost models with incomparable unit systems. The *ratios* between I/O and CPU costs are what matter pedagogically: I/O is 100× to 1000× more expensive than a single tuple operation, which is why plans that reduce I/O win even if they do more CPU work. When working with a real engine, read its documentation for the actual constants and tune them to your storage (SSD vs HDD) rather than treating any book's numbers as authoritative.


### Memory cost


Not priced directly — instead, memory allocation (`work_mem`) determines whether a plan fits or spills. Spilling changes the plan's shape (hash aggregate → grace hash, memory sort → external sort), which the cost model handles via the operator's own formula.


### Startup cost vs total cost


PostgreSQL tracks two numbers per operator: **startup cost** (cost to produce the first tuple) and **total cost** (cost to produce all tuples). For a plan ending in `LIMIT 10`, minimizing total cost is wrong; we want minimum startup-plus-proportional cost. Smart optimizers reason about startup separately.


The raw cost numbers are not in real seconds — they are a unitless quantity that roughly tracks time under default tuning. Calibrating the cost constants is its own art.


## 12.3 Statistics — The Fuel the Optimizer Runs On


Cost estimation needs **statistics** about the data. Without them, the optimizer guesses, and the guesses are often catastrophic.


### What the optimizer tracks per table


- **Row count**: cardinality of the table.
- **Page count**: size on disk.
- **Per-column**: most common values (MCVs) and their frequencies, number of distinct values (NDV), null fraction, average column width, a histogram of the value distribution.
- **Correlation**: degree to which the logical ordering of the column matches physical ordering on disk (critical for index scan costs — a highly correlated column means sequential heap I/O, uncorrelated means random).


### Histograms


A **histogram** divides the value range of a column into buckets with roughly equal row counts. For `Students.gpa`, a histogram might say: bucket [0.0–2.5] has 5% of rows; [2.5–3.0] has 20%; [3.0–3.5] has 40%; [3.5–4.0] has 35%.


For the predicate `gpa > 3.5`, the optimizer looks up the histogram: 35% of rows. With 1 million students, expected matches = 350,000. That estimate drives every downstream cost decision.


Two histogram types:


- **Equi-width**: fixed-width buckets, uneven counts. Simple; bad at skewed data.
- **Equi-depth (quantile-based)**: fixed-count buckets, variable widths. Better at skew; the default in PostgreSQL, MySQL, SQL Server.


### Most common values (MCVs)


Histograms wash out frequent values. For a column like `country` where 40% of rows are "US" and the rest scatter across 200 countries, a bucket covering "US" misrepresents the rest. The MCV list explicitly records the top-K values and their frequencies; histograms cover the remaining long tail.


### When statistics go stale


Statistics are computed by sampling — PostgreSQL's `ANALYZE`, MySQL's `ANALYZE TABLE`, SQL Server's `UPDATE STATISTICS`. Periodically rerun after major data changes. Stale statistics are the single most common reason a previously-fast query suddenly gets slow: the plan was right for last month's data distribution; today's distribution shifted and the plan did not.


### Tradeoff: statistics overhead


More buckets, more MCVs, larger sample = better estimates, costlier to collect and store. Default sample sizes (1% for small tables up to a cap around 30,000 rows) are a compromise. Engines let you increase statistics quality for specific columns that matter (`ALTER TABLE ... ALTER COLUMN ... SET STATISTICS 1000`).


### Common Misconception


"More statistics is always better." Collecting and maintaining very fine-grained statistics is expensive, and diminishing returns set in quickly. A single bad assumption in the optimizer's reasoning often dwarfs the difference between a 100-bucket and 1000-bucket histogram.


## 12.4 Selectivity Estimation


Given statistics, the optimizer estimates the fraction of rows surviving each predicate — the **selectivity**. This number propagates through the plan and drives every cost decision.


### Single predicate


- `col = const`: selectivity ≈ 1 / NDV(col), or consult MCV list if const is in MCV.
- `col &#x3C; const`: consult histogram.
- `col BETWEEN a AND b`: subtract histogram fractions.
- `col IS NULL`: null_frac.


### Conjunction


$\text{sel}(A \land B) \approx \text{sel}(A) \cdot \text{sel}(B) \quad \text{(independence assumption)}$← PreviousQuery Processing — Operators and the Volcano ModelNext →Transactions and ACID•*Thread B's arc from 20 minutes to 200 milliseconds is every optimizer component doing its part. Want to read the EXPLAIN ANALYZE output together and trace exactly where each second was saved?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Transactions and ACID


So far the book has treated a database as a single-user system. One query at a time, one modification at a time, no one else in the room. That is a fiction. Real databases run *many* concurrent statements from *many* concurrent clients. Servers crash, networks drop connections, processes are killed mid-execution. And yet, at the end of all this chaos, users expect the database's invariants to hold: balances balance, constraints are enforced, no money appears or disappears.


This chapter is where the book pivots. The previous chapters were about *speed*. The next five chapters are about *correctness* under concurrency and failure. The central abstraction is the **transaction**: a unit of work that the database promises to execute as if it were the only thing happening, and as if the hardware never failed. The four promises are abbreviated **ACID**: Atomicity, Consistency, Isolation, Durability.


The transaction abstraction is one of the most successful in computer science. Applications don't need to reason about races, partial failures, or disk crashes. The DBMS handles all of them. But the abstraction has a price — performance overhead, tradeoffs between isolation and throughput, and subtle edge cases that every backend engineer eventually discovers the hard way.


We introduce the bank account scenario — Thread C, two users one account — that will carry us through Chapters 13 through 16.


## 13.1 Why Transactions Exist


Consider two SQL statements run from two different application sessions simultaneously:


```
-- Session A: transfer $100 from Alice to Bob
UPDATE Accounts SET balance = balance - 100 WHERE owner = 'Alice';
UPDATE Accounts SET balance = balance + 100 WHERE owner = 'Bob';
```


```
-- Session B: compute total money in system
SELECT SUM(balance) FROM Accounts;
```


If session B runs its SELECT between A's two UPDATEs, it sees 100 USD of money that does not currently exist (Alice is down, Bob is not yet up). The total is wrong — by 100 USD. Run the report a split second later, the total is right. Is the system broken? From session B's perspective, yes.


The problem is that "transfer money from Alice to Bob" is *not one operation* at the SQL level. It is two. Between them, the world looks inconsistent. Any observer that reads the database in that window sees an impossible state.


The fix is to let the application declare that these two UPDATEs are **one unit of work** — a **transaction**. The database either applies both, or neither, and no observer sees anything in between.


Three classes of failure the transaction abstraction handles:


1. **Mid-transaction crash**: the server dies after the first UPDATE but before the second. Without transactions, Alice loses 100 USD and Bob never gets it. With transactions, both UPDATEs are undone.
2. **Concurrent visibility**: another session reads between the two UPDATEs. Without transactions, it sees inconsistency. With transactions, it sees either the before-state or the after-state but not a mixed state.
3. **Write-write conflict**: two sessions both try to modify Alice's balance concurrently. Without transactions, last-writer-wins destroys one of the updates silently. With transactions, one of them is serialized (blocked, retried, or aborted).


These three motivations map to three letters of ACID: Atomicity, Isolation, Durability (with Consistency as the invariant they all serve).


### Common Misconception


"Transactions are about multi-statement updates." They are about any observation or modification that must be atomic across multiple underlying operations. A single UPDATE that touches 1000 rows also needs transaction semantics (the 1000 rows update together or not at all, and no concurrent reader sees a partial set of updates).


## 13.2 The Four Promises (ACID)


### Atomicity


### Definition: Atomicity


A transaction either executes fully — every statement takes effect — or not at all. There is no state of the database in which some but not all of the transaction's effects are visible after it has ended.


Atomicity is about *all or nothing*. If a transaction runs 10 UPDATEs and then the server crashes, recovery (Chapter 17) will ensure that either all 10 effects are persistent or none are. No half-completed transactions.


### Consistency


### Definition: Consistency


If the database satisfies every integrity constraint before a transaction begins, and the transaction's SQL respects those constraints at commit, then the database satisfies every constraint after the transaction commits.


This is a tautological-sounding promise, because it depends on the application writing correct SQL. The database enforces constraints (primary keys, foreign keys, CHECK, uniqueness); Consistency says these constraints are never violated across transaction boundaries. If you issue an UPDATE that violates a CHECK constraint, the transaction aborts — never committed into an inconsistent state.


Consistency is the weakest of the four in terms of what the database uniquely provides (most of it is enforced by schema constraints) but the most important one for the application — it is what business logic relies on.


### Isolation


### Definition: Isolation


Concurrent transactions appear to execute in some serial order, such that the result is equivalent to executing them one at a time.


This is a beautiful theoretical guarantee and, in practice, the hardest to deliver without crushing performance. Full serializability requires that *any* interleaving of operations between transactions yields the same result as *some* serial order. Strict implementations of this slow writes to a crawl, which is why databases offer **isolation levels** — relaxations of the full guarantee — that Chapter 14 explores.


### Durability


### Definition: Durability


Once the database has acknowledged a transaction as committed, its effects survive any subsequent failure — crashes, power loss, process kills.


Durability is the easiest to understand and the subtlest to implement. Modern drives have write caches; confirmed OS writes may not yet be on the platter. Chapter 17 describes WAL and the sync sequence required to turn "the OS thinks it wrote" into "the data is on spinning rust."


### The four together


ACID is the promise an application relies on. Most higher-level abstractions — queues, caches, ORMs — depend on it silently. The rest of this chapter describes how Atomicity and Isolation are delivered; Chapter 17 handles Durability.


## 13.3 Transaction Life Cycle


SQL transactions follow a consistent protocol.


```
BEGIN;                       -- transaction starts
UPDATE Accounts SET ... ;    -- statement 1
INSERT INTO Log ... ;        -- statement 2
SELECT ... ;                 -- read within the transaction
COMMIT;                      -- commit point: effects become durable and visible
```


Or:


```
BEGIN;
UPDATE ...;
-- something goes wrong
ROLLBACK;                    -- all effects are undone
```


### States


- **Active**: from BEGIN until the first decision point. The transaction may read, write, and is free to abort.
- **Committing**: after COMMIT is issued. The database must now make the changes durable (flush WAL, release locks, publish visibility to other transactions).
- **Committed**: transaction is durable and visible. No rollback possible.
- **Aborting**: after ROLLBACK (or a forced abort due to deadlock, constraint violation, crash). Changes must be undone.
- **Aborted**: fully reverted. Transaction is done; no further operations.


### Savepoints


SQL allows partial rollback within a transaction via **savepoints**:


```
BEGIN;
UPDATE ...;
SAVEPOINT s1;
UPDATE ...;
-- bad happened
ROLLBACK TO SAVEPOINT s1;   -- undo only the second UPDATE
COMMIT;                      -- commit the first UPDATE
```


Savepoints are widely supported (PostgreSQL, MySQL InnoDB, SQL Server, Oracle) and are the mechanism behind nested transactions in application frameworks.


### Implicit vs explicit transactions


In most engines, statements outside an explicit `BEGIN` still run in an implicit transaction scoped to one statement. A standalone UPDATE is atomic — you do not need to wrap it in BEGIN/COMMIT to get atomicity for one statement. Explicit transactions are for multi-statement units of work.


PostgreSQL and SQL Server default to autocommit — each statement its own transaction. Oracle runs in "chained" mode by default — no statement is committed until you issue `COMMIT` explicitly. Important gotcha: a badly-behaved client that opens a transaction but never commits or rolls back holds locks for hours. Every application framework needs to guarantee transaction cleanup.


## 13.4 Thread C: Two Users, One Account


The scenario that will thread through Chapters 13–16 is deliberately small.


**Setup**: `Accounts(id, balance)`. One account with `id = 1, balance = 1000`. Two concurrent transactions each withdraw 800 USD.


### The statements


Session A:


```
BEGIN;
SELECT balance FROM Accounts WHERE id = 1;   -- reads 1000
-- application checks balance >= 800, decides to proceed
UPDATE Accounts SET balance = balance - 800 WHERE id = 1;
COMMIT;
```


Session B runs the exact same three statements.


### Without any concurrency control — the lost update


Interleave like this:


```
A: BEGIN
B: BEGIN
A: SELECT → reads 1000
B: SELECT → reads 1000 (A hasn't committed anything yet)
A: UPDATE SET balance = 1000 - 800 = 200; writes 200
B: UPDATE SET balance = 1000 - 800 = 200; writes 200 (overwrites A's update)
A: COMMIT
B: COMMIT
```


Final balance: 200. Total withdrawn: 1600 USD. But the account only had 1000 USD. The bank has given away 800 USD it did not have.


This is the **lost update** anomaly. B's computation used a balance that A had already decremented but not yet committed. When B wrote 200 USD, it overwrote A's 200 USD as if A had never happened.


### A different interleaving — the phantom funds


```
A: BEGIN
B: BEGIN
A: SELECT → 1000
A: UPDATE balance = 200
A: COMMIT
B: SELECT → 1000 (but B read it before A committed)
B: UPDATE balance = 200
B: COMMIT
```


Same result — but the story is different. Now B read a balance *after* it had already been decremented by A. B's read was stale. Same end: 1600 USD withdrawn from 1000 USD.


### A third interleaving — the false rejection


```
A: BEGIN; SELECT → 1000; UPDATE = 200;
B: BEGIN; SELECT → 200; application says "insufficient funds" and ROLLBACKs
A: COMMIT
```


Now B sees 200 instead of 1000 and rejects, even though if we had serialized A and B we would have had B see 1000 and A see 200 — B could legitimately withdraw, A could not. The *order* matters and our uncontrolled interleaving picked the wrong one.


All three anomalies arise from one underlying bug: two transactions both *read* the balance, then both *wrote* based on a stale value. Chapter 14's isolation levels classify anomalies like these; Chapter 15 fixes them with locks; Chapter 16 fixes them with MVCC.


### Common Misconception


"Using a single UPDATE statement avoids the race." Sometimes. `UPDATE Accounts SET balance = balance - 800 WHERE id = 1` *is* atomic at the SQL statement level in most engines — the read-modify-write is serialized internally. But when the application needs to *check* the balance first (`if balance >= 800 then ...`), the check is outside the UPDATE and the race returns. Application-level logic is where transactional bugs hide.


## 13.5 Serial, Serializable, and Equivalent


The gold-standard guarantee that transactions produce correct results is **serializability**.


### Definition: Serial execution


An execution in which transactions run one at a time, with no overlap. Each transaction completes entirely before the next begins.


Serial executions are trivially correct — nobody interferes with anybody. They are also unacceptably slow: no parallelism.


### Definition: Serializable execution


An execution in which transactions run concurrently, but the final state and the results of every transaction's reads are *equivalent* to some serial execution.


Note that different serial orders may give different results. A serializable execution need only match *some* serial order, not a specific one. Two transactions T1 and T2 that both withdraw from the same account produce different end-balances depending on order — but as long as the concurrent execution matches either (T1 then T2) or (T2 then T1), it is serializable.


### How "equivalence" is defined


The theory distinguishes several notions of equivalence:


- **Conflict serializability**: two schedules are equivalent if they have the same set of conflicting operations in the same order. Two operations conflict if they belong to different transactions and one is a write to a data item the other reads or writes.
- **View serializability**: weaker — same reads and same final writes. Strictly larger set of schedules, but undecidable in general.


Database engines target **conflict serializability** because it is efficient to check (build a "conflict graph" of transactions; a schedule is conflict-serializable iff the graph is acyclic). Chapter 15 explains how 2PL produces conflict-serializable schedules; Chapter 16 how MVCC does.


## 13.6 Read and Write Anomalies — A Catalog


Before Chapter 14 dissects isolation levels, we need shared vocabulary for the anomalies each level prevents.


### Dirty read


T1 writes a value, T2 reads the value, T1 aborts. T2 saw data that never officially existed. Real-world analog: reading an email from an Outbox folder before the sender clicks "Send for real."


### Non-repeatable read


T1 reads $x = 10$
### Phantom read


T1 reads `SELECT COUNT(*) FROM Orders WHERE status='pending'` = 5. T2 inserts a new order with status=pending and commits. T1 re-runs the same SELECT and gets 6. A *row that was not there before* now appears — a "phantom." Subtly different from non-repeatable read (the same row does not change; *the set of rows* changes).


### Lost update


Thread C's first interleaving. Two transactions both read an X, compute new X values, and write — the later write overwrites the earlier without respecting it.


### Write skew


A tricky one, less famous than the others. Two transactions both read overlapping data, both write disjoint data, and each write is locally sensible — but together they violate an invariant. Classic example: on-call scheduling. Alice and Bob are both on call. The rule is "at least one doctor must be on call." Both transactions run: "If at least one other doctor is on call, I can go off-call." They both read "yes, the other is on call" and both update themselves to off-call. No one is on call. Each transaction's write was individually fine; the pair violated the invariant.


Write skew cannot be reproduced by any serial execution of the two transactions. MVCC's snapshot isolation is vulnerable to it; serializable isolation prevents it.


### Summary table


| Anomaly | Scenario |
|---|---|
| Dirty read | T2 reads T1's uncommitted write |
| Non-repeatable read | T1 reads, T2 commits update, T1 reads again |
| Phantom read | T1 reads range, T2 commits insert, T1 re-reads |
| Lost update | T1 and T2 both read, both write, second wins |
| Write skew | T1 and T2 read overlap, write disjoint, invariant breaks |


Chapter 14 shows which anomalies each isolation level permits and prevents.


## 13.7 Atomicity Mechanisms — Undo Logs, Preview


Making a transaction **all or nothing** in the presence of crashes is not trivial. Chapter 17 covers the full recovery story. For now, the mechanism in brief:


1. When a transaction modifies a page, the DBMS writes a log record describing the change *before* modifying the page in the buffer pool.
2. The log record is **ahead of** the data page — hence **write-ahead log (WAL)**. The log is always flushed to disk at commit.
3. If the server crashes mid-transaction, recovery reads the log, sees the transaction never reached COMMIT, and **undoes** its effects by applying reverse-updates from the log records.
4. If the transaction reached COMMIT, recovery **redoes** any updates whose data pages did not make it to disk.


This is the skeleton of ACID's A and D. Chapter 17 gives the algorithm (ARIES) and the invariants it maintains.


## 13.8 Isolation Mechanisms — Two Families


Two families of isolation mechanism dominate the industry:


### Lock-based (pessimistic)


Before reading or writing, acquire a lock. Conflicting operations block until the holder commits. Chapter 15.


### Multi-version (optimistic)


Every write produces a new version tagged with the transaction's timestamp. Readers see the version valid at their start time. Writers check at commit for conflicts. Chapter 16.


PostgreSQL uses MVCC primarily (with some locking for write conflicts). MySQL InnoDB uses MVCC for reads and row locks for writes. SQL Server offers both (locking by default, snapshot isolation optional). Oracle uses MVCC. Essentially every modern database uses MVCC for reads; pure 2PL is mostly historical.


## 13.9 Durability Mechanisms — WAL, Preview


Once a transaction commits, its effects must survive crashes. The minimal requirement:


**Before acknowledging COMMIT to the client, force the log to stable storage.**


If every log record is on disk, recovery can reconstruct committed changes by replaying the log. The data pages themselves may lag behind — they get flushed opportunistically. This decoupling lets the database run fast *and* stay durable: one sequential log write per commit beats many random data writes.


The delicate part is what "stable storage" means. Disk write caches, OS page cache, fsync semantics — Chapter 17 turns this into rigorous protocol.


## 13.10 Tradeoffs of ACID


ACID is not free, and alternative systems exist that relax its guarantees for scalability.


### Strict ACID


- Every commit forces a sync. ~100 μs per commit on SSD; ~10 ms on HDD.
- Isolation mechanisms add contention. High-conflict workloads can see throughput drop by factors of 10× when scaling from 1 to 100 concurrent transactions.
- Distribution across nodes requires consensus (2PC, Raft, Paxos), which is slow — we will explore this in Chapter 18.


### The "BASE" alternative — Basically Available, Soft State, Eventually Consistent


Cassandra, DynamoDB, Redis, many NoSQL systems offer weakened consistency in exchange for scale. A write is acknowledged by a quorum of replicas; eventual consistency says that if no new writes arrive, all replicas will eventually agree.


- **Atomicity** is usually per-key, not across keys.
- **Isolation** is weak or absent — reads may see stale versions.
- **Durability** holds once the quorum has acknowledged.


BASE systems run orders of magnitude faster and scale to many more nodes, at the cost of forcing the application to reason about inconsistencies. We will revisit this in Chapter 18's CAP discussion.


### Mixed systems


Modern engines often expose ACID tables alongside relaxed-consistency tables or indexes. Even within a single database, some tables might be replicated with strong consistency and others eventually. The rigid "ACID vs BASE" dichotomy is obsolete; the practical question is what guarantees each operation needs.


### Common Misconception


"ACID databases don't scale." They scale — they just have a cliff. A single node can handle hundreds of thousands of small transactions per second. A replicated cluster with synchronous commit scales linearly in reads but is bounded in writes by the coordinator's commit pipeline. Distributed ACID databases (CockroachDB, Spanner, YugabyteDB) get most of ACID's promises across nodes with careful engineering. The cost is latency: a commit that synchronously replicates takes 5–10 ms instead of 500 μs.


## 13.11 Transactional Boundaries in Real Systems


Knowing *where* to put transaction boundaries is application design, not database science. A few rules of thumb:


- **One logical operation = one transaction.** Transfer money, submit order, update user profile — each is one unit.
- **Keep transactions short.** Long transactions hold locks longer, increase deadlock risk, and block vacuum (PostgreSQL MVCC).
- **Do not call external services from inside a transaction.** If you call an HTTP API while holding row locks, a slow API degrades your entire DB. Write the result to a `pending_tasks` table in one transaction, process externally, commit success in a second transaction.
- **Retry on deadlock abort.** Two transactions that deadlock — one will be aborted by the engine. The application must retry. Application frameworks like Rails and Django generate retry wrappers for this.


This is the working knowledge every backend engineer carries. The next chapter formalizes why deadlocks happen and how they are detected.


## 13.12 Thread A Check-In


Back in the university registration system, the main transactional case is course enrollment. Thirty seats in a popular course; 500 students trying to enroll the moment registration opens. Each enrollment is:


```
BEGIN;
SELECT seats_remaining FROM Courses WHERE id = 42;   -- read
-- application checks > 0
UPDATE Courses SET seats_remaining = seats_remaining - 1 WHERE id = 42;
INSERT INTO Enrollments(student_id, course_id) VALUES (?, 42);
COMMIT;
```


Without concurrency control, two students who both read "seats = 1" can each proceed through the check and both insert — seats go to -1. With transactions plus the right isolation level plus the right locking, the second transaction either sees "seats = 0" (and rejects) or blocks until the first commits (and then sees 0). Chapter 15 will build out this exact workflow with 2PL.


## 13.13 Exercises


### Concept Check


1. State the four ACID properties in one sentence each.
2. Give an example where a single SQL statement is already atomic without BEGIN/COMMIT, and one where multi-statement atomicity is needed.
3. Describe the lost update anomaly using Thread C's account scenario. Which two database operations are the culprits?
4. Distinguish non-repeatable read from phantom read. Give an example of each.
5. What is a savepoint, and what problem does it solve?
6. Explain why "serial execution" is always correct but not always acceptable. Under what workloads does it fail to scale?
7. Name two reasons an application should keep transactions short.


### Application Problems


1. Write a SQL transaction (BEGIN...COMMIT) for a "buy item" workflow that decrements inventory, charges a credit, and inserts an Order row. Identify where atomicity is essential and what happens if the middle step fails.


Hint
For each pair of statements, ask: "if a crash happened between these two, what invariant would break?" The middle step (charging a credit) often reaches an external system — note where that complicates the all-or-nothing promise (§13.11 has the rule of thumb).


1. Two transactions update a shared counter with `UPDATE counters SET value = value + 1 WHERE name = 'views'`. Under no-concurrency-control, show a trace where the increment is lost. Then show the trace where both increments land.


Hint
The single-statement UPDATE internally does read-modify-write. Lay out the read of `value` and the write of `value + 1` as separate primitive steps; an interleaving where two reads see the same starting value loses an update. The "both land" trace requires read-write atomicity at the row level.


1. Thread C's banking scenario: propose an application-level protocol (using only the SELECT/UPDATE primitives and no database-provided locks) that prevents lost updates. What weakness remains?


Hint
A version-column / compare-and-swap pattern lets each UPDATE check that nobody else has modified the row since the SELECT. Walk through what `WHERE version = ?` does to the conflicting writer's `rows_affected`. Then ask: what does this approach do when conflicts are *common* — does it gracefully degrade or thrash?


1. Describe a read-heavy workload and a write-heavy workload, and for each, discuss how transaction boundaries should be drawn. Should read-only transactions exist?


2. An application developer forgets to call COMMIT after a failed write and leaves a connection idle. After 4 hours, queries from other clients start to hang. Describe what's likely happening and the fix.


3. Given a transaction that transfers 100 USD from Alice to Bob, sketch the log records (undo + redo) the engine must write. How does commit translate to disk writes in WAL?


Hint
For each UPDATE, a log record needs both a *redo* image (to reapply if the data page didn't reach disk) and an *undo* image (to roll back if the transaction aborts). The commit itself adds one record. What makes commit "durable" is which write must be `fsync`-ed before the client is told "OK"?


1. A distributed application wants to implement idempotent transactions (so retries are safe). Propose a schema change to the `orders` table that lets a retried INSERT detect it is a duplicate. How does this interact with ACID?


### Think Deeper


1. Why does the **Consistency** in ACID feel like a tautology? Articulate what the database does guarantee and what it pushes back onto the application.


2. ACID vs BASE: propose three real applications, one where strict ACID is required, one where BASE is acceptable, one where a mix is best. Justify each choice by the failure modes.


3. Savepoints let an application rollback partial work inside a transaction. Design a workflow in which a savepoint is essential. Could you replicate the same behavior without savepoints? What tradeoff do you accept?


4. Conflict serializability is weaker than view serializability. Describe a schedule that is view-serializable but not conflict-serializable. Why do engines prefer to check the stronger property?


Hint
Construct a three-transaction schedule with a "blind write" — a write that is later overwritten without being read. The conflict graph may have a cycle even though the final state matches a serial order. For the second part, think about what kind of algorithm decides view serializability and how that scales to thousands of concurrent transactions.


1. In Thread C, three concurrent withdrawals of 500 USD each are requested against a 1000 USD balance. Under perfect isolation, how many succeed? What information must the database maintain to guarantee the "correct" answer is the same regardless of timing?


Hint
"Perfect isolation" means *some* serial order. Across the six possible orderings of three transactions, how many of the 500 USD withdrawals would succeed? Then ask: which version of the balance must each transaction see at decision time, and what mechanism ensures it sees that version even under concurrent execution?


1. The ACID abstraction hides an enormous amount of machinery — locks, versioning, WAL, buffer pool flushing. Pick one other systems abstraction you know (virtual memory, file systems, network sockets) and compare: what does each hide, and at what cost in performance or complexity?


## Chapter Summary


A **transaction** is a unit of work the database treats as atomic, consistent, isolated, and durable — **ACID**. Atomicity ensures all-or-nothing. Consistency ensures integrity constraints are never violated across transaction boundaries. Isolation ensures concurrent transactions produce results equivalent to some serial order. Durability ensures committed transactions survive crashes.


The **lost update**, **non-repeatable read**, **phantom read**, and **write skew** anomalies arise when the database does not enforce isolation. **Serial** execution prevents all of them but has no concurrency. **Serializable** execution preserves concurrency while delivering a result equivalent to some serial order.


Two families of mechanism deliver isolation: **lock-based** (Chapter 15) and **multi-version** (Chapter 16). Both sit atop **WAL** (Chapter 17), which delivers atomicity and durability.


Thread C's banking scenario — two 800 USD withdrawals from a 1000 USD balance — will serve as the running example through the next three chapters, showing how each mechanism prevents the anomalies we cataloged here. Chapter 14 starts by mapping SQL's declared isolation levels to the anomalies they prevent.

© Socratopia — socratopia.app← PreviousQuery OptimizationNext →Isolation Levels•*Thread C — two concurrent withdrawals of 800 from a 1000-balance account — runs through the next three chapters. Want to trace what the balance ends up being with zero concurrency control?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Isolation Levels


The SQL standard defines four isolation levels — READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, and SERIALIZABLE — and every major DBMS implements some subset with some interpretation. The levels are a contract: each level permits a specific set of anomalies and forbids the rest. An application chooses the level that suits its correctness requirement, and the database chooses the mechanism (locking or MVCC) that delivers the contract.


This is where the ACID abstraction gets operational. "Serializable" sounds absolute; real systems charge a real performance tax for it, and the non-serializable levels exist because many applications can tolerate specific anomalies in exchange for throughput. Picking the wrong level silently produces wrong results — money appears, orders duplicate, reports disagree. Understanding the levels is understanding how to trade correctness for performance intentionally.


This chapter walks through each level, maps it to the anomalies of Chapter 13, shows Thread C's banking scenario at each level, and closes with what real engines actually do. We will see that the standard is a simplification, that "REPEATABLE READ" means different things in PostgreSQL and MySQL, and that "SERIALIZABLE" in production has several non-equivalent implementations.


## 14.1 The ANSI SQL Standard — a Matrix


The 1992 SQL standard defined isolation levels by *which anomalies they permit*.


| Level | Dirty Read | Non-Repeatable Read | Phantom Read |
|---|---|---|---|
| READ UNCOMMITTED | Possible | Possible | Possible |
| READ COMMITTED | Prevented | Possible | Possible |
| REPEATABLE READ | Prevented | Prevented | Possible |
| SERIALIZABLE | Prevented | Prevented | Prevented |


Higher levels prevent more anomalies. The SERIALIZABLE row is the strong guarantee of Chapter 13 (equivalent to some serial execution).


### What this table is missing


The standard was written with lock-based implementations in mind. Its three anomalies — dirty, non-repeatable, phantom — are a subset of what can actually happen. The **lost update** and **write skew** anomalies, which we catalogued in Chapter 13, are either invisible in the standard's framing or require a precise interpretation.


Modern databases describe isolation levels more rigorously, often adding extra levels (SNAPSHOT ISOLATION, READ COMMITTED SNAPSHOT) that do not fit cleanly into the ANSI matrix but match what the engine actually delivers.


### Common Misconception


"The standard isolation levels mean the same thing in every database." They do not. PostgreSQL's REPEATABLE READ is actually snapshot isolation (stronger than the standard requires but vulnerable to write skew). MySQL InnoDB's REPEATABLE READ uses next-key locking (also stronger on ranges than the standard requires). SQL Server's REPEATABLE READ is the most faithful to the standard. Writing portable code requires knowing your engine.


## 14.2 READ UNCOMMITTED — Why It Exists, Why You Should Not Use It


### Definition: READ UNCOMMITTED


The weakest level. Transactions may read *uncommitted* data written by other transactions. Dirty reads are allowed.


Imagine T1 writes `balance = 500` and T2 reads `balance` — getting 500 even before T1 commits. If T1 later aborts, T2's read was of data that never officially existed. T2 may have acted on phantom data.


### When is this ever okay?


In a few niche use cases. A dashboard showing "approximate" statistics. A log viewer. A debugger inspecting state. Anywhere the consequences of reading uncommitted data are zero because no one acts on it.


For almost everything else, READ UNCOMMITTED is a footgun. Most databases offer it primarily because the standard requires it. PostgreSQL and SQL Server implement it; MySQL does (with caveats). Some engines (Oracle, Spanner) don't implement it at all — reads are always of committed data in those systems.


### Cost


Near-zero overhead on the read side. No locks, no version chains, no waits. If you really want throughput at any correctness cost, here it is.


### Thread C at READ UNCOMMITTED


Session A begins withdrawal, writes `balance = 200`. Session B reads `balance` — gets 200. B decides "insufficient for 800 USD, reject." A aborts. The true balance was 1000 the whole time. B rejected a legitimate withdrawal because of phantom data.


Or worse: B reads 200, decides it can withdraw 100 USD, writes `balance = 100`. A commits, writing 200. Now the account is at 200 (A's successful commit), and B thinks it has withdrawn 100 USD from a 200 balance to leave 100 — but the engine committed B's write of 100, so actually the balance is 100, even though the correct interleaving should give 100 or 200 depending on order. Data is corrupt.


No one runs a real bank at READ UNCOMMITTED.


## 14.3 READ COMMITTED — The Workhorse


### Definition: READ COMMITTED


Each SELECT statement sees only committed data. Within a transaction, two SELECTs of the same row may see different values if another transaction committed between them. No dirty reads; non-repeatable reads are allowed.


This is the default level in PostgreSQL, Oracle, and SQL Server. In MySQL InnoDB it is an option; the MySQL default is REPEATABLE READ.


### Implementation (lock-based)


Acquire a short-duration **shared lock** to read a row; release it immediately after reading. Acquire an **exclusive lock** to write; hold until commit. Dirty reads are impossible because you cannot read a row held by another transaction's exclusive lock (you wait). Non-repeatable reads are allowed because the shared lock is released before the transaction ends.


### Implementation (MVCC)


Each statement gets a snapshot at its start. Reads see all versions committed as of that statement. Successive statements in the same transaction see successively newer snapshots. Writes require the writer to see a version no one else has modified since; otherwise the writer blocks or aborts.


> ### Same Contract, Different Engine: Locking vs. MVCC at READ COMMITTED
>
>
> Both implementations deliver the **same observable guarantee** — no dirty reads, non-repeatable reads allowed — but through completely different mechanisms and operational profiles:


> |  | Lock-based READ COMMITTED | MVCC READ COMMITTED |
|---|---|---|
| **How reads work** | Acquire short shared lock, release immediately | Read from statement-start snapshot; no lock at all |
| **How writes work** | Acquire exclusive lock; hold until commit | Write new version; conflict detected at commit |
| **Reader blocks writer?** | Briefly — shared lock held only during the read, then released; writer waits only for this short window | No — readers never block writers |
| **Writer blocks reader?** | Yes — reader must wait for the exclusive lock to release | No — reader sees pre-write snapshot immediately |
| **Dirty reads** | Impossible (reader waits for lock) | Impossible (snapshot only contains committed data) |
| **Non-repeatable reads** | Possible (short-duration shared lock released) | Possible (next statement gets a newer snapshot) |
| **Typical engines** | SQL Server default (without RCSI), DB2 | PostgreSQL, Oracle, MySQL (RC mode) |


> The key insight: the **contract** (what anomalies are permitted) is defined by the isolation level. The **mechanism** (locks vs. version chains) is an implementation choice that doesn't change the contract but does change concurrency behavior. Under high read concurrency, MVCC dramatically reduces lock contention — readers never block writers and vice versa. Under high write contention, MVCC may abort and retry transactions rather than blocking; lock-based approaches block instead. Neither is uniformly better; the right choice depends on the workload's read/write ratio and contention pattern.


### Thread C at READ COMMITTED


```
A: BEGIN
B: BEGIN
A: SELECT balance → 1000
B: SELECT balance → 1000
A: UPDATE balance = 200 (acquires exclusive lock)
B: UPDATE balance = balance - 800 → BLOCKS waiting for A's lock
A: COMMIT (releases lock)
B: UPDATE proceeds. B reads current balance = 200, sets it to 200 - 800 = -600. COMMIT.
Final balance: -600
```


Read committed prevents dirty reads but does not prevent lost updates. B's UPDATE eventually ran against the post-A balance, which is correct in a sense — but the application's *decision* to proceed with the withdrawal was made based on B's earlier SELECT of 1000. The result is a balance of -600 USD, which is wrong.


### The SELECT FOR UPDATE escape hatch


To fix this at READ COMMITTED, the application can tell the database to acquire a stronger lock on the SELECT:


```
BEGIN;
SELECT balance FROM Accounts WHERE id = 1 FOR UPDATE;   -- exclusive lock
-- now the row is locked; no other tx can read-for-update or update it
-- application checks, decides
UPDATE Accounts SET balance = balance - 800 WHERE id = 1;
COMMIT;
```


With `SELECT FOR UPDATE`, B would *block* on its own SELECT, not just on the UPDATE. B's SELECT would see the post-A balance of 200, correctly reject the withdrawal, and commit without damage.


### The read-modify-write pattern


`SELECT FOR UPDATE` is the standard way to implement "check and then write" under READ COMMITTED. It manually upgrades the read to a write lock on that row. It is a performance cost — more lock contention — but it is correct, explicit, and widely used.


### Common Misconception


"READ COMMITTED prevents anomalies." It prevents *dirty* reads. It does not prevent lost updates, non-repeatable reads, phantom reads, or write skew. If your application assumes a SELECT's result is still valid after a subsequent UPDATE in the same transaction, you need SELECT FOR UPDATE or a higher isolation level.


## 14.4 REPEATABLE READ — Snapshots and Dragons


### Definition: REPEATABLE READ (standard)


Within a transaction, any row read once will always return the same value on subsequent reads. Non-repeatable reads are prevented. Phantoms — new rows matching a range — are still allowed.


### Implementation (lock-based, faithful standard)


Acquire a shared lock on each row read; **hold** it until commit. Other transactions cannot modify rows you have read. But the lock is on specific *rows*, not on ranges, so new rows matching a range predicate can still appear — phantoms.


### Implementation (MVCC / snapshot isolation)


Every read in the transaction sees a snapshot taken at transaction start. All rows, consistent, throughout the transaction. Phantoms are *also* prevented because new rows inserted by other transactions after your snapshot are invisible.


This MVCC-based REPEATABLE READ is usually called **snapshot isolation** (SI). It's *stronger* than the SQL standard's REPEATABLE READ — SI also prevents phantoms. But SI is *weaker* than serializable — it does not prevent write skew.


PostgreSQL's REPEATABLE READ is snapshot isolation. Oracle's default (kind of — Oracle calls it "READ COMMITTED" but per-statement; "SERIALIZABLE" in Oracle is MVCC snapshot isolation). MySQL InnoDB's REPEATABLE READ is snapshot for reads plus next-key locking for writes.


### Thread C at REPEATABLE READ (with snapshot isolation)


```
A: BEGIN (snapshot s_A)
B: BEGIN (snapshot s_B)
A: SELECT balance → 1000 (from snapshot s_A)
B: SELECT balance → 1000 (from snapshot s_B)
A: UPDATE balance = 200 (new version tagged A)
B: UPDATE balance = balance - 800 (uses balance=1000 from s_B)
B tries to commit → DETECTS write-write conflict (A already modified this row)
B aborts. Application retries.
A: COMMIT succeeds.
B: (retry) BEGIN (snapshot s_B2) → sees 200 → insufficient funds → correctly rejects.
```


Snapshot isolation catches the lost update by aborting the second transaction. The application must retry. The final balance is correct: 200 after A's withdrawal; B's second attempt is correctly rejected.


This is a fundamentally different correctness guarantee: **optimistic concurrency**. Rather than blocking (locks), SI lets both transactions proceed on private snapshots, then aborts conflicts at commit.


### Write skew in SI


SI is not serializable. It cannot detect **write skew**: two transactions read overlapping rows and write *disjoint* rows. The write-write conflict check does not fire because neither tx modifies the other's written rows.


Classic on-call example:


```
T1: SELECT COUNT(*) FROM oncall WHERE on_duty = TRUE; → 2
T1: UPDATE oncall SET on_duty = FALSE WHERE doctor = 'Alice';  -- because 2 > 0
T2: SELECT COUNT(*) FROM oncall WHERE on_duty = TRUE; → 2 (Alice's update not yet visible)
T2: UPDATE oncall SET on_duty = FALSE WHERE doctor = 'Bob';    -- because 2 > 0
Both commit. Now on_duty count = 0. Invariant violated.
```


Neither T1 nor T2 modified a row the other modified. The conflict check finds nothing. Both commit. Invariant breaks.


This is a real, not hypothetical, class of bug. The `SELECT ... FOR UPDATE` pattern does not fix it unless you know exactly which rows to lock in advance.


### Common Misconception


"Snapshot isolation means serializable." It doesn't. Snapshot isolation prevents four of the five anomalies (dirty, non-repeatable, phantom, lost update) but not write skew. For the remaining 5%, you need true serializability.


## 14.5 SERIALIZABLE — The Gold Standard


### Definition: SERIALIZABLE


The execution is equivalent to some serial ordering of the transactions. All anomalies are prevented, including write skew.


### Implementation A: Strict two-phase locking (2PL)


Every row a transaction reads or writes is locked, and locks are held until commit. Ranges read are protected by **predicate locks** (rare — see Chapter 15 for why they are expensive to implement) or **next-key locks** (common) to prevent phantoms. This is pessimistic; contention grows quickly.


> ### Definition: Next-Key Lock
>
>
> A **next-key lock** on B-tree index entry `k` is the combination of two parts:


> 1. A record lock on the row with key `k`.
2. A gap lock on the open interval (`prev_key`, `k`) — the empty space between `k` and the previous existing index entry.


> In plain language, a next-key lock locks a row plus the "slot" immediately before it. If a transaction reads all rows with `balance > 500`, the engine takes next-key locks on every matching index entry *and* on the gaps between them. A concurrent `INSERT` of a new row with `balance = 600` would need to place the new entry in one of those gaps — but the gap is locked, so the insert blocks until the reader commits. This is how InnoDB prevents phantoms without implementing full predicate locking.


> Next-key locks work because B-tree indexes impose a total order on keys: the "gap before `k`" is a well-defined interval, unlike an arbitrary predicate ("all salaries > X AND department = Y") which would require scanning all held locks on every insert. The cost comparison that matters is **per insert**:


> - **Predicate locks**: each insert must evaluate *every* held predicate against the new row to decide conflict — **O(n) per insert** where n is the number of held predicate locks in the system.
- **Next-key locks**: each insert performs a B-tree probe to check whether it falls into a locked gap — **O(log N) per insert** where N is the index size, independent of how many locks are held.


> A range scan that takes k next-key locks pays O(k log N) total at acquisition time, but the per-insert cost for concurrent writers remains O(log N). That decoupling — "acquisition scales with the reader, conflict-check scales with the index" — is what makes next-key locking viable in production.


> The tradeoff: next-key locks are coarser than strictly necessary (they lock the whole gap, not just the subrange the predicate would actually cover), so concurrency suffers on heavily contended ranges.


Databases using 2PL for SERIALIZABLE: older SQL Server (before snapshot was default); some configurations of DB2.


### Implementation B: Serializable Snapshot Isolation (SSI)


Extend snapshot isolation with a check for "dangerous structures" in the conflict graph. If the engine detects that two concurrent transactions could have caused write skew, it aborts one. No locks acquired for reads; only conflict detection at commit.


Databases using SSI: PostgreSQL (since 9.1), MySQL InnoDB (via explicit lock), CockroachDB.


### Thread C at SERIALIZABLE


Identical to REPEATABLE READ for this example — snapshot isolation already catches the lost update. But for the on-call scenario, SSI detects the dangerous read-write pattern and aborts one of the two transactions. Write skew prevented.


### Cost of SERIALIZABLE


- 2PL: many locks, possible deadlocks, reduced concurrency.
- SSI: extra bookkeeping per read, occasional aborts, higher retry rate on high-contention workloads.


Both implementations can see 2–10× throughput drops under high concurrency versus READ COMMITTED. For low-contention, single-key workloads, the cost is usually minimal.


### When to actually use it


- Financial transactions where write skew would be catastrophic.
- Inventory systems where "we have enough stock" is a cross-row invariant.
- Unique constraint enforcement across tables.


Most applications default to READ COMMITTED + SELECT FOR UPDATE and use SERIALIZABLE for the few transactions that really need the stronger guarantee. Very few applications run globally at SERIALIZABLE.


## 14.6 The Per-Engine Reality


### PostgreSQL


- READ UNCOMMITTED: maps to READ COMMITTED (no true dirty reads in Postgres).
- READ COMMITTED (default): snapshot per statement.
- REPEATABLE READ: snapshot isolation.
- SERIALIZABLE: SSI.


Postgres's snapshot-based implementation means *reads never block writes and writes never block reads* for the common case. The cost is visible: long-running transactions prevent VACUUM from reclaiming dead rows, and some workloads see catastrophic bloat.


### MySQL InnoDB


- READ UNCOMMITTED: true dirty reads.
- READ COMMITTED: consistent reads see snapshot at each SELECT.
- REPEATABLE READ (default): snapshot at first read, next-key locking for phantoms on writes.
- SERIALIZABLE: treats all SELECTs as SELECT FOR SHARE.


InnoDB's REPEATABLE READ is stronger than the ANSI standard on ranges (next-key locks prevent phantoms for inserts) but does not guarantee full serializability — write skew is still possible at RR. Serializable requires explicit SERIALIZABLE and is noticeably slower.


### SQL Server


- READ COMMITTED (default, locking-based).
- READ COMMITTED SNAPSHOT (option, MVCC-based like Postgres's READ COMMITTED).
- REPEATABLE READ (locking-based, ANSI-faithful: non-repeatable prevented, phantoms possible).
- SNAPSHOT (MVCC, like Postgres's REPEATABLE READ).
- SERIALIZABLE (full locking with range locks; expensive).


SQL Server supports *both* lock-based and MVCC-based for READ COMMITTED and REPEATABLE READ, depending on database settings. A migration between them can silently change behavior.


### Oracle


- READ COMMITTED (default, MVCC-based, per-statement snapshots).
- SERIALIZABLE (MVCC snapshot isolation — *not* true serializable; write skew is possible).
- READ ONLY (no writes allowed, consistent-read of a snapshot).


Oracle calls MVCC snapshot isolation "SERIALIZABLE," which is widely understood to be non-standard and occasionally confusing. No true serializable guarantee is built in; application-level locking is required for write-skew-free operation.


### SQLite


- DEFERRED / IMMEDIATE / EXCLUSIVE transactions — really a coarse-grained locking scheme.
- SQLite is effectively serializable by construction (one writer at a time in the shared-memory journal; WAL mode allows concurrent readers).


### Summary of defaults


| Engine | Default Level | Implementation | Verified as of |
|---|---|---|---|
| PostgreSQL | READ COMMITTED | per-statement MVCC snapshot | 16 (2026) |
| MySQL InnoDB | REPEATABLE READ | MVCC + next-key locks | 8.4 (2026) |
| MariaDB | REPEATABLE READ | MVCC + next-key locks | 11.4 (2026) |
| Oracle | READ COMMITTED | per-statement MVCC snapshot | 23c (2026) |
| SQL Server | READ COMMITTED | locking (RCSI optional) | 2025 GA |
| SQLite | SERIALIZABLE | coarse-grained locking | 3.45 (2026) |
| CockroachDB | SERIALIZABLE | SSI on top of RocksDB | 24.1 (2026) |


**Version note.** Isolation-level defaults and the exact semantics of each level have changed historically. PostgreSQL's SSI arrived in 9.1 (2011); SQL Server's read-committed-snapshot isolation (RCSI) was introduced in 2005 but remains opt-in; MySQL's default was SERIALIZABLE pre-3.23 before being relaxed to REPEATABLE READ. **Always verify your engine's version-specific documentation** rather than relying on any textbook's table — this one included.


The defaults matter because most applications never change them. If you inherit a system, check the default first.


## 14.7 Thread C End-to-End Trace


Let's now run Thread C against each level concretely.


### Setup


```
CREATE TABLE Accounts (id INT PRIMARY KEY, balance INT);
INSERT INTO Accounts VALUES (1, 1000);
```


Session A and Session B each attempt:


```
BEGIN;
SELECT balance FROM Accounts WHERE id = 1;       -- statement 1
-- application checks balance >= 800
UPDATE Accounts SET balance = balance - 800 WHERE id = 1;  -- statement 2
COMMIT;
```


### READ UNCOMMITTED (hypothetical in PostgreSQL, real in MySQL)


Both see 1000 in the SELECT even after the other's UPDATE. Lost update or double-withdrawal both possible. Incorrect.


### READ COMMITTED


Depending on interleaving:


- If one finishes UPDATE-COMMIT before the other reads, the other sees 200 and correctly rejects.
- If both read 1000 first and then both UPDATE, the second UPDATE blocks (locking implementations) until the first commits, then decrements from 200 to -600.


The row-level write lock serializes writes but does not protect against read-modify-write races. The application's logic is at fault; the database did what was asked.


Fix: add `SELECT FOR UPDATE` on statement 1. Now the second transaction blocks on the SELECT and, after the first commits, sees 200.


### REPEATABLE READ / SNAPSHOT ISOLATION (PostgreSQL)


Both see 1000 in the SELECT (snapshots at transaction start).
First UPDATE writes; commits.
Second UPDATE is a snapshot-isolation conflict: the row was modified after the second transaction's snapshot. PostgreSQL raises `could not serialize access due to concurrent update`. The second transaction aborts; application retries.


On retry, the second transaction's snapshot is newer; SELECT sees 200; application rejects.


This is the correct behavior *without* requiring SELECT FOR UPDATE. Snapshot isolation converts lost updates into retryable errors.


### SERIALIZABLE (SSI in PostgreSQL)


Same as REPEATABLE READ for this narrow case. For write-skew scenarios, SSI additionally aborts conflicting transactions.


### Conclusion


For Thread C's simple lost-update problem, REPEATABLE READ on PostgreSQL is sufficient. READ COMMITTED is sufficient *if* the application adds SELECT FOR UPDATE. SERIALIZABLE is overkill here but essential for write skew in other scenarios.


## 14.8 Choosing an Isolation Level in Practice


### The decision tree


1. **Does this transaction only read committed data and never act on a prior read?** READ COMMITTED is fine.
2. **Does it read a value, then update based on the read?** Either (a) use READ COMMITTED with SELECT FOR UPDATE, or (b) use REPEATABLE READ / SNAPSHOT ISOLATION and retry on conflict.
3. **Does it enforce a cross-row invariant (e.g., "at least one doctor on call")?** SERIALIZABLE.
4. **Is this a long-running report that must see a consistent snapshot?** REPEATABLE READ or SNAPSHOT.
5. **Is this a financial transaction?** SERIALIZABLE, ideally. If performance forbids, extensive application-level locking with audit trails.


### Retrying aborted transactions


Any optimistic scheme requires the application to retry on conflict. Real frameworks:


```
# Preconditions:
#   1. All work inside the `with` block must be idempotent OR have no
#      side effects outside the database transaction.
#   2. The database transaction must roll back cleanly on
#      SerializationError — verify your driver does this automatically.
# If either is false, do NOT use this retry pattern.

import random, time

for attempt in range(5):
    try:
        with db.transaction(isolation='SERIALIZABLE'):
            # ... work ...
        break
    except SerializationError:
        time.sleep(random.uniform(0.005, 0.05) * (2 ** attempt))  # jittered backoff
        continue
else:
    raise RetryExhausted("too many retries")
```


> **ORM exception mapping for SerializationError (SQLSTATE 40001).** Each ORM surfaces `SQLSTATE 40001` under a different class: **SQLAlchemy** raises `sqlalchemy.exc.OperationalError` with `pgcode == '40001'` (check `e.orig.pgcode`); **Django** raises `django.db.utils.OperationalError` (or wraps it in `TransactionManagementError` if caught inside `@transaction.atomic`). **psycopg2** directly raises `psycopg2.errors.SerializationFailure`. Look up the exception class your ORM or driver uses before writing the retry handler — catching the wrong exception class will silently swallow non-serialization errors or miss the ones you intend to catch.


> **Idempotency is a precondition, not a suggestion.** The transaction body must be safe to re-execute. Common violations:


> - > **External side effects inside the transaction block**: sending an email, calling a payment gateway, pushing to a message queue. These effects happen *before* the transaction commits, so they are not rolled back when the transaction aborts — but the retry will trigger them again. Result: duplicate emails, double charges. **Move all external side effects outside the retry loop**, or use the transactional outbox pattern (Chapter 22).


>
- > **Non-deterministic inputs read outside the transaction**: reading `now()` in Python and passing it as a parameter means each retry sees a slightly later timestamp. Sometimes acceptable, sometimes silently wrong.


>
- > **Application-level state mutation**: e.g., appending to a Python list inside the block. On retry, the list grows again. Reset any mutable state at the top of each attempt.


>


> Retry storms can form if 100 clients all retry simultaneously. **Exponential backoff with jitter** (shown above) is mandatory for production code — without it, the synchronization of retries keeps contention high and can collapse throughput.


### Mixed levels in one application


Most real applications use several levels. Reports at REPEATABLE READ (consistent snapshot). OLTP at READ COMMITTED (throughput). Financial at SERIALIZABLE. The database API typically allows per-connection or per-transaction control:


```
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
BEGIN;
...
COMMIT;
```


### Common Misconception


"Use the highest isolation level to be safe." The performance penalty at SERIALIZABLE can be 2–10× and the retry rate on high-contention workloads can be 10–50% of all commits. Always starting at SERIALIZABLE is wasteful. Intentional, per-transaction choice is the discipline.


## 14.9 Thread A Check-In


Back at the university, the enrollment workflow:


```
BEGIN;
SELECT seats_remaining FROM Courses WHERE id = 42;
-- app checks > 0
UPDATE Courses SET seats_remaining = seats_remaining - 1 WHERE id = 42;
INSERT INTO Enrollments(student_id, course_id) VALUES (?, 42);
COMMIT;
```


At READ COMMITTED without SELECT FOR UPDATE: seats can go negative. Two students read "1 seat left," both decrement, seat count becomes -1.


At READ COMMITTED with `SELECT ... FOR UPDATE`: the second student blocks on the SELECT until the first commits. Then reads 0, correctly rejects. This is the classic fix.


At REPEATABLE READ (SI): the second student reads 1, tries UPDATE, gets serialization error, retries. On retry, sees 0, rejects.


At SERIALIZABLE: identical to REPEATABLE READ for this case; write skew doesn't apply here (single-row invariant, not cross-row).


The right choice for the university system: READ COMMITTED + SELECT FOR UPDATE if you want predictable throughput; REPEATABLE READ with retry if you want cleaner application code and can tolerate occasional retries. Both are correct.


## Tradeoffs Summary


- **Higher isolation levels trade throughput for correctness guarantees.** Each step from READ COMMITTED toward SERIALIZABLE prevents more anomalies but adds lock contention or abort retries; production benchmarks show 2–10× throughput drops when running globally at SERIALIZABLE versus READ COMMITTED.
- **Snapshot isolation trades blocking for retry storms.** Readers and writers never block each other under SI, but two concurrent writers to the same row both proceed until commit-time conflict detection aborts one — under high contention the retry rate can swallow the throughput gain.
- **`SELECT FOR UPDATE` trades concurrency for predictable serialization.** Upgrading the read to a write lock at SELECT time eliminates the lost-update race without raising the isolation level, but every concurrent reader on that row now blocks instead of running optimistically.
- **Snapshot isolation prevents four anomalies but trades away protection against write skew.** SI catches dirty/non-repeatable/phantom/lost-update via per-row conflict detection, but cross-row invariants (the on-call doctor example) require SSI or explicit locking — and few developers know to ask for them.
- **Application-level retry trades engine-side simplicity for application complexity.** MVCC retry on `SerializationFailure` keeps the engine fast and lock-free, but the application now needs idempotent transaction bodies and exponential-backoff jitter — failures of either preconditions silently corrupt data.
- **Per-engine semantics trade portability for engine-specific optimization.** PostgreSQL's REPEATABLE READ is SI; MySQL InnoDB's is SI plus next-key locks; Oracle calls SI "SERIALIZABLE." Each choice is sensible in isolation, but code that relies on one definition behaves differently when ported.


## 14.10 Exercises


### Concept Check


1. State in one sentence each: dirty read, non-repeatable read, phantom read, lost update, write skew.
2. Fill in the ANSI matrix: for each of the four levels, which of the first three anomalies does it allow?
3. Why does "SERIALIZABLE" in Oracle not mean the same thing as "SERIALIZABLE" in PostgreSQL?
4. What is snapshot isolation? Is it a named SQL level?
5. Describe what SELECT FOR UPDATE does and when an application needs it.
6. Why does snapshot isolation fail to prevent write skew?


### Application Problems


1. Your application is a ticket-booking system. Each seat can be booked by at most one customer. Write the transactional code for booking a seat (a) under READ COMMITTED + SELECT FOR UPDATE, and (b) under REPEATABLE READ with retry. Which is more efficient under low contention? High contention?


Hint
For the efficiency question, think in terms of "wasted work per success." Under low contention, optimistic retry rarely retries — almost all attempts succeed. Under high contention, what is the expected number of retries before a transaction wins, and how does that compare to time spent blocked on a lock?


1. A reporting query on PostgreSQL produces inconsistent totals between different queries in the same transaction. Diagnose: what isolation level is it running at? What should it run at?


2. Two concurrent transactions both execute:


```
UPDATE Accounts SET balance = balance + 100 WHERE id = 1;
```


Does this UPDATE need any isolation-level protection to be correct? What about under READ UNCOMMITTED?


3. Write a transaction that moves 50 USD from account A to account B. Explain which isolation level is sufficient and why.


4. The classic "on-call doctor" write-skew example. Write the two conflicting transactions in SQL, run them at REPEATABLE READ, and explain why they both succeed. Rewrite using SELECT FOR UPDATE to prevent the anomaly without upgrading to SERIALIZABLE.


Hint
SI's write-write conflict check fires only when two transactions write the *same* row. Note that Alice's update and Bob's update touch disjoint rows. To force serialization, the SELECT FOR UPDATE must lock the rows that the *other* transaction will need to read for its decision — what set of rows is that?


1. An ORM generates the following sequence for a checkout:

```
SELECT * FROM Cart WHERE user_id = 42;
-- ... application logic ...
UPDATE Cart SET checked_out = true WHERE user_id = 42;
```


Under READ COMMITTED, what race condition could occur if a user double-clicks "checkout"? Propose a fix.


Hint
Two near-simultaneous sessions both read the cart with `checked_out = false`, both decide to charge, both run the UPDATE — what gets charged twice? The fix should make sure only one of the two SELECTs proceeds; you have several options (FOR UPDATE, conditional UPDATE, idempotency token).


1. A banking application uses READ COMMITTED. The audit team reports occasional "balance mismatches" where the sum of all account balances changes between two back-to-back SELECT SUM() queries in a reconciliation script. Why does this happen? What is the correct isolation level for the reconciliation?


Hint
At READ COMMITTED, each statement gets a fresh snapshot. Imagine a transfer transaction commits between the script's first and second SUM(). What does the report need: a single snapshot for the entire script, or fresh data per statement? §14.4 names the level that gives one consistent snapshot for the whole transaction.


### Think Deeper


1. Snapshot isolation lets reads never block writes and writes never block reads. But the cost is "aborts on conflict." Under what workload pattern does snapshot isolation outperform 2PL? Under what pattern does 2PL win?


Hint
Frame the comparison as "wait time vs wasted work." When conflicts are rare, optimistic SI almost never aborts — every transaction's work counts. When conflicts are frequent, what fraction of SI transactions get aborted, and how much CPU does that throw away? 2PL serializes them through a queue rather than retrying.


1. Serializable Snapshot Isolation (SSI) detects dangerous structures at commit time and aborts one transaction. Sketch why this is sufficient (no false negatives) and why it produces false positives (unnecessary aborts). How do engines tune the tradeoff?


2. MySQL's default isolation level is REPEATABLE READ; PostgreSQL's is READ COMMITTED. Each choice reflects a philosophy. Name one workload style that fits each default and identify applications where switching the default would be catastrophic.


3. A long-running analytical transaction at REPEATABLE READ holds a snapshot open for hours. In PostgreSQL, this prevents VACUUM. Explain the cascade of performance problems this causes and propose two mitigations.


4. The SQL standard's isolation levels are defined by "anomalies permitted." Adya (2000) argues this is inadequate because the definitions are phenomenological, not operational. Describe a scenario where two engines both claim "SERIALIZABLE" but produce different results, and argue why this isn't technically a bug.


Hint
"Equivalent to *some* serial order" leaves freedom: two engines can pick different serial orders for the same concurrent input. Construct two transactions whose outcomes differ depending on which one "logically went first," then note that both serial orders are valid serializations.


1. Consider a read-only transaction under SERIALIZABLE. How much conflict detection does the engine still need to do? Why can't we always assume read-only transactions are free?


2. Thread C's bank scenario at READ COMMITTED + SELECT FOR UPDATE: trace in detail, including which lock types are acquired and when they are released. Then explain why this is equivalent (for this scenario) to REPEATABLE READ in PostgreSQL.


## Chapter Summary


**Isolation levels** are contracts: each level permits specific anomalies. **READ UNCOMMITTED** permits dirty reads and is almost never what you want. **READ COMMITTED** prevents dirty reads and is the default in most engines; non-repeatable reads, phantoms, and lost updates are possible without `SELECT FOR UPDATE`. **REPEATABLE READ** as ANSI defines it prevents non-repeatable reads; as most MVCC engines implement it, it is actually **snapshot isolation**, stronger on phantoms, weaker than serializable on write skew. **SERIALIZABLE** prevents all anomalies, either through strict 2PL or through Serializable Snapshot Isolation.


Each real engine interprets the standard differently. **PostgreSQL** defaults to READ COMMITTED and offers SSI. **MySQL InnoDB** defaults to REPEATABLE READ with next-key locking. **SQL Server** offers both lock-based and MVCC variants per setting. **Oracle** calls its snapshot isolation "SERIALIZABLE" without preventing write skew.


Thread C's banking scenario is correctly handled by (a) READ COMMITTED + `SELECT FOR UPDATE`, or (b) REPEATABLE READ with application-level retry, or (c) SERIALIZABLE. The right choice depends on contention, latency, and whether cross-row invariants matter.


Chapter 15 opens the lock-based implementation: how does 2PL actually acquire, hold, release, and detect deadlocks on locks? Chapter 16 opens MVCC: how does an engine version-stamp rows and let readers and writers not block each other?

© Socratopia — socratopia.app← PreviousTransactions and ACIDNext →Lock-Based Concurrency Control — Two-Phase Locking•*Thread C plays out differently at every level — from lost update to correct rejection. Want to trace the balance at each isolation level side by side and see exactly where the protection kicks in?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Lock-Based Concurrency Control — Two-Phase Locking


Chapter 14 gave the isolation contracts. Chapter 15 shows one way to implement them: **locks**. Every transaction, before it reads or writes a data item, acquires a lock. Conflicts are resolved by making one transaction wait. When the holding transaction finishes, its locks are released, and waiting transactions proceed.


Locking is the pessimistic family of concurrency control. Its central invariant, **two-phase locking (2PL)**, is both simple to state and surprisingly subtle to get right. This chapter walks through 2PL, its strict variant (SS2PL, the one real systems actually use), the lock-mode lattice, predicate and next-key locks for range protection, deadlock detection and prevention, and the performance-tuning work that deadlock-heavy workloads impose on production teams.


We will see why InnoDB's row-level locking is so much more scalable than MySQL's ancestral table-level locking. We'll see why a "SELECT FOR UPDATE" is the right bullet to load for Thread C's two-user-one-account scenario. And we'll see, finally, why locking alone cannot deliver good throughput for read-heavy OLTP — motivating Chapter 16's MVCC.


## 15.1 Locks — Shared, Exclusive, and Compatibility


### Definition: Shared lock (S)


A lock held by a transaction that intends to *read* a data item. Multiple transactions can hold shared locks on the same item simultaneously.


### Definition: Exclusive lock (X)


A lock held by a transaction that intends to *modify* a data item. Exclusive locks are incompatible with all other locks: only one transaction can hold an X lock at a time, and no other transaction may hold even an S lock on the same item.


### Lock compatibility matrix


| Holding/Requesting | S (Shared) | X (Exclusive) |
|---|---|---|
| S | Compatible | Blocked |
| X | Blocked | Blocked |


When a transaction requests a lock and the matrix shows "Blocked," the request waits in a queue until compatible. Queues are typically FIFO with aging to prevent starvation.


### What a "lock" actually is


In implementation, a lock is a data structure — usually an entry in an in-memory **lock table** keyed by the data-item identifier. Each entry records: current holders (a list of `(transaction_id, mode)` pairs), queue of waiters, and metadata for deadlock detection. Lock-table operations happen under fine-grained mutexes — the lock table itself is one of the hottest data structures in the DBMS.


### Granularity


Locks can protect items at various granularities:


- **Row-level**: lock individual rows. High concurrency, high overhead (many locks).
- **Page-level**: lock individual pages. Medium concurrency, less overhead.
- **Table-level**: lock entire tables. Low concurrency, trivial overhead.


Modern engines primarily use row-level locking. InnoDB's row locks are one of its historical selling points over MyISAM's table locks. But row locks do not scale indefinitely — a transaction modifying millions of rows can exhaust the lock table. **Lock escalation** (row → page → table) is an engine-level optimization.


### Common Misconception


"Row-level locks are always better than table-level locks." Row-level locks cost memory per-row and CPU per-acquire. For a query that modifies 10 million rows, acquiring 10 million row locks is slower than taking one table lock. Engines escalate. The right granularity is workload-dependent.


## 15.2 Two-Phase Locking (2PL)


### Definition: Two-Phase Locking


A locking protocol in which every transaction acquires all its locks before releasing any. Each transaction proceeds through two phases: a **growing phase** where it only acquires locks, and a **shrinking phase** where it only releases them. Once shrinking begins, no new locks may be acquired.


The protocol is elegant because it implies **serializability**: the order in which transactions enter the shrinking phase is a valid serial order equivalent to the concurrent execution. Formal proof appears in Bernstein et al. 1987.


### Example


```
T1: BEGIN
T1: LOCK-X(A)      -- growing
T1: LOCK-X(B)      -- growing
T1: READ(A), WRITE(A), READ(B), WRITE(B)
T1: UNLOCK(A)      -- shrinking begins
T1: UNLOCK(B)      -- shrinking
T1: COMMIT
```


Note that T1 cannot LOCK-X any additional item after the first UNLOCK. If the application says "oh, I also need C," that is a protocol violation.


### Why two-phase implies serializability


Intuition: if T1 releases a lock on item A, and T2 then acquires and writes A, T2 *follows* T1 in any equivalent serial order. T1 cannot subsequently read T2's writes because T1 is already in shrinking phase — no new locks allowed. The order "release before acquire" creates a consistent dependency graph, and the graph is acyclic by induction.


### Problem: cascading aborts


Basic 2PL allows releasing locks before commit. If T1 releases its lock on A, T2 reads A, and then T1 aborts, T2 read data that never committed. T2 must also abort. If T3 read from T2, T3 also aborts. A **cascading abort**. Not acceptable.


### Strict 2PL (S2PL)


### Definition: Strict Two-Phase Locking


A variant of 2PL in which **exclusive** locks are held until commit or abort. Shared locks may still be released in the shrinking phase.


Eliminates cascading aborts for writes: no one reads uncommitted writes because the writer's X lock is held until commit.


### Strong Strict 2PL (SS2PL)


### Definition: Strong Strict Two-Phase Locking


All locks (both S and X) are held until commit or abort. The simplest and strictest variant.


This is what almost all production databases implement when they do locking. The "shrinking phase" collapses to a single point: commit/abort releases everything at once.


### Thread C at SS2PL


```
A: BEGIN
B: BEGIN
A: LOCK-S(row) (for SELECT)    -- A holds S
A: reads balance = 1000
B: LOCK-S(row) (for SELECT)    -- B also holds S (compatible)
B: reads balance = 1000
A: LOCK-X(row) (for UPDATE)    -- A requests X, but B holds S; A blocks
B: LOCK-X(row) (for UPDATE)    -- B requests X, but A holds S; B blocks
-- Deadlock!
```


Both transactions hold shared locks and each waits for the other to release before it can upgrade to exclusive. Neither can proceed. Engines detect this and abort one.


The fix is `SELECT FOR UPDATE`, which requests X directly instead of S:


```
A: BEGIN
A: LOCK-X(row) via SELECT FOR UPDATE
A: reads balance = 1000
B: BEGIN
B: LOCK-X(row) via SELECT FOR UPDATE → blocks waiting for A
A: UPDATE; COMMIT (releases X)
B: SELECT proceeds, reads balance = 200
B: application correctly rejects; COMMIT.
```


No deadlock, correct result. The intent-based upgrade to X at SELECT time is the standard pattern for write-intention reads.


## 15.3 The Full Lock Mode Lattice


S and X are not the only modes. Real engines use a richer lattice that includes **intention locks** for multi-granularity locking.


### Intention locks


When a transaction plans to modify a row, it should also indicate to the table-level machinery that *some* row in the table is being modified. Otherwise, another transaction that wants to lock the whole table must scan every row's lock state.


**Intention-shared (IS)**: "I plan to read some row in this table."
**Intention-exclusive (IX)**: "I plan to write some row in this table."


The table-level lock is IS or IX before the row-level locks are S or X. Table-scans that need consistent view of the table request S or X at table level — these are blocked by conflicting IX or IS on other rows.


### Extended compatibility matrix


|  | IS | IX | S | SIX | X |
|---|---|---|---|---|---|
| IS | ✓ | ✓ | ✓ | ✓ | ✗ |
| IX | ✓ | ✓ | ✗ | ✗ | ✗ |
| S | ✓ | ✗ | ✓ | ✗ | ✗ |
| SIX | ✓ | ✗ | ✗ | ✗ | ✗ |
| X | ✗ | ✗ | ✗ | ✗ | ✗ |


SIX = Shared + Intention Exclusive: read the whole table, write some rows.


This is the lattice used in SQL Server, DB2, and InnoDB. PostgreSQL has a different set but with the same principle.


## 15.4 Deadlocks


Two or more transactions, each waiting for a lock held by another, form a **deadlock**. Without intervention, they wait forever.


### Detection


The lock manager maintains a **waits-for graph**: a directed graph where an edge $T_i \to T_j$
The DBMS periodically scans the graph for cycles. When a cycle is found, pick a **victim** — usually the transaction with the least work done, or the most recent one — and abort it. Its locks release; the other transactions proceed.


### Prevention


Alternatively, assign each transaction a timestamp at BEGIN. Use one of two protocols:


- **Wait-Die**: if older transaction waits on younger, allow (wait). If younger waits on older, abort younger (die). Older transactions run to completion; younger retry with same timestamp.
- **Wound-Wait**: if older waits on younger, abort (wound) younger. If younger waits on older, wait.


Both prevent deadlock by construction: no waits-for cycle can form because the allowed waits only go one way on the timestamp.


### Timeout


A simpler hack: set a timeout on lock waits. If a transaction waits too long (default: 50–60 seconds in MySQL; configurable in Postgres), abort it. Declares "probably deadlock" rather than proving it.


### What real engines use


- PostgreSQL: deadlock detection via waits-for graph. Default check interval: 1 second. When detected, abort youngest.
- MySQL InnoDB: waits-for graph detection, immediate. `innodb_deadlock_detect` option; when disabled (for throughput), uses timeout only.
- SQL Server: graph-based, very fast. `DEADLOCK_PRIORITY` can tell the engine which transaction to prefer keeping.
- Oracle: graph-based. Deadlock abort is the most common transaction error in high-contention Oracle workloads.


### Common Misconception


"Deadlocks are bugs." Deadlocks are *expected* in high-contention locking systems. The engine detects them and aborts one transaction; the application retries. A well-written application handles `SerializationFailure` errors as a routine event, not an exception. Deadlock *rates*, however, are a red flag: if you see 10% of transactions deadlocking, something structural is wrong (conflicting access order, hot row, missing index forcing lock scans).


## 15.5 Deadlock by Example


Consider two transactions that each transfer money between two accounts, but in opposite directions.


```
T1: transfer from A to B       T2: transfer from B to A
BEGIN                          BEGIN
LOCK-X(A)                      LOCK-X(B)
-- update A                    -- update B
LOCK-X(B)  ← waits on T2       LOCK-X(A)  ← waits on T1
```


Both transactions hold one lock and wait for another. Deadlock. Engine detects; aborts one.


> **Why deadlock is possible at all: locks are acquired incrementally, not atomically.** SQL does not offer a way to request a set of locks as a single atomic operation. Each `UPDATE` or `SELECT FOR UPDATE` in a transaction acquires its locks one at a time, row by row, as the query executes. Between acquiring lock-1 and lock-2, another transaction can slip in and acquire lock-2 first. This incrementality is *the* structural reason deadlocks exist. An atomic "lock both A and B" primitive (as in some database research prototypes) would remove deadlock entirely but is impractical because the full set of locks a transaction will need is rarely known up front — it depends on what rows the queries return.


### The fix: consistent lock order


If every transaction that touches accounts A and B acquires locks in a consistent order (e.g., by primary key ascending), the deadlock cannot form. Both transactions would LOCK-X(A), LOCK-X(B) in that order. The second to arrive waits on both; no cycle.


Many deadlock hotspots in real applications come from inconsistent lock-acquisition orders — sometimes by account ID, sometimes by row order of a SELECT, sometimes by hash-map iteration order. Production codebases adopt conventions (lock by primary key ascending) to avoid them.


### Insertion-order hotspot


Another common pattern: a table where every insert appends to the end of an auto-increment primary key range. InnoDB's next-key locks can cause deadlocks between concurrent inserters that all converge on the "tail" of the index. Solutions: use UUID primary keys (spread inserts), or use a separate sequence with pre-allocated ranges.


## 15.6 Predicate Locks and Phantoms


### The phantom problem


SS2PL on rows prevents non-repeatable read for *existing* rows. But a transaction that ran `SELECT COUNT(*) FROM orders WHERE status='pending'` and got 5 might rerun the same query and get 6 — because another transaction inserted a new row matching the predicate. The newly-inserted row was not among the rows T1 locked; its lock didn't block the insertion.


### Definition: Phantom


A row that satisfies a predicate in one read of a transaction but did not exist in the prior read, due to another transaction's insertion.


Full serializability requires blocking inserts of rows matching the predicate. Three mechanisms.


### Predicate locks


Theoretically beautiful, rarely practical: lock *predicates* rather than rows. When T1 queries `WHERE status = 'pending' AND priority > 5`, it acquires a lock on the predicate itself; any insert or update must check whether the new row matches.


**Why they are expensive.** Suppose at some moment there are `n` held predicate locks across all active transactions. A new `INSERT` arrives. The engine must evaluate **every** held predicate against the new row to decide whether the insert conflicts — an O(n) cost per insert. Worse, the predicates can be arbitrary SQL expressions (including subqueries, function calls, or even user-defined functions), so there is no index-based shortcut; each check is a full expression evaluation. In a busy OLTP system with hundreds of active reader transactions, every insert becomes hundreds of predicate evaluations. This is why predicate locking exists in exactly one mainstream system — PostgreSQL's SSI — and even there it is implemented as approximate *SIREAD* locks on pages/rows rather than as true predicate matching (with some false positives as the cost of the approximation).


By contrast, next-key locks (below) reduce the problem to "does the new row's index key fall in a locked gap?" — an O(log n) B-tree probe instead of O(n) predicate evaluations. That is the practical reason next-key locks won.


### Next-key locks (InnoDB)


A B-tree index stores rows in sorted order. Acquire a lock not only on each row matching the predicate but also on the **gaps between** rows. An insert that would land in a locked gap is blocked.


Example: `SELECT ... WHERE status = 'pending'` on an index on `status`. Locks all "pending" rows *and* the index range on both sides, so an INSERT ... VALUES('pending', ...) would be blocked when it tries to insert into the locked range.


Next-key locks are the reason InnoDB's REPEATABLE READ is stronger than the standard requires. They prevent phantoms on range-based inserts.


### Predicate evaluation at scan time


SQL Server uses "range locks" on the index; PostgreSQL's SSI uses a combination of row-level and page-level "sIRead" locks plus commit-time conflict checking.


### Tradeoff


Next-key locks significantly expand the lock footprint. A single SELECT that scans an index can lock tens of thousands of rows and gaps. Under high insertion load, this is a major contention source. Many engines let you switch between gap locking and non-gap locking (`innodb_locks_unsafe_for_binlog` in older MySQL — note the name "unsafe"; removed in 8.0).


## 15.7 The Performance Cost of Locking


### Throughput under contention


Consider a workload of 1000 concurrent writers, all updating a single hot row. Under SS2PL:


- One transaction holds X.
- 999 wait.
- First commits in 1 ms (fast transaction).
- Next acquires; commits; and so on.
- Throughput: 1000 TPS. Not 1 million TPS despite 1000 clients.


This is the pessimistic locking reality: concurrency is bounded by the rate of the serial critical section. Hot rows — inventory counters, "last ID" sequences, shared counters — are pessimistic locking's Achilles heel.


### Mitigations


- **Counter sharding**: split the hot counter into N sub-counters; aggregate on read. Increment any random sub-counter; contention drops by N.
- **Queue and coalesce writes**: let writes enter a queue; one worker applies them in a single transaction periodically. Trades latency for throughput.
- **Optimistic paths**: switch to MVCC or compare-and-swap when conflicts are rare.


### Lock-free data structures inside the engine


The lock table itself uses lock-free or fine-grained-locking structures. A naive global mutex around the lock table would serialize every lock acquisition, crippling the database. Modern engines use hashed lock tables with per-bucket mutexes, or lock-free hashtables for the read path.


## 15.8 Thread C at SS2PL — Full Trace


```
BEGIN;
SELECT balance FROM Accounts WHERE id = 1 FOR UPDATE;   -- LOCK-X(row(1))
-- read committed balance = 1000
UPDATE Accounts SET balance = balance - 800 WHERE id = 1;
COMMIT;   -- release LOCK-X
```


Session A arrives first: acquires LOCK-X(row 1). Reads 1000. Application sanity-checks. Issues UPDATE (already holds X). Commits. Releases.


Session B arrives next: requests LOCK-X(row 1). Blocks on A's lock. When A commits, B's lock request is granted. B's SELECT re-reads balance = 200. Application checks: 200 &#x3C; 800, rejects. Commits with no changes.


Correct result: balance = 200. The serial equivalent: A ran to completion, then B ran and correctly rejected. No lost update. No phantom. No write skew (not applicable here).


### What if the application used `SELECT` without `FOR UPDATE`?


Under SS2PL both transactions would take S on the row for the SELECT. Compatible (both S). Both read 1000. Now both try to UPDATE, each requesting X. But the other holds S. Deadlock.


Engine detects. Aborts one. That one retries, sees 200 (after the other committed), correctly rejects.


The SS2PL deadlock detection converts the race into a correctness-preserving abort. It is not elegant; it costs two attempts and one aborted transaction. SELECT FOR UPDATE avoids the deadlock by requesting the stronger lock upfront.


## 15.9 Lock Escalation and Contention Management


### Lock escalation


Engines may escalate row locks to page or table locks when a transaction acquires many. SQL Server escalates to table at ~5000 row locks. Reduces lock-table memory but drops concurrency: a table lock blocks *all* other writers.


Lock escalation is one of the sneakier production issues: a routine analytical update that touches 10% of a table escalates, and the entire OLTP system stalls. Partitioning tables, splitting updates into smaller batches, or switching to MVCC reads-around-writes are standard mitigations.


### Optimistic concurrency retrofits


Many applications hit locking performance ceilings and add optimistic logic on top:


```
BEGIN;
SELECT balance, version FROM Accounts WHERE id = 1;
-- application decides
UPDATE Accounts SET balance = ?, version = version + 1
  WHERE id = 1 AND version = ?;   -- fails if someone else updated
IF rows_affected = 0: ROLLBACK and retry
COMMIT;
```


This is **optimistic concurrency via a version column**. The database is still at READ COMMITTED, but the application is implementing its own "compare-and-swap" on the version column. Conflicts are detected at UPDATE time (rows_affected = 0), not at lock acquisition. Under low contention, no locks are held between SELECT and UPDATE; no blocking.


Under high contention, it degrades (lots of retries). But for many real-world OLTP workloads, this pattern outperforms SS2PL + SELECT FOR UPDATE by a significant margin. Application-level optimism, backed by DB-level row-write atomicity, is widely used.


## 15.10 When Locking Is the Right Choice


Despite MVCC's widespread adoption for reads, locks remain essential for:


- **Write-write conflicts** — two concurrent writers to the same row. Even MVCC engines use row-level write locks to serialize these.
- **Foreign-key constraint enforcement** — the parent row must exist; other transactions cannot delete it. Handled by shared row locks on the parent.
- **Index maintenance** — B-tree splits and merges acquire short-lived **latches** (not full locks; they are cheaper) to protect structural modifications.
- **DDL operations** — ALTER TABLE, DROP INDEX take table-level exclusive locks (or in modern engines, "online" versions that use shorter locks with copying).


MVCC does not replace locking; it layers on top. Chapter 16 shows how.


## Tradeoffs Summary


- **Shared locks trade reader-reader concurrency for the cost of an upgrade race.** Multiple S locks on a row let many readers proceed simultaneously, but two readers that each later want to upgrade to X form a classic deadlock — the reason `SELECT FOR UPDATE` exists.
- **SS2PL trades concurrency for the strongest correctness guarantee available from locking.** Holding all locks until commit prevents cascading aborts and yields strict serializability, but the rate of forward progress is bounded by the slowest holder of any contended lock.
- **Finer lock granularity trades lock-table memory for higher concurrency.** Row-level locks let many writers touch the same table, but a transaction that updates 10 million rows can exhaust the lock table — escalation to page or table locks recovers memory at the cost of blocking unrelated writers.
- **Predicate locks trade O(n) per-insert checks for true serializability against phantoms.** Locking arbitrary predicates is theoretically clean, but every INSERT must evaluate every held predicate; this is why next-key locks (an O(log n) B-tree probe) won in production.
- **Next-key (gap) locking trades over-locking for cheap phantom prevention.** Locking the gap before each index entry blocks would-be phantom inserts in O(log n), but it can lock entire ranges that the predicate barely touches, throttling concurrent inserters into the same key range.
- **Deadlock detection trades occasional aborts for liveness without a timestamp scheme.** Periodically scanning the waits-for graph catches real cycles cheaply, but the application must be prepared to retry; the alternative — Wait-Die / Wound-Wait prevention — avoids deadlock entirely at the cost of more aggressive aborts of "wrong-direction" waits.
- **Pessimistic locking trades hot-row throughput for predictable serialization.** SS2PL with `SELECT FOR UPDATE` makes a hot counter run at exactly "1 / commit-time" TPS, no surprise aborts; switching to optimistic compare-and-swap raises the ceiling but introduces retry loops the application must own.


## 15.11 Exercises


### Concept Check


1. State the growing and shrinking phases of 2PL. Why does the protocol imply serializability?
2. What is the difference between 2PL, Strict 2PL, and Strong Strict 2PL?
3. Fill in the basic compatibility matrix for S and X. Explain why two S locks are compatible.
4. Describe what an intention lock is and why it exists.
5. Define deadlock. Describe two mechanisms a DBMS can use to handle it.
6. Explain why `SELECT FOR UPDATE` can prevent a deadlock that a plain SELECT + UPDATE would have caused.
7. What is a next-key lock? What problem does it solve?


### Application Problems


1. Two transactions both execute:

```
UPDATE Inventory SET stock = stock - 1 WHERE product_id = 42;
```


Trace the locks acquired under SS2PL. Does this pair deadlock? What if instead they both issued `SELECT stock FROM Inventory WHERE product_id = 42 FOR UPDATE` first?


Hint
A bare UPDATE goes straight to LOCK-X — there is no S-then-X upgrade race. Compare to a plain `SELECT` followed by `UPDATE`: now both transactions hold S simultaneously and each needs X. Trace which version produces the deadlock pattern from §15.2.


1. Design a banking transfer operation. Two accounts: source and destination. The application calls it with `(from_id, to_id, amount)`. Write the SQL and specify the lock-acquisition order needed to prevent deadlocks between concurrent transfers in opposite directions.


Hint
The deadlock in §15.5 comes from inconsistent lock-acquisition order — T1 locks A then B, T2 locks B then A. The fix is a *total order* every transaction agrees on, regardless of which direction the transfer flows. Sort by primary key before issuing the locks.


1. A high-frequency trading system sees frequent deadlocks at SS2PL. Propose three architectural mitigations, ordering them by implementation cost.


2. `SELECT COUNT(*) FROM Orders WHERE status='pending'` at REPEATABLE READ in InnoDB. What locks does it acquire? How does a concurrent INSERT into Orders behave?


Hint
InnoDB's REPEATABLE READ relies on next-key locking (§15.6) for range-based reads. Trace what gets locked: not just the matching index entries, but also the gaps between them. A concurrent INSERT must place its new row in some gap — what happens if that gap is locked?


1. Under SS2PL, a long analytical query running for 10 minutes acquires many shared row locks. Describe three different problems this could cause.


2. An application uses the optimistic pattern with a version column. Describe a scenario where it can produce a lost update if the application doesn't check `rows_affected`.


3. For Thread A's enrollment workflow, write the SQL with explicit locking at SS2PL to handle the "30 seats left, 500 students clicking" scenario. Verify no lost seats are possible.


Hint
The race is between read and check — the application reads `seats_remaining`, then decides, then writes. To make the read part of the same exclusive critical section as the write, request the X lock at SELECT time. Then trace what the 31st student sees and how the engine guarantees they see it.


### Think Deeper


1. Why does SS2PL guarantee strict serializability (in fact, the stronger "order-preserving serializability" where commit order matches lock order)?


2. A real lock manager must handle millions of lock requests per second. Describe the structure of a lock table you would design. Where would the hot contention be, and how would you mitigate it?


3. Consider a workload where writes are rare (1% of transactions) but reads are very frequent (99%). Compare SS2PL and MVCC. How does SS2PL behave? Why is MVCC so much better here?


Hint
Even if writes are 1%, what does an SS2PL X lock do to the 99% of readers that touch the same row at the same time? Then ask: what does MVCC do differently for those readers — do they wait, or do they see an older version?


1. Design a deadlock detection algorithm that runs in O(V + E) time on the waits-for graph. When should it run: continuously, periodically, or on-demand? What are the tradeoffs?


2. SS2PL holds all locks to commit. Some theoretical protocols (basic 2PL, strict 2PL) allow earlier release but have correctness caveats. Discuss one real-world situation where releasing locks early (knowingly accepting cascading aborts) would be a sensible engineering choice. Be specific.


3. Thread C's "two users one account" at SS2PL: identify the minimal change to the schema that would let the engine serialize both transactions without holding row locks. (Hint: think about partition keys or sharding.)


Hint
The contention is structural: one balance row, many writers. What if the balance were *split* across multiple rows whose sum equals the balance? Then reads aggregate across shards, and writers can pick a random shard. Trace what happens if a withdrawal needs more than one shard's worth.


## Chapter Summary


**Locks** serialize conflicting accesses. **Shared** locks permit concurrent reads; **exclusive** locks are acquired for writes and block all other access. The **two-phase locking** protocol (growing then shrinking) guarantees serializability; **Strong Strict 2PL**, the industry standard, holds all locks until commit to prevent cascading aborts.


**Deadlocks** are expected, not pathological: the engine detects them via a waits-for graph and aborts a victim. Applications must handle `SerializationFailure` and retry. Consistent lock-acquisition order across transactions dramatically reduces deadlock rates.


**Next-key locks** and **range locks** prevent phantoms by locking not only rows but index gaps. Different engines implement this differently; InnoDB's implementation is the source of MySQL's REPEATABLE READ being stronger than the ANSI standard.


**Lock escalation**, **intention locks**, and **lock-table design** all exist to manage the memory and contention cost of fine-grained row-level locking at scale. Despite optimizations, locking plateaus: hot rows bottleneck throughput regardless of hardware.


Thread C at SS2PL works correctly with `SELECT FOR UPDATE`: the second withdrawal blocks on the first's lock, reads the post-commit balance, and correctly rejects. Without `FOR UPDATE`, the two transactions deadlock and one is aborted; after retry it reads correctly.


Chapter 16 introduces **MVCC**: a radically different concurrency model where readers never block writers and vice versa, at the cost of multi-version storage and different conflict patterns.

© Socratopia — socratopia.app← PreviousIsolation LevelsNext →Multi-Version Concurrency Control (MVCC)•*Under SS2PL, Thread C's second withdrawal blocks on the lock, reads the post-commit balance, and correctly rejects. Want to draw the lock timeline together and compare with and without SELECT FOR UPDATE?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Multi-Version Concurrency Control (MVCC)


Chapter 15 left us with a tradeoff we could not escape. Strong Strict 2PL is correct but pessimistic: every read acquires a shared lock, every write an exclusive lock, and concurrent reads of a row being updated block until the writer commits. For read-heavy workloads, this is a catastrophe. Ninety-nine percent of queries are reads; under 2PL, each read that touches a hot row queues behind every concurrent write. Throughput collapses even though there is no actual correctness conflict — two readers do not need to block each other, they just need a consistent view.


MVCC (multi-version concurrency control) rethinks this from scratch. Instead of locks, the database keeps **multiple versions** of each row, each tagged with the transaction that created it. Readers see the version valid as of their start time; writers create new versions without removing the old ones. The key property:


**Readers never block writers. Writers never block readers. Write-write conflicts are handled separately — typically with row-level locks.**


This is the concurrency model of PostgreSQL, Oracle, MySQL InnoDB (for reads), SQL Server's snapshot modes, and every modern distributed database. It is the single most important performance innovation in the transaction-processing history of the last 30 years. And it comes with a new set of problems — **bloat**, **vacuum**, **snapshot retention**, **write skew** — that shape the operational reality of every MVCC database.


This chapter explains the mechanism, traces Thread C through the version chain, discusses the engineering tradeoffs, and closes by showing why "Serializable Snapshot Isolation" (SSI) extends MVCC to true serializability.


## 16.1 The Core Idea — Versions, Not Locks


### Definition: Row version


A **row version** is one specific value of a row at a point in time, tagged with the transaction that created it (XMIN) and optionally the transaction that deleted or updated it (XMAX).


A row is not a single tuple in MVCC. It is a **version chain** — a linked list of tuples, from oldest to newest.


```
Account id=1:
  version 1: balance=1000, xmin=T1 (creator), xmax=T3 (deleter)
  version 2: balance=200,  xmin=T3, xmax=null   ← current
```


When T3 updated balance from 1000 to 200, T3 did not overwrite the row. T3 created a new version (balance=200, xmin=T3) and marked the old version as deleted by T3 (xmax=T3). The old version is still there, readable by any transaction that started before T3 committed.


### Snapshot


Each transaction, at BEGIN time (or at each statement time in READ COMMITTED), gets a **snapshot**: a set of transaction IDs that were committed as of that moment. When the transaction reads a row's version chain, it returns the version whose xmin is in the snapshot and whose xmax is either null or *not* in the snapshot (i.e., "my snapshot saw this created but not deleted").


This is the whole trick. Reads are served from a snapshot; writers never disturb readers; writers create new versions.


### Thread C at MVCC


```
Account id=1, version 1: balance=1000, xmin=T0, xmax=null

A: BEGIN (snapshot S_A = {T0})
B: BEGIN (snapshot S_B = {T0})

A: SELECT balance → 1000 (version 1, xmin=T0 ∈ S_A, xmax=null, visible)
B: SELECT balance → 1000 (same)

A: UPDATE balance = 200
  → creates version 2: balance=200, xmin=T_A, xmax=null
  → updates version 1: xmax = T_A
A: COMMIT

B: UPDATE balance = balance - 800
  → reads current version from B's snapshot = 1000
  → attempts to write new version; discovers version 1 has xmax=T_A
  → T_A is NOT in B's snapshot but IS committed
  → "write-write conflict" detected
  → B aborts with serialization error
```


B retries: new snapshot sees T_A committed, reads version 2 (200), application rejects. No lost update.


Compare with SS2PL from Chapter 15: there, B's UPDATE *blocked* on A's lock and then proceeded with the new value. Here, B's UPDATE *aborts* on conflict detection and the application retries. Different shape; same correctness.


### Common Misconception


"MVCC keeps two copies of each row." MVCC can keep *many* copies of each row — as many as there are overlapping transactions that have seen different versions. After all those transactions complete, the old versions can be garbage-collected. Bloat is real (Section 16.5).


## 16.2 How Versions Are Stored


There are two main approaches.


### In-place plus version chain (PostgreSQL, CockroachDB)


The row's most recent version lives in the heap. Older versions are also in the heap — as extra rows marked with `xmax` pointers. Each version has its own physical location; there is no in-place overwrite.


```
Heap page of Accounts:
  [row 1: balance=1000, xmin=T0, xmax=T_A, next_version_pointer=row 2]
  [row 2: balance=200,  xmin=T_A, xmax=null, next_version_pointer=null]
```


All versions occupy heap space. When none of the live transactions can see a version (it is "dead"), **VACUUM** reclaims the space by marking its slot as free.


Advantages:


- Reads don't need to jump across structures.
- Indexes can point to any version.
- Visibility checks are inline.


Disadvantages:


- Heap bloat: under heavy update load, the heap doubles or triples in size until vacuum catches up.
- Index entries must be updated on update (every secondary index gains a new entry; the old one is dead until vacuumed). Mitigations: heap-only tuples (HOT, PostgreSQL).
- Long-running transactions block vacuum globally.


> **Heap-Only Tuples (HOT) — how PostgreSQL reduces index bloat on updates.** When a row is updated, PostgreSQL normally writes a new version to the heap *and* adds a new entry to every secondary index. HOT avoids the index-write cost when two conditions both hold:


> 1. **No indexed column is changed.** The UPDATE touches only columns that no index covers (e.g., updating a `bio` text field when the only indexes are on `email` and `created_at`).
2. **The same heap page has free space.** PostgreSQL writes the new version on the same physical page as the old one, then stores an intra-page pointer chain: the index continues pointing to the old slot, which redirects to the new one.


> When both conditions hold, a HOT update writes exactly one heap page and zero index pages — dramatically less write amplification on tables with many secondary indexes and updates that avoid indexed columns.


> When either condition fails (the page is full, or an indexed column changes), the update falls back to the normal path: a new heap tuple is written elsewhere, and every secondary index gets a new entry pointing to it. Index entries for the old location remain as dead tuples until vacuum cleans them up.


### Undo-log-based (Oracle, InnoDB, MySQL)


The heap holds only the most recent version. Older versions are reconstructed from the **undo log**: the transaction's record of reverse-operations.


```
Heap:
  balance=200 (most recent)

Undo log for T_A:
  when applied: balance 200 → 1000 (reverse delta)
```


A reader at an older snapshot starts from the current row and applies undo deltas backward until reaching the version visible at its snapshot.


Advantages:


- No heap bloat from versions (though the undo log grows).
- Current reads (snapshot = now) are cheapest.
- Vacuum problem replaced by undo log rotation.


Disadvantages:


- Older snapshots cost more: multiple undo applications.
- Long-running transactions grow the undo segment (Oracle's "ORA-01555 snapshot too old" is the famous failure mode).
- More complex to implement correctly.


Oracle has used undo-log MVCC since the early 1990s; InnoDB adopted it. PostgreSQL's "in-place versions in heap" has distinct operational characteristics. Both are MVCC; the storage tradeoff differs.


## 16.3 Visibility Rules in Detail


When a transaction T, with snapshot S, reads a row version V:


1. If V.xmin is *not* committed (per T's catalog): invisible.
2. If V.xmin is committed but *not in S* (committed after T's snapshot): invisible.
3. If V.xmin is in S (committed and visible to T):
a. If V.xmax is null: visible.
b. If V.xmax is in S: invisible (someone else already deleted or superseded).
c. If V.xmax is not in S: visible.
4. If V.xmin = T itself and V.xmax = T: invisible (T's own in-progress deletion).
5. If V.xmin = T and V.xmax = null: visible (T's own insert).


"In the snapshot" encodes "visible to me": the snapshot is a list of committed-at-snapshot-time transaction IDs, with room for own-transaction adjustments.


### Read Committed vs Repeatable Read


- **READ COMMITTED**: each statement takes a fresh snapshot. Two SELECTs in one transaction can see different versions.
- **REPEATABLE READ / SNAPSHOT**: one snapshot at transaction start, used for all reads.


This is why the same transaction sees different values across statements at READ COMMITTED — the snapshot advances.


### Common Misconception


"MVCC eliminates all conflicts." MVCC eliminates *read-write* conflicts: a reader can read while a writer writes, and neither blocks. **Write-write** conflicts still exist and must be resolved by either aborting one writer (optimistic, PostgreSQL RR) or locking (InnoDB). MVCC is complementary to locking, not a replacement for all of it.


## 16.4 Write-Write Conflicts


Two transactions attempt to update the same row under MVCC.


### InnoDB approach: locks for writes


T1 updates: acquires row-level X lock, writes new version, holds lock until commit.
T2 attempts to update the same row: blocks on T1's X lock (classical 2PL on writes).
When T1 commits: lock released; T2 reads current version, applies its update.


This is **MVCC for reads, 2PL for writes**. The common pattern in industry. Writes are serialized; reads are concurrent.


### PostgreSQL REPEATABLE READ approach: first-committer-wins


T1 updates: creates new version (no lock in read-committed sense, but row-level write lock briefly).
T2 attempts to update: sees T1's new version; discovers a write conflict at commit time.
T2 aborts; must retry.


This is **optimistic concurrency**: concurrent writers proceed without blocking until one commits and forces the other to abort. Throughput wins when conflicts are rare; retry storms happen when conflicts are common.


### SELECT FOR UPDATE under MVCC


`SELECT FOR UPDATE` still acquires row-level write locks in MVCC engines. It is the bridge between "read a value" and "update based on the value" — the lock ensures no one else can modify the row between the SELECT and a subsequent UPDATE. Useful for read-modify-write at READ COMMITTED when you want pessimistic behavior.


## 16.5 Bloat and Vacuum


The existential problem of PostgreSQL-style MVCC: dead versions accumulate.


### Definition: Dead tuple


A row version whose xmax is in the past of every live transaction's snapshot. No one can ever see it again. It occupies space until reclaimed.


### VACUUM


A background process (PostgreSQL's autovacuum) scans tables and reclaims space from dead tuples. Two modes:


- **Regular vacuum**: mark dead slots as free; can be reused by new inserts. Does not shrink table file.
- **Vacuum FULL**: rewrite the entire table, keeping only live tuples. Shrinks the file. Requires exclusive lock; blocks everything.


Autovacuum is tuned to run automatically based on dead-tuple thresholds. Under heavy write workload, autovacuum can fall behind: the table grows faster than vacuum cleans.


### Quantifying Bloat Rate


How fast does dead space actually accumulate? A back-of-envelope calculation:


- A table receiving **100 UPDATE rows/sec** generates 100 dead tuple versions per second (the old version is immediately dead once the transaction commits under READ COMMITTED).
- If each row is 360 bytes (a typical OLTP row), dead space accrues at 100 × 360 = **36,000 bytes/sec = ~36 KB/sec**.
- Over **1 hour** (3,600 seconds): 36 KB × 3,600 = **~130 MB of dead space**.
- Over a **business day** (8 hours without vacuum): ~**1 GB of dead space per table**.


For a large high-write table (e.g., an `events` table at 10,000 writes/sec with 100-byte rows), dead space reaches ~1 GB in **16 minutes** if vacuum doesn't keep up.


This growth is bounded by `autovacuum_vacuum_cost_limit` and the table's dead-tuple threshold (`autovacuum_vacuum_scale_factor`, default 20%). A table must be 20% dead before autovacuum wakes up — for a 100 GB table, that means 20 GB of dead space triggers a vacuum. At 36 KB/sec, you reach 20 GB in ~6.5 days. The practical lesson: the defaults work for tables with low-to-moderate update rates; for write-intensive tables (orders, events, sessions), reduce `autovacuum_vacuum_scale_factor` to 0.01–0.05 so vacuum triggers earlier and more frequently.


### Long-running transactions block vacuum


A critical problem. Vacuum can only reclaim a version if *every* live transaction's snapshot cannot see it. A transaction that has been running for hours has an old snapshot; any version deleted after that snapshot started cannot be vacuumed. A 12-hour analytical query can cause table bloat to snowball.


Famous failure: a dashboard that opens a transaction and never closes it. VACUUM stalls. Tables grow unbounded. Disk fills. Database stops.


Mitigations:


- Limit transaction duration (query timeouts, statement_timeout).
- Use READ COMMITTED for long queries (per-statement snapshots advance).
- Avoid long-running transactions; break them into smaller chunks.


### Oracle/InnoDB equivalent: undo segment


Undo-log MVCC does not have heap bloat but does have undo-log bloat. Old undo entries can be purged only if no transaction's snapshot needs them. Long-running transactions similarly pin undo; when the undo segment overflows its allotted space, the engine throws "snapshot too old" (Oracle) or falls back to sync mode (InnoDB).


### Tradeoff


Both implementations trade storage for concurrency. MVCC *must* keep extra versions to be correct; the question is *where* (heap vs undo log) and *how long* (until vacuum vs immediate). Every MVCC engine has opinions; every production MVCC database has stories about bloat.


## 16.6 Snapshot Isolation Is Not Serializable — Again


Chapter 14 introduced write skew as the anomaly that snapshot isolation cannot prevent. MVCC is snapshot isolation at its heart; therefore pure MVCC is vulnerable.


Classic example revisited. On-call schedule, two doctors Alice and Bob, both "on call."


```
T1: snapshot at t0, sees Alice=oncall, Bob=oncall
T1: UPDATE Alice.oncall = false  (new version of Alice's row)

T2: snapshot at t0 (or anytime before T1 commits), sees Alice=oncall, Bob=oncall
T2: UPDATE Bob.oncall = false (new version of Bob's row)

T1: commits. T2: commits. No write-write conflict (disjoint rows).
Final state: no one on call. Invariant violated.
```


Neither transaction touched the other's written row. The write-write conflict check fires only on the same row. The invariant requires *a cross-row constraint* — "at least one oncall" — that MVCC's per-row conflict detection cannot see.


### Fixes


- **SELECT FOR UPDATE**: T1 reads Bob's row FOR UPDATE to materialize the write-read dependency. T2 would block (InnoDB) or abort (PostgreSQL).
- **Serializable Snapshot Isolation (SSI)**: track read dependencies; abort on dangerous patterns. See Section 16.8.
- **Serializable via locks**: upgrade to full 2PL for this transaction. Slow.


In practice, most applications learn of write skew the hard way, and developers either (a) sprinkle SELECT FOR UPDATE everywhere, (b) upgrade to SERIALIZABLE where the invariant matters, or (c) accept the risk and add a reconciliation process.


## 16.7 Latches vs Locks


A digression important for understanding MVCC implementation.


### Definition: Latch


A short-duration synchronization primitive protecting a specific in-memory data structure — a page in the buffer pool, a B-tree node during split, a slot in the lock table. Latches are held for microseconds, not seconds. They are implemented as mutexes or spinlocks.


### Definition: Lock (in this sense)


A long-duration logical synchronization primitive protecting a row, page, or table for transactional purposes. Held for the duration of a transaction. Managed by the lock manager.


MVCC uses latches internally (the version chain needs protection during concurrent insertions) but avoids locks for reads. The operational pattern: very-short latches guard structural changes; transaction-level locks only for writes. This is why MVCC engines scale so well on read-heavy workloads.


## 16.8 Serializable Snapshot Isolation (SSI)


PostgreSQL's SSI, added in 9.1, upgrades MVCC to true serializability by tracking a specific pattern.


### The dangerous pattern


Two concurrent transactions T1 and T2. T1 reads some data D1, writes D2. T2 reads D2 (or reads a value that depends on what T1 would write), writes D3. The read-write dependency from T1→T2 plus the read-write dependency from T2→T1 forms a cycle; serializability is impossible in this schedule.


SSI detects the formation of this cycle and aborts one transaction.


### Implementation sketch


Each transaction maintains a list of:


- **predicates it read** (to detect writes that invalidate the reads).
- **rows it wrote** (to cross-reference).


At commit time, the engine checks: is there a committed concurrent transaction T' whose writes invalidate *our* reads, AND does our writes invalidate *T' or another concurrent transaction's* reads? If yes, dangerous structure — abort.


### Cost


False positives: some aborts happen when no actual anomaly would have occurred. The engine is conservative. Under low-contention, SSI's abort rate is near zero; under high-contention serializable workloads, it can be 5–10%.


### When SSI beats 2PL


- High-concurrency workloads where most transactions do not conflict.
- Read-heavy workloads.
- Workloads where the write-skew invariants are real but rare.


### When 2PL beats SSI


- Very high-conflict workloads where most transactions would abort under SSI; 2PL serializes without retry storms.
- Long-running transactions where aborting is wasteful.


PostgreSQL's SSI is the leading production-quality SSI implementation. CockroachDB uses a similar approach. SQL Server and Oracle do not offer true serializable on top of their MVCC; they use 2PL for serializable mode.


## 16.9 MVCC in Thread A


Thread A's enrollment workflow under PostgreSQL (MVCC REPEATABLE READ):


```
BEGIN;
SELECT seats_remaining FROM Courses WHERE id = 42;
-- say, returns 1
-- application checks > 0
UPDATE Courses SET seats_remaining = seats_remaining - 1 WHERE id = 42;
INSERT INTO Enrollments(student_id, course_id) VALUES (?, 42);
COMMIT;
```


Two students A and B, both see seats=1 in their snapshots. A updates first; commits. B tries to update; sees the row was modified by a transaction not in its snapshot; aborts with "could not serialize."


On retry, B's snapshot sees seats=0 (A's committed update). Application checks 0>0 = false. Rejects. Commits without damage.


The application must handle the serialization error and retry. Most application frameworks provide this automatically.


### Alternative: READ COMMITTED with SELECT FOR UPDATE


```
BEGIN;
SELECT seats_remaining FROM Courses WHERE id = 42 FOR UPDATE;
-- row-level X lock acquired
-- read fresh value
-- check and proceed
```


B's SELECT now blocks on A's lock. When A commits, B sees the new value. If seats = 0, application rejects.


This avoids the retry but serializes writes on the row. Under 500 concurrent enrollments for 30 seats, throughput is bounded by "one transaction per lock release." The MVCC retry approach lets more transactions try in parallel, at the cost of extra work on conflicts.


Which is better? Depends on contention. Low contention: MVCC optimistic is faster. Very high contention: 2PL pessimistic might be faster because retry storms exceed the cost of serialization.


## 16.10 Hybrid Engines


Real engines rarely pick one model. Typical setups:


- **MVCC for reads**, pessimistic locks for writes (InnoDB, SQL Server RCSI, Oracle). Readers always snapshot; writers lock rows.
- **Pure MVCC with optimistic writes** (PostgreSQL, CockroachDB). Writes conflict-detect at commit; failures are retried by the application.
- **MVCC + SSI** (PostgreSQL). Readers snapshot; conflicts detected; serializable upgrade opt-in.


The architecture choice affects operational reality:


- InnoDB's writes are slow under contention (locking) but predictable (no surprise aborts).
- PostgreSQL's writes are fast under low contention but require retry logic.


Applications should know what their database does and write accordingly.


## 16.11 Performance Comparison


### Read-heavy workload (80% reads, 20% writes, low conflict)


- SS2PL: reads block on writer locks → degraded throughput.
- MVCC: reads never block → near-linear scaling.


MVCC wins by 3–10× under realistic concurrency.


### Write-heavy workload (50% writes, high contention on hot rows)


- SS2PL: writers serialize on row locks → deterministic throughput.
- MVCC with optimistic writes: writers conflict, abort, retry → retry storms at very high contention.


SS2PL can outperform optimistic MVCC here. Solution: switch to MVCC + row locks for writes (InnoDB-style), getting the best of both.


### Analytical workload (long-running reads)


- SS2PL: long readers block any writer that touches their read set → production crisis.
- MVCC: long reader snapshots, zero write blockage. But blocks vacuum → bloat.


MVCC wins on throughput but shifts the pain to vacuum operations.


### Mixed OLTP+OLAP (HTAP)


- Pure SS2PL: impossible. Long OLAP queries starve OLTP writes.
- Pure MVCC: OLAP reads old versions while OLTP writes new ones. The design goal of HTAP engines.


Modern engines universally use MVCC for this reason.


## Tradeoffs Summary


- **MVCC trades extra storage for read-write concurrency.** Keeping multiple versions per row lets readers never block writers and writers never block readers — a 3–10× throughput win on read-heavy workloads — but the heap (or undo log) holds dead versions until cleanup runs.
- **In-place version chains trade vacuum complexity for cheap reads.** PostgreSQL-style heap versions keep all data inline so reads need no indirection, but a long-running snapshot blocks VACUUM globally and tables can bloat unboundedly until disk fills.
- **Undo-log MVCC trades current-read speed for old-snapshot cost.** Oracle/InnoDB keep only the latest version in place, making `now`-snapshot reads cheapest, but older snapshots must walk back through undo deltas — and a long transaction can overflow the undo segment ("ORA-01555 snapshot too old").
- **Snapshot isolation trades full serializability for never-blocking reads.** SI prevents four anomalies cheaply, but a cross-row invariant like "at least one doctor on call" can be violated by write skew because conflict detection fires only on same-row writes.
- **Optimistic write-conflict detection (PostgreSQL RR) trades blocking for retry cost.** Concurrent writers proceed in parallel and only one aborts at commit, but under high write contention the abort rate dominates and an InnoDB-style row lock would deliver more steady-state throughput.
- **More aggressive VACUUM trades steady-state CPU for less bloat.** Tightening autovacuum thresholds keeps tables compact and predictable, but vacuum itself reads and rewrites pages — overdoing it eats the throughput MVCC was supposed to deliver.
- **SSI trades occasional false-positive aborts for true serializability without locks.** Tracking read dependencies and aborting dangerous structures gives serializable behavior on top of snapshot isolation, but the tracking is conservative, and high-contention serializable workloads can see 5–10% of transactions abort even when no real anomaly would have occurred.


## 16.12 Exercises


### Concept Check


1. Explain the core invariant of MVCC in one sentence (readers, writers, blocking).
2. What is a row version? What do `xmin` and `xmax` mean?
3. Contrast in-place MVCC (PostgreSQL) with undo-log MVCC (Oracle / InnoDB). Name two operational consequences of each.
4. Describe VACUUM. What is "dead tuple bloat" and when does it become a problem?
5. Why does MVCC not prevent write skew?
6. Distinguish a latch from a lock. Name one thing each protects.
7. What is Serializable Snapshot Isolation, and how does it differ from snapshot isolation?


### Application Problems


1. Trace a sequence of five transactions on a single row under MVCC: two readers at different snapshots, an inserter, an updater, and a deleter. Draw the version chain and show which version each reader sees.


Hint
Apply the visibility rules from §16.3 step by step. For each reader, ask: which xmin values are in its snapshot, and which xmax values would mark a version invisible? The two readers should land on different versions because their snapshots include different sets of committed transactions.


1. An OLTP system runs at PostgreSQL's default READ COMMITTED. An analyst opens a connection and runs `SELECT count(*) FROM orders` every hour without ever committing. After two days, disk fills. Diagnose.


Hint
The analyst's transaction never commits, so its snapshot lives forever. Think about what VACUUM is allowed to reclaim — only versions invisible to *every* live snapshot. Now ask which rows the OLTP writers are dead-versioning over those two days, and what happens when none of them can be cleaned.


1. You have a table with a hot-row counter incremented by every application request. Throughput under InnoDB is 500 TPS (limited by row lock contention). Propose two architectural changes that boost throughput significantly while staying MVCC.


Hint
The 500 TPS ceiling is "1 / row-lock-hold-time." Two ways to break it: spread the writes across multiple physical rows so contention drops by a factor of N; or batch many increments into one periodic write so the lock is held less often. Each has a read-side cost — what is it?


1. Thread C at PostgreSQL REPEATABLE READ: two sessions attempt the 800 USD withdrawal concurrently. Show the precise sequence of operations, version-chain state at each step, and the final outcome. Include retry logic the application must implement.


Hint
Walk through §16.1's Thread C trace: at which step does B's UPDATE detect the conflict, and what error does PostgreSQL raise? For the retry, recall §14.8's preconditions — the entire transaction body must be safely re-executable, and the loop needs jittered backoff to avoid retry storms.


1. A developer writes an autoupdater that increments a `last_seen` timestamp. Under heavy load, the transactions frequently abort with "could not serialize" at REPEATABLE READ. Propose a fix that lets the updater proceed without aborts.


2. A multi-tenant SaaS uses INSERT to add rows into customer tables. Under PostgreSQL MVCC, does INSERT interfere with concurrent readers of the same table? Explain.


3. Design a deletion policy for a table where rows are only logically deleted (set `deleted_at = now()`) and never removed. Describe how MVCC bloat would differ from the hard-delete case.


### Think Deeper


1. Why do undo-log-based MVCC engines (Oracle, InnoDB) not have the vacuum problem in the same form as heap-version-based engines (PostgreSQL)? What *other* problem do they have?


2. Imagine a hypothetical MVCC engine where dead versions are cleaned up *eagerly* at each transaction commit. What are the performance tradeoffs versus deferred cleanup (vacuum)?


3. A long-running read transaction prevents vacuum and causes bloat. Propose an engine-level feature that would let the read proceed *without* pinning versions, perhaps at the cost of reading a slightly-stale view. What is the semantic tradeoff?


Hint
What if the engine took a "frozen" copy of the read set (or used a read replica's snapshot from N minutes ago) so that vacuum on the primary is no longer blocked? Trade off the staleness against the operational pain — for which queries is "data from 5 minutes ago" acceptable, and for which is it not?


1. Serializable Snapshot Isolation has false-positive aborts. Design a workload where SSI's false positive rate is unusually high, and explain structurally why.


2. In MVCC, every update creates a new version and invalidates index entries pointing to the old version. PostgreSQL's "HOT updates" try to keep new versions on the same heap page to avoid updating indexes. Describe when this works and when it fails; what is the storage-level condition?


Hint
HOT requires two conditions: enough free space on the same page for the new version, and no indexes touch the changed columns. Walk through what happens when each condition is violated — does the update degrade gracefully, or does it kick off a cascade of index updates?


1. Hybrid transactional-analytical processing (HTAP) requires concurrent OLTP and OLAP. Argue from Chapter 16 why MVCC is essential. Would a column-store MVCC engine differ from a row-store MVCC engine in how it implements versioning? (Preview Chapter 19.)


## Chapter Summary


**MVCC** stores multiple versions of each row, tagged with the transaction that created (xmin) and optionally deleted (xmax) the version. Readers see the version valid as of their **snapshot**; writers create new versions without overwriting. The central property: **readers never block writers, writers never block readers**.


Two implementation families: **in-place with dead tuples** (PostgreSQL, CockroachDB) and **undo-log-based** (Oracle, InnoDB). Both pay storage costs for versions; the costs manifest differently — heap bloat vs undo-log growth. **VACUUM** (or equivalent) reclaims space.


**Write-write conflicts** still exist under MVCC and are resolved by either **row-level write locks** (InnoDB) or **optimistic conflict detection** at commit (PostgreSQL). `SELECT FOR UPDATE` remains useful for read-modify-write under READ COMMITTED.


**Snapshot isolation** — what most engines call REPEATABLE READ under MVCC — is vulnerable to **write skew**. **Serializable Snapshot Isolation** (PostgreSQL 9.1+) extends MVCC with conflict-graph tracking to deliver full serializability, at the cost of some false-positive aborts.


Thread C under MVCC: the second withdrawal either aborts and retries (PostgreSQL RR) or blocks (InnoDB with implicit row lock on UPDATE); in both cases the final result is correct and no money is lost.


Chapter 17 closes the concurrency-and-failure arc with recovery: how a crashed DBMS, using the write-ahead log, reconstructs a consistent database from the logs of transactions that committed and discards the partial effects of those that did not.

© Socratopia — socratopia.app← PreviousLock-Based Concurrency Control — Two-Phase LockingNext →Crash Recovery — WAL and ARIES•*SSI can upgrade snapshot isolation to true serializability, but at the cost of occasional false-positive aborts — want to think through whether that tradeoff is worth it for your use case?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: Crash Recovery — WAL and ARIES


Every concept in the book so far assumes that when a transaction commits, its effects are permanent. "Durable" — the D in ACID. But permanence is a mirage if the machine can die at any moment. RAM contents vanish when the power drops. Pages in the buffer pool that were never flushed to disk are gone. Half-written pages corrupt into nonsense. Something must survive.


The answer, invented at IBM in the 1970s and refined across 40 years of research and production experience, is the **write-ahead log (WAL)** and an algorithm called **ARIES** that uses it. The log is a sequential, append-only record of every change the database makes. Before any data page is modified in a way that a crash could expose, the change is written to the log first. If the server crashes, a recovery process reads the log and reconstructs a consistent database — applying committed changes that never made it to data files, and rolling back changes from transactions that never reached commit.


This chapter ties together the transactions of Chapters 13–16 with the durability they need. We see what WAL guarantees and what it does not, the three-pass structure of ARIES, how long-running transactions and checkpoints interact, and what goes wrong when any of these pieces falter. Thread A's registration server crashing mid-enrollment finally gets its answer: how the database restarts without losing or duplicating any seats.


## 17.1 Why Recovery Is Hard


Imagine an enrollment that increments `seats_remaining` and inserts into `Enrollments`:


```
BEGIN;
UPDATE Courses SET seats_remaining = seats_remaining - 1 WHERE id = 42;
INSERT INTO Enrollments(student_id, course_id) VALUES (4221, 42);
COMMIT;
```


At the storage level, both operations modify pages in the buffer pool. The changes are not immediately written to disk — writing on every update would destroy throughput (Chapter 9). So the pages are marked dirty and flushed later.


Now suppose the server crashes after `COMMIT`. Did the changes make it to disk?


- **The `Courses` page**: maybe flushed, maybe not.
- **The `Enrollments` page**: maybe flushed, maybe not.
- **Any combination**: all four possibilities exist.


If neither flushed: the commit was acknowledged but the changes are lost. **Durability violated.**


If only one flushed: the database is in an inconsistent state — course has one fewer seat but no enrollment record, or vice versa. **Atomicity violated.**


If both flushed: great, but how do we know without some kind of marker?


The database needs a way to reconstruct the correct final state after any crash. That is recovery.


### Failure model


The DBMS assumes two kinds of failure:


1. **Transaction abort** — the application aborts (or the system aborts on deadlock). Mid-recovery is just the transaction system's regular rollback.
2. **System crash** — the entire DBMS process or the machine dies. The buffer pool is lost. The disk is intact, but pages may be in arbitrary intermediate states.


It assumes that disk writes are atomic at the sector level (usually true), but that a write *in progress* when the power drops may tear (partial page writes). Mitigations exist; we mention them briefly.


It does *not* assume the disk itself fails permanently. That is **media failure** — recovered from backup + replay. A separate concern; we focus on crash recovery here.


## 17.2 Write-Ahead Logging — The Three Rules


ARIES and its descendants enforce three rules.


### WAL Rule 1: Log records describe every change


Before modifying a page in the buffer pool, write a **log record** describing the change:


```
{ LSN, transaction_id, page_id, offset, old_value, new_value, prev_LSN }
```


- **LSN**: Log Sequence Number, a monotonically increasing identifier.
- **transaction_id**: who did it.
- **page_id, offset**: what was changed.
- **old_value, new_value**: enough to undo and redo the change.
- **prev_LSN**: the previous log record for the same transaction — forms a backward chain per transaction, essential for efficient undo.


### WAL Rule 2: Log ahead of pages


For any data page modification with LSN $L$
**The log record with LSN $L$


This is the **write-ahead** invariant. Without it, a crash could expose a page mid-modification to disk, and the log wouldn't know the modification had happened. Recovery couldn't undo.


In practice: every page has a **pageLSN** field recording the LSN of the most recent log record affecting it. Before the buffer manager writes a dirty page, it ensures the log is flushed up to at least pageLSN.


### WAL Rule 3: Log flush precedes commit


**Before acknowledging COMMIT to the client, the log (up to the transaction's COMMIT record) must be durably flushed.**


This is why COMMITs cost a disk sync. Without it, a crash could lose the commit record; recovery would undo the transaction; the client would have been told "committed" for something that didn't happen.


### Together


WAL rules (2) and (3) imply that every committed change is recoverable, even if data pages haven't been written. Rule (1) ensures every change can be undone if its transaction aborted.


### Common Misconception


"WAL writes every byte of data twice — once in the log, once in the heap." Essentially correct, but the log writes are **sequential**, and sequential I/O is much faster than random. The cost of WAL is amortized over many commits per flush; the disk syncs group in-flight commits. This is why real databases sustain tens of thousands of committed TPS despite every commit requiring durability.


## 17.3 Anatomy of a Log Record


Different engines use slightly different log formats. PostgreSQL's WAL:


```
Header: LSN, transaction_id, record_type, length
Body: varies by record_type
```


Record types:


- **Heap update**: page_id, offset, old tuple, new tuple.
- **Index update**: index page_id, operation (insert/delete), key.
- **Begin**: transaction start marker.
- **Commit**: transaction committed.
- **Abort**: transaction aborted.
- **Checkpoint**: system-level marker; lists active transactions and dirty pages.


ARIES adds a few more:


- **Compensation Log Record (CLR)**: emitted during undo, describes a reverse operation. Essential for making undo itself recoverable — if the engine crashes while rolling back, the CLRs tell it what has already been undone.


### Physical vs logical logging


- **Physical logging**: old and new raw bytes of the page region. Simple to apply (byte-level redo/undo). Large log records for big changes.
- **Logical logging**: the operation name and its arguments (e.g., "DELETE from table where id=42"). Smaller, but requires the engine to be able to reproduce the operation, which is fragile across versions.
- **Physiological logging** (ARIES): physical within a page (page-level physical, row-level logical). The standard compromise in practice.


PostgreSQL uses physiological logging; MySQL InnoDB similar. SQLite uses journal files with physical pages (less efficient but simpler).


## 17.4 The Steal-and-No-Force Policy


Two buffer-manager policies interact with recovery.


### Definition: Steal policy


The buffer manager may evict a dirty page even if the transaction that dirtied it has not committed. The evicted page's changes *are* written to disk (with the WAL log already there, by Rule 2).


### Definition: No-force policy


The DBMS does *not* require all of a transaction's dirty pages to be written to disk at commit time. Only the log must be flushed.


Combining steal + no-force is the industry standard. It maximizes throughput (the buffer manager is free; commits are fast) at the cost of making recovery more complex:


- **Steal** means uncommitted changes might be on disk at crash time → recovery must **undo** them.
- **No-force** means committed changes might not be on disk at crash time → recovery must **redo** them.


So a recovery process must do both redo and undo. This is ARIES.


### The alternatives


- **No-steal, force**: commit flushes all dirty pages; no uncommitted changes on disk. No undo or redo needed in recovery. But terrible performance.
- **Steal, force**: commit flushes; but uncommitted changes may reach disk. Need undo only. Rarely used.
- **No-steal, no-force**: no uncommitted changes reach disk, but committed changes may not be on disk. Need redo only. Limits buffer pool efficiency.


Steal + no-force + WAL = ARIES, the compromise with best throughput.


## 17.5 ARIES — The Three-Pass Recovery Algorithm


ARIES stands for "Algorithms for Recovery and Isolation Exploiting Semantics," from IBM's Mohan et al., 1992. It is the canonical crash-recovery algorithm. Every major DBMS uses ARIES or a direct descendant.


After a crash, the DBMS restarts and runs three passes over the log.


### Pass 1 — Analysis


Read the log forward from the last checkpoint. Determine, at the moment of the crash:


- Which transactions were **in flight** (started but not committed or aborted)?
- Which pages were **dirty** (modified in buffer but possibly not yet on disk)?


Build two tables:


- **Transaction table**: live transactions, their last LSN.
- **Dirty page table**: pages that may need reexamination, with their earliest LSN (the "recLSN" — LSN at which the page first became dirty).


### Pass 2 — Redo


From the **earliest recLSN** in the dirty page table, replay forward through the log. For each log record:


1. If the target page exists in the dirty page table and the log record's LSN is greater than the page's pageLSN, **redo** the change: apply new_value to offset.
2. Otherwise skip (page is already up-to-date).


After redo, the database is in the state as of the moment of the crash — but with uncommitted transactions' changes still present.


### Pass 3 — Undo


For each transaction in the transaction table (these are the in-flight transactions), walk the log *backward* using prev_LSN pointers. For each update log record:


1. Undo the change by writing old_value back.
2. Emit a **CLR** (compensation log record) documenting the undo.


Continue until reaching the transaction's begin record. Mark the transaction as aborted.


If the server crashes during undo, recovery restarts. The CLRs ensure no undo work is duplicated — they record what has already been undone.


### Why this works


- **Redo** brings all pages up to the state they had at the moment of crash (including committed and uncommitted effects).
- **Undo** rolls back the uncommitted effects.
- The result: exactly the state of committed-only transactions. Durability and atomicity both preserved.


### Common Misconception


"Recovery is slow." Recovery can be slow for enormously large logs, but checkpoints (next section) bound the work to the log written since the last checkpoint. For a system with checkpoints every few minutes, recovery takes seconds.


## 17.6 Checkpoints


Without intervention, the log grows unboundedly and recovery reads all of it. A **checkpoint** records a consistent state and lets recovery skip earlier records.


### Sharp checkpoint (simple, slow)


1. Stop accepting new transactions.
2. Wait for in-flight transactions to commit or abort.
3. Flush all dirty pages to disk.
4. Write a CHECKPOINT record to the log.
5. Resume.


Guarantees: at the checkpoint, the disk matches the log exactly. Recovery starts from the checkpoint. Safe, simple. But unacceptable in production: the "stop the world" pause can be seconds.


### Fuzzy checkpoint (modern, used by all engines)


1. Write a CHECKPOINT-BEGIN record including: transaction table snapshot, dirty page table snapshot.
2. Asynchronously flush dirty pages.
3. Write a CHECKPOINT-END record when flush finishes.


No pause. Recovery must start from the earliest recLSN listed in the CHECKPOINT-BEGIN record (since some of those pages may not have been flushed yet), redo forward from there, then undo in-flight transactions.


PostgreSQL, SQL Server, Oracle, InnoDB all use fuzzy checkpointing. Checkpoint interval is tunable: PostgreSQL's `checkpoint_timeout` defaults to 5 minutes; many production systems tune down to 30 seconds for fast recovery at the cost of more background flushing.


### Tradeoff: checkpoint frequency


- **Frequent checkpoints**: bounded recovery time; more background I/O.
- **Rare checkpoints**: less background I/O; recovery can take minutes on a write-heavy system.


Production tuning: pick a worst-case acceptable recovery time (say, 30 seconds) and work backward to checkpoint frequency.


## 17.7 Thread A — Registration Server Crashes Mid-Enrollment


The registration system from Thread A has 500 students enrolling in a 30-seat class. The server crashes partway through. What happens on restart?


### State at crash


- 200 enrollments committed (reached COMMIT and log was flushed).
- 50 enrollments in-flight (began but COMMIT not yet logged).
- Various buffer pool pages dirty — some related to committed enrollments, some to in-flight ones.
- Some data pages may have been flushed; some may not.


### After restart


Pass 1 (analysis): reads the WAL since the last checkpoint. Identifies 50 in-flight transactions. Builds the dirty page table.


Pass 2 (redo): replays the log forward. Every committed update that wasn't on disk is reapplied. After redo, the database reflects *all* changes — including those from the 50 in-flight transactions.


Pass 3 (undo): walks backward through the in-flight transactions' logs. Reverts their changes — decrement any `seats_remaining` that was wrongly decremented, remove any `Enrollments` rows that were wrongly inserted.


Result: 200 enrollments. Exactly what was committed. Exactly what the clients were told. No lost seat (durability). No orphan enrollment (atomicity). No duplicates (atomicity). No consistency violation.


### Client experience


The 200 committed students see their enrollments. The 50 in-flight students got an error at crash time (their connection dropped mid-request). When they retry, they either find themselves enrolled (the engine redid their commit) or they are not (recovery undid the in-flight state). The retry either succeeds or fails cleanly — no partial state.


This is the ACID abstraction in action. The application doesn't think about any of the machinery. It just calls BEGIN, does its work, calls COMMIT, and trusts.


## 17.8 The `fsync` Story — What "Durable" Actually Means


Rule 3 says "log is durably on disk before commit acknowledgment." What does "durably" mean?


### The write stack


An application write passes through:


1. Application memory → kernel page cache (OS buffer).
2. Kernel page cache → disk controller cache (often volatile, battery-backed if enterprise).
3. Disk controller → media (platters, NAND flash).


Each layer can fail without the one above knowing. A naive `write()` returns when the kernel accepts the data — not when the disk has it.


### fsync()


`fsync(fd)` asks the kernel to ensure the file's data is on stable media. Implementations:


- Linux `ext4`, `xfs`: flushes kernel buffers and issues a disk cache flush.
- BSD: similar.
- Mac `HFS+`: historically unreliable; `F_FULLFSYNC` ioctl is needed for true durability.
- Windows NTFS: `FlushFileBuffers`.


Every WAL flush issues an fsync. This is why commits cost milliseconds even on SSDs: the disk must actually commit the sector.


### Group commit


A common optimization: batch multiple commits into one fsync. Transactions waiting to commit queue briefly; the engine fsyncs once for all of them. Throughput: tens of thousands of TPS where naive commit would give single-digit thousands.


### Torn writes


A crash mid-write can leave a page half-old, half-new. Recovery must detect and repair:


- **Page checksum**: corrupt-detected pages are recovered by applying the log from scratch (requires full-page images in the log, as PostgreSQL does).
- **Double-write buffer** (InnoDB): every page is written twice, once to a safe scratch area, once to its real location. On recovery, any torn page can be replaced from the scratch copy.


Different engines choose different mitigations. The underlying concern is universal.


### Common Misconception


"fsync is always reliable." It's as reliable as the disk stack underneath. Consumer SSDs have been shipped with firmware that lied about cache flush completion. File systems have bugs. Between fsync and true durability sits a long chain of components. Real databases monitor for disk errors and use techniques like checksummed WAL to detect corruption before it's too late.


## 17.9 Point-in-Time Recovery and Continuous Archiving


Recovery so far restores the database to the state at crash time. What if you want to restore to an *earlier* state — say, before a bad DELETE?


### Continuous archiving


The database continuously ships WAL segments to archival storage. At any time you have:


- A full backup (base) from some earlier point.
- WAL records from the backup point to the present.


To recover to time T:


1. Restore the base backup.
2. Replay WAL records up to T.


This is **point-in-time recovery (PITR)**. PostgreSQL, Oracle, SQL Server all support it. MySQL InnoDB's binlog serves a similar role.


### Replication


Streaming WAL to standby servers gives real-time replication. The standby replays the log as it arrives. If the primary fails, the standby takes over. We return to this in Chapter 18.


## 17.10 When Recovery Goes Wrong


### Corrupted WAL


If WAL records themselves become corrupt, recovery cannot proceed. Every log record has a checksum; mismatched records stop recovery at that point (with prior records applied). The DBA is then faced with: recover to the last consistent point, or abandon recent transactions.


### Catastrophic media failure


Disk itself fails. WAL and data pages are both unreadable. Recovery path: restore from backup + replay archived WAL up to the last archived segment. Transactions committed after the last archive are lost.


Hence: always archive WAL more frequently than the acceptable data-loss window.


### Replication failures


The standby is behind; the primary fails. Switching to the standby loses recent transactions. Either accept the data loss or wait for the standby to catch up (which requires the primary to still be reachable, contradicting the failover scenario).


This is the CAP theorem's shadow on operational practice. See Chapter 18.


## Tradeoffs Summary


- **WAL trades double-writing for sequential I/O and crash recoverability.** Every change is written twice (log + data page), but the log writes are sequential and batched via group commit, so the amortized cost is far lower than paying random-write latency on every data page.
- **Steal + no-force trades recovery complexity for runtime throughput.** Allowing uncommitted dirty pages to be evicted and not forcing committed pages to flush keeps the buffer pool flexible, at the price of needing both redo and undo passes at restart.
- **Frequent checkpoints trade background I/O for short recovery time.** More checkpointing smooths restart latency to seconds but steals IOPS from user queries; rare checkpoints give user queries free rein but risk minutes of recovery.
- **Synchronous commit trades per-transaction latency for durability.** Waiting for fsync before acknowledging bounds data loss to zero at the cost of millisecond-scale commit stalls; `synchronous_commit = off` buys throughput by accepting a small window of lost-but-acknowledged transactions.
- **Group commit trades individual-transaction latency for aggregate throughput.** Batching many transactions per fsync amortizes the sync cost across them, which raises system-level TPS but adds queueing delay to the earliest transaction in each batch.
- **Double-write buffers and full-page-image logging trade write amplification for torn-write safety.** Writing pages twice (or stamping a full image into the log) doubles the I/O for affected writes but guarantees that a crash mid-page never leaves unrecoverable corruption.


## 17.11 Exercises


### Concept Check


1. State the three WAL rules in one sentence each.
2. Describe "steal" and "no-force" and explain why their combination requires both undo and redo.
3. What information is in a log record? Why is `prev_LSN` important?
4. Describe the three passes of ARIES.
5. What is a compensation log record, and why is it necessary?
6. Explain fuzzy checkpointing. How does it differ from a sharp checkpoint?
7. Why does a COMMIT always cost a disk sync?


### Application Problems


1. A database has the following log after a crash:

```
LSN 100: T1 BEGIN
LSN 110: T1 UPDATE page P, x=10 → x=20
LSN 120: T2 BEGIN
LSN 130: T2 UPDATE page Q, y=5 → y=7
LSN 140: T1 COMMIT
LSN 150: T2 UPDATE page P, x=20 → x=25
LSN 160: (crash)
```


After recovery, what are the values of x and y? Which records are redone and which undone?


Hint
Walk through the three ARIES passes in order. Which transactions committed before the crash, and which were in flight? For each log record, ask whether its transaction eventually committed — that determines whether the change stays (redo) or is reverted (undo).


1. Draw the dirty page table and transaction table at the moment of crash in the above example.


2. A server crashes with 1 GB of WAL since the last checkpoint. On SSD at 500 MB/s sequential read, estimate recovery time. What is the bottleneck?


Hint
Recovery must read the entire WAL since the checkpoint, and may apply page writes as it goes. Compute the sequential-read time first, then ask whether random-write I/O during redo, CPU cost, or something else could dominate.


1. Explain why `SYNCHRONOUS_COMMIT = OFF` in PostgreSQL (or equivalent in other engines) can improve throughput 5–10× but violates durability.


2. A transaction inserts 10 rows, commits, and crashes happen. For each scenario below, describe what happens after recovery: (a) commit record was flushed, no data pages were flushed. (b) commit record was not flushed, but some data pages were flushed. (c) neither commit record nor data pages were flushed.


Hint
For each scenario, ask two questions. First: does the log say this transaction committed? If yes, redo must restore its effects. If no, undo must roll back any data-page changes that leaked to disk. Trace the answer against WAL Rule 2.


1. A torn write leaves a page half-old, half-new. Describe two mitigations (double-write buffer, full-page images). What cost does each impose?


2. Design a backup strategy for a database with these requirements: RPO (recovery point objective) of 1 minute, RTO (recovery time objective) of 5 minutes, 100 GB database, 10 MB/s WAL generation.


Hint
RPO bounds how often you must archive WAL; RTO bounds how long replay can take. Work out how much WAL accumulates per minute, how long restoring a 100 GB base backup takes on your assumed disk bandwidth, and how often you therefore need fresh base backups to keep replay under 5 minutes.


### Think Deeper


1. Why does ARIES separate analysis, redo, and undo into three passes? Could they be combined into fewer passes? What invariant would break?


Hint
Each pass depends on something the previous one produced. What does redo need to know before it can start, and where does that information come from? What would go wrong if you tried to undo before finishing redo, given that redo can touch pages you are about to roll back?


1. A database engineer suggests skipping the log for temporary tables ("they're not durable anyway"). Argue for or against this, considering what "durability" means in a WAL context and how it interacts with transactions that mix permanent and temporary writes.


2. Group commit batches many transactions per fsync. What is the *latency* cost of group commit for an individual transaction? When does group commit hurt?


3. Recovery assumes the buffer pool is empty at start. What if a hot standby maintains its buffer pool warm with current pages? Could recovery be faster? What assumptions would have to change?


Hint
Redo exists to bring pages forward from their on-disk state to the crash-moment state. If some pages are already cached with more recent content, which ARIES steps become unnecessary for them? Think about how pageLSN is used to decide whether a redo record applies, and what "state at crash" even means when memory survived.


1. Point-in-time recovery to time T requires WAL from a backup to T. What if T is *after* the current log end (asking for future data)? What if T is *before* the base backup (asking for older)? What safeguards should the engine enforce?


2. Thread A's crash and recovery scenario restores to "200 enrollments committed, 50 in-flight rolled back." Describe what the user experience should be like for a student whose enrollment was in-flight. What should the application do to make this experience bearable?


## Chapter Summary


**Crash recovery** turns the abstract Atomicity and Durability promises into implementable engineering. The **write-ahead log (WAL)** is the central mechanism: every page modification is first described in a log record, and log records for committed transactions are flushed to disk before commit is acknowledged. **Three rules** — log every change, log ahead of page flushes, flush log before commit — guarantee recoverability.


The **steal + no-force** buffer policy combined with **WAL** gives maximum throughput but requires both **redo** (re-apply committed changes that weren't flushed) and **undo** (roll back in-flight transactions) during recovery. The **ARIES** algorithm does both in three passes: **analysis** (identify in-flight transactions and dirty pages from the log), **redo** (re-apply changes forward from the earliest dirty-page LSN), **undo** (roll back in-flight transactions using the prev_LSN chain, emitting CLRs for idempotency).


**Checkpoints** bound recovery time by flushing dirty pages and recording a consistent marker; **fuzzy checkpoints** do this without pausing the system.


The **fsync** story reveals that "durable" is a contract between the database, the OS, and the disk — implementations use page checksums, double-write buffers, and full-page images to defend against torn writes. **Group commit** amortizes fsync cost across concurrent transactions.


Thread A's registration crash recovers cleanly: committed enrollments persist (redo), in-flight transactions are rolled back (undo), and clients see consistent state. The ACID abstraction holds.


Chapter 18 leaves single-machine recovery and asks the next layer of questions: what happens when the database spans multiple machines, partitions split the network, and we must choose between consistency and availability? That is CAP, and distributed databases.

© Socratopia — socratopia.app← PreviousMulti-Version Concurrency Control (MVCC)Next →Distributed Databases and the CAP Theorem•*The fsync story shows that 'durable on disk' actually passes through the kernel cache, the disk controller, and the media — want to walk through what double-write buffers and page checksums defend against?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Distributed Databases and the CAP Theorem


Everything in the book so far has assumed a single machine. A DBMS process, a set of data files, a buffer pool, a WAL. One node, one clock, one source of truth. When that machine dies, the database stops.


Real production databases rarely live that way. A bank's customer data spans dozens of data centers. A social network's users span continents. A retail catalog is replicated into every region for latency. Even a modest application often runs with a primary and one or two standbys for availability.


Distribution multiplies every problem by orders of magnitude. Machines fail independently. Networks partition. Clocks drift. Two nodes can hold conflicting views of "the latest value" and cannot ask anyone to arbitrate. The theory that governs this is compact and sobering: **the CAP theorem**, stating that a distributed system cannot simultaneously offer strong Consistency, Availability, and tolerance to network Partitions. You get two of three, and the pair you give up shapes everything about the system.


This chapter covers the essential distributed database ideas: replication (primary/standby and multi-primary), partitioning (sharding), the CAP theorem and its practical interpretation, quorums and eventual consistency, and a glimpse of distributed transactions and consensus protocols. Thread C's bank account — replicated across two data centers, with a network partition in the middle — forces the CAP choice to become concrete.


We will not become distributed-systems experts in one chapter. We will build enough vocabulary to reason about scale, the tradeoffs real systems make, and why "distributed" is not just "single-node but with network calls."


## 18.1 Why Distribute?


Three reasons, each with different design implications.


### Scalability


A single machine can hold terabytes of data and handle tens of thousands of transactions per second. Beyond that, you must distribute. Facebook, Google, Amazon — all processed data that fundamentally could not fit on one machine's hardware.


Distributing for scalability usually means **partitioning**: splitting the dataset across N machines, each handling a subset. A single query may touch many partitions (a scatter-gather) or ideally just one (a well-partitioned point query).


### Availability


A single machine can crash. If that crash means "database down," your service is down. **Replication** — keeping copies of the data on multiple machines — lets the system continue when one fails. The question becomes: how many copies, how are they synchronized, and what do you do when some disagree?


### Geography


A request from Tokyo to a Chicago server pays 200 ms of network latency. For interactive applications, that is unacceptable. Replicating data to a Tokyo data center cuts the latency but now you must keep regions consistent. Every strongly-consistent cross-region write pays another round trip.


These motivations pull the system design in different directions. A single-primary replication setup gives scalability-for-reads but not writes. Sharding gives scalability in both dimensions but complicates cross-shard transactions. Multi-master setups give low-latency writes in many regions but accept conflict resolution.


### Common Misconception


"Distributed databases are just bigger single-node databases." They are fundamentally different systems. Every operation now deals with partial failure, clock skew, and consensus. A cross-region write is not "a local write with a network hop"; it is an entirely different algorithm.


## 18.2 Replication Models


### Primary/standby (leader/follower)


The classic setup: one **primary** handles writes. One or more **standbys** replicate from the primary and handle reads.


```
Client writes → Primary
Primary ships WAL → Standby 1, Standby 2, ...
Clients read ← Primary OR Standbys
```


Replication is typically via shipping the WAL (Chapter 17). Each standby applies the log as it arrives.


#### Synchronous vs asynchronous


- **Synchronous replication**: primary waits for at least one standby to acknowledge the WAL before committing. Durability survives primary failure.
- **Asynchronous replication**: primary commits without waiting. Standby may lag behind; a primary failure can lose recent transactions.


Synchronous is slower (commit pays a network round-trip); asynchronous is faster but lossy on failover.


#### Read-your-own-write consistency


A subtle problem: client writes to primary, then reads from standby. Standby has not yet received the write. Client sees stale data. Solutions:


- Always read from primary (throws away the read-scaling benefit).
- Route reads from recently-writing sessions to primary for a window.
- Version-stamp writes and have standby confirm the version on read.


This is the kind of operational nuance every real distributed database must address.


### Multi-primary (multi-master)


Every replica accepts writes. Replicas asynchronously propagate their writes to others.


```
Client A writes to Replica 1
Client B writes to Replica 2
Eventually each replica sees both writes.
```


Gains: no single point of failure; low-latency writes in every region. Losses: concurrent writes to the same key on different replicas must be reconciled. Conflict resolution is the central problem.


Resolution strategies:


- **Last write wins** (LWW): use timestamps. Prone to clock skew.
- **Version vectors / CRDTs**: data types specifically designed to merge safely. Some are monotonic counters, sets, ordered lists; no lost updates, but only for specific semantics.
- **Application-level**: the application decides how to merge. Shopping carts (union), inventory (hand-crafted).


Examples: DynamoDB (multi-master with LWW), Cassandra (similar), CouchDB (merge with revision trees), Redis (no native multi-master; external layers).


Multi-primary is operationally harder than primary/standby. Most teams choose primary/standby unless they have strong availability or latency requirements.


### Leaderless (Dynamo-style)


No primary. Clients write to multiple replicas; reads query multiple replicas. A **quorum** rule decides success.


If N replicas, W writes required to confirm, R reads required to query:


- `W + R > N`: reads are **guaranteed to contact at least one replica** that participated in the latest successful write. Strong consistency — *with caveats* (below).
- `W = 1`: writes fast; `R = N`: reads slow but strong.
- `W = N`, `R = 1`: writes slow; reads fast.


Tunable consistency. Cassandra, Riak, DynamoDB all expose this.


> **The "more or less" in W+R>N: why it is not strict linearizability.** The quorum rule guarantees that any successful read quorum *overlaps* with the preceding successful write quorum by at least one node. That overlap replica has the latest value. But:


> 1. **The read may return the value from the lagging replicas**, not the up-to-date one, unless the system does **read repair** (comparing the returned values and picking the latest by timestamp/vector clock). Cassandra does read repair asynchronously; a single read that does not include the up-to-date replica in its R-set will return stale data even though the latest write landed somewhere.
2. **Concurrent writes without a leader cannot be linearized by W+R>N alone**. If two clients both write `x=1` and `x=2` simultaneously, each reaching W replicas, the quorum overlap sees both — and the system must merge them (LWW, CRDT, or application conflict resolution). Linearizability requires a total order, which quorum alone does not provide.
3. **Sloppy quorums** (Dynamo's term) relax the rule under partition: if the "home" replicas for a key are unreachable, writes go to other nodes with hinted handoff. The W+R>N guarantee does not hold during the sloppy-quorum window.


> The precise guarantee of W+R>N is therefore: **"if a client sees a successful write acknowledgment, a subsequent read with the same quorum configuration will *be able to find* the latest write, provided the system performs conflict reconciliation correctly."** Strong, but weaker than linearizability in the Lamport sense. True linearizability requires consensus (Paxos / Raft, §18.6).


## 18.3 Partitioning (Sharding)


### Definition: Partitioning


Dividing data across multiple nodes (partitions, shards) so that each row lives on exactly one partition based on a partition key.


### Partition strategies


- **Range partitioning**: rows with keys in range $[a, b)$
**Hash partitioning**: $\text{hash}(\text{key}) \mod N$
**Directory-based**: a lookup table from key to partition. Flexible but an extra service to maintain.


### Consistent hashing


A refinement of hash partitioning. Nodes and keys are hashed onto a ring; each key goes to the first node clockwise. Adding/removing a node only remaps a fraction of keys, not all. Dynamo, Cassandra, Redis Cluster all use variations.


### Cross-partition operations


A query against one partition is fast and local. A query spanning partitions requires:


- **Scatter-gather**: send to all partitions, collect results.
- **Cross-partition joins**: expensive; often materialized as denormalized data or co-located partitioning.
- **Cross-partition transactions**: require 2PC or consensus (Section 18.6).


Partition choice determines which queries are fast. A bank partitioned by account_id: balance queries are local. A query for "all customers in California": scatter-gather.


Bad partition keys create hotspots: a celebrity's account, a timestamp that always increments to the same partition, a user ID that spikes during an event. Industry practice includes deliberately randomizing within the key to spread load.


### Common Misconception


"Sharding solves scalability." Sharding solves scalability for queries that align with the partition key. For queries that don't, sharding makes everything slower than a single-node database. Get the partition key right, or suffer.


## 18.4 The CAP Theorem


Eric Brewer stated the conjecture in 2000; Gilbert and Lynch formalized it in 2002.


### Definition: CAP theorem


In the presence of network partitions (P), a distributed system must choose between strong Consistency (C) and Availability (A). You cannot have all three simultaneously.


### What do C, A, P mean precisely?


- **Consistency (C)**: all reads return the most recent write. Formally, this is **linearizability** — every operation appears to take effect instantaneously at some point between its invocation and response, and the operations are totally ordered. This is *not* the same as ACID's "consistency" (which refers to constraint satisfaction) and is *not* the same as serializability (which orders transactions, not individual operations). CAP's C is stronger than ACID's C and different from ACID's I (isolation).
- **Availability (A)**: every request receives a non-error response. The system is always up and responsive.
- **Partition tolerance (P)**: the system continues to operate despite arbitrary network failures between nodes.


> **Linearizability vs. Serializability.** These are frequently confused, even in professional literature:


> - **Linearizability** is a property of individual read/write operations: every operation appears to take effect at a single instant in real time, visible to all concurrent clients. No operation sees a "stale" value after a fresher value has been observed anywhere. It applies to single objects (a key, a register).
- **Serializability** is a property of multi-operation transactions: the result of running a set of transactions concurrently is equivalent to some serial order of those transactions. It applies across multiple objects and multiple operations.


> A system can be serializable without being linearizable (e.g., transactions are correctly ordered relative to each other, but a read may observe a stale value before a committed write propagates to all replicas). It can be linearizable on single objects without full serializability (e.g., single-key reads are always up-to-date, but multi-key transactions can exhibit write skew). Spanner provides both: it is linearizable (by TrueTime + Paxos) *and* externally consistent (serializable across partitions). Most databases provide one or the other; very few provide both at global scale.


### Why the theorem holds


Suppose two nodes A and B are separated by a partition. A client writes X=1 to A. A client reads X from B.


- If B returns "X = 1" (linearizability), A must have communicated with B — contradicting partition.
- If B returns "X = 0" (the old value) or the latest it knows — not consistent.
- If B refuses to answer — not available.


Under partition, you choose one of: stale read, no response, inconsistent response.


### Not really a theorem about steady state


CAP applies *during* a partition. When the network is healthy, systems can be strongly consistent and available. The theorem says: when a partition occurs, you must choose. A healthy system can behave either way; the designer picks the behavior.


### CP, AP, CA systems — and why the labels mislead


- **CP**: when a partition occurs, the side that cannot reach a majority refuses to serve writes (and sometimes reads). The majority side continues, strongly consistent. The minority side is *unavailable* until the partition heals. Examples: CockroachDB, Google Spanner, etcd, ZooKeeper, PostgreSQL with synchronous replication to a majority.
- **AP**: when a partition occurs, *every* node continues to serve both reads and writes. The price is that different partitions may accept conflicting writes and diverge; reconciliation (last-write-wins, CRDTs, application-level merging) happens when the partition heals. Examples: Cassandra (configurable), DynamoDB, Couchbase in its eventually-consistent mode, original Dynamo.
- **CA**: only possible without partition. A single-node database is CA. "CA distributed systems" do not exist in practice because any distributed system must eventually experience a partition.


> **A common misreading of the CP classification.** Saying "CockroachDB is CP" is shorthand; it does **not** mean "CockroachDB is always available as long as it is consistent." It means: **under partition, if a node cannot form a majority quorum with its peers, that node stops serving writes.** The majority partition continues. So a CP system is *partially unavailable* under partition — the minority partition goes dark. The distinction between CP and AP is not "one is available and one is not"; it is "what each does with the minority side of a partition." CP abandons the minority to preserve linearizability; AP keeps the minority serving but gives up linearizability.


> This is why, in practice, CP systems achieve very high availability (often >99.99%): partitions large enough to cut a majority out are rare, and the common case (a single failed node) never loses majority.


### PACELC — the refinement that matters in steady state


Daniel Abadi's 2010 extension captures a crucial nuance: "In case of **P**artition, choose **A** or **C**; **E**lse (when there is no partition), choose **L**atency or **C**onsistency."


CAP describes what happens during partition. But partitions are rare. **Most of the time, the network is healthy**, and the design question is different: when a client writes to a replicated system, must the write be acknowledged by all replicas (high latency, strong consistency) or by the local replica only (low latency, possibly stale reads elsewhere)? PACELC classifies systems with a four-letter tag:


| System | PACELC | What it means |
|---|---|---|
| Spanner | **PC/EC** | Partition → consistency; normal → consistency (willing to pay the TrueTime wait). |
| CockroachDB | **PC/EC** | Same — consistency first, always. |
| PostgreSQL (single-region sync replication) | **PC/EL** | Partition → consistency; normal → favors latency (async replicas possible). |
| MongoDB (default write concern) | **PA/EL** | Partition → availability (writes continue on majority side); normal → latency (ack'd at primary). |
| Cassandra (`CONSISTENCY ONE`) | **PA/EL** | Partition → availability; normal → latency (acknowledge from nearest replica). |
| Cassandra (`CONSISTENCY QUORUM`) | **PA/EC** | Partition → availability *on the majority side*; a client talking to the minority side fails. Normal → consistency (wait for quorum ack). |
| DynamoDB (default) | **PA/EL** | Partition → availability; normal → latency. |


**The "E" half is where most real tradeoffs happen.** "Do we wait for all three replicas to acknowledge, or just one?" determines write latency in the common case. CAP never captured this because it is framed only around partitions. PACELC makes it explicit.


### Thread C under partition


A bank account replicated across Chicago and Tokyo. The Trans-Pacific link drops.


- **CP**: reject withdrawals in Tokyo until partition heals. The business continues but with unavailability in one region.
- **AP**: allow withdrawals in both. Both see balance 1000 USD. Each withdraws 800 USD locally; balance is 200 USD in each region. When the partition heals, the two replicas see conflicting states. Reconciliation must handle it — typically by computing the total spent (1600 USD) against the true balance (1000 USD) and forcing a corrective action (flag the account, charge overdraft).


The bank's choice reflects business priorities. Most banks choose CP — they will rather reject transactions than let customers overdraw unknowingly. Some consumer systems (like "buy now, reconcile later") choose AP.


## 18.5 Eventual Consistency


### Definition: Eventual consistency


A weak consistency model in which, if no new writes arrive, all replicas will eventually converge to the same value.


This is the consistency guarantee of AP systems. It says nothing about *when* replicas will agree, and nothing about what any given read might return.


### Stronger eventual guarantees


- **Read-your-own-writes**: you will never see a value older than what you wrote.
- **Monotonic reads**: successive reads will not go backward in time.
- **Monotonic writes**: your writes apply in order.
- **Causal consistency**: writes that logically depend on prior reads are seen in order.


These are intermediate between eventual and strong; many systems support them through client-side tracking.


### Conflict-free replicated data types (CRDTs)


A data type that can be merged deterministically regardless of update order. Examples:


- **G-Counter** (grow-only counter): increment-only; merge = take max of each replica's count.
- **OR-Set** (observed-remove set): tombstones preserve deletion order.
- **LWW-Register**: last-writer-wins with timestamps.


CRDTs solve the merge problem for specific data shapes. They're not general-purpose — you cannot store arbitrary application state as a CRDT — but when the data fits, they eliminate the "which write wins" question.


Redis's CRDB offers CRDTs; Riak had them; Automerge and Yjs power collaborative editing (Google Docs, Figma use variations).


## 18.6 Distributed Transactions and Consensus


When a transaction modifies data on multiple partitions and must succeed or fail atomically, we need **distributed transactions**.


### Two-phase commit (2PC)


A coordinator orchestrates a vote:


1. **Prepare phase**: coordinator asks each participant "can you commit?" Each participant writes a PREPARED record in its WAL and answers yes or no.
2. **Commit phase**: if all yes, coordinator tells all participants to COMMIT. If any no, coordinator tells all to ABORT.


Guarantees atomicity across partitions. But:


- **Blocking**: if the coordinator crashes after phase 1, participants are stuck in PREPARED state with locks held. They can't commit without the coordinator; can't abort either.
- **Latency**: every commit costs two round trips plus WAL syncs on every participant.
- **No availability during coordinator failure**.


2PC is still used (many DBMSs implement it for cross-database XA transactions) but is not preferred in modern distributed systems.


### Three-phase commit (3PC)


Adds an intermediate "pre-commit" phase to reduce blocking. Works under some failure models but not arbitrary network partitions. Rarely used in practice.


### Consensus protocols — Raft, Paxos


For availability *and* consistency, we need algorithms that make progress under failures. **Paxos** (Lamport, 1990) and **Raft** (Ongaro/Ousterhout, 2014) are the dominant solutions.


Both elect a leader from a quorum of nodes; committed log entries are replicated to a majority; leader changes are orderly. If a minority of nodes fails or partitions away, the majority continues.


Spanner, CockroachDB, etcd, Consul, ZooKeeper — all use Paxos variants or Raft. Modern distributed databases build on these primitives.


Consensus gives strong consistency at the cost of latency (replicate to majority before commit). It is the backbone of every CP-by-design distributed database.


### Thread C in Spanner-like system


Account X in three replicas. Customer withdraws 800 USD. The write is routed to the leader, which proposes the change; the change is replicated to two followers; when majority (2 of 3) acknowledges, the leader commits; the reply returns.


If one replica is partitioned: the other two still form a majority. Writes continue. Strong consistency maintained.


If two replicas are partitioned: majority no longer formed. Writes *block*. CP chose availability loss.


## 18.7 Google Spanner — A Concrete CP System


Spanner, Google's geographically distributed database, achieves strong consistency across continents. Its secret: **TrueTime**, a globally-synchronized clock with bounded uncertainty.


Each transaction gets a commit timestamp in TrueTime's uncertainty interval. A transaction must wait out the uncertainty before acknowledging commit — that is, it must wait until its timestamp is guaranteed to be in the past. Typical wait: 7 ms.


> **Where does the 7 ms come from?** TrueTime's uncertainty bound ε has two main contributors:


> 1. > **Network latency to the TrueTime master (~1–4 ms, dominant)**: each data center has a handful of TrueTime *master* servers that are directly connected to GPS receivers and atomic clocks. A Spanner node contacts its local TrueTime master to get a timestamp bound. The intra-data-center network round trip is typically 1–4 ms. This is the biggest contributor to ε.


>
2. > **Clock oscillator drift between masters (~&#x3C; 1 ms)**: GPS receivers achieve ~100 ns absolute accuracy; the high-stability oscillators (OCXO/atomic resonator) in the TrueTime masters drift at ~1 μs/second or less, introducing negligible additional uncertainty when polled frequently. GPS/atomic clock precision is well under 1 ms — far smaller than the network latency term.


>


> Together, these produce an average ε of ~4 ms and a worst-case of ~7 ms in Google's data centers. Google's implementation targets ε &#x3C; 7 ms as an operational bound; during GPS signal loss, the daemon falls back to local atomic clocks and if ε exceeds the limit, the daemon panics and blocks commits rather than risk violating the guarantee.


> The consequence of a larger ε is a longer commit wait — if ε spikes to 10 ms, commits slow accordingly. This is why Google monitors ε carefully and over-provisions TrueTime masters. HLC-based systems (CockroachDB, YugabyteDB) avoid this by using logical clocks and consensus timestamps; they do not have the commit-wait overhead, but also do not get Spanner's "one-shot global read at a wall-clock time" capability.


This gives Spanner linearizability without two-phase commit for single-partition operations, and with structured 2PC for cross-partition. The cost: specialized hardware (atomic clocks + GPS receivers in every data center) and disciplined operations. Few organizations can replicate it.


Spanner's approach demonstrates that CP in the cross-continent setting is technically possible; it just requires very tight engineering. Most systems accept eventual consistency because the engineering cost is too high.


### Why commit-wait is the key trick


A subtle but crucial point: how does Spanner avoid the usual CP → high-latency tradeoff? It does not avoid it — it transforms it. Traditional consensus-based CP systems (CockroachDB, etcd) round-trip to a majority of replicas *before* acknowledging commit, adding network latency. Spanner also round-trips Paxos to majority, but it *additionally* waits for its timestamp to pass the TrueTime uncertainty window. The two costs overlap: while waiting for Paxos acks, the clock is ticking toward certainty. The visible commit latency is max(Paxos round trip, TrueTime ε) rather than their sum.


What Spanner *buys* with this machinery is **externally-consistent reads without coordination**. A reader anywhere in the world can, with a single local read, know whether a transaction committed before some absolute wall-clock time — no round-trip to a leader, no quorum read. For global analytics over transactional data, this is transformative. For pure OLTP workloads, the gain is smaller, which is why CockroachDB and YugabyteDB — which use HLC (hybrid logical clocks) instead of TrueTime — compete effectively without the specialized hardware.


### The consensus latency floor


Any CP system that replicates across regions pays a **latency floor** equal to the round-trip time to the furthest replica in the majority quorum. For three regions (e.g., Virginia, Ireland, Tokyo), the majority is any two; Virginia↔Ireland is ~80 ms, Virginia↔Tokyo is ~150 ms. A write reaching the two closest replicas commits in ~80 ms. This floor is **physical** — bounded by the speed of light in fiber — and cannot be optimized away. It is *the* reason CP is rarely used for latency-sensitive global workloads.


AP systems do not have this floor because they acknowledge writes from the nearest replica only, accepting the consequence of stale reads at distant replicas. The choice between PC/EC and PA/EL often reduces to: "can my users tolerate 80+ ms write latency?"


## 18.8 Operational Reality of Distribution


Distribution adds new failure modes every developer must internalize.


- **Split-brain**: two nodes each believe they are the leader. Usually caused by ambiguous failure detection. Solutions: fencing tokens, explicit quorum-based leadership.
- **Clock skew**: two nodes disagree on time. Can cause timestamps to mis-order events. NTP synchronization helps but only to ~10 ms; Spanner's TrueTime is the only industrial-strength fix.
- **Slow nodes**: one replica responds slowly, dragging down quorum. Health checks and timeouts matter.
- **Back pressure**: one partition is overloaded; the cluster needs to shed load gracefully rather than cascading failures.
- **Failover drills**: the DBA team must regularly practice primary failovers. Untested failover often fails when needed.


Distributed systems are not a drop-in replacement for single-node systems. They introduce an entire category of operational concerns that single-node DBAs never face.


## 18.9 Choosing the Right Distribution Model


A quick decision tree for a new system:


1. **Will data fit in one machine now and next year?** → Single node with replication for availability.
2. **Do queries follow a natural partition key (user_id, tenant_id)?** → Shard. Each partition is effectively single-node; minimal distributed complexity.
3. **Do writes need strong consistency across regions?** → CP distributed system (Spanner, CockroachDB, YugabyteDB). Pay the latency.
4. **Can we tolerate eventual consistency?** → AP system (Cassandra, DynamoDB). Free bidirectional writes; cheap.
5. **Is this OLAP / analytics?** → Specialized column-store with eventual or batch consistency (BigQuery, Redshift, Snowflake).


Thread C's bank: option 3. Expected latency: 10–20 ms per commit across regions. Acceptable for banking workflows but not for chat applications.


Thread A's university: probably option 1 or 2. The registration database fits on one machine; a primary + standby for failover is sufficient.


Thread B's analytical join: option 5. A column-store where consistency is per-day is fine for analytics.


## Tradeoffs Summary


- **CAP forces a choice between consistency and availability under partition.** When the network splits, you either refuse requests to keep replicas in sync (CP) or answer them knowing replicas may disagree (AP); partition tolerance is not optional in any real distributed system.
- **PACELC extends the cost to normal operation.** Even with a healthy network, a strongly consistent write must cross a quorum of replicas, so systems that prize low latency deliberately weaken consistency during steady state, not just during partition.
- **Single-leader replication trades write scalability for operational simplicity.** One writer means no write conflicts and easy reasoning, but the leader is a throughput ceiling and a failover hazard; multi-leader lifts the ceiling at the cost of conflict resolution.
- **Leaderless (Dynamo-style) tunability trades clean semantics for knobs.** `R + W > N` gives strong reads when you want them and fast reads when you don't, but clients now carry the responsibility of choosing per-operation consistency — a constant source of subtle bugs.
- **Synchronous replication trades commit latency for RPO=0.** Waiting for the standby acknowledgment pays a network round-trip on every commit in exchange for losing no committed data on failover; asynchronous replication reverses the bargain.
- **Consensus (Raft/Paxos) trades latency for non-blocking progress.** Replicating each write to a majority costs a round-trip but survives minority failures without human intervention — unlike 2PC, which blocks on coordinator failure.
- **Sharding trades cross-partition expressiveness for horizontal write scale.** A good partition key makes most queries local and linear; a bad one makes cross-shard joins and transactions the hot path and eats every scalability gain.


## 18.10 Exercises


### Concept Check


1. State the CAP theorem in one sentence. Under what condition does the tradeoff apply?
2. Distinguish primary/standby replication from multi-primary. Name one scenario where each is preferable.
3. Explain "eventual consistency" precisely. Does it forbid any data loss?
4. What is a quorum? For N=5 replicas with W=3 and R=3, is the system strongly consistent? Why?
5. Describe two-phase commit. What can go wrong if the coordinator crashes between phase 1 and phase 2?
6. What is a CRDT, and why is it useful for multi-master replication?
7. Summarize PACELC in one sentence.


### Application Problems


1. A social media feed replicates across three continents. Writes are local; reads see any replica. Describe: which consistency guarantees you can offer, which anomalies are possible, and how you might inform users when their post is visible.


2. A bank with two data centers replicates account balances synchronously. A network partition isolates one data center. Describe the user experience in both data centers under a CP strategy and an AP strategy.


3. A shopping cart stored in Cassandra uses LWW for conflict resolution. Describe a scenario where a user loses an item from their cart silently. Propose a conflict-free schema for the cart.


4. A payment system uses MongoDB with majority-write-concern (waits for writes to be on majority replicas). Under what partition scenarios does it remain available? When does it stop accepting writes?


Hint
"Majority" means strictly more than half the replicas. For a given replica count N, which partitions still leave a majority reachable from the primary? Which partitions isolate the primary from more than half the set, and what does the primary do when it notices?


1. A video streaming service has 100 million users. Each user's watch history grows linearly with use. Propose a partitioning strategy. Which queries are local; which are scatter-gather?


2. Design a quorum configuration for a distributed database with 7 replicas that must survive 3 simultaneous failures without data loss. What values of N, W, R satisfy this?


Hint
"Survives 3 failures" means writes must still reach enough live replicas to be durable, and reads must still see the latest write. Translate those two conditions into inequalities on W and R given N=7, then check that `R + W > N` also holds.


1. An e-commerce site replicates across US-East and US-West. A partition lasts 10 minutes. During the partition, each region processes 10,000 orders. Describe the reconciliation problem that arises when the partition heals.


Hint
Distinguish between orders that touch disjoint data (each user only ordered in one region) and orders that touch shared data (inventory counts, coupon usage, uniqueness constraints). Which class is trivial to merge? Which class may have irreconcilable conflicts, and what business rule decides the winner?


### Think Deeper


1. Why does the CAP theorem say you must give up *one* of C/A/P but most real systems give up *partial* amounts of each? Frame this in terms of PACELC and degrees of availability.


2. Spanner uses TrueTime — a specialized clock service with bounded uncertainty. Design an alternative that achieves strong consistency without physical clocks. What does your design trade off?


3. A startup argues "we're small; we don't need distribution." Two years later they are down for 12 hours because their single server's disk failed. Design a minimal availability story that would have avoided the downtime. What is the first step?


4. Consider a system with multi-master replication across three regions and LWW conflict resolution. Construct a sequence of writes where the "correct" final value is lost despite no failures. What does this say about LWW?


5. Two-phase commit has a blocking failure mode. Paxos/Raft avoid it by requiring majority consensus for leadership changes. Why can the majority always make progress? What is the cost of "no leader for a brief moment" in a Paxos system?


Hint
Think about why two majorities of the same set must overlap in at least one node. What does that overlapping node remember from the previous leader's writes, and how does the new leader use it? Then consider what clients experience during the election window — rejects, retries, or something else?


1. Thread C's bank account at scale: 100 million accounts replicated across 5 global regions, each expecting 5000 USD worth of traffic per day. Design the partitioning and replication strategy. Estimate the commit latency per region. Which of CAP do you give up, and why is that the right choice for a bank?


Hint
Start by deciding where each account "lives" — is partitioning by account ID enough, or do you need a home region per account? Then compute the commit round-trip: how many replicas must ack, and what is the speed-of-light floor between the furthest two? Finally, ask what the bank loses if it picks AP and whether regulators would accept it.


## Chapter Summary


**Distribution** is motivated by scale, availability, and geography — each with different design implications. **Replication** (primary/standby, multi-primary, leaderless) keeps copies of data across machines; **partitioning** (sharding) splits the dataset across machines.


The **CAP theorem** states that under network partition, a distributed system must choose between **consistency** and **availability**. **PACELC** refines this to include the latency cost during normal operation. Real systems are classified as **CP** (relational DBs, Spanner, CockroachDB) or **AP** (Cassandra, DynamoDB); no truly distributed CA system exists because partitions are inevitable.


**Eventual consistency** is the weak baseline of AP systems; stronger guarantees — read-your-writes, monotonic reads, causal — are available through client-side tracking. **CRDTs** provide conflict-free merging for specific data shapes.


**Distributed transactions** cross partitions; **two-phase commit** gives atomicity but has blocking failures. **Consensus protocols** (Paxos, Raft) underpin modern strongly-consistent distributed databases, making progress under minority failures.


Thread C's bank, replicated across continents, must choose CP (reject withdrawals during partition) or AP (allow both, reconcile later). Most banks choose CP. Thread A's university is fine on a single node. Thread B's analytics fits best in a column-store warehouse.


Chapter 19 examines one such store: **column-oriented OLAP systems** like DuckDB, ClickHouse, and Snowflake, which fundamentally reorganize storage for analytical queries and can answer Thread B's original 20-minute query in milliseconds on a column store — for completely different reasons than indexes.

© Socratopia — socratopia.app← PreviousCrash Recovery — WAL and ARIESNext →Column Stores and OLAP•*Spanner waits out TrueTime's uncertainty window on every commit — roughly 7 milliseconds — to earn continent-spanning strong consistency. Want to think through what that costs at your transaction rate?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: Column Stores and OLAP


Every chapter before this one, at the physical level, has discussed **row-oriented** storage. A row of a table is a contiguous byte sequence in a page; rows are the unit of I/O; indexes point at rows. This is the right choice for OLTP: the transactional workload fetches whole rows, updates a few attributes, and moves on. Row-orientation matches the access pattern.


But the OLTP assumption does not fit analytical workloads. An OLAP query like


```
SELECT country, AVG(price) FROM sales WHERE year = 2025 GROUP BY country;
```


reads three columns (`country`, `price`, `year`) out of perhaps 50. On row storage, the engine must read the entire row — all 50 columns' worth of bytes — even though 94% of them are ignored. If the table is 10 GB, you read 10 GB just to get 600 MB of useful data. The bandwidth waste is enormous.


**Column-oriented** storage addresses this directly. Each column is stored together, in a separate file or page range. Reading three columns means reading three column files, not 50. The I/O shrinks proportionally. Combine that with specialized compression, vectorized execution, and optional in-memory formats, and the same query that takes 20 minutes on a row store runs in 100 milliseconds on a column store.


This chapter explores the column-store revolution, why it happened, how it works, and which systems use it. Thread B's 20-minute query finds its third answer — not indexes, not optimization, not query rewriting, but a *storage layout* that matches the analytical workload.


## 19.1 Row-Store vs Column-Store — The Physical Difference


Consider a tiny table:


```
Orders (order_id INT, customer_id INT, product_id INT, price DECIMAL, date DATE, country CHAR(2))
```


Four rows:


```
1 | 42 | 7 | 19.99 | 2025-01-15 | US
2 | 17 | 7 | 29.99 | 2025-01-15 | DE
3 | 42 | 5 | 19.99 | 2025-02-01 | US
4 |  8 | 9 |  9.99 | 2025-02-02 | JP
```


### Row-store layout


Pages hold complete rows:


```
Page 1:
  [1, 42, 7, 19.99, 2025-01-15, US]
  [2, 17, 7, 29.99, 2025-01-15, DE]
  [3, 42, 5, 19.99, 2025-02-01, US]
  [4,  8, 9,  9.99, 2025-02-02, JP]
```


A query that wants just `country` still reads all page bytes.


### Column-store layout


Each column in its own region:


```
order_id:    [1, 2, 3, 4]
customer_id: [42, 17, 42, 8]
product_id:  [7, 7, 5, 9]
price:       [19.99, 29.99, 19.99, 9.99]
date:        [2025-01-15, 2025-01-15, 2025-02-01, 2025-02-02]
country:     [US, DE, US, JP]
```


A query for `country` reads only the country region. A query for `country, AVG(price)` reads country and price. Nothing else.


### The implication at scale


Orders table: 10 million rows, 50 columns, 10 GB total (~200 bytes per row).
Query: `SELECT country, AVG(price) FROM Orders WHERE year = 2025 GROUP BY country;`


- **Row store**: reads 10 GB.
- **Column store**: reads 3 columns out of 50. Country + price + year ≈ 600 MB. 17× less I/O.


At ~3 GB/s SSD bandwidth: 3.3 seconds row-store, 200 ms column-store. Plus compression (next section) can take column-store down to ~50 MB for these three columns; ~15 ms.


### Common Misconception


"Column store is faster because of compression." Compression helps, but the *primary* win is I/O elimination — reading only the needed columns. Compression is a secondary amplifier that turns a 10× win into a 50× win.


## 19.2 Compression — Why It Works on Columns


Columns compress radically better than rows because all values in a column are of the same type and often share structure.


### Run-length encoding (RLE)


A sorted column like `date` in our Orders table is often runs of the same value.


```
date: [2025-01-15, 2025-01-15, 2025-02-01, 2025-02-02]
```


Encoded as:


```
(2025-01-15, 2) (2025-02-01, 1) (2025-02-02, 1)
```


Saves enormously for date columns, categorical columns, status flags — anywhere consecutive rows tend to match.


### Dictionary encoding


For columns with few distinct values, build a dictionary:


```
country values: [US, DE, US, JP]
Dictionary: {0: US, 1: DE, 2: JP}
Stored column: [0, 1, 0, 2]
```


`country` used 2 bytes per row; now uses log₂(distinct_count) bits. Average reduction: 3–10× for text-ish categorical data.


### Bit-packing


An integer column with values 0 to 7 fits in 3 bits. Instead of 4 bytes per value:


```
[3, 7, 1, 5, 2, 6, 0, 4]
```


pack into 3 bytes total. For low-cardinality integer IDs, savings are 4–10×.


### Frame-of-reference / delta encoding


Column values are close to each other: instead of storing the raw values, store deltas from a base.


```
timestamps: [1700000000, 1700000005, 1700000012, 1700000018]
Base: 1700000000
Deltas: [0, 5, 12, 18]
```


Deltas are small; fit in fewer bits.


### The combined effect


A well-designed column store combines these techniques per column, automatically choosing based on data characteristics. Reported compression ratios on real datasets: 5–20×. A 1 TB row-store table becomes 50–200 GB in a column store. Cloud warehouses sell on this property alone.


### Vectorized decompression


Chapter 11 introduced vectorized execution — processing batches of 1024 tuples at a time. Compressed columns can often be decompressed *into* vector registers without materializing the full decoded column. SIMD instructions apply predicates on compressed data directly (comparisons on dictionary codes, for instance). Another 2–5× speedup.


## 19.3 The Cost: Writes


Column stores are superb at read-heavy workloads. They pay for it on writes.


### Inserting a row


In a column store, inserting one row means appending one value to each of N columns. Each column lives in its own file/region. Naively: N page writes for one row. In row store: 1 page write for one row.


Real column stores mitigate this:


- **Batch inserts**: only allow inserts in large batches (typical: 10,000+ rows). Each batch becomes a new "row group" containing N per-column buffers.
- **Delta stores**: buffer recent inserts in a small row-store table; periodically convert to columnar. Queries union-scan both.
- **Append-only semantics**: no UPDATE, no DELETE — only INSERT or re-creation. Makes storage much simpler.


### Updates and deletes


Columnar data is compressed and ordered for analytical access. Updating a single row means decompressing the row group, modifying one value, recompressing. Expensive.


Two common strategies:


- **Logical delete + insert**: mark the old row as deleted; append a new row. Deletes via a "visibility bitmap." Periodic compaction rewrites without deleted rows.
- **Immutable data + time travel**: every "update" creates a new immutable file; the system tracks which file is current. Examples: Snowflake's time-travel feature, Delta Lake, Iceberg.


For OLTP workloads (many small updates), these costs are prohibitive. Column stores are not a replacement for row stores in transactional settings.


### Tradeoff


- **Row store**: fast writes (one page per row), slow analytical reads (whole row per access).
- **Column store**: slow writes (one page per column), fast analytical reads (only needed columns).


The workload determines which is right. Modern "HTAP" systems (Hybrid Transactional/Analytical) combine both — the next section.


## 19.4 Modern Column-Oriented Systems


### DuckDB


An in-process column store (think "SQLite for analytics"). Single file, library-style, runs inside your Python/Jupyter process. Vectorized execution, compressed storage. Designed for up to tens of GB on a single machine. Very widely used in data science.


### ClickHouse


Open-source distributed column store from Yandex. Optimized for time-series and log analytics. Handles petabyte-scale. Writes append via "MergeTree" (a log-structured store that periodically compacts).


### Snowflake, BigQuery, Redshift


Cloud data warehouses. Storage is columnar (in variants of Parquet or proprietary formats). Compute and storage are decoupled — you pay for storage once, spin up compute clusters to query. All three support full SQL and transactions; all three are analytical.


### Apache Parquet, ORC, Arrow


Not databases but **columnar file formats**. Parquet is the de facto standard for columnar files in data lakes. ORC (Optimized Row Columnar) is similar. Arrow is the in-memory columnar format; many engines use Arrow for exchange.


These formats are not bound to one engine — DuckDB, Spark, Polars, Presto, Trino all read Parquet directly. This is a major shift: storage is commoditized, compute is chosen per-query.


### PostgreSQL extensions


Citus and Hydra add columnar storage to PostgreSQL for specific tables. The same database serves both OLTP (row-store tables) and OLAP (column-store tables). HTAP within one engine.


### Vertica and the HP heritage


The original commercial column store, developed by database pioneers. Still in use at enterprises. Architectural template that many modern systems follow.


## 19.5 Column Stores and MVCC


How does MVCC work in a column store?


### Version columns


Add xmin and xmax to every row group. Transactional read filters by snapshot visibility. The per-column storage can include a hidden "visibility" column.


### Immutable storage + deletion bitmaps


Most modern column stores use immutable file segments. Deletes are logged in a bitmap ("row 37 of segment 12 is deleted as of xid 4291"). Queries read data + apply bitmap filter. Old data survives for time-travel queries; periodically garbage-collected.


> **Garbage collection is itself a write.** In a row store, vacuuming dead row versions modifies individual heap pages in place — targeted writes to specific pages. In a column store, there is no "in place" update. When a row group contains too many deleted rows to be worth keeping, the garbage collector must **rewrite the entire row group** — reading all surviving rows from every column in the group and writing new column files. For a row group with 100,000 rows and 50 columns of 8 bytes each, that is ~40 MB of reads and ~40 MB of writes, even if only a handful of rows were deleted. This makes column-store GC an expensive batch operation, not an incremental background task. Systems like Snowflake and Delta Lake schedule GC as periodic maintenance jobs (`VACUUM` in Delta Lake, retention-based expiry in Snowflake) rather than as continuous background work. The operational implication: deleting a row from a column store may not visibly reduce storage until the next GC cycle rewrites the affected row groups.


### Compare with row-store MVCC


Row-store MVCC (Chapter 16) mixes versions within heap pages. Column-store MVCC typically separates data (immutable) from visibility metadata (mutable bitmap). This matches the column-store pattern: data written once, read many times, updated rarely.


Time-travel queries — "show me this table as of yesterday at 3 PM" — become natural: just apply the bitmap as of that time.


## 19.6 Thread B — The 20-Minute Query on a Column Store


Thread B's query:


```
SELECT s.name, c.title, i.name
FROM Students s
JOIN Enrollments e ON s.id = e.student_id
JOIN Courses c ON e.course_id = c.id
JOIN Instructors i ON c.instructor_id = i.id
WHERE s.year = 4;
```


In a row store without indexes: 20 minutes.
In a row store with indexes: 2 seconds.
In a column store: ~100 ms on a modest machine.


### Why


- Column stores read only needed columns. For this query: `s.name`, `s.year`, `s.id`, `e.student_id`, `e.course_id`, `c.id`, `c.title`, `c.instructor_id`, `i.id`, `i.name`. Perhaps 10 columns out of 30+. Each column ≈ 8 bytes per row.
- Data is compressed. Dictionary-encoded `year` column: 800,000 rows × 2 bits = 200 KB.
- Vectorized execution: predicates on year column applied SIMD over dictionary codes. 100 MB/s of throughput per core turns into 10 GB/s of logical tuples.
- Hash joins run on dictionary-coded keys. No text comparisons; integer equality on compressed codes.


A modern machine — 32 cores, SSD, 64 GB RAM — answers this query on a 100 MB columnar representation in &#x3C; 100 ms. The row-store with indexes (Chapter 10) answered in 2 seconds, which is already very fast; the column store is another 20× on top.


### Why not use column stores for everything?


Writes. A single-row INSERT on a column store with 50 columns requires 50 column-region updates. Batching mitigates this but latency for individual inserts is high. OLTP workloads (one row per user request) are poor fits. Column stores shine on bulk loads and immutable data.


## 19.7 OLAP Queries and Workload Characteristics


### Definition: OLAP (Online Analytical Processing)


Workloads characterized by:


- Large scans over big tables.
- Aggregations and groupings.
- Few concurrent users (relative to OLTP).
- Batch or interactive analytics.
- Read-heavy, write-rare.


### Definition: OLTP (Online Transaction Processing)


Workloads characterized by:


- Small, point-located queries.
- Reads and writes of individual rows.
- Many concurrent users.
- Strict latency requirements.
- Mixed read/write.


Row stores fit OLTP. Column stores fit OLAP. Many real systems have both workloads — "HTAP" or "operational analytics" — requiring either two databases (replicated) or one database with both row and column formats.


### Star schemas and snowflake schemas


OLAP databases often use a **star schema**: one large **fact table** (sales, events, measurements) surrounded by smaller **dimension tables** (customers, products, dates). Fact tables grow fast; dimension tables are small and relatively static.


```
Fact: Sales(date_id, product_id, customer_id, store_id, quantity, price)
Dimensions: Dates, Products, Customers, Stores
```


Queries join the fact table to dimensions, filter, and aggregate. Column stores are particularly well-tuned for this — the fact table is the target of most I/O, and star-schema queries access only a few dimension columns per query.


**Snowflake schemas** normalize dimensions further (dates → year, month, week; products → category, subcategory). Less common; adds joins.


## 19.8 Aggregations and Materialized Views in OLAP


Analytical queries are expensive. A common optimization: **pre-compute** aggregates.


### Materialized aggregates


Store `daily_sales_by_country` as a separate table, refreshed nightly. Queries read the small aggregate table instead of scanning the fact.


Column stores often extend this to **cubes** — precomputed aggregates across many group-by combinations — and to **streaming incremental refresh**, where new fact rows update aggregates continuously.


### Auto-materialized views


Modern warehouses (Snowflake, BigQuery) sometimes detect common query patterns and automatically materialize them. Transparent to the user; periodically refreshed.


### Tradeoff


Precomputation makes reads instant but requires refresh. Staleness is the cost. A real-time dashboard refreshed every 30 seconds might use a continuous pipeline; a monthly board report uses a nightly batch.


## 19.9 Partitioning in OLAP


OLAP tables are often partitioned by **time**: one partition per day, week, or month. A query with `WHERE date BETWEEN ...` reads only the relevant partitions (**partition pruning**, Chapter 12).


```
Partition 2025-01:
  [january data]
Partition 2025-02:
  [february data]
...
```


Benefits:


- Queries touching recent data ignore old partitions.
- Old partitions can be archived or compressed more aggressively.
- Bulk-drop: `DROP PARTITION 2020-01` is O(1), much faster than `DELETE ... WHERE date &#x3C; ...`.


Partitioning is the reason you can query 10 years of time-series data in a few hundred milliseconds: the engine reads only the last week's partitions.


## 19.10 When to Use a Column Store


- **Pure analytics on large data**: data warehouses, BI dashboards, log analysis. Clear win.
- **Mixed workload with high read ratio**: consider HTAP (Postgres + column extension, or SQL Server columnstore indexes).
- **Write-heavy OLTP**: stay with row store.
- **Time-series data**: column stores with time-partitioning are the best option.
- **Data lake exploration**: Parquet files on object storage, queried by DuckDB or Spark. No database server needed.


### Common Misconception


"Column stores replace row stores." They are complements. Amazon runs its consumer site on row-store databases (DynamoDB, Aurora) and reports/analytics on Redshift (column). Most serious data systems combine both.


## Tradeoffs Summary


- **Column-oriented storage trades write-path efficiency for read-path selectivity.** Scanning only the columns a query needs eliminates most I/O for analytical workloads; the cost is that inserting one row touches every column region, so writes are an order of magnitude slower than in a row store.
- **Heavy compression trades CPU decode cost for bandwidth.** Dictionary, RLE, bit-packing, and delta encoding shrink column bytes by 5–20×, and modern SIMD pipelines decode on the fly — but queries that actually need to materialize many distinct raw values spend real CPU, and compression tuning becomes part of the schema design.
- **Vectorized execution trades per-tuple generality for batch throughput.** Processing 1024 tuples at a time amortizes function-call and instruction-decode overhead; queries with heavy per-tuple branching, user-defined functions, or scalar iterators lose some of this win.
- **Immutable files plus deletion bitmaps trade update latency for append-only simplicity.** Rewriting a row means re-encoding a row group, so column stores favor logical delete + insert with periodic compaction — great for bulk loads and time travel, painful for OLTP-style small updates.
- **OLAP layout trades OLTP performance for analytical performance.** Column stores are not a drop-in replacement for row stores; real systems usually keep both and connect them with CDC or ETL, paying for two engines because neither covers the whole workload.
- **Time-partitioning trades metadata complexity for partition pruning.** One partition per day or month lets queries skip 99% of historical data and makes retention a metadata drop, at the cost of managing hundreds of partitions and watching out for small-partition overhead.


## 19.11 Exercises


### Concept Check


1. Explain the fundamental difference between row-oriented and column-oriented storage with an example.
2. Name three compression techniques commonly used in column stores and give an example column type each is good for.
3. Why do column stores pay a cost on writes? Describe one mitigation strategy.
4. What is a fact table in a star schema? Why are fact tables good candidates for columnar storage?
5. How does MVCC work differently in a column store compared to a row store?
6. Describe partition pruning and give an example of a query that benefits.


### Application Problems


1. A 10 TB table has 100 columns; a typical analytical query reads 5 columns. Estimate the I/O cost on row storage and column storage. Include compression assumptions.


Hint
Row storage must read the entire table regardless of which columns the query needs. Column storage reads a fraction proportional to the columns selected, then shrinks further by a compression ratio. What fraction of 10 TB does the column store actually read under a realistic 5× compression assumption?


1. You have a time-series table of sensor readings: `(sensor_id, timestamp, value, battery, temperature)` — 1 billion rows/day. Design a storage layout and partitioning scheme. Which database would you use?


2. Thread B's 20-minute query: describe step by step why it runs in ~100 ms on a column store. Identify the three largest savings (I/O reduction, compression, vectorization) in percent of total time.


3. A star-schema data warehouse has a Sales fact table (10 TB) and five dimension tables (10 MB each). A typical query joins Sales to two dimensions. Why are dimension tables often kept in memory, while the fact table is on disk?


4. A startup is building a user-event analytics dashboard with 10M events/day. Recent data is hot (last 7 days); old data is cold (up to a year). Design a storage strategy that optimizes both query latency and cost.


Hint
Think in two tiers. What engine or format serves sub-second queries on the last 7 days, and what cheaper layout holds the other 358 days where query latency can be seconds? How does data move from hot to cold, and how does a single dashboard query transparently hit the right tier?


1. A data scientist loads a 50 GB CSV into DuckDB for analysis. Queries run 10× faster than on her PostgreSQL OLTP server with the same CPU. Explain the specific architectural differences driving the speedup.


2. You need to update one row in a 1 TB column-store table. Describe what the engine must do and roughly how expensive it is compared to the same update on a row-store.


Hint
Columns are compressed in row groups, and row groups are immutable in most modern engines. What must happen to update one value inside a row group — in place, or via the "logical delete + insert" pattern? Compare the bytes touched and the write amplification against a row store's single page update.


### Think Deeper


1. HTAP systems promise row-level OLTP performance and column-level OLAP performance in one engine. Describe architecturally how this is achieved (not specific products, but general approaches).


2. Parquet files are immutable once written. How does a data lake handle updates? Compare the approaches of Delta Lake, Iceberg, and Hudi at a high level.


3. A column store scans 1 GB of compressed dictionary-encoded data to answer a query. If the underlying data would have been 10 GB uncompressed, and the CPU decompression rate is 2 GB/s, estimate the query time on a 3 GB/s disk versus a 10 GB/s network attached storage. Which is the bottleneck?


Hint
Compute three independent times: how long to read 1 GB from each storage, and how long CPU takes to decompress 1 GB into 10 GB of logical data at 2 GB/s. The slowest of these three caps the query. Which storage medium moves the bottleneck off disk and onto the CPU?


1. Argue that "big data" systems like Hadoop were successful for a specific reason: they normalized the column-store + columnar-file + distributed-query pattern and made it runnable on commodity hardware. What would have to be true for the pattern to have succeeded as a *closed* proprietary product?


2. Modern cloud warehouses (Snowflake, BigQuery) separate compute and storage. Explain why this separation is compatible with column-store architecture but awkward for row-store OLTP systems.


3. Design a system where row-store tables and column-store tables coexist, with a single query engine serving both. What architectural primitives (query planner, storage manager, transaction coordinator) need adjustment?


4. Thread B's query in a column store runs in 100 ms. Suppose the dataset grows 1000× (billion rows). Would the column-store time scale linearly (100 seconds)? Or is there a scaling mechanism that keeps it closer to 100 ms? (Hint: partitioning, parallelism.)


Hint
Work through which parts of the query scan 1000× more data and which do not. If you add 1000 cores of parallelism, what fraction of the work parallelizes cleanly? What parts — merging aggregates, final sort, network shuffles — refuse to scale past some bound, and how do they set the floor on latency?


## Chapter Summary


**Column-oriented storage** reorganizes tables so that each column lives together on disk. For **analytical** queries — which typically read a few columns out of many — column stores reduce I/O by factors of 10–100× relative to row stores. Combined with **columnar compression** (RLE, dictionary, bit-packing, delta) and **vectorized execution**, the speedup often exceeds 20× end-to-end.


The cost is on **writes**. Inserting one row means writing N column regions; updating or deleting a row is expensive. Column stores are **write-once, read-many** in design. Mitigations include batched inserts, delta stores, immutable files with deletion bitmaps, and compaction.


**Modern column stores** include DuckDB (embeddable analytical engine), ClickHouse (distributed log/time-series analytics), Snowflake/BigQuery/Redshift (cloud warehouses), and columnar file formats like Parquet that decouple storage from compute.


**Star schemas** with a large fact table and small dimensions suit column stores well; **time-based partitioning** lets queries prune old data quickly. **Materialized aggregates** precompute expensive rollups.


Thread B's 20-minute query, which became 2 seconds with indexes and 200 ms with a good optimizer in Chapter 12, answers in **100 ms on a column store** — for completely different architectural reasons. Each chapter has offered a different lens on the same question; collectively they explain the diversity of database designs.


Chapters 20–21 explore the rest of the non-relational landscape: **document stores**, **key-value stores**, **wide-column** stores, and **LSM-tree**-based engines. Chapter 22 asks how to choose between all of them — **polyglot persistence**.

© Socratopia — socratopia.app← PreviousDistributed Databases and the CAP TheoremNext →Document and Key-Value Stores•*Thread B's slow query went from 20 minutes to 2 seconds with indexes in chapter 12, and now to 100 ms with a column store — three completely different approaches to the same problem. Which one surprised you most?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: Document and Key-Value Stores


The relational model, for all its elegance, forces the application to squeeze its data into tables and foreign keys. That works beautifully for the university registration system. It works awkwardly for a product catalog where one product has ten optional attributes and another has three. It works poorly for a cache where the only thing you need is "give me the value for this key, fast." It does not work well for a graph of social connections.


Non-relational databases arose from these friction points. Three major families dominate in the 2020s: **key-value stores** (Redis, Memcached, DynamoDB as KV), **document stores** (MongoDB, CouchDB), and **wide-column stores** (Cassandra, HBase — covered in Chapter 21). Each family trades parts of the relational contract for some other benefit: schema flexibility, operational simplicity, horizontal scale, extreme throughput on narrow operations.


> **Terminology alert.** This chapter uses "wide-column stores" (Cassandra, HBase) to mean distributed databases that organize data by row and column families, with each row potentially having a different set of columns. This is *not* the same as **column-oriented stores** (Chapter 19 — DuckDB, Snowflake, ClickHouse), which store data column-by-column for analytical workloads. The naming collision causes genuine confusion in the industry: "Cassandra is columnar" is a common but incorrect statement. Cassandra's physical storage is row-oriented within each SSTable partition; it is "column-flexible" (each row can have different columns) but not column-oriented for analytics.


This chapter covers key-value and document stores. The next chapter covers wide-column stores and the LSM trees that make them possible. Chapter 22 closes with the question every real system faces: **which database for which workload?**


We will not disparage these stores as "less than" relational. They are different tools. Many of the greatest applications of our era are built on careful combinations of all of them. Understanding the tradeoffs is what lets you choose.


## 20.1 Key-Value Stores — The Simplest Database


### Definition: Key-value store


A database that maps opaque keys to opaque values. The only operations are `GET(key)`, `PUT(key, value)`, `DELETE(key)`, and sometimes `SCAN(key_prefix)`. No schemas, no queries, no joins, no secondary indexes in the pure form.


### Examples


- **Redis**: in-memory, extremely fast (tens of thousands to millions of ops/sec), rich data types (strings, lists, sets, hashes, sorted sets), optional durability.
- **Memcached**: in-memory, simpler than Redis, caching layer only.
- **DynamoDB**: cloud-native distributed KV; also supports document-like nested attributes. Millions of ops/sec, pay-per-use.
- **RocksDB / LevelDB**: embedded KV libraries; LSM-tree-based. Used inside many other systems as the underlying storage engine.
- **etcd / Consul**: small KV stores optimized for configuration and coordination; strongly consistent via Raft.


### Why so simple?


A single `GET(key)` is one of the few operations whose ideal implementation is so specialized that dedicating a database to it pays off. Caches, session stores, rate-limit counters, leaderboards — all answered with a `GET(key)` in microseconds.


### Access patterns


- **GET**: O(1) with hashing, O(log N) with B-tree-like structures.
- **PUT**: O(1) or O(log N).
- **Range scans**: require ordered keys; not all KVs support them.
- **Multi-key operations**: transactional multi-get/multi-put requires more machinery.


The canonical KV does one key at a time. Redis adds atomic multi-key operations via its transactional MULTI/EXEC; DynamoDB has conditional updates and transactional writes; etcd guarantees atomic multi-key updates through the Raft log.


### Common Misconception


"Key-value stores don't scale because they can't do joins." The lack of joins is the reason they *do* scale. Every KV request hits exactly one key — which is exactly one partition. The system is embarrassingly parallel. A million keys spread across 10 nodes each handles 100,000 — with no coordination.


## 20.2 Redis — The Swiss Army Knife


Redis deserves a deeper look because it has become, in practice, the default in-memory cache layer of the web.


### Data types


- **Strings**: byte sequences, up to 512 MB.
- **Lists**: ordered collections, O(1) push/pop on both ends.
- **Sets**: unordered, unique values.
- **Hashes**: key → field → value (like a one-deep nested map).
- **Sorted sets**: values ordered by a floating-point score.
- **Streams**: append-only logs with consumer groups.
- **HyperLogLog**: probabilistic cardinality estimator.
- **Geospatial**: geo-indexed coordinates.


Each has constant-time primitives matched to specific use cases. A rate limiter is a `SETEX user_id:rpm 60 0` plus `INCR`. A leaderboard is a `ZADD leaderboard score user_id` plus `ZRANGE leaderboard 0 10`.


### Redis Stack and Modules


The core Redis types above cover cache and session workloads. For more complex use cases, **Redis Stack** bundles official modules that extend Redis's capabilities while keeping the in-memory, single-threaded architecture:


| Module | Capability | Typical use case |
|---|---|---|
| **RedisSearch** (RediSearch) | Full-text search, vector similarity, geospatial queries | Search-as-a-cache layer; semantic search over embeddings |
| **RedisJSON** | Native JSON document storage with JSONPath queries | Document cache without document-store overhead |
| **RedisTimeSeries** | Time-series data with automatic downsampling and retention policies | IoT telemetry, metrics aggregation |
| **RedisGraph** | Graph queries (Cypher syntax) over in-memory adjacency lists | Social network features, recommendation engines |
| **RedisBloom** | Bloom filters, Cuckoo filters, Top-K, Count-Min Sketch | Probabilistic membership and frequency tracking |


These modules run in the same Redis process and use the same persistence mechanisms (AOF/RDB). They are useful when the data model is already in Redis and you want richer queries without adding another store. The tradeoff: modules add memory overhead and some introduce O(n) operations that can block Redis's single-threaded event loop under large datasets — monitor `SLOWLOG` carefully when using them at scale.


### Persistence options


Redis is in-memory by design but offers optional persistence. The exact durability guarantee depends on which mode you enable and how you configure `fsync`:


| Configuration | Data loss window on crash | Write overhead | When to use |
|---|---|---|---|
| No persistence (default in some deploys) | **Everything since last restart** | Zero | Pure cache; data reconstructable from primary store |
| RDB snapshot only, `save 900 1` | Up to 15 minutes of writes | Periodic fork (minor pause) | Cache that survives planned restarts |
| AOF `appendfsync no` | Whatever the OS buffered (up to seconds) | Low | Rarely useful — fsync behavior is OS-dependent |
| AOF `appendfsync everysec` (AOF default) | **Up to 1 second** of writes | Moderate (one fsync/sec) | Most production Redis-as-primary deployments |
| AOF `appendfsync always` | **At most the last unacknowledged write** | High (fsync every write) | Financial or critical state; 10× slower |
| RDB + AOF (both enabled) | Same as AOF (AOF is the stricter) | AOF overhead + periodic RDB fork | Recovery speed + safety |


**Key insight: "durable" is a spectrum, determined by which mode you pick.**


- In `appendfsync always`, Redis `fsync`s the AOF **before** acknowledging the client — a committed write is on disk, like PostgreSQL's `synchronous_commit = on`. This is the only Redis mode that gives single-node durability comparable to a WAL-backed RDBMS.
- In `appendfsync everysec` (the default), Redis acknowledges the client **before** the next fsync — so a crash within the 1-second window can lose already-acknowledged writes. This is the common source of the folk claim that "Redis can lose committed data."
- In `appendfsync no`, Redis never calls fsync explicitly; the kernel flushes when it chooses. Durability depends on how much the OS has buffered — potentially tens of seconds.


Where Redis remains weaker than PostgreSQL even at `appendfsync always` is the **multi-node story**. PostgreSQL with synchronous replication + `synchronous_commit = remote_apply` guarantees the write is durable on at least one replica before ack. Redis's equivalent — `WAIT N timeout` — is advisory (the client *requests* N replicas; if the timeout expires, the command still succeeds, no matter how many actually acknowledged) and Redis does not use consensus, so failover via Sentinel can lose writes that were on the old primary but not yet on the new one.


For strict durability — "a committed write will survive any single-node crash and any single replica loss" — you need Redis Cluster (sharding) + Sentinel (automated failover) + `appendfsync always` + client-side `WAIT` with a strict non-zero timeout and explicit failure handling. Even then, the durability guarantee is weaker than a well-tuned synchronously-replicated PostgreSQL. This is why Redis is a great cache and a constrained system of record: durability is achievable but must be assembled explicitly.


### When Redis is the right answer


- Caching results of expensive database queries.
- Session storage for web applications.
- Rate limiting and counting.
- Pub/sub messaging.
- Real-time leaderboards, presence systems.


### When Redis is the wrong answer


- Data that must be strongly durable (Redis's persistence is asynchronous).
- Data that exceeds RAM — Redis can spill, but not gracefully at very large scale.
- Complex queries (no joins, no aggregates).


### Thread A's use of Redis


The university's registration system could use Redis for:


- Caching a student's enrollment list (lookup by student_id).
- Rate-limiting registration attempts ("no more than 10 enrollments per minute").
- Real-time seat counts for UI responsiveness (with periodic reconciliation to the authoritative PostgreSQL).


Not for the authoritative data. The source of truth stays in PostgreSQL; Redis is a fast cache.


## 20.3 Document Stores — JSON as the Table Row


### Definition: Document store


A database that stores hierarchical, self-describing documents (usually JSON or BSON) instead of rigid rows. Each document has its own schema; documents in the same collection may differ in fields.


### Examples


- **MongoDB**: by far the most popular. Replicated, sharded, rich query language.
- **CouchDB**: document + multi-master replication with conflict resolution.
- **Couchbase**: document + KV; commercial; high-throughput.
- **Firestore**: Google's serverless document store. Real-time updates.
- **DocumentDB (Amazon)**: MongoDB-compatible cloud service.


PostgreSQL and MySQL also have JSON column types that let them act partially like document stores; in many cases this dual-mode capability makes a separate document store unnecessary.


### The document model


A document is a JSON object. A `users` collection might have:


```
{
  "_id": "42",
  "name": "Alice",
  "email": "alice@example.com",
  "addresses": [
    {"type": "home", "street": "123 Main", "city": "SF"},
    {"type": "work", "street": "456 Market", "city": "SF"}
  ],
  "preferences": {"newsletter": true, "theme": "dark"},
  "created": "2025-09-01T00:00:00Z"
}
```


Each user is self-contained. Related data (addresses, preferences) is **embedded** rather than split across tables. A single GET returns everything the application needs.


### Advantages over relational


- **Schema flexibility**: add a new field to one document without migrating others.
- **Locality**: related data lives together. One query fetches a full aggregate.
- **No impedance mismatch**: the document maps directly to the application's object. No ORM layer translating rows to objects.
- **Rapid prototyping**: no migration step for new fields.


### Disadvantages


- **Schema drift**: without enforcement, documents grow inconsistent over time. Some have field X, some don't. Queries must handle all cases.
- **Joins are weak**: MongoDB's `$lookup` works but is slower than relational joins. Joining across shards is especially expensive.
- **Duplicated data**: if a customer name is embedded in 1000 orders, updating the name requires updating 1000 documents.
- **Transaction boundaries**: until recently, MongoDB's transactions were per-document. Multi-document transactions (added in 4.0) exist but are less natural.


### When documents win


- **Natural aggregates**: a blog post with its comments, a shopping cart with its items, a sensor reading with its metadata. Fetching the aggregate is one query.
- **Rapidly evolving schemas**: startups adding features weekly.
- **Sparse attributes**: products with many optional fields, where most products use few.


### When relational wins


- **Cross-entity queries**: "find all students in 4th year taking computer science courses." Joining across independent aggregates is clumsy in documents.
- **Consistent transactions across entities**: "transfer money from account A to account B" is two document updates in MongoDB, and needs a multi-document transaction.
- **Strict referential integrity**: foreign keys enforced at the database level. Documents have no native FK.
- **Reporting and analytics**: column-store-style aggregations on rigid schemas.


### Common Misconception


"Document stores are schemaless." They have *implicit* schemas — the application knows what fields to expect. What they lack is *enforced* schemas. This is flexibility in development and a landmine in production, where schema drift silently breaks old queries.


## 20.4 MongoDB in Detail


### Storage engine


MongoDB defaults to **WiredTiger**, a B-tree-based engine with MVCC and compression. Documents are stored as BSON (binary JSON). Each collection lives in its own file.


### Indexing


MongoDB supports secondary indexes on any field, including nested fields and arrays.


```
db.users.createIndex({email: 1});
db.users.createIndex({"addresses.city": 1});
db.orders.createIndex({user_id: 1, created: -1});  // compound
```


Compound indexes and the leftmost-prefix rule apply just like in relational.


### Queries


MongoDB's query language is JSON:


```
db.users.find(
  {"addresses.city": "SF", age: {$gte: 18}},
  {name: 1, email: 1}
);
```


Equivalent SQL:


```
SELECT name, email FROM users
WHERE EXISTS (SELECT 1 FROM addresses WHERE user_id = users.id AND city = 'SF')
  AND age >= 18;
```


For many queries, the document form is simpler because the embedded address is part of the user document directly.


### Aggregation pipeline


Complex queries use an aggregation pipeline:


```
db.orders.aggregate([
  {$match: {status: "shipped"}},
  {$group: {_id: "$customer_id", total: {$sum: "$amount"}}},
  {$sort: {total: -1}},
  {$limit: 10}
]);
```


Roughly: match, group by customer, sum amounts, top 10. Turing-complete when you include `$lookup`, `$facet`, `$graphLookup`. In practice, aggregation pipelines resemble SQL with more verbose syntax.


### Replication


Replica sets: primary + secondaries. Writes go to primary; secondaries replicate async. Read preference is configurable: primary, primary-preferred, nearest, etc.


Failover: if primary fails, secondaries elect a new primary (Raft-based). Writes can have varying "write concerns" — acknowledge locally, acknowledge by majority, acknowledge by all.


### Sharding


MongoDB shards by a **shard key**. Documents with the same shard key stay on the same shard. Queries targeting the shard key are fast (one shard); queries without it scatter-gather to all shards.


Choosing the shard key is the single most important decision in MongoDB operations. A bad shard key — monotonic timestamp, low-cardinality enum — creates hotspots and makes scaling fail. A good shard key spreads load and aligns with query patterns.


### Transactions


Before 4.0, only single-document transactions (atomic within one document). Post 4.0, multi-document transactions exist but incur significant performance cost and are typically used sparingly. MongoDB's philosophy has always been: *design your aggregates so transactions are seldom needed*.


### Common Misconception


"MongoDB lost writes in the early days; it's unsafe." It did, historically, with default settings that acknowledged writes before any persistence. Modern defaults (majority write concern) are safe. The criticism became a meme; the engineering has long since caught up.


## 20.5 When to Combine Document + Relational


A common pattern in real architectures:


- **Relational for core entities with strict relationships**: users, accounts, payments. Use PostgreSQL or MySQL.
- **Document store for user-generated content, semi-structured data**: posts, comments, profiles with extensible attributes.
- **KV cache on top of both**: Redis for hot reads.


Or:


- **PostgreSQL with JSON columns**: for cases where you want *both* relational rigidity and document flexibility in the same database. Used for "99% structured fields + occasional blob" scenarios.


The tooling reality: Postgres's JSONB type is so good that many applications that would have been MongoDB a decade ago now run on Postgres. The ecosystem has converged.


## 20.6 Graph Databases — A Brief Note


Graph databases (Neo4j, JanusGraph, Amazon Neptune) are a fourth NoSQL family worth mentioning. They store nodes and edges and optimize traversal: "friend of friend of friend," "shortest path from A to B," social network connections, fraud detection patterns.


Most applications don't need graph databases. When they do, relational alternatives (recursive CTEs, self-joins) quickly become unwieldy, and graph engines can answer 5-hop traversals in milliseconds that would take minutes in a relational system.


Thread A's prerequisite chain "CS101 requires MATH100 requires MATH50" is a shallow graph — recursive CTEs handle it. A social network with 10^10 edges needs specialized graph storage.


## 20.7 Choosing a Non-Relational Store


A quick heuristic:


- **Hot reads, simple keys, can tolerate cache-style semantics** → Redis.
- **Hierarchical data, flexible schema, one entity at a time** → Document store.
- **Time-series, append-only, tabular analytical queries** → Column store (Chapter 19).
- **Graph traversals, many-to-many dense relationships** → Graph database.
- **Everything else, especially if you need joins and transactions** → Relational.


Most real applications end up with at least two of the above. That is not a design flaw; that is the sign of a mature system.


### Common Misconception


"NoSQL is more scalable than SQL." NoSQL systems often scale differently — horizontally by sharding, typically trading consistency for scale. But modern relational systems (Aurora, Spanner, CockroachDB) scale horizontally too. "Scalable" is no longer a clean distinguishing feature; the useful distinction is *data model* and *access pattern*.


## 20.8 Transactions in Document Stores


MongoDB 4.0+ supports multi-document ACID transactions:


```
session = db.getMongo().startSession();
session.startTransaction();
try {
  coll1.insertOne({...}, {session});
  coll2.updateOne({...}, {...}, {session});
  session.commitTransaction();
} catch (e) {
  session.abortTransaction();
}
```


Semantics: snapshot isolation, read-your-writes within the session, optional write concern (acknowledge by primary, majority, etc.).


**Cost: significantly higher than single-document writes.** The overhead has three specific components:


1. **Per-statement log entries**: each read and write within the transaction is logged in WiredTiger's transaction log. A single-document write logs one entry; a multi-document transaction with 10 operations logs 10 entries plus transaction-begin/commit records. Log I/O increases proportionally.


2. **Conflict detection at commit**: WiredTiger uses MVCC. At commit time, each write must check whether another transaction has modified the same document since the read snapshot was taken. Under high concurrent write load to the same documents, conflict detection causes frequent `WriteConflict` errors, which surface to the application as retryable errors. Unlike PostgreSQL's SSI which may silently retry, MongoDB surfaced `WriteConflict` as an exception until drivers added automatic retry; older code must handle it manually.


3. **Lock escalation and abort/retry**: MongoDB acquires intent locks at database and collection level during multi-document transactions. High-concurrency workloads on the same collection can trigger waits. Long-running transactions that span multiple round-trips (client-side "interactive" transactions) hold these locks for the duration, blocking other writers.


Benchmark guidance: Published benchmarks and MongoDB engineering blog posts report significant throughput reductions — often several times lower — when workloads are fully converted from single-document to multi-document transactions. The exact cost depends heavily on concurrency, document size, and conflict rate; your workload may differ substantially. MongoDB's design philosophy has always been: *design your aggregates so transactions are seldom needed*. A well-designed document often contains its "transactional neighborhood" within one document, making transactions unnecessary.


Other document stores: CouchDB uses multi-version reads and does not offer multi-document transactions directly (relies on eventual consistency + application-level merging). Firestore offers transactions at per-document granularity with collision retry semantics.


## 20.9 When Schemas Matter


Document stores' "no enforced schema" is a double-edged sword.


### The advantages


- Add a field to one document; old documents still work.
- Prototyping is fast.
- Each document is self-describing; readable by inspection.


### The pitfalls


- A year later, you have 50 fields, some renamed, some deprecated, some in snake_case and some in camelCase.
- Queries must defensively handle missing or null fields.
- Schema migrations are deferred indefinitely; when finally done, they touch every document.


### Schema validation (opt-in)


MongoDB 3.2+ offers schema validation: specify a JSON Schema per collection; reject documents that don't conform. You can choose the strictness: warn, log, reject.


This is the compromise: flexibility when you want it, enforcement when you need it.


### Common Misconception


"Document stores don't need schemas." They don't *require* them; you almost always need them anyway, conceptually. Whether the database enforces them or the application enforces them, somebody has to.


## Tradeoffs Summary


- **Document stores trade cross-entity query power for schema flexibility and locality.** Embedding related data in a single document makes "fetch this whole aggregate" a single read, but joining across aggregates is slower and messier than a relational join — the data model assumes most queries stay within one document.
- **Key-value stores trade expressivity for raw speed.** A pure `GET(key)`/`PUT(key)` interface is embarrassingly parallel and answers in microseconds, but every query pattern beyond a point lookup (ranges, secondary indexes, joins) must be rebuilt by the application or provided as a bolt-on feature.
- **Redis trades durability defaults for latency.** In-memory storage and "ack before fsync" buy sub-millisecond writes, but durability is a spectrum set by `appendfsync` and `WAIT`; treating Redis as a system of record without a primary store behind it is a recurring operational mistake.
- **Schemaless storage trades migration cost at write time for handling cost at read time.** Adding a new field needs no migration, but every reader must now tolerate missing, renamed, or inconsistent fields — schema drift becomes a permanent tax on query code, paid forever in place of a one-time migration.
- **Denormalized embedding trades update cost for read simplicity.** Storing a customer's name inside 1000 orders makes order reads trivial but turns a name change into a 1000-document write; know which side of the ratio dominates before picking the layout.
- **Cache-aside with TTL trades freshness for simplicity.** Short TTLs and explicit invalidation keep reads fast and usually correct, but there is always a window where the cache disagrees with the source of truth — systems that cannot tolerate that window need CDC-driven invalidation or read-through-primary fallback.
- **MongoDB transactions trade familiar ACID semantics for performance.** Multi-document transactions exist and work correctly, but they cost enough that the design guidance is "shape your aggregates so you rarely need them" — transactions become a last resort, not a default tool.


## 20.10 Exercises


### Concept Check


1. Define key-value store. What is the minimum set of operations it supports?
2. Describe three use cases where Redis is the natural choice, and three where it is not.
3. Distinguish embedded data from referenced data in a document store. Give an example of when each is appropriate.
4. Why do many document stores favor "design the aggregate boundary" over "use transactions"?
5. Explain why choosing the shard key is the most important operational decision in MongoDB.
6. Name three advantages and three disadvantages of schemaless design.


### Application Problems


1. Design a Redis schema for a rate-limiter that allows 100 requests per user per minute. What Redis commands implement increment-with-expiry?


Hint
Pick a key whose natural lifetime is one minute (think: per-user, per-time-window). Which two Redis commands together guarantee both "count this request" and "forget this counter when the window ends" atomically on the first hit? What do you check against 100 on each subsequent hit?


1. Convert the following SQL query to a MongoDB aggregation pipeline:


```
SELECT customer_id, SUM(total) FROM orders
WHERE status = 'delivered' AND year = 2025
GROUP BY customer_id
ORDER BY SUM(total) DESC LIMIT 10;
```
2. A social app currently stores posts, comments, and likes in separate PostgreSQL tables. The primary query is "show me post X with all its comments and like count." Propose a document-store version and evaluate the tradeoff.


3. An e-commerce cart stores items, quantities, and timestamps. Describe two architectures — one where the cart is a document, one where it is split into tables — and explain which you'd choose for a site with 100,000 concurrent users.


4. A hot user profile is read 1 million times per second but updated once per day. Design a caching strategy using Redis and the authoritative database. Account for cache invalidation.


Hint
With a 1M:1 read-to-write ratio, the cache can stay populated almost permanently. What TTL would you pick given the update frequency, and how do you guarantee that the one daily update flushes every cached copy? Consider whether the update path should push to Redis directly or let a CDC feed handle it.


1. A blog platform is built on MongoDB. A new feature requires joining posts with authors and counting comments across all posts. Describe the difficulty and propose two ways to solve it.


2. A system uses DynamoDB with a partition key of user_id. Some users have millions of events; most have few. What problem will arise, and how would you redesign the partition key?


Hint
DynamoDB distributes throughput by partition key. What happens to the handful of users with millions of events compared to the quiet majority? To spread the heavy users' load across more partitions, how would you append or hash something to user_id — and what must that change to the partition key cost you at read time?


### Think Deeper


1. Why is "schemaless" a marketing term more than a technical one? Compare explicit schemas in relational databases, implicit schemas in document applications, and evolving schemas in hybrid PostgreSQL+JSONB setups.


2. MongoDB's document model discourages cross-document transactions by design. Describe how this constraint reshapes application architecture versus a relational application. Give an example where the constraint is liberating and one where it is painful.


3. Redis is the fastest database in wide use. But it sacrifices durability by default. Argue when this is an acceptable tradeoff and when it creates operational risk.


4. A growing team has their data in three systems: PostgreSQL (users, accounts), MongoDB (product catalog), Redis (session cache). A new requirement: list all users who purchased a specific product. Discuss how to implement this query and the cost of the polyglot architecture.


5. Key-value stores trade expressiveness for speed. Propose a minimal extension to a KV store that enables 80% of common query patterns without sacrificing the speed of GET/PUT. (Hint: think secondary indexes, expressions, transactions.)


Hint
List the query patterns you actually want to support — "find by email," "list last N by time," "check-and-set a field" — and identify the single smallest extension that unlocks each. Which of those extensions can be implemented with just another KV namespace (indexes as keys) rather than a full query engine?


1. PostgreSQL has JSON and JSONB column types that provide document semantics inside a relational engine. For a new project, argue for and against using Postgres with JSONB versus using MongoDB. Be specific about workload and team expertise.


2. Imagine Thread A's university registration system is migrated from PostgreSQL to MongoDB. Which aspects work naturally and which become awkward? Sketch an alternative data model that plays to MongoDB's strengths.


Hint
Walk through each core query: "enroll a student in a course," "check seat capacity," "list a student's courses," "list a course's students." Which of these map cleanly to fetching or updating one document, and which inherently cross two aggregates? How do you collapse the relational schema into student-centric or course-centric documents, and what query does each choice make painful?


## Chapter Summary


**Key-value stores** map keys to values with O(1) access. **Redis** extends the model with rich data types and has become the default in-memory cache for web applications. Its speed comes from in-memory storage and simple access patterns; durability is opt-in and often secondary.


**Document stores** store hierarchical, self-describing documents (JSON/BSON) and encourage embedding related data within one document. **MongoDB** is the dominant document store; its secondary indexes, aggregation pipeline, replication, and sharding cover much ground, though joins and multi-document transactions are less idiomatic.


Document stores excel at **natural aggregates**, **flexible schemas**, and **rapid development**. They are weaker on **cross-entity queries**, **strict referential integrity**, and **reporting**. Schema drift is a real operational cost.


The modern reality is **polyglot persistence**: relational for core structured data, document for flexible user-generated content, key-value for caching, column-store for analytics, graph for dense relationships. Few serious systems use one database alone. Chapter 22 formalizes the choice among them.


Chapter 21 explores the third major NoSQL family — **wide-column stores** like Cassandra — and the **LSM-tree** engine that powers many modern write-heavy systems.

© Socratopia — socratopia.app← PreviousColumn Stores and OLAPNext →Wide-Column Stores and LSM Trees•*What actually happens if you migrate Thread A's enrollment system from PostgreSQL to MongoDB? Some queries get more natural, others become painful — want to work through which is which?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21: Wide-Column Stores and LSM Trees


In Chapter 19 we met column stores — systems that store each column contiguously so analytics can read only what they need. In Chapter 20 we met document stores and key-value stores, each with its own data model and its own idea of what "a record" is. This chapter introduces the **third** major NoSQL family: **wide-column stores**, systems like Apache Cassandra and Apache HBase. Despite the name, these are not column stores in the OLAP sense of Chapter 19 — the name is an accident of history, and part of what we will do in this chapter is untangle the confusion.


More importantly, wide-column stores are usually built on a storage engine that deserves a chapter of its own: the **LSM tree** (Log-Structured Merge tree). LSM trees are the write-heavy counterpart to the B+ trees of Chapter 10. Where a B+ tree updates pages in place and pays a random-write cost on every insert, an LSM tree buffers writes in memory, flushes them to disk as sorted runs, and merges those runs in the background. The result: enormous write throughput, at the cost of some read complexity and some write amplification from compaction.


We will spend most of this chapter on the LSM tree itself, because it is the most important idea in this chapter and because it appears far beyond wide-column stores — RocksDB, LevelDB, the storage engine under CockroachDB, the engine under many modern time-series databases, and the write path of Kafka all trace their lineage to LSM ideas. We will compare LSM trees to B+ trees along the axes that matter: read amplification, write amplification, and space amplification — a tradeoff that should feel familiar by now, because every engine in this book has been one point on some such triangle.


**Learning goals for this chapter:**


- Explain the wide-column data model as it appears in Cassandra and HBase, and why "wide-column" is a misleading name for a row-oriented OLTP store.
- Trace the write path through an LSM tree: memtable, WAL, flush to SSTable.
- Trace the read path through an LSM tree: memtable + SSTable levels, and the role of Bloom filters in pruning.
- Describe two major compaction strategies (size-tiered and leveled) and the tradeoff each makes.
- Reason quantitatively about write amplification, read amplification, and space amplification.
- Compare LSM trees to B+ trees and name workloads that favor each.
- Recognize tombstones as the mechanism LSM trees use for deletes, and understand why "delete" is actually a write.
- Describe Cassandra's partitioning, replication, and tunable consistency model.


---


## 21.1 Untangling the Name: Wide-Column Is Not Column-Oriented


Let us dispose of a source of confusion before it infects everything else.


- A **column store** (Chapter 19) organizes data by column on disk. It is optimized for OLAP: scan one column of a billion rows fast. DuckDB, ClickHouse, Snowflake, Parquet files, Amazon Redshift — these are column stores.
- A **wide-column store** organizes data by row on disk — specifically, by a partition key and then a clustering key — and its physical layout is nothing like a column store's. Cassandra, HBase, Google Bigtable, and Amazon DynamoDB (in its wide-column mode) — these are wide-column stores.


The "wide" in wide-column refers to the fact that different rows can have different columns, and that there can be **very many** columns per row, including columns created at write time. If you are used to thinking of a row as a fixed tuple matching a schema, a wide-column row is more like a dictionary — a map from column name to value, one map per row, and the keys of that map can vary from row to row.


> ### Definition: Wide-Column Store
>
>
> A database in which each row is identified by a **partition key** (which determines which node stores the row) and a **clustering key** (which determines how rows within a partition are sorted). Each row is logically a map from column name to value, where the set of column names can differ from row to row. Storage is usually row-oriented within a partition, built on an LSM tree.


The confusion is historical. Google's 2006 Bigtable paper described the system as a "sparse, distributed, persistent multidimensional sorted map" indexed by `(row key, column key, timestamp)`, and called groups of related columns **column families**. The term "column-oriented" was sometimes used informally because rows could have many columns and a single query could ask about a subset of them. When Cassandra and HBase adopted Bigtable's model, they inherited the terminology. By the time analytical column stores had become their own distinct thing, the name was stuck.


For the rest of this chapter, "wide-column" always means the Bigtable/Cassandra family. When we want the OLAP sense, we will say "columnar" or refer back to Chapter 19.


### Misconception


> ### Common Misconception
>
>
> **"Cassandra is a column store, so it should be fast for analytics."** No. Cassandra's physical storage is row-oriented within each partition (and within each SSTable). A query like `SELECT AVG(price) FROM orders` has to touch every row, not just the price column, and has to consult multiple SSTables per partition. For genuine OLAP, use a columnar system (Chapter 19). Cassandra is built for high-write OLTP with eventual consistency and horizontal scale, not for scanning a column of a billion rows.


---


## 21.2 The Wide-Column Data Model


Let us make the model concrete with a Cassandra example. Here is a table for sensor readings:


```
CREATE TABLE sensor_readings (
    sensor_id UUID,
    reading_time TIMESTAMP,
    temperature DOUBLE,
    humidity DOUBLE,
    battery_pct INT,
    PRIMARY KEY (sensor_id, reading_time)
) WITH CLUSTERING ORDER BY (reading_time DESC);
```


The `PRIMARY KEY` declaration has two parts:


1. **Partition key**: `sensor_id`. Cassandra hashes this to decide which node stores the row. All rows for a given sensor live together on the same node (and its replicas).
2. **Clustering key**: `reading_time`. Within the partition for a sensor, rows are stored sorted by `reading_time`, descending here.


A read like `SELECT * FROM sensor_readings WHERE sensor_id = ? AND reading_time > ?` is extremely fast: Cassandra hashes the `sensor_id` to locate the node, then does a range scan on the clustering key. A read that omits the partition key — say, `SELECT * FROM sensor_readings WHERE temperature > 100` — has to contact every node in the cluster. Cassandra will in fact refuse such a query unless you add `ALLOW FILTERING`, to force you to acknowledge you are doing something inefficient.


This is the central design lesson of wide-column stores: **queries are designed around the partition key**. Unlike a relational system where the query planner decides how to run your SQL, in Cassandra the physical data model is shaped by the queries you intend to run. You denormalize aggressively — often storing the same data in multiple tables partitioned differently — because join support is minimal and the way to make a read fast is to make sure everything the read needs lives in one partition.


> ### Definition: Partition Key and Clustering Key
>
>
> The **partition key** is the portion of the primary key that determines which node owns a row. All rows with the same partition key live on the same set of nodes. The **clustering key** is the portion that determines the order of rows **within** a partition. A query that specifies the partition key and a range on the clustering key can be answered by reading a contiguous sorted run on a single node.


### Column Families and Sparse Rows


In Bigtable and HBase, columns are grouped into **column families** — declared up front, stored together on disk, and tuned together (compression, caching, TTL). Within a column family, individual columns can be created dynamically. A row might have 3 columns in one family and 300 in another family, with no schema required to enumerate them. A query typically reads from one column family at a time.


Cassandra's modern CQL interface hides column families behind tables and looks more relational than Bigtable's original API, but the underlying file format still separates data by partition and stores each column's values as cells. The "wide" in wide-column comes through in the fact that each cell carries its own timestamp and its own tombstone (Section 21.5), independent of the rest of the row.


### Thread A Mini-Example


The University Registration System from Thread A is not an ideal Cassandra workload, but we can carve off one piece that is: **session tracking** for the web frontend. Each user session has a UUID, and we want to store user activity events ordered by time within a session.


```
CREATE TABLE sessions (
    session_id UUID,
    event_time TIMESTAMP,
    event_type TEXT,
    page_url TEXT,
    client_ip INET,
    PRIMARY KEY (session_id, event_time)
) WITH CLUSTERING ORDER BY (event_time ASC);
```


Reads are almost always of the form "give me events for session X in time range Y": perfect for the partition+clustering model. Writes are append-mostly: user clicks produce new events, we rarely update or delete old ones. This is exactly the shape of workload an LSM tree handles best.


---


## 21.3 The LSM Tree: Motivation


Before we describe what an LSM tree *is*, let us describe what problem it solves.


Consider a B+ tree under a heavy write workload — say, 100,000 inserts per second, each with a random key. Each insert must:


1. Locate the right leaf page (a few page reads, usually cached).
2. Modify the page (logged to WAL, then marked dirty).
3. Eventually, be written back to disk (a random-write I/O).


The random write in step 3 is the problem. On a spinning disk, random writes are dominated by seek time (~5–10 ms): you cannot get more than a few hundred random writes per second per spindle. On an SSD, random writes are faster but still cost more than sequential writes, and flash cells have a limited number of erase cycles — random write patterns cause **write amplification** at the flash translation layer, shortening device life.


B+ trees also have a space-amplification problem under updates: pages that were once full leave holes when keys are deleted, and you need background `VACUUM` (Chapter 16) or equivalent to reclaim space.


The LSM tree turns random writes into **sequential** writes by buffering everything in memory and flushing large sorted runs to disk. It pays for this with:


- **Read amplification**: a read might have to check several sorted runs to find the latest value for a key.
- **Write amplification** from compaction: the same data gets rewritten several times as runs merge.
- **Space amplification**: obsolete versions linger until compaction removes them.


As always, we are shuffling costs. The question is whether the shuffle suits the workload.


> ### Definition: Log-Structured Merge Tree (LSM Tree)
>
>
> A write-optimized storage structure that: (1) accepts writes into an in-memory sorted buffer (the **memtable**); (2) flushes the memtable to disk as an immutable sorted file (an **SSTable**) when it fills; (3) merges SSTables in the background (**compaction**) to remove obsolete versions and keep the number of files bounded. Reads consult the memtable plus one or more SSTable levels, often using Bloom filters to skip SSTables that definitely do not contain the key.


---


## 21.4 The LSM Write Path


Let us trace a single write through an LSM tree.


### Step 1: Append to WAL


Just as in Chapter 17, the first thing any durable store does on a write is append to a **write-ahead log** — a sequential file on disk, flushed (`fsync`) before the write is acknowledged. This is the durability anchor. If the process crashes after this point, the WAL lets us replay the write.


### Step 2: Insert into Memtable


The **memtable** is an in-memory data structure that maintains sorted order — typically a skip list (Cassandra, RocksDB) or a red-black tree (LevelDB's original implementation). The skip list is a popular choice because it supports concurrent inserts with simple locking, and iteration in sorted order is straightforward.


An insert is an `O(\log n)` operation on the memtable. It is fast — microseconds — because it is all in memory and all sequential from the WAL's perspective.


The write returns to the client at this point. The durability guarantee is "the WAL is on disk"; the sorted copy in the memtable is a convenience for fast reads before the flush.


### Step 3: Flush to SSTable


The memtable has a size threshold — typically 64 MB to a few hundred MB. When it fills, two things happen:


1. The memtable becomes **immutable** (read-only). A new empty memtable starts accepting writes.
2. The immutable memtable is written to disk as a **sorted string table (SSTable)**: a single file containing all its key-value pairs in sorted order, plus an index and usually a Bloom filter.


The flush is a single sequential write of a large file. This is the key performance trick: even though the application fired off millions of random inserts, the flush to disk is sequential.


Once the SSTable is durably on disk, the WAL entries corresponding to the flushed memtable can be discarded — they are no longer needed for crash recovery.


> ### Definition: SSTable (Sorted String Table)
>
>
> An immutable on-disk file containing a sequence of key-value pairs sorted by key, along with an index that allows binary search or direct lookup of a key's offset within the file. Once written, an SSTable is never modified; updates and deletes produce new SSTables, and obsolete SSTables are removed by compaction.


### The Accumulation of SSTables


Over time, more and more SSTables accumulate on disk. Each one is sorted internally, but different SSTables cover overlapping key ranges — two SSTables might both contain entries for key `K42`, one written yesterday and one written today. The later write shadows the earlier one. Readers must check all SSTables that could contain a key, pick the newest value, and return it. This is where read amplification comes from.


The number of SSTables must be bounded. That is the job of **compaction**.


### Thread A Illustration


Return to the session-tracking table. Suppose each user generates ~200 click events over a session, and we have 10,000 concurrent users. That is ~2 million events accumulated per hour. With a B+ tree, each event is a random write into a page determined by `session_id`'s position in the index — 2 million random I/Os per hour, far beyond a spinning disk's budget.


With an LSM tree, all 2 million events go into the memtable, then flush sequentially to SSTables. Sequential writes on a commodity SSD comfortably sustain hundreds of MB/s; 2 million small events per hour is nothing. The LSM tree was designed for workloads like this.


---


## 21.5 Tombstones: Deletes That Are Writes


In a B+ tree, a delete removes the key from its leaf page (and may trigger rebalancing). In an LSM tree, **there is no in-place modification**. SSTables are immutable. So how do you delete?


You write a special record called a **tombstone**: a key-value pair where the value is a "deleted" marker with a timestamp.


> ### Definition: Tombstone
>
>
> A special record in an LSM tree that marks a key (or a range of keys) as deleted. Reads that encounter a tombstone for a key treat the key as absent, even if older SSTables still contain a value. Tombstones are removed only during compaction, once all older SSTables containing the key have been merged and the tombstone is guaranteed to have done its job.


The tombstone sits in the memtable, then flushes to an SSTable, and propagates through compaction levels like any other record. When a read looks up a key, it checks SSTables newest-first; if it encounters a tombstone, it returns "not found" and stops — even if an older SSTable still contains a value for that key. Only when compaction has merged the tombstone with every older SSTable that might contain the key is the tombstone safe to discard.


Tombstones have a dark side. They take up space, they slow down reads (you still have to read them), and they accumulate if a workload does a lot of deletes without running compaction. Cassandra has a well-known anti-pattern where a queue-like table fills with tombstones as rows are deleted, and reads get slower and slower until the tombstones are compacted away. Operators learn to watch tombstone counts and tune compaction accordingly.


A second subtlety: tombstones have a **grace period** (`gc_grace_seconds` in Cassandra, default 10 days). A tombstone must be kept at least this long before it is removed during compaction. Why? Because in a distributed setting (Section 21.9), a replica that was offline when a delete was applied might come back and "resurrect" the deleted value by gossiping it to other replicas. The tombstone on the other replicas must still be there to intercept the resurrected write. The grace period bounds how long a replica can be offline before it must be rebuilt from scratch.


---


## 21.6 The LSM Read Path


A read must find the most recent value for a key — or determine it has been deleted. Here is the sequence.


### Step 1: Check the Memtable


The memtable is in memory and sorted. A lookup is `O(\log n)` and returns instantly if the key is present. If found, return.


### Step 2: Check SSTables, Newest First


SSTables are organized into **levels** (Section 21.7). For each SSTable that could contain the key, the read does:


1. **Bloom filter check.** Each SSTable has a Bloom filter — a compact probabilistic data structure that answers "might this key be in the file?" with no false negatives (if it says no, the key is definitely not there) but some false positives. For typical parameters, a Bloom filter uses ~10 bits per key and gives a ~1% false-positive rate. If the Bloom filter says no, skip the SSTable.
2. **Index lookup.** If the Bloom filter says yes, consult the SSTable's index (loaded into a block cache if possible) to find the key's offset.
3. **Read the data block.** Fetch the relevant block from disk (or from the block cache).


The first SSTable where the key is found — or where a tombstone for the key is found — ends the search.


> ### Definition: Bloom Filter
>
>
> A probabilistic data structure that stores a set of keys in a fixed-size bit array, allowing membership tests with no false negatives and a tunable false-positive rate. In LSM trees, each SSTable has its own Bloom filter, used to avoid reading SSTables that definitely do not contain the queried key. Typical parameters: 10 bits per key, ~1% false-positive rate.


### Read Amplification


If a key is in the memtable, one lookup is enough. If a key is only in the oldest SSTable, and Bloom filters have 1% false positives, the read has to:


- Check memtable: miss.
- Check every SSTable in every level, consulting Bloom filters.


On average, with 10 SSTables and 1% false-positive Bloom filters, a read for a non-existent key touches ~0.1 SSTables beyond the Bloom-filter check — almost zero extra I/O. But a read for an existing key touches all SSTables newer than the one with the key, plus the SSTable with the key, because we must check newer ones first in case they have a newer version or tombstone.


**Read amplification** is the ratio of bytes read from disk to bytes returned to the client. For a point read in a well-tuned LSM tree with Bloom filters, read amplification is usually small (a few data blocks). For a range scan, it can be larger — you have to merge runs from multiple SSTables and a memtable, all of which contribute rows in overlapping key ranges.


> ### Definition: Read / Write / Space Amplification
>
>
> - **Read amplification**: bytes read from storage per byte returned to the client. Higher is worse.
- **Write amplification**: bytes written to storage per byte of application data. Higher is worse (more flash wear, more I/O contention).
- **Space amplification**: bytes of storage occupied per byte of live application data. Higher is worse (more disk used for obsolete versions).


Every storage engine has all three, and they trade off against each other. LSM trees are typically low-write-amp / medium-read-amp / medium-space-amp; B+ trees are typically high-write-amp (because of random-page updates) / low-read-amp / low-space-amp.


---


## 21.7 Compaction: Keeping the Tree Bounded


Without compaction, SSTables would pile up forever. Compaction is the background process that merges SSTables, discards obsolete versions and expired tombstones, and keeps the number and total size of SSTables bounded.


Compaction is a **merge** in the classic external sort sense: read several sorted SSTables, merge their key sequences, write a new sorted SSTable, delete the inputs. For a given key, keep the newest value (or drop the key entirely if the newest "value" is an expired tombstone).


The question is *which* SSTables to merge, and *when*. Two major strategies dominate.


### Size-Tiered Compaction (STCS)


In **size-tiered compaction**, SSTables are grouped into tiers by size. When enough SSTables of similar size accumulate (typically 4 of them), they are merged into one SSTable of the next size tier. Tier 0 holds small flushed SSTables; tier 1 holds ~4× larger; tier 2 holds ~16× larger; and so on.


- **Pro:** Write amplification is low. Each byte of data is rewritten roughly `\(\log_4(N)\)` times as it migrates up the tiers.
- **Con:** Space amplification can be large. At any moment, a key might have up to 4 copies in tier 0, plus 4 in tier 1, plus 4 in tier 2 — multiple versions of the same key scattered across many SSTables. Read amplification is also higher: a point read might check many SSTables.
- **Con:** The final merge at the top tier is enormous and may require space equal to the size of the database, briefly doubling disk usage.


STCS is Cassandra's historical default and remains good for write-heavy, time-series-like workloads where obsolete versions clear out naturally.


### Leveled Compaction (LCS)


In **leveled compaction**, SSTables are organized into levels. Level 0 is special — newly flushed SSTables, which may overlap in key range. Levels 1, 2, 3, … each contain many SSTables, but **within a level**, SSTables have disjoint key ranges. Level `\(i+1\)` is about 10× larger than level `\(i\)`.


When level `\(i\)` exceeds its size budget, one of its SSTables is picked and merged with all SSTables in level `\(i+1\)` that overlap its key range — typically ~10 SSTables, producing ~10 new SSTables in level `\(i+1\)` with no overlap.


- **Pro:** Space amplification is low — at most ~10% overhead from in-flight compaction. Read amplification is low — at most one SSTable per level contains any given key, except in level 0.
- **Con:** Write amplification is higher. A single key in level 0 migrates through each level, getting rewritten at each step; with 7 levels, each byte might be rewritten ~10–20 times before reaching the last level.


LCS is RocksDB's default. It is popular for workloads where read latency matters and where the storage cost of STCS's space amplification is unacceptable.


### L0 Write Stalls — When Compaction Falls Behind


Level 0 is a special case in leveled compaction: newly flushed SSTables land here and are *not* guaranteed to have disjoint key ranges. A read must check *all* L0 SSTables (unlike levels 1+, where at most one SSTable covers any key). This means read amplification scales with the L0 SSTable count — more L0 files = slower reads. More importantly, if writes arrive faster than the compaction thread can promote L0 SSTables into L1, L0 grows unboundedly.


RocksDB implements a two-stage backpressure policy:


- **Slowdown** (`level0_slowdown_writes_trigger`, default 20 SSTables): once L0 exceeds this count, RocksDB artificially throttles incoming writes — inserting small sleeps — to give compaction a chance to catch up.
- **Stop** (`level0_stop_writes_trigger`, default 36 SSTables): if L0 continues to grow, RocksDB **blocks all writes completely** until compaction reduces L0 back below the stop threshold. From the application's perspective, write latency jumps from microseconds to potentially seconds or longer.


> **Operational implication.** An L0 write stall is not a crash and not an error — the database is still alive, reads still work (slowly), and writes resume once compaction catches up. But the latency spike is severe enough to violate SLAs in production. Mitigation strategies include: (1) provisioning faster storage or more compaction threads; (2) reducing the flush frequency (larger memtables); (3) monitoring L0 SSTable count as a leading indicator, not just write latency; (4) enabling `rate_limiter` to smooth compaction I/O and reduce interference with foreground operations. The same L0 accumulation problem can occur in Cassandra when SSTables pile up faster than compaction clears them, though Cassandra's backpressure mechanism differs (compaction throughput throttling rather than write stalls).


### Other Strategies


- **Time-window compaction** (Cassandra): designed for time-series data. SSTables are grouped by write time; old time windows are never rewritten. Great for write-once-read-recent workloads.
- **Universal compaction** (RocksDB alternative): similar to size-tiered but with stricter space constraints.
- **Hybrid strategies**: some systems use LCS at lower levels and STCS at the top, getting both benefits at some cost in complexity.


### Quantifying the Tradeoff


Let us make the amplification numbers concrete. Suppose we have 1 TB of live data, a memtable that flushes at 256 MB, and a 10× level ratio.


- **B+ tree, random-write workload**: each insert touches one leaf page (say 8 KB), dirtying it. With a 50% update pattern, we might write ~2 pages per insert (counting WAL). Per-key write amplification ~2.
- **LSM with leveled compaction**: 7 levels, each 10× the previous. Per-key write amplification ~10–20 over the key's lifetime, but all writes are sequential.
- **LSM with size-tiered compaction**: per-key write amplification ~4 (log₄ of the tier count), also sequential.


On SSDs, the LSM's sequential-write pattern is so much friendlier to flash that its higher write amplification at the logical level still wins on flash lifetime. This is why LSM engines dominate modern OLTP storage under write-heavy workloads.


---


## 21.8 Comparing LSM and B+ Trees


Let us pull the comparison together.


| Axis | B+ Tree | LSM Tree |
|---|---|---|
| Point read | 3-4 page I/Os (root to leaf, cached) | 1 memtable + Bloom-filtered SSTable reads |
| Range scan | Single leaf traversal | Merge across memtable + multiple SSTables |
| Random insert | Random-page write | Sequential append (memtable + WAL) |
| Bulk load | Sort and build bottom-up | Flush → compact |
| Write amplification | ~1-3 | ~4-20 (strategy-dependent) |
| Space amplification | Low (~30% for half-full pages) | 10%-50% depending on strategy |
| Read amplification | Low | Higher, softened by Bloom filters |
| Dominant I/O cost | Random writes | Sequential writes |
| Crash recovery | Relatively fast (WAL replay) | Fast (WAL replay into memtable) |
| Delete | In-place | Tombstone + compaction |


**Rule of thumb**: write-heavy workloads with not-too-skewed key access favor LSM. Read-heavy, update-in-place workloads with strict latency bounds favor B+. Almost every modern embedded KV store (RocksDB, LevelDB, Cassandra's internals, BadgerDB, Pebble) is LSM-based because modern storage favors sequential I/O and modern workloads generate many writes.


### Misconception


> ### Common Misconception
>
>
> **"LSM trees are always better than B+ trees — that is why everyone uses RocksDB."** No. LSM trees are better *for write-heavy workloads on modern SSDs*. For workloads dominated by small point lookups with tight tail-latency SLAs, B+ trees still compete well. SQL Server, Oracle, InnoDB, and PostgreSQL all use B+ trees (or close variants). The right engine depends on the workload — which is exactly what this book keeps saying.


### Thread B Context


Recall Thread B — the 20-minute query that became 2 seconds after we added indexes (Chapter 10) and then 100 ms on a columnar engine (Chapter 19). Where does LSM fit? Mostly in the OLTP system *producing* the data. The e-commerce orders that Thread B was aggregating were likely being written into a primary store with an LSM backend (a sharded Cassandra cluster, or a RocksDB-backed system) because the site's peak write rate — tens of thousands of orders per minute during a sale — benefits from the LSM's sequential-write profile. The data is then extracted and loaded into the columnar analytical store for the overnight query. Two engines, one pipeline, each optimized for its end of the workload.


---


## 21.9 Cassandra: Putting It Together


Apache Cassandra is the canonical open-source wide-column store. Let us see how the pieces we have discussed fit into its architecture.


### Partitioning


Cassandra is a distributed hash table. Every node owns a range of hash values (a range of the **token ring**). To find the node owning a row, hash the partition key and look up the range on the ring. Each key is typically replicated to **N=3** nodes, placed at successor positions on the ring.


### Replication and Tunable Consistency


Writes go to all N replicas; reads can contact any subset. Cassandra exposes the familiar **R + W > N** consistency tuning from Chapter 18:


- **Write consistency level W** — how many replicas must ack before the write returns. `ONE` = fast but low durability; `QUORUM` = 2 of 3, balanced; `ALL` = strong but dies if any replica is down.
- **Read consistency level R** — how many replicas must agree on a read. `ONE` = fast, might return stale; `QUORUM` = read-your-own-writes if `W = QUORUM`.


The application chooses R and W per operation. A session-tracking insert might use `W = ONE` for latency; a billing write might use `W = QUORUM` for safety.


### Hinted Handoff and Read Repair


When a replica is down during a write, the coordinator node stores a **hint** — a record of the write, destined for the absent replica — and delivers it when the replica returns. This is Cassandra's antidote to temporary unavailability.


> **Hinted handoff has a time limit — and what happens after it matters.** Cassandra's default `max_hint_window` is **3 hours** (configurable; some deployments set it to 11 hours). If a replica is offline for *longer* than `max_hint_window`, the coordinator stops accepting hints for it. Hints that arrived before the window closed are still delivered on reconnection. But **any writes that arrived during the gap between the window closing and the replica coming back are silently lost from that replica's perspective**.


> When the replica returns after a long outage, it participates in reads and may serve **stale data** — data that is "missing" the writes that occurred during the hint-window gap. Reads with `QUORUM` or `ALL` may repair the stale replica through read-repair, but reads with `ONE` or local-DC consistency can return the old stale value indefinitely.


> **Data loss scenario:** RF=3, one replica offline for 24 hours, `max_hint_window` = 3h. Writes acknowledged at `W=QUORUM` (2 of 3) arrive normally. The offline replica rejoins. For the 21-hour window between hour 3 and hour 24, the rejoined replica is missing ~21 hours of writes. A `R=ONE` read that hits that replica returns stale data. No error is raised; the application sees plausible-but-wrong results.


> **Mitigation:** Use `nodetool repair` on the rejoined node to reconcile its data with peers via Merkle-tree comparison before reintroducing it to traffic. Many teams automate this in the node restart procedure. The `gc_grace_seconds` (default 10 days) must be longer than the maximum expected offline duration to prevent tombstone resurrection during repair.


When a read sees disagreement between replicas, the coordinator performs **read repair**: it returns the latest value to the client and, in the background, sends the latest value to the stale replicas to bring them up to date. Combined with periodic **anti-entropy** (a Merkle-tree comparison between replicas), this is how Cassandra achieves eventual consistency.


### The Write Path Inside One Node


Writes on a single Cassandra node follow the LSM path we described:


1. Append to **commit log** (Cassandra's name for its WAL).
2. Insert into memtable.
3. Ack to coordinator.
4. Memtable eventually flushes to an SSTable.
5. SSTables compact in the background.


This LSM-based write path is why Cassandra absorbs huge write volumes gracefully. The classic Cassandra workload — time-series data, IoT telemetry, event logs, audit trails — fits LSM perfectly.


### Where Cassandra Fits Poorly


- **Complex joins.** Cassandra has none. Everything is denormalized.
- **Strong cross-partition consistency.** No multi-partition transactions (lightweight transactions exist via Paxos but are expensive).
- **Ad-hoc analytics.** Row-oriented storage is wrong for column scans. Export to a column store.
- **Secondary indexes at scale.** Cassandra has them, but they fan out across the cluster and are slow for large result sets.


The design is laser-focused on "highly available, write-heavy, partition-key-driven reads, eventual consistency." If that is your workload, Cassandra shines. If it is not, pick something else.


---


## 21.10 Other LSM-Based Systems


LSM is a storage engine idea that has escaped its wide-column origins and is now everywhere.


- **RocksDB** (Facebook, fork of LevelDB): an embedded KV store used as the storage engine under CockroachDB, TiKV, YugabyteDB, MyRocks (a RocksDB engine for MySQL), Kafka Streams' state stores, and many others. If a modern system says "LSM," it is often using RocksDB.
- **LevelDB** (Google): the original open-source LSM implementation; the ancestor of RocksDB.
- **Pebble** (CockroachDB): a RocksDB-compatible LSM written in Go, for teams that want a native Go engine.
- **BadgerDB**: a Go-native LSM KV store with separated value logs — stores large values outside the SSTables to reduce write amplification.
- **ScyllaDB**: a C++ rewrite of Cassandra that claims much higher per-node throughput, built on the Seastar shard-per-core runtime.
- **HBase**: Hadoop-ecosystem wide-column store, Bigtable-inspired, LSM-based, running on HDFS.
- **Bigtable and its cloud cousins** (Google Bigtable, Amazon DynamoDB's internals): production descendants of the original Bigtable paper.


Beyond storage engines, the LSM idea shows up in unexpected places — message queues (Kafka segments are immutable SSTables with a different API), time-series databases (InfluxDB, TimescaleDB's compressed hypertables), and even some log-structured file systems.


---


## 21.11 Bloom Filters in a Little More Depth


Because Bloom filters are so load-bearing in LSM read paths, they deserve a closer look.


A Bloom filter is a bit array of size `\(m\)` with `\(k\)` hash functions. To add a key, hash it `\(k\)` times and set those `\(k\)` bits. To test membership, hash and check those `\(k\)` bits — if any is zero, the key is definitely absent; if all are one, the key is *probably* present.


The false-positive rate is approximately:


$p \approx \left(1 - e^{-kn/m}\right)^{k}$← PreviousDocument and Key-Value StoresNext →Choosing the Right Database — Polyglot Persistence•*The chapter ends with a head-to-head comparison of LSM trees and B+ trees across read, write, and space amplification — want to walk through which one fits a workload you're thinking about?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22: Choosing the Right Database — Polyglot Persistence


By this point in the book you have met a zoo of database engines. Relational stores with B+ tree indexes (Chapter 10). Column stores for analytics (Chapter 19). Key-value stores like Redis and document stores like MongoDB (Chapter 20). Wide-column stores like Cassandra and the LSM trees underneath (Chapter 21). On top of these sit concerns that cut across every engine: transactions, isolation, replication, sharding, consensus (Chapters 13-18).


The central question of this chapter is not "which database is best?" It is: **given a system with many different data needs, how do you choose the right engine for each, and make them work together?**


The answer most real architectures have converged on is called **polyglot persistence**: use multiple databases in the same system, each for the subproblem it solves best. A modern web application might have PostgreSQL for orders, Redis for session cache, Elasticsearch for search, Kafka for event streams, Cassandra for audit logs, and Snowflake for analytics — and that is not over-engineered, it is normal. Each engine earns its place by being dramatically better than the others at one thing.


But polyglot persistence is not free. Every additional datastore is a new failure mode, a new operational skill, a new consistency boundary, and a new joint in the plumbing between systems. This chapter is about choosing engines *and* about knowing when to stop adding them.


**Learning goals for this chapter:**


- Articulate a decision framework for matching workloads to storage engines.
- Recognize the common workload archetypes and the engines that serve each.
- Understand the operational and consistency costs of adding a new datastore.
- Reason about data flows between stores (CDC, ETL, dual writes) and their failure modes.
- Evaluate realistic multi-store architectures and critique them.


---


## 22.1 The Decision Framework: Workload Axes


No rule of thumb matches workloads to engines perfectly, but there is a short list of axes that tend to drive most decisions. When designing or reviewing a storage layer, walk through these.


### Axis 1: Read / Write Ratio


- **Write-heavy** (sensor telemetry, event logging, clickstream, audit): LSM-based engines (Cassandra, RocksDB, HBase) are designed for this. B+ tree engines struggle under random-write floods.
- **Read-heavy with occasional writes** (product catalog, user profiles, reference data): B+ tree engines (PostgreSQL, InnoDB) read fast; caches (Redis) make them faster.
- **Read-heavy analytical** (dashboards, BI, reporting): columnar engines (DuckDB, ClickHouse, Snowflake) win by 10-100×.
- **Balanced OLTP** (most transactional apps): B+ tree engines are the default for good reason.


### Axis 2: Access Pattern


- **Point lookups by primary key**: any engine does this, but Redis and DynamoDB are purpose-built for it at sub-millisecond latency.
- **Range scans on sorted key**: B+ tree, LSM tree with appropriate key design, or a clustered index can all serve this.
- **Multi-attribute predicates with joins**: relational engines. Everything else forces you to denormalize.
- **Full-text search**: Elasticsearch, OpenSearch, or PostgreSQL's full-text search (good enough for small-to-medium corpora).
- **Aggregations across billions of rows**: columnar engines, full stop.
- **Nearest-neighbor over vectors**: dedicated vector databases (pgvector, Pinecone, Weaviate, Qdrant).
- **Graph traversals**: graph databases (Neo4j, Amazon Neptune) or relational recursive CTEs for modest depth.


### Axis 3: Consistency Requirements


- **Strong serializable**: single-node relational (PostgreSQL, Oracle, SQL Server); or distributed systems willing to pay the cost (Spanner, CockroachDB, FoundationDB).
- **Snapshot isolation**: most relational systems. Adequate for most OLTP.
- **Read-committed / read-your-writes**: easy everywhere.
- **Eventual consistency**: Cassandra, DynamoDB, distributed caches.
- **Per-partition strong, cross-partition eventual**: wide-column stores by default.


### Axis 4: Scale — Data Volume and Throughput


- **&#x3C;100 GB, &#x3C;10k QPS**: single-node anything. Do not distribute until you have to.
- **100 GB to a few TB, 10k-100k QPS**: a well-tuned single-node PostgreSQL still works. Add read replicas before sharding.
- **Multi-TB OLTP, >100k QPS**: sharded relational (Vitess for MySQL, Citus for PostgreSQL), or distributed SQL (CockroachDB, Spanner), or NoSQL (Cassandra, DynamoDB).
- **Petabyte-scale analytics**: cloud data warehouses (Snowflake, BigQuery, Redshift).
- **Trillions of events**: streaming systems (Kafka + stream processors) plus specialized sinks.


### Axis 5: Operational Complexity Budget


- **Small team, no 24/7 ops**: prefer single-node managed services. One PostgreSQL is easier than five engines.
- **Dedicated infra team**: can operate Cassandra, Kafka, Spark, Flink, etc. But each one costs a person-year of learning.


**A note on managed services.** Whether to run an engine yourself or use a managed service is as consequential as which engine to pick. Managed PostgreSQL (RDS, Cloud SQL, Neon, Supabase) removes storage management, OS patching, minor-version upgrades, and failover automation. ElastiCache does the same for Redis. DynamoDB and Snowflake are managed-only by design. For each candidate engine, verify whether a mature managed offering exists — and if it does, the default should be to use it unless scale, cost, or data-residency constraints make self-hosting necessary.


Self-hosting an engine the team has never operated before is one of the most reliable ways to create a 3 a.m. incident. A managed Cassandra (Astra DB, Amazon Keyspaces) can handle 90% of Cassandra workloads without the operational overhead. The 10% where self-hosted wins is almost always a cost or compliance argument at very large scale.


The most common design mistake is to choose an engine that matches the data perfectly but exceeds the team's ability to operate it. A slightly-wrong engine that the team knows cold beats a perfect engine they are learning as they go.


> ### Definition: Polyglot Persistence
>
>
> An architectural approach in which a single application uses multiple data storage technologies — relational, document, key-value, columnar, graph, full-text — each chosen for the subproblem it solves best. The term was coined by Martin Fowler and became mainstream in the early 2010s.


---


## 22.2 Engine Cheat Sheet


A short catalog of engines and their sweet spots. This is a working reference, not a purchase order.


### PostgreSQL


- **Engine type**: Relational, B+ tree, MVCC.
- **Strengths**: The most versatile single engine. SQL, transactions, JSON (JSONB), arrays, full-text search, geospatial (PostGIS), vectors (pgvector), triggers, materialized views, extensions. Strong durability. Mature tooling.
- **Weaknesses**: Scale beyond a large single node requires sharding (Citus) or replication gymnastics. Analytics across billions of rows are slow compared to columnar engines.
- **Use when**: Default for any new OLTP application under petabyte scale.


### MySQL / InnoDB


- **Engine type**: Relational, B+ tree, MVCC.
- **Strengths**: Mature, widely deployed, extensive tooling. Vitess provides horizontal sharding. Generally lower per-node overhead than PostgreSQL.
- **Weaknesses**: Historically weaker on advanced SQL features and extensibility than PostgreSQL. Replication is more operator-hostile.
- **Use when**: You are already in the MySQL ecosystem, or Vitess-style sharding fits.


### SQLite


- **Engine type**: Embedded relational, B+ tree.
- **Strengths**: Zero ops. File-based. Full ACID. Fast for single-process workloads. Runs on everything including phones.
- **Weaknesses**: One writer at a time (WAL mode helps but does not eliminate). Not a server.
- **Use when**: Embedded storage, per-user local state, desktop apps, edge devices, single-process services with modest concurrency.


### Redis


- **Engine type**: In-memory KV, optional persistence.
- **Strengths**: Sub-millisecond latency. Rich data types (lists, sets, hashes, sorted sets, streams). Pub/sub. Great for caches, rate limiting, session storage, leaderboards, distributed locks.
- **Weaknesses**: Dataset bounded by RAM unless you use Redis Enterprise / tiered storage. Not a durable system of record by default.
- **Use when**: Cache, ephemeral or rapidly-changing state, real-time aggregations.


### MongoDB


- **Engine type**: Document (BSON), B+ tree indexes, MVCC.
- **Strengths**: Flexible schema. Nested documents. Horizontal sharding built in. Good developer experience for applications whose data *is* documents.
- **Weaknesses**: Joins weak; denormalization is the path. Cross-document transactions exist but are expensive.
- **Use when**: Your data is genuinely hierarchical and varies in shape; you want a single engine that scales horizontally and looks programmer-friendly.


### Cassandra / ScyllaDB


- **Engine type**: Wide-column, LSM tree.
- **Strengths**: Massive write throughput. Horizontal scale. Tunable consistency. High availability through replication. Time-series workloads.
- **Weaknesses**: No joins. Query model forces schema-for-queries. Operationally complex (repair, tombstones, compaction tuning).
- **Use when**: Write-heavy workloads partitioned naturally by a key; time-series, event logs, audit trails.


### DynamoDB


- **Engine type**: Managed wide-column / KV, LSM-based internally.
- **Strengths**: Fully managed. Predictable single-digit-millisecond latency. Autoscaling. Global tables for multi-region.
- **Weaknesses**: Cost at scale. Limited query flexibility. Cross-partition queries are painful.
- **Use when**: You are in AWS and want managed NoSQL without running Cassandra.


### DuckDB


- **Engine type**: Embedded columnar analytical.
- **Strengths**: SQL, vectorized execution, reads Parquet and CSV natively. Zero ops. Fast local analytics.
- **Weaknesses**: Single-process; not a server. Not for OLTP.
- **Use when**: Analytics on a single machine, ETL scripts, data science notebooks, edge analytics. The "SQLite of analytics."


### ClickHouse


- **Engine type**: Distributed columnar OLAP.
- **Strengths**: Extremely fast for analytical queries on billions of rows. Real-time ingestion. Good compression.
- **Weaknesses**: Weak on complex joins (though improving). Eventual consistency on deletes and updates.
- **Use when**: Real-time analytics dashboards, log analytics, observability at scale.


### Snowflake / BigQuery / Redshift


- **Engine type**: Cloud data warehouses, columnar.
- **Strengths**: Managed, petabyte-scale, separation of compute and storage, tight integration with cloud ecosystems.
- **Weaknesses**: Cost. Latency for ad-hoc exploration. Vendor lock-in.
- **Use when**: Enterprise analytics, data lakes, BI, ML feature stores.


### Elasticsearch / OpenSearch


- **Engine type**: Inverted-index search engine.
- **Strengths**: Full-text search, log analytics, faceted search, aggregations. Relevance ranking.
- **Weaknesses**: Not a primary store. Expensive for raw storage. Operational complexity.
- **Use when**: Text search, log/metric exploration, complex faceted queries.


### Kafka


- **Engine type**: Distributed log. Not exactly a database, but behaves like one for streaming.
- **Strengths**: High-throughput append-only log. Durable, replayable, horizontally scalable. Backbone of event-driven architectures and CDC pipelines.
- **Weaknesses**: Not indexed; random access is terrible. Not a query engine.
- **Use when**: Event sourcing, stream processing, CDC, decoupling services.


### Neo4j / Graph Databases


- **Engine type**: Property graph, adjacency-list storage.
- **Strengths**: Deep traversals, pattern matching (Cypher), recommendation engines, fraud detection.
- **Weaknesses**: Not built for tabular analytics. Sharding is hard for graph data.
- **Use when**: Genuinely graph-shaped problems with multi-hop traversals.


### Spanner / CockroachDB / YugabyteDB


- **Engine type**: Distributed SQL, usually LSM + Raft/Paxos.
- **Strengths**: Horizontal scalability with strong consistency, geo-distribution, SQL compatibility.
- **Weaknesses**: Higher write latency than single-region relational. Operational subtlety.
- **Use when**: You truly need horizontal-scale + strong consistency + SQL. This is often overkill; verify you cannot solve the problem with a sharded PostgreSQL first.


---


## 22.3 Workload Archetypes and Recommended Stacks


Let us go the other direction. Given a workload archetype, what engines tend to appear?


### Archetype 1: The Transactional Web App (most web apps)


- **Primary store**: PostgreSQL or MySQL. Holds users, orders, content, configuration, permissions.
- **Cache**: Redis. Session state, hot reads, rate-limit counters.
- **Search** (if applicable): PostgreSQL full-text for small corpora, Elasticsearch for large ones.
- **Object storage** (if files): S3 or equivalent, with URLs in the relational store.


That is usually the whole stack for the first few years. Anything more is premature.


### Archetype 2: Real-Time Analytics SaaS


- **Ingest**: Kafka (or Kinesis, or equivalent) receiving events.
- **Hot analytical store**: ClickHouse or Druid serving real-time dashboards.
- **Cold warehouse**: Snowflake / BigQuery for long-term history and ad-hoc analysis.
- **Primary OLTP**: PostgreSQL for account metadata, billing, users.
- **Cache**: Redis for UI responsiveness.


The hot/cold split is the defining feature. Hot path answers "last 7 days" in &#x3C;1 second; cold path answers "past 3 years, sliced six ways" in seconds to minutes.


### Archetype 3: IoT / Time-Series


- **Primary ingest store**: Cassandra, InfluxDB, or TimescaleDB. Partitioned by device and time.
- **Stream processor**: Flink or Kafka Streams for windowed aggregations and anomaly detection.
- **Archive**: S3 + Parquet for long-term cheap storage.
- **Dashboarding**: Grafana over Prometheus (for metrics) or ClickHouse (for events).


Cassandra's LSM writes and time-window compaction fit telemetry beautifully. The 30-day retention TTL drops oldest data automatically.


### Archetype 4: E-Commerce at Scale


- **Catalog** (read-heavy): PostgreSQL + Redis, or MongoDB for complex product variants.
- **Inventory** (correctness-critical): PostgreSQL with strict transactions, possibly cached via Redis.
- **Orders**: PostgreSQL. Transactions required.
- **Search**: Elasticsearch over the catalog.
- **Cart** (ephemeral): Redis.
- **Reviews / social**: MongoDB or PostgreSQL JSONB.
- **Recommendations** (graph-ish): Neo4j or a graph-processing layer over the warehouse.
- **Event stream**: Kafka for audit, CDC, and downstream consumers.
- **Analytics**: Snowflake, fed by CDC from the OLTP stores.


Yes, that is a lot of engines. Large e-commerce sites really do run stacks like this. Each engine is earning its keep by being the best tool for its slice of the problem.


### Archetype 5: Social / Content Platform


- **User graph**: often sharded relational, sometimes graph DB.
- **Posts / timeline**: Cassandra or a sharded relational system. Heavy write volume, user-partitioned reads.
- **Messaging**: Cassandra or a custom LSM store, partitioned by conversation.
- **Notification fanout**: Redis queues + Kafka.
- **Search**: Elasticsearch.
- **Media**: Object storage (S3) with CDN.
- **Analytics**: Big warehouse + streaming.


### Archetype 6: The Small Startup


- **Everything**: PostgreSQL.
- **Maybe**: Redis for a cache.


And this is a perfectly good architecture. Do not add engines until their absence is causing real pain. Every added engine adds an operational burden roughly equivalent to a team member. A startup with three engineers should not be running five datastores.


---


## 22.4 The Joints: How Data Moves Between Engines


The hardest parts of a polyglot architecture are not the engines themselves — it is what happens *between* them. A write lands in the OLTP store; how does it get to the cache, the search index, the analytics warehouse, and the audit log, reliably and in a timely manner?


Three patterns dominate.


### Pattern A: Dual Writes (Usually Wrong)


The application writes to both systems in sequence:


```
db.save(order)         # write to PostgreSQL
cache.set(order.id, order)  # write to Redis
search.index(order)    # write to Elasticsearch
```


This looks simple and is the most common source of data drift in polyglot systems. Problems:


- **Partial failure**: the first write succeeds, the second fails, now the two stores disagree. There is no transaction across them.
- **Ordering across replicas**: two concurrent updates from different clients can land in different orders at different stores.
- **Retries** fix one problem and create another: now the write happens twice in some stores.


If you are doing dual writes you need idempotency keys, retry with backoff, a reconciliation job, and monitoring for drift. Even then, it is brittle.


**Is dual-write ever acceptable?** Yes, with preconditions. Dual-write is appropriate when:


1. **Idempotency is trivially achievable** — e.g., both stores are keyed by a client-generated UUID and the operation is "upsert by ID."
2. **The derived store is a cache or search index**, not a system of record. Drift there is an inconvenience, not a data-loss event; a reconciliation job sweeping the primary can heal it.
3. **CDC is genuinely unavailable or prohibitively complex** — e.g., a legacy primary with no change-data feed.
4. **You have invested in reconciliation infrastructure**: a daily diff job comparing the two stores, alerts when drift exceeds threshold, and an owned runbook for resolution.


Small, carefully-built dual-write systems work in production for years. The anti-pattern is *careless* dual-write without any of those four disciplines — which is how most teams end up writing dual-write and why it shows up on every "anti-pattern" list. Reach for CDC first; if CDC is a poor fit, build dual-write with the four disciplines, not by hope.


### Pattern B: Change Data Capture (CDC)


Instead of the application writing to each store, the **primary store is the source of truth** and a CDC pipeline propagates changes to derived stores.


```
[App] → [PostgreSQL] --WAL--> [Debezium/Connector] → [Kafka] → [ES/cache/warehouse]
```


The pipeline reads the primary store's write-ahead log (Chapter 17) — PostgreSQL's logical replication, MySQL's binlog, MongoDB's oplog — and turns each committed change into a Kafka event. Downstream consumers update their local stores.


**Benefits**:


- One source of truth. All other stores are derived.
- Exactly-once or at-least-once semantics, depending on connector and idempotency design.
- Decoupling: adding a new downstream consumer (say, a new search index) does not touch the application code.
- Rebuilds possible: tear down a derived store and rebuild from Kafka or from a full snapshot + log tail.


**Costs**:


- Pipeline is now load-bearing infrastructure. Outages propagate.
- Eventual consistency: the search index lags the database by seconds, sometimes minutes.
- Schema evolution is harder — all downstream consumers must handle each new field version.


> ### CDC Consistency Contract: What Reads See During Lag
>
>
> A CDC pipeline establishes a **read-your-writes + eventual consistency** contract for derived stores, with specific semantics that vary by consumer type:


> **During normal operation (lag &#x3C; a few seconds):**


> - A write committed to PostgreSQL appears in Kafka after the WAL record is read by Debezium — typically within 10–500 ms.
- The Elasticsearch consumer applies the event and makes it queryable — typically within another 100 ms–2 s.
- A user who writes a record and immediately searches for it in Elasticsearch may or may not see it. This is expected and must be communicated to users (e.g., "results may take a few seconds to appear").


> **During pipeline lag (seconds to minutes, under backpressure or connector restart):**


> - The derived store is **read-stale**: queries return results based on the last committed offset in Kafka, not the current state of PostgreSQL.
- The lag is **monotonic within a partition**: Kafka's total order within a partition means you will never see event N without having seen all events before N. However, for consumers reading multiple partitions, events from different partitions may arrive out of wall-clock order.
- **Reads from the primary are always current.** Application code that needs fresh data must read directly from PostgreSQL (or the authoritative store), not from the CDC-derived index.


> **During pipeline outage (connector down or Kafka unavailable):**


> - The derived store is **frozen**: no new writes propagate. Reads return arbitrarily stale data. The last-applied offset is known (Debezium stores offsets in a Kafka topic); on reconnection, the pipeline replays from that offset.
- The primary store is unaffected — it continues to accept writes normally.


> **Design implication.** Application code must be written with the CDC lag contract in mind: never read from a derived store when the operation requires the latest committed value (e.g., "does this item already exist?"). Read from the primary for write-path checks; use derived stores only for read-path queries where stale-by-seconds is acceptable.


> ### Definition: Change Data Capture (CDC)
>
>
> A pattern in which changes to a primary database (inserts, updates, deletes) are captured from the database's own write-ahead log and streamed — typically via Kafka or a similar message bus — to downstream consumers that maintain derived views (caches, search indexes, warehouses, other services). The primary store is the source of truth; all others are eventually consistent projections.


### Pattern C: Event Sourcing


Instead of storing current state and deriving the log, store the **log** and derive current state. Every user action is an event appended to Kafka (or a purpose-built event store). Consumers materialize views — a current-order table, a search index, an analytics cube — from the event stream.


**Benefits**:


- Complete history is native. Auditability, reproducibility, "what did the system look like at time T?"
- Polyglot stores are all consumers of the same log.


**Costs**:


- Query patterns are harder — everything is derived, so changing a view requires re-reading the log.
- Schema evolution and event versioning are ongoing concerns.
- Up-front investment is high.


### Pattern D: ETL and Batch


For analytics, most systems still run a nightly ETL: bulk-extract from OLTP, transform, load into the warehouse. Simple, robust, and appropriate when real-time is not required. Many companies use CDC *and* batch ETL: CDC for operational derived stores (caches, search), batch ETL for the analytical warehouse.


### Choosing a Pattern


- **Dual writes**: acceptable for caches and search indices when idempotency + reconciliation + drift monitoring are all in place; avoid for systems of record.
- **CDC**: default for modern polyglot systems with real-time derived views.
- **Event sourcing**: for audit-heavy domains (finance, healthcare) or when "history is the point."
- **ETL batch**: for analytical warehouses where latency of hours is fine.


Most real architectures blend these. CDC for the user-facing parts. Batch ETL for the warehouse. Dual writes tolerated in a few places with guilt.


---


## 22.5 Consistency Across Engines


The moment you have more than one datastore, you have a new consistency question: **what happens when two stores disagree?**


Some disagreements are benign. The search index lags the OLTP store by a few seconds — the user might search for an item they just created and not find it yet. Annoying but usually acceptable, especially if the UI shows the item in "your recent activity" directly from the OLTP store.


Some disagreements are not benign. The cache shows a price of 10 USD; the OLTP store says the price was just updated to 15 USD. If checkout reads the cache, customers pay 10 USD for an item now priced at 15 USD. Real money, real refunds, real anger.


Countermeasures:


- **Read-your-writes via source-of-truth fallback**: after a write, the UI reads from the OLTP store for a short window, not the cache.
- **Version stamps**: every entity has a version number. Cache entries and search index entries carry the version they were built from. If a client is willing to pay the latency, it can verify the version against the OLTP store.
- **TTLs**: caches expire, so drift heals automatically. Short TTLs are cheap insurance.
- **Explicit invalidation**: writes invalidate cache keys. CDC-driven invalidation is more reliable than application-driven.
- **Reconciliation jobs**: a background task that compares OLTP and derived stores, flagging discrepancies.


### Misconception


> ### Common Misconception
>
>
> **"If we pick strongly consistent engines everywhere, the system is strongly consistent."** No. Consistency is a property of the *system*, not of the components. Two strongly consistent databases connected by eventual-consistent replication form an eventually-consistent system. The weakest link wins.


---


## 22.6 The Cost Side: What Each Engine Adds


A new engine is not free. Here is the full cost of ownership, not just the license.


1. **Operational burden.** Deployment, upgrades, monitoring, backups, capacity planning. Figure one to two engineer-years of learning per serious engine.
2. **On-call surface area.** Each engine can fail in its own way at 3 AM. Runbooks multiply.
3. **Consistency plumbing.** CDC, reconciliation, version stamps, idempotency — each engine connects to at least one other.
4. **Cost of skills.** Hiring someone who knows Cassandra well is harder (and pricier) than hiring someone who knows PostgreSQL. "Managed services" help but do not eliminate this.
5. **Observability overhead.** Each engine has its own metrics, traces, and logs. Dashboards for each. Alerts for each.
6. **Data-model cognitive overhead.** Developers must remember which data lives where, which consistency guarantees apply, which queries work in which engine. In teams with turnover, this knowledge gets lost.


A rule of thumb: a new datastore should save more engineering time (or unlock more revenue) than it costs in ongoing operations. If you cannot articulate what the new engine does that your existing engines cannot, you probably do not need it.


### When to Consolidate


A sign you have too many engines: multiple engines hold overlapping data with bidirectional sync. You are fighting drift constantly. Often you can collapse two engines into one — PostgreSQL with JSONB can replace a lightweight MongoDB usage; PostgreSQL full-text search can replace an underused Elasticsearch; a well-indexed relational table can replace an ad-hoc KV store.


---


## 22.7 Case Study 1: A Realistic E-Commerce Stack


Let us walk through a real-ish architecture and critique it. The company is mid-size: ~1M daily active users, ~100k orders/day.


### The Stack


- **Primary OLTP**: Sharded PostgreSQL (Citus or manual sharding by customer region).
- **Session and cart cache**: Redis cluster.
- **Product search**: Elasticsearch.
- **Recommendations**: Neo4j (purchase graph) + precomputed recommendations in Redis.
- **Event bus**: Kafka, with Debezium CDC from PostgreSQL.
- **Real-time fraud detection**: Flink consuming Kafka.
- **Analytics**: Snowflake, fed by CDC via Kafka Connect and by nightly batch ETL.
- **Media**: S3 behind a CDN.


### Data Flows


1. **User places an order.** App writes to PostgreSQL in a transaction (inventory decrement, order insert, payment record). CDC emits the changes to Kafka.
2. **Cart clears.** App deletes the cart key from Redis.
3. **Search index updates.** A Kafka consumer updates Elasticsearch with new stock levels within seconds.
4. **Fraud scoring.** A Flink job reads the order event, computes features, writes a score back via another Kafka topic. App reads the score before shipping confirmation (with a short timeout).
5. **Warehouse ingest.** Kafka Connect streams orders, users, and inventory changes to Snowflake. A nightly batch reconciles and runs quality checks.
6. **Recommendation refresh.** Nightly batch in Snowflake computes new recommendations, writes to Neo4j and pushes hot user recommendations to Redis.


### Strengths


- PostgreSQL is the unambiguous source of truth for anything money-related. No dual writes to money.
- CDC decouples downstream systems. Adding a new consumer (say, a loyalty-points service) does not touch the checkout code.
- Fraud and recommendations run on their own engines without slowing OLTP.


### Risks


- The Kafka pipeline is the most critical piece of infrastructure. A full pipeline outage stalls search freshness, recommendations, fraud scoring, and warehouse ingest. Monitoring and SLAs for Kafka are as important as for the database.
- Snowflake costs can balloon; requires vigilance.
- The Neo4j graph may not pay its way if recommendations are simple enough to compute in a batch job and cache in Redis. A sign to consider consolidation.


### A Scaled-Down Version


For a smaller version of the same company at 10× less traffic:


- PostgreSQL (single primary + read replica).
- Redis (session + cache + precomputed recommendations).
- Elasticsearch only if full-text search is core; otherwise PostgreSQL full-text.
- Kafka only if CDC is worth it; otherwise direct dual-writes-with-idempotency for search.
- Analytics: DuckDB over nightly dumps, or a single-node Snowflake. No Flink. No Neo4j.


Fewer engines, same functional outcome, much less ops.


---


## 22.8 Case Study 2: A Financial Services System


A trading platform for retail investors. 500k users, ~10k trades/second at market open.


### Constraints


- **Regulatory**: every trade must be auditable. Immutable log required.
- **Correctness**: a user must never be able to sell shares they do not own. Strong consistency on account balances.
- **Latency**: order submission to confirmation in &#x3C;50 ms at p99.
- **Durability**: no data loss, even for in-flight trades during a crash.


### The Stack


- **Order processing core**: In-memory event-sourced system backed by Kafka (durable log) and periodic snapshots. Every state change is a Kafka event.
- **Account balances**: PostgreSQL with strict serializable transactions for balance updates. Could be Spanner or CockroachDB if geographic distribution is needed.
- **Market data feed**: Time-series database (InfluxDB or kdb+) for real-time prices.
- **Historical trades**: Kafka (forever) + Parquet in S3 for cheap long-term storage.
- **Analytics and reporting**: Snowflake, ingested from Kafka.
- **User profile / auth**: PostgreSQL.


### Why Event Sourcing Here


Financial systems have strong requirements for auditability: regulators want to know the exact state of the system at any past moment. Event sourcing makes this natural — replay the log up to time T, reconstruct state. Materialized views can be rebuilt from the log at any time. This is the textbook use case for event sourcing and it is a ton of work to set up; the stringent requirements justify the cost.


### What Would Go Wrong


- If PostgreSQL goes down during a trade, the event-sourced log has the trade recorded, but the account balance view is stale. The system needs to either fail the trade (safe) or accept that balances lag (probably unacceptable for trading).
- If Kafka goes down, order submission stalls entirely. Kafka becomes the system's single most critical dependency — multi-AZ replication, aggressive monitoring, vendor support.


---


## 22.9 Case Study 3: A Learning Platform (Thread A, Matured)


Let us come back to Thread A — the University Registration System — and imagine how it would evolve as the university grows into a large online-learning platform serving millions of learners.


### Current (Chapter 1-7 baseline)


A single PostgreSQL database holding Students, Instructors, Courses, Enrollments, Grades. Maybe a Redis cache.


### Matured: 10M learners, 100k concurrent users during exam periods


- **Student / course / enrollment data**: PostgreSQL (primary-replica, large node). Still the source of truth for registration records.
- **Session state**: Redis cluster. Session tokens, rate limiting, login attempt counters.
- **Assignment submissions**: PostgreSQL for metadata; S3 for the files themselves.
- **Video lectures**: S3 + CDN.
- **Learning activity telemetry** (every click, every quiz interaction): Cassandra, partitioned by `session_id`. Massive write volume, eventually consistent.
- **Search** (find a course, an instructor, a topic): Elasticsearch, fed by CDC from PostgreSQL.
- **Recommendations**: A nightly batch in DuckDB or Snowflake, results pushed to Redis.
- **Analytics / reporting for administrators**: Snowflake or a columnar system (ClickHouse), fed by CDC + batch.
- **Audit log** (FERPA/GDPR compliance): Kafka (hot) + S3 Parquet (cold archive).
- **Messaging between learners and tutors**: A wide-column or document store partitioned by conversation.


This is a dozen engines. It looks like a lot, and it is. But notice: each engine solves a specific subproblem, and removing any one of them breaks a specific capability. The platform's previous architecture (PostgreSQL for everything) cannot absorb the telemetry write rate; cannot search the catalog quickly; cannot hold a decade of video; cannot generate real-time analytics dashboards.


### The Engineering Team


A platform like this has a data infrastructure team of 5-10 people whose main job is to keep the joints working: CDC pipelines, schema evolution, cost management, reliability. That is the real cost of polyglot persistence, and it scales with the number of engines roughly linearly.


---


## 22.10 Anti-Patterns


A few patterns that look reasonable but usually do not work.


### Anti-pattern 1: "We will use a NoSQL database for flexibility, and add transactions later."


You cannot bolt on transactions. Whatever invariants your system needs — balance consistency, inventory correctness, unique constraints — need to be in the design from the start. Starting with a loose store and "adding rigor later" almost always means accepting data that violates the invariants forever. If you need strong consistency, pick an engine that provides it.


### Anti-pattern 2: "We will just use MongoDB for everything."


MongoDB can serve many use cases reasonably, but its weaknesses (joins, multi-document transactions, analytics) become the whole team's weaknesses when everything is in it. Systems that stayed on MongoDB for everything often add PostgreSQL later for the relational subset.


### Anti-pattern 3: "Let's introduce Kafka to decouple services."


Kafka is valuable when you have real streaming needs (CDC, event-driven integrations, replayability). Adding Kafka purely to "decouple" services often creates an eventually-consistent distributed system where a synchronous API call would have been fine. The decoupling benefit is real but the consistency cost is real too.


### Anti-pattern 4: "We'll cache everything in Redis."


A cache is not a primary store. Caching everything means your durable system of record is unclear — if Redis loses its data, what do you rebuild from? Caches should be derived, rebuildable, and TTL-bounded.


### Anti-pattern 5: "We picked a distributed SQL database so we do not have to think about sharding."


Distributed SQL (Spanner, CockroachDB) *does* make horizontal scale easier, but it also makes local operations slower (cross-region latency, consensus overhead) and it makes schema changes more complex. If your data fits on one large node, one large node is usually simpler and faster. Distributed SQL earns its place when you genuinely cannot fit on one node.


---


## 22.11 A Decision Checklist


When considering whether to add a new engine to the stack:


1. **What specific workload are we serving that existing engines cannot?** Be precise. "Performance" is not an answer; "p99 latency &#x3C;2 ms at 100k QPS" is.
2. **Can we scale or tune an existing engine to meet this need?** Read replicas, partial indexes, JSONB, pgvector, PostgreSQL full-text, materialized views — how far does the existing engine go?
3. **What is the data flow between the new engine and the existing ones?** How does data get in? How does it stay consistent? What is the recovery story?
4. **What is the operational cost?** Who is on call? What happens when it goes down? Who knows how to tune it?
5. **Is there a managed service?** If yes, it dramatically reduces operational cost.
6. **What is the exit plan?** If this engine does not work out, how do we migrate off?


If every question has a clear answer, adding the engine is probably right. If any question is shrug-shrouded, stop and rethink.


---


## 22.12 Tradeoffs Summary


- **More engines → more capability and more cost.** The cost scales with the number of joints between engines, which grows super-linearly.
- **One big engine → simpler ops, lower peak performance.** A tuned PostgreSQL solves more problems than most teams think. Do not branch out until you have a real reason.
- **CDC is almost always the right way to propagate data.** Dual writes are a trap. Event sourcing is the nuclear option.
- **Consistency is a system property.** Strong consistency in every component does not give you a strongly consistent system; you still have to design for the integration points.
- **The weakest link determines overall availability and consistency.** A 99.9% available component is fine; five of them in a chain gives 99.5%, which is ~44 hours of downtime per year.


The next chapter — the last of the book — stitches every concept together on a single realistic system design. **Chapter 23** treats you as a database designer who must combine SQL schema, indexes, transactions, concurrency control, replication, partitioning, and engine choice to solve an end-to-end problem. It is the capstone: everything in one place.


---


## 22.13 Exercises


### Concept Check


1. Define polyglot persistence in your own words. What is the minimum number of datastores that counts as "polyglot"?


2. Name three specific costs of adding a new datastore that do not appear on its product page.


3. What does CDC stand for? Which property of a database's write-ahead log makes CDC possible?


4. List three workload axes from this chapter and, for each, give one type of engine that optimizes for one end of that axis.


5. Why are dual writes considered an anti-pattern for keeping two stores consistent? Name two specific failure modes.


6. Give one real architectural reason to use event sourcing, and one reason *not* to.


### Application Problems


1. A team is running a PostgreSQL database with ~500 GB of data and ~20k QPS, and they are considering adding Cassandra "for scale." What three questions would you ask before approving this change?


Hint
"For scale" is not a workload. What specific query or write pattern is straining PostgreSQL today, and can that one pattern be peeled off instead of migrating everything? Also ask who will operate Cassandra on-call and how the CDC/consistency story between the two stores will be maintained.


1. For each of the following subproblems, recommend a primary engine and a cache (if any): (a) a leaderboard for a 50M-user game, updating every second; (b) a product catalog with 100k SKUs, read-heavy; (c) a real-time location tracker for 500k delivery vehicles, writing every 5 seconds.


2. You discover that your production cache (Redis) and your primary store (PostgreSQL) disagree: the cache shows a user as "active" when the database shows "deleted." The discrepancy has persisted for 3 hours. (a) What are two likely causes? (b) How would you prevent this class of drift in the future?


3. Design a CDC pipeline from PostgreSQL to Elasticsearch for a products table. Describe: (a) how changes are captured from PostgreSQL; (b) what Kafka topic structure you would use; (c) how the consumer handles updates and deletes; (d) what happens if the consumer is down for 6 hours.


Hint
For (a), which PostgreSQL feature turns committed changes into a replicable stream? For (b) and (c), think about whether one topic per table is enough, and how the consumer must translate INSERT/UPDATE/DELETE events into ES index operations idempotently. For (d), what bounds how long Kafka can buffer before the consumer falls off the retention window?


1. Your team is debating between (a) storing user profile JSON in MongoDB vs (b) storing it in PostgreSQL JSONB. List three concrete questions whose answers would tip the decision one way or the other.


2. A startup's architecture: PostgreSQL (OLTP), Redis (cache), Elasticsearch (search), MongoDB (product catalog), Cassandra (events), Snowflake (analytics), Neo4j (recommendations), Kafka (events). Their team is 8 engineers. (a) Which two engines would you most strongly argue to remove or replace? Explain. (b) Which operational capability is most likely underinvested?


Hint
Eight engines for eight engineers means ~1 person-year of operational knowledge per engine — almost none. Which engines overlap functionally with PostgreSQL (JSONB, full-text, recursive CTEs, extensions) and could be collapsed? For (b), count how many of those eight engines have no dedicated owner for upgrades, backups, or on-call — the one that is load-bearing and unowned is the answer.


1. Your analytics team wants real-time revenue dashboards that currently lag by 24 hours. The OLTP store is PostgreSQL; the warehouse is Snowflake fed by nightly batch. Design a change that gets dashboards to &#x3C;1 minute staleness without affecting OLTP performance. Identify the tradeoffs.


Hint
Nightly batch is easy but slow; querying OLTP directly is fast but hurts production. What intermediate tier (streaming ETL, a real-time analytical store like ClickHouse, or CDC into Snowflake streams) buys seconds-fresh data without scan load on PostgreSQL? What does each option cost in operations and in consistency guarantees?


1. An e-commerce site has this checkout flow: app writes order to PostgreSQL, then writes to Redis "cart cleared" marker, then publishes to Kafka for downstream (email, analytics). If the process crashes after PostgreSQL but before Redis, the cart still shows items when the user reloads. How would you fix this? Consider (a) transactional outbox, (b) CDC-driven invalidation, (c) read-from-source-of-truth after write.


### Think Deeper


1. Revisit Anti-pattern 1 ("add transactions later"). Why is it so hard to retrofit strong consistency onto a loose store? Give a specific example in which code works today but would silently produce wrong data if you add concurrent writers without transactions.


2. Kafka is described in this chapter as "the backbone of modern polyglot persistence." Steelman the opposite view: what architectural argument would you make for a system that avoids Kafka entirely? When would that be the right call?


3. The case studies in this chapter show architectures with 5-12 engines. The chapter also says "start with PostgreSQL and add only when needed." Where is the crossover point? Sketch a few signals that indicate an organization has outgrown its current stack.


Hint
Think in terms of specific symptoms, not abstractions: a query that times out no matter how you index it, a write rate that saturates WAL I/O, a search pattern that tsvector can't tune for, an analytics scan that locks OLTP for minutes. Each symptom points at a different "next engine." Which three symptoms would you list first, and what engine does each unlock?


1. The Chapter 18 CAP/PACELC framework and this chapter's polyglot framework feel closely related. Compose them: for each engine in your recommended stack, label its CAP/PACELC position. What does this tell you about the system as a whole?


Hint
Label each engine's behavior under partition (CP or AP) and under normal conditions (latency- or consistency-favoring). Then ask: if your OLTP is CP but your cache is AP and your analytics tier is eventually consistent, what is the *system's* guarantee to the user? Which component dictates the weakest link?


1. Read-your-writes across a polyglot system is a subtle guarantee. Design a read-your-writes protocol that works across PostgreSQL (primary) and an eventually-consistent search index. What mechanism tracks "which writes has the user made"?


2. Imagine a future where one engine — call it "everything-store" — can match every specialized engine's performance on every workload. Would polyglot persistence disappear? Think about whether the multi-engine pattern is driven by performance, or by other factors (team specialization, blast radius, cost allocation, schema discipline).


---


## Chapter Summary


Polyglot persistence is the modern answer to the fact that no single engine is best at everything. Relational engines excel at transactional correctness; column stores excel at analytics; KV stores excel at sub-millisecond lookups; LSM-based wide-column stores excel at write throughput; search engines excel at text; graph databases excel at deep traversals. Real systems combine them, each engine earning its keep.


The hardest part of a polyglot architecture is not the individual engines — it is the joints between them. Change data capture (CDC) is the pattern most systems converge on: the OLTP store is the source of truth, its write-ahead log drives an event stream, and downstream consumers maintain derived views. Dual writes are the common trap. Event sourcing is the heavy-duty option when the log itself is the point.


Every added engine carries costs: operational burden, on-call surface, consistency plumbing, cognitive overhead. A new engine should save more than it costs. Small teams should run one engine (usually PostgreSQL) as long as possible. Big teams with real diverse workloads genuinely benefit from a dozen engines, but they pay for it in data-infrastructure staffing.


There are no universal rules, but there is a decision framework: match workload axes (read/write ratio, access pattern, consistency, scale, ops budget) to engine strengths; design the joints before you admire the components; treat the system's consistency as weakest-link. The next and final chapter puts all of this to work on a single end-to-end design exercise.

© Socratopia — socratopia.app← PreviousWide-Column Stores and LSM TreesNext →Putting It All Together — A Full Design Review•*The chapter ends with a pointed question: does every engine in your stack actually earn its place? Want to think through whether a system you know could simplify down to one well-tuned database?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 23: Putting It All Together — A Full Design Review


This is the final chapter. It does not introduce a new engine, a new algorithm, or a new theorem. Instead, it asks you to use every idea in the book at once, on a single realistic system design problem, and to defend your decisions.


The premise: you are the founding database engineer at a mid-sized company that runs an online learning platform (call it **Thread A**, grown up). The product has survived its scrappy early days on a single PostgreSQL instance. It is now time to redesign the data layer for the next three years of growth. Your job is to produce a design document that covers schema, indexes, transactions, isolation levels, replication, partitioning, caching, analytics, and the CDC/ETL plumbing that binds them together — and to explain, for every choice, which tradeoff you are taking and why.


We will walk through the design in the same order you would tackle it in practice. At each step we revisit the relevant chapter's concepts and apply them. The goal is not to arrive at the single correct answer — there isn't one — but to practice the kind of end-to-end reasoning that separates "picked an engine" from "designed a system."


**Learning goals for this chapter:**


- Translate a business description into data requirements.
- Design a normalized relational schema with appropriate indexes and constraints.
- Reason about transactions, concurrency, and isolation in context.
- Plan for growth: read replicas, sharding, caching, analytical stores.
- Specify the integration patterns (CDC, batch ETL, event streams) between stores.
- Anticipate failure modes and describe recovery procedures.
- Critique a completed design for the tradeoffs it has (and has not) accepted.


---


## 23.1 The Problem Statement


**LearnQuest** is a Socratic-learning platform for university students. Instructors publish courses made of reading materials, quizzes, projects, and live tutoring sessions. Learners enroll, progress through lessons, submit assignments, take quizzes, and interact with an AI tutor that reads their submission history to personalize help. Instructors grade submissions (sometimes with AI assistance), and administrators run reporting across courses, institutions, and time.


### Current State (End of Year 0)


- One PostgreSQL instance, 1 TB of data, 5k concurrent users at peak.
- Single application server cluster. All reads and writes to the primary DB.
- Redis used as a session cache.
- Weekly analytics dashboards built from a nightly `pg_dump` loaded into a DuckDB for ad-hoc queries.


### Projected State (Year 3)


- **10 million learners**, **50k concurrent users** at peak (exam periods hit hard).
- **1 billion quiz attempts per year**. Each attempt is a small row.
- **500 million pages of reading progress events** per month.
- **50 TB of assignment submissions** (PDFs, text, small images) by year 3.
- **AI tutor** makes ~10 DB lookups per conversation turn; plans for 100M turns per month.
- **Administrators** want real-time dashboards of course performance, instructor activity, and system health.
- **Regulatory**: FERPA compliance in the US, GDPR in the EU. Need per-user data export and deletion.


Everything else in the problem follows from those numbers. The existing single PostgreSQL cannot absorb a billion write events a year from quizzes, nor serve 50k concurrent reads at the latencies users expect during an exam.


### Constraints You Cannot Negotiate


- Strong consistency for grades and enrollment (no "you took the quiz twice because the cache disagreed").
- Grade records immutable post-finalization; changes must be audited.
- All user data deletable on request within 30 days (GDPR).
- 99.9% availability SLA for the learner-facing application.
- On-premise data residency for EU learners (a single EU region).


---


## 23.2 Step 1: Identify the Entities and Their Access Patterns


Every database design begins here. Forget engines for a minute; write down the entities, their relationships, and how they are queried.


### Entities


- **Institution** — a university or school that owns courses.
- **User** — a learner, instructor, or administrator. Has roles.
- **Course** — a curriculum belonging to an institution.
- **Lesson** — a chapter within a course (reading + videos).
- **Quiz** — a set of questions attached to a lesson.
- **Question** — belongs to a quiz.
- **Assignment** — a larger project attached to a course.
- **Enrollment** — binds a learner to a course.
- **Submission** — a learner's answer to a quiz question or assignment.
- **Grade** — a score attached to a submission or assignment.
- **Progress Event** — "learner X opened lesson Y at time T"; telemetry.
- **Tutor Conversation** — AI-tutor chat history for a learner.
- **Audit Event** — admin or instructor action, for compliance.


### Access Patterns, by Volume and Urgency


| Pattern | Volume | Latency | Notes |
|---|---|---|---|
| Learner opens a course; show lessons + progress | 50k RPS peak | &#x3C;100 ms | Hot read |
| Learner submits a quiz answer | 5k RPS peak | &#x3C;500 ms | Write, must be durable |
| Instructor views class dashboard | 1k RPS | &#x3C;1 s | Aggregation |
| AI tutor fetches recent submissions for a learner | 10k RPS | &#x3C;50 ms | Hot read, small result |
| Admin runs cross-institution analytics | 10 RPS | seconds to minutes | Complex OLAP |
| Background telemetry (page views, clicks) | 50k RPS sustained | best-effort | Huge write volume |
| Enrollment / course registration | 1k RPS during peak | &#x3C;2 s | Transactional |
| Grade finalization | 100 RPS | &#x3C;5 s | Transactional, audited |


Immediately two workload clusters stand out: **OLTP-like** (small transactional writes, fast reads, strong consistency) and **high-volume telemetry** (append-only, write-heavy, eventually-consistent tolerable). A third cluster — **analytics** — sits off to the side with very different requirements.


This three-way split drives the architecture.


---


## 23.3 Step 2: The Core Relational Schema


Start with what Chapter 3 called the "default engine": a relational database. Design the schema for OLTP entities. We will worry about scale later.


```
CREATE TABLE institutions (
    institution_id UUID PRIMARY KEY,
    name TEXT NOT NULL,
    region TEXT NOT NULL,      -- 'US', 'EU', 'APAC'
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    email CITEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    institution_id UUID NOT NULL REFERENCES institutions,
    role TEXT NOT NULL CHECK (role IN ('learner','instructor','admin')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ
);

CREATE TABLE courses (
    course_id UUID PRIMARY KEY,
    institution_id UUID NOT NULL REFERENCES institutions,
    title TEXT NOT NULL,
    description TEXT,
    owner_instructor_id UUID NOT NULL REFERENCES users,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE lessons (
    lesson_id UUID PRIMARY KEY,
    course_id UUID NOT NULL REFERENCES courses,
    order_index INT NOT NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    UNIQUE (course_id, order_index)
);

CREATE TABLE enrollments (
    enrollment_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users,
    course_id UUID NOT NULL REFERENCES courses,
    enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    status TEXT NOT NULL CHECK (status IN ('active','dropped','completed')),
    UNIQUE (user_id, course_id)
);

CREATE TABLE quizzes (
    quiz_id UUID PRIMARY KEY,
    lesson_id UUID NOT NULL REFERENCES lessons,
    max_score NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE quiz_questions (
    question_id UUID PRIMARY KEY,
    quiz_id UUID NOT NULL REFERENCES quizzes,
    order_index INT NOT NULL,
    prompt TEXT NOT NULL,
    answer_key JSONB NOT NULL,
    UNIQUE (quiz_id, order_index)
);

CREATE TABLE submissions (
    submission_id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users,
    quiz_id UUID NOT NULL REFERENCES quizzes,
    started_at TIMESTAMPTZ NOT NULL,
    submitted_at TIMESTAMPTZ,
    status TEXT NOT NULL CHECK (status IN ('in_progress','submitted','graded'))
);

CREATE TABLE submission_answers (
    submission_id UUID NOT NULL REFERENCES submissions,
    question_id UUID NOT NULL REFERENCES quiz_questions,
    answer JSONB NOT NULL,
    PRIMARY KEY (submission_id, question_id)
);

CREATE TABLE grades (
    grade_id UUID PRIMARY KEY,
    submission_id UUID NOT NULL REFERENCES submissions UNIQUE,
    grader_id UUID REFERENCES users,
    score NUMERIC(10,2) NOT NULL,
    finalized_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```


### Design Decisions


- **UUIDs as primary keys.** Cross-region assignments and offline writes are easier with non-sequential keys. We pay some index-locality cost (Chapter 10) but gain portability. An alternative is ULIDs, which are UUIDs with sortable prefixes — better for index locality.


- **Separate `submissions` and `submission_answers`.** One row per submission, many rows per answer. Normalized.


- **Grade immutability.** The `grades` table stores the final score. Historical changes go to an `audit_events` table (not shown) — we never UPDATE grades without also writing an audit row. This is enforced in application code; we could also use a before-update trigger.


- **`deleted_at` on users, not hard delete.** Soft delete is better for foreign-key integrity and for GDPR's 30-day window (the actual hard delete is a scheduled job).


> **FK caveat: soft-delete does not exclude deleted rows from FK checks.** The FK constraint `user_id UUID NOT NULL REFERENCES users` says "this `user_id` must reference an existing row in `users`." A soft-deleted user still has a row in `users` (only `deleted_at` is set), so the FK is satisfied. This means:


> 1. **Application code, not the database, must filter out soft-deleted users.** Every query that should exclude deleted users must add `WHERE deleted_at IS NULL` (or equivalent). Forgetting this condition is a common bug: an enrollment lookup can silently return a deleted user's data.
2. **New writes to child tables are not blocked.** A programming error that creates an enrollment for a soft-deleted user will succeed — the FK passes. Add an application-layer check or a partial unique index to prevent this.
3. **Hard delete must happen in FK dependency order.** When the GDPR pipeline eventually hard-deletes the user row, it must first delete or nullify all FK references across `enrollments`, `submissions`, `grades`, and all other child tables. Otherwise Postgres raises a foreign-key violation.
4. **Soft-delete alone does not satisfy GDPR right-to-erasure.** A soft-deleted row is still physically in the database, still accessible to anyone with direct database access, and still subject to legal discovery. The `deleted_at` flag hides the user from the application but does not erase their data. Full right-to-erasure compliance requires the hard-delete pipeline (§23.10) to eventually remove or anonymize every row carrying PII — the soft-delete is only a temporary, privacy-preserving placeholder within the 30-day window.
- **CITEXT for email.** Case-insensitive uniqueness without custom collation.


### Indexes


Beyond the primary-key indexes that Postgres creates automatically, we need several secondary indexes. Chapter 10 taught us that indexes are not free — each one slows writes — so we add them where query patterns justify them.


```
-- Fast lookup of a learner's enrollments
CREATE INDEX idx_enrollments_user ON enrollments (user_id, course_id);

-- Fast lookup of a course's enrollments (for class roster)
CREATE INDEX idx_enrollments_course_active ON enrollments (course_id) WHERE status = 'active';

-- Fast lookup of a learner's submissions for a course
CREATE INDEX idx_submissions_user_quiz ON submissions (user_id, quiz_id, submitted_at DESC);

-- Fast lookup of recent ungraded submissions for an instructor
CREATE INDEX idx_submissions_ungraded ON submissions (status, submitted_at) WHERE status = 'submitted';

-- Fast lookup of lessons in order for a course
CREATE INDEX idx_lessons_course_order ON lessons (course_id, order_index);

-- Instructor's courses
CREATE INDEX idx_courses_owner ON courses (owner_instructor_id);
```


Note the **partial indexes** (Chapter 10) on `idx_enrollments_course_active` and `idx_submissions_ungraded`. They index only a slice of the table and are dramatically smaller than full indexes. The ungraded-submission queue has millions of historical rows but only thousands of "to-grade" rows at any time; a partial index on `WHERE status = 'submitted'` is tiny and hot.


### Constraints We Are Leaning On


- Foreign keys between every entity pair. Caught bugs will surface loudly instead of accumulating orphans.
- `CHECK` constraints on `role`, `status` so invalid values never land.
- `UNIQUE` constraints on `(user_id, course_id)` for enrollment, and on `submission_id` for grades (one grade per submission).


The relational system's strength is that these invariants live in the schema, not in application code spread across services. That is the first reason to prefer a relational engine for the system of record.


---


## 23.4 Step 3: Transactions, Concurrency, and Isolation


Now walk through the hottest write paths and decide on isolation.


### Path 1: Learner Submits a Quiz


```
BEGIN;
  INSERT INTO submissions (submission_id, user_id, quiz_id, started_at, status)
    VALUES ($1, $2, $3, $4, 'in_progress')
    ON CONFLICT (submission_id) DO NOTHING;
  -- ... learner answers questions, one at a time (UPSERT submission_answers)
  UPDATE submissions SET submitted_at = now(), status = 'submitted'
    WHERE submission_id = $1 AND status = 'in_progress';
COMMIT;
```


Most of the transaction is small and touches only the learner's own rows. **READ COMMITTED** is fine here — no cross-row invariants to protect. The ON CONFLICT clause handles the "user refreshed during submission" case.


Watch out for the Chapter 14 isolation pitfalls: if the quiz is timed and the check "is the timer still running?" is done in application code between the `INSERT` and the `UPDATE`, a racing admin could extend the timer mid-submission. Solution: include the deadline check in the UPDATE's WHERE clause (`AND now() &#x3C; (SELECT deadline FROM quizzes WHERE quiz_id = \$3)`), turning it into a read-modify-write inside a single statement that the database guards for us.


### Path 2: Enrollment Creation (Capacity-Limited Course)


Some courses have enrollment caps. This is Thread A's classic problem from Chapter 1: two learners racing for the last seat.


```
BEGIN ISOLATION LEVEL REPEATABLE READ;
  SELECT current_count INTO cnt FROM course_capacity WHERE course_id = $1 FOR UPDATE;
  IF cnt >= max_cap THEN
    ROLLBACK; RETURN error;
  END IF;
  INSERT INTO enrollments (...) VALUES (...);
  UPDATE course_capacity SET current_count = current_count + 1 WHERE course_id = $1;
COMMIT;
```


- **SELECT FOR UPDATE** takes a row-level exclusive lock on the `course_capacity` row. Concurrent enrollers block until the first transaction commits (Chapter 15).
- **REPEATABLE READ** in PostgreSQL uses snapshot isolation; the FOR UPDATE turns the read into a lock to prevent the write skew that would otherwise let two transactions each read `cnt = 49` and both insert (Chapter 16).
- Alternatively, a `CHECK (current_count &#x3C;= max_cap)` constraint plus simple `INSERT ... WHERE` would let the database reject the overflow via a conflict check. Both approaches work; pick one and be consistent.


This is the pattern we saw in Chapter 13's "two users one account" story, but in reverse: multiple writers contending for a scarce resource.


### Path 3: Grade Finalization


Grade finalization is auditable. Every change must appear in `audit_events`. We use a single transaction to guarantee atomicity:


```
BEGIN ISOLATION LEVEL SERIALIZABLE;
  UPDATE grades SET score = $1, finalized_at = now()
    WHERE grade_id = $2 AND finalized_at IS NULL;
  INSERT INTO audit_events (...) VALUES (grade_id, grader_id, 'finalize', old_score, new_score, now());
COMMIT;
```


Serializable here is cheap: the transaction touches two rows and the contention is minimal. If we had higher volume we would drop to READ COMMITTED and rely on the `finalized_at IS NULL` check to prevent double-finalization. For this volume, serializable is safer and costs nothing measurable.


### Summary


Use READ COMMITTED as default; escalate to REPEATABLE READ or SERIALIZABLE only for the small set of transactions that have cross-row invariants (course capacity, grade finalization). This is exactly the guidance from Chapter 14: isolation levels are a per-transaction choice, not a system-wide one. Pay for strength only where the invariant demands it.


---


## 23.5 Step 4: Growing the Single Database


A single PostgreSQL node can go much further than most teams think — especially with modern hardware (64-core, 512 GB RAM, NVMe). Before introducing sharding or distributed SQL, exhaust the single-node options:


### 1. Read Replicas


Most of our read volume — dashboard views, lesson-reading — tolerates a few seconds of staleness. Route these reads to replicas.


```
[Primary]  ← writes
                |
         streaming replication
           /        \
    [Replica-1]  [Replica-2]  ← dashboard reads, search, CDC source
```


A primary + 2 replicas in the same region doubles read capacity and provides failover. Replication is synchronous for low-latency replicas and asynchronous for distant ones, per the tradeoff of Chapter 18.


Two caveats:


- **Read-your-own-writes**. A learner submitting a quiz and then loading the results page must not hit a lagging replica that shows "no submissions yet." Solution: reads *from the learner's own session* go to the primary for a short window (say, 10 seconds) after any write. The application tracks a per-session "read primary until" timestamp.
- **Replica lag monitoring**. If a replica falls behind by more than a few seconds, the application pulls it out of the load balancer.


### 2. Connection Pooling


50k concurrent users do not mean 50k open database connections. PgBouncer (or a similar pooler) multiplexes many application sessions onto a modest pool of backend connections. Without this, you will be OOM-killing Postgres long before you hit any interesting scale issue.


PgBouncer offers three pooling modes with very different tradeoffs:


| Mode | Backend returned to pool | Safe for… | Breaks… |
|---|---|---|---|
| **Session** | When the client disconnects | Everything — full session state is preserved | Nothing; but one backend per connected client defeats the purpose of pooling under high concurrency |
| **Transaction** | After each `COMMIT` or `ROLLBACK` | Most OLTP workloads | Session-level features: advisory locks (`pg_advisory_lock`), `SET` variables, named prepared statements, `LISTEN/NOTIFY` |
| **Statement** | After each individual statement | Almost nothing — breaks any multi-statement transaction | All transactions with more than one statement; effectively unusable for normal applications |


**Most teams use transaction mode.** It allows a pool of 50–200 backend connections to serve thousands of application threads. The cost is that session-level state does not survive across transactions: advisory locks must be replaced with `FOR UPDATE` row locks, `SET LOCAL` must replace `SET`, and server-side prepared statements must be disabled (`server_side_binding = no` in PgBouncer config) or handled carefully.


Session mode is appropriate when your application relies heavily on session-level features and connection count is not a bottleneck. Statement mode is almost never appropriate for PostgreSQL applications.


### 3. Partitioning


PostgreSQL supports **declarative partitioning**. The `submissions` and `progress_events`-adjacent tables can be range-partitioned by date:


```
CREATE TABLE submissions (
    submission_id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    quiz_id UUID NOT NULL,
    started_at TIMESTAMPTZ NOT NULL,
    submitted_at TIMESTAMPTZ,
    status TEXT NOT NULL
) PARTITION BY RANGE (started_at);

CREATE TABLE submissions_2025_q4 PARTITION OF submissions
    FOR VALUES FROM ('2025-10-01') TO ('2026-01-01');
```


Benefits: older partitions can be vacuumed and archived separately, query planner can prune partitions, dropping an old partition is a metadata operation rather than a DELETE of millions of rows. This alone extends single-node scale substantially.


### 4. Sharding (Only If Necessary)


At year 3 scale we probably do not need horizontal sharding for the core relational entities — 10M users at ~100 KB each is ~1 TB, comfortable on one node. But if enrollment and submission growth demands it, shard by **institution_id**: each institution's data lives in one shard, and cross-institution queries (only administrators run these) go through a fanning query layer. Citus is the low-friction path in the PostgreSQL ecosystem.


---


## 23.6 Step 5: The High-Volume Write Path — Telemetry


Now for the part that the relational store cannot absorb: progress events.


- 500M progress events / month ≈ 200 writes per second sustained, peaking higher.
- 1B quiz attempts / year ≈ 32 writes per second, peaking at 10× during exams.
- AI tutor conversation turns: 100M / month ≈ 40 writes per second sustained.


Raw counts look modest, but each of these workloads has bursty peaks 10-30× the average, and they compete for the same primary's IOPS budget. More importantly, the queries against progress events are different from OLTP:


- "Show a learner's last 30 days of activity" — partition-key-friendly
- "Compute active-user counts by course" — analytical
- "Stream recent events to the AI tutor" — real-time, learner-partitioned


These are textbook fits for different engines, not one.


### Subsystem 1: Progress Events — Cassandra


Progress events are:


- Append-only (never updated).
- Partitioned naturally by user (or by user+course).
- Queried as "recent events for this learner" or aggregated in analytics.


Fit: **Cassandra** (or ScyllaDB), per Chapter 21. Schema:


```
CREATE KEYSPACE learnquest
  WITH replication = {
    'class': 'NetworkTopologyStrategy',
    'us_east': 3,    -- RF=3 per region: survive any 1 node failure while holding LOCAL_QUORUM
    'eu_west': 3     -- RF=3 in eu_west satisfies GDPR data residency (EU rows stay in EU)
  };

CREATE TABLE learnquest.progress_events (
    user_id UUID,
    event_time TIMESTAMP,
    event_type TEXT,
    course_id UUID,
    lesson_id UUID,
    payload TEXT,
    PRIMARY KEY (user_id, event_time)
) WITH CLUSTERING ORDER BY (event_time DESC)
  AND default_time_to_live = 15552000;  -- 180 days
```


**Why RF=3 per region, not RF=1?** Our 99.9% availability target (≤ 8.76 hours/year downtime) requires surviving single-node failure without read unavailability. With RF=3 and consistency level `LOCAL_QUORUM` (reads/writes need 2 of 3 replicas), we tolerate one node loss per region without availability loss. RF=1 would mean every node failure causes a partial read outage — unacceptable. RF=3 is the Cassandra-standard minimum for production; RF=5 is used when write amplification cost is acceptable and stronger fault tolerance is needed.


**Cross-region replication** (`NetworkTopologyStrategy`) also addresses GDPR data residency: EU user events replicate only within `eu_west`, enforced at the application layer by restricting reads/writes to the local DC for EU-origin users.


TTL removes old events automatically; we do not need to run DELETE. For longer retention, a Kafka Connect sink exports events to Parquet in S3.


### Subsystem 2: AI Tutor Conversations — Cassandra or PostgreSQL


Each learner may have many conversations. Reads are "last N messages for this user" — a clustering-key range scan.


If volume stays at 100M turns/month, PostgreSQL handles it fine with a partitioned table. If it grows to 1B/month, move to Cassandra. Start in PostgreSQL (less operational weight) and migrate only if we hit a real limit. Chapter 22's advice: don't add engines speculatively.


### Subsystem 3: Cache — Redis


Redis serves:


- User session data (30-day TTL).
- "Hot" course/lesson metadata (1-hour TTL, invalidated on write via CDC).
- Rate limiters (per-user, per-IP).
- Pre-computed leaderboards for gamified courses (ZSET per course).


Redis cluster in each region. Data is derived — if Redis loses everything, we rebuild from PostgreSQL with a warm-up script. Redis is a cache, not a system of record.


---


## 23.7 Step 6: Search — When and What


Learners search the catalog ("find me a course on machine learning"). Instructors search submissions. Administrators search audit logs.


**Start with PostgreSQL full-text search.** For a 10k-course catalog, it is more than enough:


```
ALTER TABLE courses ADD COLUMN search_vector tsvector
    GENERATED ALWAYS AS (to_tsvector('english', title || ' ' || coalesce(description, ''))) STORED;

CREATE INDEX idx_courses_search ON courses USING gin (search_vector);
```


If the catalog grows to millions of courses, or search requirements become complex (typo tolerance, faceted filters, relevance scoring), migrate to **Elasticsearch**. Keep CDC from PostgreSQL to ES so the application never dual-writes.


---


## 23.8 Step 7: Analytics — The Warehouse


Administrators want real-time dashboards of course engagement, instructor activity, learner retention, and system health. Chapter 19's columnar engines are the right fit.


Two tiers:


1. **Real-time analytics**: ClickHouse. Fed by CDC from PostgreSQL (for OLTP data) and by Kafka Connect from Cassandra (for telemetry). Serves dashboards with &#x3C;5 second freshness.
2. **Deep analytics and long-term storage**: Snowflake. Nightly batch from ClickHouse + S3 Parquet archives. Used by the data team for ad-hoc analysis, ML feature engineering, and regulatory reports.


Why both? ClickHouse is fast and cheap at its volume but expensive at petabyte scale; Snowflake separates compute and storage, so decades of cold data are cheap. The two-tier pattern is common.


### Thread B Revisited


Back in Chapters 7, 10, 11, 12, and 19 we walked a single query — "top 10 products by revenue this week" — from 20 minutes on a row store to 100 ms on a columnar engine. The Learn­Quest analogue is "top 10 courses by new enrollments this week" or "learner cohort retention over 90 days." These run on ClickHouse, answered in 1-2 seconds against billions of events.


The OLTP store is not asked these questions. Ever. If an administrator opens a dashboard and we query PostgreSQL, we are doing something wrong. All dashboards go through the analytical tier.


---


## 23.9 Step 8: Recovery, Replication, and Disaster


Chapter 17's WAL and ARIES gave us durability on a single node. Chapter 18 extended it to distributed systems. For LearnQuest:


### Backup Strategy


- **Continuous archive** of PostgreSQL WAL to S3 (tools like pgBackRest or WAL-G). Point-in-time recovery to any second of the last 30 days.
- **Nightly base backup** of PostgreSQL for fast restores.
- **Cassandra snapshots** nightly, incremental diffs hourly. Cross-region replica provides real-time protection; snapshots protect against logical corruption ("someone ran the wrong DELETE").
- **ClickHouse / Snowflake** are derived, so they need not be backed up; they can be rebuilt from Kafka + S3.
- **S3 for submissions**: cross-region replication + versioning. Object storage is the cheapest and most durable tier in the system.


### Failure Scenarios


- **Primary PostgreSQL fails.** Synchronous replica promoted automatically. RTO &#x3C;1 minute; RPO zero (synchronous replication).
- **Region fails (AWS us-east-1 goes down).** Route traffic to EU or APAC region. EU learners see no disruption (per data residency, their data was there all along). US learners see degraded service until region recovers.
- **Logical data corruption.** Point-in-time restore a copy of PostgreSQL, inspect, merge back surgically. Hours of work; worth it for correctness.
- **CDC pipeline failure.** Downstream stores fall behind but self-heal when pipeline resumes (Kafka retains events for 7 days). Derived views show stale data in the meantime; application shows a banner.
- **Cassandra partition loss.** Other replicas serve reads; failed replica rebuilds from peers ("nodetool repair"). Availability maintained throughout.


---


## 23.10 Step 9: Security, Privacy, and Compliance


Not a database course concern, exactly, but every real database design must accommodate:


- **Encryption at rest** (disk-level, built into cloud managed databases).


- **Encryption in transit** (TLS everywhere, no exceptions).


- **Row-level security** in PostgreSQL for multi-tenant isolation (one institution cannot query another's data even if application code has a bug):


```
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY enrollments_tenant_isolation ON enrollments
    USING (institution_id = current_setting('app.current_institution_id')::UUID);
```
- **GDPR user deletion — the multi-engine problem.** When a user requests deletion, data must be removed from *every* engine that holds it. Naive sequential deletion is fragile: a failure at step 4 leaves PostgreSQL deleted but Cassandra still retaining the user's events. We use an **idempotent, checkpointed pipeline with compensating semantics** to make the process resumable and auditable.


**Design principles:**


1. **Idempotent steps.** Each step can be re-run safely. Deleting an already-deleted row is a no-op, not an error. Cassandra tombstones are already idempotent (re-writing a tombstone is cheap and harmless).
2. **Checkpoint per engine.** A `gdpr_deletions(user_id, engine, status, attempt_count, last_error, completed_at, sla_deadline)` table in PostgreSQL records progress. Restarting the job reads this table and skips completed engines.
3. **No compensating rollback on partial failure.** You cannot "un-delete" data you've already wiped — deletion is intrinsically one-way. Instead, failures **block forward progress** and alert a human; partial-deletion state is an operational problem but is GDPR-permissible as long as deletion completes within the 30-day window.
4. **Audit trail outlives the data.** The audit log retains `{user_id_hash, deletion_requested_at, each_engine_completed_at, final_status}` — enough to prove compliance, nothing about the user.
5. **SLA-aware retries.** The 30-day GDPR window is a legal deadline, not a suggestion. Each engine's retry policy sets an internal deadline well inside the window (e.g., 25 days) so there is a 5-day human-intervention margin. Retries use exponential backoff; when `attempt_count >= 5` *or* `now() > sla_deadline`, the job pages on-call and pauses that engine's step until human resolution. Under no circumstances does the pipeline retry silently past the legal deadline.


**The pipeline**:


```
Step 0: Insert gdpr_deletions rows (one per engine: postgres_pii, postgres_analytics_anon,
                                     cassandra_events, redis_cache, warehouse, s3_blobs).
Step 1: PostgreSQL — soft-delete (deleted_at = now()) immediately. Safe, reversible
        within the 30-day window if the user changes their mind.
Step 2-N: Daily scheduled job iterates over gdpr_deletions WHERE status='pending':
          a. For each engine, call the engine-specific idempotent delete routine.
          b. On success: status='completed', completed_at=now().
          c. On failure: increment attempt_count, log last_error.
             If attempt_count >= 5, status='failing', page on-call.
          d. After all engines reach 'completed': write audit record,
             hard-delete PII from PostgreSQL (the last step — after this,
             the user_id is no longer usable for lookup).
```


**Why this ordering?** PostgreSQL PII is the *last* thing deleted, not the first. Until every downstream engine confirms deletion, we need the `user_id` to locate the user's records in those engines. Hard-deleting PostgreSQL first would leave orphaned data in Cassandra we can no longer locate. The soft-delete in Step 1 protects privacy immediately (the user is effectively deleted from the application's point of view), while hard PII deletion at the end ensures all downstream wipes succeed.


> **Cascade scope: the user row is not the only PII.** GDPR's "right to erasure" applies to *all* personal data, not just the `users` row. The pipeline above lists engines (Cassandra, Redis, warehouse) but must also enumerate derived data *within* PostgreSQL itself that carries user PII:


>
> `submissions(user_id, ...)` — which quiz a user took and when. The row must be deleted or anonymized.
- `grades(grader_id, ...)` — who graded a submission. If the deleted user was a grader, `grader_id` references them.
- `enrollments(user_id, ...)` — which courses the user was enrolled in. The enrollment rows carry the user's learning history.
- `submission_answers(...)` — the user's actual answers (free text potentially containing PII).
- Any application-level tables not shown here (forum posts, profile comments, support tickets, A/B test assignments).


> The FK constraints (`REFERENCES users`) ensure referential integrity while the user row exists — but they do **not** automatically cascade deletion. When the user row is hard-deleted in the final step, Postgres will raise a foreign-key violation unless all child rows have been deleted first (or the FK is declared `ON DELETE CASCADE`/`ON DELETE SET NULL`). The pipeline must enumerate every FK child table, decide whether to hard-delete or anonymize each row, and execute in dependency order: delete `submission_answers` before `submissions`, delete `grades` before wiping `graders`, etc.


> **Anonymization vs. deletion.** Some derived rows may need to be *anonymized* rather than deleted. An entry in `grades` that records a grade given *by* the deleted user (as grader) is not itself PII for the deleted user — it belongs to the student being graded. Setting `grader_id = NULL` (where the FK allows it) anonymizes the row without losing the grade. The appropriate choice must be made case-by-case based on whether the row's PII is *about* the requesting user or merely *related* to them.


**Failure modes covered**: Cassandra replica offline (the tombstone replicates later via hinted handoff); Redis cluster failure (retry); warehouse unreachable (retry; audit record deferred until it succeeds). Failure *not* covered: an engine permanently lost without backup — this is a bigger operational incident than GDPR alone and must be escalated.


**FERPA**: grades and enrollment records are educational records under US law; access must be authenticated, audited, and role-scoped. Row-level security plus an application audit layer handle this.


**Data residency**: EU users' OLTP data lives in an EU-region PostgreSQL that is *not* replicated to US regions. Global administrators querying cross-region use a cross-region query layer that respects residency constraints.


---


## 23.11 The Full Architecture Diagram


Putting it all together:


```
[ App servers (N per region) ]
                                |
                                v
             +-------------------------------------+
             |       [ PgBouncer connection pool ] |
             +-------------------------------------+
                                |
          +---------------------+---------------------+
          v                                           v
[ PostgreSQL primary ]                          [ Read replicas ]
    (OLTP core)                                 (dashboard reads)
          |                                           |
          |  WAL                                      |
          v                                           |
    [ Debezium CDC ]                                  |
          |                                           |
          v                                           |
       [ Kafka ]-----+------+------+--------+         |
          |          |      |      |        |         |
          v          v      v      v        v         |
  [ ClickHouse ] [ ES ] [ Snow- ] [ Redis ] [ Cassandra maintenance? ]
     (analytics) (srch) ( flake)  (invalidation)       (also feeds
                                                        Kafka via
                                                        CDC bridge)

  Telemetry write path:
  [ App ] --> [ Cassandra cluster ] (per region) --> [ Kafka ] --> [ ClickHouse + S3 Parquet ]

  Submissions storage:
  [ App ] --> [ S3 ] (metadata in PostgreSQL)

  Redis cluster in each region (session, cache, rate limiter)

  AI tutor: reads from Cassandra/PostgreSQL per turn, writes conversation turns to a partitioned PG table.
```


Let us count engines: **PostgreSQL** (primary OLTP), **Cassandra** (telemetry + tutor at scale), **Redis** (cache + session), **Kafka** (CDC bus + event backbone), **ClickHouse** (real-time analytics), **Snowflake** (long-term warehouse), **Elasticsearch** (search, optional), **S3** (blob storage). Eight engines if you count them all.


Is that too many? At 10M users with 50k concurrent and the workload shapes described, no — each engine is solving a distinct problem. At 10k users we would have none of this: one PostgreSQL and Redis. The architecture must match the scale.


---


## 23.12 Tradeoffs Index: What Every Choice Cost


A habit worth building: when you finish a design, walk through the tradeoffs accepted. What did you give up for each choice?


- **UUIDs over sequential IDs** → lost a bit of B+ tree locality; gained cross-region portability.
- **Soft delete over hard delete** → more disk usage, more query complexity (`WHERE deleted_at IS NULL` everywhere); gained FK integrity and a 30-day privacy window. Note: soft delete alone is not GDPR-compliant — the hard-delete pipeline (§23.10) is what closes the loop.
- **CDC over dual writes** → added Kafka as critical infrastructure; gained single source of truth and replayability.
- **Read replicas with session-pinning** → complexified the read path; gained 3× read capacity.
- **Cassandra for telemetry** → introduced LSM operational complexity, eventually consistent; gained ~100× write throughput without hurting OLTP.
- **ClickHouse for real-time analytics** → another engine; gained &#x3C;5s dashboard freshness.
- **Snowflake for deep analytics** → cost; gained ad-hoc flexibility and petabyte capacity.
- **Row-level security** → slight query overhead; gained defense-in-depth for multi-tenancy.
- **Synchronous replication** → slightly higher write latency; gained RPO zero.


No line item is "free." If we ever say "this is all upside, no cost," we have not thought hard enough.


### Misconception


> ### Common Misconception
>
>
> **"A good architecture is one where nothing ever goes wrong."** No. A good architecture is one where the things that do go wrong fail gracefully, are detected quickly, and can be recovered from. Every system accumulates incidents; the design's quality is measured by what they look like when they happen. Plan for partial failure.


---


## 23.13 What We Did Not Cover (and Why)


To keep this chapter focused, several real concerns got pushed aside. If you were doing this exercise for real, you would need to address them too:


- **Schema migrations.** ALTER TABLE in production on a billion-row table is a significant operational risk — one every database engineer encounters.


**Why ALTER TABLE ADD COLUMN is dangerous.** In PostgreSQL versions before 11, `ALTER TABLE ADD COLUMN col TYPE DEFAULT expr` triggered a full table rewrite: every row was rewritten to include the new column's default value. On a 1-billion-row table this could take hours, holding an `ACCESS EXCLUSIVE` lock the entire time — blocking all reads and writes.


**PostgreSQL 11+ instant ADD COLUMN.** Since PostgreSQL 11, `ALTER TABLE ADD COLUMN col TYPE DEFAULT constant` where the default is an immutable constant (a literal integer, text, or timestamp value — not a function call) is instantaneous: the default value is stored in the catalog, not written to each row. Existing rows see the default value without a physical rewrite. This is the most important migration improvement in recent PostgreSQL history. Any default that involves a function call — `now()` (which is `STABLE`, not `IMMUTABLE`), `gen_random_uuid()`, `random()` — does not qualify for the fast path and still triggers a full table rewrite.


**The copy-swap pattern (for rewrites that cannot be avoided).** Create a new table with the desired schema; backfill data in batches while the original remains live; use a trigger to replicate writes to the new table during backfill; once caught up, acquire a brief lock, replay the delta, rename the tables. This achieves near-zero downtime at the cost of significant complexity and temporary storage.


**Tooling.**


**`pg_repack`**: a PostgreSQL extension that automates the copy-swap pattern for table rewrites and index rebuilds. Works for most non-DDL rewrites. Requires superuser or `repack` role.
- **`pt-online-schema-change` (pt-osc)**: Percona's trigger-based tool designed for MySQL. Not natively compatible with PostgreSQL — listed here because it frequently appears in migration discussions, but PostgreSQL teams should use `pg_repack` instead.
- **`gh-ost`**: GitHub's binlog-based tool for MySQL — not applicable to PostgreSQL. Listed here because it appears frequently in migration literature; PostgreSQL teams should use `pg_repack`.


**Safe migration checklist:** (1) test on a production-size snapshot and measure lock duration; (2) use `lock_timeout` and retry rather than holding indefinitely; (3) apply `statement_timeout` to the ALTER; (4) schedule during low-traffic windows even for "instant" operations; (5) always have a rollback plan.


**Testing.** Unit tests for application logic; integration tests against a real PostgreSQL; load tests; chaos testing.


**Observability.** Metrics (Prometheus), logs (Loki / Elastic), traces (OpenTelemetry). Dashboards for every engine.


**Cost management.** Cloud databases get expensive; continuous cost monitoring matters more than you think.


**Onboarding and documentation.** New engineers need to understand the data model; a diagram in a README is not enough.


**Capacity planning.** Grow storage and compute ahead of demand; the worst outages happen when you hit a limit you did not see coming.


**API design on top of all this.** The database schema is not the API; an application layer shapes queries and enforces authorization.


Each of these could fill a book. The database design is the foundation; everything else is built on top.


---


## 23.14 Reviewing Your Own Design: A Checklist


When you have produced a data architecture, run it through this checklist:


1. **Schema integrity.** Are all business invariants enforced by constraints, not just application code? Foreign keys? CHECK constraints? UNIQUE constraints? If a bug corrupts the application, does the database stop it?
2. **Isolation correctness.** For each transaction, does the chosen isolation level actually prevent the anomalies that matter? Have you considered write skew specifically?
3. **Index usage.** Does every frequent query have a supporting index? Does every rarely-used table lack its unused indexes? Run `EXPLAIN` on every important query.
4. **Growth plan.** If load doubles, what breaks first? If it grows 10×? 100×? Have you specified what you would do at each inflection?
5. **Backup and recovery.** Describe, step by step, what happens when the primary database dies at 3 AM. RTO? RPO? Who is paged?
6. **CDC and derived views.** How do downstream views recover when CDC is down for hours? Can you rebuild any derived store from scratch?
7. **Consistency across engines.** For each pair of engines, what is the consistency guarantee between them? Is it enough for the user experience you are promising?
8. **Security and compliance.** Row-level security? Audit logging? User deletion procedure? Encryption? Data residency?
9. **Cost.** For each engine, what does it cost at current scale, at 10× scale, at 100× scale?
10. **Operational load.** Do you have staff (or managed services) for every engine? What is the on-call rotation?


A design that passes this checklist is not guaranteed to succeed. But a design that fails it is guaranteed to cause pain, and the pain will be worse the later you notice.


---


## 23.15 Exercises


### Concept Check


1. List the three workload clusters this chapter identified in LearnQuest and name the engine(s) chosen for each.


2. Why is a partial index (e.g., `WHERE status = 'submitted'`) often dramatically smaller than a full index? Under what access patterns does this matter?


3. Explain read-your-own-writes in the context of read replicas. Why is it a concern, and how does session-pinning solve it?


4. What is a CDC pipeline, and which database property makes CDC possible in PostgreSQL?


5. Why does this architecture use both ClickHouse and Snowflake for analytics, instead of one or the other?


6. Give two specific reasons why Cassandra is chosen for progress events and not PostgreSQL.


### Application Problems


1. Extend the schema to support **peer review**: a learner reviews another learner's submission and gives feedback. What tables, columns, and indexes would you add? What constraints would you enforce?


2. A new feature requires that a learner can "fork" a course — create a personal copy and modify lessons. Propose a schema change. Think about storage cost (do we copy rows or use a parent-child relationship?) and about how queries for "all lessons a learner has access to" would be expressed.


3. Consider the quiz submission transaction (Section 23.4, Path 1). Rewrite the transaction so that a learner cannot submit two concurrent attempts at the same quiz. Use a database-level mechanism, not application-level.


Hint
Database-level means the constraint survives any application bug. Which of these tools would enforce "at most one in-progress attempt per `(user_id, quiz_id)`": a UNIQUE constraint over a partial condition, an advisory lock, `SELECT ... FOR UPDATE`, or a serializable transaction? Which is the simplest that still works under concurrent inserts?


1. An instructor wants to grade submissions in bulk: "mark all ungraded submissions for quiz X as correct." Write the SQL. What isolation level would you use? What happens if a learner submits a new attempt during the bulk operation?


Hint
Start with the UPDATE that sets the score for `WHERE quiz_id = X AND status = 'submitted'`. Then ask whether a new submission landing mid-statement should be graded as part of this batch or excluded. The answer determines your isolation level — which level lets the bulk write see only the snapshot from its start, and which would risk a phantom?


1. Design the GDPR deletion pipeline in more detail. List every engine that holds data for a user, what gets deleted from each, and how you coordinate the deletion across them (what happens if one step fails?).


Hint
Walk through each engine in the architecture (OLTP, telemetry, cache, warehouse, search, audit, blob storage) and write down what "delete user X" means there — full row, tombstone, anonymize, or retain-with-audit-reference. What ordering ensures you can still locate data after early steps succeed? What record-keeping makes the whole pipeline idempotent and resumable if step 4 of 7 crashes?


1. The cache invalidation strategy in this chapter uses CDC: when PostgreSQL updates a row, a Kafka event triggers Redis to invalidate the cache. Describe two failure modes of this approach and how you would detect them.


2. The analytics tier uses ClickHouse fed by CDC. An administrator notices a dashboard number looks wrong (revenue from yesterday shows 10k USD lower than the OLTP source). Walk through your debugging approach. Where could the discrepancy come from?


Hint
Trace the data flow in reverse: dashboard query → ClickHouse table → Kafka consumer → Kafka topic → Debezium → PostgreSQL WAL. At each stage, what could drop, double, or reorder rows? Think about lag (is yesterday's revenue still being written?), filter bugs (timezone, status flags), and schema drift (a new `refund` column the consumer ignored).


1. The architecture uses synchronous replication for the local PostgreSQL replica and asynchronous for geographically distant replicas. Explain why this hybrid is appropriate. What happens if we made all replication synchronous? All asynchronous?


### Think Deeper


1. The chapter argues for starting with PostgreSQL and adding engines only when needed. Imagine you are hired to review LearnQuest's year-1 architecture (one PostgreSQL, one Redis), and the team asks "should we add Cassandra now, since we are going to need it eventually?" What would you tell them? When is the right time to introduce a new engine?


2. The AI tutor makes ~10 DB lookups per conversation turn at 40 turns/second average — 400 lookups/second sustained. Each lookup fetches a small slice of the learner's recent history. Where should this data live? Critique three options: (a) read from PostgreSQL directly, (b) read from a dedicated Cassandra table, (c) read from a per-learner Redis cache warmed from CDC.


Hint
Evaluate each option on three dimensions separately before combining:


**p99 latency** (the tail, not the average): PostgreSQL under sustained 400 RPS on primary adds index load and can spike at p99 when autovacuum or checkpoint fires. Cassandra at `R=ONE` hits the nearest replica with ~1–2 ms local latency but p99 can spike during compaction. Redis is typically the best here: &#x3C;1 ms p99, since the data is fully in-memory.


**Throughput ceiling**: PostgreSQL's connection pool (e.g., PgBouncer) is the constraint — 400 RPS of small reads is well within a well-tuned primary, but adds ~5–10% to the primary's total load. Cassandra's per-partition design scales horizontally; 400 RPS spread across 10M learners is trivially distributed. Redis's single-threaded event loop handles >100K ops/sec on a single node; 400 RPS is not a concern.


**Consistency window**: (a) always-current (reads from primary); (b) eventually consistent by at most the CDC lag (seconds to minutes); (c) stale by whatever CDC lag + cache TTL. For a tutoring session where "the learner's recent history" must include the last few exchanges, even seconds of staleness could cause the AI to re-ask questions the learner just answered. For history beyond the last ~30s, staleness is acceptable.


The question's real challenge: what does "blast radius" mean for each option — if the engine fails, what breaks, and how many users are affected simultaneously?


1. Revisit Chapter 18's CAP / PACELC framework. For each engine in this architecture, place it on the CAP triangle or the PACELC matrix. Does the overall system have strong consistency? Where does it?


2. The design uses "eventually consistent" derived views (search, analytics). A product manager asks for "real-time" dashboards — meaning &#x3C;1 second freshness. What changes in the architecture? What new risks appear? (Hint: think about how fast CDC can propagate, and what happens under load.)


3. The design uses row-level security for multi-tenancy. An alternative is per-tenant databases (each institution has its own PostgreSQL instance). What are the tradeoffs? At what scale does each approach break down?


4. Revise the architecture to support **offline-first learning**: learners can study on a phone in airplane mode for days, then sync when they reconnect. What engines change? What conflict-resolution strategy would you use? Would you consider CRDTs (Chapter 18)? Why or why not?


Hint
List the operations a phone does offline: progress events, quiz answers, notes, bookmarks. Which are append-only (merge-friendly) and which update shared state (conflict-prone)? For each, ask whether a CRDT semantics fits the data shape — and where last-writer-wins, per-user partitioning, or server-authoritative reconciliation would be simpler than a CRDT.


---


## Chapter Summary


This chapter brought every idea in the book to bear on a single system. The sequence mirrors the sequence of real design work: identify entities and access patterns; design the core relational schema with appropriate indexes and constraints; choose isolation levels transaction by transaction; scale the single database as far as it will go with replicas, partitioning, and pooling; introduce specialized engines (Cassandra, Redis, ClickHouse, Snowflake, Elasticsearch, S3) only where the workload truly demands them; glue them together with CDC so the OLTP store stays the single source of truth; plan for failure, privacy, and compliance before they become crises.


The discipline every chapter in this book argued for — **name the tradeoff** — is the only way to survive a design like this. Every choice has a cost. You are paying write latency for synchronous replication, operational complexity for Cassandra, consistency lag for CDC-fed views, storage for soft deletes. Good architecture is not an absence of costs; it is a set of costs chosen deliberately because the benefits outweigh them, and documented so that the next engineer (possibly you, three years from now) can reopen the decision as conditions change.


There is no universal "right" architecture for LearnQuest, and there is none for your system either. The goal of this book — and the goal of this capstone — is to give you the vocabulary, the frameworks, and the intuitions that let you reason through the design rather than guess at it. Database systems are a study in tradeoffs. Every ACID promise has a cost; every NoSQL flexibility has a cost; every index speeds reads and slows writes; every cache is a new source of drift. The engines change every five years; the tradeoffs do not. Learn the tradeoffs, and the engines become tools, not mysteries.


**Thread A's registration system is behind us. Thread B's slow query is behind us. Thread C's two-users-one-account mystery is behind us.** In their place you have something more valuable than any of them: the ability to draw the right system on a whiteboard, critique your own design, and know which tradeoffs you have accepted and why.


That is what a database engineer does.


### Think Deeper


1. The chapter argues for starting with PostgreSQL and adding engines only when needed. Imagine you are hired to review LearnQuest's year-1 architecture (one PostgreSQL, one Redis), and the team asks "should we add Cassandra now, since we are going to need it eventually?" What would you tell them? When is the right time to introduce a new engine?


2. The AI tutor makes ~10 DB lookups per conversation turn at 40 turns/second average — 400 lookups/second sustained. Each lookup fetches a small slice of the learner's recent history. Where should this data live? Critique three options: (a) read from PostgreSQL directly, (b) read from a dedicated Cassandra table, (c) read from a per-learner Redis cache warmed from CDC.


Hint
Evaluate each option on three dimensions separately before combining:


**p99 latency** (the tail, not the average): PostgreSQL under sustained 400 RPS on primary adds index load and can spike at p99 when autovacuum or checkpoint fires. Cassandra at `R=ONE` hits the nearest replica with ~1–2 ms local latency but p99 can spike during compaction. Redis is typically the best here: &#x3C;1 ms p99, since the data is fully in-memory.


**Throughput ceiling**: PostgreSQL's connection pool (e.g., PgBouncer) is the constraint — 400 RPS of small reads is well within a well-tuned primary, but adds ~5–10% to the primary's total load. Cassandra's per-partition design scales horizontally; 400 RPS spread across 10M learners is trivially distributed. Redis's single-threaded event loop handles >100K ops/sec on a single node; 400 RPS is not a concern.


**Consistency window**: (a) always-current (reads from primary); (b) eventually consistent by at most the CDC lag (seconds to minutes); (c) stale by whatever CDC lag + cache TTL. For a tutoring session where "the learner's recent history" must include the last few exchanges, even seconds of staleness could cause the AI to re-ask questions the learner just answered. For history beyond the last ~30s, staleness is acceptable.


The question's real challenge: what does "blast radius" mean for each option — if the engine fails, what breaks, and how many users are affected simultaneously?


1. Revisit Chapter 18's CAP / PACELC framework. For each engine in this architecture, place it on the CAP triangle or the PACELC matrix. Does the overall system have strong consistency? Where does it?


2. The design uses "eventually consistent" derived views (search, analytics). A product manager asks for "real-time" dashboards — meaning &#x3C;1 second freshness. What changes in the architecture? What new risks appear? (Hint: think about how fast CDC can propagate, and what happens under load.)


3. The design uses row-level security for multi-tenancy. An alternative is per-tenant databases (each institution has its own PostgreSQL instance). What are the tradeoffs? At what scale does each approach break down?


4. Revise the architecture to support **offline-first learning**: learners can study on a phone in airplane mode for days, then sync when they reconnect. What engines change? What conflict-resolution strategy would you use? Would you consider CRDTs (Chapter 18)? Why or why not?


Hint
List the operations a phone does offline: progress events, quiz answers, notes, bookmarks. Which are append-only (merge-friendly) and which update shared state (conflict-prone)? For each, ask whether a CRDT semantics fits the data shape — and where last-writer-wins, per-user partitioning, or server-authoritative reconciliation would be simpler than a CRDT.


---


## Chapter Summary


This chapter brought every idea in the book to bear on a single system. The sequence mirrors the sequence of real design work: identify entities and access patterns; design the core relational schema with appropriate indexes and constraints; choose isolation levels transaction by transaction; scale the single database as far as it will go with replicas, partitioning, and pooling; introduce specialized engines (Cassandra, Redis, ClickHouse, Snowflake, Elasticsearch, S3) only where the workload truly demands them; glue them together with CDC so the OLTP store stays the single source of truth; plan for failure, privacy, and compliance before they become crises.


The discipline every chapter in this book argued for — **name the tradeoff** — is the only way to survive a design like this. Every choice has a cost. You are paying write latency for synchronous replication, operational complexity for Cassandra, consistency lag for CDC-fed views, storage for soft deletes. Good architecture is not an absence of costs; it is a set of costs chosen deliberately because the benefits outweigh them, and documented so that the next engineer (possibly you, three years from now) can reopen the decision as conditions change.


There is no universal "right" architecture for LearnQuest, and there is none for your system either. The goal of this book — and the goal of this capstone — is to give you the vocabulary, the frameworks, and the intuitions that let you reason through the design rather than guess at it. Database systems are a study in tradeoffs. Every ACID promise has a cost; every NoSQL flexibility has a cost; every index speeds reads and slows writes; every cache is a new source of drift. The engines change every five years; the tradeoffs do not. Learn the tradeoffs, and the engines become tools, not mysteries.


**Thread A's registration system is behind us. Thread B's slow query is behind us. Thread C's two-users-one-account mystery is behind us.** In their place you have something more valuable than any of them: the ability to draw the right system on a whiteboard, critique your own design, and know which tradeoffs you have accepted and why.


That is what a database engineer does.


---


*This book is AI-generated and published on [Socratopia](https://socratopia.app) for personal learning only. © SocraLab LLC in the selection, arrangement, and compilation. The content is provided "as is" without warranty of accuracy, completeness, or originality, and SocraLab LLC disclaims all liability for errors or third-party intellectual property claims. Redistribution or commercial use requires written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousChoosing the Right Database — Polyglot Persistence•*The last line of the chapter is worth keeping: good architecture isn't an absence of costs, it's a set of costs chosen deliberately. Want to run a design you've worked on through this checklist together?

Download FreeSocratopia · No reading required · No language barrier

---