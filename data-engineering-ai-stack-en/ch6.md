# Chapter 6: Partitioning, Clustering, Compaction: Lakehouse Performance Discipline


Three months after Driftwood shipped the satellite-tile Iceberg table from Chapter 4, Aisha was paged at 2 a.m. by an analyst who couldn't load a dashboard. The query that had run in 8 seconds at launch now took 12 minutes. Nothing about the workload had changed. The data hadn't grown surprisingly. What had grown was the *number of files* in the table, and the table's metadata was now bigger than the data the query needed to read. This chapter is the operational discipline that prevents that 2 a.m. page.


Three concepts that look similar and do different things: **partitioning** (how data is divided into per-value-range groups), **clustering** (how data within a partition is sorted to improve locality for predicates), and **compaction** (background maintenance that rewrites many small files into fewer large files). Get all three right and lakehouse performance is excellent. Get one wrong and you get Aisha's 2 a.m. page.


## 6.1 Partitioning, revisited and made precise


We saw partitioning briefly in Chapter 4. Now we go deeper because the operational consequences are dramatic.


**Partitioning** divides a logical table into per-value-range subsets, called partitions, each stored as a set of files in a distinct subdirectory. The partition value of each row is derived from a column (or a transform of a column). The query planner uses the partition predicates to *prune* (skip entire partitions whose values don't match).


Iceberg's hidden partitioning, recall, lets the partition spec define transforms:


- `identity(col)` — the partition value is the column value itself. Useful for low-cardinality columns like `region`, `tenant_id`.
- `bucket(N, col)` — hash the column value into one of N buckets. Useful for high-cardinality columns where you want even distribution and equality-predicate pruning.
- `truncate(N, col)` — for strings, the first N characters; for numbers, value rounded down to multiples of N. Useful for prefix-pruning of strings or coarse numeric ranges.
- `year(col)`, `month(col)`, `day(col)`, `hour(col)` — temporal transforms on a timestamp.


A partition spec is a list of partition fields, each combining a source column and a transform. The partition value of a row is the tuple of the transformed values.


### The four partition-spec sins


Most performance disasters in 2026 lakehouses trace to one of four partition-spec sins:


1. **Too granular.** `day(timestamp)` for a table with low per-day volume creates many small partitions with sparse data, inflating metadata cost and small-file count. The right answer for low-volume data is `month` or `year`.


2. **Too coarse.** `year(timestamp)` for a table with billions of rows per year means a query for "last 7 days" still reads a year's worth of partition metadata before pruning at the file level. The right answer is `day` or `hour`.


3. **Wrong axis.** Date-partitioning when the dominant query predicate is on a different dimension (like `customer_id`). The query has to scan many partitions because date doesn't prune on customer. The right answer is a bucket transform on the dominant predicate dimension.


4. **Too many dimensions.** A partition spec with five transforms creates a partition for every combination of values; with even moderate cardinality on each dimension, the partition count explodes and each partition holds tiny data. The right answer is usually 1-3 partition fields.


The LLM's default-to-daily is sin #1 or sin #3 depending on the table; we saw this in Chapter 4 with Driftwood's satellite-tile table.


## 6.2 The partition-cardinality rule of thumb


A useful heuristic: **target 1-10 GB of data per partition for analytical workloads.**


- Smaller than ~100 MB per partition: too many partitions, metadata overhead dominates.
- Larger than ~50 GB per partition: queries scanning the partition spend too much time reading data that pruning could have eliminated at finer granularity.


The sweet spot of 1-10 GB per partition gives metadata-light planning and reasonable per-partition scan time.


**A floor adjustment for metadata-only and thin-row tables.** The 1-10 GB sweet spot is for typical analytical workloads where per-row payload is 1-10 KB (event records with text, JSON, dense numerics). For tables where per-row payload is small (Driftwood's satellite-tile metadata table averages ~200 bytes per row) the floor relaxes to ~100 MB per partition. The reason: the metadata-overhead concern that drives the 1 GB floor is mostly per-file count, not per-partition byte volume; thin-row tables hit the per-file count limit at much smaller per-partition byte sizes. Driftwood's `bucket(8)` → 70 MB per partition is therefore just below the relaxed floor; `bucket(4)` → 140 MB sits within it. The satellite-tile example in §4.12 evolves toward `bucket(8)` for this reason.


To apply this rule: estimate your table's annual data volume, estimate the partition count from your spec, divide, and check the per-partition size is in range. If you're off by an order of magnitude, the spec is wrong.


For Driftwood's satellite-tile table from Chapter 4 (500M rows over 5 years, 2,880 partitions from `bucket(16) × month(60) × identity(3)`), each partition averages ~170K rows. At ~200 bytes per row that is ~34 MB per partition. Based on observed query telemetry over the first 6 months, the per-partition sizing here is one tuning iteration from optimal; the original spec from Ch.4 §4.10 was the correct v1 given pre-production information. `bucket(8)` instead of `bucket(16)` would double the per-partition size to ~70 MB; `bucket(4)` would land near ~140 MB. The trade-off (fewer buckets means more partitions hit by a query that doesn't filter on `tile_id`) is exactly the kind of decision worth revisiting once telemetry exists.


## 6.3 Clustering: order within a partition


Partitioning prunes at the partition level. *Clustering* (also called sorting) optimizes within a partition: data files are sorted by one or more columns, so range predicates on those columns prune at the file level.


Iceberg has two related concepts:


- **Write order.** When writers write to a table, they sort the data by the specified columns before writing. The data files end up with overlapping but mostly-monotonic ranges of the sort columns.
- **Sort order.** Recorded on the table, declares "data files in this table should be sorted by these columns." The compactor uses this when rewriting files.


For a query `WHERE event_time >= '2026-04-01' AND event_time &#x3C; '2026-04-02'` against a table sorted on `event_time`, the planner uses the per-file min/max statistics to skip files whose `event_time` range doesn't overlap.


### Z-order and space-filling curves


For tables with two or more frequently-filtered columns, **Z-order** clustering (and related space-filling curves like Hilbert order) sorts data so that the per-file min/max statistics are tight on *both* dimensions simultaneously. Without Z-order, a sort on `(a, b)` clusters tightly on `a` but spreads on `b`; with Z-order, both `a` and `b` cluster.


In 2026, Delta Lake has first-class Z-order support; Iceberg supports Z-order via the rewrite-files maintenance operation in Spark; Snowflake has its own automated clustering. The trade-off: Z-order is more expensive to compute than a simple sort and the benefit only materializes for queries that filter on both columns. Use it when you have two-or-more-dimension query patterns; stick with simple sort for single-column patterns.


## 6.4 Compaction: the maintenance discipline


Compaction is the background operation that rewrites many small data files into fewer larger ones. It is the single most underappreciated operational discipline in 2026 lakehouses.


The mechanism: a maintenance job scans the table's manifests, identifies sets of small files within a partition, and rewrites them into a smaller set of larger files. Iceberg has `rewrite_data_files`; Delta has `OPTIMIZE`; Hudi has clustering and compaction primitives. All three work similarly.


A typical Iceberg compaction job:


```
table.maintenance.rewrite_data_files(
    target_file_size_mb=512,
    min_file_size_mb=128,
    max_file_size_mb=2048,
)
```


This rewrites any file smaller than 128 MB into output files targeting 512 MB. The threshold and target are tunable; defaults are reasonable for most analytical workloads.


### When to run compaction


Three common cadences:


1. **Continuous compaction.** A long-running job watches for new small files and rewrites them on a 5-15 minute cycle. Pays off when streaming pipelines write small files continuously and queries can't tolerate the small-files trap.


2. **Hourly or daily compaction.** A scheduled job runs every hour or day and rewrites accumulated small files. Pays off for batch pipelines where the small-file accumulation is predictable and queries don't run during the maintenance window.


3. **Event-driven compaction.** A trigger watches manifest changes and starts compaction when file counts exceed a threshold. Pays off for irregular workloads.


The right cadence depends on (a) write pattern, (b) query latency requirements, (c) compute budget for compaction.


### Compaction cost


Compaction is not free. Each compaction operation reads the small files, sorts them (if a sort order is defined), and writes the larger files. The work is roughly proportional to the data volume being compacted. For a streaming pipeline writing 100 GB/day, compaction reads and writes ~100 GB/day of data; on cloud compute that is real money.


A common 2026 anti-pattern is "compact aggressively, all the time." If you compact every hour and the compaction takes 45 minutes of cluster time, you're paying for a lot of compaction relative to data volume. Compact at the cadence that matches your query latency tolerance: for dashboards that tolerate 1-hour-old data, hourly compaction is more than enough; for analyst exploration that doesn't care if the most recent 4 hours have small files, daily compaction is fine.


### Common Misconception


Many teams think "more compaction is better." Compaction reduces query overhead from small files; it does not improve queries that were already fast. Over-compaction wastes compute and (if you have very large compacted files) can actually hurt parallelism: a query that wants to read in 100 parallel chunks but finds only 10 files each at 5 GB has to either chunk within files (which works for Parquet's row groups) or fall back to lower parallelism. The right target file size is 128-512 MB for most workloads; bigger files are rarely better and sometimes worse.


## 6.5 Snapshot expiration and orphan-file cleanup


Two related maintenance operations that often get neglected:


**Snapshot expiration.** Every commit produces a snapshot; old snapshots accumulate. After a configured retention period (often 7-90 days), old snapshots can be expired. Expiring a snapshot doesn't delete the data files immediately; it removes the snapshot from the table's history. Once the data files are no longer referenced by any retained snapshot, they become candidates for cleanup.


```
table.maintenance.expire_snapshots(
    older_than_timestamp=datetime.now() - timedelta(days=30),
    retain_last=5,
)
```


Run weekly (or daily for high-write tables). Without expiration, the metadata file count grows without bound; queries spend more time reading metadata; storage cost grows.


**Orphan-file cleanup.** When a write fails partway through or a snapshot is expired, the data files written for that snapshot can become orphans (present in storage but referenced by no current or retained snapshot). Iceberg has `remove_orphan_files` which scans the data directory and the manifest references, identifies orphans, and deletes them.


```
table.maintenance.remove_orphan_files(
    older_than_timestamp=datetime.now() - timedelta(days=3),
)
```


The `older_than` guard prevents deleting files that are currently being written or are too new to be safely considered orphan. Run weekly or monthly.


Skipping either operation has cumulative cost. Aisha's 2 a.m. page was caused in part by missing snapshot expiration: the accumulated metadata across 90 retained snapshots had grown to ~50 MB of manifest-list files; combined with per-snapshot metadata pointers, the planner was reading hundreds of MB of small-file metadata for each query under snapshot-aware planning.


## 6.6 The relationship to streaming pipelines


The hardest cases for partitioning and compaction are streaming pipelines. Felix's Harborline streams customer-event CDC from Kafka into Iceberg at high frequency. Per Chapter 3, writing small files frequently is expensive (many PUTs) and creates the small-files trap.


The 2026 pattern for streaming-into-Iceberg:


1. **Buffer at the writer.** Stream into a writer (Flink, Spark Structured Streaming, custom) that buffers events for 1-5 minutes and writes one file per partition per flush. This trades latency for fewer files.


2. **Continuous compaction in a separate job.** Every 15 minutes or so, run a compaction job that picks up the buffered files and rewrites them at the target file size. The compaction lag determines query freshness: queries that read fresh data see the small files; queries against older data benefit from compaction.


3. **Two-tier reading.** Some 2026 architectures route fresh-data queries to the streaming engine (which has its own state, like RocksDB or memory tables) and historical queries to the lakehouse. This decouples the streaming latency from the lakehouse compaction lag entirely.


The point is that streaming pipelines need an *explicit* compaction strategy; relying on the writer to produce target-sized files is unrealistic because that demands batches large enough to hit the target, which contradicts low-latency streaming.


## 6.7 Worked example: Driftwood's satellite-tile table, three months in


Back to Aisha. Three months after launch, the satellite-tile table has:


- 25M rows ingested (about 300K/day × 90 days).
- ~12,000 data files, averaging 2-3 MB each. Small.
- 90 snapshots (one per daily ingest, no expiration configured).
- Manifest list growing.


The dashboard query that prompted the page: "satellite tiles ingested in the last 7 days, quality grade A, for a specific bounding box."


The planner's cost:


1. Read table metadata (`metadata.json`).
2. Read the manifest list of the current snapshot.
3. Prune manifests by partition predicates (saves most, but already paid for the read).
4. Read manifests of surviving partitions (~5 MB each, ~20 surviving manifests for 7-day window).
5. Prune data files by per-file stats.
6. Read surviving Parquet files (the actual work, ~200 MB).


**What actually grows with 90 unexpired snapshots.** Three things:


1. **The `metadata.json` itself.** Each retained snapshot adds ~3-5 KB of snapshot-pointer JSON to the table's metadata.json. After 90 retained snapshots, metadata.json has grown from ~10 KB to ~300 KB. The planner reads metadata.json on every query, so the per-query metadata-read cost has grown 30×; in absolute terms still small (a few hundred milliseconds added to query planning) but visible at scale.


2. **Physical storage for old `snap-N-*.avro` manifest-list files.** Each retained snapshot keeps its manifest-list file on disk (typically 50-200 KB). At 90 retained snapshots that is ~10 MB of small files in the metadata directory, not read during normal queries but consuming object-storage requests on every LIST operation and complicating maintenance.


3. **Time-travel query cost.** Readers issuing `AS OF VERSION N` or `AS OF TIMESTAMP T` queries traverse the *old* snapshot's manifest list and old manifest files directly. Without expire_snapshots cleanup, this cost grows linearly with retained snapshots; with cleanup, time-travel reads are bounded by whatever expiration policy you ship.


Aisha's 2 a.m. page was driven by (1) — the metadata.json was readable but the planner round-trip was eating most of the per-query budget — combined with the planner traversing the data-file statistics in *current* manifests where compaction had also fallen behind (small files = many manifest entries to scan for pruning).


**Per-factor attribution for Aisha's 12-minute regression**: the metadata.json growth alone added ~300 ms per query plan (30× growth in JSON parse cost; negligible standalone). The dominant cost was the **current snapshot's manifest list traversal** — without compaction the current snapshot contained ~10K data files, and each data file's per-column statistics had to be parsed during predicate pushdown evaluation. At ~50 KB of statistics per file × 10K files = ~500 MB of statistics data read during planning, on top of the ~3 MB of metadata.json itself. Once compaction reduced the current-snapshot data files from 10K to ~500 (a 20× reduction), the per-query planning cost dropped from ~11 minutes back to ~30 seconds. The snapshot-expiration cleanup contributed only a small additional gain (the manifest-list traversal for current snapshot was always done; expiration just prevented future readers of historical snapshots from paying the same cost).


### The fix


Three things, in order:


1. **Expire old snapshots immediately.** Configure `history.expire.min-snapshots-to-keep=5` and `history.expire.max-snapshot-age-ms=7*86400*1000` (7 days). Run `expire_snapshots`. This shrinks `metadata.json` back from ~300 KB to ~30 KB and drops the per-query planning round-trip accordingly; it also reclaims the ~10 MB of `snap-N-*.avro` manifest-list files for expired snapshots.


2. **Compact small files.** Run `rewrite_data_files` with target file size 256 MB. The 12,000 small files become ~120 files (assuming 25 GB of data total). Per-file metadata overhead drops 100×.


3. **Clean up orphans.** Run `remove_orphan_files` after the rewrite. Compaction produced new files; the old small files are now unreferenced (unreferenced by the current snapshot; the expired snapshots already lost their references). Clean them up to reclaim storage.


After all three, the query that took 12 minutes ran in 4 seconds: *faster* than the 8 seconds at launch, because the compacted files have larger row groups and better column stats.


### The discipline going forward


Aisha added three things to the maintenance plan:


1. **Continuous compaction** — every 15 minutes, rewrite files smaller than 128 MB.
2. **Daily snapshot expiration** — keep 30 days of snapshots, 100 minimum.
3. **Weekly orphan-file cleanup** — sweep files older than 3 days.


All three run as Airflow DAGs. Cost (compute for the maintenance): about 20 USD/day for the satellite-tile table. Far less than the alternative of degraded queries and 2 a.m. pages.


## 6.8 Exercises


### Concept Check


**Q1.** Distinguish partitioning, clustering, and compaction. What does each optimize, and what does each cost?


**Answer:** **Partitioning** divides the table into per-value subsets; queries that filter on the partition columns prune entire partitions. It optimizes for *coarse-grained pruning*. It costs metadata (more partitions = more manifests to plan over) and write-time complexity (writers route data to the right partition).


**Clustering** (sort order) orders data within a partition by specified columns, so per-file min/max stats are tight on the sort columns; queries with range predicates on the sort columns can skip files within partitions. It optimizes for *fine-grained pruning within a partition*. It costs compute at write or compaction time (sorting requires shuffles) and only benefits queries that match the sort columns.


**Compaction** rewrites many small files into fewer large files. It optimizes for *metadata overhead reduction* (fewer files = less planning, fewer S3 requests). It costs compute (read + sort + write) and storage briefly during the rewrite.


All three are complementary: partitioning gives coarse pruning, clustering gives within-partition pruning, compaction keeps file counts manageable. Used together they keep queries fast as data grows.


**Q2.** What is the "1-10 GB per partition" rule of thumb, and why?


**Answer:** Target 1-10 GB of data per partition. Below ~100 MB, partition metadata overhead (manifest entries, planning cost) starts to dominate the per-partition scan time, and partition count grows linearly with table size in a way that becomes unwieldy. Above ~50 GB, scanning a partition that hasn't been pruned takes too long compared to what finer-grained partitioning could prune. The 1-10 GB sweet spot gives metadata-light planning and reasonable per-partition scan time, and is achievable for most analytical workloads with 1-3 partition fields chosen for the dominant query predicates.


The rule is a heuristic, not a law. Workloads with very high query selectivity (always filtering down to one customer or one day) can tolerate smaller partitions because the selected partitions are small in count. Workloads with very large scans can tolerate larger partitions because the per-partition scan cost is amortized across many queries. The rule is the starting point for design and the trigger for review.


**Q3.** Why is "compact more" not always better?


**Answer:** Compaction reduces query overhead from small files, but it does not improve queries that were already fast. Over-compaction wastes compute on rewrites that don't change query performance. Worse, if you compact files larger than ~512 MB, you can start to hurt parallelism: a query that wants to read 100 parallel chunks finds only 10 files at 5 GB each and either has to chunk within files (works for Parquet row groups, but not perfectly) or falls back to lower parallelism.


The right cadence is determined by the *query latency tolerance*: if your queries are fine with 1-hour-old data being slightly slower, hourly compaction is enough. If they need fresh data to be fast, continuous compaction. The right target file size is 128-512 MB for most workloads; bigger is rarely better.


**Q4.** What is snapshot expiration and why is skipping it a 2 a.m. page waiting to happen?


**Answer:** Snapshot expiration removes old snapshots from the table's history; without expiration, snapshots accumulate indefinitely. Each snapshot carries a manifest list (a metadata file listing the manifests in that snapshot); the table's metadata file lists all retained snapshots. The query planner has to traverse this metadata to find the current snapshot's manifest list.


When snapshots aren't expired, the table's metadata grows linearly with the number of commits. Aisha's case was 90 commits accumulated in 3 months without expiration; the manifest list (which the planner has to read) had grown to 50 MB. Queries that should have read kB of metadata were reading tens of MB. Eventually the metadata read dominates the query time, queries get slow, and someone gets paged.


The fix is to schedule snapshot expiration. The cost is trivial (`expire_snapshots` is a metadata operation that completes in minutes), and the benefit is preventing exactly the kind of degradation that bites in production.


### Application Problems


**Q1.** Felix's Harborline streaming pipeline writes one Parquet file per minute per partition, with the partition spec `month(event_time) × bucket(64, customer_id)`. Each file is about 2 MB at write time. The pipeline runs 24/7. Design a compaction strategy: cadence, target file size, and the trade-off you're making.


**Answer:** Volume: 60 files/hour/partition × 24 hours × ~64 buckets × ~30 days = ~2.7M files per month of accumulation. Per-file size ~2 MB → ~5.4 GB per partition per month. Target file size of 256 MB → about 21 files per partition per month if fully compacted.


Compaction strategy:


- **Continuous compaction at 15-minute cadence.** A compaction job runs every 15 minutes, scans partitions for files smaller than 128 MB, and rewrites them at 256 MB target. This keeps the active partitions in good shape with at most a 15-minute window of small files.
- **Per-job batch size.** Target compacting one partition per job invocation to bound the per-job cost; multiple jobs can run in parallel if needed.
- **Resource sizing.** Each compaction is rewriting ~64 buckets × 4 files (15 minutes' worth) = 256 small files per partition cycle, ~512 MB of data total. A modest Spark or Flink job per cycle.


Trade-off: query latency vs compaction cost. Continuous compaction costs compute that runs even when there's no query pressure. The alternative (daily compaction) is cheaper but means active partitions hold ~1,440 small files for most of the day, and dashboard queries against fresh data are slower. For Felix's workload (fraud-feature dashboards that need fresh data), continuous compaction is worth the compute cost. For a workload where dashboards always look at yesterday's data, daily compaction is more cost-effective.


Add: snapshot expiration weekly (keep 14 days, ~1,344 snapshots), orphan-file cleanup weekly.


**Q2.** Aisha's Driftwood satellite-tile table from Chapter 4 has the partition spec `bucket(16, tile_id) × month(acquisition_time) × identity(satellite)`. After 6 months of production, she observes that 80% of queries filter on `bbox` (bounding box) and `acquisition_time`; 15% filter on `tile_id`; 5% filter on `satellite`. The bbox queries are slow because each touches many files within the matching `month × satellite` partitions. Recommend a clustering / sort-order change.


**Answer:** The partition spec already serves the time and satellite axes; it doesn't serve `bbox` because `bbox` isn't in the spec (and shouldn't be, as bounding boxes are multi-dimensional and don't fit single-column transforms). Within the matching partitions, files are unsorted on the latitude / longitude axes, so per-file min/max on lat/lon are wide, and the planner can't prune files by `bbox`.


Recommendation: add a sort order on `(bbox.lat_min, bbox.lon_min)`, then have the next compaction pass sort files accordingly. Within each `bucket × month × sat` partition, files will then cluster tightly on lat/lon; the per-file min/max on those columns will be tight, and bbox predicates will prune effectively.


For deeper improvement, consider **Z-order on `(bbox.lat_min, bbox.lon_min)`** instead of simple sort. Z-order ensures both dimensions cluster simultaneously, where simple sort on `(lat, lon)` clusters tightly on lat but spreads on lon. For two-dimensional spatial queries (which bounding-box queries are), Z-order is the better choice. Iceberg supports Z-order via the rewrite-files maintenance operation in Spark; the next compaction can be configured to apply it.


Trade-off: Z-order is more expensive to compute than a simple sort, and the benefit only materializes for two-dimensional queries. For Driftwood's 80%-bbox workload, the benefit pays back. Schedule one compaction pass with Z-order configured; subsequent continuous compaction can use simple sort, and a weekly maintenance pass re-Z-orders if drift becomes meaningful.


**Q3.** A team's lakehouse table has grown from 100K files to 4M files over a year, with snapshots growing accordingly. They report queries taking minutes longer than they did six months ago, even queries that read tiny data. Walk through the diagnostic and the remediation plan.


**Answer:** Diagnostic:


1. **Inspect the table's metadata.** Run `SELECT count() FROM table.snapshots`, `SELECT count() FROM table.manifests`, `SELECT count() FROM table.files`. If snapshot count is in the thousands and manifest count is in the tens of thousands, metadata overhead is the smoking gun.


2. **Time a representative query and profile it.** Most engines have query profiling that shows time spent in planning (metadata reading) vs execution (data reading). If planning is the dominant cost on a query that reads little data, the diagnosis is confirmed.


3. **Check the maintenance jobs.** Have `expire_snapshots`, `rewrite_data_files`, and `remove_orphan_files` been running? If not, you have found the root cause.


Remediation:


1. **Expire snapshots aggressively** to drop the manifest-list size. Configure the table to keep, say, 30 days of snapshots; run `expire_snapshots` immediately. This is the highest-impact, lowest-risk first step.


2. **Compact data files** with `rewrite_data_files` at target 256 MB. 4M files at small size become ~200K files at target size: 20× reduction in file count, similar reduction in per-file metadata.


3. **Clean up orphans** after the compaction settles.


4. **Schedule** all three as ongoing maintenance jobs. Continuous (15-minute) compaction, daily snapshot expiration, weekly orphan cleanup.


5. **Re-time the query** to confirm the improvement.


A typical recovery from this state takes a few hours for the initial cleanup pass and a few days of continuous maintenance to stabilize. Cost: the rewrite reads and writes all the data, so for a multi-TB table this is meaningful compute, but it is one-time. Ongoing maintenance cost is small.


The underlying lesson: lakehouse maintenance is not optional. The warehouse hid these operations; the lakehouse exposes them. The team that owns the table also owns the maintenance.


### Think Deeper


**Q1.** This chapter argues that lakehouse maintenance is a real operational discipline. Make the case that this is a *strategic advantage* for lakehouse adopters, not just an operational burden. What kinds of teams benefit from owning their maintenance, and what kinds suffer for it?


**Discussion:** The case for advantage: owning maintenance means owning the *cost-performance trade-offs*. A warehouse hides compaction inside its bundled compute charge; you can't tune the trade-off, because you don't see the dial. A lakehouse exposes the trade-off (more compaction = better query latency, higher compute cost) and lets you tune it for your workload. For a team with strong infrastructure expertise and workloads that genuinely benefit from non-default trade-offs (very high write rate, very large scan queries, unusual cardinality), this control is a strategic advantage: you can spend X USD/month on compaction and save Y USD/month on query compute, where the warehouse would have made the choice for you and you couldn't have improved it.


The teams that benefit: large engineering organizations with strong data platform teams, at scales where the lakehouse cost savings justify the operational investment. The teams that suffer: small teams that adopt the lakehouse because it's fashionable, then discover they're running production maintenance jobs they don't fully understand, and that nobody has the time to tune.


The honest 2026 read: the lakehouse is the right architecture at scale; the warehouse is the right architecture at small to moderate scale (under, say, 100 TB) where the per-byte cost difference doesn't justify the operational investment. The crossover is somewhere between 100 TB and 1 PB depending on workload. Teams should make the choice based on where they actually are, not where they imagine they will be in three years.


**Q2.** The "compact more is better" anti-pattern in §6.4 is a real failure mode. Generalize it: what is the underlying psychological or organizational tendency that produces it? Where else in 2026 data engineering does this same pattern appear?


**Discussion:** The underlying pattern is "more discipline = more better": the belief that more of the activity associated with quality leads to more quality. It's a kind of cargo-cult thinking: compaction makes queries faster, so more compaction must make queries even faster. The reality is that compaction has a sweet spot, beyond which it costs without benefit.


Other 2026 instances of the same anti-pattern:


- **"More tests = better data."** More dbt tests aren't always better; redundant tests add maintenance cost without catching new bugs, and noisy tests get muted (Chapter 24).
- **"More lineage = better lineage."** Excessive lineage emission can drown the consumer in events that have no actionable signal (Chapter 21).
- **"More contracts = safer."** A contract on every column for every table is unmaintainable; contracts should be on the fields that matter (Chapter 23).
- **"More observability = healthier system."** More dashboards, more metrics, more alerts: past a certain point, the team can't respond to all the alerts, and the alerts get ignored, and the system is no safer (Chapter 21).


The discipline is the same in each case: pick the operation, identify the sweet spot, run at the sweet spot, monitor for drift. Optimization without measurement produces theater. The anti-pattern is to default to "more activity = more virtue" when the right answer is "right amount of activity, in the right places, with measurement."


**Q3.** A team is deciding whether to invest engineering time in tuning their partition spec vs investing engineering time in better query authoring. If they had to pick one, which should they pick first, and why?


**Discussion:** Pick query authoring first. The reason is leverage: a partition spec change benefits all queries; a query rewrite benefits one query. But a *bad partition spec* is a ceiling on all queries; even excellent query authoring can't prune past what the partition spec allows. So there's a partial order: if the partition spec is reasonable, query authoring delivers more incremental value; if the partition spec is bad, fix it first.


The honest sequence:


1. **Audit the partition spec for the dominant workloads.** If it's clearly wrong (date-only on a customer-id workload, too granular, too coarse), fix it first.
2. **Audit the most expensive queries.** Bad queries (no predicate pushdown, unnecessary joins, missing column selection) often cost 5-10× more than well-written ones. Tune the top 10 expensive queries.
3. **Add clustering / sort order** for the dominant secondary-predicate columns. Often a 2-5× win.
4. **Establish compaction discipline.** Often a 2-3× win.
5. **Revisit the partition spec** with production query telemetry. After 6 months of operation, you know which spec changes would help most.


Most teams over-invest in (1) before they have query telemetry, and under-invest in (2). The discipline is to be honest about which is the actual bottleneck in your stack.


## Chapter Summary


Partitioning, clustering, and compaction are the three operational disciplines that separate well-operated lakehouses from struggling ones. Partitioning prunes at the partition level; clustering prunes within partitions; compaction keeps file counts manageable so metadata overhead doesn't dominate. The 1-10 GB-per-partition rule of thumb is the starting point; the four partition-spec sins (too granular, too coarse, wrong axis, too many dimensions) cover most of the failure cases. Compaction has a sweet spot; more is not better.


Snapshot expiration and orphan-file cleanup are the maintenance operations most often neglected, and Aisha's 2 a.m. page was largely caused by neglecting them. Schedule all three (compaction, expiration, cleanup) as ongoing jobs; cost is modest; benefit is preventing the kind of degradation that bites in production.


We worked through Driftwood's satellite-tile table's three-month recovery: expire snapshots, compact files, clean up orphans, schedule all three. We also walked the streaming-pipeline pattern (continuous compaction in a separate job, two-tier reading for fresh vs historical) that handles the hardest case.


The **Part II Lineage Check**: at this point in the book, Thread B (the customer-event dataset from Harborline) has not been introduced; that happens in Chapter 9 when Felix's CDC pipeline begins. For Part II the lineage object is Aisha's satellite-tile table: Iceberg in S3, governed by Polaris, partitioned `bucket(16, tile_id) × month(acquisition_time) × identity(satellite)`, sort order on `(bbox.lat_min, bbox.lon_min)` (Z-order), with continuous compaction, 30-day snapshot retention, and weekly orphan cleanup. The contract on the table includes `tile_id`, `acquisition_time`, `satellite`, `bbox`, `quality_grade`, `asset_uri` as required fields; downstream consumers depend on these and breaking changes require Aisha's approval. We will reference this object again in Chapter 19 (multimodal data engineering) and Chapter 25 (PII / governance; the `provenance` field has license terms relevant to redistribution).


The next chapter, Chapter 7, takes a different turn: away from the lakehouse for a moment, into the single-node renaissance. Arrow, DuckDB, Polars, and Daft have made "the right answer for analytical workloads under about 1 TB is one good laptop" a serious, defensible 2026 claim. Jordan Tigani's "big data is dead" thesis and Wes McKinney's Arrow ecosystem anchor it.

© Socratopia — socratopia.app← PreviousTime-Series and Telemetry Storage: ClickHouse, TimescaleDB, InfluxDB, and the Observability-Data CrossoverNext →Arrow, Polars, DuckDB, Daft: The Columnar Interchange Layer and the "Big Data Is Dead" Reality•*Aisha's three-month rescue plan boils down to scheduling all three maintenance jobs as ongoing work, not heroics. Want to walk through your own table together and see whether it's heading toward a 2 a.m. page?

Download FreeSocratopia · No reading required · No language barrier