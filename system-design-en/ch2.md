# Chapter 2: The Language of System Design — Tradeoffs, Not Definitions


In Chapter 1, we watched SocialSnap v0 crumble under the weight of a million imaginary users. We talked about failures, coordination problems, and data that doesn't fit on one machine. But we talked about these things loosely — the way you would describe a headache to a friend.


To actually reason about systems, you need a more precise language. Not jargon for its own sake, but shared vocabulary that lets you say exactly what you mean. When an engineer says "this design has low latency but poor consistency," you need to know precisely what that sentence means — because it tells you which users will be happy, which will be confused, and what will break when the network misbehaves.


This chapter gives you that vocabulary. But — and this is important — every term we introduce is a tradeoff axis, not a thing to maximize. You will be tempted to ask "how do I get the best latency?" The right question is: "what am I sacrificing to get better latency, and is that sacrifice worth it for my users?"


Let's start with the question every user actually cares about: how fast is it?


## 2.1 Latency and Throughput — Speed and Volume


Picture a highway. Cars drive from one city to another. Two things matter to the drivers: how fast each car travels (speed), and how many cars can travel per hour (capacity). These are related but independent.


Latency and throughput are the equivalent concepts for systems.


### Definition: Latency


**Latency** is the time elapsed between a request being sent and the response being received. It is the delay experienced by a single operation.


In plain language: latency is how long you wait. If you click "load my feed" and it takes 1.2 seconds before anything appears, the latency is 1.2 seconds.


Latency is typically measured as:


- **p50 (median):** Half of requests complete faster than this, half slower
- **p95:** 95% of requests complete faster than this; the worst 5% are slower
- **p99:** 99% complete faster than this; the tail latency
- **p99.9:** The "nightmare tail" — 1 in 1000 requests takes this long


Why do the p95 and p99 matter if the median is fine? Because at scale, rare events happen constantly. If your p99 latency is 5 seconds, and you serve 10 million requests per day, then 100,000 users per day are waiting 5 seconds for a response. That is not a rare edge case — that is a significant portion of your users having a bad experience.


### Definition: Throughput


**Throughput** is the number of operations a system can handle per unit of time. For web services, this is usually expressed as **requests per second (RPS)** or **queries per second (QPS)**.


In plain language: throughput is how many things the system can do at once (sustained). If your web server can handle 10,000 requests per second before performance degrades, its throughput is 10,000 RPS.


### The Latency-Throughput Tradeoff


Here is where it gets interesting. Latency and throughput are in tension.


Suppose you have a database that can process queries very quickly — 1 millisecond each — but only one at a time. A stream of requests queues up. Each request waits in line. The queue grows. Even though each individual query is fast, the latency experienced by the 100th request in line is 100 milliseconds — it waited 99 requests × 1ms each.


Throughput went up (you can handle many requests by queuing them). But latency went up too (each request waits longer).


Conversely, if you add more parallel query processors, you reduce the queue depth, and latency drops — but each processor needs shared resources, so coordination overhead limits how many you can add before they start getting in each other's way.


The tradeoff: **higher throughput systems often trade individual response latency for aggregate volume.** Batch processing systems (processing millions of records overnight) prioritize throughput. Interactive web services prioritize latency. Most real systems need to balance both.


### Common Misconception


People often say "we need low latency and high throughput" as if these are independent goals. They are related. The relationship is roughly:


```
Throughput ≈ Concurrency / Latency
```


This is Little's Law, informally stated. If each request takes 10ms and you have 100 concurrent requests in flight, your throughput is 100 / 0.01 = 10,000 requests per second. To double throughput without increasing latency, you must handle more requests in parallel. There are limits to how parallel you can go — both in hardware and in coordination costs.


## 2.2 Availability — The Promise of Being There


SocialSnap goes down for an hour at 2pm on a Tuesday. How bad is that?


It depends. If SocialSnap is a hobby blog, an hour of downtime is annoying but acceptable. If SocialSnap is a trading platform used by financial institutions, an hour of downtime at market hours could cost millions of dollars and end careers.


Availability captures this concern precisely.


### Definition: Availability


**Availability** is the fraction of time a system is operational and able to respond to requests correctly.


In plain language: availability is the percentage of the time your service is "up."


Availability is usually expressed as a percentage — and the percentage is almost always very high, which is why engineers use "nines" as shorthand:


| Availability | Downtime per Year | Downtime per Month |
|---|---|---|
| 99% (two nines) | 87.6 hours | 7.2 hours |
| 99.9% (three nines) | 8.76 hours | 43.8 minutes |
| 99.99% (four nines) | 52.6 minutes | 4.3 minutes |
| 99.999% (five nines) | 5.26 minutes | 26 seconds |


Notice how the gap between each level shrinks rapidly in absolute terms but represents a tenfold improvement. Going from 99% to 99.9% saves 79 hours of downtime per year. Going from 99.999% to 99.9999% saves only about 5 minutes per year — but costs dramatically more in infrastructure complexity.


Most consumer web services target three nines (99.9%) to four nines (99.99%). Five nines is common in telecommunications and air traffic control. Choosing your availability target is a business decision as much as a technical one.


### How Availability Compounds — And Fails


When your system is built from components, its overall availability is approximately the product of the availability of each component.


If your load balancer has 99.9% availability, your application server has 99.9% availability, and your database has 99.9% availability, and they are all required for a request to succeed:


```
System availability ≈ 0.999 × 0.999 × 0.999 ≈ 99.7%
```


Three highly available components chained together produce a less available system. This is why simple, shallow dependency chains are better than complex, deep ones — every hop is another opportunity for failure.


The solution is **redundancy**: run multiple instances of each component, so that the failure of one does not make the whole system unavailable. If you have three application servers and any one of them can handle the request, the system is unavailable only when all three are down simultaneously.


But redundancy introduces its own challenge: which instance has the correct data? This is the beginning of the consistency problem.


## 2.3 Consistency — Which Version of the Truth?


Here is a scenario. A user on SocialSnap updates their profile picture. The change goes to server A. One millisecond later, their friend loads the same profile from server B. Server B has not yet received the update. The friend sees the old picture.


Is this a problem? It depends on how long the discrepancy lasts and how much it matters to your users. Five seconds of stale data in a social feed? Acceptable. Five seconds of stale inventory data on an e-commerce site? You might sell items you don't have in stock.


Consistency is the concept that describes what guarantees a system makes about how data appears across components.


### Definition: Consistency


**Consistency** is the guarantee that all nodes in a system see the same data at the same time (or within a defined set of rules about how they can differ).


In plain language: consistency answers the question "if I write data here, how quickly and reliably will someone reading data there see the same thing?"


There is a spectrum of consistency models, and we will explore them in depth in Chapter 4. For now, the important distinction is between two ends:


**Strong consistency:** After a write completes, every subsequent read — from any node, anywhere in the system — returns the updated value. There is one version of truth, and everyone sees it immediately.


**Eventual consistency:** After a write completes, reads from different nodes might return different values for a while. But given no new writes, all nodes will *eventually* converge to the same value. Amazon shopping carts, social media feeds, and DNS records are examples of eventually consistent systems.


Between these extremes are many intermediate models (read-your-writes consistency, causal consistency, monotonic read consistency) — but the key intuition is: stronger consistency costs more in latency and availability.


### Why Stronger Consistency Is Expensive


Suppose you have your data replicated on three servers. When a user writes new data, you want every server to have the updated copy before you tell the user the write succeeded.


You must:


1. Send the write to all three servers
2. Wait for all three to confirm receipt
3. Only then return "success" to the user


This is slow (you're waiting for the slowest server) and fragile (if any server is temporarily unavailable, the write fails). You traded latency and availability for the guarantee that every reader sees the write immediately.


With eventual consistency, you send the write to one server, immediately return "success," and let the other servers catch up in the background. Fast and available — but readers might see stale data.


This fundamental tension between consistency, availability, and the realities of networks is formalized as the CAP theorem, which we will study in Chapter 4. For now, remember: **consistency is a spectrum, and every point on that spectrum has a cost.**


## 2.4 Durability — Will My Data Survive?


Availability is about whether the system responds. Durability is about whether it remembers.


### Definition: Durability


**Durability** is the guarantee that data, once written and acknowledged, will survive system failures (crashes, power outages, disk failures) and remain retrievable.


In plain language: durability is the promise "if I saved it, it won't disappear."


The classic example of a durability failure: you update a record in a database. The database writes the change to its memory buffer and says "done." But before it flushes that buffer to disk, the machine crashes. The data is gone — even though you received a success response.


Durability is achieved through:


- **Write-ahead logging (WAL):** Before changing a database file, write the intent to a log. If the system crashes, replay the log on restart.
- **Replication:** Store data on multiple machines so a single machine failure doesn't cause data loss.
- **Backup:** Periodically copy data to separate storage, so even a catastrophic failure (datacenter fire, ransomware) allows recovery.


### The Durability-Performance Tradeoff


Every durability guarantee comes at a cost.


Writing to a log before every database change adds latency. Synchronously replicating writes to three machines means waiting for three acknowledgments instead of one. Daily backups consume storage and network bandwidth.


A system with no durability guarantees can be very fast: accept writes into memory, acknowledge them immediately, never persist to disk. This is fine for a cache (if it crashes, you just rebuild it from the database). It is catastrophic for a payment processor.


Most database systems let you tune durability. PostgreSQL's `synchronous_commit` setting controls whether you wait for the write-ahead log to flush to disk before acknowledging a write. The tradeoff: lower durability (asynchronous commit) gives you 2–3× higher write throughput, with the risk of losing up to one transaction on a crash.


### Common Misconception


Durability and consistency are different guarantees and can be mixed independently. A system can be:


- **Durable but inconsistent:** You persist every write to disk, but two replicas might show different values for the same key at the same time. (This is common in eventually consistent databases like Cassandra.)
- **Consistent but not perfectly durable:** A database that coordinates strong consistency across replicas might still lose the last millisecond of writes if the entire datacenter loses power before a backup runs.
- **Neither:** An in-memory cache that doesn't replicate and can lose data on restart.
- **Both:** A traditional ACID relational database with synchronous replication.


The ACID properties of relational databases (Atomicity, Consistency, Isolation, Durability) bundle several of these guarantees together — we'll examine them carefully in Chapter 5.


## 2.5 Partition Tolerance — When the Network Lies


The metrics above — latency, throughput, availability, consistency, durability — describe a system in normal operation. But networks are not reliable. Messages get dropped. Routers malfunction. Network cables get accidentally cut (this happens more often than you'd think in large datacenters). Entire datacenters lose their network connections.


A **network partition** is when a network failure splits a distributed system into groups that cannot communicate with each other. Think of it like an island: server group A can talk to itself, server group B can talk to itself, but A and B cannot talk to each other.


**Partition tolerance** is the ability of a system to continue operating correctly even when a network partition occurs.


For systems spread across multiple machines — which is every interesting system at scale — partition tolerance is not optional. Networks will partition. The question is not whether to tolerate it, but how your system behaves when it does.


This is the crux of the CAP theorem (Chapter 4): when a partition happens, you must choose. Do you stop accepting writes to maintain consistency? Or do you keep accepting writes and accept that different parts of the system might temporarily disagree? This choice defines the character of your system.


## 2.6 The Tradeoff Matrix


Now we have the core vocabulary. Let's introduce a tool we will use throughout this book: the **Tradeoff Matrix**.


Every architectural decision in system design changes the values of these metrics. The Tradeoff Matrix makes those changes explicit. Here is the initial version with three seed rows:


| Design Choice | Latency | Throughput | Consistency | Availability | Durability | Complexity |
|---|---|---|---|---|---|---|
| **Add a cache** | ↓ Reduces | ↑ Increases | ↓ May reduce (stale data) | ↑ May increase (cache still works when DB is slow) | ↔ No effect | ↑ Adds cache invalidation complexity |
| **Synchronous calls** | ↑ Increases (waits for response) | ↓ May reduce (caller blocked) | ↑ Easier to guarantee | ↓ Reduces (caller fails if callee fails) | ↔ No effect | ↓ Simpler to reason about |
| **Data replication** | ↓↑ Mixed (reads faster, writes slower) | ↑ Increases (reads distributed) | ↓ May reduce (replication lag) | ↑ Increases (redundant copies) | ↑ Increases | ↑ Adds replication management complexity |


Arrows mean: ↑ better/more, ↓ worse/less/more costly, ↔ no change.


We will add rows to this matrix as we encounter new architectural choices throughout the book. By the time you reach Chapter 28, this matrix will be a complete reference for the tradeoffs in large-scale system design.


The matrix is not just a reference tool. It is a thinking tool. Before you adopt any architectural pattern, ask: which row does this add? What goes up? What goes down? Is the tradeoff worth it for my specific use case?


## 2.7 SLIs, SLOs, and SLAs — Turning Tradeoffs Into Promises


Latency, throughput, availability — so far these are abstract metrics. Real systems need to turn these metrics into promises: promises to users, to customers, to your own team about how good the system must be.


The industry uses three related terms:


### Definition: SLI, SLO, SLA


**SLI (Service Level Indicator):** A quantitative measurement of a specific aspect of service quality. This is what you measure.


**SLO (Service Level Objective):** A target value for an SLI. This is what you aim for internally.


**SLA (Service Level Agreement):** A contractual commitment to an SLO, with consequences (refunds, penalties) if the SLO is violated. This is what you promise externally.


In plain language:


- SLI: "Our p99 latency for the feed endpoint over the last 30 days was 287ms."
- SLO: "Our p99 latency for the feed endpoint should be below 500ms."
- SLA: "If p99 latency exceeds 500ms for more than 0.1% of the month, customers receive a 10% service credit."


### Error Budgets


SLOs give you something valuable: an error budget. If your availability SLO is 99.9%, you have 0.1% of the month — about 43 minutes — where you are allowed to be down. That is your error budget.


Error budgets change the conversation about reliability from "make it as reliable as possible" to "spend your unreliability wisely." If you have 30 minutes of error budget left this month and a risky deployment that has historically caused 20-minute outages, you probably wait. If you have 40 minutes left and a critical security patch needs to ship, you spend the budget.


This framing — invented by Google's Site Reliability Engineering team — turns reliability from an absolute goal into a negotiable resource. We will return to SLOs in Chapter 17 when we discuss monitoring.


## 2.8 Exercises


### Concept Check


**Q1.** A web service reports a median (p50) latency of 50ms and a p99 latency of 2,000ms. What does this tell you about the system's behavior, and why should an engineer care about the p99 even if most requests are fast?


**Answer:** The large gap between p50 (50ms) and p99 (2,000ms) tells you the latency distribution is highly skewed — most requests are handled quickly, but a small fraction experience dramatically worse performance. This often indicates a specific slow code path, resource contention (lock waits, garbage collection pauses), or a dependency (database query, external API call) that occasionally takes much longer than usual.


Why the p99 matters: at scale, "1% of requests" is a large absolute number. A service handling 1 million requests per day has 10,000 requests per day experiencing 2-second latency. Those 10,000 requests represent 10,000 user experiences. Furthermore, highly latency-sensitive operations (like a user clicking "pay") may be routed through this slow path — the 2-second case might not be uniformly distributed across request types. An engineer who only looks at median latency will miss an entire class of user-experience problems.


**Q2.** Your system has three components in sequence: a load balancer (99.9% available), an application server (99.5% available), and a database (99.8% available). What is the approximate system availability, and what would you do to improve it?


**Answer:** System availability ≈ 0.999 × 0.995 × 0.998 ≈ 0.992, or about 99.2%. This means the system is down roughly 7 hours per month, even though all individual components are highly available.


The weakest link is the application server at 99.5%. To improve overall availability:


1. **Run multiple application servers** — if any one can handle the request, the service fails only when all fail simultaneously. With two 99.5%-available servers, the probability of both failing simultaneously is 0.005 × 0.005 = 0.000025, or 99.9975% availability for that tier.
2. **Add read replicas for the database** — the database is next in line. Read replicas improve availability for read operations.
3. **Add a standby load balancer** — the load balancer is already at 99.9%, so it's a lower priority, but active-passive failover can improve it further.


The broader lesson: chained dependencies multiply unavailability. Redundancy at each layer is the standard solution.


**Q3.** Explain the difference between consistency and durability. Give an example of a system that is durable but not strongly consistent, and one that is strongly consistent but has limited durability guarantees.


**Answer:** Consistency is a guarantee about what different readers see at the same point in time — it is about agreement across nodes. Durability is a guarantee about whether data survives failures — it is about persistence over time.


**Durable but not strongly consistent:** Apache Cassandra with its default settings. Every write is persisted to disk (durable) and replicated to multiple nodes. But if you configure it for availability (replication factor 3, read consistency ANY, write consistency ONE), different nodes might temporarily show different values for the same key. Data won't be lost (durable), but different readers might see different versions briefly (not strongly consistent).


**Strongly consistent but limited durability:** An in-memory key-value store with a single-master write coordination protocol. All writes go through one master, so all readers always see the same value (strongly consistent). But if the master crashes before flushing to disk, the latest writes are lost (limited durability). Some caching systems work this way intentionally — consistency is critical, but a cache miss on crash is acceptable.


**Q4.** What is an "error budget" and how does it change the conversation about reliability?


**Answer:** An error budget is the amount of allowed unreliability implied by your SLO. If your availability SLO is 99.9%, your error budget is 0.1% of the time — about 43 minutes per month — during which the service can be unavailable without violating the SLO.


The concept changes the conversation in two ways:


1. **From absolute to relative:** Instead of "the system must always be available," you ask "how do we want to spend our 43 minutes this month?" Risky deployments, experiments, and scheduled maintenance can be evaluated against the remaining budget.
2. **From teams in conflict to teams aligned:** Operations teams often resist deployments because they increase risk. Development teams want to ship fast. Error budgets give both teams a shared metric: if the error budget is healthy, development can ship aggressively. If it's nearly depleted, everyone slows down. The budget mediates the tension without anyone "winning."


The error budget concept also discourages over-engineering. If your service reliably stays well within its SLO, you have proven you can afford to be less conservative. Spending engineering time to go from 99.99% to 99.999% availability might be wasted effort if your users cannot tell the difference and you have other improvements to ship.


### Application Problems


**Q1.** SocialSnap plans to launch a new feature: real-time notifications (when someone likes your post, you get a notification within 2 seconds). Define concrete SLIs and SLOs for this feature. What tradeoffs does your SLO choice reveal?


Hint
Think about what "within 2 seconds" really means in terms of the metrics from this chapter. Is it a latency guarantee? An availability guarantee? Both? And what happens if you miss it — what does the user experience?


**Answer:** Defining the SLIs first:


- **Notification delivery latency SLI:** The time between a "like" event being recorded and the notification appearing in the recipient's client. Measured as a percentile distribution (p50, p95, p99).
- **Notification delivery rate SLI:** The percentage of "like" events that result in a notification delivered within 60 seconds. (This covers the case where the notification pipeline fails entirely for some events.)
- **False notification rate SLI:** The percentage of notifications delivered for events that didn't happen. (Correctness measure.)


Concrete SLOs:


- Delivery latency p95 &#x3C; 2 seconds
- Delivery rate > 99.5% (within 60 seconds)
- False notification rate &#x3C; 0.01%


Tradeoffs revealed by these choices:


**Latency vs consistency:** A p95 &#x3C; 2 seconds notification means we accept that 5% of notifications may take longer. Why not p99? Because achieving p99 &#x3C; 2 seconds would require guaranteeing that even rare slow database queries, GC pauses, and network hiccups don't blow the budget — which would require a much more complex and expensive delivery pipeline.


**Delivery rate vs exactly-once:** A 99.5% delivery rate (not 100%) acknowledges that the notification system may occasionally lose events. Guaranteeing 100% would require exactly-once delivery semantics, which are expensive in a distributed system (Chapter 15). The 0.5% miss rate is the cost of using at-least-once delivery with deduplication rather than the more complex exactly-once approach.


**Q2.** You are designing a banking system where a user can transfer money between accounts. Rank the six metrics (latency, throughput, availability, consistency, durability, partition tolerance) in order of importance for this use case, and justify your top three choices.


Hint
Think about what happens if each metric is sacrificed. Which sacrifice is catastrophic vs. merely annoying?


**Answer:** Suggested ranking (most to least critical for a money transfer system): **Durability > Consistency > Availability > Partition Tolerance > Throughput > Latency**


**Why durability is #1:** A write acknowledgment that is later lost is a catastrophic failure for a bank. If a user transfers 1,000 USD and the system says "success" but forgets the transaction, someone has lost real money. No amount of speed or availability compensates for this. Durability is non-negotiable.


**Why consistency is #2:** Money balances must be accurate. If two reads of the same account return different balances — because one replica hasn't caught up — someone might overdraft, or a teller might give incorrect information. Double-spending (spending the same money twice due to stale reads on two branches) is a business-ending bug. Strong consistency, or at minimum strong read-your-writes consistency, is required.


**Why availability is #3 (not higher):** Availability matters — a bank that is down loses customer trust and business. But availability is legitimately lower priority than correctness. Banks have historically been willing to go offline rather than process transactions incorrectly. ATM networks routinely go into "degraded mode" during partitions, allowing small withdrawals but blocking large ones. This is a deliberate consistency-over-availability choice.


**Why latency is last:** Banking transactions (not trading) have historically tolerated multi-second latency. A transfer completing in 3 seconds vs 300ms makes little real-world difference for most users. If the tradeoff is between faster responses and a non-zero chance of lost transactions, the bank chooses slower and safer every time.


**Q3.** Your e-commerce platform has two services required for every checkout: a payment service with 99.95% availability and a notification service (which sends the order confirmation email) with 99.9% availability. Both are called synchronously in sequence for every purchase. What is the combined availability of the checkout flow, and how many minutes of downtime does that represent per year? Show the calculation. Then propose one architectural change that would improve this number without making the payment service more reliable.


Hint
Combined availability of components in series is the product of their individual availabilities. Once you have the number, think about whether both services truly need to be in the synchronous critical path — what happens to the user experience if the notification email arrives 30 seconds later instead of immediately?


**Answer:**


**Step 1: Calculate combined availability.**


$\text{Combined availability} = 0.9995 \times 0.999 = 0.9985005$← PreviousWhat Is a System? From One Function to a Billion UsersNext →Back-of-the-Envelope Estimation — The Art of Roughly Right•*You now have the axes. SLOs turn them into measurable promises; SLIs measure reality against them. From Chapter 3 on, every design choice is an explicit vote on these axes — never again 'fast, reliable, and consistent' without a number.

Download FreeSocratopia · No reading required · No language barrier