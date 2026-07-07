# Chapter 3: Back-of-the-Envelope Estimation — The Art of Roughly Right


A detective does not wait for a confession. She works with the available evidence — the mud on the boots, the ink on the fingers, the timing of the alibi — to construct the most probable story. She commits to a conclusion that explains the facts, knowing it might be revised when new evidence arrives.


System design is detective work. Before you draw a single architecture diagram, you need to know the scale of what you are building. How many requests per second? How much storage? How much network bandwidth? These numbers determine everything — whether one database or fifty, whether a cache helps or doesn't, whether a single server is sufficient or absurd.


You will almost never have perfect data to answer these questions. But you can almost always estimate well enough to rule out entire classes of bad decisions. That skill — reasoning from rough numbers to confident conclusions — is back-of-the-envelope estimation.


And it is one of the most underrated skills in engineering.


## 3.1 The Latency Numbers You Must Know


Before estimating anything, you need to know the speed limits of the hardware you are working with. These numbers are not things to memorize and forget — they are the physics of your world. An engineer who knows these can smell trouble in a design from across the room.


Here is a table of latency numbers, roughly correct for modern hardware in 2020s datacenters:


| Operation | Approximate Latency | Intuition |
|---|---|---|
| L1 cache reference | 1 ns | The fastest thing a CPU can do |
| L2 cache reference | 4 ns | ~4× slower than L1 |
| RAM access | 100 ns | ~100× slower than L1 |
| Compress 1KB with Snappy | 3 μs | Fast but not free |
| Read 1MB sequentially from RAM | 10 μs | RAM is fast for sequential reads |
| SSD random read | 150 μs | SSDs are fast but not as fast as RAM |
| Read 1MB sequentially from SSD | 1 ms | Sequential reads are much faster than random |
| HDD seek + read | 10 ms | HDD seeks dominate HDD latency |
| Packet round trip in same datacenter | 0.5 ms | Networks are fast within a DC |
| Packet round trip across continents | 150 ms | Physics limits transcontinental speed |
| Read 1MB sequentially from HDD | 20 ms | HDD sequential is ~20× slower than SSD |


Take a moment to feel the scale of these numbers. RAM is 100× faster than SSDs. SSDs are 100× faster than HDDs for random reads. A transcontinental network round trip is 300× slower than a same-datacenter round trip.


These ratios are stable across hardware generations (they improve in absolute terms, but the ratios between them remain similar). Knowing them lets you do quick sanity checks:


- "This design requires 10 disk seeks per request. At 10ms each, that's 100ms minimum latency — that's already at our SLO limit before we add network time. This won't work."
- "We're doing a cross-continent database read for every API call. That's 150ms per call. Our SLO is 100ms. This is impossible without caching or moving data closer to users."


### Why These Numbers Matter: An Example


Suppose someone proposes the following for SocialSnap: "On every page load, we'll query the database for the user's friends, then for each friend, query for their latest 10 posts, then rank them all."


If a user has 500 friends, and each query takes 1ms (fast!), this means 500 sequential queries × 1ms = 500ms minimum latency, before any network time or application processing. This design cannot possibly meet a 200ms p95 SLO.


You did not need to build anything to know this. You just multiplied two numbers.


## 3.2 Powers of 2 — The Engineer's Counting System


Before we can estimate storage and bandwidth, we need a number system. Fortunately, computer scientists already have one: powers of 2.


| Power | Exact Value | Approximate Value | Name |
|---|---|---|---|
| 2^10 | 1,024 | ~1 thousand | 1 KB |
| 2^20 | 1,048,576 | ~1 million | 1 MB |
| 2^30 | 1,073,741,824 | ~1 billion | 1 GB |
| 2^40 | ~1 trillion | ~1 trillion | 1 TB |
| 2^50 | ~1 quadrillion | ~1 quadrillion | 1 PB |


And powers of 10, useful for rates and counts:


| Value | Approximate | Common name |
|---|---|---|
| 10^3 | 1 thousand | K |
| 10^6 | 1 million | M |
| 10^9 | 1 billion | B (or G for bytes) |
| 10^12 | 1 trillion | T |


The art of back-of-the-envelope estimation is combining these into rough answers. The answer does not need to be precise. It needs to be accurate to within one order of magnitude — that is, within 10×. An answer that is off by 10× often still reveals the correct architectural decision. An answer that is off by 1000× usually means you've missed a fundamental assumption.


## 3.3 Estimating QPS — How Many Requests Per Second?


The first number you need for any system design is the request rate. Let's develop the skill with an example.


**Problem:** Estimate the QPS for a Twitter-like service with 300 million monthly active users.


**Approach:** Break it into steps. What we know or can estimate:


- **Monthly active users (MAU):** 300 million (given)
- **Daily active users (DAU):** Assume 50% of MAU are active on any given day → 150 million DAU
- **Average requests per user per day:** A typical user opens the app ~5 times a day, each time loading their feed (1 request), scrolling through it (~10 requests), maybe viewing a few profiles (3 requests). Call it ~50 requests per user per day.
- **Total requests per day:** 150 million × 50 = 7.5 billion requests per day


Now convert to per second:


- 7.5 billion requests / 86,400 seconds in a day ≈ 86,000 requests per second


But traffic is not uniform. Peak hours might be 2-3× the average. Let's assume peak traffic is 3× average:


- Peak QPS ≈ 86,000 × 3 ≈ 260,000 QPS


**The answer:** Design for roughly 250,000–300,000 peak QPS.


This immediately tells you a lot:


- A single server (typically handles 10,000–100,000 RPS depending on complexity) is not enough.
- You need a cluster of application servers.
- Your database will need to be sharded or heavily cached — no single database handles 250,000 write-heavy QPS.


Did we get the exact right number? Almost certainly not. But we learned what we needed to learn: this is a high-scale system that requires distributed architecture. That conclusion is robust to errors of 2–3× in our assumptions.


### Sanity-Checking Your Estimates


Good estimates include a sanity check. For our Twitter estimate, we claimed 50 requests per user per day. Does that feel right?


Consider your own Twitter usage. Do you open it 5 times a day? Do you read your feed each time? Probably yes. 50 requests per day is on the low end for an active user, which suggests our estimate might be conservative for "active" users — but 150 million truly active daily users with 50 requests each is a reasonable middle ground.


If we had said 5,000 requests per user per day, that would be 500 per hour, or about 8 per minute — that's an unusually high rate even for power users. The sanity check would flag it.


### Common Misconception


A common mistake in QPS estimation is starting from registered users rather than daily active users. A service with 100 million registered accounts but only 5 million who open the app on any given day has the load of a 5 million-user system — not a 100 million-user system. Registered user counts appear on press releases; daily active user counts appear in architecture documents. Always convert to DAU before estimating QPS, because a dormant user generates zero requests. Similarly, engineers sometimes estimate "average" QPS and design to that number, forgetting that peak load (the traffic spike your system must survive) is typically 2–3× average. A system designed for average load will fail during the predictable peak hours, which is precisely when users are most reliant on it.


## 3.4 Estimating Storage — How Much Space?


Storage estimates require understanding two things: how much data each user creates, and how long you keep it.


**Problem:** Estimate the storage requirements for SocialSnap over 5 years, if it grows to 50 million registered users with a maximum of 10 million active per day.


**Assumptions and estimates:**


- **Text posts:** Average user publishes 2 posts per day when active. Each post is 280 characters = 280 bytes. Only active users post.


10 million active users × 2 posts × 280 bytes = 5.6 GB of text per day
- Over 5 years: 5.6 GB × 365 × 5 ≈ 10 TB of text posts


**User profile data:** 50 million users × 500 bytes per profile (name, bio, metadata) = 25 GB total. Negligible.


**Profile pictures:** Assume 30% of users upload a profile picture. Compressed to ~50 KB each.


- 50 million × 0.3 × 50 KB = 750 GB ≈ 1 TB


**Media attachments (photos in posts):** Assume 10% of posts include a photo, compressed to 500 KB.


- 10 million active users × 2 posts × 10% = 2 million photo posts per day
- 2 million × 500 KB = 1,000,000,000 KB = ~1 TB per day
- Over 5 years: 1 TB × 365 × 5 ≈ 1,825 TB ≈ 1.8 PB


**Metadata and indexes:** Rough multiplier of 1.5× over raw data size (indexes, metadata, derived data)


**Total storage estimate (5 years):**


- Text: 10 TB
- Profile images: ~1 TB
- Media attachments: ~1.8 PB
- Overhead multiplier: × 1.5
- **Total: ~2.7 PB**, dominated by media attachments


**What this tells us:** Media storage dominates entirely. Even at 10% photo attachment rate and modest compression, a SocialSnap-scale platform accumulates petabytes of image data over five years. This is a fundamentally different architectural problem from storing text — it requires object storage (Chapter 10) and CDN infrastructure (Chapter 10), not just a database. If this were a video platform (YouTube), each video might be 500 MB at minimum, and the storage estimate would jump to tens of exabytes.


## 3.5 Estimating Bandwidth — How Much Data Flows?


Bandwidth is often the most surprising constraint. Let's estimate it for SocialSnap.


**Read bandwidth (serving content to users):**


- Peak QPS: assume 50,000 (a small-to-mid-scale SocialSnap)
- Average response size: ~50 KB (a feed page with text and thumbnail images)
- Bandwidth: 50,000 requests/sec × 50 KB = 2.5 GB/s = 20 Gbps


A typical server's network interface is 1–10 Gbps. This means you need at minimum 2–20 servers just to handle the network bandwidth, even before considering CPU load.


**Write bandwidth (accepting data from users):**


- New posts: 10 million active users × 2 posts/day = 20 million posts per day = 230 posts/second
- Average post size: 280 bytes text + 10% chance of 500 KB image
- Text write bandwidth: 230 × 280 bytes = 64 KB/s (negligible)
- Image write bandwidth: 23 × 500 KB = 11.5 MB/s (manageable)


**What this tells us:** Read bandwidth dominates by far. The system is read-heavy (as most social platforms are). Architecture must optimize for serving reads — this is where caching (Chapter 7) and CDNs (Chapter 10) will have the highest impact.


## 3.6 Fermi Estimation — Reasoning From Scratch


Sometimes you don't even have the baseline numbers. You need to reason from first principles. This is Fermi estimation, named after physicist Enrico Fermi, who was famous for producing accurate estimates from almost no data.


The technique is to break the unknown into components you can estimate, and combine them.


**Example:** Estimate how many piano tuners there are in Chicago.


1. Population of Chicago: ~3 million
2. Average household size: 2.5 → ~1.2 million households
3. Fraction of households with a piano: ~5% → 60,000 pianos
4. How often is a piano tuned: ~once per year
5. Time to tune one piano: ~2 hours
6. Working hours per year for a tuner: 40 hours/week × 50 weeks = 2,000 hours/year → about 1,000 tunings per year per tuner
7. Number of tuners: 60,000 tunings / 1,000 = 60 tuners


The real answer for Chicago is in the range of 50–100. Fermi's method got within 2× starting from almost nothing.


**Applying Fermi estimation to system design:**


**Example:** How many servers does Netflix need to handle video streaming?


1. Netflix has ~230 million subscribers globally
2. Assume 10% watching simultaneously at peak: 23 million concurrent streams
3. Average video bitrate: ~5 Mbps (1080p HD)
4. Total bandwidth needed: 23 million × 5 Mbps = 115 Tbps
5. A CDN server with a 40 Gbps network link can serve: 40,000 Mbps / 5 Mbps = 8,000 streams
6. Number of CDN servers: 23 million / 8,000 = 2,875 → round up to ~3,000 active servers


Netflix actually uses a custom CDN called Open Connect with thousands of servers embedded in ISPs. This estimate gets the right order of magnitude.


### The SocialSnap Estimation Exercise


Now let's apply everything to SocialSnap. Suppose it has grown to 1 million registered users.


**Given assumptions:**


- 1 million registered users, 300,000 daily active users (30% DAU/MAU ratio — typical for social platforms)
- Each user loads their feed 5 times per day, views 3 profiles, posts once every 3 days, likes 10 things per day
- Feed page: 10 posts × (200 bytes text + 1 image thumbnail at 20 KB) = ~200 KB per feed load
- Profile page: ~50 KB
- Post creation: 200 bytes text + 0% images (simplifying for now)
- Like action: 100 bytes metadata


**QPS calculation:**


| Action | Daily count | Per second (avg) |
|---|---|---|
| Feed loads | 300K × 5 = 1.5M | 17 QPS |
| Profile views | 300K × 3 = 900K | 10 QPS |
| Post creation | 300K / 3 = 100K | 1.2 QPS |
| Like actions | 300K × 10 = 3M | 35 QPS |
| **Total** | **~5.5M/day** | **~63 QPS average** |


Peak (3× average): ~190 QPS


**Bandwidth:**


- Feed loads: 17 QPS × 200 KB = 3.4 MB/s read
- Profile views: 10 QPS × 50 KB = 500 KB/s read
- **Total peak read bandwidth: ~12 MB/s** (very modest)


**Storage (per year):**


- Posts: 100K posts/day × 200 bytes × 365 = 7.3 GB/year
- Likes: 3M likes/day × 100 bytes × 365 = 110 GB/year
- Feed cache data: minor
- **Total: ~120 GB/year** → after 5 years, ~600 GB


**Conclusion for SocialSnap at 1 million users:** The numbers are very modest. A single well-configured server (say, 32 cores, 128 GB RAM, 2 TB SSD) could handle this comfortably — QPS is only 190 at peak, bandwidth is 12 MB/s, and storage growth is slow. The interesting architectural decisions start at 10 million users and above.


This is a useful result. It tells a new engineer: "Don't prematurely scale. At this size, a single PostgreSQL database with a Redis cache for feed data is probably all you need. Add complexity when you have evidence you need it."


## 3.7 Exercises


### Concept Check


**Q1.** Without looking at the table, estimate the approximate latency ratio between an SSD random read and a RAM access. Then explain why this gap exists physically.


**Answer:** SSD random read is approximately 150 μs; RAM access is approximately 100 ns. The ratio is 150,000 ns / 100 ns = 1,500×.


The gap exists because RAM is **electronic** — transistors switch at the speed of electrons, and no mechanical delay is involved. SSDs are also electronic, but they store data in NAND flash cells that require a "programming" process to read: voltage is applied across the cell, charge is sensed, and the result is decoded. Flash cells also have internal address translation layers (the flash translation layer) that introduce lookup overhead. Even though SSDs have no spinning platters, the electrical process of reading flash cells is simply slower than reading DRAM cells.


**Q2.** A startup claims their service can handle "10 million users." Explain why this statement, without additional context, is almost meaningless for architectural purposes.


**Answer:** "10 million users" says nothing about actual load. The critical missing information:


- Are these registered users (many might be inactive) or daily active users?
- What does each user do? 10 million users who each make 1 request per month is 4 requests per second. 10 million users who each make 100 requests per day is 11,500 requests per second. These require completely different architectures.
- What is the read/write ratio? Read-heavy systems can use caching aggressively; write-heavy systems cannot.
- What is the access pattern — uniform or bursty? A service with 10 million users that all log in between 9-5pm EST is a very different load profile from one with global users.
- What is the data size per user?


For architectural purposes, the useful numbers are: **peak QPS, read/write ratio, average response size, total storage size, and storage growth rate.** "Users" is a marketing metric, not an engineering metric. Always convert users to these concrete measures before making architectural decisions.


**Q3.** Using the latency numbers from Section 3.1, explain why "read from the database on every request" is an antipattern for popular content (like a celebrity's profile page that 10,000 users are loading simultaneously).


**Answer:** Suppose the celebrity's profile is stored in a PostgreSQL database on a spinning hard drive. Reading from HDD involves a seek + read of roughly 10 ms. If 10,000 users want this profile simultaneously and the database can handle 1,000 queries per second (a reasonable estimate for a modest database with HDD storage), then:


- The database processes 1,000 queries/second
- 10,000 concurrent queries create a queue
- Last user in queue waits 10,000 / 1,000 = 10 seconds before their query even starts, then an additional 10ms to execute
- Effective latency for many users: 10+ seconds


If instead the profile is cached in RAM after the first request:


- Cache access takes ~100 ns + a small amount of overhead → effectively &#x3C; 1 ms
- 10,000 simultaneous requests can all be served from cache in parallel
- Effective latency: &#x3C; 1 ms for all users


The ratio is roughly 10,000:1 in latency. Caching popular content in RAM is not a minor optimization — it is often the difference between a functional system and a completely unresponsive one.


### Application Problems


**Q1.** You are designing a URL shortener (the full design appears in Chapter 20). Estimate the QPS, storage, and bandwidth requirements for a service that processes 100 million URL shortenings per day and serves 10 billion redirects per day.


Hint
Separate the two operations: writes (new short URLs created) and reads (redirects). The read/write ratio tells you a lot about the architecture. For storage, think about what data you need to store per short URL.


**Answer:**


**Write QPS (new URLs created):**
100 million / 86,400 seconds ≈ **1,160 writes per second** (peak: ~3,500 writes/sec)


**Read QPS (redirects):**
10 billion / 86,400 seconds ≈ **115,700 reads per second** (peak: ~350,000 reads/sec)


**Read/write ratio:** ~100:1. This is an extremely read-heavy system. Architecture implications: caching can dramatically reduce database load — if the top 10% of URLs account for 90% of traffic (Zipf distribution, common on the internet), caching 10% of URLs in memory serves 90% of requests.


**Storage per URL:**


- Short URL (7 characters): 7 bytes
- Original URL (average ~100 characters): 100 bytes
- Metadata (creation timestamp, user ID, click count): ~50 bytes
- Total: ~160 bytes per URL


**Total storage (5 years):**
100 million URLs/day × 365 days × 5 years × 160 bytes = 29.2 TB ≈ **30 TB**


This is substantial but feasible — it fits in a distributed database with a few nodes.


**Bandwidth:**


- Each redirect response: ~200 bytes (HTTP 301 response with Location header)
- Read bandwidth: 115,700 req/sec × 200 bytes = **23 MB/s** (modest)
- Write bandwidth: 1,160 req/sec × 200 bytes input = **232 KB/s** (negligible)


**Conclusion:** This system is read-heavy with modest bandwidth needs. Architectural priority: a fast read path with aggressive caching. The database write path is less critical — a queue can buffer writes if needed.


**Q2.** SocialSnap is considering adding video posts (up to 60 seconds, compressed to 5 MB average). If 5% of posts include a video, and SocialSnap reaches 5 million active daily users each posting once per day, estimate:
(a) The additional storage growth per year from video
(b) The additional bandwidth required to serve video content (assume 20% of feed loads include a video that autoplay)
(c) Whether a single 10 Gbps network connection could handle this


Hint
This uses the same approach as Section 3.5. Calculate the number of videos per day first, then work out storage and bandwidth separately. For bandwidth, remember videos stream continuously — they're not a single request.


**Answer:**


**(a) Storage from video:**


- Posts per day: 5 million users × 1 post/user = 5 million posts/day
- Video posts: 5 million × 5% = 250,000 videos/day
- Storage per video: 5 MB
- Daily storage growth: 250,000 × 5 MB = **1.25 TB/day**
- **Annual storage growth from video: 1.25 TB × 365 ≈ 456 TB ≈ ~460 TB/year**


This is a 2,000× increase over text-only storage! Video completely dominates storage. SocialSnap would need a dedicated blob storage solution (like S3) rather than database storage.


**(b) Bandwidth for video serving:**
From Section 3.5, SocialSnap at 5 million DAU has roughly:


- Feed loads: 5M × 5/day = 25M/day = 289 QPS average → 870 QPS peak


If 20% of feed loads include an autoplaying video at (say) 2 Mbps streaming rate:


- 870 QPS × 20% = 174 concurrent video streams
- Bandwidth for video: 174 × 2 Mbps = **348 Mbps ≈ 0.35 Gbps**
- Total bandwidth including text/images: add ~20 MB/s = 0.16 Gbps
- **Total peak bandwidth: ~0.5 Gbps**


**(c) Single 10 Gbps connection sufficiency:**
0.5 Gbps is well within a single 10 Gbps connection — only 5% utilization. However, this assumes optimal serving (CDN, caching). If every video request hits the origin server directly with no CDN, and each video is 5 MB streamed in full, the calculation changes significantly. The 10 Gbps connection is sufficient at this scale if a CDN absorbs video traffic. Without a CDN, a viral video (millions of views in minutes) would saturate a single connection immediately.


**Architectural conclusion:** Add video storage to blob storage immediately; add CDN for video delivery from the start. Never serve video directly from the application server.


**Q3.** A music streaming service has 50 million daily active users. Each user streams an average of 45 minutes of audio per day at a bitrate of 128 kbps. Additionally, 1% of DAU upload a new 4-minute track each day, encoded at 320 kbps.


Estimate:


- **(a)** The average QPS for audio streaming requests (assume each "request" initiates a 45-minute stream)
- **(b)** The daily storage needed for newly uploaded tracks


Show all unit conversions.


Hint
For part (a), remember that QPS counts how many new stream sessions start per second — not the total concurrent bandwidth. For part (b), you need to convert a bitrate (kbps) and a duration (minutes) into a file size in bytes. Work through the unit chain carefully: bits → bytes, then account for the number of uploads.


**Answer:**


**(a) Average QPS for streaming requests:**


Each of the 50 million DAU initiates one streaming session per day (simplifying assumption — one 45-minute block, though in practice users may start and stop multiple times).


$\text{Stream sessions per day} = 50{,}000{,}000$← PreviousThe Language of System Design — Tradeoffs, Not DefinitionsNext →Consistency, Availability, and the CAP Theorem•*You've trained the habit: before architecture, arithmetic. 100ns memory, 100μs SSD, 100ms cross-ocean — these numbers decide designs. From Chapter 4 on, every proposal starts with back-of-the-envelope math that either blesses or kills it.

Download FreeSocratopia · No reading required · No language barrier