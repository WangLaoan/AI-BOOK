# Chapter 6: NoSQL — When the Relational Model Isn't Enough


Here is a puzzle from the detective's case files.


A startup has a product catalog. Each product has a name, a price, and a description. Simple enough for a relational database. But then product types start multiplying: t-shirts have a size and color, electronics have a warranty period and voltage compatibility, food items have ingredients and allergens, furniture has dimensions and materials. Each product type has its own set of attributes — and new product types are added monthly. The team is spending half its engineering time writing database migrations to add new columns and alter schemas.


What's the right database for this problem?


Or consider a different case: a social network stores 200 million users and needs to answer the question "is Alice friends with Bob?" in under 10 milliseconds. The friendship graph has 50 billion edges. In a relational database, answering "is Alice friends with Bob?" is a single index lookup. But "what are all the friends of Alice's friends?" — a classic social graph traversal — requires joining the friendship table with itself, then joining again. With 50 billion rows, this query takes minutes.


What's the right database for this problem?


The answer to both puzzles: a relational database is the wrong tool. This is not a failure of relational databases — it is a mismatch between the tool and the workload. Relational databases excel at structured data, complex multi-table queries, and strong consistency. They struggle with unpredictable schemas, extreme write throughput, and graph traversals.


NoSQL databases exist precisely for these mismatches. "NoSQL" is not a single thing — it is a family of four distinct database types, each optimized for a different access pattern. Learning to recognize which type fits which workload is one of the most practical skills in system design.


## 6.1 The Four NoSQL Families


The four families of NoSQL databases, each with a distinct data model:


| Family | Data Model | Strength | Example Systems |
|---|---|---|---|
| Document Store | JSON-like documents | Flexible schema, nested data | MongoDB, CouchDB, Firestore |
| Key-Value Store | Key → opaque value | Extreme speed, simplicity | Redis, DynamoDB, Memcached |
| Column-Family Store | Rows with many columns, queried by column | Wide rows, time-series, analytics | Cassandra, HBase, Bigtable |
| Graph Database | Nodes and edges | Relationship traversal | Neo4j, Amazon Neptune |


We will examine each in detail, focusing on the access pattern it was built for and the tradeoffs it makes.


## 6.2 Document Stores — Flexible Schema, Nested Data


The document store solves the product catalog problem. Instead of forcing every product into a rigid table schema, each product is stored as a **document** — a JSON-like object with whatever fields that particular product needs.


```
// t-shirt product
{
  "_id": "prod_001",
  "name": "Classic Tee",
  "price": 29.99,
  "category": "apparel",
  "attributes": {
    "sizes": ["S", "M", "L", "XL"],
    "colors": ["black", "white", "gray"],
    "material": "100% cotton"
  }
}

// laptop product
{
  "_id": "prod_002",
  "name": "ProBook 15",
  "price": 1299.99,
  "category": "electronics",
  "attributes": {
    "processor": "Intel i7",
    "ram_gb": 16,
    "storage_gb": 512,
    "warranty_years": 2
  }
}
```


Both documents coexist in the same collection. Neither needs a schema migration when the other adds a new attribute type. The application reads the `attributes` subdocument and handles whatever fields exist.


### When Document Stores Win


**Flexible or evolving schemas:** Content management systems, user profiles with varying optional fields, product catalogs with heterogeneous item types.


**Hierarchical data that is read as a unit:** If a blog post always includes its author info, tags, and comments when displayed, storing them in one document is more efficient than a 4-table JOIN. The document can be fetched in one read operation.


**Natural data locality:** Document stores allow nesting related data directly — a user document can embed an array of their social links, avoiding a separate table and a JOIN.


### The Document Store Tradeoffs


**The gain:** Schema flexibility, natural representation of hierarchical data, typically fast reads of single documents.


**The cost (consistency):** Most document stores offer weaker consistency than relational databases. MongoDB's default isolation level is comparable to "Read Committed," and multi-document transactions were only added in version 4.0 (2018) — and they come with performance costs. Modeling data that spans multiple documents can lead to consistency challenges.


**The cost (querying flexibility):** SQL's arbitrary JOIN capability is hard to replicate. If you need to frequently join data from multiple document collections, document stores are cumbersome. They excel at queries that fit the document shape, and struggle at queries that don't.


**The cost (duplication):** Because you often embed related data in documents rather than normalizing it, you get data duplication. If Alice's username appears in every post document (embedded as the author), changing Alice's username requires updating every post. This is the document store's version of the normalization tradeoff.


### The Detective's Test


Before choosing a document store, ask: "Can I answer 90% of my queries by fetching one or a small number of documents by their ID or a simple filter?" If yes, a document store fits well. If you find yourself frequently needing to join across many document types, you may be fighting the data model — and a relational database might serve you better.


## 6.3 Key-Value Stores — Extreme Speed, Maximum Simplicity


The simplest possible data model: a key maps to a value. The value is opaque — the database stores it without understanding its structure. You retrieve it by key.


```
SET user:1:session_token "abc123xyz"
GET user:1:session_token → "abc123xyz"

SET post:101:like_count 14322
INCR post:101:like_count → 14323
```


This is Redis. The operations are sub-millisecond because Redis keeps its entire dataset in memory. There are no indexes, no schemas, no joins. Just keys and values.


### When Key-Value Stores Win


**Caching:** The #1 use case. Store frequently accessed database results with a TTL (time-to-live). Cache a user's profile for 60 seconds; next request returns the cached version without hitting the database.


**Session storage:** Store authentication tokens and session data keyed by session ID. Every application server can quickly look up any user's session without a database query.


**Counters and rate limiters:** Redis's atomic `INCR` operation is perfect for like counts, view counts, and rate limiting ("user X has made 47 API calls this minute").


**Real-time data:** Leaderboards (Redis sorted sets), pub-sub messaging, real-time presence ("who is online right now").


### The Key-Value Store Tradeoffs


**The gain:** Microsecond-latency reads and writes. Extreme simplicity — no schema, no migrations, no query planning. Horizontal scalability.


**The cost (querying):** You can only look up data by its exact key. There is no "find all users who logged in this week" in Redis — that would require scanning every key. If your access pattern requires anything beyond key lookups, a key-value store is inadequate on its own.


**The cost (persistence):** Traditional key-value stores are in-memory, which means a crash can lose data. Redis mitigates this with optional persistence (RDB snapshots and AOF logging), but these add complexity and latency.


**The cost (data relationships):** There is no concept of relationships between keys. You must manage these in your application code — which can become complex and bug-prone.


Redis is almost never the only database in a system. It is used alongside a relational or document database, handling the high-speed lookup and caching layer, while the relational database provides durability and complex queries.


## 6.4 Column-Family Stores — Wide Rows for Time-Series and Analytics


Consider a different workload: you are monitoring server metrics. Every second, 10,000 servers each report 50 metrics (CPU, memory, disk I/O, network I/O, ...). That's 500,000 writes per second, continuously. You need to query: "give me the CPU utilization for server cluster A over the past 24 hours, at 1-minute resolution."


This is a terrible fit for a relational database:


- 500,000 writes per second exceeds single-node PostgreSQL capacity
- The query is a time-range scan over a specific set of rows — not a complex join
- The data is append-only (you never update historical metrics)


A column-family database (like Apache Cassandra) is designed for exactly this.


### The Column-Family Model


In a column-family store, data is organized as rows with potentially millions of columns. Rows are identified by a **partition key** and optionally a **clustering key**. All data for a given partition key is stored together on the same node — this enables fast range scans within a partition.


For the server monitoring use case:


```
Row key: server_id + date (e.g., "server-001:2024-01-15")
Columns: timestamps → metric values
  "09:00:00" → {cpu: 45, mem: 72, disk_io: 12, ...}
  "09:00:01" → {cpu: 47, mem: 72, disk_io: 14, ...}
  ...
  "09:59:59" → {cpu: 43, mem: 71, disk_io: 11, ...}
```


All metrics for server-001 on a given day are stored contiguously. The query "give me all metrics for server-001 between 09:00 and 10:00 on 2024-01-15" is a single range scan of one row — extremely fast.


### When Column-Family Stores Win


**Time-series data:** IoT sensor readings, application metrics, financial tick data, event logs. Data is written in time order and read in time ranges.


**High write throughput:** Cassandra is designed for writes. Its log-structured merge-tree (LSM-tree) storage engine accepts writes into an in-memory buffer and flushes them to disk in batches — much faster than B-tree updates for high-volume writes.


**Geographically distributed, highly available reads and writes:** Cassandra uses a peer-to-peer architecture with tunable consistency. You can configure it to prioritize availability (serve reads even if some nodes are down) or consistency (require multiple nodes to agree). This makes it popular for global applications where regional outages should not cause full unavailability.


### The Column-Family Store Tradeoffs


**The gain:** Exceptional write throughput, efficient time-range queries within a partition, tunable consistency, excellent horizontal scalability.


**The cost (query flexibility):** Cassandra has a query language (CQL) that looks like SQL, but it is deeply limited. You can only query by partition key and clustering key. Cross-partition queries (the equivalent of a JOIN across partitions) are expensive and often discouraged. Data modeling in Cassandra requires knowing your queries in advance — you design the schema around the access pattern, not around the data relationships.


**The cost (consistency):** Cassandra's default consistency model is eventual. You must explicitly tune it toward stronger consistency if needed, at the cost of write availability.


**The cost (complexity):** Cassandra's data model is more complex than SQL. The concept of partition keys, clustering keys, and the implications of data co-location require significant expertise to use correctly.


### The Detective's Test


Before choosing a column-family store, ask: "Is my data naturally organized as rows with time-ordered or otherwise predictable access patterns? Do I have write-heavy workloads (>5,000 writes/second) that exceed single-node capacity?" If both yes, investigate Cassandra or a similar system. If your queries are unpredictable or require joining across many dimensions, think carefully.


## 6.5 Graph Databases — Relationships as First-Class Citizens


Recall the second puzzle at the start: a social network with 50 billion friendship edges needs to answer "who are Alice's friends-of-friends?" efficiently.


In a relational database, friendship is a table:


```
CREATE TABLE friendships (user_id INTEGER, friend_id INTEGER, PRIMARY KEY (user_id, friend_id));
```


"Alice's friends" is: `SELECT friend_id FROM friendships WHERE user_id = alice_id`


"Alice's friends-of-friends" requires a self-join:


```
SELECT DISTINCT f2.friend_id
FROM friendships f1
JOIN friendships f2 ON f1.friend_id = f2.user_id
WHERE f1.user_id = alice_id
  AND f2.friend_id != alice_id;
```


With 50 billion rows, this join is extremely expensive. For "friends-of-friends-of-friends" (3 hops), you need three self-joins — essentially unusable.


A graph database stores data natively as nodes (entities) and edges (relationships). Each edge has direct pointers to the nodes it connects. Traversing from Alice to her friends is a pointer follow — not a table scan or join.


```
Node: Alice (id: 1)
  → FRIENDS_WITH → Node: Bob (id: 2)
  → FRIENDS_WITH → Node: Carol (id: 3)
  → FRIENDS_WITH → Node: Dave (id: 4)

Node: Bob (id: 2)
  → FRIENDS_WITH → Node: Eve (id: 5)
  → FRIENDS_WITH → Node: Alice (id: 1)
```


Finding Alice's friends: follow all `FRIENDS_WITH` edges from Alice's node. O(degree of Alice) — independent of total graph size.


Finding friends-of-friends: follow edges from each friend. Still O(k²) where k is the average degree — much better than a full table scan.


### When Graph Databases Win


**Social networks:** Friend recommendations, "people you may know," community detection.


**Recommendation engines:** "Users who bought X also bought Y" is a graph traversal.


**Fraud detection:** Financial transaction graphs where suspicious patterns are cycles or unusual paths.


**Knowledge graphs:** Complex relationship webs between entities (used by search engines to power "people also ask" and related concept suggestions).


### The Graph Database Tradeoffs


**The gain:** Efficient multi-hop traversals, natural modeling of relationship-heavy data, expressive graph query languages (Cypher for Neo4j).


**The cost (scale):** Graph databases generally do not distribute as easily as other NoSQL types. A graph that doesn't fit on one machine is hard to shard — because any edge might connect nodes that are on different machines, turning every traversal into a network call. Most graph databases work well at moderate graph sizes (tens of billions of nodes and edges is the frontier of what works well).


**The cost (query types):** Graph databases are optimized for traversals. Aggregation queries ("how many users signed up this week") are often slower in a graph database than in a relational one. They are specialized tools for specialized workloads.


## 6.6 BASE vs ACID — The Consistency Philosophy


Chapter 5 introduced ACID: the relational database's philosophy of strong consistency and correctness. Most NoSQL databases take a different philosophy, summarized as **BASE**:


### Definition: BASE


**BASE** stands for **Basically Available, Soft state, Eventually consistent.**


- **Basically Available:** The system is always available (no "service unavailable" errors), but the response might be stale or based on partial data.
- **Soft state:** The state of the system can change over time even without new writes, as replicas converge to consistency.
- **Eventually consistent:** Given no new writes, the system will eventually converge to a consistent state across all replicas.


In plain language: BASE systems prioritize availability over correctness, accepting temporary inconsistency as the cost of staying available.


BASE vs ACID is not just a technical choice — it is a philosophy about what matters more to users. ACID says: "Correctness is paramount. If we can't be correct, we'd rather be unavailable." BASE says: "Availability is paramount. It's better to show users slightly stale data than to show them an error page."


For social media feeds, stale data is acceptable. For banking, it is not. This is why both philosophies have a place in the world — and why complex systems often contain both ACID and BASE components, each serving the data types that fit their philosophy.


### Common Misconception


"NoSQL means no consistency." False. Many NoSQL databases offer configurable consistency levels. Cassandra allows you to require that a write be confirmed by all replicas (strong consistency, like ACID) at the cost of reduced availability, or confirmed by just one replica (eventual consistency, maximum availability). DynamoDB offers "strongly consistent reads" as an option. The distinction is not ACID-or-nothing; it is a spectrum that you can tune.


Similarly, "relational databases are always consistent." Also false, as we discussed in Chapter 5: with async replication, a replicated relational database can serve stale reads from a replica. ACID applies within a single node; distribution weakens the guarantees.


## 6.7 How to Choose — The Decision Framework


Armed with this taxonomy, how do you choose a database for a new component? Apply the following questions in order:


**Step 1: What are the primary access patterns?**


- "Fetch an entity by ID" → key-value store or document store
- "Query by multiple attributes with complex filters" → relational database
- "Traverse relationships across many hops" → graph database
- "Write time-ordered data, query by time range" → column-family store


**Step 2: What is the schema stability?**


- Stable, well-defined schema → relational database
- Evolving schema, heterogeneous data → document store


**Step 3: What are the consistency requirements?**


- Strong consistency required (financial data, authentication) → relational database
- Eventual consistency acceptable → NoSQL options open up


**Step 4: What is the expected scale?**


- &#x3C; 1 million rows, &#x3C; 1,000 writes/second → relational database handles it
- > 100 million rows or > 10,000 writes/second → consider distributed NoSQL


**Step 5: What is the team's expertise?**


- Mature expertise in PostgreSQL → stay with it unless a clear need emerges
- Strong Cassandra team → leverage it for appropriate workloads


In practice, most large systems use multiple databases: a relational database for the core transactional data, a key-value store for caching and sessions, and possibly a document store for unstructured content or a column-family store for high-volume event data.


## 6.8 The Tradeoff Matrix Update


Adding the four NoSQL families to our Tradeoff Matrix:


| Design Choice | Latency | Throughput | Consistency | Availability | Durability | Complexity |
|---|---|---|---|---|---|---|
| **Document store (e.g., MongoDB)** | ↓ Fast single-doc reads | ↑ Good | ↓ Weaker than ACID (multi-doc transactions costly) | ↑ High | ↑ Persists to disk | ↑ No schema migrations, but data duplication risk |
| **Key-value store (e.g., Redis)** | ↓↓ Sub-ms (in-memory) | ↑↑ Extremely high | ↓↓ No cross-key transactions by default | ↑↑ High (in-memory, but partition-tolerant) | ↓ Limited (in-memory; requires explicit persistence config) | ↓ Simplest model, but application manages relationships |
| **Column-family store (e.g., Cassandra)** | ↓ Fast within partition | ↑↑ Exceptional write throughput | ↓ Eventual by default (tunable) | ↑↑ Very high; peer-to-peer, no single master | ↑ LSM-tree persistence | ↑↑ Query model requires up-front schema design around access patterns |
| **Graph database (e.g., Neo4j)** | ↓ Fast traversals (pointer-based) | ↔ Moderate | ↑ Typically ACID | ↓ Hard to shard; limited horizontal scale | ↑ Persisted | ↑↑ Specialized query language; hard to distribute at extreme scale |


The key pattern: NoSQL families all make the same macro-tradeoff as BASE — they gain availability and throughput by relaxing consistency guarantees. The specific tradeoff varies by family, but none provides the full ACID guarantee of a relational database by default.


## 6.9 Exercises


### Concept Check


**Q1.** A startup is building a customer relationship management (CRM) tool. Sales reps add notes to customer records, and the shape of each note varies: some have attachments, some have call recordings, some are just text, some are emails with metadata. Which database type would you recommend for storing these notes, and why?


**Answer:** A **document store** (like MongoDB or Firestore) is the right fit. The key characteristics that point to it:


1. **Heterogeneous schema:** Each note has a different shape — the attachment note has a `file_url` and `file_type` field, the call recording note has a `duration` and `transcript`, the email note has `from`, `to`, `subject`, and `body`. In a relational database, you would either need a table with many nullable columns (ugly, hard to extend) or a complex entity-attribute-value (EAV) schema (even harder to query). A document store stores each note as a JSON document with exactly the fields it needs.


2. **Read as a unit:** A customer's notes are typically displayed together. Storing each note as a document means fetching "all notes for customer 123" is a single query, not a JOIN across tables.


3. **Schema evolution:** New note types will be added over time (video calls, meeting summaries from AI tools). Adding a new field to a document schema is a zero-downtime non-event; adding a column to a relational database requires a schema migration.


The concern to watch: if the CRM later needs complex cross-customer analytics ("find all customers who had a call recording in the last 30 days and whose deal is in stage 3"), a document store may struggle. Many CRMs use a document store for the live application and sync data to a relational database or data warehouse for analytics.


**Q2.** Explain in plain language why graph databases handle multi-hop traversals efficiently while relational databases do not. Use the concept of how each database physically looks up related data.


**Answer:** In a relational database, every relationship is a row in a table. To find Bob's friends, the database must search the `friendships` table for all rows where `user_id = bob_id`. This is a table lookup — fast with an index, but it must still read the matching rows from disk or memory.


To find friends-of-friends (2 hops), the database must first find Bob's friends (lookup 1), then for each friend, find their friends (N additional lookups, one per friend). With proper indexes, each lookup is fast, but the total work is proportional to the size of Bob's friend list times the size of each friend's friend list. For 3 or more hops, the work multiplies again.


The root problem: **relational databases store relationships as data** (rows in a table), and accessing that data requires going back to the database engine each time.


In a graph database, nodes have **direct pointers** to their connected nodes. Finding Bob's friends means following pointers stored directly in Bob's node — no table lookup, just pointer dereference. Finding friends-of-friends means following pointers from each friend's node — still just pointer dereferences. Each hop is a direct memory access, not a database query.


Think of the difference between: (a) looking up a word in a book's index to find the page number, then flipping to that page — and doing this for every word you encounter; versus (b) hyperlinks in a web page that directly take you to the next document. Graph databases use hyperlinks; relational databases use indexes. For multi-hop traversals, hyperlinks win dramatically.


**Q3.** What is the difference between BASE and ACID? Give a concrete example of a user-facing consequence of each philosophy.


**Answer:** **ACID** (typical of relational databases) prioritizes correctness. The system guarantees that data is always in a valid state, transactions are atomic, and committed data is durable. The cost: ACID systems may refuse operations or slow down to maintain these guarantees.


**BASE** (typical of many NoSQL databases) prioritizes availability. The system is always accessible, even if it means returning stale data or accepting writes that might conflict with other writes. The system promises to eventually converge to a consistent state.


**Concrete ACID consequence:** You transfer 100 USD from your bank account. The transaction is atomic and isolated — another query midway through the transfer will never see a state where the 100 USD is deducted from your account but not yet credited to the recipient. If the database crashes mid-transfer, it rolls back; you still have your 100 USD. This is the right behavior for financial data — correctness over availability.


**Concrete BASE consequence:** You "like" a photo on a social platform. The like is written to one node immediately (fast, available). The like count displayed on the photo is coming from another replica that hasn't received the update yet — it shows 1,432 likes instead of 1,433. 5 seconds later, all replicas sync, and everyone sees 1,433. During those 5 seconds, you and your friends saw different like counts. This is acceptable for social media — availability and speed over perfect consistency.


### Application Problems


**Q1.** A ride-sharing startup needs to track driver locations updated every 5 seconds, with 50,000 active drivers during peak hours. Each update is a GPS coordinate (latitude, longitude) with a timestamp. The data needs to be queried as: "give me all drivers within 5km of coordinates X,Y." Design the data model for this workload and choose the appropriate database type. Justify your choice by working through the decision framework in Section 6.7.


Hint
Think about the access pattern first: what operations happen most often, and what is the volume of writes? Then think about the query: "find all drivers within 5km" is a spatial query — does any of the four NoSQL families support this natively?


**Answer:**


**Working through the decision framework:**


**Step 1: Primary access patterns:**


- High-volume point writes: 50,000 drivers × 1 update/5 seconds = 10,000 writes/second
- Spatial proximity queries: "all drivers within 5km of X,Y" — this is a range query on location, not a point lookup
- Time-series aspect: location history might be useful for analytics (route reconstruction, ETAs)


**Step 2: Schema stability:** Stable — each location update has driver_id, latitude, longitude, timestamp. No schema evolution needed.


**Step 3: Consistency requirements:** The rider requesting a driver sees a location that might be 5 seconds old (last update). This is acceptable — a driver's location is inherently "as of last update." Eventual consistency is fine.


**Step 4: Scale:** 10,000 writes/second exceeds comfortable single-node relational database capacity (typically 1,000–5,000 TPS). Distributed solution needed.


**Database recommendation:** Two-tier approach:


**Tier 1: Redis (key-value store) for current location:**


```
Key: "driver:{driver_id}:location"
Value: {lat: 37.7749, lon: -122.4194, updated_at: 1705312000}
TTL: 30 seconds (expire inactive drivers automatically)
```


For the "drivers within 5km" query, use **Redis with geospatial indexing** (Redis supports `GEOADD`, `GEORADIUS` commands natively). All current driver locations fit in memory (50,000 drivers × ~100 bytes each = 5 MB). `GEORADIUS` runs in O(N+log(M)) where N is the result count — essentially constant time for a bounded radius.


```
GEOADD drivers 37.7749 -122.4194 "driver:123"
GEORADIUS drivers -122.4 37.77 5 km → ["driver:123", "driver:456", ...]
```


**Tier 2: Cassandra (column-family store) for location history:**


Partition key: `driver_id + date`, clustering key: `timestamp`. This co-locates a driver's entire day of location history on one node for efficient time-range retrieval (needed for trip replay, ETA model training).


**Why not relational?** 10,000 writes/second is beyond single-node PostgreSQL's comfortable capacity. Geospatial indexes in PostgreSQL (PostGIS) are powerful but not optimized for this update frequency.


**Why not document store?** Spatial queries require specialized indexes; most document stores have added this as an afterthought. Redis's native geospatial support is purpose-built.


**Q2.** (Connects to Chapter 5's denormalization discussion) SocialSnap wants to add a "trending hashtags" feature: display the 10 most-used hashtags in the last 24 hours. Posts are tagged with hashtags at creation time. Sketch the data model in each of two databases — a relational database and a key-value store (Redis) — and compare the tradeoffs.


Hint
In a relational database, hashtag counts come from aggregation queries (COUNT + GROUP BY). Think about what happens when this query runs on a table with 50 million posts. Then think about how a key-value store with sorted sets could maintain the count incrementally.


**Answer:**


**Relational approach:**


Schema (added to SocialSnap v1):


```
CREATE TABLE hashtags (
    post_id     INTEGER REFERENCES posts(id) ON DELETE CASCADE,
    tag         VARCHAR(100) NOT NULL,
    created_at  TIMESTAMP DEFAULT NOW()
);
CREATE INDEX idx_hashtags_tag ON hashtags(tag);
CREATE INDEX idx_hashtags_created_at ON hashtags(created_at);
```


Query for trending hashtags:


```
SELECT tag, COUNT(*) as count
FROM hashtags
WHERE created_at > NOW() - INTERVAL '24 hours'
GROUP BY tag
ORDER BY count DESC
LIMIT 10;
```


**Tradeoff:** With 50 million posts per day and (say) 2 hashtags per post, this query scans 100 million rows from the last 24 hours. Even with a `created_at` index, the aggregation and sort are expensive. At scale, this query might take seconds — far too slow for a trending feature that's refreshed every minute.


**Redis approach (sorted set):**


When a post is created with hashtags, atomically increment their scores in a sorted set:


```
ZINCRBY trending_hashtags:2024-01-15 1 "#systemdesign"
ZINCRBY trending_hashtags:2024-01-15 1 "#engineering"
```


To get the top 10 trending hashtags in the current day:


```
ZREVRANGE trending_hashtags:2024-01-15 0 9 WITHSCORES
→ ["#systemdesign", "45231", "#engineering", "38204", ...]
```


For a 24-hour rolling window across two days, query both day buckets and merge in application code.


**Tradeoff:** The sorted set is updated incrementally on every post creation — O(log n) per hashtag update. The read query is O(log n + k) where k is 10. Both operations are in-memory and take microseconds. The cost: Redis sorted sets have limited durability by default (need to configure AOF persistence), and the data is denormalized (a post's hashtags are in two places: the relational `hashtags` table and the Redis sorted set). If they get out of sync (e.g., Redis crashes without persistence), the trend counts are lost and must be rebuilt.


**This uses the same principle from Chapter 5's denormalization discussion** — pre-computing expensive aggregations at write time for fast reads. The Redis sorted set is a form of continuously-updated aggregate: instead of computing "how many uses of this hashtag in the last 24 hours?" at read time (expensive), you maintain the answer in real time as posts are created.


**Q3.** A healthcare startup is building a patient record system. Each patient record includes: fixed demographic fields (name, DOB, insurance ID), a variable set of clinical notes (each note has a type, author, timestamp, and free-text body), a list of medications (drug name, dosage, frequency, start/end dates), and lab results (structured numeric values with reference ranges and test codes).


Working through the Section 6.7 decision framework, recommend a database strategy for storing patient records. Your answer should address: (a) which database type(s) you would use, (b) whether a single database or multiple databases is appropriate, and (c) what consistency guarantee is non-negotiable here and which database type provides it.


Hint
Healthcare data has strict regulatory and correctness requirements (HIPAA in the US), but the record structure is genuinely heterogeneous. Consider which parts of the record need strong consistency (the medication list) versus which parts are more naturally document-shaped (clinical notes). The answer may be "use a relational database but with a JSON/JSONB column for the flexible parts" — this is a common hybrid pattern.


**Answer:**


**Step 1: Access patterns.** Reads: a physician opens a patient record and sees all components together — demographics, notes, medications, and recent labs. This is primarily a "fetch one patient's record by ID" operation. Writes: notes and lab results are appended frequently; medications are updated (start/stop). Complex queries: "find all patients on drug X who also have elevated creatinine" — this requires cross-record aggregation, which is a relational query.


**Step 2: Schema stability.** The demographic and medication sections are stable (fixed fields). Clinical notes are heterogeneous (the variable part). Lab results have a defined but variable set of test codes.


**Step 3: Consistency requirements.** **Non-negotiable: strong consistency for the medication list.** A physician seeing a stale medication list (missing a recent prescription or showing a discontinued drug) could lead to a harmful drug interaction. Similarly, lab result values must be accurate. This rules out eventual-consistency-by-default systems like Cassandra or DynamoDB in default configuration. ACID guarantees are required for any data that influences treatment decisions.


**Step 4: Scale.** A healthcare startup with thousands of patients has a small data footprint — single-node PostgreSQL can easily handle this for years.


**Recommendation: A relational database (PostgreSQL) with a JSONB column for clinical notes.**


```
CREATE TABLE patients (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(200) NOT NULL,
    dob             DATE NOT NULL,
    insurance_id    VARCHAR(100)
);

CREATE TABLE medications (
    id              SERIAL PRIMARY KEY,
    patient_id      INTEGER REFERENCES patients(id),
    drug_name       VARCHAR(200) NOT NULL,
    dosage          VARCHAR(100),
    frequency       VARCHAR(100),
    started_on      DATE NOT NULL,
    ended_on        DATE  -- NULL means still active
);

CREATE TABLE clinical_notes (
    id              SERIAL PRIMARY KEY,
    patient_id      INTEGER REFERENCES patients(id),
    note_type       VARCHAR(50),
    author_id       INTEGER REFERENCES users(id),
    created_at      TIMESTAMP DEFAULT NOW(),
    body            TEXT,
    metadata        JSONB  -- variable fields per note type
);
```


The `JSONB` column on `clinical_notes` handles the variable metadata without a separate document store. PostgreSQL can index JSONB fields if specific attributes need querying. ACID transactions ensure that a medication entry and its corresponding clinical note (if written together) are either both committed or neither is.


**Why not a pure document store?** The cross-record analytics query ("patients on drug X with elevated creatinine") requires joining medication records with lab results across many patients. A document store would require scanning every patient document and filtering in application code — slow and complex. In a relational model, this is a SQL join.


**Why not multiple databases?** At a startup scale, using a second database (e.g., MongoDB for notes) introduces operational complexity (dual backup, two connection pools, potential consistency gaps between systems) without meaningful benefit. PostgreSQL's JSONB support covers the flexible-schema need without requiring a separate system.


### Think Deeper


**Q1.** The chapter argues that choosing a database should start with access patterns, not with technology preferences. But many engineers have a "default database" they reach for first (often PostgreSQL or MongoDB) and only switch when they hit a problem. Is this pragmatic or risky? When does a pragmatic default become a technical trap?


**Discussion:** The pragmatic-default approach is usually correct at the start. Reaching for PostgreSQL as your first database is rarely wrong — it is mature, well-understood, handles diverse workloads competently, and has rich tooling. Similarly, defaulting to MongoDB for document-heavy applications is not wrong.


The pragmatic default becomes a trap in two situations:


**1. The access pattern clearly does not fit.** If you are building a time-series IoT platform from day one (50,000 writes/second is the expected launch load), reaching for PostgreSQL and planning to migrate to Cassandra "later when we hit problems" means you will hit those problems during a production incident, not during calm planning. If the access pattern clearly exceeds the relational model, don't start there.


**2. Data modeling decisions lock you in.** A relational schema with complex foreign key relationships, triggers, and stored procedures is very hard to migrate to a NoSQL database. The "default PostgreSQL" becomes a trap if you model data in a way that assumes relational joins forever, and then discover at scale that the query patterns don't fit. This is not a reason to avoid PostgreSQL — it is a reason to model data with future access patterns in mind.


The discipline: spend 30 minutes thinking about access patterns before picking a database. Not enough time to overthink, but enough to avoid obvious mismatches. The goal is not to pick the perfect database — it is to avoid picking the clearly wrong one.


**Q2.** The chapter identifies four NoSQL families, each optimized for a different access pattern. But consider a real-world product like Instagram: user profiles (varying attributes), social graph (friend and follow relationships), photo storage (large binary files), trending hashtags (real-time counters), and direct messages (time-ordered per conversation). Which database family would you assign to each concern, and why? Does any single database family handle more than one concern well?


**Discussion:** Instagram's architecture is a useful exercise in applying the decision framework simultaneously across multiple concerns within one product.


**User profiles:** Document store (MongoDB or similar) fits naturally — each profile has a variable set of optional attributes (bio, website, business category, linked accounts). Flexible schema handles this without migrations. Alternatively, a relational database with a JSONB column (PostgreSQL's hybrid) gives you schema flexibility with relational query power.


**Social graph:** The follow relationship is a directed graph (Alice follows Bob, but Bob may not follow Alice). At Instagram's scale (hundreds of millions of edges), this is actually handled with a specialized follow-graph service backed by a key-value store or custom graph store, not a general-purpose graph database. Neo4j works at moderate scale but has difficulty distributing across machines. Instagram reportedly used a custom sharded MySQL solution for the social graph — demonstrating that the theoretically correct tool (graph database) is sometimes outpaced in practice by an engineered-enough relational solution.


**Photo storage:** Object storage (S3 or equivalent). Large binary files accessed by URL, read many times, written once. This is unambiguously the object store case.


**Trending hashtags:** Key-value store with sorted sets (Redis). Real-time counters updated on every post, queried for top-N. Redis's `ZINCRBY` and `ZREVRANGE` are purpose-built for this.


**Direct messages:** Column-family store (Cassandra). Messages are time-ordered per conversation, written in append-only fashion, and queried as "all messages in conversation X, in the last 100." This is the time-series access pattern Cassandra excels at.


The only family that appears in multiple concerns is key-value: Redis serves both the trending hashtag sorted sets and potentially session storage, rate limiting, and caching. This reinforces the chapter's point that key-value stores are almost never the *only* database — but they appear in almost every large system as a complement to whatever primary database is used.


## Chapter Summary


NoSQL is not a rejection of relational databases — it is a specialization. Four families serve four distinct workloads:


- **Document stores** (MongoDB) excel at flexible schemas and hierarchically nested data. They sacrifice query flexibility for schema freedom.
- **Key-value stores** (Redis, DynamoDB) provide microsecond latency for key-based access. They sacrifice query capability for speed and simplicity.
- **Column-family stores** (Cassandra) provide massive write throughput and efficient time-range queries. They sacrifice query flexibility for write scale.
- **Graph databases** (Neo4j) provide efficient relationship traversal. They sacrifice scalability for relationship expressiveness.


**BASE vs ACID** captures the philosophical divide: ACID systems prioritize correctness over availability; BASE systems prioritize availability over consistency. The appropriate choice depends on the user-visible consequence of inconsistency — financial data demands ACID, social feeds can accept BASE.


The **decision framework** — access patterns first, then schema stability, consistency requirements, scale, and team expertise — gives you a structured way to choose the right tool rather than defaulting to what's familiar.


In Chapter 7, we turn to the most universally applicable performance optimization in system design: **caching**. Almost every system, regardless of which database it uses, can benefit from caching — and SocialSnap is about to discover why. We will also discover caching's darker side: the cache invalidation problem that has haunted distributed systems for decades.

© Socratopia — socratopia.app← PreviousRelational Databases — Structure, Queries, and ACIDNext →Caching — Speed at the Cost of Freshness•*Choose by shape: product catalogs → document, sessions → key-value, metrics → column, social graph → graph. BASE relaxes ACID for availability; neither is better, both are tools. Chapter 7 adds the first speed layer: caches.

Download FreeSocratopia · No reading required · No language barrier