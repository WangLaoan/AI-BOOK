# Chapter 3: Object Storage as Foundation: S3, GCS, Azure Blob, R2, and why object beat block


There is a fact about modern data engineering that nobody under thirty needs to be told and that everyone over forty had to be re-taught: the foundation is object storage. Not a SAN. Not a NAS. Not a Hadoop cluster's HDFS. Not a parallel filesystem. An HTTPS endpoint, behind which lives a globally distributed, eleven-nines-durable, infinitely scalable, eventually-pay-per-byte service whose API is, at its core, `PUT`, `GET`, `LIST`, `DELETE`. This chapter is the careful answer to "why did this win, and what do I need to know to operate on it?"


Felix Hartmann is the closest of our three engineers to object storage's economic edges. Harborline's streaming workloads write hundreds of millions of small objects per day. He spent six months last year discovering that S3 PUT pricing dominates Harborline's data infrastructure bill, that the cure (batching) introduces latency he can't afford for fraud features, and that the right answer is a careful split: hot streaming data lands on Kafka with WarpStream-style BYOS3 economics, and cold compacted Parquet lands on S3 standard. Felix's experience anchors this chapter where appropriate; Aisha's Driftwood experience with archived satellite imagery anchors it at the other end of the access spectrum.


## 3.1 What object storage is, in one paragraph


Object storage is a key-value store at planetary scale. Each object has a key (a string up to about 1024 bytes; it *looks* like a path but is just a key, since there are no real directories), a value (bytes, up to 5 TB per object), and metadata (HTTP headers, both standard and user-defined). The API is HTTP: PUT to upload, GET to download (with HTTP range support, so you can fetch byte ranges from large objects), LIST to enumerate keys with a prefix, DELETE to remove. There are no random writes: objects are immutable until replaced or deleted, and a "replace" is a full-object PUT, not a partial update. There is no `seek` in the filesystem sense; there is HTTP range read, which the client emulates `seek` on top of.


That's it. That's the whole API. Everything else (the lakehouse, the warehouse-on-S3, multi-cloud disaster recovery) is built on those four verbs.


### Definition: Block storage vs object storage


**Block storage** exposes a virtual hard disk: a sequence of fixed-size blocks (typically 512 B or 4 KB) addressable by block number. The filesystem (ext4, XFS, NTFS, APFS) lives on top of the block device and presents files, directories, and POSIX semantics. EBS, GCP Persistent Disk, Azure Managed Disk are block storage. Block storage gives you POSIX, low single-block latency, and consistency, but is local to one VM at a time and cannot scale beyond a single disk's size without an additional layer (RAID, LVM, distributed filesystem).


**Object storage** exposes an HTTP key-value API. There is no filesystem semantics, no `seek`, no rename (rename is a copy plus delete), no atomic multi-object commit, no directory tree (directories are simulated by key prefixes and the `/` convention). S3, GCS, Azure Blob, R2 are object storage. Object storage gives you globally distributed durability, near-infinite scale, multi-reader/multi-writer access, and dramatically lower cost per byte at scale, at the cost of higher per-request latency and the absence of POSIX semantics.


In plain language: block storage feels like a hard disk attached to your computer; object storage feels like a website that holds files. The lakehouse and the AI-aware data layer are built on the website, not the disk.


## 3.2 Why object beat block for analytics


The history is short. Hadoop in the late 2000s and early 2010s ran on HDFS, a distributed filesystem built specifically for analytical workloads on commodity disks. HDFS gave you POSIX-ish semantics on a cluster of machines: files, directories, replication, locality-aware reads. It worked. It also forced you to operate a cluster of stateful machines, scale storage and compute together (because the disks and CPUs were on the same boxes), and accept a complicated story for backup and disaster recovery.


S3 launched in 2006 and slowly ate this lunch over fifteen years. The forcing functions were:


1. **Decoupled storage and compute.** S3's per-GB pricing was independent of any compute. You paid for the bytes and the requests, and your compute was a separate VM or service that read S3 over HTTPS. This let you store petabytes cheaply without running compute, and spin up compute on demand without provisioning matching storage.
2. **Durability and operational simplicity.** S3's eleven-nines durability and managed operation meant you stopped writing disaster-recovery runbooks for storage. You stopped replacing failed disks. You stopped tuning HDFS NameNode memory. You bought a service.
3. **Multi-engine access from anywhere.** Any process anywhere with network access and credentials could read or write. A Spark cluster on EC2, a DuckDB on a laptop, a Lambda function, a SaaS vendor: all read the same bytes.
4. **Strong consistency, eventually.** S3 was originally only eventually-consistent for list-after-write, which made it dangerous for analytics. In December 2020 AWS made S3 strongly read-after-write consistent for all operations. This single change unlocked transactional table formats: Iceberg, Delta, Hudi all assume strong consistency from the underlying storage, and before 2020 they had to work around it.
5. **Cost.** S3 standard storage in 2026 is approximately 0.021-0.023 USD/GB/month in most regions. Glacier Deep Archive is under 0.001 USD/GB/month. HDFS on commodity disks is hard to get below 0.05-0.10 USD/GB/month all-in (hardware, replication, power, ops time). The economics are not close.


By 2024 HDFS was legacy. By 2026 you build new analytical systems on object storage by default, and nobody asks why.


## 3.3 The economics that drive every decision


Object storage pricing has three dominant components, and ignoring any one of them is how the bill explodes.


**Storage.** Bytes at rest, billed per GB-month. S3 Standard is roughly 0.021-0.023 USD/GB/month in most regions in 2026; GCS Standard is similar; Azure Blob Hot is similar; Cloudflare R2 is about 0.015 USD/GB/month. Differences of one cent per GB per month are real money at petabyte scale (10,000 USD/month per cent at one PB), but most teams overweight this number relative to its actual impact.


**Requests.** Each PUT, GET, COPY, LIST, and DELETE costs a tiny amount. S3 in 2026 charges roughly:


- PUT/COPY/POST/LIST: 0.005 USD per 1,000 requests
- GET: 0.0004 USD per 1,000 requests


Tiny per request. Devastating at scale. Felix's experience: a streaming pipeline that PUTs one object per Kafka batch, where batches are small, is paying 5 USD per million events for storage requests alone. At 1 billion events per day that is 5,000 USD/day, or 150,000 USD/month, *just for PUT requests*, far more than the storage itself costs. The cure is batching, which we will return to in Chapter 10.


**Egress.** This is where vendor economics get serious. AWS, GCP, and Azure all charge for *data leaving the cloud* and most for *data leaving the region*:


- AWS in 2026: free for in-region transfers between most services and S3; about 0.09 USD/GB to the internet (after the first 100 GB/month free tier); 0.02 USD/GB to a different AWS region.
- Cross-cloud transfers (S3 → GCP, for instance) pay both the AWS egress and the GCP ingress (often free, but read the bill).
- **R2 charges zero egress.** This is Cloudflare's strategic differentiation. For workloads that read frequently from outside Cloudflare's network (multi-cloud analytics, cross-region pipelines, public datasets), R2 can be dramatically cheaper than the hyperscalers despite higher per-GB storage costs.


The 2026 rule of thumb: storage is cheap, requests are how the small-files trap eats you, egress is how multi-cloud architectures eat you. Optimize for all three, but if you have to pick one to optimize first, optimize the one most relevant to your workload: for streaming, requests; for multi-cloud, egress; for archives, storage.


## 3.4 Performance characteristics you have to design around


Object storage's performance is not "fast" in the latency sense; it is "scalable" in the throughput sense. Designing around it means understanding both numbers.


**Per-object latency.** A single GET against S3 has roughly 30-100 ms latency (cold) and 10-30 ms (warm, with TCP connection reuse). A single PUT for a small object is similar. Compared to local NVMe (sub-millisecond), this is slow. Compared to a remote database (single-digit milliseconds), it is also slow. You cannot use object storage for OLTP.


**Throughput.** Per-prefix throughput on S3 in 2026 is approximately 3,500 PUT/COPY/POST/DELETE per second and 5,500 GET/HEAD per second. Across many prefixes (and with intelligent prefix sharding for high-write workloads), aggregate throughput is essentially unlimited: multi-GB/sec to a single bucket from a single region is straightforward. This is why analytics works on object storage: per-request latency is bad, but parallel throughput is huge, and analytical reads are highly parallel.


**Range reads.** S3 supports HTTP `Range` headers. A reader can ask for bytes 1,000,000-1,500,000 of a 1 GB Parquet file and S3 returns just those bytes. Parquet's footer-first layout is designed for exactly this: the reader fetches the footer (with the column metadata) first, computes which row groups and which column chunks contain the answer to its query, and then issues parallel range reads for just those bytes. A query against a 50 GB Parquet table on S3 often reads only a few hundred MB.


**Multipart upload.** For objects larger than about 100 MB, the S3 best practice is multipart upload: the client splits the object into parts (5 MB-5 GB each), uploads them in parallel, and issues a CompleteMultipartUpload to commit. This is how Spark, Iceberg writers, and others move large files efficiently. The boundaries between parts have a request cost but allow parallelism and resumable uploads.


## 3.5 Consistency, finally


Before December 2020, S3 had "read-after-write consistency for new objects, eventual consistency for overwrites and deletes, and eventual consistency for list-after-write." The eventual consistency on listing was the killer for analytics: a writer would finish a job, a reader would list the output prefix, and get a partial list because the LIST hadn't caught up yet. People built workarounds (the S3Guard project in Hadoop, the Iceberg-pre-Iceberg manifest commit pattern).


After December 2020, S3 is strongly consistent across all operations: read-after-write, read-after-overwrite, read-after-delete, list-after-write. This is the single most important change for the lakehouse era. It means Iceberg's atomic-commit-via-metadata-file works correctly: the metadata pointer is updated with a conditional PUT, and either the new file exists (and is immediately visible to readers) or it doesn't.


GCS has had strong consistency since launch. Azure Blob is strongly consistent. R2 is strongly consistent. In 2026, every major object store you would consider for a new project is strongly consistent. If you read a blog post pre-2021 explaining how to work around eventual consistency, ignore it; the workaround is no longer needed.


## 3.6 The four objects stores compared


We will not draw a feature matrix; the matrices age too quickly. Instead, three observations.


**S3 is the default.** Most lakehouse documentation, most open-source connectors, most vendor integrations assume S3. If you have no specific reason to choose otherwise, you choose S3, and the rest of the ecosystem will work without surprises. S3's storage classes (Standard, Standard-IA, One Zone-IA, Intelligent-Tiering, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive) give you per-tier economics for everything from "queried every second" to "kept for ten years on tape."


**GCS and Azure Blob are first-class but different in detail.** Both are strongly consistent, both have similar storage class hierarchies, both have the same general performance characteristics. Operationally, GCS has the nicest IAM story (resource-level permissions are more flexible than S3's bucket policies), Azure Blob has the strongest hierarchical-namespace mode (Azure Data Lake Storage Gen2, ADLS Gen2, which presents object storage with optional real directory semantics). If you are already in GCP or Azure, use them; do not pay multi-cloud tax to put the data in S3.


**R2 (and Backblaze B2) are the egress disruptors.** R2 charges zero egress. For workloads where data is read from many places (multi-cloud, multi-region, public-dataset hosting, content delivery for downloads), the egress savings are real and large. R2's storage cost is lower than S3's; the difference is in per-request pricing structure (PUT is more expensive per 1,000 on R2), so the break-even depends on your read/write/egress ratio. For Driftwood's public-facing climate datasets, R2 is a real candidate; for Harborline's internal-only streaming data, it almost certainly isn't.


The 2026 default is: S3 for AWS-native workloads; GCS for GCP-native; Azure Blob for Azure-native; R2 when egress dominates. Do not multi-cloud your bytes without a specific reason; the egress cost will eat you.


## 3.7 Lifecycle policies and tiering


A storage class is per-object: you can have Standard objects and Glacier objects in the same bucket. A lifecycle policy is a rule that automatically transitions objects between classes based on age, prefix, or tags.


A canonical lifecycle policy for a lakehouse-style bucket might look like:


```
# Conceptual lifecycle policy, not specific to one provider
- prefix: bronze/
  rules:
    - after_days: 30
      transition_to: standard_ia
    - after_days: 180
      transition_to: glacier_instant_retrieval
    - after_days: 730
      transition_to: glacier_deep_archive
- prefix: silver/
  rules:
    - after_days: 90
      transition_to: standard_ia
    - after_days: 365
      transition_to: glacier_flexible_retrieval
- prefix: gold/
  rules:
    - after_days: 365
      transition_to: standard_ia
```


Bronze (raw, append-only landing data) gets aggressive tiering because you almost never re-read raw data after 30 days. Silver (cleaned, deduplicated) ages more gently. Gold (curated, frequently queried) stays warm longest.


Three lifecycle pitfalls that bite teams:


1. **Glacier retrieval cost and latency.** Glacier Deep Archive retrieval is approximately 0.02 USD/GB for standard (12-hour) retrieval and 0.0025 USD/GB for bulk (48-hour) retrieval — faster retrieval costs more, as is typical for AWS cold-storage tiers. (The 0.00099 USD/GB-month is the *storage* cost, not retrieval; a common source of confusion.) Glacier Flexible Retrieval is faster (minutes to hours) and pricier. Plan retrieval workflows; don't promise users that they can query 2-year-old data the same way they query last week.
2. **Minimum storage duration charges.** Many tiers have minimum durations (e.g., Standard-IA charges for at least 30 days even if you delete after 5). Don't lifecycle into IA tiers that you might then immediately delete.
3. **Per-object overhead.** Each object in Glacier has a small per-object metadata charge. For workloads with millions of tiny objects, this matters. The fix is *compact before archiving*: the same compaction discipline that benefits query performance also benefits archive cost.


### Common Misconception


A common assumption: "we should use Intelligent-Tiering for everything; it figures out the right class automatically." This is true and useful, but Intelligent-Tiering charges a per-object monitoring fee (about 0.0025 USD per 1,000 objects per month) and has its own minimum object size considerations. For a workload with hundreds of millions of small Parquet files (common in poorly-compacted lakehouses), the monitoring fee can dominate. Intelligent-Tiering is excellent for large objects with unpredictable access; it is not a free upgrade. Read the per-1,000-object pricing carefully.


## 3.8 The small-files trap


If there is one operational problem that bites lakehouse teams the most in 2026, it is the small-files trap. The mechanism:


1. A streaming pipeline writes one Parquet file per minute per partition.
2. Each file is small (a few MB, sometimes tens of KB).
3. After a year, the table has 525,600 files per partition just from the time dimension, plus more partitions from other dimensions.
4. Queries against the table now pay:
- **Server-side encryption at rest, always.** SSE-S3 (provider-managed keys), SSE-KMS (customer-managed keys), or SSE-C (customer-supplied keys). For most workloads SSE-KMS is the right answer; it gives auditability and rotation without operational pain.
- **TLS in transit, always.** Both AWS and GCP default to HTTPS; don't override.
- **Bucket policies + IAM at the resource level.** Avoid bucket-wide public access. Use prefix-level permissions for cross-team buckets. For Iceberg-with-catalog setups, the catalog can mediate access; the principal hits the catalog, the catalog issues short-lived credentials to the right S3 prefix.
- **Versioning on critical buckets.** Object versioning gives you "undelete" and protects against accidental overwrites. It also costs (you pay for the old versions until they're aged out). For lakehouse buckets, versioning is generally worth the cost; for bronze landing zones receiving immutable raw data, it is often not.
- **Object Lock for compliance.** S3 Object Lock (and equivalents) provides write-once-read-many (WORM) for objects, satisfying SEC 17a-4, FINRA, and similar retention regulations. Aisha uses this for Driftwood's regulatory-filing archive.


The PII / governance side of object storage (what gets stored, what gets masked, what gets deleted under right-to-be-forgotten) is governance discipline that Chapter 25 covers.


## 3.11 Exercises


### Concept Check


**Q1.** In your own words, distinguish block storage from object storage. Why is object storage the substrate for the lakehouse and not block storage?


**Answer:** Block storage exposes a virtual disk: blocks addressable by number, accessed via SCSI / NVMe / similar, with a filesystem (ext4, XFS) on top providing files, directories, and POSIX semantics. It is local to one VM at a time, fast for small reads, expensive per GB at scale, and operationally complex to share across machines. Object storage exposes an HTTP key-value API: each object has a key (path-like string), a value (bytes), and metadata. There is no filesystem, no rename, no random write: only PUT/GET/LIST/DELETE. It is globally accessible to any process with credentials and network, durable to eleven nines, cheap per GB at scale, and slow per request.


Object storage is the lakehouse substrate because the lakehouse demands four properties that block storage cannot deliver economically: decoupled storage and compute (the warehouse and the data scientist read the same files from different machines), multi-engine access (Spark, DuckDB, Snowflake all read the same files), scale to petabytes without provisioning matching compute, and operational simplicity (no disk replacement, no filesystem tuning). Block storage gives you POSIX and low latency but cannot scale-out across many readers without an intermediate distributed filesystem layer, and at petabyte scale that layer costs more in operations than the storage itself.


**Q2.** What changed in December 2020 about S3, and why was it important for the lakehouse?


**Answer:** S3 became strongly consistent for all operations, including LIST-after-WRITE. Before this change, a writer could finish writing files and a reader doing LIST on the same prefix might see a stale view, missing some of the new files. Workarounds (S3Guard, manifest files held outside S3) were required for analytics workloads that needed to atomically observe a set of files.


For the lakehouse this change was foundational. Iceberg's atomic-commit-via-metadata-file mechanism works by atomically updating a single small metadata file (with a conditional PUT) to point at the new set of data files. The mechanism requires that, once the metadata PUT succeeds, readers immediately see the new metadata and the data files it references. Before December 2020 this was not guaranteed, and Iceberg had to do extra work to compensate. After December 2020 the lakehouse table format's "atomic table swap" became as simple as the consistency model permits. Delta Lake, Hudi, and Iceberg all assume strong consistency from S3 in their 2026 designs, and that assumption has been valid since late 2020.


**Q3.** What is the "small-files trap" and what are the two ways to address it?


**Answer:** The small-files trap is the operational pathology where a lakehouse table accumulates many small data files (typically from streaming or frequent micro-batch writes), and queries against the table pay heavy per-file overhead: many LIST requests during planning, many GET requests during reading, much higher metadata processing time. A 10-second query against a well-compacted table can become a 10-minute query against a poorly-compacted one.


Two ways to address it: (1) **upstream batching** — write fewer, larger files at ingest time, so the table accumulates fewer small files in the first place. The constraint is latency: for true real-time pipelines the batch window is small and small files are inevitable. (2) **compaction** — schedule a background job (Iceberg's `rewrite_data_files`, Delta's `OPTIMIZE`, Hudi's clustering) that rewrites many small files into fewer large files (target 128-512 MB). Compaction is a maintenance discipline that has to be scheduled, monitored, and cost-modelled. Both are needed in practice: batching where latency allows, compaction where it doesn't.


**Q4.** Why does R2 charge zero egress, and when does this matter?


**Answer:** R2 charges zero egress because Cloudflare's business model is built on its CDN, and giving users free egress drives traffic across that CDN. It is a strategic differentiation, not a cost-of-goods choice; Cloudflare absorbs the egress cost as a customer-acquisition investment. The hyperscalers (AWS, GCP, Azure) charge egress because moving bytes between regions and out to the public internet has real bandwidth cost and because retaining the customer is the business model.


It matters when egress dominates your storage bill. Three typical scenarios: (a) multi-cloud architectures where compute lives in one cloud and storage in another: egress between clouds is several cents per GB and at TB-scale dominates everything else; (b) cross-region pipelines where data is read by many regions or by external customers; (c) public dataset hosting where lots of external users download. For these workloads R2 can be dramatically cheaper. For internal-only single-region workloads (most of what most companies do), egress is small and R2's marginally higher per-GB cost makes it slightly more expensive than S3 standard.


### Application Problems


**Q1.** Felix's Harborline streaming pipeline writes one Parquet file per second to S3, sharded by hour into partitions. Each file is about 50 KB. The table accumulates 86,400 files per day. Estimate the monthly cost of the PUT requests, and the *projected* monthly query cost from the small-files trap if the table is queried 1,000 times/day with each query scanning a 4-hour window.


Hint
PUTs are about 0.005 USD per 1,000. Per-query GETs cost about 0.0004 USD per 1,000 and the planner needs at least one GET per file in the window.


**Answer:** PUT cost: 86,400 PUTs per day × 30 days = 2.59 million PUTs/month × 0.005 USD/1,000 = **12.96 USD/month for PUTs alone.**


Query cost from the small-files trap: a 4-hour window holds 4 hours × 3,600 seconds × 1 file/sec = 14,400 files. The planner reads the footer of each (one GET per file), plus retrieves the relevant column chunks (additional GETs per file). At minimum 1 GET per file per query, that is 14,400 GETs per query × 1,000 queries/day × 30 days = 432 million GETs/month × 0.0004 USD/1,000 = **172.80 USD/month for GETs.** In reality, with multiple column-chunk fetches per file, the GET cost is several times this. The query latency is likely 30-60 seconds per query due to the per-file overhead, even though only 720 MB of data is being scanned.


The lesson: the GET (query) cost dominates the PUT cost in this design — the small-files trap hits read performance harder than write cost. The real fix is to write in batches (say, one Parquet file per minute instead of per second, giving 60× larger files and 60× fewer files). This drops both PUT cost and query overhead substantially, and adds a one-minute latency to the streaming pipeline. Whether Felix can afford that latency depends on his fraud-detection SLA; it is the central topic of Chapter 10.


**Q2.** Aisha's Driftwood satellite imagery archive holds 800 TB of imagery acquired between 2018 and 2026. Imagery from the last 30 days is queried frequently for active analytics; imagery 30-180 days old is queried occasionally; imagery 180 days to 2 years old is queried rarely but must remain accessible within minutes; imagery older than 2 years must be retained for 7 years for regulatory compliance but can take hours to retrieve. Design a lifecycle policy and estimate the monthly storage cost.


**Answer:** Lifecycle policy (S3):


- 0-30 days: Standard (0.023 USD/GB-month)
- 30-180 days: Standard-IA (0.0125 USD/GB-month)
- 180-730 days: Glacier Instant Retrieval (0.004 USD/GB-month)
- 730-2555 days: Glacier Deep Archive (0.00099 USD/GB-month)


Distribution estimate (assuming roughly uniform acquisition rate, so each day-band holds a proportional share of bytes; 800 TB total over 8 years = 100 TB/year, so each year is 1/8 = 12.5% of bytes):


- 0-30 days: 30/365 × 100 TB = 8.2 TB → 8,200 GB × 0.023 USD = **189 USD/month**
- 30-180 days: 150/365 × 100 TB = 41 TB → 41,000 GB × 0.0125 USD = **513 USD/month**
- 180-730 days: 550/365 × 100 TB = 150 TB → 150,000 GB × 0.004 USD = **600 USD/month**
- 730-2555 days: (1825/365) × 100 TB ≈ 500 TB → 500,000 GB × 0.00099 USD = **495 USD/month**
- Remainder up to 800 TB: roughly already covered (the breakdown is approximate)


Total monthly storage cost: approximately **1,800 USD/month**.


Compare to keeping everything in S3 Standard: 800,000 GB × 0.023 USD = **18,400 USD/month**. The lifecycle policy delivers roughly a 10× cost reduction, with the trade-off that retrievals from Glacier Deep Archive take up to 12 hours and incur per-retrieval costs. Aisha's regulatory-retrieval SLA must accommodate that retrieval latency.


Note: this is a back-of-envelope estimate. Production design would also account for request costs (small for archive workloads), minimum-duration charges (most tiers charge for ≥ 30 days of storage even if deleted early), and the per-object monitoring fees for Intelligent-Tiering if chosen instead. Compact the imagery (Parquet-with-blob-refs or Lance, see Chapter 19) before archiving for substantially better per-object cost.


**Q3.** Sneha is choosing where to store Talisman AI's corpus of 12 million court filings (averaging 5 MB each as PDFs, plus their extracted text), used for daily RAG retrieval. The corpus is read by the embedding pipeline (once per document at ingestion, occasionally re-read for re-embedding), the extracted-text store (frequently read by the RAG retrieval system), and the QA workflow (read by paralegals reviewing sources). Reads happen mostly from within AWS us-east-1, but the QA tool runs on Cloudflare Workers (i.e., outside AWS). Recommend a storage architecture.


**Answer:** Total raw corpus: 12 M × 5 MB = 60 TB of source PDFs. Extracted text and metadata (typically 5-15% of PDF size depending on extraction depth) adds 3-9 TB; embeddings (1,536-dim float32 × 12 M docs × maybe 20 chunks/doc = 60 GB per embedding model version, modest in storage but operationally significant).


Recommended split:


- **Source PDFs**: stored in S3 us-east-1 Standard for the first 90 days (active ingestion / re-extraction window), then lifecycle to Standard-IA. PDFs are read rarely after embedding, except when paralegals open the source document via the QA tool.
- **Extracted text and metadata**: stored in S3 us-east-1 Standard, queried frequently by the RAG system; small enough (&#x3C; 10 TB) that Standard's cost is acceptable.
- **Embeddings**: store in the vector index of choice (Chapter 16) plus a backup in S3 Standard for re-indexing. Embeddings are *the* artifact that gets touched most frequently and must be fast to read.
- **PDFs served to the QA tool**: serve via a presigned URL from S3, accelerated by CloudFront. Egress to the QA tool's Cloudflare Workers is the *one* place this architecture pays egress (Workers fetch from CloudFront, then through Cloudflare's edge to the paralegal's browser); the CloudFront → Internet egress is the cost. If QA traffic is high (every paralegal opens every retrieved document), consider mirroring the PDFs in R2 and serving them through Cloudflare Workers directly: R2 to Workers is free, eliminating that egress.


A key trade-off: mirroring PDFs across both S3 and R2 doubles the storage cost (about 1,400 USD/month for 60 TB in two stores) but eliminates per-paralegal-document-view egress. If QA traffic is 10,000 doc-views/day × 5 MB = 50 GB/day = 1.5 TB/month at 0.09 USD/GB egress = **135 USD/month**, the egress is *less* than the mirror's storage premium. In this case keep PDFs only in S3 with CloudFront. If QA traffic grows to 100,000 doc-views/day, the egress crosses 1,000 USD/month and the mirror starts to pay.


The discipline is the lesson: estimate the egress *before* deciding to multi-cloud the bytes; egress can be small enough that S3 + CDN is fine, or large enough that R2 is meaningfully cheaper. Don't multi-cloud by default.


### Think Deeper


**Q1.** The chapter frames object storage as having "won" against block storage for analytics. Is that framing complete? Where might block storage still be the right choice in 2026 for an analytics-adjacent workload? What about NVMe-over-fabric or computational storage as 2026-emerging alternatives?


**Discussion:** "Object storage won for analytics" is true in the broad-stroke 2026 sense and incomplete in the details. Block storage still wins where:


- **OLTP databases.** Postgres, MySQL, Cockroach, Spanner all run on block storage. Their workload is random access to small rows at low latency, which is the worst case for object storage.
- **The hot path of an analytical database engine.** ClickHouse, in particular, runs much faster reading from local NVMe than from S3. Many ClickHouse deployments use S3 as a tier (recent data on local NVMe, cold data on S3). The same is true of read-replicas of warehouses backed by SSD caches.
- **Spill / shuffle of distributed compute.** Spark's shuffle, Flink's keyed state, and similar workloads use local block storage as a working store. Pushing that to S3 is operationally feasible (S3 shuffle exists) but slower.
- **Workloads with high random-access patterns over moderate data sizes.** A 100 GB graph database reads 100K small lookups per second; that pattern destroys S3 economics on requests and on latency. Keep it on block storage.


Emerging alternatives in 2026: NVMe-over-fabric (NVMe-oF) lets you attach remote NVMe at near-local-NVMe latency, blurring the block/object line for high-performance workloads; some hyperscaler products (AWS instance storage, GCP local SSD, Azure ephemeral OS disks) push this further with high IOPS at machine-local latency. Computational storage (intelligent SSDs that can run filters server-side) is starting to appear in 2026 enterprise SKUs and is an interesting future-direction for hybrid block/compute, but it isn't broadly available yet. For the typical 2026 data engineering project, object storage is the substrate and block storage is the exception for specific high-latency-sensitive workloads.


**Q2.** Imagine that S3 raises its egress pricing by 50% next year. Which architectural patterns in 2026 data engineering get more expensive, and which become economically obsolete? What does this tell you about the strategic position of multi-cloud architectures?


**Discussion:** Multi-cloud analytics (compute in one cloud reading data from another) gets dramatically more expensive. So do cross-region pipelines, cross-cloud disaster recovery, and external-customer-facing data shares where the customer reads from another cloud. The economics of egress are the chief reason most companies are *de-facto* single-cloud for their data layer even if they are multi-cloud for compute or services. A 50% egress price hike would push more teams into intentional single-cloud architectures and would substantially increase the strategic value of R2.


What this reveals about multi-cloud strategy: multi-cloud is *not free* and its cost is mostly egress. Companies that say "we are multi-cloud" usually mean "we have services in multiple clouds, but our data is in one." True multi-cloud data (the same data accessible to compute in multiple clouds) is an explicit architectural choice with a real monthly bill, and the bill is the egress. The strategic implication is that as long as the hyperscalers charge meaningful egress, single-cloud lakehouses are the economic default, and any "we'll move clouds if vendor X gets too expensive" lock-in argument has to confront the migration egress cost: moving 1 PB out of AWS costs nearly 100K USD just in egress. That is real lock-in, not theoretical.


**Q3.** Object storage's API is intentionally narrow: PUT, GET, LIST, DELETE. Some have argued that data engineering would be better served by a richer API: atomic multi-object commits, native filesystem semantics on hierarchical namespaces, transactional rename. ADLS Gen2 (with hierarchical namespace) is one direction. Do you think the narrow API is a strength or a weakness for the lakehouse era? What would change if S3 added atomic multi-object commits as a first-class operation?


**Discussion:** The narrow API is a strength, at the cost of having forced an entire generation of table-format engineers to build the missing pieces on top. The strength is composability: every engine, every language, every library can implement the four verbs over HTTP, and they all interoperate. A richer API would have differentiated the cloud providers (each would have its own incompatible flavor), would have raised the bar for new entrants (a small team building a tool would have to implement more), and would have entrenched the providers as gatekeepers of the storage abstraction. The narrowness is exactly what made multi-engine lakehouses possible.


If S3 added atomic multi-object commits (say, "atomically PUT or replace the following set of objects, all-or-nothing"), the table formats would simplify substantially. Iceberg's manifest list and metadata-pointer atomic swap exists precisely because S3 doesn't have that operation. Snapshot isolation across multiple files would become a single API call. Some of the operational complexity of Iceberg (snapshot expiration, orphan-file cleanup) would soften.


But the table-format abstraction would still be useful: it does more than atomic commit (it tracks schema, statistics, partition specs, time travel, expected file layout). And the table formats are now broadly adopted; even if S3 added the operation, you would not rewrite Iceberg to drop it.


The deeper observation: when an abstraction is narrow enough to be implementable by anyone, the ecosystem grows above it. When it is rich, the ecosystem depends on it and locks in. The narrowness is the lakehouse era's gift, even though every individual engineer who has fought a small-files compaction job has cursed it.


## Chapter Summary


Object storage (PUT, GET, LIST, DELETE over HTTPS, eleven nines of durability, strong consistency since 2020, multi-engine readable, pay-per-byte plus pay-per-request plus pay-per-egress) is the lakehouse's substrate. Its narrow API is the platform that the entire modern data stack is built on top of. The economics have three dominant axes (storage, requests, egress); the performance pattern is "scalable parallel throughput, slow per request." Parquet is the file format that matches this pattern by design; the lakehouse's table formats sit one layer above. Lifecycle policies and tiering deliver order-of-magnitude cost savings if applied with care to avoid retrieval-latency, minimum-duration, and per-object-overhead surprises. The small-files trap is the most common operational pathology; the cure is compaction.


We took Felix's streaming-data PUT-cost reality and Aisha's archive-tier lifecycle as anchors. Sneha's mostly-read workload anchored the egress and CDN decisions.


The next chapter, Chapter 4, climbs one layer up the stack to the table format and the catalog: Iceberg has won the open-table-format war, Delta and Hudi still mean something in their respective niches, and the catalog choice (Polaris vs Unity vs Glue vs Nessie vs Lakekeeper) is the single most consequential decision the 2026 lakehouse architect makes. Aisha's voice carries Chapter 4.

© Socratopia — socratopia.app← PreviousThe Modern Stack Map: Storage, Compute, Catalog, Transform, Orchestrate, Govern, ServeNext →Iceberg Has Won (and What Delta + Hudi Still Mean): Open Tables and the Catalog Decision•*The narrow API is the lakehouse era's gift precisely because anyone can build above it. Next chapter we climb one layer up, into Iceberg's victory and the catalog decision that matters most. Want to take that step together?

Download FreeSocratopia · No reading required · No language barrier