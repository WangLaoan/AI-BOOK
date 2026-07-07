# Chapter 6: What Is an ISA — A Reference ISA Taught Properly (RISC-V)


The CPU we built in Chapter 5 executes a specific set of instructions in a specific encoding. That set, with its encoding rules and behavioral semantics, is what we call an Instruction Set Architecture: an **ISA**. The ISA is the contract between the hardware and everything above it: compilers, assemblers, operating systems, applications. It says, "if you give me bits of this shape, I will perform this operation and produce that effect."


A good way to misunderstand ISAs is to think of them as descriptions of how a CPU works. They are not. An ISA describes what a CPU *appears* to do from the outside, when observed by software. Many different microarchitectures (the actual silicon implementations) can satisfy the same ISA contract. A 2026 Intel Raptor Lake core and a 1989 Intel 80486 both implement (different versions of) the x86 ISA, but their microarchitectures differ in essentially every detail. The ISA is the interface; the microarchitecture is the implementation.


This chapter is the first half of the ISA story. We teach RISC-V, the open-source, modern, modular, clean ISA that has become the standard pedagogical example and a serious commercial contender besides. Chapter 7 covers the two ISAs you'll actually encounter at work (x86 and ARM). The point of teaching RISC-V first is that its design choices are visible and rational; you can see why each one was made. x86, by contrast, has decades of accreted scar tissue that obscures the underlying logic, and ARM falls between the two extremes.


By the end of this chapter, you will be able to decode a RISC-V instruction word by hand, name the register-convention conventions and the privilege rings, and identify which RV extensions (M, A, F, D, C, V) provide which capabilities. Most importantly, you will understand the distinction between ISA, microarchitecture, and implementation — three different things that programming-culture loose talk often conflates.


## 6.1 What an ISA is and isn't


An ISA specifies:


1. **The instruction set**: a list of operations the CPU performs, named and given semantics.
2. **The encoding**: how each instruction is represented in bits.
3. **The register set**: how many registers, their widths, their conventions (general-purpose vs special).
4. **The memory model**: how loads and stores interact with each other and with caches (covered in Chapter 15).
5. **The address space**: the virtual address layout, page sizes, privilege rings (covered in Chapter 14).
6. **Exception and interrupt semantics**: how the CPU enters and leaves exceptional modes.
7. **System-mode interfaces**: how an OS controls the hardware (covered in Chapter 27).


An ISA does *not* specify:


1. **Pipeline depth.** The same ISA can be implemented in a 5-stage pipeline or a 19-stage pipeline.
2. **Cache hierarchy.** The same ISA runs on a CPU with no cache (a microcontroller) or with three cache levels totaling hundreds of megabytes.
3. **Issue width.** The same ISA can run on a 1-wide in-order core or an 8-wide out-of-order superscalar.
4. **Branch prediction strategy.** A processor can predict branches statically or dynamically with any predictor topology.
5. **Out-of-order execution.** The ISA is silent on whether the CPU executes instructions in program order or reorders them internally.
6. **Speculation.** Whether the CPU speculates past unresolved branches or memory accesses is a microarchitectural choice.
7. **Power management.** Voltage and frequency scaling, sleep states, thermal throttling — none of this is in the ISA.


This separation is what allows the same ISA to span the range from tiny microcontrollers (consuming microwatts) to massive server CPUs (consuming hundreds of watts). The hardware vendor decides how to implement the contract; software written to the contract works on every implementation.


### Definition: ISA vs microarchitecture


An **ISA** (Instruction Set Architecture) is the *contract* between hardware and software: the set of instructions, their encodings, register conventions, memory model, and exception semantics.


A **microarchitecture** is the *implementation* of an ISA: the specific organization of pipelines, caches, branch predictors, execution units, and the rest of the hardware that makes the contract a reality.


In plain language, *the ISA is what software sees; the microarchitecture is what the silicon designers actually build*. Many microarchitectures can implement the same ISA. The same microarchitecture cannot implement multiple ISAs without major effort (though some chips do, with translation layers — Apple's Rosetta 2 dynamically translates x86 instructions to ARM, for instance).


### Definition: Implementation


An **implementation** is a specific microarchitecture instantiated on specific silicon. Multiple implementations can share a microarchitecture (e.g., the same Skylake design produced on different process nodes), and multiple chips can be the same implementation differentiated only by binning, clock speeds, or feature fusing.


The three terms form a hierarchy: ISA → microarchitecture → implementation. RISC-V (the ISA) → SiFive U54 (a microarchitecture) → a specific SoC shipping the U54 (an implementation). Confusing these three is a common source of imprecise discussion; in this book we'll keep them separate.


## 6.2 Why RISC-V


Several factors make RISC-V the right teaching ISA for this book.


**It is open.** The RISC-V specification is published openly by RISC-V International. Anyone can implement it, modify it, or build derivative IP without licensing fees. This is not true of x86 (proprietary to Intel and AMD) or ARM (licensed to implementers by ARM Holdings, with substantial fees). Openness means that the spec is fully readable, the design rationale is documented in published proceedings, and academic and commercial implementations are both freely available.


**It is modular.** RISC-V is structured as a base integer ISA (RV32I or RV64I, depending on register width) plus standard extensions (M for multiply, A for atomics, F for single-precision float, D for double-precision float, C for compressed encoding, V for vector). An implementation can pick the extensions it needs. A small embedded core might be RV32I only; a server core would be RV64GC (where G = IMAFD, "general," and C is the compressed extension). The modularity lets one specification serve everything from sensor microcontrollers to data-center CPUs.


**It is clean.** RISC-V was designed in the 2010s with the explicit goal of avoiding the historical mistakes of x86 and ARM. The encoding is regular (a few formats, with consistent field positions across formats). There are no condition codes (a 1970s feature that complicates out-of-order execution). There is no delay slot (a 1980s feature that complicates pipelining). There is no segmented memory (a 1970s feature x86 still carries). The result is an ISA that compilers find easy to target, decoders find easy to parse, and microarchitects find easy to extend.


**It is modern.** The 64-bit base (RV64I) is the default for modern systems; 32-bit (RV32I) is for embedded use. Vector support (the V extension) is designed for both SIMD-style and length-agnostic ("scalable vector") use, anticipating ARM SVE's lessons. Atomic primitives (the A extension) are designed for modern multicore systems. The privileged spec is designed for hypervisors and virtualization from the ground up.


**It is the future, plausibly.** As of 2026, RISC-V is shipping in significant volume across embedded (microcontrollers, IoT), specialized (Tenstorrent's AI accelerators use RISC-V cores; SiFive's Performance series; certain ARM-alternative customers), and increasingly in application processors. Whether RISC-V will displace ARM or x86 in their core markets is uncertain, but it has secured a permanent role as the third major ISA, and its open nature makes it the natural teaching example regardless of commercial trajectory.


## 6.3 The RV32I base instruction set


RV32I (the 32-bit base integer ISA) has **40 base instructions** in the ratified spec; with the Zicsr (CSR access) and Zifencei (fence) extensions folded in, the working set is ~47, which is the count people often quote. We'll cover them by category. RV64I (the 64-bit base) adds a small number of width-doubled variants of the base instructions plus some 32-bit subword operations; the structure is the same.


### Register set


RV32I has 32 general-purpose registers, named `x0` through `x31`, each 32 bits wide. Special properties:


- **x0** is hardwired to zero. Writes are silently discarded.
- All other registers are general-purpose; the hardware does not distinguish them.


Programmer convention (per the RISC-V ABI) assigns roles to specific registers:


| Register | ABI name | Role |
|---|---|---|
| x0 | zero | Constant zero |
| x1 | ra | Return address |
| x2 | sp | Stack pointer |
| x3 | gp | Global pointer |
| x4 | tp | Thread pointer |
| x5-x7 | t0-t2 | Temporaries (caller-saved) |
| x8 | s0/fp | Saved register / frame pointer |
| x9 | s1 | Saved register |
| x10-x11 | a0-a1 | Function arguments / return values |
| x12-x17 | a2-a7 | Function arguments |
| x18-x27 | s2-s11 | Saved registers (callee-saved) |
| x28-x31 | t3-t6 | Temporaries (caller-saved) |


The hardware does not enforce these roles; the assembler, compiler, and ABI documentation do. A program that ignores the convention will fail to interoperate with the standard library and OS, but the silicon doesn't care.


### Caller-saved vs callee-saved


"Caller-saved" means: if a function call (a `jal` or `jalr`) might clobber this register, and the caller needs the value preserved, the caller must save it (typically to the stack) before the call. "Callee-saved" means: the called function promises to preserve this register; if it needs to use the register, it must save the old value and restore it before returning.


The split exists to balance the cost of saving across call boundaries. If every register were callee-saved, short leaf functions (that use only a few registers) would still have to save and restore all 32 registers, an enormous overhead. If every register were caller-saved, deep call chains would force the caller to save every register before every call, also expensive. The split, typically about half-half, minimizes the average save/restore traffic across realistic workloads.


The ABI also specifies where function arguments go (in `a0`-`a7`, on the stack if more arguments than registers), where return values come back (in `a0`-`a1`), and where the return address is stored (in `ra`, which `jalr` consults). Together, these conventions allow code compiled by different compilers (or even hand-written assembly) to call each other reliably.


### Instruction categories


**Integer arithmetic.**


- `add rd, rs1, rs2`: rd = rs1 + rs2 (signed; overflow wraps, no exception).
- `sub rd, rs1, rs2`: rd = rs1 − rs2.
- `addi rd, rs1, imm`: rd = rs1 + sign_extend(imm). 12-bit immediate.
- `lui rd, imm20`: rd = imm20 &#x3C;&#x3C; 12 (loads a 20-bit immediate into the upper 20 bits of rd, with low 12 bits = 0). Used to construct large constants together with `addi`.
- `auipc rd, imm20`: rd = PC + (imm20 &#x3C;&#x3C; 12). Used for position-independent code.


**Bitwise logical.**


- `and rd, rs1, rs2`, `or rd, rs1, rs2`, `xor rd, rs1, rs2`.
- `andi rd, rs1, imm`, `ori rd, rs1, imm`, `xori rd, rs1, imm`.


**Shifts.**


- `sll rd, rs1, rs2`: rd = rs1 &#x3C;&#x3C; (rs2 &#x26; 0x1F). Shift left logical.
- `srl rd, rs1, rs2`: rd = rs1 >>logical (rs2 &#x26; 0x1F). Shift right logical (zero-fill).
- `sra rd, rs1, rs2`: rd = rs1 >>arithmetic (rs2 &#x26; 0x1F). Shift right arithmetic (sign-extend).
- `slli`, `srli`, `srai`: immediate-shift variants. The shift amount is the low 5 bits of the immediate.


**Comparison (set if less).**


- `slt rd, rs1, rs2`: rd = (rs1 &#x3C; rs2 signed) ? 1 : 0.
- `sltu rd, rs1, rs2`: rd = (rs1 &#x3C; rs2 unsigned) ? 1 : 0.
- `slti rd, rs1, imm`, `sltiu rd, rs1, imm`.


Note: RISC-V has *no condition flags*. Comparison is performed by SLT-family instructions that materialize the boolean result in a register. Branches then test that register. This is a deliberate departure from x86 and ARM (both of which have condition flags) and simplifies out-of-order execution considerably (no implicit flag-register dependency to track).


**Memory access (loads and stores).**


- `lb`, `lh`, `lw`: load byte, halfword, word. Sign-extended to 32 bits on RV32I.
- `lbu`, `lhu`: load byte, halfword, unsigned (zero-extended).
- `sb`, `sh`, `sw`: store byte, halfword, word.


All loads and stores use a base register plus a 12-bit signed displacement: `lw rd, offset(rs1)`. The effective address is rs1 + sign_extend(offset).


**Branches.**


- `beq rs1, rs2, offset`: branch if rs1 == rs2.
- `bne rs1, rs2, offset`: branch if rs1 != rs2.
- `blt rs1, rs2, offset`: branch if rs1 &#x3C; rs2 (signed).
- `bge rs1, rs2, offset`: branch if rs1 >= rs2 (signed).
- `bltu rs1, rs2, offset`: branch if rs1 &#x3C; rs2 (unsigned).
- `bgeu rs1, rs2, offset`: branch if rs1 >= rs2 (unsigned).


The offset is a 12-bit signed value, scaled by 2 (because instructions are aligned to 2-byte boundaries with the C extension, or 4-byte without). The branch target is PC + sign_extend(offset).


**Jumps.**


- `jal rd, offset`: jump-and-link. rd = PC + 4 (the return address), PC = PC + sign_extend(offset). The 20-bit offset gives a ±1 MB range.
- `jalr rd, rs1, imm12`: jump-and-link-register. rd = PC + 4, PC = (rs1 + sign_extend(imm12)) &#x26; ~1. The "&#x26; ~1" clears the bottom bit, in case someone passed an odd address.


`jal` is used for direct function calls (where the target is known at assembly time). `jalr` is used for indirect calls (function pointers, virtual method dispatch) and for returns (`jalr x0, x1, 0` returns by jumping to the address in x1 — ra — without saving a return address).


**System.**


- `ecall`: environment call. Triggers a trap to a higher privilege level (typically a syscall to the OS).
- `ebreak`: environment break. Triggers a trap for debugger use (breakpoints).
- `csrrw`, `csrrs`, `csrrc`: control and status register access (for OS use; not used by application code).


### Instruction formats


RISC-V uses six instruction formats. The format determines how the 32 bits of the instruction word are partitioned into fields.


**R-type** (Register-Register):


```
31     25 24    20 19   15 14   12 11    7 6      0
+---------+--------+-------+-------+-------+--------+
| funct7  | rs2    | rs1   | funct3| rd    | opcode |
+---------+--------+-------+-------+-------+--------+
```


Examples: `add`, `sub`, `sll`, `slt`, etc.


**I-type** (Immediate / Load):


```
31              20 19   15 14   12 11    7 6      0
+------------------+-------+-------+-------+--------+
| imm[11:0]        | rs1   | funct3| rd    | opcode |
+------------------+-------+-------+-------+--------+
```


Examples: `addi`, `lw`, `jalr`.


**S-type** (Store):


```
31     25 24    20 19   15 14   12 11    7 6      0
+---------+--------+-------+-------+-------+--------+
| imm[11:5]| rs2   | rs1   | funct3|imm[4:0]| opcode |
+---------+--------+-------+-------+-------+--------+
```


The immediate is split — bits 11:5 in the top field, bits 4:0 in the rd position. Hardware reassembles them. Examples: `sw`, `sh`, `sb`.


**B-type** (Branch):


```
31      25 24    20 19   15 14   12 11      7 6      0
+----------+--------+-------+-------+---------+--------+
|imm[12|10:5]| rs2  | rs1  |funct3 |imm[4:1|11]| opcode |
+----------+--------+-------+-------+---------+--------+
```


Even uglier splitting. The branch immediate is 13 bits (since branches are scaled by 2 and reach ±4 KB), with bits split across the instruction word. Examples: `beq`, `bne`, `blt`, etc.


**U-type** (Upper-immediate):


```
31                   12 11    7 6      0
+------------------------+-------+--------+
| imm[31:12]             | rd    | opcode |
+------------------------+-------+--------+
```


20-bit upper-immediate. Examples: `lui`, `auipc`.


**J-type** (Jump):


```
31                                12 11    7 6      0
+-------------------------------------+-------+--------+
| imm[20|10:1|11|19:12]               | rd    | opcode |
+-------------------------------------+-------+--------+
```


Also weird splitting. 20-bit immediate for jump targets (±1 MB). Examples: `jal`.


### Why the weird immediate splits?


The S, B, and J format immediates have their bits split in seemingly-arbitrary positions. The reason is implementation-friendly: across all formats, the *positions* of the rs1, rs2, rd, funct3, and funct7 fields are identical. The immediate bits flow through different wires depending on the format, but the register-read logic, the ALU control, and the writeback logic don't change.


In a single-cycle CPU, this means the register file's rs1 and rs2 read decoders always look at the same bit positions (15:19 for rs1, 20:24 for rs2). The immediate generator does the work of reassembling immediates from their split positions. The total hardware cost is a small amount of fixed wiring inside the immediate generator, in exchange for completely uniform register-field positions across formats.


This is one of the small RISC-V design choices that pays off in implementation simplicity. The encoding looks awkward to humans reading the spec, but the hardware doesn't care, and the hardware reads it billions of times per second.


### Common Misconception: RISC-V's 32 registers make it more flexible than x86's 16


A common reaction: "RISC-V has 32 registers, which is more than x86's 16. So RISC-V is more flexible than x86."


This conflates ISA register count with architectural state available to the programmer, which is mostly but not entirely true. RISC-V's 32 registers are visible to software and addressable in instructions. x86-64 has 16 architectural integer registers visible to software, but the underlying microarchitecture has *hundreds* of physical registers used for register renaming (Chapter 10). The renaming is invisible to software; from a programmer's perspective, x86-64 has 16 integer registers.


Why does RISC-V choose 32 and x86 choose 16? The answer is encoding budget. RISC-V's R-type format uses 5 bits each for rs1, rs2, and rd: 15 bits total, addressing 32 registers each. x86's instruction encoding evolved from the 8-bit (8086, 1978) and 16-bit (80286, 1982) eras, where 3-bit register fields (8 registers) were natural. The 64-bit extension (AMD64, 2003) doubled to 16 registers but couldn't go further without breaking encoding compatibility.


More registers help compilers avoid register spilling (the cost of saving values to memory because no registers are free). The 32-register count was chosen for RISC-V based on academic research showing diminishing returns above 32; modern compilers can usually fit a function's hot variables into 32 registers without spilling. ARM AArch64 also chose 32. The empirical evidence from 30 years of compiler research is that 32 is enough.


The deeper lesson: ISA design is a series of trade-offs informed by both academic research and empirical hardware/software co-evolution. RISC-V benefits from being designed in the 2010s with all this experience available; x86 carries the constraints of its 1970s origins.


## 6.4 The privileged spec


The RV32I/RV64I we've covered is the user-mode ISA — what application code sees. The full RISC-V specification also includes a *privileged* spec covering the operations needed to implement an operating system.


RISC-V defines three privilege modes:


- **U-mode (User)**: ordinary application code. Cannot execute privileged instructions or directly access certain control registers.
- **S-mode (Supervisor)**: operating system kernel. Can manage page tables, handle interrupts, switch between processes.
- **M-mode (Machine)**: highest privilege, with direct hardware access. Used for boot firmware, hypervisors, and low-level device drivers.


(Some implementations omit S-mode or M-mode for simpler use cases.)


Transitions between modes happen via traps: an `ecall` instruction from U-mode traps to S-mode; an exception in S-mode might trap to M-mode. Each mode has its own set of control and status registers (CSRs) accessible by `csrrw`/`csrrs`/`csrrc` instructions.


We don't go deep into the privileged spec in this book — Chapter 27 covers the hardware-software interface from the application-programmer's perspective, and a proper OS book would unpack the privileged spec in detail. For our purposes, the takeaway is that RISC-V's privileged spec is designed for modern systems (with virtualization extensions designed in from the beginning), unlike x86's privileged architecture, which accreted over decades with multiple awkward retrofits.


## 6.5 The standard extensions


RV32I/RV64I is the base. Standard extensions add functionality:


### M extension — integer multiply and divide


The base ISA omits multiply and divide because they are expensive operations that not all implementations need (a microcontroller may never need divide). The M extension adds:


- `mul`, `mulh`, `mulhu`, `mulhsu`: multiply (low, high, high-unsigned, high-signed-unsigned).
- `div`, `divu`, `rem`, `remu`: signed/unsigned divide and remainder.


Multiply on a modern implementation typically completes in 3-5 cycles; divide in 20-40 cycles (or longer for non-power-of-two divisors).


### A extension — atomic operations


Modern multicore systems require atomic operations for synchronization primitives (mutexes, semaphores, lock-free data structures). The A extension adds:


- `lr.w` / `lr.d` (load-reserved): reads a memory location and marks it as "reserved" for this hart (hardware thread).
- `sc.w` / `sc.d` (store-conditional): stores to a memory location *only if* the reservation is still valid (no other hart has written since the lr). Returns success/failure in a register.
- `amoadd`, `amoswap`, `amoand`, `amoor`, `amoxor`, `amomin`, `amomax`, etc.: atomic memory operations performing a read-modify-write in one indivisible step.


The lr/sc pair lets software implement any atomic primitive: a compare-and-swap is "lr; compare; if match, sc; loop if sc failed." The AMO instructions are conveniences for common cases.


These primitives feed Chapter 15's coherence and consistency discussion.


### F and D extensions — single and double precision floating-point


The F extension adds 32 floating-point registers (`f0`-`f31`) and IEEE 754 single-precision (FP32) operations: add, sub, mul, div, sqrt, fma, conversions to/from integer, comparison, classification (isNaN, isInf, etc.). The D extension extends to double-precision (FP64).


Floating-point lives in a separate register file from the integer registers in RISC-V (unlike x86, where floats live in the SSE/AVX registers which can also be used for integer SIMD). This separation is cleaner conceptually and simplifies the implementation.


### C extension — compressed instructions


Code density matters, especially for embedded use. The C extension defines a parallel 16-bit instruction encoding for the most common instructions. A compressed instruction is functionally equivalent to a 32-bit base instruction; the encoding just packs more tightly. Typical code shrinks by 25-30% with C extension enabled.


Implementations that support C decode either 16-bit or 32-bit instructions on the fly. The fetch unit aligns to 2-byte boundaries (since compressed instructions can land at any even address). The decoder expands compressed encodings to their full forms before execution.


### V extension — vector


The vector extension (ratified in 2021) adds RISC-V's answer to SIMD. Unlike traditional SIMD (which fixes the vector length, e.g., AVX-512 is 512 bits), RISC-V V is *length-agnostic*: the same code runs on hardware with different vector widths, and the program queries the hardware to find the maximum vector length supported.


This is the same "scalable vector" approach as ARM SVE, and the rationale is that future generations of hardware will likely support wider vectors, and code written today should run faster on those future generations without recompilation.


The vector instructions include arithmetic, logical, comparison, conversion, mask manipulation, gather/scatter memory access, and reduction operations. We touch on vector hardware in Chapter 11; for now, note that the V extension exists and is the primary path for high-throughput numerical code on RISC-V.


### Other extensions


- **Zicsr**: control-and-status register access (often implicit; usually grouped with the base).
- **Zifencei**: instruction-fetch fence (for self-modifying code).
- **B**: bit-manipulation (count leading zeros, byte-reverse, etc.).
- **K**: cryptography acceleration (AES, SHA primitives).
- **H**: hypervisor support.


A typical 2026 server-class RISC-V chip would be RV64GC (G = IMAFDZicsr_Zifencei, the "general purpose" bundle) plus V plus possibly B and K. An embedded microcontroller might be RV32EC (E is a reduced 16-register variant for tight encoding, plus C for code density).


## 6.6 Comparing the RV32I subset from Chapter 5 to the full ISA


The Chapter 5 CPU implemented a subset of RV32I sufficient to demonstrate the datapath: `addi`, `add`, `sub`, `and`, `or`, `xor`, `lw`, `sw`, `beq`. About 9 of the 40 base instructions (~22%).


To reach a real RV32I implementation, you would add:


- The rest of the integer arithmetic (`sll`, `srl`, `sra`, `slli`, `srli`, `srai`).
- The other branch variants (`bne`, `blt`, `bge`, `bltu`, `bgeu`).
- The remaining loads and stores (`lb`, `lh`, `lbu`, `lhu`, `sb`, `sh`).
- The upper-immediate instructions (`lui`, `auipc`).
- The jumps (`jal`, `jalr`).
- The system instructions (`ecall`, `ebreak`).


Each of these maps onto the same datapath we built in Chapter 5, with appropriate control-signal extensions. The decoder grows, the ALU may need an extra operation or two (subword loads need byte-extract logic), and the immediate generator handles more formats. But the basic five-block organization is unchanged.


This is the power of having built a baseline: every additional capability is "what does this add to what we already have?"


## 6.7 Hand-decoding a RISC-V instruction


Practice is the only way to develop fluency. Let's decode three random instructions from a `riscv64-unknown-elf-objdump` output.


**Instruction 1**: `0x00B50533`


Bits: `00000000 10110101 00000101 00110011` = `0000000 01011 01010 000 01010 0110011`


- opcode = `0110011` → R-type, OP (register-register integer arithmetic)
- rd = `01010` = 10 = `a0`
- funct3 = `000` → ADD
- rs1 = `01010` = 10 = `a0`
- rs2 = `01011` = 11 = `a1`
- funct7 = `0000000` → ADD (vs SUB which would be `0100000`)


Disassembly: `add a0, a0, a1` (a0 = a0 + a1). This is a common pattern for accumulating into a register.


**Instruction 2**: `0xFE042823`


Bits: `11111110 00000100 00101000 00100011` = `1111111 00000 01000 010 10000 0100011`


- opcode = `0100011` → S-type, STORE
- imm[4:0] = `10000` = 16
- funct3 = `010` → SW (store word)
- rs1 = `01000` = 8 = `s0` (frame pointer)
- rs2 = `00000` = 0 = `x0` (zero)
- imm[11:5] = `1111111` = 127 (since the top bit propagates as sign extension)


S-type immediate reassembly: `imm[11:5] &#x3C;&#x3C; 5 | imm[4:0]` = `1111111 10000` = `0xFF0` as a 12-bit value. Sign-extended (top bit is 1): `0xFFFFFFF0` = −16 decimal.


Disassembly: `sw zero, -16(s0)`. Stores zero to the memory address (s0 − 16). Likely zeroing a local variable on the stack.


**Instruction 3**: `0x00008067`


Bits: `00000000 00000000 10000000 01100111` = `0000000 00000 00001 000 00000 1100111`


- opcode = `1100111` → I-type, JALR
- imm[11:0] = `000000000000` = 0
- rs1 = `00001` = 1 = `ra` (return address)
- funct3 = `000`
- rd = `00000` = 0 = `x0` (discard return address)


Disassembly: `jalr zero, 0(ra)`, which is the canonical encoding for `ret` (return from function). The CPU jumps to the address in `ra` and discards the "new return address" (since we're not nesting a call).


If you can read these three instructions without consulting a table, you have basic RISC-V decoding fluency. The exercises will let you practice more.


### Common Misconception: Hand-decoding instructions is a waste of time


A reaction at this point: "Decoding by hand is a waste of time; the assembler does it."


True, in normal work. You won't be decoding instructions by hand in production. But the skill is valuable in three specific contexts:


1. **Debugging.** When `gdb` shows you the disassembly of a crashed program, and you suspect the disassembler is wrong (compiler-generated code with weird custom encodings, JIT-compiled code, packed/obfuscated binaries), being able to read the raw bytes lets you confirm what the CPU is actually executing.


2. **Reverse engineering.** Whether for security research, malware analysis, or interoperability work, raw-byte fluency is essential.


3. **Microarchitectural understanding.** When you read about a CPU's pipeline or its branch predictor, the discussion is usually phrased in terms of "the decoder sees these bits and routes them this way." Knowing what those bits mean grounds the discussion in something concrete.


The skill takes maybe an hour of focused practice to develop and then sticks. Worth the time.


## 6.8 Exercises


### Concept Check


**Q1.** Explain in one paragraph the difference between ISA, microarchitecture, and implementation. Give a concrete example of each for the chip in your computer.


Hint
ISA is the contract; microarchitecture is the design; implementation is the specific silicon.


**Answer:** An **ISA** is the contract software sees: instructions, encodings, registers, memory model. A **microarchitecture** is a specific design that implements the ISA: pipelines, caches, branch predictors, execution units. An **implementation** is a specific chip built from a microarchitecture: a particular die on a particular process, with a particular set of features enabled or fused off. For my Apple M3 Pro laptop: the ISA is ARM AArch64 (with Apple-specific extensions); the microarchitecture is Apple's "Avalanche" performance core and "Sawtooth" efficiency core (whose details Apple doesn't fully publish); the implementation is the specific M3 Pro silicon I'm running, on TSMC's N3B process, with 6 performance cores and 6 efficiency cores enabled. Other implementations of the same microarchitecture exist (e.g., the M3 with different core counts).


**Q2.** Why does RISC-V have 32 registers instead of 16 or 64? What are the trade-offs at each register count?


Hint
More registers reduces spilling but costs encoding bits and may cost area.


**Answer:** RISC-V chose 32 because empirical research showed it's near the optimal point: more registers reduce compiler spilling (the need to save values to memory when no registers are free) but cost encoding bits (each register index needs $\log_2(N)$
**Q3.** RISC-V has no condition flags (no Z, N, C, V flag register). How does it implement conditional branches without flags? What's the advantage of this approach?


Hint
Look at the branch instructions like `beq` and `blt`. They take two source registers directly.


**Answer:** RISC-V's branches read two source registers and perform the comparison inline within the branch instruction itself. `beq rs1, rs2, offset` compares rs1 and rs2 and branches if they're equal; the comparison is part of the branch's execution, not a separate flag-setting instruction followed by a flag-testing branch. This eliminates the need for a condition-code register entirely.


The advantage is significant for out-of-order execution (Chapter 10). With condition flags (as in x86 and ARM), every flag-setting instruction creates an implicit dependency on the next flag-testing instruction; the out-of-order scheduler must track this implicit dependency, and any flag-setting instruction in flight blocks all subsequent flag-testing instructions until it completes. Without flags, branches depend only on their explicit source registers, exposing more parallelism to the scheduler. This is one of the cleanest ways RISC-V's modern-era design sidesteps a 1970s-era complication.


The cost is a small loss in code density: compare-then-branch in x86 can be two short instructions (`cmp; je`), while RISC-V always uses one branch instruction that does both. In practice, this almost never matters; the cleanliness in out-of-order execution is worth far more.


**Q4.** In the standard RISC-V ABI, registers t0-t6 are caller-saved and s0-s11 are callee-saved. Explain why this split exists rather than making all registers caller-saved (or all callee-saved). Give an example of a function pattern that benefits from each convention.


Hint
Think about the cost of save/restore for short leaf functions vs. long functions with many live values.


**Answer:** The split exists to minimize the average save/restore traffic across realistic call patterns.


If *all* registers were callee-saved, every function would need to save (to stack) and restore every register it touches, even for short leaf functions that use only a few. A function adding two numbers and returning would still need to save/restore any register it modifies, paying a high per-call overhead.


If *all* registers were caller-saved, every call would force the caller to save all registers it has live values in, even if the callee only uses a small subset. Deep call chains compound this cost.


The split says: "Use callee-saved registers (`s0`-`s11`) for values you need preserved across calls; use caller-saved registers (`t0`-`t6`) for short-lived temporaries that you can recompute or that you're done with by the next call." The caller doesn't need to save callee-saved registers (the callee preserves them); the callee doesn't need to save caller-saved registers (the caller has already either saved them or knows their values aren't needed).


**Example benefitting from caller-saved**: A long-running function with a few intensely-used local variables in `s0`-`s4` calls `printf` (a complex function that may clobber many registers). With caller-saved temporaries, the calling function doesn't need to save anything; `printf` will save/restore only its own callee-saved registers (`s0`-`s11`), which the caller's locals happen to live in.


**Example benefitting from callee-saved**: A short leaf function like `int square(int x) { return x * x; }` uses one temporary register, returns the result, and never calls anything. The function only needs the caller-saved temporary; it doesn't need to save anything to the stack. The total cost of the function call is one multiply and a `ret` — no stack traffic at all.


The empirical split (≈ half caller-saved, half callee-saved) reflects measurements across realistic code bases. ARM AArch64 uses a very similar split for the same reason.


### Application Problems


**Q1.** Decode the RISC-V instruction `0x02078793`. Identify the format, opcode, register fields, and immediate. State what assembly mnemonic this corresponds to and what the instruction does.


Hint
0x02078793 = binary 0000 0010 0000 0111 1000 0111 1001 0011. Look at the bottom 7 bits for the opcode.


**Answer:**


Bits: `0000 0010 0000 0111 1000 0111 1001 0011` = `0000001 00000 01111 000 01111 0010011`


- opcode = `0010011` → OP-IMM (I-type, ALU with immediate)
- rd = `01111` = 15 = `a5`
- funct3 = `000` → ADDI (within OP-IMM)
- rs1 = `01111` = 15 = `a5`
- imm[11:0] = `000000100000` = 32


Disassembly: `addi a5, a5, 32`. Adds 32 to the contents of register a5 and writes the result back to a5. This is a common pointer-advancement pattern (incrementing a pointer by 32 bytes — perhaps to step to the next struct or cache line).


**Q2.** Write the RISC-V assembly for a function that takes a single integer argument in `a0`, returns its absolute value in `a0`, and saves no registers. State whether your function uses caller-saved or callee-saved registers and justify the choice.


Hint
abs(x) = (x >= 0) ? x : -x. You can do this branchlessly with arithmetic shift or with a branch.


**Answer:** A branchless implementation using arithmetic shift:


```
abs:
    sra t0, a0, 31     # t0 = a0 >> 31 (arithmetic; t0 = -1 if negative, 0 if non-negative)
    xor a0, a0, t0     # a0 = a0 XOR t0 (flips all bits if negative; no-op if non-negative)
    sub a0, a0, t0     # a0 = a0 - t0 (adds 1 if negative; no-op if non-negative)
    ret
```


The trick is the two's-complement identity: for a negative integer `x`, the absolute value is `(x ^ -1) - (-1)` = `(~x) + 1`, which is exactly `-x` in two's complement. For non-negative `x`, the shift produces 0, the XOR is a no-op, and the subtract is a no-op.


I used `t0` (a caller-saved temporary). This is the correct choice because: (1) `abs` is a leaf function (doesn't call anything else), so I don't need a value preserved across calls; (2) using a caller-saved register means I don't have to save it to the stack and restore it before `ret`, keeping the function call overhead minimal. If I had used `s0` (callee-saved), the convention would require me to save `s0` to the stack at function entry and restore it before return, even though I'm only using it for one transient computation. Three extra instructions plus stack traffic for no benefit.


The function preserves all callee-saved registers (`s0`-`s11`, `sp`, `gp`, `tp`) by not touching them at all, satisfying the ABI contract. The caller, in turn, knows that `t0` may have been clobbered and is responsible for any prior values in `t0` (likely there were none; `t0` is a scratch register).


**Q3.** A compiler is choosing how to compile `int x = -2147483648;` for RISC-V. Note that -2147483648 = `0x80000000`, which doesn't fit in a 12-bit immediate. Write the assembly the compiler would generate.


Hint
Use `lui` for the upper 20 bits and `addi` for the lower 12 bits if needed. But check carefully: `0x80000000` has all-zero lower 12 bits, so...


**Answer:**


`-2147483648` = `0x80000000` = upper 20 bits `0x80000` and lower 12 bits `0x000`.


```
lui a0, 0x80000     # a0 = 0x80000 &#x3C;&#x3C; 12 = 0x80000000
```


A single instruction. Because the lower 12 bits of the constant are all zero, the `lui` alone produces the correct value, and no follow-up `addi` is needed.


For a constant where the lower 12 bits are non-zero, the compiler would emit a two-instruction sequence:


```
lui a0, %hi(constant)
addi a0, a0, %lo(constant)
```


with a subtle catch: `addi` sign-extends its 12-bit immediate, so if the lower 12 bits of the constant have bit 11 set, the `addi` will subtract from the upper part rather than adding. The compiler handles this by incrementing the upper part by 1 to compensate. The `%hi` and `%lo` assembler macros do this arithmetic automatically.


This two-instruction pattern is the cost of having a fixed 32-bit instruction format with bounded immediate sizes. x86's variable-length encoding can put a 32-bit immediate directly into one instruction, which is more compact but harder to decode in parallel. The trade-off — fixed-length easy-decode vs variable-length compact-encode — recurs throughout ISA design.


**Q4.** Suppose a compiler is generating code for a tight loop that needs five live values. The function uses `s0`, `s1`, `s2`, `s3`, `s4` to hold the five values. The loop body never calls any other functions. Estimate the function's total instruction overhead just for register save/restore (the ABI-required prologue and epilogue). If the loop body itself is 20 instructions and runs 1,000 times, what fraction of the function's execution is save/restore?


Hint
The function must save s0-s4 at entry and restore them at exit. Each save is one store; each restore is one load. Plus stack-pointer adjustment.


**Answer:**


ABI-required prologue:


```
addi sp, sp, -24      # 1 instruction (allocate stack frame, 24 bytes for 5 registers + alignment)
sw s0, 0(sp)          # 5 instructions (one per saved register)
sw s1, 4(sp)
sw s2, 8(sp)
sw s3, 12(sp)
sw s4, 16(sp)
```


Total prologue: 6 instructions.


Epilogue:


```
lw s0, 0(sp)          # 5 instructions
lw s1, 4(sp)
lw s2, 8(sp)
lw s3, 12(sp)
lw s4, 16(sp)
addi sp, sp, 24       # 1 instruction
ret                   # 1 instruction (technically not save/restore but follows the epilogue)
```


Total epilogue: 7 instructions.


Save/restore overhead: 13 instructions (counting `ret`).


Loop body: 20 instructions × 1000 iterations = 20,000 instructions.


Total function instructions: 13 + 20,000 = 20,013.


Save/restore fraction: 13 / 20,013 ≈ **0.065%**.


For this function, save/restore overhead is negligible. The lesson: callee-saved register save/restore is genuinely expensive only for very short functions (where the prologue/epilogue might dominate). For loops or any non-trivial body, the overhead is well-amortized.


Contrast this with what would happen if all 32 RISC-V registers were callee-saved: prologue would be 33 instructions (1 for SP adjustment, 32 for saves), epilogue another 33, total 66 register-handling instructions for any function. For a short function, `int add(int a, int b) { return a + b; }`, the overhead would dwarf the actual work. The current ABI split is calibrated to make this overhead manageable.


For functions that don't need persistent values across calls, the compiler will allocate everything in caller-saved registers (`t0`-`t6`, `a0`-`a7`) and skip the prologue/epilogue entirely. Many small leaf functions in real code generate prologue/epilogue of zero instructions, which is one of the reasons the ABI works as well as it does in practice.


### Think Deeper


**Q1.** RISC-V's design choices (32 registers, no condition flags, regular encoding, modular extensions) are largely informed by 30 years of lessons learned from x86 and ARM. Argue that, despite these advantages, RISC-V faces a fundamental disadvantage that x86 and ARM don't: argue specifically that the "modularity" of RISC-V is both a strength and a weakness, and identify the weakness.


**Discussion:** RISC-V's modularity is the source of its breadth, the same ISA spec scales from microcontrollers (RV32EC, ~10,000 gates) to data center servers (RV64GCV, billions of gates). This is genuinely impressive and a clear advantage over x86 (which doesn't scale down) and even ARM (which has separate ARMv7 and AArch64 ISAs for different domains, with limited interoperability).


But modularity is also a *fragmentation* risk. An "RV64" chip might or might not support the M extension, A extension, F/D extensions, C extension, V extension, B extension, etc. Two RISC-V chips from different vendors may both claim "RV64" compatibility and yet support different extension sets, meaning a binary compiled for one may not run on the other.


Compare this to x86: any x86-64 chip from any vendor (Intel, AMD, VIA) supports a known baseline (SSE2, SSE3, etc., depending on era). A binary compiled with `-march=x86-64-v3` runs on any reasonably modern x86-64 CPU. Compare to ARM: AArch64 has a versioning scheme (ARMv8.0, 8.1, 8.2, ..., 9.0) where each version specifies a precise feature set, and compilers can target a specific version.


RISC-V has profile specifications (RVA22, RVA23, etc.) attempting to standardize feature sets for specific markets ("application processors"), but adoption is uneven, and many shipping chips don't conform to any standard profile.


The practical consequence: a 2026 RISC-V developer building cross-vendor software must either (a) write to the lowest common denominator (which omits useful features) or (b) compile multiple binaries for different feature sets, plus a runtime dispatcher. Both options are operationally awkward.


A stronger position: RISC-V's modularity is its most distinctive feature and a real engineering improvement over x86's accreted complexity. But success in the application-processor and data-center markets will require *de facto* standardization on a few profiles, with vendor commitments to those profiles. Whether this convergence happens organically (driven by Linux distribution requirements, compiler defaults, and major OEM adoption) or requires explicit coordination is the open question for RISC-V's commercial trajectory.


A separate concern: extension proliferation creates a verification and compatibility nightmare. Each combination of extensions is, in principle, a different ISA target. The MFD extension alone has subtleties (denormal handling, NaN propagation) where implementations differ. Real-world cross-vendor portability requires not just "extension X is supported" but "extension X behaves the same way" — and this latter property is harder to enforce in a multi-vendor ecosystem.


The deeper lesson: ISA design is not just about making good technical choices in 2010s; it's about managing the long-tail of compatibility expectations and ecosystem coordination over decades. RISC-V's openness has been a clear win for academic adoption and embedded markets; the test of the next decade is whether it scales to the application-processor market without sacrificing the openness that makes it RISC-V.


**Q2.** This chapter spent considerable time on instruction encoding details — bit positions, format types, immediate splits. Argue that this attention to encoding is misplaced for the working programmer: that the encoding is the compiler's concern, not the programmer's. Then argue the opposite: that even working programmers benefit from knowing the encoding. Settle which is correct in your view.


**Discussion:** **The "encoding is the compiler's concern" argument:**


A working programmer writes in a high-level language. The compiler decides what assembly to emit; the assembler decides what bytes to emit. The programmer interacts with neither layer directly. From this perspective, knowing the bit-level details of RISC-V's S-format immediate split is a curiosity at best, irrelevant to writing correct or fast software. A programmer's time is better spent on algorithm choice, data structure choice, profiling, and the cache-and-memory concerns the rest of this book covers.


This argument has merit. Most working programmers in 2026 will never write a single line of assembly, let alone encode an instruction by hand. The compiler abstraction is real and largely effective.


**The "encoding matters even for programmers" argument:**


Several situations where encoding knowledge pays off:


1. **Reading disassembly.** When a profiler shows you that a particular function is spending time in a specific 5-instruction sequence, you sometimes need to read that sequence at the assembly level. Knowing the encoding helps you understand what the compiler did and why; sometimes the right fix is a small source-level change that nudges the compiler toward better code.


2. **Embedded and OS programming.** In these domains, hand-tuned assembly remains common, and intrinsics or inline assembly is a regular tool.


3. **Cross-compilation gotchas.** When code that works on one architecture breaks on another, the difference is often visible at the assembly level. Knowing what each ISA's primitives look like helps you reason about the bug.


4. **AI-assisted code.** LLMs are reasonably good at generating high-level code but less reliable for low-level assembly. Knowing enough encoding to sanity-check LLM-generated assembly is a real skill.


5. **Curiosity and understanding.** The encoding is part of how the machine works; understanding it makes the machine less mysterious. For an engineer who values understanding, this matters intrinsically.


**My position:** Both views are partially right. For 95% of programmers in 95% of situations, the encoding is irrelevant. But for the 5% of situations where it matters (debugging tough performance problems, reading disassembly, working on systems software, validating AI-generated code), the difference between knowing and not knowing is between "this is a problem I can solve" and "this is opaque magic I can't approach." The cost of learning is small (an hour of focused practice for basic fluency); the optionality value is high.


The "correct" framing isn't "you need to know this" or "you don't need to know this"; it's "this is one of the dozen or so foundational skills that distinguishes an engineer who can go deep when needed from one who can only stay shallow." This book is for engineers who want the option to go deep.


## Chapter Summary


We established the ISA as a *contract* between hardware and software, distinct from the microarchitecture that implements it and the implementation that ships it. Many microarchitectures can implement the same ISA; the same ISA can run on chips spanning six orders of magnitude in size and power.


We motivated RISC-V as the teaching ISA: open, modular, clean, modern. We walked through RV32I's register set (32 registers, x0 hardwired to zero, ABI-named registers with caller/callee split), the major instruction categories (arithmetic, logical, shifts, comparison, memory access, branches, jumps, system), and the six instruction formats (R, I, S, B, U, J) with their seemingly-weird-but-actually-clever immediate splits that keep rs1, rs2, rd, funct fields uniformly positioned across formats.


We covered the privileged spec at literacy level (U/S/M modes), the standard extensions (M for multiply/divide, A for atomics, F/D for floating-point, C for compressed encoding, V for vector), and how RV32I extends from the Chapter 5 subset to a complete RV32I implementation.


We hand-decoded three RISC-V instructions to ground the encoding rules in practice. The skill is small but real, and pays off in debugging, reverse engineering, and microarchitectural reasoning.


Open question for Chapter 7: most readers will encounter x86 or ARM at work, not RISC-V. How do those ISAs differ from the cleanly-designed RISC-V? What are the design choices x86 made for 1970s reasons and is now stuck with? What does ARM's hybrid heritage look like? Chapter 7 takes the RISC-V baseline we just established and uses it to read x86 and AArch64 as variations on the same theme.

© Socratopia — socratopia.app← PreviousThe Single-Cycle CPU — A Complete Mental ModelNext →x86 and ARM — The Two ISAs You'll Actually Encounter•*Next chapter we take this clean RISC-V yardstick into x86 and ARM and read their scar tissue from the 1970s — want to walk through that comparison together?

Download FreeSocratopia · No reading required · No language barrier