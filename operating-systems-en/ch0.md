This is a textbook about operating systems written from a particular stance: that an operating system is best understood not as a collection of algorithms and data structures, but as a set of *abstractions* the OS designer invents to paper over the gap between what the hardware offers and what programs need. Every chapter in this book is, at bottom, an answer to one recurring question: *Without this mechanism, what breaks?* Each chapter begins by showing you the broken world and then introduces the abstraction as the patch.


This approach is not original. Silberschatz's *Operating System Concepts*, Tanenbaum's *Modern Operating Systems*, and most centrally Remzi and Andrea Arpaci-Dusseau's *Operating Systems: Three Easy Pieces* all shape the field's teaching tradition, and this book owes a deep debt to each — most especially to *Three Easy Pieces*, whose organization around the three core virtualizations (CPU, memory, persistence) is the framing we adopt and extend. What we try to add is a stricter commitment to *the example-then-pattern-then-definition* order: no definition appears until the reader has already seen the thing being defined in action. When a concept has a counterintuitive consequence, we surface it as a "Common Misconception" box before you have a chance to form the misconception on your own.


The book is designed for a single semester — roughly twelve to fourteen weeks — for computer science undergraduates who have completed a systems programming course and are comfortable with C. We assume familiarity with pointers, arrays, and basic data structures; we assume no prior OS exposure. We do not assume familiarity with assembly language, but we do show small assembly fragments where hardware mechanics must be inspected directly.


### How the book is organized


The twenty-six chapters are grouped into four parts, corresponding to the four "virtualization stories" an OS tells.


**Part 1 (Chapters 1–8): The process abstraction and CPU virtualization.** What is a process? How does the OS convince hundreds of programs that each owns the CPU? What are the hardware mechanisms — interrupts, mode bits, context switches — that make this possible? Why do these mechanisms need to interact with scheduling, and what scheduling policies are worth knowing? Chapter 8 closes the arc by showing how the kernel itself handles interrupts and exceptions in a way that preserves these illusions.


**Part 2 (Chapters 9–15): The address space and memory virtualization.** How does the OS give each process a flat, private, effectively-infinite address space on top of a small, shared, physical memory? The journey moves from base-and-bounds through segmentation, paging, TLBs, multi-level page tables, and culminates in swapping and page-replacement policies. This part ends in Chapter 15, where the reader can trace a single memory access from an application's `*ptr` all the way through the MMU, TLB, page table walk, page fault handler, disk I/O, and back.


**Part 3 (Chapters 16–21): Concurrency.** Once a single process can have multiple threads and processes can share state via the file system and shared memory, a new class of problems opens up. Threads race; locks are needed; locks have cost and have bugs. This part builds from the broken counter in Chapter 16 through hardware atomic instructions, locked data structures, condition variables, semaphores, and ends with a survey of concurrency bugs and deadlock. The single concrete example — a mutex evolving from a spinlock to a fair, performant blocking lock — threads through all six chapters as a worked example.


**Part 4 (Chapters 22–26): Persistence and beyond.** How do files end up on disks? What prevents the file system from melting when the power fails? How do modern file systems balance performance and durability? And how do the OS concepts of the first twenty-five chapters extend to virtual machines, containers, and distributed systems?


### Three threading plans


A concrete worry about OS textbooks is that the subject naturally fragments into loosely-connected topics: scheduling does not need to talk about paging, paging does not need to talk about file systems, and file systems do not seem to need concurrency. The book threads three running stories through its chapters to prevent fragmentation.


**Plan A — Process multiplication.** A single example (initially a word processor) is "forked" in Chapter 2, and we watch over several chapters as that single process becomes a tree of processes with shared file descriptors, pipe endpoints, and cooperating coroutines. When Chapter 23 returns to file descriptors and fork, the reader has already met `fork`'s consequences in the CPU-virtualization arc. The file system arc then extends those consequences.


**Plan B — The page fault story.** Chapter 9 introduces lazy allocation by asking "what happens when `malloc` returns a pointer to memory we have not yet touched?" The same example is reused, sharpened, and extended across paging, TLBs, multi-level page tables, and faults, until Chapter 14 traces the complete 11-step journey of a single write through the MMU on the first touch. Chapter 15 then examines what page-replacement policy decides *which* page should be evicted to make room for this new one.


**Plan C — The mutex evolution.** Chapter 16 shows a broken counter under concurrent increments. Chapter 17 fixes it with a spinlock built on test-and-set. Chapter 18 uses locks inside data structures. Chapter 19 introduces condition variables by observing that busy-waiting locks are wasteful when the waiter must block on a condition. Chapter 20 generalizes with semaphores. Chapter 21 returns to the mutex and catalogs the ways it — and any lock — can go wrong. One example, six chapters, one growing story.


A reader who wants to see any of these threads in isolation can follow its chapters in order; a reader taking the course in sequence will find them mutually reinforcing.


### Exercises


Each chapter ends with 8–15 exercises in three tiers.


*Concept Check* (≈4 per chapter). Short questions that test whether the reader followed the chapter's main claims. Each has a definite answer that a careful reader can produce without re-reading.


*Application Problems* (≈4 per chapter). Problems that ask the reader to apply the chapter's mechanisms to concrete scenarios — designing a scheduler, sizing a page table, computing the cost of an fsync, writing pseudocode for a container launcher. These require synthesis, and many have multiple reasonable answers.


*Think Deeper* (2–3 per chapter). Open-ended questions that connect the chapter's material to larger design trade-offs, to historical debates in the field, or to the reader's own experience. These have no single correct answer and are designed for written response or class discussion.


At least two exercises per chapter make the reader recall material from an earlier chapter, reinforcing the threading plans above.


### On the book's limitations


An undergraduate OS book cannot be comprehensive. We chose depth over breadth. Topics we give short shrift to include: security (sandboxing, capabilities, modern exploit mitigation), real-time scheduling, formal verification of kernels, kernel-bypass I/O (io_uring, RDMA, DPDK), and heterogeneous compute (GPUs, TPUs, FPGAs as scheduled resources). Chapter 26 surveys these briefly; a reader hungry for more should turn to research papers, the Linux kernel source, or follow-on texts listed at the end.


We also do not include lab assignments. The textbook is self-contained for reading but assumes an instructor will supply labs or problem sets. The Socratopia platform ([https://socratopia.app](https://socratopia.app)) hosts companion materials including guided programming exercises, live code walk-throughs, and AI tutors that can answer questions about specific chapters in a Socratic dialogue.


### A personal note from the Socratopia team


We built this textbook for our own product: Socratopia, a learning app in which an AI companion teaches students through Socratic dialogue using a carefully-curated library of texts. The textbook had to be unusually careful about structural markers — every definition, every misconception, every exercise label — because an AI reading the book must be able to locate these structures automatically. We hope the structural discipline also helps human readers: you should always know, from the surrounding markers, whether a paragraph is introducing an example, stating a pattern, defining a concept, flagging a misconception, or posing a question. If you ever feel lost, look for the nearest **Definition:** or **Pattern.** sentence; that is the invariant you can hold on to.


Happy reading. Operating systems are one of the most conceptually dense topics in all of computer science. By the end of Chapter 26, every layer between your keyboard and the electrons moving through your CPU will be less mysterious — and what remains mysterious will be mysterious in a more productive way.


— SocraLab


Cambridge / San Francisco / 2026


---


*Copyright © 2026 SocraLab LLC. Published as part of the Socratopia Learning Series. All rights reserved. This textbook is distributed for use within the Socratopia application and is not authorized for redistribution outside of it.*

© Socratopia — socratopia.appNext →Why the Operating System Exists•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier