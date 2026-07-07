# Chapter 7: Arrow, Polars, DuckDB, Daft: The Columnar Interchange Layer and the "Big Data Is Dead" Reality


For most of the 2010s, "doing analytics at scale" meant standing up a distributed compute cluster: Spark, Presto, Trino, Hadoop. The implicit assumption was that data was big and growing fast and one machine was not enough. By 2023, Jordan Tigani (who built BigQuery at Google) published an essay titled "Big Data Is Dead," in which he argued the empirically-tested claim that most analytical workloads at most companies are *under a terabyte*, and a 2023-era laptop can do most of them. By 2026 the claim is no longer controversial. The 2010s assumption was wrong for most teams, most of the time.


This chapter is about the systems that made the single-node renaissance real: **Apache Arrow** as the columnar in-memory interchange standard, **DuckDB** as the embedded analytical query engine, **Polars** as the high-performance DataFrame library, and **Daft** as the multimodal-and-scaling-out cousin. We will also cover ADBC and Arrow Flight as the wire-level standards that let these systems interoperate without serialization tax, and we'll work through the same 50 GB query in DuckDB vs Snowflake vs Spark with cost and latency numbers (Workflow W3 from the topic prompt).


Aisha and Felix both use DuckDB for ad-hoc analysis on top of Iceberg tables. Sneha uses DuckDB for Talisman's retrieval evaluation harness. The single-node renaissance is not "instead of" the distributed stack; it is the *default*, and you escalate to distributed only when single-node truly doesn't suffice.


## 7.1 The argument: why one machine is usually enough


Three forcing functions made single-node analytics dominant by 2026:


1. **Hardware caught up to the workload.** A 2026 commodity laptop has 16-64 cores and 32-128 GB of RAM. A 2026 cloud VM at 1-5 USD/hour has 64-192 cores and 256-1500 GB of RAM. Workloads that demanded a 10-machine cluster in 2018 now fit comfortably on one machine.


2. **Most workloads are smaller than people think.** Tigani's empirical observation: the median company's analytical working set is under 100 GB. The 99th percentile is under 10 TB. Workloads that genuinely need petabyte scale are rare. The cluster was overkill for most users.


3. **The engines got dramatically better.** DuckDB, Polars, and Daft are columnar, vectorized, parallelized, and built on Arrow. They are not pandas-on-one-thread; they are real analytical engines on a single machine. DuckDB executes the TPC-H benchmark at scale-factor 100 (100 GB of data) in under a minute on a laptop.


The 2026 default for analytical work is *start on one machine*. Spin up a single-node DuckDB or Polars query, see if it finishes in a reasonable time. If yes, you're done. If no, then escalate to a bigger machine, then to a cluster. Most teams never need to escalate.


## 7.2 Apache Arrow: the interchange that won


Apache Arrow is the in-memory columnar data format that became the analytical-compute ecosystem's lingua franca between 2018 and 2026.


**The problem Arrow solves**: every analytical tool (pandas, R, Spark, Snowflake, ClickHouse, DuckDB) had its own internal columnar layout. When data moved between tools (Spark → pandas, Snowflake → R, DuckDB → Python), it had to be serialized to a common format (often CSV or JSON, sometimes Parquet), then deserialized on the other side. The cost was real: in many production pipelines, serialization/deserialization was the dominant cost.


**Arrow's design**: a single in-memory columnar layout with a precise specification. Arrow buffers are aligned, typed, and reference-counted. When two Arrow-native tools share data, they share the same memory buffer with zero copy. Serialization tax disappears.


By 2026, Arrow is the in-memory format for:


- **Polars** (entirely Arrow-native)
- **DuckDB** (Arrow as the interchange format with the host language)
- **pandas 2.x** (Arrow-backed string and other types)
- **PyArrow** (the canonical Python binding)
- **DataFusion** (the Rust query engine that powers InfluxDB 3, several smaller engines)
- **Daft** (Arrow-native multimodal/distributed DataFrame)
- **Snowflake** (Arrow as the wire format for many client libraries)
- **BigQuery** (Arrow Flight for many transfer paths)


The economic consequence: building a new analytical tool is cheaper than it was in 2018, because you adopt Arrow and immediately interoperate with everyone else.


### Definition: Apache Arrow


**Apache Arrow** is a standardized in-memory columnar data format specification, plus reference implementations in many languages (C++, Rust, Python, Java, Go, JavaScript, R, Julia, Ruby). The format is designed for analytical workloads: columnar, zero-copy interchange, alignment for SIMD, support for nested and variable-length types. Arrow is *not* a database, an engine, or a file format; it is a memory layout standard.


Arrow has three related sub-specifications:


- **Arrow IPC** — the on-disk and on-wire serialization format. A file with `.arrow` or `.feather` extension.
- **Arrow Flight** — a high-performance wire protocol for transferring Arrow data between processes (gRPC under the hood, with optimizations for parallel transport).
- **Arrow ADBC** — Arrow Database Connectivity, the analytical equivalent of ODBC/JDBC, where the result set is Arrow buffers (not row-by-row).


ADBC and Arrow Flight together solve the "skip CSV/JSON when moving data between systems" problem. A 2026 pipeline that reads from Snowflake into DuckDB can use ADBC over Arrow Flight; the data moves columnar, zero-copy at each end, no serialization tax.


## 7.3 DuckDB: the embedded analytical database


DuckDB is the open-source analytical database that runs in-process, embedded like SQLite, but column-oriented and vectorized. There is no DuckDB server to operate; DuckDB is a library you import.


```
import duckdb

con = duckdb.connect()
result = con.execute("""
    SELECT
        customer_id,
        COUNT(*) AS order_count,
        SUM(total) AS total_spend
    FROM 's3://bucket/orders/*.parquet'
    WHERE event_time >= '2026-04-01'
    GROUP BY customer_id
    ORDER BY total_spend DESC
    LIMIT 100
""").fetch_df()
```


DuckDB reads directly from S3 (or local files), executes the query in parallel across cores, and returns a pandas-or-Arrow DataFrame. There is no cluster, no driver, no DBA, no waiting for compute to spin up.


DuckDB's defining features in 2026:


- **Native Iceberg support.** `SELECT * FROM iceberg_scan('s3://bucket/warehouse/my_table')` reads Iceberg tables directly. The Iceberg catalog support is improving (REST catalog integration arrived in 2024).
- **Native Parquet, JSON, CSV reads from local disk or S3.** Including direct queries against hundreds of files, with predicate and projection pushdown.
- **Strong SQL coverage.** Window functions, CTEs, lateral joins, recursive CTEs, JSON functions, regex: DuckDB is a real SQL implementation, not a toy.
- **Excellent Python and R integration.** Arrow-native interchange with pandas, Polars, NumPy.
- **Embedded extensions** for JSON, full-text search, spatial (the DuckDB Spatial extension), vector similarity (vss), and increasingly DuckDB-NextGen experimental features.
- **Sub-millisecond startup.** No connection overhead, no cluster cold-start.


DuckDB's limits:


- **Single-node.** Even with multiple cores, you are bound by one machine's resources. Workloads that exceed the machine's RAM or disk need to be split or escalated.
- **Limited concurrent-writer support.** DuckDB is not designed for high-throughput concurrent writes; it is a query engine first.
- **No managed service comparable to a warehouse.** MotherDuck is the closest (DuckDB-as-a-service, with cloud storage), but for a multi-team shared analytical platform, the operational model is different from Snowflake.


The natural use cases: ad-hoc analysis, ETL transformations, ML feature engineering on moderate-sized data, evaluation harnesses for RAG systems (Sneha uses DuckDB this way), embedded analytics in applications.


## 7.4 Polars: the high-performance DataFrame


Polars is a DataFrame library written in Rust, with Python bindings. It is built on Arrow and competes directly with pandas. Where pandas is single-threaded and built on NumPy (which is mostly row-major), Polars is multi-threaded and built on Arrow (which is columnar).


```
import polars as pl

df = pl.scan_parquet("s3://bucket/orders/*.parquet")  # lazy scan
result = (df
    .filter(pl.col("event_time") >= "2026-04-01")
    .group_by("customer_id")
    .agg(
        pl.count().alias("order_count"),
        pl.col("total").sum().alias("total_spend"),
    )
    .sort("total_spend", descending=True)
    .limit(100)
    .collect()  # execute
)
```


Polars's defining features:


- **Lazy evaluation.** Operations build a query plan; `collect()` executes it. The planner can push predicates down, prune columns, and eliminate redundant operations, using the same techniques as a SQL engine.
- **Multi-threaded execution.** Polars uses all cores by default.
- **Strong typing and helpful errors.** Polars catches type mismatches at plan time, before execution; pandas often discovers them at runtime in odd ways.
- **Arrow-native.** Interchange with PyArrow, DuckDB, and other Arrow tools is zero-copy.


Polars vs DuckDB: both run on the same machine, both are columnar and vectorized, both are Arrow-native. The distinction is *interface*: DuckDB is a SQL engine; Polars is a DataFrame API. For queries that fit naturally in SQL, DuckDB is often more concise. For pipelines that involve complex Python logic intermixed with data transformations, Polars is often more ergonomic. The two interoperate well: a Polars DataFrame can be queried with DuckDB SQL, and a DuckDB query result can be a Polars DataFrame.


In practice, teams often use both. Felix uses Polars for feature engineering scripts (Python-native fits his ML workflow). Aisha uses DuckDB for ad-hoc analytical queries against Iceberg.


## 7.5 Daft: the multimodal and distributed DataFrame


Daft is a 2024-emerging DataFrame library positioned for two adjacent gaps: workloads with **multimodal data** (images, embeddings, JSON, binary blobs) and workloads that exceed a single node.


```
import daft

df = daft.read_parquet("s3://bucket/satellite_tiles/*.parquet")
# Daft 2026 expression API; verify against your version's exact namespace conventions.
df = df.with_column("image_bytes", df["image_url"].url.download())
df = df.with_column("image", df["image_bytes"].image.decode())
df = df.with_column("thumbnail", df["image"].image.resize(128, 128))
df = df.where(df["cloud_pct"] &#x3C; 20.0)
df.show()
```


Daft's features that distinguish it from DuckDB and Polars:


- **First-class support for image and tensor columns.** Decode, resize, embed: all without leaving the DataFrame model.
- **Distributed execution via Ray.** A Daft DataFrame can scale from one node to a Ray cluster, with the same API.
- **Native Lance integration** for multimodal datasets.
- **Native Iceberg support.**


Daft is the right choice when (a) the data is multimodal (this is Sneha's and Aisha's territory in Chapter 19), or (b) the workload exceeds single-node capacity and you want a DataFrame API rather than Spark's heavier model. For pure tabular analytical workloads on one machine, DuckDB or Polars is usually faster and simpler.


## 7.6 The 50 GB query: DuckDB vs Snowflake vs Spark (Workflow W3)


Let's make the cost-and-latency comparison concrete. The setup: 50 GB of clickstream events, stored as Parquet on S3, partitioned by date. The query: a 7-day window, grouped by customer, returning top-100 spenders.


```
SELECT
    customer_id,
    COUNT(*) AS event_count,
    SUM(value) AS total_value
FROM clickstream
WHERE event_time >= '2026-04-01' AND event_time &#x3C; '2026-04-08'
GROUP BY customer_id
ORDER BY total_value DESC
LIMIT 100;
```


Three execution environments:


### DuckDB on a single m6i.4xlarge EC2 instance (16 vCPU, 64 GB RAM)


- Cold-start: about 1 second (instance is warm; DuckDB process starts instantly).
- Query execution: about 30 seconds. DuckDB streams Parquet from S3, prunes by partition, projects only needed columns, executes the group-by in parallel across cores.
- Data egress: free (intra-region S3 → EC2).
- Compute cost: 0.768 USD/hour × (30 sec / 3600) ≈ **0.006 USD per query**.
- Operational complexity: trivial. The instance is just one EC2 machine.


### Snowflake on an X-Small warehouse (1 credit/hour)


- Cold-start: 0-10 seconds (warm warehouse) to 60+ seconds (cold).
- Query execution: about 8-15 seconds. Snowflake's optimizer prunes effectively, parallel scan of micro-partitions.
- Compute cost: assume 2 USD/credit (varies by edition/region); X-Small at 1 credit/hour for 15 seconds = 2 USD × 1 × 15 / 3600 ≈ 0.008 USD per query (warm warehouse). Note Snowflake bills a 60-second minimum on cold-start, so the first query of a session costs roughly 0.033 USD.
- Storage cost: separate, ~23 USD/TB/month for Snowflake-managed storage, or zero if reading external Iceberg (assuming you pay S3 directly).
- Operational complexity: managed; no infrastructure.


### Spark on a 4-node r6i.2xlarge EMR cluster (32 vCPU, 256 GB RAM total)


- Cold-start: 3-5 minutes if the cluster isn't already running.
- Query execution (warm cluster): about 25-40 seconds. Spark parallelism is good, but the planning overhead and JVM startup add real cost.
- Compute cost: 2-3 USD/hour for the cluster. If the cluster runs ~10 minutes for one query and lifecycle, 0.50 USD/query.
- Operational complexity: significantly higher. Cluster management, autoscaling, monitoring.


### What this shows


|  | Latency | Cost | Operational |
|---|---|---|---|
| DuckDB | ~30 sec | 0.006 USD | Trivial |
| Snowflake | ~10 sec | 0.008 USD (warm), 0.033 USD (cold) | Managed |
| Spark/EMR | ~30 sec (warm) | 0.50 USD+ | Heavy |


For *this* workload, on *this* data size, DuckDB and Snowflake warm-warehouse are roughly comparable on raw cost (0.006 USD vs 0.008 USD/query at 15s); DuckDB wins decisively on cold-start (no minimum) and on operational simplicity for sub-TB workloads; Snowflake remains preferable when warehouse warm-up amortizes across many concurrent queries.


The numbers change with workload:


- **Smaller data (1-10 GB)**: DuckDB is overwhelmingly the cost winner; latency is sub-second.
- **Bigger data (1 TB+)**: Snowflake's cluster scaling and parallel I/O start to win on latency; DuckDB's single-machine I/O bandwidth becomes the bottleneck.
- **Very bursty workload (one big query a week)**: Snowflake (serverless-like billing) wins on cost; DuckDB requires you to keep an instance running or pay startup time.
- **Continuous-query workload (thousands of small queries per minute)**: DuckDB on a warm instance wins; warehouse cold-start cost is high.


The 2026 discipline: *measure your actual workload*. The single-node engines are not always better, but they are often better, and they are almost always the right thing to try first.


## 7.7 Lance, ADBC, Arrow Flight: the columnar interchange story


Three things round out the Arrow ecosystem in 2026.


**Lance** is a columnar file format optimized for multimodal data and fast random access. Where Parquet is excellent at column-oriented bulk analytics, Lance is better for use cases where you need to fetch arbitrary rows efficiently: vector search, image lookup, multimodal interleaving. Sneha uses Lance for Talisman's RAG corpus storage (Chapter 19 and Chapter 17).


**ADBC** (Arrow Database Connectivity) is the analytical equivalent of ODBC/JDBC. Where ODBC returns rows one at a time, ADBC returns Arrow buffers: columnar, batched, zero-copy. The performance improvement for analytical workloads is dramatic: reading a million rows from Snowflake via ADBC is several times faster than via the row-oriented client.


**Arrow Flight** is the gRPC-based protocol for transferring Arrow data between processes. It supports parallel streams (multiple gRPC connections in parallel for one transfer), zero-copy at each end, and is the wire-level standard for high-performance cross-process Arrow data movement.


Together, ADBC over Arrow Flight is the 2026 way to move analytical data between systems. The Snowflake-to-DuckDB pipeline that took 10 minutes in 2020 with ODBC+CSV takes 30 seconds in 2026 with ADBC+Flight.


## 7.8 When to NOT use single-node


The book has been celebrating the single-node renaissance. Honest cases where distributed is the right answer:


- **Working set genuinely exceeds machine size.** A query that fundamentally needs to scan 10 TB and the largest available machine has 1 TB of RAM and modest disk: you need distribution.
- **Latency at high concurrency.** Hundreds of users running queries simultaneously: you need many compute units, which is what a cluster gives you. (Note: many DuckDB instances on many machines is also "many compute units"; it doesn't have to be a single cluster.)
- **Workloads that genuinely benefit from cluster-scale parallel I/O.** When the bottleneck is reading 5 TB from S3 in under 30 seconds, you need 50 readers in parallel; one m6i.16xlarge can't do it alone.
- **Existing investments and skills.** A team with deep Spark expertise and a working pipeline shouldn't rewrite for theoretical efficiency gains; the migration cost may exceed the savings.


The 2026 default: try single-node first. Measure. Escalate when the data tells you to, not when intuition does.


## 7.9 Exercises


### Concept Check


**Q1.** What is Apache Arrow and what specific problem does it solve?


**Answer:** Apache Arrow is a standardized in-memory columnar data format specification (with reference implementations in many languages). It solves the *serialization tax* problem: before Arrow, every pair of analytical tools had its own internal data layout, so transferring data between (say) Spark and pandas required serializing to a wire format (CSV, JSON, or Parquet) and deserializing on the other side, with the cost often dominating analytical pipelines. With Arrow, two Arrow-native tools share the same memory buffer with zero copy. Arrow is not a database, engine, or file format; it is a memory-layout standard, plus IPC (on-disk/wire serialization), Flight (high-performance wire protocol), and ADBC (analytical database connectivity over Arrow).


**Q2.** Why does the chapter argue that "single-node is the default" in 2026?


**Answer:** Three forcing functions: (a) hardware caught up: 2026 commodity laptops and cloud VMs have tens-to-hundreds of cores and dozens-to-hundreds of GB of RAM, comfortably handling workloads that needed clusters in 2018; (b) most analytical workloads are smaller than people assumed: Jordan Tigani's empirical observation is that the median company's working set is under 100 GB and the 99th percentile is under 10 TB; (c) the engines got dramatically better: DuckDB, Polars, and Daft are real analytical engines, not toys, executing in parallel on a single machine at performance competitive with distributed systems for moderate data sizes.


The result is that the 2018 default ("set up a cluster") was overkill for most users. The 2026 default ("start on one machine, escalate if needed") matches reality.


**Q3.** Distinguish DuckDB, Polars, and Daft. When would you pick each?


**Answer:** **DuckDB** is an embedded SQL analytical database. Best when (a) the workload fits naturally in SQL, (b) you want a query engine library you can import (not a server to operate), (c) you're reading from Parquet, Iceberg, or other analytical formats, (d) you want sub-millisecond startup. The natural choice for ad-hoc analysis and ETL transformations.


**Polars** is a high-performance DataFrame library in Rust with Python bindings. Best when (a) you're writing data pipelines as Python code with complex logic intermixed with transformations, (b) you want lazy evaluation and strong typing, (c) you're already invested in DataFrame-style APIs (Polars is a better pandas), (d) you want to interoperate naturally with the Python ML ecosystem.


**Daft** is a DataFrame library with first-class multimodal-data support and Ray-based distributed execution. Best when (a) the data is multimodal (images, embeddings, binary blobs), (b) you need to scale beyond a single node with a DataFrame API (instead of moving to Spark), (c) you want Lance integration for multimodal storage.


DuckDB and Polars overlap heavily (both are single-node columnar engines, both Arrow-native). In practice teams use both: DuckDB for queries that fit SQL well, Polars for pipelines with complex Python logic. Daft is the choice when you cross into multimodal or distributed.


**Q4.** What is ADBC, and what does it improve over ODBC/JDBC?


**Answer:** ADBC (Arrow Database Connectivity) is the analytical equivalent of ODBC/JDBC. The key difference is the result-set representation: ODBC and JDBC return rows one at a time (or in small batches), with significant per-row marshalling overhead; ADBC returns Arrow buffers, columnar and batched, with zero-copy at the consumer.


The performance improvement for analytical workloads is dramatic. Reading a million-row result from a warehouse via ODBC requires the driver to serialize each row, the consumer to deserialize each row, and both to spend significant CPU on the marshalling. The same read via ADBC transfers Arrow columnar buffers directly; the consumer (e.g., DuckDB, Polars) gets the data in its native format with no per-row work. Real-world speedups of 5-50× are common for large result sets.


ADBC over Arrow Flight is the 2026 standard for moving analytical data between systems: Snowflake → DuckDB, BigQuery → Polars, an external compute pulling from a warehouse, etc.


### Application Problems


**Q1.** A team's nightly ETL pipeline reads 100 GB of source data, transforms it through 10 dbt models, and writes 30 GB of curated tables. Currently runs on a 4-node Spark cluster, takes 90 minutes end-to-end, costs about 40 USD per night. They are considering rewriting on DuckDB. Walk through the trade-off analysis.


Hint
DuckDB needs to fit the working set or stream from S3; 100 GB on a single instance with sufficient RAM is feasible. Cost and operational savings vs migration cost.


**Answer:** Analysis:


**Feasibility.** 100 GB input is comfortably within a single large-instance's capability. An r6i.4xlarge (16 vCPU, 128 GB RAM) at 0.85 USD/hour can read 100 GB from S3, transform it through DuckDB SQL, and write 30 GB back in significantly less than 90 minutes, probably 15-30 minutes given DuckDB's vectorized execution and S3 streaming. Working set during transformation may exceed RAM at peaks; DuckDB spills to disk when needed (use a fast NVMe instance for spills).


**Cost.** r6i.4xlarge at 30 minutes = 0.43 USD per night. Compared to 40 USD for the Spark cluster, this is a **~100× cost reduction**. Annual savings: ~14K USD.


**Operational savings.** No Spark cluster to maintain: no autoscaling, no driver tuning, no Yarn/Kubernetes config. The pipeline becomes one Python script on one instance.


**Migration cost.** Rewriting 10 dbt models from Spark SQL to DuckDB SQL is mostly mechanical (both speak ANSI SQL), but there will be edge cases (window functions with different defaults, Spark-specific UDFs, etc.). Estimate 1-2 weeks of engineering time. The ROI on the migration is months, not years.


**Risk.** What happens when the data grows to 500 GB? DuckDB still handles it on a larger instance (r6i.16xlarge at 512 GB RAM, 3.40 USD/hour, still much cheaper than the Spark cluster). The scale ceiling for DuckDB single-node is several TB; you have years of growth.


**Recommendation:** rewrite. The cost savings, operational simplification, and pipeline-as-code simplicity all favor DuckDB. The migration is low-risk because dbt models translate well.


This is the *typical* 2026 case. Most "Spark pipelines" were never Spark-scale; they were small pipelines on a cluster because Spark was the assumption. DuckDB is the 2026 default, and the savings are often this dramatic.


**Q2.** Sneha is writing an evaluation harness for Talisman's RAG retrieval. She needs to load 500K query-document pairs from Iceberg, compute retrieval metrics (recall@k, MRR, NDCG) per query, and aggregate. Recommend an architecture and explain why.


**Answer:** Single-node DuckDB or Polars, choice driven by code style.


Volume: 500K query-document pairs, with each pair carrying a query string, a retrieved document, and metadata (let's say 1-5 KB per row). Total working set: 0.5-2.5 GB, trivially fitting in memory on any modern machine.


Architecture:


- **Read from Iceberg via DuckDB:** `SELECT * FROM iceberg_scan('s3://talisman/eval/query_docs')` directly into a DataFrame. No serialization between Iceberg and DuckDB; native columnar.
- **Compute metrics in DuckDB SQL** if the metrics fit in SQL (recall@k, MRR are window-functions; NDCG is computable in SQL with some care), or in Polars/pandas if the metric code is in Python (often Python is more readable for ML-style logic).
- **Run the harness on a developer laptop** for iterative development; promote to a small EC2 instance for batch runs.


Why not Spark/EMR: this workload is fundamentally single-node-shaped. The data fits in memory. The metrics computation is parallelizable across queries (each query's metrics are independent) but well within a single machine's cores. Spark would add cluster startup time (longer than the actual computation) and ops overhead (cluster management, autoscaling) for zero benefit.


Why not a warehouse: same reasoning. The data is small; the queries are exploratory (Sneha will iterate on the metrics, tune chunking, re-run). Warehouse cold-start and per-query billing don't make sense for this iteration pattern.


The single-node engines (DuckDB, Polars, Daft) are precisely tuned for this case: small-to-moderate data, iterative work, low operational overhead.


**Q3.** Aisha needs to do a one-off cross-validation between Driftwood's satellite-tile Iceberg table and a vendor-provided CSV file (50 GB) listing tiles the vendor claims to have shipped. She wants to identify discrepancies (tiles in one set but not the other, tiles with different cloud-coverage values). Recommend the simplest possible architecture.


**Answer:** DuckDB on her laptop or on a single EC2 instance. The simplest possible architecture:


```
-- DuckDB session
CREATE VIEW iceberg_tiles AS
    SELECT * FROM iceberg_scan('s3://driftwood/warehouse/satellite_tiles');

CREATE VIEW vendor_tiles AS
    SELECT * FROM read_csv_auto('s3://vendor/manifests/2026-04-shipped.csv');

-- Tiles in Iceberg but not in vendor
SELECT i.tile_id, i.acquisition_time
FROM iceberg_tiles i
LEFT JOIN vendor_tiles v ON i.tile_id = v.tile_id
WHERE v.tile_id IS NULL;

-- Tiles with mismatched cloud coverage
SELECT i.tile_id, i.cloud_pct AS iceberg_cloud, v.cloud_pct AS vendor_cloud
FROM iceberg_tiles i
JOIN vendor_tiles v ON i.tile_id = v.tile_id
WHERE ABS(i.cloud_pct - v.cloud_pct) > 1.0;
```


DuckDB will scan Iceberg using the table format's pruning, scan the CSV with parallel readers, hash-join the two on `tile_id`, and return discrepancies. On Aisha's laptop with 32 GB RAM, this completes in a few minutes for 50 GB of CSV against the Iceberg table.


No cluster. No warehouse. No infrastructure provisioning. One DuckDB session, two SQL queries, done.


The lesson generalizes: for one-off cross-validation, ad-hoc analysis, vendor reconciliation, and similar work, DuckDB is the right answer in 2026 for almost everything that fits within "tens of GB to a few TB." The friction of standing up a warehouse or cluster usually exceeds the time the query takes once running.


### Think Deeper


**Q1.** Jordan Tigani argues "big data is dead." Steelman the opposite position. Where is data actually growing fast enough that the distributed-cluster assumption is correct? What kinds of teams are in that situation?


**Discussion:** The opposite position: data is still growing at most companies, often faster than hardware improves on a per-machine basis. The teams where the distributed assumption is correct:


- **Hyperscalers themselves.** Google, Meta, Amazon, Microsoft: they process workloads where a single machine is genuinely not enough.
- **Companies with telemetry-heavy workloads.** Observability data, IoT, ad-tech impression logs: these generate billions of events per day, and the analytical workloads against them often genuinely need distributed compute.
- **Companies with multimodal data at scale.** Driftwood's satellite imagery, autonomous-vehicle sensor data, video platforms: petabyte-scale storage that needs cluster-scale processing.
- **Companies with very wide tables and complex joins.** A 5,000-column dimension table joined to multiple 50B-row fact tables in real time.
- **Companies with very high analytical concurrency.** Hundreds of analysts running queries simultaneously.


Tigani's claim is empirically right for the median company. It is not right for every company. The discipline is to *measure your actual workload*, not to assume one extreme or the other. A team running 1 TB workloads should consider single-node; a team running 100 TB workloads probably needs distribution; a team running 10 PB workloads definitely does.


Where Tigani's claim has been weaponized: as an argument against ever investing in distributed compute. This is wrong. The right reading is "default to single-node, escalate to distributed when measurement says so."


**Q2.** The chapter's table compares DuckDB, Snowflake, and Spark on a 50 GB workload. The comparison ignores at least three things that matter in practice: concurrency, governance, and ecosystem. Pick one and discuss how it changes the comparison.


**Discussion:** I'll take **concurrency**. The comparison assumed one query at a time. In practice, an analytics team has many concurrent users.


DuckDB on a single instance handles one query at a time well (multi-threaded execution), and multiple queries via separate connections within memory limits, but the model is "this instance is a personal or small-team analytical machine." Sharing one DuckDB instance across 50 simultaneous analysts is operationally awkward (lock contention on metadata, memory pressure from concurrent results); the natural pattern is one instance per analyst (which is cheap, but each loses the warm cache).


Snowflake handles concurrency natively; it is designed for many simultaneous users hitting a shared warehouse. The auto-suspend / resume behavior, the warehouse scaling, the result-cache (which serves repeated queries for free) all make Snowflake excellent at the "50 analysts running queries throughout the day" workload.


Spark handles concurrency through the cluster but is heavier: cold-start time, JVM overhead per job. Within a single Spark session, concurrent queries share resources well.


Practical implication: the cost comparison shifts when concurrency is high. Snowflake's result cache and shared warehouse become disproportionately valuable. DuckDB stays cheaper *per analytical workload*, but the operational model ("everyone gets their own DuckDB") has a cost that the simple per-query comparison hides.


A robust 2026 architecture often combines them: Snowflake (or a managed warehouse) for the shared analytical workload that supports many users; DuckDB for individual ETL pipelines, evaluation harnesses, and ad-hoc deep dives where one engineer owns the work. The single-node renaissance doesn't displace the warehouse for all uses; it displaces it for specific patterns where the warehouse was overkill.


**Q3.** The Arrow / ADBC / Flight / Parquet / Iceberg / Lance ecosystem of 2026 looks unusually coherent. Is this a temporary alignment that will fragment in 2027-2030, or a structural convergence that we can rely on for the next decade? What forces might disrupt it?


**Discussion:** The convergence is real and surprisingly durable. The forces holding it together:


- **Common substrate (Arrow) lowers the cost of interoperation.** Every new analytical tool's marginal cost of joining the ecosystem is low.
- **No single vendor controls it.** Arrow is Apache; DuckDB is independent; Polars is independent; Lance is from LanceDB (a startup, not a hyperscaler); Iceberg is Apache. There's no monopolist with an incentive to fragment.
- **The economic gravity of standardization.** Once Arrow won, fragmenting would cost every tool that adopted it.


Forces that might disrupt it:


- **A hyperscaler-led alternative.** If AWS, GCP, or Azure pushes a proprietary-but-better format and bundles it with compelling pricing for their compute, the ecosystem could splinter regionally (everyone on AWS uses one thing; everyone else uses another).
- **A genuinely better technical substrate.** If a 2028 columnar format is dramatically better than Arrow (better compression, better random access, better for AI workloads), the ecosystem could converge there instead. But the switching cost is high, so the new format would need to be a significant improvement.
- **The AI-stack data layer's needs.** Embeddings, vector indexes, multimodal data: these have access patterns Arrow wasn't designed for. Lance is an early answer; other formats might emerge. The ecosystem could fragment along "tabular analytics on Arrow/Parquet" vs "AI/multimodal on Lance or successor."


My read: the convergence holds for at least 5 years. Arrow / Parquet / Iceberg are durable for tabular analytics. Lance is becoming durable for multimodal. The AI-stack data layer is the most likely source of innovation pressure, but innovations there will probably *extend* the ecosystem (new formats interoperable with Arrow) rather than fragment it. The economic gravity is too strong to easily break.


## Chapter Summary


The single-node renaissance is real in 2026. For most analytical workloads (under ~1 TB), one good machine running DuckDB or Polars or Daft is faster, cheaper, and operationally simpler than a cluster. Apache Arrow is the in-memory columnar substrate that ties the ecosystem together; ADBC and Arrow Flight extend it to the wire-level. Lance is the columnar format optimized for multimodal data and random access (we return to it in Chapter 19).


DuckDB is the embedded SQL analytical database: sub-millisecond startup, native Parquet and Iceberg, strong SQL coverage. Polars is the high-performance DataFrame library: Rust-fast, lazy, multi-threaded, Arrow-native. Daft adds multimodal and distributed execution via Ray. We worked through the 50 GB query benchmark: DuckDB at 0.006 USD/query, Snowflake at ~0.008 USD/query warm (0.033 USD on cold-start), Spark at 0.50 USD+/query, with latencies in the 10-30 second range for all three.


The 2026 default: start on one machine; measure; escalate to distributed only when the data tells you to. The single-node engines coexist with warehouses and clusters; they don't displace them for all uses, but they displace them for many uses where the cluster was overkill.


The next chapter begins Part IV (Ingestion and Streaming), starting with batch ingestion: Fivetran, Airbyte, custom Python, and when each pays.

© Socratopia — socratopia.app← PreviousPartitioning, Clustering, Compaction: Lakehouse Performance DisciplineNext →Batch Ingestion: Fivetran, Airbyte, Custom Python, and When Each Pays•*The 50 GB benchmark lands at $0.006/query on DuckDB vs $0.50+ on Spark — two orders of magnitude. Next time someone proposes a cluster, want to run the one-machine version first and let the numbers decide?

Download FreeSocratopia · No reading required · No language barrier