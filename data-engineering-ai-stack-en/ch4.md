# Chapter 4: Iceberg Has Won (and What Delta + Hudi Still Mean): Open Tables and the Catalog Decision


Aisha was at lunch on the day Snowflake announced Apache Polaris. By the time she got back to her desk an hour later, three Slack channels were already arguing about it: one calling it the end of vendor lock-in, one calling it a power play disguised as openness, and one (predictably) calling it "yet another catalog." She let the threads burn for a day, then wrote a quiet two-page memo to the Driftwood architecture group titled "Iceberg has won the open-table-format war for new multi-engine projects, and the catalog is the next consequential decision." This chapter is the long form of that memo.


Iceberg has won the open-table-format war. The marketing battles continue (Databricks still ships Delta as its native format, with selective interoperability), but the gravity of the ecosystem (the engines, the catalogs, the cloud-vendor reads, the AI-stack data integrations) has aligned around Iceberg in a way that is no longer reversible. This chapter does four things. First, it walks the Iceberg specification carefully enough that you can read a manifest file. Second, it positions Delta Lake and Apache Hudi against Iceberg with honest niches. Third, it compares the catalog landscape (Polaris, Unity, Glue, Nessie, Lakekeeper) across eight dimensions you will recognize from your own pending decision. Fourth, it walks Driftwood's worked example end-to-end: an Iceberg table for satellite-tile metadata, built with schema evolution, time travel, hidden partitioning, and bucket transforms, and we name the LLM-generated partition spec that would have been wrong.


## 4.1 The shape of an Iceberg table


An Iceberg table is, at its abstract level, a sequence of *snapshots*. Each snapshot is a complete, immutable view of the table at one point in time. A commit produces a new snapshot. The "current" version of the table is the latest snapshot.


Concretely, an Iceberg table on object storage is a tree of files:


```
s3://bucket/warehouse/my_table/
├── metadata/
│   ├── v1.metadata.json        # table metadata (current schema, partition spec, snapshot list)
│   ├── v2.metadata.json
│   ├── ...
│   ├── snap-0001-abc.avro      # manifest list for snapshot 1
│   ├── snap-0002-def.avro
│   ├── ...
│   ├── manifest-0001-aaa.avro  # manifest file (lists data files + their statistics)
│   ├── manifest-0002-bbb.avro
│   ├── ...
└── data/
    ├── part-00001.parquet
    ├── part-00002.parquet
    └── ...
```


Three levels of metadata sit between "snapshot" and "row":


1. **Table metadata file (`vN.metadata.json`).** Plain JSON. Contains the current schema, the partition spec, the sort order, the list of snapshots, the current snapshot ID, table properties (compression, write parallelism, retention). One per snapshot generation.


2. **Manifest list file (`snap-N-*.avro`).** Avro. For one snapshot, it lists the manifest files that constitute the snapshot, plus per-manifest summary statistics (file count, partition value ranges, deleted-rows count). One per snapshot.


3. **Manifest file (`manifest-N-*.avro`).** Avro. For one manifest, it lists the data files (Parquet, ORC, or Avro) and per-data-file statistics: file path, file size, row count, per-column min/max/null counts, partition values. One manifest typically holds 1,000-10,000 data files.


This three-level structure is the basis of Iceberg's query performance. When a query against the table runs:


1. Reader fetches the table metadata file (one small JSON read).
2. Reader fetches the manifest list for the current snapshot (one small Avro read).
3. Reader prunes manifests based on the partition predicate (cheap; manifest list summarizes per-manifest partition ranges).
4. Reader fetches surviving manifests (a few small Avro reads).
5. Reader prunes data files based on partition + column predicates (cheap; manifest holds per-file stats).
6. Reader fetches surviving data files (Parquet range reads).


The cost is *metadata-heavy at the top, data-light at the bottom*. A query that prunes well reads a few kB of metadata and only the data it actually needs. This is the lakehouse's payoff over a directory-of-Parquet-files lake: pruning happens via metadata, not via S3 listing.


### Definition: Iceberg snapshot


An Iceberg **snapshot** is an immutable, transactionally-consistent view of the table at one logical point in time, identified by a snapshot ID and a timestamp. Every commit produces a new snapshot. Snapshots can be read by ID (`SELECT * FROM t.snapshots`) or by timestamp (`SELECT * FROM t FOR TIMESTAMP AS OF '2026-04-01 10:00:00'`). Old snapshots are retained until expired by a maintenance operation; they enable time travel, rollback, and incremental reads.


### Definition: Hidden partitioning


Iceberg's **hidden partitioning** decouples the *partition column* from the *user-facing column*. Instead of forcing the user to filter on a derived column (`WHERE date_partition = '2026-04-01'` in addition to `WHERE event_time = ...`), the partition spec defines a *transform* from a base column to a partition value (`partition by bucket(16, customer_id)` or `partition by day(event_time)`). The user filters on the base column; the planner applies the transform to determine which partitions to scan. The transform is recorded in the table metadata and can evolve over time without rewriting old data.


Hidden partitioning is one of the four properties that make Iceberg the de facto winner; Delta Lake added generated columns later to achieve something similar but with more user-facing complexity.


## 4.2 Schema evolution, partition-spec evolution, sort-order evolution


Iceberg supports three kinds of evolution as first-class operations:


**Schema evolution.** Add, drop, rename, reorder columns, and widen types (int → long, float → double). The schema ID is recorded with each snapshot. Old data files retain their old schema; the table-level schema records the mapping. Readers automatically apply the mapping. Renaming a column is *safe*: Iceberg tracks columns by ID, not by name, so rename is a metadata-only operation.


This is a profound improvement over directory-of-Parquet lakes, where renaming a column meant either rewriting every file or breaking every reader.


**Partition-spec evolution.** Iceberg allows you to change the partition spec without rewriting old data. Old data is partitioned by the old spec; new data is partitioned by the new spec. The query planner applies the right transform per snapshot. This means you can start with daily partitioning, discover six months later that you should have used `bucket(16, customer_id)`, and switch the spec for new data; no rewrite required. (Optional: backfill by rewriting historical data with the new spec, as a maintenance job.)


**Sort-order evolution.** Iceberg can re-sort data files during a rewrite (compaction) job, and the sort order is recorded with the data files. Different snapshots can have different sort orders; rewrites change the sort order forward without affecting old snapshots.


These three forms of evolution mean an Iceberg table is genuinely *long-lived*. You can run it for five years, change the schema fifteen times, change the partition spec four times, and never need a "migrate the table" event. The maintenance is incremental.


## 4.3 Reading a manifest file (conceptual)


A manifest file's payload looks roughly like (rendered as Python objects for readability; Iceberg uses Avro on disk):


```
[
    {
        "data_file": {
            "file_path": "s3://bucket/warehouse/my_table/data/part-001.parquet",
            "file_format": "PARQUET",
            "partition": {"day_event_time": 19873, "bucket_customer_id": 5},
            "record_count": 1_245_000,
            "file_size_in_bytes": 134_512_932,
            "column_sizes": {1: 4_512_000, 2: 12_345_000, 3: 87_650_000},
            "value_counts": {1: 1_245_000, 2: 1_245_000, 3: 1_244_998},
            "null_value_counts": {1: 0, 2: 0, 3: 2},
            "lower_bounds": {2: "2026-04-01T00:00:01.000Z", 3: "C00000001"},
            "upper_bounds": {2: "2026-04-01T23:59:58.000Z", 3: "C99999999"}
        },
        "status": "ADDED"
    },
    # ... more files ...
]
```


The point is the *per-column min/max bounds*. A query `WHERE event_time BETWEEN '2026-04-01' AND '2026-04-02' AND customer_id = 'C12345678'` can use these bounds to skip files whose `customer_id` range does not include 'C12345678', without reading the file. This is the metadata-level pruning that makes lakehouse queries fast.


The manifest file is the lowest level of Iceberg metadata that you might ever need to inspect directly. Tools like `pyiceberg`, `iceberg-spark`, and the various engines do this automatically.


## 4.4 The catalog: who tracks the "current" metadata pointer


So far we have described the file layout but not the consistency mechanism. What ensures that two writers don't both write `v3.metadata.json` and corrupt the table?


The catalog. A catalog is a service (or, in the simplest case, a small database) that knows, for each table name, the path to the current metadata file. The catalog mediates commits: a writer fetches the current metadata pointer, writes new data files and a new manifest list and a new metadata file, and then asks the catalog to *atomically swap the pointer* from the old metadata file to the new one. The swap is a conditional operation: if another writer has updated the pointer in the meantime, the swap fails, and the current writer must rebase its changes and try again.


This is optimistic concurrency. It scales well when writers are mostly non-conflicting (writing to different partitions, or in append-only fashion). It can starve under heavy contention to the same partitions, which is rare in analytical workloads but is a thing to know.


The catalog is the table-format ecosystem's chokepoint, and 2024-2026 was the catalog war.


## 4.5 The 2026 catalog landscape


Five catalogs matter in 2026. Each has different trade-offs.


### Apache Polaris (Snowflake-led, now ASF)


Snowflake open-sourced and donated Polaris to the Apache Software Foundation in 2024. It is a REST catalog implementing the Iceberg REST catalog specification. It is multi-tenant, supports cross-engine access (Snowflake, Spark, Trino, DuckDB, Flink can all use it), and is positioned as the open neutral catalog.


Strengths: open governance under the ASF; first-class Snowflake integration; broad engine support via the Iceberg REST spec; production-tested at Snowflake-scale.


Weaknesses: relatively young (broad adoption from 2024-2026); operationally non-trivial to self-host (you need to operate it, including its backing database); Snowflake's stewardship raises questions for some teams about pace and direction.


### Unity Catalog (Databricks)


Unity Catalog is Databricks' catalog. It supports Delta natively and Iceberg (via the Iceberg REST spec layer added in 2024-2025). It is the catalog you use if you are on Databricks; it integrates with Databricks' compute, governance, and ML platform.


Strengths: deep Databricks integration; mature; strong governance (column-level access control, audit, lineage).


Weaknesses: until recently, Iceberg support was a wrapper on top of Delta primitives; the open-source Unity Catalog (announced 2024) lags the commercial version; multi-engine story outside Databricks is improving but not as broad as Polaris.


### AWS Glue Data Catalog


The default catalog if you are AWS-native. Glue is the AWS-managed Hive-metastore-compatible catalog; it has progressively added Iceberg support and now serves as a usable Iceberg catalog for AWS workloads. It integrates with Athena, EMR, Redshift Spectrum, and Lake Formation.


Strengths: zero-ops if you are on AWS; cheap; broad AWS integration.


Weaknesses: AWS-only; less feature-rich than Polaris or Unity on cross-engine governance; some Iceberg features (REST catalog spec, branching) are not first-class.


### Project Nessie (Dremio-led)


Nessie's pitch is git-style branching and merging of data: a transaction is a commit on a branch, branches can be merged, and you can have parallel branches for ETL development without affecting the production table. It is the catalog of choice if "data versioning via branches" is a primary requirement.


Strengths: unique branching model; strong for "development workspaces of data" use cases; good Dremio integration.


Weaknesses: smaller community than Polaris or Glue; Dremio-led stewardship; branching is powerful but requires a different mental model that not every team needs.


### Lakekeeper


Lakekeeper is an open community implementation of the Iceberg REST catalog spec. Newer than the others; gaining adoption from teams that want a fully open, simple, self-hostable catalog without vendor stewardship.


Strengths: fully open (Apache-2.0), no vendor steward, minimal dependencies, easy to deploy.


Weaknesses: smaller community and ecosystem; fewer integrations; less battle-tested at extreme scale.


## 4.6 The eight-dimension catalog decision matrix (Driftwood's question)


Aisha drew this table on the same whiteboard in her two-page memo. The eight dimensions are the ones that materially affect a 2026 mid-market choice.


| Dimension | Polaris | Unity | Glue | Nessie | Lakekeeper |
|---|---|---|---|---|---|
| **Openness (governance)** | ASF | Databricks (OSS variant lags) | Closed (AWS) | Open (Dremio-led) | Open (community) |
| **Multi-engine support** | Strong (REST spec) | Strong if Databricks-centric | AWS-centric | Strong (REST spec) | Strong (REST spec) |
| **Time travel** | Yes (Iceberg native) | Yes | Yes | Yes (plus branches) | Yes |
| **Branching** | No (community proposals) | No | No | **Yes (signature feature)** | No |
| **REST API** | Yes (defines the spec) | Yes (via Iceberg REST adapter) | Partial | Yes | Yes |
| **Auth model** | Pluggable (OAuth, OIDC) | Databricks IAM | AWS IAM | Pluggable | Pluggable |
| **Governance maturity** | Improving | Strong (column-level ACL, audit) | AWS-strong | Basic | Basic |
| **Vendor risk** | Low (ASF) | Medium (Databricks roadmap) | Medium (AWS lock-in) | Medium (Dremio steward) | Low (community) |


A short reading guide:


- If you are deeply Databricks-centric and use Unity for the rest of your governance, stay on Unity. Don't fight the platform.
- If you are deeply AWS-native and your queries are mostly Athena / EMR / Redshift, Glue is fine, even good. Lock-in is real but acceptable.
- If you are multi-engine, multi-cloud, or want to future-proof against vendor changes, **Polaris is a defensible 2026 default for new multi-engine projects.** Strong ASF governance, broad engine support, and the Iceberg REST spec as its native API; verify production maturity for your specific engine set before committing.
- If branching of data is a primary need (you want a "git for data tables" workflow for ETL development), Nessie is uniquely positioned.
- If you want something minimal, fully open, and don't need the bells and whistles, Lakekeeper.


Driftwood's choice: Polaris. They are multi-cloud (AWS for warehouse, GCP for some compute, Cloudflare for content delivery), they want long-term openness, and they don't need branching as a primary feature.


## 4.7 Delta Lake: where it still wins


Delta Lake is the table format that Databricks built and open-sourced (under the Linux Foundation) in 2019. In 2026, Delta still has a meaningful niche:


- **The default on Databricks.** Inside the Databricks ecosystem, Delta is the native format and has the deepest integration with Photon, DLT, Unity Catalog, and Lakeflow Designer. Performance and developer-experience optimizations land in Delta first.
- **Mature on streaming-mutation workloads.** Delta's MERGE operation is well-tooled; the Change Data Feed (CDF) makes downstream CDC consumption straightforward.
- **Strong on workloads with frequent updates and deletes.** Delta's deletion vectors (added in Delta 3.0) compete well with Iceberg's positional deletes.


Where Delta is less attractive than Iceberg in 2026:


- **Outside Databricks, the engine ecosystem is narrower.** Spark and DLT first; everyone else second.
- **The catalog story is Unity-centric.** Other catalogs work with Delta, but the integrations are less mature than Iceberg's.
- **Open governance.** Delta is Linux Foundation, but Databricks remains the dominant steward; the perception of vendor neutrality is weaker than Iceberg's ASF community.


The honest 2026 verdict: if your stack is Databricks-centric, Delta is fine and probably easier than Iceberg. If your stack is multi-engine or multi-vendor, Iceberg is the better choice.


## 4.8 Apache Hudi: the streaming-mutation niche


Hudi was the first of the three table formats. It pioneered upsert / merge on read for streaming-mutation workloads: exactly the case where a high-throughput stream of CDC events flows into a single table, and reads need to see the latest version of each row.


In 2026 Hudi remains strong for:


- Workloads with high-frequency streaming mutations into a single table (think: a real-time view of the Postgres customer table, mirrored via CDC).
- Workloads where read latency on the freshest data is critical (Hudi's merge-on-read can be tuned for low-latency reads of fresh upserts).
- Teams already invested in Hudi (it has been around the longest).


Hudi is less attractive than Iceberg in 2026 for:


- General analytical lakehouse use (Iceberg's ecosystem is broader).
- Multi-engine access (Iceberg has more engine integrations).
- AI-stack data use cases (Iceberg's hidden partitioning and stable spec evolution match the AI workload pattern better).


Hudi will not disappear; the streaming-mutation niche is real. For most new lakehouse projects in 2026, Iceberg is the choice.


## 4.9 Worked example: Driftwood's satellite-tile metadata table


Driftwood's central data asset is satellite imagery. The imagery itself is stored as Lance and as Parquet-with-object-refs (we will return to this in Chapter 19). What we care about here is the *metadata* table: one row per satellite tile, with columns:


```
tile_id           STRING       (e.g., "L8-2026-04-01-T100200-WRS2-038-038")
acquisition_time  TIMESTAMP    (UTC)
satellite         STRING       ("Landsat-8", "Sentinel-2", "Sentinel-1", ...)
bbox              STRUCT       (lat_min, lat_max, lon_min, lon_max)
cloud_pct         FLOAT        (0.0 - 100.0)
quality_grade     STRING       ("A", "B", "C", "Q" for quarantine)
ingest_time       TIMESTAMP    (when the tile was registered)
asset_uri         STRING       (s3:// URI to the imagery file)
provenance        STRUCT       (source_provider, license, original_id)
```


The table will hold approximately 500 million rows after 5 years of ingestion at current rates, growing by about 300,000 rows per day. Reads:


1. **Bounding-box-and-time queries:** "Give me all tiles for this AOI in this month." High-selectivity on `acquisition_time` and `bbox`. The dominant analytical workload.
2. **Tile-by-tile lookups:** "Give me tile L8-2026-04-01-T100200-WRS2-038-038." Sparse lookups, but frequent from downstream pipelines.
3. **Periodic compliance scans:** "Give me all Landsat-8 quality-A tiles ingested in the last 7 days." Periodic, every-day-or-so.


### The LLM's wrong partition spec (Thread C Lie #1 illustrated)


Aisha asked an LLM, just to confirm her instinct, to recommend a partition spec for this table. The LLM returned:


```
PARTITIONED BY (date(acquisition_time))
```


This is the seductive default. It is wrong for Driftwood for three reasons:


1. **Daily partitioning produces too many partitions.** Over 5 years, that is 1,825 partitions. With 300,000 rows/day, each partition holds about 300,000 rows: small enough that the metadata overhead per partition is a non-trivial fraction of the data.


2. **Tile-by-tile lookups (workload 2) become full scans.** A query for one tile_id doesn't know which day it belongs to without parsing the tile_id string, so the planner can't prune by date. It scans every partition. With 1,825 partitions, that is 1,825 listings, 1,825 manifest reads, and a partial scan of each.


3. **Bounding-box queries (workload 1) are not improved.** Date pruning helps the "this month" part of the query, but the `bbox` predicate cannot prune by date. Spatial-aware partitioning is the lever, not date-only.


### The right partition spec


```
PARTITIONED BY (
    bucket(16, tile_id),         -- supports tile-by-tile lookups
    month(acquisition_time),     -- coarser time, fewer partitions
    identity(satellite)          -- small cardinality, helps satellite-specific scans
)
```


Reasoning:


- `bucket(16, tile_id)`: 16 buckets, each holding ~31 million rows after 5 years. A query for one specific tile_id hashes deterministically to one bucket; the planner can prune the other 15. Tile-by-tile lookups become very fast.
- `month(acquisition_time)`: 60 partitions over 5 years (one per month). Far fewer than daily. Bounding-box-and-month queries (workload 1) still prune effectively. Per-month partition size is large enough to amortize metadata overhead.
- `identity(satellite)`: satellite has very low cardinality (~3 distinct values: Sentinel-1, Sentinel-2, Landsat-8), so the identity transform gives each satellite its own partition without any string manipulation. Satellite-specific scans (compliance, workload 3) prune to a single partition per satellite.


Total partitions over 5 years: 16 (bucket) × 60 (month) × ~3 (satellite identity values) ≈ 2,880 partitions, each averaging ~170,000 rows. Larger per-partition than the daily scheme's, distributed across a useful dimension for each major workload.


This is the partition spec Aisha shipped. The key teaching: *partition by the dimension that prunes your workloads, transformed at the right cardinality.* Default-to-daily is the LLM's lazy answer; the discipline is to know your workloads.


### Common Misconception


A common reading of this example: "so the LLM was wrong because it didn't know the workload." Partly. The deeper lesson is that the LLM's default is *date-partition everything*, regardless of the workload, because that is the most-seen pattern in pre-training data. The LLM produces date-partitioning even when the workload manifestly doesn't benefit, because its prior is overwhelming. You cannot trust the LLM's partition-spec advice without checking it against the actual workload. This is Thread C Lie #1 in concrete form.


## 4.10 Building the table, end-to-end


Conceptual sequence: adapt to your engine and tool of choice. Here is the abstract pyiceberg pseudocode of how Aisha would create and load this table:


```
from pyiceberg.catalog import load_catalog
from pyiceberg.schema import Schema
from pyiceberg.types import (
    NestedField, StringType, TimestampType, FloatType,
    StructType, LongType
)
from pyiceberg.partitioning import PartitionSpec, PartitionField
from pyiceberg.transforms import BucketTransform, MonthTransform, IdentityTransform

catalog = load_catalog("polaris", uri="https://polaris.driftwood.internal")

schema = Schema(
    NestedField(1, "tile_id", StringType(), required=True),
    NestedField(2, "acquisition_time", TimestampType(), required=True),
    NestedField(3, "satellite", StringType(), required=True),
    NestedField(4, "bbox", StructType(
        NestedField(41, "lat_min", FloatType()),
        NestedField(42, "lat_max", FloatType()),
        NestedField(43, "lon_min", FloatType()),
        NestedField(44, "lon_max", FloatType()),
    ), required=True),
    NestedField(5, "cloud_pct", FloatType()),
    NestedField(6, "quality_grade", StringType()),
    NestedField(7, "ingest_time", TimestampType(), required=True),
    NestedField(8, "asset_uri", StringType(), required=True),
    NestedField(9, "provenance", StructType(
        NestedField(91, "source_provider", StringType()),
        NestedField(92, "license", StringType()),
        NestedField(93, "original_id", StringType()),
    )),
)

partition_spec = PartitionSpec(
    PartitionField(source_id=1, field_id=1000, transform=BucketTransform(16), name="tile_id_bucket"),
    PartitionField(source_id=2, field_id=1001, transform=MonthTransform(), name="acq_month"),
    PartitionField(source_id=3, field_id=1002, transform=IdentityTransform(), name="satellite"),
)

table = catalog.create_table(
    identifier="driftwood.satellite_tiles",
    schema=schema,
    partition_spec=partition_spec,
    properties={
        "write.parquet.compression-codec": "zstd",
        "write.parquet.row-group-size-bytes": str(128 * 1024 * 1024),
        "write.target-file-size-bytes": str(256 * 1024 * 1024),
    },
)
```


A few production notes embedded in the above:


- **Field IDs are explicit.** Iceberg uses field IDs to track schema evolution. Specifying them explicitly avoids ambiguity when the schema later changes.
- **`required=True` on key fields.** This is the contract. `tile_id`, `acquisition_time`, `satellite`, `ingest_time`, `asset_uri` are non-null; the table format will refuse to write null in those columns.
- **`zstd` compression.** Modern default; better ratio than snappy at comparable CPU. For columns with very high entropy, snappy might still win on CPU.
- **Row group size 128 MB, target file size 256 MB.** Two row groups per file is a reasonable balance between query parallelism and metadata overhead.
- **No sort order specified.** For the satellite-tile workload, the partition spec carries most of the locality story; an explicit sort order isn't needed initially. If query analysis shows particular columns are frequently used in range predicates within partitions, add a sort order then.


Note: the per-partition sizing here is a defensible v1. Chapter 6 §6.2 will revisit this once production query telemetry shows actual scan patterns.


### 4.10.1 The LLM-suggested spec: Lie #1 in production


Six weeks after the satellite-tile table goes live, a new engineer on Aisha's team, Devin, is given the next ticket: stand up a derived analytics table that holds *daily aggregations* of tile-level signals (average cloud coverage, vegetation index, water-feature percent, tile count) computed nightly off the raw `driftwood.satellite_tiles` table. The table will be queried by the BI team for regional rollups, by the modeling team for feature pipelines, and joined back to the raw tile table for drill-downs. Devin pastes the requirements into Cursor and asks for the DDL.


Cursor returns exactly the spec Devin expects:


```
CREATE TABLE driftwood_analytics.daily_tile_aggregates (
    tile_id BIGINT,
    aggregation_date DATE,
    avg_cloud_pct DOUBLE,
    vegetation_index DOUBLE,
    water_feature_pct DOUBLE,
    tile_count INT
)
USING ICEBERG
PARTITIONED BY (aggregation_date);
```


At first glance this looks right. `PARTITION BY date` is the universally-cited pattern from every Iceberg blog post and Stack Overflow answer in the LLM's pre-training corpus. The column `aggregation_date` is the obvious target. The table is literally named *daily* aggregates, so daily partitioning seems to match. Devin opens a PR.


Now walk through what this spec costs Driftwood within six months in production:


1. **Partition cardinality combined with no within-partition clustering.** A 5-year retention horizon gives 1,825 daily partitions. That count alone is tolerable. But the BI team's dominant query is the regional rollup ("average cloud cover for European tiles in Q3 2025"), which scans 90 daily partitions and plans each one separately. Partition pruning works on `aggregation_date` but cannot prune on `tile_id` ranges *within* each daily partition, so the planner reads roughly 50K rows × 90 partitions ≈ 4.5M rows to answer one regional rollup.


2. **No `bucket(tile_id)` in the partition spec.** The most expensive recurring workload is joining `daily_tile_aggregates` back to the raw tile table for drill-downs. Without a bucket transform on `tile_id` on both tables, the join cannot push the filter into partition pruning on either side. Every drill-down becomes a shuffle-heavy plan. The raw tile table from §4.10 already has `bucket(16, tile_id)`; the LLM-suggested spec leaves the analytics table without the matching key, defeating the storage-side join optimization Aisha designed the raw table around.


3. **No retention or snapshot policy.** Analytics-derived tables should expire snapshots aggressively because they are re-derivable from the raw table. The LLM emitted no `expire_snapshots` configuration, no `write.target-file-size-bytes`, and no tiering hint, so cold partitions sit in the same hot storage class as today's partition and the snapshot history grows without bound. Compaction overhead is the cost Driftwood will discover at the six-month mark.


Aisha catches all three at PR review. Her comment on Devin's PR is short: "This is the LLM-default spec. Three issues. (a) We need `bucket(16, tile_id)` so this table joins efficiently to the raw tile table; that bucket key is the whole point of the raw spec in §4.10. (b) Daily partitioning over 5 years gives us 1,825 partitions which is fine alone, but combined with no within-partition clustering means the regional rollup reads everything; use `month(aggregation_date)` and add `WRITE ORDERED BY (tile_id, aggregation_date)` so the BI query has clustered order to prune within. (c) Set `expire_snapshots` to 7 days for this table since it is re-derivable from raw."


She rewrites the DDL:


```
CREATE TABLE driftwood_analytics.daily_tile_aggregates (
    tile_id BIGINT,
    aggregation_date DATE,
    avg_cloud_pct DOUBLE,
    vegetation_index DOUBLE,
    water_feature_pct DOUBLE,
    tile_count INT
)
USING ICEBERG
PARTITIONED BY (bucket(16, tile_id), month(aggregation_date))
WRITE ORDERED BY (tile_id, aggregation_date)
TBLPROPERTIES (
    'history.expire.max-snapshot-age-ms' = '604800000',
    'write.target-file-size-bytes' = '268435456'
);
```


This is Lie #1 in production. The LLM produced a spec that looks correct against any single requirement read in isolation (daily aggregations imply daily partitions) but is structurally wrong against the *workload* (join-heavy queries to the raw tile table, 5-year retention, re-derivable data that should not accumulate snapshot history). The fix wasn't novel; it was the same partition discipline §4.10 applied to the raw table, re-applied to the derived one. What the LLM omitted was every question a human reviewer asks before approving a DDL: what queries hit this table, what does it join to, what is the retention horizon, is the data re-derivable.


Chapter 1 §1.6 named this as Lie #1 of the 2026 LLM-lies catalog; here it is in production, caught at PR review. Without the discipline of asking the workload questions before approving the spec, Devin's PR would have shipped and Driftwood would have discovered the cost six months later in compaction bills and slow drill-down dashboards. The lesson from §4.9 generalizes: every new Iceberg table at Driftwood gets the workload questions asked before the partition spec is finalized, regardless of whether the spec came from a human, an LLM, or a copy-paste from an internal template.


## 4.11 Schema evolution in action


Six months after launch, Driftwood's product team asks for an additional `processing_level` column (`"L1C"`, `"L2A"`, etc.). Adding it to an Iceberg table is a single command:


```
table.update_schema().add_column(
    path="processing_level",
    field_type=StringType(),
    required=False,
).commit()
```


The table now has a new field with ID 10 (next available). Existing data files retain their old schema (no `processing_level`); reads of those files return `null` for the new column. New data files include the new column. Engines doing schema projection handle the mapping automatically.


A few months later, the team renames `cloud_pct` to `cloud_percent`. Iceberg again handles this as a metadata-only operation:


```
table.update_schema().rename_column(
    path="cloud_pct",
    new_name="cloud_percent",
).commit()
```


The field ID (5) does not change. Existing data files still have a column named `cloud_pct` in their Parquet footers, but Iceberg's schema mapping translates field ID 5 to the current name `cloud_percent`. Old queries that used `cloud_pct` will break (the column is no longer in the schema by that name); new queries use `cloud_percent`. The data isn't rewritten.


This is the schema evolution that lakes-without-table-formats could not deliver. Every team that has rewritten 50 TB of Parquet because someone wanted to rename a column knows the value.


## 4.12 Partition-spec evolution


Six months after launch, the team's query telemetry (per Ch.6 §6.2) shows two patterns: (a) bucket(16) is over-partitioning — each bucket averages ~34 MB, which is below the ~100 MB floor for thin-row tables (see Ch.6 §6.2 for the per-row-byte qualifier), and (b) the bucket count of 16 was a conservative initial guess made before the team knew query selectivity. Aisha's team decides to widen the bucket count to 8 (doubling per-partition size to ~70 MB, still under the upper bound).


```
table.update_spec() \
    .remove_field("tile_id_bucket_16") \
    .add_field("tile_id", BucketTransform(8), "tile_id_bucket_8") \
    .commit()
```


What this does, mechanically:


- **Old data files keep their old partition values.** A file written under the bucket(16) spec is still tagged with its bucket-of-16 partition value; the planner uses the spec that was in effect when the file was written. Iceberg does not rewrite or re-tag old data.
- **New writes use the new spec.** New files get bucket-of-8 partition values.
- **Queries that span the spec change** are planned per-file: the planner consults each file's spec history and prunes according to whichever bucket count applies to that file's snapshot.
- **The reader sees one logical table** despite two physical partition layouts coexisting.


This is rare in practice (most teams don't change their partition spec often), and there is a cost: if you want historical data to also benefit from the new spec, you have to *rewrite* it, which is a maintenance job. But the ability to *change without rewriting* removes the all-or-nothing pressure.


## 4.13 Time travel and rollback


Every commit produces a snapshot. The history is queryable:


```
-- Read the table as of a specific timestamp
SELECT * FROM driftwood.satellite_tiles FOR TIMESTAMP AS OF '2026-04-15 00:00:00';

-- Read as of a specific snapshot ID
SELECT * FROM driftwood.satellite_tiles VERSION AS OF 8472019283;

-- List all snapshots
SELECT * FROM driftwood.satellite_tiles.snapshots;
```


This is the lakehouse's killer feature for governance and incident response. When Driftwood discovered, six weeks ago, that a buggy producer had ingested malformed satellite-tile records for three days, Aisha:


1. Identified the bad snapshot range from the audit log.
2. Used `CALL system.rollback_to_snapshot('driftwood.satellite_tiles', &#x3C;snapshot_id_before_bad_ingest>)` to roll back.
3. Re-ran the corrected ingestion for the affected three days.
4. Wrote the post-mortem (Chapter 28's territory).


Time travel turned what would have been a "restore the table from backup" operation (impossible on a 500M-row table without significant downtime) into a 30-second operation. The maintenance discipline that makes this work is snapshot retention: snapshots are kept until *expired*, and the expiration window is a table property.


```
table.update_properties().set(
    "history.expire.min-snapshots-to-keep", "30"
).set(
    "history.expire.max-snapshot-age-ms", str(30 * 24 * 60 * 60 * 1000)  # 30 days
).commit()
```


Keep at least 30 snapshots, and keep snapshots for at least 30 days. Beyond that, the maintenance job `expire_snapshots` removes them and reclaims storage.


## 4.14 Multi-table atomicity, which Iceberg does *not* provide (Thread C Lie #2)


Aisha asked the LLM another question: "If I write to two tables, is it atomic?" The LLM said yes. The LLM is wrong.


Iceberg provides ACID guarantees *within one table*. A commit to one table is atomic. Two commits to two tables are two separate transactions, with no built-in coordination. If you write A then B, and B fails, A is already committed. There is no `BEGIN ... COMMIT` spanning multiple tables.


Workarounds:


- **Idempotent application logic.** Design so that re-running the same operation doesn't double-write. Tag each event with a stable ID; deduplicate downstream.
- **Two-phase commit at the application level.** Write to a staging table; verify; promote with a tag swap. Not transactional in the database sense; close enough for most analytics workloads.
- **A higher-level transactional layer** (some catalogs are exploring this, notably Nessie with its branching model; you can write multiple tables on a branch and then merge the branch atomically). Not standard across catalogs as of 2026.


The point is to know the limit. Iceberg's transactional guarantees are real and bounded. Multi-table atomicity is not part of the bound. Plan accordingly.


### 4.14.1 Lie #2 in production: an LLM-suggested "transactional" multi-table write


Driftwood's catalog work is single-table-heavy, so the sharpest version of this lie shows up over at Harborline. Felix's fraud-detection pipeline has a hot path: when a transaction is classified as fraud-suspected, the system must write to two Iceberg tables in one logical step. The first is `fraud_alerts.suspected`, the alert record consumed by the fraud-review-team UI. The second is `customer_360.flags`, the customer-level fraud flag consumed by the downstream feature store. The two writes must be either both visible or neither visible. If a consumer reads `fraud_alerts.suspected` for a customer but `customer_360.flags` does not yet show the flag, the consumer's downstream logic fires alerts on customers it does not believe are flagged, and the on-call pager goes off for a phantom data-quality regression.


Felix's junior engineer asks Cursor for a Python function that does the write. Cursor returns:


```
def flag_customer_for_fraud(customer_id: int, alert: FraudAlert):
    """Atomically flag a customer as fraud-suspected in both tables."""
    # Write the alert
    iceberg_session.table("fraud_alerts.suspected").append(
        [{"customer_id": customer_id, "alert_id": alert.id,
          "detected_at": alert.timestamp, "severity": alert.severity}]
    )
    # Write the customer flag
    iceberg_session.table("customer_360.flags").merge(
        target_keys=["customer_id"],
        source_data=[{"customer_id": customer_id, "fraud_flag": True,
                      "flag_set_at": alert.timestamp}]
    )
    # Both writes complete; the customer is now flagged transactionally.
```


The docstring uses "atomically" because PostgreSQL transactions guaranteed exactly this kind of multi-table atomicity for decades, and the LLM extrapolated that pattern onto Iceberg by surface analogy. The two calls look like statements inside a `BEGIN ... COMMIT` block, the comment at the bottom asserts transactional semantics, and the function name reinforces the framing. Nothing in the code itself is *syntactically* wrong; it will run and it will return.


Walk through why the structure does not hold in Iceberg.


1. **Each `append()` and `merge()` is its own snapshot.** When the function returns, two new snapshots exist, one on `fraud_alerts.suspected` and one on `customer_360.flags`. There is no Iceberg-level transaction wrapping the pair. Each snapshot was created by a separate commit against a separate catalog entry, and each commit is independently durable from the moment it lands.
2. **Consumers reading between the two writes see inconsistent state.** A downstream consumer that reads `fraud_alerts.suspected` (which committed first) might immediately query `customer_360.flags` for the corresponding `fraud_flag` and get `False`, because that table's write has not committed yet. The window is small in normal operation, often milliseconds, but it is real and it is observable. Under load the window stretches, and bursty fraud events make exposure correlated rather than random.
3. **Worker failure between the two writes leaves the system inconsistent.** If the worker crashes after `fraud_alerts.suspected.append()` but before `customer_360.flags.merge()`, the alert exists without the flag. There is no retry-safe path back to consistency without bespoke reconciliation logic, because a naive retry will double-append the alert. Iceberg's atomic-commit guarantee covers single-table operations; there is no cross-table atomic commit primitive in the 2026 spec.


Felix catches it at code review. His note on the PR: "the docstring says 'atomically' but there is no transaction wrapping these two writes. Two options. (a) Write to a single staging table first, then have a separate consolidation job that updates both `fraud_alerts.suspected` and `customer_360.flags` from staging with idempotent reconciliation logic. (b) Write to one canonical table only, `fraud_events.all`, and let downstream consumers project the two views they need with materialized views or dbt models. Option (b) is structurally cleaner because we do not actually need both physical tables as source-of-truth; only the views are read by consumers."


The team takes option (b). The refactor:


```
def flag_customer_for_fraud(customer_id: int, alert: FraudAlert):
    """Append a single fraud event; downstream views project to alert + flag tables."""
    iceberg_session.table("fraud_events.all").append([
        {"customer_id": customer_id, "alert_id": alert.id,
         "detected_at": alert.timestamp, "severity": alert.severity,
         "event_kind": "fraud_suspected"}
    ])
    # Downstream: dbt models materialize the fraud_alerts.suspected view
    # and customer_360.flags view from fraud_events.all atomically per query.
```


This is Lie #2 in its production form: Iceberg's atomicity is real but bounded to one table per commit. Cross-table operations require either (a) a single source-of-truth table plus downstream projection (the preferred pattern, because the consistency question reduces to "what does one query against one table see"), or (b) reconciliation jobs with idempotent logic (acceptable for legacy code paths that cannot be reshaped). The LLM's "atomic across two tables" pattern is from the relational-database era and does not translate to Iceberg or to any lakehouse. PostgreSQL gives you multi-table transactions because it owns the storage end-to-end; Iceberg explicitly does not, in exchange for letting you run multiple engines against the same tables.


Chapter 1 §1.6 named this as Lie #2 of the 2026 LLM lies; here it is in production at Harborline, caught at code review. The discipline is to model multi-table workflows as single-table-plus-projection rather than to expect Iceberg to provide what only PostgreSQL can.


## 4.15 Exercises


### Concept Check


**Q1.** Walk through the three levels of Iceberg metadata (table metadata file, manifest list, manifest file) and describe what each contains and how a query uses them for pruning.


**Answer:** The **table metadata file** (`vN.metadata.json`) is the top-level JSON document. It contains the current schema, the current partition spec, the sort order, the list of all snapshots (with their IDs and timestamps), the current snapshot ID, and table properties. A query reads this first to know what schema to project against, what partition spec applies, and which snapshot to use.


The **manifest list file** (`snap-N-*.avro`) is one per snapshot. It lists the manifest files that constitute the snapshot, along with per-manifest summary statistics: which partition values are covered, how many files, how many deleted rows. A query uses this for the first pruning pass: if the partition predicate doesn't match any of a manifest's covered partitions, the manifest is skipped entirely.


The **manifest file** (`manifest-N-*.avro`) is the finest-grained metadata. It lists the data files that belong to the manifest, along with per-file statistics: file path, format, row count, file size, partition values, per-column min/max/null counts. A query uses this for the second pruning pass: if a file's per-column min/max doesn't overlap the column predicate, the file is skipped.


The cost structure is: read a few small metadata files (kB) to know what to read; read only the data files that survive pruning (selectively, with range reads). A well-pruning query against a multi-TB table can read only a few hundred MB of data.


**Q2.** What is hidden partitioning and what problem does it solve?


**Answer:** Hidden partitioning is Iceberg's mechanism for decoupling the partition column from the user-facing column. Instead of forcing the user to filter on both `WHERE event_time = ... AND date_partition = ...` (where `date_partition` is a derived column the user has to remember about), the partition spec defines a *transform* from the base column to the partition value: for example, `partition by day(event_time)`. The user filters on `event_time`; the planner applies the `day` transform automatically and uses the result to determine which partitions to scan.


The problem this solves is two-fold. First, it removes a class of subtle bugs where a user forgot to add the partition predicate and unintentionally did a full table scan. Second, it allows the partition transform to evolve without changing user-visible columns. If the partition spec changes from `day` to `hour` (or to `bucket(16, customer_id)`), the user's queries don't change at all; the planner adapts.


This was a major usability improvement over Hive-style explicit partition columns, where the user had to write the partition predicate themselves and where changing the partition transform meant breaking queries.


**Q3.** What are three things Iceberg's catalog is responsible for that the file layout alone is not?


**Answer:** (1) **The "current metadata pointer."** The catalog knows, for each table name, the path to the current metadata file. The file layout has many metadata files (one per snapshot generation), and the catalog says which one is "now." (2) **Atomic commit mediation.** When a writer wants to commit, the catalog atomically swaps the metadata pointer (a compare-and-swap on the current pointer). The file layout alone cannot do this; there is no atomic multi-file rename on object storage. (3) **Cross-engine and cross-tenant governance.** The catalog can enforce access control (which principal can read or write which table), issue short-lived credentials, integrate with central auth (OAuth, OIDC), and serve as the integration point for governance tools like Atlan or Immuta. The file layout alone is just files; the catalog is the policy layer.


**Q4.** Why is multi-table atomicity *not* a property Iceberg provides? Give one production scenario where this matters and one workaround.


**Answer:** Iceberg's transactional guarantees are scoped to one table: a commit to one table is atomic (snapshot isolation, serializable), but two commits to two tables are two separate transactions. There is no `BEGIN ... COMMIT` spanning multiple tables. The reason is partly historical (the spec was designed for analytics, where multi-table atomicity is uncommon) and partly architectural (multi-table atomic commit on object storage is genuinely hard, requiring a coordinator or distributed-transaction layer that isn't in the spec).


Production scenario: an ETL pipeline writes to a `customer_facts` table and a `customer_dim` table. The two writes are logically a single update: the new facts reference the new dim entries. If the dim write fails after the facts write succeeded, the facts table now has rows whose dimensional keys don't yet exist in the dim table, and reports joining facts to dim will be wrong for those rows.


Workaround: write to a staging table for each, verify both succeeded, then *promote* both via atomic tag swap (e.g., `ALTER TABLE customer_facts SET TBLPROPERTIES ('current.staging' = 'snapshot_id_X')`). Or: re-run the whole pipeline if any step fails, idempotently, so partial writes are corrected by the next run. Or: use Nessie branching to commit both writes on a branch and merge the branch (if your catalog supports it). None of these is the same as a true multi-table transaction; they are engineering practices that approximate the same guarantee.


### Application Problems


**Q1.** A team currently writes a daily-partitioned Iceberg table (`PARTITIONED BY (day(event_time))`) for an events table with 1 billion rows accumulated over two years. Most queries are by `customer_id` for a 30-day window. The team reports that queries are scanning 50% of the table on average. Diagnose the problem, propose a new partition spec, and outline the migration plan.


Hint
The problem is not the time component; it is the absence of customer-locality. New partition spec should add a bucket transform on customer_id without giving up the time pruning entirely.


**Answer:** Diagnosis: the partition spec gives time pruning (30 days out of 730 = ~4% of partitions, good) but no customer pruning. Within each daily partition, all customers' data is mixed; a query for one customer scans every file in every relevant day's partition. The "50% of the table" suggests query patterns occasionally include longer windows or hit the engine's parallel scan thresholds; even at the best case, customer-by-customer queries are slow.


Proposed spec:


```
PARTITIONED BY (
    bucket(64, customer_id),
    month(event_time)
)
```


Reasoning: 64 buckets on `customer_id` means each query for one customer prunes to 1/64 of the data within the time window. `month(event_time)` gives 24 partitions over 2 years (coarser than daily, but still adequate for the 30-day-window queries; most 30-day windows span 1-2 months). Total partition count: 64 × 24 = 1,536 partitions, each averaging ~650K rows after 2 years. Each query for one customer over 30 days scans 1 (bucket) × 1-2 (months) = 1-2 partitions, dramatically reducing scan size.


Migration plan: (1) **Update the partition spec** (`table.update_spec()`). New writes use the new spec; old writes remain in old spec. (2) **Run a one-time rewrite** of historical data using `rewrite_data_files` with the new partition spec, to bring old data into the new layout. This is a maintenance job; schedule it during low-query hours, allocate compute, monitor cost. Iceberg's manifest layer will correctly mix old-spec and new-spec data during the migration. (3) **After the rewrite, validate query plans** on representative customer queries and confirm scan size has dropped. (4) **Update query documentation**: none of the user-facing column names change, but the team should know that their queries will now prune effectively.


The lesson generalizes: when access patterns are dominated by a high-cardinality dimension (`customer_id`), a `bucket` transform on that dimension is almost always the right call.


**Q2.** A team uses Glue as its catalog today, on AWS. They are considering migrating to Polaris because they want to add Databricks as a compute engine alongside Athena and EMR. What are the operational steps, what should they be careful of, and what does this migration actually buy them?


**Answer:** Operational steps:


1. **Deploy Polaris** (self-hosted or via a managed service); configure its backing database; set up auth (likely OIDC integrating with the company's IdP).
2. **Federate or migrate the table registrations.** Polaris supports the Iceberg REST spec; export the existing Iceberg table definitions from Glue and register them in Polaris. The underlying data and metadata files in S3 don't move; only the catalog pointer changes.
3. **Reconfigure engines** to use Polaris as their Iceberg catalog. Athena, EMR, Trino, Spark, Databricks all support Iceberg REST catalogs; the change is a connection-string update per engine.
4. **Update access control policies** to use Polaris's auth model rather than AWS IAM directly. This is the operationally heaviest part: replicating fine-grained access patterns from IAM into the new system.
5. **Run a parallel-catalog period** where both Glue and Polaris are valid pointers, with reads going to Polaris and writes still going through Glue, until the team is confident. Then cutover writes.


Be careful of: (a) **the IAM-vs-Polaris-auth model gap.** Glue inherits AWS IAM; Polaris uses its own auth. This is not a one-for-one mapping; expect to redesign access control. (b) **Athena Iceberg integration assumptions.** Athena's Iceberg REST catalog support is improving but historically has been Glue-first; verify your specific queries work against Polaris. (c) **Cost.** Polaris requires operating a service (compute + database) that Glue gave you for free.


What this migration buys: (a) **Multi-engine cross-platform access** — Databricks alongside Athena/EMR on the same tables, without one being a second-class citizen. (b) **Vendor neutrality** — Polaris is ASF, Glue is AWS-only, future migration to GCP or Azure remains possible. (c) **Iceberg REST spec as native API** — future tools that speak the spec will work without special integration.


If the team does *not* plan to add Databricks or to leave AWS, the migration may not pay back. Polaris is the right choice for genuinely multi-engine or multi-vendor strategies; Glue is fine for AWS-only.


**Q3.** Aisha needs to grant a Databricks-based downstream analytics team read-only access to Driftwood's `satellite_tiles` Iceberg table, but only to rows where `quality_grade IN ('A', 'B')` (i.e., excluding `'C'` and the quarantine grade `'Q'`). The table is governed by Polaris. Walk through how Aisha implements this. Bonus: at what layer does the predicate-level access control sit?


**Answer:** The implementation has three pieces:


1. **Define a downstream-facing logical view** at the catalog or transform layer. Polaris itself enforces table-level access (this principal can read this table); it does not natively enforce row-level predicates. Aisha has two options for predicate enforcement:


- **Databricks pulls Delta further from Iceberg compatibility.** If the Databricks-strong moat of Photon, DLT, Unity, and Lakeflow becomes wide enough that mid-market teams choose "Databricks-and-Delta" over "anything-and-Iceberg," Delta could re-emerge as the de facto standard for Databricks-centric organizations, and Iceberg becomes "the rest of the market." This is a real possibility.
- **A new table format addresses a class of workloads Iceberg doesn't.** For example, a format optimized for petabyte-scale random-access on multimodal data (where Lance is already strong) could displace Iceberg for that class. Hudi could re-emerge if streaming-mutation workloads grow much faster than analytical ones.
- **Cloud vendors push proprietary alternatives.** Snowflake has hybrid tables, BigQuery has BigLake, Athena has Iceberg + native. If these proprietary formats deliver dramatic performance for their respective platforms, multi-engine portability becomes less valued, and Iceberg's main differentiator (openness) weakens.
- **Governance becomes the dominant axis.** If governance integrations matter more than engine pluralism, and Unity / Lake Formation / Atlan / Immuta consolidate around a non-Iceberg-native protocol, the table-format layer matters less than the governance layer above it, and Iceberg's strength is partially neutralized.


The reversal scenario I find most plausible is the Databricks-and-Delta one. It is the only realistic challenger to Iceberg's dominance in 2026.


**Q2.** The chapter's catalog-decision matrix lists openness, multi-engine support, time travel, branching, REST API, auth, governance, and vendor risk as the eight dimensions. Are these the right eight? What is missing? What would you remove?


**Discussion:** What is missing from the matrix:


- **Operational cost.** How expensive is it to run? Glue is essentially free (you pay for storage and requests, not the catalog); Polaris needs compute and database; Unity is bundled into Databricks compute. Total cost of ownership matters.
- **Migration cost / cutover risk.** What does it cost to move *out* of this catalog in 3 years if needed? Glue is AWS-locked; Polaris is the most portable (ASF, open API spec); Unity is Databricks-locked.
- **AI-aware data integration.** As Part VI will explore, the AI-aware data layer is the new frontier. Which catalogs are positioning themselves as the metadata anchor for embeddings, vector indexes, and RAG documents? In 2026 the answer is "all of them are vague about it," but the future is here, and it matters.
- **Performance under high concurrent commit pressure.** The catalog mediates commits; under high write concurrency, the catalog's latency and contention behavior matter.


What could be removed: "REST API" is becoming table stakes; every catalog speaks Iceberg REST in 2026 or will soon. It is no longer differentiating. "Time travel" is also table stakes; everyone has it.


The better eight, in my reading: openness, multi-engine breadth, operational cost, migration cost, governance maturity, AI-data integration story, performance under concurrency, and the unique features (only Nessie has branching). That last column captures Nessie's distinctive bet without crowding the matrix.


**Q3.** Iceberg's manifest layer is the basis of its performance. Yet maintaining manifests (compaction, snapshot expiration, orphan file cleanup) is one of the most underappreciated operational burdens of running a lakehouse at scale. Make the case that a lakehouse at 200 TB is *operationally harder*, not easier, than a warehouse at 200 TB. What does the team learn from this experience that they wouldn't have learned on a warehouse?


**Discussion:** The case that a 200-TB lakehouse is operationally harder than a 200-TB warehouse:


- **Compaction is your job.** On a warehouse, compaction is hidden. On a lakehouse, you schedule, run, and pay for compaction. Get it wrong (don't compact, or compact too often) and your bill or your performance suffers.
- **Snapshot expiration and orphan-file cleanup.** Iceberg accumulates snapshots and metadata files indefinitely. If you don't run `expire_snapshots`, your bucket fills up with old metadata; if you don't run `remove_orphan_files`, you accumulate data files that no snapshot references. Both are maintenance operations the warehouse hid from you.
- **Partition spec evolution requires foresight.** Initially designing the partition spec is easy; evolving it later requires a maintenance plan. The warehouse re-clusters silently.
- **Schema evolution edge cases.** Renaming a column is safe; type-narrowing isn't. Some engines respect column IDs better than others (write Spark, read Trino: both work, but you should test). The warehouse normalized this away.
- **Cross-engine compatibility testing.** "It works in Spark" doesn't guarantee "it works in Trino" or "it works in DuckDB." You may need to test the same dataset against multiple engines to validate. The warehouse was one engine.


The team learns: *the warehouse was a managed service. The lakehouse is infrastructure.* They learn the value of automation in maintenance jobs, the value of monitoring the catalog as well as the engines, the value of clear ownership of "the lakehouse" as a system. They learn that opening up the abstraction has a cost: the cost they used to pay implicitly in licensing fees, they now pay explicitly in engineering operations. Many teams are surprised by this and underestimate the budget needed. The honest take: choose the lakehouse for its strengths (multi-engine, open, cost-at-scale), not because it is easier than the warehouse. At 200 TB the warehouse is still easier; at 2 PB the lakehouse's cost story usually wins decisively despite the operational burden.


## Chapter Summary


Iceberg's metadata layer (table metadata → manifest list → manifest file → data files) is the architectural payoff of the lakehouse. Schema, partition-spec, and sort-order evolution are first-class operations. The catalog is the chokepoint of multi-engine, multi-tenant lakehouse architecture, and the 2026 catalog landscape (Polaris, Unity, Glue, Nessie, Lakekeeper) has converged toward the Iceberg REST spec as a lingua franca. We worked through Driftwood's satellite-tile metadata table end-to-end: a partition spec with `bucket(16, tile_id)`, `month(acquisition_time)`, and `identity(satellite)` that prunes effectively for all three of the workload's access patterns, contrasted against the LLM's default-to-daily lie. We also clearly identified what Iceberg does *not* provide (multi-table atomicity, Thread C Lie #2).


Delta Lake remains strong inside Databricks; Hudi remains strong for streaming-mutation workloads. For new general-purpose lakehouse projects in 2026, Iceberg is the choice, and the catalog decision (Polaris by default) is the single most consequential one.


The next chapter, Chapter 5, addresses a different shape of analytical workload (time-series and telemetry) that doesn't fit cleanly into the warehouse-vs-lakehouse axis. ClickHouse, TimescaleDB, and InfluxDB are the major players, and the boundary between application observability data and feature-engineering source data is a 2026 architectural question worth getting right.

© Socratopia — socratopia.app← PreviousObject Storage as Foundation: S3, GCS, Azure Blob, R2, and why object beat blockNext →Time-Series and Telemetry Storage: ClickHouse, TimescaleDB, InfluxDB, and the Observability-Data Crossover•*We worked the satellite-tile table end-to-end and named the LLM's default-to-daily lie, and we marked what Iceberg does not give you: multi-table atomicity. Next chapter we wander into time-series — the workload that fits neither warehouse nor lakehouse cleanly. Come along?

Download FreeSocratopia · No reading required · No language barrier