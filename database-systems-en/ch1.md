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