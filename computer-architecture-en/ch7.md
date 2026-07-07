# Chapter 7: x86 and ARM — The Two ISAs You'll Actually Encounter


RISC-V is the right ISA to teach. It is not the ISA most readers will encounter at work. In 2026, the chips running your laptop, your phone, your server, and your data center are overwhelmingly x86 (Intel and AMD, dominant in servers and Windows laptops) and ARM (Apple Silicon, every smartphone, increasingly servers via Amazon Graviton and others). Knowing RISC-V's clean version of "what an ISA is" prepares you to read x86 and ARM as variations on the same theme; this chapter is the variation.


This chapter is comparative, not exhaustive. We will not enumerate every x86 instruction (there are thousands) or every ARM addressing mode. Instead we will frame the design choices each ISA made, why they were made, and what their consequences are for the modern microarchitecture. We will use a single C function, a vector dot product, compiled to RISC-V, x86-64, and AArch64 on godbolt, to make the comparison concrete (workflow #2 from the syllabus). We will also revisit Thread C lie #3 (wrong endianness/alignment assumptions) as it surfaces in cross-platform code.


By the end of this chapter, you will be able to read short assembly snippets in all three ISAs, recognize which features are RISC-style and which are CISC-style, and reason intelligently about when ISA choice will materially affect a workload.


## 7.1 A brief x86 history


x86 is the ISA family descended from the Intel 8086 (1978). Every architectural decision in the original 8086 — most notably, a 16-bit instruction set with 8 registers and segmented memory addressing — was reasonable for the time and is now baked into the spec at a level that cannot be undone. Each generation has *extended* x86 backward-compatibly:


- **8086 (1978)**: 16-bit, 8 16-bit registers (AX, BX, CX, DX, SI, DI, BP, SP), segmented memory.
- **80286 (1982)**: protected mode, 24-bit addressing, hardware support for OS isolation.
- **80386 (1985)**: 32-bit, registers extended to 32 bits (EAX, EBX, ...), flat memory model as an option, paging.
- **Pentium (1993) onward**: superscalar execution, MMX, SSE, SSE2.
- **AMD64 (2003)**: 64-bit extension by AMD, registers extended to 64 bits (RAX, RBX, ...), 8 additional integer registers (R8-R15), 64-bit virtual addresses. Adopted by Intel as Intel 64.
- **2010s-2020s**: AVX (256-bit SIMD), AVX-512 (512-bit SIMD), various security and virtualization extensions, and a slow drumbeat of "feature levels" (x86-64-v2, v3, v4) that group features for compiler targeting.


Each layer is backward-compatible: a 1985 program compiled for the 386 still runs on a 2026 Intel Raptor Lake. The cost of this compatibility is enormous: x86 carries 50 years of architectural decisions, many of which no one would make today.


## 7.2 x86's distinctive features


### Variable-length encoding


An x86 instruction can be from 1 to 15 bytes long. The first 1-3 bytes typically encode the opcode and operand types; subsequent bytes encode register specifiers, displacement, and immediate values. The decoder must consume bytes one at a time until it has determined the full instruction length, which makes parallel decoding (decoding several instructions simultaneously) significantly harder than in fixed-length ISAs.


Modern x86 implementations mitigate this with an instruction-length predictor, the front-end guesses where each instruction starts, validates the guess, and corrects if wrong. This works well for the common case (most instruction sequences are similar to ones the predictor has seen before) and burns silicon area that a fixed-length ISA simply doesn't need.


The advantage of variable-length encoding is code density. Common instructions can be 1-2 bytes; rare instructions can be 15 bytes if they need long immediates and complex addressing. x86 code is typically 20-40% smaller than equivalent RISC-V or AArch64 code, which has cache benefits in instruction-heavy workloads.


The disadvantage is decode complexity, parallel decoding difficulty, and a steeper learning curve for assembly programmers.


### Segmented memory (historical, mostly defunct)


The 8086 used segmented addressing: an address consisted of a 16-bit segment register and a 16-bit offset within the segment. Segments overlapped in physical memory in nontrivial ways, and managing them was a major source of complexity for 1980s C compilers.


In 64-bit mode, segmentation is mostly gone — segments are essentially required to be flat (base 0, limit unbounded). But two segment registers retain functional roles: **FS** (for thread-local storage on Linux/macOS) and **GS** (for thread-local storage on Windows and for kernel data structures). When you see `mov rax, fs:[0]` in disassembly, you're seeing TLS access via a segment register, a vestige of the 8086 era still alive in modern code.


### Condition flags


x86 has a flags register (EFLAGS in 32-bit, RFLAGS in 64-bit) with bits indicating the result of the most recent arithmetic operation: zero, sign, carry, overflow, parity, and several others. Arithmetic instructions set flags as a side effect; conditional branches read flags.


```
cmp eax, 10        # Sets flags based on eax - 10
je  target         # Jump if Equal (i.e., if the previous compare was equal)
```


This implicit dependency between flag-setting instructions and flag-testing instructions complicates out-of-order execution: the scheduler must track which flag-setter the branch depends on. Modern x86 implementations use flag renaming (extending the rename map to include flags) to handle this, but the complexity is real and the cost is paid in microarchitectural area.


RISC-V's no-flags approach (Chapter 6) is one of the cleanest sidesteps of this complication.


### Two-operand ISA with implicit destination


x86 arithmetic instructions typically have two operands, with one operand serving as both source and destination:


```
add eax, ebx       # eax = eax + ebx
```


The destination (eax) is implicit — it's the same as the first source. This saves an encoding bit (you don't need to encode a separate destination register) but at the cost of forcing the compiler to insert move instructions when the result needs to go to a different register:


```
mov ecx, eax       # ecx = eax (copy)
add ecx, ebx       # ecx = ecx + ebx (now ecx has the sum, eax is preserved)
```


RISC-V's three-operand format (`add x5, x6, x7` meaning x5 = x6 + x7) avoids this, at the cost of needing a destination encoding bit. Modern AArch64 also uses three-operand format. The trade-off is encoding density vs instruction count; both choices are defensible, and the consequences for compiler code generation are subtle but real.


### Complex addressing modes


x86 supports addressing modes that combine a base register, an index register, a scale factor, and a displacement, all in one instruction:


```
mov eax, [ebx + ecx*4 + 8]    # eax = memory[ebx + ecx*4 + 8]
```


This single instruction does what RISC-V would express in several instructions (compute the address, then load). x86's complex addressing is convenient for compiler-emitted code accessing array elements and struct fields and is one of the reasons x86 code is more compact than RISC-V.


The underlying hardware doesn't actually have a single-cycle "complex addressing" unit; modern x86 implementations decode complex instructions into several internal micro-operations (µops), each performing a simple step. A `mov eax, [ebx + ecx*4 + 8]` might decode to a µop computing `ebx + ecx*4 + 8` and a µop loading from that address. The µops execute in the same out-of-order machine that processes everything else; the front-end just hides the decomposition.


This **CISC-to-RISC translation** is the dominant x86 microarchitectural trick. Externally, x86 looks like a CISC machine. Internally, modern x86 implementations are essentially RISC machines that consume CISC instructions via a sophisticated decoder.


### Microcode


Some x86 instructions are *complex* enough that they're not decoded into a few µops but into a microcode subroutine, a small program in the CPU's internal µop language. Examples include `rep movsb` (a string-copy that handles arbitrary-length data), `cpuid` (queries CPU capabilities, with many sub-functions), and various rare or legacy instructions.


Microcoded instructions are slow (the front-end stalls while the microcode engine runs) but rare in modern compiler-generated code. Their existence is mostly a legacy artifact of x86's design from when complex single instructions were considered virtuous; modern code avoids them.


### Common Misconception: If x86 is internally RISC, the ISA should just be RISC


A common reaction: "If modern x86 is internally RISC, why not just standardize on RISC at the ISA level?"


This proposal was made seriously in the 1990s, the failed Intel Itanium architecture (IA-64) was Intel's attempt to leave x86 behind for a cleaner ISA. It failed commercially because the installed base of x86 software was too large to abandon. The lesson: ISA choice is not a clean engineering decision; it is shaped by ecosystem inertia, software compatibility, and switching costs.


The 2020s ARM transition (Apple's M-series, Windows on Arm, AWS Graviton) is the first serious challenge to x86 dominance in decades, and it has been driven not by ISA elegance but by power-efficiency advantages stemming from ARM's simpler decoder. Whether ARM displaces x86 in the data center is one of the major open questions of 2026-2028.


## 7.3 ARM — load-store, regular, two flavors


ARM is the dominant ISA in mobile (essentially every smartphone uses ARM) and, since the early 2020s, increasingly in laptops (Apple Silicon) and servers (AWS Graviton). It has two distinct sub-ISAs:


- **ARMv7-A** (32-bit, also called AArch32): the older generation, still widely deployed in embedded systems.
- **ARMv8-A and ARMv9-A** (64-bit, called AArch64 or A64): the modern generation, used in all current high-end ARM chips.


We focus on AArch64.


### Load-store architecture


Like RISC-V, AArch64 is strictly load-store: arithmetic operates only on registers, and memory is accessed only via dedicated load/store instructions. There are no `add register, memory` instructions like x86 has. This is the defining "RISC" property.


### Fixed-length encoding


AArch64 instructions are exactly 32 bits, always. No variable-length encoding. This makes the decoder simple, parallel decoding straightforward, and instruction-length prediction unnecessary.


(There is a 16-bit "Thumb" encoding in AArch32 for code density, similar to RISC-V's C extension; AArch64 dropped Thumb in favor of just having fixed 32-bit instructions.)


### 31 general-purpose registers


AArch64 has 31 64-bit general-purpose registers (X0-X30), plus a hardwired-zero register (XZR or WZR depending on whether it's used in 64-bit or 32-bit context) and a dedicated stack pointer (SP). The 5-bit register encoding field has 32 slots; slot 31 means **either XZR or SP depending on instruction context** (XZR when read; SP when used as a base/source in specific addressing forms or as a writable destination). So the encoding fits 31 GPRs + a context-multiplexed slot for XZR/SP — analogous to RISC-V's x0 = constant zero, but with the SP overlay added.


When you want 32-bit operations, the same register file is accessed as W0-W30 (the low 32 bits, with the upper 32 zeroed on writes). This is a clean way to give both 32-bit and 64-bit operations without doubling the register count.


The 32-register count and the hardwired-zero design are independently arrived at — RISC-V and AArch64 don't share a common ancestor, but they ended up with very similar register conventions because the design pressures (compiler register allocation, encoding budget) are similar.


### Condition flags + conditional execution


AArch64 *does* have condition flags (NZCV: Negative, Zero, Carry, oVerflow), but with a subtlety: most arithmetic instructions do *not* set flags by default. Only specific flag-setting variants (suffix `S`, as in `ADDS` vs `ADD`) update flags. This means the compiler can use flag-setters only when needed, reducing the implicit-dependency overhead.


AArch64 also supports **conditional execution** in a limited form: instructions like `CSEL` (conditional select), `CINC` (conditional increment), `CSET` (set register to 1 or 0 based on flags) let the compiler avoid branches for short conditional sequences.


```
CMP X0, X1            # Set flags based on X0 - X1
CSEL X2, X0, X1, GE   # X2 = (X0 >= X1) ? X0 : X1     (max)
```


This is a branchless `max` in two instructions. The branchless version is faster than a branch+move version when the comparison is unpredictable (since unpredictable branches are expensive — Chapter 9), and it can be slower when the branch is highly predictable. The compiler picks based on profile information.


ARMv7 had more extensive predicated execution (almost every instruction could be conditionally executed), but it was simplified in AArch64 because the cost (encoding bits, decoder complexity) outweighed the benefits in modern out-of-order machines that handle branches well via prediction.


### SVE — scalable vectors


AArch64's SIMD extension is **NEON** (128-bit fixed-width). ARM's more recent contribution is **SVE** (Scalable Vector Extension), which is *length-agnostic*: the same vector code runs on hardware with 128-bit, 256-bit, 512-bit, ..., up to 2048-bit vector registers, with the program querying the hardware to find the supported length.


SVE code is written as if vector length is unknown, with the hardware providing a "predicate register" indicating which lanes are active. This means a binary compiled today runs faster on future ARM cores with wider vectors without recompilation, similar to RISC-V's V extension.


SVE2 (introduced with ARMv9-A) extends SVE with additional operations targeting integer and ML workloads. Apple Silicon's M-series does *not* implement SVE (it uses NEON exclusively); the latest ARMv9-A server cores (Neoverse N3, V3) do implement SVE2.


The bet ARM is making: future workloads are increasingly SIMD-friendly, and SVE/SVE2 lets ARM compete with x86's AVX-512 while keeping the code portable across vector widths.


### Privilege model


AArch64 defines four Exception Levels:


- **EL0**: user-mode (applications).
- **EL1**: operating system kernel.
- **EL2**: hypervisor.
- **EL3**: secure monitor (firmware, TrustZone).


This is structurally similar to RISC-V's U/S/M modes but adds EL2 specifically for virtualization. Modern ARM systems use EL2 extensively for hypervisor support (KVM, Hyper-V on ARM, etc.).


## 7.4 The vector dot product across three ISAs (workflow #2)


To make the ISA comparison concrete, let's compile a simple C function to all three ISAs and compare the assembly.


```
// dot.c — scalar dot product
float dot(const float *a, const float *b, int n) {
    float sum = 0.0f;
    for (int i = 0; i &#x3C; n; i++) {
        sum += a[i] * b[i];
    }
    return sum;
}
```


Compiled with `gcc -O2 -S` (no auto-vectorization for clarity) on each ISA, the inner loop assembly is approximately:


### RISC-V (RV64GC)


```
loop:
    flw    ft0, 0(a0)          # load a[i] into ft0
    flw    ft1, 0(a1)          # load b[i] into ft1
    fmadd.s fa0, ft0, ft1, fa0 # sum = a[i] * b[i] + sum (fused multiply-add)
    addi   a0, a0, 4           # advance a pointer by 4 bytes (one float)
    addi   a1, a1, 4           # advance b pointer
    addi   a2, a2, -1          # decrement counter
    bnez   a2, loop            # branch if counter != 0
```


7 instructions per iteration. The fused multiply-add (`fmadd.s`) combines a multiply and an add into a single instruction, which most modern hardware executes in one cycle. The pointer advancement and counter decrement are explicit instructions because RISC-V doesn't have a "loop with auto-increment" addressing mode.


### x86-64


```
loop:
    movss   xmm1, [rdi + rax*4] # load a[i] into xmm1
    mulss   xmm1, [rsi + rax*4] # multiply xmm1 by b[i] (memory operand)
    addss   xmm0, xmm1          # sum += xmm1
    add     rax, 1              # increment index
    cmp     rax, rdx            # compare to n
    jne     loop                # branch if not equal
```


6 instructions per iteration. Two distinctive x86-isms: (1) `mulss xmm1, [rsi + rax*4]` takes a memory operand directly, fusing what RISC-V splits into a load + multiply; (2) the addressing mode `[rdi + rax*4]` computes the address `rdi + rax*4` in one instruction encoding, using scaled-index addressing. The result is denser code than RISC-V at the assembly level.


But: under the hood, x86 cores typically decode `mulss xmm1, [rsi + rax*4]` into two µops (a load and a multiply) and execute them as if they were separate instructions. So the *executed* µop count is closer to RISC-V's instruction count; only the *encoded* instruction count differs.


### AArch64


```
loop:
    ldr    s1, [x0], 4            # load a[i] into s1, post-increment x0 by 4
    ldr    s2, [x1], 4            # load b[i] into s2, post-increment x1
    fmadd  s0, s1, s2, s0         # sum = a[i] * b[i] + sum
    subs   x2, x2, 1              # decrement counter, set flags
    b.ne   loop                   # branch if not zero (flags-tested)
```


5 instructions per iteration. AArch64 has post-increment addressing (`[x0], 4`), which combines the load with the pointer advancement, similar to the original ARM. The `subs` is a flag-setting subtract; `b.ne` tests the flags. The fused multiply-add (`fmadd`) parallels RISC-V's `fmadd.s`.


### Comparison


| ISA | Instructions per iteration | Notable features |
|---|---|---|
| RV64GC | 7 | Explicit load, explicit pointer increment, explicit counter decrement, branch-on-not-zero |
| x86-64 | 6 | Memory operand on `mulss`, scaled-index addressing, separate `cmp` |
| AArch64 | 5 | Post-increment addressing, flag-setting `subs`, conditional branch |


The instruction-count differences are real but small (5-7 per iteration). The execution time on modern hardware is roughly comparable — all three architectures will execute the loop at approximately 1 cycle per element on a well-pipelined out-of-order machine. For an L1-resident dot product the bound is FMA throughput plus the dependency chain through the accumulator, not memory; the dispatching overhead from different loop forms (count-down vs count-up, branch placement) is hidden by the OoO front end.


Where the differences matter:


1. **Code density.** x86 and AArch64 are denser than RISC-V (for this loop), which helps with instruction cache pressure in instruction-heavy workloads.


2. **Decoder cost.** RISC-V and AArch64 have simpler decoders (fixed-length, regular), which costs less silicon area and energy. x86's decoder is more complex.


3. **Auto-vectorization.** With `-O3 -march=native`, all three compilers would emit vectorized code (SIMD), eliminating the per-element overhead almost entirely. The vectorized assembly differs more dramatically: AVX-512 (x86) processes 16 floats per iteration with a single instruction; NEON (AArch64) processes 4 floats; SVE (AArch64) processes whatever the hardware supports; RV V processes whatever the hardware supports.


Chapter 11 will revisit SIMD comprehensively.


## 7.5 When ISA choice materially matters


For application-level code, ISA choice rarely matters at the level of "this code runs 2× faster on x86 than ARM." Both are competitive on the same workload class, and most workloads are limited by memory bandwidth, cache behavior, or algorithmic factors rather than ISA-specific assembly. The "x86 vs ARM" choice is dominated by other factors:


- **Ecosystem.** Does your software stack work on the target? In 2026, most major software has ARM ports, but pockets of x86-only software exist (legacy games, some proprietary scientific software, some specialized commercial applications).
- **Power efficiency.** ARM cores historically have better performance-per-watt than x86. Apple Silicon laptops get 18-24 hours of battery life with no compromise on raw performance; equivalent x86 laptops manage 8-12. The gap is closing but real.
- **Cost.** ARM cores are typically cheaper per-FLOP at the silicon level. AWS Graviton instances cost 10-30% less than equivalent x86 instances for many workloads.
- **Vendor lock-in.** x86 means Intel or AMD. ARM means many vendors (Apple, AWS, Ampere, NVIDIA, Qualcomm) plus license fees to ARM Holdings. Risk profiles differ.


For performance work, ISA matters in specific ways:


- **SIMD width.** AVX-512 (x86) and SVE2 (AArch64) reach 512-bit vectors; basic NEON is 128-bit; AVX2 is 256-bit. For workloads dominated by floating-point throughput, the SIMD width can be a 2-4× factor.
- **Atomic operations.** x86 and ARM differ in their memory ordering guarantees (Chapter 15). Lock-free code tuned for x86's strong ordering can be incorrect on ARM's weak ordering; this surfaces as cross-platform bugs in concurrent code.
- **Hardware-specific instructions.** x86 has AES-NI (hardware AES acceleration), CLMUL (carryless multiply for CRC and crypto), various ML-specific extensions. ARM has similar but not identical features (the Cryptography Extensions). Code that uses these explicitly must be ported.


For compiler engineers and microarchitects, ISA matters much more — every detail of encoding, every special-case behavior, every flag interaction shapes the compiler's code generation and the hardware's verification effort. But these audiences are a small fraction of programmers.


### Common Misconception: ARM is RISC so it's fundamentally better than CISC x86


A reaction: "ARM is RISC and x86 is CISC, so ARM is fundamentally faster/cleaner/better."


This was true once. It is much less true now. Modern x86 implementations decode CISC instructions to RISC-like µops internally; the execution back-end is essentially RISC. The remaining differences are in decoder complexity, encoding density, and memory ordering — significant but not the simple "RISC vs CISC" framing of the 1980s.


The honest 2026 framing: x86 carries decades of legacy that costs decoder complexity and design effort, but Intel and AMD spend that effort and ship competitive chips. ARM has a cleaner architecture that's easier to extend and verify, and its power-efficiency advantage at low-end cores (smartphones) extends increasingly into laptops and servers. Both ISAs will coexist for decades; the question is what their relative market shares look like in 2030.


## 7.6 Thread C lie #3 revisited: endianness and alignment in cross-platform code


We introduced Thread C lie #3 in Chapter 2: wrong endianness/alignment assumptions in cross-platform code. With the ISA comparison fresh, here are the specific cross-platform hazards that affect real software:


### Endianness


- **x86 and AArch64**: little-endian (default; AArch64 supports big-endian but essentially never uses it in practice).
- **Network protocols**: big-endian (specified in RFCs).
- **Some embedded ARM and PowerPC**: big-endian.
- **RISC-V**: configurable, defaults to little-endian.


For most modern application code, all targets are little-endian, and endianness rarely surfaces. But code that interacts with network protocols, certain file formats (PNG, TIFF have big-endian fields), or older embedded hardware must use explicit byte-order conversion (`htonl`, `ntohl`, or equivalent intrinsics). Code that assumes "host order" when the bytes are actually big-endian-network-order produces silently wrong results.


### Alignment


- **x86**: tolerates unaligned access in most cases at a small performance penalty. SIMD instructions are often strict.
- **AArch64**: tolerates unaligned access for most loads/stores. SIMD strict.
- **Older ARM (ARMv5 and earlier)**: famously does NOT trap on unaligned word loads — it *silently rotates* the loaded word based on the low bits of the address, producing surprising garbage values. (This was a notorious source of cross-platform bugs when ARM ports were new.) ARMv6 introduced more predictable behavior; ARMv7+ generally tolerates aligned and unaligned access correctly.
- **RISC-V**: implementation-defined; some implementations tolerate, some trap. The spec recommends tolerating.


Code that does pointer arithmetic and casts (e.g., reading a 4-byte integer from a packed network packet via `int* p = (int*)(buffer + 1);`) works on x86 and 2026-era ARM but may trap on older embedded ARM or some RISC-V implementations. The portable fix is to use `memcpy` for unaligned access (compilers optimize it to a single instruction when alignment can be proven, and to a safe sequence when not).


### Memory ordering


- **x86**: Total Store Order (TSO) — relatively strong. Loads are not reordered relative to other loads; stores are not reordered relative to other stores; the only relaxation is that a store followed by a load to a different address may be visible to other cores as the load-before-the-store.
- **AArch64 and RISC-V**: weak memory ordering. Loads and stores can be aggressively reordered, both by the hardware and by the compiler.


This is the most subtle of the three. Lock-free code written for x86 often *appears* correct but is actually relying on x86's strong ordering to provide synchronization guarantees that the C/C++ memory model doesn't require. The same code on AArch64 may fail intermittently with subtle data races. Chapter 15 covers this in detail; for now, the rule is: if you write concurrent code, use atomic operations with explicit memory orderings, and test on AArch64 even if your primary target is x86.


These three hazards are exactly Thread C lie #3 in the wild. LLM-generated code is particularly prone to all three (since the training corpus is heavily x86-biased), and code that "just works" on one developer's x86 machine may surface bugs on a colleague's M-series MacBook or in CI running on Graviton.


## 7.7 Exercises


### Concept Check


**Q1.** Why is x86's variable-length encoding harder to decode than RISC-V's fixed-length encoding? Sketch the algorithmic difference.


Hint
RISC-V: every 4 bytes is an instruction. x86: you have to consume bytes one at a time to find the instruction boundary.


**Answer:** RISC-V's fixed-length encoding means the decoder can split an arbitrary 4N-byte instruction stream into N instructions in parallel — every 4-byte chunk is one complete instruction. The decoder for each instruction looks only at its own 4 bytes; no cross-instruction dependency exists.


x86's variable-length encoding requires the decoder to determine where each instruction ends before the next one can be decoded. The algorithm is roughly: read the first byte (may indicate a prefix; consume more bytes if so), read the opcode (may be 1, 2, or 3 bytes), look up the opcode in a table to determine whether there's a ModR/M byte, an SIB byte, a displacement, an immediate; consume those bytes accordingly. The instruction's length is known only after most of its bytes have been consumed.


Decoding several instructions in parallel requires either (a) speculating about where each instruction starts (and being prepared to discard work if the guess was wrong), or (b) doing serial pre-decode to find instruction boundaries before parallel decode can begin. Modern x86 implementations do both: an instruction-length-prediction cache (the µop cache) lets the front-end skip re-decoding for hot code, and parallel speculative decode handles cold code with some overhead.


The cost in silicon area is significant. The decoder of a high-end x86 core can use 5-10% of the core's transistors, vs ~1-2% in a high-end ARM core. The cost in design complexity is also significant — Intel and AMD have spent decades refining their decoders.


**Q2.** AArch64 and RISC-V both have hardwired-zero registers (XZR/WZR in AArch64, x0 in RISC-V). Why did both ISAs converge on this design? What does it cost in encoding, and what does it save?


Hint
Think about what operations become free or cheap when you can use "zero" as a register operand.


**Answer:** Both ISAs converged on hardwired-zero because it enables several common operations to be expressed as encodings of standard instructions, eliminating the need for dedicated opcodes:


- **Move**: `mv rd, rs` = `add rd, x0, rs`
- **Load constant zero**: `li rd, 0` = `add rd, x0, x0`
- **No-op**: `nop` = `add x0, x0, x0`
- **Negate**: `neg rd, rs` = `sub rd, x0, rs`
- **Compare to zero**: `cmpz rs` = `add x0, x0, rs` (sets flags in AArch64; in RISC-V, branches like `beqz rs1, label` are just `beq rs1, x0, label`)


**Encoding cost**: One register encoding slot is consumed (out of 32) by the hardwired zero. So instead of 32 fully-general-purpose registers, you have 31 plus one zero. This is a small loss; 31 registers is essentially as much as 32 for compiler register allocation.


**Encoding savings**: Without hardwired zero, the ISA would need dedicated opcodes for `mv`, `neg`, `nop`, `cmpz`, and several others. Each dedicated opcode consumes encoding space and decoder complexity. Hardwiring zero collapses all of these into one mechanism, simplifying the decoder and freeing encoding bits for actual instructions.


**Why both arrived at this**: The pressure to compactly encode common operations is universal across modern ISAs, and hardwired zero is a well-understood technique with no significant downsides. RISC-V's designers and ARM's AArch64 designers both knew the prior art (the MIPS R2000 of 1985 had hardwired zero), and both made the same design choice independently. Convergent evolution.


x86 does *not* have a hardwired zero, partly because the 8086's tiny encoding budget couldn't afford it, and partly because x86's two-operand format makes some of these operations expressible differently. The cost is a less efficient encoding for some common operations.


**Q3.** SVE (AArch64) and the V extension (RISC-V) are both "length-agnostic" vector instruction sets, in contrast to x86's AVX-512 (fixed 512-bit). What is the advantage of length-agnostic SIMD, and what is the disadvantage?


Hint
What happens to existing code when the hardware ships with wider vectors? What does the compiler have to deal with?


**Answer:**


**Advantage: portability across hardware generations.** SVE/V code is compiled without knowing the vector length. The same binary runs on hardware with 128-bit vectors, 256-bit vectors, or 2048-bit vectors. Future hardware generations with wider vectors give immediate speedups without recompilation. This is genuinely valuable for long-lived software (operating system code, libraries, drivers) and for ecosystems where many hardware variants exist (mobile especially).


In contrast, AVX-512 code is bound to 512-bit vectors. A binary compiled for AVX-512 doesn't run at all on hardware without AVX-512 support (it traps on the first AVX-512 instruction). If a future generation supports 1024-bit vectors, the AVX-512 binary doesn't benefit unless recompiled with new AVX-1024 instructions, which would also break backward compatibility.


**Disadvantage: harder to write and harder to optimize.** Length-agnostic code is more complex to write by hand because the programmer can't assume a specific vector width. Predicate registers (lane masks) must be managed; iteration patterns must work for any length. The compiler often generates code that's slower than what a fixed-width assembly programmer could write, because the compiler can't assume specific lane counts.


The compiler also has a harder time vectorizing automatically. With fixed-width SIMD, the compiler knows exactly how many elements fit in a vector and can plan the loop body accordingly. With length-agnostic SIMD, the compiler must emit code that works for any length, which is more constrained.


Empirically, fixed-width SIMD (AVX-512, NEON) tends to outperform length-agnostic SIMD on the same workload by 10-30% at the same hardware width, because the fixed-width compiler can do more aggressive optimization. The trade-off ARM and RISC-V are making is that the portability across future hardware is worth this small per-generation performance cost.


**Q4.** What is the "memory model" of an ISA, and how does it differ between x86 and AArch64? Give one example of code that's correct on x86 but incorrect on AArch64.


Hint
The memory model specifies what orderings of loads and stores are guaranteed to be observed by other cores.


**Answer:** The **memory model** is the contract about how loads and stores from one core are observed by other cores. Specifically, it specifies what reorderings between memory operations are allowed (by hardware, by compiler, or both) and what synchronization mechanisms (fences, atomics, locks) are necessary to enforce orderings the programmer cares about.


**x86's model (TSO — Total Store Order)** is relatively strong:


- Loads are not reordered relative to other loads.
- Stores are not reordered relative to other stores.
- Loads can move *ahead of* preceding stores to different addresses (the only relaxation).
- All cores see stores in the same global order (write atomicity).


**AArch64's model** is weak:


- Loads and stores can be aggressively reordered by hardware.
- Different cores can see stores in different orders.
- Synchronization requires explicit barriers (`DMB`, `DSB`) or atomic operations with appropriate memory ordering (`acquire`, `release`).


**Example: a flag-based handoff.**


```
// Thread A
data = 42;        // (1) write the data
flag = 1;         // (2) signal that the data is ready

// Thread B
while (flag == 0) {}  // (3) wait for the signal
print(data);          // (4) read the data
```


On x86, this code works: write (1) is visible to Thread B before write (2), so when Thread B sees flag == 1, it also sees data == 42. The TSO model preserves the write-write ordering between (1) and (2).


On AArch64, this code is *broken*. The hardware may reorder writes (1) and (2), making flag visible to Thread B before data is. Thread B might exit the wait loop and then read the old, uninitialized value of data. The bug is rare in testing (often flag is followed quickly by data being available) but real, and it surfaces under load.


The fix is to use C11 atomic operations with explicit memory ordering:


```
atomic_store_explicit(&#x26;data, 42, memory_order_relaxed);
atomic_store_explicit(&#x26;flag, 1, memory_order_release);

while (atomic_load_explicit(&#x26;flag, memory_order_acquire) == 0) {}
print(atomic_load_explicit(&#x26;data, memory_order_relaxed));
```


The `memory_order_release` on the flag write and `memory_order_acquire` on the flag read create a synchronization edge that ensures Thread B sees Thread A's writes prior to flag being set. On x86, these synthesize to ordinary stores and loads (because TSO already gives the guarantee); on AArch64, they synthesize to instructions with the `acquire`/`release` semantics (or to barriers), at slightly higher cost.


This is **Thread C lie #3** in its most dangerous form: code that works on x86 silently breaks on AArch64. Chapter 15 covers the memory model rigorously.


### Application Problems


**Q1.** A developer writes the C function `int max(int a, int b) { return a > b ? a : b; }` and compiles it for x86-64, AArch64, and RV64. Sketch the assembly each compiler is likely to emit (you can use generic GCC-style mnemonics). Comment on the differences.


Hint
x86 might use conditional move; AArch64 might use CSEL; RISC-V doesn't have conditional move and would use a branch.


**Answer:**


**x86-64:**


```
max:
    mov     eax, edi          # eax = a (default return)
    cmp     edi, esi          # compare a, b
    cmovl   eax, esi          # if a &#x3C; b, overwrite eax with b
    ret
```


4 instructions, branchless (uses CMOV). The first `mov` seeds the result with `a`; the conditional move overwrites with `b` only when `a &#x3C; b`.


**AArch64:**


```
max:
    cmp     w0, w1            # compare a and b
    csel    w0, w0, w1, gt    # w0 = (a > b) ? a : b
    ret
```


2 instructions, branchless (uses CSEL).


**RISC-V (RV64IM):**


```
max:
    blt     a0, a1, .Lswap    # if a &#x3C; b, branch to swap path
    ret                       # else a is already in a0, return
.Lswap:
    mv      a0, a1            # a0 = b
    ret
```


3-4 instructions, branchful. RISC-V's base ISA has no conditional move; the compiler must use a branch. The Zbb extension adds `max`/`min` instructions; with Zbb:


```
max:
    max    a0, a0, a1         # a0 = max(a0, a1)
    ret
```


1 instruction. But Zbb requires the extension; not all RISC-V chips implement it.


**Commentary**: x86 and AArch64 have hardware support for the branchless idiom, which matters when the comparison is unpredictable (branch mispredict costs ~15 cycles). RISC-V's base ISA forces a branch, costing performance on unpredictable comparisons but saving encoding space and decoder complexity. The Zbb extension closes this gap.


For predictable comparisons (e.g., the comparison is consistently true or consistently false), the branch version on RISC-V is actually faster than CSEL/CMOV because the branch predictor handles it for free. For unpredictable comparisons, CSEL/CMOV wins by 10-20×. The compiler picks based on profile data when available; without profile data, it usually defaults to the branchless variant on architectures that support it.


This illustrates a recurring pattern: ISA features that look small (`csel`, `cmov`) have real performance consequences for specific workload patterns. Chapter 9 (branch prediction) revisits the predictability question.


**Q2.** An LLM generates the following C code for a developer working on AArch64. The developer reports that it "sometimes" hangs in production.


```
struct task {
    int *result;
    int ready;
};

void producer(struct task *t) {
    *t->result = compute();
    t->ready = 1;
}

void consumer(struct task *t) {
    while (!t->ready) {}
    use(*t->result);
}
```


Diagnose the bug and propose a fix.


Hint
This is the classic Thread C lie #3 pattern. AArch64's weak memory ordering allows the two writes in `producer` to be reordered.


**Answer:** The bug is that AArch64's weak memory ordering allows the producer's two writes (to `*t->result` and to `t->ready`) to be reordered as observed by the consumer. If `t->ready = 1` becomes visible before `*t->result = compute()`, the consumer exits the spin loop and reads uninitialized memory through `*t->result`, then `use()` gets garbage. This is intermittent because the reordering window is narrow and depends on hardware state, load patterns, and timing.


The bug doesn't appear on x86 (or appears extremely rarely) because x86's TSO model prevents the reordering of two writes. The LLM probably learned this pattern from x86-heavy training data where it appears correct.


**Fix using C11 atomics:**


```
#include &#x3C;stdatomic.h>

struct task {
    int *result;
    atomic_int ready;
};

void producer(struct task *t) {
    *t->result = compute();
    atomic_store_explicit(&#x26;t->ready, 1, memory_order_release);
}

void consumer(struct task *t) {
    while (atomic_load_explicit(&#x26;t->ready, memory_order_acquire) == 0) {}
    use(*t->result);
}
```


The `memory_order_release` on the store and `memory_order_acquire` on the load establish a synchronization edge: all of the producer's writes that *happened before* the release-store (including `*t->result = compute()`) are guaranteed to be visible to the consumer after the acquire-load returns 1. On x86, these compile to ordinary mov instructions (since TSO already provides the ordering). On AArch64, they compile to `STLR` (Store-Release) and `LDAR` (Load-Acquire) instructions, which carry the ordering at modest cost (perhaps 5-15% slower than a relaxed atomic).


**Alternative fix using explicit barriers:**


```
void producer(struct task *t) {
    *t->result = compute();
    __atomic_thread_fence(__ATOMIC_RELEASE);  // or DMB ISH on AArch64
    t->ready = 1;
}

void consumer(struct task *t) {
    while (!t->ready) {}
    __atomic_thread_fence(__ATOMIC_ACQUIRE);
    use(*t->result);
}
```


This works but is more verbose and harder to reason about; the C11 atomic version is cleaner.


The deeper lesson: lock-free code is hard, weak memory models make it harder, and code that "looks correct" on x86 may have latent bugs on AArch64. Always use atomic operations with explicit memory orderings, test on weakly-ordered architectures, and consider stronger primitives (mutexes) if the lock-free version isn't critical.


**Q3.** A compiler engineer is targeting RISC-V and notices that the generated code for a simple loop has many `addi rd, rs, 4` instructions to advance pointers. They observe that AArch64's post-increment addressing (`ldr s1, [x0], 4`) achieves the same effect in one fewer instruction per iteration. Propose how RISC-V might add a similar feature without breaking backward compatibility.


Hint
RISC-V's extension mechanism allows new features without breaking compatibility. What encoding space is available?


**Answer:** RISC-V already has a partial answer via the C extension (compressed instructions), which can shrink the `addi` for small pointer advancements. But the more direct answer would be a new extension defining post-increment load/store instructions.


Such an extension would define new instructions like:


```
LPI rd, imm12(rs1)  # Load with Post-Increment: rd = mem[rs1]; rs1 = rs1 + imm12
SPI rs2, imm12(rs1) # Store with Post-Increment: mem[rs1] = rs2; rs1 = rs1 + imm12
```


The instructions would use one of RISC-V's reserved opcode slots (the spec keeps some opcodes free for future extensions). The encoding would need to specify rd, rs1, imm12 — fitting in the I-type format. The semantics would be: do the load, then update rs1 with the increment.


**Backward compatibility**: existing RISC-V code doesn't use the new opcode, so it continues to run unchanged. Code compiled for the new extension uses post-increment when targeting hardware that supports it.


**Trade-offs:**


- *Pro*: One fewer instruction per loop iteration. Real performance gain for tight loops dominated by load-and-increment patterns.


- *Con*: Adds decoder complexity (one more instruction format to handle, with the side-effect of writing rs1 in addition to rd). Out-of-order execution must track the implicit rs1 write. Code compiled for the new extension doesn't run on chips without it, fragmenting the ecosystem unless every chip implements it.


- *Con*: For loops the compiler vectorizes, the per-iteration overhead is amortized over many elements; the savings shrink.


**Reality check**: RISC-V's designers considered post-increment addressing during the original design and rejected it. Their stated reasons: (1) the encoding complexity isn't worth the small instruction-count savings; (2) modern out-of-order CPUs hide the cost of the extra `addi` via parallel issue; (3) the cleanness of "no implicit register writes" is worth more than the per-iteration savings.


The design decision is defensible but contested. The fact that AArch64 (designed in the 2010s with full benefit of RISC-V's lessons) *did* include post-increment suggests reasonable engineers disagree about the trade-off.


A working RISC-V engineer in 2026 who wants this feature can: (a) use the C extension to compress the `addi` to 2 bytes, reducing the I-cache pressure; (b) use the V extension's vectorized loads to amortize per-element overhead; (c) propose a new custom extension to RISC-V International, which may or may not be adopted standard-wide. The third path is genuinely open in RISC-V's ecosystem in a way it isn't in x86 or ARM.


**Q4.** A team is migrating an application from x86 (where it ran on AWS EC2) to AArch64 (where it will run on AWS Graviton). The application uses some lock-free data structures, some SIMD intrinsics, and reads binary data from network sockets. Identify the categories of code that may need attention during the migration (aim for at least three, with extras worth flagging).


Hint
Memory model, SIMD intrinsics, endianness, the three classic Thread C lie #3 hazards.


**Answer:**


**1. Lock-free data structures and memory ordering.** Any code using atomic operations or relying on memory-ordering assumptions must be audited. Code that uses C11/C++11 atomics with explicit memory orderings should port cleanly (the compiler emits the right instructions for each target). Code using raw `volatile` reads/writes, custom assembly, or atomic primitives from older libraries (Linux kernel atomic ops, GCC `__sync_*` intrinsics) may need review. Test concurrently-modified data paths under load on AArch64; race conditions that didn't surface on x86 may appear.


**2. SIMD intrinsics.** x86 intrinsics (SSE, AVX, AVX-512) do not work on AArch64. Code using `_mm_mul_ps`, `_mm256_load_ps`, etc., must be ported to NEON intrinsics (`vmulq_f32`, `vld1q_f32`) or to SVE intrinsics. Modern compilers (GCC, Clang) can sometimes auto-vectorize C code for both targets, eliminating the need for explicit intrinsics if you can refactor to portable C. Alternatively, libraries like `sleef` or `xsimd` provide portable abstractions over both SIMD ISAs.


**3. Binary protocol parsing.** Code that reads multi-byte values from network buffers must handle endianness explicitly. If the code uses `htonl`/`ntohl` or equivalent functions, it should port cleanly. If the code uses naked pointer casts (`*(uint32_t*)buf`) and assumes host byte order, it may produce wrong results on AArch64, although both AArch64 and x86 are little-endian by default, so this specific case usually works on AWS Graviton. The greater risk is for protocols specified in big-endian (network byte order): code that forgot to call `ntohl` works on both x86 and AArch64 in some test cases and fails in others where the assumed byte order matters for semantics.


**4. (Bonus) Unaligned access.** Some SIMD intrinsics on x86 tolerate unaligned access; the equivalent on AArch64 may trap or perform poorly. Auditing pointer alignment for SIMD code is worthwhile during migration.


**5. (Bonus) Specific instruction availability.** Code using x86-specific instructions (BMI, AES-NI, CRC32, SHA-NI) needs equivalent AArch64 instructions or fallback paths. The AArch64 Cryptography Extensions cover most of the security primitives but not always with identical APIs.


The recommended migration approach: (a) build the application on AArch64 first, fixing compile errors related to intrinsics and platform-specific code; (b) run the existing test suite, looking for crashes, hangs, or wrong results; (c) stress-test concurrent code paths under load (race conditions appear under contention, not in single-threaded tests); (d) profile and look for performance regressions, which may indicate auto-vectorization that didn't kick in or memory-ordering operations that compile to barriers; (e) deploy a small fraction of production traffic to AArch64 instances and monitor for divergent behavior. AWS Graviton migration guides cover this process in operational detail.


This migration is a 2026 reality for many engineering teams. The Thread C lies are most visible during these migrations, which is the right time to fix them systematically rather than discovering them in incident response months later.


### Think Deeper


**Q1.** x86 has dominated the data center and PC for 40 years. ARM is making inroads via Apple Silicon and AWS Graviton. Argue *for* x86's continued dominance through the late 2020s, and argue *for* ARM displacing x86 in major segments by 2030. Defend whichever position you find more credible.


**Discussion:**


**The "x86 continues to dominate" argument:**


- **Software ecosystem inertia.** Decades of x86-targeted software (commercial applications, Windows, legacy enterprise systems, Steam game library) cannot be ported overnight. Even for software that *can* be recompiled, validation and certification cycles take years.
- **Intel and AMD are not standing still.** Modern x86 has competitive power efficiency (especially AMD's chiplet designs); the gap with ARM has narrowed substantially. x86's process-node advantage occasionally flips (AMD on TSMC N3 vs Apple on TSMC N3) but the architectural gap is closing too.
- **Backward compatibility is a feature, not a bug.** Customers who run software from 2005 alongside software from 2025 want both to work; x86 delivers, ARM requires per-application porting.
- **Capital expenditure.** Data center operators have spent decades on x86 tooling, monitoring, optimization. Switching costs are high.


**The "ARM displaces x86 by 2030" argument:**


- **Power efficiency in cloud economics.** AWS reports 20-40% better price/performance on Graviton vs equivalent x86 for general-purpose workloads. At hyperscale, this matters enormously — Amazon, Google, Microsoft each spend billions on cloud infrastructure.
- **Apple's success is influencing the market.** Apple Silicon's quality has shifted developer perception of ARM from "embedded only" to "first-class for high-performance computing." This perception shift drives ecosystem investment.
- **AI workloads are running on accelerators anyway.** For AI inference and training (the fastest-growing data center segment), the CPU's role is shrinking; the accelerator (GPU, TPU, custom ASIC) does the work. The CPU runs orchestration code, which is portable. ARM cores can serve this role as well as x86.
- **China's chip industry.** US export controls on x86 chips to China are accelerating Chinese investment in ARM and RISC-V silicon. By 2030, the Chinese data center market may be largely non-x86.


**My credible position:** ARM will gain significant market share in cloud and laptop segments by 2030 (likely 30-40% of cloud, 20-30% of new PC sales) but will not displace x86 in legacy enterprise computing or in segments where compatibility is paramount. Both ISAs will coexist for the foreseeable future, and the "ISA wars" framing is increasingly less interesting than the "what accelerators are you using?" question.


The honest engineering takeaway: invest in skills that are ISA-portable (algorithm design, memory hierarchy understanding, profiling discipline) and treat ISA-specific knowledge as a tool you reach for when needed. Don't bet a career on x86 dominance or ARM dominance — bet on the meta-skills that work either way.


**Q2.** This chapter argued that modern x86 implementations are "internally RISC" — they decode CISC instructions into RISC-like µops and execute the µops on an out-of-order back-end. Argue that this internal-RISC framing is misleading: that x86's CISC features still matter in 2026, not just as legacy baggage.


**Discussion:** The "internally RISC" framing has been popular since the Pentium Pro (1995) and it captures something real: the execution back-end of a modern x86 core looks much like a RISC OoO core. But the framing oversimplifies in several ways that working engineers should recognize.


**Where CISC features still matter:**


1. **Code density.** x86 binaries are 20-40% smaller than equivalent AArch64 or RISC-V binaries. For instruction-fetch-bandwidth-limited workloads (interpreters, OS kernels, parts of the database scanning), the smaller footprint matters: more code fits in L1I cache, branch targets are denser, the front-end stalls less. This is a real, measurable performance advantage in some workloads, and it stems from CISC's variable-length encoding with complex addressing modes.


2. **Microcoded operations remain useful.** Some operations (`rep movsb`, `aes*`, `sha*`, `vpternlog`) are hardware-accelerated to do in one (or few) µops what a RISC implementation would need a software loop for. These aren't legacy baggage; they're modern accelerator hooks for cryptography, string handling, and ML.


3. **Decoder complexity is paid once, used a billion times.** The complaint that x86 decoders are expensive is true at the silicon level (5-10% of core area) but the cost is amortized across years of operation. Intel and AMD ship competitive chips despite the decoder cost, because the rest of their microarchitecture is also state-of-the-art.


4. **The µop cache is itself a feature.** x86 cores cache decoded µops in a μop cache (Intel calls it DSB; AMD calls it µop cache). For hot code, the cache hits and the decoder is bypassed entirely, so the decoder cost vanishes for the workloads where it would otherwise dominate. The combination of complex decoder + µop cache + smart predictor is a CISC implementation strategy that delivers RISC-like decoded throughput plus CISC's code density advantage.


5. **Memory operands in arithmetic instructions.** A `mulss xmm1, [rsi + rax*4]` is one µop fewer at the back-end than the equivalent RISC sequence (assuming the load can be folded with the multiply). This isn't a hand-wave — modern x86 cores have "load-op fusion" hardware specifically for this pattern. The result is real per-instruction work density.


**Where the internal-RISC framing is misleading:**


- It implies that x86's CISC features are "just compatibility cruft" that the µop translator removes. In reality, the CISC features are used by compilers and chosen by Intel/AMD because they offer real benefits in code density and per-µop work.


- It implies that x86 should "just" switch to a RISC encoding internally. This was tried (Itanium IA-64) and failed because the existing x86 software ecosystem couldn't move.


- It underestimates the engineering investment in x86's microarchitecture. The notion that x86 is "RISC with a translation layer" makes it sound trivial; in fact, the translation layer plus the front-end optimizations are some of the most sophisticated silicon engineering in the world, paying for themselves in per-cycle work delivered.


**Synthesis**: x86's CISC features are not legacy baggage; they are an actively-exploited design choice that delivers code density and per-instruction work density. The CISC vs RISC framing was an academic argument of the 1980s; in 2026, both x86 and modern RISC ISAs converge on similar implementation strategies (deep OoO with wide issue, μop caches, branch prediction, SIMD). The differences in workload performance are small (single-digit percent) compared to the differences driven by microarchitecture, process node, and software optimization quality.


The right framing in 2026: there are two living ISAs in the data center and PC market (x86 and ARM AArch64), one rising challenger in embedded and academic spaces (RISC-V), and a long tail of specialized ISAs in accelerators (CUDA virtual ISA, etc.). All of them work; choice is driven by ecosystem, cost, and accelerator availability more than by raw ISA quality.


## Chapter Summary


We compared the two ISAs you'll actually meet at work, x86-64 and ARM AArch64, against the RISC-V baseline from Chapter 6. x86 is the 50-year-old CISC heritage with variable-length encoding, complex addressing modes, condition flags, two-operand instructions, and internal CISC-to-RISC translation via µops. AArch64 is the modern (2010s) load-store ISA with fixed-length encoding, 31 general-purpose registers, optional flag setting, conditional execution via CSEL, and the scalable vector extension (SVE/SVE2).


We compiled a simple dot product to all three ISAs (workflow #2), showing that they differ in instruction count per iteration (RV: 7, x86: 6, AArch64: 5) but converge to similar execution time on modern out-of-order hardware, where memory bandwidth dominates over front-end instruction throughput.


We revisited **Thread C lie #3** (endianness, alignment, memory ordering) with concrete cross-platform hazards: endianness mostly trivial in modern x86-vs-ARM but real for network protocols and legacy systems; alignment generally tolerated on x86 and 2026-era ARM but strict on some embedded targets; memory ordering the most dangerous, since x86's TSO is strong enough to mask bugs in lock-free code that surface on AArch64's weak ordering. The example of the `data`/`flag` handoff that works on x86 and breaks on AArch64 is the kind of bug that haunts ARM migrations.


We discussed when ISA choice materially matters (mostly: SIMD width, atomic operations, hardware-specific instructions, ecosystem) and when it doesn't (most application-level performance is determined by memory hierarchy and algorithms, not ISA). The "x86 vs ARM in 2026" question is more about ecosystem, power efficiency, and cloud economics than about raw ISA elegance.


The bridge to Chapter 8: with three ISAs in our vocabulary, we now turn to the engineering tricks that make all three run fast. The first and most important is *pipelining* — splitting instruction execution into stages and overlapping multiple instructions in flight. Chapter 8 takes the single-cycle CPU of Chapter 5 and pipelines it, introducing the hazards that come with overlap. Mei appears for the first time, with an HFT performance story driven by pipeline stalls.

© Socratopia — socratopia.app← PreviousWhat Is an ISA — A Reference ISA Taught Properly (RISC-V)Next →Pipelining and Hazards•*x86's strong memory order quietly masks bugs in lock-free code that explode on AArch64 — next chapter we turn to the engineering trick that makes all three run fast: pipelining.

Download FreeSocratopia · No reading required · No language barrier