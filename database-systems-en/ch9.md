# Chapter 9: Storage, Pages, and the Buffer Pool


Up to this point the database has been a mathematical abstraction. Relations were sets; operators transformed sets into other sets; the optimizer was free to reorder because any logically equivalent plan produced the same answer. That abstraction is beautiful, and it is a lie.


On a real machine, a relation is a sequence of bytes on a disk. The bytes are grouped into fixed-size blocks that move between disk and memory one block at a time. A query that reads one row of a 10-million-row table does not actually read "one row" — it reads a full block containing that row and many others. The cost model of the whole DBMS flows from this fact.


This chapter descends one layer. We follow a single query — Thread A's "list the courses student Alice is enrolled in" — from the SQL layer through the storage manager to the disk and back. Along the way we meet the **page**, the **buffer pool**, the **file organization**, and the cost metric that controls every decision from Chapter 10 onward: the number of I/Os.


## 9.1 The Storage Hierarchy Revisited


Chapter 1 gave the big picture. Now we make it quantitative.


| Level | Capacity | Latency | Bandwidth | Relative cost/GB |
|---|---|---|---|---|
| CPU registers | $\sim 4$
$\sim 0.3$
5 TB/s | astronomical |
| L1 / L2 / L3 cache | $\sim 1$
1–10 ns | 1–2 TB/s | very high |
| Main memory (DRAM) | GB–TB | 100 ns | 50 GB/s |
| SSD (NVMe) | TB | 50 $\mu\text{s}$
5 GB/s |
| HDD | tens of TB | 10 ms | 200 MB/s |


Two numbers matter more than all the others. DRAM is **100,000 times faster** than an HDD and **200 times faster** than a good SSD for a random access. And a block read or write to either SSD or HDD has a **fixed startup cost** (seek, queueing, device latency) that dwarfs the cost of moving the next byte once it has started — once the arm is positioned, you may as well read a whole block.


These two facts dictate everything about physical database design:


1. Access disk as rarely as possible.
2. When you do access it, move *blocks*, not bytes.


### Definition: The I/O cost model


A DBMS's cost model measures queries in the number of **block reads and writes** it performs. CPU time is a secondary concern — a hundred million CPU instructions cost less than one random block read from spinning disk. Everything that follows — file layouts, indexes, join algorithms — is designed to minimize I/Os.


### Common Misconception


"SSDs are so fast that the old disk-era algorithms no longer matter." Not quite. SSDs do narrow the penalty, but a random 4 KB read on NVMe is still ~50 $\mu$
## 9.2 The Page — The Atomic Unit of I/O


A **page** (sometimes called a **block** or a **frame**) is the fixed-size unit a DBMS reads from and writes to disk.


### Definition: Page


A **page** is a contiguous, fixed-size chunk of disk storage, typically 4 KB, 8 KB, or 16 KB, that a DBMS treats as indivisible for the purposes of I/O. All reads and writes happen at page granularity.


Page sizes by real system:


- PostgreSQL: 8 KB (compile-time constant, rarely changed)
- MySQL InnoDB: 16 KB (tunable at 4/8/16/32/64 KB)
- SQLite: 4 KB by default, configurable up to 64 KB
- SQL Server: 8 KB (fixed)
- Oracle: 8 KB default, tunable per tablespace


Why not 1 byte, or 1 MB? Smaller pages mean more metadata per unit of data and more per-page operations; larger pages mean loading too much irrelevant data when a query wants one row. The OS page size (4 KB on Linux) and the device block size (4 KB on most SSDs) set natural floors. Empirically, 8–16 KB strikes the best balance for transactional workloads; analytical warehouses often use larger pages (64 KB+) because they scan wide swaths anyway.


### Tradeoff: page size


- **Smaller pages** (4 KB): less wasted memory when reading a row, less contention on a hot page, cheaper to checksum. But more pages per table means larger indexes (more internal nodes in a B-tree) and more per-page overhead.
- **Larger pages** (32 KB+): fewer page reads to scan a big table, denser indexes, better sequential scan throughput. But wasted I/O when you only want one small row, and more contention when many transactions hit the same page.


OLTP systems choose small-to-medium pages; OLAP systems choose large.


### Page layout — the slotted page


A page is not just a raw array of rows. Rows can have variable length (VARCHAR columns, nullable fields), so the DBMS uses a **slotted page** layout.


```
┌─────────────────────────────────────────┐
│ Page Header: LSN, checksum, free space  │
│ Slot directory: [s1, s2, s3, ...]       │
│ ...                                     │
│ free space (grows downward)             │
│ ...                                     │
│ Record N                                │
│ ...                                     │
│ Record 2                                │
│ Record 1 (grows upward from the bottom) │
└─────────────────────────────────────────┘
```


The **slot directory** at the top grows down; records at the bottom grow up. Each slot entry holds an offset (and length) pointing to a record. A row is addressed by `(page_id, slot_id)` — the **record identifier** or **RID**.


The slotted layout gains three properties:


1. **Variable-length rows** fit without fragmentation — new rows slot into free space.
2. **Stable addresses**: updating a row's content does not move its RID, because the slot indirects.
3. **Easy deletion**: mark the slot as deleted; compact later during a vacuum or page reorganization.


When you see an identifier like PostgreSQL's `ctid = (42, 7)`, that means "slot 7 of page 42."


### Common Misconception


"Updating a column rewrites the row in place." Often true — when the new value fits. When the updated row no longer fits in the page's free space, the DBMS may move it to another page and leave a **forwarding pointer** (Oracle migrated rows, MySQL's overflow pages, PostgreSQL's new row version). A sequence of such forwards can double the I/O cost of scanning a row. Periodic table reorganization or `VACUUM FULL` fixes this.


## 9.3 Heap Files — The Default Organization


The simplest way to store a table is as a **heap file**: a collection of pages, with rows placed into whichever page has free space.


### Definition: Heap file


A **heap file** is an unordered collection of pages, each containing rows in insertion order or in whatever free-space slot was available. Rows have no global ordering.


When a new row arrives:


1. The free-space manager identifies a page with enough room.
2. If no such page exists, a new page is appended to the file.
3. The row is inserted at the first available slot in the chosen page.


When a row is deleted, the slot is freed; periodically, the DBMS reclaims space and compacts the page.


### Cost of scanning a heap file


A full table scan reads every page once. For Thread A's `Enrollments` table with, say, 800,000 rows at ~80 bytes each and 8 KB pages:


$\text{rows per page} \approx \left\lfloor \frac{8192 - 50}{80} \right\rfloor \approx 100$← PreviousAdvanced SQL — Subqueries, Views, and Window FunctionsNext →Indexing — B+ Trees and Hashing•*Finding Alice's courses costs 8,000+ page reads today — Chapter 10 cuts that to 32 with two indexes. Before you turn the page, what's your intuition for how an index could possibly deliver that improvement?

Download FreeSocratopia · No reading required · No language barrier