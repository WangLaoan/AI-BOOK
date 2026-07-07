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