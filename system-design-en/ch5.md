# Chapter 5: Relational Databases — Structure, Queries, and ACID


We left SocialSnap v0 as a single Python function on a laptop. The function returned blog posts, and the data lived... somewhere. Maybe a Python dictionary. Maybe a JSON file. Whatever worked for three users.


Now we need to give SocialSnap a proper home for its data. And there is one choice that has dominated software engineering for fifty years: the relational database.


Why fifty years? Because the relational model solved a real problem — it gave data a structure that could be queried in flexible ways without changing the code every time the question changed. Before relational databases, data was stored in ways that tightly coupled the application to the storage format. If you stored your data as a tree (hierarchical model), every query traversed the tree. Changing the question meant changing the traversal code. The relational model broke this coupling. You define the data once, and SQL lets you ask any question.


But the relational model is not magic. It makes specific tradeoffs that make it excellent for some workloads and unsuitable for others. Understanding those tradeoffs is the goal of this chapter.


Let's give SocialSnap its first database.


## 5.1 The Relational Model — Data as Tables


What makes the relational model so durable after decades of alternatives — document stores, graph databases, key-value stores — have each promised to replace it?


Imagine you are designing the storage for SocialSnap. You need to store users, their posts, and the relationships between them. How do you organize this?


The relational model's answer: **tables**. Each table represents a type of entity. Each row represents one instance of that entity. Each column represents one attribute.


For SocialSnap, a first attempt:


**Table: users**


| id | username | email | password_hash | created_at |
|---|---|---|---|---|
| 1 | alice | [alice@example.com](mailto:alice@example.com) | `$2b$12$...` | 2024-01-15 |
| 2 | bob | [bob@example.com](mailto:bob@example.com) | `$2b$12$...` | 2024-01-20 |
| 3 | carol | [carol@example.com](mailto:carol@example.com) | `$2b$12$...` | 2024-02-01 |


**Table: posts**


| id | user_id | content | created_at |
|---|---|---|---|
| 101 | 1 | "Just launched SocialSnap!" | 2024-01-15 |
| 102 | 2 | "Hello world from Bob" | 2024-01-21 |
| 103 | 1 | "Second post!" | 2024-01-22 |


Notice the `user_id` column in the posts table. Post 101 has `user_id = 1`, which refers to Alice in the users table. This is a **foreign key** — a column in one table that references the primary key of another table. Foreign keys are how the relational model expresses relationships.


### Definition: Relational Model


The **relational model** organizes data into **relations** (tables), where:


- Each table has a **schema** (a defined set of columns with types)
- Each row satisfies the schema
- Relationships between tables are expressed via **foreign keys** (columns in one table referencing primary keys in another)
- Data is queried using **SQL** (Structured Query Language), which can combine, filter, and aggregate data from multiple tables


In plain language: data is stored in tables, tables relate to each other through shared IDs, and you ask questions about that data using SQL.


### The Power of Joins


What makes the relational model powerful is that you can answer complex questions by **joining** tables — combining their rows based on matching key values.


"Show me all posts by Alice, along with Alice's username:"


```
SELECT users.username, posts.content, posts.created_at
FROM posts
JOIN users ON posts.user_id = users.id
WHERE users.username = 'alice'
ORDER BY posts.created_at DESC;
```


This query:


1. Takes all rows from `posts`
2. Joins each post to the matching row in `users` (where `user_id` matches `id`)
3. Filters to only Alice's posts
4. Returns the username, content, and creation time


You did not write a loop. You did not traverse a tree. You stated what you wanted, and the database figured out how to retrieve it. This is the magic of relational databases — **declarative queries** over **flexible schemas**.


Before we understand why this is fast (indexes) and why it eventually breaks down (scale), let's look at how SQL executes.


## 5.2 Under the Hood — How SQL Queries Execute


What actually happens between the moment you send a SQL query and the moment a result comes back — and why does that difference of milliseconds vary by a factor of a million depending on how the query is written?


When you run a SQL query, the database does not simply read every row and filter. It uses a **query optimizer** — a piece of software that finds the most efficient execution plan for your query. Understanding the basics of query execution explains why some queries are fast and others are catastrophically slow.


### The Naive Approach: Full Table Scan


Suppose you run:


```
SELECT * FROM posts WHERE user_id = 1;
```


Without any special structures, the database reads every row in the `posts` table and checks if `user_id = 1`. For a table with 1 million rows, that's 1 million comparisons. For 100 million rows, 100 million comparisons.


This is a **full table scan**. It is correct but slow. If posts are stored on disk (each read costs ~10ms seek), and pages hold 1,000 rows each, a full table scan of 100 million rows requires 100,000 page reads × 10ms = 1,000 seconds.


That is obviously unusable for a web application. The fix: indexes.


### B-Tree Indexes — The Engine of Fast Queries


An index is a separate data structure that the database maintains alongside the table, designed to speed up specific queries.


The most common index structure is a **B-tree** (balanced tree). A B-tree stores index key values in sorted order, with each tree node pointing to ranges of rows. Finding a key in a B-tree of 100 million rows takes approximately log₂(100,000,000) ≈ 27 comparisons — instead of 100,000,000.


Think of a B-tree index like a book's index. Instead of reading the whole book to find mentions of "sharding," you look up "sharding" in the index (O(log n) lookup) and get the page numbers directly.


When you add an index on `posts.user_id`:


```
CREATE INDEX idx_posts_user_id ON posts(user_id);
```


The database creates a B-tree where each leaf node contains a `user_id` value and a pointer to the corresponding rows. The query `WHERE user_id = 1` now takes O(log n) time instead of O(n).


**What indexes cost:** B-trees occupy additional disk space (typically 10–30% of the table size per index). More importantly, every write to the table must also update all relevant indexes. A table with 10 indexes is 10× slower to write to than a table with no indexes. This is the index tradeoff: faster reads at the cost of slower writes and more storage.


### Choosing What to Index


The decision of what to index is one of the most impactful performance decisions in relational database design:


- **Index columns used in WHERE clauses** that appear frequently in queries
- **Index foreign key columns** (like `user_id`) to make joins fast
- **Index columns used in ORDER BY** if you frequently sort large result sets
- **Do not over-index**: Every index slows down writes. A table with 20 indexes on rarely-used columns has slow writes and marginal benefit


For SocialSnap's `posts` table, good candidates for indexes:


- `user_id` (to find posts by a user)
- `created_at` (to find recent posts)
- The combination `(user_id, created_at)` (to find a user's recent posts efficiently with one index)


A composite index on `(user_id, created_at)` can serve the query "give me Alice's 10 most recent posts" without touching the rest of the table.


## 5.3 Transactions and ACID


Databases store critical data. Users' account balances. Orders. Medical records. Critical data has a requirement beyond "find it quickly": it must be **correct**, even when multiple things happen simultaneously, even when the system crashes mid-operation.


This is what transactions are for.


### Definition: Transaction


A **transaction** is a sequence of database operations that are treated as a single unit — they either all succeed or all fail. A transaction can include multiple reads and writes, and the database guarantees they complete as an atomic whole.


In plain language: a transaction is a guarantee that a multi-step operation either finishes completely or leaves no trace. There is no "half-done" state that other users can observe.


Consider SocialSnap's "follow user" operation. When Alice follows Bob, we need to:


1. Insert a row into the `follows` table: `(follower_id=1, followed_id=2)`
2. Increment Bob's `follower_count` by 1
3. Increment Alice's `following_count` by 1


If step 2 succeeds and step 3 crashes, Alice's counts are wrong. If step 1 succeeds and step 2 crashes, Alice is listed as following Bob but Bob's count is wrong.


A transaction wraps all three steps. If any step fails, all steps are rolled back as if none had happened.


### The ACID Properties


Transactions in relational databases guarantee four properties, collectively called **ACID**:


### Definition: ACID


In plain language: ACID is the set of four guarantees that make a database safe for critical data — every operation is all-or-nothing, every operation preserves defined rules, concurrent operations don't corrupt each other, and completed operations survive crashes. The full definitions of each property follow.


**Atomicity:** A transaction either fully completes or has no effect. There is no partial state visible to other transactions. If a transaction inserts 100 rows and crashes after inserting 50, the database rolls back all 50.


**Consistency:** A transaction moves the database from one valid state to another. "Valid" is defined by constraints (foreign keys, unique constraints, check constraints). A transaction that would violate a constraint is rejected entirely.


**Isolation:** Concurrent transactions appear to execute serially. Transaction A does not see Transaction B's intermediate state. This prevents phenomena like dirty reads (reading uncommitted data), non-repeatable reads (a row changes between two reads within the same transaction), and phantom reads (new rows appear between two identical range queries).


**Durability:** Once a transaction commits, it persists — even if the system crashes immediately afterward. This is achieved through write-ahead logging: the database records the transaction's intent to a log file on disk before applying it, so it can replay or roll back incomplete transactions on restart.


In plain language:


- Atomic: all or nothing
- Consistent: no invalid states
- Isolated: transactions don't interfere with each other
- Durable: committed data survives crashes


### Isolation Levels — The ACID Dial


Full isolation (as if transactions run one at a time) is very expensive — it requires locking rows while they're being processed. Most databases offer **isolation levels** that trade correctness for performance:


| Level | Dirty Read | Non-Repeatable Read | Phantom Read | Use Case |
|---|---|---|---|---|
| Read Uncommitted | Possible | Possible | Possible | Rarely useful |
| Read Committed | Prevented | Possible | Possible | Most web applications (PostgreSQL default) |
| Repeatable Read | Prevented | Prevented | Possible | Financial reads within a transaction |
| Serializable | Prevented | Prevented | Prevented | Highest correctness requirement |


Most web applications use **Read Committed** — it prevents reading another transaction's uncommitted changes, while allowing good concurrency. Use Serializable only when correctness requires it, because it dramatically reduces throughput.


### Common Misconception


Many developers think "I'm using a relational database, so my data is always consistent." This is wrong for two reasons:


1. **ACID consistency ≠ CAP consistency.** ACID consistency means no constraint violations within one database. CAP consistency means all distributed replicas agree. A replicated relational database can be ACID-consistent on each replica but not linearizable across replicas.


2. **Isolation levels matter.** If you're running at Read Committed isolation (the common default), you can still experience non-repeatable reads — a value you read at the start of a request might have changed by the end. Whether this matters depends on your application logic.


## 5.4 SocialSnap v1 — Adding a Relational Database


Let's apply all of this to give SocialSnap its first real database. The architecture upgrades from:


```
[ Browser ] ──HTTP──> [ Flask App + in-memory dict ] (one machine)
```


To:


```
[ Browser ] ──HTTP──> [ Flask App ] ──SQL──> [ PostgreSQL ] (one machine)
```


This is still one machine, but now data persists across restarts and can be queried flexibly.


**SocialSnap v1 schema:**


```
CREATE TABLE users (
    id          SERIAL PRIMARY KEY,
    username    VARCHAR(50) UNIQUE NOT NULL,
    email       VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    follower_count INTEGER DEFAULT 0,
    following_count INTEGER DEFAULT 0,
    created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
    content     TEXT NOT NULL,
    like_count  INTEGER DEFAULT 0,
    created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE follows (
    follower_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    followed_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (follower_id, followed_id)
);

CREATE TABLE likes (
    user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
    post_id     INTEGER REFERENCES posts(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (user_id, post_id)
);

-- Indexes for common queries
CREATE INDEX idx_posts_user_id ON posts(user_id);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX idx_follows_followed_id ON follows(followed_id);
```


**Why this schema is designed this way:**


The `follower_count` and `following_count` on the `users` table are **denormalized counters** — the count could always be derived by `SELECT COUNT(*) FROM follows WHERE followed_id = user_id`, but that query gets expensive at scale. We store the count directly and update it with each follow/unfollow operation (within a transaction). This is a preview of a key pattern in system design: pre-computing expensive aggregations.


The `PRIMARY KEY (follower_id, followed_id)` on the `follows` table serves two purposes: it creates a unique constraint (you can't follow someone twice) and creates a composite index that makes "does Alice follow Bob?" a fast lookup.


**The home feed query** — "show Alice the 20 most recent posts from people she follows":


```
SELECT posts.id, posts.content, posts.created_at, users.username
FROM posts
JOIN follows ON posts.user_id = follows.followed_id
JOIN users ON posts.user_id = users.id
WHERE follows.follower_id = 1  -- Alice's user_id
ORDER BY posts.created_at DESC
LIMIT 20;
```


This query joins three tables. With proper indexes on `follows.follower_id` and `posts.created_at`, this is fast when Alice follows a reasonable number of people (hundreds). It becomes a problem when Alice follows 10,000 people and her feed is spread across millions of posts — the join becomes a large sort operation. We will address this in the feed case study (Chapter 22).


## 5.5 The Limits of a Single Relational Database


SocialSnap v1 with one PostgreSQL instance can handle a surprising amount of traffic. A well-tuned PostgreSQL instance with adequate hardware can manage:


- Thousands of simple reads per second (with indexes)
- Hundreds of writes per second
- Tens of gigabytes of data without performance degradation


But as we estimated in Chapter 3, SocialSnap at 1 million users generates about 35 like actions per second at the database layer, and growing. The approaching limits are:


**Write bottleneck:** All writes go to one machine. There is a physical limit to how fast one disk and one CPU can process writes. Typical single-server PostgreSQL write limits: 1,000–5,000 transactions per second, depending on hardware and transaction complexity.


**Storage limit:** A single machine has finite disk space. As posts, media references, and like records accumulate, you will eventually exhaust a single machine's storage.


**Availability:** One machine is a single point of failure. If it crashes, SocialSnap is down. We need replication — but replication introduces consistency tradeoffs (Chapter 4).


**Geographic latency:** If your database server is in Virginia and a user is in Tokyo, every database query crosses the Pacific. Database queries that take 1ms locally take 150ms+ over a transcontinental link.


These limits drive the next chapters of SocialSnap's evolution. But for now, at the scale of a few hundred thousand users, a single PostgreSQL instance with read replicas (Chapter 12) is a robust foundation.


## 5.6 The Tradeoff Matrix Update


| Design Choice | Latency | Throughput | Consistency | Availability | Durability | Complexity |
|---|---|---|---|---|---|---|
| **Relational DB (single node)** | ↓ Moderate (indexes help) | ↓ Limited (single machine) | ↑↑ ACID guarantees | ↓ Single point of failure | ↑↑ WAL + ACID durability | ↓ Well-understood, mature tooling |
| **Adding B-tree indexes** | ↓ Dramatically reduces reads | ↔ Slight write reduction | ↔ No effect | ↔ | ↔ | ↑ Must be chosen carefully |


## 5.7 Exercises


### Concept Check


**Q1.** What is the difference between a primary key and a foreign key? Why does the relational model require both?


**Answer:** A **primary key** uniquely identifies each row within a table. No two rows in the table can have the same primary key value, and no row can have a null primary key. In SocialSnap's `users` table, `id` is the primary key — it is the authoritative identifier for each user.


A **foreign key** is a column in one table that references the primary key of another table. In the `posts` table, `user_id` is a foreign key referencing `users.id`. It creates a relationship: this post belongs to that user.


The relational model requires both because:


- Primary keys provide a **stable, unique identifier** for each row, independent of other columns that might change (a user might change their username, but their `id` never changes).
- Foreign keys enforce **referential integrity**: you cannot create a post for `user_id = 999` if no user with `id = 999` exists. This prevents orphaned data (posts without authors). Together, they make the data consistent and navigable by forming a web of explicit, enforced relationships.


**Q2.** Explain the ACID properties in terms of a bank transfer. For each property, describe what would go wrong if that property were violated.


**Answer:** Consider a transfer of 100 USD from Alice's account to Bob's account, implemented as two SQL updates.


**Without Atomicity:** The debit from Alice (`balance -= 100`) succeeds, but the credit to Bob (`balance += 100`) fails (disk full, crash, etc.). Now Alice is 100 USD poorer but Bob didn't receive it. Money vanished. With atomicity, both updates succeed or neither does — no partial state.


**Without Consistency:** A constraint says account balances cannot go negative. Without consistency enforcement, Alice might transfer 100 USD from a 50 USD account, leaving her at -50 USD. With consistency, the database rejects the transaction entirely if it would violate the non-negative balance constraint.


**Without Isolation:** Alice and Bob both transfer 100 USD from a shared account with 100 USD at the same time. Without isolation, both transactions read the current balance (100 USD), both determine they can proceed, and both deduct 100 USD — the account ends up at -100 USD. With isolation (at least Repeatable Read), one transaction sees the other's write and the second one fails.


**Without Durability:** Alice transfers 100 USD. The database commits and tells Alice "success." A second later, the server crashes and the disk buffer hasn't been flushed. On restart, the 100 USD transfer is gone — but Alice was told it succeeded. With durability (write-ahead logging), the transfer is on disk before "success" is returned, so crash-recovery replays it.


**Q3.** Why does adding more indexes to a table speed up reads but slow down writes? What is the general rule for deciding whether to add an index?


**Answer:** An index is a separate data structure (usually a B-tree) maintained in parallel with the table. When you read, the index lets the database find relevant rows in O(log n) time instead of O(n) — a dramatic speedup for large tables.


When you write (INSERT, UPDATE, DELETE), the database must update not only the table but also every relevant index. An INSERT into a table with 5 indexes requires 6 write operations (1 table + 5 indexes). These extra writes consume I/O bandwidth and add latency.


**General rule for adding an index:**


1. **Does this column appear frequently in WHERE, JOIN, or ORDER BY clauses in production queries?** If not, the index cost (slower writes) likely isn't justified.
2. **Is the table large enough for a full scan to be noticeably slow?** Indexes help little on tables with &#x3C; 10,000 rows — the full scan is fast enough.
3. **What is the read/write ratio?** For mostly-read tables (like a lookup table of country codes), add indexes liberally. For mostly-write tables (like an event log), add indexes sparingly.
4. **Is the column selective?** An index on a boolean column (true/false) barely helps — the database still reads 50% of the table on average. Indexes work best on columns with high cardinality (many distinct values).


### Application Problems


**Q1.** SocialSnap adds a "mentions" feature: a post can mention up to 10 other users by username (e.g., "@alice and @bob"). Design the schema additions needed to support this, including appropriate indexes. Then write a SQL query for "show me all posts that mention Alice, sorted by most recent."


Hint
Storing mentions as a comma-separated string in the posts table ("@alice,@bob") violates the relational model and makes querying very hard. Think about what entity a mention is, and how it relates to posts and users.


**Answer:**


**Schema addition:**


```
CREATE TABLE mentions (
    post_id     INTEGER REFERENCES posts(id) ON DELETE CASCADE,
    user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
    created_at  TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (post_id, user_id)
);

-- Index to quickly find all posts that mention a given user
CREATE INDEX idx_mentions_user_id ON mentions(user_id);
-- Index to quickly find all users mentioned in a given post
-- Already covered by PRIMARY KEY (post_id, user_id)
```


**Why this design?** A mention is a relationship between a post and a user — it belongs in its own table (this is called a "junction table" or "association table"). Storing mentions as a text field ("@alice,@bob") would:


- Make "find all posts mentioning Alice" require a full text scan (slow, O(n))
- Violate referential integrity (what if a mentioned user changes their username?)
- Make deleting a user complex (must scan all post content for their username)


**Query — all posts mentioning Alice, most recent first:**


```
SELECT posts.id, posts.content, posts.created_at, author.username AS author
FROM mentions
JOIN posts ON mentions.post_id = posts.id
JOIN users AS author ON posts.user_id = author.id
WHERE mentions.user_id = (SELECT id FROM users WHERE username = 'alice')
ORDER BY posts.created_at DESC
LIMIT 20;
```


With `idx_mentions_user_id`, the database finds Alice's `user_id`, then uses the index to retrieve only the rows in `mentions` for Alice — O(log n + k) where k is Alice's mention count. The subsequent joins with `posts` and `users` are fast because they join on primary keys.


**Q2.** (Connects to Chapter 3 estimation) SocialSnap's `likes` table is growing rapidly: 3 million new likes per day. After one year, there are about 1.1 billion rows in the `likes` table. The query "how many likes does post 12345 have?" is now taking 500ms. Diagnose the likely cause and propose a fix, considering the tradeoffs.


Hint
Think about what the query "count likes for this post" requires without special data structures. Then consider both index-based and denormalization-based solutions, and their respective tradeoffs.


**Answer:**


**Diagnosis:** The query is `SELECT COUNT(*) FROM likes WHERE post_id = 12345`. With 1.1 billion rows and assuming `post_id` is not indexed (or the index has become fragmented/inefficient), this is doing a full table scan or a very large index scan. At 1.1 billion rows, even with an index, counting all matching rows requires reading many index pages — especially for a popular post with millions of likes.


**Solution 1: Add/fix the index on `post_id`**


```
CREATE INDEX idx_likes_post_id ON likes(post_id);
```


This reduces the count query to O(log n + k) where k is the number of likes for that post. For a post with 10,000 likes, this is much faster. But for a viral post with 50 million likes, even the index scan takes significant time.


**Solution 2: Denormalized counter (better for like counts specifically)**


Add a `like_count` column to the `posts` table (we already sketched this in the schema in Section 5.4). Increment it atomically within a transaction when a like is added:


```
BEGIN;
INSERT INTO likes (user_id, post_id) VALUES (456, 12345);
UPDATE posts SET like_count = like_count + 1 WHERE id = 12345;
COMMIT;
```


Now "how many likes does post 12345 have?" is:


```
SELECT like_count FROM posts WHERE id = 12345;
```


This is an O(1) primary key lookup — microseconds instead of milliseconds. The tradeoff: you are now storing the count in two places (the `likes` table and the `posts.like_count`). If you delete likes in bulk (e.g., purging spam), you must also update the counters. If the counter gets out of sync with the actual `likes` table, you have an inconsistency. This is the denormalization tradeoff: read speed at the cost of write complexity and risk of inconsistency.


**Which solution to choose?** For like counts specifically, Solution 2 (denormalized counter) is the standard industry choice. Count queries on large tables are expensive and like counts are read millions of times per day. The consistency risk is managed by always updating the counter within the same transaction as the insert/delete. This uses the same principle we saw in SocialSnap v1's `follower_count` and `following_count` columns — pre-computed aggregations are a fundamental optimization pattern.


**Q3.** SocialSnap needs to store two types of data: **user profiles** (name, bio, avatar URL, join date) and **posts** (text content, image URLs, timestamp, and the author). Design the relational schema: define the tables, their columns, primary keys, and the foreign key relationship between them. Then explain which query — "get all posts by user X, ordered by most recent first" — would need an index, which column(s) to index, and why the query would be slow without it.


Hint
Start by identifying the entities (user, post) and what uniquely identifies each one. For the index question, think about what the database must do to satisfy an ORDER BY clause on a large table without an index — recall the full table scan discussion from Section 5.2.


**Answer:**


**Schema design:**


```
CREATE TABLE users (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    bio         TEXT,
    avatar_url  VARCHAR(500),
    joined_at   TIMESTAMP DEFAULT NOW()
);

CREATE TABLE posts (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content     TEXT NOT NULL,
    image_urls  TEXT[],
    created_at  TIMESTAMP DEFAULT NOW()
);
```


**Design decisions:**


- `users.id` is a surrogate primary key (`SERIAL` generates auto-incrementing integers). It is stable — even if a user changes their name or bio, the ID never changes, so foreign key references in `posts` remain valid.
- `posts.user_id` is a foreign key referencing `users.id`. The `ON DELETE CASCADE` clause means if a user account is deleted, all their posts are automatically deleted too — preventing orphaned rows.
- `image_urls` is stored as a PostgreSQL array of strings. An alternative would be a separate `post_images` table (fully normalized), but for a simple list of URLs that are always read together with the post and never queried individually, an array column is a practical choice at this scale.


**The query and its index requirement:**


```
SELECT id, content, image_urls, created_at
FROM posts
WHERE user_id = 42
ORDER BY created_at DESC
LIMIT 20;
```


**Why an index is needed:** Without an index on `user_id`, the database performs a full table scan — reading every row in `posts` to find those belonging to user 42. With 10 million posts and 10,000 users, only ~1,000 rows belong to any given user. The database reads 10 million rows to return 1,000 — a 10,000:1 waste ratio.


The `ORDER BY created_at DESC` adds a second problem: even after filtering, the database must sort the matching rows by timestamp unless the index is designed to return them in order.


**Best index:** A composite index on `(user_id, created_at DESC)`:


```
CREATE INDEX idx_posts_user_created ON posts(user_id, created_at DESC);
```


This index serves both parts of the query in one structure. The database finds the `user_id = 42` section of the B-tree (O(log n)), then reads the entries in descending `created_at` order (already sorted in the index), and stops after 20 rows. The query cost drops from O(n) — scanning the whole table — to O(log n + 20), regardless of total table size.


This is the same principle behind the composite index `(user_id, created_at)` introduced in Section 5.2 for SocialSnap's posts table. Choosing the right column order in a composite index (the filtering column first, the sorting column second) is a critical detail that many engineers overlook until they hit a slow query in production.


### Think Deeper


**Q1.** The SocialSnap v1 schema stores `follower_count` and `following_count` directly on the `users` table instead of computing them with `SELECT COUNT(*)` at query time. This is a classic denormalization tradeoff. Describe a scenario where the counter gets out of sync with the actual `follows` table — specifically, what sequence of operations (including a failure) would produce this inconsistency? Then explain how wrapping the operations in a transaction prevents it.


**Discussion:** The inconsistency scenario: suppose the code that handles a "follow" action executes these two steps in sequence — first inserting the row into `follows`, then updating `follower_count` on `users`. If the application crashes or the database connection drops *between* step 1 and step 2, the `follows` table has the new relationship but the `follower_count` is not incremented. Alice is now listed as following Bob in `follows`, but Bob's `follower_count` is off by one.


At scale, similar partial failures can accumulate. A background job that deletes spam accounts might remove rows from `follows` but fail before decrementing counters, or vice versa. Over time, the counters drift from the true values.


A transaction prevents this by making both operations atomic:


```
BEGIN;
INSERT INTO follows (follower_id, followed_id) VALUES (1, 2);
UPDATE users SET follower_count = follower_count + 1 WHERE id = 2;
UPDATE users SET following_count = following_count + 1 WHERE id = 1;
COMMIT;
```


If any operation in the transaction fails — including a crash between the INSERT and the UPDATE — the database rolls back all changes on restart (using the write-ahead log). The `follows` table and the counter are always updated together or not at all. The atomicity property of ACID is precisely what makes denormalized counters safe to use.


The remaining risk: even with transactions, counter drift can happen if code paths exist that modify `follows` without updating the counter — for example, an admin script that deletes rows directly. The transaction enforces consistency within a single code path, but not across all possible code paths. This is the "Consistency" property of ACID at work: the application is responsible for defining what "valid" means (counters match follows), and the database enforces it only if all writes go through transactions that maintain the invariant.


**Q2.** Relational databases have dominated data storage for 50 years, yet in the 2000s–2010s, a wave of NoSQL databases challenged their dominance. NoSQL did not replace relational databases — both coexist today. What does this tell you about the nature of engineering tradeoffs, and how should you evaluate which to use for a new project?


**Discussion:** The relational vs NoSQL story illustrates a fundamental principle: **every technology is the right tool for a specific context, and the dominance of any tool reflects the context in which it was designed.**


Relational databases were designed when:


- Disk was expensive (normalization minimized redundant data)
- Compute was expensive (SQL's declarative model was more efficient than hand-coded traversals)
- The dominant workloads were transaction processing (banking, inventory, payroll)
- Schema flexibility was secondary to correctness


The web era changed the context:


- Disk became cheap (denormalization less costly)
- Scale became extreme (1 billion users × 1 trillion operations overwhelmed single-node SQL)
- Workloads became read-heavy (social feeds, content delivery)
- Schema flexibility became valuable (user-generated content has unpredictable shapes)


NoSQL databases are not "better" than relational databases — they are optimized for different contexts. This tells us:


1. **No technology is universally correct.** Evaluating any database (or any technology) requires understanding the specific workload and constraints.
2. **Dominant technologies accumulate inertia.** Relational databases are extremely well-understood, have 50 years of tooling, and have strong correctness guarantees. Even in contexts where NoSQL would be theoretically better, the operational familiarity of SQL often wins.
3. **The right question is always: "Given MY access patterns, scale, consistency requirements, and team expertise, what is the best tool?"** — not "What is the best database in general?"


In Chapter 6, we examine the specific access patterns where relational databases fall short, and how each NoSQL family addresses them.


## Chapter Summary


The **relational model** organizes data into tables with defined schemas, linked by foreign keys. Its power comes from **SQL** — a declarative query language that lets you ask any question about the data without coupling the query to the storage implementation.


**B-tree indexes** are the mechanism that makes SQL fast: instead of scanning every row, the database finds matching rows in O(log n) time. Index design is one of the highest-impact performance decisions in relational database engineering — indexes speed up reads and slow down writes.


**ACID transactions** provide four guarantees that make relational databases reliable for critical data: Atomicity (all or nothing), Consistency (no invalid states), Isolation (concurrent transactions don't interfere), and Durability (committed data survives crashes). Isolation has levels — Read Committed is the common default, with Serializable available at higher cost for maximum correctness.


We introduced **SocialSnap v1**: a Flask application backed by a PostgreSQL database with a schema for users, posts, follows, and likes. This is a complete, correct foundation that can handle tens of thousands to hundreds of thousands of users before hitting its limits.


Those limits — single-machine write capacity, storage limits, and single point of failure — are what drive the rest of the book's architectural evolution. Chapter 6 begins the exploration of what to reach for when the relational model isn't enough.

© Socratopia — socratopia.app← PreviousConsistency, Availability, and the CAP TheoremNext →NoSQL — When the Relational Model Isn't Enough•*ACID is magic — until the data outgrows one machine. Writes serialize, joins need co-located data, schema migrations lock tables. Chapter 6 introduces NoSQL, not as a replacement, but as what you pick when relational is the wrong shape.

Download FreeSocratopia · No reading required · No language barrier