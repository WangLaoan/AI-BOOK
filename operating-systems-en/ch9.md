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