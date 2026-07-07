# Chapter 9: Change Data Capture (CDC) Done Right: Debezium, Native CDC, Schema Drift, Tombstones, Ordering


This is where Thread B begins. The Harborline customer-event dataset (born in Felix's Postgres OLTP database, captured by Debezium, transported via Kafka, landed in Iceberg, transformed by dbt, lifted into Feast features, embedded for product Q&#x26;A, and finally caught in a contract-breaking PR) starts its journey in this chapter. We will reference Thread B at every stage that follows.


CDC is the most consequential ingestion pattern in the modern data stack, and the most error-prone. Asked to build "a pipeline that mirrors my application database into the lakehouse in near-real-time," an LLM will produce a connector that handles inserts and updates correctly and silently loses deletes, schema changes, and out-of-order retries. This is Thread C Lie #3: the naive CDC lie. This chapter is the corrective.


## 9.1 What CDC actually is


Change Data Capture is the family of techniques for capturing every change to a database (insert, update, delete) as an event stream. The captured events are consumed by downstream systems (a lakehouse, a search index, a cache, a streaming pipeline) to maintain a derivative view that stays close to the source.


Three CDC mechanisms in 2026:


1. **Log-based CDC.** Read the database's write-ahead log (WAL) directly. The log already contains every committed change; the CDC consumer is essentially a replication client. Examples: Debezium against Postgres logical replication, MySQL binlog, MongoDB change streams, SQL Server change tracking. **The 2026 default.**


2. **Trigger-based CDC.** Database triggers fire on insert/update/delete and write to a "change table" the consumer polls. Older approach. Performance impact on the source database is significant; mostly avoided in 2026 unless log-based is unavailable.


3. **Timestamp-based polling.** The consumer polls "give me rows where `updated_at > $last_seen_timestamp`." Simple, but misses deletes entirely, struggles with rows updated multiple times between polls, and depends on a reliable `updated_at` column.


Log-based is the right answer in 2026 for almost any production database that supports it. Postgres logical replication, MySQL binlog, Oracle LogMiner, SQL Server change tracking, MongoDB change streams: all are production-grade. The choice of CDC mechanism is now mostly "which log-based connector matches my database."


### Definition: CDC tombstone


A **CDC tombstone** is a special event emitted when a row is *deleted* from the source database. Unlike inserts and updates (which carry the row's new value), a tombstone carries the row's primary key but no row data; it represents "the row with this key no longer exists." Downstream consumers must handle tombstones explicitly: a naive consumer that only handles row-carrying events will silently *miss every delete*, and the downstream view will accumulate ghost rows forever.


Debezium and most CDC platforms emit tombstones as Kafka records with the row's key and a null value. Consumers that ignore null-value records lose deletes. This is the most common CDC failure mode in 2026 production systems.


## 9.2 The three CDC failure modes that bite production


Thread C Lie #3 has three concrete manifestations.


### Failure mode 1: Tombstones


The naive consumer:


```
for record in kafka_consumer:
    row = parse_record(record.value)
    iceberg_upsert(table, row)  # Skips null-value tombstones
```


This pattern silently drops every delete. After six months in production, the Iceberg table has 12% ghost rows: customers who were deleted from Postgres but still appear in analytics queries. Reports show wrong counts. Marketing emails go to deleted customers (CAN-SPAM issue). The team discovers it during an annual audit and spends two weeks reconciling.


The fix:


```
for record in kafka_consumer:
    if record.value is None:  # tombstone
        iceberg_delete(table, key=record.key)
    else:
        row = parse_record(record.value)
        iceberg_upsert(table, row)
```


The Iceberg-level delete uses positional or equality deletes; in 2026 Iceberg supports both, and equality deletes (keyed by the row's primary key) are the natural match for CDC tombstones.


### Failure mode 2: Schema drift


The Postgres source adds a new column, `customer_tier`. The CDC connector picks it up (Debezium does), emits Kafka records with the new field, and the consumer either:


- **Crashes**, because it doesn't know the new field. (Strict schema validation, no evolution.)
- **Silently drops the new column**, because it parses only the columns it knows about. (Permissive parsing, no upstream alert.)
- **Adds the new column to the destination**, applying default values to historical rows. (Schema evolution handled correctly.)


Only the third is correct, and only the third is what naive code does. The fix requires:


- **Schema registry** for Kafka records (Confluent Schema Registry, Apicurio, AWS Glue Schema Registry). Each record carries a schema version; the consumer uses the registry to resolve the schema.
- **Iceberg schema evolution** at the destination. New fields are added to the table schema via `update_schema().add_column()`.
- **Alerting on the schema change.** Additive changes can be auto-handled; breaking changes (column removed, type narrowed) should alert immediately and pause the consumer until reconciled. (This is Chapter 23 territory: contracts.)


Schema drift without these protections produces silent data quality bugs. The Postgres team renames a column for clarity; downstream consumers lose the data; nobody notices for three weeks; the post-mortem is grim.


### Failure mode 3: Out-of-order events under retry


The CDC consumer reads from Kafka. Kafka partitioning guarantees ordering *within a partition*: events with the same key land in the same partition and are read in order. But:


- **If the producer retries a failed write, the retry can arrive after subsequent events.** Without idempotent producer semantics (Kafka's `enable.idempotence=true`), a retry can land out of order.
- **If a row is moved between partitions** (very rare, but happens if the partitioning scheme changes), the event order across partitions is undefined.
- **If a consumer crashes and replays from an earlier offset**, it re-emits events that downstream has already processed.


The naive consumer processes events in arrival order. An out-of-order retry causes the database state to be stale: row R has values v1 (latest) but is updated to v0 (earlier) because v0's event arrived later.


The fix has two parts:


1. **Producer-side idempotent retry.** In Kafka, set `enable.idempotence=true`. Debezium does this by default in 2026. This ensures retries don't reorder events at the producer.


2. **Consumer-side last-write-wins by version.** The consumer reads each event's version (timestamp, LSN, GTID, or commit-LSN), compares to the destination's stored version for that key, and applies the event only if it's strictly newer. Older events are silently discarded.


Implementing version-aware merge:


```
for record in kafka_consumer:
    row = parse_record(record.value)
    source_version = record.value['__source_lsn']  # Debezium adds this
    current_version = iceberg_query_version(table, key=row.key)
    if source_version > current_version:
        iceberg_upsert(table, row, version=source_version)
    # else: discard stale event
```


The destination stores the last-applied LSN per row; new events compare against it. Out-of-order events are silently discarded, achieving the same end state as if they had arrived in order.


## 9.3 Building the Harborline customer-events CDC pipeline


The Thread B dataset begins now. Felix's Harborline has a Postgres `customer_events` table:


```
CREATE TABLE customer_events (
    event_id           BIGINT PRIMARY KEY,
    customer_id        TEXT NOT NULL,
    event_type         TEXT NOT NULL,
    event_time         TIMESTAMPTZ NOT NULL,
    properties         JSONB,
    narrative          TEXT,        -- free-form description of the event
    created_at         TIMESTAMPTZ DEFAULT NOW(),
    updated_at         TIMESTAMPTZ DEFAULT NOW()
);
```


This is the dataset that will be traced through Iceberg bronze/silver/gold, into dbt models, into Feast features, into vector embeddings, and ultimately into a contract-breaking PR caught in CI.


### The pipeline architecture


```
[Postgres customer_events]
    │ logical replication slot: harborline_cdc
    ▼
[Debezium connector for Postgres]
    │ writes Kafka records with key=event_id, value=row+LSN
    ▼
[Kafka topic: customer_events_cdc] (12 partitions, keyed by event_id)
    │
    ├──► [Flink job: dedup-and-upsert]
    │       writes to Iceberg bronze.customer_events
    │
    └──► [Schema Registry: tracks Avro schema version per record]
```


### Debezium connector configuration (conceptual)


```
name: harborline-customer-events-cdc
connector.class: io.debezium.connector.postgresql.PostgresConnector
plugin.name: pgoutput
slot.name: harborline_cdc
publication.name: harborline_cdc_pub
database.hostname: prod-postgres-primary
database.dbname: harborline
table.include.list: public.customer_events
schema.history.internal.kafka.topic: schema-history
tombstones.on.delete: true
transforms: unwrap
transforms.unwrap.type: io.debezium.transforms.ExtractNewRecordState
transforms.unwrap.drop.tombstones: false
transforms.unwrap.add.fields: source.lsn,op
```


Four things worth noting:


- `tombstones.on.delete: true` — explicitly enable tombstones for deletes.
- `transforms.unwrap.drop.tombstones: false` — keep tombstones in the output stream even after unwrapping.
- `transforms.unwrap.add.fields: source.lsn,op` — promote `source.lsn` and `op` from the Debezium envelope onto the unwrapped record as `__source_lsn` and `__op`, so the downstream Flink SQL (below) can read them as ordinary columns.
- `schema.history.internal.kafka.topic` — Debezium tracks the source's DDL history in a separate topic for replay-safety.


### The Flink consumer (conceptual)


```
CREATE TABLE customer_events_cdc (
    event_id BIGINT,
    customer_id STRING,
    event_type STRING,
    event_time TIMESTAMP(3),
    properties STRING,  -- JSON stored as string in Kafka
    narrative STRING,
    created_at TIMESTAMP(3),
    updated_at TIMESTAMP(3),
    __op STRING,         -- 'c' (create), 'u' (update), 'd' (delete)
    __source_lsn BIGINT,
    PRIMARY KEY (event_id) NOT ENFORCED
) WITH (
    'connector' = 'kafka',
    'topic' = 'customer_events_cdc',
    'format' = 'debezium-avro-confluent',
    'scan.startup.mode' = 'earliest-offset'
);

CREATE TABLE bronze_customer_events (
    event_id BIGINT,
    customer_id STRING,
    event_type STRING,
    event_time TIMESTAMP(3),
    properties STRING,
    narrative STRING,
    created_at TIMESTAMP(3),
    updated_at TIMESTAMP(3),
    __source_lsn BIGINT,
    __is_deleted BOOLEAN,
    PRIMARY KEY (event_id) NOT ENFORCED
) WITH (
    'connector' = 'iceberg',
    'catalog-name' = 'harborline_polaris',
    'database-name' = 'bronze',
    'table-name' = 'customer_events',
    'format-version' = '2',
    'write.upsert.enabled' = 'true'
);

INSERT INTO bronze_customer_events
SELECT
    event_id,
    customer_id,
    event_type,
    event_time,
    properties,
    narrative,
    created_at,
    updated_at,
    __source_lsn,
    CASE WHEN __op = 'd' THEN TRUE ELSE FALSE END AS __is_deleted
FROM customer_events_cdc;
```


Iceberg V2 format with `write.upsert.enabled = true` handles the merge semantics: the primary key (`event_id`) is the merge key, and each Flink emit either upserts (insert or update) or deletes (when `__is_deleted = true`).


### What this pipeline gets right that naive code doesn't


- **Tombstones become deletes.** The `__op = 'd'` check converts a tombstone Kafka record into an Iceberg-level delete via the V2 merge-on-read semantics.
- **Schema drift is mediated by Schema Registry.** New columns appear with `null` for historical rows; renamed/removed columns generate Schema Registry incompatibility alerts.
- **Out-of-order events** are handled by the merge: Iceberg's upsert-by-primary-key writes the latest event per key. Even if events arrive out of order, the merge is associative and commutative *within the merge window*. (For absolute correctness across long windows, we add LSN comparison.)
- **Replay-safety** comes from Flink's checkpointing (every 30 seconds or so) plus Kafka's at-least-once consumer semantics. Combined with Iceberg's idempotent upserts, the pipeline can be restarted at any time without duplicate writes.


### The pipeline's output contract


Bronze `customer_events` is a near-real-time mirror of Postgres `customer_events`, with:


- **Latency**: &#x3C;5 seconds end-to-end (Postgres commit → Iceberg visible) at p99.
- **Completeness**: every insert, update, and delete is reflected.
- **Schema evolution**: additive changes auto-handled; breaking changes alert and pause.
- **Replay-safety**: pipeline can be restarted from any checkpoint without data loss or duplication.


This contract is enforced in Chapter 23. Thread B continues to silver layer (deduplication, cleaning) and gold layer (aggregations and business logic) in Chapter 12.


## 9.4 Choosing between log-based, trigger-based, and timestamp-based


A short decision guide for 2026:


- **Log-based** (Debezium, Maxwell, Striim, native cloud CDC like AWS DMS): the default for any modern database that supports it. Production-grade for Postgres ≥ 10, MySQL ≥ 5.7, SQL Server, MongoDB ≥ 3.6, Oracle, DB2.


- **Trigger-based**: avoid in 2026 unless log-based is unavailable. Performance impact on the source is real; operationally fragile.


- **Timestamp-based polling**: avoid except for sources where it's the only option. Misses deletes; struggles with multi-update windows; depends on accurate `updated_at`. If you must use it, deletes have to be handled by a separate mechanism (e.g., periodic reconciliation against the source's row count).


A small but important nuance: managed CDC platforms like Fivetran, Airbyte, and Striim wrap log-based mechanisms with a managed-service layer. They give you most of log-based CDC's correctness but add per-row pricing. For high-volume CDC sources (Felix's customer_events at Harborline produces ~50M events/month), managed pricing crosses the break-even and self-hosted Debezium becomes the right answer. For low-volume CDC (5M events/month or below), managed is usually fine.


## 9.5 The replay scenario


Six months after deployment, Felix discovers that a downstream consumer of Thread B has been silently double-counting a specific event type. The root cause: an early bug in the Flink job, since fixed, that miswrote a few hours' worth of events. He needs to replay from the bug window forward.


The replay procedure (high-level):


1. **Identify the affected window** by Kafka offset and Postgres LSN range.
2. **Truncate the affected window** from Iceberg bronze (or, better, use Iceberg's time-travel and rewrite-from-snapshot to restore the pre-bug state).
3. **Reset the Flink consumer's checkpoint** to the offset before the affected window.
4. **Replay** Kafka messages from that offset forward. Iceberg's idempotent upserts handle the re-application correctly.
5. **Verify** the destination matches the source for the affected window.


The replay works because the pipeline was designed for it: Kafka retains messages with sufficient retention (Felix's setup keeps 7 days), Flink checkpoints are durable, and Iceberg's upsert semantics are idempotent. Without these properties, replay would be far harder.


The lesson: design every CDC pipeline assuming you will need to replay. The day you actually need to, you will be relieved you did.


## 9.6 Exercises


### Concept Check


**Q1.** What is a CDC tombstone and what is the most common naive mistake handling it?


**Answer:** A CDC tombstone is a special event emitted when a row is *deleted* from the source database. Unlike inserts and updates (which carry row data), a tombstone carries only the row's primary key and signals "this row no longer exists." Debezium and most CDC platforms emit tombstones as Kafka records with the row's key and a null value.


The most common naive mistake is *not handling tombstones at all*: code that filters or transforms only on records with non-null values silently skips every delete event. The downstream destination accumulates ghost rows: rows present in the destination that were deleted from the source. After months of production, the destination may have a meaningful percentage of stale rows, producing wrong analytical results and operational confusion. The fix is explicit: when a record's value is null (or marked `__op = 'd'`), issue a delete against the destination, not an upsert.


**Q2.** What are the three CDC failure modes that bite production, and what does correctly-built CDC do about each?


**Answer:**


1. **Tombstones**: naive code drops them, leaving ghost rows downstream. Correct code converts tombstone events into destination-level deletes (Iceberg V2 equality deletes, for instance), keyed by the primary key carried in the tombstone.


2. **Schema drift**: naive code crashes or silently drops new/renamed/removed columns. Correct code uses a Schema Registry to version each record's schema; additive changes are auto-handled (new column appears with null for historical rows); breaking changes alert and pause the pipeline.


3. **Out-of-order events under retry**: naive code processes events in arrival order, allowing a stale retry to overwrite a fresh value. Correct code combines (a) producer-side idempotent retry (Kafka's `enable.idempotence=true`) and (b) consumer-side last-write-wins by source version (LSN, GTID, commit-LSN, or timestamp), applying an event only if its version is strictly newer than the destination's stored version for that key.


These three together cover the most common production CDC failures. Building a CDC pipeline without addressing them is Thread C Lie #3 in concrete form.


**Q3.** Why is log-based CDC the 2026 default over trigger-based and timestamp-based?


**Answer:** Log-based CDC reads the database's write-ahead log directly. The WAL is already the source of truth for committed changes; every transaction is logged before it can be considered committed. Log-based CDC is essentially a replication client: it sees every committed change, in order, with full data and metadata (including transaction IDs, commit timestamps, LSNs).


Trigger-based CDC adds triggers that fire on insert/update/delete and write to a change table. The performance impact on the source database is real; every write now does extra work. Operationally fragile: triggers can be dropped or misconfigured.


Timestamp-based polling queries the source for `WHERE updated_at > $last_seen`. It misses deletes entirely (a deleted row has no `updated_at`), struggles with rows updated multiple times between polls (only the latest state is seen), and depends on a reliable `updated_at` column.


Log-based wins on completeness (catches deletes via WAL), correctness (sees every change), performance (no source-database overhead), and operational simplicity (the WAL is always there). The 2026 ecosystem (Debezium, AWS DMS, Striim, MongoDB change streams, Postgres logical replication) makes log-based CDC the production default for any modern database that supports it.


### Application Problems


**Q1.** Felix's Harborline CDC pipeline has been running for 8 months. He observes that 0.1% of customer_events rows in Iceberg bronze have `__is_deleted = TRUE` but the Postgres source still has those rows. Diagnose this discrepancy.


**Answer:** Discrepancy analysis: Iceberg has more deletes than Postgres has *current* deletes. Two plausible causes:


1. **Out-of-order replay or duplicated tombstones**: an old tombstone arrived after a subsequent insert recreated the row. The naive last-event-wins logic processed the tombstone after the recreate, marking the row deleted even though Postgres has the row. This would manifest as exactly the symptom: rows present in Postgres but marked deleted in Iceberg. The LSN-aware merge in §9.2 fixes this; the tombstone's LSN would be older than the recreate's, and the merge would discard the tombstone.


2. **Bug in the Flink dedup-and-upsert logic**: perhaps a race condition where an update event is processed but a parallel tombstone for the same key wins. Investigate the Flink job's parallelism and key partitioning.


3. **Postgres source has recreated rows with the same primary key after delete + re-insert**: if a customer_event row is deleted and a new event later happens to use the same `event_id` (rare but possible with sequence resets), the destination shows the new row but the audit log shows the old delete.


The diagnosis path:


- Audit the Kafka log for the affected `event_id`s: what was the sequence of events (insert, update, delete)?
- Compare against the LSN ordering: were any events out of LSN order on arrival?
- Verify the Flink job applies LSN-aware last-write-wins.


The fix is to enforce LSN-aware merging and to backfill the affected rows: re-derive each row's correct state by replaying Kafka events for the affected `event_id`s in LSN order.


The deeper lesson: CDC pipelines need *audit-replay capability* built in from day one. Without it, this kind of diagnostic question is hard to answer; with it (Kafka retention, LSN tracking, Iceberg time travel), it's mechanical.


**Q2.** An LLM produces the following Python code for "build a CDC pipeline from Postgres to Iceberg." Identify three bugs.


```
from kafka import KafkaConsumer
import pyiceberg

consumer = KafkaConsumer('postgres_cdc', bootstrap_servers='kafka:9092')
table = catalog.load_table('bronze.customer_events')

for msg in consumer:
    row = json.loads(msg.value)
    table.append([row])
```


**Answer:** Three bugs:


1. **No tombstone handling.** When a row is deleted, the Kafka message value is null (or has `__op = 'd'`). `json.loads(None)` will throw. Even if guarded, the code does `table.append([row])` which is an insert, not a delete. Every delete is silently dropped. This is Thread C Lie #3 manifesting.


2. **`table.append` is not an upsert.** It inserts a new row regardless of whether the primary key already exists. The Iceberg table will accumulate duplicate rows for every update event. Within a day, the table has 100K rows where Postgres has 50K. The fix is to use Iceberg V2 merge-on-read with primary key and to wire the upsert/delete semantics correctly.


3. **No idempotency, no replay-safety, no schema handling.** A Kafka consumer crash means messages are re-delivered, and the code inserts duplicates. Schema changes upstream (a new column added to Postgres) either crash the parser or get silently dropped depending on what `json.loads` returns. No version tracking, no schema registry integration.


A fourth and fifth lurking bug: no error handling at all (a bad message crashes the consumer), no checkpoint commit (Kafka consumer offsets never advance), and `bootstrap_servers='kafka:9092'` hardcoded: typical AI-code-output pattern.


The fix is the architecture described in §9.3: Flink (or a serious Python pipeline) with schema registry, tombstone-aware merge, LSN-versioned upsert, Iceberg V2 format. The LLM's 6-line answer is a textbook example of why custom CDC is a hard problem that looks easy. Chapter 29 returns to this with the AI-review checklist.


**Q3.** Sneha at Talisman AI wants to CDC a court-records system that exposes a "change feed" API rather than a database WAL. The API returns events with version numbers but no causal ordering across event types. Design the pipeline.


**Answer:** This is a custom-CDC variant because the source isn't a database log; it's an event feed. The principles transfer:


1. **Consumer with cursor.** A Python or Flink consumer polls the change-feed API at intervals (every 1-5 minutes, depending on freshness needs). Each call passes the last-seen cursor; the API returns events since then with a new cursor.


2. **Per-event version tracking.** Each event carries a version (the API's `event_version`). The destination stores `(record_id, latest_version)` and applies events only if `event.version > stored.version`. Out-of-order arrivals are discarded.


3. **Tombstone-equivalent for deletes.** Court records are usually never *deleted* (they may be sealed or unpublished, but not removed). Sneha needs to map the source's delete-equivalent events (`sealed`, `unpublished`, `redacted`) to Iceberg-level state transitions: typically a "status" column update rather than a row delete, since legal context demands the original record remain in the audit trail.


4. **Schema drift handling.** Use a JSON Schema for the API responses; validate at ingest; alert on drift; auto-handle additive changes; pause on breaking changes.


5. **Replay-safety.** Persist the cursor durably (in Postgres or S3) before processing the events for that cursor; if the consumer crashes after processing but before advancing the cursor, the next run will re-process the events, which is idempotent because of version tracking.


6. **Idempotency.** The destination upsert is keyed on `record_id`; running the same event twice produces the same final state.


This is essentially the same pattern as database CDC, adapted for an event-feed source. The lesson: CDC's principles are general; they apply to any system that emits change events with a version. The implementation varies; the discipline doesn't.


### Think Deeper


**Q1.** The chapter argues that "naive CDC" is the most insidious 2026 failure mode because it produces silent data quality bugs. What organizational practices catch silent data quality bugs early? Which are most undervalued?


**Discussion:** Practices that catch silent CDC bugs:


- **Reconciliation jobs** that compare source row counts to destination row counts daily, alerting on divergence beyond a threshold. The simplest possible check, the most undervalued because teams trust their pipelines too much.
- **Audit columns** at the destination that track `__source_lsn`, `__ingest_time`, and `__is_deleted` explicitly. Makes the diagnostic question "is row X really gone?" trivially answerable.
- **Schema registry alerts** that pause the pipeline on breaking changes rather than auto-applying them. Forces a human in the loop for changes that can produce silent data loss.
- **Sample-based correctness tests**: pick 100 random source rows daily, verify the destination has them with matching values. Catches bugs that aggregate-level reconciliation misses (e.g., wrong values for the right rows).
- **Lineage emission** so downstream consumers know which source table feeds their data, and so source teams know who depends on their schema. Chapter 21.
- **Contracts** that codify the destination's expected schema and that source schema changes have to honor. Chapter 23.


The most undervalued: simple reconciliation jobs. They cost an hour to write and catch the most common production CDC bugs (tombstones missed, schema drift dropped). Many teams skip them because "the pipeline has been working for months"; this is exactly the assumption that produces silent failures.


**Q2.** Felix's Harborline architecture uses Postgres + Debezium + Kafka + Flink + Iceberg. That's five systems. Could a managed CDC platform (Striim, Confluent's managed Debezium, AWS DMS, Estuary Flow) replace the middle of this with one service? What does Felix gain and lose?


**Discussion:** Yes, several managed platforms wrap the Debezium + Kafka + (sometimes) Flink layers into a single service. Estuary Flow, in particular, positions itself as "managed CDC plus streaming pipeline" in 2026.


What Felix gains:


- **One vendor relationship** instead of operating Debezium, Kafka, and Flink separately. Less ops surface.
- **Faster initial setup**: configure once vs. tune three systems.
- **Managed scale and reliability**: vendor handles auto-scaling, fault tolerance, monitoring.


What Felix loses:


- **Cost control**: managed pipelines are typically per-row-priced; at Harborline's volume (50M events/month) the cost is meaningful, probably 5-15K USD/month for managed CDC services.
- **Flexibility**: custom Flink jobs can compute complex stream transformations; managed CDC platforms usually offer simpler transformations.
- **Ownership of edge cases**: when something weird happens in production, the vendor's support response is slower than your own team's.
- **Multi-cloud and multi-engine**: managed platforms often have specific destination support; Harborline's "Iceberg via Polaris with V2 merge-on-read and LSN-aware upsert" may not be directly supported.


For Felix specifically: the cost calculation is the main lever. At 50M events/month, the break-even between managed and self-hosted is around 5-10K USD/month of managed cost; below that, managed wins; above, self-hosted does. Harborline is right at the boundary; Felix self-hosts because he wants the flexibility for stream-processing extensions in Chapter 11 (windowed aggregates, exactly-once features).


For a team starting fresh in 2026 with moderate CDC volume and no streaming-pipeline ambitions: managed CDC is often the right answer.


**Q3.** This chapter establishes Thread B (the Harborline customer-event dataset) as a worked example threaded through the book. Reflect on the choice to thread a single dataset through ten chapters. What does that do for the book's pedagogy? Where might it limit the book?


**Discussion:** What threading does for the book:


- **Continuity of stakes.** Each chapter's transformation of Thread B accumulates real consequences: the choices in Chapter 9 (schema, primary key, audit columns) affect the dbt model in Chapter 12 and the feature definition in Chapter 14 and the embedding pipeline in Chapter 17 and the contract in Chapter 23. The reader experiences "how decisions compound across the data layer," which is hard to convey with isolated examples.
- **Recognition.** When Chapter 17 says "the `narrative` column we've been carrying," the reader recognizes it from Chapter 9. The repetition is pedagogical glue.
- **Realism.** Real data engineering work is *one* data layer with many consumers; the dataset choice models that.


Where it might limit the book:


- **Reader-specific applicability.** If your dataset doesn't look anything like Harborline customer events, the worked examples may feel like someone else's problem. The book mitigates by introducing Aisha's satellite tiles (also threaded) and Sneha's court filings (also threaded), so the reader has three reference frames.
- **Bias toward one shape of problem.** Customer-event-shaped data is one common shape; transactional records (orders, invoices), telemetry (per-second metrics), and multimodal content (PDFs, images, audio) have different shapes. The book uses Aisha's and Sneha's threads to cover those.
- **Inability to fully cover edge cases.** Thread B's narrative arc doesn't include every CDC edge case (multi-table atomicity, very-high-cardinality keys, cross-region replication). Those appear in exercises and Think Deeper questions rather than the main thread.


The choice is right for this book's pedagogy. The trade-off is intentional: depth over breadth, continuity over coverage. Readers who want exhaustive coverage of every shape of pipeline will need to supplement with shape-specific resources; readers who want "I understand how a data pipeline coheres across the stack" get exactly that.


## Chapter Summary


CDC is the most consequential 2026 ingestion pattern and the most error-prone. The naive CDC lie (Thread C #3) has three concrete failure modes: missed tombstones, mishandled schema drift, and out-of-order events under retry; they bite production silently. The fix in each case is explicit and engineerable: tombstone-aware deletes, schema-registry-mediated evolution with alerts on breaking changes, LSN-aware last-write-wins merging.


We built Thread B's first stage: the Harborline `customer_events` table, captured by Debezium, transported via Kafka with idempotent producers and Schema Registry, consumed by Flink with LSN-aware upsert into Iceberg V2 bronze. Latency &#x3C;5 seconds end-to-end at p99; tombstones become Iceberg deletes; schema evolution is automatic for additive changes and gated for breaking ones; replay-safe via Flink checkpointing plus Iceberg's idempotent upserts.


Log-based CDC (Debezium and friends) is the 2026 default. Trigger-based and timestamp-based have niches but are rarely the right choice. Managed CDC platforms (Estuary, Striim, AWS DMS, Fivetran-as-CDC, Airbyte-as-CDC) wrap log-based mechanisms with managed services; the break-even depends on volume.


The next chapter, Chapter 10, follows the Kafka middle of this pipeline more deeply: Kafka, Pulsar, Redpanda, WarpStream, and the bring-your-own-S3 cost revolution that has changed the streaming economics meaningfully between 2022 and 2026. Felix's voice continues to carry this.

© Socratopia — socratopia.app← PreviousBatch Ingestion: Fivetran, Airbyte, Custom Python, and When Each PaysNext →Streaming Platforms 2026: Kafka, Pulsar, Redpanda, WarpStream, and the BYOS3 Cost Revolution•*Thread B's first stage lands at sub-5-second p99, with tombstones becoming Iceberg deletes and schema evolution gated on breaking changes. Want to pull up your own CDC pipeline and walk through this checklist together, item by item?

Download FreeSocratopia · No reading required · No language barrier