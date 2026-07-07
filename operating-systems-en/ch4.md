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