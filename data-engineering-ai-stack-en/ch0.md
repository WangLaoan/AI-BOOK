Three engineers at three companies open this book.


Aisha Okonkwo is a senior data engineer at Driftwood, a B-corp climate analytics startup. Her dataset is satellite imagery and regulatory PDFs at TB scale, her dominant pressure is governance — provable lineage for the AI Act, contracts for derived datasets, retention policies that survive a regulatory audit. Her question, the question she carries through her work and through this book: *how do I prove this dataset is what we said it was?*


Felix Hartmann is a staff engineer at Harborline, a fintech firm specializing in sub-second fraud detection. His dataset is customer transactions and event streams at millions-per-second, his dominant pressure is the intersection of cost and latency — fraud features must be sub-second; the cost per event must stay tractable; eighteen months of operating bill compounds the architectural choices. His question: *how cheap can I make this without breaking the SLA?*


Sneha Iyer is a tech lead at Talisman AI, an enterprise legal-tech RAG product. Her dataset is millions of court filings and contracts and case law, her dominant pressure is honesty — retrieval results show up in legal arguments, and a wrong cite is a malpractice claim. Her question: *how do I make this retrieval honest, given that wrong is real liability?*


Three engineers, three pressures, one set of underlying disciplines. This book is the discipline.


### What this book argues


The 2026 data layer is one stack — lakehouse plus streaming plus AI-aware compute — and the engineer who treats AI-stack data (embeddings, vectors, RAG documents, knowledge graphs) as just-another-table will silently poison the system. Data engineering is now the load-bearing discipline for production AI.


This is the book organized around one question: *what does the data layer of a 2026 AI-aware company actually look like, how do you build lakehouse plus streaming plus AI-data plus governance as one coherent stack, and what is the engineering discipline (contracts, lineage, observability, embeddings-as-artifacts, internal data platforms) that keeps it from collapsing under its own success?*


By the end of the book you will be able to:


- Design a 2026 lakehouse with Iceberg and the right catalog (Polaris vs Unity vs Nessie vs Lakekeeper) with judgment.
- Use Arrow, DuckDB, Polars, and Daft as default analytical compute under about 1 TB.
- Build CDC pipelines that don't lose events under schema drift.
- Pick streaming platforms (Kafka, Pulsar, Redpanda, WarpStream) with cost math.
- Transform with dbt and SQLMesh.
- Engineer features for both ML training and online inference.
- Treat embeddings as versioned artifacts with migration plans.
- Pick vector stores from the 2026 matrix.
- Build RAG data pipelines and GraphRAG.
- Do multimodal data engineering on concrete bottlenecks, not buzzwords.
- Pick orchestrators with judgment.
- Do data observability and lineage.
- Enforce data contracts in CI.
- Pick time-series storage.
- Ship data products via internal data platforms.


### Target audience and prerequisites


The book is for working software engineers and data engineers at the senior-to-staff level who need to design, build, and operate the data layer beneath production AI systems in 2026. Readers should have intermediate Python, intermediate-to-strong SQL, and familiarity with at least one cloud provider. The book does not assume prior Spark, Iceberg, dbt, or vector database knowledge; it builds those mental models.


Readers do need to be comfortable thinking about systems trade-offs (latency vs cost vs correctness) because the chapters refuse to pretend a single right answer exists.


Estimated study time: ~150 hours for a thorough first pass with Drill and Design exercises; ~280 hours if Production exercises are built end-to-end. Recommended cadence: one chapter per two-to-three study sessions, with a one-week pause between Parts to let pattern recognition settle.


### How the book is organized


**Part I — The 2026 Data Stack Mental Model (Chapters 1-2)**. The arc from warehouse to lakehouse to AI-aware stack; the seven-layer stack map (storage, catalog, compute, transform, orchestrate, govern, serve).


**Part II — Storage and the Lakehouse (Chapters 3-6)**. Object storage as substrate; Iceberg and the catalog decision; time-series storage; partitioning, clustering, compaction.


**Part III — The Single-Node Renaissance (Chapter 7)**. Arrow, DuckDB, Polars, Daft and the 2026 reality that one machine handles most analytical workloads.


**Part IV — Ingestion and Streaming (Chapters 8-11)**. Batch ingestion; CDC done right; streaming platforms with the BYOS3 cost revolution; stream processing.


**Part V — Transformation (Chapters 12-13)**. dbt as the modern transform standard; SQLMesh and reverse ETL.


**Part VI — The AI-Stack Data Layer (Chapters 14-19)** — the book's distinguishing core. Feature stores; embeddings as versioned artifacts; vector stores; RAG pipelines; GraphRAG; multimodal data engineering.


**Part VII — Orchestration, Observability, Cost (Chapters 20-22)**. Airflow / Dagster / Prefect / Temporal; OpenLineage and observability; cost as engineering.


**Part VIII — Quality, Contracts, Governance (Chapters 23-25)**. Data contracts; quality and anomaly detection; privacy and the AI Act.


**Part IX — The Real Competitive Landscape + Synthesis (Chapters 26-30)**. The 2026 platform decision matrix; data mesh and internal platforms; a worked post-mortem; the AI-generated code review checklist; the working data engineer's mental model.


### How to get the most out of the book


Read sequentially the first time. The chapters build on each other, and the threading (Aisha, Felix, Sneha as protagonists; Thread B as the customer-event dataset traced through fifteen chapters; Thread C as the six 2026 lies LLMs tell) compounds across chapters.


Work through the Concept Check and Application Problems for each chapter. The Think Deeper questions are for synthesis; do them when you have the context to engage seriously.


Apply patterns to your own context as you read. The book is meant to be used; the goal is changed engineering practice, not just knowledge.


For each Part, complete the Lineage Check exercise that traces Thread B through that Part. The Lineage Check is the spine of the book made concrete.


After finishing, conduct the self-audit from Chapter 30. Identify three highest-priority investments for your next quarter. The book's value compounds over years of practice; the audit is the entry point.


### Acknowledgments and acknowledged perspective


This book takes positions. Iceberg has won. Embeddings are a data engineering problem. The AI-aware data layer is the highest-leverage 2026 investment. The positions are defensible; they are not the only positions. Reasonable practitioners disagree, and the book's Think Deeper sections explore the disagreements honestly.


The voices in the book — Reynold Xin, Tristan Handy, Jordan Tigani, Wes McKinney, Ryan Blue, Chad Sanderson, Maxime Beauchemin, Barr Moses, Andrew Ng, Jerry Liu, Tobias Macey, Zhamak Dehghani, Paul Graham — represent the public conversation that shaped 2026 data engineering. The book draws on their writing and talks without quoting them; the disciplines this book encodes are their disciplines, distilled and synthesized.


The three protagonists — Aisha at Driftwood, Felix at Harborline, Sneha at Talisman — are composites. Their companies do not exist. Their work patterns are drawn from many real teams. The disciplines they apply are the disciplines that work in 2026 production data systems.


---


*Begin with Chapter 1: From Warehouse to Lakehouse to AI Data Layer.*

© Socratopia — socratopia.appNext →From Warehouse to Lakehouse to AI Data Layer (the 2026 reality)•*Three engineers, three questions, one shared discipline — carry their perspectives into the chapters that follow, and the architectural choices will land with weight.

Download FreeSocratopia · No reading required · No language barrier