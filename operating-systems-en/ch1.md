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