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

---

# Chapter 1: Why the Operating System Exists


Imagine we delete the operating system from the computer in front of you. Not the kernel, not the drivers, not the libraries — everything. The laptop boots and hands the CPU to the first program in memory. That program has complete, unmediated, exclusive use of the machine.


What is the first thing you notice?


You cannot run a second program. There is no one to load it, no one to move the first program out of the way, no one to decide whose turn it is to run. If your code has a bug and writes past the end of an array, it happily overwrites whatever it hits — maybe part of itself, maybe part of the firmware, maybe the device registers that control the disk. If you press the power button, nothing catches the signal: the CPU is running your loop. If you wanted to save a document, you would have to hand-write commands that move disk heads to specific cylinders and issue raw SATA packets to the disk controller.


This is the world without an operating system. It is a world where a single program has direct, unmediated access to unreliable, exclusive, hard-to-program hardware. Every problem in this book — every mechanism, every abstraction, every data structure we will study — exists because this world is intolerable.


The question we will ask twenty-six times in this book is simple: **without this mechanism, what breaks?** We will first show a concrete failure. Then we will introduce the mechanism that repairs it. By the end, you will be able to read a Linux `man` page or a kernel commit message and understand, at three layers, *why* the designers did what they did.


## 1.1 The Three Problems


Strip away the marketing, and the operating system is the answer to three questions.


**Virtualization.** The hardware gives us a small number of physical resources — one CPU (or a few), one pool of DRAM, one disk. Thousands of programs want to run as if each had the whole machine to itself. The OS takes a physical resource and presents it as many virtual copies, each isolated and each giving its user the illusion of private ownership.


**Concurrency.** Those virtual copies must all make progress in parallel on the same physical hardware. The OS must coordinate the sharing so that the guarantees of virtualization are preserved even under simultaneous access. Inside the OS itself, and inside modern applications, multiple threads race against each other. Protecting shared state is the hardest technical problem in this book; six chapters are devoted to it.


**Persistence.** The CPU and memory forget everything when the power goes out. Disks and SSDs do not. The OS bridges these two worlds: it provides files that survive crashes and reboots while giving programs a simple interface (`open`, `read`, `write`) rather than raw block-level device commands. The persistence story ends with crash consistency — guaranteeing that a file system is well-formed even if the power fails mid-update.


Every chapter you are about to read sits under one of these three headings. The book's structure is not arbitrary; it retraces, problem by problem, the architecture of any real operating system.


### Definition: Operating System


An **operating system** is the layer of software that:


1. Virtualizes each physical resource of the computer (CPU, memory, devices) into private-feeling abstractions for each running program, and
2. Coordinates sharing of those resources among all running programs, and
3. Provides persistent storage that survives across crashes and reboots.


In plain language, this means: the OS is the thing that makes your laptop feel like it has infinite CPUs and infinite memory and a reliable filesystem, when in fact it has one CPU, finite memory, and a disk that might lose power mid-write at any moment. The OS is the illusion-maker.


That definition sounds soft, but every abstraction the OS provides is backed by concrete hardware and concrete software mechanisms. Let us see why the mechanisms are required at all.


## 1.2 Without Virtualization, What Breaks?


Consider a program that allocates a 1 MB array and writes the value 7 into element zero. The assembly is roughly:


```
mov  rax, [heap_pointer]       ; rax := address of our array
  mov  qword [rax], 7            ; write 7 at that address
```


On bare hardware without virtualization, `heap_pointer` is just a number — a byte offset into the single shared DRAM. Suppose we set it to `0x1000`. The `mov` writes the literal byte 7 at physical address `0x1000`.


Now suppose a second program wants to do the same thing. It loads *its* heap pointer, which also holds `0x1000`, and writes the value 42. Both programs "allocated memory." Neither knew the other existed. One of them just stomped on the other's data.


The bug is worse than data corruption. On a real machine, address `0x1000` might not be free memory at all — it might be the firmware's interrupt vector table, or the beginning of the disk controller's memory-mapped registers. "Writing the value 7 to memory" can, without protection, turn off the disk, reboot the machine, or silently corrupt the next instruction the CPU is about to execute.


The OS fixes this by **giving each program its own virtual address space**. In program 1, `heap_pointer = 0x1000` means *program 1's* address `0x1000`. In program 2, `heap_pointer = 0x1000` means *program 2's* address `0x1000`. The OS, with hardware help, translates each of those addresses into a different physical address before any actual memory cell is touched. Neither program can name, reach, or damage the other. Chapters 9–15 build this mechanism piece by piece. Right now, the point is: **without virtualization, a typo in any program can crash any other.**


### Common Misconception


> *The OS just keeps programs out of each other's memory by being careful with pointers.*


No. The OS does not inspect each load and store — that would be impossibly slow. The OS configures *hardware* (specifically, the memory management unit, the MMU) to perform the translation and protection. Every load and store goes through hardware translation automatically. The OS only gets involved on setup and on exceptions. If you confuse "OS protection" with "software checks," you will keep asking how the OS can afford to check every pointer. The answer is: it does not. Hardware checks every pointer on the OS's behalf. We will build up to this in Chapter 10 and Chapter 11.


## 1.3 Without Concurrency Control, What Breaks?


Turn off the CPU's timer interrupt and hand one program the CPU. That program runs until it voluntarily yields or terminates. This is called *cooperative multitasking*. The entire Mac operating system worked this way until 2001.


The failure mode is obvious after one minute of use. A program with a bug enters an infinite loop; no other program runs again until you power-cycle the machine. A program opens a modal dialog; the animation on another screen freezes. A poorly written application hangs; your music player can no longer even refill its audio buffer, and the speakers click into silence.


The hardware fix is the **timer interrupt**: once every few milliseconds, the hardware raises a signal that steals the CPU from whatever program is running and transfers control to the kernel. The kernel then decides which program to run next. This is *preemptive* multitasking, and it is what lets a single runaway process fail to hang your laptop. Chapter 4 walks through the exact mechanism; Chapters 5–8 decide who the CPU should be given to.


So far, concurrency looks like a scheduling problem. But concurrency also appears *inside* a single program. Suppose two threads each run


```
mov  rax, [counter]
  add  rax, 1
  mov  [counter], rax
```


If both threads execute that sequence at the same time, an interleaving exists where both read the same value (say, `41`), both add 1 (`42`), both write back (`42`). Two increments happened but the counter only moved once. The second thread's work vanished. No compiler warned anyone. No machine check fired. The bug is silent, rare, and catastrophically hard to reproduce.


This is the **race condition**, and it is where most production OS bugs live. Chapters 16–21 study it. We will see the hardware instructions that make atomic updates possible (`test-and-set`, `compare-and-swap`), the locks that use those instructions, and — most importantly — the reasoning style (invariant-based, not trace-based) you need to argue that concurrent code is correct.


## 1.4 Without Persistence, What Breaks?


Push the power button. All of DRAM is gone. The CPU registers are gone. The program you were running is gone.


You need a place to store state that survives the power cycle. That place is the disk (or SSD, or flash chip — the details differ, but the logical role is the same). Hardware gives us block-level access: "read this 4 KB sector," "write this 4 KB sector."


Programs should not think in sectors. If every program had to manage block allocation, track free space, and remember which sector held which byte, each program would reinvent a file system, and none would agree with any other. Data would be unreadable across programs.


The OS provides files — named sequences of bytes — and directories — named hierarchical maps from names to files. A program says `open("/home/alice/note.txt")` and does not know, does not need to know, whether that name is on a spinning disk at sector 10,384,192, on an SSD whose flash translation layer remaps logical sectors to physical cells, or on a server in another building. Chapters 23–26 show how that interface is built on top of unreliable sectors that can lose power mid-write.


And power *will* fail mid-write. The last chapter of the persistence arc (Chapter 25) is entirely about guaranteeing file-system consistency across crashes — a problem whose naive solution ("just write carefully") turns out to be insufficient in subtle and expensive ways.


## 1.5 Kernel Mode and User Mode


Now a structural question. The mechanisms we have sketched — virtualizing memory, preempting the CPU, mediating access to disk — all require a piece of software that *cannot be bypassed*. If ordinary programs could turn off the timer, edit the page table, or write directly to the disk controller's registers, every protection we set up would collapse the moment a malicious or buggy program tried.


So hardware provides two modes of execution.


**User mode** is the restricted mode. In user mode, the CPU refuses to execute certain privileged instructions. It will not let you `hlt` the processor, modify the page table base register, or change the interrupt mask. If you try, the CPU raises an exception.


**Kernel mode** is unrestricted. In kernel mode, every instruction is available, every memory region is accessible (subject to the page tables the kernel itself installed), every device can be touched.


The mode is stored in a single bit in a CPU register. Who controls that bit? The hardware, together with a carefully designed mechanism: user code cannot flip the bit to kernel mode directly. The only way from user mode to kernel mode is via a **trap**: the user program executes a special instruction (`syscall` on x86-64), the hardware atomically saves the current state, flips the mode bit to kernel, and jumps to a fixed kernel entry point. The kernel code at that entry point services the request, then executes `sysret` (or similar), which flips the mode bit back to user and resumes user code. Chapter 4 walks through every step of this dance.


### Definition: Privileged Instruction


A **privileged instruction** is a CPU instruction that the hardware refuses to execute while the CPU is in user mode, raising an exception instead.


In plain language, this means: some instructions are so dangerous (they can disable protections, halt the CPU, or access devices) that the hardware guarantees only the kernel can run them. User programs may *request* equivalent effects by making a system call — the kernel considers the request, decides whether to honor it, and, if so, executes the privileged instruction on the program's behalf.


The user-mode / kernel-mode split is the single most important structural fact about the operating system. Almost every mechanism we will study presupposes it. When you read "the OS" going forward, you should mentally translate: "the software that runs in kernel mode."


## 1.6 A Very Brief History


The problems in this book were not identified all at once. They appeared roughly in the order below as hardware and usage patterns changed.


1. **Batch systems (1950s).** A computer ran one program at a time, read from punched cards. The "operating system" was a small piece of code that loaded the next job when the previous one finished. There was no interactivity.
2. **Multiprogramming (early 1960s).** I/O is very slow; a batch system burned 90% of CPU cycles waiting for the tape drive. Multiprogramming put a second program in memory, ready to run while the first blocked on I/O. This required memory protection — the first instance of virtualization.
3. **Time-sharing (late 1960s, early 1970s).** Users wanted to type at a terminal and get a response in seconds, not overnight. The CPU was divided among many interactive users. This required preemption and scheduling — the first instance of concurrency control above the hardware layer.
4. **Personal computers (late 1970s–1990s).** One person, one machine, many programs. Cooperative multitasking dominated early Mac OS and Windows; it took until the 1990s and 2000s for preemptive multitasking and protected memory to reach the desktop. Every consumer-scale collapse of an 80s desktop was an instance of a missing OS mechanism this book will describe.
5. **Mobile (2000s).** Battery life mattered. Scheduling acquired an energy dimension. Memory became precious again, since phones had less of it than desktops.
6. **Cloud and virtualization (2000s–).** Data centers wanted to consolidate many low-utilization servers onto one physical machine. Virtual machines — operating systems running inside operating systems — arose. Hardware added VT-x and AMD-V. Chapter 26 closes the book here.
7. **Containers (2010s–).** VMs are heavyweight. The Linux kernel added namespaces and cgroups, letting the OS virtualize itself from the inside rather than running a separate guest OS. Every modern deployment story — Docker, Kubernetes — is about these features.


At each step, new hardware or new usage revealed a gap, and the OS grew a new mechanism to fill it. No major category of problem has gone away: today's containers solve the same sharing and protection problems that time-sharing solved in 1970, but with finer granularity and at a different scale.


## 1.7 How to Read This Book


A warning before we begin.


You will constantly be tempted to ask "what is this mechanism?" when the more productive question is "which problem does this mechanism solve?" Every mechanism is the answer to a design pressure. If you learn the mechanism without the pressure, you will be able to recite definitions and fail to generalize. If you learn the pressure, you will reinvent the mechanism — possibly in a better form than the one the industry standardized on.


A second warning. You will frequently encounter a layered system where the same word ("read") means something different at every layer. `read()` at the user level returns bytes from a file descriptor. The file system layer translates that into "fetch blocks from an inode." The block layer translates that into "issue a SATA command to sector N." The device driver translates that into "write this byte to memory-mapped address X, wait for an interrupt." The hardware translates that into "spin up the platter, seek the head, read the magnetic flux at the requested track." Same word, six meanings. You must always know which layer you are thinking in. Every chapter will anchor the mechanism at three layers — hardware, kernel, user-space — explicitly. If you lose track of the layer, backtrack; do not try to keep going.


A third warning about concurrency. Concurrent code is not debuggable the way sequential code is. A trace you see once does not repeat. You will have to reason about invariants — things that must always be true — rather than execute traces in your head. This style of reasoning is hard for everyone when they first meet it. Chapter 16 will warn you again, and the chapters that follow will teach the style.


Finally: do the exercises. Each chapter contains 8–15. They are not optional. Many will reference material from earlier chapters — that is the whole point. The exercises are where the course becomes yours.


## 1.8 Exercises


### Concept Check


**Q1.** Name the three problems an operating system solves. For each, give one concrete failure you would observe on a machine that solved it poorly.


Hint
Re-read Section 1.1. The three problems are virtualization, concurrency, and persistence.


**Answer:**


- **Virtualization.** Without it, a program's stray pointer can overwrite another program's data (or, worse, firmware), crashing the whole system on any bug.
- **Concurrency.** Without coordination, two threads incrementing a shared counter can lose updates silently; at the system level, one runaway program can hang the whole machine because the OS cannot preempt it.
- **Persistence.** Without it, every power cycle erases all data, and programs must re-issue raw device commands directly, duplicating disk-management code.


A credible answer identifies the *symptom a user sees*. The problem categories themselves are not enough — the point of this chapter is that abstractions are answers to user-visible failures.


**Q2.** Explain the difference between user mode and kernel mode. Why does the hardware, not the software, enforce the boundary?


**Answer:** User mode is a restricted execution mode in which certain instructions (those that could disable protections, halt the CPU, or directly access devices) cause an exception rather than executing. Kernel mode has no such restriction. The hardware enforces the boundary because if the boundary were enforced by software, a user program could simply patch that software to bypass the check. The hardware check is mandatory, cannot be patched from user mode, and is fast (it amounts to checking a single bit on each instruction decode). Switching modes is only possible via a controlled trap path that the hardware arranges to land at a fixed kernel entry point, so the user program cannot jump into arbitrary kernel code.


**Q3.** What does "preemptive multitasking" mean, and what hardware feature makes it possible?


**Answer:** Preemptive multitasking is a scheduling discipline in which the OS can forcibly take the CPU away from a running program — without the program's cooperation — and give it to another program. The hardware feature that makes it possible is the timer interrupt: the hardware, on a schedule independent of any running program, raises a signal that diverts the CPU into the kernel, where the scheduler decides whether to switch. Without a timer interrupt, a program in an infinite loop would hold the CPU forever; this was exactly the failure mode of cooperative multitasking in classic Mac OS.


**Q4.** State the book's recurring question. Why is it useful?


**Answer:** The recurring question is: *without this mechanism, what breaks?* It is useful because it forces you to learn *why* each mechanism exists, not just what it is. If you know what breaks, you can generalize: if you meet a new system, you can predict which mechanisms it must have and what they should look like. If you only know definitions, you will recognize familiar mechanisms by name but fail to reason about unfamiliar ones.


**Q5.** Give a concrete example of a privileged instruction and describe what would happen if user code tried to execute it directly.


**Answer:** Any instruction that modifies the CPU's privilege level, halts the CPU, or writes the page-table base register is privileged. A concrete x86 example is `hlt` (halt the CPU). If user code executes `hlt`, the CPU raises a general-protection fault. The fault diverts control to a kernel handler that will typically terminate the offending process (delivering `SIGSEGV` on Linux, for instance). The user instruction never takes effect.


### Application Problems


**Q1.** You are asked to design a "single-tasking" operating system for an embedded device that runs exactly one program. The designer argues that since only one program runs, virtualization and concurrency mechanisms are unnecessary. Is she right? Give two arguments for or against.


Hint
Think about (a) bugs in the program itself, and (b) the boundary between the program and the hardware devices. Even with one program, does *every* piece of code run at the same privilege?


**Answer:** The designer is partly right and partly wrong.


*For her view:* If there is truly only one program and it is trusted, a protected address space adds no value. The cost of trap-based system calls is wasted overhead; eliminating the user/kernel split makes the system faster and simpler. This is exactly the design used in many microcontroller firmwares (TI-RTOS, older Contiki configurations).


*Against her view:* Even a "single program" is rarely atomic. The program's drivers, interrupt handlers, and application logic are often written by different people and have different reliability assumptions. If an interrupt handler corrupts memory the application code holds live, the whole system misbehaves. Some embedded OSes (e.g., certain safety-critical configurations) therefore still run the application in a limited mode, even on single-application devices, so that a buggy interrupt service routine cannot corrupt the application's state. The tradeoff is performance vs robustness, and it depends on the safety requirements of the device.


**Q2.** Two programs each perform the following sequence on a machine without virtual memory:


```
load r0 ← 0x1000        ; read 8 bytes at physical 0x1000
  add  r0 ← r0 + 1
  store 0x1000 ← r0
```


Both programs are started and run concurrently under a simple round-robin scheduler. Describe one interleaving that causes observable misbehavior, and state exactly what goes wrong.


Hint
Address `0x1000` is physical — there is no translation. What does "the same address in two programs" mean on such a machine?


**Answer:** Without virtualization, `0x1000` refers to a single physical memory cell shared by both programs. Consider the interleaving:


1. Program A loads `0x1000` into its register. Value read: 5.
2. Scheduler preempts; program B runs.
3. Program B loads `0x1000` into its register. Value read: 5.
4. Program B stores 6.
5. Scheduler switches back to program A.
6. Program A stores 6.


Two increments were attempted; only one took effect. Moreover, if `0x1000` happened to be a device register — say, a disk-controller status byte — the stored value is now garbage, and the disk controller may misbehave (issue spurious reads, fail to notify the CPU of completions). This is simultaneously the race-condition problem (Chapter 16) and the address-space-protection problem (Chapter 9). Virtualization separates the two cells; concurrency control prevents the interleaving for the one cell the programs *do* share. This chapter's point is that *both* are needed, and they are needed for different reasons.


**Q3.** A student claims: "The OS checks each memory access to ensure the program is not touching another program's memory." Explain why this claim, taken literally, is wrong. What is actually true, and what hardware feature enables the real story?


**Answer:** The claim is wrong because a modern CPU executes billions of loads and stores per second. If the *OS* (a piece of software) had to intervene on every one, the machine would slow by five or six orders of magnitude — no such computer would be usable. What is actually true is that the CPU's memory management unit (MMU), a hardware component, translates every virtual address to a physical address on the fly and checks protection bits in the page table. The OS sets up the page tables but does not participate in any particular translation. The MMU raises an exception only when something is wrong (e.g., the access targets an invalid or protected page); only then does control trap into the OS. So the OS is involved only on setup and on exceptions, not on each memory reference. Chapters 10–13 construct this story in full.


**Q4.** Re-read Section 1.6. For each of the seven historical steps (batch, multiprogramming, time-sharing, PC, mobile, cloud/VM, containers), name the OS mechanism in this book whose arrival roughly coincides with that step.


**Answer:**


- Batch: loader + minimal job scheduler (no preemption).
- Multiprogramming: memory protection (base-and-bounds — Chapter 10); cooperative context switching (Chapter 4, in an early form).
- Time-sharing: preemption via timer interrupt (Chapter 4); scheduling policy (Chapters 5–7); full virtual memory with paging (Chapter 11) in later time-sharing systems.
- PC: protected address spaces become universal (Chapters 9–14); modern file systems with crash consistency (Chapters 23–25) become expected.
- Mobile: energy-aware scheduling refinements (generalizations of Chapters 6–7); tight memory policies and OOM killing (variants of the thrashing discussion in Chapter 15).
- Cloud/VM: hypervisors (Chapter 26), which reuse the trap/privilege machinery of Chapter 4 but one level deeper.
- Containers: namespaces and cgroups (Chapter 26), which reuse the process-abstraction machinery of Chapter 2 at a finer granularity.


This exercise maps the historical narrative onto the structural narrative of the book, reinforcing that the book's order is not arbitrary — it recapitulates the logical order in which the industry actually discovered these problems.


### Think Deeper


**Q1.** The chapter argues that the OS is an "illusion-maker." Some researchers have argued that operating systems should instead expose as much of the raw hardware as possible, pushing abstraction into libraries (the "exokernel" idea). Sketch one advantage of each position. Which argument do you find more persuasive, and why?


**Discussion:** The illusion-making position's strongest argument is uniformity: applications written to an abstract interface port across wildly different hardware, and the kernel's shared code benefits from careful optimization that no individual application developer would have time to do. The exokernel position's strongest argument is flexibility: a database system may want to control its own buffer cache because it knows access patterns the kernel cannot guess; an abstraction that hides disk details from such a system costs performance. The historical answer is: real systems compromise. Mainstream OSes expose "hint" APIs (`madvise`, `O_DIRECT`) to let sophisticated applications bypass abstractions when they want. The exokernel argument is strongest for specialized workloads (databases, high-frequency-trading engines, kernel-bypass networking stacks like DPDK) and weakest for general-purpose applications where nobody wants to reinvent a buffer cache.


A good answer names at least one concrete system in each camp and identifies *why* one picks each. It is not a question with a single right answer.


**Q2.** Consider a hypothetical CPU that had no mode bit — every program ran at the same privilege level. What would have to change about the design of an operating system on such a machine? Could it still provide any of the three guarantees (virtualization, concurrency, persistence)?


**Discussion:** Without a hardware privilege level, the kernel cannot rely on the hardware to prevent user code from doing dangerous things. Any protection must be software-enforced. Historically, this has been attempted via language-based security — write all user code in a memory-safe, verified language, and refuse to load any code that does not pass verification. Examples include the original Singularity research OS (Microsoft) and, in a different form, unikernels written in statically typed languages.


Such a design can, in principle, provide virtualization and concurrency guarantees — the language compiler and runtime enforce the isolation. Persistence is unchanged, since it depends on disks, not modes. The catch is that every program must be in the safe language (or must pass verification before running), and the verifier becomes part of the trusted computing base. One compiler bug replaces the hardware's mode bit as the single point of failure. Mainstream systems reject this tradeoff and rely on hardware privilege instead; research systems occasionally revisit the idea when the safety requirement is extreme (e.g., flight-control software).


A thoughtful answer names the trust shift (from hardware to compiler/verifier) and identifies at least one historical system that attempted this design.


## Chapter Summary


This chapter introduced the operating system as the software that solves three problems: virtualization, concurrency, and persistence. We motivated each by asking *what breaks without it* — a stray pointer corrupts shared state; a runaway process hangs the machine; a power failure erases everything. The hardware mechanism underlying every OS-level enforcement is the **user/kernel mode bit**, which restricts user programs from executing privileged instructions; the only path from user to kernel is the **trap**. The book will revisit this trap mechanism in detail in Chapter 4.


The three problems organize the rest of the book. Chapters 2–8 build CPU virtualization and scheduling, paying off the "many processes, one CPU" question. Chapters 9–15 build memory virtualization, telling the full story of a single memory reference from a `malloc` call to a page fault served from disk — Threading Plan B begins in Chapter 9. Chapters 16–21 address concurrency, following a broken counter from one line of racy assembly (Chapter 16) through six successively more powerful synchronization tools (Threading Plan C). Chapters 22–25 address persistence, ending with journaling and log-structured file systems. Chapter 26 closes the loop one level up: the OS itself can be virtualized, and the same ideas recur.


When you open Chapter 2, we will zoom in on one program and ask: what does it mean for a program to "run"? That is the process abstraction — and the moment the book's first mechanism takes shape.

© Socratopia — socratopia.app← PreviousPrefaceNext →Processes — The Abstraction of a Running Program•*The author just laid out the full roadmap — virtualization, concurrency, persistence, and a final chapter that virtualizes the OS itself. Before we open Chapter 2, want to take a guess at what it really means for a program to be "running"?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: Processes — The Abstraction of a Running Program


In the last chapter we argued that without an operating system, one program has total and unmediated control of the machine. Now let us look inside that single program and ask: what exactly *is* a running program?


You might think the answer is obvious. "It is the code I wrote, being executed." That is true in the same way that "weather is just air" is true. Once you try to write down what a running program consists of — everything the OS would need to remember if it wanted to pause that program, let another one run for a while, and then resume the first one exactly where it left off — the answer stops being obvious.


Start with a thought experiment. You are running a program that is halfway through a sort. You press a key on the keyboard to bring up a menu. The machine somehow switches from your sort program to the menu handler, runs the menu handler, then comes back to the sort. When the sort resumes, it picks up exactly where it left off: the partially-sorted array is still partially sorted, the loop counter still has its value, the comparison the program was about to finish still finishes correctly. No calculation is redone; no element is lost.


What did the OS have to preserve to make that work?


The answer is the **process**: the operating system's abstraction for a running program. It is the unit of work the scheduler operates on, the unit of isolation the memory system protects, and the unit of scope for nearly every guarantee the rest of this book will discuss. Getting the process abstraction right is the first mechanism the OS provides — without it, none of the later mechanisms have anything to protect or to schedule.


## 2.1 From Program to Process


A **program** is a static thing: a file on disk, a blob of bytes, the compiled output of your source code. Open it with a hex editor and you will see machine instructions, strings, constants, metadata — all sitting there inertly.


A **process** is what exists when you run that program. It is the set of everything the CPU needs to continue executing that program from wherever it currently is.


What is in that set?


**Memory.** The process has a region of memory containing (at minimum) its machine code (the *text segment*), its global variables (the *data segment*), its dynamically allocated objects (the *heap*), and its function-call state (the *stack*). Take away any of these and you cannot continue execution. If you lose the stack, you cannot return from the current function. If you lose the heap, every `malloc`-ed object vanishes.


**Registers.** The CPU has perhaps a few dozen general-purpose registers and a handful of special ones. At any instant, the process's logical state includes the exact contents of every one of them. The **program counter** (PC, sometimes called the *instruction pointer*, IP) says which instruction comes next. The **stack pointer** (SP) says where the current stack top is. The general-purpose registers hold whatever local values the program is currently computing. Lose a single register's value and the program's arithmetic can go wrong.


**Open files.** A process usually has a notion of files it has opened — a position in each open file, the file itself, and permissions describing what it is allowed to do. A `read()` call needs to know *which file* and *where in the file*. If the OS loses that record, the next read reads the wrong bytes.


**Some other small pieces.** Signal mask, current working directory, process ID, parent process ID, and a few more. These are all secondary compared to memory, registers, and files — but the OS keeps them all, because the running program has *made observable claims about them* and expects them to persist.


### Definition: Process


A **process** is the operating system's abstraction of a running program, consisting of everything the OS needs to track in order to continue the program's execution: its memory, its CPU-register state (including the program counter), its open files, and a handful of other per-program resources.


In plain language, this means: a process is the thing that would happen if you froze the running machine at an instant, carefully wrote down every bit of state that has to do with *this particular running program*, and put that description in a box labeled "process N." To resume the program, you restore the contents of that box.


The word "process" is sometimes used loosely — "this Linux process is using too much memory" — but its strict definition is exactly the state list above. When you hear "process" in this book, picture that box.


### Common Misconception


> *A process is just a running program; one program always corresponds to one process.*


Wrong on two counts.


First, the same program can be running as many different processes at once. Open ten terminal windows, each running `bash`. One program (`/bin/bash`), ten processes. Each has its own memory, its own open files, its own register state. What they share is code text; what they do not share is anything else.


Second, a process can outlive the "running" state in the intuitive sense. A process that is *blocked* — waiting for input, sleeping, waiting for a file read — is not currently running on any CPU, yet it is clearly still a process. The OS still tracks all of its state and will resume it when the wait ends. Chapters 17–21 make this blocked state central to everything we learn.


## 2.2 Why the Process Exists: The One-Process World


To see why the process is a useful abstraction, consider a machine that is running exactly one program right now. Nothing else. That program:


- Owns the entire CPU. Every cycle goes to its instructions. There is nothing else to run.
- Owns all of physical memory. Its text, data, heap, and stack can live wherever convenient. No other program is competing for memory cells.
- Owns every file descriptor. The keyboard, the screen, the disk — every I/O device — talks only to this program.


In this world, the "process abstraction" sounds unnecessary. Why would the OS bother packaging up everything about this one program? Nothing else is running.


The answer is that even in a one-process world, the *computer itself* occasionally interrupts the program. A timer tick fires. A keystroke arrives. The disk completes a sector read and raises an interrupt. In each case, the CPU branches away from the program's code to run a handler. When the handler finishes, the program must resume — and to resume correctly, every register and every memory location the program was using must be exactly as it left them.


The process abstraction exists to make that resumption possible. Even when there is only one program, the OS needs to describe "everything this program needs" so that a hardware interrupt can borrow the CPU for 50 microseconds and give it back as if nothing had happened.


This is the first thread of the book, **Threading Plan A**. We start with one process and ask: what goes wrong when we add a second? Then a tenth? Then threads inside the same process? Each new piece of competition forces the OS to virtualize one more resource. By Chapter 16 the number of things competing inside a single address space will force an entirely new chapter of the story — concurrency. But the journey begins here, with a single program that owns everything.


## 2.3 Machine State: What Must Be Preserved


Let us sharpen the list. The machine state of a process has three big pieces.


### 2.3.1 Memory


Every running program has an **address space**: a range of memory addresses it can read and write. On a 64-bit machine, the address space is conceptually huge — up to $2^{64}$
For now, picture the address space as a linear range from address 0 to some maximum. Somewhere near the bottom is the **text** region (the machine instructions). Above it is the **data** region (globals initialized at program start). Above that is the **heap**, growing upward as `malloc` hands out memory. Way at the top is the **stack**, growing downward as functions call functions and push frames.


A typical layout on 64-bit Linux looks roughly like this (addresses in hex, low-to-high):


```
0x0000000000400000   text segment (program code)
0x0000000000600000   data segment (globals)
0x0000000000601000   heap (grows up)   ↑ malloc extends this
        ...
         (large gap)
        ...
0x00007fffffffe000   stack (grows down) ↓ function calls extend this
0x00007ffffffff000   kernel boundary
```


When we talk about a process's memory, we mean *everything in that layout*. If the OS wants to pause this process and later resume it, the OS must preserve every byte of that layout — at least, every byte that matters to the program.


### 2.3.2 Registers


The CPU has a fixed set of registers. On x86-64, the general-purpose set is 16 registers (`%rax`, `%rbx`, `%rcx`, `%rdx`, `%rsi`, `%rdi`, `%rbp`, `%rsp`, and `%r8` through `%r15`). There are also special registers:


- **Program counter** (`%rip` on x86-64). The address of the next instruction to execute. *The single most important register*; lose it and the program cannot continue.
- **Stack pointer** (`%rsp`). The address of the top of the stack. Functions push their return addresses and locals below it.
- **Frame pointer** (`%rbp`), used by some calling conventions.
- **Flags register** (`%rflags`), holding the last arithmetic result's sign, zero, overflow, etc. If a program just compared `a &#x3C; b` and is about to branch on that result, the flags register encodes the comparison.


And a few others specific to floating-point and SIMD units (`xmm0`–`xmm15`, etc.), which hold non-trivial in-flight state for numeric code.


All of these registers together constitute the CPU's "current snapshot" of the program. To pause a process, the OS must save every register value somewhere. To resume it, the OS must restore every register value. Chapter 4 traces this save-and-restore in detail.


### 2.3.3 Open Files and Other Resources


A process is connected to the outside world through **file descriptors**. On Unix-like systems, a file descriptor is a small integer — 0 for standard input, 1 for standard output, 2 for standard error, and others returned by `open()`. Behind each descriptor the OS tracks:


- Which file (or pipe, or socket, or device) the descriptor refers to.
- The current position in that file (a byte offset).
- The mode the file was opened with (read-only, read-write, append, and so on).


When a process calls `read(fd, buf, 4096)`, the OS looks up `fd` in that process's file descriptor table, finds the underlying file, reads from the current position, advances the position, and returns. The state of the file descriptor must persist across every pause: if a process reads 4096 bytes, gets preempted, and resumes, the *next* read must continue from byte 4097, not start over.


Other per-process state rounds out the picture: the current working directory, the process's user ID, the signal mask (which signals are currently blocked), and so on. We will meet each of these as it becomes relevant.


## 2.4 The Process State Machine


A process is not always running. In fact, at any moment on a machine with many processes, only a few are running (one per CPU core); the rest are in various kinds of *not running*. The OS tracks which state each process is in.


Here is the minimal state machine every OS textbook draws, in plain prose:


- **Running.** The process is currently executing on a CPU core. There is at most one process in this state per core.
- **Ready.** The process could run — it has everything it needs — but no CPU is available for it. It is waiting for the scheduler to pick it.
- **Blocked.** The process cannot make progress until something external happens: a disk I/O completes, a network packet arrives, a timer expires, another process sends it data. While blocked, it is not eligible to run.


Transitions (the arrows between states) are triggered by specific events:


- **Ready → Running:** The scheduler picks this process to run on some CPU core. This happens when the previous process on that core blocks, terminates, or exhausts its time slice.
- **Running → Ready:** The process is preempted. Either its time slice ended (the timer interrupt fired) or a higher-priority process became ready.
- **Running → Blocked:** The process issued a system call that must wait. It called `read()` on a network socket with no data yet; it called `sleep(10)`; it tried to acquire a lock held by another thread. The kernel puts it in the blocked state and picks another process to run.
- **Blocked → Ready:** The event the process was waiting for happened. The disk returned data; the timer fired; the network packet arrived. The OS moves the process back to ready, where it waits its turn at the CPU.


Later chapters will add two more states. A **newly created** process exists after `fork()` but before it has been fully initialized; a **zombie** process has terminated but has not yet been reaped by its parent. Chapter 3 will treat both. For this chapter, the three states above are enough.


### Common Misconception


> *A blocked process is "off" — it costs the system nothing.*


Blocked processes cost memory. Their address space, their kernel stack, their PCB, their open-file table — all of it is kept alive. A process that has been blocked for six hours is consuming essentially the same resources as a process that blocks for six milliseconds. What blocked processes do not consume is CPU: the scheduler skips them. But nothing else about them is free. A system with 50,000 blocked connections still uses the memory for all 50,000 processes' PCBs. This is why high-performance servers often avoid one-process-per-connection designs in favor of lightweight threads or event loops.


## 2.5 The Process Control Block


To track all of this, the OS stores a data structure per process called the **Process Control Block (PCB)**. Different OSes call it different things — Linux calls it `struct task_struct` and it is enormous, several kilobytes — but every OS has one, and every OS's PCB contains (at least) the following categories of information.


**Identification.**


- Process ID (PID): a small integer uniquely identifying this process.
- Parent process ID (PPID): the PID of the process that created this one.
- User ID and group ID: for permission checks.


**CPU state (when not currently running).**


- Saved registers: enough space to hold every register value. When the process is preempted, the OS writes the CPU's register values here; when resumed, the OS copies these values back into CPU registers.
- Saved program counter: where to resume execution.


**Memory state.**


- A pointer (or set of pointers) to the process's page tables, describing its address space. Chapters 9–13 will explain these in detail.
- Often, a summary of the address space layout: where the text, data, heap, and stack live.


**Scheduling information.**


- Current state (running / ready / blocked).
- Priority, accumulated CPU time, last-run timestamp — data the scheduler needs to pick the next process. Chapters 5–8 will use these.


**Open files and I/O.**


- Pointer to the process's file descriptor table.
- Current working directory.


**Other per-process data.**


- Signal handlers and signal mask.
- Exit status (set when the process exits, read by the parent via `wait()`).


Here is a conceptual sketch of a Linux `task_struct`, drastically simplified:


```
task_struct {
  pid_t           pid;               // process ID
  pid_t           ppid;              // parent PID
  int             state;             // running / ready / blocked / zombie
  struct regs     saved_regs;        // saved CPU state
  struct mm       *mm;               // memory layout and page tables
  struct files    *files;            // open file descriptors
  struct signal   *signal;           // signal handlers, signal mask
  long            priority;          // scheduling priority
  u64             utime, stime;      // CPU time consumed in user / kernel mode
  struct task_struct *parent;        // pointer to parent
  struct list_head children;         // list of child processes
  // ... dozens of other fields
}
```


The actual Linux struct is over a hundred fields; we can ignore most for now. The structural point is: **the PCB is the operating system's definition of a process**. Whatever fields are in the PCB is what "a process is" in that OS. The state machine above is a field (`state`). The address space is reached via a pointer (`mm`). The process abstraction is nothing more than "whatever the OS tracks in its per-process data structure," and the PCB *is* that data structure.


## 2.6 Creating, Running, and Terminating a Process


With the PCB in mind, a process's life cycle becomes concrete.


**Creation.** When the OS creates a process, it:


1. Allocates a new PCB.
2. Assigns it a fresh PID.
3. Sets up the process's initial memory — typically by loading the program from disk into the address space, or by copying the parent's address space in the case of `fork()` (Chapter 3).
4. Sets up the initial CPU state: PC pointing at the program's entry point, stack pointer pointing at a freshly allocated stack, other registers initialized.
5. Sets up the file descriptor table, starting with the standard 0/1/2 pointing at the terminal (or whatever the parent was using).
6. Marks the process as *ready* and hands it to the scheduler.


**Running.** When the scheduler picks this process, it:


1. Restores the PCB's saved registers into the CPU.
2. Sets the program counter to the saved PC.
3. Returns from the kernel into user mode, at which point the CPU starts executing the user program's instructions.


**Termination.** When a process calls `exit()` (or is killed):


1. The kernel closes all its open file descriptors.
2. Releases its memory.
3. Moves the PCB into the *zombie* state, keeping only the exit status.
4. Notifies the parent process (usually via the `SIGCHLD` signal).
5. When the parent collects the exit status via `wait()`, the kernel finally frees the PCB.


The zombie state exists because the exit status — a small integer the parent wants to see — has to be preserved between the moment a process dies and the moment its parent asks for it. Chapter 3 will walk through `wait()` in detail.


## 2.7 Why Put the Program Counter in a Register?


A brief aside that many students find clarifying.


Why does the CPU have a dedicated register to hold the address of the next instruction? Why is there no equivalent dedicated register for "address of the next instruction after the one after that"?


The answer lies in how instructions flow. The CPU fetches an instruction, decodes it, executes it, and advances to the next. The "address of the next instruction" is needed *every single cycle*; it is the most-read piece of state in the machine. A general-purpose register would not do — we need a specific hardware unit that reads the PC, uses it to fetch, and increments it (or alters it, on a branch). Making it a first-class register lets us reason about "where the process is in its execution" as a single number.


When a process is paused, "saving the program counter" means copying this register's value into the PCB. When the process resumes, "restoring the program counter" means the opposite. Pausing without saving the PC is fatal: on resume, the CPU would start executing at the wrong instruction, and the behavior would be complete garbage.


Now extrapolate. Every register we listed in Section 2.3.2 plays a similar role for some part of the program's state. The flags register holds the last comparison's outcome. The stack pointer holds the current top of the stack. The integer registers hold whatever arithmetic is in flight. Every one of them is, implicitly, a place where "some aspect of the running program" lives at this exact moment. And every one of them must be saved and restored when the OS pauses and resumes the process. This is why context switches — which we will examine in Chapter 4 — copy tens of registers on the way in and out.


## 2.8 A First Look at the "One Process Owns Everything" World


Threading Plan A — one of the three storylines running through the book — begins with a machine executing exactly one process. Let us pause and take it seriously.


**The CPU.** The single process has every cycle. There is no scheduler to run. There is no context switch. The PC advances instruction by instruction, interrupted only by hardware interrupts (which we will discuss in Chapter 4).


**The memory.** The single process owns all of physical memory. No translation is needed because no other process is competing for the same physical cells. An `int *p = malloc(...)` gives the process a real, physical address; a store through `p` goes straight to that physical cell. There is no page table, no TLB miss, no swap.


**The files.** The single process has every file descriptor. The disk belongs to it. The screen belongs to it. The keyboard belongs to it. There is no mediation because nobody else is asking for any of them.


In this world, the operating system is nearly trivial. It is a loader: it puts the program in memory, sets PC to the entry point, and gets out of the way. This is essentially what early batch systems (1950s) did. The OS existed, but only barely.


The moment we add a second process, every one of the three statements above breaks.


- **The CPU** must be shared. Some mechanism must interleave two programs' instructions. Chapter 4 introduces context switching; Chapters 5–8 decide whose turn it is.
- **The memory** must be shared. If both processes naïvely use physical address 0x1000, they corrupt each other. Chapters 9–13 introduce virtual memory, translation, and protection.
- **The files** must be shared. Two processes may open the same file; the OS must keep their positions independent. Chapter 23 introduces the open file table.


This book's main job is to walk you through every one of those "must be shared" solutions in precise detail. But it is easier to appreciate the solutions if you remember the baseline — the world where one process has everything — because every mechanism we add is answering some failure of that baseline.


As Plan A unfolds, each new chapter adds competitors. Chapter 4 adds a second process. Chapter 5 adds ten. Chapter 9 generalizes to "many processes each wanting address 0." Chapter 16 adds threads inside a single process — bringing all the sharing problems *inside* the abstraction that was supposed to solve them. Chapter 23 adds concurrent access to shared files. Chapter 26, the final chapter, adds whole *machines* running concurrently.


Every step is preceded by a question of the form: "What breaks when we add N competitors?" Every step is answered by a mechanism. The mechanisms are the content of the book. The process abstraction, introduced in this chapter, is the container they all live inside.


## 2.9 Exercises


### Concept Check


**Q1.** List the four most important categories of state the OS must track for each process.


Hint
Section 2.3. Four big buckets.


**Answer:** (1) **Memory** (the process's address space: text, data, heap, stack). (2) **CPU register state** (general-purpose registers, program counter, stack pointer, flags, and any special-purpose registers — everything that must be identical on resume for the program to continue correctly). (3) **Open files and I/O state** (the file descriptor table, with per-descriptor information like current offset and mode). (4) **Scheduling and identification metadata** (PID, state, priority, signal mask, parent PID, working directory, etc.). All four categories together form the content of the PCB.


**Q2.** Define "process" in a single sentence. Contrast it with "program."


**Answer:** A *process* is the OS's abstraction for a running program — the complete set of state the OS tracks so that the program's execution can be paused and resumed correctly. A *program* is a static artifact on disk (a compiled executable file); it has no state, no memory, no register values. Running a program creates a process; running it twice creates two independent processes sharing at most the program's code text.


**Q3.** Name the three main states of a process and give the event that causes each transition between them.


**Answer:**


- **Running → Ready** triggered by *preemption* (time slice expires or higher-priority process becomes ready).
- **Running → Blocked** triggered by *waiting for a resource* (I/O syscall, waiting for a lock, sleep).
- **Blocked → Ready** triggered by *the awaited event occurring* (I/O completes, lock released, sleep expires).
- **Ready → Running** triggered by the *scheduler picking this process* for a free CPU core.


**Q4.** What is a Process Control Block, and what would happen if the OS accidentally zeroed out one process's PCB while that process was ready to run?


**Answer:** The PCB is the per-process data structure where the OS stores all state that belongs to that process — PID, saved registers, memory layout pointer, open-file table, scheduling state, and so on. If it were zeroed out while the process was ready, the OS would lose the process's saved register values (the program counter included), the pointer to its address space, and the file descriptor table. When the scheduler next tried to run the process, it would restore zeros into the CPU registers and jump to address 0, which would almost certainly be invalid; the process would die with a fault. Its memory would remain allocated but unreachable (leaking). The OS itself might crash or deadlock depending on how badly the PCB was relied upon elsewhere.


**Q5.** Why is the program counter considered the most important register? What would go wrong if it were saved but all other registers were not?


**Answer:** The program counter tells the CPU which instruction to execute next; without it, the CPU cannot continue at the correct location after a context switch, and resumption is impossible. But saving only the PC is not enough. Suppose a process was halfway through `rax = rbx + rcx; rdx = rax * 2;` when it was preempted, and the OS saved only the PC (pointing at the multiply). On resume, `rax` contains a value from some *other* process (the one that ran in between), and the multiply produces garbage. Every register participates in the program's logical state; the PC is the single most important, but all must be saved, or the program's computation is corrupted.


**Q6.** In Threading Plan A, the book starts with one process that owns everything. Name three resources that must be virtualized the moment a second process is added, and state what breaks if they are not.


**Answer:**


- **CPU time.** Without sharing, the first process runs forever; the second never starts. The OS must preempt and context-switch (Chapter 4) and choose whose turn is next (Chapter 5).
- **Memory.** Without virtualization, both processes reference the same physical addresses and corrupt each other. The OS must give each process a private address space (Chapters 9–13).
- **Open files.** Without separation, the two processes share file positions and descriptors; one's `read` advances the other's position. The OS must give each process a private file descriptor table (Chapter 23, with per-process and shared components covered there).


### Application Problems


**Q1.** A program reads a file of integers, sorts them in memory, and writes them back out. Midway through the sort, a hardware interrupt fires — say, a network packet arrives. List, in order, every piece of state the OS must save before running the interrupt handler if it wants the sort to continue correctly afterward.


Hint
Imagine you are the OS and you are about to run entirely unrelated code on the same CPU. What does the sort program have in flight *right now*?


**Answer:** At minimum, the OS (or, more precisely, the hardware together with the kernel's interrupt handler) must save:


- **All general-purpose registers** — the sort is probably using some of them to hold loop indices, partial comparisons, and pointers into the array.
- **The program counter**, so that execution resumes at the correct instruction.
- **The stack pointer**, since the sort's function call chain lives on the stack.
- **The flags register**, because the sort might have just executed a comparison and be about to branch on the result — that branch depends on the flag bits.
- **The floating-point / SIMD register state** if the sort uses them.


What the OS does *not* need to save is the contents of memory. Memory is not overwritten by running another piece of code on the same CPU *unless that code explicitly writes to memory that the sort uses*, which, if the OS has its memory isolation story working (Chapters 9–13), it will not. Memory persists because it is not a per-CPU resource like the registers are.


This exercise previews **Chapter 4** (context switching), where we will trace this exact save-and-restore in full mechanical detail.


**Q2.** A process opens `/tmp/data.txt`, reads 4 KB, and gets preempted. Describe what is in the process's file descriptor state that the OS must preserve. On resume, the process reads another 4 KB; what should it see?


**Answer:** The process's file descriptor table contains an entry for `/tmp/data.txt`, pointing to an open-file structure that tracks: (a) the underlying file (or, more precisely, the inode identifying the file), (b) the current offset — at this moment, 4096 — and (c) the open mode (read, write, etc.). The OS preserves this structure across preemption; when the process resumes, its next `read(fd, buf, 4096)` reads bytes at offset 4096 through 8191 and advances the offset to 8192.


The subtlety (which Chapter 23 elaborates) is that the "offset" is *per open-file instance*, not per-file descriptor and not per-file. Two processes that each `open()` the same file have *different* offsets. A process that `dup()`s a descriptor shares the offset with its copy. This sharing pattern is exactly what the shell exploits to redirect `stdout` to a file across a pipeline — we will see it in Chapter 3.


**Q3.** Design a minimal PCB for a toy OS that supports ten processes, each running a simple user program that can call one of three system calls: `putchar`, `getchar`, and `exit`. What fields are absolutely necessary? What can be omitted that a real OS has?


Hint
Think about what information each of the three system calls needs to track. Do you need a file descriptor table? A working directory?


**Answer:** A minimal PCB for this toy OS needs:


- **PID** (small integer to distinguish the ten processes).
- **State** (running / ready / blocked).
- **Saved register values**, including PC and stack pointer. Without these, the toy OS cannot preempt.
- **Pointer to the process's memory** (where its code and stack live). Since this toy OS probably does not implement virtual memory, this could be just "the base address of this process's memory region."
- **A pointer to the current system-call argument**, if the process is blocked on a system call (e.g., `getchar` waiting for a keystroke). Otherwise unused.


What can be omitted:


- **File descriptor table** — the three system calls read and write a single terminal, not named files. No file descriptors are needed; `putchar` and `getchar` implicitly use the terminal.
- **Working directory** — there is no file system.
- **Parent/child relationships** — nothing here spawns children.
- **Signal mask** — no signals in this toy.
- **Complex scheduling metadata** — a simple round-robin only needs "is this process ready?" plus a queue.


A real Linux PCB has many more fields because it supports many more features (the file system, signals, capabilities, namespaces, cgroup membership, audit, ptrace, perf counters, etc.). This exercise drives home that **the PCB's content is exactly the OS's feature set**: every feature the OS offers shows up as a field in the PCB (or a pointer from it). To design an OS is to decide which fields belong there.


**Q4.** On a 1 GHz CPU with a 10 ms timer interrupt, approximately how many instructions does a process get to execute between two preemptions, in the simplest model (ignoring other interrupts)? Why does this back-of-the-envelope number matter for scheduler design?


**Answer:** A 1 GHz CPU executes approximately one instruction per nanosecond, so one clock cycle per nanosecond, so about $10^9$
This matters for scheduler design in two ways. First, the *overhead* of a context switch (thousands of cycles at most, in the ballpark of microseconds) is small compared to a time slice, so preemption is cheap relative to the work done between preemptions. Chapter 4 will quantify context-switch cost. Second, the *time slice length* is a tunable knob: a shorter slice makes the system feel more responsive (interactive tasks preempt each other sooner) but spends proportionally more time context-switching. Chapters 5–8 use this tradeoff repeatedly.


**Q5.** A process has been blocked for an hour, waiting on a network socket that has received no data. Which PCB fields are still being used, and which are effectively idle? What does this tell you about memory consumption in a server with 100,000 blocked processes?


**Answer:** The entire PCB remains allocated. Its PID, state field (set to "blocked"), pointer to the process's address space, open file descriptor table, signal mask, scheduling priority — all of it stays in memory. The only piece that is "idle" is the CPU-register save area (the process is not running, so its saved registers sit there unused, but they must still be retained).


For 100,000 blocked processes on a server, even if each PCB is a modest 4 KB, that is 400 MB of kernel memory consumed by PCBs alone — and the larger memory cost is usually elsewhere: each process has its own address space, kernel stack (typically 16 KB), open file table, etc. Realistically, a process consumes tens to hundreds of KB of kernel memory, plus whatever user memory it has allocated. 100,000 processes is gigabytes.


This is why high-connection-count servers (proxies, load balancers, message brokers) typically use **threads** (which share an address space) or, better, **asynchronous event loops** (which multiplex many logical connections onto a single OS thread). One OS process with 100,000 event-loop-managed connections costs one PCB, not 100,000. Chapters 16–21 will introduce threads; but the cost argument for avoiding one-PCB-per-connection is best seen in this chapter, where you can *point at the PCB* and say "this structure, multiplied by the connection count."


### Think Deeper


**Q1.** The process abstraction packages *everything* about a running program. Some modern research operating systems try to split this abstraction: they separate "an address space" from "a thread of execution" from "a set of open files," letting each be independently allocated and recombined. Sketch one advantage of such a split. What is one serious difficulty?


**Discussion:** The advantage is flexibility. A classic Unix `fork()` bundles "new address space" with "new thread of control" — but sometimes you want only one of them. If you want a new thread of control in the same address space (so it can share data), you want a *thread*, not a process. If you want a new address space but you want to share file descriptors with the original process (a sandboxed helper that can still write to the same log file), you want that sharing decoupled from address-space cloning. Systems like L4 and the Hydra research OS from the 1970s explored exactly this decomposition.


The difficulty is semantic complexity. Unix's process is a single unit whose lifecycle is well-understood: a process is created, runs, and exits. Splitting it into three orthogonal concepts (address space, control flow, resource handles) means each concept has its own lifecycle and its own ways of sharing and destruction. Every combination of "which of these three does this operation affect?" must be specified. The resulting API is strictly more expressive but also strictly harder to reason about. In practice, Linux has retained the process as a unified concept and added threads (`clone()` with selective sharing flags) as a lower-level escape hatch — a pragmatic compromise.


A thoughtful answer names the tradeoff explicitly and identifies at least one concrete system that has tried the split.


**Q2.** The chapter argues that "a process is the OS's abstraction of a running program." But not every running program has a process in the classical sense — firmware, device drivers that run in kernel context, and interrupt handlers all execute CPU instructions without being packaged as processes. Are they "running programs"? What does the absence of a PCB mean for them?


**Discussion:** They are running programs in the narrow sense that the CPU is executing instructions they contain, but they are not *user-level* running programs; they are parts of the kernel or the hardware firmware. The absence of a PCB means:


- They do not appear in the scheduler's list of schedulable entities.
- They do not have an independent address space (they share the kernel's address space, or they run on bare hardware below all address-space management).
- They cannot be preempted in the same way user processes can (a driver running in an interrupt handler will finish before any user process resumes).


This puts them outside the process abstraction entirely. They are "kernel code" or "firmware," not processes. Modern research OSes (microkernels like seL4) push even device drivers out into user-level processes, gaining isolation but paying overhead for the cross-boundary calls. Mainstream OSes keep drivers in-kernel for performance, at the cost of reliability (a buggy driver can crash the whole system, as every Windows and Linux user has occasionally discovered).


Recall from Chapter 1 that the OS is "software running in kernel mode." Drivers and interrupt handlers running in kernel mode are, by that definition, *part of* the operating system — not programs running *on top of* it. That is why they do not need PCBs: they are on the other side of the boundary the PCB describes. A good answer distinguishes "things the OS schedules" from "things that execute on the CPU," and notes that the process abstraction applies only to the former.


## Chapter Summary


We introduced the **process** as the operating system's abstraction for a running program — the container that holds every piece of state the OS must track in order to pause and resume execution correctly. A process consists of its memory (address space), its CPU register state (including the program counter), its open files, and a fistful of scheduling and identification metadata. The OS stores this state in a per-process **Process Control Block (PCB)**; a process's content in the OS's ontology is exactly the PCB's fields.


A process is not always running. It passes among the states **running**, **ready**, and **blocked** as the scheduler moves it on and off the CPU and as it waits for events. Transitions are triggered by specific hardware and software events — the timer interrupt, an I/O completion, a system call that blocks. Chapter 4 will show the exact mechanism by which these transitions happen.


We started **Threading Plan A**: one process that owns everything. Adding a second process will break CPU sharing (fixed in Chapter 4), memory sharing (fixed in Chapters 9–13), and file sharing (fixed in Chapter 23). Each of the book's subsequent chapters is the answer to some failure of this baseline; the next chapter, Chapter 3, is the user-space API (`fork`, `exec`, `wait`) that actually creates and coordinates the second, tenth, and thousandth processes. From there, Chapter 4 will expose the kernel mechanism that makes preemptive multitasking work — and we will finally be able to explain how two processes share one CPU at the instruction level.

© Socratopia — socratopia.app← PreviousWhy the Operating System ExistsNext →The Process API — fork, exec, and wait•*In the OS's ontology a process is literally its PCB fields. Chapter 3 is where fork, exec, and wait actually make the second, tenth, and thousandth process exist — want to think together about why Unix splits creation into two calls?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: The Process API — fork, exec, and wait


At the end of Chapter 2 we had a precise definition of what a process is, but we did not yet have a way to *make one*. In a living operating system, processes are created all the time: every time you open a terminal, every time that terminal runs a command, every time a web browser opens a helper for a sandboxed PDF, every time `make` compiles a source file, a new process comes into existence. How? Who asks the kernel? What does the API look like?


There are only two interesting traditions. Windows offers a single function, `CreateProcess`, which takes about a dozen parameters and does everything — allocate a PCB, load a program, set up handles, launch. Unix offers two very small functions that together do the same work: `fork()`, which duplicates the current process, and `exec()`, which replaces the current process's program with a different one. `fork()` by itself does not run a new program; `exec()` by itself does not make a new process. You need both.


At first the Unix design looks bizarre. Why create an identical copy of the current process only to immediately throw away its program text and replace it with something else? The answer is a beautiful bit of engineering: the gap between `fork()` and `exec()` is the only place where the shell can reach in and configure the child process before the new program starts running. That configuration is what makes pipes, redirection, and every piece of environmental fine-tuning in Unix possible. Keep reading — by the end of this chapter, you will agree that "fork then exec" is the better design.


## 3.1 The Problem Before the Solution


Imagine we had no process API. A terminal wants to run `ls /home`. What must it do?


It must somehow ask the kernel: *please create a new process, load `/bin/ls` into it, set its first argument to `/home`, set its standard output to my pipe's write end, set its working directory to the same as mine, inherit all of my environment variables except `PATH`, and begin execution*.


A single kernel call to do all of that would need every parameter at once: program path, argument vector, environment, open files to inherit, ignored signals, starting working directory, user and group IDs, ulimits, cgroup, namespaces, and more. `CreateProcess` on Windows has indeed grown to roughly this shape — about a dozen parameters, and even those are insufficient, so there are about five different `CreateProcess` variants (`CreateProcessAsUser`, `CreateProcessWithLogonW`, `CreateProcessWithTokenW`, ...). Every time someone wants to add a new piece of per-process state, the kernel API must grow.


Unix answered the same problem very differently. It split the creation of a process from the loading of a program. `fork()` duplicates the current process — no new state to specify, because the child inherits exactly the parent's state. Then the child, running in user space, configures whatever it wants before finally calling `exec()` to load the new program. Every piece of process configuration happens in *user code* between `fork` and `exec`, not through a growing parameter list to the kernel.


We will see over this chapter why that split is so good. First, the primitives.


## 3.2 fork()


```
#include &#x3C;unistd.h>
pid_t fork(void);
```


`fork()` creates a new process that is a copy of the calling process. Both processes — the **parent** (which called `fork`) and the **child** (the newly created one) — continue running after the call. Both see the call return. The parent sees a positive integer, the PID of the new child. The child sees `0`. On error, only the parent sees `-1` and no child was created.


Consider:


```
#include &#x3C;stdio.h>
#include &#x3C;unistd.h>

int main(void) {
    printf("Hello\n");
    pid_t rc = fork();
    if (rc &#x3C; 0) {
        fprintf(stderr, "fork failed\n");
        return 1;
    } else if (rc == 0) {
        printf("child: my PID is %d\n", (int)getpid());
    } else {
        printf("parent: I created child with PID %d\n", (int)rc);
    }
    return 0;
}
```


What happens when you run this? First the parent prints `Hello`. Then `fork()` returns, and suddenly there are *two* processes continuing from that line. One process sees `rc = 0` (it is the child); the other sees `rc = some positive integer` (it is the parent). Each takes a different branch of the `if`. The order in which the two prints appear is *not defined*. Both outcomes are correct:


```
Hello
parent: I created child with PID 42901
child: my PID is 42901
```


or


```
Hello
child: my PID is 42901
parent: I created child with PID 42901
```


The scheduler (Chapter 5) decides which process runs first; the writer of the program must not assume either order.


### Why does the child see the same code, the same variables, the same open files?


Because `fork()` duplicates everything. The child gets:


- A copy of the parent's address space — same text, same data, same heap contents, same stack contents. In Chapter 14 we will learn this is done lazily via **copy-on-write** to avoid the expense of literally copying every byte, but conceptually the child has its own independent memory.
- A copy of the parent's register state, *including* the program counter that points at the instruction *after* the `fork()` call. That is why both processes continue executing at the same place.
- A copy of the parent's file descriptor table. If the parent had `fd 3` pointing to `/tmp/foo.txt` at offset 1024, the child also has `fd 3` pointing to the same file. Critically — for reasons we will exploit in Section 3.5 — these two descriptors **share the underlying open-file structure** (on Linux, `struct file`), including the file position. If the child reads 512 bytes, the position advances to 1536 *in both parent and child*.
- A copy of the parent's environment variables, working directory, signal handlers, and other per-process state.


The only thing the parent and child differ on is the PID (they have distinct ones) and the return value of `fork()`. Every other bit of their state is, at the moment of fork, identical.


### Common Misconception


> *After `fork()`, the parent and child share their memory; a write by one is seen by the other.*


No. They share their *initial contents* — the child starts with the same values — but the memory is *private* from that point on. If the parent modifies a variable, the child does not see the change, and vice versa. Internally, the kernel uses copy-on-write tricks to delay the actual copy until a write occurs (Chapter 14), but from the user program's perspective, the two processes have independent memory.


The one exception is file descriptors. Those genuinely are shared: if parent and child both have the same fd and both read from it, they consume the same bytes from the same position. This matters. Section 3.5 will walk through the consequences.


## 3.3 exec()


```
#include &#x3C;unistd.h>
int execv(const char *path, char *const argv[]);
int execvp(const char *file, char *const argv[]);
int execve(const char *path, char *const argv[], char *const envp[]);
// ... and four more variants ...
```


`exec()` does not create a new process. It *replaces* the program text in the current process with a new program loaded from disk. The memory layout is thrown away (text, data, heap, stack — all reset). A fresh stack is set up, arguments and environment are placed on it, and execution begins at the new program's entry point.


Here is the key sentence: **after a successful `exec()`, nothing of the old program remains.** The PID is the same. The PCB is the same. The file descriptor table (mostly — see Section 3.5) is the same. But the code that is running is different, and the memory the code operates on is different. It is as if the process went to sleep, had its entire body replaced with a new program, and woke up.


A successful `exec()` does not return; execution has moved to the new program. If `exec()` returns, the exec failed (bad path, no permission, out of memory, etc.) and the old program continues.


```
char *args[] = { "/bin/ls", "-l", "/home", NULL };
execv(args[0], args);
// We get here ONLY if exec failed.
fprintf(stderr, "exec failed: %s\n", strerror(errno));
exit(1);
```


There are seven variants of `exec` in the standard C library — `execv`, `execvp`, `execl`, `execlp`, `execvpe`, `execle`, `execve` — differing in how they take arguments (list vs array, with or without environment, with or without PATH search). They all call the same underlying system call (`execve` on Linux). The variety is pure convenience; pick the one that matches how you want to pass arguments.


## 3.4 wait()


```
#include &#x3C;sys/wait.h>
pid_t wait(int *status);
pid_t waitpid(pid_t pid, int *status, int options);
```


A process that has forked a child usually wants to know when the child finishes. `wait()` blocks the caller until any child terminates, and returns that child's PID. The exit status — what the child passed to `exit()` — is written into the pointer argument. `waitpid()` is a more specific version that waits for a particular child and allows options (e.g., "don't block if no child is ready").


Why must the parent call `wait()`? Recall the *zombie* state from Chapter 2. When a child terminates, its PCB is not freed immediately — the exit status is kept alive until the parent collects it. `wait()` is the collection. A parent that never calls `wait()` leaves zombie PCBs accumulating, slowly eating kernel memory until the system runs out of PIDs.


The shell is the canonical user of `wait()`. When you type `ls`, the shell forks, the child execs `ls`, and the shell calls `wait()` — blocking until `ls` finishes. The shell then prints the next prompt. Without the `wait()`, the shell would print the prompt immediately, and the output from `ls` would scroll past mixed with your next command.


## 3.5 Why fork-then-exec Is a Brilliant Design


Now we can answer the opening question. Why doesn't Unix just have `fork_and_exec(program, args, ...)`? Why split them?


Because the gap between `fork()` and `exec()` is the perfect place to configure the child. In that gap, the child is still running its own user code (copied from the parent), but it has not yet become the new program. Anything it does in that window — changing its working directory, redirecting its file descriptors, masking signals, setting its environment, dropping privileges, joining a cgroup — will be inherited by the new program the moment `exec()` succeeds.


Let us make this concrete with the single most important example: **output redirection**.


### Redirecting stdout to a file


Suppose you type `ls > output.txt` at a shell. The shell wants to run `ls`, but with `ls`'s standard output (file descriptor 1) pointing to `output.txt` instead of the terminal. How?


With `fork_and_exec`, you would need a parameter: "please set file descriptor 1 in the new process to open(output.txt)." This is one of many possible configurations. Every possible piece of per-process state would become a parameter.


With fork-then-exec, the shell does this:


```
pid_t rc = fork();
if (rc == 0) {
    // Child. Reconfigure stdout before exec'ing.
    close(STDOUT_FILENO);              // close fd 1
    open("output.txt", O_CREAT | O_WRONLY | O_TRUNC, 0644);
    // open() returns the lowest unused fd — which is 1, since we just closed it.
    // Now fd 1 points to output.txt.

    char *args[] = { "/bin/ls", NULL };
    execv(args[0], args);
    exit(1);                           // only reached on exec failure
} else {
    // Parent. Wait for child.
    wait(NULL);
}
```


The child, still running shell code, closes its standard output and then opens `output.txt`. Because `open()` returns the lowest available descriptor, and 1 was just freed, the newly opened file takes fd 1. Then the child `exec`s `ls`. The new program `ls` inherits a file descriptor table where fd 1 is `output.txt`. When `ls` writes to stdout, it writes to the file. `ls` has no idea this is happening — it thinks stdout is just stdout.


Now the elegance. *Any* configuration can be done this way. Want to redirect stderr too? Close fd 2, open another file. Want to pipe to another program? Create a pipe, dup its read end onto fd 0 in one child, dup its write end onto fd 1 in another, fork and exec each child. Want to drop privileges before running a user command? `setuid()` before `exec()`. Want to run the child in a different directory? `chdir()` before `exec()`. Every one of these is done by user-level code in the child between `fork()` and `exec()`. The kernel does not need to know about any of them. The `fork()` and `exec()` kernel calls are each tiny — `fork()` duplicates state, `exec()` loads a program — and all the complexity is composed by the user.


This is the design's triumph: a near-infinite space of "how I want the new process to start" configurations is expressible in ordinary user code between two small kernel calls. Windows, by comparison, keeps adding `CreateProcess*` variants and keeps adding fields to them, because user code cannot configure a process that does not yet exist. The Unix design makes the process exist first (as a copy of the shell), then lets user code configure it, then replaces its program.


### Pipes


A pipe (`|` in the shell) is the most-cited example. `cmd1 | cmd2` wants `cmd1`'s stdout to be `cmd2`'s stdin. Here is the shell's logic, in sketch form:


1. Create a pipe: `int fds[2]; pipe(fds);`. Now `fds[0]` is the read end and `fds[1]` is the write end.
2. Fork a child for `cmd1`. In that child: close `fds[0]` (we do not read from this end), dup2 `fds[1]` onto stdout (fd 1), close the original `fds[1]`, and exec `cmd1`. `cmd1` now writes its output into the pipe.
3. Fork another child for `cmd2`. In that child: close `fds[1]` (we do not write to this end), dup2 `fds[0]` onto stdin (fd 0), close the original `fds[0]`, and exec `cmd2`. `cmd2` now reads its input from the pipe.
4. In the parent shell: close both `fds[0]` and `fds[1]` (the shell does not use either end itself). Call `wait()` twice to reap both children.


At no point did the kernel know what "a pipeline" is. The pipe is a kernel object; the fork/exec/close dance is user code that arranges for two programs to share it. Composing more pipes — `cmd1 | cmd2 | cmd3` — just repeats the pattern. This is how `|` has worked in every Unix shell since 1972.


## 3.6 A Shell Is Just a fork/exec/wait Loop


Now we can sketch a minimal Unix shell:


```
while (1) {
    printf("$ ");
    char *line = read_a_line();
    if (line == NULL) break;                // EOF
    char **argv = parse_arguments(line);

    pid_t rc = fork();
    if (rc &#x3C; 0) { perror("fork"); continue; }
    if (rc == 0) {
        // Child: apply any redirections parsed from the line, then exec.
        apply_redirections(argv);
        execvp(argv[0], argv);
        perror("execvp");
        exit(1);
    } else {
        // Parent: wait for child to finish.
        int status;
        waitpid(rc, &#x26;status, 0);
    }
}
```


That's a shell. Complete, functional. All of `bash`, `zsh`, `fish`, `sh` is this loop, wrapped in syntactic niceties (globbing, history, tab completion, variables, control flow) and richer redirection logic. The core is fork, exec, wait. Every time you type a command, this loop runs.


There is something almost poetic about the fact that the two simplest primitives compose into every program-launching mechanism in the operating system.


## 3.7 Zombies and Orphans


A child process always ends in one of two ways: it either exits with a status, or it is terminated by a signal. In either case, its PCB hangs around in the **zombie** state until the parent calls `wait()` (or its more specific cousin `waitpid()`). The parent reads the exit status, the kernel frees the PCB. End of child.


What if the parent dies before the child does? The child is now an **orphan** — it still has a PID, still runs, but has no one to report its exit status to when it eventually dies. Unix handles this by reassigning orphaned children to `init` (PID 1, or on modern Linux systems, a subreaper process). `init` calls `wait()` in a loop, perpetually. Any orphaned child is eventually reaped by `init`, so orphans do not become permanent zombies.


What if the parent stays alive but never calls `wait()`? The child becomes a zombie and stays one. The PCB is not freed. The process table slowly fills with zombie entries. Eventually the system runs out of PIDs (there is a maximum — on Linux, tunable, commonly 32,768 or higher). A long-running server that forks children without waiting is a classic bug.


The two signal-handling idioms for avoiding zombies are:


- Install a SIGCHLD handler that calls `waitpid(-1, ..., WNOHANG)` in a loop until it returns `0`. The kernel delivers SIGCHLD every time a child terminates; the handler reaps all available zombies.
- Set SIGCHLD to SIG_IGN (with the Linux-specific `SA_NOCLDWAIT` flag). This tells the kernel: do not turn exiting children into zombies; just let them go.


Either works. The first is more portable and more explicit. The second is a nice shortcut on Linux.


## 3.8 The System Call Boundary


Stepping back: `fork`, `exec`, and `wait` are **system calls**. They are not ordinary function calls. When user code invokes them, a specific instruction (`syscall` on x86-64; `int 0x80` on older x86; `svc` on ARM) traps into the kernel. The kernel examines the call, does its privileged work, and returns.


We will not yet trace the mechanical details of the trap — Chapter 4 is devoted to it. For this chapter, the picture to carry is: `fork()` is a small user-library wrapper around a syscall instruction that signals the kernel, asks it to create a new process, and returns with either `0` (in the child) or the child's PID (in the parent). Everything else (argument parsing, error handling, manipulating file descriptors) is done in kernel mode where the required operations are privileged (allocating a PCB, duplicating page tables, touching the scheduler queue).


The syscall is also where the user/kernel mode switch from Chapter 1 happens. Before the syscall: user mode, restricted. During the syscall: kernel mode, unrestricted. After: user mode, restricted again. The mode flip is *the* reason system calls are expensive (hundreds to thousands of cycles, because the CPU must save and restore a lot of state and also flush security predictors). That cost is why, in high-performance code, we avoid making unnecessary syscalls, and why `fork()` in particular is one of the more expensive syscalls (it has to duplicate everything).


## 3.9 Common Pitfalls


A few mistakes are so common they deserve a catalog.


**Race between child exit and parent wait.** If the parent does some work before `wait()`, the child may exit in the meantime and sit as a zombie. That is fine — `wait()` will reap it regardless of whether the child has already exited. But a parent that exits without waiting leaks a zombie.


**Assuming a fork order.** After `fork()`, either the parent or the child may run first. Code that depends on one or the other running first is broken; the scheduler's choice is not your choice.


**Forgetting that fds are shared.** If parent forks a child and both read from the same file descriptor, they advance the same position. Some bytes go to the parent, some to the child, and neither gets the whole file. This is usually a bug, but in producer-consumer patterns (parent writes to a pipe, child reads from it), it is the whole point.


**Forgetting to close pipe ends.** In the pipeline example, the shell must close both ends of the pipe *in itself* after forking, because a pipe's reader gets EOF only when every write end is closed. If the shell keeps the write end open, the reader child blocks forever waiting for EOF that never comes.


**exec failure not handled.** If you write `execv(path, args);` without an `exit()` after it, and the exec fails, the child returns from `main()` back into whatever the parent would have done — which is to say, into confused, duplicated behavior. Always follow an `exec` call with something that handles exec failure (usually `perror` then `exit(1)`).


## 3.10 Windows: CreateProcess for Contrast


Before leaving the chapter, a brief look at the alternative.


```
BOOL CreateProcessA(
    LPCSTR                lpApplicationName,
    LPSTR                 lpCommandLine,
    LPSECURITY_ATTRIBUTES lpProcessAttributes,
    LPSECURITY_ATTRIBUTES lpThreadAttributes,
    BOOL                  bInheritHandles,
    DWORD                 dwCreationFlags,
    LPVOID                lpEnvironment,
    LPCSTR                lpCurrentDirectory,
    LPSTARTUPINFOA        lpStartupInfo,
    LPPROCESS_INFORMATION lpProcessInformation
);
```


Ten parameters. `STARTUPINFO` is itself a struct of 15 or so fields. And this does not cover: running the process as a different user (`CreateProcessAsUser`), running with an impersonation token (`CreateProcessWithTokenW`), running with a logon session (`CreateProcessWithLogonW`). Each added parameter is a possible per-process configuration that must be specified before the child exists, because user code cannot run in a not-yet-existing child.


The Unix design replaces *all of this* with two syscalls, each with two or three parameters, plus the user's ability to run arbitrary code in the child between them. It is strictly more expressive (any Windows option can be expressed via fork-then-exec; fork-then-exec has options — like arbitrary pre-exec custom code — that Windows cannot express without wrappers) at lower API complexity.


That said, `fork()` has its own problems. Duplicating an address space is expensive even with copy-on-write; forking a 4 GB process and immediately exec-ing a 10 MB binary is wasteful. On big servers with thousands of processes, the fork cost is measurable. Linux has added `posix_spawn()` and `vfork()` as specialized alternatives for the common fork-then-exec pattern. But the *model* of "create by copying" remains intellectually central, and the overwhelming majority of process creation in Unix still uses it.


## 3.11 Exercises


### Concept Check


**Q1.** What does `fork()` return in the parent? In the child? What does it return on error?


Hint
Section 3.2. Three distinct return values, all from one function call.


**Answer:** In the parent (the process that called `fork`), `fork()` returns the **PID of the newly created child** — a positive integer. In the child, `fork()` returns **0**. On error (e.g., system out of PIDs, out of memory), only the original caller sees the return, and it is **-1**, with `errno` set to describe the error. No child was created in that case.


**Q2.** After a successful `exec()` call, what happens to the calling process's memory? Its PID? Its open file descriptors?


**Answer:** The **memory** (text, data, heap, stack) is completely replaced by the new program's initial memory layout. **The PID stays the same** — the PCB is reused, only its contents change. Most **open file descriptors stay open** (so that the new program inherits stdin, stdout, stderr and any redirections the pre-exec code set up), except for any that were marked with the close-on-exec flag (`FD_CLOEXEC`), which are closed automatically.


**Q3.** What is a zombie process? What event removes a zombie from the system?


**Answer:** A **zombie** is a process that has exited (its code has finished running and it has called `exit` or been killed) but whose PCB is still present in the kernel because its parent has not yet collected its exit status. The zombie's memory and file descriptors have been released, but its PCB, its PID, and its exit status linger. The event that removes the zombie is the parent calling `wait()` (or `waitpid()`) and collecting the exit status, or the parent itself dying (in which case the zombie is reparented to `init`, which reaps it).


**Q4.** Explain, in one or two sentences, why Unix split process creation into `fork` and `exec` instead of providing a single `spawn` call.


**Answer:** Splitting creation from program loading gives the child a window — after `fork` but before `exec` — in which ordinary user code can configure the not-yet-started program: redirecting file descriptors, changing directory, dropping privileges, joining a cgroup, setting signals, and so on. With a single `spawn` call, every one of these configurations would have to be a parameter to the kernel API, making it complex and inflexible. The split lets the kernel stay simple while letting user programs express arbitrary pre-program configuration.


**Q5.** In the parent-child pipe example in Section 3.5, why must the shell close *both* ends of the pipe after forking the two children?


**Answer:** The shell does not use the pipe itself — the children do. If the shell keeps the write end of the pipe open, then even when the writer child exits, the pipe is still considered to have an open writer (the shell), and the reader child will block forever on `read()` waiting for EOF, which will never come. If the shell keeps the read end open, the kernel's EOF condition (which fires only when all read ends are closed — for SIGPIPE on the writer's side) cannot behave correctly. The shell must close both so that the pipe lifecycle depends only on the children's open ends.


**Q6.** The chapter claims `fork()` gives the child a copy of the file descriptor table but that parent and child **share** the underlying open-file structure. Why is this subtle distinction important?


**Answer:** Because the shared open-file structure holds the **file offset** (the current read/write position). A file descriptor in each process's table points to the same open-file structure. If the parent reads 512 bytes, the offset advances to 512 — and the child also sees the offset as 512, because both fds point to the same structure. This is what lets a shell redirect `ls` into a file via fork-then-exec: the shell opens the file (offset 0), forks, and the child's inherited fd keeps writing where the shell left off. If each fork duplicated the *open-file structure* and not just the *fd table entry*, the parent and child would have independent offsets, and shell redirection as we know it would not work. The design is deliberate. Chapter 23 returns to this.


### Application Problems


**Q1.** Trace the following program and give all possible outputs:


```
#include &#x3C;stdio.h>
#include &#x3C;unistd.h>
int main(void) {
    printf("A");
    pid_t rc = fork();
    if (rc == 0) printf("B");
    else         printf("C");
    return 0;
}
```


Assume stdout is line-buffered when connected to a terminal and fully buffered when connected to a file. How does the output differ in those two cases?


Hint
The buffering rule interacts with fork in a counter-intuitive way. Whatever was in the stdout buffer at the moment of fork is duplicated along with the rest of memory.


**Answer:** Consider what is in stdout's in-process buffer at the moment of `fork()`.


*Terminal (line-buffered).* The "A" is only flushed when a newline appears. There is no newline, so "A" sits in the in-process buffer when `fork()` is called. The buffer is duplicated: both parent and child have "A" buffered. Each then appends its own letter ("B" or "C"). On `return 0`, each process flushes its buffer. The terminal ends up with **AB** and **AC** in some order — so either "ABAC", "ACAB", possibly interleaved. Typical observed outputs: `ABAC`, `ACAB`, or scrambled variants.


Wait — re-examine. "Terminal is line-buffered" actually means `stdout` is flushed *on newline*. Since there is no newline, nothing gets flushed until exit. Actually, many modern stdlibs flush line-buffered stdout on program exit too. So on terminal, "A" is flushed eventually, but *after* `fork()` duplicated the buffer. Each process's buffer still contains "A"; both append their own letter and flush. Output: "AB" and "AC" in some interleaving. Four total characters.


*File (fully buffered).* No flushes happen at all until exit. Same reasoning: both parent and child have "A" buffered at fork; each appends its own letter; each flushes on exit. Same output: **AB** and **AC** across two processes, totaling four characters in the file.


So in both cases the output is four characters — the "A" appears **twice**. The lesson is that buffered I/O and fork interact surprisingly: any unflushed data is duplicated. Before forking a process that has written to stdout, it is wise to call `fflush(stdout)` to avoid duplicated output.


(If the program used `write(1, "A", 1)` instead of `printf`, the "A" would go straight to the kernel, and it would appear only once. `write` is unbuffered.)


**Q2.** Implement output redirection for a simple shell command. Write the child-side code, in C pseudocode, that, before calling `exec("/bin/ls", ...)`, redirects stdout to the file `"out.txt"`. Annotate each call with *why* it is needed.


Hint
`close`, `open`, and the fact that `open` returns the lowest free descriptor.


**Answer:**


```
// Running in the child, after fork, before exec.

// 1. Close file descriptor 1 (stdout). Why: fd 1 currently points to the
//    shell's terminal; we want it to point to our file instead.
close(STDOUT_FILENO);

// 2. Open the target file. Why: open() returns the lowest available fd,
//    and since we just closed fd 1, the returned fd will be 1. Flags:
//    O_CREAT (create if missing), O_WRONLY (we only write), O_TRUNC
//    (start fresh — this is > redirection; for >> it would be O_APPEND).
int fd = open("out.txt", O_CREAT | O_WRONLY | O_TRUNC, 0644);
if (fd &#x3C; 0) { perror("open"); exit(1); }
// Invariant: fd == 1 here. If not, something else was wrong.

// 3. Exec the target program. Why: now fd 1 points to "out.txt", so
//    when /bin/ls writes to stdout (fd 1), it writes to the file.
char *args[] = { "/bin/ls", NULL };
execv(args[0], args);
perror("execv"); exit(1);
```


Alternative: use `dup2(fd, 1)` after opening into some arbitrary fd. `dup2` atomically reassigns fd 1 to point at the open file, even if fd 1 was already open to something else. This is slightly more robust and is what real shells use.


**Q3.** A student claims: "`fork()` is slow because it copies every byte of the parent's memory. For a 1 GB process this takes hundreds of milliseconds, so fork-based shells are inefficient." Critique this claim.


**Answer:** The claim is wrong in practice for two reasons.


First, modern Unix kernels implement **copy-on-write** (COW) for fork. After `fork()`, the child's page tables reference the *same* physical frames as the parent's, marked read-only. When either writes to a page, a page fault triggers, and the kernel copies that single page to a new frame at that moment. So only pages that are actually modified after fork are copied — typically a small fraction of the parent's memory. The time complexity of fork is proportional to the number of page-table entries, not to the total memory. Chapter 14 will describe COW in detail.


Second, shells fork small programs, not giant ones. The shell itself is a few hundred KB; its fork takes microseconds. The expensive cases are applications like Chromium or the JVM that fork 4 GB processes just to exec a small helper — and precisely *these* applications often use `posix_spawn()` or manually-coded `vfork()` (which does not copy the address space at all) to avoid the wasted page-table work.


So the student's claim conflates two things: the naive model of fork (linear in memory size) and the optimized real implementation (linear in page-table size). In practice, fork is cheap for small processes and has efficient alternatives for the pathological cases.


**Q4.** Design an experiment you could run on your laptop to confirm that `fork()` uses copy-on-write. You may write pseudocode. What would you observe that distinguishes COW from a naive full copy?


**Answer:**


```
// Pseudocode.
char *big = malloc(1 GiB);
memset(big, 42, 1 GiB);       // touch it all, so it is actually allocated

struct timeval t1, t2;
gettimeofday(&#x26;t1, NULL);
pid_t rc = fork();
gettimeofday(&#x26;t2, NULL);

if (rc == 0) exit(0);         // child: just exit
wait(NULL);
// Report t2 - t1.
```


Measure the parent's observed time from "just before fork" to "just after fork." With a naive full copy, fork would take proportional to 1 GB of memory movement — roughly hundreds of milliseconds on current hardware (DRAM bandwidth around 20 GB/s; 1 GB / 20 GB/s = 50 ms, roughly). With copy-on-write, fork takes time proportional only to the page-table size — on x86-64 with 4 KB pages, 1 GB is 256K page-table entries across several levels, requiring the kernel to create copies of the last-level entries (the other levels are shared and marked read-only). This completes in well under 10 milliseconds on modern hardware, often closer to 1 ms.


Observing sub-10 ms fork times for a 1 GB process confirms that the kernel is not literally copying all of memory; COW is in action. To further confirm, the experiment could also measure what happens when the child actually *writes* to the big buffer: the first writes will be much slower than subsequent writes on the same page, because each first write triggers a page fault and a copy.


**Q5.** A shell wants to run `A | B | C` (three-stage pipeline). Extend the two-stage pipeline idea from Section 3.5: how many pipes are needed, and which file descriptors get dup2'ed in each of the three children?


**Answer:** Two pipes are needed — pipe1 between A and B, pipe2 between B and C.


```
pipe(pipe1);  // fds [0]=read, [1]=write
pipe(pipe2);

fork A:
  child: dup2(pipe1[1], 1)    // A's stdout -> pipe1 write end
         close all pipe fds (the originals)
         exec A

fork B:
  child: dup2(pipe1[0], 0)    // B's stdin  &#x3C;- pipe1 read end
         dup2(pipe2[1], 1)    // B's stdout -> pipe2 write end
         close all pipe fds (the originals)
         exec B

fork C:
  child: dup2(pipe2[0], 0)    // C's stdin  &#x3C;- pipe2 read end
         close all pipe fds (the originals)
         exec C

parent: close pipe1[0], pipe1[1], pipe2[0], pipe2[1]
        wait for A, B, C
```


Important: each child must close *both* ends of both pipes *after* dup2'ing, so that (i) EOF propagates correctly — pipe1 is considered "writer-closed" only when A exits (and the shell's write-end is closed), and (ii) every child has only its intended fd 0/1/2 pointing where it should, with no stray descriptors keeping pipe ends alive.


The general rule: for an N-stage pipeline, you need N-1 pipes. The first stage has only stdout-to-pipe1; the last stage has only pipe_{N-1}-to-stdin; middle stages have both. This generalizes cleanly, which is how real shells implement arbitrary-length pipelines with a loop.


### Think Deeper


**Q1.** Posix introduced `posix_spawn()`, a single function that combines fork and exec with a list of per-child "actions" (open, close, dup2, setenv, ...). Its argument list is structurally similar to Windows' `CreateProcess` but encoded as a vector of operations. Is this a retreat from the fork/exec philosophy, a clever compromise, or something else?


**Discussion:** `posix_spawn` is primarily a *performance* compromise. The fork/exec model is expressive but expensive for large processes, because fork must duplicate the parent's page tables (even with copy-on-write). For a 64 GB web-server process that wants to launch a 10 MB `ls`, this is wasted work — `exec` will immediately throw the page tables away. `posix_spawn` skips the duplication by going directly from "set up a new process" to "apply these actions" to "load this program." It is useful in systems programming where fork costs matter.


Philosophically, it is a mild retreat: by serializing a fixed set of actions instead of letting user code run arbitrarily between fork and exec, it loses some flexibility. You cannot, for example, run a custom computation that decides *based on the current state of the world* which file to redirect into. In practice, the supported action types (open, dup2, close, chdir, setuid, etc.) cover the vast majority of uses, and where they don't, fork/exec is still available.


Most of the Unix world still uses fork/exec. `posix_spawn` is a specialized tool, not a replacement — a honest acknowledgment that fork's cost is sometimes too high, paired with a carefully-designed alternative for the common cases.


**Q2.** The chapter argues the Unix design is elegant because the kernel stays simple while user code composes configurations. What principle of system design is this an example of, and where else in the book might you expect to see the same principle?


**Discussion:** The principle is often called **mechanism and policy separation**: the kernel provides minimal, general mechanisms (create-by-copy, replace-program), and user code composes them into policies (redirect, pipe, privilege drop). The kernel does not encode particular policies; it provides the primitives from which any policy can be built.


You will see this repeatedly:


- **Scheduling** (Chapters 5–7): the kernel provides context switching (mechanism); the scheduler chooses whom to run next (policy). Different kernels can plug in different scheduler policies without changing the switching mechanism.
- **Paging** (Chapters 11–15): the kernel provides the hardware-assisted translation mechanism; the page replacement algorithm is a separable policy layered on top.
- **File system** (Chapters 22–25): the kernel provides block I/O mechanisms; different file systems (ext4, XFS, btrfs, ZFS) implement different allocation policies on top.


The pattern recurs because it lets OS implementations evolve. If the policy is separable from the mechanism, a new policy can be introduced without a new mechanism, and vice versa. fork/exec is perhaps the most visible *user-facing* instance of this design principle, but the book is full of other instances. Keep an eye out.


## Chapter Summary


This chapter introduced the Unix **process API** — three system calls that, together, express every way a program can be started in the system. `fork()` duplicates the calling process, giving both parent and child a chance to run. `exec()` replaces the calling process's program with a new one loaded from disk. `wait()` collects a child's exit status and lets the kernel reclaim its PCB.


The power of the design comes from the gap between `fork` and `exec`: user code running in the child, after it is created but before its program is replaced, can perform arbitrary configuration that will be inherited by the new program. This is how shells implement redirection, pipes, privilege drops, cgroup placement, and every other "start program X in configuration Y" pattern — all without the kernel needing to know about any of them. The shell itself is a fork-exec-wait loop; every command you run passes through it.


We began **Threading Plan A** in Chapter 2 with one process; this chapter gave us the API to create more. But we have not yet seen how the kernel shares a CPU among these newly forked children — when one process calls `fork`, both processes exist, but only one CPU runs both of them. That is the subject of Chapter 4: **limited direct execution** and **context switching** — the mechanisms by which the kernel keeps control of a CPU it has briefly lent to user code. Chapter 4 will also finally explain, at the instruction level, what a system call like `fork` actually *does* when it enters the kernel, closing the abstraction gap we left open here.

© Socratopia — socratopia.app← PreviousProcesses — The Abstraction of a Running ProgramNext →Limited Direct Execution and Context Switching•*A shell is literally a fork/exec/wait loop — every command you type passes through it. Chapter 4 will unpack what actually happens at the instruction level when fork traps into the kernel. Want to trace it together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Limited Direct Execution and Context Switching


At the end of Chapter 3 we had two processes, both created by `fork`, both wanting to run. We left open the mechanical question: *how does one CPU run two processes?*


The naïve answer — "just let one run and then let the other run" — hides two hard subproblems.


First, the user program runs at full CPU speed in its own address space. How does the kernel ever *regain control* once the user program has the CPU? If the user program decides not to yield, there is no software mechanism for the kernel to interrupt it — the kernel is not running.


Second, even supposing the kernel does regain control, how does it *switch* from running user program A's code and register state to running user program B's code and register state, and back again, without either program observing the switch? The kernel must save every single register value of A, restore every single register value of B, change which memory is visible, change which code is executing — all atomically, and correctly.


This chapter solves both subproblems. The CPU's hardware helps with the first through **traps** and **interrupts**; the kernel's design solves the second through the **context switch** sequence. Together these mechanisms make up what is called **limited direct execution**: user code runs directly on the hardware (at full speed, no interpreter), but under controlled limits that the kernel imposes and the hardware enforces.


## 4.1 Direct Execution, Unlimited


Imagine the simplest possible strategy for running a user program: the kernel loads the program into memory, jumps to its entry point, and lets the CPU execute.


This is fast — the user program runs at bare-metal speed — but it has two fatal problems.


**Problem 1: The user program can do anything.** If the program decides to write to the disk controller's memory-mapped registers, it writes. If it decides to modify the page tables and remap another process's memory into its own address space, it does. If it decides to turn off the timer interrupt so no one can preempt it, it does. Every protection we want to provide collapses if user code has unrestricted privileges.


**Problem 2: The kernel never runs again.** Once the CPU is executing the user program, *nothing* brings it back. The kernel's code is not running. No one is checking that the user program has had its time slice. No one is dispatching the next process. The user program holds the CPU forever (or until it exits, if it ever does).


Chapter 1's user/kernel mode bit solves Problem 1. Executing in user mode, the CPU refuses to run privileged instructions. The user program is limited: it can do arithmetic, it can load and store from its own memory, it can branch. It cannot write to page tables, cannot touch devices, cannot modify protection state.


Problem 2 is the subject of the rest of this chapter. We need a mechanism that transfers control back to the kernel at two kinds of moments:


- **Synchronous moments**: when the user program wants kernel services — a system call, like `fork()` or `read()`. The user program initiates the transfer.
- **Asynchronous moments**: when the kernel needs to wake up whether the user program wants it or not — the timer expired, an I/O device completed, a hardware error fired. The hardware initiates the transfer.


The unified mechanism is the **trap**.


## 4.2 Traps and Trap Tables


A **trap** is a hardware-supported jump from user mode into kernel mode. The hardware, when triggered, performs atomically:


1. Saves the current user-mode PC and some flags.
2. Switches the mode bit to kernel.
3. Switches the stack pointer to a kernel stack.
4. Jumps to a fixed address in the kernel — specifically, the address stored in the **trap table** for this kind of trap.


The trap table is a data structure the kernel sets up at boot time. It contains, for each possible trap cause (system call, timer interrupt, page fault, divide-by-zero, etc.), the address of the kernel handler that should run. On x86, the trap table is called the Interrupt Descriptor Table (IDT) and has 256 entries; on ARM, it is called the Exception Vector Table.


When the kernel boots, it fills in the IDT with pointers to its handlers and then tells the CPU, via a privileged instruction (`lidt` on x86), where the IDT lives in memory. From that point on, any trap automatically directs the CPU into the correct handler at the correct entry point — the user program has no say in where it lands.


### Why this is secure


The user program cannot arbitrarily jump into kernel code. If it tries to branch to the address of the kernel's handler for `read()`, the CPU refuses — that address is in memory marked "kernel only," and user-mode code cannot execute it. The only path into kernel code is through a trap, and every trap lands the CPU at the address the IDT specifies. The kernel, not the user, controls the IDT.


This is how the privilege boundary is enforced at the instruction level. The mode bit prevents the user program from doing anything privileged; the IDT funnels every mode-changing event into code the kernel chose.


## 4.3 A System Call, Step by Step


Let us trace what happens when a user program calls `read(fd, buf, n)`.


1. **User program prepares arguments.** The C library wraps `read()` in a small assembly stub. It places the system call number (a small integer identifying `read`; on Linux x86-64, 0) in a designated register (`%rax`) and the arguments in others (`%rdi`, `%rsi`, `%rdx`).


2. **User program executes the `syscall` instruction.** This is a special instruction that initiates a trap. The hardware:


- **L1 and L2 caches** were warm with A's data. B has different data. Cache misses on B's first accesses are 100+ cycles each. Over the next several microseconds, B slowly refills the cache with its own data. Measurable cost: tens of microseconds of reduced throughput.
- **TLB** (translation lookaside buffer — the cache for page table lookups, Chapter 12) was full of A's translations. If the TLB does not tag entries by address space ID, the whole thing is flushed on context switch, and B faces hundreds of nanoseconds of TLB-miss cost. Modern TLBs support ASIDs (Address Space IDs), reducing this cost, but not eliminating it.
- **Branch predictors** learned A's branches. B has different branches. Mispredictions cost for a while.


The rule of thumb on modern x86 servers: **a context switch costs about 1–10 microseconds, depending on workload.** If a process runs for only 10 microseconds before being switched out, the overhead is 10–50% — crippling. If a process runs for 10 milliseconds, the overhead is 0.01–0.1% — negligible. This is why scheduling decides *how long* to let each process run (Chapters 5–7); a well-chosen time slice amortizes context-switch cost over enough useful work to make it invisible.


A single machine doing 10,000 context switches per second (a typical value for a loaded desktop) spends 10–100 milliseconds per second on context-switch overhead — 1–10% of CPU. Not terrible; not free. High-performance servers sometimes *pin* threads to CPUs and use lock-free data structures to reduce context switches — because even at the low percentage, 1% on a server matters.


## 4.7 Bringing It All Together


Let us look at the big picture of Plan A. Chapter 2 gave us the process abstraction. Chapter 3 gave us the API to create more than one. This chapter gave us:


- The **user/kernel mode bit**, enforced by hardware, which keeps user programs from doing privileged things.
- The **trap**, the only path from user mode to kernel mode, directed through the OS-controlled IDT.
- The **syscall** mechanism, by which user programs request kernel services.
- The **timer interrupt**, by which the kernel regains control even without cooperation.
- The **context switch**, by which the kernel moves the CPU from one process's state to another's.


These mechanisms together are *limited direct execution*. "Direct" because user code runs at full CPU speed, on the real hardware, with no virtual machine or interpreter in between. "Limited" because at every moment, the kernel is either in control or can take control, and no user program can permanently hijack the machine.


From here, we move to the policy question: given that the kernel *can* preempt any process and switch to another, *which* process should run next? Chapter 5 begins the scheduling story.


## 4.8 Exercises


### Concept Check


**Q1.** Why is "direct execution without limits" fatal as a scheme for running user programs?


Hint
Section 4.1 lists two distinct problems.


**Answer:** Two problems. (1) **Security/isolation:** without limits, user programs can execute any instruction and touch any memory or device, so a single buggy or malicious program can destroy the system. (2) **No return to kernel:** once user code starts, nothing brings the kernel back; a program that never voluntarily yields holds the CPU forever. The mode bit + traps solve problem 1; the timer interrupt solves problem 2.


**Q2.** What is a trap table? What stops user programs from installing their own?


**Answer:** The trap table maps each trap cause (syscall, timer interrupt, page fault, etc.) to the address of its kernel handler. User programs cannot install their own because the CPU instruction to install the trap table's base address (`lidt` on x86, for example) is privileged — it traps and fails if executed in user mode. Only kernel code, running in kernel mode, can set up the table. This ensures every trap reaches kernel code the kernel chose.


**Q3.** During a system call, when does the mode bit switch from user to kernel, and when does it switch back? Why does the user program have no ability to alter the mode bit directly?


**Answer:** It switches from user to kernel **automatically, as part of the hardware action of the `syscall` (or trap) instruction**. It switches back as part of `sysret` (or `iret`). Both transitions are done by hardware, not software, so user code cannot influence the timing or target. There is no instruction exposed to user mode that sets the mode bit — it is implicitly set by traps (and only traps route through addresses the kernel controls), so user programs cannot acquire kernel privileges without going through the kernel's chosen entry points.


**Q4.** Preemptive multitasking depends on a specific hardware feature. Name it and explain its role.


**Answer:** The **timer interrupt**. A programmable timer chip, configured by the kernel at boot, raises an interrupt signal at a chosen frequency (typically 100–1000 Hz). Each interrupt pulls the CPU out of whatever user program it was running and transfers control to the kernel's timer handler. Without the timer interrupt, the kernel can only regain control when the user program voluntarily traps (via syscall or fault), so a user program in an infinite loop with no syscalls holds the CPU forever — the cooperative-multitasking failure mode.


**Q5.** Describe the two kernel stacks (or the one kernel stack) involved in a context switch, and why separate kernel stacks matter.


**Answer:** Each process has its own kernel stack. When process A is running in kernel mode (e.g., inside a syscall), it uses A's kernel stack. When the kernel context-switches to process B, `switch_to` saves the current stack pointer into A's PCB and loads B's stack pointer from B's PCB — so the kernel now runs on B's kernel stack. Separate kernel stacks matter because (a) each process can be suspended in kernel code (blocked on a lock, for example), and its kernel-side state must be preserved independently; (b) multiple processes can be in the kernel concurrently on multiprocessors, and each must have its own stack to avoid clobbering another's state.


**Q6.** Why are both direct costs (register saves, cache misses) and indirect costs (TLB flushes, branch predictor state) relevant when measuring context-switch overhead?


**Answer:** Direct costs are the fixed cycles spent saving and restoring register state; they are predictable and small (a few hundred cycles on x86). Indirect costs come from the incoming process finding the caches and prediction structures full of the *outgoing* process's data and therefore taking extra cycles on its first accesses. These are variable, workload-dependent, and typically dominate total switch overhead (microseconds rather than hundreds of nanoseconds). Ignoring the indirect cost leads to overly-optimistic estimates that do not match observed performance.


### Application Problems


**Q1.** A 2 GHz CPU is configured to fire a timer interrupt at 1000 Hz. Each interrupt handler runs for 2000 cycles on average. What percentage of CPU time is consumed by the interrupt mechanism itself, independent of scheduling decisions?


Hint
Cycles per second of interrupt handling, divided by cycles per second of the CPU.


**Answer:** The CPU runs $2 \times 10^9$
This is why timer-driven preemption is so widely adopted: it imposes trivial overhead while providing complete immunity from runaway processes. The scheduler's decisions are what determine overall efficiency, not the timer mechanism.


**Q2.** The context-switch routine given in Section 4.5 only saves callee-saved registers. Why is this safe? What *else* is saved, and by whom?


**Answer:** The context-switch routine runs inside the kernel, called from the scheduler, which itself was called from (say) the timer interrupt handler. When the timer interrupt first trapped, the kernel's interrupt entry stub saved *all* general-purpose registers of the user process onto the process's kernel stack. So user-visible register state is fully preserved before `switch_to` is called.


`switch_to` then only needs to save *itself* — its own callee-saved registers, so that when it eventually returns, the rest of the kernel function that called it can continue correctly. Caller-saved registers are not saved here because the C caller of `switch_to` has already saved any it needed.


When the outgoing process later returns to user mode, its saved user registers come off its kernel stack (where they were placed at the original trap), not off `switch_to`'s state. So the layered save/restore is: hardware + entry stub save user registers; `switch_to` saves kernel callee-saved registers; return path reverses both.


**Q3.** A server process spends 50% of its time in user code and 50% in kernel code (handling syscalls). The average context switch costs 5 microseconds. The server is context-switched 20,000 times per second. How much CPU is consumed by context switching alone? How much useful time does that leave?


**Answer:** 20,000 context switches × 5 μs = 100,000 μs = 100 ms of context-switching per second of wall clock. This is 10% of CPU. The server has 900 ms of CPU per second left for its own work (user + kernel). This is high but not catastrophic. If the switch rate doubles (e.g., due to more active clients), so does the overhead — at 40,000 switches per second, 20% of CPU is gone to context switching.


This exercise motivates scheduler design choices: longer time slices reduce switch count but hurt responsiveness; shorter slices improve responsiveness but raise overhead. Chapter 5 will tune this tradeoff.


**Q4.** The syscall path in Section 4.3 described six or seven steps. On modern x86-64 Linux, a `getpid()` call — which returns a small cached integer — takes about 70 nanoseconds. On a 3 GHz CPU, that is about 210 cycles. Roughly how does this cost compare to an ordinary function call? What does that imply about when syscalls are worth optimizing away?


**Answer:** An ordinary function call takes about 1–3 cycles (if everything is in cache). A syscall is thus **70–200× more expensive** than a function call. If an application makes syscalls in a hot loop — for example, a network server calling `recvmsg` once per packet — the syscall overhead becomes a significant fraction of its CPU cost. At 10 Gbps with small packets (say, 64 bytes each), the server handles ~15 million packets per second; 70 ns per syscall means 1.05 seconds of syscall time per second of wall clock — the CPU is saturated with syscalls alone, before any useful work.


This is precisely why high-performance network software (DPDK, XDP, io_uring) uses kernel-bypass or batching: to reduce syscalls per packet from O(1) to O(1/batch). In contrast, for a workload that makes 100 syscalls per second, the overhead is 7 μs per second — entirely invisible. The optimization target scales with syscall rate, not syscall existence.


**Q5.** Trace the concrete register flow for `syscall` on x86-64, listing what the hardware saves into which registers and where kernel code picks up. You do not need to memorize the register names — just track which logical piece of state ends up where.


**Answer:**


- **Before `syscall`:** user process has set `%rax` = syscall number, `%rdi`/`%rsi`/`%rdx`/etc. = arguments.
- **Hardware on `syscall`:**

Saves user **PC** (the instruction after syscall) into `%rcx`.
- Saves user **RFLAGS** into `%r11`.
- Loads new PC from **IA32_LSTAR** (the model-specific register the kernel wrote at boot).
- Sets mode bit to kernel.
- Does *not* switch stacks automatically; the kernel entry stub does that using the `swapgs` instruction to find the kernel stack pointer.


**Kernel entry stub:**
- Uses `swapgs` to bring in kernel GS segment.
- Switches to the kernel stack.
- Pushes every general-purpose register the handler might clobber (including `%rcx` and `%r11`, so they can be restored on return).
- Calls the C-level dispatcher with the syscall number in `%rax`.


**Dispatcher:** indexes syscall table, calls handler, returns result in `%rax`.
**Kernel exit stub:** pops all saved registers, uses `swapgs` to restore user GS, executes `sysret`.
**Hardware on `sysret`:**
- Loads user PC from `%rcx`.
- Loads user RFLAGS from `%r11`.
- Sets mode bit to user.


**After `sysret`:** user program resumes at the instruction after `syscall`, with `%rax` containing the syscall's return value.

The key insight is that the hardware and software split responsibilities: hardware handles the mode/PC switch atomically (so the boundary cannot be breached mid-transition), and software handles the register save/restore (so the rest of the kernel can use ordinary C calling conventions).


### Think Deeper


**Q1.** Some systems (notably the Linux `sysenter`/`sysexit` path and the older `int 0x80` path) have *not* matched the modern `syscall`/`sysret` path in performance. What design principle explains why adding a hardware-specialized syscall instruction sped things up so much, and what does it tell us about the general cost of abstraction boundaries?


**Discussion:** The old `int 0x80` mechanism treated a syscall like any other interrupt — going through the full IDT lookup, pushing more state than strictly necessary, doing extra checks. `syscall` is a *narrower* instruction specialized for the common case: it assumes a single known target address (from a dedicated MSR), saves only the two registers the kernel actually needs to preserve, and does not go through the IDT at all. The cost savings come from the CPU being told up front what case it is handling, letting it use dedicated hardware paths instead of generic ones.


The general lesson: abstraction boundaries are expensive partly because the hardware cannot specialize across them. When the hardware knows "this is always a syscall, to a known address, with a fixed register save pattern," it can drop a lot of generality. The same principle appears elsewhere — custom DMA paths for networking, specialized cache hierarchies for matrix-heavy workloads, vector instructions instead of generic ALU operations. Every time an architectural primitive becomes common enough, making it faster is a form of reducing abstraction cost.


The counter-argument is that specialization locks the architecture into today's usage patterns. If tomorrow's OS wants syscalls to carry more context, or have two kernel entry points, the specialized instruction resists change. Part of the tension in CPU design is deciding which abstractions to accelerate (and thereby freeze) and which to leave general.


**Q2.** On machines with many CPU cores (say, 64), context switches are no longer the main concern — each core can run its own process. But context switches *between different types of work* on the same core still matter. Give one example of a workload where reducing context switches between user code and kernel code, even on a many-core machine, would be worth substantial engineering effort. Why?


**Discussion:** High-performance networking at line rate. A 100 Gbps NIC, with 64-byte packets, delivers 200 million packets per second. If each packet requires a syscall (recv, send), and a syscall costs 100 ns, the CPU spends 20 seconds of syscall time per second of wall clock — impossible. Even with perfect parallelism across 64 cores, each core would spend 300 ms per second on syscalls for 1/64 of the traffic — still about 30% of CPU per core, and only for entering the kernel.


Solutions include io_uring (shared-memory rings between user and kernel, so a batch of I/Os uses one or zero syscalls), DPDK (move the entire network stack into user space, bypassing the kernel entirely), and XDP (run packet-filter programs in the kernel eBPF VM to handle most packets without ever entering general kernel code). All three address the same concern: the user/kernel boundary crossing is too expensive to pay per packet at modern line rates.


More cores does not help here because the bottleneck is the boundary-crossing rate per packet, not the total compute. Add cores and you just pay the boundary-crossing tax in parallel. Reducing crossings per packet is the only fix.


## Chapter Summary


This chapter completed the Plan A arc from "one process" (Chapter 2) through "an API to create more" (Chapter 3) to "a mechanism that shares one CPU among them." The ingredients are **limited direct execution**: user code runs at full speed on the real CPU (direct), but the kernel retains control through the user/kernel mode bit, traps, and the timer interrupt (limited).


Traps are the universal entry into the kernel. Synchronous traps (system calls, faults) are initiated by the user program. Asynchronous traps (interrupts, most importantly the timer) are initiated by hardware. Both land the CPU at an address the kernel chose when it filled in the interrupt descriptor table. The mode bit cannot be set by user code; the IDT cannot be rewritten by user code. These are the two hardware-enforced guarantees that make everything else in this book possible.


The **context switch** is the kernel's routine for moving the CPU from one process to another — save every register of the outgoing process, restore every register of the incoming process, change the address space. Most of the cost is indirect: cache misses, TLB flushes, branch predictor state. Typical cost on modern hardware: 1–10 microseconds.


From this chapter's foundation, Chapter 5 begins the **scheduling** story: *which* process should the kernel pick, and for *how long* should it run? The mechanism (context switch) is now in place; the policy question is open, and it will occupy Chapters 5–8.

© Socratopia — socratopia.app← PreviousThe Process API — fork, exec, and waitNext →Scheduling I — FIFO, SJF, and Round Robin•*A context switch typically costs one to ten microseconds, most of it indirect cache and TLB damage. The mechanism is now in place; Chapter 5 opens the policy question — given ten ready processes, which one runs first?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 5: Scheduling I — FIFO, SJF, and Round Robin


At the end of Chapter 4, the kernel has everything it needs to *run one process, then another*. The context switch is in place. The timer interrupt gives the kernel the power to preempt whenever it likes. What the kernel has *not yet answered* is the question every scheduler must answer: out of the many ready processes, **which one runs next, and for how long?**


This is a policy question, not a mechanism question. The mechanism is settled. But the policy has deep consequences: it determines whether interactive programs feel snappy, whether batch workloads finish quickly, whether the machine spends its time doing real work or just bouncing between processes that never get enough CPU to accomplish anything.


To think about scheduling policy, we need a vocabulary for judging candidate policies. This chapter introduces the vocabulary, then three foundational policies — FIFO, SJF/SRTF, and Round Robin — each illustrating a fundamental tradeoff. Chapter 6 refines with MLFQ; Chapter 7 with CFS. But the baselines come first.


Threading Plan A expands here. Chapter 2 had one process that owned everything; Chapter 4 had two; now, imagine **ten**. Ten processes are in the ready queue. The scheduler must pick. How it picks determines the user experience.


## 5.1 Metrics: Turnaround Time and Response Time


Before evaluating a scheduler, we have to agree on what "good" means. Two metrics matter.


**Turnaround time** is the time from when a job arrives in the system to when it completes. $T_{\text{turnaround}} = T_{\text{completion}} - T_{\text{arrival}}$
We usually care about **average** turnaround time across many jobs: the mean turnaround is a single number summarizing how fast a scheduler completes its workload.


**Response time** is the time from when a job arrives until it first runs. $T_{\text{response}} = T_{\text{first-run}} - T_{\text{arrival}}$
These two metrics are in tension. Optimizing one often hurts the other. A scheduler that minimizes turnaround by running jobs to completion one at a time gives terrible response time. A scheduler that switches often to keep response time low pays context-switch overhead that raises turnaround. The art of scheduling is navigating this tension.


### Common Misconception


> *A single metric — say, "throughput" — captures scheduler quality.*


No. A scheduler optimized for throughput (maximizing completed work per second) might starve small interactive jobs so that the big batch job runs without preemption. The user with the editor sees lag. A scheduler optimized for response time might switch so often that throughput collapses. Good schedulers balance multiple metrics, and which balance is "correct" depends on the workload. Interactive desktops value response time; batch clusters value turnaround; mixed workloads want both. Keep multiple metrics in mind throughout this chapter and the next.


## 5.2 Workload Assumptions


To analyze scheduling algorithms, we will imagine the simplest possible workload, then loosen assumptions one by one. Our initial model:


- Each job runs for the same amount of time: **run length = T**.
- All jobs arrive at the same time (time 0).
- Once started, each job runs to completion without I/O (no blocking).
- The run length of each job is **known in advance**.
- There is one CPU.


With these assumptions, scheduling looks trivial. We will see it is not. Then we will remove the assumptions, starting with run-length equality, and each relaxation will force a scheduler revision.


## 5.3 FIFO: First-In, First-Out


The simplest conceivable policy: run jobs in the order they arrived. Also called First-Come, First-Served (FCFS).


**Example.** Three jobs, A, B, C, all arrive at time 0, each takes 10 seconds. FIFO runs A first, then B, then C.


| Job | Start | Finish | Turnaround |
|---|---|---|---|
| A | 0 | 10 | 10 |
| B | 10 | 20 | 20 |
| C | 20 | 30 | 30 |


Average turnaround: $(10 + 20 + 30) / 3 = 20$
With equal-length jobs, FIFO is fine. Now loosen: suppose A takes 100 seconds while B and C still take 10.


| Job | Start | Finish | Turnaround |
|---|---|---|---|
| A | 0 | 100 | 100 |
| B | 100 | 110 | 110 |
| C | 110 | 120 | 120 |


Average turnaround: $(100 + 110 + 120) / 3 = 110$
This is terrible. A short job (B) arrived at the same time as everyone else but has to wait 100 seconds behind the long one. This is the **convoy effect**: short jobs stuck behind long jobs, their turnaround dominated by the long job's runtime.


The convoy effect is FIFO's fatal flaw. In any realistic workload with mixed job lengths, FIFO produces huge average turnaround, because short jobs (which should finish quickly) are held up by long jobs.


## 5.4 SJF: Shortest Job First


If we know each job's run length in advance, we can fix the convoy effect: run the shortest job first.


**Same example:** A (100 sec), B (10 sec), C (10 sec), all at time 0.


SJF order: B, C, A.


| Job | Start | Finish | Turnaround |
|---|---|---|---|
| B | 0 | 10 | 10 |
| C | 10 | 20 | 20 |
| A | 20 | 120 | 120 |


Average turnaround: $(10 + 20 + 120) / 3 = 50$
Much better — less than half of FIFO. SJF is in fact **optimal** for average turnaround when all jobs arrive at the same time and their run lengths are known. (A quick argument: any reordering that swaps a shorter job with a later longer one makes the sum of completion times bigger.)


But SJF has two serious practical problems.


**Problem 1: What if jobs arrive at different times?** Suppose A (100 sec) arrives at time 0, then B and C (10 sec each) arrive at time 10. By that time, A has been running for 10 seconds; SJF as stated would wait for A to finish (at time 100) before running B. But once B and C arrive and are shorter than the remaining work on A (90 sec remaining), it would be better to preempt A and run them. That leads to **SRTF**.


**Problem 2: How do we know run lengths in advance?** In general, we do not. The scheduler can *estimate* based on past behavior (a shell that ran for 100 ms last time probably runs for 100 ms this time), but it cannot know exactly. Real schedulers use SJF-like behavior where it can be estimated; we will see MLFQ (Chapter 6) do exactly this.


## 5.5 SRTF: Shortest Remaining Time First


Preemptive version of SJF. Whenever a new job arrives, the scheduler checks: does the new job's total run length beat the remaining time of the currently running job? If so, preempt and switch.


**Example.** A (100 sec) arrives at 0. B (10 sec) arrives at 10. C (10 sec) arrives at 10.


At time 0, A starts.
At time 10, A has 90 sec remaining. B and C have 10 sec each. SRTF preempts A, runs B.
At time 20, B finishes. SRTF runs C.
At time 30, C finishes. SRTF resumes A.
At time 120, A finishes.


| Job | Arrival | Start (first) | Finish | Turnaround |
|---|---|---|---|---|
| A | 0 | 0 (preempted at 10, resumed at 30) | 120 | 120 |
| B | 10 | 10 | 20 | 10 |
| C | 10 | 20 | 30 | 20 |


Average turnaround: $(120 + 10 + 20) / 3 = 50$
SRTF gives short-arriving jobs priority and is optimal for average turnaround under run-length knowledge, at the cost of needing preemption support (which, from Chapter 4, we have) and run-length foreknowledge (which, in general, we do not).


**Response time for SRTF?** B arrived at 10 and first ran at 10 — response time 0. C arrived at 10 but first ran at 20 — response time 10. A arrived at 0 and first ran at 0 — response time 0. Not bad *for these jobs*, but consider what happens in a workload of many interactive jobs, each of unknown length. SRTF can't recognize which is interactive; any long-running job gets delayed if shorter jobs arrive. Sometimes this is what you want; sometimes it is starvation.


## 5.6 Round Robin


The response-time problem with FIFO and SJF/SRTF is clear: when a job arrives, it may have to wait for a long job to complete (or at least, for a long job's large remaining time to be surpassed by something shorter). For interactive workloads, what we want is for *every* job to run a little, often.


**Round Robin** (RR) takes this literally. Define a **time slice** (also called a quantum), say 10 milliseconds. Every time a process has run for a time slice, the scheduler preempts it and moves it to the back of the ready queue. The scheduler then picks the next process from the front of the queue. Every process gets its turn every N × slice, where N is the number of ready processes.


**Example.** Three jobs, A, B, C, all CPU-bound, all 1 second long. Time slice 100 ms.


At time 0, A runs for 100 ms.
At time 100 ms, A is preempted; B runs for 100 ms.
At time 200 ms, B is preempted; C runs for 100 ms.
At time 300 ms, C is preempted; A resumes.
... and so on, interleaving in chunks of 100 ms each.


Let us trace this explicitly. Each round consists of three 100 ms slices (A, B, C). After each full round, every job has accumulated one more 100 ms slice. Every job needs 1000 ms total, so every job needs ten slices, and the scheduler runs ten full rounds.


| Round | A runs | B runs | C runs | A remaining (after) | B remaining | C remaining |
|---|---|---|---|---|---|---|
| 1 | 0–100 | 100–200 | 200–300 | 900 | 900 | 900 |
| 2 | 300–400 | 400–500 | 500–600 | 800 | 800 | 800 |
| ... | ... | ... | ... | ... | ... | ... |
| 10 | 2700–2800 | 2800–2900 | 2900–3000 | 0 | 0 | 0 |


So A finishes at 2800, B at 2900, C at 3000.


Turnarounds: A = 2800, B = 2900, C = 3000. Average: $(2800 + 2900 + 3000)/3 = 2900$
Compare FIFO on the same workload: A runs 0–1000, B runs 1000–2000, C runs 2000–3000. Turnarounds 1000, 2000, 3000, average 2000 ms. Round Robin is *worse* for average turnaround than FIFO on equal-length jobs.


Why? Round Robin does a bad job at turnaround because it does not let jobs finish quickly — it stretches every job out by running the others in between. But it does a great job at **response time**: every job's first slice runs within one round (300 ms of arrival), regardless of how many other jobs are ready. Compare FIFO, where the third job waits 2000 ms before running at all.


### Tradeoff: slice length


Short slice → low response time (every job runs sooner) but high overhead (more context switches per second). Long slice → low overhead but high response time.


Quick math. Context switch cost (from Chapter 4): ~5 μs. If slice = 1 ms, there are 1000 switches per second, costing 5 ms of overhead per second — 0.5% overhead. If slice = 10 ms, 100 switches per second, 0.5 ms overhead per second — 0.05% overhead. Both are fine. But if slice = 100 μs, 10,000 switches per second, 50 ms overhead per second — 5% overhead, noticeable.


Desktop systems typically use slices in the 1–20 ms range. Server systems doing mostly throughput work can use longer slices (50–100 ms) with no user impact. Real-time systems sometimes use much shorter slices to guarantee bounded latency. The choice is tuned to the workload.


## 5.7 Incorporating I/O


So far we assumed jobs run to completion without blocking. Real jobs do I/O: they issue a disk read and wait, they send a network packet and wait, they read from the terminal and wait. What should the scheduler do?


Simple answer: when a job blocks on I/O, remove it from the ready queue. When the I/O completes, put it back on the ready queue. In between, the scheduler sees only the ready jobs.


This has a profound consequence: a CPU-bound job that never blocks gets full slices; an I/O-bound job that blocks after every 10 ms of CPU gets only 10 ms slices (less than the full time slice). If both are in the system, the I/O-bound job effectively yields some of its fair share of the CPU — because it is not using it. The CPU-bound job does *not* get a bigger slice; it just runs while the I/O-bound job is blocked.


This is the scheduler-level story behind why interactive programs feel responsive on a loaded system. Interactive programs block often (waiting for keystrokes, network responses), so even when many CPU-bound jobs compete, the interactive jobs are usually at the front of the ready queue when they become ready. The scheduler does not even need to know they are "interactive" — the CPU usage pattern does the sorting.


Chapter 6's MLFQ will exploit this pattern deliberately, promoting I/O-bound processes to higher priority because they behave like jobs the scheduler would want to prioritize.


## 5.8 A Policy-Level Summary


We have four schedulers, each a position on the response-time vs turnaround-time axis.


| Scheduler | Idea | Turnaround | Response | Needs knowledge? |
|---|---|---|---|---|
| FIFO | Run in arrival order | Bad (convoy) | Terrible (long jobs block short) | No |
| SJF | Run shortest first | Optimal (no arrivals) | Good | Yes |
| SRTF | Preemptive SJF | Optimal | Good | Yes |
| RR | Every job gets a small slice | Bad (longer than FIFO) | Excellent | No |


The ideal scheduler would know job lengths, so it could prioritize short jobs, *and* would preempt to give interactive jobs good response, *and* would avoid the context-switch overhead of tiny slices. This ideal is approximated by MLFQ in Chapter 6 — using observed behavior as a proxy for prior knowledge — and by CFS in Chapter 7 using a different approach entirely (proportional share).


The other lesson, subtler, is that **there is no perfect scheduler**. The workload decides what "perfect" means. Batch workloads want turnaround; interactive workloads want response; mixed workloads want balance. The history of scheduling is the history of policies that balance better or worse on specific workload distributions.


## 5.9 Exercises


### Concept Check


**Q1.** Define turnaround time and response time. Give one example workload where each is the more important metric.


Hint
Interactive vs batch.


**Answer:** **Turnaround time** is the time from a job's arrival to its completion. **Response time** is the time from arrival until it first runs. Turnaround matters for batch jobs (compile farms, nightly report generation) where users care only about completion. Response matters for interactive jobs (text editors, GUIs) where users perceive any delay before *some* activity as lag. A compile cluster optimizing for average turnaround is doing its job; a desktop optimizing for average turnaround without regard to response would make every user's editor feel sluggish.


**Q2.** What is the convoy effect? Which scheduling policies exhibit it, and which policies avoid it?


**Answer:** The **convoy effect** happens when short jobs arrive behind long jobs and must wait for the long job to complete before they get to run. **FIFO** suffers from it; any scheduling order that uses strict arrival order does. **SJF** avoids it by running short jobs first; **SRTF** avoids it by preempting in favor of shorter jobs; **Round Robin** avoids it by rotating every job forward on a fixed cadence, so no job waits longer than `(N-1) × slice` for its next turn.


**Q3.** Why is SJF impractical without oracle knowledge of job run lengths? What do real schedulers substitute for oracle knowledge?


**Answer:** SJF as stated assumes the scheduler knows each job's total CPU time in advance. In general, the scheduler does not — the job is a running program whose behavior depends on inputs, branches, allocations. Real schedulers substitute *past behavior* for prior knowledge: they estimate a job's likely future based on how it has behaved so far. MLFQ (Chapter 6) does this by watching whether a job uses its whole time slice (suggesting it is CPU-bound and should be deprioritized) or blocks quickly (suggesting it is interactive and should stay at high priority). This is not perfect but is a good approximation.


**Q4.** In a Round Robin scheduler with time slice 10 ms and 100 ready processes, what is the *worst-case* response time for a newly arriving interactive process?


**Answer:** In the worst case, the new process arrives just after a full round has begun, meaning all 100 existing processes must run their 10 ms slice before the new one gets its turn. Worst-case response time is $100 \times 10$
**Q5.** With 1 GHz CPU and 5 μs context-switch cost, compute the overhead percentage for Round Robin with slice lengths of 100 μs, 1 ms, 10 ms, and 100 ms.


**Answer:** Overhead per switch = 5 μs. Switches per second = $\frac{10^6 \text{ μs/s}}{\text{slice}}$
- **100 μs slice:** 10,000 switches/s → 50 ms overhead/s → **5%**.
- **1 ms slice:** 1000 switches/s → 5 ms overhead/s → **0.5%**.
- **10 ms slice:** 100 switches/s → 0.5 ms overhead/s → **0.05%**.
- **100 ms slice:** 10 switches/s → 0.05 ms overhead/s → **0.005%**.


So slices much shorter than context-switch cost are wasteful; slices much longer dilute response time without benefiting overhead. The "sweet spot" of 1–20 ms balances both in practice, which is what real schedulers use.


### Application Problems


**Q1.** Four jobs arrive at time 0: A (8 sec), B (4 sec), C (2 sec), D (6 sec). Compute average turnaround time for FIFO (in arrival order A, B, C, D), SJF, and Round Robin with a 1-second slice. Which performs best, and by how much?


Hint
Make a table for each scheduler showing each job's completion time, then average.


**Answer:**


*FIFO (A, B, C, D):*


- A: 0-8, turnaround 8
- B: 8-12, turnaround 12
- C: 12-14, turnaround 14
- D: 14-20, turnaround 20


*SJF (C, B, D, A sorted by length):*


- C: 0-2, turnaround 2
- B: 2-6, turnaround 6
- D: 6-12, turnaround 12
- A: 12-20, turnaround 20


*Round Robin, 1-sec slice:*
Jobs arrive in order A, B, C, D at time 0 and enter the ready queue in that order. With a 1-second slice, the scheduler runs the head of the queue for 1 sec and then moves it to the tail (unless it has finished). Total work across all jobs is 8 + 4 + 2 + 6 = 20 slices.


Time slots (each 1 sec):


- t=0: A runs. A has 7 remaining. B, C, D queued.
- t=1: B runs. B has 3 remaining. C, D, A queued.
- t=2: C runs. C has 1 remaining. D, A, B queued.
- t=3: D runs. D has 5 remaining. A, B, C queued.
- t=4: A runs. A has 6 remaining. B, C, D queued.
- t=5: B runs. B has 2 remaining. C, D, A queued.
- t=6: C runs. C has 0 remaining — C done at time 7! Turnaround 7.
- t=7: D runs. D has 4 remaining. A, B queued.
- t=8: A runs. A has 5. B, D queued.
- t=9: B runs. B has 1. D, A queued.
- t=10: D runs. D has 3. A, B queued.
- t=11: A runs. A has 4. B, D queued.
- t=12: B runs. B has 0 — B done at time 13! Turnaround 13.
- t=13: D runs. D has 2. A queued.
- t=14: A runs. A has 3. D queued.
- t=15: D runs. D has 1. A queued.
- t=16: A runs. A has 2. D queued.
- t=17: D runs. D has 0 — D done at time 18! Turnaround 18.
- t=18: A runs. A has 1.
- t=19: A runs. A has 0 — A done at time 20! Turnaround 20.


RR turnarounds: A=20, B=13, C=7, D=18. Average: $(20 + 13 + 7 + 18)/4 = 58/4 = 14.5$
*Summary:* SJF wins at **10 sec** average, FIFO is **13.5**, RR is **14.5**. SJF is best for turnaround; RR is worst. But RR has the best response time — every job starts by time 3.


**Q2.** Redo the RR calculation in Q1 with a 2-second slice. Is turnaround better or worse? Why?


**Answer:** With a 2-second slice:


- t=0-2: A runs, A has 6 left.
- t=2-4: B runs, B has 2 left.
- t=4-6: C runs, C has 0 left. C done at 6. Turnaround 6.
- t=6-8: D runs, D has 4 left.
- t=8-10: A runs, A has 4 left.
- t=10-12: B runs, B has 0 left. B done at 12. Turnaround 12.
- t=12-14: D runs, D has 2 left.
- t=14-16: A runs, A has 2 left.
- t=16-18: D runs, D has 0 left. D done at 18. Turnaround 18.
- t=18-20: A runs, A done at 20. Turnaround 20.


Average: $(20 + 12 + 6 + 18)/4 = 56/4 = 14$
Slightly better than 1-sec slice (14.5) because larger slices let short jobs finish earlier before context-switching to others. Not as good as SJF (10) because RR does not preferentially schedule short jobs — it just rotates. Response time suffers with longer slices: worst-case response moves from 3 to 6.


**Q3.** A system runs two types of jobs: (i) CPU-bound jobs that each want 100 ms of pure CPU; (ii) interactive jobs that want 2 ms of CPU, then block for 50 ms on I/O, then want another 2 ms of CPU, and so on. With FIFO (non-preemptive), describe the experience of an interactive user when ten CPU-bound jobs and one interactive job are submitted simultaneously.


**Answer:** Under non-preemptive FIFO, the ten CPU-bound jobs run in arrival order, each for 100 ms. If the interactive job arrives behind them, it waits 1000 ms (= 10 × 100 ms) before first running. Its response time is a full second. Every time it blocks for I/O (50 ms), the scheduler runs the next CPU-bound job to completion — another 100 ms — during which the interactive job's I/O finishes but it still cannot run. The interactive job's effective responsiveness is measured in seconds rather than tens of milliseconds. The user experience is unusable.


Under Round Robin (10 ms slice), the interactive job gets a slice within 110 ms of arrival, and every time it unblocks, it is scheduled within roughly 110 ms. Not great, but much better. Under a smart scheduler that recognizes I/O-bound jobs as interactive and boosts their priority (MLFQ, Chapter 6), the interactive job gets its slice within a few milliseconds of unblocking — the user experience is close to dedicated machine. This exercise motivates every scheduler discussion in Chapters 6–7.


**Q4.** A cluster runs SRTF on a workload where jobs arrive with a heavy-tail distribution: 99% of jobs complete in under 1 second; 1% take more than 1 hour. Under SRTF, what happens to the 1% (the long jobs)?


**Answer:** They suffer **starvation**. Every time a long job is mid-execution, short jobs keep arriving. Since short jobs have shorter remaining time than the long job, SRTF preempts the long job to run each short arrival. As long as short jobs keep arriving — which, in a heavy-tail workload, they continually do — the long job never gets to run.


Formally, the long job's turnaround time is unbounded if the arrival rate of short jobs is high enough. This is why pure SRTF is rarely used in production. Real schedulers add **anti-starvation** provisions: MLFQ periodically boosts long jobs' priority (Chapter 6); CFS uses vruntime so long-running jobs still get proportional share (Chapter 7). Any scheduler that gives absolute preference to a class of jobs eventually needs a mechanism to prevent the other class from starving.


**Q5.** A Round Robin scheduler with time slice 10 ms serves 10 interactive processes. Each process wants 5 ms of CPU, then blocks for 100 ms on I/O, then wants 5 ms, and so on. What fraction of the CPU does the scheduler keep busy? What happens if 5 CPU-bound processes (each wanting full slices, never blocking) are added?


**Answer:** With only the 10 interactive processes: each uses 5 ms out of every 105 ms cycle. Aggregate CPU demand is $10 \times (5 / 105) = 50/105 \approx 47.6\%$
Add 5 CPU-bound processes. They are always ready. Whenever an interactive process is blocked, the scheduler runs a CPU-bound one. CPU utilization jumps to 100%. In a Round Robin scheduler with 10 ms slices:


- Interactive processes still run for 5 ms each when ready (they block voluntarily before the slice expires).
- CPU-bound processes get full 10 ms slices.
- When an interactive process unblocks, it joins the back of the ready queue. It may wait behind one or more CPU-bound slices before running — so response time degrades to about 50 ms (5 CPU-bound × 10 ms) in the worst case.


Chapter 6 will show how MLFQ *preserves* good response time for the interactive jobs even when CPU-bound jobs compete, by priority-boosting processes that block voluntarily.


### Think Deeper


**Q1.** SJF is optimal for average turnaround under the assumption that all jobs arrive at time 0 and run lengths are known. Argue informally why no scheduler can do better.


**Discussion:** Consider any schedule of the jobs, laid out on a timeline. Each job's turnaround time is its completion time (since arrivals are all at time 0). The sum of turnaround times equals the sum of completion times. To minimize this sum, we want jobs to complete as early as possible.


The earliest any single job can complete is at time equal to its length. The second job completes at time = first job's length + second job's length, etc. So if jobs are ordered with lengths $L_1, L_2, ..., L_n$
This is the scheduling version of a more general principle: when summing multiples $\sum a_i w_i$
**Q2.** Real-world schedulers must balance multiple metrics that are all in tension: turnaround, response, fairness, priority. Which other approach could one take, besides adjusting the weighting of these metrics?


**Discussion:** One approach is **multiple classes of scheduling**. Rather than one scheduler optimizing a blend of metrics, the OS maintains multiple scheduling classes, each with its own policy. Real-time processes go into a real-time class with priority-based, no-preemption-within-class semantics. Interactive processes go into a CFS-like class. Batch processes go into a low-priority class. The kernel picks a class to service based on priorities, and within each class, that class's policy applies.


Linux does exactly this: `SCHED_FIFO` and `SCHED_RR` for hard real-time, `SCHED_DEADLINE` for deadline-driven real-time, `SCHED_NORMAL` (CFS) for general workloads, `SCHED_IDLE` for lowest-priority background work. The tension is not between metrics but between *classes of work*, with different policies for different classes.


Another approach is **user-visible knobs**: let users (or admins) express preferences via priorities (Unix nice values), cgroup weights, or explicit deadlines. The scheduler does not guess what matters; it is told.


Both approaches acknowledge the chapter's main lesson: no single metric captures scheduling quality, and the optimal policy depends on what the workload is. Classes and knobs turn "scheduling policy" from a fixed algorithm into a configurable surface.


## Chapter Summary


Scheduling is a policy decision on top of the mechanism (context switching) we built in Chapter 4. We introduced two core metrics — turnaround time and response time — and three baseline policies: FIFO (simple but suffers the convoy effect), SJF and SRTF (optimal for turnaround but need run-length knowledge and can starve long jobs), and Round Robin (excellent for response time but mediocre for turnaround). No single policy dominates; each occupies a point on the response-time-vs-turnaround tradeoff.


We also introduced the reality of I/O: when processes block, they leave the ready queue and do not compete for CPU. This implicitly rewards I/O-bound processes with small effective slice sizes, which aligns with wanting interactive programs to feel snappy. But a naïve scheduler does not exploit this pattern deliberately.


Chapter 6 will show how the **Multi-Level Feedback Queue (MLFQ)** combines the best of the schedulers seen here: SRTF-like behavior for unknown job lengths by observing behavior, Round-Robin-like responsiveness via small slices, and anti-starvation via periodic priority boosting. It is the scheduler behind every classic Unix (Solaris, FreeBSD, older Linux), and understanding it is the bridge between this chapter's idealized policies and the pragmatic designs in production.

© Socratopia — socratopia.app← PreviousLimited Direct Execution and Context SwitchingNext →The Multi-Level Feedback Queue•*None of the four dominate — response time and turnaround time pull opposite ways. Chapter 6's MLFQ approximates SRTF without knowing run lengths, just by watching processes behave. Want to see how it pulls that off?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: The Multi-Level Feedback Queue


The scheduling policies of Chapter 5 split into two camps. On one side, SJF and SRTF optimize turnaround time but require foreknowledge of job lengths. On the other, FIFO and Round Robin work with no foreknowledge but produce bad turnaround (FIFO), bad response time (FIFO again), or mediocre turnaround (RR).


What we really want is an algorithm that *learns* how long each job is going to be and treats short and long jobs appropriately — without ever being told in advance. In particular, we want:


- Interactive programs (those that block on I/O frequently, running only briefly between blocks) to feel responsive: their infrequent CPU bursts should run promptly.
- Batch programs (those that compute for long stretches without blocking) to make steady progress without hogging the CPU at the expense of interactive programs.
- No process to starve indefinitely, even if higher-priority work keeps arriving.


The **Multi-Level Feedback Queue** (MLFQ) is the answer. It was first introduced in the Corbató compatible time-sharing system (CTSS) in 1962 and has appeared, in various forms, in the schedulers of Solaris, FreeBSD, Windows NT through 10, and Linux from the late 1990s through 2007. It learns job behavior by observation and uses that behavior to approximate SJF — without ever being told a job's length.


This chapter builds MLFQ one rule at a time, starting from a naïve base and adding each rule to fix a specific failure mode. The final scheduler has five rules that together produce surprisingly good behavior on real workloads.


## 6.1 The Core Idea: Priorities That Learn


MLFQ maintains a set of **priority queues** — say, 8, from highest to lowest priority. Each queue holds processes at that priority level. When the scheduler needs to pick a process, it picks from the highest-priority non-empty queue.


The central novelty is that *a process's priority is not fixed*. MLFQ watches the process's behavior and adjusts its priority based on what it observes. Specifically:


- A process that runs briefly before blocking on I/O is assumed to be interactive and is kept at high priority.
- A process that runs for a full time slice without blocking is assumed to be CPU-bound and is demoted to a lower priority.


The word "feedback" in the name refers to this continuous recalibration. The scheduler does not need to know what a process is; it watches how the process behaves and treats it accordingly.


### The first two rules


**Rule 1.** If Priority(A) > Priority(B), A runs. B does not.


**Rule 2.** If Priority(A) == Priority(B), A and B run in Round Robin.


These alone are not MLFQ yet — they just describe how a static priority scheme would work. The remaining rules define how priorities change.


## 6.2 How to Change Priority


A reasonable first attempt:


**Rule 3a (first attempt).** When a process enters the system, it starts at the highest priority.


**Rule 4a (first attempt).** If a process uses up its entire time slice at its current priority, its priority is reduced (it moves one level down).


**Rule 4b (first attempt).** If a process gives up its CPU before the time slice expires (blocks on I/O), its priority stays the same.


These rules capture the basic intuition.


- A new job starts at the top. If it is interactive (which MLFQ hopes), it will keep its high priority by blocking before each slice expires.
- A CPU-bound job, running through its full slice, drops a level each time. After a few slices, it settles at a low priority where it runs round-robin with other CPU-bound jobs but does not interfere with anything more interactive.
- An interactive job stays at top priority because it never consumes a full slice before blocking.


Let us trace an example. A long CPU-bound process A arrives at time 0. A short interactive process B arrives at time 50 ms. Time slice = 20 ms at every priority. Assume 3 priorities (Q2 highest, Q0 lowest).


- t=0: A arrives at Q2. A runs at Q2.
- t=20 ms: A used a full slice at Q2 → demoted to Q1. A now runs at Q1.
- t=40 ms: A used a full slice at Q1 → demoted to Q0.
- t=50 ms: B arrives at Q2. B preempts A because Q2 > Q0.
- t=55 ms (say B runs for 5 ms then blocks for I/O): B blocks. Priority stays Q2. A resumes at Q0.
- t=75 ms: A used a full slice at Q0 (it was already there, stays).
- ... B unblocks eventually, preempts A again, runs 5 ms, blocks. Repeat.


The pattern is healthy: B gets the CPU promptly every time it needs it (because it is at Q2 and A has sunk to Q0), while A gets the CPU whenever B is blocked. The long job does not starve, and the interactive job has essentially dedicated-machine latency.


## 6.3 Problems with the First Attempt


The rules are good but not good enough. Three problems appear.


### Problem 1: Starvation


If there are enough high-priority processes to keep the Q2 queue always busy, processes at Q0 never run. In our example, if many interactive jobs keep arriving, A at Q0 could wait forever.


**Fix:** Every so often (say, every 1 second), boost all processes to the top priority. This guarantees no process is stuck at the bottom indefinitely; the boost periodically gives every job a chance at the top. We will make this Rule 5.


### Problem 2: Gaming the Scheduler


Suppose a malicious process calls `yield()` or a cheap I/O operation (like `write` of 1 byte to `/dev/null`) just before its time slice expires. The process blocks or yields at 19 ms of its 20 ms slice. By Rule 4b (as stated), its priority does not drop — it voluntarily gave up the CPU.


Now the gamer runs effectively 19/20 = 95% of the time at high priority, using the voluntary-yield trick to stay at Q2 forever. It defeats the purpose of priority demotion.


**Fix:** Do not check whether the process voluntarily yielded. Check whether it *has used up its total allotted time at this priority*. Track per-process allotment: if the process has run for a total of 20 ms at Q2 across all its slices (whether interrupted by I/O or not), it drops a level.


With this fix, a gaming process that yields at 19 ms still accumulates 19 ms toward its 20 ms quota. Its second run accumulates 1 more ms, reaching 20 ms, and it gets demoted. The gamer cannot defeat the accounting.


### Problem 3: Parameters


MLFQ has parameters: the number of queues, the time slice at each queue, the priority-boost interval. The right values depend on the workload. Too-short slices cause excessive context switching; too-long slices hurt response time. Too-frequent boosts erase the scheduler's learning; too-rare boosts risk starvation.


Real systems work around this with either (a) hand-tuned defaults chosen by testing, (b) adaptive mechanisms that adjust parameters based on observed behavior, or (c) a hybrid like Solaris's `dispadmin`, which exposes slice lengths per priority as a tunable table.


There is no getting around parameter choice — this is the "voodoo constants" problem. Modern CFS (Chapter 7) avoids some of it by using a different abstraction (virtual runtime) that does not require per-priority slice tables. But CFS has its own parameters (sched_min_granularity, sched_latency). Some tuning is irreducible.


## 6.4 The Refined MLFQ Rules


Putting it all together:


**Rule 1.** If Priority(A) > Priority(B), A runs. B does not.


**Rule 2.** If Priority(A) == Priority(B), A and B run in Round Robin with the time slice of that queue.


**Rule 3.** When a process enters the system, it starts at the highest priority.


**Rule 4.** Once a process has used its total time allotment at a given priority (regardless of how many times it gave up the CPU), it is demoted to the next lower priority.


**Rule 5.** Every S time units (where S is the priority-boost interval), every process is moved back to the highest priority.


These five rules produce what most practitioners call "MLFQ." Real implementations add nuance — Solaris uses different time slices at different priorities (slow at high priority, fast at low), Windows uses priority boosts for I/O completions — but the essential algorithm is captured by these five rules.


## 6.5 Why MLFQ Approximates SJF


Here is the key insight. Suppose a short, CPU-bound job arrives. It runs at Q2 for a full slice (20 ms). Demoted to Q1. Runs for a full slice at Q1 (40 ms total, say — longer slice). Demoted to Q0. If the job completes in under 50 ms total, it never spent long at low priorities; its turnaround is close to its run time. Short jobs finish in roughly their CPU cost plus some overhead.


A long CPU-bound job, by contrast, sinks to Q0 and stays there (until the next boost). Its slices at Q0 are interleaved with other Q0 jobs in Round Robin — so its progress is slow but fair. Its turnaround is longer, roughly proportional to (total CPU demand from all Q0 jobs) × (its share).


In effect: short jobs finish fast because they never sink low; long jobs finish slowly because they do sink. This is SJF-like behavior, emerging from rules that never mention job length. MLFQ observes how long each job has been running and uses that as a proxy for how much longer it will run.


The proxy is imperfect. A job that had been running for 500 ms without blocking might be about to terminate in the next millisecond; MLFQ treats it as CPU-bound. But in realistic workloads, the correlation between past and future run length is high enough that the proxy works well.


### Common Misconception


> *MLFQ prioritizes I/O-bound processes because they do I/O.*


MLFQ does not examine whether a process does I/O. It examines whether the process *consumes* its time slice. An I/O-bound process tends to block before its slice expires, which happens to keep it at high priority (Rules 3 and 4 together). But the scheduler's decision is based on CPU usage accounting, not on detecting I/O syscalls. The effect — I/O-bound processes getting high priority — is a *consequence* of how they consume CPU, not a targeted recognition.


This matters because it means MLFQ handles new, unfamiliar patterns correctly. A process doing heavy computation with periodic tiny yields (say, a compute-bound job that occasionally sends status updates) is treated as CPU-bound, because despite the yields, it keeps consuming full allotments. The scheduler does not need special cases.


## 6.6 Tuning the Parameters


**Number of queues.** Too few and the scheduler cannot distinguish priorities finely; too many and most queues are empty most of the time. Common choices: 3 to 8 priority levels for user-facing schedulers; the same systems often offer additional real-time priority levels outside MLFQ.


**Time slices.** Many MLFQ implementations use longer time slices at lower priorities. The intuition: high priority is for interactive jobs that block fast anyway — give them small slices so they get scheduled promptly. Low priority is for CPU-bound jobs — give them large slices so each run is productive and overhead is low. Solaris, for example, uses 20 ms at high priority growing to 200 ms at low priority.


**Priority boost interval.** Short (say, 100 ms) — processes reset to top often; prevents starvation; erases learning. Long (say, 10 seconds) — learning persists; rare starvation. A canonical choice is 1 second, common across Solaris and early Linux.


**Allotment per priority.** How much total CPU at a priority before demotion? Same intuition as time slice: more at lower priorities (since CPU-bound jobs living there should be treated uniformly).


The parameters together define the scheduler's character. Changing them changes behavior in subtle ways that only show up in realistic workloads. Real kernels have careful tuning and sometimes dynamic adjustment; embedded systems pick once and move on.


## 6.7 A Full Trace


To make MLFQ concrete, a 5-second trace.


Setup: 3 queues, Q2 (slice 10 ms, allotment 20 ms), Q1 (slice 20 ms, allotment 40 ms), Q0 (slice 50 ms, allotment unbounded). Priority boost every 1 s.


Arrivals: process A (CPU-bound, needs 300 ms) at t=0. Process B (interactive, wants 2 ms CPU, then 30 ms I/O, cyclically) at t=30 ms.


The table below tracks every scheduling event. Each row is "what just ran"; the rightmost columns show each process's priority queue and allotment used at that priority **after** the event.


| Time (ms) | Runs | Event | A: queue / Q-allotment | B: queue / Q-allotment | Notes |
|---|---|---|---|---|---|
| 0–10 | A | Q2 slice (10 ms) | Q2 / 10 | — | A at limit-10 of Q2's 20 |
| 10–20 | A | Q2 slice (10 ms) → allotment hit | Q1 / 0 | — | A demoted to Q1 |
| 20–30 | A | Q1 slice (first 10 of 20 ms) | Q1 / 10 | — | A has used 10 of Q1's 40 allotment |
| 30 | — | B arrives at Q2; preempts A | Q1 / 10 | Q2 / 0 | Higher-priority arrival |
| 30–32 | B | B runs 2 ms, blocks for I/O | Q1 / 10 | Q2 / 2 | B blocked until t=62 |
| 32–62 | A | A resumes Q1, runs 30 ms | Q0 / 0 | Q2 / 2 (blocked) | A hits Q1 allotment (10+30=40); demoted to Q0 |
| 62 | — | B unblocks, preempts A | Q0 / 0 | Q2 / 2 | Q2 > Q0 |
| 62–64 | B | B runs 2 ms, blocks for I/O | Q0 / 0 | Q2 / 4 | B blocked until t=94 |
| 64–114 | A | A runs Q0 slice (50 ms) | Q0 / 50 | Q2 / 4 (blocked) | Q0 has unbounded allotment |


The pattern repeats: B oscillates between a short burst at Q2 and being blocked for I/O; A accumulates CPU at Q0 with occasional preemptions each time B unblocks.


At t=1000 the periodic priority boost resets every process to Q2. A runs 20 ms at Q2 (allotment exhausted, demoted to Q1), then 40 ms at Q1 (demoted to Q0), then settles back into Q0 — so the boost costs B about 60 ms of responsiveness every second, a small price for starvation freedom.


B never consumes a full allotment at any priority because it blocks after 2 ms every cycle; its priority stays at Q2, and it gets the CPU promptly every time it unblocks. A accumulates a lot of time at Q0 with occasional Q1/Q2 interludes after boosts.


B's response time (from unblock to run): typically under 10 ms, because B is at Q2 and A is at Q0. Excellent for interactive workload.


A's throughput: steady progress, about 90% of the CPU (B consumes about 6% — 2 ms/32 ms cycle). Most of A's time is at Q0 where it runs in long chunks.


This is the scheduler's magic: both workloads are treated well, simultaneously, without the scheduler being told anything about either one.


## 6.8 Relationship to Other Schedulers


MLFQ is a family. Different members vary the queues, the slices, the allotments, the demotion and boost policies. Solaris's scheduler is a tuned MLFQ with many priority levels. Windows NT's is an MLFQ with priority boosts for specific events (foreground window, I/O completion). Pre-2007 Linux used an O(1) scheduler that was MLFQ-like.


The CFS (Completely Fair Scheduler, Chapter 7) replaced Linux's MLFQ-like O(1) scheduler in 2007 with a fundamentally different approach — proportional share based on virtual runtime. The reasons: MLFQ's "voodoo constants" (parameters with no clean semantics) made it hard to reason about, and CFS's vruntime gave a cleaner, more compositional way to express "fairness." But MLFQ remains an important scheduler in textbooks and in many OSes where it has not been replaced, and understanding it is a prerequisite for understanding why CFS is a different approach, not a strictly better version.


## 6.9 Exercises


### Concept Check


**Q1.** State the five rules of the refined MLFQ. For each, say what problem the rule solves.


Hint
Section 6.4.


**Answer:**


- **Rule 1** (higher priority runs): establishes that priorities actually determine scheduling.
- **Rule 2** (same priority → Round Robin): avoids starvation within a priority level.
- **Rule 3** (new process starts at top): gives every new job the benefit of the doubt — treats it as interactive until proven otherwise.
- **Rule 4** (demote after full allotment): recognizes CPU-bound behavior and demotes accordingly, driving the approximation of SJF.
- **Rule 5** (periodic boost to top): prevents starvation of demoted processes and gives changed behavior a chance to be re-measured.


**Q2.** Explain how MLFQ approximates SJF without knowing job lengths.


**Answer:** A short CPU-bound job runs briefly at high priority, demotes, runs briefly at medium priority, demotes, completes. It never spends much time at low priority, so its turnaround is close to its CPU cost. A long CPU-bound job sinks to the lowest queue quickly and accumulates most of its CPU time there, sharing the CPU with other long jobs via Round Robin. Short jobs finish faster than long jobs — the behavioral pattern of SJF — without any length foreknowledge. The scheduler measures past behavior (CPU consumed at each priority) as a proxy for future length.


**Q3.** Why is the per-priority allotment (Rule 4) necessary instead of "demote on each full time slice"?


**Answer:** Without the allotment, a process could game the scheduler by voluntarily yielding (e.g., calling `yield()` or doing a tiny I/O) at 99% of its time slice. Under a "demote on full slice" rule, the yielder never gets demoted because it never uses an entire slice. With an allotment (e.g., 20 ms at Q2), each partial slice still counts against the quota, and after using 20 ms total at Q2 (across any number of slices), the process is demoted. The allotment prevents gaming.


**Q4.** Why do many MLFQ implementations use longer time slices at lower priorities?


**Answer:** Low-priority queues typically hold CPU-bound processes that run their full slice. Giving them longer slices reduces context-switch overhead (fewer switches per unit CPU work) and lets each run be productive before the next switch. High-priority queues typically hold interactive processes that block quickly anyway; giving them shorter slices lets the scheduler check in more often without much waste (since the process will likely block before the short slice ends). The design aligns slice length with expected run length.


**Q5.** What is the "priority boost," and what happens if the boost interval is set to one hour?


**Answer:** The **priority boost** (Rule 5) periodically resets all processes to the top priority queue. It prevents starvation of demoted processes and lets processes whose behavior changed be re-measured. A one-hour interval would be far too long: a demoted CPU-bound job with many interactive jobs arriving would sit at Q0 for an hour before getting any chance to run, even if the interactive jobs left after a few seconds. Also, a formerly CPU-bound job that became interactive would not be recognized as such for up to an hour. Typical intervals are 100 ms to 10 seconds; 1 second is a common default.


### Application Problems


**Q1.** Simulate MLFQ with 3 priorities, time slice 10 ms per priority, allotment 10 ms per priority (so each time slice fully uses the allotment at every level), no priority boost, for this arrival schedule:


- t=0: A arrives (CPU-bound, needs 50 ms).
- t=15 ms: B arrives (needs 15 ms CPU, will complete in one run).


Report the order in which each 10-ms slice is served, which process runs, and the final turnaround of each process.


Hint
Track each process's priority and remaining CPU demand. Check priorities whenever a process arrives or a slice ends.


**Answer:**


Priorities: Q2 (top), Q1, Q0 (bottom). Slice 10 ms; allotment 10 ms (so each slice = full allotment → demote).


- t=0-10: A runs at Q2 (Q2 full-allotment → demote to Q1). A has 40 ms left.
- t=10-15: A runs at Q1. A has accumulated 5 ms of 10 at Q1. At t=15, B arrives at Q2, preempting A.
- t=15-25: B runs at Q2 (Q2 full-allotment → demote to Q1). B has 5 ms left.
- t=25-?: A at Q1 has 5 ms remaining in its Q1 allotment. Both A and B are now at Q1. Round robin: the one that was just at Q1 most recently is at the back of the queue. B was just demoted from Q2; let's say it goes to the back. A's turn first.

t=25-30: A runs at Q1 for 5 ms (completing its Q1 allotment → demote to Q0). A has 30 ms left.
- t=30-35: B runs at Q1 for 5 ms (B's only remaining work — B completes at t=30+5=35!). B turnaround: 35-15 = 20 ms.


t=35-45: A runs at Q0 (no further demotion). A has 20 ms left.
t=45-55: A runs at Q0. A has 10 ms left.
t=55-65: A runs at Q0. A has 0 ms — A completes at t=65. A turnaround: 65-0 = 65 ms.

Slice order: A@Q2, A@Q1(partial), B@Q2, A@Q1(rest), B@Q1(rest), A@Q0, A@Q0, A@Q0.


Turnaround: A = 65 ms, B = 20 ms. Average = 42.5 ms. Under pure FIFO, A would run 0-50, B would run 50-65, giving turnaround A=50, B=50, average 50 — so MLFQ has lower average turnaround here because B is treated as short and prioritized appropriately.


**Q2.** With MLFQ as in Q1 but now with a 100 ms priority boost, and the arrival schedule:


- t=0: A arrives (CPU-bound, wants 200 ms).
- t=50: B arrives (interactive: 2 ms of CPU, then blocks for 30 ms, then 2 ms, etc.).


Describe qualitatively what happens to each process's priority and response time.


**Answer:** A starts at Q2, quickly demotes through Q1 to Q0 (by t=30 ms roughly). B arrives at t=50 at Q2 and starts running immediately (preempting A at Q0). B's 2 ms burst does not exhaust its Q2 allotment, so B stays at Q2. B blocks at t=52, unblocks at t=82. During B's blocked interval, A runs at Q0 and accumulates CPU.


At t=82, B preempts A again — B is at Q2, A at Q0. B runs 2 ms, blocks. Pattern repeats.


At t=100, priority boost: all processes go to Q2. A is now at Q2. A runs its allotment at Q2 (10 ms total including any previous accumulation — wait, boost resets allotment too, typically), then Q1 allotment, then back to Q0. During Q2 run, A does not interfere with B (B is blocked most of the time; when B unblocks, both are at Q2, so RR between them, each gets 10 ms slice — but B blocks after 2 ms, so effectively B still responds quickly).


B's response time: consistently within a few milliseconds of unblocking throughout the trace. A's progress: slow but steady; the boost temporarily lifts A above B for brief moments but the RR scheduling within Q2 still lets B run within one slice.


Qualitatively: B has excellent response (~2 ms typical); A progresses at roughly 80%-90% of the CPU (since B uses 2 ms / 32 ms = 6% of cycles when ready, plus a bit during boosts). The boost prevents A from being permanently stuck at Q0 during busy periods but does not disrupt B's responsiveness.


**Q3.** A gaming process deliberately calls a cheap system call (like `getpid()`) every 9 ms to keep its slice just under the 10 ms threshold. Under the "demote on full slice" version of MLFQ (no allotment), how much CPU does it consume at top priority over 1 second? Under the refined MLFQ (with 10 ms allotment), how much?


**Answer:**


*No allotment:* Every 9 ms, the process yields via the syscall, so the scheduler does not detect a full slice. The process never demotes — it stays at Q2. Over 1 second, it runs ~90% of CPU at top priority (9 ms out of every 10 ms is run time; the 1 ms of syscall is kernel overhead). The gamer defeats the scheduler.


*With 10 ms allotment:* The syscall does not reset the per-priority accounting. After the first 10 ms of run time (accumulated across slices or partial slices), the process is demoted to Q1. After another 10 ms at Q1, demoted to Q0. At Q0, it runs interleaved with any other Q0 jobs in Round Robin. The gamer still runs, but at low priority, where it competes with other low-priority jobs. It cannot monopolize high priority by gaming, because the accounting is based on accumulated CPU, not on slice completion.


This exercise is exactly why the per-priority allotment was added in the refined rules.


**Q4.** You observe that in your system, interactive processes have worse response time on Friday afternoons than on Monday mornings, and you attribute this to heavier CPU-bound loads on Friday. Given the MLFQ mechanism, explain whether this is a failure of MLFQ or an expected consequence of the workload.


**Answer:** This is a mixed answer.


MLFQ's design claim is that interactive processes stay at top priority and have good response time *regardless of the CPU-bound load at lower priorities*. If the boost interval is 1 s, the worst-case response for an interactive process is bounded by the time since the last boost plus one slice at the current priority — around 1 s + 10 ms. So moderately higher CPU-bound load should not harm interactive processes much.


But several failure modes can creep in:


1. **Too many interactive processes at Q2.** If the high-priority queue is itself busy, response time goes up due to RR sharing at Q2. More interactive processes = more competition at Q2 = worse per-process response. This is a workload consequence, not a scheduler failure.
2. **Parameter choice.** If the boost interval is too long, CPU-bound processes miss boosts, and when an interactive process enters after being idle, it finds that demoted CPU-bound processes have accumulated at Q0 without reset. The scheduler's tuning, not its design, is at fault.
3. **Cache and memory pressure.** More processes mean more cache pollution and more pagefaults. Response time rises for reasons unrelated to the scheduler.


A careful analysis should separate scheduler vs non-scheduler causes. If response degradation scales with total CPU demand but not with scheduler fairness, it is likely cache/memory, not MLFQ. If the scheduler's boost parameter is off, retuning fixes it.


**Q5.** In MLFQ, a process that has been CPU-bound for hours gets boosted to Q2 and runs for its full allotment there. Does this hurt the response time of interactive processes currently at Q2? How much?


**Answer:** Yes — during the CPU-bound process's Q2 allotment, it shares Q2 round-robin with interactive processes. Response time for any interactive process is roughly one slice × number of processes at Q2. With a 10 ms slice, 5 interactive processes, and 1 newly-boosted CPU-bound process (6 total), worst-case response rises from 50 ms (without the extra) to 60 ms. If the CPU-bound process runs its full 10 ms slice, that slice is a 10 ms delay for any interactive process queued behind it.


The fix is baked into the design: the CPU-bound process demotes as soon as it uses its Q2 allotment (10 ms), returning Q2 to purely interactive processes after one slice. The disruption is a single slice per boost. With a 1-second boost interval, the disruption is 10 ms every 1000 ms — about 1% of CPU time, spread thin enough to be imperceptible.


This is the priority-boost tradeoff: it prevents starvation at a small, predictable cost to interactive response immediately after each boost. Most workloads find this an acceptable exchange.


### Think Deeper


**Q1.** MLFQ's approximation of SJF uses "past behavior predicts future behavior." In what kinds of workloads is this approximation terrible, and what does the scheduler do wrong in those cases?


**Discussion:** The approximation fails when a process's behavior *changes* dramatically. Two patterns to consider:


*A CPU-bound process that becomes interactive.* A scientific simulation runs for an hour of pure computation, then loads a GUI for exploring results, becoming interactive. MLFQ has demoted it to Q0. When the user first interacts with the GUI, response is slow — the process has to wait for Q0's turn. The priority boost eventually (within 1 s) moves the process back to Q2; response improves. But the first second after the transition feels sluggish. This is a real effect visible in long-running-then-interactive applications.


*An interactive process that becomes CPU-bound.* A web browser that has been idle (interactive) suddenly loads a CPU-heavy web app (becomes CPU-bound). MLFQ keeps it at Q2 until it exhausts its Q2 allotment, then Q1, then Q0. During that transition, it briefly interferes with other interactive processes at Q2. The effect is usually small and short-lived.


The lesson: MLFQ's past-behavior heuristic works well for processes whose behavior is stable over seconds-to-minutes scales. It performs worst on processes whose behavior changes on that same scale. CFS (Chapter 7) sidesteps this problem differently — by giving every process proportional share based on vruntime, without treating "interactive" and "CPU-bound" as distinct categories at all.


**Q2.** Some schedulers assign different time slices to different priority levels but keep the allotment equal. Others keep time slices equal and vary allotments. Argue for one design over the other.


**Discussion:** *Varying slice, fixed allotment.* Higher priority gets shorter slices; lower priority gets longer slices. Consequence: at high priority, quick preemption and fine-grained RR among interactive jobs; at low priority, larger chunks reduce context-switch overhead for CPU-bound jobs. Demotion happens after the same amount of CPU at each level, so all processes experience similar "testing" for priority.


*Fixed slice, varying allotment.* Every priority has the same slice (say 10 ms), but higher priorities demote faster (small allotment — 10 ms) and lower priorities stay longer (larger allotments — 100 ms). Consequence: interactive jobs quickly demote if they misbehave; CPU-bound jobs at Q0 run longer without interruption before being reconsidered.


The first design (Solaris-style) is more common in practice, probably because slice length is the more immediate knob — slice length directly controls context-switch overhead and response time. Allotment is a secondary, subtler knob. By varying slice, you get the direct knob; by varying allotment only, you get a subtler effect that is harder to reason about and tune.


Either works; neither is wrong. The choice reflects what the designer finds more natural to think about. The deeper point, as always with MLFQ, is the "voodoo constants" problem: any set of parameters produces some workload where behavior is surprising. A scheduler designer has to decide which parameters are *control surfaces for admins* vs *internal details* and document accordingly.


## Chapter Summary


The Multi-Level Feedback Queue learns job behavior over time and adjusts process priorities to approximate SJF without requiring foreknowledge of run lengths. Five rules — priority-based scheduling within queues, RR within a priority, top-priority start, demotion after full allotment, periodic priority boost — together deliver good response time for interactive workloads and fair progress for CPU-bound workloads. The per-priority allotment prevents gaming via voluntary yields; the periodic boost prevents starvation of demoted processes.


MLFQ's weaknesses are inherent to its learning approach: parameters must be tuned, and processes whose behavior changes abruptly may be misclassified for a brief interval. Its strength is that, across a wide variety of realistic workloads, it produces reasonable behavior without detailed per-workload configuration.


Chapter 7 introduces the Linux **Completely Fair Scheduler** (CFS), which takes a fundamentally different approach: rather than learning "interactive vs CPU-bound," it gives each process a precisely-proportional share of CPU time using a single metric, virtual runtime, implemented with a red-black tree. CFS's cleaner formulation is why Linux replaced its MLFQ-descendant scheduler with it in 2007. Understanding MLFQ first — its successes and its tuning headaches — is the best way to appreciate why CFS took a different path.

© Socratopia — socratopia.app← PreviousScheduling I — FIFO, SJF, and Round RobinNext →Proportional Share and the Linux CFS•*The chapter is refreshingly honest about MLFQ's voodoo-constants problem — no tuning is ever perfect. Want to work through the next chapter together and see exactly why Linux replaced it with CFS in 2007?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: Proportional Share and the Linux CFS


MLFQ (Chapter 6) optimizes for turnaround-like behavior by approximating SJF, treating "short jobs" and "interactive jobs" as aligned. A different school of thought dispenses with the classification entirely and asks: what if we just give each process a fair, proportional share of the CPU?


**Proportional-share scheduling** is a family of algorithms where the scheduler's goal is to guarantee that over a time window, each process receives a share of CPU proportional to its assigned weight. A process with weight 2 gets twice the CPU of a process with weight 1, in the same wall-clock interval.


This chapter introduces the idea with two simple proportional-share schemes — **lottery scheduling** and **stride scheduling** — then builds up to the Linux **Completely Fair Scheduler (CFS)**, which has been Linux's default scheduler since 2007 and runs on a majority of the world's servers today. CFS's central idea is the **virtual runtime (vruntime)**: a per-process counter that accumulates CPU usage, weighted by process priority, and is used to pick the next process to run. The mechanism is simple; the semantics are clean; the implementation is a red-black tree.


## 7.1 Why Proportional Share?


MLFQ's categorical thinking — interactive vs CPU-bound — is a heuristic. It works for most workloads, but it has quirks:


- Parameters (queue count, slice lengths, allotments, boost interval) are not motivated by a single principle. They are tuned.
- A process that changes behavior is misclassified for a while after the transition.
- "Priority" in MLFQ is binary-like: you are either at Q2 or not, and priority nudges (nice values in Unix terms) influence the scheduler in ad-hoc ways.


Proportional-share thinking starts from a different premise. Say "process X should receive 30% of the CPU" and mean it literally: over a 100 ms window, X should run 30 ms. No classifications. No feedback queues. The scheduler's job is to deliver the promised share, period.


If every process has equal weight, every process gets equal share. If you tell the scheduler "this process is more important" (via a priority / nice value / cgroup weight), that process gets proportionally more. The scheduling rule is one line: *pick the process whose measured usage is furthest behind its target*.


This single principle elegantly handles every case MLFQ handles with rules:


- Interactive processes that block often consume less than their target share while blocked, so when they unblock they are "behind" and run immediately (good response time).
- CPU-bound processes that run continuously use their share steadily and are never dramatically behind — they do not preempt other processes except at scheduling boundaries.
- Priority is naturally expressed as weight: weight 2 = twice the share = twice the CPU.


The question is how to make proportional share efficient. Naïve implementations can be slow or unfair. Three increasingly sophisticated algorithms follow.


## 7.2 Lottery Scheduling


The simplest proportional-share scheme. Each process holds some number of **tickets** corresponding to its weight. A process with 100 tickets has more claim to the CPU than one with 50.


At each scheduling decision, the scheduler picks a random ticket. The process holding that ticket runs. Expected share: proportional to tickets held.


**Example.** Process A has 75 tickets, B has 25. Total 100 tickets. In expectation, A runs 75% of scheduling slots, B runs 25%. Over many slots, the proportions converge to these values.


Lottery scheduling's virtues:


- **Simple**: the entire scheduling decision is one random number and one comparison (plus a ticket-search structure).
- **Compositional**: adding processes or changing weights does not require reorganizing queues.
- **Probabilistically fair**: over large enough time windows, shares match weights.


Its vices:


- **Bursty fairness**: in any given 10-slot window, the random choice could favor A (say 9 of 10 slots) or B; fairness is only good in the long run.
- **No good story for a process that just arrived**: random choice does not care about whether a process has been idle or active.


Stride scheduling addresses these.


## 7.3 Stride Scheduling


Deterministic variant of lottery scheduling. Each process has a **stride** inversely proportional to its weight: a heavy process has a short stride, a light process has a long stride. A process has a **pass** value, initially 0. The scheduler picks the process with the minimum pass value, runs it, and then increments its pass by its stride. The process with the next-lowest pass runs next, and so on.


**Example.** A has weight 100 (stride = 1000/100 = 10, say), B has weight 50 (stride = 20). Both start with pass = 0.


- Pick lowest pass: tie. Run A (arbitrary tie-break). A's pass becomes 10.
- Pick lowest: B (pass 0). Run B. B's pass becomes 20.
- Pick lowest: A (pass 10). Run A. A's pass becomes 20.
- Pick lowest: tie. Run one (say A). A's pass becomes 30.
- Pick lowest: B (pass 20). Run B. B's pass becomes 40.
- Pick lowest: A (pass 30). Run A. A's pass becomes 40.
- Pick lowest: tie. Run A. A's pass becomes 50.
- ...


The pattern: over any longer interval, A runs twice as often as B, matching the weight ratio. Deterministic, precise, and always within a bounded margin of the exact ratio.


Stride scheduling's niceness is deterministic fairness. Its weakness is that an arriving process with pass = 0 can dominate the next several scheduling slots simply because it is furthest behind. To handle arrivals, new processes are initialized to the minimum current pass (so they are "just caught up"). This small adjustment is one of several details that CFS handles more cleanly.


## 7.4 The Completely Fair Scheduler (CFS)


Linux's CFS, introduced in 2.6.23 (2007) by Ingo Molnár, took the proportional-share idea and made it the default Linux scheduler. It replaced the O(1) scheduler (an MLFQ descendant) for three reasons:


1. **Cleaner semantics.** Proportional share is one rule, not five. No voodoo constants for queue counts and boost intervals.
2. **Better fairness.** Under the O(1) scheduler, certain workload mixes could produce unfair results; CFS gives every process its proportional share by construction.
3. **Competitive performance.** Despite its simplicity, CFS benchmarks competitively with the O(1) scheduler on most workloads.


### The vruntime


CFS gives each process a **virtual runtime (vruntime)**: a monotonically increasing counter tracking CPU time used, weighted by process priority.


$\text{vruntime increase} = \text{actual runtime} \times \frac{\text{default weight}}{\text{process weight}}$← PreviousThe Multi-Level Feedback QueueNext →Multiprocessor Scheduling•*The closing note on DPDK and kernel-bypass is honest: however fair CFS is, a 100 Gbps hot path routes around it entirely. Want to head into Chapter 8 together and see how CFS survives on many cores?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 8: Multiprocessor Scheduling


Every scheduler we have seen — FIFO, SJF, Round Robin, MLFQ, CFS — has been described as though the machine had a single CPU. That has not been true of production hardware for two decades. Modern servers have 16, 32, 64, even 128 cores. Laptops have 8 or more. Even phones have 8. Each core is a separate execution unit that can run a process independently. Scheduling a single-CPU machine is about *when* to run each process; scheduling a multiprocessor is about *when* **and** *where*.


This chapter addresses the new problems that arise when many cores must cooperate. A naïve solution — one giant shared runqueue, with every CPU taking the next process from the top — runs headfirst into contention: when every core needs the runqueue lock to schedule, the lock becomes a bottleneck and adding more cores stops helping. Real schedulers use **per-CPU runqueues** and carefully balance work across them, trading some theoretical fairness for dramatic gains in scalability.


Along the way, we introduce a concept we will meet repeatedly in later chapters: **cache affinity**. A process that has recently run on CPU 3 has its working set warm in CPU 3's caches. Migrating it to CPU 7 throws away that warmth; CPU 7 starts with cold caches and pays for every memory access until caches refill. Good multiprocessor schedulers respect affinity even when it slightly hurts instantaneous fairness — because the cache cost of ignoring affinity is often larger than the unfairness saved.


This is the last chapter of Threading Plan A's CPU-sharing arc. Chapter 9 begins the memory arc.


## 8.1 Cache Affinity: The Hidden Cost of Migration


Before we discuss scheduler design, consider what happens to a process's performance when it is moved from one CPU to another.


Every modern CPU core has private L1 and L2 caches (tens of KB to a few MB), sized to hold the working set of a running process. As the process runs, its code, stack, and hot data fill the cache. On a typical 2020s-era server CPU (Intel Ice Lake, AMD Zen 3), L1 hits take ~4 cycles, L2 hits ~12 cycles, L3 hits ~40–80 cycles, and main memory ~200–400 cycles. The difference between a process hitting its L1 and missing all the way to DRAM is roughly 100× in per-access latency. (Specific numbers depend on microarchitecture; ARM server parts and older Intel parts are in the same order of magnitude.)


A process running on CPU 3 for the last millisecond has, by now, a significant fraction of its working set resident in CPU 3's caches. Reschedule that process to CPU 7. CPU 7's caches contain a *different* process's data. Every memory access the migrated process does — code fetch, stack access, data lookup — misses. Over the next few milliseconds, the process's misses refill CPU 7's caches (at hundreds of cycles per miss, trending toward 200–400 for DRAM), slowly returning to normal performance.


The total cost of migration can be millions of cycles, or tens of milliseconds of reduced throughput. This cost is invisible to any scheduler that thinks only about CPU time shares. It manifests as real application slowdown.


### Definition: Cache Affinity


**Cache affinity** is the principle that a process performs best on the CPU where its working set is already cached. Moving a process to a different CPU incurs a performance penalty proportional to how much of its data was warm on the old CPU.


In plain language, this means: CPUs have memory of their own (caches), and processes benefit from returning to the CPU they ran on last. A scheduler that migrates processes freely, ignoring affinity, will have apparently-fair CPU accounting but measurably worse throughput.


Because of affinity, good multiprocessor schedulers have a rule of thumb: *prefer to leave a process on its last CPU*. Migrate only when the imbalance between CPUs is large enough to outweigh affinity cost. How to quantify that threshold is part of the scheduler's design.


## 8.2 Single-Queue Multiprocessor Scheduling


The simplest design extends single-CPU scheduling: one shared runqueue, every CPU consumes from it. Call this **single-queue multiprocessor scheduling (SQMS)**.


When a CPU becomes idle (its current process blocks or time-slice-expires), it acquires the runqueue lock, picks the next process, updates the queue, releases the lock, and runs the process. Every CPU sees the exact same runqueue ordering; scheduling decisions are globally consistent.


Two problems make this design impractical at scale.


### Problem 1: Lock contention


Every scheduling decision requires the runqueue lock. With 2 CPUs, the lock is held briefly, released quickly. With 64 CPUs all scheduling frequently (timer interrupts every 1 ms, plus additional events), the lock is contended: CPUs spin waiting for it, wasting cycles. The fraction of time CPUs spend waiting on the runqueue lock grows with the CPU count, and eventually scheduling overhead dominates.


This is a classic scalability wall: doubling the CPU count does less than double the throughput because a shared resource (the runqueue lock) has serialized access. The wall is not far off — on busy 32-core machines, SQMS lock contention can consume 5–15% of CPU in spin time alone. At 64 cores, it gets worse.


### Problem 2: No natural affinity


Under SQMS, a process's "home CPU" is effectively random: whichever CPU happened to be idle when the process was scheduled. The next time the process is chosen, a different CPU might pick it. Over even a few scheduling rounds, a process bounces among many CPUs, and its working set is cold on every one of them.


Some SQMS implementations add affinity hints: associate each process with a "preferred CPU," and only let that CPU pick it (unless that CPU is fully idle for too long). This imposes more complex bookkeeping and blurs the simplicity of the single-queue design.


## 8.3 Multi-Queue Multiprocessor Scheduling


The modern answer: **multi-queue multiprocessor scheduling (MQMS)**. Each CPU has its own runqueue. Scheduling decisions on each CPU happen independently; no inter-CPU locks are taken for the common case.


A new process, when created, is placed on one specific CPU's queue. That CPU schedules it. When it blocks, it remains associated with that CPU; when it unblocks, it is placed back on the same CPU's queue (assuming it is still a reasonable choice — more on this below).


Advantages:


- **No global lock.** Each CPU's runqueue lock is held briefly and only by that CPU (plus occasional cross-CPU operations we will discuss). Lock contention per CPU is independent of the CPU count.
- **Natural affinity.** A process stays on its home CPU by default. Its caches stay warm.
- **Scalable.** Doubling the CPU count doubles the runqueue count; scheduling overhead stays roughly constant per CPU.


Disadvantages:


- **Load imbalance.** If CPU 0's queue has 10 processes and CPU 7's queue has 1, CPU 7 is underused while CPU 0's processes wait. Something must balance.
- **Unfair proportional share.** If the scheduler is CFS-like (Chapter 7), each CPU gives its processes proportional share *locally*. A process alone on CPU 7 gets 100% of CPU 7; a process on CPU 0 sharing with 9 others gets 10% of CPU 0. The weights say they should be equal, but the per-CPU accounting does not know that.


Both disadvantages are addressed by **load balancing**.


## 8.4 Load Balancing


Every so often, the scheduler examines all runqueues and decides whether to migrate processes from heavier queues to lighter ones. The policy is:


1. Identify the most-loaded and least-loaded CPUs.
2. If the difference exceeds a threshold (say, 25% of load), migrate one or more processes from busy to idle.
3. Otherwise, do nothing.


The "load" measure can be count of ready processes, total weight, or expected CPU demand. Linux's CFS uses total weight (sum of per-process weights), because that reflects proportional-share fairness: a CPU with a high-weight process is "heavy" even if it has only one process.


Migration is expensive because of affinity. Load balancing tries to minimize migration: don't move a process if the imbalance is minor; pick the process with the smallest cache footprint if possible.


### Work stealing


An alternative, popular in user-level task schedulers (Cilk, Go's runtime, Rust's Tokio), is **work stealing**: when a CPU becomes idle, it "steals" work from a busier CPU's queue. The idle CPU initiates the migration, pulling work rather than the source CPU pushing.


Advantages: lazy — migration happens only when needed (when a CPU would otherwise idle). No threshold heuristics; the idle CPU just grabs work.


Kernel schedulers use a hybrid: periodic passive balancing (every few hundred ms) plus active balancing when a CPU is about to idle with work available elsewhere.


## 8.5 Dealing with Unequal Queues


What if load balancing is not enough? Consider 4 processes on a 3-CPU machine:


- CPU 0: A, D
- CPU 1: B
- CPU 2: C


CPU 0 has 2 processes; CPUs 1 and 2 have 1 each. The imbalance is 1 process. Load balancing might or might not act, depending on the threshold.


If CFS-like scheduling is used locally, A and D each get 50% of CPU 0 (total CPU: 0.5 + 0.5 = 1.0 for CPU 0). B gets 100% of CPU 1 (total: 1.0). C gets 100% of CPU 2 (total: 1.0). Global share: A=0.5, B=1.0, C=1.0, D=0.5. Not equal, despite all having equal weight.


Linux's load balancer periodically migrates A (or D) from CPU 0 to, say, CPU 2, so that over time each process gets roughly equal CPU. With 4 processes and 3 CPUs, the target share per process is 4/3 = ~1.33 "CPU seconds per second" — 75% each, averaged.


Achieving this requires migration: at some times A runs on CPU 0 alone, other times A runs on CPU 2, sharing with C. The migration penalties accumulate, but by keeping migrations infrequent, the overhead is small compared to the gained fairness.


## 8.6 Gang Scheduling and Specialized Workloads


A final category of multiprocessor scheduling: workloads where processes need to run *together* on multiple CPUs for coordinated work.


**Gang scheduling** schedules a group of related processes (a "gang") simultaneously. If they cannot all be scheduled, none is. This is critical for parallel scientific codes that use barriers: if one process is late to the barrier, every other process is stuck waiting, wasting CPU.


Gang scheduling is outside CFS's default behavior (which schedules each process independently). It is used in HPC batch systems (Slurm, Moab, old IBM LoadLeveler) and some VM schedulers (VMware ESXi for SMP VMs). The tradeoff is fragmentation: a gang of 32 processes can only be scheduled when 32 CPUs are available — if some are busy, the gang waits, even if nonmembers are ready to run.


For typical server and desktop workloads, gang scheduling is overkill. Most processes do not need synchronized scheduling. Linux does not gang-schedule by default; admins who need it configure it explicitly.


## 8.7 NUMA: When Memory Is Not Uniform


Modern multi-socket servers have a wrinkle: memory is not uniform. A 2-socket server has two CPU sockets, each with its own memory. A process on socket 0 accessing memory physically attached to socket 0 is fast (~80 ns). Accessing memory on socket 1 is slower (~150 ns) because the access traverses the inter-socket interconnect.


This is **Non-Uniform Memory Access (NUMA)**. It is not a problem on single-socket machines; it emerges in 2-socket, 4-socket, 8-socket servers.


NUMA affects scheduling because a process's memory is usually allocated on the NUMA node where it first ran. Migrating the process to a different NUMA node means its memory is now "remote" — every access is slower. This is worse than L1/L2 cache cost because memory is larger and the penalty is a fixed 2× or so on every access, not just the first.


NUMA-aware schedulers add a rule to the load balancer: *prefer to migrate within a NUMA node; migrate across nodes only when imbalance is severe*. Linux's CFS became NUMA-aware in 2.6.30+ and has been refined repeatedly.


Additionally, the OS may migrate a process's *memory* when migrating the process — copying physical pages to the new NUMA node so subsequent accesses are local again. This is a significant operation (copying megabytes of memory) and is done only for processes expected to stay on the new node for a long time.


The rule of thumb: for multi-socket NUMA machines, keep processes on their original socket whenever possible. Modern Linux does this; older versions did not, with measurable performance cost.


## 8.8 Tying Back to the Single-CPU Story


How does everything we learned in Chapters 5–7 apply to multi-CPU?


**Scheduling policy** (FIFO, SJF, RR, MLFQ, CFS) applies *within* each CPU's runqueue. Linux uses CFS locally on each CPU, with its own red-black tree per CPU. Fairness is a two-level story: locally within a CPU, globally across CPUs via load balancing.


**Context switches** (Chapter 4) are per-CPU events. The mechanism is unchanged.


**Timer interrupts** fire on every CPU independently, triggering local scheduling decisions. Inter-CPU interrupts (IPIs) are used for cross-CPU coordination (e.g., triggering load balancing on an idle CPU).


**Priority** is expressed the same way (nice values, cgroup weights) and propagates naturally: a high-weight process is more attractive to keep on its local CPU, and the load balancer takes weight into account.


So multi-CPU scheduling adds a *new* layer (per-CPU queues, balancing, affinity) without replacing anything. The scheduler designers and kernel implementers carry the cost of that layer; the user-visible model ("processes get fair, proportional CPU shares") is preserved.


## 8.9 Wrapping Up Threading Plan A


This chapter closes the CPU-sharing arc. Over seven chapters we traced:


- **Chapter 2**: one process owns the whole CPU.
- **Chapter 3**: the `fork` API creates more processes. Now we have many; the CPU must be shared.
- **Chapter 4**: the kernel can preempt and context-switch — the mechanism of sharing.
- **Chapters 5–7**: the policy of sharing — which process runs, for how long, at what priority.
- **Chapter 8**: the reality of modern hardware — many CPUs, cache affinity, NUMA, load balancing.


A process, from its perspective, has a virtual CPU: the OS gives it CPU cycles in some pattern, and it runs as if it owns the machine (except for being paused occasionally). The virtual CPU's capacity is the process's share of real CPU time. Across all the processes on a system, the real hardware's CPU seconds are divided among them according to scheduling policy.


Now we turn to **memory**. The next seven chapters build the second virtual resource: the address space. Every process will believe it owns a large, private memory — starting at address 0, extending to the end of the address space — while actually sharing the finite physical DRAM with every other process. The mechanisms for achieving this — base-and-bounds, segmentation, paging, TLBs, multi-level page tables, swapping — are the subject of Chapters 9–15. Along the way, Threading Plan B ("the page fault — a complete story of one memory reference") will unfold: by the end of Chapter 14 you will be able to trace every nanosecond of `int *x = malloc(1024); *x = 42;`.


## 8.10 Exercises


### Concept Check


**Q1.** Define cache affinity. Why does it matter for scheduler design?


Hint
Section 8.1.


**Answer:** **Cache affinity** is the principle that a process runs best on the CPU where its working set is already cached. Moving it to a different CPU incurs many cache misses as the new CPU refills caches with the process's data. It matters for scheduler design because a scheduler that migrates processes freely (for fairness) loses the affinity benefit — migration has a performance penalty on the order of microseconds per migration. Good schedulers prefer leaving processes on their last CPU unless the imbalance is severe enough to justify the affinity cost.


**Q2.** Explain the lock-contention problem of single-queue multiprocessor scheduling. Why does it scale badly with CPU count?


**Answer:** In SQMS, every scheduling decision on any CPU requires the runqueue lock. With a few CPUs, the lock is briefly held and released; contention is minor. As CPU count grows, more CPUs want the lock at the same time. The hardware serializes access (one CPU at a time can hold the lock); the rest spin waiting. The fraction of CPU time spent spinning grows with CPU count. At high core counts (32+), this can easily consume 5–15% of CPU in spin time alone, and the system's scheduling throughput approaches a ceiling set by the lock's bandwidth, not by the work being done. This is a classic scalability wall.


**Q3.** What is the main advantage of multi-queue multiprocessor scheduling? What problem does it introduce?


**Answer:** The main advantage is scalability: each CPU has its own runqueue and its own lock, so scheduling decisions happen in parallel across CPUs without cross-CPU contention. Additionally, processes stay on their home CPU by default, preserving cache affinity. The problem introduced is **load imbalance**: if processes are not evenly distributed across CPUs, some are busy while others are idle, and proportional-share fairness across CPUs is not guaranteed locally. Periodic load balancing addresses this but adds complexity and costs migrations.


**Q4.** What is NUMA, and why does it complicate multiprocessor scheduling?


**Answer:** **NUMA (Non-Uniform Memory Access)** describes systems where different CPUs (or sockets) have different access speeds to different regions of physical memory. A CPU accessing memory on its local NUMA node is fast; accessing memory on a remote node is slower by 2× or more. This complicates scheduling because a process's memory is typically allocated on the node where it first ran. Migrating the process to another node makes all its subsequent memory accesses remote, potentially halving its effective speed. NUMA-aware schedulers prefer intra-node migrations and avoid cross-node migrations unless imbalance is severe. In some cases, the OS migrates the memory too, copying physical pages to follow the process.


**Q5.** What is gang scheduling, and when is it useful?


**Answer:** **Gang scheduling** schedules a group of related processes simultaneously — if the whole gang cannot run, none does. It is useful for parallel workloads that synchronize at barriers: if some gang members are delayed, others waste CPU at the barrier waiting. By ensuring all members run together, gang scheduling maximizes progress. It is common in HPC batch systems (Slurm, older LoadLeveler) and in SMP VM scheduling (VMware ESXi). It is not the default in general-purpose OSes because (a) most workloads do not need it; (b) it can fragment CPU availability, blocking the gang until enough CPUs are free simultaneously. Linux does not gang-schedule by default; it is an explicit configuration for specialized workloads.


### Application Problems


**Q1.** A 16-CPU server runs 80 equal-weight processes under CFS. Load is evenly distributed: 5 processes per CPU. Each process receives 20% of CPU time (sched_latency / 5). Now one CPU crashes (15 CPUs left). What happens if the scheduler does not rebalance? What happens if it does?


Hint
Track where the 5 processes from the crashed CPU go, and what share each process ends up with.


**Answer:**


*No rebalance:* The 5 processes on the crashed CPU are moved to some other CPU (OS must recover them). If they are all dumped on CPU 0, CPU 0 now has 10 processes, CPUs 1–14 still have 5 each. Processes on CPU 0 get 10% each of CPU 0 (half their old share); processes on other CPUs still get 20% each. Unfair: 5 processes get 10%, 75 processes get 20%.


*With rebalance:* 5 processes must be redistributed. If they are spread one each to 5 other CPUs, those CPUs now have 6 processes instead of 5. Each process on those CPUs gets ~16.7% (100/6). Processes on the other 9 CPUs still get 20%. Less uneven but still some disparity. A better rebalance moves processes to equalize: total processes is 80, total CPUs is 15, so ~5.33 per CPU. 5 CPUs get 6 processes, 10 CPUs get 5 processes. Minimum per-process share: 16.7% (on busier CPUs), 20% (on others). Fairness is approximately preserved, trading some migrations for smoothed shares.


This exercise shows the tradeoff: perfect fairness requires continuous rebalancing (and many migrations); coarse rebalancing accepts some unfairness for affinity.


**Q2.** A process has been running on CPU 3 for 10 ms, during which it has brought 200 KB of working set into CPU 3's L1 and L2 caches. Its next 10 ms of execution, running on CPU 3, executes 10 million instructions. If migrated to CPU 7 (cold cache), estimate the overhead cost: what fraction of those 10 million instructions are delayed by cache misses?


**Answer:** Assume 200 KB of working set maps to ~3000 cache lines (64 bytes each). On cold CPU 7, each line must be fetched — say, 300 cycles per fetch (mix of L3 and DRAM). Total miss cost: 3000 × 300 = 900,000 cycles.


Assume CPU 7 runs at 3 GHz. Without misses, 10 ms of execution corresponds to 30 million cycles. With 900 K cycles of miss overhead, execution takes 30.9 M cycles, or about 3% longer. Only the first ~3 ms are slow (while the cache refills); later milliseconds run at normal speed.


Across 10 million instructions, about 3% are delayed — 300,000 instructions are effectively redone (on cold L1) compared to the uninterrupted case. In throughput terms, migration cost this process ~3% of its next 10 ms of work. On a loaded system, where migrations might happen every few ms, this adds up.


A scheduler that migrates every process every 1 ms would sustain 10% overhead or worse. Real schedulers migrate much more rarely — perhaps once per 100 ms at the fastest — keeping overhead under 0.1–1%.


**Q3.** Under Linux CFS with 4 CPUs, 16 equal-weight processes run. Processes P1–P4 are on CPU 0; P5–P8 on CPU 1; P9–P12 on CPU 2; P13–P16 on CPU 3. A new process P17 is created and placed on CPU 0 (making it busier). What does the load balancer do, and how soon?


**Answer:** The new process on CPU 0 makes CPU 0 have 5 processes while others have 4. Imbalance is 1 process. Linux CFS's load balancer runs periodically (default every 100–1000 ms on idle CPUs, more often for busy systems) and on demand when a CPU runs out of work.


With 25% imbalance threshold (one common default), 1/4 = 25% imbalance exactly matches the threshold. The load balancer migrates one process from CPU 0 to one of CPUs 1–3 — in fact, often to CPU 3 if that CPU recently went idle, or spreads to any CPU that looks less loaded. Specifically, it picks a migration candidate from CPU 0 — typically the least-recently-run process (which has lost more cache affinity) to minimize migration cost.


Timing: within a scheduling-tick (on the order of 1–10 ms) to within a load-balance interval (100 ms to 1 s). Typical: within 100 ms of P17's creation, one of {P1..P5} is migrated off CPU 0, restoring balance.


If imbalance is transient (P17 exits immediately), the balancer may not act. Linux tuning avoids excessive migration for short-lived imbalances.


**Q4.** A 2-socket NUMA server has 16 cores per socket (32 total). A database process was running on socket 0 with 8 GB of memory allocated locally. The load balancer decides to migrate it to socket 1. Describe the performance impact immediately after migration and over time.


**Answer:**


*Immediately after:* Every memory access the process makes goes across the inter-socket interconnect, costing 150 ns instead of 80 ns per access — ~2× slower. For a memory-bound database, this is a major slowdown: roughly 50% less effective throughput.


*Over time:* The OS may detect the migration and decide to *migrate the memory* — copy the 8 GB of physical pages to socket 1's memory. This takes time: 8 GB at, say, 10 GB/s memory bandwidth → 800 ms of copying. During that copy, the process can run but any access to still-remote pages is slow.


After memory migration completes: all accesses are local again, full performance restored.


*What the scheduler should have done:* Prefer to migrate within the same socket. If it had migrated from core 3 to core 5 (both on socket 0), no memory migration would be needed. Only cross-socket migrations trigger the 2× slowdown.


This is why Linux's NUMA-aware scheduler has a strong preference for intra-socket migrations and avoids cross-socket migrations unless imbalance between sockets is severe. Without NUMA awareness, such cross-socket migrations are common in standard load balancers and result in mysterious database slowdowns — one of the more famous "why is my server suddenly slow?" debugging stories of the 2000s.


**Q5.** On a 32-core machine, what is more scalable: SQMS with a per-CPU affinity cache (so processes are soft-assigned a home CPU, and the single runqueue is consulted only when no affine CPU is idle), or pure MQMS with periodic load balancing? Argue your answer.


**Answer:** Pure MQMS is more scalable.


The affinity-cache SQMS reduces but does not eliminate contention on the shared runqueue. Every time a CPU is idle and its affine process is already running elsewhere (common during load imbalance or for new processes), the CPU consults the shared queue, contending for the global lock. At 32 cores with frequent context switches (say, every few ms), this contention rises with core count.


MQMS has no shared lock on the common path. Each CPU's runqueue lock is local and contended only briefly. Load balancing, which does require cross-CPU coordination, happens rarely (every 100 ms or more) and touches only a couple of CPUs at a time. Overhead is amortized.


For small core counts (say 2–4), the difference is minor. For 32+ cores, MQMS scales essentially linearly while SQMS (even with affinity cache) plateaus. Linux's scheduler moved fully to MQMS in the O(1) scheduler (2001) and has kept that structure in CFS.


### Think Deeper


**Q1.** CFS's red-black tree per CPU gives O(log n) scheduling on each CPU. Load balancing, done every 100 ms or so, is O(n) across all CPUs. For a 1000-core machine, is there a scalability concern with this model? What might a research scheduler do differently?


**Discussion:** At 1000 cores, even O(log n) per-CPU operations are cheap (log 100 &#x3C; 7). The concern is load balancing: an O(n) scan across 1000 CPUs every 100 ms means potentially evaluating millions of processes, visiting 1000 runqueues, taking and releasing 1000 locks. This has been measured as a real overhead on large servers.


Research approaches include:


- **Hierarchical load balancing.** Group CPUs into clusters (e.g., 16 per socket, 4 sockets per node). Balance within a cluster frequently, across clusters rarely. The total work is proportional to log n or smaller.
- **Lazy balancing.** Do not scan; act only when a CPU would otherwise idle. A work-stealing approach fits here.
- **Affinity-based partitioning.** Explicitly pin classes of work to subsets of CPUs (cgroups, containers with CPU masks). The scheduler never considers migrating out of the mask. At 1000 cores, this is a normal administrative practice.


Linux's CFS has evolved to include all three ideas in various forms. Pure "scan all CPUs periodically" does not scale; production schedulers combine many heuristics.


**Q2.** Gang scheduling is criticized for fragmentation: if a gang of 64 processes cannot all be scheduled together because 62 CPUs are free, none runs. Is there a way to get gang scheduling's benefit (no wasted barriers) without its cost (fragmentation)?


**Discussion:** Several partial answers:


- **Relax the gang requirement.** Instead of requiring simultaneous scheduling, schedule gang members "close together in time" — e.g., all 64 within a 1 ms window. This avoids the worst of the barrier problem (barrier waits would be at most 1 ms) while allowing the scheduler to pack smaller gangs in gaps. This is sometimes called "co-scheduling."
- **Spin-then-block barriers.** Change the workload: instead of blocking on a barrier (which wastes CPU when gang members are not scheduled), spin briefly and then block. If other gang members arrive within spin time, no blocking. If not, the blocking releases CPU.
- **Invest in scheduler-visible barriers.** If the scheduler knows a process is waiting at a barrier for other processes, it can preemptively schedule those processes to let the barrier clear. MCS-style "waited-for" hints.


The tension is: gang scheduling pushes complexity into the scheduler; alternatives push it into the workload (modified barriers, cooperative blocking). Modern HPC uses both — Slurm (gang-scheduling batch manager) plus MPI barrier libraries that spin briefly.


## Chapter Summary


Multiprocessor scheduling extends single-CPU scheduling with new challenges: cache affinity (a process's working set lives in a specific CPU's caches and migrating damages performance), lock scalability (a shared runqueue does not scale past a handful of cores), and NUMA (cross-socket access is meaningfully slower than local). Modern schedulers like Linux's CFS handle this with per-CPU runqueues, periodic load balancing that respects affinity, and NUMA-aware placement. Gang scheduling addresses tightly-coupled parallel workloads but is not the default.


Threading Plan A, which began in Chapter 2 with one process owning everything, concludes here. Each chapter added competitors and mechanisms: fork (Ch. 3), context switch (Ch. 4), scheduling policy (Ch. 5–7), and multi-core realities (Ch. 8). A process now sees a virtual CPU that shares real CPU resources fairly and efficiently with many others.


From here, Chapter 9 opens the memory arc and begins Threading Plan B. The fundamental question: when many processes each want to use memory, how does the OS give each one a private, protected address space? The answer is virtual memory — the most important abstraction after the process itself. We begin by defining the address space and asking *what a memory reference actually does.*

© Socratopia — socratopia.app← PreviousProportional Share and the Linux CFSNext →Chapter 9. The Address Space Abstraction•*Threading Plan A closes here — from one process owning everything in Chapter 2 to multicore reality now. Ready to flip into the memory arc and trace *x = 42 all the way down to DRAM with me?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 9. The Address Space Abstraction


## 9.1 A Pointer That Doesn't Point Where You Think


Run this small C program on a modern Linux machine:


```
#include &#x3C;stdio.h>
#include &#x3C;stdlib.h>

int main(void) {
    int *x = malloc(sizeof(int));
    printf("address of x: %p\n", (void *)x);
    *x = 42;
    printf("value at x:   %d\n", *x);
    return 0;
}
```


A plausible output is:


```
address of x: 0x55f3a1b4a2a0
value at x:   42
```


Now run it again in another terminal, at the same time:


```
address of x: 0x55f3a1b4a2a0
value at x:   42
```


Two separate processes. Two copies of the program running simultaneously. Both report the *same address* `0x55f3a1b4a2a0`. Yet they do not interfere: each writes `42` into "its" address, and neither overwrites the other.


If addresses are just numbers naming cells of DRAM, this is impossible. Two processes cannot both own cell `0x55f3a1b4a2a0` if cell `0x55f3a1b4a2a0` is a physical location on a physical chip.


The resolution: the number the program sees is not a physical location. It is a **virtual address**, and it has meaning only inside the process that used it. Each process has its own **address space** — a private map from virtual addresses to physical storage — and the OS plus the hardware cooperate to maintain the illusion that each program has the entire machine's memory to itself.


This chapter opens the memory arc. Chapters 2-8 answered *how does the CPU get shared?* The next six chapters answer *how does memory get shared?* We will follow a single memory reference — the write `*x = 42` in the program above — through every layer of the stack, from the moment `malloc` returns a number to the moment a value lands in DRAM. That thread is **Plan B: The Page Fault.** It begins now.


## 9.2 What the Address Space Is


### Example: A process's view of memory


Imagine a process that has just started. It declares a global array, calls `malloc`, and has a call stack a few frames deep. From inside the process, memory appears to be a single contiguous range of bytes from address `0` to some maximum. The process sees roughly this layout:


```
high addresses
┌──────────────────────┐
│ stack                │   grows down as functions call
│   ↓                  │
│                      │
│      (unused)        │
│                      │
│   ↑                  │
│ heap                 │   grows up as malloc is called
├──────────────────────┤
│ data / bss           │   global and static variables
├──────────────────────┤
│ text (code)          │   program instructions
└──────────────────────┘
 low addresses
```


Four regions, each with a purpose:


- **Text.** The compiled machine code of the program. Read-only and shared across processes running the same binary.
- **Data (and BSS).** Initialized and uninitialized global/static variables. Fixed size, known at load time.
- **Heap.** Dynamically allocated memory. Grows on `malloc`, shrinks on `free`.
- **Stack.** Function call frames. Grows on call, shrinks on return.


### Pattern


This layout is not a physical arrangement. No two of these regions have to be adjacent in DRAM. The layout is a *contract* between the OS and the process: "Your view of memory will look like this — a flat space from low to high addresses, with these regions in these positions."


The process need not know, and cannot observe, where these regions actually live in physical memory. It uses virtual addresses; the hardware translates them to physical addresses on every access.


### Definition: Address space


**Definition:** A process's *address space* is the set of all memory addresses the process is allowed to use, together with a mapping that tells the hardware where to find the data at each valid address. Every process has its own address space. Two processes may use the same virtual address and have it refer to entirely different physical locations — or to no physical location at all.


The address space is the abstraction. **Virtual memory** is the mechanism the OS and hardware use to implement it.


## 9.3 Three Goals of Memory Virtualization


Any solution to "many processes share one DRAM" must deliver three properties. If any of them fails, something important breaks.


### Goal 1: Transparency


The process should see a private, contiguous memory. It should not know, need to know, or be able to tell that its memory is shared with others, relocated by the OS, or backed by mechanisms more exotic than "bytes in DRAM."


*Without this mechanism, what breaks?* Every program would need to be rewritten for every machine and every set of co-resident processes. A program that said `load from address 0x1000` would have to be relinked depending on whether another program happened to be using physical address `0x1000` at the same time. Programming becomes impossible.


### Goal 2: Efficiency


Address translation happens on every memory reference — billions of times per second. If translation is slow, every program is slow. The system must translate addresses with *hardware-level* speed: nanoseconds, not microseconds. This means specialized hardware (we will meet the TLB in Chapter 12) and careful data structures (we will meet multi-level page tables in Chapter 13).


*Without this mechanism, what breaks?* The abstraction exists but is unusable. Imagine if every memory read took 100 extra nanoseconds. A tight loop that touches memory a billion times would lose 100 seconds to translation overhead alone. Programs would run at a fraction of hardware speed.


### Goal 3: Protection


Process A must not be able to read or write Process B's memory — and neither may read or write the kernel's memory. If a buggy or malicious program reads an address, it must touch only its own data, and only the regions of its own data it is allowed to touch (the stack should not be able to overwrite the code).


*Without this mechanism, what breaks?* Any program can corrupt any other program. A single buggy process can crash the entire system. A single malicious process can steal any other process's secrets. Modern computing — multi-user machines, web browsers running untrusted JavaScript, cloud VMs — depends on this.


### Common Misconception


*"Virtual memory is about swapping memory to disk."*


Swapping is one feature that virtual memory enables, and we will study it in Chapter 14. But the *core* purpose of virtual memory is not disk-backed memory — it is the three goals above. Even on a system with more DRAM than any process could use, virtual memory is essential because it provides transparency, speed, and protection. Swapping is a bonus.


## 9.4 What `malloc` Actually Returns


Let us return to the opening example. The program calls `malloc(sizeof(int))`, receives `0x55f3a1b4a2a0`, and writes `42`. What happens under the hood, and — crucially — what does *not* happen?


### Example: The life of an allocation


Step by step:


1. **`malloc` runs entirely in user space.** It consults the process's heap data structures (the C library's allocator maintains a free list). If there is space on the heap, `malloc` picks a chunk and returns a virtual address pointing into it.
2. **The virtual address is handed to the program.** The program stores the address in the variable `x`. So far, nothing has touched physical memory except the allocator's own bookkeeping.
3. **The program executes `*x = 42`.** This is a store instruction that the CPU issues to virtual address `0x55f3a1b4a2a0`.
4. **The memory hardware translates the virtual address to a physical address.** This is the step we will spend five chapters understanding.
5. **The value `42` lands in a physical DRAM cell** whose physical address is the translated one.


Notice what happened in step 2: `malloc` *promised* that `0x55f3a1b4a2a0` was usable, but it did not *bind* that address to any physical location. The binding is lazy. It might not be resolved until step 3, when the hardware asks, "where does `0x55f3a1b4a2a0` live?"


### Pattern: The promise


This pattern — allocate now, bind later — is a recurring theme in OS design. The OS makes promises (an address is valid; a file exists; a connection is open) but delays the physical work until the promise is cashed in. This is how the OS supports programs that *ask* for far more resources than the machine physically has: most of the asked-for resources are never used, and those that are used get bound to physical resources on demand.


### Definition: Lazy allocation


**Definition:** *Lazy allocation* (also called *demand paging* in the memory context) is the technique of creating a virtual resource without immediately binding it to a physical resource. The physical resource is assigned only when the program first uses the virtual one. If it never uses it, no physical resource is consumed.


We will see concrete mechanisms for lazy allocation in Chapter 14 (page faults).


## 9.5 A World Without Address Spaces


### Example: Early batch systems


In the 1950s, a computer typically ran one program at a time. The program sat at low addresses, the OS sat at some fixed high address, and there was no translation — a virtual address was a physical address. When the program finished, the operator loaded the next one.


This is trivial to understand but gives us nothing. There is no multiprogramming, no protection (a buggy program can overwrite the OS), no sharing, no swapping. If a program needs more memory than the machine has, it cannot run. If a program crashes mid-execution, the machine needs to be rebooted.


### Example: Static relocation


In the 1960s, OSes started running multiple programs. At load time, the OS rewrote every address in the program to place it at some available physical range. Program A is loaded at `0x10000`, Program B at `0x50000`. Every `jump` instruction in Program A is patched so its target is in the `0x10000` range.


This works — sort of. But it fails all three goals:


- **Transparency:** The program must be relinked for every layout; it cannot simply be copied and run.
- **Efficiency:** Rewriting every address in the binary at load time is slow.
- **Protection:** Nothing stops Program A from computing `0x50010` and writing there. Program B gets corrupted.


Modern systems use *dynamic* relocation — translation on every memory access, done by hardware — because the static version provides neither protection nor flexibility.


### Pattern


Each mechanism the OS introduces (static relocation, then base-and-bounds, then segmentation, then paging) is a partial answer. Each fixes one problem and leaves another. By Chapter 13, we will have a full solution: translation via per-process page tables. But first we walk the path historically, because each step illuminates why the final design looks the way it does.


## 9.6 The Cost of the Abstraction


The three goals pull against each other. Transparency and protection are satisfied by adding translation; translation is an extra step on every memory access, which hurts efficiency. Efficiency is satisfied by caching translations; caching opens the question of consistency when the mapping changes. Protection is satisfied by trapping illegal accesses; trapping opens the question of how to handle the trap without crashing the program unnecessarily.


Every design decision from here through Chapter 15 is about balancing these three goals.


### Common Misconception


*"Virtual memory slows programs down."*


In rare microbenchmarks that stress the memory system, yes — translation has a cost. But in practice, virtual memory makes programs *faster* overall, because it enables features (sharing, copy-on-write, demand paging) that would otherwise require expensive workarounds. The translation machinery (TLBs, prefetchers) is so well optimized that the measurable slowdown is usually under 1%.


The alternative — static relocation or no translation at all — is not faster. It is untenable.


## 9.7 Chapter Summary


- A *virtual address* is a number the program uses to refer to memory. It is not a physical DRAM location; the hardware translates it on every access.
- An *address space* is a process's private view of memory, consisting of text, data, heap, and stack regions, organized as a flat range from low to high addresses.
- *Virtual memory* is the mechanism the OS and hardware use to implement address spaces. Its three goals are **transparency, efficiency, and protection.** Every mechanism in the next six chapters serves one or more of these goals.
- Memory is allocated lazily: `malloc` returns a virtual address before any physical memory is bound to it. The binding happens on first use.
- Without address space abstraction, multiprogramming, protection, and flexible memory management are impossible. Static relocation is not a substitute.


In Chapter 10, we begin adding mechanism. The simplest form of address translation — base-and-bounds — relocates every memory access by a per-process offset. It gives us protection and transparency, but wastes enormous amounts of memory. Segmentation is the next refinement. The page fault story continues.


## 9.8 Exercises


### Concept Check


**Q1.** A process reads from virtual address `0x4000`. Is there data at physical address `0x4000`? Explain.


**Answer:** Not necessarily, and there usually is not. Virtual address `0x4000` maps to whatever physical address the OS and hardware have assigned for that region of this process's address space. It might be `0x800000` in DRAM. It might not yet be backed by any physical memory (the mapping is lazy). The whole point of virtualization is that the program's addresses are decoupled from physical locations.


**Q2.** Name the three goals of memory virtualization and state, in one sentence each, what breaks without them.


**Answer:**


- *Transparency:* Without it, programs cannot be written portably; every program must be aware of all other programs' memory layouts.
- *Efficiency:* Without it, translation overhead would dominate execution time and programs would run at a fraction of hardware speed.
- *Protection:* Without it, any bug or malicious action in one process can corrupt or spy on any other process, including the OS.


**Q3.** Why is `malloc`'s return value described as a "promise" rather than a "binding"?


**Answer:** `malloc` returns a virtual address without allocating physical memory for it. The address is guaranteed (by the OS and the allocator) to be valid — but no physical DRAM cell has yet been reserved. The physical binding occurs later, typically when the program first writes to the address and the hardware signals a page fault, which the OS handles by binding a physical page on demand.


**Q4.** In static relocation, the OS patches all addresses at load time. Name two properties of memory virtualization that static relocation fails to deliver.


**Answer:** Static relocation fails at *protection* (nothing prevents a process from computing an address outside its region and writing there) and at *efficiency in dynamic scenarios* (the binary cannot be moved once loaded, so the OS cannot compact memory or swap to disk without redoing the whole patch). It does provide a form of transparency at load time, but that transparency is one-shot and brittle.


### Application Problems


**Q5.** Two instances of the same program print the same value for `&#x26;main`. What does this tell you about virtual addresses? If the two programs share a physical page for their code segment, does that contradict your answer?


**Answer:** The identical printed value shows that `&#x26;main` is a virtual address — each process has its own address space, and both processes' copies of the text segment are mapped at the same *virtual* address. It does not contradict physical sharing: at the hardware level, both virtual addresses can translate to the *same* physical page (the OS shares read-only code pages across processes running the same binary). Virtual identity and physical identity are independent.


**Q6.** A malicious program wants to read another process's private data. Explain, using the three goals, which goal must hold and how.


**Answer:** The *protection* goal must hold. Each process's address space maps only its own regions to physical pages that hold its data. When the malicious program issues a load from a virtual address, the hardware consults *the malicious program's own mappings*, not the victim's. Any address the attacker can generate either maps to the attacker's own memory or is invalid (causing a trap). It cannot reach the victim's physical pages because the attacker's address space provides no mapping that names them.


**Q7.** A program calls `malloc(1 &#x3C;&#x3C; 30)` (one gigabyte). It then writes only to the first byte. Roughly how much physical memory is consumed? Why?


**Answer:** Roughly one page's worth (4 KB on typical systems), not one gigabyte. `malloc` returns a virtual address pointing to a region of one billion bytes that the OS *promises* is valid, but does not bind to physical memory. When the program writes the first byte, the hardware faults, and the OS binds a single physical page to the touched virtual page. The remaining gigabyte-minus-one-page is never touched and never backed by DRAM. This is lazy allocation in action.


**Q8.** Describe one practical situation in which the "promise" semantics of memory allocation is exploited deliberately, not merely tolerated.


**Answer:** Sparse data structures. A hash table might reserve 10 GB of virtual address space for its backing array, knowing that typical use will fill only 100 MB. Because of lazy allocation, only the pages actually touched consume physical memory. The program enjoys O(1) lookups without paying for unused buckets. Virtual memory size and physical footprint are decoupled.


### Think Deeper


**Q9.** Chapter 4 introduced limited direct execution: the OS lets the program run on the CPU directly, then reclaims control via traps and timer interrupts. Compare this to memory virtualization: the OS lets the program use memory directly, but with hardware translation and protection on every access. What is the common pattern, and why does the OS rely on it?


**Answer:** Both are examples of **hardware-assisted mediation.** The OS cannot afford to sit between the program and the resource on every access — the performance cost would be intolerable, because every memory reference or every CPU cycle would require a kernel entry. Instead, the OS configures the hardware (the interrupt vector, the page table base register) once, then steps aside. The hardware enforces the OS's policies at full speed on every access. The OS regains control only on exceptional events: a trap, a timer, an illegal memory access. This pattern is the defining technique of modern OS design: *set up, get out of the way, reassert when required.* Without it, efficiency (goal 2) is impossible.


**Q10.** The chapter claims that "virtual memory is not primarily about swapping to disk." But the term "virtual memory" is often used loosely to mean "memory backed by disk." Propose a better name for the abstraction and argue why precise terminology matters here.


**Answer:** A precise name would be *address space virtualization* or *memory translation.* The historical term "virtual memory" arose when the first implementations were motivated by extending RAM with disk, so the name fixated on that feature. But the abstraction — a private, translated address space per process — is what matters; disk backing is one optional mechanism.


Precise terminology matters because students and engineers often infer that "virtual memory is slow because of disk" or "if I have enough RAM I don't need virtual memory." Both are wrong. A machine with abundant DRAM still uses translation on every access to provide transparency and protection. Renaming the abstraction would make this clearer and prevent the conflation of the *abstraction* (address space) with one of its *optional features* (swapping). In this book we use *address space* and *virtual memory* interchangeably but always with the address space as the primary concept.

© Socratopia — socratopia.app← PreviousMultiprocessor SchedulingNext →Chapter 10. Base-and-Bounds and Segmentation•*The chapter's case for renaming virtual memory to address space virtualization is sharp — swapping is just one optional feature, not the point. Ready to meet base-and-bounds, the simplest translation hardware ever shipped?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10. Base-and-Bounds and Segmentation


## 10.1 The Simplest Possible Translation


We ended Chapter 9 with a promise and an unanswered question. The promise: `malloc` returned a virtual address `0x55f3a1b4a2a0`. The question: how does the hardware turn that virtual number into a physical DRAM cell, on every memory access, with no perceptible slowdown?


Before we reach the full answer (pages and page tables, Chapters 11-13), we take a simpler path — one that real hardware actually used from the late 1960s through the 1980s. This chapter covers two steps along the road:


1. **Base-and-bounds** (also called *dynamic relocation*): every virtual address is added to a per-process offset, and any address past the process's size triggers a trap.
2. **Segmentation**: three or four independent base-and-bounds pairs, one for each region of the address space (code, heap, stack).


Both mechanisms implement the three goals of Chapter 9 — transparency, efficiency, protection — but at different levels of ambition. Seeing what they achieve and where they fail motivates paging, which is how real systems do it today.


Plan B, the page-fault story, continues: we are still following `*x = 42` from the previous chapter. For now, imagine the hardware translates the virtual address through a base-and-bounds register pair. We will pull that assumption apart piece by piece.


## 10.2 Base-and-Bounds


### Example: One offset register


Consider a machine with 16 KB of DRAM. The OS loads a 4 KB process and places it at physical addresses `[32 KB, 36 KB)`. From the program's point of view, its own address space runs from virtual address `0` to `4 KB - 1`. From the hardware's point of view, the program actually sits at `32 KB` in physical DRAM.


The hardware has two special registers in the CPU, called the **memory management unit (MMU)**:


- **Base register:** holds `32 KB` (the start of this process's physical region).
- **Bounds register:** holds `4 KB` (the size of this process's address space).


On every memory access, the CPU performs:


```
if virtual_address >= bounds:
    raise protection fault (trap to OS)
physical_address = virtual_address + base
```


So when the program issues `load from 0x100`, the hardware checks `0x100 &#x3C; 0x1000` (4 KB), adds `0x8000` (32 KB), and fetches from physical `0x8100`.


### Pattern


Two register reads, one comparison, one addition — all in parallel inside the MMU, all on the CPU's critical path for memory access. The translation is fast enough that it does not show up as an extra cycle in the pipeline. This satisfies goal 2 (efficiency).


When a context switch happens, the OS reloads the base and bounds registers for the incoming process. That is all the per-process memory state the hardware needs. Two registers per process — a tiny overhead.


### Definition: Base-and-bounds translation


**Definition:** *Base-and-bounds* is a hardware translation mechanism in which each process is associated with two registers — a base and a bounds. Every virtual address is bounds-checked, then added to the base to produce the physical address. A process's address space is therefore a contiguous range `[base, base + bounds)` in physical memory.


### What goal 3 (protection) now looks like


Process A has base = `32 KB`, bounds = `4 KB`. Process B has base = `64 KB`, bounds = `8 KB`. When A is running, its MMU uses A's base and bounds. If A computes virtual address `0x5000` — which is past A's 4 KB bound — the hardware traps, and the OS terminates A with a segmentation fault. A cannot reach B's physical memory, because A cannot even produce a virtual address that would translate into B's region.


*Without base-and-bounds, what breaks?* A program that computes a wild pointer (from a buffer overflow, say) can write directly to another program's physical memory. Programs that are supposed to be isolated are not. The machine is insecure and unstable. Base-and-bounds is the first real answer to goal 3.


### Common Misconception


*"If every process has its own base and bounds, surely every process can expand at will — just increase the bounds register."*


No. The bounds register limits the process to `[base, base + bounds)` in *physical* memory. To grow the process's address space, the OS must either grow the bound (which requires that the following physical addresses be unused) or *move* the entire process to a new physical range and update the base register. Both are expensive. This limitation is one reason base-and-bounds is insufficient for modern systems — we will see why in 10.4.


## 10.3 Relocation in the OS


Base-and-bounds pushes most of the work to hardware, but the OS still has responsibilities:


1. **Allocating memory to a new process.** When `fork` creates a child, the OS must find a free physical range large enough to hold the child's address space. It maintains a free list of physical memory regions — a job that gets thorny when processes come and go at different sizes, creating *external fragmentation*.
2. **Reclaiming memory.** When a process exits, the OS returns its physical range to the free list.
3. **Switching base and bounds on context switch.** On every context switch, the OS saves the old process's base/bounds (usually they live in the PCB, Chapter 2) and loads the new process's values into the MMU.
4. **Handling traps.** When a process generates an out-of-bounds address, the CPU traps to the OS. The OS typically kills the offending process (SIGSEGV).


### Example: The fragmentation trap


Three processes run, each 4 KB, on a 16 KB machine. The OS places them at physical `[0, 4K)`, `[4K, 8K)`, `[8K, 12K)`. Free space: `[12K, 16K)`.


Process B exits, freeing `[4K, 8K)`. Now the free list has two holes: `[4K, 8K)` and `[12K, 16K)` — 8 KB free in total. A new 8 KB process arrives. It cannot fit, even though 8 KB is free, because no *contiguous* 8 KB range exists.


This is **external fragmentation**: memory broken into many small pieces, none individually large enough for a new arrival.


The OS can fix this by *compaction* — temporarily stopping all processes, moving them to eliminate the holes, and resuming — but compaction is expensive. Every process must pause; every byte must be physically copied; every base register must be updated. A machine serving real workloads cannot afford compaction often enough to keep fragmentation under control.


### Pattern


This is the first serious limitation of base-and-bounds. The mechanism is simple and fast, but the *allocation problem* it creates (find a contiguous physical range) is hard. Every real system that uses base-and-bounds ends up paying the fragmentation cost one way or another — either by wasting memory in holes, or by spending CPU time on compaction.


## 10.4 What Goes Wrong


Base-and-bounds satisfies the three goals of Chapter 9, but only barely. Three problems emerge in practice:


**Problem 1: Internal fragmentation.** The process's address space includes a potentially huge gap between the top of the heap and the bottom of the stack (recall the diagram in 9.2). The heap grows up, the stack grows down, and the unused middle region is wasted *physical* memory — because base-and-bounds gives the process a contiguous physical range equal to the full bounds, including the gap.


A program that declares a 4 KB stack and a 4 KB heap but anticipates an 8 KB growth window in the middle must reserve 16 KB of physical memory. 8 KB of that 16 KB is empty space — but it is "in use" from the system's point of view because it sits inside the process's bounds.


**Problem 2: External fragmentation.** We saw this in 10.3.


**Problem 3: Inflexibility.** A process cannot *share* code with another process (even identical programs) because sharing would require overlapping physical ranges, which base-and-bounds forbids. A process cannot easily *grow* its heap past the initial bounds, because the physical range beyond it may be occupied.


All three problems have one root cause: **the address space is a single contiguous physical range.** Relaxing that assumption — letting different regions of the address space live in *different* physical ranges — is the idea behind segmentation.


## 10.5 Segmentation: Several Bases and Bounds


### Example: Three segments


Give each process not one base-and-bounds pair but three: one for code, one for heap, one for stack.


```
Segment 0: code   base = 32K, bounds = 2K
Segment 1: heap   base = 48K, bounds = 2K  (grows up)
Segment 2: stack  base = 66K, bounds = 2K  (grows down)
```


When the program issues a virtual address, the hardware uses the top bits of the address to pick a segment, then applies that segment's base-and-bounds.


Virtual addresses are split:


```
┌──────────┬────────────────────────────┐
│ seg bits │ offset within segment      │
└──────────┴────────────────────────────┘
```


Say two bits for the segment number, the rest for offset. Virtual `0x0100` is segment 0 (code), offset `0x100`. Virtual `0x4080` is segment 1 (heap), offset `0x80`.


Translation per segment:


```
seg = top bits of virtual_address
offset = low bits of virtual_address
if offset >= bounds[seg]:
    trap
physical_address = base[seg] + offset
```


### Pattern


Segmentation is base-and-bounds *applied independently* to each region of the address space. The address space is no longer a single contiguous physical range — it is several, one per segment. Each region can be:


- placed anywhere in physical memory, independently of the others
- grown without moving the others
- shared with other processes (two processes can have the same base for their code segment)
- marked read-only (code) or read-write (heap, stack)


### Definition: Segmentation


**Definition:** *Segmentation* is a memory translation scheme that divides a process's address space into several variable-sized regions called *segments*. Each segment has its own base and bounds register, and translation selects the appropriate segment using bits from the virtual address. Segments can be relocated, grown, shared, and protected independently.


### The gap problem, solved


In the three-segment design, the huge gap between heap and stack is *not* backed by any physical memory. The heap segment occupies only as much physical memory as the heap needs; the stack segment only as much as the stack needs. The gap costs nothing. Internal fragmentation vanishes.


### The sharing problem, solved


If two processes run the same program, both can have their code segment base point to the *same* physical range (marked read-only in hardware). One copy of the code in physical memory, used by many processes. Segmentation makes this natural.


### Common Misconception


*"Segmentation eliminates fragmentation entirely."*


Internal fragmentation, yes. External fragmentation, no — in fact, segmentation makes external fragmentation *worse*. Instead of one allocation per process, the OS now makes several variable-sized allocations (one per segment), and each one must fit in a contiguous physical region. The OS spends more time managing a more fragmented free list. Compaction is still the only clean solution, and compaction is still expensive. Segmentation improves *internal* fragmentation at the cost of *external* fragmentation complexity.


## 10.6 Segment Fault Handling


When a program accesses an invalid address, the hardware traps. Historically, this trap's name was *segmentation fault* — a name that survives to the present on Unix systems even though modern Unix uses paging, not segmentation.


### Example: A stack overflow


A deep recursion drives the stack pointer below the stack segment's lower bound (recall the stack grows down). The CPU issues a load from the offending address. The MMU checks: segment 2 (stack), offset is negative relative to the segment start. Out of bounds. Trap.


The OS receives the trap. It could do several things:


- kill the process (the default for SIGSEGV)
- if the access was *almost* in bounds, try to grow the stack segment and retry
- if the process is allowed to grow, update the bounds register and return


Handling stack growth is a classic case: most of the time, the stack has room, but occasionally a program's recursion depth exceeds the initial bound. A polite OS grows the segment rather than killing the process.


### Pattern


The OS responds to protection faults by deciding whether to kill, to repair, or to grow. The distinction between "bug" and "growth" cannot be made by hardware alone; the OS has policy, the hardware has mechanism.


## 10.7 Why Segmentation Is Not Enough


Segmentation solved the gap problem but inherited external fragmentation. It also introduced a new difficulty:


**Variable-sized allocations.** Each segment has a different size. The OS free list must support arbitrary-sized requests and arbitrary-sized frees. Finding a best-fit or first-fit segment is a nontrivial allocation problem. Fragmentation accumulates over time — the free list splinters into many small, unusable holes.


**Shared libraries.** Two processes can share one code segment if both use identical code. But modern programs use many shared libraries, each a distinct region of memory. Segmenting a process into 50 different library segments is unwieldy; segment registers (historically) were a scarce hardware resource.


**Large sparse address spaces.** 64-bit processes routinely have 256 TB of virtual address space, most of it unused. Segmentation requires each allocated region to be contiguous in *physical* memory. That model does not fit modern usage.


Pages — the mechanism we introduce in Chapter 11 — solve these problems by using *fixed-size* allocations. Fixed-size means no external fragmentation of physical memory (only internal fragmentation, bounded at half a page per segment). Fixed-size means fast allocation (a bit-map of free pages, O(1) allocation). Fixed-size means simple sharing (map two virtual pages to one physical page). Paging is not obviously simpler at first glance — we pay with a table of mappings per process, which can be large — but it wins overwhelmingly in practice.


## 10.8 Chapter Summary


- *Base-and-bounds* translates virtual addresses to physical by adding a per-process offset and checking a per-process size. Two registers suffice. It gives protection and transparency, but imposes a contiguous physical layout per process.
- *Internal fragmentation* is the unused space inside an allocation (e.g., the gap between heap and stack). *External fragmentation* is the unused space outside all allocations (the holes between them).
- *Segmentation* gives each region of the address space (code, heap, stack) its own base and bounds. It eliminates the internal gap, supports sharing, and allows region-specific protection.
- Segmentation worsens external fragmentation, because the OS must allocate variable-sized pieces of physical memory.
- Both mechanisms translate fast (goal 2) and protect (goal 3). Both struggle to provide flexibility — which is why real systems move to paging.


The page fault story continues in Chapter 11. The key idea: break physical memory into fixed-size slots (*page frames*) and the virtual address space into fixed-size *pages*. Map any virtual page to any physical frame, and keep the mapping in a per-process *page table*. This is the foundation of modern virtual memory.


## 10.9 Exercises


### Concept Check


**Q1.** Base-and-bounds uses two registers per process. Name them and what each represents.


**Answer:** The *base register* holds the physical address at which the process's address space begins. The *bounds register* holds the size of the process's address space (or, equivalently, the largest valid virtual address + 1). The hardware computes `physical = virtual + base` and checks `virtual &#x3C; bounds`.


**Q2.** Define internal fragmentation and external fragmentation, and give one example of each.


**Answer:**


- *Internal fragmentation:* unused space inside an allocation. Example: a process with a 4 KB heap and 4 KB stack is given a 16 KB bounds, with 8 KB of the middle gap sitting in the process's physical range but unused.
- *External fragmentation:* unused space outside all allocations, split into holes too small to satisfy new requests. Example: after three 4 KB processes come and go in a 16 KB machine, two separate 4 KB holes remain, but a new 8 KB process cannot fit.


**Q3.** In segmentation, what information in the virtual address selects which segment is being accessed?


**Answer:** The top bits of the virtual address encode the segment number. The remaining bits encode the offset within the selected segment. The hardware uses the segment bits to pick the corresponding (base, bounds) pair and applies them to the offset.


**Q4.** Why does segmentation support code sharing while base-and-bounds does not?


**Answer:** Base-and-bounds requires each process's *entire* address space to occupy a single contiguous physical range, so two processes cannot share one region without sharing *everything*. Segmentation gives each region its own base register, so two processes can independently point their code-segment base to the same physical range (marked read-only) while their heap and stack segments remain private.


### Application Problems


**Q5.** A machine uses base-and-bounds with base = `0x10000` and bounds = `0x4000`. A process issues loads at virtual addresses `0x0100`, `0x3FFF`, and `0x5000`. For each, give the physical address or describe the trap.


**Answer:**


- `0x0100`: within bounds (`&#x3C; 0x4000`). Physical = `0x0100 + 0x10000 = 0x10100`.
- `0x3FFF`: within bounds (`0x3FFF &#x3C; 0x4000`). Physical = `0x3FFF + 0x10000 = 0x13FFF`.
- `0x5000`: out of bounds (`0x5000 >= 0x4000`). Hardware traps; OS handles (typically SIGSEGV).


**Q6.** A segmented machine uses 14-bit virtual addresses with the top 2 bits selecting among four segments. Segment 1 has base = `0x40000` and bounds = `0x800`. A process accesses virtual address `0x4040`. Give the segment number, offset, and physical address.


**Answer:** `0x4040` in 14 bits is `01 00 0000 0100 0000`. Top 2 bits `01` select segment 1. Offset is `0x040` (the bottom 12 bits). Since `0x040 &#x3C; 0x800`, the access is in bounds. Physical address = `0x40000 + 0x040 = 0x40040`.


**Q7.** Recall `fork` from Chapter 3. Under base-and-bounds, what must the OS do to create a child process's memory? Under segmentation? Under what circumstances could the OS avoid copying entirely?


**Answer:**


- *Base-and-bounds:* allocate a new contiguous physical range equal to the parent's bounds, copy the parent's entire address space byte-by-byte into it, and set the child's base/bounds to the new range.
- *Segmentation:* allocate physical ranges for each segment (code, heap, stack) that the child needs private. The code segment, being read-only, can be *shared* — the child's code-segment base points to the same physical range as the parent's.
- *Copy-avoidance:* read-only segments can always be shared. For writable segments, OSes use *copy-on-write*: both processes share physical pages until one writes, at which point the OS traps, copies the page, and updates the writer's mapping. Copy-on-write requires fine-grained protection, which base-and-bounds and segmentation handle only coarsely (per segment). Paging handles copy-on-write naturally (per page) — another reason modern systems use paging.


**Q8.** Consider a system running 20 processes, each with a code segment of 1 MB, a heap of varying size, and a stack of 64 KB. Assume 30% of processes run the same program. Compare the total physical memory required under (a) base-and-bounds with no sharing, (b) segmentation with code sharing. Use a heap size of 2 MB per process for estimation.


**Answer:**


- *(a) Base-and-bounds.* Each process occupies a contiguous physical range large enough for code + heap + stack = 1 MB + 2 MB + 64 KB ≈ 3.07 MB. No sharing possible. Total = 20 × 3.07 MB ≈ 61.4 MB.
- *(b) Segmentation with code sharing.* 30% × 20 = 6 processes share one 1 MB code segment (one copy). The other 14 run distinct programs, one 1 MB code segment each = 14 MB. All 20 processes have private 2 MB heap + 64 KB stack = 20 × 2.06 MB ≈ 41.2 MB. Total = 1 + 14 + 41.2 ≈ 56.2 MB.


Segmentation saves roughly 5 MB in this example, and the relative savings grow as more processes share code (e.g., web browsers, shells, standard libraries).


### Think Deeper


**Q9.** External fragmentation is sometimes resolved by compaction: the OS pauses all processes, moves them to eliminate holes, and resumes. Under base-and-bounds, compaction requires only updating each process's base register. Why, under segmentation, is compaction still only register-updates (not a rewrite of pointers), even though a process now has several bases? And why, despite this, is compaction nonetheless harder under segmentation than under base-and-bounds?


**Answer:** *Why it is still register-updates:* Every pointer in the program is a *virtual* address, not a physical one. Translation happens in hardware on every access. If the OS moves a segment from physical range X to physical range Y, it need only update that segment's base register — all the pointers in the program still name the same virtual addresses and will now translate to the new physical location. The program is unaware of the move.


*Why it is still harder:* Under base-and-bounds, each process has one contiguous range to move. The free-list model is "N processes, N ranges." Under segmentation, each process has K segments, each a separately-movable range. The free-list model becomes "N × K ranges." The allocator must juggle many more pieces, and the choices interact: moving process A's heap might free a hole that process B's stack could use, but moving process A's heap requires updating only A's heap-segment base while all other pointers into A's heap (stack locals, global pointers) go through that register and work unchanged. The *mechanics* of compaction remain simple; the *scheduling* of what to move where becomes combinatorially harder.


**Q10.** The chapter asserts that fixed-size allocations (pages, coming in Chapter 11) solve external fragmentation but cause internal fragmentation. Reason from first principles: why is fixed-size internal fragmentation *bounded* while variable-size external fragmentation is *unbounded*? How does this trade-off shape modern memory design?


**Answer:** *Fixed-size internal fragmentation is bounded.* If pages are 4 KB, each process wastes at most 4 KB - 1 bytes per allocated region (the unused tail of the last page). If a process has R regions, waste is at most `R × (4 KB - 1)`. This is a constant factor of the number of regions, not the memory footprint. On a large machine with gigabytes of memory, the waste is rounding error.


*Variable-size external fragmentation is unbounded.* A classic result: under worst-case allocation patterns, external fragmentation can approach 50% of memory — half the machine's RAM lies in unusable holes. Even under reasonable workloads, fragmentation grows over time and can only be reclaimed by compaction. There is no a priori bound as a function of the number of processes or their sizes.


*How this shapes design:* Modern systems universally use fixed-size pages (typically 4 KB, with 2 MB and 1 GB "huge pages" for special cases). The internal fragmentation is accepted as a small, predictable cost. The payoffs — constant-time allocation, no compaction, simple sharing, simple swapping — are decisive. Even specialized systems like real-time OSes, which care about worst-case latency more than average performance, overwhelmingly choose paging, because *any* allocation mechanism that can fail due to fragmentation is incompatible with worst-case guarantees. The page-fault story continues with this insight in hand.

© Socratopia — socratopia.app← PreviousChapter 9. The Address Space AbstractionNext →Chapter 11. Introduction to Paging•*The closing argument — fixed-size waste is bounded, variable-size fragmentation is not — basically explains why the whole industry picked paging. Want to open Chapter 11 together and see paging up close?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11. Introduction to Paging


## 11.1 From Variable Sizes to Fixed Sizes


At the end of Chapter 10, we were stuck. Base-and-bounds gave protection but wasted huge amounts of physical memory to the gap between heap and stack. Segmentation plugged the gap but made external fragmentation worse, because the OS now allocated several variable-sized chunks per process and the free list splintered over time.


What if we stopped using variable-sized chunks altogether?


Break the virtual address space into fixed-size pieces — **pages**. Break physical memory into same-size pieces — **page frames**. Map any virtual page to any physical frame, independently. The mapping lives in a per-process table called a **page table**.


That is the idea. It sounds almost naive. It is — and yet it solves every problem base-and-bounds and segmentation couldn't. External fragmentation of physical memory vanishes, because every allocation is the same size. Internal fragmentation is bounded by at most one page per region. Sharing, copy-on-write, swapping, and protection all fall out cleanly.


The cost is real: the page table itself takes memory, and address translation now requires an extra lookup on every memory reference. Chapter 12 will show how TLBs make translation fast. Chapter 13 will show how multi-level tables keep the table itself small. For now, we focus on the mechanism.


Plan B continues: our virtual address `0x55f3a1b4a2a0` from `*x = 42` is now a page-structured address. Let us see what that means.


## 11.2 Pages and Frames


### Example: A tiny machine


Consider a machine with:


- 64 bytes of virtual address space per process (6-bit virtual addresses)
- 128 bytes of physical memory (7-bit physical addresses)
- 16-byte pages


The virtual address space breaks into 64 / 16 = **4 virtual pages**: VPN 0, 1, 2, 3. Physical memory breaks into 128 / 16 = **8 physical frames**: PFN 0, 1, 2, ..., 7.


Suppose the OS maps:


- VPN 0 → PFN 3
- VPN 1 → PFN 7
- VPN 2 → PFN 5
- VPN 3 → PFN 2


The process's view is a flat 64-byte address space. Under the hood, its memory is scattered across four separated 16-byte frames in physical memory.


### Pattern


Each virtual address decomposes into two parts:


```
6-bit virtual address
┌──┬──┬────────────┐
│VPN │   offset    │
└────┴─────────────┘
  2 bits  4 bits
```


- The top bits select the **virtual page number** (VPN).
- The low bits are the **offset within the page**.


Translation replaces the VPN with the corresponding PFN, leaving the offset unchanged. Physical address = (PFN × page size) + offset.


### Definition: Paging


**Definition:** *Paging* is a memory translation scheme that divides the virtual address space into fixed-size *pages* and physical memory into same-size *page frames*. Each process has a *page table* — a mapping from virtual page number to physical frame number. Translation replaces the VPN with the PFN and passes the offset through unchanged.


### Example: A translation


Our process issues a load from virtual address `0x15` (binary `010101`). Splitting: VPN = `01` (decimal 1), offset = `0101` (decimal 5).


Look up VPN 1 in the page table: PFN 7. Physical address = 7 × 16 + 5 = `117` (binary `1110101`). The hardware fetches from physical byte 117.


The program said `0x15`. The DRAM chip got `0x75`. The translation is invisible.


## 11.3 The Page Table


Each process has its own page table. Logically it is an array indexed by VPN, returning the PFN and a handful of flags.


### Example: A page table entry (PTE)


A typical 32-bit PTE might contain:


```
┌──────────────────────────┬──┬──┬──┬──┬──┬──┬──┬──┐
│      PFN (20 bits)       │P │W │U │A │D │PS│...│V │
└──────────────────────────┴──┴──┴──┴──┴──┴──┴──┴──┘
```


Some typical flags:


- **V (valid):** is this mapping usable? If V = 0, any access to this VPN traps.
- **W (write):** is write allowed? If W = 0, any write traps.
- **U (user):** is user-mode access allowed? If U = 0, the kernel can access but user code cannot.
- **A (accessed):** set by the hardware whenever the page is read; used by replacement policies.
- **D (dirty):** set by the hardware whenever the page is written; tells the OS whether the page must be written back to disk before eviction.
- **P (present):** is the page resident in physical memory or swapped out? (We will meet this flag again in Chapter 14.)


The flags turn the page table into a protection mechanism as well as a translation mechanism. Goal 3 of Chapter 9 — protection — is enforced at the *page* granularity, which is much finer than the segment granularity of Chapter 10.


### Pattern


Every memory access is gated by a PTE lookup that produces *both* a physical address and a permission check. If the check fails, the hardware traps to the OS. The OS decides whether the trap is a real error (kill the process) or an opportunity (allocate a physical frame, set V = 1, return) — as we will see in Chapter 14.


### Common Misconception


*"The page table is stored in the MMU."*


No. On a 32-bit system with 4 KB pages, a linear page table has `2^20 = 1,048,576` entries. At 4 bytes each, that's 4 MB *per process*. There is no way to store 4 MB in the MMU. The page table lives in DRAM. A special register — often called **CR3** on x86, the **page table base register (PTBR)** — holds the *physical address* of the page table in memory. Translation follows that pointer into DRAM to find the PTE for the current access.


This means every memory access the program makes is preceded by a DRAM access to read the PTE. Without further tricks, paging would double memory traffic. Chapter 12 (the TLB) eliminates almost all of that overhead.


## 11.4 How Translation Works


Step-by-step, on every memory reference:


1. **Extract VPN and offset.** Split the virtual address using the page size.
2. **Find the PTE.** PTE address = PTBR + (VPN × PTE size).
3. **Read the PTE from memory.** Check flags. If V = 0 or permissions fail, trap.
4. **Extract PFN.** Concatenate PFN with offset to get physical address.
5. **Issue the memory access** to physical address.


Steps 2-3 are where paging differs from base-and-bounds: the translation requires a memory access of its own. Every program access becomes *two* memory accesses in the underlying hardware.


### Example: Trace a virtual read


Machine: 16-bit virtual addresses, 16-bit physical addresses, 1 KB pages (10-bit offset, 6-bit VPN → 64 virtual pages). Program issues `load r1, [0x2048]`.


- VPN = `0x2048 >> 10` = `0x08`.
- Offset = `0x2048 &#x26; 0x3FF` = `0x048`.
- PTE for VPN `0x08` lives at PTBR + 8 × (PTE size). Say PTBR = `0x4000` and PTE size = 4 bytes. PTE address = `0x4020`.
- Hardware reads 4 bytes from `0x4020`. PTE says V = 1, W = 0, PFN = `0x2A`.
- The instruction is a load (read), not a write. W = 0 is fine. Permission check passes.
- Physical address = (`0x2A` &#x3C;&#x3C; 10) | `0x048` = `0xA848`.
- Hardware fetches from physical `0xA848` and places the result in `r1`.


This took two DRAM trips: one for the PTE, one for the data.


## 11.5 Page Size Matters


Why pick 4 KB? Why not 64 bytes? Why not 4 MB?


### Smaller pages


- *Pros.* Less internal fragmentation. A process that uses 5 KB of memory has at most 4 KB of waste with 4 KB pages, but would have almost zero waste with 64-byte pages.
- *Cons.* More entries in the page table. 4 GB of virtual memory at 64-byte pages = 64 million entries, versus 1 million at 4 KB. The table itself starts to eat memory.


### Larger pages


- *Pros.* Fewer entries in the page table. 4 GB at 4 MB pages = 1024 entries. The table is tiny.
- *Cons.* More internal fragmentation. A process using 5 KB of memory wastes the rest of a 4 MB page.


4 KB emerged as a reasonable compromise in the 1970s and stuck. Modern systems additionally support *huge pages* (2 MB, 1 GB on x86-64) for workloads that benefit: databases, virtual machines, scientific computing. The same hardware can use both sizes simultaneously, selecting size per mapping.


### Common Misconception


*"A smaller page size is always more efficient because it wastes less memory."*


Only if you look at internal fragmentation alone. Smaller pages also mean more PTEs, more TLB entries (Chapter 12), more table walks on TLB misses, and more bookkeeping when swapping. For typical workloads, 4 KB comes out ahead of both extremes. The efficiency of a memory system depends on the balance of many factors, not any single one.


## 11.6 What Paging Buys Us


With paging we get all three goals of Chapter 9:


- **Transparency.** The process sees a contiguous address space. The hardware hides the scatter.
- **Efficiency.** (With TLBs — Chapter 12 — which are essential. Without them, paging would double memory traffic.)
- **Protection.** Per-page permission bits. Each page can be read-only or read-write, kernel-only or user-accessible, executable or not. The process cannot forge a PTE, because PTEs live in the kernel's memory and are referenced through the PTBR, which only the kernel can set.


We also get capabilities that base-and-bounds and segmentation could not offer cleanly:


- **Fine-grained sharing.** Map two processes' VPNs to the same PFN, and they share that page. Shared libraries, shared memory regions, copy-on-write forks — all built from this primitive.
- **Sparse address spaces.** A 64-bit process uses a few gigabytes of actual memory scattered across 256 TB of virtual address space. Without pages, the gaps would be impossible to represent efficiently. With pages, unused regions simply have no PTE (or a PTE with V = 0), and cost nothing.
- **Swapping.** Set V = 0 on a page, evict its frame to disk, and reclaim the frame. Later, when the process accesses the page, a fault tells the OS to read it back. The process is unaware. (Chapter 14.)
- **Lazy allocation.** `malloc` returns a virtual address. The OS allocates no physical frame until the first write to that page faults. (Chapter 14.)


### Pattern


The crucial abstraction step is that paging *decouples the size of the virtual address space from the amount of physical memory*. A process can have a 64 TB virtual address space on a machine with 16 GB of RAM, because the mapping is partial — most pages have no mapping, and physical memory is consumed only by pages that are actually used.


Base-and-bounds and segmentation coupled these sizes. A process could not have more virtual memory than physical memory assigned to it, because the two were the same thing.


## 11.7 The Costs


Paging's costs are mostly absorbed by future chapters, but worth naming now:


1. **Table space.** A single-level linear page table for a 32-bit address space with 4 KB pages is 4 MB per process. On a machine with 100 processes, that's 400 MB just for page tables. Chapter 13 introduces multi-level tables, which cut this to kilobytes per process.
2. **Translation latency.** Every access is a PTE lookup plus the data access. Without caching, this doubles memory traffic. Chapter 12 (TLBs) caches PTEs and brings the common case down to near zero overhead.
3. **OS bookkeeping.** The OS maintains per-process page tables, a free list of physical frames, a data structure mapping physical frames back to owners (for eviction), and code to handle page faults. Chapter 14 digs into this.


All three costs are manageable. None is zero. Every choice in the page-table design trades some of these off against the others.


## 11.8 Chapter Summary


- *Paging* divides the address space into fixed-size pages and physical memory into same-size frames. A per-process *page table* maps VPN → PFN.
- A *page table entry (PTE)* holds the PFN along with protection and status bits: valid, writable, user, accessed, dirty, present.
- Translation splits a virtual address into VPN and offset, looks up the PTE (in DRAM, via the page table base register), checks permissions, replaces VPN with PFN, and passes offset through unchanged.
- Paging solves external fragmentation (all allocations are the same size) and enables fine-grained sharing, sparse address spaces, and lazy allocation.
- Naive paging costs table space and doubles memory traffic. Chapters 12 and 13 reduce both costs to near-zero in the common case.


Chapter 12 introduces the **translation lookaside buffer (TLB)**: a small, fast, fully-associative cache of recent PTEs inside the MMU. The TLB is not an optimization — without it, paging is too slow to be usable. The page fault story continues with a focus on *how translation gets fast.*


## 11.9 Exercises


### Concept Check


**Q1.** Define virtual page number (VPN), physical frame number (PFN), and page offset. How are they related during translation?


**Answer:** A *virtual page number* is the upper bits of a virtual address that name which page the access falls into. A *physical frame number* is the upper bits of a physical address naming which frame in physical memory. The *page offset* is the lower bits, identifying a byte within a page. Translation replaces the VPN with the PFN (found in the page table) and keeps the offset unchanged. Physical address = PFN × page_size + offset.


**Q2.** What is a page table? Where is it stored, and how does the hardware find it?


**Answer:** A page table is a per-process array that maps VPN → (PFN + flags). It is stored in physical memory. The hardware finds it through the *page table base register* (PTBR, called CR3 on x86), which holds the physical address of the currently running process's page table. On a context switch, the OS changes the PTBR to point to the new process's page table.


**Q3.** List three flags commonly found in a PTE and what each one means.


**Answer:**


- *Valid (V):* whether this mapping is usable. If V = 0, any access to this VPN causes a trap.
- *Writable (W):* whether writes are permitted. A W = 0 page is read-only; writes trap.
- *User (U):* whether user-mode code can access this page. Kernel pages have U = 0; attempted user access traps. Other common flags include dirty, accessed, and present.


**Q4.** Why does paging eliminate the external fragmentation problem of segmentation?


**Answer:** Every allocation is the same size — one page frame. The free list of physical frames is homogeneous: a bitmap or simple stack suffices, and any free frame fits any request. There are no holes of the wrong size, because the allocator does not deal in variable sizes at all.


### Application Problems


**Q5.** A system uses 16-bit virtual addresses and 256-byte pages. How many virtual pages are there? How many offset bits does a virtual address contain?


**Answer:** Offset bits = log₂(256) = 8. VPN bits = 16 − 8 = 8. Number of virtual pages = 2⁸ = 256.


**Q6.** On the same system, physical memory is 32 KB. How many physical frames are there? How many bits in a PFN?


**Answer:** Frames = 32 KB / 256 B = 128. PFN bits = log₂(128) = 7. A physical address is PFN (7 bits) + offset (8 bits) = 15 bits, matching 32 KB.


**Q7.** Given the following tiny page table (VPN → PFN, with all valid):


```
VPN 0 → PFN 4
VPN 1 → PFN 2
VPN 2 → PFN 7
VPN 3 → PFN 1
```


and a 16-byte page size (4-bit offset, 2-bit VPN, 6-bit virtual addresses), translate the virtual addresses `0x00`, `0x1A`, `0x23`, `0x3F`.


**Answer:**


- `0x00` = `00 0000`: VPN 0, offset 0. PFN 4, physical = 4 × 16 + 0 = `64` (`0x40`).
- `0x1A` = `01 1010`: VPN 1, offset 10. PFN 2, physical = 2 × 16 + 10 = `42` (`0x2A`).
- `0x23` = `10 0011`: VPN 2, offset 3. PFN 7, physical = 7 × 16 + 3 = `115` (`0x73`).
- `0x3F` = `11 1111`: VPN 3, offset 15. PFN 1, physical = 1 × 16 + 15 = `31` (`0x1F`).


**Q8.** In Chapter 3, `fork` created a child process. Under segmentation (Chapter 10), forks required copying segments. Under paging, the OS can implement `fork` with *copy-on-write*: share all pages read-only, and copy a page only when one of the two processes writes it. Describe how the W and V flags, plus a fault handler, implement this.


**Answer:** On `fork`, the OS creates a new page table for the child and copies all PTEs from the parent — but marks every PTE in *both* tables with W = 0 (even though the underlying pages were originally writable). Physical frames are now shared between parent and child. Reads work normally in both processes.


When either process writes, the hardware checks W = 0 and traps to the OS. The OS recognizes this as a copy-on-write trap (not a permission error), allocates a new physical frame, copies the source frame's contents into it, updates the faulting process's PTE to point at the new frame with W = 1, and resumes the process. The other process still points at the original frame, also now with W = 1 (since it is no longer shared). Subsequent writes by either process proceed at full speed. Unmodified pages remain shared forever — which is the common case for program code and most read-only data. This makes `fork` cheap even for large processes.


### Think Deeper


**Q9.** Paging doubles memory traffic by inserting a PTE read before each data access. Why is this not catastrophic in practice, given that it would be in theory? (Anticipate the TLB of Chapter 12 without requiring its details.)


**Answer:** Because programs exhibit **locality**: they access a small number of pages repeatedly in a short time window. If a small hardware cache holds the most recently used PTEs — the TLB — then the *second* access to a given page finds the translation already cached and incurs no DRAM overhead. Measured hit rates on real workloads are typically 99%+ for a TLB of a few hundred entries. The amortized cost of translation is therefore a small fraction of 1% of a memory access, not 100%.


The deeper point: paging works because translation is highly repetitive on the timescale of execution. The *same* VPN is translated billions of times per second. Caching the translation is not a minor optimization — it is what makes the abstraction viable. Without the TLB, paging would indeed double memory traffic and halve program speed; with the TLB, the overhead vanishes into noise.


**Q10.** Chapter 10 argued that internal fragmentation under fixed-size allocation is *bounded*. Give a precise bound for paging with page size `P` bytes and `R` distinct memory regions per process. Then argue why this bound is acceptable on modern machines with multi-gigabyte RAM, even though it grows with region count.


**Answer:** *The bound.* Each region wastes at most the unused tail of its last page. That is at most `P − 1` bytes. With `R` regions per process, total waste per process is at most `R × (P − 1)`. With `N` processes, system-wide waste is at most `N × R × (P − 1)` bytes.


*Why it is acceptable.* Take realistic numbers: `P = 4096`, `R ≈ 10` (code, data, bss, heap, stack, a few mmapped regions), `N = 1000` processes (a busy server). Upper bound on waste = 1000 × 10 × 4095 ≈ 40 MB. On a machine with 32 GB of RAM, that's 0.1%.


The bound grows with region count, but region count is itself bounded by program complexity, not by how much memory the program uses. A 10 GB process has the same `R` as a 10 MB process. Fragmentation is therefore *independent of working set size*, which is the essential property — unlike external fragmentation, which scales with the number and variability of live allocations.


This is the central reason modern systems adopt fixed-size pages despite the internal waste. Predictable, small, constant-factor overhead is compatible with every scale of memory; unpredictable, workload-dependent external fragmentation is not.

© Socratopia — socratopia.app← PreviousChapter 10. Base-and-Bounds and SegmentationNext →Chapter 12. Faster Paging with TLBs•*Paging delivers transparency, protection, and (with TLBs) efficiency — but leaves two costs on the table: the page table eats memory, and every translation requires an extra memory trip. Chapters 12 and 13 fix those costs respectively; the mechanism itself is now in place. Worth pausing to appreciate: external fragmentation just disappeared.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12. Faster Paging with TLBs


## 12.1 Paging Is Too Slow


Chapter 11 left us with a working address translation scheme. Every virtual access becomes a PTE lookup in DRAM followed by the actual data access. Two memory trips per reference. In the absence of any optimization, paging *doubles* memory traffic.


Modern CPUs issue roughly one memory reference per nanosecond on average. A DRAM access costs 50-100 nanoseconds. A program doing 10⁹ memory references per second would stall an extra 50-100 seconds for translation alone — in each second of wall time. The arithmetic is impossible; paging, as described, cannot coexist with fast execution.


The solution has been sitting in hardware since the late 1960s: cache the results of translation. A small hardware cache — the **translation lookaside buffer (TLB)** — holds recently used VPN → PFN mappings inside the MMU, so the common case avoids the PTE lookup entirely.


Plan B continues. Our memory reference `*x = 42` issues a virtual address — and from here on, the reference can follow one of two paths.


- **Fast path (TLB hit):** translation completes in one cycle, the data access proceeds, the whole reference costs ~1 cycle plus the DRAM access. This is the common case on workloads with locality.
- **Slow path (TLB miss):** the MMU walks the page table in memory, installs the translation, and retries. The walk cost dominates; on x86-64 it is several hundred cycles.


This chapter builds the fast path and characterizes when it applies. Chapter 13 refines the page-table layout that the miss path must walk; Chapter 14 handles the sub-case where the target page is not even present in memory (page fault). Read Ch.12-14 together and the full story of `*x = 42` — hit, miss with walk, fault with disk read — becomes one tree, not three disconnected scenarios.


## 12.2 What a TLB Is


### Example: A simple TLB


Think of a TLB as a tiny, fast, fully-associative table inside the CPU's MMU. A typical configuration:


- 64 to 1024 entries
- Fully associative (any entry can hold any VPN → PFN mapping)
- Access time: 1 CPU cycle (compared to ~100 cycles for a DRAM PTE read)


Each TLB entry holds:


```
┌──────┬──────┬───────────────────────┐
│ VPN  │ PFN  │ flags (V, W, U, ...)  │
└──────┴──────┴───────────────────────┘
```


### Pattern


On a memory access, the MMU first looks up the VPN in the TLB:


- **Hit:** the TLB returns the PFN and flags in 1 cycle. Hardware checks permissions, forms the physical address, and issues the data access. No DRAM PTE read.
- **Miss:** the MMU (or, on some architectures, the OS) walks the page table in DRAM, finds the PTE, installs it in the TLB (evicting some older entry), and retries the access. Extra cost: one DRAM read.


### Definition: Translation lookaside buffer (TLB)


**Definition:** A *translation lookaside buffer* is a small, fast, fully-associative hardware cache inside the MMU that stores recently used virtual-to-physical address translations. On a memory access, the hardware looks up the VPN in the TLB; a hit yields the translation immediately, and a miss requires consulting the page table in DRAM to populate the TLB.


### Why fully associative


If the TLB were direct-mapped (each VPN indexes a fixed slot), two hot VPNs that mapped to the same slot would keep evicting each other — a conflict miss storm. Full associativity means any VPN can live in any slot, so the replacement policy decides eviction based on recency or frequency rather than address arithmetic. TLBs stay small (hundreds of entries) partly because fully associative hardware is expensive to build larger.


## 12.3 Why the TLB Works: Locality


The TLB is not magic. It works because programs exhibit **locality**: they reuse the same addresses, and nearby addresses, in short time windows.


### Example: A loop over an array


Consider:


```
int sum = 0;
for (int i = 0; i &#x3C; 1000; i++) {
    sum += a[i];
}
```


Suppose `a` is an array of 1000 integers (4000 bytes), stored contiguously starting at virtual address `0x4000`. Page size: 4096 bytes. The array occupies pages at VPN = `0x4` and possibly VPN = `0x5`.


First iteration, `a[0]` at VPN `0x4`: TLB miss, page table walk, install VPN `0x4`.
Second iteration, `a[1]` at VPN `0x4`: TLB hit.
... 1021 more iterations, all TLB hits on VPN `0x4` (1024 integers fit in a 4 KB page).
If `a` crosses into VPN `0x5` at some point, one more miss, then hits all the way.


Out of 1000 memory references, perhaps 2 were TLB misses. Hit rate: 99.8%. This is **spatial locality**: consecutive array accesses use the same page.


### Example: A repeated function call


A program calls `strcmp()` a million times. The code of `strcmp` is on, say, one page. The stack frame where `strcmp`'s locals live is on another. That's two PTEs consulted for the function's duration. If the TLB holds both across calls (it usually does — they are hot entries, unlikely to be evicted), every call after the first is pure TLB hits. This is **temporal locality**: the same pages are accessed again and again.


### Pattern


Workloads differ, but the vast majority of programs are dominated by a small number of hot pages. A TLB with a few hundred entries captures essentially all of them. Hit rates of 99%+ are routine in production workloads; even 99.9% is common for tight loops.


### Common Misconception


*"A bigger TLB always gives better performance."*


TLB size has diminishing returns. Going from 64 to 256 entries often cuts miss rate by 90%. Going from 256 to 1024 might cut it another 50%. Going from 1024 to 4096 might be barely measurable. Meanwhile, the TLB is on the critical path of every memory access — making it bigger slows the hit path. Real designs aim for the knee of the curve, not the asymptote.


## 12.4 The Cost of a Miss


When the TLB misses, the MMU must find the PTE. Architectures differ in who does this:


**Hardware-managed TLB (x86, ARM):** a dedicated hardware unit called the **page table walker** reads the PTE from DRAM, installs it in the TLB, and retries the access. The OS never sees a miss in the common case. The walker knows how to traverse the architecture's specific page table format.


**Software-managed TLB (MIPS, SPARC):** on a miss, the hardware traps to the OS. The OS walks the page table (any format it chooses) and issues a special TLB-fill instruction. Slower per miss, but the OS has full flexibility over page table design.


Hardware-managed TLBs dominate modern general-purpose CPUs because the walker is faster than a trap handler and the architectural page table format is rarely the bottleneck.


### Example: Walk cost


On x86-64 with 4-level page tables, a TLB miss requires *four* DRAM reads: one per page table level. That's roughly 400 cycles. The actual data access adds another ~100. A miss costs about 500 cycles.


A hit costs 1 cycle. A miss costs 500. So a 1% miss rate makes the average translation cost `0.99 × 1 + 0.01 × 500 = 5.99 cycles`. The TLB shifts the amortized overhead from "doubles memory traffic" to "6× an uncached access, 1× with TLB hit."


At 99% hit rate, amortized overhead is about 5 cycles per access — noticeable but bearable. At 99.9% hit rate, it is about 1.5 cycles. At 99.99% hit rate (tight loop), under 1 cycle.


### Pattern


TLB misses are rare but expensive. A workload with poor locality — random-access hash tables over large datasets, traversing a big graph — can see hit rates drop to 80%, at which point amortized overhead balloons. Database and VM engineers spend real effort keeping TLB hit rates high: huge pages (2 MB instead of 4 KB, so each TLB entry covers 512× more memory), careful data layout, prefetching.


## 12.5 Context Switches and the TLB


A TLB entry says "for the current process, VPN 0x4 maps to PFN 0x7C." When the OS context-switches to a different process, the entries are *wrong* for the new process — its VPN 0x4 maps to a different frame.


The classic solution: **flush the TLB on every context switch.** Invalidate every entry. The new process starts with a cold TLB. Simple, correct, slow.


### Example: The flush cost


Each flush discards hundreds of entries. The new process will TLB-miss on its first few hundred memory references, costing potentially tens of thousands of cycles. If context switches happen every 10 ms and each flush costs 50 µs of amortized miss recovery, that's 0.5% overhead from flushes alone — tolerable, but not free.


### The fix: Address space identifiers


Modern CPUs tag each TLB entry with an **address space identifier (ASID)**. The TLB stores (ASID, VPN) → PFN. Lookups match both the ASID (set in a per-process register by the OS) and the VPN. On context switch, the OS simply changes the current ASID; the TLB need not be flushed. Entries for the old process remain, ignored by lookups for the new process, and available for reuse the next time the old process runs.


### Pattern


ASIDs convert TLB management from "flush on switch" to "let cold entries age out naturally." Processes that context-switch frequently share the TLB capacity but do not force each other into cold-start misses. This is essential on machines with many active processes or frequent kernel/user boundary crossings.


### Common Misconception


*"With ASIDs, the TLB never needs flushing."*


The TLB still needs flushing when:


- a page table entry is changed (the OS must invalidate that VPN in the TLB, on all cores that might have cached it)
- the whole page table is replaced (the OS may invalidate all entries for that ASID)
- the hardware changes modes in a way that invalidates translations


Most of these invalidations are *selective*: invalidate a single VPN, not the whole TLB. Instructions like x86's `invlpg` do this.


## 12.6 Shootdowns


On a multicore CPU, every core has its own TLB. If the OS changes a PTE (say, invalidates a mapping because a page was swapped out), every core that has a cached copy of that translation must be told to drop it.


This is called a **TLB shootdown**. The procedure:


1. The OS running on core A modifies the PTE.
2. The OS sends an inter-processor interrupt (IPI) to every other core running processes that share this page table.
3. Each receiving core invalidates the affected VPN in its TLB.
4. Each receiving core acknowledges.
5. Core A waits for all acknowledgments, then proceeds.


### Example: A busy server


On a 64-core machine, a single TLB shootdown may need to interrupt and wait for up to 63 other cores. On microsecond-scale IPIs, this can cost tens of microseconds — an eternity compared to a 1-nanosecond TLB hit. High-frequency shootdowns are a documented performance pathology in heavily parallel workloads.


### Pattern


Shootdowns are the cost of cache coherence extended to TLBs. CPUs maintain cache coherence for data in hardware; TLB coherence is mostly managed by software (the OS), because the OS understands process and page-table semantics the hardware does not. This is one of the places where *OS-level coordination leaks out of the abstraction and matters for performance.*


## 12.7 Programming for the TLB


Most programmers never think about the TLB. Occasionally, one must:


- **Huge pages.** On Linux, `mmap` with `MAP_HUGETLB` or `madvise(MADV_HUGEPAGE)` uses 2 MB pages. One TLB entry now covers 2 MB instead of 4 KB — a 512× reach increase. Useful for databases, VMs, HPC.
- **Data layout.** Keep hot working set inside a small number of pages. Structure-of-arrays versus array-of-structures decisions affect TLB reach as well as cache behavior.
- **Batching syscalls.** Every kernel entry can disturb the TLB (or force flushes of partial entries). Programs that call syscalls millions of times per second can see measurable overhead.


### Example: The `perf stat -e dTLB-load-misses` number


Run `perf stat ./myprogram` on Linux and look at `dTLB-load-misses`. If it is a small fraction of `instructions`, the TLB is fine. If it is 1% or more, the TLB is hurting you. The fix may be a data-layout change (pack hot data together) or a huge-page allocation.


### Pattern


The TLB is a hardware component with visible performance consequences. It is not part of an OS course in the sense of "you, the OS author, will build this" — you will not. But the OS's page-table design, fork semantics, and huge-page policies affect TLB effectiveness profoundly.


## 12.8 Chapter Summary


- Paging without TLBs doubles memory traffic — unusable.
- A **TLB** is a small, fast, fully-associative hardware cache of recent translations. Hits cost ~1 cycle; misses cost a page-table walk — on x86-64 with a 4-level table, typically ~400 cycles for the walk plus ~100 cycles for the data access that triggered the miss, for a total of roughly 500 cycles.
- Programs hit the TLB at >99% rates because of **locality** — the same pages are accessed repeatedly over short time windows.
- On a context switch, the classical approach is to flush the TLB. Modern hardware tags entries with **ASIDs** so entries survive context switches.
- On multicore machines, PTE changes require **TLB shootdowns**: IPIs to every other core that may have cached the entry.
- Workload choices (huge pages, data layout, syscall frequency) can improve TLB hit rate measurably for TLB-intensive programs.


In Chapter 13, we return to the page table itself. A flat linear page table is 4 MB per process on a 32-bit machine and 512 GB on a 64-bit machine — absurd. Multi-level page tables make the table itself sparse, so unused virtual address space costs nothing. The page fault story continues.


## 12.9 Exercises


### Concept Check


**Q1.** What does a TLB cache, and why does caching it help?


**Answer:** The TLB caches recent VPN → PFN mappings (with permission flags). Caching helps because without it, every memory access would require reading a PTE from DRAM before issuing the data access, roughly doubling memory traffic. With the TLB, repeated accesses to the same pages — the common case, due to locality — skip the PTE read and translate in 1 cycle.


**Q2.** Explain spatial and temporal locality, and give an example of each that benefits the TLB.


**Answer:**


- *Spatial locality:* addresses near a recently accessed address are likely to be accessed soon. Example: iterating a packed array — consecutive elements share a page, so only the first access of each page misses the TLB.
- *Temporal locality:* a recently accessed address is likely to be accessed again soon. Example: a loop calling the same function in a tight inner loop — the code and stack pages are accessed every iteration, so after the first iteration those pages' translations stay hot in the TLB.


**Q3.** What is an ASID, and what problem does it solve?


**Answer:** An *address space identifier* is a tag attached to each TLB entry that names which process's translation the entry belongs to. Without ASIDs, the OS must flush the TLB on every context switch, because entries belonging to the old process are incorrect for the new process. With ASIDs, entries remain in the TLB across context switches — lookups match only the current process's ASID — so a process that context-switches out and back in may find its entries still cached.


**Q4.** What is a TLB shootdown, and when is it needed?


**Answer:** A *shootdown* is a coordinated invalidation of a TLB entry (or entries) across multiple cores. It is needed when the OS modifies a PTE — for example, when it unmaps a page or changes permissions — because other cores may have cached the old translation and would otherwise continue to use the stale value. The OS issues inter-processor interrupts (IPIs) to the relevant cores, each core invalidates the affected VPN, and the originating core waits for acknowledgment before proceeding.


### Application Problems


**Q5.** A workload has a TLB hit rate of 99%. A hit costs 1 cycle and a miss costs 500 cycles (the 4-level page-table walk is ~400 cycles and the retried data access adds ~100, matching x86-64 in Section 12.3). What is the average translation cost per access?


**Answer:** 0.99 × 1 + 0.01 × 500 = 0.99 + 5.00 = **5.99 cycles** per memory access, on average. Compared to 1 cycle on a hit, the TLB adds about 5 cycles of amortized overhead — small but not trivial. At a 99.9% hit rate the overhead shrinks to about 1.5 cycles; at 99% it is 5.99; at 90% it would be 50.9 — a 50× tax on translation, which is why real systems work hard to keep hit rates above 99% (huge pages, careful layout, locality-friendly data structures).


**Q6.** A program has a TLB of 256 entries, 4 KB pages, and iterates through a 10 MB array in sequence. Estimate the miss rate and explain.


**Answer:** The array spans 10 MB / 4 KB = 2560 pages. The TLB holds 256 entries, so only the most recently used 256 pages fit. As the scan progresses from page 0 to 2559, old entries are evicted; by the time the scan wraps or the program iterates the array again, none of the needed entries remain.


In a *single sequential pass*: the TLB misses on the first access of each page and hits on the next 1023 accesses within the same page. Miss rate ≈ 1 in 1024 ≈ 0.1% — excellent. But if the program iterates the array many times in a loop, each outer iteration replays the same pattern: the TLB is cold at the start of each pass because the earlier pages were evicted. Still ≈ 0.1% miss rate, because misses come only from crossing page boundaries regardless of pass count.


If the program instead accessed a *random* 10 MB array — say, traversing a linked list scattered through it — miss rate could reach 100% (every access a different page, each one a miss). Huge pages would change this dramatically: with 2 MB pages, the same 10 MB fits in 5 pages, all TLB-resident.


**Q7.** A system running on a 16-core CPU. A process is running on all 16 cores (16 threads in one address space). The OS needs to unmap one page. Describe the sequence of events, and estimate the cost if each IPI takes 1 µs.


**Answer:**


1. The OS (on some core A) modifies the PTE to V = 0.
2. The OS sends an IPI to each of the other 15 cores.
3. Each receiving core interrupts its current instruction, enters the handler, executes an `invlpg`-style instruction for the affected VPN, and sends an acknowledgment back.
4. Core A waits for all 15 acknowledgments.
5. Core A's own TLB is also invalidated (locally).
6. Core A completes the unmap operation.


Cost: roughly 15 × 1 µs for the IPI round trips, plus the cost of 15 handlers running briefly. Total: 15-30 µs of wall time, during which 15 cores are performing shootdown work instead of running the program. In a workload that unmaps pages frequently (e.g., a memory-intensive application with lots of `munmap`), this can add up to measurable overhead.


**Q8.** Consider a `fork` implementation using copy-on-write (see Chapter 11 exercise). After `fork`, the OS marks all pages read-only in *both* parent and child page tables. Does this require a TLB shootdown on multicore? Why or why not?


**Answer:** Yes — for every core currently running threads of the parent process (if the parent is multithreaded), the OS must shoot down the old (writable) TLB entries. If a parent thread on another core has cached a writable translation and issues a write before the shootdown completes, it will bypass the newly-installed read-only PTE and write directly to the page — violating the copy-on-write semantics.


For a single-threaded parent that only runs on the core doing the `fork`, a local TLB flush suffices; no IPIs are needed. For heavily multithreaded programs, `fork` becomes an expensive operation on multicore precisely because it forces a shootdown across every core running the program. This is one of the reasons high-performance servers prefer `posix_spawn`, `vfork`, or explicit thread pools to `fork`.


### Think Deeper


**Q9.** The TLB is a cache, and like all caches it depends on locality for performance. Chapter 5 (scheduling) discussed cache affinity for CPU caches — the idea that moving a process to a different core loses the benefit of the old core's warm cache. Does TLB affinity work the same way? Describe how OS scheduling decisions can affect TLB hit rate in both directions.


**Answer:** Yes, with nuances. Each core has its own TLB. When a process migrates to a different core, its TLB on the original core is effectively lost to the process (though still present physically — it may even be valid if ASIDs are used, but the process is no longer on that core). The new core starts with a cold TLB for the migrating process, and must fault its hot pages back in.


So *moving* a process loses TLB warmth — same as CPU caches. *Keeping* a process on one core (affinity) preserves TLB state across context switches (via ASIDs), even when other processes share the core. *Many-to-many scheduling* (any process can run on any core) tends to cause cold-TLB startup costs for every scheduling decision.


The OS balances this against load imbalance: a process pinned to a busy core may wait for CPU time while idle cores sit unused. CFS and most modern schedulers prefer to migrate only when load imbalance is substantial, and prefer to migrate to a *nearby* core (same socket, same NUMA node) where physical memory is closer. The TLB is one of several reasons to prefer affinity; cache state and NUMA locality amplify it.


**Q10.** TLB hit rate is not a property of the CPU alone — it depends on workload and OS choices. Name three distinct levers by which the OS can influence a workload's TLB hit rate, and describe the tradeoff of each.


**Answer:**


*Lever 1: Huge pages.* The OS can back a mapping with 2 MB or 1 GB pages instead of 4 KB. A single TLB entry then covers much more memory, dramatically extending *TLB reach* (the working-set size that fits in the TLB). *Tradeoff:* huge pages cause more internal fragmentation (a 2 MB mapping uses 2 MB even if only 5 KB is needed), reduce sharing granularity, and complicate eviction/swapping. Some workloads (databases, VMs) win hugely; others waste memory.


*Lever 2: Process/thread placement.* The OS can place threads of one process on the same core (maximizing TLB hits across context switches of those threads) or on cores near their memory's NUMA node (reducing TLB miss *cost*, because page-table walks hit local DRAM instead of remote). *Tradeoff:* this reduces load-balancing flexibility. A process pinned to one socket may underuse the machine.


*Lever 3: Copy-on-write and demand paging.* The OS can lazily allocate pages on first access (demand paging) or share pages across processes until written (copy-on-write). Both reduce working set size for the common case — fewer live pages means fewer translations that must fit in the TLB. *Tradeoff:* the first access to each page suffers a page fault (an expensive trap to the OS, plus a TLB miss when the newly-installed PTE is finally used). For short-lived processes, the faults may outweigh the savings.


The deeper point: TLB performance is a *systems* concern, not merely a hardware one. The OS makes dozens of decisions every second — page placement, thread placement, fault handling, allocation granularity — and each one affects TLB effectiveness. A course on operating systems that did not connect hardware caches to OS-level decisions would miss the essential nature of the discipline: *the OS is the software half of the hardware-software contract that makes computers fast.*

© Socratopia — socratopia.app← PreviousChapter 11. Introduction to PagingNext →Chapter 13. Multi-Level Page Tables•*The TLB works not because it's large but because programs have locality — the same VPN gets translated billions of times, so caching one translation amortizes the cost over countless accesses. The remaining wrinkle is that context switches and multicore invalidations can wreck that hit rate, and Chapter 13 tackles the other lingering problem: the page table itself is enormous.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13. Multi-Level Page Tables


## 13.1 The Page Table Itself Is Too Big


Chapter 12 made translation fast. But the problem we skipped past at the end of Chapter 11 remains: **the page table itself is huge.**


On a 32-bit machine with 4 KB pages, a linear page table has 2²⁰ entries. At 4 bytes per entry, that is 4 MB per process. On a 64-bit machine, things get absurd. With 4 KB pages, a linear table would have 2⁵² entries; at 8 bytes each, the table is **32 petabytes per process.** The universe does not contain enough DRAM.


So we cannot use a linear table on 64-bit systems. We cannot afford one even on 32-bit systems with hundreds of processes (hundreds of processes × 4 MB = gigabytes of pure bookkeeping). Something has to give.


The insight: **most of the address space is unused, and the table's entries for unused regions waste space.** A typical 32-bit process might use 100 MB of virtual memory scattered across code, data, heap, stack, and some mmap'd regions — maybe 25,000 pages. That's 25,000 entries in use, out of 1,048,576 possible. The table is 2.5% dense.


**Multi-level page tables** exploit this sparsity. Instead of one flat table, use a *tree* of tables, in which unused regions have no tables at all. The table grows with how much memory a process actually uses, not with how much it could theoretically address.


Plan B continues. Our `*x = 42` has translated through the TLB on the fast path. On a TLB miss, the hardware walks a page table. This chapter describes what that walk looks like when the table is multi-level.


## 13.2 A Two-Level Page Table


### Example: Splitting the VPN


Take the 32-bit machine, 4 KB pages, 20-bit VPN. Split the VPN into two pieces:


```
Virtual address (32 bits):
┌──────────┬──────────┬──────────────┐
│  PD idx  │  PT idx  │    offset    │
│  10 bits │  10 bits │    12 bits   │
└──────────┴──────────┴──────────────┘
```


- Top 10 bits: index into a **page directory** (PD), a top-level table of 1024 entries. Each entry points at a **page table** (PT), or is marked invalid.
- Middle 10 bits: index into the page table found through the page directory. Each page table holds 1024 PTEs.
- Bottom 12 bits: offset within the page, as before.


The page directory alone is 1024 entries × 4 bytes = **4 KB** — one page. If a process uses only a small fraction of its address space, most page-directory entries point to nothing, and most page tables don't exist.


### Pattern


A page table now covers 1024 pages × 4 KB = **4 MB of virtual address space.** A process with 100 MB of used memory needs roughly 100 / 4 = **25 page tables** (plus the page directory). Total: 26 × 4 KB = **104 KB per process.** That's versus the 4 MB linear table — a 40× reduction.


### Example: A walk


Process issues a 32-bit virtual address `0x12345678` (full 8 hex digits = 32 bits).


- Split into `(PD idx | PT idx | offset)`: shift and mask the full 32-bit address.

**PD idx** = top 10 bits = `(0x12345678 >> 22) &#x26; 0x3FF` = `0x048` (binary `0001001000`).
- **PT idx** = middle 10 bits = `(0x12345678 >> 12) &#x26; 0x3FF` = `0x345`.
- **Offset** = bottom 12 bits = `0x12345678 &#x26; 0xFFF` = `0x678`.
- (Equivalently: the 20-bit VPN is `0x12345678 >> 12 = 0x12345`; its top 10 bits give PD idx and its bottom 10 bits give PT idx. Both derivations yield the same numbers.)


Look up PD entry at PD[0x048]. Say it contains PFN `0x200` (the page holding this page table). If PD[0x048] has V = 0, trap (no mapping).
Read the PT at physical (`0x200` × 4096). Look up PT[0x345]. Say it contains PFN `0x3AF` with V = 1, W = 1.
Physical address = (`0x3AF` &#x3C;&#x3C; 12) | `0x678` = `0x3AF678`.

Two memory reads during translation: one for the PD entry, one for the PT entry. One more read gets the data. Three DRAM trips on TLB miss, compared to two for a linear table. The overhead of the extra level is small and almost always hidden by the TLB.


### Definition: Multi-level page table


**Definition:** A *multi-level page table* is a hierarchical translation structure in which the VPN is split into several indices, each selecting an entry in a table at its level. Each entry either points to the next level's table or indicates that the corresponding region of the address space is unmapped. Unmapped regions require no storage at the lower levels, so the total table size scales with used address space rather than maximum address space.


## 13.3 Deeper Hierarchies for 64-bit


On 64-bit systems with 4 KB pages, the address space is 2⁶⁴ bytes. Most implementations (x86-64, ARMv8) use only 48 bits of it (a 256 TB address space per process); the top 16 bits are required to match the sign of bit 47 (canonical form) and are not available for mapping.


To walk 48 bits with 12-bit offset, we need 36 bits of VPN. Split into 4 levels of 9 bits each, each level indexing 512 entries (9 bits) that fit in a 4 KB page (512 × 8 bytes per entry).


```
9 bits │ 9 bits │ 9 bits │ 9 bits │ 12 bits
  L4    │  L3    │  L2    │  L1    │ offset
 (PML4) │(PDPT)  │ (PD)   │ (PT)   │
```


Translation walks 4 tables: PML4 → PDPT → PD → PT → page. Each table is one 4 KB page. A fully-populated process with all 256 TB mapped would require a *lot* of tables, but real processes use tiny fractions, and 4-level tables remain light — typically tens of kilobytes per process.


### Pattern


More levels mean smaller tables but more walk steps on a TLB miss. x86-64 uses 4 levels (soon 5 levels with PML5 for 57-bit virtual addresses). ARM64 uses 4 levels. RISC-V supports 3, 4, or 5 levels depending on the Sv mode. The sweet spot is the shallowest tree that keeps tables page-sized and address-space reach enough for the architecture.


A 4-level walk on a TLB miss costs 4 DRAM reads just for translation. At ~100 cycles per DRAM read, that's 400 cycles of raw translation. This is why the TLB is essential — and why huge pages (which skip a level of the walk) matter for workloads with poor TLB locality.


## 13.4 The Page Directory and the CR3 Register


Now the PTBR (recall from Chapter 11: x86 calls it CR3) holds the physical address of the top-level table (PML4 on x86-64). On a context switch, the OS changes CR3 to the incoming process's PML4 physical address. Every subsequent translation walks a different tree.


Changing CR3 also (absent ASIDs) invalidates the TLB, because the new process's VPN → PFN mappings are different. With ASIDs, each TLB entry is tagged and old entries remain valid for the old process's ASID.


### Example: Memory to hold a process's tables


A process with 10 MB of actually-used virtual memory, scattered across code (a few MB), heap (a few MB), stack (a few hundred KB), and mmap (a few MB):


- **PML4:** 1 page (4 KB). Only 2-3 of its 512 entries are used (one for user code/data in low memory, one for user stack in high memory, possibly one for mapped files).
- **PDPT:** 2-3 pages.
- **PD:** maybe 5 pages.
- **PT:** covering 10 MB at 2 MB per table = 5 pages.


Total: roughly 13-15 pages = 50-60 KB per process. Even with 1000 processes, that's 50-60 MB of page tables — trivial on any modern machine.


A linear table for the same 48-bit address space would require 512 GB per process.


### Pattern


The storage cost of page tables *scales with what the process uses*, not with the total address space. This is the property that makes 64-bit virtual memory practical. You can have a 256 TB virtual address space without needing 32 PB of table.


## 13.5 Filling the Tables


Who creates these tables? The OS does, lazily.


### Example: A process starts


When the OS creates a new process (via `fork` or `exec`), it:


1. Allocates one physical frame for the PML4.
2. Zeros it (all entries V = 0).
3. Sets CR3 to the PML4's physical address.
4. For each region the process needs — code, data, stack — the OS walks the tree and creates intermediate tables as needed. For each 4 KB virtual page, the OS allocates a physical frame and sets up the PT entry.


Actually, in modern OSes, even this is lazy: the initial setup creates PTEs only for regions that are *about to be used*. When the process first accesses an uninitialized virtual page, the hardware faults, the OS walks down to the correct PT (creating intermediate tables if needed), allocates a physical frame, fills in the PTE, and restarts the instruction.


### Pattern: Demand paging to the tree


Not only are *physical pages* allocated on demand — the *tables themselves* are allocated on demand. A fresh process with nothing touched may have only a PML4 and nothing else. The first access populates a chain down to a leaf PT and one backing frame. The table grows with the process.


### Common Misconception


*"Multi-level page tables are slower because they require more memory accesses."*


The statement is true per-walk but misleading overall. A linear page table with 4 MB per process pressures the cache and DRAM; multi-level tables with 60 KB per process leave cache and DRAM largely free. The walk cost is paid only on TLB misses, which are rare. Amortized over real workloads, multi-level tables are *faster*, not slower, because the dramatic memory savings more than compensate for the occasional extra table-walk access.


Further, multi-level tables enable **huge pages**: if a PD entry's PS (page size) bit is set, the hardware treats the PD entry itself as a leaf mapping for a 2 MB page, skipping the PT level entirely. The walk is one level shorter, and one TLB entry covers 512× more memory. High-performance workloads routinely configure huge pages for this reason.


## 13.6 Sharing Subtrees


Two processes running the same program share their code pages. Multi-level tables naturally support sharing at any level:


- Share individual pages by having both PTs point to the same physical frame.
- Share a whole 2 MB region by having both PDs point to the same PT.
- Share a whole 1 GB region by having both PDPTs point to the same PD.


This is how shared libraries, shared memory, and the kernel's own mappings work. Every process has kernel pages mapped in the top of its address space, all pointing to the same physical pages. On a context switch that does not cross a privilege boundary, those mappings persist.


### Example: Shared libraries


`libc` is loaded once into physical memory. Every process that uses it has a PTE (or a chain down to PTEs) pointing at those same physical frames, marked read-only. No matter how many processes share `libc`, only one copy exists in DRAM.


This saves enormous amounts of memory: a typical Linux system with 200 processes running might have several dozen shared libraries, each used by most processes. Sharing them as read-only mappings saves hundreds of megabytes over per-process copies.


### Pattern


Fine-grained sharing is a consequence of page-level mapping and pointer-to-pointer table structure. Both base-and-bounds and segmentation struggled to share small amounts of memory without sharing whole large regions. Pages fix that, and multi-level tables keep the costs low.


## 13.7 Alternative Table Structures


Multi-level tables are the dominant approach today, but two alternatives occasionally appear:


### Hashed page tables


Instead of a tree, a hash table indexed by VPN. Each slot (possibly a chain for collisions) holds PTEs. Memory usage scales with the number of mapped pages (like multi-level tables), but lookup doesn't require a tree walk — it's a hash and a collision-chain traversal. PowerPC and some early SPARC systems used this.


Downside: unpredictable walk cost (collision chains vary), and harder interaction with the TLB and huge pages.


### Inverted page tables


One table system-wide, indexed by PFN rather than VPN. Each entry says "this frame holds VPN X of process Y." Memory scales with physical RAM, not with processes × address space — very compact on machines with many sparse-user processes.


Downside: translating a VPN requires searching the inverted table (or a hash structure built over it). Slower per walk. Used on some IBM systems (POWER, early Itanium).


### Pattern


In practice, multi-level page tables plus a large TLB plus huge pages won. The structure is simple enough to walk quickly, compact enough to fit in modern memory, and supports sharing and huge pages naturally. Chapter 13 is about why this design prevailed, not why alternatives exist.


## 13.8 Chapter Summary


- A linear page table scales with *maximum* address space — 4 MB per process on 32-bit, 32 PB on 64-bit. Both are impractical for production use.
- **Multi-level page tables** split the VPN into several indices, forming a tree. Each level's table is one page. Unmapped regions require no table allocation.
- Storage scales with *actual use*, not maximum address space. A process using 10 MB of memory uses about 60 KB of table, not 32 PB.
- 64-bit systems typically use 4 levels (PML4 → PDPT → PD → PT on x86-64). Walk cost: 4 DRAM reads on TLB miss.
- Huge pages skip a level of the walk and make one TLB entry cover much more memory.
- Sharing is supported at every level: share a page, a 2 MB region, or a 1 GB region by having table pointers coincide.


Chapter 14 picks up the Plan B thread and asks what happens when the page has *no mapping* or an *invalid* mapping — the page fault. The OS response is the subject of the final Plan B chapter, where the promise from Chapter 9 (lazy allocation) is finally redeemed, and where swapping to disk enters.


## 13.9 Exercises


### Concept Check


**Q1.** What is the main reason to use a multi-level page table instead of a linear one?


**Answer:** Storage. A linear page table has one entry per possible virtual page — 4 MB per process on 32-bit systems, 32 PB on 64-bit. A multi-level table stores entries only for regions the process actually uses. A typical process uses a small fraction of its address space, so multi-level tables consume kilobytes instead of megabytes (or petabytes).


**Q2.** In a two-level page table, what does the page directory hold? What does a page table hold?


**Answer:** The *page directory* holds pointers (with flags) to page tables, one pointer per large chunk of virtual address space (e.g., 4 MB per entry on a 32-bit system with 4 KB pages and 10/10 split). Invalid entries indicate that the corresponding region has no mapping and no backing page table. A *page table* holds PTEs, each mapping one virtual page to a physical frame. A typical page table covers 1024 pages × 4 KB = 4 MB of virtual address space.


**Q3.** On a TLB miss with a 4-level page table, how many DRAM accesses does the hardware make to satisfy one memory reference?


**Answer:** Five. Four reads to traverse the page table tree (L4 → L3 → L2 → L1) and one read for the actual data. (Some of these may be served from the CPU's data cache rather than DRAM, which typically makes the walk much faster than the raw 5 × DRAM estimate.)


**Q4.** What is a huge page, and how does it interact with a multi-level page table?


**Answer:** A *huge page* is a mapping larger than the default page size, typically 2 MB or 1 GB on x86-64. The multi-level page table supports huge pages by allowing a higher-level entry to be a leaf mapping directly, skipping the lower levels. On x86-64, a PD entry with the PS bit set maps a 2 MB region — the PT level is bypassed. A PDPT entry with PS = 1 maps a 1 GB region. Huge pages shorten the walk by one (or two) levels and make one TLB entry cover 512× (or 512² ×) more memory.


### Application Problems


**Q5.** A 32-bit virtual address with a two-level page table, 4 KB pages, 10-bit PD index, 10-bit PT index. The page directory is at physical address `0x1000`. PD entry for index 5 is `0x3004 | V=1, U=1, W=1` (base of some PT). PT at `0x3004 &#x3C;&#x3C; 12`? Actually PD entries hold PFN — the PT lives at PFN 3 (physical `0x3000`). PT entry for index 2 has PFN `0x5A` with V=1, W=1. Translate virtual address `0x01402ABC`.


**Answer:** Break `0x01402ABC` into (PD idx, PT idx, offset):


- PD idx = top 10 bits: `0x01402ABC >> 22` = `0x05` (decimal 5).
- PT idx = next 10 bits: `(0x01402ABC >> 12) &#x26; 0x3FF` = `0x002` (decimal 2).
- Offset = bottom 12 bits: `0x0ABC`.


Walk: PD[5] has PFN 3 → PT at physical `0x3000`. PT[2] has PFN `0x5A`, V = 1 → leaf mapping found. Physical address = (`0x5A` &#x3C;&#x3C; 12) | `0x0ABC` = `0x5AABC`.


**Q6.** A 64-bit process uses only a 1 MB code region, a 4 MB heap, and a 256 KB stack. With 4 KB pages and a 4-level page table (PML4, PDPT, PD, PT, each indexing 512 entries), estimate the total size of the page tables.


**Answer:** Mapped virtual memory ≈ 1 MB + 4 MB + 256 KB ≈ 5.25 MB, which is about 1350 pages — but they are split across three disjoint regions (code low, heap mid, stack high), so we cannot collapse them.


- **PML4:** 1 page always. (4 KB)
- **PDPT entries:** One per used 512 GB region. All three regions might share one PDPT (user region) if they are close enough in virtual space. Assume 1-2 PDPTs: 1-2 pages.
- **PD entries:** One per used 1 GB region. Code, heap, stack likely live in distinct 1 GB chunks, so 3 PDs: 3 pages.
- **PT entries:** One per used 2 MB region. Code (1 MB → 1 PT), heap (4 MB → 2 PTs), stack (256 KB → 1 PT): 4 pages.


Total: roughly 9-10 pages = 36-40 KB. Versus a linear table for 2⁴⁸ bytes of address space (which would be ~32 PB), this is negligible.


**Q7.** A 32-bit process with 4 KB pages and a two-level page table. The process mmaps a single 4 KB file at virtual address `0xC0000000` (the highest page). What is the minimum amount of page-table memory required to make this mapping exist, assuming all other virtual address space is unused?


**Answer:**


- 1 page directory (4 KB).
- 1 page table for the PD entry corresponding to VPN `0xC0000`'s PD slot (4 KB).
- Within that page table, one PTE is filled in for the actual mapped page; the rest are zero.


Total: 8 KB of page-table memory. Plus the 4 KB for the mapped page itself. Even to map one page at the top of a 4 GB address space, you pay an 8 KB table overhead — a 300% multiplier. For a process that uses only a few pages, the page table itself can dominate. For realistic processes using hundreds of pages, the multiplier shrinks toward 1%.


**Q8.** Recall from Chapter 11 that copy-on-write `fork` shares pages between parent and child. On a multi-level page table, what exactly does `fork` copy?


**Answer:** `fork` copies the *page table structure*, not the data pages. Specifically, it allocates a new PML4 for the child, then walks the parent's tree and allocates new intermediate tables as it goes. The leaf PTs, however, can be *shared* — except that the writable bit must be cleared, so future writes trap and trigger copy-on-write.


More aggressive implementations go further: share even leaf PTs between parent and child (with all PTEs marked read-only), copying a PT only when the first divergence occurs. This is faster for `fork`-heavy workloads, at the cost of more complexity in the VM subsystem.


The *data pages* themselves are never copied at `fork` time — that is the whole point of copy-on-write. They are copied only on the first write, one page at a time.


### Think Deeper


**Q9.** Multi-level page tables make the page table's storage proportional to the process's used address space. TLBs make translation fast on the common path. Huge pages make TLB reach larger. Each of these three is an independent technique. Argue that together they form a coherent system whose whole is larger than the sum of its parts.


**Answer:** Each technique addresses a different bottleneck:


- *Multi-level tables* solve the **storage** problem: the table no longer scales with maximum address space.
- *TLBs* solve the **speed** problem: the table walk happens rarely, not on every access.
- *Huge pages* solve the **reach** problem: a fixed-size TLB covers exponentially more memory when each entry maps 512× more.


But they also reinforce each other. Multi-level tables make huge pages cheap to support (just allow higher-level leaves — no structural change needed). Huge pages reduce table walk cost by shortening the tree traversal. The TLB caches huge-page entries just as cheaply as 4 KB entries, so the reach improvement is free on the fast path. Multi-level tables make demand-paging the tables themselves practical, because incrementally growing the tree is natural.


Without multi-level tables, huge pages would still help (fewer TLB entries needed) but the table itself would be unmanageable. Without TLBs, multi-level tables would be 4-5× slower per access, crippling the system. Without huge pages, some workloads (databases, VMs) would be TLB-bottlenecked no matter how good the table and the cache. Together, the three make 64-bit virtual memory practical at the scale of a modern data center; any two without the third leave a serious performance or practicality gap.


**Q10.** The chapter claims multi-level page tables won over hashed and inverted alternatives. But hardware design is rarely about a clean technical victory — it reflects ecosystems, compatibility, and history. Speculate on what would have to change for an inverted page table to make a comeback in a future architecture, and what applications might motivate it.


**Answer:** Inverted page tables consume memory proportional to *physical* RAM, not to virtual-address-space-per-process. On a machine with 64 GB of RAM and 10,000 active processes (each sparsely populated), a multi-level table might use 10,000 × 60 KB ≈ 600 MB of table space. An inverted table would use ~64 MB — one entry per physical frame — regardless of process count.


Conditions under which this might become attractive:


- *Extreme process density.* Serverless/FaaS environments with thousands of cold processes per machine. If process count × per-process table size becomes comparable to physical RAM, inverted tables win.
- *Unified address space.* Systems where many processes share one logical address space (e.g., capability machines, hardware that unifies processes and threads) have less per-process diversity and may benefit from a single system-wide translation structure.
- *Hardware-assisted hash lookups.* If the CPU offers fast content-addressable TLB-adjacent structures or GPU-style parallel probes, the traditionally-slow hash lookup for inverted tables could become fast enough to be competitive.


Motivating applications: cloud-native microservices at extreme density, capability-based security models (e.g., CHERI-derived systems), and exokernels where the per-process state is minimized. None of these is mainstream today, which is why multi-level tables remain dominant. But architecture is not static — if any of these use cases grows to matter economically, table design will be revisited. The lesson: every "winning" system-level choice is contingent on workload and economics, not on pure technical merit.

© Socratopia — socratopia.app← PreviousChapter 12. Faster Paging with TLBsNext →Chapter 14. Swapping Mechanisms and Page Faults•*Multi-level page tables turn a fixed per-process memory cost into one that grows only with actual usage, and naturally enable sharing at any granularity from single pages to gigabyte subtrees. The x86-64 four-level design is the backbone of every mainstream OS today. Chapter 14 finally answers the question that's been deferred since Chapter 11: what actually happens when V = 0?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14. Swapping Mechanisms and Page Faults


## 14.1 The Missing Piece


Five chapters ago, a program called `malloc(sizeof(int))`, received a virtual address, and assigned `42` to it. We watched that address navigate page tables, TLBs, multi-level trees, and MMU flag checks. One question remained: what happens when the hardware looks up a PTE and finds V = 0?


That question is the **page fault**. It is where the OS re-enters the story. For fifty nanoseconds at a time, translation runs entirely in hardware, the OS uninvolved. Then occasionally — the first access to a new page, a read of a swapped-out page, a write to a copy-on-write page — V = 0 appears, the hardware traps, and the OS takes control.


This chapter closes the Plan B thread. The page fault handler is the mechanism that redeems every promise the OS made in Chapters 9-13: lazy allocation, demand paging, copy-on-write, shared libraries, swapping. All of them are implemented the same way — set V = 0, let the hardware trap, handle the fault appropriately, return.


By the end of this chapter, `*x = 42` will have reached DRAM.


## 14.2 What Happens on a Page Fault


### Example: The trap sequence


The CPU fetches `mov [x], 42`, where `x = 0x55f3a1b4a2a0`. The MMU walks the page table (miss the TLB), reaches the leaf PTE, finds V = 0. The CPU:


1. Saves the faulting address in a special register (CR2 on x86).
2. Saves the faulting program counter (so the instruction can be re-executed).
3. Raises a **page fault exception** — a type of trap — and transfers to the kernel's page-fault handler.


The handler runs in kernel mode. It reads CR2 to learn which address faulted, reads the fault type flags (was it a read or a write? was the page not present or was a permission violation?), looks up the process's VMA (virtual memory area) metadata to decide what to do.


### Pattern


The OS uses V = 0 as a signal, not just as an error. Every page fault is a question from the hardware to the OS: "this virtual page has no backing frame — what now?" The OS answers by consulting its *own* records (the VMA list, the swap map) and performing whatever action is required.


### Definition: Page fault


**Definition:** A *page fault* is a CPU exception raised when a memory access refers to a virtual page whose PTE has V = 0 (or whose access mode violates the PTE's protection flags). The exception traps to the kernel's page-fault handler, which examines the faulting address and the process's memory metadata to decide whether to: (a) map a physical frame and resume, (b) load the page from disk and resume, (c) copy the page and resume (copy-on-write), or (d) kill the process with a segmentation violation.


## 14.3 The OS's View of Memory Regions


For the OS to handle a fault, it must know *what the faulting address is supposed to be*. The PTE says "nothing mapped." The OS's records say "that range is heap, 2 MB reserved, lazy."


### Example: Virtual memory areas (VMAs)


On Linux, each process has a list of VMAs describing regions of its virtual address space:


```
VMA list for process 4231:
[0x0040_0000, 0x0045_0000)  r-x  /usr/bin/myprog       (text segment)
[0x0045_0000, 0x0046_0000)  rw-  /usr/bin/myprog       (data segment)
[0x0046_0000, 0x0066_0000)  rw-  [heap]
[0x7f00_0000_0000, ...)     r-x  /usr/lib/libc.so.6    (shared library)
[0x7fff_fe00_0000, ...)     rw-  [stack]
```


When a fault occurs, the handler walks this list. If the faulting address falls inside a VMA, the fault is legitimate — the region exists, but the page has not yet been backed. If the faulting address is outside any VMA, the fault is a bug — the process touched an unmapped address, and the OS delivers SIGSEGV.


### Pattern


There are two layers of metadata:


- **Page tables (hardware-visible).** Used by the MMU for translation. May have V = 0 for pages that *should* be mapped but aren't yet.
- **VMA list (OS-private).** Used by the OS on a fault to decide what to do. Describes which regions are legitimate even if their PTEs say V = 0.


Hardware only sees page tables. Software only makes decisions with the VMA list. The page fault is the bridge between them.


## 14.4 Kinds of Page Faults


Not all faults mean the same thing. The handler distinguishes:


### Minor fault: first-touch allocation


The process accesses a page in its allocated heap. The VMA says "this range is valid heap." The PTE says V = 0. This is a *first-touch fault* — the OS allocates a fresh physical frame, zeros it (for security: must not leak another process's old data), sets the PTE to V = 1 | PFN, returns. The process's instruction re-executes and now succeeds.


Cost: a few microseconds (zeroing a page is the slowest step).


### Major fault: swapped-out page


The VMA says "this range is valid heap." The PTE says V = 0, and a special flag (or a record in the swap map) says "this page is on disk at swap slot S." The OS:


1. Allocates a physical frame.
2. Issues a disk read for slot S into that frame.
3. Blocks the process (context-switches to another) until the read completes.
4. On I/O completion, updates the PTE to V = 1 | PFN.
5. Wakes the process. It re-executes the instruction.


Cost: a few milliseconds (the disk read dominates). Three orders of magnitude slower than a minor fault.


### Copy-on-write fault


The PTE says V = 1, W = 0. The instruction is a write. The hardware raises a *permission fault* (not a not-present fault, technically, but handled by the same machinery). The OS inspects: is this page supposed to be writable but marked read-only because of copy-on-write? If so:


1. Allocate a new physical frame.
2. Copy the existing frame's contents into the new frame.
3. Update the faulting process's PTE: PFN = new frame, W = 1.
4. Return. The instruction re-executes and succeeds (writes to the new frame).


The other process that shares the old frame still points at it. If it also writes later, *it* will take a copy-on-write fault and get its own copy. If it doesn't, the page was copied only once — not 2, not 4, not however-many processes shared it.


### Invalid fault: segmentation violation


The faulting address is not in any VMA. The process dereferenced a wild pointer. The OS sends SIGSEGV, which by default terminates the process and produces a core dump.


### Stack growth fault


Variant of minor fault. The stack VMA may have a "may grow" flag; a fault just below the current stack bottom extends the VMA down by one page and then treats the fault as a minor allocation fault. This is how a growing recursion depth elastically expands the stack up to some maximum (often 8 MB by default on Linux).


### Pattern


The page fault handler is a *dispatcher*. It reads the fault metadata and picks one of several procedures based on what the fault means. This dispatch is the interesting part of the handler — the per-case procedures are relatively simple.


## 14.5 Swapping to Disk


The biggest idea attached to page faults is **swap**: when physical memory is full, evict a page to disk. Reclaim the frame for another use. When the evicted page is later touched, fault it back in.


### Example: The evict sequence


Physical memory is 8 GB. The working set of running processes totals 10 GB of live virtual pages. Some pages must leave DRAM.


The OS's page-replacement policy (Chapter 15) selects a victim frame holding VPN V of process P. The OS:


1. Writes the frame's contents to a pre-reserved swap area on disk (if dirty — see below).
2. Updates P's PTE for VPN V: V = 0, set a bit indicating "swapped," record the swap slot.
3. Shoots down any cached TLB entry for V across cores.
4. Reuses the freed frame for some other process's page or for a disk-cached file.


Later, P accesses VPN V. Page fault. Major fault this time — the OS reads the swap slot back into a freshly allocated frame, updates the PTE, and returns. P continues execution unaware that anything unusual happened (except for the 5 ms pause).


### Dirty vs. clean pages


If the evicted page is *clean* — it matches a copy already on disk (e.g., code loaded from an executable file, or a file mmap'd read-only) — the OS can drop it with no write. Bringing it back is a read from the original file, not from swap.


If the page is *dirty* — it has been written since being loaded or allocated — the OS must preserve its contents by writing to swap before evicting.


The dirty bit (D) in the PTE distinguishes these cases. The hardware sets D = 1 on writes; the OS clears it when it flushes the page.


### Pattern


Swap is optional but enormously useful. A machine without swap runs only as many programs as fit in physical RAM; a machine with swap can run programs whose combined size exceeds RAM, at the cost of slowdown when swapping is actively happening. Modern laptops typically have swap sized equal to or twice RAM. Modern servers often disable swap entirely (they prefer a killed process to a slow one) or use compressed swap in RAM (zswap, zram) rather than disk.


### Common Misconception


*"Swap makes my computer slow."*


Swap makes *active swapping* slow — the thrashing case where the working set exceeds RAM and pages are constantly moving in and out. Swap that is *configured but not actively used* costs nothing. A machine with 32 GB of RAM and 8 GB of swap, using 20 GB of live memory, is no slower than a machine with no swap at all: the swap area sits idle.


Linux's `swappiness` tunable controls how eager the OS is to preemptively swap anonymous pages to make room for the page cache. A high value favors a larger cache at the cost of occasional major faults on anonymous pages. A low value keeps anonymous pages in memory at the cost of a smaller cache.


## 14.6 The Journey of `*x = 42`


We can now trace the complete journey of our running example from the opening of Chapter 9.


1. `malloc(sizeof(int))` runs in user space. The C library's allocator looks at the heap's free list. If the free list has a suitable chunk, it returns a virtual address `0x55f3a1b4a2a0` into that chunk. The heap's VMA is already set up; PTEs for this range may or may not yet exist. Allocator bookkeeping lives in the heap itself, so the allocator may have touched some heap pages while working.


2. The program stores the address in `x`. No memory system activity — just a register write.


3. The program executes `*x = 42`. The CPU issues a store to virtual address `0x55f3a1b4a2a0`.


4. The MMU looks up the VPN in the TLB. If cached (unlikely on first access), it proceeds to step 9. If not:


5. The MMU (or page-table walker) walks the multi-level page table. On x86-64, four memory reads: PML4, PDPT, PD, PT. On a fresh access to heap that hasn't been touched yet, the leaf PTE reads V = 0.


6. The hardware raises a page fault. CR2 = `0x55f3a1b4a2a0`, fault type = write, page-not-present.


7. The kernel's page fault handler runs. It walks the VMA list, finds the heap VMA, notes that this is a valid-but-unbacked page. Minor fault path: allocate a physical frame (say PFN `0x3AF`), zero it, update the PTE with V = 1, W = 1, U = 1, PFN `0x3AF`.


8. The handler returns to user mode. The CPU re-executes `mov [x], 42`.


9. The MMU looks up the VPN in the TLB. Still cold; re-walk the page table. This time the PTE says V = 1, W = 1, PFN `0x3AF`. Translate. Install in the TLB.


10. The CPU issues the store to physical address `0x3AF000 | 0x2A0 = 0x3AF2A0`. The cache takes the write. Eventually, the value `42` reaches DRAM.


11. Done. Time elapsed: a few microseconds for the fault, then a few nanoseconds for the subsequent accesses that reuse the now-warm TLB entry and data cache line.


### Pattern


Every mechanism of Chapters 9-14 participated:


- **Address space (Ch. 9):** the virtual address was meaningful within the process's private view.
- **Segmentation/base-and-bounds (Ch. 10):** rejected in favor of paging.
- **Paging (Ch. 11):** split into VPN and offset, mapped via the PTE.
- **TLB (Ch. 12):** bypassed on first access; caches subsequent accesses.
- **Multi-level tables (Ch. 13):** the walk traversed four levels.
- **Page fault (Ch. 14):** materialized the promise from step 1 into a real physical frame.


Plan B concludes. `42` sits in DRAM. The six-chapter arc is complete.


## 14.7 Chapter Summary


- A **page fault** is a trap raised when the PTE says V = 0 or the access violates permissions. The kernel's handler decides what to do.
- The OS distinguishes **minor faults** (allocate a zero page), **major faults** (bring a page in from disk), **copy-on-write faults** (duplicate a shared page), **stack-growth faults** (expand the stack region), and **invalid faults** (kill the process with SIGSEGV).
- A **VMA list** tells the OS which virtual address ranges are legitimate; page tables tell the hardware how to translate them. The fault handler bridges the two.
- **Swapping** uses page faults to support workloads larger than physical RAM. Clean pages can be dropped and recovered from their original file; dirty pages must be saved to swap space.
- The full journey of a memory reference — from `malloc` to DRAM — uses every mechanism built in Chapters 9-14.


Chapter 15 revisits one piece left unspecified: which page should the OS evict when physical memory is full? That is the domain of **page replacement policies** — FIFO, LRU, clock, approximations, and the practical policies used by real kernels.


## 14.8 Exercises


### Concept Check


**Q1.** What is a page fault, and who generates it?


**Answer:** A page fault is a CPU exception raised when a memory access's PTE has V = 0 (page not present) or when the access violates the PTE's protection flags. The hardware generates it during translation, and traps to the OS's page fault handler. The handler decides whether the fault represents a legitimate situation (allocate a page, bring it in from swap, do copy-on-write) or a bug (deliver SIGSEGV).


**Q2.** Describe the difference between a minor fault and a major fault.


**Answer:** A *minor fault* is handled entirely in memory: the OS allocates (or repurposes) a physical frame, possibly copies a page from another process's frame or zeros it, and updates the PTE. Cost: microseconds. A *major fault* requires disk I/O: the OS reads the page's contents from swap space or from a backing file into a physical frame. The process is blocked during the read, which takes milliseconds. Major faults are three orders of magnitude slower than minor faults.


**Q3.** What is a VMA, and why does the OS need it in addition to page tables?


**Answer:** A *virtual memory area* is an OS-private record describing a range of virtual addresses that is legitimately mapped (or should be). Page tables, by contrast, only describe which virtual pages currently have physical backing. The VMA list is how the OS decides, on a fault, whether the fault is a legitimate demand (a region exists but the page hasn't been backed yet) or a bug (the process touched unmapped memory). Hardware only consults page tables; the OS consults VMAs to interpret faults.


**Q4.** What is the dirty bit, and why does the OS care about it during eviction?


**Answer:** The *dirty bit* (D) in a PTE is set by the hardware whenever the page is written. The OS uses it during eviction: if the page is clean (D = 0 since last load), its contents match whatever is on disk (for file-backed pages) or can simply be discarded (for freshly-zeroed pages), so the OS can evict without writing. If the page is dirty (D = 1), the OS must write the page to swap or to its backing file before evicting, to preserve the process's modifications.


### Application Problems


**Q5.** A process calls `mmap(NULL, 1 GB, PROT_READ | PROT_WRITE, MAP_PRIVATE | MAP_ANONYMOUS, -1, 0)` and then touches only the first 10 MB of the mapping (one byte per page, 2560 pages). How many page faults does the program generate, and how much physical memory is consumed?


**Answer:** 2560 page faults, each a minor fault (first-touch, no disk I/O). Physical memory consumed: 2560 × 4 KB = 10 MB of backing pages, plus a small overhead for page tables (the tree needed to cover 1 GB of virtual address space is a few tens of KB). The other 1 GB - 10 MB = 1014 MB of the mapping is never touched and consumes no physical memory — the VMA exists, but the PTEs are still V = 0 and the physical frames have never been allocated. This is lazy allocation from Chapter 9 made concrete.


**Q6.** A system has 8 GB of RAM and 16 GB of swap. Three processes collectively want 20 GB of live memory. Describe the likely behavior and the resulting performance.


**Answer:** The system must keep roughly 8 GB resident at any time and shuttle the remaining 12 GB between RAM and swap. As long as each process's *current* working set fits in RAM (with room for the other two), processes run at near-full speed with minor page faults when they touch new regions — major faults only when they revisit pages that were swapped out.


If the combined *active* working set exceeds 8 GB, the system begins **thrashing**: every major fault evicts a page that a process will need soon, causing another major fault, and so on. CPU utilization may drop below 10% as every thread is blocked on disk I/O most of the time. Total throughput can collapse to a small fraction of normal, with each 5 ms major fault representing huge CPU idle time.


The cure is to reduce active working sets (kill a process, tune memory-heavy applications) or add more RAM. Swap is not a magic RAM multiplier; it is a pressure release for transient excess.


**Q7.** After `fork`, a parent process has a large heap, most of which is untouched by the child. Use copy-on-write to describe how many page faults occur in the child versus without COW, and how many physical pages are allocated.


**Answer:**


- *Without COW:* `fork` copies the entire heap at fork time — one page per heap page, all at once, no faults needed during copy (kernel does it directly). If the heap is 1 GB (256 K pages), that's 256 K pages allocated and copied synchronously. Fork is slow.
- *With COW:* `fork` marks both the parent's and child's heap PTEs read-only, sharing physical frames. No heap pages are copied. `fork` returns quickly. Subsequently, whenever the child writes to a heap page, a *COW fault* occurs; the OS copies that one page and resumes. If the child only writes to 1% of the heap before exiting, only 1% of pages are copied — a 100× reduction in both time and memory.


The number of faults equals the number of written pages — from zero (if the child only reads) to the full heap size (if it writes everywhere). The physical page allocations are proportional: one new page per COW fault.


**Q8.** A server running out of memory under load sometimes gets killed by the Linux OOM (out-of-memory) killer. Relate this to swapping: why does the OS sometimes kill rather than swap, and how does the choice affect system behavior?


**Answer:** When memory demand exceeds RAM + swap capacity, no amount of swapping helps — some pages simply cannot be kept anywhere. The OS must kill a process to free memory. Before that final extreme, there are intermediate states:


- *Low memory, adequate swap:* the OS swaps aggressively. Processes run but may pause for major faults. System remains responsive unless thrashing begins.
- *Low memory, exhausted swap:* the OS has nowhere to put new evictions; it must either kill a process or deny new allocations. Linux fires the OOM killer, heuristically targeting the process with the worst "score" (usually the biggest, youngest, least-critical).
- *Thrashing:* the OS may swap aggressively but make no real progress; every swap-in causes another swap-out. System becomes unusable. OOM killer may be invoked even with swap available, because the real problem is thrashing rather than capacity.


The choice between swap and kill is a tradeoff between *latency* and *reliability*. Swap preserves liveness but may cause tail latencies to explode. Killing preserves responsiveness but terminates work. Modern production systems often disable swap precisely because a killed process is easier to deal with (restart automatically) than a slow process (whose SLA is silently violated). Many managed services in Kubernetes clusters set `swappiness=0` and size pods' memory limits so the OOM killer — not swap — is the relief valve.


### Think Deeper


**Q9.** The chapter claims the OS uses V = 0 as a *signal*, not just as an error. Enumerate as many OS uses of V = 0 (or other trap-inducing PTE states) as you can, and argue that this overloading is a strength rather than a confusion.


**Answer:** Uses of V = 0 (or fault-inducing PTE states):


1. **First-touch allocation.** The page is valid per the VMA but has never been accessed.
2. **Swapped-out page.** The page was in memory but was evicted; the swap map remembers where.
3. **File-backed, not yet loaded.** The page is part of an mmap'd file; reading it triggers a read from the file.
4. **Copy-on-write (W = 0 + legitimate write).** Share a page across processes until divergence.
5. **Demand loading of executable pages.** Running programs don't load the whole binary at start; pages fault in as executed.
6. **Guard pages.** A stack's red zone has V = 0 so an overrun traps immediately.
7. **Tracking writes for incremental GC or checkpointing.** Mark pages W = 0 to detect writes between checkpoints.
8. **Live migration of VMs.** Mark pages W = 0 to track which have changed since the last page copy.
9. **Debugger breakpoints.** A debugger can mark an instruction's page unexecutable, so execution traps on reach.
10. **Sanitizers.** ASAN etc. can mark freed memory V = 0 to catch use-after-free.


The overloading is a strength because the mechanism — "set a bit, handle the trap" — is cheap, fast, and versatile. Every new feature can exploit the same hardware machinery without adding instructions or changing the CPU. The OS is effectively a *programmable fault interpreter*: the hardware says "this access is unusual," and the OS decides what that means in context. Rather than adding a distinct mechanism for each feature (a first-touch bit, a cow bit, a migrate bit), the OS collapses them all onto V/W/D and uses software metadata (VMAs, process records) to interpret. This is the same design wisdom seen in Chapter 4's trap mechanism and Chapter 12's TLB: a small, uniform hardware primitive becomes the substrate for rich software policies.


**Q10.** Plan B — the page fault story — traced a single memory reference from `malloc` (Chapter 9) to DRAM (Chapter 14). Step back and identify three general lessons about OS design that this six-chapter arc illustrates, each more abstract than the last.


**Answer:**


*Lesson 1: The OS delivers abstraction by enlisting hardware.* A process's view of memory is a private, flat address space. That abstraction is not implemented in OS code alone — it is a joint product of hardware (MMU, TLB, page walker) and OS (VMAs, page tables, fault handlers). Pages, TLBs, and faults are all hardware mechanisms; it is the OS that gives them *semantics*. Neither side could produce the abstraction independently; the abstraction lives in their collaboration.


*Lesson 2: Abstractions are preserved by trapping at the edge of the fast path.* On the common path, the hardware translates addresses in 1-2 cycles, the OS nowhere to be seen. On the exceptional path — a TLB miss that uncovers a fault — the hardware traps, and the OS handles the case in software. The OS is not a middleman on every operation; it is the *exception handler* for the hardware's fast path. This pattern — fast default, slow custom — appears again and again: traps (Ch. 4), scheduling (Ch. 5-8), and, we will see, synchronization (Ch. 17), I/O (Ch. 22), file systems (Ch. 23-25). The OS manages what the hardware cannot or will not.


*Lesson 3: The right abstraction decouples what programs see from what the machine contains.* A process thinks it has 256 TB of memory. The machine has 16 GB. A process thinks memory is continuous. The machine has RAM scattered across NUMA nodes. A process thinks its memory is private. The machine shares pages across processes via identical mappings. These lies are the whole point. They let programs be written as if they ran alone on a boundless machine, while the OS and hardware work furiously behind the scenes to multiplex a real machine among many demanding, uncooperative, unaware users.


This three-lesson arc — *enlist hardware, mediate at exceptions, decouple view from reality* — is the core design pattern of operating systems. Memory is the canonical example. The rest of the book applies the same pattern to CPUs (already done, Chapters 2-8), to synchronization (next, Chapters 16-21), to persistence (Chapters 22-25), and to isolation at scale (Chapter 26). Plan B was one instance of a master narrative.

© Socratopia — socratopia.app← PreviousChapter 13. Multi-Level Page TablesNext →Chapter 15. Page Replacement Policies and Thrashing•*The full story of *x = 42 is now complete: malloc, TLB miss, page fault, optional disk read, instruction retry. More importantly, a design pattern is now in sharp focus — hardware runs the fast path alone, the OS handles exceptions at the boundary — and that pattern recurs through synchronization, I/O, and file systems in the chapters ahead.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15. Page Replacement Policies and Thrashing


## 15.1 Which Page Should Leave?


Chapter 14 closed the page-fault story. When physical memory is full and the OS must bring in a new page, it must first evict one. Which one?


This is the **page replacement problem**. It sounds arithmetic — just pick a page — but the choice has enormous consequences. A smart policy keeps the pages a process is about to use resident, so subsequent accesses hit memory. A naive policy evicts useful pages and causes cascades of major faults. In the worst case, the OS evicts a page just before the process accesses it, brings it back, evicts it again for the next new page, and so on — the system does no useful work, only shuttling pages in and out. This is **thrashing**.


The goal of a replacement policy: minimize the miss rate — the fraction of memory accesses that cause major faults. Equivalently, maximize hit rate. Every miss costs milliseconds (a disk read); every hit is nanoseconds. A small improvement in hit rate has an enormous effect on performance.


This chapter studies replacement policies in order of increasing sophistication: the theoretical optimum, simple heuristics, the LRU family, and the approximations that real operating systems use. It closes with thrashing — the pathology that all of these policies exist to prevent.


## 15.2 The Theoretical Optimum: Belady's MIN


### Example: Looking into the future


Suppose the OS could see the future — it knew every memory access the running processes would make. Then the optimal policy is simple: **evict the page that will be used furthest in the future** (or never again). Call this policy **MIN** (or **OPT**), after Bélády's 1966 analysis.


Consider a reference stream of virtual pages: `0 1 2 3 0 1 4 0 1 2 3 4`. Physical memory holds 3 pages. When page 4 is accessed (the 7th reference), memory holds `{0, 1, 2}` or similar; one page must be evicted to bring in 4.


Future references: `0 1 2 3 4`. Evict 2, because it is used furthest in the future (distance 3). Or, if 2 will not be used at all after this, evict it.


### Pattern


MIN minimizes misses by definition — no policy can do better, because MIN makes perfectly informed decisions. It serves as a *theoretical lower bound* against which real policies are measured.


### Common Misconception


*"MIN is what we should implement."*


MIN requires knowledge of the future. The OS has no such knowledge. Real workloads do not announce their access patterns in advance. MIN is a yardstick, not an algorithm. The question is: *how close can we get without a crystal ball?*


### Definition: Page replacement policy


**Definition:** A *page replacement policy* is the algorithm the OS uses to select which resident page to evict when a fault occurs and physical memory is full. Policies differ in how they approximate the optimum MIN using information available at runtime.


## 15.3 FIFO: Evict the Oldest


### Example: FIFO replacement


Maintain a queue of resident pages in the order they were loaded. Evict from the head.


Reference stream `0 1 2 3 0 1 4`, 3 physical frames:


```
Access: 0 1 2 3 0 1 4
Queue:  0 1 2 3 0 1 4      (evict front as queue fills)
             ↑ evict 0  → miss
                ↑ evict 1  → miss (0 re-faulted)
                           ↑ evict 2
                              ↑ evict 3, which was just re-added
```


FIFO does not care how often a page has been used. A page might be very hot, but if it was loaded first, it goes first.


### Pattern


FIFO is easy to implement (just a queue) and has nothing to do with usage. Its performance on real workloads is poor — it evicts hot pages that happen to be old, while retaining cold pages that happen to be recent.


### Belady's anomaly


FIFO has a strange property: *adding more memory can increase the miss rate*. László Bélády discovered a reference stream where FIFO on 4 frames has more misses than on 3. This surprising violation of the expected "more memory = fewer misses" is a sign that FIFO is not a well-founded policy.


Algorithms that avoid Belady's anomaly are called *stack algorithms*: their set of resident pages at any time with M frames is a superset of the set with M−1 frames. LRU is a stack algorithm. FIFO is not.


## 15.4 LRU: Evict the Least Recently Used


### Example: LRU replacement


Track, for each resident page, the time of its last access. On eviction, choose the page with the oldest access time.


The intuition: **recent past is a good predictor of near future.** A page accessed one second ago is likely to be accessed again soon; a page last touched an hour ago is probably done being used.


Same reference stream, same 3 frames:


```
Access: 0 1 2 3 0 1 4
Time:   1 2 3 4 5 6 7

After 0 (t=1): resident {0}                     — miss (cold).
After 1 (t=2): resident {0,1}                   — miss (cold).
After 2 (t=3): resident {0,1,2}                 — miss (cold).
After 3 (t=4): evict 0 (oldest, t=1).           — miss. Resident {1,2,3}, 3 at t=4.
After 0 (t=5): evict 1 (oldest, t=2).           — miss. Resident {0,2,3}, 0 at t=5.
After 1 (t=6): evict 2 (oldest, t=3).           — miss. Resident {0,1,3}, 1 at t=6.
After 4 (t=7): evict 3 (oldest, t=4).           — miss. Resident {0,1,4}, 4 at t=7.
```


This stream is adversarial: the 3-frame cache is smaller than the distinct working set, so LRU misses on all 7 accesses — the first three are cold-start misses and the next four are capacity misses. That is LRU's worst case, not its typical behavior. On workloads with temporal locality — the common case — LRU performs close to MIN, because a recently used page in a real program is very likely to be used again soon.


### Pattern


LRU captures temporal locality: pages used recently are kept, pages not used recently are dropped. This matches how most programs actually behave. For loops, data structures accessed repeatedly, and stacks of function calls, LRU is a near-optimal approximation.


### Common Misconception


*"LRU is used in real operating systems."*


Not in its pure form. True LRU requires updating a time-stamp on *every* memory access — something neither hardware nor software can afford to do at memory speed. Real kernels use *approximations* to LRU. The exact mechanisms are the subject of Sections 15.6 and 15.7.


### Definition: LRU


**Definition:** *Least Recently Used (LRU)* replacement evicts the resident page whose last access is furthest in the past. Exact LRU requires tracking every access to every resident page, which is infeasible at hardware speed. LRU is a target that real policies approximate.


## 15.5 LFU and Other Policies


### LFU: Least Frequently Used


Maintain a counter per page. On access, increment. On eviction, choose the page with the smallest count.


Good for workloads where some pages are intrinsically hotter than others. Bad for workloads where hotness shifts over time — a formerly hot page can accumulate a high count and stay resident long after it has cooled off.


### Random


Pick a random resident page to evict. Surprisingly competitive: without a clear pattern, random selection avoids the pathological cases of FIFO and does not require timestamps or counters. But it leaves performance on the table for workloads with genuine locality.


### Segregated: separate working-set tracking


Give each process a share of memory and let each run its own replacement. Or: distinguish *file cache* pages from *anonymous* pages and apply different policies to each. Modern kernels do this to some extent.


### Pattern


No single policy wins on every workload. The OS must be general-purpose, so it typically implements an LRU-like policy with carefully tuned heuristics and workload-specific escape hatches.


## 15.6 Approximating LRU: Clock


### Example: The Clock algorithm


Exact LRU is infeasible; random is suboptimal. Clock (a.k.a. Second Chance) is a practical approximation that uses one bit per page — the *reference bit* (R or A), set by the hardware on every access.


Imagine all resident pages arranged in a circle, with a clock hand pointing at the "next candidate" for eviction.


On a fault, the OS advances the hand. For each page the hand passes:


- If R = 1, clear R to 0 and advance the hand. (Give this page a second chance.)
- If R = 0, evict this page.


Repeat until an eviction happens.


```
Circle: page A (R=1), page B (R=0), page C (R=1), page D (R=1)
Hand starts at A. A has R=1 → clear to 0, advance.
  B has R=0 → evict B. Done.
```


Pages that are accessed frequently have R=1 when the hand arrives; they survive (one access later, their R is cleared, so unless they're touched again, they'll be evicted on the next round). Pages that have been idle have R=0 and get evicted promptly.


### Pattern


Clock approximates LRU with constant time per eviction (one hand advance per evicted page in the common case) and one bit per page (the R bit is set by hardware on every access — free). It is the basic mechanism behind most real-world page replacement implementations.


### Enhancements


Many kernels use *two-handed clock*: one hand clears R bits (advancing quickly), another hand evicts pages with R=0 (advancing more slowly). The gap between the hands is tuned to how aggressive eviction should be. This is essentially what Linux's *LRU lists* implement.


Dirty pages are often handled separately: an evicted-but-dirty page must be written to swap, which is expensive; the OS prefers to evict clean pages first, or to write dirty pages in the background so they are clean when the hand arrives.


### Common Misconception


*"Clock is a hack — we should use real LRU."*


Clock often *beats* exact LRU in practice. Exact LRU has one pathology: a sequential scan of a large dataset that touches every page once, evicting all the actually-hot pages in the process. Clock's reference-bit-based aging is less aggressive and often preserves hot pages better on scans. Real systems use tuned clock variants because they work, not because they're forced to.


## 15.7 Page Replacement in Practice


### Linux: LRU lists + active/inactive


Linux maintains two LRU-ordered lists per memory zone: the *active* list and the *inactive* list. New pages enter the inactive list. Pages on the inactive list that are accessed get promoted to the active list. Pages on the active list that haven't been accessed recently demote to the inactive list. Eviction always picks from the inactive list.


This is a two-level Clock: recently-accessed pages are protected on the active list; scan-like accesses that touch a page only once keep it on the inactive list, where it's cheap to evict.


### Pattern


Real policies account for:


- **Page type:** anonymous (swap-backed) vs. file-backed, executable vs. data.
- **Dirty vs. clean:** writing dirty pages is expensive; the OS may evict clean pages preferentially and batch dirty writes.
- **Recency tiers:** hot pages on fast tiers, cold pages on slower tiers or swap.
- **Cgroup / container accounting:** on multi-tenant systems, ensuring no single tenant can blow the cache for everyone.


Linux's page allocator uses dozens of tunables and heuristics built on top of Clock/LRU to balance these factors. The resulting system is complex, but each piece is an engineering answer to a workload observation.


## 15.8 Thrashing


### Example: When replacement fails


A workload needs a 10 GB working set. Physical memory is 8 GB. After the cache fills, every new access evicts a page that the process will need almost immediately — so the evicted page faults back in, evicting another imminently-needed page, and so on.


Over a short window, the CPU may be blocked waiting for disk 95% of the time. Throughput collapses. The system *is* doing I/O, but the I/O is not making progress — it's just shuffling pages.


This is **thrashing**.


### Definition: Thrashing


**Definition:** *Thrashing* is a system state in which page replacement activity consumes most of the machine's CPU and I/O bandwidth, while making little forward progress because evicted pages are needed again almost immediately. Thrashing occurs when the combined working set of runnable processes substantially exceeds physical memory.


### Pattern


The OS cannot cure thrashing by picking a better policy — no policy succeeds when the working set simply does not fit. The only real solutions:


- **Reduce the working set.** Swap out (or kill) an entire process to free enough memory that the remaining processes fit. This is called *admission control*. Linux's OOM killer is one implementation.
- **Add more physical memory.** The only permanent solution.
- **Page ahead intelligently.** Predict which pages will be needed and fetch them before they're faulted; combine multiple misses into one disk operation. Helps at the margins.


Paging-out an entire process is sometimes called **swapping** in the classical sense — as distinct from demand paging, which swaps individual pages. Classical swapping was common in early systems; modern systems use it as a last resort.


### Common Misconception


*"A faster disk fixes thrashing."*


Faster disk makes thrashing less catastrophic — each major fault costs less. But if the workload cannot fit and the access pattern has no locality, no disk speed saves you. A solid-state drive at 10 µs per read is better than a spinning disk at 5 ms, but still 10,000× slower than RAM at 1 ns. The fix is to fit the working set in memory.


## 15.9 Chapter Summary


- Page replacement policies decide which resident page to evict when a new page must be brought in.
- **MIN** (Bélády's optimum) is the theoretical lower bound but requires future knowledge.
- **FIFO** evicts the oldest-loaded page; simple but poor, and suffers Belady's anomaly (more memory, more misses).
- **LRU** evicts the least recently used; approximates the optimum on temporally-local workloads but is too expensive to implement exactly.
- **Clock** approximates LRU using a per-page reference bit that the hardware sets on access. It is the basis of real kernel implementations.
- **Thrashing** occurs when the working set exceeds physical memory; no policy fixes it. Solutions involve reducing active memory or adding RAM.
- Real policies (e.g., Linux's active/inactive LRU lists) blend Clock-like aging with workload-specific heuristics.


This closes the memory arc. Chapter 16 opens Threading Plan C — **The Mutex.** We will watch a simple shared counter go from correct-in-sequential-code to broken-under-concurrency to fixed-with-a-lock. The concurrency arc runs six chapters (Ch. 16-21); it is one of the most intellectually dense parts of the book, and one of the most important.


## 15.10 Exercises


### Concept Check


**Q1.** What is Belady's MIN, and why is it unimplementable?


**Answer:** MIN (also called OPT) is the replacement policy that evicts the page whose next use is furthest in the future. It minimizes miss rate over any given reference stream — no other policy can do better. It is unimplementable because it requires knowledge of future memory accesses, which the OS does not have. MIN serves as a theoretical lower bound for comparing real policies.


**Q2.** Describe Belady's anomaly. Why is it a concern?


**Answer:** Belady's anomaly is the counterintuitive phenomenon that, under FIFO, adding more physical frames can *increase* miss rate on certain reference streams. It is a concern because it shows that FIFO is not a well-founded policy: "more memory" should always help, and an algorithm that can regress when given more resources has structural flaws. Stack algorithms (including LRU) do not suffer Belady's anomaly.


**Q3.** In the Clock algorithm, what does the reference bit tell us, and how does the hand use it?


**Answer:** The *reference bit* (R) is set to 1 by hardware on every access to the page. The clock hand advances through resident pages; when it encounters a page with R = 1, it clears R to 0 and advances (giving the page a "second chance"). When it encounters a page with R = 0, it evicts that page. The effect: recently-accessed pages are preserved (their R is 1 when the hand arrives), while idle pages are evicted promptly.


**Q4.** Define thrashing. Why can't a better replacement policy fix it?


**Answer:** Thrashing is a state where the combined working set of running processes exceeds physical memory by enough that every evicted page is needed almost immediately, causing continuous major faults that dominate the machine's time. No replacement policy can fix it because the problem is *capacity*, not *choice*: whatever pages are resident, the missing ones are needed soon. The only real remedies are reducing the active working set (swap out or kill a process) or adding RAM.


### Application Problems


**Q5.** Reference stream `A B C A B D A B C D`, 3 frames, using FIFO. Count misses.


**Answer:**


- A: miss, load. Mem={A}.
- B: miss, load. Mem={A,B}.
- C: miss, load. Mem={A,B,C}.
- A: hit. Mem={A,B,C}.
- B: hit. Mem={A,B,C}.
- D: miss, evict A (oldest). Mem={B,C,D}.
- A: miss, evict B. Mem={C,D,A}.
- B: miss, evict C. Mem={D,A,B}.
- C: miss, evict D. Mem={A,B,C}.
- D: miss, evict A. Mem={B,C,D}.


Total misses: 7 out of 10 references.


**Q6.** Same reference stream, 3 frames, using LRU. Count misses.


**Answer:**


- A: miss. Mem={A}.
- B: miss. Mem={A,B}.
- C: miss. Mem={A,B,C}.
- A: hit. (LRU order: B, C, A → A most recent.)
- B: hit. (Order: C, A, B.)
- D: miss. Evict C (least recent). Mem={A,B,D}. Order: A, B, D.
- A: hit. Order: B, D, A.
- B: hit. Order: D, A, B.
- C: miss. Evict D (least recent). Mem={A,B,C}. Order: A, B, C.
- D: miss. Evict A. Mem={B,C,D}.


Total misses: 6 out of 10. LRU beats FIFO by 1 miss on this stream.


**Q7.** A workload's working set is 6 GB. Physical memory is 4 GB. The disk delivers 500 MB/s (4 KB page = 8 µs per page). Estimate the maximum sustainable throughput of "useful" work if every access is a miss.


**Answer:** With every access a major fault, the CPU is blocked for disk I/O on every reference. If each page takes 8 µs to fetch, the system can service at most 1 / (8 µs) = 125 K page faults per second. Even if each page served, say, 1000 memory references before the next miss (locality at page granularity), that's 125 million memory references per second — two to three orders of magnitude slower than the CPU's actual memory bandwidth.


In practice, thrashing workloads see CPU utilization of under 10% and throughput collapses to a small fraction of the machine's non-thrashing rate. The only fix is to reduce the working set or add RAM.


**Q8.** A system implements Clock with a single hand. On average, how many pages does the hand visit per eviction? What determines the answer?


**Answer:** The hand visits, on average, `1 / (1 - R̄)` pages per eviction, where `R̄` is the fraction of pages with R = 1 when the hand arrives. If 50% of pages have R = 1 on arrival (moderately active), the hand visits 2 pages per eviction on average. If 90% have R = 1 (very active workload), it visits 10 pages — which amounts to clearing most R bits before finding a victim.


What determines R̄: the rate of page accesses relative to the rate of evictions. If evictions are rare (memory pressure is low), most pages have been touched since the last hand sweep, so R̄ is high. If evictions are frequent (memory pressure is high), the hand sweeps quickly, R bits get cleared between accesses, and R̄ is lower.


Two-handed Clock exists to decouple these rates: the leading hand clears R bits at a tunable pace, keeping the lagging hand's R̄ low and predictable regardless of eviction rate.


### Think Deeper


**Q9.** LRU is an approximation of Belady's MIN based on a statistical claim: "recent past predicts near future." This claim is true for most programs. But some workloads violate it. Name one such workload and explain what replacement policy might serve it better.


**Answer:** *Sequential scans of large data* violate LRU's assumption. Consider a program that reads a 100 GB file sequentially once. Each page is touched once, then never again. Under LRU, every page is "most recently used" at the moment it's read, so LRU treats the page as fresh and worth keeping. The result: the scan evicts the actually-hot pages (code, metadata, hash tables) in favor of stream-read pages that will never be touched again.


A better policy for this workload: **MRU** (Most Recently Used) or **scan-resistant** policies that recognize sequential access patterns and drop the read-once page immediately. Linux's `fadvise(FADV_DONTNEED)` and `MADV_SEQUENTIAL` hints allow programs to tell the kernel "I'm doing a one-time scan, don't pollute the cache." The kernel then uses a policy closer to MRU for that file.


More generally, the lesson: a single policy cannot serve all workloads. Real kernels combine a base policy (LRU-like) with workload-specific hints and separate-tier tracking. Linux's active/inactive list, ZFS's ARC (adaptive replacement cache), and databases' buffer-pool managers all encode some form of this lesson.


**Q10.** Thrashing is a system-level failure whose cure is not a better policy but a better resource allocation. Compare this to other OS-level resource problems (CPU starvation, disk queue overload, network congestion) and extract a general principle about when mechanism is the answer and when policy is.


**Answer:** Mechanism defines *what is possible*; policy defines *what to do given choices*. When demand fits capacity, policy matters — a good scheduler or replacement algorithm can deliver near-optimal throughput and latency. When demand exceeds capacity, policy merely reshuffles who suffers. No scheduling algorithm can give CPU time to every process when the sum of demands exceeds 100% CPU; no replacement algorithm can keep the working set resident when the working set exceeds RAM; no queueing algorithm can serve more requests than the disk can drain.


The general principle: **policy is a second-order lever that matters only in the over-provisioned regime.** In the under-provisioned regime, the right response is to change the mechanism, the scale, or the offered load — add CPUs, add RAM, add disks, or push load back to clients. Operations engineers recognize this pattern: when a system is slow but resources are busy but not saturated, tune policy. When a system is slow because a resource is saturated, the only real fix is capacity.


This principle applies at every layer:


- **CPU starvation:** a low-priority process never runs. Cure: fairness policy (CFS). Works if CPU has slack.
- **Scheduler thrashing:** ten processes all need CPU, scheduler overhead dominates. Cure: reduce runnable count. No scheduler can make 10 processes run on 1 CPU *fast*.
- **Disk queue overload:** requests accumulate faster than the disk drains. Cure: admission control, not a better I/O scheduler.
- **Network congestion:** packets queue faster than the link drains. Cure: backpressure and AIMD (additive increase, multiplicative decrease), not clever queueing.


The OS's replacement policy is one manifestation of a more general design wisdom: *at saturation, the only decision is who to reject.* Modern OS designers know this, which is why Linux's OOM killer exists and why high-performance servers often reject requests under load rather than queueing them. Thrashing was the original example; the lesson applies everywhere.

© Socratopia — socratopia.app← PreviousChapter 14. Swapping Mechanisms and Page FaultsNext →Chapter 16. Concurrency — Threads and Race Conditions•*Thrashing exposes a fundamental truth: replacement policy only matters when demand fits capacity — when the working set exceeds RAM, every algorithm just shuffles who suffers. This principle (policy is a second-order lever; at saturation, add capacity or shed load) applies unchanged to CPU scheduling, disk I/O queues, and network congestion control.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16. Concurrency — Threads and Race Conditions


## 16.1 A Counter That Cannot Count


Consider the following program:


```
int counter = 0;

void *increment(void *arg) {
    for (int i = 0; i &#x3C; 1000000; i++) {
        counter = counter + 1;
    }
    return NULL;
}

int main(void) {
    pthread_t t1, t2;
    pthread_create(&#x26;t1, NULL, increment, NULL);
    pthread_create(&#x26;t2, NULL, increment, NULL);
    pthread_join(t1, NULL);
    pthread_join(t2, NULL);
    printf("counter = %d\n", counter);
    return 0;
}
```


Two threads. Each increments `counter` one million times. The expected answer: `2000000`.


Run it on any multicore machine and you get something like:


```
$ ./counter
counter = 1289415
$ ./counter
counter = 1548203
$ ./counter
counter = 2000000
$ ./counter
counter = 1087411
```


The output is *different every time*. Sometimes it is right. Most times it is wrong. Worse, there is no pattern — the same program run twice produces different results.


This is the canonical **race condition**. The counter cannot count, because two threads are racing to update it and the hardware does not guarantee they take turns. Updates get lost.


This chapter opens the concurrency arc. Chapters 2-8 solved CPU virtualization: one CPU, many processes. Chapters 9-15 solved memory virtualization: one RAM, many address spaces. Now the problem is different: within a single process, several *threads* share one address space and need to coordinate their updates to shared memory. The OS helps by providing threads, but the coordination is ultimately a joint effort between the OS, the hardware, and the programmer.


This chapter introduces **Threading Plan C: The Mutex.** We start with the broken counter above and spend six chapters turning it into a correct concurrent program, along the way learning locks, condition variables, semaphores, and the deadlock and race bugs that make concurrency the hardest topic in this book.


## 16.2 Threads


### Example: Threads within a process


A **thread** is an independent stream of execution that shares an address space with other threads in the same process. Every thread has:


- Its own program counter (so different threads can be at different points in the code)
- Its own stack (so local variables and function calls don't interfere)
- Its own set of CPU registers


What threads *share*:


- The code (text) segment
- The data and heap segments
- Open file descriptors, signal handlers, etc.


Two threads in the same process see the same `counter` variable. They see the same `malloc`'d objects. They see the same open files. They just have independent control flow.


### Pattern


A process is fundamentally "an instance of a program." A thread is fundamentally "an instance of execution within a program." The OS schedules both; context-switching between threads of the same process is cheaper than between different processes (no page table change, no TLB flush if ASIDs are not used), which is why multithreaded programs are preferred over multiprocess programs when the workload needs shared memory.


### Definition: Thread


**Definition:** A *thread* is an execution context — program counter, stack, and register state — that shares an address space with other threads in the same process. Multiple threads in one process can execute different code paths simultaneously on multiple CPU cores, while accessing the same global and heap data.


### How threads are created


POSIX threads (`pthread`) are the standard C interface on Unix. The basic call:


```
pthread_create(&#x26;thread_id, attrs, function, arg);
```


Creates a new thread that starts running `function(arg)` concurrently with the caller. The caller continues its own execution. Eventually, both threads may be running on different cores.


`pthread_join(thread_id, NULL)` blocks until the named thread finishes. Analogous to `wait` for processes.


## 16.3 Why the Counter Breaks


### Example: The three machine instructions


The C statement `counter = counter + 1` compiles to roughly three machine instructions:


```
mov eax, [counter]    ; load the current value into register EAX
add eax, 1            ; increment the register
mov [counter], eax    ; store the register back into memory
```


Three steps: **load, modify, store.**


Now imagine two threads each want to do `counter = counter + 1`, starting when `counter = 5`.


**Possible execution order A (correct):**


```
Thread 1:  load eax, counter     (eax=5)
Thread 1:  add eax, 1             (eax=6)
Thread 1:  store counter, eax     (counter=6)
Thread 2:  load eax, counter     (eax=6)
Thread 2:  add eax, 1             (eax=7)
Thread 2:  store counter, eax     (counter=7)
```


Final `counter = 7`. Each increment is seen.


**Possible execution order B (broken):**


```
Thread 1:  load eax, counter     (eax=5)
Thread 2:  load eax, counter     (eax=5)
Thread 1:  add eax, 1             (eax=6)
Thread 2:  add eax, 1             (eax=6)
Thread 1:  store counter, eax     (counter=6)
Thread 2:  store counter, eax     (counter=6)
```


Final `counter = 6`. One increment is *lost*. Both threads read the same value, both added one, both wrote 6. The second store didn't overwrite a *newer* value; it overwrote the old value and erased thread 1's update.


### Pattern


The bug is not about which thread is "fast" or "slow." Both possibilities can happen on the same hardware depending on how the OS scheduler interleaves the threads, whether a timer interrupt falls between the load and store, whether one core is cached and another is not — a thousand little things. The order *is not deterministic*. The hardware is free to pick any interleaving, and every execution can pick a different one.


Even for this toy example the combinatorics explode. With two threads each executing 3 instructions, the number of distinct interleavings is $\binom{6}{3} = 20$
### Definition: Race condition


**Definition:** A *race condition* is a situation in which the outcome of a computation depends on the timing or interleaving of concurrent operations. Race conditions are bugs: programs with race conditions may work most of the time, then fail under different scheduling or load, producing incorrect or inconsistent results.


### Common Misconception


*"Adding `volatile` fixes the bug."*


`volatile` tells the compiler not to cache `counter` in a register across statements. It does not prevent two threads from interleaving their load-modify-store sequences. The bug is not in the compiler; it is in the interleaving. `volatile` is a tool for memory-mapped I/O and signal handlers, not for thread synchronization.


## 16.4 Critical Sections


### Example: Identifying the problem region


The broken region is the three-instruction sequence load-modify-store. During those three instructions, if another thread interrupts, the update can be lost.


We want this property: when a thread executes load-modify-store on `counter`, *no other thread is allowed to touch `counter` until the current one finishes.*


### Definition: Critical section


**Definition:** A *critical section* is a sequence of instructions that accesses shared data and must execute without interference from other threads. If multiple threads access the same shared data concurrently, and at least one access is a write, those accesses must be inside a critical section to avoid race conditions.


### Pattern


The concurrent program's correctness reduces to identifying critical sections and ensuring **mutual exclusion** — that is, at most one thread executes a given critical section at a time.


### What we need from the system


A mechanism that we can wrap around any critical section:


```
enter_critical_section();
counter = counter + 1;
leave_critical_section();
```


Between `enter` and `leave`, we want a guarantee: no other thread is in a critical section for `counter` right now. That mechanism is the **lock** or **mutex**. Chapter 17 describes how it works. This chapter establishes *why it is needed.*


## 16.5 The OS's Role and the Programmer's Role


Concurrency is hard because the responsibility is *divided*:


- **Hardware** provides atomic instructions and memory-ordering guarantees (or doesn't — which matters in surprising ways).
- **OS** provides thread scheduling and primitives (locks, condition variables, semaphores).
- **Programmer** must use those primitives correctly to make programs race-free.


No single layer can solve the problem alone.


### Example: What the OS cannot do


Could the OS simply make every assignment to a shared variable atomic? No — for three reasons:


1. **The hardware doesn't support it at scale.** Making every memory access atomic would serialize all memory traffic. Performance would collapse.
2. **The OS doesn't know what is shared.** A variable is just a memory location. Whether it is accessed by multiple threads is a property of the program, not of the memory. The OS has no way to infer this.
3. **Even if it did, single instructions aren't the right granularity.** A critical section often spans multiple operations (read two fields and write back a derived value). Atomicity at the *instruction* level doesn't give atomicity at the *operation* level.


So the OS provides tools and the programmer uses them. The programmer must annotate their own critical sections.


### Pattern


Concurrency cannot be transparent. Unlike address spaces (transparently private per process) or scheduling (transparently multiplexed CPU), concurrency requires *programmer awareness*. Getting concurrency right demands understanding the machine's concurrency model and applying primitives like locks. This is why concurrency is hard: it breaks the abstraction shield and exposes the programmer directly to the machine's nature.


## 16.6 Atomicity, Visibility, Ordering


The concurrency problem has three distinct aspects, each of which can break independently:


### Atomicity


An operation is **atomic** if it appears to execute as one indivisible step — either it hasn't happened yet or it has completed, never in the middle. `counter = counter + 1` is *not* atomic, as we saw.


Hardware provides atomic primitives: a single-word read is atomic (you never see half-updated bytes on a properly-aligned access). A single-word write is atomic. But a read-modify-write is *not* atomic unless you use a special instruction (e.g., x86's `lock add` or the `cmpxchg` instruction — Chapter 17).


### Visibility


Even if two threads run in some order, a write by thread 1 must eventually *become visible* to thread 2. On a single-core CPU, visibility is immediate. On multicore with per-core caches, a write may sit in core 1's cache for some time before propagating. Until then, core 2 reads a stale value.


Hardware cache coherence protocols (MESI and cousins) ensure writes eventually propagate. But the *timing* of propagation — how soon a read sees a recent write — is not instantaneous, and relying on it is fragile.


### Ordering


Compilers and CPUs reorder instructions for performance. A write followed by an unrelated read may be reordered to read-then-write if the compiler determines the outcome is the same. From the writing thread's perspective, the program behavior is unchanged. But from another thread's perspective, the write happened *after* the read, not before. This is called **memory reordering** and can produce surprising behavior in concurrent code.


### Pattern


Synchronization primitives (locks, condition variables, atomics) address all three aspects: they make the locked region appear atomic, ensure writes in the region are visible to subsequent readers, and establish ordering between locked regions across threads. When we introduce locks in Chapter 17, keep these three aspects in mind — the lock does all of them at once.


### Common Misconception


*"Multicore machines are just faster single-core machines."*


No. Multicore machines have fundamentally different concurrency behavior than single-core. On a single core, a sequential program can only be interrupted between instructions, not during them; atomicity at the instruction level is free. On multicore, two threads can be truly simultaneous; any sequence the programmer treats as a single logical step must be explicitly made atomic. Visibility and ordering introduce effects that simply do not exist on single-core.


Much legacy code was written for single-core machines and survives by accident. Moving such code to multicore exposes latent race conditions. Linus Torvalds called this "the hardest thing about the transition to multicore."


## 16.7 Thread Safety


A function is **thread-safe** if it can be called simultaneously from multiple threads without causing incorrect behavior. Some functions in the C standard library are thread-safe; some are not. The `strtok` function, for example, is not thread-safe (it uses a static internal state). The replacement `strtok_r` takes a caller-provided state and is thread-safe.


A shared data structure (list, hash table, tree) is thread-safe if its operations can be invoked simultaneously from multiple threads and maintain the data structure's invariants. Not all libraries provide thread-safe data structures; some provide thread-safe variants explicitly.


### Pattern


Thread-safety is a property of code, not of data. The same piece of data can be accessed safely by one thread or safely by many depending on what code does the access. Documenting thread-safety is a library's responsibility; respecting it is the caller's.


## 16.8 Chapter Summary


- A **thread** is an execution context (PC, stack, registers) that shares an address space with other threads in the same process.
- Multiple threads executing on shared data can produce a **race condition**: the program's result depends on the nondeterministic interleaving of instructions.
- `counter = counter + 1` is three instructions (load, modify, store). Two threads' sequences can interleave such that one update is lost.
- A **critical section** is a code region that accesses shared data and must not be interrupted by other threads' critical sections on the same data.
- Correct concurrent programs require the programmer to identify critical sections and use synchronization primitives (locks, condition variables, semaphores) to enforce **mutual exclusion**.
- Concurrency has three aspects: atomicity, visibility, and ordering. Synchronization addresses all three.


Chapter 17 introduces the **lock** — the primary primitive for mutual exclusion — and shows how hardware atomic instructions (test-and-set, compare-and-swap) make correct lock implementations possible. We will fix the broken counter. The Plan C thread continues.


## 16.9 Exercises


### Concept Check


**Q1.** What is the difference between a process and a thread?


**Answer:** A *process* is an isolated execution environment with its own address space, file descriptors, and so on. A *thread* is an execution context within a process — its own program counter, stack, and registers — that shares the process's address space with other threads. Two threads in one process see the same global variables and heap; two threads in different processes see only what they explicitly share (IPC, shared memory, files). Context-switching between threads is cheaper than between processes because the page table and many kernel structures are preserved.


**Q2.** The statement `counter = counter + 1` produces a race condition with two threads. Why would `counter++` have the same problem?


**Answer:** Both compile to the same three-instruction sequence: load the current value, increment, store. `++` is not a guarantee of atomicity — it is a notational convenience for the same load-modify-store pattern. Any language-level expression that implements "read, transform, write" is vulnerable to race conditions between two threads, regardless of the syntactic sugar used.


**Q3.** Define critical section and mutual exclusion.


**Answer:** A *critical section* is a region of code that accesses shared data and must not execute concurrently with other critical sections accessing the same data. *Mutual exclusion* is the property that at most one thread executes a given critical section at any time. Synchronization primitives (locks) enforce mutual exclusion around user-identified critical sections.


**Q4.** Concurrency correctness has three aspects — atomicity, visibility, ordering. Briefly explain each.


**Answer:**


- *Atomicity:* an operation appears to execute all-at-once from other threads' perspective; no partially-completed state is observable.
- *Visibility:* a write by one thread eventually becomes observable by other threads. On multicore with caches, this is not instantaneous without synchronization.
- *Ordering:* the apparent order of operations is consistent across threads. Hardware and compilers may reorder instructions; synchronization prevents reorderings that would violate the program's intent.


### Application Problems


**Q5.** Two threads each run `counter += 1` once, starting from `counter = 0`. List every possible final value of `counter`.


**Answer:** `1` or `2`. The canonical interleavings produce these:


- If thread 1 completes its load-modify-store before thread 2 begins, final value is 2.
- If both threads load 0 before either stores, both add 1 to 0, both store 1. Final value is 1.


On a multicore with store buffers, you might naïvely think a thread could read a very stale value from cache and produce 0, but hardware cache coherence ensures each thread's final read/write is consistent with the sequence *it observed*. Some reordering effects become visible on weaker memory models, but for a simple counter the outcomes are 1 and 2. The key point: *no sequential single-thread execution* could produce 1 starting from 0 and incrementing twice. 1 is a concurrency artifact.


**Q6.** Suppose you run the broken counter program 100 times. Sometimes the result is exactly `2000000`. How is it possible for a race-prone program to occasionally produce the correct answer?


**Answer:** Race conditions don't *force* incorrect results — they *permit* them. If, during a particular execution, the scheduler happens to run each thread to completion without interleaving their load-modify-store sequences, or if each interleaving happens to pick an ordering where no updates are lost, the final answer is correct. This is precisely what makes race conditions insidious: *they may not manifest during testing*, but they can manifest in production when the timing is different. A race-free program is correct by construction; a race-prone program that happens to produce correct results is correct by luck.


**Q7.** Write a short C program using two threads in which, without synchronization, thread 1 might read from a variable that thread 2 has not yet written — producing uninitialized-memory behavior. Describe the bug and how it relates to visibility.


**Answer:**


```
int ready = 0;
int data = 0;

void *producer(void *arg) {
    data = 42;       // (A)
    ready = 1;       // (B)
    return NULL;
}

void *consumer(void *arg) {
    while (!ready) { }  // (C) spin until ready
    printf("%d\n", data); // (D)
    return NULL;
}
```


The bug: the consumer observes `ready = 1` and reads `data`, expecting `42`. But:


- *Without atomicity:* trivial in this example, since single-word reads/writes are atomic on aligned data. Not the issue here.
- *Without visibility:* the producer's write to `data` may sit in a store buffer on its core; the consumer on another core may see `ready = 1` before `data = 42` has propagated. The consumer reads `data = 0`.
- *Without ordering:* the compiler or CPU may reorder (A) and (B), completing the store to `ready` before the store to `data`. Consumer again reads `data = 0`.


Visibility is the most subtle: everything happens in the intended program order, but caches haven't synchronized yet. Adding a *memory barrier* or using `atomic_store_explicit` with release/acquire semantics ensures both the order and the visibility. A lock or a condition variable gives both as a consequence of how they're implemented.


**Q8.** The `strtok` function in C's standard library is not thread-safe. Explain what kind of internal state it maintains and how two threads calling `strtok` concurrently can produce incorrect results.


**Answer:** `strtok(str, delim)` saves a pointer to its position in the string in a *static* variable. On the next call with `NULL`, it picks up where it left off. If two threads call `strtok` concurrently, they stomp on each other's static state: thread 1's saved pointer is overwritten by thread 2's call, so when thread 1 calls `strtok(NULL, ...)` again, it gets a pointer into thread 2's string, not its own.


The result can be anything: reading past the end of an unrelated string, crashing, returning a nonsense token. `strtok_r` — the reentrant variant — takes a caller-provided pointer instead of using internal state, making each thread's state independent and the function thread-safe.


### Think Deeper


**Q9.** The broken counter appears in virtually every concurrency course as the introductory example. Why is such a tiny, artificial example effective pedagogy, and what real-world systems suffer from essentially the same bug?


**Answer:** The tiny example works because it isolates the *core* concurrency phenomenon — a shared mutable variable with nondeterministic interleaving — without distracting mechanics. The reader can hold the entire program in their head and still be surprised by the outcome. Surprising students is the pedagogical goal: "I thought 2,000,000 was deterministic; the machine says no."


The same bug appears at scale in:


- **Database transactions without locking.** Two transactions read a row, compute a new value, and write it back. Lost update, losing a deposit or double-spending an item.
- **Reference counting.** Two threads decrement a refcount, both reach zero at the same time, both free the object. Use-after-free.
- **Increment counters in metrics / telemetry.** A heavily-contended counter loses a nontrivial fraction of increments. Observability breaks: dashboards show lower rates than reality.
- **Bank account updates.** The classic textbook example — two simultaneous deposits, both read balance 100, both add their amount, both write back. One deposit vanishes.
- **Inventory systems.** Two requests check stock, both see 1, both decrement to 0, both ship. You oversell.


Each is the same bug the counter example demonstrates, dressed in application-specific clothing. The counter is not artificial; it is the essential form of a class of bugs that shows up constantly in real systems. Teaching it first is efficient.


**Q10.** A colleague proposes: "Just run all concurrent programs on a single core. Then no race conditions can occur." Evaluate this proposal seriously. What does it miss?


**Answer:** The proposal is superficially attractive and wrong in multiple ways:


1. **It does not eliminate races, only mutates them.** On a single core, two threads do not run simultaneously, but they can still interleave at the instruction level (or between instructions, at preemption points). `counter = counter + 1` takes three instructions; a timer interrupt between the load and store still allows the other thread to run, read the old value, and cause a lost update. Single-core reduces the probability of some race timings but does not eliminate them.


2. **It abandons multicore performance.** Modern machines have 8-128 cores. Restricting to one core leaves most of the hardware idle. Performance for anything CPU-bound collapses by a factor of N.


3. **It does not address I/O-driven concurrency.** Even on one CPU, an I/O completion interrupt can preempt execution at an arbitrary instruction. The same race between two "non-simultaneous" execution contexts happens.


4. **It forbids legitimate concurrent workloads.** Servers, databases, and browsers rely on true parallelism. The premise that you can avoid concurrency by running on one core assumes your workload doesn't need parallelism — which most do.


5. **It does not avoid visibility or ordering hazards in distributed systems.** If the program interacts with remote services, the remote side is its own concurrency domain; running locally on one core doesn't help.


The deeper lesson: concurrency is not an artifact of multicore hardware. It arises whenever two execution contexts share mutable state, whether they run simultaneously (multicore) or interleaved (single-core with preemption). The right response is not to avoid concurrency but to reason about it with the right tools — locks, immutability, transactional state, message passing. The next five chapters build those tools.

© Socratopia — socratopia.app← PreviousChapter 15. Page Replacement Policies and ThrashingNext →Chapter 17. Locks and Hardware Atomic Instructions•*The core lesson: a data race isn't about simultaneous execution — it's about unsynchronized access to shared mutable state, which can happen even on a single core when preemption strikes between load and store. The next chapter asks how hardware and the OS team up to give programmers the tools to stop it.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17. Locks and Hardware Atomic Instructions


## 17.1 What We Need


Chapter 16 left us with a counter that loses updates because two threads execute `counter = counter + 1` concurrently. The fix is mutual exclusion: only one thread at a time may be in the critical section that reads, modifies, and writes the shared variable.


We want a primitive:


```
lock(&#x26;m);
counter = counter + 1;
unlock(&#x26;m);
```


The promise: between `lock` and `unlock`, no other thread holds `&#x26;m`. Any other thread that calls `lock(&#x26;m)` waits until the current holder calls `unlock`.


Call this primitive a **lock** or a **mutex** (short for *mutual exclusion*). This chapter explains how a lock is *built*. The construction is surprisingly deep — naive implementations are either wrong or unacceptably slow, and correct implementations require cooperation between hardware (atomic instructions) and the OS (blocking and waking).


Plan C continues: the broken counter from Chapter 16 becomes correct by the end of this chapter.


## 17.2 What a Lock Must Guarantee


Three properties:


1. **Mutual exclusion.** At most one thread holds the lock at a time. Every thread in its critical section is alone.
2. **Progress (no deadlock).** If no thread holds the lock and some thread wants to, some thread must eventually acquire it. The lock doesn't freeze when it's available.
3. **Bounded waiting (fairness).** A thread trying to acquire the lock doesn't wait forever while other threads keep acquiring and releasing it. (Some locks relax this.)


These three come from Dijkstra's 1965 analysis of the mutual exclusion problem. They are the minimum; real locks also want low overhead in the uncontended case and efficient blocking in the contended case.


## 17.3 First Attempt: Just a Flag


### Example: The naive attempt


```
int locked = 0;

void lock() {
    while (locked == 1) { /* wait */ }
    locked = 1;
}

void unlock() {
    locked = 0;
}
```


Does this work? No. It suffers the same bug as the counter.


Thread 1 sees `locked == 0`, is about to set `locked = 1`. Thread 2, on another core, sees `locked == 0` at the same time. Both set `locked = 1`, both enter the critical section. Mutual exclusion fails.


The sequence of "read `locked`, check, write `locked`" is itself not atomic. We built a lock using ordinary memory operations — the same operations that needed protection in the first place. Circular.


### Pattern


To build mutual exclusion, we need a *primitive* that is already atomic at the hardware level — something that reads a memory location and conditionally writes it in a single indivisible step. No sequence of ordinary loads and stores can achieve this on multicore hardware without help. Hardware support is required.


## 17.4 Hardware Atomic Instructions


Modern CPUs provide special instructions that read-modify-write a memory location atomically. Three common ones:


### Test-and-Set (TAS)


Atomically: read the value at an address, write a new value, return the old value.


```
// Pseudocode for hardware test-and-set.
// The hardware guarantees that the read and write inside the
// atomic block below happen as a single, indivisible memory
// transaction — no other core's load or store to *addr can
// be interleaved between them. "return old" is just the
// function returning a register value; it sits outside the
// atomic transaction.
int test_and_set(int *addr, int new_val) {
    int old;
    atomic {
        old = *addr;       // read  ┐ one
        *addr = new_val;   // write ┘ indivisible transaction
    }
    return old;
}
```


On x86, the equivalent is `xchg` (which is implicitly `lock`-prefixed for memory operands) or `lock bts`. ARM uses load-linked/store-conditional pairs (`ldrex/strex` on ARMv7, `ldxr/stxr` on ARMv8) that retry until a single uncontested read-modify-write window is observed — a slightly weaker form that builds TAS semantics in software.


### Compare-and-Swap (CAS)


Atomically: read the value at an address, compare it to an expected value, and *only if they match*, write a new value. Return whether the write happened.


```
bool compare_and_swap(int *addr, int expected, int new_val) {
    if (*addr == expected) {
        *addr = new_val;
        return true;
    }
    return false;
}
```


x86: `cmpxchg` (with `lock` prefix for atomicity). ARM: `ldrex/strex`. This is a more general primitive than TAS: it lets you conditionally update based on whether the value is what you last saw.


### Fetch-and-Add (FAA)


Atomically: read a value, add a constant, write it back, return the old value.


```
int fetch_and_add(int *addr, int amount) {
    int old = *addr;
    *addr = old + amount;
    return old;
}
```


x86: `lock xadd`. Useful for counters that need to be incremented atomically without a lock at all.


### Pattern


Each of these instructions does in one atomic hardware step what a sequence of ordinary loads and stores cannot. The hardware ensures — via cache coherence protocols with special buses or messages — that during the atomic instruction, no other core can access the memory line being updated. All other cores see the change as complete, or not yet begun, but never mid-flight.


### Definition: Atomic instruction


**Definition:** An *atomic instruction* is a CPU instruction that performs a read-modify-write on a memory location as a single indivisible step. During its execution, no other CPU core can observe the location in an intermediate state. Atomic instructions are the foundation on which all mutual-exclusion primitives are built.


## 17.5 Building a Spinlock


### Example: Test-and-set spinlock


With TAS in hand, a correct spinlock:


```
int locked = 0;

void lock(int *l) {
    while (test_and_set(l, 1) == 1) {
        /* spin */
    }
    // now *l == 1 and we own it
}

void unlock(int *l) {
    *l = 0;
}
```


Trace: both threads call `test_and_set(&#x26;locked, 1)` simultaneously. The hardware serializes the two instructions. One of them — say thread 1 — executes first. It reads 0, writes 1, returns 0. Loop exits; thread 1 holds the lock.


Thread 2's TAS executes next. It reads 1 (thread 1's write), writes 1 (no change), returns 1. Loop continues; thread 2 spins. When thread 1 calls `unlock`, `*l = 0`. On thread 2's next iteration, TAS reads 0, writes 1, returns 0. Thread 2 enters.


Mutual exclusion holds. Progress holds (whoever TAS's first gets the lock). Fairness is weak — thread 2 could lose every race to an unfortunately-timed thread 3 — but for most workloads, this is acceptable.


### Pattern: Busy waiting


The spinlock *busy-waits*: the waiting thread consumes CPU doing nothing but testing the lock. If the critical section is short (a few microseconds or less), the waste is minimal and often better than the alternative (blocking). If the critical section is long or heavily contested, spinning wastes CPU that other threads could use.


### Definition: Spinlock


**Definition:** A *spinlock* is a lock implemented by busy-waiting. A thread that cannot acquire the lock repeatedly attempts to acquire it in a tight loop, consuming CPU until the lock becomes available. Spinlocks are efficient when critical sections are short and contention is low.


### Common Misconception


*"Spinlocks are always bad because they waste CPU."*


Spinlocks are *optimal* when the lock is held briefly. Blocking a thread (context-switch out, wait on a queue, context-switch back in) costs thousands of cycles. If the lock will be released in a few hundred cycles, spinning is cheaper. Linux's kernel spinlocks are used precisely because most critical sections in the kernel are very short. The problem with spinlocks is contention over long holds, not the mechanism itself.


## 17.6 The Counter, Fixed


```
int counter = 0;
int counter_lock = 0;

void *increment(void *arg) {
    for (int i = 0; i &#x3C; 1000000; i++) {
        lock(&#x26;counter_lock);
        counter = counter + 1;
        unlock(&#x26;counter_lock);
    }
    return NULL;
}
```


Now the counter cannot lose updates. At any moment, at most one thread is between `lock` and `unlock`, and therefore at most one thread is executing `counter = counter + 1`. The three-instruction sequence is protected. Final value: always `2000000`.


The fix is small (one lock, two lines) and complete. The cost:


- Every increment now takes an atomic instruction plus the lock protocol overhead.
- Contention: when two threads both want the lock, one waits. On four million combined increments across two threads, the total number of lock acquisitions is two million per thread — four million atomic operations total. Much of that time, one thread is spinning.


If we want higher performance, we can use `fetch_and_add(&#x26;counter, 1)` directly — no lock at all, just an atomic instruction — but only because increment-by-1 happens to have a matching atomic primitive. For more complex critical sections (multiple fields, conditional updates), the lock is the right tool.


### Pattern


The lock is a *general-purpose* primitive. It protects arbitrary critical sections, not just single-word updates. It adds overhead in exchange for generality. Atomic instructions alone cover specific patterns — counters, flag sets, linked-list head swaps — but cannot protect multi-step critical sections without building a lock.


## 17.7 Blocking Locks (Mutexes)


For long critical sections, spinning is wasteful. Replace spinning with blocking: the waiting thread asks the OS to put it to sleep, and the OS wakes it when the lock is released.


### Example: Mutex using a queue


```
typedef struct {
    int locked;
    queue_t waiters;
} mutex_t;

void lock(mutex_t *m) {
    while (test_and_set(&#x26;m->locked, 1) == 1) {
        // could not acquire; sleep
        enqueue(&#x26;m->waiters, current_thread);
        park();  // ask the OS to put this thread to sleep
    }
}

void unlock(mutex_t *m) {
    m->locked = 0;
    thread_t *w = dequeue(&#x26;m->waiters);
    if (w) unpark(w);  // wake one waiter
}
```


Cost: a lock acquisition under contention now costs a context switch (thousands of cycles). An uncontended acquisition is still one atomic instruction — very fast.


### Pattern


Modern mutexes blend spinlock and blocking: spin briefly (hoping the current holder releases quickly), then fall back to blocking if still not acquired. Linux's futexes (fast user-space mutexes) implement this pattern: the fast path is one atomic instruction and never enters the kernel; the slow path makes a syscall to block.


### Common Misconception


*"A mutex is more expensive than a spinlock."*


In the uncontended case, both are essentially equivalent — one atomic instruction. Under contention, the mutex can be *cheaper* because waiting threads don't consume CPU while blocked; the machine can schedule other productive work. For critical sections longer than a few microseconds, mutexes almost always beat spinlocks on multithreaded systems.


## 17.8 Memory Barriers


Locks must also handle the visibility and ordering aspects of concurrency, not just atomicity.


### Example: The invisible write


Suppose:


```
int data = 0;
int ready = 0;

// Thread 1:
lock(&#x26;m);
data = 42;
unlock(&#x26;m);

// Thread 2:
lock(&#x26;m);
int d = data;
unlock(&#x26;m);
```


Does thread 2 see `data = 42`? Yes — if the lock implementation includes a **memory barrier** that ensures:


- All writes *before* `unlock` are visible to other cores (release semantics).
- All reads *after* `lock` see the latest committed values (acquire semantics).


Without barriers, thread 1's write to `data` might sit in a store buffer when thread 2 reads. Thread 2's read of `data` might be prefetched from an older cache line. Either way, thread 2 could observe `data = 0` despite the locks.


### Pattern


Locks are bundled with appropriate memory barriers. You don't need to think about barriers when using a lock — the lock guarantees visibility and ordering as part of its contract. You only need to think about barriers when writing lock-free code with raw atomics.


### Definition: Memory barrier


**Definition:** A *memory barrier* (or *fence*) is a CPU instruction that prevents the CPU and compiler from reordering memory operations across the barrier. *Acquire* barriers prevent later reads from moving before earlier ones. *Release* barriers prevent earlier writes from moving after later ones. *Full* barriers prevent both. Synchronization primitives use barriers to ensure visibility and ordering alongside atomicity.


## 17.9 Lock-Free Alternatives


Atomic instructions allow some operations to be made correct *without* locks. Called **lock-free**.


### Example: Lock-free counter using FAA


```
int counter = 0;

void increment() {
    fetch_and_add(&#x26;counter, 1);
}
```


No lock. No waiter queue. The hardware atomically increments. Concurrent incrementers cannot lose updates, because each FAA is indivisible.


Lock-free data structures (queues, stacks, hash tables) can provide correctness with much higher throughput than lock-based equivalents under high contention. They are famously hard to implement correctly: the ABA problem, reader/writer memory ordering, and epoch-based reclamation all come up.


### Pattern


Lock-free programming trades "correctness is relatively easy to reason about" (locks) for "scalability under heavy contention" (lock-free). Most systems use locks except in specific hot paths where lock-free is worth the complexity.


## 17.10 Chapter Summary


- A **lock** provides mutual exclusion around a critical section. Properties: mutual exclusion, progress, (usually) fairness.
- Locks cannot be built from ordinary reads and writes — a lock implemented that way suffers the same race conditions it tries to prevent.
- **Atomic instructions** (test-and-set, compare-and-swap, fetch-and-add) are the hardware primitive. They perform read-modify-write atomically at the cache-line level.
- A **spinlock** uses an atomic instruction in a loop. Efficient for short critical sections; wasteful for long ones.
- A **mutex** or **blocking lock** has the spinlock's fast path but blocks (via the OS scheduler) under contention. Efficient for long critical sections.
- Locks also handle **visibility** and **ordering** via memory barriers, not just atomicity.
- **Lock-free** programming uses atomic instructions directly, without a lock, for specific operations where the atomic is sufficient.


In Chapter 18 we apply locks to concurrent data structures: linked lists, hash tables, queues. We will see that "add a lock" is not always the right design, and that scalability often requires finer-grained locking or lock-free approaches. The Plan C thread continues.


## 17.11 Exercises


### Concept Check


**Q1.** Why can't a lock be implemented using only ordinary loads and stores on a multicore machine?


**Answer:** Any sequence of ordinary loads and stores is itself subject to the race conditions it is trying to prevent. Two threads can simultaneously execute "read the flag; if zero, set to one" and both succeed in setting the flag, because the sequence is not atomic. Building mutual exclusion from non-atomic primitives is circular. At least one hardware-supported atomic operation is required to break the cycle.


**Q2.** Define test-and-set, compare-and-swap, and fetch-and-add.


**Answer:**


- *Test-and-set:* atomically read a value at an address, write a new value, return the old value. Used to attempt lock acquisition.
- *Compare-and-swap:* atomically compare the value at an address to an expected value; if they match, write a new value; return whether the write happened. Used for optimistic updates.
- *Fetch-and-add:* atomically add a constant to the value at an address, return the old value. Used for concurrent counters.


All three are indivisible at the hardware level; intermediate states are never observed by other cores.


**Q3.** What is the difference between a spinlock and a blocking mutex, in terms of what a waiting thread does?


**Answer:** A *spinlock* waiter loops, executing atomic instructions to test the lock. The thread stays runnable and consumes CPU. A *blocking mutex* waiter, after a brief spin, asks the OS to block the thread (context-switch to another) and to wake it when the lock is released. A spinlock waiter uses CPU while waiting; a mutex waiter does not.


**Q4.** Why is a memory barrier necessary inside a lock implementation?


**Answer:** Without barriers, writes inside the critical section may be reordered or remain cached on one core, so another core acquiring the lock next may not see them. Locks provide *release* barriers on unlock (publishing prior writes) and *acquire* barriers on lock (subscribing to the latest published writes), ensuring the critical section's updates are visible to the next locker.


### Application Problems


**Q5.** Write a correct spinlock using compare-and-swap instead of test-and-set. Show the `lock` and `unlock` functions.


**Answer:**


```
void lock(int *l) {
    while (!compare_and_swap(l, 0, 1)) {
        /* spin */
    }
}

void unlock(int *l) {
    *l = 0;  // or: compare_and_swap(l, 1, 0)
}
```


`compare_and_swap(l, 0, 1)` attempts to transition from 0 to 1 atomically; it succeeds only if the lock is currently free. The loop retries until the transition succeeds.


**Q6.** A programmer increments a shared counter 10 million times from one thread and 10 million times from another. Compare three implementations: (a) `counter++` without synchronization, (b) `counter++` inside a spinlock, (c) `fetch_and_add(&#x26;counter, 1)`. Which gives the correct answer? Which is fastest?


**Answer:**


- *(a) Unsynchronized:* final value is incorrect (much less than 20 million). Fastest per operation but returns a wrong answer.
- *(b) Spinlock:* final value is correct (20 million). Each increment requires a lock acquisition (atomic instruction) plus a release (one write). Under contention, some increments spin briefly waiting for the other thread. Per-op cost: roughly 100-500 cycles.
- *(c) Fetch-and-add:* final value is correct (20 million). One atomic instruction per increment. No spinning, no lock. Per-op cost: roughly 20-50 cycles.


The `fetch_and_add` version is both correct and fastest because the operation "atomically increment" matches a hardware primitive exactly. The spinlock version is correct but pays for generality we don't need for this simple update. The lesson: if your critical section is a single atomic-primitive-sized operation, use the atomic directly.


**Q7.** A server process has a critical section that updates a linked list. Average critical-section duration is 10 microseconds. Critical sections are attempted at 100,000 times per second across all threads. Would you use a spinlock or a blocking mutex? Why?


**Answer:** *Blocking mutex.* Reasoning:


- 100,000 acquisitions/sec × 10 µs each = 1 second of cumulative critical-section work per second of wall time. That means under high concurrency, the lock is saturated; waiters accumulate.
- With a spinlock, waiting threads consume CPU. On a 4-core machine, if 4 threads all want the lock, 3 are spinning for ~10 µs each — 30 µs of wasted CPU per contention event, times 100,000 events/sec = 3 seconds of wasted CPU per second. The machine is overloaded just on spinning.
- With a mutex, waiters block. The OS schedules other productive work during their wait. The machine is not saturated by spinning.


For critical sections shorter than a microsecond or two, or for extremely low contention, a spinlock might beat a mutex (no context-switch cost). But 10 µs critical sections at 100 K/sec is squarely in "use a blocking mutex" territory.


**Q8.** A bank-transfer function needs to lock two accounts (the source and the destination) before transferring money. How might this cause problems when two transfers happen at once? (Anticipate deadlock without full detail.)


**Answer:** Consider two simultaneous transfers: one from account A to account B, another from account B to account A. If each transfer acquires the source lock first, then the destination lock:


- Transfer 1: acquires lock on A. Blocks waiting for lock on B.
- Transfer 2: acquires lock on B. Blocks waiting for lock on A.


Both transfers are blocked forever — each holding a lock the other needs, each waiting for a lock the other holds. This is **deadlock.** It breaks the "progress" guarantee: no thread can make progress even though locks are available in some sense (they're each held by the blocked thread, which can never release).


The fix: impose a *lock order*. Always lock accounts in a deterministic order (e.g., lower account number first). Transfer 1 locks A then B; Transfer 2, seeing B &#x3C; A if that's the order, locks B then A first — but also in the same deterministic order. Wait, concretely: if the rule is "lock lower account number first," Transfer 2 (B-to-A) locks min(A,B) first, which is the same as Transfer 1 locks, so one waits for the other rather than deadlocking.


Deadlock and its prevention are Chapter 21's topic in depth.


### Think Deeper


**Q9.** Chapter 17 emphasizes that locks require hardware support (atomic instructions). Meanwhile, Chapter 4 showed that limited direct execution (LDE) requires hardware support (trap instructions). Compare the two: in what sense is the OS "helpless without hardware" for both concurrency and CPU virtualization, and why is this appropriate rather than embarrassing?


**Answer:** In both cases, the OS cannot achieve the required property purely in software — the hardware must provide a primitive that the software alone could not construct. For LDE, the primitive is the trap (user-kernel transition). Without a hardware trap, user code and kernel code would have no way to interact safely. For concurrency, the primitive is the atomic instruction. Without atomics, no software construction can provide mutual exclusion on multicore.


Far from being embarrassing, this reflects a deep and correct design principle: *build abstractions out of primitives that fit the nature of the resource being abstracted.* CPU virtualization requires crossing protection boundaries, which fundamentally requires hardware enforcement of those boundaries. Concurrency control requires serialization of simultaneous operations, which fundamentally requires hardware serialization (via cache-coherence protocols or memory-bus arbitration).


Software builds *policies* — when to schedule, what to lock around, how to sequence operations. Hardware provides *mechanisms* — the raw ability to trap, the raw ability to atomically update. OS designers who forget this lesson end up trying to implement concurrency in pure software and finding it works on their testing machine and fails randomly in production. The right separation is: hardware gives one small, correct primitive; software composes that primitive into richer abstractions.


**Q10.** Lock-free programming is faster under high contention but much harder to get right. Speculate on where this tradeoff belongs: when should a system designer reach for locks, and when should they reach for lock-free?


**Answer:** Locks are the default for nearly all concurrent code. They are easy to reason about, they correctly handle the common cases (short sections, moderate contention), and they compose — you can wrap a lock around an arbitrary critical section without understanding the internal algorithm.


Lock-free pays off when:


1. **Contention is extreme.** Hundreds of threads pounding on a single counter or queue. Lock contention becomes the bottleneck; lock-free structures scale linearly.
2. **The critical section is tiny.** Single-word updates (refcount, flag) that have an exact atomic primitive — no need for a lock at all.
3. **Latency matters and blocking is unacceptable.** Real-time systems, kernel IRQ handlers, audio/video path. A blocked thread cannot miss its deadline.
4. **The operation has a clean lock-free pattern.** Enqueues on single-producer queues, epoch-based memory reclamation, double-buffered state transfers. Not every algorithm has such a pattern.


When NOT to use lock-free:


1. **Ordinary application code.** The complexity cost almost always exceeds the performance benefit.
2. **Critical sections that span multiple state changes.** Locks handle this naturally; lock-free requires transactional memory or elaborate protocols.
3. **Code that must be maintained by many programmers.** Lock-free is notoriously subtle; one wrong memory barrier and correctness is gone. Locks are legible; lock-free is alchemy.


The general principle: **correctness first, performance second, complexity a distant third.** Start with locks. If profiling reveals lock contention is the bottleneck, consider finer-grained locks. Only if fine-grained locks still don't scale, reach for lock-free — and only for the specific hot path that demands it. This is the conventional wisdom of operating-system and database designers, forged from decades of getting it wrong before getting it right.

© Socratopia — socratopia.app← PreviousChapter 16. Concurrency — Threads and Race ConditionsNext →Chapter 18. Lock-Based Concurrent Data Structures•*A working mutex is only two concepts deep: an atomic test-and-set to claim ownership, and OS-level blocking to avoid burning CPU while waiting. The chapter ends with the broken counter from Chapter 16 finally always printing 2000000 — a satisfying payoff before we move to protecting whole data structures.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18. Lock-Based Concurrent Data Structures


## 18.1 Beyond the Counter


Chapter 17 fixed the broken counter. In real programs, shared state is rarely a single integer. It is linked lists that queue work, hash tables that map identifiers to objects, trees that index sorted data. Each needs thread-safe access. The question this chapter answers: *how do we lock a data structure?*


The naive answer — "wrap every method in one global lock" — works but often scales terribly. Many real data structures support *more concurrency* than a single lock allows, and extracting that concurrency is an art. This chapter progresses from the simplest locking (one big lock) through finer-grained locking (one lock per element) to hand-over-hand traversal and reader-writer locks. The Plan C thread continues: we extend locks from protecting one variable to protecting whole collaborative data structures.


## 18.2 Concurrent Counter, Revisited


### Example: The concurrent counter


Wrap the counter in a struct with its own lock:


```
typedef struct {
    int value;
    pthread_mutex_t lock;
} counter_t;

void counter_init(counter_t *c) {
    c->value = 0;
    pthread_mutex_init(&#x26;c->lock, NULL);
}

void counter_increment(counter_t *c) {
    pthread_mutex_lock(&#x26;c->lock);
    c->value++;
    pthread_mutex_unlock(&#x26;c->lock);
}

int counter_get(counter_t *c) {
    pthread_mutex_lock(&#x26;c->lock);
    int v = c->value;
    pthread_mutex_unlock(&#x26;c->lock);
    return v;
}
```


Every method locks, reads or modifies, unlocks. Correctness is easy to see: no two method calls overlap, so updates don't interleave.


### Pattern


This is called **coarse-grained locking** or the *big lock* approach. One lock guards the entire data structure. Simple to implement, simple to reason about, and scales to a few threads. Under heavier contention (dozens of threads) it becomes the bottleneck: threads serialize even when they're doing non-conflicting things.


### Scaling problem


Suppose 16 threads each call `counter_increment` in a tight loop — so every operation is *inside* the critical section and there is essentially no non-critical work to overlap. On a 16-core machine, we'd hope for 16× the throughput of a single thread. Measure it: you get something in the 1×–2× range (typical in-loop contention micro-benchmarks on x86-64 report 1.2×–1.8× for a single coarse lock, dominated by cache-line bouncing and lock-acquire overhead), because only one thread holds the lock at a time. The other 15 are in line. We *bought a multicore machine* and *got single-core performance.*


The pessimistic "1.5×" figure assumes a workload where the critical section dominates — increment a counter, do nothing else. If threads do substantial work *outside* the critical section, Amdahl-style reasoning applies: throughput improves roughly as $1/(s + (1-s)/p)$
### Sloppy counter: improve scalability


The classic fix: each thread has a *local* counter. Periodically, each thread adds its local delta to a global counter under the lock. Reads of the global value are slightly "sloppy" — may be behind by up to `threshold × num_threads`.


```
typedef struct {
    int global;
    int local[MAX_THREADS];
    pthread_mutex_t lock;
    int threshold;
} sloppy_counter_t;

void sloppy_increment(sloppy_counter_t *c, int tid) {
    c->local[tid]++;
    if (c->local[tid] >= c->threshold) {
        pthread_mutex_lock(&#x26;c->lock);
        c->global += c->local[tid];
        c->local[tid] = 0;
        pthread_mutex_unlock(&#x26;c->lock);
    }
}
```


Now most increments are lock-free (just a local array bump). The lock is taken only every `threshold` increments, so contention is divided by `threshold`. At threshold = 1024, contention on the global lock is negligible even with 16 threads.


### Pattern


**Per-thread state + occasional synchronization** is a general scalability pattern. If you can defer and batch synchronization, you can make concurrent access cheap. The sloppy counter is one instance; Linux's per-CPU counters and Java's `LongAdder` are others.


### Common Misconception


*"Sloppy counters are wrong because reads lag."*


For many uses, reads don't need to be exact. Metrics, debug counters, approximate progress indicators — all tolerate a small lag. When exact reads are required (e.g., bank balances), sloppy counting is inappropriate. The design tradeoff — give up read freshness for write throughput — must be chosen consciously.


## 18.3 Concurrent Linked List


### Example: The big-lock linked list


```
typedef struct node {
    int value;
    struct node *next;
} node_t;

typedef struct {
    node_t *head;
    pthread_mutex_t lock;
} list_t;

void list_insert(list_t *L, int value) {
    node_t *n = malloc(sizeof(node_t));
    n->value = value;
    pthread_mutex_lock(&#x26;L->lock);
    n->next = L->head;
    L->head = n;
    pthread_mutex_unlock(&#x26;L->lock);
}

bool list_lookup(list_t *L, int value) {
    pthread_mutex_lock(&#x26;L->lock);
    node_t *cur = L->head;
    while (cur) {
        if (cur->value == value) {
            pthread_mutex_unlock(&#x26;L->lock);
            return true;
        }
        cur = cur->next;
    }
    pthread_mutex_unlock(&#x26;L->lock);
    return false;
}
```


Works. But under heavy lookup workloads, a long list is traversed entirely under the lock, blocking all other operations — even readers that are only examining different parts of the list.


### Pattern: Hand-over-hand locking


One lock per node. A traversal holds a lock on the *current* node while acquiring the lock on the *next*, then releases the previous. At any time, the traversing thread holds at most two locks. Other threads can traverse the same list concurrently, as long as they don't meet at the same node.


```
typedef struct node {
    int value;
    struct node *next;
    pthread_mutex_t lock;
} node_t;

bool list_lookup(list_t *L, int value) {
    pthread_mutex_lock(&#x26;L->head->lock);
    node_t *cur = L->head;
    while (cur) {
        if (cur->value == value) {
            pthread_mutex_unlock(&#x26;cur->lock);
            return true;
        }
        if (cur->next) pthread_mutex_lock(&#x26;cur->next->lock);
        pthread_mutex_unlock(&#x26;cur->lock);
        cur = cur->next;
    }
    return false;
}
```


In theory, this permits many threads to traverse different segments of the list in parallel. In practice, the per-node lock overhead — every node visit is a lock-unlock pair — often makes hand-over-hand *slower* than the big-lock version under moderate contention. The benefit appears only on very long lists with very high concurrency.


### Pattern


**Fine-grained locking** is appealing but has high constant-factor overhead. Use it only when you've measured that coarse-grained locking is actually the bottleneck.


### Common Misconception


*"More locks = more concurrency = better performance."*


Often false. Every additional lock adds overhead to operations that touch it. Many real systems use coarse-grained locks for small structures and fine-grained locks only for very large ones. Java's `ConcurrentHashMap` historically used 16-way striped locking; modern versions use a hybrid of optimistic reads and locking, because pure fine-grained locking's overhead was not worth the concurrency gain on typical workloads.


## 18.4 Concurrent Queue


A queue with a single lock serializes all operations. But in a queue, producers and consumers touch *different ends*. Michael and Scott's two-lock queue exploits this:


```
typedef struct {
    node_t *head;
    node_t *tail;
    pthread_mutex_t head_lock;
    pthread_mutex_t tail_lock;
} queue_t;

void queue_enqueue(queue_t *q, int value) {
    node_t *n = malloc(sizeof(node_t));
    n->value = value;
    n->next = NULL;
    pthread_mutex_lock(&#x26;q->tail_lock);
    q->tail->next = n;
    q->tail = n;
    pthread_mutex_unlock(&#x26;q->tail_lock);
}

bool queue_dequeue(queue_t *q, int *value) {
    pthread_mutex_lock(&#x26;q->head_lock);
    node_t *old = q->head;
    node_t *new_head = old->next;
    if (new_head == NULL) {
        pthread_mutex_unlock(&#x26;q->head_lock);
        return false;
    }
    *value = new_head->value;
    q->head = new_head;
    pthread_mutex_unlock(&#x26;q->head_lock);
    free(old);
    return true;
}
```


A producer and a consumer can operate simultaneously without blocking each other. Two producers still serialize (they share `tail_lock`); two consumers still serialize (they share `head_lock`). The design uses a **dummy head** (a sentinel node) to decouple the two ends even when the queue is empty.


### Pattern


**Decompose a data structure into independent regions, and lock each separately.** A queue has two independent ends. A hash table has independent buckets. A tree has independent subtrees. Wherever operations touch disjoint regions, you can scale throughput linearly in the number of concurrent threads.


## 18.5 Concurrent Hash Table


A hash table with one lock serializes all access. A hash table with one lock *per bucket* permits as many simultaneous operations as there are buckets.


```
#define BUCKETS 1024

typedef struct {
    list_t lists[BUCKETS];  // each list has its own lock
} hash_t;

void hash_insert(hash_t *H, int key) {
    int b = key % BUCKETS;
    list_insert(&#x26;H->lists[b], key);
}

bool hash_lookup(hash_t *H, int key) {
    int b = key % BUCKETS;
    return list_lookup(&#x26;H->lists[b], key);
}
```


If two operations hash to different buckets, they proceed in parallel. If they hash to the same bucket, they serialize — which, with a well-distributed hash function and 1024 buckets, is rare.


### Pattern


**Striped locking:** divide the keyspace into N stripes (buckets), use one lock per stripe. Contention is divided by N. The hash function's distribution determines how close to N× the actual speedup is.


This is one of the most common patterns in real concurrent data structures. Java's old `ConcurrentHashMap`, Go's `sync.Map`, C++'s `concurrent_unordered_map`, and countless others use striped locking as the foundation.


### Common Misconception


*"One lock per key would give perfect concurrency."*


One lock per key means, for a hash table with millions of keys, millions of lock objects. The memory overhead swamps the concurrency benefit. Striped locking with a modest number of stripes (16, 64, 1024) is almost always the right balance: enough stripes to distribute contention, few enough that lock overhead is negligible.


## 18.6 Reader-Writer Locks


Some data structures have mostly reads with rare writes: a configuration structure, a DNS cache, a routing table. Ordinary locks serialize readers needlessly — two readers could safely execute simultaneously.


A **reader-writer lock** permits many simultaneous readers *or* one exclusive writer, but not both.


### Example: Using rwlock


```
pthread_rwlock_t rw;

void read_op() {
    pthread_rwlock_rdlock(&#x26;rw);
    // multiple readers can be here simultaneously
    ...
    pthread_rwlock_unlock(&#x26;rw);
}

void write_op() {
    pthread_rwlock_wrlock(&#x26;rw);
    // writer is alone
    ...
    pthread_rwlock_unlock(&#x26;rw);
}
```


### Pattern


RW locks sound strictly better than plain locks, but have hidden costs:


- Tracking reader count requires an atomic increment-decrement, which is itself contended.
- A persistent trickle of readers can *starve* writers (no point in time is reader-free).
- RW lock implementations are complex; a poorly-tuned implementation can be slower than a plain mutex even for read-heavy workloads.


Use RW locks only when reads dominate writes by a factor of 10 or more, and measure to confirm the benefit.


### Common Misconception


*"Reader-writer locks are a strict improvement over mutexes."*


For moderate contention or low read:write ratios, the overhead of RW locks typically exceeds the concurrency benefit. Many programs that use RW locks would be faster with plain mutexes. Modern alternatives — read-copy-update (RCU) in the Linux kernel, seqlocks — are often better for extreme read-heavy workloads.


## 18.7 Lock Granularity: The Tradeoffs


Every concurrent data structure involves choosing how much state each lock guards. The spectrum:


- **Coarse (one lock for everything):** simple, correct, often fast under low contention, slow under high contention.
- **Medium (lock per logical unit, e.g., bucket):** balances concurrency with overhead. The common choice.
- **Fine (lock per element):** maximum theoretical concurrency but high overhead and complexity. Suitable only for very large, heavily-contended structures.
- **Lock-free:** no locks, only atomic instructions. Maximum scalability, maximum implementation difficulty.


### Pattern


The right granularity depends on:


- **Read/write ratio.** Read-heavy workloads benefit from RW locks or RCU.
- **Contention pattern.** Uniform random access favors striping; hot-spot access favors per-element locks or lock-free.
- **Data structure size.** Small structures favor coarse locking (overhead of per-element locks is higher than lock contention).
- **Programming effort.** Coarse locks ship tomorrow; fine-grained locks ship next quarter; lock-free ships... someday.


The honest advice: start with the coarsest locking that correctly solves the problem. Profile. If lock contention is measurably hurting performance, move to the next level of granularity. *Never* design a fine-grained or lock-free data structure from scratch without first establishing that coarser designs are insufficient.


## 18.8 Chapter Summary


- A **concurrent data structure** is one that maintains correctness under multi-threaded access.
- **Coarse-grained locking** (one lock for the whole structure) is simple, correct, and often fast enough.
- **Sloppy counters** use per-thread local state with occasional batched updates to the global state. Reduces contention dramatically at the cost of read freshness.
- **Hand-over-hand locking** permits concurrent linked-list traversal but has high constant-factor overhead.
- **Two-lock queues** separate head and tail locks, allowing producers and consumers to operate in parallel.
- **Striped hash tables** use one lock per bucket. The common case for concurrent maps.
- **Reader-writer locks** permit many simultaneous readers or one exclusive writer. Useful for read-heavy workloads, but have hidden overhead.
- **The right granularity** depends on workload, size, and contention. Start coarse; refine if necessary.


Chapter 19 introduces **condition variables**, the primitive for threads to *wait for events* rather than *compete for locks*. Producer-consumer, bounded buffers, and blocking queues all need this. The Plan C thread continues.


## 18.9 Exercises


### Concept Check


**Q1.** What is coarse-grained locking, and why is it often the right first choice?


**Answer:** *Coarse-grained locking* protects an entire data structure with a single lock; every operation acquires that lock before accessing any part of the structure. It is simple to implement, easy to reason about, and has low per-operation overhead. When contention is low or critical sections are short, it performs as well as any more complex approach. It is the right first choice because more granular designs should be adopted only when measurement shows the single lock is the bottleneck.


**Q2.** Explain the idea behind a sloppy counter. Why is it faster, and what is the tradeoff?


**Answer:** A sloppy counter gives each thread a private local counter. Increments happen locally without synchronization. Periodically (when the local count exceeds a threshold), a thread atomically adds its local value to the global counter under a lock. This is faster because most increments touch only local memory and cause no contention. The tradeoff: reads of the global counter can be stale by up to `threshold × num_threads` — the value doesn't reflect the pending local increments. Acceptable for metrics; unacceptable for values that must be precise.


**Q3.** In a two-lock queue (Michael-Scott), why is a dummy head node needed?


**Answer:** The dummy node ensures that `head` and `tail` are always distinct pointers, even on an empty queue. Without it, an empty queue would have `head == tail`, so an enqueue (modifying `tail`) and a dequeue (modifying `head`) would both need to synchronize — defeating the purpose of separate locks. With a dummy node, the head and tail point at different nodes always (the first real element is always `head->next`), so enqueues and dequeues operate on distinct memory and can run concurrently.


**Q4.** Why do reader-writer locks help only when reads greatly outnumber writes?


**Answer:** RW locks have overhead that a plain mutex does not: atomic reader-count tracking, separate read/write queues, and sometimes more complex memory barriers. In workloads with balanced reads and writes, this overhead exceeds the concurrency benefit — you pay for machinery to permit parallel reads, but the rare writes still exclude readers, canceling much of the gain. When reads dominate (say, 99% reads), parallel read paths deliver large speedups that more than pay for the overhead.


### Application Problems


**Q5.** Rewrite the counter example as a sloppy counter using a threshold of 100. Show the code and estimate throughput improvement over a single-lock counter for 8 threads incrementing 10 million times each.


**Answer:**


```
typedef struct {
    int global;
    int local[MAX_THREADS];
    pthread_mutex_t lock;
} sloppy_t;

void sloppy_inc(sloppy_t *c, int tid) {
    c->local[tid]++;
    if (c->local[tid] >= 100) {
        pthread_mutex_lock(&#x26;c->lock);
        c->global += c->local[tid];
        c->local[tid] = 0;
        pthread_mutex_unlock(&#x26;c->lock);
    }
}
```


Single-lock counter at 8 threads: all lock acquisitions serialize. If each inc takes ~200 cycles under contention, total time ≈ 80 M ops × 200 cycles ≈ 16 B cycles, which is ~5 seconds on a 3 GHz CPU. Effective throughput: ~16 M inc/s on an 8-core machine — roughly the same as one thread.


Sloppy counter, threshold 100: each thread does 99 fast local increments and 1 lock-acquiring batch update per 100 ops. Contention on the global lock is divided by 100. Local ops take ~5 cycles each. Total ≈ 80 M × 0.99 × 5 + 0.8 M × 200 ≈ 400 M + 160 M ≈ 560 M cycles ≈ 0.2 seconds. Throughput ≈ 400 M inc/s — 25× faster than single-lock on 8 cores.


**Q6.** A hash table has 1024 buckets and uses striped locking. A workload has 10,000 threads each performing 1,000 lookups. If the hash distribution is uniform, what fraction of lookup attempts will encounter an already-locked bucket?


**Answer:** For any single lookup, the probability that a specific bucket is currently held by another thread depends on how many other threads are simultaneously operating on that bucket. With uniform distribution, at any moment each thread is (roughly) in one bucket; 10,000 threads distributed across 1,024 buckets means ~10 threads per bucket on average.


At any instant when a thread wants to lock bucket B, the probability some other of the ~9 other threads in bucket B holds the lock depends on what fraction of each thread's time is spent in the critical section. If a lookup takes 1 µs and threads loop every 1 µs, each thread is locking 50% of the time, so the probability some other thread of the 9 in the same bucket is locked is roughly `1 - 0.5^9 ≈ 99.8%`.


Reality: with uniform hashing and 1024 buckets, contention is per-bucket and is itself 10-way serialized, not 10,000-way. The effective throughput is still high — ~1024 × serialized-single-bucket — which is much better than a single-lock table's ~1× throughput. Striping moved the bottleneck from system-wide to per-bucket; with 1024 stripes, the bottleneck is usually no longer locking but hashing or cache traffic.


**Q7.** Suppose the Linux kernel maintains a global list of processes. Would you use a big lock, hand-over-hand locking, or RCU (read-copy-update)? Justify.


**Answer:** The global process list is read extremely frequently (every `ps`, every `/proc` traversal, every accounting update) and modified rarely (process creation/exit). Writes are short; reads can be very long (walking the whole list).


- *Big lock:* every `ps` blocks process creation for the duration of the walk. Unacceptable — a slow `ps` could cause user processes to block.
- *Hand-over-hand:* permits parallel readers but the per-node lock overhead is high, and writers still interact with the traversal in complex ways.
- *RCU (Read-Copy-Update):* readers walk the list with *no locks at all*; writers build a new version of the list and atomically swap in the new head. The old version is freed when all readers that might be using it finish. Read cost: zero synchronization. Write cost: higher than normal but rare.


The Linux kernel uses RCU for the process list (and for routing tables, networking data structures, file-system dentries — anywhere reads dominate). It is the right answer for this workload. (RCU is an advanced topic beyond this chapter; the exercise asks you to *recognize* where it belongs, not to implement it.)


**Q8.** Suppose you are designing a hash table with 128 buckets. A workload has high read-to-write ratio (99:1). Would you use plain mutexes per bucket, reader-writer locks per bucket, or both? Explain.


**Answer:** RW locks per bucket. Reasoning:


- Reads dominate (99%); they are rarely blocked by writes. Most of the time, multiple readers in the same bucket should run in parallel.
- Writes are rare (1%); they do block readers, but briefly.
- Per-bucket RW locks give the best of both worlds: striping across buckets for inter-bucket parallelism, RW within-bucket for intra-bucket read parallelism.


An alternative is RCU (as above), but RCU has complex memory reclamation semantics. For a regular application with a hash table, per-bucket RW locks are simpler and nearly as fast.


Plain mutexes per bucket would work but would serialize readers within a bucket unnecessarily. Given the extreme read skew, RW locks recover most of that lost parallelism.


### Think Deeper


**Q9.** The chapter advocates starting with coarse locks and refining only when necessary. Anti-pattern: a novice designer reads this chapter and immediately builds a hand-over-hand linked list and a striped hash table. What goes wrong?


**Answer:** Several things likely go wrong:


1. **Time-to-delivery explodes.** Fine-grained locking takes 10× longer to get right than a big lock. The program ships late.
2. **Correctness bugs proliferate.** Each fine-grained structure has its own subtle invariants (hand-over-hand's ordering, RW locks' memory ordering). Novices get these wrong, often in ways that manifest only under rare timing. Bugs escape to production.
3. **Performance regresses.** Hand-over-hand linked lists are often *slower* than big-lock lists under moderate contention (because each node lock is ~50 cycles of overhead). The novice measures and sees the "clever" design is worse than the simple one.
4. **Maintenance burden explodes.** Other engineers reading the code cannot verify correctness by inspection. Bugs compound over time.


The correct workflow: build the simplest correct thing. Measure. If a data structure is a bottleneck, *then* refine. Most applications never need more than big-lock data structures, because lock contention is rarely the bottleneck — it's usually network, disk, or algorithm complexity.


The deeper lesson: **optimization is a tax on simplicity, and should only be paid when the measurement shows the tax is less than the benefit.** This is one of the most consistently-validated lessons in systems engineering, and one of the hardest for talented-but-inexperienced programmers to internalize.


**Q10.** Concurrent data structures are often designed in pairs: a "simple version" (e.g., `sync.Map` in Go) and a "fast version" (e.g., `map` with `sync.RWMutex`). Actually, Go's `sync.Map` was introduced specifically for read-heavy, contention-heavy workloads where the RWMutex version was too slow. Why might a language standard library offer both rather than replace the simple one?


**Answer:** Different workloads have different optimal designs. Offering both serves the range:


- *Low contention / balanced access:* plain map + `sync.RWMutex` is fastest and most memory-efficient. Its operations are direct. Its memory layout is cache-friendly. For everyday hashtables, it is the right choice.
- *High contention / read-heavy / key space rarely changes:* `sync.Map` uses a dual-structure (read-only and dirty maps) so reads are nearly lock-free. For hot caches with stable keys, it is dramatically faster. But for workloads with many writes or frequently-changing keys, `sync.Map` is *slower* than the plain map — the dual-structure overhead exceeds the benefit.


If the language replaced the simple version with the fast version, users with simple workloads would pay for machinery they don't need. By offering both, the language:


1. Keeps the simple case simple and fast.
2. Provides an escape hatch for the specialized case.
3. Forces the user to consciously opt into the specialized trade-offs.


This is the generally correct pattern: **default should be simple; complexity should be opt-in**. It appears throughout systems software: filesystems (ext4 vs. XFS vs. ZFS), schedulers (CFS vs. real-time), allocators (default vs. jemalloc vs. tcmalloc), network stacks (BSD vs. DPDK). Every such pair embodies the same compromise: *give users the easy answer by default; give them the expert answer on demand*.

© Socratopia — socratopia.app← PreviousChapter 17. Locks and Hardware Atomic InstructionsNext →Chapter 19. Condition Variables•*The key insight is that coarse locking is often fast enough and always correct, while fine-grained locking is only worth the complexity when profiling confirms contention is the actual bottleneck — a lesson the chapter drives home in its closing discussion of lock granularity tradeoffs.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19. Condition Variables


## 19.1 Waiting for Something to Happen


Chapter 17 and 18 taught threads to *compete* for shared resources via locks. Sometimes a thread doesn't need to compete — it needs to *wait*. For example:


- A consumer thread has no work to do until a producer thread puts work on a queue.
- A worker thread should block until a signal tells it to exit.
- A reader should wait until a file's data has been loaded into a buffer.


None of these needs are satisfied by spinning on a lock. The thread isn't contending for the lock; it's waiting for a *condition* to become true. Spinning would waste CPU while nothing happens.


This chapter introduces the **condition variable** — the primitive for threads to wait for conditions and be signaled when those conditions become true. Condition variables work in partnership with locks, not as replacements. Together, they solve the classic **producer-consumer** problem (Chapter 19's running example) and more generally every problem involving "wait for something."


Plan C continues: locks protect data; condition variables let threads coordinate on *state*.


## 19.2 A Concrete Problem: Joining a Thread


### Example: Naive join


A parent thread launches a child, then wants to wait for the child to finish:


```
volatile int done = 0;

void *child(void *arg) {
    // do work
    done = 1;
    return NULL;
}

void thread_join_naive() {
    pthread_t t;
    pthread_create(&#x26;t, NULL, child, NULL);
    while (done == 0) { /* spin */ }
}
```


Correct under some conditions, broken in others: spinning consumes CPU (perhaps starving the child), and on weakly-ordered hardware the write to `done` may be reordered or invisible without barriers.


A better approach: the child signals *done*; the parent blocks until signaled.


### What we need


Two operations:


- `wait(cond, mutex)` — atomically release `mutex` and block until signaled; on wake, re-acquire `mutex`.
- `signal(cond)` — wake up one thread waiting on `cond`.


Combined with a lock and a state variable (like `done`), these give us the basic pattern:


```
int done = 0;
pthread_mutex_t m;
pthread_cond_t c;

void *child(void *arg) {
    // do work
    pthread_mutex_lock(&#x26;m);
    done = 1;
    pthread_cond_signal(&#x26;c);
    pthread_mutex_unlock(&#x26;m);
    return NULL;
}

void thread_join() {
    pthread_mutex_lock(&#x26;m);
    while (done == 0) {
        pthread_cond_wait(&#x26;c, &#x26;m);
    }
    pthread_mutex_unlock(&#x26;m);
}
```


The parent blocks in `pthread_cond_wait`, consuming no CPU. The child, when done, signals. The parent wakes and sees `done == 1`.


### Pattern: The Mesa semantics


Notice the `while (done == 0)` loop, not `if`. On **Mesa semantics** (used by pthreads), a thread that is signaled *might wake up even when the condition isn't true* — because signaling is a hint, not a guarantee. The safe pattern is:


```
while (condition_not_yet_true) {
    cond_wait(&#x26;c, &#x26;m);
}
```


Always re-check the condition after waking. Never use `if` where the concurrency protocol calls for `while`.


Two distinct situations force this re-check; it helps to separate them:


1. **Stolen wake-up (racing waiter).** `signal` releases one waiter. By the time that waiter reacquires the mutex, another waiter (or a fresh arrival) may have raced in, taken the mutex first, consumed the condition (e.g., dequeued the only item), and released the mutex. Our signaled waiter now sees the condition false. The signal was not lost — it *did* wake a thread — but the value it was meant to deliver was claimed by someone else. `while` handles this by re-sleeping.


2. **Spurious wake-up (implementation artifact).** POSIX explicitly allows `pthread_cond_wait` to return even when no thread called `signal` or `broadcast`. Some kernels wake waiters to re-evaluate after signal delivery, process migration, or timed-wait expiration bookkeeping; portable code must assume this can happen at any time. The condition is false and no signal was emitted. `while` handles this too.


The invariant Mesa guarantees is weaker than "every signal reaches the thread you expected": it guarantees only that *a `signal` call, issued while at least one thread is parked in `cond_wait`, will wake at least one such thread*. If no thread is currently waiting, the signal is a no-op and vanishes — this is why the mutex + check-condition-before-wait pattern exists (Section 19.3): it ensures a waiter is committed to the queue before releasing the mutex, so a signaler holding the mutex cannot "miss" it. Given that discipline, no signal is silently dropped, but the woken thread is not guaranteed to be the one that will ultimately do the work. This is why the condition must be re-checked, not merely re-entered, on every wake-up.


Hoare semantics (the original design by C.A.R. Hoare) would have transferred the lock and the guarantee of the condition directly from signaler to signaled thread, making `if` sufficient — but at the cost of requiring immediate context switches and strict waiter-queue ordering. Every major modern system (pthreads, Java, C++ `std::condition_variable`, Go's `sync.Cond`) uses Mesa semantics because they are simpler for the OS to implement and scale better; the programmer pays for that with the `while` loop.


### Definition: Condition variable


**Definition:** A *condition variable* is a synchronization primitive that lets threads wait for a condition to become true and be notified when it changes. It is always used with a lock: the waiter holds the lock while checking the condition, releases the lock atomically while sleeping, and reacquires the lock before returning from `wait`. The signaler changes the condition under the lock and calls `signal` or `broadcast`.


## 19.3 Why the Lock Matters


The lock in `wait(cond, mutex)` is not optional decoration. It protects against a classic race:


### Example: The missed signal


Without atomicity between "check condition" and "wait":


```
// Waiter:
if (done == 0) {
    // &#x3C;--- signaler sets done=1 and signals here
    cond_wait(&#x26;c);   // blocks forever; the signal has already happened
}
```


The waiter checks `done`, sees it's 0, decides to wait. In the gap between the check and the call to `wait`, the signaler sets `done = 1` and signals. The signal arrives before the waiter is waiting, so it is *lost*. The waiter then calls `wait` and blocks forever.


The fix: hold the lock across the check *and* the wait. `cond_wait` releases the lock atomically as it begins to sleep, so the signaler cannot change `done` and signal between the check and the sleep. The signaler, waiting for the lock, runs only after the waiter is safely asleep.


### Pattern


This is a classic "test and go" race — the canonical bug in homegrown synchronization. Condition variables are carefully designed to eliminate it. The atomic release-and-sleep in `wait` is the crucial primitive.


### Common Misconception


*"I don't need a lock; I can just use the condition variable."*


No — you need both. The lock protects the state (`done`) and prevents the missed-signal race. The condition variable provides the waiting/signaling mechanism. They are complementary; every wait must be wrapped by a held lock.


## 19.4 Producer-Consumer: The Canonical Example


### Example: Bounded buffer


Producers put items into a fixed-size buffer. Consumers take items out. If the buffer is full, producers wait. If the buffer is empty, consumers wait.


```
#define BUFFER_SIZE 10
int buffer[BUFFER_SIZE];
int fill = 0, use = 0;
int count = 0;

pthread_mutex_t m;
pthread_cond_t not_empty, not_full;

void put(int value) {
    pthread_mutex_lock(&#x26;m);
    while (count == BUFFER_SIZE) {
        pthread_cond_wait(&#x26;not_full, &#x26;m);
    }
    buffer[fill] = value;
    fill = (fill + 1) % BUFFER_SIZE;
    count++;
    pthread_cond_signal(&#x26;not_empty);
    pthread_mutex_unlock(&#x26;m);
}

int get() {
    pthread_mutex_lock(&#x26;m);
    while (count == 0) {
        pthread_cond_wait(&#x26;not_empty, &#x26;m);
    }
    int value = buffer[use];
    use = (use + 1) % BUFFER_SIZE;
    count--;
    pthread_cond_signal(&#x26;not_full);
    pthread_mutex_unlock(&#x26;m);
    return value;
}
```


Two condition variables: `not_empty` (waited on by consumers, signaled by producers) and `not_full` (waited on by producers, signaled by consumers). The `while` loops retry the condition after each wake-up, handling Mesa-style spurious wake-ups and the possibility that another thread raced ahead.


### Pattern


Producer-consumer is the universal template for concurrent pipelines. Worker pools, message queues, I/O buffers, channel-based concurrency, actor systems — all are variations on this pattern. Master it, and you have the core mechanics for most real concurrent programs.


### Why two condition variables


If producers and consumers share one condition variable (`data_changed`), a signal from a producer (buffer no longer empty) might wake up *another producer* rather than the waiting consumer. The sleeping producer sees the buffer still full, re-waits, and we make no progress. Separate condition variables direct signals to the right kind of waiter.


### Common Misconception


*"`signal` is always enough; `broadcast` is overkill."*


Usually `signal` is right — wake one waiter. Sometimes `broadcast` is required — wake all waiters — when the change affects multiple waiters or when the signaler doesn't know which waiter is relevant. A common case: when a writer lock is released and multiple readers are waiting, `broadcast` lets them all proceed. `signal` would leave the remaining readers unnecessarily blocked until the next writer finishes.


Use `signal` by default, `broadcast` when you have a specific reason (multi-waiter unblock, or waiter criteria you can't distinguish).


## 19.5 Signaling Protocols


### Signal inside the lock vs. outside


```
// Inside-lock signal:
pthread_mutex_lock(&#x26;m);
// modify state
pthread_cond_signal(&#x26;c);
pthread_mutex_unlock(&#x26;m);

// Outside-lock signal:
pthread_mutex_lock(&#x26;m);
// modify state
pthread_mutex_unlock(&#x26;m);
pthread_cond_signal(&#x26;c);
```


Inside-lock signaling is safer: the waiter's `wait` is guaranteed to have released the lock before any signal reaches it. Outside-lock signaling is slightly faster (waker doesn't immediately re-enter a contended lock, so waker avoids a context switch), but requires careful reasoning about races. Default to inside-lock signaling unless profiling shows the cost matters.


### Pattern


Many POSIX implementations optimize both paths. The performance difference is small; correctness and clarity win. Until you are writing a kernel or a database, inside-lock signaling is the right default.


## 19.6 The Thundering Herd


### Example: Broadcast misuse


```
void release_all_waiters() {
    pthread_mutex_lock(&#x26;m);
    pthread_cond_broadcast(&#x26;c);
    pthread_mutex_unlock(&#x26;m);
}
```


All waiters wake up simultaneously. Each tries to re-acquire the lock. One succeeds; the rest fail and go back to sleep (in `wait`'s lock reacquisition). A stampede. On N waiters, N−1 wake-ups were wasted.


This is the **thundering herd**: many threads woken by one signal, almost all of whom find nothing to do and sleep again. Common in server applications, kernel wait queues, web servers handling arrivals.


### Fix: Directed signals


Use `signal` (not `broadcast`) when only one waiter can proceed. Use distinct condition variables for distinct waiting conditions — separate consumer waits (`not_empty`) from producer waits (`not_full`) as above.


When broadcast is genuinely needed (e.g., "all readers can proceed"), design the wait so that each waiter can check whether the condition applies to it specifically before doing significant work.


### Pattern


The thundering herd appears in many guises: network connect() on a listening socket with multiple threads waiting, Linux's old accept() thundering herd, NFS client revalidation, kernel wait queues. Fixing it usually requires making the wake-up more selective.


### Common Misconception


*"Thundering herds are rare."*


They are endemic. Anywhere many threads wait for "something that might be ready," a broadcast creates one. Modern Linux has a dedicated fix — `EPOLLEXCLUSIVE` — for the specific case of accept(). Database buffer pool managers carefully manage wait lists. The presence of broadcast in your code is a signal to examine: is every waiter going to find work, or are most going to re-sleep?


## 19.7 A Complete Bounded-Buffer Server


### Example: Multi-threaded server


Combine producers, consumers, and a bounded buffer to build a simple worker-pool server:


```
void *worker(void *arg) {
    while (1) {
        int task = get();       // blocks if queue empty
        process(task);
    }
    return NULL;
}

int main(void) {
    pthread_mutex_init(&#x26;m, NULL);
    pthread_cond_init(&#x26;not_empty, NULL);
    pthread_cond_init(&#x26;not_full, NULL);

    for (int i = 0; i &#x3C; NUM_WORKERS; i++) {
        pthread_t t;
        pthread_create(&#x26;t, NULL, worker, NULL);
    }

    while (true) {
        int task = accept_connection();  // receives incoming work
        put(task);                         // blocks if queue full
    }
}
```


This is the skeleton of every worker-pool server in the world. Nginx, Apache's prefork mode, most thread-pool frameworks — they differ in features and polish, but the core is producer-consumer with condition variables.


### Pattern


Separating *accept* from *process* via a bounded queue gives:


- Back-pressure: if workers fall behind, the queue fills, and `accept` blocks. The client waits; the server doesn't spiral out of control.
- Flexibility: add more workers to scale; tune queue size to trade memory for smoothness.
- Isolation: slow workers don't break fast ones; a poisoned task affects only its worker.


This pattern — bounded queue between stages — is one of the most important design idioms in concurrent systems. Called **staged event-driven architecture (SEDA)** when elaborated into a full framework.


## 19.8 Chapter Summary


- A **condition variable** lets a thread wait for a condition to become true and be signaled when it does.
- Condition variables always work with a **lock**: the waiter holds the lock, the wait releases it atomically, and the wake-up reacquires it.
- **Mesa semantics** (POSIX) require a `while` loop around `wait`, not `if` — wakes can be spurious, and another thread may race ahead.
- The **bounded buffer** / producer-consumer problem uses two condition variables, one per waiting condition, to avoid signaling the wrong kind of thread.
- **Signal** wakes one; **broadcast** wakes all. Prefer `signal` to avoid thundering herds.
- Signal **inside the lock** unless you have a specific reason not to.


Chapter 20 introduces **semaphores** — a single primitive that combines counting and synchronization, which can often replace both locks and condition variables in simpler problems. The Plan C thread continues.


## 19.9 Exercises


### Concept Check


**Q1.** What is a condition variable, and why is it always used with a lock?


**Answer:** A *condition variable* is a synchronization primitive that lets a thread block until a condition becomes true. It is used with a lock to avoid the missed-signal race: the waiter must check the condition atomically with beginning to wait. The lock serializes the check and the atomic "release lock, sleep, reacquire on wake" sequence inside `wait`. Without the lock, a signaler could change the condition and signal in the gap between the check and the sleep, and the signal would be lost.


**Q2.** Why must waiters use `while (cond_not_yet_true) wait(...)` instead of `if`?


**Answer:** Under Mesa semantics (used by POSIX), a signaled thread may wake and find the condition no longer true — perhaps because another waiter has already consumed the signal, or because the OS allowed a spurious wake-up. With `while`, the thread re-checks and re-sleeps if necessary. With `if`, the thread proceeds into the critical section under a false assumption and produces incorrect behavior.


**Q3.** In the bounded-buffer example, why are two condition variables needed?


**Answer:** Producers wait when the buffer is full; consumers wait when it is empty. If a single condition variable signaled any waiter, a consumer's signal (buffer no longer empty) might wake another consumer (which still sees nothing to consume) or a producer (which doesn't need to be woken). Two condition variables — one for each class of waiter — let signals reach only the relevant waiter.


**Q4.** What is the thundering herd, and why is it a concern?


**Answer:** A *thundering herd* is a situation where many threads are simultaneously woken (typically by `broadcast` or by a resource becoming available) and all attempt to proceed, but only one or a few can succeed — the rest waste CPU and immediately go back to sleep. Concerning because it can cause scheduling storms, wasted context switches, and scalability bottlenecks even on lightly-loaded systems. The fix is usually directed signaling (`signal` vs `broadcast`) or hardware/OS features like `EPOLLEXCLUSIVE`.


### Application Problems


**Q5.** Write pseudo-code for a barrier using a mutex and one condition variable. A barrier blocks N threads until all N have arrived; then releases them all.


**Answer:**


```
typedef struct {
    int N;
    int arrived;
    pthread_mutex_t m;
    pthread_cond_t all_arrived;
} barrier_t;

void barrier_wait(barrier_t *b) {
    pthread_mutex_lock(&#x26;b->m);
    b->arrived++;
    if (b->arrived == b->N) {
        b->arrived = 0;  // reset for next use
        pthread_cond_broadcast(&#x26;b->all_arrived);
    } else {
        int generation = ...;  // see below
        while (b->arrived != 0) {  // careful: needs generation tracking
            pthread_cond_wait(&#x26;b->all_arrived, &#x26;b->m);
        }
    }
    pthread_mutex_unlock(&#x26;b->m);
}
```


Subtle correctness issue: after broadcasting, the barrier is reset. If a fast thread re-enters `barrier_wait` before a slow one wakes up, the slow thread's loop predicate may be re-satisfied prematurely. Real barrier implementations use a *generation counter*: each wait records the current generation, and the loop continues until the generation has advanced. This is why barriers, despite their simplicity, are often implemented as library primitives rather than roll-your-own.


**Q6.** In the bounded buffer, why does `put` signal `not_empty` (not `not_full`)? And why inside the lock, not outside?


**Answer:** `put` adds an item to the buffer. This potentially unblocks a consumer waiting on "not empty" — because the buffer now *has* an item. It does not benefit any producer waiting on "not full" (nothing has been consumed, so the buffer is no less full).


Signaling inside the lock ensures that the state change (the new item plus the incremented count) and the signal are visible to the waiter atomically. Outside-lock signaling would be correct here too (and slightly more efficient — the waker doesn't immediately contend for the lock it still holds), but inside-lock is the safer and more common pattern.


**Q7.** A producer pushes 1 million items into a bounded buffer of size 10; a consumer drains them. Estimate the number of context switches between producer and consumer. Justify.


**Answer:** The consumer runs out of items every ~10 items; the producer fills up every ~10 items. A rough estimate:


- The consumer drains the 10 items. The buffer becomes empty; the consumer blocks on `not_empty`.
- The producer fills the buffer up to 10. On each signal, nothing changes until the producer has filled enough for the consumer to run. In practice, as soon as the producer puts the first item after the buffer was empty, it signals and the consumer may resume (though may not until the producer has proceeded further).
- Once the consumer starts again, the producer might run to fill a few more slots, then block on `not_full` when the buffer is full.


Ballpark: the producer and consumer alternate roles every ~5-10 items, so ~100,000 to 200,000 context switches over 1 million items. Each switch costs ~1-10 µs; total context-switch overhead might be 0.1-2 seconds. A real implementation might buffer batches to amortize this (10-100 items per "round"), dropping switch count by 10-100×. This is why production message queues often batch and use larger buffers.


**Q8.** Suppose in the bounded buffer, `put` uses `signal` but the buffer goes from 0 to 1. Three consumers are waiting. Which one wakes up? What if we use `broadcast` instead?


**Answer:** With `signal`, one consumer wakes (the OS picks which one; often FIFO, but not guaranteed). The other two remain asleep. This is correct — there is only one new item, and only one consumer can have it.


With `broadcast`, all three consumers wake. One gets the item. The other two find the buffer empty (another thread got there first), re-loop in their `while`, and go back to sleep. This is a **thundering herd**: two of the three wake-ups were wasted, costing three context switches for work that required one.


The lesson: use `signal` when only one waiter can proceed; use `broadcast` only when all waiters can (e.g., condition transitions from "can't proceed" to "all can proceed" simultaneously, such as releasing a write lock for multiple readers).


### Think Deeper


**Q9.** The pattern `while (cond_not_true) cond_wait(...)` appears almost everywhere condition variables are used. But a naive programmer might write `if (cond_not_true) cond_wait(...)`. Explain, with a specific scenario, how the `if` version can produce incorrect behavior — and argue that this reveals a deep design principle about Mesa semantics.


**Answer:** *Concrete scenario:* a bounded buffer with 3 consumer threads and 1 producer thread.


- Consumers A, B, C each call `get()`. Buffer is empty, so all three block on `not_empty`.
- Producer calls `put(x)`, signaling `not_empty`.
- Consumer A wakes, re-acquires the lock, finds `count == 1`, consumes item, decrements count, signals `not_full`, releases lock, returns.
- But the OS also scheduled Consumer B as a spurious wake (POSIX permits this). B reacquires the lock. If B's code used `if`, it proceeds *as if the condition were still true*, tries to consume item from count=0, reads stale buffer memory or underflows count.


Even without spurious wakes, the scenario is: A gets the signal and runs first, consuming the item. B and C wake next; if their code used `if`, they'd proceed with count=0. With `while`, they re-check, see count=0, and re-sleep.


*The design principle:* Mesa semantics prioritize implementation flexibility over programmer convenience. The OS is allowed to wake "extra" threads, and it is allowed to schedule wake-ups in any order, because these allowances give the OS maximum scheduling freedom. The cost is that every waiter's code must be robust against spurious wakes — which is enforced by the `while` loop pattern.


The alternative, **Hoare semantics**, guarantees that when a signaler signals, the signaled thread runs *immediately and exclusively* before any other thread gets the lock. This guarantees the condition holds on wake, but restricts the OS's scheduling freedom severely. Hoare semantics is easier to program but harder to implement; Mesa is harder to program but gives the OS freedom to schedule efficiently. The worldwide consensus (POSIX, Java, C#, Go) is Mesa — the programming cost of `while` loops is small, and the implementation freedom is worth it.


**Q10.** Condition variables and the bounded buffer form one of the most reused concurrency patterns. Look around for analogous "bounded queue between producers and consumers" in your own experience — in operating systems, networks, web servers, or elsewhere — and enumerate what role the bounded queue plays in each.


**Answer:** The pattern is ubiquitous. Some instances:


- **Network socket buffers.** TCP's send and receive buffers are bounded queues between application and network. Back-pressure: when the receive buffer is full, the kernel sends a zero-window ACK and the sender stops. The consumer (the app) reads; the producer (the network) pushes; the buffer smooths speed mismatches.


- **Disk write caches.** The OS's page cache is a bounded buffer between the application's writes and the disk. Writes return quickly (into RAM); the background flush eventually writes to disk. Back-pressure: when dirty pages exceed a threshold, writes are throttled.


- **Web server request queue.** Accept()'d connections wait in a queue for worker threads. Producers: the accept loop. Consumers: worker threads. Back-pressure: when the queue fills, `accept` returns EAGAIN or blocks.


- **Audio/video pipelines.** Each stage (decoder, filter, renderer) has a small buffer feeding the next. Back-pressure: if the renderer is slow, the filter's output queue fills, the filter blocks, the decoder's queue fills, the decoder pauses. The whole pipeline is paced by the slowest stage.


- **Worker pools in any language's concurrency library.** Go's channels, Java's `BlockingQueue`, Python's `asyncio.Queue`, Rust's `mpsc::channel` — all are bounded (or unbounded with caveats) producer-consumer queues.


- **Microservice messaging systems.** Kafka, RabbitMQ, SQS — at the service level, producer microservices push messages; consumer microservices pull. Back-pressure: when consumers fall behind, messages accumulate up to retention limits, then are dropped or producers blocked.


The common role: **the bounded queue is the universal mechanism for decoupling producers and consumers with back-pressure.** It smooths out speed mismatches, isolates failures, enables scaling consumers independently of producers, and prevents runaway buffering that would lead to memory exhaustion. The humble producer-consumer pattern — which we will now see as one of the most load-bearing ideas in systems design — is everywhere because the problem it solves is everywhere.

© Socratopia — socratopia.app← PreviousChapter 18. Lock-Based Concurrent Data StructuresNext →Chapter 20. Semaphores•*The producer-consumer bounded buffer appears in every language runtime, OS kernel, and web server — now you know the primitive it's built from, and why 'while not ready: wait' is always safer than 'if not ready: wait'.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20. Semaphores


## 20.1 One Primitive to Rule Them All?


Locks and condition variables are two distinct primitives. Locks enforce mutual exclusion; condition variables let threads wait for arbitrary predicates. In 1965, Edsger Dijkstra proposed a single primitive that can play the role of both: the **semaphore**.


A semaphore is, at heart, a counter with two atomic operations:


- `wait(s)` (or `P(s)`, from the Dutch *passeren* — to pass): decrement the counter; if it was zero, block until it becomes positive.
- `post(s)` (or `V(s)`, from *vrijgeven* — to release): increment the counter; if any threads are blocked, wake one.


That's the whole primitive. Two operations, one integer. Yet with it, you can implement locks, condition-variable-style waiting, producer-consumer queues, reader-writer locks, barriers, and more — each with a couple of lines of code.


Semaphores are intellectually elegant. In practice, locks + condition variables are more expressive for complex coordination, which is why POSIX exposes both. But semaphores are still widely used — for signaling, counting available resources, and as the building block of many library primitives. This chapter introduces them, shows how they unify locking and waiting, and illustrates their power with canonical examples.


Plan C continues: semaphores complete the concurrency toolkit.


## 20.2 The Semaphore Interface


### Definition: Semaphore


**Definition:** A *semaphore* is an integer counter with two atomic operations. `wait` (P) atomically decrements the counter; if the counter is or becomes negative, the calling thread blocks until the counter becomes non-negative. `post` (V) atomically increments the counter; if the counter had been negative (meaning threads were blocked), one waiter is unblocked.


Initial value matters: a semaphore initialized to `k` permits `k` concurrent passes through `wait` before any thread blocks. This is the key flexibility.


### POSIX interface


```
#include &#x3C;semaphore.h>

sem_t s;
sem_init(&#x26;s, 0, 3);    // unnamed semaphore, shared within process, initial value 3
sem_wait(&#x26;s);          // P
sem_post(&#x26;s);          // V
sem_destroy(&#x26;s);
```


### Example: A semaphore as a lock (binary semaphore)


Initialize with 1. Then `wait` is "acquire" and `post` is "release":


```
sem_t m;
sem_init(&#x26;m, 0, 1);

void critical_section() {
    sem_wait(&#x26;m);
    // at most one thread at a time
    sem_post(&#x26;m);
}
```


This works because the counter starts at 1. The first thread calls `wait`, decrements to 0, proceeds. The second thread calls `wait`, tries to decrement to -1, blocks. When the first calls `post`, the counter returns to 0 (the waiting thread would have made it 0 if unblocked), the waiter wakes and enters.


A semaphore initialized to 1 is called a **binary semaphore** and behaves like a mutex.


### Pattern


A semaphore with initial value `k` allows up to `k` threads into the protected region concurrently. `k = 1` gives mutual exclusion; `k > 1` gives bounded concurrency — useful when a resource has a fixed number of slots (database connections, parking spots, license seats).


## 20.3 Semaphore as a Counting Resource


### Example: Connection pool


A database exposes up to 10 simultaneous connections. A server has 100 threads; each occasionally needs a connection. Using a semaphore initialized to 10:


```
sem_t connections;
sem_init(&#x26;connections, 0, 10);

void handle_request() {
    sem_wait(&#x26;connections);    // wait for a connection slot
    db_connection_t *conn = acquire_connection();
    // ... use conn ...
    release_connection(conn);
    sem_post(&#x26;connections);    // release the slot
}
```


At most 10 threads can hold a connection at once. Requests 11, 12, ... block until one of the first 10 releases its connection.


This is a common pattern: semaphores gate access to resources of limited count. No locks, no condition variables, no state to manage — just a semaphore.


### Pattern


When the thing you are synchronizing around is "N indistinguishable slots," a semaphore is the cleanest tool. When slots have identity (specific keys, specific connections), you need more structure, usually a queue of available objects plus a semaphore for count.


## 20.4 Producer-Consumer with Semaphores


### Example: Bounded buffer with three semaphores


```
#define BUFFER_SIZE 10
int buffer[BUFFER_SIZE];
int fill = 0, use = 0;

sem_t empty;      // count of empty slots
sem_t full;       // count of filled slots
sem_t mutex;      // mutual exclusion for buffer access

void init() {
    sem_init(&#x26;empty, 0, BUFFER_SIZE);  // all slots empty initially
    sem_init(&#x26;full, 0, 0);              // no full slots initially
    sem_init(&#x26;mutex, 0, 1);
}

void put(int value) {
    sem_wait(&#x26;empty);          // wait for an empty slot
    sem_wait(&#x26;mutex);
    buffer[fill] = value;
    fill = (fill + 1) % BUFFER_SIZE;
    sem_post(&#x26;mutex);
    sem_post(&#x26;full);           // signal that a slot is now full
}

int get() {
    sem_wait(&#x26;full);           // wait for a full slot
    sem_wait(&#x26;mutex);
    int value = buffer[use];
    use = (use + 1) % BUFFER_SIZE;
    sem_post(&#x26;mutex);
    sem_post(&#x26;empty);          // signal that a slot is now empty
    return value;
}
```


The three semaphores capture three distinct concerns:


- `empty`: how many slots are free (producers decrement; consumers increment).
- `full`: how many slots have data (producers increment; consumers decrement).
- `mutex`: ensures only one thread at a time accesses `buffer`, `fill`, `use`.


No explicit `while` loops, no condition-variable protocol. The semantics come from `empty` and `full` starting at the right values and being updated symmetrically.


### Pattern


Semaphores are *self-documenting* for counting problems. The code for producer-consumer with semaphores is often shorter and clearer than the condition-variable version — once you get used to the idiom.


### Common Misconception


*"Semaphores are always simpler than condition variables."*


Semaphores shine for counting. For complex predicates (`count > 0 &#x26;&#x26; shutdown_requested == false`), condition variables are more flexible because the predicate is evaluated in user code. You can always emulate one with the other, but the natural fit matters for clarity.


## 20.5 Order Matters: `sem_wait` Order Can Deadlock


### Example: The wrong order


In the bounded buffer above, notice the order: `sem_wait(&#x26;empty)` then `sem_wait(&#x26;mutex)`. What if we swap them?


```
void put_broken(int value) {
    sem_wait(&#x26;mutex);       // acquire lock first
    sem_wait(&#x26;empty);       // then wait for empty slot
    // ...
}
```


Deadlock is possible. Producer acquires `mutex`. Buffer is full; producer blocks on `empty`. Consumer tries to acquire `mutex` — blocked. `empty` cannot be incremented. Deadlock.


The rule: wait on the *counting* semaphore *before* acquiring the *mutex*. The mutex is the last thing you grab and the first thing you release. This minimizes the duration for which the mutex is held and avoids the nested-wait trap.


**Why "count-first, mutex-last" is deadlock-free.** A rigorous argument goes through the waits-for graph. Deadlock requires a cycle in which every blocked thread is holding a resource that another blocked thread needs. Under the correct order — (i) wait on `empty`/`full`, (ii) acquire `mutex`, (iii) work, (iv) release `mutex`, (v) post `full`/`empty` — a thread blocked on a counting semaphore holds *no* resources (it has not yet acquired the mutex), so no other thread is waiting on something it holds. The waits-for graph edge from "blocked on empty/full" goes only to "someone must post the count" — and that someone (a consumer draining the buffer, or a producer filling it) is not blocked on anything the count-waiter holds, because it can freely acquire the mutex, do its work, release the mutex, and post. Formally: the graph of "can block B from making progress" has no cycles, because counting-semaphore waiters hold no other resource and mutex-waiters block only on the unique mutex that is guaranteed to be released by whoever holds it (whose critical section is finite and terminates with a post). The wrong order breaks this: a mutex-first waiter holds the mutex while blocked on the count, creating the cycle.


### Pattern


Semaphore-based code has subtle ordering constraints. The right order is:


1. Wait on counts (empty, full).
2. Acquire mutex.
3. Perform operation.
4. Release mutex.
5. Post counts.


Violating the order invites deadlock. This is one of the ways semaphores can be *harder* to get right than lock + condvar, despite their individual simplicity.


## 20.6 Reader-Writer Lock from Semaphores


### Example: A simple RW lock


```
typedef struct {
    sem_t lock;     // mutex for reader counter
    sem_t writelock;// grabbed by writers; held by first reader
    int readers;
} rwlock_t;

void rw_init(rwlock_t *rw) {
    sem_init(&#x26;rw->lock, 0, 1);
    sem_init(&#x26;rw->writelock, 0, 1);
    rw->readers = 0;
}

void rw_rdlock(rwlock_t *rw) {
    sem_wait(&#x26;rw->lock);
    rw->readers++;
    if (rw->readers == 1) sem_wait(&#x26;rw->writelock);   // first reader blocks writers
    sem_post(&#x26;rw->lock);
}

void rw_rdunlock(rwlock_t *rw) {
    sem_wait(&#x26;rw->lock);
    rw->readers--;
    if (rw->readers == 0) sem_post(&#x26;rw->writelock);   // last reader releases
    sem_post(&#x26;rw->lock);
}

void rw_wrlock(rwlock_t *rw) {
    sem_wait(&#x26;rw->writelock);
}

void rw_wrunlock(rwlock_t *rw) {
    sem_post(&#x26;rw->writelock);
}
```


The first reader "claims" the write-lock on behalf of all readers. The last reader "releases" it. Writers grab the write-lock directly. This implements RW semantics using only semaphores and a counter.


### Pattern


The construction is elegant. It also illustrates semaphores' expressive power — two semaphores and one integer encode a non-trivial synchronization pattern. In practice, real RW locks use more sophisticated implementations to prevent writer starvation and to handle priority inheritance, but the core idea is visible here.


### Common Misconception


*"This RW lock starves writers."*


Yes — *under sustained reader load*. The precise condition is: writers are starved when the arrival rate of new readers is high enough that the reader count `rw->readers` never decrements to 0. In that regime, the first reader grabbed `writelock`, and because new readers keep arriving before the last reader leaves, `readers` stays ≥ 1 and `writelock` is never released — so a waiting writer's `sem_wait(&#x26;writelock)` never returns. If the reader stream pauses (arrivals stop long enough for existing readers to all `rw_rdunlock`), the last reader posts `writelock`, and the waiting writer proceeds. In other words: starvation is a property of workload, not of the algorithm alone — a bursty reader workload with quiet gaps is fine; a continuous high-rate reader workload is not.


Fair RW implementations add a "writer waiting" flag that blocks new readers when a writer is pending, converting the unbounded wait into a bounded one regardless of arrival rate. The simple semaphore version exposes the starvation risk concretely and motivates the fairer designs used in production (Linux's `rwsem`, Java's `ReentrantReadWriteLock` with fairness option, etc.).


## 20.7 How Are Semaphores Implemented?


Under the hood, a semaphore is a counter plus a wait queue plus a mutex:


```
typedef struct {
    int value;
    pthread_mutex_t m;
    thread_queue_t waiters;
} sem_t;

void sem_wait(sem_t *s) {
    pthread_mutex_lock(&#x26;s->m);
    s->value--;
    if (s->value &#x3C; 0) {
        // must wait
        enqueue(&#x26;s->waiters, current_thread);
        pthread_mutex_unlock(&#x26;s->m);
        park();   // block until woken
    } else {
        pthread_mutex_unlock(&#x26;s->m);
    }
}

void sem_post(sem_t *s) {
    pthread_mutex_lock(&#x26;s->m);
    s->value++;
    if (s->value &#x3C;= 0) {
        // someone is waiting; wake them
        thread_t *t = dequeue(&#x26;s->waiters);
        unpark(t);
    }
    pthread_mutex_unlock(&#x26;s->m);
}
```


**Reading negative values.** In this implementation `s->value` can go below zero, and the negative magnitude has a concrete meaning: it is the **number of threads currently parked on the waiter queue**. If `value = -3`, three threads called `sem_wait` after the semaphore was already exhausted and are now blocked. Each `sem_post` increments `value` by 1, and the `value &#x3C;= 0` test after the increment is equivalent to "there is still at least one parked waiter, so wake one." Some textbooks and real implementations define `sem_wait` to block *before* decrementing when `value == 0`, so that `value` is always clamped at ≥ 0; the two definitions are observationally equivalent (same blocking/waking behavior) but differ in whether the integer itself or a separate counter holds the queue length. POSIX's `sem_getvalue` explicitly leaves this a quality-of-implementation choice.


Semaphores are implemented *using* locks and condition variables (or low-level equivalents). They are not magic — they are a specific, useful packaging of the same primitives. In the kernel, they are typically built on futexes (fast user-space mutexes) or the kernel's own wait-queue machinery.


### Pattern


The composition — build high-level primitives (semaphores, RW locks, barriers) on top of low-level primitives (atomic instructions, basic locks, condition variables, futexes) — is pervasive in concurrent systems. Each level exposes a cleaner API; users at higher levels rarely need to reach down. This is a disciplined ecosystem, and one of the reasons modern threading libraries are far more usable than the hand-rolled versions of the 1970s.


## 20.8 When to Use What


Three primitives now available:


- **Lock (mutex):** mutual exclusion. Use for critical sections. Pair with condition variables for waiting.
- **Condition variable:** wait for a predicate to become true. Always used with a lock.
- **Semaphore:** counting resource or signaling event. Self-contained.


Guidelines:


- If you need to protect a critical section, use a mutex.
- If you need to wait for some state to change, use a condition variable (with a mutex).
- If you need to gate access to a fixed number of slots, use a semaphore.
- If you need a simple signal between threads ("I'm done, you may proceed"), a binary semaphore works. Condition variables work too.


Don't mix primitives arbitrarily. A consistent style — either "mutexes and condition variables everywhere" or "semaphores everywhere" — is usually more readable than a grab-bag.


### Pattern


Every general-purpose concurrency library offers all three. POSIX, Windows, Java, C#, C++, Rust, Go — each has its own flavor, but the concepts are universal. Learn the patterns once; apply them with local dialect variations.


## 20.9 Chapter Summary


- A **semaphore** is an atomic counter with `wait` (decrement, block if negative) and `post` (increment, wake one waiter).
- A **binary semaphore** (initial 1) acts like a mutex.
- A **counting semaphore** (initial k) gates access to k slots of some resource.
- **Producer-consumer** with semaphores uses three semaphores: `empty` (initially N), `full` (initially 0), `mutex` (initially 1).
- **Order matters:** wait on counting semaphores *before* acquiring the mutex, release in reverse order.
- Semaphores can implement **reader-writer locks** and other higher-level primitives.
- Semaphores are themselves built on locks, condition variables, or kernel wait queues. They are a packaging convention, not a fundamentally new primitive.


Chapter 21 concludes the concurrency arc with **deadlock** and other concurrency bugs. The same Plan C counter that went from broken to fixed over the last five chapters will meet its final enemy: subtle correctness bugs that survive code review and fail only in production. The Plan C thread concludes.


## 20.10 Exercises


### Concept Check


**Q1.** Define `wait` and `post` on a semaphore.


**Answer:** `wait(s)` atomically decrements the counter `s`; if the decrement makes the value negative, the calling thread blocks until the counter becomes non-negative (due to a `post` from another thread). `post(s)` atomically increments the counter; if the value was negative before the increment, it wakes one blocked thread.


**Q2.** What is a binary semaphore, and why does it behave like a mutex?


**Answer:** A binary semaphore is initialized with value 1. Calling `wait` once decrements to 0 (the thread proceeds); a second concurrent `wait` would decrement to -1 and block. Only when the first thread calls `post` does the counter return to 0 and the blocked thread wake up. At most one thread is past `wait` at a time — exactly the mutual-exclusion behavior of a mutex.


**Q3.** Why does the bounded-buffer code wait on `empty` *before* acquiring `mutex`?


**Answer:** If a producer acquired `mutex` first and then waited on `empty`, and the buffer was full, the producer would block holding the mutex. Any consumer trying to drain the buffer would first need to acquire the mutex, which is held by the blocked producer. Deadlock. Waiting on `empty` first means the producer blocks without holding the mutex, so consumers can run, drain the buffer, and post `empty`, waking the producer.


**Q4.** When would you choose semaphores over mutex + condition variable?


**Answer:** When the problem is fundamentally about counting (resource slots, buffer counts, connection pools), semaphores are cleaner: the count is directly in the primitive, and the code is shorter. For arbitrary predicates, condition variables are more flexible because the predicate is plain code. Many programs use both: mutexes with condition variables for most synchronization, plus the occasional semaphore for counting. The choice is usually stylistic, but for pure counting problems, semaphores win.


### Application Problems


**Q5.** Implement a thread-safe `join`-like function using a semaphore: the parent thread calls `my_join(&#x26;t)` and blocks until child thread `t` calls `my_done()`.


**Answer:**


```
sem_t done_sem;
sem_init(&#x26;done_sem, 0, 0);  // initial 0 — wait will block

void *child(void *arg) {
    // work
    sem_post(&#x26;done_sem);
    return NULL;
}

void my_join() {
    sem_wait(&#x26;done_sem);
}
```


The semaphore starts at 0. The parent's `sem_wait` decrements to -1 and blocks. The child's `sem_post` increments back to 0, waking the parent. Clean, one-line join.


For multiple children, initialize the semaphore to -(N-1) conceptually (or equivalently, have the parent call `sem_wait` N times). Or, more commonly: use a counter and condition variable. The semaphore approach scales with effort; mutex+condvar is more flexible.


**Q6.** A "turnstile" is a synchronization point where N threads arrive, wait for all N to arrive, then release all. Implement a turnstile using two semaphores.


**Answer:**


```
sem_t mutex;
sem_t turnstile;
int count = 0;
int N;

void turnstile_arrive() {
    sem_wait(&#x26;mutex);
    count++;
    if (count == N) {
        // I'm the Nth; release everyone
        for (int i = 0; i &#x3C; N; i++) sem_post(&#x26;turnstile);
    }
    sem_post(&#x26;mutex);
    sem_wait(&#x26;turnstile);  // wait to be released
}

// Init: sem_init(&#x26;mutex, 0, 1); sem_init(&#x26;turnstile, 0, 0);
```


The Nth arrival posts to the turnstile N times (once per waiter), each waiter's `sem_wait` decrements and proceeds. This is a barrier.


**Q7.** Is the following usage correct? If not, explain.


```
sem_wait(&#x26;s);
// ... do work that may throw exceptions or return early ...
sem_post(&#x26;s);
```


**Answer:** Correct only if the code between `wait` and `post` always reaches the `post`. If the code can throw, return early, or have a branch that skips the post, the semaphore is "leaked" — its count is permanently off by one, so one fewer thread can enter in the future.


The fix: use a scope-guard (C++ RAII, Go `defer`, Rust `Drop`, or manually structure the code with a single post at the end). Semaphores (and locks) leaked this way are an endemic bug in codebases that have error paths but inconsistent cleanup discipline.


**Q8.** A web server wants to limit requests to 100 concurrent handlers. How would you use a semaphore to enforce this?


**Answer:**


```
sem_t request_limit;
sem_init(&#x26;request_limit, 0, 100);

void handle_request(request_t *req) {
    sem_wait(&#x26;request_limit);       // wait for slot
    process(req);
    sem_post(&#x26;request_limit);        // release slot
}
```


At most 100 threads are past `sem_wait` at a time. Request 101 blocks until one of the first 100 completes. Trivial to implement, no lock needed, no condition variable.


To reject (return 503) instead of block on saturation, use `sem_trywait` (non-blocking attempt) and respond with "too busy" if it fails. Many production servers do this to apply back-pressure to clients rather than queuing requests.


### Think Deeper


**Q9.** Semaphores were Dijkstra's 1965 proposal for a universal synchronization primitive. Decades later, POSIX provides semaphores, mutexes, and condition variables as separate primitives, and many modern systems (Go, Rust, Java) prefer channels or futures over raw semaphores. What does this evolution tell us about the search for "the right" synchronization primitive?


**Answer:** The evolution shows that **no single primitive is optimal for all coordination problems**. Semaphores are elegant for counting but awkward for rich predicates. Mutexes + condition variables are flexible but require careful protocol discipline. Channels are natural for pipelines but clumsy for shared-mutable-state problems. Futures are great for one-shot results but overkill for repeated coordination.


The search for "the right" primitive is a misguided frame. The right toolkit is multiple primitives, each with strengths, and enough common vocabulary that programmers can pick the best fit. Modern languages reflect this: Go has channels *and* mutexes *and* waitgroups; Rust has Mutex *and* RwLock *and* channel-like crates *and* async/await. The expert programmer knows when to reach for which.


The deeper lesson: **concurrency is fundamentally diverse.** Some problems are about mutual exclusion; some about waiting; some about communication; some about counting; some about pipelining. Each has a well-matched primitive. A single primitive that solves all of them exists (locks + condvars, or raw atomics) but at a cost of clarity. The evolution toward multiple primitives is a recognition that clarity matters more than uniformity.


This is a general principle beyond concurrency. Programming languages offer multiple loop constructs (for, while, do-while), multiple collections (array, list, map, set), multiple visibility modifiers (public, private, protected). The uniform answer is always possible; the diverse answer is almost always better.


**Q10.** Semaphores are 60 years old. They are still in wide use. What does this longevity teach us about how concurrency primitives mature — and what predictions might we make about the primitives in wide use 60 years from now?


**Answer:** *On longevity.* Semaphores are simple, correct, and expressive for a well-defined class of problems. They had a long period of being the primary primitive (1960s-1980s), were supplemented by mutexes + condvars (1980s-1990s), and are now part of a mature ecosystem of primitives. Their longevity comes from being *sufficient* for their niche and *small enough* to implement and teach easily. Primitives that survive are primitives whose specification is stable, whose implementation is simple, and whose use cases recur.


*On the next 60 years.* Several likely trends:


1. **Message-passing primitives will grow.** Channels, actors, and similar abstractions scale better across distributed systems than shared-memory synchronization. As systems become more distributed (cloud, edge, microservices), shared-memory concurrency becomes a smaller fraction of the total.


2. **Transactional primitives will grow.** Software transactional memory (STM) and hardware transactional memory (HTM) remove the need for programmers to reason about locks at all. They are still niche — ~20 years of research haven't produced a universal winner — but the trend of "programmer describes what, not how" suggests this will continue.


3. **Async/await or similar primitives will become universal.** Most new languages (Rust, Swift, Python, C#) have adopted some form. They're not replacements for locks — you still need locks inside async code — but they are becoming the default for I/O-heavy coordination.


4. **Semaphores, mutexes, and condition variables will still exist.** They have proven themselves. At the lowest levels (kernel, hot paths in databases, embedded systems), they are likely to remain. Above them, higher-level abstractions will dominate.


5. **New primitives will emerge from hardware.** Persistent memory, hardware lock elision, and architectures that blur CPU and memory boundaries will create synchronization needs we don't yet have primitives for.


The common thread: **primitives survive by being simple and sufficient for their purpose.** New primitives arise to serve new classes of problems, but they rarely displace old ones in domains where the old ones work. Expect more primitives over time, not fewer.

© Socratopia — socratopia.app← PreviousChapter 19. Condition VariablesNext →Chapter 21. Deadlock and Concurrency Bugs•*Semaphores shine for resource counting and event signaling; condition variables win when your predicate is complex or multi-valued. The chapter closes the concurrency arc started in Chapter 16 — you now have the full toolkit, and the next question is knowing when to use which.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21. Deadlock and Concurrency Bugs


## 21.1 The Last Enemy


Plan C began with a broken counter. Over five chapters we built up locks, condition variables, and semaphores, each fixing one kind of failure. The counter is now correct. But concurrent programs fail in ways that even perfect use of these primitives cannot prevent: the program can still freeze, or produce subtly wrong behavior that survives every unit test and manifests only on a production Tuesday.


This chapter catalogs the residual dangers. The biggest is **deadlock**: a set of threads each holding a resource the others need, none able to proceed. Others are subtler: ordering violations that cause garbage outputs, atomicity violations that flash incorrect intermediate states, data races that appear-then-disappear. Each has recognition patterns, prevention techniques, and detection tooling.


Plan C concludes. We've taken the simple `counter++` from broken to correct to robust-against-the-final-enemies. The lessons here are the senior engineer's, not the undergraduate's — most of them cannot be absorbed in one reading but accumulate with experience.


## 21.2 Deadlock


### Example: The bank transfer


Two threads, two accounts, each transfer acquires both account locks:


```
void transfer(account_t *from, account_t *to, int amount) {
    pthread_mutex_lock(&#x26;from->lock);
    pthread_mutex_lock(&#x26;to->lock);
    from->balance -= amount;
    to->balance += amount;
    pthread_mutex_unlock(&#x26;to->lock);
    pthread_mutex_unlock(&#x26;from->lock);
}
```


- Thread 1: `transfer(A, B, 100)`. Acquires lock on A. Blocks waiting for B.
- Thread 2: `transfer(B, A, 50)`. Acquires lock on B. Blocks waiting for A.


Both threads are forever blocked. Neither will release the lock it holds; neither can get the lock it needs.


### Definition: Deadlock


**Definition:** A *deadlock* is a state in which a set of threads are each blocked waiting for a resource held by another thread in the set, such that no thread can proceed. Once entered, deadlock is permanent — without outside intervention, the threads remain blocked forever.


### Coffman's conditions


A deadlock occurs if and only if all four of these hold simultaneously:


1. **Mutual exclusion.** At least one resource can be held in an exclusive mode (i.e., only one thread at a time).
2. **Hold-and-wait.** A thread holds at least one resource while waiting for another.
3. **No preemption.** Resources cannot be forcibly taken from the thread holding them; only the holder releases them.
4. **Circular wait.** A cycle exists in the "thread waits for resource held by" graph.


Break any one condition, and deadlock cannot occur.


**A note on self-deadlock and re-entrance.** A thread that already holds a non-reentrant lock and then tries to acquire the same lock again will deadlock against itself — it waits forever for a lock whose only holder is itself. This is the degenerate case where all four Coffman conditions hold *simultaneously within one thread*: the lock is mutually exclusive (condition 1), the thread holds it and is now waiting for it (condition 2), it cannot be forcibly revoked (condition 3), and the waits-for relation collapses into a length-1 "cycle" (condition 4, in its degenerate form — strict statements of Coffman define the cycle over *distinct* threads, which is why this case is sometimes called out separately). Reentrant locks (e.g., `pthread_mutex_t` initialized with `PTHREAD_MUTEX_RECURSIVE`, or Java's `ReentrantLock`) break condition 1 for the original holder: a thread that already owns the lock is granted it again immediately, and the implementation tracks a recursion count so the lock is fully released only when the count returns to zero. Many codebases avoid recursive locks on style grounds — preferring to refactor so no code path re-enters the same lock — because the re-acquire pattern can mask genuine lock-ordering bugs in nested call chains.


## 21.3 Preventing Deadlock


### Strategy 1: Lock ordering


Impose a global order on locks. Every thread acquires locks in the same order (e.g., lower address first, lower ID first). Circular wait is broken — if Thread 1 holds A (lower), it will never wait for a thread holding a higher lock; the thread holding the higher lock will acquire A *after* the higher lock, not before.


```
void transfer(account_t *from, account_t *to, int amount) {
    account_t *first = (from->id &#x3C; to->id) ? from : to;
    account_t *second = (from->id &#x3C; to->id) ? to : from;
    pthread_mutex_lock(&#x26;first->lock);
    pthread_mutex_lock(&#x26;second->lock);
    // ... do transfer ...
    pthread_mutex_unlock(&#x26;second->lock);
    pthread_mutex_unlock(&#x26;first->lock);
}
```


Now Thread 1 and Thread 2 both lock lower-ID first. One succeeds; the other waits without holding the inverse. No circular wait. No deadlock.


### Pattern


Lock ordering is the **default and strongest defense** against deadlock. Every codebase with concurrent locking should document its lock order, and code reviews should check adherence. Violations are the single most common source of deadlock in practice.


### Strategy 2: Lock timeouts


If `pthread_mutex_timedlock(&#x26;lock, 100ms)` returns timeout, release all currently-held locks, back off, retry. This breaks hold-and-wait: a waiting thread doesn't wait forever.


```
if (pthread_mutex_timedlock(&#x26;to->lock, deadline) != 0) {
    pthread_mutex_unlock(&#x26;from->lock);
    return RETRY;
}
```


Downside: correctness requires the caller to handle retries robustly. If retries themselves race, progress can stall. Livelock (threads busily undoing each other's work) is a risk.


### Strategy 3: Try-lock everywhere


Replace blocking `lock` with non-blocking `trylock`. If the trylock fails, release all held locks and retry. Same progress hazards as timeouts, but avoids the timeout value tuning.


### Strategy 4: Make locks preemptable


The OS or runtime system can detect a deadlock and forcibly terminate or roll back a thread. Databases do this constantly (transaction abort and retry). At the OS level, this is rare — once a thread has modified user-visible state, preempting it is tricky.


### Pattern


Prevention (lock ordering) is better than detection and recovery. The complexity of handling deadlock recovery robustly is very high; the discipline to order locks consistently is modest. Almost all real systems choose prevention.


### Common Misconception


*"Deadlock is rare; we can handle it when it happens."*


Deadlocks have a nasty property: they tend to happen under load, when you can least afford downtime. A system that deadlocks once a year in production was probably deadlocking once a day in development, suppressed only by lighter loads. The difference between 365× less likely and *literally never* is the difference between a timid lock-ordering discipline and a strict one.


## 21.4 Atomicity Violations


### Example: Firefox bug


A famous bug in early Firefox:


```
// Thread 1:
if (thd->proc_info) {
    fputs(thd->proc_info, stderr);
}

// Thread 2:
thd->proc_info = NULL;
```


Thread 1 checks that `proc_info` is non-NULL, then reads it. Between the check and the read, Thread 2 can null it. Thread 1 then calls `fputs(NULL, stderr)` — crash.


The fix: combine the check and the read into a single critical section with a lock.


```
pthread_mutex_lock(&#x26;thd->lock);
if (thd->proc_info) {
    fputs(thd->proc_info, stderr);
}
pthread_mutex_unlock(&#x26;thd->lock);
```


### Definition: Atomicity violation


**Definition:** An *atomicity violation* is a bug where a sequence of operations that was intended to execute as an indivisible unit is interrupted by another thread, causing incorrect behavior. The programmer reasoned "I check then act," but between the check and the act, another thread modified the state.


### Pattern


Atomicity violations are the most common class of concurrency bug in real code. They're often hidden inside seemingly-innocent statements: "check-then-act" (as above), "read-modify-write" (the counter example), "test-then-commit" (database writes), "check-then-load" (cache checks).


The fix is always: identify the invariant the programmer assumed (the value doesn't change between check and act), and hold a lock that enforces it.


## 21.5 Order Violations


### Example: The initialization race


```
Thread *t;

void *worker(void *arg) {
    // assumes t is initialized
    work_on(t);
}

void main() {
    pthread_t p;
    pthread_create(&#x26;p, NULL, worker, NULL);
    // later...
    t = allocate_thread_state();
}
```


The worker starts running before `t` is initialized. It reads uninitialized memory. Crash.


### Definition: Order violation


**Definition:** An *order violation* is a bug where two operations in different threads were expected to execute in a specific order, but the synchronization doesn't enforce the order. The program works when operations happen to run in the intended order and fails when they don't.


### Pattern


Order violations are prevented by explicit synchronization. Possibilities:


- Use a semaphore or condition variable: the second operation waits until the first has completed.
- Use a barrier: all initialization completes before work begins.
- Use sequential code: don't spawn the worker until initialization is done.


In the example above, initializing `t` *before* `pthread_create` would fix the race.


## 21.6 Data Races


### Definition: Data race


**Definition:** A *data race* occurs when two threads access the same memory location without synchronization, and at least one of the accesses is a write. Data races produce undefined behavior at the language level — the program may appear to work, but compilers are permitted to emit code that does arbitrary things in the presence of a race.


### Example: A subtle race


```
bool stop = false;

void *worker(void *arg) {
    while (!stop) {
        do_work();
    }
    return NULL;
}

void stop_worker() {
    stop = true;
}
```


Seemingly benign: one thread sets `stop = true`, the other eventually notices. In practice:


- The compiler may hoist `stop` out of the loop, reading it once and caching the result. The worker never sees the update.
- On multicore, the write from `stop_worker` may take milliseconds to propagate. The worker reads its stale cached copy.


The fix is to mark `stop` as atomic:


```
atomic_bool stop = false;

while (!atomic_load(&#x26;stop)) {
    do_work();
}

// and
atomic_store(&#x26;stop, true);
```


Now the compiler knows `stop` is concurrently accessed and emits appropriate loads/stores with the necessary memory barriers.


### Pattern


Data races are *undefined behavior* in C, C++, Java (on non-volatile/atomic fields), and many other languages. The compiler is allowed to assume no data races and optimize accordingly. Your code may work today and break after a compiler upgrade. Always use atomic types or locks for shared mutable state.


### Common Misconception


*"If the loads and stores are single-word, there's no race."*


The hardware will not tear a single aligned read/write, but the compiler is allowed to optimize around accesses it doesn't know are concurrent. A plain `bool stop` in a loop may be cached in a register and never re-read. The language specification — not the hardware — is what forces you to use atomics.


## 21.7 Deadlock Detection at Runtime


Tooling exists to find concurrency bugs in practice:


### ThreadSanitizer (TSan)


A compile-time instrumentation (in GCC/Clang) that tracks every memory access and every synchronization event. When two unsynchronized accesses to the same location occur (at least one a write), TSan reports the race. Catches data races and some atomicity violations.


Runtime overhead: 5-15× slowdown. Used during testing, not production.


### Helgrind / DRD (Valgrind)


Similar to TSan: runtime data-race detection via Valgrind. Works without recompiling, slower than TSan, still useful.


### Lockdep (Linux kernel)


Tracks lock-acquisition orders. If any two threads acquire the same two locks in opposite orders (a potential deadlock), Lockdep warns. Used during kernel development, not in production builds.


### Runtime deadlock detectors


Java's `jstack`, Go's race detector, runtime thread-dump analyzers can detect deadlock at the moment it happens: if all threads are blocked and no progress is being made, print the call stacks and the locks each thread holds.


### Pattern


Testing concurrent code requires tooling beyond unit tests. The bugs are too sparse, too timing-dependent. Every production codebase using concurrency should have TSan or equivalent running in CI, and should have dashboard alerts for thread deadlock indicators in production.


## 21.8 Lessons from a Real Study


Researchers (Lu et al., 2008) analyzed 105 concurrency bugs in widely-used open-source programs (MySQL, Apache, Mozilla, OpenOffice). Findings:


- **Atomicity violations: 51%.** The most common bug class.
- **Order violations: 24%.** Second most common.
- **Deadlocks: 30% of non-data-race bugs.** Roughly one in three concurrency bugs is a deadlock.
- **Bug duration in source:** many bugs lived in the code for months or years before triggering.
- **Triggering conditions:** most bugs triggered only under specific load patterns; some required specific CPU timings (2+ threads racing on a short window).


### Pattern


The lesson: concurrency bugs are **common, long-lived, and hard to reproduce.** The best defenses:


1. **Minimize shared mutable state.** If a variable isn't shared, it can't be raced on.
2. **Use higher-level abstractions.** Channels, futures, message passing reduce the surface area for races.
3. **Use tooling.** TSan, static analyzers, model checkers catch bugs that testing misses.
4. **Code review specifically for concurrency.** Standard code review doesn't catch these; a reviewer who specifically looks at locks, order, and shared state does.
5. **Default to simpler patterns.** Single producer, single consumer, immutable data after initialization, per-thread state — these are robust against most concurrency bugs by construction.


## 21.9 Chapter Summary


- **Deadlock** requires four conditions (mutex, hold-and-wait, no preemption, circular wait). Break any one to prevent it.
- **Lock ordering** is the standard deadlock prevention: always acquire multiple locks in a consistent order.
- **Atomicity violations** (check-then-act under a race) are the most common concurrency bug. Fix by expanding the critical section.
- **Order violations** occur when one thread assumes another has completed; fix with explicit synchronization.
- **Data races** are undefined behavior; use atomic types or locks for shared mutable state.
- **Tooling** (ThreadSanitizer, lockdep, etc.) is essential for finding concurrency bugs that unit tests miss.


This concludes the concurrency arc and Plan C. The broken counter from Chapter 16 has traveled through locks, condition variables, semaphores, and finally through the minefield of deadlock and atomicity bugs. Real concurrent programs navigate all of this; concurrency is the hardest topic in this book, and also the one where small details matter most.


Chapter 22 begins the persistence arc — the final major topic. We leave concurrency and enter the world of disks, file systems, and crash consistency. Plan A's thread will make one more appearance: Chapter 23 revisits the shared file opens that a multi-process OS must coordinate.


## 21.10 Exercises


### Concept Check


**Q1.** List Coffman's four conditions for deadlock.


**Answer:** (1) Mutual exclusion: at least one resource is held exclusively. (2) Hold-and-wait: a thread holds one resource while requesting another. (3) No preemption: resources cannot be forcibly taken. (4) Circular wait: a cycle exists in the "waits-for" graph. All four must hold simultaneously for deadlock. Breaking any one prevents it.


**Q2.** What is lock ordering, and why does it prevent deadlock?


**Answer:** *Lock ordering* is the convention that every thread acquires multiple locks in the same globally-consistent order (e.g., always lock the lower-numbered mutex first). It prevents deadlock by breaking the circular-wait condition: if all threads approach locks in the same order, no thread ever holds a "high" lock while waiting for a "low" one, so no cycle can form.


**Q3.** Define atomicity violation and give one example.


**Answer:** An *atomicity violation* is a bug where a sequence of operations meant to be indivisible is interrupted by another thread, producing incorrect behavior. Example: `if (p != NULL) use(p)` where another thread sets `p = NULL` between the check and the use. The programmer assumed the check's result remained valid during the use; the interruption invalidates it. Fix: hold a lock across both the check and the use.


**Q4.** What does it mean for a data race to be "undefined behavior"?


**Answer:** At the language level (C, C++), "undefined behavior" means the compiler and runtime make no promises about what happens. The program may produce correct output, incorrect output, crash, corrupt memory, or behave arbitrarily. The compiler is *allowed* to assume the race does not occur and to optimize accordingly. This means a program with a data race may work today and break tomorrow after a compiler upgrade or with different optimization levels. The fix is to eliminate the race using atomic operations or locks.


### Application Problems


**Q5.** Apply lock ordering to fix the bank-transfer deadlock. Show the modified code.


**Answer:**


```
void transfer(account_t *from, account_t *to, int amount) {
    account_t *first = (from->id &#x3C; to->id) ? from : to;
    account_t *second = (from->id &#x3C; to->id) ? to : from;
    pthread_mutex_lock(&#x26;first->lock);
    pthread_mutex_lock(&#x26;second->lock);
    from->balance -= amount;
    to->balance += amount;
    pthread_mutex_unlock(&#x26;second->lock);
    pthread_mutex_unlock(&#x26;first->lock);
}
```


Both `transfer(A, B)` and `transfer(B, A)` now lock `min(A, B)` first. No circular wait.


**Q6.** The dining philosophers problem: five philosophers sit at a round table with five forks between them. Each philosopher alternates between thinking and eating; to eat, they need both the fork on their left and the fork on their right. If each picks up the left fork first, then tries the right, what goes wrong?


**Answer:** Deadlock. All five philosophers pick up their left fork simultaneously. Now each holds one fork and waits for the next (the neighbor's right fork, which is some other philosopher's left). Circular wait: philosopher 0 waits on 1, 1 on 2, 2 on 3, 3 on 4, 4 on 0. No one can eat.


Fixes:


- *Lock ordering:* one philosopher picks up right fork first. This philosopher either succeeds (no deadlock) or becomes part of a non-cyclic wait chain.
- *Timeout + retry:* if the right fork isn't available in T seconds, drop the left and try again later.
- *Global semaphore limiting concurrency:* only 4 philosophers can "try to eat" at a time; the 5th must wait. Breaks hold-and-wait at scale.


**Q7.** Examine the following code. What kind of bug does it contain?


```
void parent() {
    pthread_t t;
    pthread_create(&#x26;t, NULL, child, NULL);
    shared_buffer = malloc(1024);
    init_data(shared_buffer);
    pthread_join(t, NULL);
}

void *child(void *arg) {
    use(shared_buffer);
    return NULL;
}
```


**Answer:** Order violation. The child may run immediately after `pthread_create` and read `shared_buffer` before the parent has set it. The child will read `NULL` (or uninitialized memory) and crash or corrupt data.


Fixes:


- Initialize `shared_buffer` *before* calling `pthread_create`.
- Use a condition variable: the child waits until a "buffer ready" flag is set.
- Use a barrier: the child waits at the barrier; the parent arrives after initializing.


**Q8.** Is the following code race-free? Why or why not?


```
bool flag = false;

// Thread 1:
// ... does work ...
flag = true;

// Thread 2:
while (!flag) { /* spin */ }
printf("go!\n");
```


**Answer:** No, this contains a data race. `flag` is accessed without synchronization. The compiler may cache `flag` in a register inside Thread 2's loop and never re-read memory, causing Thread 2 to spin forever. Even if it does re-read, visibility on multicore may be delayed, and memory reordering may cause Thread 2 to see `flag = true` before the prior work (which Thread 2 might also access) is visible.


Fix: declare `flag` as `atomic_bool` (or `_Atomic bool` in C11) and use `atomic_load` / `atomic_store` (or simply assign to an atomic variable, which uses sequential consistency by default). This inserts the necessary memory barriers and tells the compiler not to cache the variable.


### Think Deeper


**Q9.** The Lu et al. 2008 study found that atomicity violations are the most common concurrency bug. Speculate on why, given the primitives we've studied (locks, condvars, semaphores) should make atomicity easy to enforce.


**Answer:** Several reasons:


1. **Atomicity boundaries are implicit.** Locks protect explicit critical sections; the programmer must *recognize* that a sequence needs to be atomic. Often, the programmer doesn't realize an innocent-looking `if (x != NULL) use(x)` is a two-step operation vulnerable to interruption.


2. **Locks scope differently than programmer intent.** A programmer writes `lock; if (x != NULL) use(x); unlock` and then later adds an early return inside the `if`. Now some code paths exit without unlocking; or the programmer splits the function and the atomicity crosses function boundaries.


3. **Correctness depends on invariants that aren't stated.** "Between these two operations, x does not become NULL" is an invariant the programmer has in their head. If another part of the code doesn't know this and modifies x, the invariant breaks silently.


4. **Time-of-check to time-of-use (TOCTOU) bugs are everywhere.** Even outside concurrency — file system checks, permission verifications — the same pattern recurs. The concurrency-adjacent form is ubiquitous because the underlying reasoning error is natural.


5. **Testing rarely catches them.** Unit tests run without concurrency. Integration tests with concurrency rarely have the specific timing to trigger the race. The bug sits dormant.


The fix is *habits*, not *primitives*: learn to recognize check-then-act patterns and reflexively protect the whole sequence.


**Q10.** Concurrency is often called "the hardest topic in systems programming." Reflecting on the six chapters of the concurrency arc, what do you think makes concurrency *specifically* hard — that is, harder than, say, memory virtualization or file systems?


**Answer:** Several factors combine:


1. **Non-determinism.** Sequential code runs the same way every time. Concurrent code can produce different results on different runs, even without input changes. You cannot reliably reproduce a bug to debug it. This breaks the standard debugging workflow.


2. **Hidden state.** Memory caches, store buffers, pipeline effects, speculative execution — all are invisible to the programmer and can cause surprising behavior. The programming model ("simple sequential memory") diverges from the machine's reality ("complex distributed memory").


3. **Cross-cutting correctness.** A function's correctness doesn't depend only on its own logic, but on what *any other function anywhere* does concurrently. You cannot verify a function in isolation; you must consider all concurrent contexts.


4. **Imperfect abstractions.** Locks promise mutual exclusion but can deadlock. Atomic operations promise atomicity but have surprising memory-ordering semantics. Every abstraction has edge cases, and the edges are exactly where bugs live.


5. **Testing is weak.** Traditional testing rarely exercises the specific timing that triggers bugs. You need specialized tools (stress tests, fuzz tests, model checkers, sanitizers) and even then, some classes of bugs escape.


6. **Reasoning transfers poorly.** What you know about sequential code — "if I set x = 5, then x = 5 afterward" — does not hold. Reasoning about concurrency requires re-learning fundamentals.


Compared to memory virtualization or file systems: memory is a *local* problem (one access at a time, well-defined behavior) and file systems are a *batch* problem (operations complete, and their completion is visible). Concurrency is a *global, instantaneous, non-reproducible* problem. This is why it is harder, and why it rewards disciplined conservative design: lock-ordering conventions, minimization of shared state, preference for message passing, use of tools. The concurrency programmer's wisdom is "simpler is safer" — not because complex designs can't be correct, but because verifying complex concurrent designs is so expensive that simplicity is almost always the better engineering choice.

© Socratopia — socratopia.app← PreviousChapter 20. SemaphoresNext →Chapter 22. I/O Devices and Disks•*Concurrency is harder than virtual memory or file systems because its bugs are global, instantaneous, and non-reproducible — you can't verify a function in isolation when any other thread can corrupt it at any moment. The empirical lesson from real codebases: over half of concurrency bugs are atomicity violations, and many live undetected in production code for months before the right timing surfaces them. Next up: we leave the question of how threads interact and ask how data survives at all when the process exits.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22. I/O Devices and Disks


## 22.1 Why Persistence Matters


The memory chapters left us with a volatile machine: DRAM loses its contents on power-off, and virtual memory is entirely gone when the process exits. A spreadsheet you typed into memory disappears when the laptop is closed. Real programs need **persistence** — data that survives power loss, process exit, and reboots.


The OS provides persistence via two abstractions:


- **Files** and **directories** — a tree-structured namespace with arbitrary-length byte arrays.
- **The block device** — raw access to a disk as a sequence of fixed-size blocks.


This chapter covers the bottom half: how disks, SSDs, and other storage devices actually work, and how the OS drives them. Chapters 23-25 build the file system on top.


The gap between memory and storage is enormous. DRAM reads take ~100 ns; disk reads take ~10 ms. That's 100,000× slower. SSD reads are ~100 µs — 1000× slower than DRAM. No amount of cleverness closes that gap entirely. The OS's job is to mask the latency wherever it can (caching, prefetching, asynchrony) and to expose the remaining cost as predictably as possible.


## 22.2 The I/O Subsystem


### Example: A canonical system


A modern PC's I/O architecture:


```
CPU  ─┬── memory bus ── DRAM
      │
     chipset/IOMMU
      │
     PCIe ─── NVMe SSD
      │
     PCIe ─── Network card
      │
     USB   ─── keyboard, mouse, storage
```


I/O devices hang off one or more buses. The CPU communicates with devices through:


1. **Memory-mapped I/O (MMIO).** The device's registers appear at specific physical addresses. The CPU reads/writes them like memory, but the accesses go to the device (not DRAM).
2. **Direct Memory Access (DMA).** The device, instructed by the CPU, moves data between its own buffers and host DRAM *without* the CPU copying byte-by-byte. Frees the CPU to do other work during transfers.
3. **Interrupts.** When a device finishes an operation, it asserts an interrupt line, which triggers a handler in the OS. This is asynchronous from the CPU's perspective.


### Pattern: The device driver


A **driver** is the OS code that mediates between user software and the device. It knows the device's MMIO register layout, command set, and interrupt conventions. It exposes a uniform interface (read block, write block, get status) so the rest of the OS doesn't care about manufacturer specifics.


Drivers are the most numerous kind of OS code. A running Linux kernel typically has thousands of drivers linked in (or loaded as modules). Each is a bridge between a specific device and a specific OS interface.


### Definition: Device driver


**Definition:** A *device driver* is a module of OS code that implements the generic OS interface (e.g., "read a block") for a specific class of devices (e.g., "NVMe SSD controller"). The driver speaks the device's specific command/response protocol via MMIO, DMA, and interrupts, while exposing a uniform abstraction upward. Drivers are what let the OS support new hardware without rewriting the rest of the system.


## 22.3 Performing I/O: Polling, Interrupts, DMA


### Example: Reading one disk block


Naïve polling:


```
1. OS writes "read block N" to the device's command register.
2. OS loops: read device's status register; if "busy," loop.
3. When device reports "done," OS reads data bytes one at a time.
```


This works but wastes CPU. During the ~10 ms wait, the CPU does nothing but spin. On a 3 GHz CPU, that's 30 million wasted cycles.


### Interrupts


Rather than polling:


```
1. OS writes "read block N" command.
2. OS context-switches to another runnable process. Does useful work.
3. Device finishes, raises interrupt.
4. CPU traps into interrupt handler.
5. Handler wakes the process that was waiting for the data.
```


The CPU is busy with other work during the 10 ms; the cost of the interrupt itself is ~1 µs. The CPU's effective utilization improves dramatically.


### DMA


For large transfers, even byte-by-byte CPU copies are wasteful:


```
1. OS sets up DMA: "transfer block N into this buffer in memory."
2. Device reads from disk, writes directly into the specified memory range.
3. Device raises interrupt when done.
4. OS wakes the waiting process; data is already in memory.
```


DMA removes the CPU from the data path entirely. The CPU pays only the setup cost and the interrupt cost, regardless of transfer size.


### Pattern: The I/O performance ladder


- **Polling only:** terrible CPU efficiency; simple.
- **Polling + small data:** OK if I/O is rare.
- **Interrupts:** CPU efficient, good for most devices.
- **Interrupts + DMA:** efficient for large transfers.
- **Polling for high-throughput devices:** sometimes polling beats interrupts again (NVMe SSDs in high-performance scenarios) because interrupt overhead exceeds poll cost when devices are very fast.


The right choice depends on device speed and I/O frequency. Modern NVMe drivers often use a hybrid: poll briefly (hoping the I/O completes quickly), fall back to interrupts for longer waits.


## 22.4 The Spinning Disk


For decades, the dominant storage was the **hard disk drive (HDD)** — spinning platters with a magnetic read/write head.


### Example: Anatomy of an HDD


- **Platters.** One or more magnetic disks, typically 3.5" or 2.5" diameter.
- **Tracks.** Concentric circles on each platter, holding data.
- **Sectors.** Fixed-size units (512 B or 4 KB) along each track.
- **Heads.** Read/write magnetic heads, one per platter surface.
- **Arm.** Moves heads radially across the platter to reach different tracks.
- **Spindle.** Rotates platters, typically at 7200 or 10,000 rpm.


To read sector S on track T:


1. **Seek:** move the arm to track T. Short seeks (adjacent tracks) complete in under 1 ms; long seeks (edge to edge) take 10–15 ms; the *average* random seek on modern 7200-rpm HDDs is 4–8 ms, with older or slower drives sitting closer to 10 ms. We use 10 ms as a worst-case "average random" baseline in later exercises unless stated otherwise.
2. **Rotational latency:** wait for sector S to pass under the head. Half a rotation on average; at 7200 rpm, ~4 ms.
3. **Transfer:** read the sector. ~0.01 ms for a single sector.


Total: ~5–15 ms per random read, typical (older or laptop 2.5″ drives reach 20 ms). The *seek* and *rotational* costs dominate; the actual transfer is negligible.


### Pattern: Sequential vs. random


A single random read costs ~10 ms. But reading the *next* sector on the same track costs only the transfer time (~0.01 ms) — no seek, no rotational delay.


- **Sequential reads:** ~100 MB/s throughput.
- **Random reads:** ~100 IOPS (each a new seek + rotational delay).


That is a **1000× difference**. HDD-aware file systems (FFS, ext2, NTFS) were explicitly designed to lay out data sequentially, minimizing seeks. When the workload is inherently random (databases, web servers with large working sets), HDDs impose a hard ceiling on throughput.


### Common Misconception


*"Disks are just slow memory."*


Disks are slow *and* nonuniform. A sequential pattern on disk can outperform a random pattern on DRAM on bandwidth. Ignoring access-pattern matters is the single biggest mistake in designing storage systems. File systems, databases, and log-structured architectures all exist to exploit this asymmetry.


### Definition: HDD performance characteristics


**Definition:** An *HDD* (hard disk drive) is a storage device with a rotating magnetic platter and a moving read/write head. Its performance is characterized by *seek time* (head repositioning), *rotational latency* (waiting for the target sector), and *transfer rate* (data read/written while the sector is under the head). Sequential access is dramatically faster than random access.


## 22.5 The Solid-State Drive


HDDs are mechanical. SSDs use non-volatile flash memory — no moving parts, vastly lower latency.


### Example: Anatomy of an SSD


- **Flash cells.** Transistor-based storage cells holding bits via trapped charge.
- **Pages.** Read/write granularity, typically 4-16 KB.
- **Blocks.** Erase granularity, typically 128-512 pages (512 KB - 8 MB).
- **Controller.** Flash translation layer (FTL) maps logical addresses to physical flash locations; does wear leveling, garbage collection, error correction.


Performance (typical 2024-era consumer drives; datacenter NVMe is faster still):


- **Random read:** ~100 µs on SATA SSDs; ~25–50 µs on consumer NVMe; under 10 µs on high-end datacenter NVMe. Hundreds to thousands of times faster than HDD.
- **Random write:** similar latency to random read in the common case, but see *write amplification* below.
- **Sequential throughput:** 500 MB/s for SATA SSDs; 3–7 GB/s for PCIe Gen4 NVMe; 12+ GB/s for Gen5 NVMe.
- **Tail latency.** Under heavy write load and background garbage collection, SSDs can exhibit tail latencies of 500 µs to several ms — dramatically higher than the "typical" figures. Systems that care about p99 latency (databases, real-time serving) budget for this, not the median.


SSDs are "flat" in a way HDDs aren't: random and sequential access have similar per-operation cost, so workload access patterns matter less. But they have unique quirks:


### Write amplification


A flash *block* can only be erased as a whole. To modify a single page:


1. Read the entire block into memory.
2. Erase the block.
3. Modify the target page in memory.
4. Write the whole block back.


In practice the FTL avoids this by writing modified pages to a *new* block and garbage-collecting later, but the effective write cost is still higher than the logical write size. Write amplification is not a single mechanism but the **composition** of several:


- **Garbage collection (GC) overhead** — when the FTL reclaims a partially-used erase block, it copies the still-valid pages to a new block before erasing. The factor depends on how full the drive is: a drive at 50% utilization yields ~2× GC amplification, 80% utilization ~5×, 95% utilization closer to 20× (because each erasure recovers fewer free pages).
- **Wear-leveling copies** — periodically the FTL relocates cold, long-lived data onto high-wear cells so writes spread evenly; typically a small additional factor of ~1.1–1.5×.
- **Log-structured bookkeeping** — the FTL maintains metadata (logical→physical maps, erase counts) that must itself be written; typically ~1.05–1.2×.


These factors compose multiplicatively. On a drive at 50% utilization with mixed workloads you see total amplification around 2–3×; at 80% utilization, 5–8×; on nearly-full drives under heavy small-random-write load, 10–20× is reported in the field. A 4 KB user write typically produces 8–24 KB of actual flash writes, with "10×" widely cited as a worst-case planning figure. Sequential writes, or writes aligned to erase-block boundaries, incur far less amplification because GC has few still-valid pages to copy — which is why log-structured and copy-on-write file systems play well with SSDs (Chapter 25).


### Wear leveling


Each flash cell can be written a limited number of times (thousands to tens of thousands for consumer SSDs). If the FTL wrote the same physical cell repeatedly, that cell would fail quickly. Wear leveling spreads writes across the whole flash, so all cells age uniformly. A well-designed SSD can survive many years of typical use.


### Pattern


SSDs have opened the door to workloads impossible on HDDs (random-access databases, frequent small writes, fast startup). But the OS still benefits from treating storage as slow relative to DRAM, and from minimizing write volume. The old wisdom "lay out data sequentially" is less critical but still helps; the new wisdom "amortize writes" is more critical because of amplification and wear.


### Common Misconception


*"SSDs are just faster HDDs."*


SSDs are faster and have fundamentally different failure modes. HDDs fail mechanically; SSDs fail electrically (cells wear out, controllers have firmware bugs that can corrupt data). Backup discipline matters either way, but the specifics differ. Software tuned for HDDs (e.g., ext2 with heavy journaling) may not be optimal for SSDs (which prefer fewer writes, larger transfers).


## 22.6 Common I/O Abstractions in the OS


### Block devices


A **block device** is a storage device exposed to the OS as an array of fixed-size blocks. The OS reads and writes via LBA (logical block address). File systems are built on top of block devices.


### Character devices


A **character device** handles streams of bytes rather than fixed blocks. Terminals, serial ports, keyboards, mice are character devices. Access is usually byte-at-a-time, with no seeking.


### Network devices


Network cards expose their own interfaces — packet send/receive, not block I/O. The OS exposes them through higher-level abstractions (sockets, Chapter 26).


### Block cache


The OS maintains a **block cache** (also called the *page cache* on Linux) that holds recently-accessed disk blocks in DRAM. Subsequent reads of the same block hit the cache instead of the disk. Writes may be deferred and batched to the disk asynchronously.


The block cache is transparent: programs that call `read()` on a file see fast or slow reads depending on whether the block is cached, but the interface doesn't change. Linux's page cache unifies this with the filesystem's directory/file view, so mmap-ed files and regular read/write share the same underlying buffers.


### Pattern


The OS builds a hierarchy of caches: CPU L1/L2/L3, DRAM, SSD (when used as cache for slower tier), HDD, tape. Each layer amortizes the next layer's latency. Every modern system is some combination of these caches, and much of the OS's performance work is about keeping the working set in the fastest tier.


## 22.7 Scheduling I/O


When many I/O requests are pending, the OS must decide which to issue first.


### HDD-specific scheduling


For HDDs, rearranging the order of pending requests can minimize seek time. The **elevator algorithm (SCAN)** sweeps the arm from one edge of the disk to the other, serving all requests in that direction, then reverses. **SSTF (shortest seek time first)** picks the closest request. Linux historically had several I/O schedulers (CFQ, Deadline, Anticipatory) tuned for HDDs.


### SSD-specific scheduling


SSDs don't benefit from seek-minimizing scheduling (seeks are free). They benefit from batching writes (reduce write amplification) and from not blocking reads behind writes (reads are much more latency-sensitive). Linux's `mq-deadline` and `kyber` schedulers are SSD-aware.


### Pattern


I/O scheduling is device-specific. The right algorithm depends on the physics. Modern kernels expose a framework (blk-mq) that lets each driver pick its own scheduler.


## 22.8 Chapter Summary


- Persistent storage is hierarchically slower than DRAM. HDDs are ~10 ms per random read; SSDs ~100 µs; DRAM ~100 ns.
- The OS communicates with devices via **MMIO**, **DMA**, and **interrupts**.
- A **driver** bridges a specific device to the generic OS interface.
- **HDDs** have seek and rotational costs; sequential access is ~1000× faster than random.
- **SSDs** have uniform access cost but suffer write amplification and wear; controllers manage these via flash translation layers.
- The OS maintains a **block cache / page cache** that caches disk blocks in DRAM.
- **I/O scheduling** is device-specific: HDDs benefit from seek minimization; SSDs from write batching.


Chapter 23 introduces the file system — the OS's abstraction for persistent storage. Files and directories give programmers a clean way to think about persistence. Threading Plan A returns briefly when we discuss shared file opens and how file descriptor tables interact with processes.


## 22.9 Exercises


### Concept Check


**Q1.** What are the three main mechanisms the CPU uses to communicate with I/O devices?


**Answer:** (1) *Memory-mapped I/O (MMIO):* the device's control registers appear at specific memory addresses; CPU reads/writes them like memory but accesses go to the device. (2) *Direct memory access (DMA):* the device transfers data directly between its own buffers and host DRAM without CPU involvement, after the CPU sets up the transfer. (3) *Interrupts:* the device signals the CPU when an operation completes, causing the CPU to trap into a handler.


**Q2.** Why is sequential access on an HDD so much faster than random access?


**Answer:** A random access on an HDD requires a *seek* (moving the arm, up to 15 ms) and a *rotational wait* (up to one revolution, 8 ms at 7200 rpm). A sequential access to the next sector incurs neither — the arm is already on the right track, and the next sector is about to pass under the head. The actual data-transfer time is microseconds. So random I/O is dominated by mechanical delays (~10 ms), while sequential I/O is limited only by transfer speed (~0.01 ms per sector). The ratio is ~1000×.


**Q3.** What is write amplification, and why is it a concern for SSDs?


**Answer:** *Write amplification* is the phenomenon where writing L bytes of user data causes more than L bytes of physical flash writes — because SSDs can erase only whole blocks (hundreds of pages), modifying one page typically requires copying a whole block's worth of data. The FTL's garbage collection also causes additional internal writes. Write amplification is a concern because each flash cell can endure only a limited number of writes before failing; higher amplification shortens the drive's life and also reduces throughput (more physical work per logical write).


**Q4.** What does a device driver do?


**Answer:** A driver is OS code that implements a generic OS interface (read block, write block, poll status) for a specific class of devices. It knows the device's command protocol, register layout, and interrupt conventions. It exposes a uniform abstraction upward so the rest of the OS doesn't depend on the specific device manufacturer. Drivers are how the OS supports thousands of different devices without rewriting the kernel for each.


### Application Problems


**Q5.** An HDD has an average seek time of 10 ms, rotates at 7200 rpm, and transfers at 100 MB/s. Estimate the time to read 1000 random 4 KB blocks.


**Answer:**


- Seek per access: 10 ms.
- Rotational latency: half a revolution = 0.5 × (60 / 7200) = 4.17 ms.
- Transfer time per block: 4 KB / 100 MB/s = 0.04 ms.


Per access: ~14.2 ms. For 1000 accesses: 14.2 seconds.


Interestingly, the same 4 MB (1000 × 4 KB) read *sequentially* would take 4 MB / 100 MB/s = 40 ms — 350× faster.


**Q6.** An SSD has 4 KB page size, 512 KB erase block size, and 1000-write endurance per cell. An application writes 4 KB of data to a fresh page, then modifies that 4 KB 999 times in place (assume no wear leveling, which is unrealistic but illustrative). How many actual flash writes occur, and why?


**Answer:** Without wear leveling or copy-on-write optimization: each modification requires (1) reading the 512 KB block, (2) erasing the block (counting as one write cycle for every cell in the block), (3) writing 512 KB back. That's 128 pages × 999 modifications = 128,000 page writes to represent 999 × 4 KB = 4 MB of logical writes. Write amplification: 128×. Without any wear leveling, all 128 pages of the block hit their endurance after only 1 modification each; the rest of the writes land on worn-out cells and cause errors.


With a proper FTL + wear leveling, each modification is redirected to a *different* fresh page; the original is marked invalid and eventually garbage-collected. Writes are amplified (due to GC) but spread over all the drive's cells. A drive with 1 TB of flash cells at 1000 endurance each can absorb ~1 PB of physical writes before wearing out — enough for many years of typical use.


**Q7.** An application reads 1 GB of data from an SSD (NVMe, 3 GB/s sustained read). How long does the read take at the raw device level? Why might the user observe a significantly longer time?


**Answer:** Raw device time: 1 GB / 3 GB/s = 333 ms. User-observed time may be longer because:


- *Context switches and OS overhead:* each read syscall has overhead; small reads incur more overhead than large ones.
- *Buffer copying:* the OS copies data from the disk into a page cache, then into the user buffer. Two memory copies add DRAM bandwidth time.
- *Interrupt overhead:* each I/O completion raises an interrupt, costing ~1 µs. If reads are split into many small transfers, thousands of interrupts add latency.
- *Block cache misses:* first-time reads populate the cache; subsequent reads of the same data are much faster. The first pass pays full I/O cost.


Typical user-observed throughput for 1 GB sequential reads: 1-2 GB/s, depending on read size. Using `O_DIRECT` (bypass cache) and large transfers (1 MB) approaches the raw device limit.


**Q8.** The Linux kernel has many I/O schedulers (none, mq-deadline, kyber, bfq). Why provide multiple? How would you choose for (a) a desktop, (b) a database server, (c) a cold-storage archive?


**Answer:** Different workloads have different priorities:


- *(a) Desktop:* bfq (budget fair queueing) prioritizes interactive apps over background work, keeps UI responsive. Fine-grained fairness matters; throughput not critical.
- *(b) Database server:* mq-deadline or kyber. Databases issue many concurrent I/Os; low tail latency for reads matters. Deadlines ensure no request starves. Heavy writes get batched.
- *(c) Cold-storage archive (HDDs):* mq-deadline or simple none. Sequential throughput matters more than latency. A dumb scheduler often suffices because the workload is already large sequential operations.


The existence of multiple schedulers is a recognition that no single policy is optimal for all workloads — the same lesson we saw for page replacement and synchronization primitives.


### Think Deeper


**Q9.** Storage costs have dropped exponentially for decades: 1 GB of HDD storage cost 1000 USD in 1990, 0.01 USD in 2025. Speed has *not* dropped nearly as fast. What are the architectural consequences of this asymmetry?


**Answer:** Storage capacity grows much faster than storage bandwidth. The ratio of disk size to disk throughput — the *full-scan time* — has grown from minutes to hours. A 1 TB HDD in 2025 takes ~3 hours to read sequentially; a 20 TB HDD takes 2 days. This has multiple consequences:


- **Full-index or full-table scans become unviable.** Databases depend on indexes, not scans, and on caching working sets in RAM or SSD.
- **Backup strategies change.** Full backups become impractical at large scales; incremental and differential backups dominate.
- **Storage hierarchies deepen.** Cold data lives on slow/cheap tiers; hot data lives on fast/expensive tiers. Policies for moving data between tiers become a central concern.
- **Checksums and error correction matter more.** More bytes = more opportunities for errors. ZFS, Btrfs, and modern databases add strong integrity checks that older systems lacked.
- **Data locality trumps compute scaling.** Moving a byte off-storage is now more expensive than the computation done on it. "Send computation to data" architectures (Hadoop, Spark) arose from this asymmetry.


The deeper lesson: *capacity growth without bandwidth growth inverts assumptions about system design.* What was cheap (full scans) is now expensive; what was expensive (random access with SSDs) is now cheap. OS and application design must adapt to the storage reality of the decade.


**Q10.** SSDs made random I/O 100× faster than HDDs. What might a hypothetical new storage technology that made random I/O 100× faster than *DRAM* change about OS design?


**Answer:** If persistent storage were faster than DRAM, several assumptions would invert:


1. **The distinction between memory and storage blurs.** The OS would no longer need a separate paging system and file system. A single namespace could contain all persistent state. Persistent memory products (Intel Optane, though discontinued) were a step in this direction.


2. **Process state could be inherently durable.** Today, a process's memory is lost on crash. With durable fast memory, memory *is* storage; a crash would leave work intact (modulo consistency concerns, which become the dominant issue).


3. **Transactional semantics become central.** If memory is durable, every write must be considered from a consistency standpoint. Database-style transactions and logs become the fundamental primitive for all software, not just databases.


4. **Garbage collection changes.** Long-lived objects in durable memory can outlive processes; how do you reclaim them? Reference counting with durable increment/decrement? Epoch-based GC at the OS level?


5. **Security changes.** Data that previously "went away" when a process exited now persists. Privacy and forensic-recovery concerns intensify. Secure erasure becomes a real challenge.


6. **Applications simplify.** Today, apps carefully marshal state between in-memory and on-disk representations. If they're unified, the marshalling goes away — but new coordination problems (which process "owns" which region? who's responsible for recovery?) replace it.


Storage Class Memory (persistent memory) research from 2010-2023 explored many of these. The market hasn't validated it yet, but the design conversation is live. If a successful technology emerges, the next decade of OS design will look very different — just as virtual memory and page tables remade the design conversation of the 1970s. Technology shifts underneath the OS; the OS adapts or is replaced by one that does.

© Socratopia — socratopia.app← PreviousChapter 21. Deadlock and Concurrency BugsNext →Chapter 23. The File System Interface•*From HDD seek times to SSD wear leveling, the chapter reveals a recurring OS theme: most of the complexity exists to mask hardware limitations from the programs above. Next chapter climbs one level higher — given a block device, how does the OS turn numbered blocks into the files and directories that programs actually use?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 23. The File System Interface


When the hardware-level story of Chapter 22 ended, we had raw blocks on a disk. A block is a 4 KB region of persistent bytes, indexed by an integer address. That is a cold abstraction. No programmer wants to think in block numbers. No programmer wants to remember that their essay lives at blocks 18,294 through 18,301 and the images are in blocks 94,112 through 94,288. What programmers want is a *name* for the essay and a *name* for the images, and they want the operating system to keep track of which blocks back each name.


That is what a file system provides. A file system is the abstraction that turns a flat array of blocks into a tree of named files that programs can open, read, write, and share.


This chapter introduces the interface that file systems expose. We defer the question of *how* the bytes are actually laid out on disk to Chapter 24. Here we are interested only in the contract: what does a file *look like* to a program, what operations are available, and what happens when two processes open the same file at once?


That last question is why this chapter is a deliberate callback to the threading story of Chapters 2 through 8. Processes are isolated in memory — we built page tables to guarantee that. But processes are *not* isolated in the file system. A parent and a child who share a file descriptor share more than a number; they share a seek pointer, a set of flags, and a live reference to an open file. The file system is where independent processes coordinate on shared persistent state, and the mechanism for that coordination is built on top of fork and exec, the very primitives that introduced process isolation in the first place.


---


## 23.1 What Breaks Without a File System?


Before we introduce the abstraction, let's look at the world without it. Suppose your disk driver exposes only two calls: `read_block(n, buffer)` and `write_block(n, buffer)`. You want to write a text editor.


The first problem is *naming*. Where does the user's document live? You could ask the user: "please remember that your novel is at blocks 40,000 through 40,250." Nobody will tolerate that. You could maintain a mapping yourself, writing it to block 0: "block 0 contains a table that says document X is at block 40,000." But now every application that wants to access files must agree on the format of block 0. If two applications disagree, one will overwrite the other's table and destroy everyone's data.


The second problem is *sharing*. Suppose the editor is running and you want to print the same document. Both programs need to read the blocks. If the editor is in the middle of rewriting blocks 40,000–40,250 and the printer reads them concurrently, the printer sees garbage — half old document, half new. There is no protocol for "I am currently writing this file, do not read it."


The third problem is *growth*. Documents grow. If the novel was 250 blocks and you add a chapter, it becomes 260 blocks. The blocks 40,250 through 40,260 might already belong to your spreadsheet. Now you need a free-block allocator, a policy for where to put the new chapter, and a way to update your mapping. Every application needs to reimplement this, and they will disagree.


The fourth problem is *lifetime*. When the user deletes a document, the blocks should be returned to the free pool. When a process crashes mid-write, the half-written blocks should not become zombies. There is no coordinator for this.


A file system solves all four problems by being the single coordinator that the kernel interposes between programs and the raw disk.


---


**Example: opening a file.**


Here is what a C program does to read the first 100 bytes of a file:


```
int fd = open("/home/alice/novel.txt", O_RDONLY);
char buf[100];
read(fd, buf, 100);
close(fd);
```


Four calls. No block numbers. No free-block bookkeeping. No conflict with other readers. The file system handles all of it. The programmer names the file by a *path* — a human-readable string — and the OS returns a small integer, the *file descriptor*, which stands in for the open file throughout the program's lifetime.


---


**Pattern.** The file system turns three primitive questions — *where is this data?*, *who else is using it?*, and *how does it grow?* — into a single abstract object called a file, and hides the block-level answers behind a narrow interface.


**Definition:** A **file** is a named, variable-length sequence of bytes that persists independently of any process. The file system is the kernel subsystem that maps human-readable names to files and coordinates access to them.


---


## 23.2 Files Are Identified by Inodes, Not Names


The first surprise when you look at how Unix file systems work is that names and files are *not* the same thing.


Consider:


```
link("/home/alice/novel.txt", "/home/alice/backup.txt");
```


This call does not copy the file. It creates a second name that points to the same underlying file. If Alice edits `novel.txt`, the edit is visible through `backup.txt` too. They are the same file with two names.


How is this possible? Because internally, the file system identifies files by a number called the **inode number**, not by name. A directory is simply a table that maps names to inode numbers. `novel.txt` and `backup.txt` both map to, say, inode 1,294,771. The inode is the object that owns the data blocks. Names are just pointers to inodes.


This separation matters for three reasons.


*Reason 1: renaming is cheap.* Renaming a 1 GB file from `draft1.pdf` to `final.pdf` does not touch the file's data. It only updates one entry in one directory.


*Reason 2: a file can live in multiple places at once.* A program in `/usr/bin/python` and a symlink at `/usr/local/bin/python` can both refer to the same executable. They are the same file, not two copies.


*Reason 3: deleting a file is really "unlinking a name."* When you run `rm novel.txt`, you are not destroying the file; you are removing one name that pointed to an inode. If no names remain *and* no processes have the file open, then the file system reclaims the data blocks. This is why, on Unix, you can delete a file that a running program still holds open — the name disappears but the data survives until the last descriptor is closed.


**Definition:** An **inode** is a fixed-size record, identified by a unique number, that stores a file's metadata (size, owner, permissions, timestamps) and the locations of its data blocks. Names in directories refer to inode numbers; a file with no remaining names *and* no open descriptors is deleted.


---


### Common Misconception


*"`rm` deletes the file."* Not quite. `rm` calls `unlink()`, which removes one name. If other names point to the same inode (via hard links), the file remains. And even if the last name is gone, if a running process still has the file open, the kernel keeps the data alive until that process closes its descriptor. This is why, on Linux, you can update a running binary without crashing the running copy: the old inode lingers, nameless but alive, until the process exits.


---


## 23.3 The File API: Open, Read, Write, Close, Seek


Unix gives programs five core operations on files. We will look at each in turn.


**`open(path, flags)`** takes a path (a string like `/home/alice/novel.txt`) and a set of flags (read-only, read-write, create, truncate, append) and returns a small integer called a **file descriptor**. The descriptor is what the program uses to refer to this open file from now on. Paths are resolved once, at open time; after that, the descriptor points at the inode, and renaming the file on disk does not affect the open descriptor.


**`read(fd, buf, n)`** reads up to `n` bytes from the current position of the open file into the caller's buffer. The call returns the actual number of bytes read. Reads past end-of-file return 0.


**`write(fd, buf, n)`** writes `n` bytes from the caller's buffer into the file at the current position. If the position is past the end, the file grows. If the file doesn't have enough allocated blocks, the file system allocates more.


**`lseek(fd, offset, whence)`** moves the current position. `whence` can be `SEEK_SET` (absolute), `SEEK_CUR` (relative to current), or `SEEK_END` (relative to end). Seeking past the end is legal and creates a *sparse file* — a hole that reads as zero but occupies no blocks.


**`close(fd)`** releases the descriptor. The OS flushes any pending writes (for buffered I/O) and decrements the reference count on the open file description. If this was the last reference, the kernel releases its in-memory state.


---


**Example: copying a file with the five-call API.**


```
int in  = open("input.txt",  O_RDONLY);
int out = open("output.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
char buf[4096];
ssize_t n;
while ((n = read(in, buf, sizeof buf)) > 0) {
    write(out, buf, n);
}
close(in);
close(out);
```


Five distinct calls do everything. No block numbers, no allocator, no naming conflict. The programmer thinks only about bytes and files.


---


### Why the descriptor is a small integer


You may wonder: why is `fd` a small integer and not, say, a pointer to some kernel structure? The answer is isolation. If `fd` were a pointer, a buggy program could write to it and dereference anything in the kernel. By making it an opaque integer that indexes into a per-process table, the kernel controls what it resolves to, and the user program can never construct a valid descriptor out of thin air. This is the same pattern as process IDs and the handles we saw in Chapter 3.


---


## 23.4 Directories and the Namespace


A directory is a file whose contents are a list of `(name, inode number)` pairs. You cannot read a directory with `read()` — the kernel forbids it, because a program that reads the raw bytes would bind itself to the on-disk format. Instead, you use `opendir()` and `readdir()`, which return the entries one at a time in a format-independent way.


Directories can contain other directories. This gives rise to the **directory tree**, rooted at `/`. A **path** like `/home/alice/novel.txt` is a recipe for walking the tree: start at root, look up `home`, look up `alice` in the resulting directory, look up `novel.txt` in that one. Each lookup is an inode fetch plus a scan of that inode's directory contents.


Two special entries exist in every directory: `.` refers to the directory itself, and `..` refers to its parent. This means `/home/alice/..` is equivalent to `/home`. The root directory's `..` refers to itself, a subtle but important base case.


---


### Hard links vs soft links


We already met hard links: multiple names pointing to the same inode. Hard links have two restrictions: they must live on the same file system (inode numbers are only unique within one file system), and they cannot point to directories (allowing that would let you create cycles that break tree-walking tools).


A **symbolic link** (or **soft link**) removes both restrictions by being a different kind of object entirely. A symlink is a tiny file whose contents are a path. When the OS resolves a path and hits a symlink, it substitutes the symlink's contents and keeps walking. If the target moves or disappears, the symlink becomes **dangling** — it still exists, but resolving through it fails.


---


**Pattern.** A directory is a file, and a file system is a tree of files named through directories. This recursive structure lets the OS manage an arbitrarily deep namespace with the same code that manages individual files.


**Definition:** A **hard link** is a directory entry that maps a name to an existing inode; removing a hard link decrements the inode's link count but does not delete the file unless the count reaches zero. A **symbolic link** is a file whose contents are a path string; resolving a path through a symlink substitutes that string and continues.


---


## 23.5 File Descriptors, the Open File Table, and the Inode


Now we arrive at the subtle part, the part that connects back to Chapter 2.


When a program calls `open()`, *three* layers of state are created, not one. This is where many students form mental models that are close, but not quite right, and where bugs involving shared files originate.


**Layer 1: the per-process file descriptor table.** Each process has its own small table, indexed by the integer descriptor. Entry `i` of process P's table holds a pointer (really, a reference) into the next layer. By convention, entries 0, 1, and 2 are standard input, standard output, and standard error. The table is *not* shared across processes by default.


**Layer 2: the system-wide open file table.** Each entry here represents an *open file instance* — a specific `open()` call's state. It contains the current seek position, the open flags (read-only? append? non-blocking?), and a reference to the next layer. Two different processes that each `open()` the same file independently get *two* entries in this table: their seek positions are independent.


**Layer 3: the in-core inode (the v-node).** This is the in-memory image of the on-disk inode. It is shared by all open file table entries that point to the same file.


The three layers look like this:


```
Process A                   System                 Kernel
fd table                    open file table        inode cache
[0] ---> stdin
[1] ---> stdout
[2] ---> stderr
[3] ---> Open(novel, pos=42) --+
                                +----> inode 1294771 (novel.txt)
[4] ---> Open(novel, pos=0)  --+
```


Process A has opened novel.txt *twice*. The two descriptors, 3 and 4, point to different open file table entries, which have different seek positions. Both entries point to the same inode. A read through fd 3 advances position 42; a read through fd 4 advances position 0. The file's bytes are shared, but each open has its own cursor.


Now contrast that with:


```
Process A (parent)          System                 Kernel
fd table                    open file table        inode cache
[3] ---> Open(novel, pos=42) --+
                                +----> inode 1294771
                                ^
Process B (child after fork)   |
fd table                        |
[3] --------------------------- +
```


Process B was forked from A, and fork copies the fd table but does *not* duplicate the open file entries. Both processes' fd 3 points to the *same* open file entry. They share a seek position. If A reads 100 bytes, the position in the shared open-file entry advances by 100, and B's next read picks up where A left off.


This is not a bug. It is the mechanism that makes shell pipelines work. When you type `ls | grep txt`, the shell forks a child for `ls` and a child for `grep`, arranges that their standard descriptors point at the two ends of a pipe, and both sides happily read and write through the same open file entries, advancing a shared position in lockstep.


---


### Common Misconception


*"Two processes opening the same file will interfere with each other's cursor."* No — independent `open()` calls produce independent open file entries, each with its own seek position. They interfere only at the inode level (both see the same bytes). Shared seek positions arise only from *inheriting* a descriptor through `fork()`, or from explicit `dup()` on a descriptor within a single process.


---


## 23.6 Dup, Fork, Exec: How Descriptors Flow Between Programs


We said in Chapter 2 that `fork()` creates a child that is nearly an exact copy of the parent, and `exec()` replaces the child's program with a new one. The file system interface depends on specific behavior of these calls.


**`fork()`** copies the parent's fd table into the child. Entries point at the same system-wide open file entries, not duplicates. This means parent and child share seek positions for inherited descriptors. The reference count on each shared open file entry is incremented.


**`exec()`** by default *preserves* the fd table. The new program starts running with whatever descriptors the old program had open. This is how `ls` ends up writing to a pipe: the shell opened the pipe, arranged fd 1 to point at the pipe's write end, then exec'd `ls`. The new program doesn't know about the pipe, but fd 1 is already wired up, and when `ls` calls `write(1, ...)`, the bytes flow into the pipe.


The exception is descriptors marked with the **close-on-exec** flag (set via `fcntl`). Those are automatically closed by the kernel during `exec`. A file descriptor that a program opened for its own bookkeeping, but that should not leak into a program it launches, should be marked close-on-exec. Forgetting this is a classic security bug.


**`dup(fd)`** and **`dup2(fd, newfd)`** add another entry in the fd table that points at the same open file entry. Both descriptors share a seek position. This is how you redirect standard output to a file:


```
int f = open("output.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
dup2(f, 1);   // fd 1 now points at the same open file entry as f
close(f);     // we don't need the original f anymore; fd 1 still works
// ... exec the program; its writes to stdout land in output.txt
```


`dup2` is not creating a copy of the file. It is creating a new *name* (the descriptor number) for an existing open. When the program later writes to fd 1, it advances the same position that `f` would have advanced.


---


**Pattern.** The three layers — per-process descriptor, shared open file entry, shared inode — support exactly three useful sharing modes: (1) two independent opens of the same file, which share only the inode; (2) `fork()`, which shares both the descriptor's open file entry and its seek pointer across processes; (3) `dup()`, which creates aliases within one process. Every Unix trick involving file descriptors is built from these.


---


## 23.7 Permissions and the Check at Open Time


Every file has an owner (a user ID), a group (a group ID), and a set of permission bits — read, write, execute — for three classes: owner, group, and everyone else. When a program calls `open(path, O_RDONLY)`, the kernel checks the caller's user ID and group ID against the file's permissions and refuses if they don't grant read access.


The check happens *at open time*, not at each read. Once a descriptor is obtained, subsequent reads and writes do not re-check. This has two consequences.


First, if the file's permissions are changed *after* a program has opened it, the program keeps its access. An `open()` that was legal at 9:00 continues to work at 10:00 even if someone revoked the permission at 9:30. The OS trusts the descriptor.


Second, and more importantly, this supports privilege-dropping patterns: a program that needs to read a privileged file can open it while running as root, drop its privileges (switch to a non-root user ID), and continue reading. The descriptor remains valid. This is how programs like `passwd` work.


---


### Concept: Setuid, Setgid, and the Sticky Bit


Three special permission bits modify the default check. **Setuid** causes the program, when executed, to run as the file's owner, not the caller. **Setgid** does the same for groups. The **sticky bit**, when set on a directory, restricts deletion so that only a file's owner can unlink it — this is what keeps one user from clearing out `/tmp`.


These bits are powerful and dangerous. A setuid binary owned by root is effectively a kernel extension; a single bug in it is a local root exploit. Modern systems use capabilities to give programs fine-grained privileges rather than the all-or-nothing of setuid root, but setuid remains widespread.


---


## 23.8 Pipes, FIFOs, and Special Files


Not every file descriptor refers to a named file on disk. Unix has a tradition: "everything is a file." The file descriptor interface is reused for many things.


**Pipes** are unnamed, kernel-internal byte queues. `pipe()` returns two descriptors, a read end and a write end. Bytes written to one come out of the other, in order. Pipes are created by one process and passed to children via `fork()`; they die when all descriptors are closed.


**FIFOs**, also called named pipes, are pipes that have a name in the file system. `mkfifo("/tmp/myfifo", 0644)` creates one. Any process can `open()` it for reading or writing, and bytes flow. A FIFO has no data blocks on disk; it is a rendezvous point.


**Device files**, typically under `/dev`, are not files at all — they are handles for the kernel's device drivers. `/dev/sda` refers to the first disk; `/dev/null` discards writes; `/dev/urandom` produces random bytes. The filesystem-like interface lets command-line tools manipulate devices without special APIs.


**Sockets** look like file descriptors too, though their full API (connect, bind, accept) is larger than the five-call interface.


The point: by giving all of these things file descriptors, the kernel lets programs be written once and work with many kinds of streams. A program that reads from fd 0 does not care whether fd 0 is a terminal, a file, a pipe, or a network socket.


---


**Pattern.** The file descriptor interface is a polymorphic handle. By making many different kernel objects presentable through the same five-call API, the kernel enables programs to compose — piping, redirecting, filtering — without knowing the type of what they are reading from or writing to.


---


## 23.9 Buffering and the Real Cost of write()


A call to `write(fd, buf, n)` does not always mean "the bytes are on disk when this call returns." In fact, it almost never means that.


The kernel maintains a **page cache** (sometimes called the buffer cache) — an in-memory copy of recently-used file blocks, living in RAM. When you write, the kernel copies your bytes into the cache and marks those pages dirty. The write returns immediately. The dirty pages are flushed to disk later, by a background daemon, according to a policy (typically 5–30 seconds, depending on the system).


This is a massive performance win. A typical program writes in small chunks (4 bytes, 80 bytes), and the disk can only efficiently accept full blocks (4 KB). The cache accumulates small writes into full blocks before they hit the disk. It also lets reads hit memory for recently-touched data instead of going to disk. In steady state, most reads and writes never touch the disk at all.


The cost is that **the bytes are not durable until the flush happens.** If the power fails between the write call and the flush, your bytes are gone — the program was told the write succeeded, but the disk never actually got the data. Programs that need durability must call `fsync(fd)`, which blocks until all dirty pages belonging to that file have been flushed to the physical disk (and the disk itself has acknowledged them, assuming write caches are honest).


`fsync` is expensive. A database that calls `fsync` on every transaction is limited by the disk's sync rate, which on a traditional HDD is about 100 operations per second. This is why databases batch: group many logical writes into one `fsync` call.


---


**Definition:** The **page cache** is an in-memory cache of file data that absorbs reads and writes without always touching the disk. **fsync** forces pending writes for a file through the cache and onto stable storage.


---


### Common Misconception


*"A successful `write()` means the data is on disk."* It does not. It means the data is in the kernel's cache and will be written to disk eventually. For durability you must call `fsync` (or `fdatasync`, or open with `O_SYNC`). Forgetting this is one of the most common bugs in programs that claim to be crash-safe.


---


## 23.10 Summary


A file system replaces raw blocks with named, variable-length byte sequences called files, organized in a directory tree. Files are identified internally by inode numbers; names are entries in directories that point to inodes. The interface is the five core calls — open, read, write, lseek, close — supplemented by directory and link operations.


The subtle connection to threading, deferred since Chapter 8, lives in the three-layer structure of file access: the per-process descriptor table, the system-wide open file table, and the shared inode. Descriptors flow between processes through `fork()` and `dup()`, and this is how pipelines, redirections, and every shell trick involving `|`, `&#x3C;`, and `>` is implemented. Two processes that share a descriptor through fork share a seek position; two processes that each open the same file independently do not.


Finally, the file system's performance depends on the page cache: writes return long before bytes hit the disk. This is fast in the common case and dangerous when durability matters; programs that need survivability across crashes must call `fsync`.


Chapter 24 opens the black box. We will see how the file system actually represents files on disk: how an inode stores the locations of its data blocks, how the free space bitmap works, how directories are organized internally, and how a well-designed file system minimizes the expensive disk seeks that Chapter 22 warned us about.


---


## 23.11 Exercises


### Concept Check


**Q1.** A process calls `open("A.txt", O_RDONLY)` and receives fd 3. It then calls `fork()`. The child calls `read(3, buf, 100)`. The parent then calls `read(3, buf, 100)`. How many bytes does the parent read, and starting from which position?


**Answer:** The parent reads 100 bytes starting at byte 100. After `fork()`, parent and child's fd 3 entries point at the *same* open file entry, which has a shared seek position. The child's read advanced that shared position to 100. The parent's subsequent read starts where the child left off and advances the shared position to 200.


**Q2.** Explain why `rm` on a file that is currently open by a running program does not immediately free the disk blocks.


**Answer:** `rm` calls `unlink()`, which decrements the inode's link count (number of names pointing to it). If the count reaches zero *but* there are still open descriptors pointing at the inode, the file system keeps the inode and data blocks alive. The blocks are freed only when the last name is gone *and* the last descriptor is closed. This allows programs to use deleted files as private scratch space that cleans itself up on exit.


**Q3.** A program opens file F twice, getting fd 3 and fd 4. It reads 50 bytes through fd 3, then reads 50 bytes through fd 4. What bytes does the fd 4 read return?


**Answer:** Bytes 0–49. Two independent `open()` calls create two independent open file entries, each with its own seek position initialized to 0. The read through fd 3 advances fd 3's position to 50, but does not affect fd 4's position. The fd 4 read starts at 0.


**Q4.** Why is reading a directory with `read()` forbidden on modern systems, even though a directory is technically a file?


**Answer:** Directory layouts are file-system-specific. ext4 directories look different from XFS directories and different again from NTFS. If programs could `read()` directories and parse the bytes, they would bind themselves to one format, and changing the format would break every such program. The `opendir`/`readdir` interface returns entries in a format-independent structure, insulating programs from the on-disk representation and letting file systems evolve.


### Application Problems


**Q5.** Write pseudocode for a shell that implements the pipeline `ls | wc -l` using `pipe()`, `fork()`, `dup2()`, and `exec()`. Explain what each file descriptor looks like in each process at each step.


**Answer:**


```
int p[2];
pipe(p);          // p[0] = read end, p[1] = write end
if (fork() == 0) {       // child 1: ls
    dup2(p[1], 1);       // stdout now points to the write end
    close(p[0]); close(p[1]);   // close originals; fd 1 still works
    exec("ls");
}
if (fork() == 0) {       // child 2: wc
    dup2(p[0], 0);       // stdin now points to the read end
    close(p[0]); close(p[1]);
    exec("wc -l");
}
close(p[0]); close(p[1]); // parent closes both ends
wait(); wait();
```


The parent's `close(p[1])` is essential: if the parent left the write end open, `wc` would hang waiting for more input because the pipe would not receive EOF until *all* write ends are closed — including the unused one in the parent.


**Q6.** A program opens a file, then repeatedly calls `write(fd, buf, 100)` one million times. Halfway through, power fails. What might the file look like on disk when the machine reboots? What could the program have done to guarantee a different outcome?


**Answer:** The file might contain some prefix of the intended data — possibly nothing, possibly a few thousand bytes, possibly nearly everything. Each `write()` only updated the kernel's page cache; the page cache flushes asynchronously. The length of the flushed prefix depends on how often the flusher ran and how much was dirty. To guarantee specific bytes made it to disk, the program should call `fsync(fd)` after the writes it wants to be durable. `fsync` blocks until the OS confirms the data reached stable storage. An alternative is `open(..., O_SYNC)`, which makes every `write` block until durable — safer but much slower.


**Q7.** Explain the difference, at the level of the three-layer model, between the following two programs:


```
// Program 1:
int f = open("A", O_RDONLY);
int g = open("A", O_RDONLY);
```


```
// Program 2:
int f = open("A", O_RDONLY);
int g = dup(f);
```


**Answer:** In Program 1, two separate `open()` calls produce two entries in the per-process fd table (`f` and `g`) that point at *two different* open file table entries, each with its own seek position. Reads through `f` do not affect `g`'s position.


In Program 2, `dup(f)` creates a new fd table entry `g` that points at the *same* open file table entry as `f`. Both `f` and `g` share a seek position. Reads through `f` advance `g`'s position and vice versa. Both point to the same inode (obviously), but the crucial difference is at the middle layer: shared vs unshared open file entries.


**Q8.** A web server uses a sandboxed worker process to handle untrusted requests. The worker is forked from a parent that opens a log file and an audit database. Which of these descriptors should be marked close-on-exec, and why?


**Answer:** Both. If the worker is compromised, any descriptor it inherits is accessible to the attacker. The log file gives the attacker write access to log entries (they can hide their tracks); the audit database gives the attacker write access to audit records. Both should be marked close-on-exec so that when the worker calls `exec()` to load the handler binary, the descriptors are automatically closed. The parent can separately send a restricted log descriptor to the worker through a Unix socket after the exec, if the worker actually needs logging.


### Think Deeper


**Q9.** In Chapter 2 we introduced `fork()` as the mechanism that creates isolated processes. In this chapter we saw that `fork()` also *shares* state — specifically, seek positions inside the open file table. How is this consistent? Isn't it a hole in process isolation? Argue either (a) that it *is* a hole and should be considered a design flaw, or (b) that it is a carefully-designed feature and is essential to Unix's power. Give concrete examples to support your position.


**Answer:** This question rewards either answer well-defended. A good (b) argument: Unix's power comes precisely from this sharing. Pipelines, redirections, and the entire shell vocabulary depend on the child inheriting descriptors and writing into them. If `fork()` duplicated the open file table entries, then `ls | grep` would not work — the child's write to the pipe would go to a different open file entry and the parent wouldn't see it. Isolation is about memory and address spaces, not about every kernel object. The OS deliberately separates the two layers of file state — the per-process table (isolated) and the system-wide open file table (shareable) — so that sharing is opt-in (through inheritance) rather than forced or forbidden.


A good (a) argument: The sharing is easy to forget. A programmer who mentally models processes as isolated will be surprised when a child that reads from an inherited descriptor also advances the parent's cursor. Many bugs in multi-process daemons come from exactly this surprise. A cleaner design would duplicate open file entries on fork (like memory is duplicated) and require an explicit `dup_shared()` for the pipeline case.


Both positions are defensible. The best answer engages with the tension rather than resolving it one way.


**Q10.** The chapter argues that `fsync` is necessary for durability because `write()` returns before bytes reach the disk. But suppose we designed an alternative OS where every `write()` went synchronously to disk (equivalent to always opening with `O_SYNC`). What would be faster in this hypothetical OS? What would be dramatically slower? Would you still need `fsync`? And what does your answer reveal about *why* Unix's asynchronous-by-default design is the one that won?


**Answer:** Under synchronous-by-default, *small-write-heavy workloads* (editors saving 80-byte updates, database logs) would be dramatically slower — each 80-byte write would cost ~10 ms on an HDD, limiting such workloads to ~100 writes/second. *Large sequential writes* (copying a multi-GB file) would be similar in both designs, since the disk can accept big writes efficiently. *Read-heavy workloads* would be unchanged, since reads already benefit from the page cache in both designs.


You would not need `fsync`, since every write would already be durable on return. But you would immediately *want* something like the page cache back — programs would start buffering in user space (which they already do, in `fwrite` and friends). You'd end up reinventing the cache one level up, with less information and more complexity.


The insight: the OS's choice to buffer by default pushes performance up by orders of magnitude for the overwhelmingly common case, and exposes `fsync` as an escape hatch for the rare case where you need durability. The alternative forces everyone to pay for durability even when they don't need it, and ends up with worse results because user-space buffering is dumber than kernel-space buffering. Unix's design is a bet that durability is rarer than speed. For editors, compilers, and most applications, that bet is right. For databases, it's wrong, and `fsync` is how databases opt out.

© Socratopia — socratopia.app← PreviousChapter 22. I/O Devices and DisksNext →Chapter 24. File System Implementation•*The file API looks simple, but the semantics are subtle: write() returns before bytes hit disk, fork() shares seek positions across parent and child, and permission checks happen once at open time — not on every read. Next chapter opens the hood and shows how inodes, data blocks, and directories are actually laid out on disk.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 24. File System Implementation


Chapter 23 introduced the file system interface — files, inodes, directories, descriptors — but left the implementation as a black box. We now open the box. How are files actually laid out on a disk made of 4 KB blocks? How does the OS find an inode by number? How does it decide where to put a new file's data? How does it keep the free list accurate without losing it on a crash?


We will build up the answer in three stages. First, a minimally functional file system — call it **vsfs**, the "very simple file system." It will be correct and simple, and it will be painfully slow on real disks. Then we will examine the two problems that make it slow and see the classic fix, the **Fast File System (FFS)**, introduced by McKusick et al. in 1984, whose ideas still shape Linux's ext2, ext3, and ext4. Finally, we will look at what modern file systems add on top: extent-based allocation, delayed allocation, and larger block groups.


The persistence story in this chapter is still about the *steady state* — how a file system works when nothing crashes. Chapter 25 handles what happens when the power fails mid-operation, which is a qualitatively different problem that needs journaling or copy-on-write.


---


## 24.1 What Breaks Without a Layout?


Start with a blank 1 GB disk — 262,144 blocks of 4 KB each. You need to store files, directories, and some bookkeeping. Let's see what goes wrong with naive designs.


*Naive design 1: write files contiguously, starting from block 0.* The first file occupies blocks 0 through k-1. The second starts at block k. This works until the first file *grows*. If file 1 wants to add blocks, they must go after file 2's blocks, which means file 1 is no longer contiguous. Or file 2 must move, which means every reference to file 2 must be updated. Either the file system is contiguous and cannot grow files, or it is not contiguous and needs a different mechanism.


*Naive design 2: give each file a linked list of blocks.* Each block's last 4 bytes point to the next block. This avoids the growth problem. But reading a file requires *one disk seek per block*, because you cannot know block N+1 until you have read block N. A 400 KB file is 100 blocks; reading it takes 100 disk seeks — a full second on an HDD. Intolerable.


*Naive design 3: keep all the block pointers in one central table (FAT style).* A single table indexed by block number, where each entry gives the next block in that file's chain. This is how FAT file systems work. It is better than per-block pointers because we can walk the chain entirely in the table, but the table is huge and must be cached or traversed for every open, and fragmentation grows without bound.


The insight that underlies modern file systems is *per-file indexing*: each file gets its own small index structure (an inode) containing pointers to its data blocks. The inode is small and fits in a single disk block. You find a file's inode once, and then you have direct pointers to all its data blocks — no chains to traverse.


**Pattern.** When a large structure must be variable-length, don't store chains or central tables — store *per-object indices* that aggregate pointers compactly. File system inodes, memory page tables, and database record headers all use this pattern.


---


## 24.2 The On-Disk Layout of vsfs


Our very simple file system divides the disk into five regions:


```
[ Superblock | Inode Bitmap | Data Bitmap | Inode Table | Data Blocks ]
```


**Superblock** (block 0). One block containing metadata about the file system: how many inodes exist, how many data blocks exist, where each region starts, the file system's magic number and version. Read once at mount time.


**Inode bitmap.** One bit per inode, indicating whether it is free or allocated. If the file system has 80,000 inodes, this is 10,000 bytes — less than 3 blocks.


**Data bitmap.** One bit per data block. For a 1 GB file system with 4 KB blocks, there are 262,144 data blocks, so the bitmap is 32 KB — 8 blocks.


**Inode table.** An array of inodes. Each inode is typically 256 bytes, so 16 inodes fit per 4 KB block. If the file system has 80,000 inodes, the inode table is 20 MB — 5,000 blocks.


**Data region.** Everything else. Files' actual bytes live here.


Given this layout, the inode for inode number *k* lives at a fixed, computable offset: `inode_table_start + k × inode_size`. No search. The inode bitmap tells us which numbers are free. When we create a new file, we scan the bitmap for a 0 bit, flip it to 1, and we have an inode number.


---


## 24.3 Inside an Inode


An inode holds the metadata of a file and a set of pointers to its data blocks. Here is a representative layout (sizes vary by file system):


```
size: 8 bytes        total length in bytes
uid/gid: 8 bytes     owner and group
mode: 4 bytes        type (file/dir/symlink) and permissions
atime/mtime/ctime: 24 bytes  timestamps
nlink: 4 bytes       number of hard links
blocks: 8 bytes      number of allocated blocks
direct[12]: 48 bytes 12 direct block pointers (4 bytes each)
indirect: 4 bytes    pointer to indirect block
double_indirect: 4   pointer to double-indirect block
triple_indirect: 4   pointer to triple-indirect block
```


The interesting part is the block pointers. An inode has room for 12 **direct pointers**, each naming one 4 KB data block. That covers files up to 48 KB. For larger files we need more pointers than fit in the inode.


Enter the **indirect block**. The indirect pointer names a disk block that is *itself* nothing but pointers — 4 KB / 4 bytes = 1,024 more pointers. Add 1,024 × 4 KB = 4 MB of addressable data. Now files up to 4.048 MB are supported.


For still-larger files, the **double indirect** pointer names a block of pointers, each of which names a block of pointers, each of which names a data block: 1,024 × 1,024 × 4 KB ≈ 4 GB.


The **triple indirect** gives 1,024³ × 4 KB ≈ 4 TB.


This "~4 TB" figure assumes the classic vsfs layout in which *every* pointer slot — at every level of the indirect tree — addresses exactly one 4 KB block. Real production file systems don't do this any more: **ext4** (the dominant Linux FS since ~2008) uses **extents** in the inode itself — a small tree of `(start_block, length)` ranges — instead of a fixed pyramid of direct/indirect/double/triple pointers. With extents, a 4 TB file of mostly sequential data is represented by a handful of extent entries rather than a billion individual pointers. Consequences worth keeping in mind when you read a modern file-system manual:


- The vsfs "maximum file size = sum-of-pointer-levels" arithmetic does not apply to ext4/XFS/NTFS/btrfs/ZFS. Their size limits come from extent-tree geometry plus on-disk integer widths (ext4 tops out at 16 TiB per file with default 4 KB blocks, much more with larger blocks).
- Metadata overhead for large contiguous files is dramatically lower — the inode may be self-describing without any external index blocks at all.
- Small, fragmented files (many non-contiguous one-block runs) lose this advantage; the extent count grows, and extent-tree depth can eventually match or exceed the indirect-pointer tree.


vsfs's indirect-pointer design remains the right mental model for understanding how an inode turns a file offset into a disk-block address, and for the arithmetic of maximum file size as a function of pointer depth. When reading about a modern file system, translate "indirect pointers" to "extent-tree nodes" and expect the specific numbers to differ.


---


**Example: a 10 MB file.** The first 48 KB live in blocks pointed to by `direct[0..11]`. The next 4 MB live in blocks pointed to from the indirect block. The remaining ~6 MB live in blocks pointed to from the first ~1,500 entries of the double-indirect tree. Opening this file and reading the first 48 KB requires one inode read plus 12 data reads. Reading byte 1,000,000 requires one inode read, one indirect block read, and one data block read.


---


**Pattern.** The indirect-block scheme is a classic **variable-depth index**: small files pay nothing beyond the inode itself (common case fast), and large files pay one extra lookup per additional level of the tree (rare case correct). The cost is logarithmic in file size.


**Definition:** An **inode** contains a file's metadata plus up to 12 direct pointers to data blocks, one pointer to an **indirect block** (which holds up to 1,024 further pointers), one **double-indirect** pointer, and one **triple-indirect** pointer. This structure supports files from 0 bytes to several terabytes while keeping the inode itself fixed-size.


---


## 24.4 Directories Are Files of Entries


A directory is a file whose type bit in the mode field says "directory." Its data blocks contain a sequence of entries:


```
[ inode# | entry_len | name_len | type | name ]
```


Each entry has a fixed header followed by a variable-length name. `entry_len` tells how far to skip to the next entry. When a file is deleted, the entry is not physically removed — instead, the previous entry's `entry_len` is increased to "swallow" the dead entry, marking it as free space inside the directory. This is a common pattern: tombstones in place of deletion to avoid shifting other entries.


Reading a directory (e.g., `ls`) means opening the directory file and walking through its entries. Looking up a specific name means walking through until we find a match. For small directories this is fast; for directories with 100,000 entries, linear scan is slow, and modern file systems use an indexed variant (ext4's `htree` uses a hash tree). vsfs uses linear scan and pays for it when directories grow large.


When you create a file in directory D, three things happen. The file system allocates a free inode (flip a bit in the inode bitmap). It allocates free data blocks for the new file if needed. And it adds an entry `(inode#, name)` to D's data, which may require D itself to allocate a new data block if its current ones are full.


---


## 24.5 Reading and Writing, Step by Step


**Reading `/foo/bar.txt`.** The kernel starts at the root inode (a well-known number, typically 2). It reads the root inode from the inode table. It then reads the root directory's data block(s), searching for the name `foo`. That gives an inode number; it reads that inode from the inode table. If `foo` is a directory, the kernel reads `foo`'s data blocks, searches for `bar.txt`, finds an inode number, reads that inode. Finally, to read the file's contents, the kernel reads the appropriate direct (or indirect) block pointers and fetches the data blocks.


Each step is a disk access. A path of depth 4 requires at least 8 disk reads before the first byte of data is returned. In practice, the inode cache and page cache absorb most of this cost after the first access.


**Writing to a new file.** You call `open("/foo/newfile", O_CREAT | O_WRONLY)`. The kernel walks the path to `/foo` (same as before), reads `/foo`'s inode, reads `/foo`'s data blocks to confirm `newfile` doesn't exist. Then it allocates a new inode (read inode bitmap, find free bit, flip it, write bitmap). It initializes the inode and writes it to disk. It adds an entry `(inode#, "newfile")` to `/foo`'s data (possibly writing that block). Finally it returns a file descriptor.


When you then call `write(fd, buf, 4096)`, the kernel allocates a free data block (read data bitmap, find free bit, flip it, write bitmap), writes the bytes to that block, and updates the inode's `direct[0]` pointer plus `size` field (writes the inode again). That is 2 reads and 4 writes for one write call. In practice the page cache batches updates and the actual flushes are deferred — but when they eventually happen, all four writes must occur, and the order matters (which is what Chapter 25 is about).


---


### Common Misconception


*"Writing a byte to a file causes one disk write."* No — it causes several: the data block, the inode (because `size` or `mtime` changes), possibly the indirect block, possibly the data bitmap (if a new block was allocated). The page cache hides this cost in the common case, but the cost is real and becomes visible when you call `fsync` or when the system is under memory pressure.


---


## 24.6 Why vsfs Is Slow on Real Disks


vsfs is correct. It is also painfully slow. Two specific problems.


**Problem 1: Inode / data block separation.** The inode table is one region of the disk; the data blocks are a different region. Reading a small file requires seeking from the inode table to the data region, then back for the next file. Ten files means twenty seeks across the surface of the disk. On a modern NVMe SSD this is merely slow; on a 2010-era HDD this is catastrophic.


**Problem 2: Random placement within the data region.** When the file system allocates a new data block by scanning the data bitmap for any free bit, it typically picks the first one — which might be 10 GB away from the file's previous blocks. Over time, a file's blocks are scattered across the disk, and reading the file sequentially requires many seeks. This is the **fragmentation** problem from a different angle than Chapter 10's memory fragmentation: here, fragmentation is about *locality* rather than bookkeeping, and the cost is disk seek latency.


Both problems share a root cause: vsfs has no notion of locality. It treats the disk as a flat array and ignores the physics of seek time. A smarter file system exploits locality.


---


## 24.7 The Fast File System (FFS): Cylinder Groups


In 1984 McKusick, Joy, Leffler, and Fabry published "A Fast File System for UNIX" introducing what became known as FFS (or UFS). The central idea is to partition the disk into many small regions, each with its own superblock, inode table, bitmap, and data region. These regions were called **cylinder groups** (because they aligned with HDD cylinders) or, in modern systems, **block groups**.


The layout of each group:


```
[ Super | Inode Bitmap | Data Bitmap | Inode Table | Data Blocks ]
[ Super | Inode Bitmap | Data Bitmap | Inode Table | Data Blocks ]
[ Super | Inode Bitmap | Data Bitmap | Inode Table | Data Blocks ]
...
```


The superblock is replicated across groups to survive single-block corruption. But the important change is that **inodes and their data blocks can now live in the same group**. Reading a small file in group 7 seeks to group 7's inode table, then to group 7's data region — a short seek, not a long one.


The allocation policy enforces this:


- When you create a new file in directory D, put the file's inode in the *same* group as D's inode. Files in the same directory cluster in the same group.
- When you create a new directory, put it in a group that is currently underused. This balances groups and prevents one group from filling up while others remain empty.
- When you allocate data blocks for a file, prefer blocks in the same group as the file's inode.


The payoff is dramatic. For workloads like reading all files in a directory — `grep`, `ls -l`, compilation — FFS's grouping converts many long seeks into many short ones. Throughput improves by a factor of 5 to 10 on HDDs.


---


**Pattern.** The FFS design is a classic **data locality optimization**. When the cost of access depends on spatial proximity (as with mechanical disks), arrange logically-related data physically close. Exactly the same principle that motivates cache-line-aware data structures and NUMA-aware memory allocators.


**Definition:** A **block group** (or cylinder group) is a partition of the disk containing its own inode table, block bitmap, and data blocks. The file system's allocator places related files in the same group to reduce seek distance.


---


## 24.8 Two More FFS Ideas: Block Size and Fragments


**Bigger blocks.** Early Unix used 512-byte blocks. FFS noticed that most files were either very small or very large — the distribution is bimodal. Using 4 KB or 8 KB blocks dramatically reduced the bookkeeping for large files (fewer pointers per file, fewer indirect blocks) and increased throughput per I/O.


**But wait** — bigger blocks waste space on small files. A 200-byte file in an 8 KB block wastes 7,800 bytes. FFS introduced **fragments**: each block can be subdivided into fragments of, say, 1 KB. A small file uses fragments; when it grows past 8 KB, its fragments are promoted to a whole block. This balances throughput (big blocks for big files) with space efficiency (small files use fragments). The fragment idea survived in subsequent file systems like UFS2 and FreeBSD, though Linux's ext-family uses a different approach.


---


## 24.9 What Modern File Systems Add


**Extents.** ext4, XFS, and NTFS replace individual block pointers with **extents** — `(start_block, length)` pairs. A 10 MB file of contiguous blocks might be described by a single extent `(block=42000, length=2560)` rather than 2,560 individual pointers. This shrinks metadata and speeds up I/O. The inode holds a few extents inline, and a tree of extents handles huge files.


**Delayed allocation.** Instead of picking data block locations at write time, the file system deliberately waits. While the dirty pages sit in the page cache, the application might write more to the same file. When the flush finally happens, the file system knows the *total* size and can allocate one large contiguous extent, rather than 100 fragmented small ones. ext4 and XFS both do this. It improves locality dramatically for "small writes that aggregate into a big file" patterns.


**Larger block groups.** Modern disks are hundreds of GB, so FFS's small groups no longer match the hardware. ext4 uses block groups of 128 MB and uses *flex_bg* to combine multiple groups' bitmaps and inode tables into one contiguous region for faster scans.


**Inline small files.** Some file systems (XFS, btrfs) store very small files directly inside the inode, saving one block access for files under a few hundred bytes. A clever mixed-size optimization.


---


**Pattern.** The evolution from vsfs → FFS → ext4 follows a clear direction: each step exploits more information about access patterns and hardware. Keep metadata small (extents vs pointer arrays), delay decisions until more information arrives (delayed allocation), cluster related data (block groups), and collapse small data into existing structures (inline files). These are not file-system-specific tricks; they are general principles for any layered storage.


---


## 24.10 Caches Above, Caches Below


Two caches matter for file system performance, and they sit at different layers.


**Above the file system: the page cache.** Introduced in Chapter 23. It caches file contents — blocks of bytes indexed by `(inode, offset)`. Most reads hit here and never touch the file system code below. The page cache is unified with the virtual memory system (Chapter 14): a memory-mapped file and a read/written file share the same cache pages.


**Below the file system: the buffer cache.** Before the unified page cache (which Linux adopted in 1999), there was a separate cache that held disk blocks indexed by `(device, block#)` — the cache used by the block layer rather than the file system. This included metadata blocks: inodes, indirect blocks, bitmaps. Modern Linux still has block-cache-like behavior but integrated into the page cache.


The important point: when a program reads a file, the kernel *first* checks the page cache by `(inode, offset)`. On hit, no file system code runs at all. On miss, the file system computes which disk block holds the needed bytes and issues a read. That read may itself be satisfied from the buffer cache if another process recently read the same block. Only on a miss at both layers does a physical disk access occur.


For compilation-like workloads, where the same header files are read thousands of times, the hit rate on the page cache approaches 100%, and the file system's actual disk operations become rare.


---


### Common Misconception


*"A file system is the layer that talks to the disk."* Mostly false. In steady state, the file system rarely touches the disk — the page cache and block cache absorb the vast majority of operations. The file system's disk-facing code runs on cache misses and on explicit flushes (`fsync`, periodic writeback). This is why a file system's design can be relatively slow on paper yet feel instantaneous in practice: the caches hide the cost.


---


## 24.11 Summary


A file system implementation turns the disk into a structure: superblock, inode table, block bitmaps, and data regions. Each file's metadata lives in a fixed-size inode whose pointers form a variable-depth index — 12 direct pointers for small files, indirect and double-indirect blocks for larger ones. Directories are files whose contents are variable-length entries mapping names to inode numbers.


The simple design (vsfs) is correct but slow on mechanical disks because it ignores locality. FFS's key contribution was partitioning the disk into block groups and clustering related files in the same group, cutting seek costs by 5–10× for real workloads. Modern file systems add extents (compact block pointers), delayed allocation (better placement), and inline small files (zero-block-access for tiny files).


Two caches — the page cache and the block/buffer cache — sit above and below the file system and absorb most I/O. A file system's disk access pattern matters mostly on cache misses and on the durable path out to stable storage.


Chapter 25 addresses the problem we have so far ignored: what happens when the power fails during one of these multi-write operations? An inode may have been updated but its data blocks not yet written, or the data bitmap may be out of sync with the inode's claims. The steady-state design of this chapter assumes clean sequences of writes; the crash-consistency story is what makes file systems actually reliable.


---


## 24.12 Exercises


### Concept Check


**Q1.** A vsfs file system has 4 KB blocks, 4-byte block pointers, 12 direct pointers in each inode, and one indirect, one double-indirect, and one triple-indirect pointer. What is the maximum file size?


**Answer:** Direct pointers cover 12 × 4 KB = 48 KB. Indirect adds 1,024 × 4 KB ≈ 4 MB. Double-indirect adds 1,024² × 4 KB ≈ 4 GB. Triple-indirect adds 1,024³ × 4 KB ≈ 4 TB. Total: roughly 4 TB plus some (the smaller terms are negligible). The exact figure: 48 KB + 4,194,304 bytes + 4,294,967,296 bytes + 4,398,046,511,104 bytes ≈ 4.0 TB.


**Q2.** Explain in one sentence why a directory is represented as a file in Unix-style file systems, rather than as a separate kind of object.


**Answer:** Representing directories as files lets the same data-block allocator, block pointer scheme, and inode infrastructure handle both — there's no duplicate logic for growing, shrinking, or indexing directory contents versus regular file contents.


**Q3.** An inode is 256 bytes. The inode table must hold 80,000 inodes. How many 4 KB blocks does the inode table occupy, and what is the maximum number of files this file system can hold?


**Answer:** 80,000 × 256 bytes = 20,480,000 bytes = 5,000 blocks of 4 KB. The maximum number of files is 80,000 minus any reserved inodes (typically 11, for root plus system inodes) — so ~79,990.


**Q4.** Why does vsfs's allocator, which picks any free block from the data bitmap, cause fragmentation, even if no files are ever deleted?


**Answer:** Files are created and grown in interleaved ways. If files A and B are both open and growing, and A writes one block, then B writes one block, then A writes again, A's blocks will be separated by B's. Even without deletion, the allocator's lack of locality awareness scatters each file's blocks across the disk. FFS's block groups mitigate this by keeping a file's blocks in the same small region.


### Application Problems


**Q5.** Compute the number of disk I/Os needed to read the first byte of `/a/b/c.txt` in vsfs, assuming all caches are cold and no inodes have been read before. Assume `/`, `/a`, and `/a/b` are directories that each fit in one data block.


**Answer:**


1. Read root inode (1 I/O).
2. Read `/`'s data block (1).
3. Search it, find inode# for `a`; read that inode (1).
4. Read `/a`'s data block (1).
5. Find inode# for `b`; read that inode (1).
6. Read `/a/b`'s data block (1).
7. Find inode# for `c.txt`; read that inode (1).
8. Read `c.txt`'s `direct[0]` data block (1).


Total: 8 I/Os. After the first access, most of these are cached and subsequent accesses cost far less. This is why file system performance is bad under cold-cache conditions and excellent once the working set is cached.


**Q6.** Design an allocation policy for a workload in which 90% of files are smaller than 16 KB and 10% are between 1 MB and 1 GB. What should the block size be, and should you use fragments, extents, or both? Justify your choices.


**Answer:** A good answer: use a medium block size (4 KB) as the default, and use extents rather than per-block pointers for the 10% of large files. Extents compress their metadata dramatically (1 MB file = 1 extent, not 256 pointers), and the 4 KB block size is a reasonable compromise for the small-file majority. Fragments are unnecessary at 4 KB — 16 KB files use 4 blocks, wasting at most 3 KB × half = ~1.5 KB on average, which is tolerable. If the file system must support 512-byte files efficiently, inline storage (store bytes directly in the inode) is better than fragments, because it eliminates the data-block access entirely.


**Q7.** A file system uses 4 KB blocks and has 10,000 block groups. You write 100 small files (each 4 KB) into directory D. With FFS's default policy, where do those files' inodes and data blocks live?


**Answer:** All 100 inodes and all 100 data blocks live in the same block group as D's inode (assuming that group has space). FFS's policy clusters files with their parent directory. If D's group runs out of inodes or data blocks, FFS spills to a neighboring group. The result is that reading all 100 files in sequence requires only short seeks within one block group, not seeks across the whole disk.


**Q8.** Explain why delayed allocation improves locality for this workload: a program calls `fopen("a.log", "a")` and then loops, calling `fwrite` 10,000 times with 100-byte payloads. Contrast with an immediate-allocation policy.


**Answer:** Each `fwrite` buffers in the `stdio` library, so only occasional syscalls reach the kernel. With immediate allocation, each syscall causes the file system to pick and record a data block location; over time these blocks scatter as other files intersperse. With delayed allocation, the file system does not commit to block locations until the flush. By the time the flush happens, the total appended data is (say) 1 MB; the file system allocates a single contiguous extent of 256 blocks, not 256 individual blocks chosen over time. The log file ends up contiguous on disk, and subsequent reads of it are fast. ext4 and XFS both implement this and both see dramatic improvements on append-heavy workloads.


### Think Deeper


**Q9.** FFS's block group policy was motivated by HDDs, where seek time is enormous (~10 ms) compared to read time. SSDs have near-zero seek time. Does the FFS design still matter on SSD-only systems, or is it a legacy optimization? Argue both sides, and then decide what you would do if designing a new file system targeted exclusively at SSD.


**Answer:** A good argument for "legacy": on SSDs, random access is effectively free. There is no seek penalty. So clustering data in block groups yields no throughput win. A new file system could treat the device as flat and allocate freely.


A good argument for "still matters": (a) even on SSDs, large contiguous extents perform measurably better than scattered small I/Os because of the I/O submission overhead, page cache prefetching, and device-internal mapping tables. (b) Block groups still serve as a *locality hint* to the device — grouping logically-related writes helps the SSD's garbage collector. (c) The block group structure is good for *failure isolation*: a corrupted bitmap only costs you one group, not the whole file system. Finally (d), RAID and layering devices above SSDs (like LVM, dm-crypt, file-servers-over-network) reintroduce seek-like costs, so pure SSD assumptions may be brittle.


The best decision: retain block groups (for failure isolation and as a locality hint) but relax the clustering policy — allow any free extent in any group, since the seek cost is gone. This is roughly what XFS does, and it is a good middle ground.


**Q10.** Both memory management (Chapters 9–15) and file systems (this chapter) use the word "allocation" and both manage variable-length objects in a fixed-size-block medium. List three concrete parallels between the two problems. Then list one place where they diverge — a problem one faces that the other does not — and explain why the divergence exists.


**Answer:** Three parallels: (1) Both use indirect indexing: page tables map virtual pages to physical pages; inodes map logical file offsets to disk blocks. Both are trees of pointers. (2) Both suffer from fragmentation and use similar techniques: external fragmentation in memory ↔ disk fragmentation; memory's segmentation approach ↔ file systems' extent-based approach. (3) Both have caches that absorb access cost: TLBs for page tables ↔ page cache for file data.


One divergence: file systems must survive *crashes*. Memory is volatile; if the power fails, everyone's state is lost and no one complains. But file system state must be consistent across a crash that happens in the middle of an update. This forces file systems to care about *ordering* of writes (which we will see in Chapter 25) in a way that memory management never does. The reason is the layer's purpose: file systems exist *because* of persistence, while memory management exists *despite* the absence of persistence. The same mechanical problem (allocate variable-length objects from fixed-size blocks) leads to different engineering concerns when durability is added to the requirements.

© Socratopia — socratopia.app← PreviousChapter 23. The File System InterfaceNext →Chapter 25. Crash Consistency — Journaling and Log-Structured File Systems•*The key insight here is that a file system's performance is fundamentally a locality problem — keep an inode and its data blocks far apart and you pay seek costs on every access. FFS solved this with block groups, an idea so obvious in retrospect it's almost embarrassing it took so long. Up next: what happens when the power cuts out mid-operation?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 25. Crash Consistency — Journaling and Log-Structured File Systems


Every file system operation we have studied so far — creating a file, writing a block, extending a directory — actually involves several disk writes. Creating a file updates the inode bitmap, writes the new inode, and modifies the parent directory's data block. Appending to a file updates the data bitmap, writes a new data block, and updates the inode's size and pointers. These are multi-write operations.


Disks do not perform multi-write operations. A disk performs writes one at a time. Some of those writes complete; some are in flight. Then, inevitably, something goes wrong: the power fails, the kernel panics, a disk cable is yanked. The file system reboots with a partially-completed operation on its hands. Half an inode exists, pointing to data blocks that were never allocated. Or the data blocks were allocated but the inode doesn't point to them, and they are neither used nor free. Or the parent directory references an inode that was never created.


This chapter is about the problem of crash consistency: how does a file system ensure that, whatever state the disk is in when the power returns, the file system can recover to a coherent view? There are two main approaches, and each produced a family of real file systems. **Journaling** writes intentions ahead of actions; the recovery step replays the log. **Log-structured file systems (LFS)** never modify data in place at all — every update is an append to a log, and the file system is effectively a running log of operations.


We will see both approaches, and we will see why journaling won the engineering race in the 1990s–2000s (all mainstream Linux file systems are journaled) while LFS ideas won the conceptual race (they shape how flash-friendly file systems, databases, and version control systems are designed today).


---


## 25.1 What Breaks Without Crash Consistency?


Consider appending one block to file F in vsfs. The operation requires three disk writes:


1. Write the new data block (call it D).
2. Write the updated inode for F (I), whose pointer now includes D's block number and whose size has grown by 4 KB.
3. Write the updated data bitmap (B), with D's bit flipped from free to allocated.


What can the crash interrupt? Any subset of these writes may have completed when the power cuts. Let's enumerate the eight subsets and, for each, state what the resulting on-disk state means and how a journaling file system (Section 25.3 onward) handles it.


*Crash 0 — nothing written.* The operation simply never happened. Consistent; no recovery needed under any scheme.


*Crash 1 — only D written.* The data block exists with the new bytes, but B still says that block is free (so the allocator might hand it to another file, corrupting F's content) and I does not point to it. Outcome: D is orphaned garbage until overwritten. No data loss of existing F content, but the new append is lost. *Under journaling:* if the transaction's commit record is not on disk, recovery discards the log entry and the orphaned D is left as free bytes (later reclaimed harmlessly when its block is rewritten). If the commit *is* on disk, replay re-writes I and B to match D.


*Crash 2 — only I written.* F's inode now claims a block that B says is free. When the allocator later hands that block to another file G, both F and G's inodes point to the same block. Writes to G corrupt F's data, or vice versa. This is the worst kind of corruption: silent, shared-block, damaging files unrelated to the crash. *Under journaling:* this state cannot persist — journaling forbids writing I before the commit record, so after recovery either the commit is present and replay re-writes D and B, producing a consistent state, or the commit is absent and replay discards the speculative I update.


*Crash 3 — only B written.* B says the block is allocated but I doesn't point to it. The block is permanently leaked — never freed, never used. Slow space drain but no data corruption. *Under journaling:* same logic as Crash 2; either replay completes the transaction or the isolated B update is undone.


*Crash 4 — D and I but not B.* F's inode correctly points to D, and D has the right bytes. But B says D is free, so the allocator will hand D to the next file that needs a block. Silent shared-block corruption again. *Under journaling:* commit-record presence decides replay vs discard, both of which restore consistency.


*Crash 5 — D and B but not I.* Block is allocated and has valid bytes, but no inode claims it — permanent leak. *Under journaling:* replay or discard.


*Crash 6 — I and B but not D.* F's inode points to D and B marks it allocated, but D was never written, so it contains stale bytes. F silently reads garbage from its own file. This is the scenario that **ordered-mode journaling** specifically defends against: it forces D to disk *before* the metadata commit, so this crash state cannot produce stale-data reads. *Under full data journaling:* the log contains D's intended bytes; replay writes D correctly.


*Crash 7 — all three complete.* Perfectly consistent. Great.


Seven of the eight possibilities leave the file system inconsistent in the non-journaled world. A naive file system, after a crash, cannot tell which possibility occurred — it has lost the *intent*. Journaling's contribution is precisely to store the intent ahead of the writes, so recovery can always decide "replay" or "discard" from on-disk evidence alone.


---


**Pattern.** The crash consistency problem is a distributed systems problem in miniature. Multiple state updates must all happen atomically with respect to external observation (reboot), but the medium (disk) offers only single-write atomicity. The trick, as with distributed commit protocols, is to arrange that after a crash you can either *complete* the operation or *undo* it, not be stuck halfway.


---


## 25.2 The Pre-Journaling World: fsck


Before journaling, Unix systems ran a program called **fsck** (file system check) after every unclean shutdown. fsck walked the entire file system: scanning the inode table, reading every inode, validating the block pointers against the data bitmap, checking that directory entries pointed to valid inodes, checking that link counts matched the number of directory references.


fsck could fix some inconsistencies. If a data block was claimed by an inode but marked free in the bitmap, fsck marked it allocated. If a block was marked allocated but no inode claimed it, fsck added it to the **lost+found** directory (well, if it contained recognizable data; otherwise it was silently reclaimed). If link counts were wrong, fsck fixed them.


Two things were terrible about fsck.


First, it took a long time. A full fsck on a 1 GB disk took 10–20 minutes in the 1990s. On a 1 TB modern disk, it would take hours. For a server that must reboot quickly, this was intolerable.


Second, fsck could not recover user data. If I was updated but D was not, fsck had no way to know what bytes *should* have been in D. The inode claims a block; the block has stale content. fsck doesn't know that's wrong; the file system looks internally consistent.


Worse, fsck assumes most of the metadata is correct. A single-bit error in a crucial superblock field could confuse fsck into making the file system worse.


The industry needed a faster, more correct approach. That approach was journaling.


---


## 25.3 Journaling: Write the Intention First


The core idea: before modifying any on-disk structure, first write a **log record** (or journal entry) describing what you are about to do. The journal is a dedicated region of the disk, treated as a circular buffer. Only after the log record is safely on disk do you begin the actual modifications. If a crash happens during the modifications, recovery replays the log entries, completing any half-finished operations.


This is **write-ahead logging** (WAL), borrowed from databases.


For our append-one-block example, journaling turns three writes into six — but with a guarantee.


**Phase 1: Journal write.**


1. Write a transaction-begin record: TxBegin.
2. Write the planned new bytes of D (into the log).
3. Write the planned new inode I (into the log).
4. Write the planned new bitmap B (into the log).
5. Write a transaction-end record: TxEnd.


**Phase 2: Checkpoint (apply to actual locations).**
6. Write D to its real location.
7. Write I to its real location.
8. Write B to its real location.


**Phase 3: Free the log entry.**
9. Mark the log region as free.


During recovery: scan the journal. For each transaction that has both TxBegin and TxEnd, replay its contents by applying the changes to the real locations. If TxEnd is missing, the transaction was not committed — discard it. The partial writes to real locations that may have happened mid-crash get re-applied from the log, ensuring completion.


This works because the log is *idempotent*: replaying a complete transaction after a partial checkpoint is safe. Either the real locations already have the right bytes (and the replay writes the same bytes), or they don't (and the replay fixes them).


---


**Definition:** **Journaling** is the technique of recording a description of each planned file-system update to a sequential log before performing the update, so that after a crash, incomplete transactions can be either replayed to completion or discarded based on whether they have an end marker.


---


## 25.4 Why a Commit Record Is Essential


The TxEnd record is often written as a single **commit record** whose presence on disk is the atomic marker that says "this transaction is complete and can be replayed." Without it, recovery has no way to distinguish a fully-logged transaction from a half-logged one.


A subtlety: disks may reorder writes. If you submit writes in the order TxBegin, D, I, B, TxEnd, the disk may actually write them as I, B, TxBegin, TxEnd, D. If a crash occurs after TxEnd is on disk but before D, recovery will find a valid-looking transaction whose log content is corrupt. The replay writes the "old" D (whatever bytes are in the log entry for D).


File systems defend against this by issuing a **flush barrier** before the commit record. The barrier ensures all earlier log writes are durable before TxEnd is written. This is why `fsync` is expensive: it triggers flush barriers.


With the barrier, the guarantee is: if TxEnd is on disk, all of D, I, B (in the log) are on disk, and replay will correctly produce the final state.


---


### Common Misconception


*"Journaling doubles the write cost."* It does, in the worst case, but the actual cost is much less because: (a) log writes are sequential, which is fast on all devices; (b) multiple small transactions are batched into a single commit, amortizing the barrier cost; (c) the journal is typically small (a few hundred MB) and mostly sits in the page cache. In practice, journaling adds 10–30% write overhead, a price everyone accepts for the crash safety.


---


## 25.5 Data Journaling vs Metadata Journaling


A complete journal includes the data blocks (D above) as well as metadata (I and B). This is **data journaling**. It is maximally safe: after recovery, both file content and file system structure are consistent.


But logging every data block doubles disk writes: each write goes first to the log, then to its real location. For a file-copy workload, this is 2× the bandwidth. Too expensive for most systems.


Most Linux file systems default to **metadata journaling**: log only inode, bitmap, directory, and other metadata updates — not the file contents themselves. The log guarantees that the *file system structure* is consistent after a crash, but individual file contents may be stale (the old bytes) or garbage (never written). The crash-safety claim is weaker: "after a crash, `fsck` is not needed and the file system mounts cleanly, but some files may have incomplete updates."


ext3 has three modes:


- **journal** (data journaling): log everything. Safest, slowest.
- **ordered** (metadata journaling with ordering): log metadata; write data blocks *before* their metadata is committed. This prevents the "inode points to unallocated block with stale bytes" outcome (Crash 6 above). Balanced; Linux default.
- **writeback** (metadata journaling without ordering): log metadata; write data whenever, in any order. Fastest, least safe — you can get garbage in files after a crash.


The **ordered** mode is the sweet spot most systems use. It combines metadata safety with data ordering, at modest performance cost.


**How "ordering" is actually enforced.** The word "before" above is not an application-level convention — it is an I/O-layer guarantee implemented by a **write barrier** (a.k.a. cache flush / FUA — Force Unit Access). The sequence the kernel issues for one ordered-mode transaction is:


1. Dispatch the data-block writes for D to the disk (they enter the disk's write cache, may be reordered internally).
2. Issue a *barrier*: the block layer sends a FLUSH (and/or sets FUA on subsequent writes), forcing the disk to commit everything currently in its write cache to stable media before acknowledging further writes.
3. Only after the barrier acknowledgement, write the metadata-update entries and the commit record into the journal.
4. Issue another barrier so the commit record itself is durable before checkpoint writes proceed.


Without step 2's barrier, "ordered" would be honored only in the kernel's submission order, not in the on-disk durability order — the disk is free to reorder writes in its volatile cache. Barriers are exactly what converts submission-order into durability-order. This is also why `fsync` is expensive (it triggers one of these barriers), and why disks with broken or lying FLUSH behavior have historically caused silent file-system corruption on real hardware.


---


**Pattern.** Whenever a consistency property is too expensive to enforce fully, find the *partial* version that gives the most important guarantees. Metadata journaling with ordering gives file system integrity (no leaks, no corruption) without paying for data journaling's full cost. This trade-off appears elsewhere: eventual consistency in distributed systems, read-committed isolation in databases, weak memory models in CPUs.


---


## 25.6 Log-Structured File Systems: Treat the Disk as a Log


In 1992, Rosenblum and Ousterhout proposed a different approach: **log-structured file systems (LFS)**. Their argument: if journaling writes everything to a log and then also to real locations, why not skip the second step and just *always write to the log*?


In LFS, the entire disk is a log. Writes happen at a single location — the **tail** of the log. All writes are sequential. A write to file F is handled by appending the new data and the new inode *to the end of the log*. The inode's location in the log becomes F's current inode, replacing the old one.


This gives incredible write throughput: all writes are sequential, which is the disk's best case. There are no seeks for writes. Small random updates become large sequential ones.


The challenge: reads. To find file F's inode, we need to know where F's current inode lives in the log. Since the inode moves every time F is modified, its location is not fixed. LFS solves this with an **inode map**, a small table mapping inode numbers to their current log locations. The inode map is itself updated by appending a new version to the log; its location is recorded in a **checkpoint region** at a known position.


The real problem is **free space**. As writes append forever, the log fills the disk. Old versions of files are still in the log but no longer referenced. LFS needs a **cleaner** (like a garbage collector) that scans old log regions, copies still-live data to the current tail, and reclaims the old regions as free. The cleaner is complex and its cost can dominate.


---


**Definition:** A **log-structured file system** treats the entire disk as an append-only log, so every write is sequential. A garbage-collecting cleaner reclaims space occupied by old (superseded) data. A checkpoint region and an inode map allow reads to find the current version of each file.


---


### Why LFS ideas endured even though LFS mostly lost


LFS was implemented in Sprite (a research OS), but never became a dominant production file system for general-purpose disks. Journaled file systems like ext3 and XFS offered 80% of the benefit with much less complexity, and the cleaner's cost proved unpleasant in real workloads.


But the idea — write sequentially, clean later — is now everywhere.


*Flash SSDs* are internally log-structured. Flash can be written only to erased pages, and erasing happens in large blocks. SSD firmware implements a log-structured flash translation layer (FTL) that maps logical blocks to physical pages and runs an internal cleaner. Every SSD you have ever used is running LFS concepts inside.


*Modern file systems for flash* like F2FS (used in Android) are directly log-structured. ZFS and btrfs use copy-on-write, which is a close cousin.


*Databases* use log-structured merge-trees (LSM-trees) for write-heavy workloads. LevelDB, RocksDB, Cassandra, and HBase all use LSM-trees, and LSM is LFS for key-value stores.


*Distributed systems* like Kafka, Kinesis, and write-ahead logs in general are append-only logs with retention policies and replication — LFS on a cluster.


Rosenblum and Ousterhout's insight — *prefer sequential writes at the cost of more complex reads* — is one of the most consequential ideas in systems software, even if LFS itself is not the file system on your laptop.


---


## 25.7 Copy-on-Write: The Modern Peer of Journaling


Journaling and CoW are the two production-grade answers to the crash-consistency problem in use today. **Copy-on-write (CoW)** file systems — ZFS (Sun/Oracle, since 2005), btrfs (Linux, production since ~2014), APFS (Apple, shipped on every Mac and iPhone since 2017) — are not a niche third option. Between macOS, iOS, and large-scale storage servers, more end-user bytes live on CoW file systems today than on any single journaled file system; what keeps journaling dominant on Linux servers is ext4's maturity and predictability, not a clear technical advantage.


In a CoW file system, *no block is ever overwritten*. To modify a data block, the file system allocates a new block, writes the updated content, and then updates the inode to point at the new block. But updating the inode is itself a write; rather than overwrite the inode, CoW writes a new inode. That means the directory containing the inode must also be updated — again, without overwriting. The update propagates up to the root of the file system tree.


The file system's root pointer (the *über-block* in ZFS) is stored in a single location. *That* pointer is the only thing updated in place, and it is updated atomically (a single 8-byte write protected by checksums). Before the root swap, the new version is invisible; after the swap, it is fully visible. No intermediate inconsistent state can persist.


**Why CoW is often the superior design on modern hardware.** Several features fall out "for free" that journaled file systems have to add as separate machinery or cannot offer at all:


- **End-to-end data checksums.** Because every block is rewritten on modification, CoW file systems can checksum each block and propagate the checksums up the tree. The root's checksum thus validates the entire state. Silent bit-rot on the disk is detectable and, on mirrored storage, repairable.
- **Near-free snapshots.** A snapshot is just "keep a previous root pointer alive." No data has to be copied.
- **Atomic transactions beyond single writes.** The root-swap commits *all* buffered modifications at once, which naturally extends to multi-file operations.
- **Self-healing on redundant storage.** ZFS and btrfs can silently correct a bad block from its mirror using the block's own checksum as the oracle.


The trade-off: every write propagates to the root of the tree, so small writes touch many blocks (write amplification). Reference counting (or a garbage collector) reclaims old versions once no one uses them. On spinning disks the write amplification hurts; on SSDs — where the hardware is already log-structured internally — CoW's write patterns align naturally with what the device wants.


---


**Pattern.** Three techniques for crash consistency, all solving the same problem with different trade-offs:


- **Journaling**: modify in place, but record intentions first. *Good for small updates, modest overhead.*
- **Log-structured**: never modify in place; always append. *Good for write-heavy workloads, needs cleaning.*
- **Copy-on-write**: never modify in place; update via tree copy with atomic root swap. *Good for snapshots and checksums, costs write amplification.*


Different applications pick different answers.


---


## 25.8 The Ordering Problem and Why fsync Is Slow


Everything in this chapter has hinged on *ordering*: writes must happen in a specific sequence relative to each other, and a commit record must reach disk *after* the writes it commits. The OS controls the sequence via **flush barriers**. `fsync(fd)` triggers a flush barrier for fd's data plus whatever metadata is needed.


Modern disks, both HDD and SSD, have caches. When a program writes, the data goes into the disk's cache, and the disk reports success. But the bytes are not yet on stable storage. A power failure at this moment loses them. The flush barrier tells the disk "push your cache to the platters/flash and confirm." This takes milliseconds on HDD, hundreds of microseconds on SSD.


A database that calls `fsync` per transaction is bottlenecked by the flush rate. On an HDD (~10 ms per flush), you get ~100 transactions/second. On SSD (~0.1 ms), you get ~10,000. Faster storage (NVMe SSD, Optane, battery-backed RAM) is the modern solution; database-level techniques like group commit (batch many transactions into one flush) are the software solution.


Some disks lie about flushes for benchmarks. If you buy a consumer disk, confirm that it honors flushes correctly. Writing a database or file system on a lying disk gives excellent performance and random data loss.


---


### Common Misconception


*"fsync is a software feature; it always works."* No — fsync's guarantee depends on the disk honoring flush requests. Cheap disks with dishonest firmware will report "flushed" without actually flushing, in order to look faster. This is why enterprise disks have (often battery-backed) write caches: the write is "durable" the moment it reaches the battery-backed RAM, and the flush cost vanishes. Without a battery, the disk must do a physical flush, which is slow.


---


## 25.9 Summary


A crash in the middle of a multi-write file system update leaves the disk in a state that is not a valid file system: inodes may reference unallocated blocks, data may be orphaned, bitmaps may be out of sync. The pre-journaling fix was to run a long, imperfect repair program (fsck) at every boot.


Journaling reframes the problem: before modifying the real data structures, write the intended update to a sequential log. After a crash, replay the log — committed transactions get applied, incomplete ones get discarded. Data journaling logs everything; metadata journaling with ordering logs metadata while ensuring data writes happen first, giving most of the safety at a fraction of the cost.


Log-structured file systems go further: treat the entire disk as a log, write only sequentially, and run a cleaner to reclaim stale space. LFS itself is rare today, but the idea shapes flash firmware, write-optimized databases (LSM-trees), and distributed logs.


Copy-on-write offers a third approach: never overwrite, propagate updates to the root, swap roots atomically. Used by ZFS, btrfs, APFS.


All three strategies rely on *ordering guarantees* from the storage hardware. Flush barriers are the mechanism that makes the ordering real; `fsync` is how applications request them; slow fsync is the cost of durability.


Chapter 26 closes the book with a view of where these ideas extend: virtualization (whole OSes running inside OSes), containers (lightweight isolation built from namespaces and cgroups), and distributed systems (the consequences when one machine's persistence guarantee is not enough).


---


## 25.10 Exercises


### Concept Check


**Q1.** Describe in two sentences what would happen after a crash if a file system performed only metadata journaling without write ordering, and a user had been copying a 1 GB video into the file system.


**Answer:** The file system structure would be consistent — the file's inode, size, and block pointers would agree. But the data blocks pointed to by the inode might contain stale bytes from previously-deleted files (or whatever was there before), because the metadata journal committed before the actual data writes reached disk. The user would open the video file and see garbage or content from some unrelated, deleted file.


**Q2.** Why is the commit record the last thing written in a journal transaction, and why does writing it require a flush barrier first?


**Answer:** The commit record's presence is the atomic marker that says "all the other log records for this transaction are valid and can be replayed." Writing it first would risk a crash that leaves a committed-looking transaction with missing or partial log entries, which recovery would incorrectly replay. The flush barrier ensures that all earlier log records are durably on disk before the commit record exists; only with that ordering does the commit record's presence reliably imply the transaction's log is complete.


**Q3.** What does fsck do on a journaled file system, and why is it much faster than on an unjournaled one?


**Answer:** On a journaled file system, fsck mostly just replays the journal — a sequential scan of a small region (often under 100 MB). It replays committed transactions and discards incomplete ones. It does not walk the entire inode table or verify every block pointer. Unjournaled fsck must walk the whole file system, which scales with disk size. On a 1 TB disk, unjournaled fsck can take hours; journaled recovery takes seconds.


**Q4.** Explain how ext3's "ordered" mode protects against a specific failure scenario that "writeback" mode does not.


**Answer:** In writeback mode, metadata is journaled but data writes are unordered relative to metadata commits. A file's inode can be committed (pointing at a newly-allocated block) before the data for that block is written. After a crash, the file's inode points at a block whose content is stale or garbage. Ordered mode forces data writes to complete *before* their metadata's journal commit, so after a crash, any metadata that claims data exists will actually have correct data backing it. The file might be missing an append (if the entire transaction didn't commit), but it will not contain silent garbage.


### Application Problems


**Q5.** A file system uses data journaling. Computing the write bandwidth: a user writes 1 GB of data. How many bytes are actually written to the disk, including all journal and checkpoint activity? Assume metadata overhead is negligible.


**Answer:** 2 GB. The 1 GB is first written to the journal (1 GB), then later checkpointed to its real location (1 GB). This 2× overhead is the reason data journaling is rarely the default. (Metadata journaling writes the data once to its real location and logs only the small metadata updates, so the overhead is under 10% typically.)


**Q6.** Design a group-commit scheme for a database whose workload is 10,000 small transactions per second, each needing fsync. Describe the algorithm and the trade-off.


**Answer:** A good sketch:


- Each transaction, after writing its log record, does *not* issue fsync immediately. It enqueues itself in a pending list.
- A single dedicated thread batches pending transactions: every T microseconds (e.g., 1 ms) or when N transactions have accumulated (e.g., 100), it issues one fsync covering all their log records.
- All batched transactions complete only after the fsync returns. Their return is delayed by up to T microseconds, but they share one fsync instead of 10,000 separate ones.


Trade-off: per-transaction latency rises by ~1 ms (waiting for the batch), but throughput can rise from ~100 txns/sec (on HDD) to several thousand because fsync calls are amortized. This is exactly what MySQL's `innodb_flush_log_at_trx_commit` controls and what every production database implements.


**Q7.** An LFS file system has run for six months on a 1 TB disk. The user has written a total of 2 TB over that time (most writes overwriting old versions). How much live data is on the disk, and what does the cleaner's workload look like?


**Answer:** Live data depends on how much was overwritten — but at most 1 TB (the disk size), and likely less (~500 GB if the working set is heavily rewritten). The log contains 1 TB of a mix of live data and stale versions. The cleaner must scan log segments, identify which blocks are still referenced by the current inode map, copy the live ones to the log's tail, and mark the old segment free. Its work is proportional to *stale* bytes, which on a rewrite-heavy workload is large. The cleaner's CPU and I/O cost is LFS's main performance risk — if cleaning can't keep up with writes, the log fills and new writes block.


**Q8.** Compare the disk write amplification of three approaches for a workload that updates 4 KB of data: (a) in-place overwrite, (b) metadata journaling (ext3 ordered), (c) copy-on-write (ZFS-style).


**Answer:**


- **In-place overwrite**: writes the 4 KB data block. ~4 KB.
- **Metadata journaling (ordered)**: writes the 4 KB data block, then writes log metadata (~1 KB) then checkpoints metadata (~1 KB). Total ~6 KB.
- **Copy-on-write**: writes a new 4 KB data block, then a new inode (4 KB — inodes live in 4 KB blocks in COW systems), then new directory block (4 KB), ..., up to the root. Depth of tree typically 3–5. Total 16–20 KB.


COW's write amplification is the largest but buys snapshot support and strong integrity (every block is checksummed and the root swap is atomic). Journaling pays modest amplification for safety. In-place pays nothing but loses consistency on crash.


### Think Deeper


**Q9.** Both write-ahead logging in databases and journaling in file systems solve "multi-step update that must survive a crash." In both cases the log is written *before* the data. Yet databases and file systems evolved mostly independently — DB research from the 1970s onward, FS research with journaling appearing in the 1990s. Why did the file system community take so long to adopt WAL, given that database researchers had already solved the problem?


**Answer:** This is a speculative question with several reasonable answers.


- Hardware changed. In the 1980s, HDDs were small (10s of MB) and fsck's cost was tolerable. In the 1990s, disks grew to GBs, fsck became impractical, and the industry needed an alternative. Necessity drove adoption.
- File systems have harder failure patterns than databases. A database controls all access through one engine; a file system is accessed concurrently by every program. File systems had to invent their own version of WAL that worked with the existing kernel interfaces.
- Backward compatibility. New file systems had to mount old disks. It's easier to retrofit than to redesign.
- Research diffusion. The systems community and database community had limited overlap until the 1990s. ACM SIGMOD and USENIX rarely shared papers then.


The best answer engages with two or three of these plausibly.


**Q10.** Argue for or against the following claim: "In ten years, all file systems will be log-structured, because SSDs are log-structured internally and any layer above them that does in-place updates is redundant."


**Answer:** A good argument for: flash's internal FTL already implements LFS. A host file system that writes in-place is making the FTL do extra work — it maps the "in-place" update to a new flash page anyway. A natively log-structured host file system matches the hardware and can coordinate with the FTL (via TRIM, zoned namespaces, or ZNS SSDs) to reduce double-garbage-collection overhead.


A good argument against: LFS was invented once, mostly failed once, and has succeeded commercially only in specialized contexts (Android F2FS, some storage appliances). Journaled file systems are good enough, well-understood, and entrenched. The write amplification gap between journaling and LFS, on modern NVMe SSDs with parallelism, is small — a few percent. The complexity of LFS (cleaner, inode map, checkpoint) is not worth it for a small win. Meanwhile, ZNS and direct-flash interfaces are moving toward letting database engines bypass the file system entirely for performance-critical paths, not toward making the file system more LFS-like.


The best answer notices that "log-structured" and "copy-on-write" share many properties, and that btrfs/ZFS/APFS are already something like log-structured for their metadata, even if they don't advertise it. The trajectory is not "LFS wins" but "the distinction blurs."

© Socratopia — socratopia.app← PreviousChapter 24. File System ImplementationNext →Chapter 26. Virtualization, Containers, and Distributed Systems•*Journaling won the 1990s engineering race while LFS won the conceptual one — and CoW file systems like ZFS and APFS quietly blended both ideas. Next time you call fsync and wonder why it's slow, you now know: it issues a flush barrier that drains the disk's entire write queue.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 26. Virtualization, Containers, and Distributed Systems


Twenty-five chapters ago, we began with a single promise: the operating system is the abstraction layer between bare metal and programs, and its job is to create illusions — of dedicated CPUs, of infinite memory, of reliable storage — on top of hardware that provides none of these things.


That was the OS of the 1990s and 2000s: one kernel running on one machine, multiplexing its resources among many user programs.


The OS of the 2020s looks different. Your laptop runs macOS, but the Python project you are developing also runs inside a Docker container on Linux, which itself may be running inside a Lima VM on macOS, which is hosted on an Apple M-series chip that virtualizes its own cores. Your work eventually deploys to AWS, where a Kubernetes cluster orchestrates containers across hundreds of machines, each of which is a VM on top of a hypervisor on top of physical hardware in a data center. Every layer uses OS concepts — isolation, scheduling, virtual memory, file systems, concurrency — and each layer adds new ones.


This closing chapter surveys three such layers built on top of the single-machine OS story we have told: **virtual machines**, which run a complete OS inside another OS; **containers**, which share one kernel among many isolated userlands; and **distributed systems**, where the abstraction is no longer "this machine's resources" but "the cluster's resources." All three are natural extensions of the concepts this book developed. The goal of the chapter is not to teach you Docker or Kubernetes — it is to show you that you already know most of what makes them work.


---


## 26.1 Why Virtualize Again?


Your laptop's OS already virtualizes. A process thinks it has its own CPU (Chapter 2), its own memory (Chapter 9), its own set of file descriptors (Chapter 23). Why, in 2026, do we run whole *operating systems* inside virtual machines? Why build a second layer of virtualization on top of the first?


Three reasons that each solved a different problem.


**Reason 1: Consolidation.** In the 1990s, server rooms filled with dozens of under-utilized machines — one for the mail server, one for the database, one for the web application. Each ran at ~10% CPU utilization. Running them as VMs on one physical machine let the one machine approach 100% utilization, saving cost and cooling. VMs gave consolidation without making the programs trust each other — each VM sees a whole OS and can't touch the others' files or memory.


**Reason 2: Fleet management.** A cloud provider needs to rent out compute in standard units: "give me a machine with 4 cores and 16 GB of RAM." Those units are VMs. The provider's actual hardware might be a 64-core server with 1 TB of RAM; a VM is a slice of it that the customer controls as if it were a real machine. The VM boundary is the security boundary between tenants.


**Reason 3: Portability.** A VM image can be moved. A VM running on one physical server can be suspended, transferred as a file to another physical server, and resumed. The guest OS never notices. This is the basis of live migration, which cloud providers use to move VMs off servers that need maintenance — without downtime.


To make all three work, the hypervisor — the software that runs VMs — must convince each guest OS that it is running on real hardware. That is a classical virtualization problem, and it has a classical answer.


---


## 26.2 How a Hypervisor Works


The hypervisor sits where the kernel used to sit: in the most privileged mode of the CPU. Each guest OS runs one level less privileged than it would on real hardware. When a guest OS tries to execute a privileged instruction — reading control registers, modifying page tables, changing interrupt masks — the CPU traps into the hypervisor, which simulates the instruction and returns control to the guest.


That is the CPU virtualization story. It extends Chapter 5's separation of user mode and kernel mode to three modes: user, kernel (guest), and hypervisor. Modern CPUs (Intel VT-x, AMD-V, ARM VHE) add hardware support for this third mode, making it cheap. Without hardware support, VMware and early Xen used binary translation or paravirtualization — techniques that worked but had substantial overhead.


Memory virtualization is more subtle. The guest OS maintains page tables (Chapter 11) mapping guest virtual addresses to what it believes are physical addresses. But those guest "physical" addresses are themselves virtual from the hypervisor's perspective; they must be translated to real physical addresses. The naïve solution is a software-managed shadow page table — slow. The hardware solution is **nested paging**: the CPU does two translations on every memory access, guest-page-table and then hypervisor-page-table, all in hardware. This is a direct extension of Chapter 13's multi-level page tables, with one more level that happens to be invisible to the guest.


I/O virtualization is the trickiest. The hypervisor presents virtual disks and virtual network cards to the guest. When the guest issues a disk write, the hypervisor intercepts it and forwards to real storage. Efficient I/O virtualization uses **paravirtualized drivers** (virtio), where the guest's driver is explicitly aware it's talking to a hypervisor and uses a shared-memory ring buffer instead of pretending to program a PCI device. The guest's virtio driver knows the hypervisor will see its ring buffer writes. This removes the trap-and-emulate cost for I/O.


---


**Pattern.** Virtualization is a second, lower-level OS. The techniques from earlier chapters — trap-based privilege separation, multi-level page tables, shared memory rings for efficient I/O — compose into the hypervisor. The interface the hypervisor exposes to guests is *close to* the hardware interface, not identical, because the hardware interface was never designed for efficient virtualization.


---


## 26.3 Containers: Kernels Are Expensive, Let's Share One


VMs are heavy. Each VM runs a full OS — kernel, init, services, multiple gigabytes of memory just for the OS itself. A machine can run a few dozen VMs, not thousands. For hosting thousands of small services, you want lighter isolation.


**Containers** are that lighter isolation. A container runs a process (or process tree) inside isolated namespaces, but on the *host's kernel*. There is only one kernel running on the machine. Each container sees its own process list, its own file system, its own network interfaces — but these are illusions built by the host kernel out of **namespaces** and **cgroups**.


Namespaces partition kernel resources so each container sees only its own. The Linux kernel has grown its namespace set gradually; as of the 6.x series the full list is:


- **Mount namespace** (Linux 2.4.19, 2002): the container sees its own root filesystem, mounted from an image.
- **UTS namespace** (2.6.19, 2006): the container can set its own hostname and NIS domain name.
- **IPC namespace** (2.6.19, 2006): System V IPC and POSIX message queues are isolated.
- **PID namespace** (2.6.24, 2008): processes inside the container see only their own processes. `ps` shows the containerized process tree; the container's first process is PID 1 inside the namespace.
- **Network namespace** (initial 2.6.24; completed 2.6.29, 2009): the container gets its own network interfaces, routing table, iptables rules, and sockets; the host typically creates a veth (virtual Ethernet) pair to connect the container outward.
- **User namespace** (3.8, completed 3.11–3.12): user IDs inside the container can differ from those outside; a container can run as "root" while being an unprivileged user on the host.
- **Cgroup namespace** (4.6, 2016): hides the host's cgroup hierarchy from the container — the container sees the root of its cgroup tree as "/", so paths inside match the container's view.
- **Time namespace** (5.6, 2020): the container can have its own `CLOCK_MONOTONIC` and `CLOCK_BOOTTIME` offsets — useful for live-migrating containers whose uptime must appear continuous across a host switch.


All eight are composable: a container is created by calling `clone(2)` or `unshare(2)` with the union of flags for the isolations you want. Most runtimes (Docker, Podman, runc, containerd) enable the first six by default and opt into cgroup/time namespaces based on configuration and kernel support.


Cgroups limit resource usage.


- CPU cgroup: max share of CPU time (or fixed slice).
- Memory cgroup: max memory use; exceeding it triggers OOM-kill inside the container.
- Block I/O cgroup: max IOPS and bandwidth.
- Network classifier: for traffic-shaping by container.


A container is "a process (tree) running with namespace isolation and cgroup limits." Everything a container is, you can construct manually on Linux with `unshare(2)`, `clone(2)`, and `setns(2)`. Docker and its descendants are convenient wrappers around these kernel primitives plus an image format (a stack of filesystem layers) and a packaging story.


---


### How containers relate to the kernel/user-mode boundary


A container is userland only. Inside the container, system calls go to the host kernel. There is no second kernel. This is why containers can share a machine cheaply: the kernel is paid for once.


This is also why a single kernel bug can compromise every container on the machine. A VM has two kernels (guest + hypervisor), so a guest-kernel exploit only lets you out of the guest into the hypervisor, which is a smaller surface. A container has one kernel, so a kernel exploit is full compromise of the host. This is the security trade-off: containers are lighter but less isolated than VMs.


Production systems address this by running containers inside VMs — "defense in depth." A Kubernetes cluster on AWS is containers inside EC2 VMs inside a Xen-like hypervisor inside real hardware. Four layers of isolation. Each layer adds some cost and some safety.


---


**Pattern.** Containers are not a new invention — they are **selective sharing**. The host kernel is shared (cheap); the userland is isolated via namespaces (safe enough for most applications). Compare with VMs, which share *only the hardware* and must therefore replicate the kernel many times over.


**Definition:** A **container** is a group of processes isolated by kernel namespaces (PID, mount, network, IPC, UTS, user) and resource-limited by cgroups, running on the host kernel. A **virtual machine** is a guest OS running on a hypervisor, with its own kernel.


---


## 26.4 What Containers Inherit from This Book


Almost everything a container does, you have read about in earlier chapters.


**Chapter 2–4 (processes and scheduling).** Containers are scheduled by the host kernel's CFS (Completely Fair Scheduler), just like any other process group. Cgroups integrate with the scheduler to enforce share or quota.


**Chapter 9–13 (address space, paging).** Each container's processes have their own address spaces, as always. Page tables are per-process. Memory cgroups account the resident set per container and enforce limits.


**Chapter 14 (page faults and swapping).** A container that exceeds its memory limit has two choices, configurable per cgroup: swap its pages (like any other process under memory pressure) or OOM-kill a process inside the container.


**Chapter 16–21 (concurrency).** Threads inside a container are plain kernel threads. They share the same locking and scheduling as any other thread. Nothing special.


**Chapter 22–25 (storage).** Container images are stacks of filesystem layers. A "copy-on-write" filesystem (overlayfs, usually) combines a read-only base image with a writable layer. The concept is directly from Chapter 25's COW discussion.


**Chapter 23 (file descriptors, fork/exec).** Containers start by `clone()` with namespace flags, and then `exec()` the container's entrypoint. The same primitives that create shell pipelines create containers.


If you understand the first twenty-five chapters of this book, you already understand what a container is. Docker's marketing makes it sound new; the primitives are Unix from the 1970s, combined carefully.


---


### From local to global: the same mechanisms at every scale


The lineage above is worth stating more carefully, because it is what makes modern cloud infrastructure explicable in terms of single-machine mechanisms. Each column below is one recurring theme of the book; each row is a scale at which the theme reappears with a different name.


| Theme from this book | On one process | On one machine | Within one container | Across a cluster |
|---|---|---|---|---|
| **Scheduling fairness** (Ch. 5–8) | — | CFS red-black tree, weight = nice | CFS with cgroup weights capping share | Kubernetes scheduler placing pods by resource requests |
| **Memory isolation &#x26; sharing** (Ch. 9–14) | Address space + paging | Page tables per process | Memory cgroup accounting + OOM scope | Distributed cache (Redis, shared memory service) |
| **Concurrency** (Ch. 16–21) | Locks, CVs, semaphores | Kernel-level futex, RCU | Same — threads are plain kernel threads | Paxos/Raft — consensus replaces the mutex |
| **Durability** (Ch. 22–25) | fsync barrier | Journaling / CoW file system | overlayfs on top of a journaled FS | Quorum writes, chain replication |
| **Naming &#x26; isolation** (Ch. 23) | File descriptors | inode + directory | mount + PID + user namespaces | DNS + service mesh endpoints |
| **Privilege boundaries** (Ch. 1, 4) | User vs kernel mode | Syscall trap | seccomp + capabilities inside container | mTLS + network policies between services |


A concrete pipeline illustrates the reuse. When you run `kubectl apply -f pod.yaml`:


1. The cluster scheduler picks a node — same decision as *which runqueue does this process go on?* (Ch. 8), just with the runqueue being a machine.
2. The node's kubelet calls `runc`, which calls `clone(2)` with namespace flags — creating the PID/mount/net/… namespaces from the list above.
3. Inside the container, the process is scheduled by that machine's CFS, exactly the algorithm from Chapter 7, with cgroup weights reflecting the pod's CPU request.
4. Writes go to overlayfs, which layers a writable volume on the image's read-only layers — a copy-on-write file system (Ch. 25) built out of the kernel's existing CoW primitives.
5. `fsync` in the container triggers a flush barrier on the host's underlying disk, same mechanism as Ch. 25's ordering discussion.
6. If the container exceeds its memory cgroup, the kernel runs the memory reclaim path (Ch. 15) and, if necessary, OOM-kills — the same code path as a non-containerized process under memory pressure.


No step in this list is a *new* mechanism; each one is a specific earlier chapter's idea, wrapped and composed. The cloud is, in the most literal sense, the book we just read — indexed by name and hired out by the hour.


---


## 26.5 Distributed Systems: When One Machine Is Not Enough


A single machine has limits. Its CPUs cap at a few dozen (hundreds, on high-end servers). Its memory caps at a few TB. Its storage caps at a few dozen TB. Its network cap is whatever a single NIC supports. And crucially: a single machine can fail, and if all your state is on it, your service is down.


Above a few thousand requests per second and a few TB of data, you must run on many machines. This is the domain of **distributed systems**, where the OS metaphor stretches from "this machine's resources" to "the cluster's resources." The same concepts apply, but with sharper costs.


**Processes** → nodes. Each machine in the cluster runs many processes; a coordinator (Kubernetes, Mesos, Borg) schedules them across machines. Scheduling decisions now include node locality, data proximity, and failure domains.


**Memory** → distributed caches (Redis, Memcached) and shared memory services. The "address space" is network-addressable: `redis.get(key)` is the new `load` instruction. Latencies jump from nanoseconds to milliseconds.


**File systems** → object stores (S3, GCS) and distributed file systems (HDFS, Ceph). An `open("/data/image.jpg")` becomes `s3.get("bucket", "image.jpg")`. The semantics change too: object stores are eventually consistent, not strictly consistent like a local file system.


**Concurrency** → consensus protocols. On one machine, a mutex provides consensus (only one thread holds the lock). Across machines, consensus is harder: nodes can fail, messages can be lost, clocks disagree. Protocols like Paxos and Raft replace `pthread_mutex_lock` as the primitive for coordinated state.


**Durability** → replication. On one machine, `fsync` pushes a byte to one disk. In a cluster, durability means the byte is on multiple machines' disks, usually across failure domains (different racks, different data centers). Replication protocols (chain replication, quorum writes) do this while handling node failures.


**The illusion of one system.** The distributed layer tries, and partly succeeds, to make the cluster look like one big machine. Kubernetes advertises "you just say 'run this container with these resources' and we'll figure out where." S3 advertises "your files, durably stored, accessible from anywhere." The underlying reality — that every operation is a message over an unreliable network — leaks through in specific ways: tail latency, split-brain partitions, stale reads, retries, idempotency keys. Building on top of distributed systems is building on top of leaky abstractions, and the leaks are the subject of a different book.


---


### The speed-of-light tax


Signal in a copper wire travels about 20 cm per nanosecond. A round trip inside one building is ~1 µs. Across a data center: ~100 µs. Across the continent: ~30 ms. Across the planet: ~200 ms.


These numbers are the hard floor on distributed systems latency. No amount of clever engineering beats the speed of light. Architects work *around* the tax: replicate data close to users (CDNs), do computation near the data (edge computing), serve stale data where possible (caching), and design APIs to minimize round trips. The entire architecture of a large-scale system is shaped by these propagation delays.


Compared to Chapter 22's disk latencies — 0.1 ms for SSD, 10 ms for HDD — the network is faster than HDD within a data center and slower than SSD across continents. The ordering of "where to put your data" is no longer "memory above disk" but "memory above local SSD above same-rack SSD above same-data-center SSD above other-region SSD above tape." And the cost structure reflects it.


---


**Pattern.** Every OS abstraction has a distributed-systems cousin. Local CPU scheduling → cluster scheduler. Local file system → object store. Local mutex → distributed consensus. Local fsync → replication quorum. The cousin is slower, less consistent, and more failure-prone — but it scales, which is the only thing that matters beyond one machine's limits.


---


## 26.6 What This Book Did Not Cover


Honesty requires a list.


*Security.* Capability systems, SELinux, hardware enclaves (SGX, TrustZone), sandboxing, modern exploit mitigations (ASLR, CET, PAC). A full book by itself.


*Real-time OS design.* The OS for a pacemaker or an aircraft cannot use CFS; it needs bounded latency. RTOSes (VxWorks, QNX, FreeRTOS) have different scheduling, memory, and locking disciplines.


*Formal verification.* seL4 is a microkernel mathematically proven correct. The proof is 200,000 lines of Isabelle/HOL. Whether the future of kernels is verified kernels is an open question.


*Heterogeneous compute.* GPUs, TPUs, FPGAs. The OS's job becomes scheduling work across dramatically different accelerators with their own memory, their own ISA, and their own synchronization primitives.


*Kernel bypass.* DPDK, io_uring, RDMA. When the kernel's overhead is the bottleneck, applications can talk almost directly to hardware, turning the kernel into an out-of-the-way setup-and-teardown service. This is where high-performance storage and networking are headed.


Each of these is an active research area with deep literature. This book prepared you to read that literature.


---


## 26.7 What to Take Away


Twenty-six chapters is a lot. The book's core claim, stated as compactly as possible:


*Operating systems exist because programs need illusions that hardware does not provide. The three central illusions — a private CPU, a private address space, and a persistent file — are achieved by three mechanisms — scheduling, paging, and file systems — each of which has internal structures (ready queues, page tables, inodes) and each of which must be designed to work under concurrency (locks, atomic instructions, journaling) and failure (swap, page faults, crash consistency).*


Every layer on top of the kernel — virtual machines, containers, databases, distributed systems — reuses these mechanisms or builds directly analogous ones. A container's filesystem is copy-on-write; a database's transaction log is write-ahead logging; a distributed system's consensus protocol is a mutex for a network of uncertain participants. You are now equipped to read these systems, see the same patterns reappearing, and recognize when a new paper or product is reinventing something that has been well-understood for fifty years.


Thank you for reading. The rest of the learning is reading actual source code. Start with a real OS — xv6 is tiny and teachable, Linux is big and real, L4 is small and fast, Redox is written in Rust. Pick one, read its scheduler, read its VM subsystem, read its file system. Everything you read here will be there, usually with a different name and a concrete implementation, sometimes with a clever twist the book did not prepare you for. That is what makes reading systems code satisfying: you arrive with a vocabulary, and the code teaches you the pronunciations.


---


## 26.8 Exercises


### Concept Check


**Q1.** State one concrete reason a cloud provider might run your container inside a VM even though the container alone would give the resource isolation needed.


**Answer:** Security isolation. A container shares the host kernel with every other container on the machine. A kernel exploit from one container compromises the others. A VM has its own kernel, so a kernel exploit only compromises the guest OS, not the hypervisor or other guests. Cloud providers add the VM layer as a defense-in-depth boundary between tenants.


**Q2.** Explain why nested paging is necessary for efficient memory virtualization, referring back to the multi-level page tables of Chapter 13.


**Answer:** The guest OS maintains normal multi-level page tables that map guest-virtual to guest-physical addresses. But guest-physical addresses are not real addresses — they must be translated to host-physical by the hypervisor. Without nested paging, the hypervisor must maintain a shadow page table that combines both mappings, and update it on every guest page-table change — very expensive. Nested paging lets the hardware do both walks in one shot: the CPU's MMU traverses the guest's page tables and then the hypervisor's page tables, composing the two translations without software intervention. This is the same multi-level walk from Chapter 13, with one more level stacked underneath.


**Q3.** What is the relationship between a Linux cgroup and the scheduling policies of Chapter 4?


**Answer:** A cgroup attaches to the CPU scheduler and constrains how much CPU time the processes in that cgroup may consume, as a share (relative priority) or a quota (absolute limit per period). The scheduler still makes the moment-to-moment decisions about which thread to run — CFS or similar — but cgroups bound what groups of threads can collectively receive. Cgroups are how containers get their fair (or capped) share of CPU without the scheduler knowing anything about containers specifically.


**Q4.** Why is S3 described as "eventually consistent" while a local file system is described as "strictly consistent"?


**Answer:** S3 stores objects across many servers with replication. When you PUT an object, the write reaches one server first, then propagates to others. A GET issued immediately after might land on a server that hasn't yet received the update and return the old version. Eventually — usually within milliseconds, but not guaranteed — all replicas converge. A local file system has one source of truth (local disk) and one set of caches coordinated by one kernel; a read after a write sees the write. The distributed replicated storage gives up strict consistency to tolerate server failures and geographic distribution. (Note: S3 became strongly consistent in 2020, by doing more coordination per write. The trade-off always exists; Amazon chose to pay the coordination cost.)


### Application Problems


**Q5.** A developer runs a Python service inside a Docker container with a memory cgroup limit of 512 MB. The Python process allocates 600 MB. What happens, and what does the developer see?


**Answer:** The cgroup's memory usage exceeds the limit. Linux's OOM killer is invoked *within the cgroup* (not at the system level) and kills a process inside the container — typically the Python process itself, since it's the largest memory user. The container exits with an error code indicating OOM. From the developer's perspective, their Python service crashes with no stack trace; `docker logs` shows "Killed," and the container's exit code is 137 (128 + SIGKILL). Monitoring systems flag this as "OOMKilled" and the developer must either raise the memory limit or reduce memory use.


**Q6.** Describe how you would build a simple container manually on Linux using only `clone`, `unshare`, `mount`, and `chroot`, without using Docker. What namespaces would you create and why?


**Answer:** A reasonable sketch:


- Call `clone()` with flags `CLONE_NEWPID | CLONE_NEWNS | CLONE_NEWNET | CLONE_NEWUTS | CLONE_NEWIPC | CLONE_NEWUSER` to create a child in its own namespaces.
- In the child, set the hostname via `sethostname()`.
- Mount a fresh `/proc` (so that `ps` inside the child sees only its own processes, not the host's).
- `chroot()` (or better, `pivot_root()`) into a prepared rootfs directory that contains a minimal `/bin`, `/lib`, `/usr`.
- Optionally configure the network namespace by setting up a `veth` pair between the container and the host.
- `exec()` the container's entrypoint (e.g., `/bin/bash`).


Namespaces chosen: PID (process visibility), mount (root filesystem), network (network isolation), UTS (hostname), IPC (System V isolation), user (UID mapping so root in container ≠ root on host). This is essentially what `docker run` does, minus image management, logging, and the daemon.


**Q7.** Argue why a serverless platform (AWS Lambda, Google Cloud Functions) chooses a mix of micro-VMs (Firecracker) over plain containers, given that both provide isolation.


**Answer:** Serverless runs arbitrary user code at high density — many thousands of functions per machine. The tenants are completely untrusted: anyone with a free-tier account can upload code. A single kernel shared among thousands of untrusted tenants is a security nightmare; one kernel bug gives any user access to anyone else's function.


Firecracker (and Kata Containers, gVisor) give each function its own stripped-down kernel in a lightweight micro-VM that boots in under 125 ms and uses only a few MB of memory. This restores the strong VM-style isolation boundary without paying full VM startup and memory cost. The density is lower than plain containers but much higher than classical VMs, and the security model is much stronger than containers. For a serverless provider, the trade-off heavily favors micro-VMs.


**Q8.** A distributed database has three replicas of every record, writing to two of three before confirming a write (a "quorum write"). Compare the durability of this scheme to a single-machine `fsync`, and explain what the distributed scheme gains and loses.


**Answer:** `fsync` on a single machine makes the write durable against kernel crashes and power loss — as long as the disk honors the flush. But the single disk is a single point of failure: disk corruption, controller failure, fire in the server room, all kill the data. Quorum write to 3 machines survives any one machine's total loss; with 3 replicas in 3 different buildings it even survives building loss.


What the distributed scheme loses: latency. `fsync` on SSD is ~0.1 ms; quorum write round trip is ~1–2 ms in a data center, ~30 ms cross-region. Throughput: the machines must coordinate, and a slow replica becomes a bottleneck. Consistency: if a network partition isolates one replica, the system must choose between continuing (and letting the isolated replica serve stale data) or pausing (losing availability).


The distributed scheme buys durability against far more failure modes; it pays in latency, throughput, and complexity. For most data this is the right trade — and it is why "fsync + single disk" is rarely a valid durability plan for important data in 2026.


### Think Deeper


**Q9.** A recurring argument in OS research is: should new features go in the kernel (safe, shared, hard to evolve) or in userland libraries above a minimal kernel (flexible, fast to evolve, potentially less safe)? Containers pushed a lot of functionality into the kernel (namespaces, cgroups); unikernels push it the other way (the application *is* the OS). Argue which direction you think will dominate in the 2030s, and what concrete hardware or software trend supports your position.


**Answer:** A "kernel-ward" argument: security is the dominant constraint. Sandboxing and isolation require the kernel to be authoritative about what processes can do. As hardware becomes more complex (accelerators, persistent memory, programmable NICs), the kernel is the only place that can safely arbitrate. Rust-in-kernel and verified microkernels make it feasible to add more kernel functionality without adding more bugs.


A "userland-ward" argument: kernel evolution is slow (years), and modern workloads need fast iteration. io_uring, DPDK, and RDMA each pushed performance-critical paths into userland, dramatically reducing kernel overhead. Unikernels (single-address-space OSes baked into one binary) take this to the logical extreme. With VM isolation below unikernels, security is handled at the hypervisor layer, and the "kernel" becomes a library.


A credible answer points to real trends: Linux's io_uring replaces much of the syscall interface; eBPF puts user-defined programs into the kernel's fast path; AWS Nitro moves hypervisor functionality into dedicated hardware. The trend is not "kernel vs userland" but "the boundary is shifting and fragmenting" — parts of what was in the kernel move out (via io_uring, io_liburing, DPDK), and parts of what was in userland move in (via eBPF, sandbox helpers, Wasm-in-kernel experiments).


**Q10.** This book started with a concurrent process example, continued through paging and file systems, and ended with containers and distributed systems. Identify one concept from the earliest chapters that you now see, in hindsight, as the foundation that made later chapters possible. Explain the connection.


**Answer:** This rewards thoughtful reflection. A strong candidate: **the kernel/user mode separation from Chapter 5**. Every abstraction this book introduced depends on the kernel being able to make promises the user cannot violate. Memory isolation (Chapter 9) works because user code cannot edit page tables. File permissions (Chapter 23) work because user code cannot forge credentials. Hypervisors (Chapter 26) work because guest kernels trap when they try to execute privileged instructions. Containers (Chapter 26) work because the kernel mediates namespace access.


The CPU's mode bit is a tiny piece of hardware — a single bit, changed by specific instructions under controlled conditions. On that one bit, every layer of isolation in every OS and every cloud platform is built. Remove the mode bit and almost nothing in this book works.


Another strong candidate: **the syscall boundary from Chapter 3**. Every abstraction is a service provided across the syscall boundary. Designing that boundary well — narrow enough to audit, wide enough to be useful — is what makes an OS a coherent object. It is also what lets containers work: a container is defined by controlling *what happens at the syscall boundary* (seccomp, namespaces). Distributed systems repeat this pattern at a different scale: every well-designed cluster has a small set of "syscalls" (S3's API, Kubernetes' API) that constitute its boundary.


Either answer (or another) is acceptable if it identifies a foundational concept and traces its reuse through the chapters' later material.


---


*Here ends the book.*


---


*This book is AI-generated and published on [Socratopia](https://socratopia.app) for personal learning only. © SocraLab LLC in the selection, arrangement, and compilation. The content is provided "as is" without warranty of accuracy, completeness, or originality, and SocraLab LLC disclaims all liability for errors or third-party intellectual property claims. Redistribution or commercial use requires written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousChapter 25. Crash Consistency — Journaling and Log-Structured File Systems•*From chapter 1's process that thinks it owns the CPU to this chapter's container that thinks it owns the kernel, the OS has always been in the business of manufacturing illusions. You now know how those illusions are built — mode bits, page tables, inodes, journals — each one a carefully engineered boundary.

Download FreeSocratopia · No reading required · No language barrier

---