# Chapter 7: Technical Interviews — System Design


"Design Twitter."


Two words. And suddenly you're supposed to design a system used by hundreds of millions of people, handling billions of tweets, with real-time feeds, media storage, search, and global latency requirements — in 45 minutes, on a whiteboard.


The first time most people hear a system design question, their instinct is to start talking immediately. Name some services. Draw some boxes. Say something about databases.


This is exactly the wrong approach. And understanding why is the key to doing system design interviews well.


**Maya's Note:** After her experience with coding and problem-solving interviews (Chapter 6), Maya wasn't scheduled for a traditional system design round — her PM interviews didn't require them. But she prepared for them anyway, because her target company asked PMs to reason about system architecture in product design discussions. Understanding this chapter gave her the vocabulary to have credible technical conversations without pretending to be an engineer — which turned out to matter more than she expected.


---


## 7.1 What System Design Interviews Are Really For


System design interviews are conducted for mid-senior and senior engineering, architecture, and technical product roles. They're not testing whether you've memorized the right architecture for every system that exists. They're testing whether you think like a senior engineer.


Senior engineers don't jump to solutions. They ask questions. They clarify requirements. They define constraints. They reason about tradeoffs explicitly and out loud. They know that the right architecture depends entirely on the specific requirements, and those requirements are never fully stated at the outset.


The system design interview simulates the experience of a technical design meeting. It answers a simple question: *what would it be like to work through a hard technical problem with this person?*


### What Interviewers Are Scoring


**Requirements clarification:** Did you ask good questions about scale, behavior, and constraints before drawing a single box?


**High-level architecture:** Can you identify the major components of a system and explain how they interact?


**Deep-dives:** When the interviewer pushes on a specific component, can you go deeper with real technical knowledge?


**Tradeoffs:** Do you understand that there's rarely one right answer, and can you articulate the tradeoffs between alternatives intelligently?


**Scope management:** Did you cover the most important areas rather than getting lost in one corner?


### Common Misconception


**Misconception: System design interviews test whether you know the "right" architecture for common systems (Twitter, YouTube, Uber, etc.).**


Wrong. Memorizing stock answers to common system design questions is not useful — experienced interviewers can immediately tell when a candidate is reciting a memorized answer rather than reasoning through a system. More importantly, the "right" architecture always depends on specific requirements, and those differ between companies and use cases. What interviewers want to see is your process: how you gather requirements, how you break down complexity, how you make decisions with explicit tradeoffs. A candidate who reasons through an unfamiliar problem from first principles demonstrates far more capability than one who recalls a memorized design.


---


## 7.2 The System Design Framework


### Phase 1: Clarify Requirements (5–10 minutes)


Before drawing anything, ask questions across three dimensions:


**Functional requirements** (what the system should do):


- "What are the core features we need to support?"
- "Are there features I can explicitly descope for this design?"
- "What's the most critical user flow we need to get right?"


**Non-functional requirements** (how the system should behave):


- "What's the expected scale? How many users, requests per second, data size?"
- "What are the latency requirements? Milliseconds or seconds acceptable?"
- "What's the consistency requirement? Is eventual consistency acceptable, or do we need strong consistency?"
- "What's the availability requirement? Five nines, four nines? What happens during downtime?"


**Constraints and context**:


- "Are we designing from scratch or extending an existing system?"
- "Are there specific technologies or platforms we're required to use?"
- "What's the approximate scale over 1 year and 5 years?"


After gathering requirements, summarize them back: "So let me make sure I have this right: we're designing a system for X users, with Y requests per second at peak, where read performance is more critical than write latency, and eventual consistency is acceptable. I'm going to focus on the core [feature] flow and explicitly descope [other features]. Does that sound right?"


This summary accomplishes two things: it verifies your understanding, and it demonstrates to the interviewer that you can manage scope deliberately.


### Phase 2: Estimate Scale (2–3 minutes)


Back-of-envelope calculations establish the scale context for all architectural decisions. If the system needs to handle 1 request per second, a single well-tuned server is fine. If it needs to handle 10 million, you're designing a distributed system.


**Key estimates to perform:**


- **Daily/monthly active users → requests per second:** A system with 10M DAU, each making ~10 requests per day, = 100M requests/day = ~1,200 requests/second average, perhaps 6,000 at peak.
- **Storage requirements:** How much data per user/record? How long is it retained? Total storage after 1 year?
- **Bandwidth:** Reads and writes × data size = bandwidth requirements


You don't need to be precise — estimates within an order of magnitude are fine. The goal is to establish "single server" vs. "database cluster" vs. "global CDN" territory.


### Phase 3: High-Level Design (10–15 minutes)


Draw the major components and their interactions. At this stage, don't optimize — establish the skeleton:


- **Client layer** (web, mobile, API gateway)
- **Application layer** (core service(s) that handle business logic)
- **Data layer** (databases, caches, blob storage)
- **Optional:** Message queues, CDNs, search indexes, notification services


For each component, state what it does and why it's there: "I'm adding a cache layer here because the read/write ratio we established suggests we'll have many more reads than writes, and caching frequently-accessed data will reduce database load dramatically."


### Phase 4: Deep Dive (10–15 minutes)


The interviewer will typically ask you to go deeper on one or two components: "Let's talk about the database schema." or "How would you design the feed generation system?"


This is where your technical knowledge of specific technologies matters. Be prepared to discuss:


- **Database choices:** SQL vs. NoSQL, when to use which, implications of each
- **Caching strategies:** Cache invalidation patterns (write-through, write-behind, cache-aside), TTL considerations
- **Message queues:** When to use them, at-least-once vs. exactly-once delivery
- **Horizontal scaling:** How to shard a database, stateless application servers
- **Data consistency:** Strong vs. eventual consistency, the CAP theorem at a high level


### Phase 5: Identify and Discuss Tradeoffs (5–10 minutes)


Never present your design as "the right answer." Instead, explicitly identify two or three design decisions where alternatives exist and explain your reasoning:


"I chose a NoSQL store here because our data access pattern is mostly key-value lookups by user ID, and we don't need complex joins. If we needed complex querying or strong consistency, a relational database would be the better choice."


"I'm not adding a message queue for notifications right now because the scale doesn't justify the operational complexity. At 10x current scale, I'd revisit this."


### Definition: Tradeoff Analysis


**Tradeoff analysis is the practice of explicitly identifying the costs and benefits of competing design choices, and making the reasoning behind your selection visible.**


In plain language, this means: every significant architectural decision has pros and cons, and the best engineers name them. Saying "I chose SQL" is less valuable than saying "I chose SQL because our data is relational and consistency is critical here; the cost is that horizontal scaling is more complex, but at this scale we don't need to worry about that for at least two years."


---


## 7.3 Key System Design Concepts


You don't need to be an expert in all of these, but you should be able to speak coherently about them when they come up.


### Horizontal vs. Vertical Scaling


**Vertical scaling:** Make each server more powerful (more CPU, more RAM). Simple but limited — there's a ceiling on how big one machine can get, and it creates a single point of failure.


**Horizontal scaling:** Add more servers and distribute load across them. More complex (requires load balancing, stateless application design, distributed data) but essentially unlimited in scale.


Most large-scale systems require horizontal scaling at some point. The design implications: application servers must be stateless (sessions stored in a shared cache, not locally), databases must be partitioned or sharded.


### SQL vs. NoSQL


**SQL (relational databases):** Strong consistency, complex queries (JOINs), ACID transactions, well-understood. Best when data is relational and query patterns are varied.


**NoSQL:** Many flavors — document stores (MongoDB), key-value stores (Redis), column stores (Cassandra), graph databases (Neo4j). Generally: better horizontal scaling, flexible schema, often eventual consistency. Best when data access patterns are known and simple (primarily key-value lookups), or when data structure is inherently document-like or graph-like.


**The honest answer:** "It depends on the access patterns." This is always the right starting point.


### Caching


Caches store frequently-accessed data in fast memory to reduce load on slower storage. Key decisions:


- **What to cache:** Frequently-read, infrequently-changing data
- **Cache invalidation:** How do you keep cached data fresh when the source changes? (This is famously one of the two hard problems in computer science)
- **Cache eviction:** When the cache is full, what gets removed? (LRU — Least Recently Used — is common)
- **Cache hit rate:** What percentage of requests are served from cache? A 99% cache hit rate is very different from a 50% one.


### The CAP Theorem


In a distributed system that can experience network partitions, you can guarantee at most two of three properties:


- **Consistency:** Every read sees the most recent write
- **Availability:** Every request gets a response (not necessarily the most recent data)
- **Partition tolerance:** The system continues operating despite network partitions


In practice, network partitions happen, so the real choice is between **CP** (consistent and partition-tolerant, meaning the system may become unavailable during a partition) and **AP** (available and partition-tolerant, meaning you might read stale data during a partition). Most large-scale systems are AP with eventual consistency.


---


## 7.4 Mock Interview: System Design


**Interview Question:** "Design a URL shortening service like bit.ly. Walk me through your design."


**Sample Response:** "Before I start designing, I want to clarify a few requirements. For functional requirements: the core features I'm imagining are (1) given a long URL, generate a short URL, and (2) given a short URL, redirect to the original long URL. Are there other features I should include — analytics, custom aliases, expiration dates?


[Interviewer: Core features only — generation and redirect. Analytics are a nice-to-have, expiration optional.]


For scale: what are we targeting? How many URL creations per day? How many redirects?


[Interviewer: 100 million URLs created per day, 10 billion redirects per day.]


Great. Let me do a quick scale estimate. 100M creations per day = ~1,200 writes/second. 10B redirects per day = ~115,000 reads/second. This is a very read-heavy system — roughly 100:1 read-to-write ratio. That has major implications for our design — we should aggressively cache the read path.


For storage: each URL mapping is maybe 500 bytes (short URL + long URL + metadata). 100M per day × 365 days × 5 years = ~180 billion records. At 500 bytes each, that's ~90TB of storage. We'll need a distributed data store.


High-level design: I'm thinking three layers.


First, an API gateway that receives requests — POST /shorten for creating, GET /{short_code} for redirecting. We'll have load balancers distributing traffic across stateless application servers.


Second, the application layer handles two functions. For URL creation: generate a unique short code, store the mapping, return the short URL. For redirect: look up the long URL for the short code and return a 301 redirect.


Third, the data layer: I'll use a NoSQL key-value store here because our access pattern is almost entirely key-value (short_code → long_URL). We don't need complex queries or joins. Cassandra or DynamoDB would work well. We also need a caching layer — Redis in front of the database for redirect lookups, since 90% of traffic is reads and many popular URLs will be requested repeatedly.


The short code generation is interesting. We need codes that are unique, short (6–8 characters gives 62^7 ≈ 3.5 trillion combinations — plenty), and ideally distributed across a large keyspace to avoid collision issues. I'd use a hash approach: hash the long URL, take the first 7 characters, check for collision, retry if needed. Alternatively, we could use a counter-based approach with base-62 encoding — simpler collision avoidance, but requires coordination between servers.


A tradeoff I want to flag: I chose eventual consistency here. In a strict consistency model, two servers might both try to create the same short code simultaneously. I'm willing to accept that risk because (1) it's rare, (2) we can detect and handle it with a collision retry, and (3) the performance cost of strong consistency at 115,000 reads/second is significant.


What area would you like me to go deeper on?"


**Feedback Framework:** A strong answer should: (1) Begin with substantive clarifying questions rather than jumping to drawing boxes; (2) Explicitly calculate scale before making architectural choices; (3) Make each major component decision with stated reasoning ("I chose X because Y"); (4) Identify and discuss at least two genuine tradeoffs; (5) Invite the interviewer to direct where to go deeper, showing scope management. Common mistakes: beginning to draw architecture before understanding requirements; choosing specific technologies without explaining why; presenting the design as definitive ("this is the right way") rather than as a reasoned starting point open to discussion.


---


**Interview Question:** (Follow-up deep-dive) "Let's go deeper on the caching layer you mentioned. How would you design the cache invalidation strategy for this system?"


**Sample Response:** "Good question — cache invalidation is where this system gets genuinely interesting.


The challenge is that a URL mapping, once created, almost never changes. This is actually great news for caching: the main invalidation scenario is URL expiration (if we support that feature) or URL deletion. So for a base system with no expiration, I'd use a very simple strategy: write-through caching with a very long TTL.


Write-through means: when we create a new URL mapping, we write it to both the cache and the database simultaneously. This ensures that the very first redirect request also hits the cache. For TTL, since URL mappings don't change, I'd set it to something very long — 24 hours or even 7 days for popular URLs. The LRU eviction policy handles memory pressure automatically.


The more interesting problem is if we add expiration. If a URL expires at a specific timestamp, we need to either: (a) set the cache TTL to match the expiration time exactly, so the cache naturally expires when the URL does; or (b) store the expiration timestamp in the cached value and check it at read time — this adds a small computation cost but avoids the problem of slight clock skew causing the URL to expire in the cache before the database.


For deletion (if a user wants to remove a URL): this is the classic cache invalidation problem. I'd use a cache invalidation queue — when a deletion request arrives, we mark the record as deleted in the database and publish a message to an invalidation queue. A background worker consumes from the queue and removes the cached entry. The window where someone could redirect to a deleted URL is bounded by queue processing latency, typically seconds.


One tradeoff worth naming: I'm choosing a distributed cache (Redis cluster) rather than a local in-process cache. Local caches are faster but can serve stale data when different servers have different cache states. With 115,000 reads/second across many application servers, a distributed cache ensures consistency across the fleet at the cost of a network hop per cache read — which at Redis speeds is typically under 1 millisecond."


**Feedback Framework:** A strong deep-dive answer should: (1) Show genuine technical depth on the specific component — not just restate what you said in the high-level design; (2) Articulate the specific tradeoffs in the approach chosen (write-through vs. write-back, TTL vs. event-driven invalidation); (3) Handle edge cases the interviewer might probe (expiration, deletion); (4) Demonstrate awareness of distributed system complexity. Common mistakes: describing only the happy path without considering invalidation scenarios; saying "we'd cache it" without explaining what invalidation strategy applies; not knowing the difference between write-through and write-back caching.


---


## 7.5 Exercises


### Concept Check


**Q1.** (Connects to Chapter 6) How does the system design interview framework compare to the Five-Step coding interview framework from Chapter 6? What do the two frameworks have in common at the deepest level?


**Answer:** Both frameworks share three deep principles: (1) **Clarify before solving** — both start with understanding the problem before touching a solution. In coding, this means clarifying input/output and constraints. In system design, it means clarifying functional and non-functional requirements. (2) **Build incrementally** — both recommend a working-first, optimize-second approach. In coding, start with brute force; in system design, start with the high-level skeleton before diving into specifics. (3) **Narrate your reasoning** — both frameworks require thinking out loud, explaining why you're making each choice. The deepest commonality: both are testing process, not just product. The interviewer wants to see how you think, not just what you produce.


---


**Q2.** What is the CAP theorem, and why does understanding it matter for system design interviews?


**Answer:** The CAP theorem states that a distributed system can guarantee at most two of three properties: Consistency (every read sees the most recent write), Availability (every request gets a response), and Partition Tolerance (the system continues operating despite network partitions). Since network partitions are unavoidable in distributed systems, the practical choice is between CP (sacrifice availability during a partition to maintain consistency) and AP (remain available during a partition, potentially serving stale data). Understanding this matters because it provides a principled framework for making data storage and replication decisions, and because interviewers explicitly probe whether candidates understand that consistency and availability trade off against each other. When designing a banking system, you choose CP (consistency is critical). When designing a social media feed, you likely choose AP (showing slightly stale data is preferable to the app being unavailable).


---


**Q3.** When would you choose a NoSQL database over a SQL database in a system design? What information do you need to make that choice?


**Answer:** To make the choice, you need: (1) The access patterns — are reads primarily simple key-value lookups, or do they require complex joins and aggregations? (2) The consistency requirements — is eventual consistency acceptable, or are ACID transactions required? (3) The schema flexibility requirements — is the data structure fixed, or does it vary significantly between records? (4) The scale requirements — will this need to scale horizontally across many servers? Choose NoSQL when: access patterns are simple key-value or document retrieval; eventual consistency is acceptable; schema is flexible or document-like; horizontal scaling is required. Choose SQL when: data is relational with many joins needed; ACID transactions are required (financial transactions, inventory); query patterns are complex and varied; the team is more familiar with SQL operations. In practice, many large systems use both — a relational database for transactional data requiring strong consistency, and a NoSQL store for high-volume, simple-access data.


---


**Q4.** Why is back-of-envelope estimation important in system design interviews, even when your estimates might be off by a factor of 2?


**Answer:** Back-of-envelope estimates are important for four reasons: (1) **They distinguish scale tiers:** "1,000 requests/second" and "1,000,000 requests/second" require fundamentally different architectures. Getting to the right order of magnitude determines whether you're designing for a single server, a small cluster, or a globally distributed system. (2) **They inform specific design choices:** "10 billion reads per day" tells you that caching is essential; "100 reads per day" tells you caching is overkill. Without estimates, you can't justify architectural choices. (3) **They demonstrate engineering judgment:** The ability to quickly estimate scale from simple inputs (user counts, request frequencies, data sizes) is a skill that good engineers use daily. Interviewers evaluate whether you can do it competently. (4) **Precision is not required:** Good estimates within an order of magnitude are sufficient to make correct architectural decisions. Spending 20 minutes computing precise estimates is a misuse of interview time; 3–5 minutes of competent estimation is the goal.


---


### Application Problems


**Q1.** You're asked to design an online food delivery system (like DoorDash or Uber Eats). Write the requirements clarification questions you would ask in Phase 1, covering functional requirements, non-functional requirements, and constraints. Then estimate the scale of the system.


Hint
Think about the multiple actors in this system (customer, restaurant, driver) and how each has different data needs and latency requirements.


**Answer:**


*Functional requirements questions:*


- "What are the core user flows we're designing for? Customer ordering flow, restaurant receiving and processing orders, driver accepting and completing deliveries?"
- "Should I include search/browsing restaurant menus, or just assume the customer has already selected a restaurant?"
- "Do we need real-time order tracking (GPS-based driver location updates), or just status updates (accepted, picked up, delivered)?"
- "Should I design the payment system, or can I treat that as an external service?"
- "Are there other actors — restaurant menu management, admin operations — that need to be in scope?"


*Non-functional requirements questions:*


- "What are the latency requirements for order placement? Under 500ms?"
- "For driver location tracking, what's the update frequency — every 5 seconds, every 30 seconds?"
- "What scale are we targeting? How many cities, restaurants, concurrent orders at peak?"
- "What's the consistency requirement for order status — does a delay of a few seconds matter if the customer sees their order as 'being prepared' a moment later?"


*Scale estimation:*
Assume 10M daily orders. Average order spans ~45 minutes. At any given time: ~300K concurrent orders in flight. Peak is perhaps 3x average: ~1M concurrent orders at dinner peak. Each order involves multiple events (created, accepted, preparing, ready, picked up, delivered) ≈ 6 events/order × 10M = 60M events/day ≈ 700 events/second average, ~3,500 at peak. Driver location updates for ~100K drivers during peak hours at every 10 seconds = 10,000 location updates/second. Storage: 10M orders/day × 365 days × 2KB/order ≈ 7TB/year.


---


**Q2.** Design a high-level architecture for a collaborative document editing system (like Google Docs). Focus specifically on the component that handles real-time concurrent edits by multiple users. What are the hardest technical problems, and what approaches exist for solving them?


Hint
The hardest problem is conflict resolution when two users edit the same location simultaneously. Research "operational transformation" and "conflict-free replicated data types" as starting points for your answer.


**Answer:**


*Hardest problem: Concurrent edit conflicts.* If User A deletes character at position 5 and User B simultaneously inserts text at position 5, applying both operations sequentially leads to incorrect results because positions shift as edits are applied.


*Approach 1 — Operational Transformation (OT):* Each operation is transformed relative to concurrent operations to preserve intent. If A deletes position 5 and B inserts at position 5, B's operation is transformed to position 5 (insert before the deleted character). Used in Google Docs historically. Complexity: the transformation functions are notoriously difficult to implement correctly in all cases, especially with 3+ concurrent users.


*Approach 2 — CRDTs (Conflict-free Replicated Data Types):* A data structure that can be updated concurrently on multiple nodes and can always be merged without conflicts, by construction. Each character has a unique globally-ordered identifier rather than a positional index. Edits reference character IDs, not positions — so concurrent deletions and insertions can be merged deterministically. Used in newer collaborative editing systems. Advantage: mathematically provable correctness; simpler distributed architecture. Cost: higher storage overhead (you must maintain deleted character tombstones).


*High-level architecture:*


- WebSocket connections for real-time bidirectional communication (REST HTTP doesn't work for real-time)
- Collaboration server that applies CRDT merge algorithm and broadcasts changes to all connected clients
- Document state stored in distributed database; clients also maintain local state for immediate feedback before server confirmation
- Cursor presence layer: separate lightweight service tracking which user's cursor is where (doesn't need the full CRDT machinery)


---


**Q3.** (Connects to Chapter 6) You're interviewing for a Senior Software Engineering role and receive this system design question: "Design a notification system that sends push notifications, emails, and SMS messages to users based on events in the application." Walk through Phase 3 (High-Level Design) in detail, identifying the major components and explaining why each is needed.


**Answer:**


*Components and rationale:*


**1. API Gateway / Event Ingestion Layer:** Receives notification events from other services in the application. Needs to be highly available and fast — the calling service shouldn't wait for a notification to be delivered before proceeding. This decouples the notification system from the core application. Input: "User X performed action Y, send a notification to User Z."


**2. Message Queue (e.g., Kafka, SQS):** Events are enqueued rather than processed synchronously. Why: (a) absorbs traffic spikes (a viral event could generate millions of notifications simultaneously), (b) allows retry on failure without losing events, (c) enables different consumer services to process at their own pace.


**3. Notification Service / Dispatcher:** Consumes events from the queue, looks up user notification preferences (does this user want push? email? SMS? all three?), and routes to the appropriate channel processors.


**4. User Preference Service / Database:** Stores each user's notification preferences and contact information (email address, phone number, device tokens for push). Must be fast (high read volume) — cache-backed.


**5. Channel Processors (Push, Email, SMS):** Separate services for each channel. They integrate with external providers: Apple/Google for push (APNs/FCM), SendGrid/SES for email, Twilio for SMS. Why separate? Different rate limits, different APIs, different failure modes.


**6. Delivery Tracking / Analytics:** Records whether each notification was sent, delivered, opened. Used for retry logic (if delivery confirmation doesn't arrive, retry after timeout) and analytics.


---


### Think Deeper


**Q1.** System design interviews are sometimes criticized for rewarding candidates who have experience designing large-scale systems (because they've seen the patterns before) rather than demonstrating raw engineering thinking. Is this criticism valid? If you're a strong engineer without large-scale distributed system experience, how do you level the playing field?


**Discussion:** The criticism has some merit — exposure to distributed systems patterns is genuine knowledge that takes years to accumulate, and a candidate who has never seen the need for a message queue may not think to add one even if the problem clearly calls for it. That said, the core skills being evaluated — structured thinking, requirements gathering, explicit tradeoff reasoning — are learnable and transferable from other domains. To level the playing field without experience: (1) Study the patterns deliberately — system design books and courses exist specifically because the patterns are learnable. (2) Practice the framework repeatedly until it's automatic — even with limited specific knowledge, applying the framework correctly will cover 70% of the evaluation. (3) Lean into what you know deeply — if your experience is in databases rather than distributed systems, your database component discussion will be exceptionally strong; build from there. (4) Be honest about limits — "I haven't worked with Kafka directly, but my understanding of message queue semantics is X" is scored better than bluffing.


---


## Chapter Summary


System design interviews simulate a technical design meeting. They're evaluating whether you think like a senior engineer: gathering requirements before proposing solutions, making architectural decisions with explicit reasoning, identifying and discussing tradeoffs, and managing scope deliberately.


You learned a five-phase framework (clarify, estimate, high-level design, deep dive, tradeoffs) and the core technical concepts that come up repeatedly: scaling strategies, database choices, caching, consistency models, and the CAP theorem.


The key insight: there is no "correct" answer to a system design question. The correct approach is to reason toward an answer transparently, defend your choices, and invite dialogue about alternatives.


In Chapter 8, we shift to a completely different interview format: the case interview. If system design asks you to architect a technical system, the case interview asks you to diagnose a business problem — and the skillset required is surprisingly different.

© Socratopia — socratopia.app← PreviousTechnical Interviews — Coding and Problem-SolvingNext →Case Interviews — Structured Thinking•*Take any consumer app you use daily and try a 30-minute back-of-envelope design on paper. Sketch the scale estimate, one deep-dive component, and two tradeoffs you'd defend. Where did you hand-wave? That's tomorrow's study list, and it's always shorter than you feared.

Download FreeSocratopia · No reading required · No language barrier