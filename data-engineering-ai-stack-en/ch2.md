# Chapter 2: The Modern Stack Map: Storage, Compute, Catalog, Transform, Orchestrate, Govern, Serve


A junior engineer joined Aisha's team at Driftwood last month and asked, on their second day, "what is our data stack." Aisha pulled up a whiteboard. She did not draw an architecture diagram. She drew seven horizontal bands and labelled them, top to bottom: serve, govern, orchestrate, transform, catalog, compute, storage. Then she wrote one tool name per band that Driftwood currently uses, drew lines where one band's output became another's input, and said, "now you can read every vendor pitch in this market." That conversation is this chapter.


The seven-band map is not original to this book; the data engineering community converged on something like it over 2020-2024. What this chapter does is freeze a 2026-current version, walk you through it carefully, and (most importantly) equip you to spot the most common 2026 anti-pattern: a tool secretly doing two jobs in adjacent layers.


## 2.1 Why a stack map at all


Three reasons. First, every data team that grows past about a dozen engineers ends up arguing about what tool belongs where; without a shared map, the argument restarts every quarter. Second, vendors strategically blur layer boundaries because the boundaries are where their differentiation lives; if you cannot read the map you cannot read the pitch. Third, the most consequential architectural mistakes happen at layer boundaries: when a tool that's good at one job is asked to do an adjacent job because "we already have it." The map lets you name the smell.


The map is also the structural skeleton of this book. Part II is storage and lakehouse. Part III is single-node compute. Part IV is ingestion and streaming. Part V is transformation. Part VI is the AI-aware data layer, which is partly transform, partly serve, partly govern. Part VII covers orchestrate and observability (a sub-layer of govern). Part VIII completes govern. Part IX is competitive landscape and synthesis. The map gives the chapters their place.


## 2.2 The seven layers, bottom up


We go bottom-up because that is the dependency direction: storage holds bytes; compute reads bytes; catalog tells compute what bytes belong to what table; transform builds new tables from old ones; orchestrate decides when transforms run; govern wraps the whole thing in policy; serve hands answers to humans and applications.


### Definition: The seven-layer stack map


The **modern data stack** decomposes into seven layers:


1. **Storage** — where bytes live. Object stores (S3, GCS, Azure Blob), and the file formats they hold (Parquet, ORC, Avro, Lance, Arrow IPC).
2. **Catalog** — what table is what; which files belong to which table now and at past snapshots. Iceberg REST catalogs (Polaris, Unity, Glue, Nessie, Lakekeeper), Hive metastore.
3. **Compute** — engines that read storage through the catalog and execute queries. DuckDB, Polars, Daft, Spark, Trino, Snowflake's compute, BigQuery's compute, Flink, ClickHouse.
4. **Transform** — code that builds derived tables from source tables. dbt, SQLMesh, Spark jobs, Flink streaming SQL, custom Python.
5. **Orchestrate** — code that decides when transforms run, in what order, with what retries, and how to surface failures. Airflow, Dagster, Prefect, Temporal.
6. **Govern** — contracts, lineage, observability, quality checks, access control, PII classification, retention. OpenLineage, Monte Carlo, Soda, Great Expectations, Atlan, Select Star, Immuta.
7. **Serve** — how transformed data reaches its consumers. BI tools, APIs, feature stores serving online inference, reverse-ETL tools, vector stores serving RAG.


In plain language: layer 1 is "where the files are," layer 2 is "the directory of which files are which table," layer 3 is "engines that can answer questions," layer 4 is "code that turns one set of tables into another," layer 5 is "the schedule," layer 6 is "the policy and the lineage," and layer 7 is "the door consumers walk through."


Worth pausing on: this is a *layer* model, not a *tool* model. A single product can span more than one layer (and most commercial products do; that is their pitch). A given team can use a tool from one part of the layer for one job and a different tool from the same layer for another job. The map is for thinking, not for inventory.


### 2.2.1 Storage


Storage is the substrate. In 2026 the answer at most companies is "object storage": S3, GCS, Azure Blob, or R2. We give a chapter to this (Chapter 3) because the economics are not subtle and the trade-offs are not obvious. The key fact you need to carry forward: object storage is API-as-filesystem (PUT, GET, LIST, multipart upload), with eleven 9s of durability, with read-after-write strong consistency (post-2020), and with egress costs that dominate everything else.


File formats inside storage are also part of this layer: Parquet for tabular analytics, Arrow IPC for in-memory interchange, ORC where Hive lineage matters, Avro for streaming-row-oriented payloads, Lance for multimodal random-access. Choosing a file format is mostly choosing how the data will be read; for analytics that means columnar Parquet by default.


### 2.2.2 Catalog


The catalog is the most underappreciated layer in 2026. Before lakehouses, the catalog was the Hive metastore, a small database that mapped table names to directory paths. In 2026 the catalog is a REST service that tracks Iceberg (or Delta or Hudi) table metadata, mediates transactional commits, governs which engines can write to which tables, and increasingly serves cross-engine governance metadata.


The catalog war of 2024-2026 (Apache Polaris, Snowflake-led; Unity Catalog, Databricks-led with limited open variant; AWS Glue catalog; Project Nessie, Dremio-led with git-style branching; Lakekeeper, open community implementation of the Iceberg REST spec) was about who controls table identity in a multi-engine world. We treat this in Chapter 4 as part of the Iceberg story, because in practice the table format and the catalog are decided together.


### 2.2.3 Compute


Compute reads storage through the catalog and produces answers. The big shift between 2018 and 2026 is that "compute" is no longer one thing. In 2018, "compute" effectively meant "the engine inside your warehouse." In 2026, compute is a polyglot of engines, each best at a different shape of workload:


- **DuckDB / Polars / Daft** for single-node analytical compute under about 1 TB (the single-node renaissance; Chapter 7).
- **Spark** for distributed batch and ML, with strong Iceberg / Delta support.
- **Trino / Presto / Athena** for distributed interactive SQL across heterogeneous sources.
- **Snowflake / BigQuery / Databricks SQL** as managed warehouses that increasingly read external Iceberg tables.
- **Flink / Spark Structured Streaming / Materialize / RisingWave** for stream processing (Chapter 11).
- **ClickHouse** for time-series and high-cardinality analytics (Chapter 5).


Polyglot compute is the lakehouse's payoff. The same Iceberg table, sitting in S3, can be read by DuckDB on a laptop for exploratory analysis, by Spark on a cluster for training-data preparation, by Trino for ad hoc SQL, and by Snowflake for the BI dashboard; all read the *same files*, governed by the *same catalog*.


### 2.2.4 Transform


Transform is code that builds derived tables from source tables. The category lead in 2026 is dbt, with SQLMesh as a serious alternative. We give Chapters 12 and 13 to this. The transform layer is where most of a team's *engineering judgment* shows up: how the bronze / silver / gold (or staging / intermediate / mart) modelling pattern is laid out, which tests guard which models, which models are owned by which team, how breaking changes are signalled.


Transform sits *above* compute: a dbt model compiles to SQL that some compute engine executes. A SQLMesh model compiles to SQL or to Python that some compute engine executes. The transform layer is not a query engine; it is a workflow + macro + lineage + testing layer on top of one.


The transform layer is also where most CI happens. A dbt project in GitHub, with pull-request tests that run on a staging environment of the warehouse, is the most consequential place that engineering hygiene shows up in the data stack.


### 2.2.5 Orchestrate


Orchestration decides when things run. The 2026 leaders are Airflow (still dominant by count of installations), Dagster (the asset-centric alternative with the strongest new-team mindshare in 2026; see Ch.20 for the detailed comparison), Prefect (workflow-centric, strong Python ergonomics), and Temporal (long-running workflows with durable state, technically an application-orchestration framework with strong data-engineering applicability). We treat this in Chapter 20.


A key point about orchestration: the same logical pipeline can be modelled three ways, and the choice matters. Airflow models pipelines as DAGs of tasks. Dagster models pipelines as graphs of assets, where the asset (the materialized data) is the unit of reasoning and the task is incidental. Prefect models pipelines as flows of work. The choice between task-centric and asset-centric orchestration is a serious architectural decision that the marketing material often blurs.


### 2.2.6 Govern


Govern is the policy layer: data contracts, lineage, observability, quality, classification, access control, PII handling, retention, audit. In 2026 this is no longer optional, partly because of regulation (the EU AI Act, GDPR, CCPA, sector-specific rules) and partly because organizations have learned the hard way that data without contracts behaves like distributed mutable state; exactly the failure mode software engineering spent forty years learning to contain.


We split govern across four chapters: contracts (23), quality and anomaly detection (24), privacy (25), and observability + lineage (21). Each is a discipline of its own. None is solved by buying a tool; each requires engineering judgment about what to enforce, where, and how loudly to alert.


OpenLineage deserves a specific mention. It is the lingua franca for lineage events emitted by dbt, Airflow, Dagster, Spark, and increasingly other tools. If you remember one acronym from this section, remember that one: OpenLineage is to data engineering what OpenTelemetry is to application engineering. Chapter 21 covers it.


### 2.2.7 Serve


Serve is the layer where transformed data reaches its consumers. The consumers vary widely:


- **BI tools** (Looker, Tableau, Mode, Hex, Lightdash) reading from the warehouse or lakehouse.
- **APIs** that expose specific aggregations to applications or partners (often built with a thin Python or Go layer over the warehouse).
- **Feature stores** serving online inference at low latency (Chapter 14).
- **Reverse-ETL tools** (Hightouch, Census) syncing transformed data back to operational tools (Salesforce, HubSpot, Stripe).
- **Vector stores** serving RAG retrieval (Chapter 16).
- **Lakehouse-native serving**: Iceberg tables served via a REST API or through a query engine directly to applications.


Serve is the place where the engineering discipline of the rest of the stack actually pays the bill, because the consumer cannot tell from the outside whether your stack is clean or a swamp. They see "did the dashboard load and was it right." The work of layers 1-6 is to ensure the answer at layer 7 is "yes, and yes."


**A note on what this map omits: the metrics layer.** A real eighth layer is emerging in 2026 production stacks: Cube, MetricFlow (Transform), dbt Semantic Layer, and Lightdash's semantic models all define business metrics centrally so that the same "monthly recurring revenue" calculation lands the same way in every dashboard and embedded analytics surface. This book treats the metrics layer as part of the *transform* layer (because the implementations all run on top of warehouse SQL), but readers operating at scale should consider giving it its own band on their own seven-layer map. We chose not to expand to eight bands here because semantic-layer maturity is still uneven across vendors as of 2026, and the discipline of "metric definitions live in version-controlled YAML" is what matters; the layer placement is secondary.


## 2.3 Reading a tool's pitch by placing it on the map


A well-built data-stack tool says clearly which layer it lives in. A *vendor* tool usually claims to span multiple layers; that is the differentiation. Three brief readings to anchor the skill:


**Snowflake.** Storage (proprietary table format, increasingly Iceberg too), compute (the warehouse engine), some serve (Snowsight, Snowflake Native Apps), some govern (access control, data sharing). One bundle, very strong vertical integration. The 2026 question to ask is *"what happens if I want to use a different engine on the same data"*; Snowflake's answer in 2026 is "use Iceberg external tables," which is the lakehouse path.


**Databricks.** Storage (Delta Lake, increasingly Iceberg via Unity), compute (Spark, Photon, increasingly SQL warehouse), transform (DLT, dbt support), catalog (Unity Catalog), govern (Unity governance), some serve (Lakeflow Designer, Mosaic). A wider bundle than Snowflake, with stronger ML / AI integration.


**dbt Labs.** Transform (the category). Some catalog (the dbt manifest is a lineage source), some govern (dbt-built-in tests and contracts). Zero compute, zero storage: dbt compiles to SQL that runs on the warehouse/lakehouse you already have.


Once you can place a tool on the map, you can read its pitch as "what we differentiate on" vs "what we have to bundle in to be useful." That is most of vendor literacy.


## 2.4 The most common 2026 anti-pattern: a tool secretly doing two jobs


The single most consequential architectural problem in 2026 mid-market data teams is *layer creep*: a tool that was good at one layer is gradually asked to do an adjacent layer because "we already have it," and the adjacent layer's discipline is silently lost.


### Common Misconception


People assume the danger sign is using too many tools. Often it is the opposite: too few. One tool covering five layers is one team for five jobs, and the team will be excellent at two and lazy at three. The dashboard tool that secretly became the semantic layer. The warehouse that secretly became the feature store. The orchestrator that secretly became the data catalog. Each of these is a tool that was hired for one job and has been promoted, unfairly, to do its neighbor's job.


Three concrete 2026 instances we have personally watched go wrong:


1. **Airflow as the de-facto data catalog.** "What tables exist and what's in them" lives, in many teams, as the union of "what tasks does our biggest Airflow DAG run." That's a catalog encoded in orchestration. When the orchestrator is migrated (Airflow to Dagster, say), the catalog goes with it, and nobody realized the catalog was even a separate layer. The fix is to emit OpenLineage events from Airflow into a real catalog.


2. **The warehouse as the feature store.** "Our features are tables in Snowflake." That works for offline training. The minute online inference shows up, the warehouse cannot serve at &#x3C;50 ms p99, and the team builds a key-value cache on top, and then has to keep the cache and the warehouse table in sync, and the synchronization becomes a feature store *minus* the discipline of an actual feature store (no registry, no point-in-time-correctness guarantees, no offline/online consistency check). Chapter 14 walks through what a real feature store gives you that a warehouse plus a cache doesn't.


3. **dbt as the entire govern layer.** "Our contracts are dbt model contracts; our tests are dbt tests; our lineage is `dbt docs`; our governance is who can merge a PR." dbt is excellent at all of these *inside dbt*. Lineage that crosses dbt (from upstream Kafka to dbt, from dbt to a vector index) is invisible to `dbt docs`. The team thinks they have lineage; they have dbt lineage, which is a subset. Chapter 21 connects dbt to OpenLineage to fill the gap.


The pattern, in each case, is the same: a tool was hired for layer N, it grew, it began doing layer N+1 informally, the team forgot layer N+1 was a separate discipline, and the failures of layer N+1 (catalog rot, feature/training skew, lineage holes) crept in slowly enough that nobody named them. The remedy is to use the map as a personal interview checklist when evaluating your own team's stack: walk each band, name the tool currently doing the job, and ask whether that tool was hired for that job. Where the answer is no, you have found an architectural debt.


## 2.5 What "buy" vs "build" looks like at each layer


A frequent question in 2026, especially with budget pressure, is "which layers should we buy and which should we build." A defensible default for a mid-market team of 200 engineers with five data platform engineers:


- **Storage:** buy (object storage from your cloud provider).
- **Catalog:** buy or use open-source (Polaris OSS, Lakekeeper, Unity OSS, AWS Glue). Don't build.
- **Compute:** buy for warehouse-class workloads (Snowflake/BigQuery/Databricks); use open-source for everything else (DuckDB, Polars, Spark, Flink, Trino, ClickHouse).
- **Transform:** open-source (dbt Core or SQLMesh) is the strong default. Buy dbt Cloud or equivalent if you genuinely need its CI/orchestration value.
- **Orchestrate:** open-source (Airflow, Dagster, Prefect) plus your own deployment, unless you have a strong reason for managed (Astronomer for Airflow, Dagster Cloud, Prefect Cloud).
- **Govern:** mix. OpenLineage is open. Soda and Great Expectations are open. Monte Carlo, Bigeye, Atlan, Select Star, Immuta are paid. Buy the parts where the platform value exceeds the build cost.
- **Serve:** mix. BI is usually bought (Looker, Hex, Mode). Feature stores and vector stores are partly bought, partly open-source. APIs are built.


These defaults will not fit every company. They are a starting point to argue with, not a policy.


## 2.6 The chapter-to-layer map


For reference, here is which chapter of this book treats which layer in depth:


| Layer | Primary chapters | Side-touches |
|---|---|---|
| Storage | 3, 4, 5, 6 (lakehouse), 7 (Lance, Arrow) | 19 (multimodal) |
| Catalog | 4 | 23 (catalog as registry) |
| Compute | 7 (single-node), 11 (streaming), 26 (warehouse landscape) | 5 (time-series), 4 |
| Transform | 12, 13 | 14 (features), 17 (RAG), 23 |
| Orchestrate | 20 | every chapter that has a pipeline |
| Govern | 21 (observability/lineage), 23 (contracts), 24 (quality), 25 (privacy), 27 (mesh/products) | 28 (post-mortem) |
| Serve | 14 (features), 16 (vectors), 13 (reverse ETL) | 26, 27 |


Two clarifying notes. First, the AI-aware data layer (Part VI: chapters 14-19) cuts across multiple bands: feature stores are serve-and-transform, vector stores are storage-and-serve, RAG pipelines are transform-and-serve, knowledge graphs are storage-and-compute-and-serve. We hold the Part together because the artifacts share a problem (AI as primary consumer) even though they don't share a layer. Second, Part IX (chapters 26-30) reads across the whole map and synthesizes; it doesn't have a "primary layer."


## 2.7 The exercise we will repeat across the book: lineage check


At the end of each Part we run a "Lineage Check" that traces which Thread B columns have been touched, which contracts they cross, and what downstream models would break if we changed them. The Lineage Check is the map made concrete: every column appears at every band, and the discipline is to track it.


For this Part (Chapters 1 and 2 are the mental model; there is no concrete Thread B work to trace yet), the Lineage Check is a placeholder. The first real one appears at the end of Part II (Chapter 6), once we have an Iceberg table and partition spec to anchor it.


## 2.8 Exercises


### Concept Check


**Q1.** Recite the seven layers of the stack map from bottom to top, in order. For each, give one tool currently used at scale in 2026.


**Answer:** From bottom to top:


1. **Storage**: S3 (Amazon's object store, the default substrate of most lakehouses).
2. **Catalog**: Apache Polaris, the Iceberg REST catalog Snowflake open-sourced and donated to the ASF.
3. **Compute**: DuckDB for single-node analytics; Spark for distributed batch; Snowflake for managed warehouse.
4. **Transform**: dbt, the category leader for SQL-based transformation pipelines.
5. **Orchestrate**: Airflow remains the most common; Dagster has the strongest new-team mindshare in 2026.
6. **Govern**: OpenLineage for cross-tool lineage emission; Soda and Great Expectations for quality.
7. **Serve**: Looker for BI; Feast for the open-source feature store; Pinecone or pgvector for vector serving.


**Q2.** Why is the catalog described as "the most underappreciated layer in 2026"? Give two reasons.


**Answer:** Two reasons. First, the catalog used to be a sleepy implementation detail of the Hive metastore (a small database mapping names to paths) and most engineers never thought about it directly. With Iceberg the catalog has become a transactional REST service that mediates concurrent commits, governs cross-engine access to tables, and serves as the integration point for policy. People are still mentally treating it as the old metastore and missing the new responsibilities.


Second, the catalog is where multi-engine lakehouses succeed or fail. Snowflake, Databricks, DuckDB, Spark, and Trino reading the same Iceberg table works only if they all agree on the same catalog protocol and the same governance rules. The choice of catalog (Polaris vs Unity vs Glue vs Nessie vs Lakekeeper) determines which engines work well together at your company, what governance you can enforce centrally, and what lock-in you are accepting. That is far from a sleepy implementation detail; it is a strategic decision.


**Q3.** Distinguish the *transform* layer from the *compute* layer. Give an example showing how the same logical transformation can be expressed in the transform layer while running in two different compute layers.


**Answer:** The transform layer is *what to build*: declarative descriptions of derived tables, written in tools like dbt or SQLMesh, with tests, contracts, lineage, and CI. The compute layer is *what executes the build*: the SQL or Python engine that actually reads source files and writes destination files. The transform layer compiles to compute-layer code; the compute layer never knows or cares about the transform layer above it.


Example: a dbt model `models/marts/customer_360.sql` containing a SQL query that joins customer events with customer demographics. The same dbt model can run against Snowflake (the SQL is dispatched to Snowflake's compute, which reads from Snowflake-managed storage), against Databricks SQL (the SQL is dispatched to Databricks' Photon compute, reading from Delta tables), and against DuckDB (the SQL is dispatched to local DuckDB compute, reading from Iceberg tables on S3). The dbt model (the transform-layer artifact) is identical in all three. The compute layer underneath is different. This is the lakehouse's payoff: the transform layer becomes portable across compute layers.


**Q4.** What is "layer creep" and why is it the 2026 anti-pattern? Give one concrete instance.


**Answer:** Layer creep is the gradual extension of a tool to do its neighbor's job, justified by "we already have it," without inheriting the discipline of the neighbor's layer. It is the 2026 anti-pattern because it produces a stack that looks consolidated and well-managed on the surface and is silently lacking discipline at one or more layers; the failures appear slowly, attributed to "the system being complex," when the real cause is that one layer was never engineered as a separate discipline.


Concrete instance: a team uses Snowflake for OLAP. Marketing wants real-time personalization features for the website. Rather than building a feature store, the team writes a Snowflake task that aggregates events every five minutes into a "features" table, and the application reads the features table over a Snowflake query. This works at small scale. As traffic grows, the warehouse cannot serve at &#x3C;50 ms p99; the team adds a Redis cache; the cache and the warehouse table now have to be kept in sync; the synchronization is brittle; training data is computed from the warehouse table and inference data is served from the cache, leading to training-serving skew because the cache occasionally has stale values. The team has invented a worse version of a feature store, without the discipline (registry, point-in-time correctness, offline-online consistency) a real one provides. The warehouse (hired for OLAP) was promoted into the serve layer's feature-store job without the right tool for it.


### Application Problems


**Q1.** Place the following 2026 tools on the seven-layer map. For each, say which layer is the tool's *primary* job and which layers it touches secondarily.


(a) **Tecton** (b) **Apache Flink** (c) **Atlan** (d) **dbt Cloud** (e) **LanceDB**


Hint
A tool's primary layer is the one its marketing leads with; its secondary layers are the ones it has to bundle in to be useful at the primary.


**Answer:**
(a) **Tecton**: primary: **serve** (a feature store, serving features for offline training and online inference). Secondary: **transform** (it computes features from source tables, often via Spark or SQL) and **govern** (it manages a feature registry with lineage). Tertiary: a thin slice of **storage** (it manages an online store, often Redis or DynamoDB underneath, as part of the product).


(b) **Apache Flink**: primary: **compute**, specifically streaming compute. Secondary: a thin slice of **transform** (Flink SQL is a transform layer; Flink jobs in Java/Scala are transform-as-code). Tertiary: some of **serve** if you build a Flink job that writes results to a serving store.


(c) **Atlan** — primary: **govern** (data catalog with lineage, glossary, ownership, access). Secondary: **serve** (it presents the catalog to humans as the consumer interface for "what data exists, who owns it"). No compute, no transform, no storage of the actual data; Atlan reads metadata from other tools and unifies it.


(d) **dbt Cloud** — primary: **transform** (dbt is the leading transform-layer tool; Cloud is its managed wrapper). Secondary: **orchestrate** (dbt Cloud Jobs runs models on schedule) and **govern** (dbt tests, contracts, exposures, lineage docs). Tertiary: a thin slice of **serve** via dbt Semantic Layer.


(e) **LanceDB** — primary: **storage** (Lance is a columnar format optimized for multimodal random-access). Secondary: **serve** (LanceDB the product serves vectors for RAG and multimodal retrieval). Tertiary: some **compute** (the LanceDB query layer has its own scan and filter execution).


**Q2.** Aisha's Driftwood team currently has: Airflow (orchestration), Snowflake (warehouse), dbt Core (transform), Looker (BI), Soda (quality), Atlan (catalog), and a custom S3-based archive of satellite imagery. Map these onto the seven layers. Then identify two layers where Driftwood has *no specific tool* and propose what they should consider.


**Answer:** Mapping:


- **Storage**: Snowflake's managed storage (warehouse tables) and S3 (satellite imagery archive). Two distinct storage substrates, currently with no unified catalog across them.
- **Catalog**: Atlan covers the metadata catalog (governance side) but not the table catalog. For Snowflake-managed tables, Snowflake's own catalog suffices. For the S3 imagery archive, **there is no table catalog**; Driftwood is treating the imagery as a directory of files, not as a table. This is layer creep waiting to happen.
- **Compute**: Snowflake (the only compute engine). Single-engine.
- **Transform**: dbt Core.
- **Orchestrate**: Airflow.
- **Govern**: Atlan (catalog metadata) + Soda (quality). **Lineage cross-tool** is implicit; Atlan can read dbt manifest, but lineage across Airflow tasks and S3-imagery processing is not formally tracked.
- **Serve**: Looker for BI. **No feature store, no vector store, no API serving layer.**


Two layers where Driftwood has gaps: (1) **Table catalog for the S3 imagery archive** — they should adopt Iceberg with a catalog (Polaris, Lakekeeper, or Glue) so the imagery becomes queryable as tables, with multi-engine access (DuckDB on a laptop, Spark on the cluster, Snowflake via external Iceberg) and proper schema evolution. (2) **Cross-tool lineage** via OpenLineage — Atlan can consume OpenLineage events, but Driftwood needs to emit them from Airflow, dbt, and any S3-imagery processing job. Without this, governance is incomplete: Aisha cannot prove provenance of a derived dataset back to the imagery file it came from, which her AI Act compliance work depends on (Chapter 25).


**Q3.** Felix's Harborline team is debating whether to add a feature store. The current architecture is: Postgres → Debezium CDC → Kafka → Flink → ClickHouse → application. Features are read from ClickHouse via a low-latency query. Map this onto the seven-layer model. Then evaluate whether Felix is doing layer creep, and if so, where.


**Answer:** Mapping:


- **Storage**: Postgres (OLTP source), Kafka (event log), ClickHouse (analytical storage).
- **Catalog**: implicit (ClickHouse's own catalog, Postgres's own catalog, Kafka topics). No cross-tool catalog.
- **Compute**: Flink (streaming compute), ClickHouse (analytical compute and serving compute fused).
- **Transform**: Flink jobs in code. No dbt or SQLMesh in the picture.
- **Orchestrate**: implicit in the always-on Flink job; no Airflow/Dagster mentioned.
- **Govern**: not specifically mentioned; likely informal.
- **Serve**: ClickHouse acts as both the analytical store *and* the feature-serving store, with the application reading features via low-latency queries.


Felix is doing layer creep at ClickHouse, which is being asked to do two jobs: analytical store (its primary job) and online feature serving (a serve-layer job). ClickHouse is fast enough that this works today. It does not give him the discipline of a feature store: no registry of features with owners, no automatic offline / online consistency check (training data computed offline and serving data computed in Flink must match by hand), no point-in-time correctness for backfilling training data, no versioning of feature definitions, no audit trail of which model used which feature version.


The argument *for* adding a feature store (Feast or Tecton) is that Felix is paying for the absence of these properties in operational burden every time a model gets retrained or a feature definition changes. The argument *against* is that introducing a new tool means one more thing to operate, and Harborline is small. We will not pretend the answer is obvious; Chapter 14 walks the trade-off. Felix should at least name the layer creep explicitly when his team has the meeting.


### Think Deeper


**Q1.** This chapter claims that the most consequential mistakes happen at *layer boundaries*. Pick a layer boundary (storage/catalog, catalog/compute, transform/orchestrate, govern/serve, etc.) and describe in detail one mistake you have seen or could imagine that lives exactly at that boundary. What were the symptoms? What was the root cause? What is the discipline that would have prevented it?


**Discussion:** A common example lives at the **transform/orchestrate** boundary. A team builds a complex dbt project with 200 models. The dbt project is run by Airflow nightly via a single `dbt run` task. When one model fails, the whole task fails; Airflow's retry retries the whole project; the team can't isolate which model needs attention. The symptom is "our nightly job is flaky." The root cause is that the orchestrator does not know about individual models (only about the dbt run as a whole), because the team modelled the transform layer's units (models) in the orchestrator's units (tasks) as one-to-many instead of one-to-one.


The discipline that prevents it is to make the orchestrator aware of the transform-layer assets, either by using an asset-centric orchestrator like Dagster (which natively models each dbt model as an asset), or by using Airflow with the Astronomer Cosmos plugin or a similar tool that creates one Airflow task per dbt model. The boundary issue was that the transform layer's primitives weren't preserved when crossing into the orchestrate layer; the fix is to preserve them. This is the same pattern at every boundary: a layer's primitives have to cross the boundary intact, or the discipline of the source layer doesn't propagate.


**Q2.** The book uses Snowflake, Databricks, and dbt as examples in §2.3 of placing tools on the map. Pick a tool you actually use and place it carefully. Where does its marketing say it lives, and where does it really live? If you find a gap, what does that tell you about how the tool is being adopted at your company?


**Discussion:** A reflective question; here is the shape of a good answer. Pick a tool. Read its current marketing page and write down the three layers the marketing emphasizes. Then look at how the tool is actually used at your company and write down the three layers it actually occupies. Where the marketing is broader than the reality, the tool has been sold ambition; where the reality is broader than the marketing, the tool has crept (your team is using it for jobs it wasn't designed for). Both gaps are interesting. The first tells you to ignore some marketing claims when planning. The second tells you to either invest in the right tool for that layer, or to acknowledge that the tool is now doing two jobs and to staff it accordingly.


A typical 2026 finding: dbt is marketed as transform, and your team is using it for transform plus a chunk of govern (contracts, tests, lineage) plus a chunk of orchestrate (dbt Cloud Jobs). That is exactly what the product was designed to span. Versus: dbt is being used as the de-facto data catalog because nobody else is, and `dbt docs` is the only way anyone finds out what tables exist. That is creep, and Chapter 21 will give you a path to fix it.


**Q3.** Argue against the seven-layer model. Where does it oversimplify? Where might a five-layer or a ten-layer model serve better? Are there organizations or workloads where the seven-band thinking actively misleads?


**Discussion:** The seven-layer model is a useful pedagogical and organizational tool. It is not a law of physics. Reasonable objections include:


- **Streaming and batch are different enough to warrant their own bands.** A streaming pipeline (Kafka, Flink, Materialize) operates on a fundamentally different model (events, watermarks, exactly-once semantics) than a batch pipeline. Treating both as "compute" can blur the design space. A ten-band model that splits streaming compute from batch compute might be clearer for streaming-first organizations.
- **Govern is one band, but is really five sub-disciplines** (contracts, lineage, quality, classification, access control). Treating it as one layer hides the fact that most teams are excellent at one sub-discipline and weak at the others.
- **For tiny organizations the model is overkill.** A five-engineer startup probably has one tool spanning storage + catalog + compute + transform (Snowflake-and-dbt-and-Looker) and one Airflow DAG. The seven-band map is a way to think about a team large enough to argue, and at five engineers it is theatre.
- **For pure ML-research organizations the map is wrong.** Their primary artifacts are datasets-as-files, models-as-artifacts, and experiments. The seven-layer model doesn't naturally encode "experiment tracking" as a layer, and the research team's stack (DVC, W&#x26;B, Hugging Face Datasets, Modal) doesn't map cleanly onto warehouse-centric thinking.


Where the model misleads: organizations that treat the map as a procurement checklist ("we need a tool for each band") rather than as a thinking aid. The right number of tools is determined by your operational capacity, not by the map's seven slots.


## Chapter Summary


The seven-layer stack map (storage, catalog, compute, transform, orchestrate, govern, serve) is the structural skeleton for this book and the personal interview checklist you carry into every team's data architecture. Each layer has a 2026 vocabulary, a category leader or two, and a discipline. The most consequential architectural mistakes happen at layer boundaries: tools hired for one job creep into the neighbor's job, and the neighbor's discipline is quietly lost.


The chapter introduced the boundary-creep examples (Airflow-as-catalog, warehouse-as-feature-store, dbt-as-all-of-govern) we will return to throughout the book. We also previewed which chapter treats which layer in depth: storage and lakehouse in Part II (Chapters 3-6); single-node compute in Part III (Chapter 7); streaming compute and ingestion in Part IV (Chapters 8-11); transform in Part V (Chapters 12-13); the AI-aware data layer, which cuts across multiple layers, in Part VI (Chapters 14-19); orchestrate plus cost in Part VII (Chapters 20-22); the rest of govern in Part VIII (Chapters 23-25); and the competitive landscape, post-mortem, and synthesis in Part IX (Chapters 26-30).


Recall from Chapter 1 the six 2026 lies LLMs tell. Several of them are layer-boundary failures: the Iceberg partition-spec lie is a storage / compute boundary failure; the naive-CDC lie is a storage / compute / transform boundary failure; the embed-everything-raw lie is a transform / serve boundary failure for the AI-aware data layer. We will encounter each in its home chapter, and we will return to all six together in Chapter 29.


The next chapter, Chapter 3, drills into the bottom band of the stack: object storage as the substrate, and why object beat block.

© Socratopia — socratopia.app← PreviousFrom Warehouse to Lakehouse to AI Data Layer (the 2026 reality)Next →Object Storage as Foundation: S3, GCS, Azure Blob, R2, and why object beat block•*The seven-layer map is the book's skeleton and the checklist you'll carry into every team's architecture. Next chapter we drop to the bottom band — object storage — and unpack why object beat block. Ready to dig?

Download FreeSocratopia · No reading required · No language barrier