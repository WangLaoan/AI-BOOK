# Chapter 5: Time-Series and Telemetry Storage: ClickHouse, TimescaleDB, InfluxDB, and the Observability-Data Crossover


There is a class of analytical workload that doesn't fit cleanly into the warehouse-versus-lakehouse axis: time-series. Stock ticks, IoT telemetry, application observability metrics, server logs, ad-impression events, IoT sensor streams, and high-frequency game telemetry all share a shape (high-cardinality keys, append-only writes at extreme volume, queries that slice by time windows and group by some dimension, retention policies that delete or downsample old data), and a lakehouse is rarely the right substrate for them. This chapter is about the three major systems in 2026 that fit the shape, the workloads they serve, and a 2026 architectural question that bites teams: where does the application observability data end, and where does feature-engineering source data begin?


Felix's Harborline runs application observability on Prometheus and Grafana, business telemetry (ad clicks, app events) on ClickHouse, and fraud-feature source data on Kafka into Iceberg. Three pipelines, three storage substrates, three different lifetimes. This is by design, and the design choices that produce it are this chapter.


## 5.1 What "time-series workload" actually means


Time-series is not a data type. There is no special time-series data; a timestamp column on any table makes it "time-series" in some loose sense. What distinguishes time-series workloads is the *access pattern*:


- **High-throughput append.** Writes come in faster than reads. A single Harborline server emits 10,000 metrics per second; multiplied across the fleet, that is millions of metric points per second.
- **Time-range slicing.** Reads almost always have a `WHERE time BETWEEN ... AND ...` predicate. The query is "what happened in the last 5 minutes / hour / 24 hours / 7 days."
- **Aggregation by dimension.** Reads group by a dimension (host, customer_id, region, endpoint) and aggregate a numeric (count, sum, average, percentile) over the time window.
- **Retention with downsampling.** Old data is either deleted or downsampled (kept at coarser granularity). Raw 1-second metrics for 2 days; 1-minute aggregates for 30 days; 1-hour aggregates for 1 year.
- **High dimensional cardinality, sometimes.** "Cardinality" in time-series usage means the number of distinct combinations of label values. A metric tagged with `(host, endpoint, status_code)` across 10K hosts × 1K endpoints × 50 status codes has 500M distinct series, which crushes some systems.


Analytical warehouses can handle some of these patterns; they handle few of them well at the volumes that time-series workloads generate. The three systems in this chapter are specialized for the shape.


### Definition: Time-series workload


A **time-series workload** is one where (a) writes are predominantly append-only with timestamps; (b) reads slice by time range and aggregate by dimension; (c) write volume is much larger than read volume (often 100× or more); (d) data has a defined lifetime, after which it is deleted or downsampled. The data substrate must support high-throughput append, fast time-range pruning, efficient aggregation, and retention/downsampling policies as first-class operations.


## 5.2 The three systems


### ClickHouse


ClickHouse is the columnar analytical database that grew out of Yandex Metrica in 2009-2016 and was open-sourced in 2016. It uses the MergeTree storage engine: a log-structured merge-tree that organizes data into immutable parts on disk, with background merges to compact parts and apply transformations. Reads scan parts; the engine uses sparse primary-key indexes and per-column compression to read minimal bytes.


ClickHouse's strengths:


- **Extreme query performance for analytical aggregations over time ranges.** A `SELECT count(), avg(latency_ms) FROM events WHERE timestamp >= now() - INTERVAL 1 HOUR GROUP BY endpoint` against a billion-row table can return in milliseconds with the right schema design.
- **Strong column-level compression.** Codecs (Delta, DoubleDelta, Gorilla for floats, LZ4, ZSTD) often deliver 10-20× compression on time-series data.
- **Linear scaling on hardware.** A single ClickHouse server handles workloads that would need multi-node Spark or distributed warehouses; a ClickHouse cluster scales to multi-PB.
- **Strong streaming-ingest support.** Materialized views compute aggregates at ingest time; consumers query the materialized view, not the raw table. This is the secret sauce of ClickHouse's 2026 performance for high-cardinality dashboards.


ClickHouse's weaknesses:


- **Operational complexity for clusters.** Single-node is easy; multi-node clustering (ZooKeeper or ClickHouse Keeper, replication, sharding) has real ops cost. Managed offerings (ClickHouse Cloud, Altinity, Tinybird) absorb some of this.
- **Mutations are second-class.** Updates and deletes are supported but expensive (they trigger background part rewrites); the data model assumes append-mostly.
- **No transactional cross-table guarantees.** ClickHouse is not a transactional database; cross-table joins and updates have eventual-consistency semantics in some cases.


ClickHouse is Felix's choice for business telemetry at Harborline: ad clicks, app events, user sessions. Volume is high, queries are time-range aggregates, and read latency matters because the data backs operational dashboards.


### TimescaleDB


TimescaleDB is a Postgres extension that adds hypertables (auto-partitioned time-series tables), continuous aggregates (materialized views with automatic refresh), and compression. It is PostgreSQL underneath, so all the Postgres tooling, ecosystem, SQL extensions, and operational familiarity apply.


TimescaleDB's strengths:


- **Postgres compatibility.** Existing SQL skills, existing operational tooling (pg_dump, replication, monitoring), existing application drivers all work.
- **Transactional semantics.** Unlike ClickHouse, TimescaleDB inherits Postgres's full ACID guarantees, including transactions that span multiple tables, foreign keys, etc.
- **Continuous aggregates with automatic refresh.** Materialized views that incrementally refresh as new data arrives: efficient and ergonomic.
- **Strong for moderate-scale time-series.** Up to tens of TB on a single node is comfortable; with replication, more.


TimescaleDB's weaknesses:


- **Scale ceiling.** TimescaleDB is Postgres; Postgres single-node has a scale ceiling. For multi-PB workloads, ClickHouse or specialized cloud time-series databases (CockroachDB DistSQL, Cassandra-based stores, Snowflake) are more appropriate.
- **Per-row compression is moderate.** Better than vanilla Postgres, not as aggressive as ClickHouse's columnar codecs.


TimescaleDB is the right choice when you have Postgres-shaped data with a time-series access pattern and a moderate scale ceiling. A Harborline team-internal dashboard with operational metrics from 200 services might use TimescaleDB; the much-higher-volume business telemetry goes to ClickHouse.


### InfluxDB


InfluxDB is the canonical purpose-built time-series database, originally written for IoT and monitoring use cases. The 2.x line introduced Flux, a functional query language; the 3.x line (the rewrite on top of Apache Arrow and DataFusion; alpha/beta 2023, OSS GA early 2025) gave it columnar storage and Parquet-based archival, on the same query-engine substrate that powers Polars and several other 2026 systems.


InfluxDB's strengths:


- **Strong purpose-built tooling for monitoring/IoT.** Tagging, retention policies, downsampling, dashboards (with Grafana) are first-class.
- **InfluxDB 3.x performance.** The Arrow/DataFusion rewrite is competitive with ClickHouse on many time-series workloads.
- **Edge story.** InfluxDB has a strong edge / lightweight deployment story (InfluxDB Edge, OSS) that ClickHouse doesn't natively cover.


InfluxDB's weaknesses:


- **Smaller ecosystem than ClickHouse.** Fewer integrations, fewer engineers fluent in it.
- **Flux's adoption was uneven.** The 3.x line returned to SQL, which is good, but the language churn was costly.


InfluxDB is the right choice for monitoring and IoT workloads where the team values the purpose-built tooling. It is not what we'd pick for general business-analytics time-series.


## 5.3 Why not just use a warehouse for time-series


A reasonable question: Snowflake handles a billion rows; why not put time-series there?


The answer is cost and access-pattern fit. Snowflake's per-query compute cost, even with the most efficient warehouse, is meaningfully higher than ClickHouse's for the same time-range aggregation. For dashboards that issue thousands of queries per minute (operational dashboards do), Snowflake's billing model gets expensive fast. ClickHouse on dedicated hardware (or in a per-instance-hour cloud model) is dramatically cheaper for this access pattern.


Second, time-series data's *write* model (millions of points per second, append-only) fits poorly into Snowflake's micro-partition + clustering model. You can stream into Snowflake (via Snowpipe), but at high volumes the storage cost and the COPY latency compound.


The 2026 answer is: warehouses are great for business analysis where queries are exploratory and writes are batched. Time-series workloads (high-volume append, dashboard queries, retention policies) are better served by purpose-built engines.


## 5.4 The observability-data crossover


This is the 2026 architectural question worth getting right. Three categories of data look similar on the surface (they all have timestamps, hosts, metrics) but are radically different in their lifetimes, access patterns, and ownership:


1. **Application observability data.** Logs, metrics, traces from your services. Generated by the application; consumed by SRE/oncall for debugging and alerting. Retention: 7-30 days typically (some longer for compliance). Owner: platform/SRE team. Stack: Prometheus + Grafana + Loki + Tempo, or Datadog, or New Relic, or Honeycomb.


2. **Business telemetry.** Events generated by the application about user actions: clicks, purchases, sessions, conversions. Consumed by product analytics, marketing, growth. Retention: years (this is historical record). Owner: data team. Stack: Snowflake / BigQuery / ClickHouse warehouse pattern + an event-collection layer (Segment, Snowplow, RudderStack, or custom).


3. **Feature-engineering source data.** Events used to compute ML features. Same raw events as business telemetry, often. Consumed by the ML pipeline. Retention: depends on the model's training data window. Owner: data engineering / ML engineering.


The mistake teams make is treating these as one pipeline. Common failure modes:


- **"Just use Prometheus for everything."** Works for application metrics; fails for business telemetry because Prometheus has retention and cardinality limits unsuitable for business questions. Six months later, "how many users made a purchase yesterday" can't be answered from Prometheus.
- **"Just put everything in the warehouse."** Works for business telemetry; fails for application observability because warehouse query latency (seconds-to-minutes for cold queries) is incompatible with debugging at 3 AM. SRE can't wait for a Snowflake query to finish to know if the service is degraded.
- **"Just use ClickHouse for everything."** Works for both observability and business telemetry; *misses* the operational concerns of application observability (alert routing, log-correlation with traces, the Grafana / dashboard ergonomics) and forces feature engineering to use ClickHouse, which is suboptimal for ML training workflows that want Iceberg + DuckDB or Spark.


### Common Misconception


The misconception is "telemetry is one pipeline." The three categories share data shape and disagree on ownership, lifetime, latency, and tooling. Treating them as one pipeline produces compromises that satisfy nobody. The discipline is to draw the lines explicitly and let three pipelines do three jobs well.


The 2026 architectural pattern Felix uses at Harborline:


- **Application observability** lives in Prometheus + Grafana + Loki + Tempo, with 14-day retention and a separate cold-tier (S3-backed) for the rare cases anyone wants to look further back.
- **Business telemetry** lives in ClickHouse (real-time dashboards) and Iceberg (long-term retention, queried via DuckDB / Spark). A single event-collection layer (in-house in Felix's case; Segment or Snowplow in other companies) writes to both.
- **Feature-engineering source data** is the Iceberg copy of business telemetry, with a Flink job downstream computing features into the online store (Chapter 14).


Three pipelines, three substrates, one event-collection layer. The duplication of events across ClickHouse and Iceberg is intentional: each substrate is tuned for its consumer.


## 5.5 Cardinality, the silent killer


Cardinality (the number of distinct combinations of label values) is the operational nemesis of time-series systems.


A metric like `http_request_duration_seconds{host, endpoint, status_code, user_id}` looks innocuous. Add `user_id` and you have suddenly created millions of distinct series, one per user. Prometheus, InfluxDB, and ClickHouse all degrade with high cardinality, in different ways:


- **Prometheus** stores each unique label combination as a separate time series. High cardinality means memory pressure on the Prometheus server and slow queries.
- **InfluxDB** has similar issues; older versions had a `max-series-per-database` limit; 3.x improved this but cardinality still affects performance.
- **ClickHouse** handles cardinality better than the others because its column-oriented storage doesn't materialize one series per combination. But MergeTree's sparse-index design assumes the primary key sorts data effectively; high-cardinality primary keys defeat this.


The 2026 discipline: cardinality is a budget. When you add a label to a metric, ask whether the label's cardinality is bounded (`status_code`: ~50 values, fine; `user_id`: unbounded, almost always a mistake in observability metrics). For metrics where the high-cardinality dimension matters (per-user error rates, say), use a different system: ClickHouse for the high-cardinality analytical case; a separate "by-user" event store for individual user diagnostics.


The most common mistake is putting `user_id` or `request_id` in observability metrics. Those belong in traces (where unique identifiers are first-class) or in event stores, not in metrics. The 2026 OpenTelemetry conventions formalize this separation; engineers learning OpenTelemetry are absorbing the cardinality discipline as a side effect.


## 5.6 Retention and downsampling


Time-series data's retention discipline is one of the system's most useful features and one of the most under-specified parts of most teams' setups.


Three retention patterns to know:


1. **Hard delete.** Data older than N days is removed. Simple, brutal, common for observability (you probably don't need 5-year-old per-second CPU metrics).
2. **Downsample then delete.** Data is aggregated to coarser time buckets (1-second → 1-minute → 1-hour) as it ages, with the finer-grained data deleted. The classic monitoring retention: raw for 2 days, 1-minute for 30 days, 1-hour for 1 year.
3. **Tier and keep.** Hot data on fast storage, warm data on cheaper storage, cold data archived. ClickHouse has `TTL` policies that move parts between volumes; this maps to S3-tiering policies in Chapter 3.


The right choice depends on the data's value:


- **Observability metrics:** downsample + delete. The 1-second resolution from six months ago is not worth keeping.
- **Business telemetry:** tier and keep. You may want to ask "what was the conversion rate two years ago." Hot data in ClickHouse, cold copy in Iceberg.
- **Feature source data:** tier and keep, with the cold tier driven by your model retraining window. If you train on 2 years of historical data, you keep 2 years.


The pattern Felix uses at Harborline for ClickHouse business telemetry:


```
CREATE TABLE events_raw (
    timestamp DateTime64(3),
    event_type LowCardinality(String),
    user_id String,
    properties Map(String, String)
) ENGINE = MergeTree
PARTITION BY toYYYYMM(timestamp)
ORDER BY (event_type, timestamp)
TTL timestamp + INTERVAL 90 DAY TO VOLUME 'cold',
    timestamp + INTERVAL 365 DAY DELETE;

CREATE MATERIALIZED VIEW events_hourly TO events_hourly_table AS
SELECT
    toStartOfHour(timestamp) AS hour,
    event_type,
    count() AS event_count,
    uniqExact(user_id) AS unique_users
FROM events_raw
GROUP BY hour, event_type;
```


The raw table keeps individual events for 90 days hot, 90-365 days on cold storage, and deletes after a year. The materialized view computes hourly aggregates as events arrive; downstream dashboards query the materialized view (small and fast) instead of the raw table (big and slow). The materialized view itself can have a longer retention than the raw table: the hourly aggregates for the last 5 years are tiny compared to the raw events.


This is the ClickHouse pattern that distinguishes well-operated deployments from struggling ones: aggressive use of materialized views to pre-compute the queries that dashboards will run, instead of repeatedly aggregating raw data at query time.


## 5.7 The boundary in practice: Harborline's event flow


To make the boundary concrete:


```
[Web/mobile app] ──── click events ────► [Event collection: in-house gateway]
                                              │
                       ┌──────────────────────┼──────────────────────┐
                       ▼                      ▼                      ▼
                  [ClickHouse]            [Kafka topic]          [Loki]
                  (1-year retention,     (1-week retention,    (logs for
                   real-time dashboards)  feature pipeline)     SRE only,
                                          │                      14 days)
                                          ▼
                                     [Flink job:
                                      windowed aggregates,
                                      writes to feature store
                                      online + offline]
                                          │
                                          ▼
                                     [Iceberg events table]
                                     (5-year retention,
                                      tiered to Glacier
                                      after 90 days,
                                      consumed by ML training)
```


Three storage substrates (ClickHouse, Kafka-then-Iceberg, Loki), three consumers (analytics dashboards, ML feature pipeline, SRE), one source of truth at the event-collection gateway. The duplication is intentional. The discipline that holds it together is the contract on the event schema: every event has a stable shape, validated at the gateway, contract-tested in CI (Chapter 23 territory).


## 5.8 Exercises


### Concept Check


**Q1.** What distinguishes a "time-series workload" from a general analytical workload? List four characteristics.


**Answer:** (1) **High-throughput append** — writes are predominantly append-only and arrive at much higher volume than reads (often 100× or more). (2) **Time-range slicing** — reads almost always have a `WHERE time BETWEEN ... AND ...` predicate. (3) **Aggregation by dimension over time windows** — the dominant read pattern is grouping by a dimension (host, customer, region) and aggregating a numeric (count, sum, average, percentile) within a time bucket. (4) **Retention with downsampling or deletion** — old data is either deleted or aggregated to coarser granularity as it ages. A fifth, sometimes: high dimensional cardinality, which is the silent killer.


A general analytical workload (e.g., a customer-360 dashboard) might have time predicates but typically doesn't have the append-volume asymmetry, the time-window aggregation, or the retention/downsampling pattern. The shape is different, and the right substrate is different.


**Q2.** Why is high cardinality a problem in time-series systems, and what 2026 discipline mitigates it?


**Answer:** High cardinality (the number of distinct combinations of label values) is a problem because most time-series engines (Prometheus, InfluxDB, even ClickHouse) optimize for "many points per series, manageable number of series." When the number of distinct series grows (one series per user, say), memory pressure mounts, query planners degrade, indexes lose effectiveness. A system that handles 100K distinct series well may struggle at 10M and crash at 100M.


The 2026 discipline: cardinality is a budget. Bounded-cardinality labels (status code, region, severity) are fine. Unbounded-cardinality labels (user_id, request_id, session_id) almost always belong elsewhere: in traces (where unique IDs are first-class), in event stores (where you slice events one at a time), or in business-telemetry warehouses (where the analytical engine handles cardinality differently). The OpenTelemetry conventions formalize this: metrics carry bounded labels, traces carry unique IDs.


**Q3.** Explain the difference between application observability data, business telemetry, and feature-engineering source data. Why is treating them as one pipeline a mistake?


**Answer:** Application observability data is logs, metrics, and traces from services, consumed by SRE/oncall for debugging and alerting. Retention is short (days to weeks). Latency requirement is low (sub-second for dashboards). Owner is platform/SRE.


Business telemetry is events about user actions (clicks, purchases, sessions), consumed by product analytics, marketing, growth. Retention is long (years). Latency requirement is moderate (seconds for dashboards). Owner is the data team.


Feature-engineering source data is events used to compute ML features, often the same underlying events as business telemetry but consumed by ML pipelines. Retention depends on the training data window. Latency requirement varies (offline batch for training, sub-second for online inference). Owner is data engineering / ML engineering.


Treating them as one pipeline is a mistake because: (a) retention policies conflict (observability wants 14 days, business wants 5 years); (b) latency requirements conflict (SRE needs sub-second; ML training can wait); (c) tooling preferences conflict (Grafana for SRE, dbt + Iceberg for data team); (d) cardinality and schema discipline differ (observability metrics are bounded; business events can be arbitrary). The 2026 pattern is three pipelines from one collection layer, with intentional duplication.


**Q4.** When would you pick TimescaleDB over ClickHouse?


**Answer:** TimescaleDB wins when (a) the data has Postgres-shaped relational structure with foreign-key constraints, transactional semantics, or complex joins that benefit from Postgres's mature optimizer; (b) the team's operational expertise is in Postgres and the cost of learning ClickHouse is real; (c) the scale ceiling is moderate (tens of TB, not multi-PB); (d) the existing infrastructure (replication, backup, monitoring) is Postgres-native. ClickHouse wins on raw analytical performance, scale, compression, and purpose-built materialized views for time-series aggregations.


A concrete decision: a team running 50 microservices, each with operational metrics they want to aggregate in dashboards, where the metrics need to be cross-joined with the service catalog (also in Postgres): TimescaleDB. A team running billions of business events with high-cardinality analytical queries: ClickHouse.


### Application Problems


**Q1.** Felix's Harborline is adding a new "fraud-investigation tool" for compliance analysts. Analysts need to query individual transactions (not aggregated), filter by user and date range, and see the full event timeline. Volume is approximately 50 transactions/second baseline (10× during high-fraud periods). Tools queries are sporadic and ad-hoc. Recommend a storage and indexing approach.


Hint
This is not aggregated analytics; it's per-record retrieval. ClickHouse can do it but a different pattern may be better.


**Answer:** The workload (per-transaction lookup by user + date range, with full event detail) is closer to an OLTP-with-time-range pattern than a time-series-aggregation pattern. Three viable approaches:


(a) **Postgres with a partitioned table.** Partition the `transactions` table by month on `event_time`; index on `(user_id, event_time)`. Volume of 50/sec baseline (4.3M/day) is comfortable for Postgres. Reads are point lookups by user with a date filter: exactly what the index serves. Operational complexity: low, since Postgres is already in the stack.


(b) **ClickHouse with `ReplacingMergeTree` and the right ORDER BY.** Use ClickHouse with `ORDER BY (user_id, event_time)`; reads on a specific user + date range scan a tiny sequential range. Strong fit if the data is also being aggregated for other analytics, so the team can use one substrate.


(c) **Iceberg + DuckDB on a laptop or small box.** Partition Iceberg by `bucket(64, user_id)` + `month(event_time)`. Reads with `user_id` filter prune to one bucket; reads with date filter prune to one month. DuckDB queries Iceberg directly. Strong fit if the data is also used for ML training (one substrate serving two consumers).


My recommendation: **(a) Postgres with a partitioned table** if the analyst tool is the *only* consumer of this data. The simplicity of "transactions is a Postgres table you can query with Postgres tools" is real. **(b) ClickHouse** if the same transaction data is also feeding analytical dashboards (which it likely is, in Felix's stack). **(c) Iceberg + DuckDB** if the data is also feeding ML training (which it is for fraud features).


For Harborline, which already has all three, the answer is "Iceberg is the source of truth; DuckDB serves the analyst tool with sub-second queries on the user-bucketed partition spec." Use one source of truth where you can.


**Q2.** Aisha is asked to add per-satellite-tile sensor telemetry (temperature, voltage, error codes from each tile's processing pipeline) for monitoring purposes. Volume is ~50K points per minute per satellite, 5 active satellites = 250K points/minute = 4.2K points/second. Retention: 30 days raw, 1-minute aggregates for 1 year, 1-hour aggregates for 5 years. Recommend a system.


**Answer:** At 4.2K points/sec sustained, this workload is well within TimescaleDB's comfort zone (TimescaleDB handles 100K+ points/sec on a single node without effort). The right answer here is TimescaleDB unless Driftwood already operates ClickHouse for another workload, in which case ClickHouse is fine; at this volume there is no engine-side reason to introduce ClickHouse if TimescaleDB isn't already there. Driftwood is described as a satellite-data company without prior ClickHouse exposure (Aisha's stack in Ch.4/6 is Iceberg + Polaris + dbt, not ClickHouse), so TimescaleDB-on-Postgres is the strictly simpler choice: it's one Postgres engine the team already knows, with hypertables doing the time-series specialization. ClickHouse becomes the right answer only if (a) ingest rises 50× to ~200K/sec sustained, or (b) the query mix shifts heavily to multi-dimensional aggregations where ClickHouse's columnar storage and vectorized engine pay back.


**Q3.** Sneha's Talisman AI has an audit-log workload: every retrieval query, every document fetched, every paralegal action is logged for compliance. Volume is ~100/sec, retention is 7 years (legal requirement). Queries are sparse: lookups by user, by document, by date range, often for audit responses to specific incidents. Pick a storage strategy.


**Answer:** The constraints are: low write volume (100/sec is trivial for any system), long retention (7 years is meaningful for storage cost), sparse and varied queries (no single dominant pattern). This is not actually a time-series workload; it is an *audit log* workload, and the right substrate is one that gives long-term cheap storage with reasonable query flexibility.


Recommendation: **Iceberg on S3, with lifecycle tiering**. Partition by `month(event_time)` + `truncate(2, event_type)`. New data on S3 Standard, transition to Standard-IA after 90 days, transition to Glacier Instant Retrieval after 1 year (so audit retrievals still complete in milliseconds), transition to Glacier Flexible Retrieval after 3 years (audit retrievals take minutes, acceptable for compliance response). Query with DuckDB or Trino on demand.


Why not ClickHouse: the workload is low-volume but high-retention; ClickHouse's TTL-to-cold-volume is good but the cold storage cost on dedicated infrastructure is higher than S3 Glacier. The query pattern doesn't demand sub-second; minutes are fine. Iceberg's audit-friendly properties (immutability, time travel, lineage emission) match the compliance context exceptionally well.


This is a case where "looks like time-series" is actually "looks like compliance archive," and the right pick is the lakehouse, not the time-series database. The discipline is to look at the access pattern, not the data type.


### Think Deeper


**Q1.** The chapter argues for three separate pipelines (observability / business telemetry / feature engineering) from one event-collection layer. Construct the argument *against* this position: why might a small team rationally choose to unify these pipelines? At what scale does the "one pipeline" approach break, and what is the symptom?


**Discussion:** The argument against three pipelines is operational simplicity. At a small team (say, fewer than 20 engineers), the overhead of operating three substrates (Prometheus + Loki + Tempo for SRE; ClickHouse for business; Iceberg + Flink for ML) is real. One person on call has to know all three. Schema changes ripple across three pipelines. Each substrate has its own backup, monitoring, scaling, and upgrade story.


A small team might rationally choose: "Everything goes to Postgres until it doesn't, then everything goes to ClickHouse until it doesn't." One substrate, one query language, one operational discipline. The cost is that each pipeline is sub-optimal (SRE's dashboards are slower than Grafana-on-Prometheus, ML training pulls bigger results than necessary, retention is one policy when it should be three), but the saving in operational complexity may be larger than the cost.


The break point is somewhere between 50-200 engineers, depending on data volume. The symptoms:


- ClickHouse cost grows faster than business value because you're paying for ClickHouse retention on observability data that should be deleted in 14 days.
- SRE dashboards get slower as business analytics queries compete for compute.
- ML training pipelines are bottlenecked on the same ClickHouse cluster the dashboards use.
- Retention can't be tuned for one consumer without breaking another (delete events older than 90 days → SRE happy, ML training broken).


When you see these symptoms, the unified pipeline has stopped paying. Split.


**Q2.** Pick one of the three systems (ClickHouse, TimescaleDB, InfluxDB) and steelman it as the *right* choice for a 200-engineer company doing both business telemetry and infrastructure monitoring. What would have to be true of the company's workloads and team for that choice to be unambiguously correct?


**Discussion:** I'll steelman ClickHouse. ClickHouse is unambiguously the right choice for a 200-engineer company doing both business telemetry and infrastructure monitoring if all of the following are true:


- **Volume is high enough that purpose-built tooling pays off.** Hundreds of billions of events per year, multi-TB working set on the analytical side, millions of points per minute on the monitoring side. Below this volume, TimescaleDB on Postgres is operationally simpler.
- **The dashboards driving both business and infrastructure are read-heavy.** Many users hitting many dashboards per minute, each with time-window aggregations. ClickHouse's materialized-view pattern is specifically tuned for this.
- **The team has dedicated infrastructure expertise.** ClickHouse clusters require attention; managed offerings (ClickHouse Cloud, Tinybird) reduce but don't eliminate the operational cost.
- **The company is willing to tolerate ClickHouse's transactional limitations.** No multi-table ACID; mutations are slow; exactly-once across complex flows requires care. If the use cases don't depend on these, fine.
- **OpenTelemetry adoption is mature enough that the SRE team values the unified substrate.** Pushing OTel traces and metrics into ClickHouse (via the ClickHouse Exporter for OTel) is now first-class in 2026, and many teams are doing this. If the SRE team has invested in this stack, ClickHouse is excellent for both observability and business.


The case is strong when all five are true. If any one isn't, the answer becomes "ClickHouse for one, something else for the other," and the operational cost of two substrates returns. At 200 engineers with strong infrastructure team and high volume, I think ClickHouse-for-both is the most defensible single-substrate choice.


**Q3.** The chapter mentions that InfluxDB 3.x is built on Apache Arrow and DataFusion, the same substrate that powers Polars and other 2026 systems. What does this convergence tell you about the state of analytical compute in 2026? Is "everything on Arrow" a fad or a structural shift?


**Discussion:** Apache Arrow has become the de facto in-memory columnar format for analytical compute. Polars uses Arrow internally; DuckDB uses Arrow for interchange; pandas 2.x has Arrow-backed types; DataFusion is built on Arrow; Iceberg and Delta both produce data that becomes Arrow when read into engines; InfluxDB 3.x rebuilt on Arrow. The pattern is that any new analytical compute system in 2024-2026 is either Arrow-native or Arrow-compatible.


The structural shift, not a fad: Arrow solves a real problem, namely the cost of serializing/deserializing analytical data between systems. Before Arrow, every pair of systems had to translate to its own internal format; with Arrow, every pair can share the same buffer with zero copy. ADBC (Arrow Database Connectivity) and Arrow Flight extend this to the wire protocol level. The economic effect is dramatic: writing a new analytical tool that integrates with the ecosystem is much cheaper than it was in 2018, because you adopt Arrow and you're done.


The corollary: the "winner" of the analytical compute space is partly already decided. Arrow won, in the sense that any 2026 system that isn't Arrow-native is paying a serialization tax that Arrow-native competitors don't. DataFusion as a *query engine* substrate (used by InfluxDB 3.x, Ballista, and a growing list) may be the next-layer convergence. If by 2030 DataFusion is what Arrow is in 2026 (a standard substrate that everyone adopts), then more of the value of analytical compute moves up the stack to *what you build on top* (the user-facing semantics, the SQL dialect, the integrations) rather than the engine itself.


This is good for users and bad for vendors whose differentiation was the engine.


## Chapter Summary


Time-series workloads (high-volume append, time-range aggregation, retention with downsampling, sometimes high cardinality) don't fit cleanly into the warehouse-versus-lakehouse axis. ClickHouse, TimescaleDB, and InfluxDB are the three major systems in 2026, each with a defensible niche: ClickHouse for high-volume analytical time-series, TimescaleDB for Postgres-shaped data at moderate scale, InfluxDB for monitoring/IoT.


The architectural question worth getting right is the boundary between application observability data, business telemetry, and feature-engineering source data. These three look similar, share data shape, and disagree on ownership, retention, latency, and tooling. Treating them as one pipeline produces compromises that satisfy nobody; the 2026 pattern is three pipelines from one event-collection layer, with intentional duplication. Felix's Harborline architecture (Prometheus+Loki+Tempo for observability, ClickHouse for business telemetry, Iceberg for feature source) is the worked example.


Cardinality is the silent killer of time-series systems; the OpenTelemetry conventions formalize the discipline of bounded-cardinality metrics vs unique-ID traces, and absorbing this discipline is one of the most valuable things an SRE-and-data-engineering team can do.


The next chapter, Chapter 6, returns to the lakehouse for the operational discipline of partitioning, clustering, and compaction: the maintenance that separates well-operated Iceberg tables from struggling ones. Aisha's voice carries it.

© Socratopia — socratopia.app← PreviousIceberg Has Won (and What Delta + Hudi Still Mean): Open Tables and the Catalog DecisionNext →Partitioning, Clustering, Compaction: Lakehouse Performance Discipline•*Three pipelines from one event-collection layer, with intentional duplication — that's Harborline's shape. Next chapter we return to the lakehouse for partitioning, clustering, and compaction, the maintenance that separates healthy Iceberg tables from struggling ones. Coming?

Download FreeSocratopia · No reading required · No language barrier