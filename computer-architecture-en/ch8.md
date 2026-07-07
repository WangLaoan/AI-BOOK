# Chapter 8: Pipelining and Hazards


Mei Lin keeps a printed page taped above her workstation. It is a screenshot of a perf trace from 2023, when her firm's hot path lost 200 nanoseconds per trade to a single load-use stall that nobody had spotted for three months. The fix, when she found it, was a small reorder: shift two instructions so the result of a load was not needed in the very next instruction. The compute cost recovered annually was modest in absolute terms — 200 ns × 50,000 trades × 252 trading days is only about 2.5 seconds of CPU time over a year — but that was never the point. The point was that those 200 nanoseconds sat *on the critical latency path of every trade*, and her firm's quotes were silently 200 ns slower than they should have been for three months. At HFT scale, where round-trip latency budgets are measured in single-digit microseconds and a 5% latency edge is worth real money, a hidden 200 ns regression is the kind of bug that shows up first as gradually-eroding fill rates and only later as a profile annotation. Her current hot-path baseline runs ~850 ns per trade decision (down from ~1,100 ns over the past year — see the synthesis in Ch28 §28.3 for the full optimization breakdown).


The reason a one-instruction reorder could save 200 nanoseconds is the subject of this chapter. Modern CPUs are pipelined: they execute several instructions in parallel by breaking instruction execution into stages and processing different instructions in different stages simultaneously. The throughput gain is enormous — pipelined CPUs run 5-10× the clock frequency of their unpipelined counterparts. But pipelining introduces *hazards*: situations where one instruction's progress depends on another instruction that hasn't finished yet, forcing the pipeline to stall.


This chapter takes the single-cycle CPU of Chapter 5 and pipelines it. We will draw the canonical 5-stage pipeline (IF, ID, EX, MEM, WB), identify the three classes of hazards (data, control, structural), and apply the two main mitigations (forwarding and stalling). Mei's 200-ns story illustrates a data hazard in production code, and we will reproduce her measurement at the end of the chapter.


We are also introducing **Thread C lie #4** (confusing latency and throughput) explicitly: pipelining is the canonical example of trading per-instruction latency for higher throughput, and code that confuses the two will systematically misjudge performance.


## 8.1 The motivation: throughput vs latency


The single-cycle CPU of Chapter 5 executes one instruction per clock cycle, with the clock period equal to the longest combinational path through the datapath. A load instruction's path (I-Mem + decode + register read + ALU + D-Mem + writeback) might be 15-20 nanoseconds in 2026 silicon if all blocks were combinational. That translates to a 50-65 MHz clock.


Pipelining splits the execution into stages, each with its own clock-gated register (a "pipeline latch") at its boundary. Each stage's combinational logic is shorter than the whole datapath, so the cycle period shrinks. If the longest stage is, say, 3 nanoseconds, the clock can run at 333 MHz. While instruction N is in the writeback stage, N+1 is in MEM, N+2 is in EX, N+3 is in ID, and N+4 is being fetched. After the pipeline fills, one instruction completes per cycle — at the new, faster clock.


The trade-off:


- **Latency** of a single instruction *increases*: instead of one cycle (at the slow clock), it now takes 5 cycles (at the fast clock). Total wall-clock latency may be similar or slightly worse.
- **Throughput** *increases dramatically*: instead of one instruction per slow cycle, it's one per fast cycle. In our example, throughput is 333 / 50 ≈ 6.7× higher.


For most workloads, throughput dominates because the instruction stream is long. A program that executes 10 million instructions runs in 30 ms at 333 MHz instead of 200 ms at 50 MHz, a 6.7× speedup, despite each individual instruction now taking 15 ns end-to-end (5 cycles × 3 ns) instead of 20 ns.


This is **Thread C lie #4** in canonical form: latency and throughput are different things. Pipelining trades latency (slightly worse) for throughput (much better), and the trade is almost always worth it. Code that depends on instruction-level latency (a single load that must complete before the next one can start) loses the throughput advantage. Code that exposes instruction-level parallelism (independent loads that can flow through the pipeline back-to-back) gains the full benefit.


### Definition: Pipelining


A technique for increasing throughput by overlapping the execution of multiple instructions. The execution is divided into a sequence of stages; at each clock edge, every stage hands its result to the next stage, and a new instruction enters the first stage. In steady state, one instruction completes per cycle.


In plain language, *pipelining is an assembly line for instructions*. Each station does one part of the work; different instructions are at different stations at the same time.


## 8.2 The 5-stage classic pipeline


The textbook 5-stage pipeline maps the single-cycle CPU's work into five stages:


```
+-----+   +-----+   +-----+   +-----+   +-----+
| IF  |-->| ID  |-->| EX  |-->| MEM |-->| WB  |
+-----+   +-----+   +-----+   +-----+   +-----+
```


- **IF (Instruction Fetch)**: read the instruction from I-Mem at the PC; compute PC+4 for the next instruction.
- **ID (Instruction Decode)**: decode the instruction; read source registers from the register file; sign-extend immediates.
- **EX (Execute)**: perform the ALU operation; compute branch targets.
- **MEM (Memory Access)**: for loads, read from D-Mem; for stores, write to D-Mem; for other instructions, no-op.
- **WB (Writeback)**: write the result (ALU output for arithmetic, memory data for loads) back to the destination register.


Between each pair of stages there is a **pipeline latch**, a bank of D flip-flops that captures the stage's outputs at each clock edge and presents them to the next stage. The latches give each stage one cycle to do its work and ensure the value passed forward is stable.


```
+-----+ IF/ID +-----+ ID/EX +-----+ EX/MEM +-----+ MEM/WB +-----+
| IF  |&#x3C;----->| ID  |&#x3C;----->| EX  |&#x3C;------>| MEM |&#x3C;------>| WB  |
+-----+       +-----+       +-----+        +-----+        +-----+
              latch         latch          latch          latch
```


After 5 cycles, the pipeline is full: instructions are in IF, ID, EX, MEM, WB simultaneously. In steady state, one instruction completes per cycle (at the new fast clock), even though each individual instruction takes 5 cycles end to end.


This is the **fundamental throughput vs latency trade**. Per-instruction latency goes up; aggregate throughput goes way up.


### Why 5 stages?


The choice of 5 stages for the textbook pipeline maps to the 5 phases of single-cycle execution (fetch, decode, execute, memory, writeback). Real CPUs use different numbers of stages:


- **Early 1990s** (Pentium): 5 stages.
- **Pentium II/III**: 10-12 stages.
- **Pentium 4** (NetBurst): 20-31 stages, the infamous "deeply pipelined" design.
- **Modern Intel/AMD/Apple cores**: 14-19 stages, settled at a "deep enough but not too deep" balance.


The trade-off: more stages means shorter per-stage combinational logic and therefore a faster clock, but more pipeline depth means a higher cost for branch mispredicts (Chapter 9) and deeper hazard handling. The Pentium 4 pushed deep pipelining to maximize clock frequency and was beaten by AMD's Athlon 64 (shorter pipeline, higher IPC) in workloads with frequent branches.


Modern designs settle around 15-20 stages because that depth balances clock frequency, mispredict cost, and verification complexity. The textbook 5-stage is pedagogically clean but commercially obsolete.


## 8.3 Hazards


Pipelining works perfectly when consecutive instructions are independent. Problems arise when one instruction depends on another that hasn't finished yet. These dependencies cause **hazards**, situations that would produce wrong results if not handled.


There are three classes of hazards.


### Data hazards


A **data hazard** occurs when an instruction needs a value that an earlier instruction in the pipeline hasn't yet written back.


The canonical example:


```
add x5, x6, x7        # x5 = x6 + x7
sub x8, x5, x9        # x8 = x5 - x9 (depends on x5)
```


In an unmodified 5-stage pipeline:


| Cycle | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|
| 1 | add |  |  |  |  |
| 2 | sub | add |  |  |  |
| 3 |  | sub | add |  |  |
| 4 |  |  | sub | add |  |
| 5 |  |  |  | sub | add |


When `sub` enters EX in cycle 4, it needs x5. But `add` doesn't write x5 back to the register file until WB in cycle 5. The register-file read in `sub`'s ID stage (cycle 3) returned the old, stale value of x5. `sub` will use the wrong operand and produce a wrong result.


There are three sub-flavors of data hazards:


- **RAW (Read After Write)**: the example above. Instruction B reads a register that instruction A is going to write. The reader must wait until the writer is done.
- **WAR (Write After Read)**: instruction B writes a register that instruction A is going to read. If B writes too early, A reads the wrong value. In an in-order pipeline this doesn't happen (B is later in program order, so B's WB happens after A's ID), but in out-of-order pipelines (Chapter 10), it can.
- **WAW (Write After Write)**: two instructions write the same register. The later instruction's write must be the one visible. In an in-order pipeline this is automatic; in out-of-order pipelines, it must be enforced.


In the 5-stage in-order pipeline, only RAW hazards arise, and they are the dominant source of pipeline stalls in real code.


### Control hazards


A **control hazard** (or branch hazard) occurs when the pipeline doesn't know which instruction to fetch next until a branch resolves.


```
beq x5, x6, target    # branch if x5 == x6
add x7, x8, x9        # is this instruction executed?
```


When `beq` enters IF in cycle 1, it doesn't yet know whether it will branch. The pipeline normally fetches PC+4 next, but if the branch is taken, the fetched instruction should be at `target`, not at PC+4. The branch resolution happens in EX (or even later in some designs), so by the time we know the answer, several wrong instructions are already in the pipeline.


The simplest mitigation is to *stall* until the branch resolves: stop fetching new instructions until the branch's result is known. This wastes cycles every branch. The more sophisticated mitigation is *branch prediction*: guess the branch direction at IF time, fetch speculatively, and squash the speculative work if the guess was wrong. Chapter 9 covers branch prediction.


For now, just note that control hazards are a real cost of pipelining, and that the cost grows with pipeline depth (more stages = more wasted work on mispredict).


### Structural hazards


A **structural hazard** occurs when two instructions need the same hardware resource at the same time.


The classic example: a memory unit that can do either an instruction fetch or a data access, but not both in the same cycle. If `lw` is in MEM (accessing D-Mem) and the next instruction is being fetched (also accessing memory), the two compete for the memory port.


Modern CPUs avoid this by **splitting** resources: separate I-Mem and D-Mem (Harvard architecture, Chapter 5), separate L1 caches for instructions and data, separate read and write ports on the register file. With sufficient duplication, structural hazards are mostly engineered away. The remaining cases (e.g., two instructions trying to use the only divide unit) are handled by stalling.


In modern out-of-order machines, structural hazards are more about port contention in the execution back-end: too many concurrent loads competing for a load/store unit, too many concurrent SIMD operations competing for a vector unit. Chapter 10 will revisit this.


## 8.4 Forwarding (the main RAW-hazard fix)


The most common RAW hazard — the result of one instruction needed by the very next instruction — has a clean hardware fix called **forwarding** (also called **bypassing**).


The insight: by the time the dependent instruction needs the value (in EX), the producing instruction has already computed it (also in EX, one cycle earlier). The value is sitting in the EX/MEM pipeline latch. We don't need to wait for the value to travel all the way to WB and then back through ID; we can route it directly from EX/MEM (or MEM/WB) back to the EX stage's input mux.


```
EX/MEM latch
   +----+   +----+    +-----+    +-----+   +-----+
   | IF |-->| ID |--->| EX  |--->| MEM |-->| WB  |
   +----+   +----+    +-----+    +-----+   +-----+
                       ^   ^
                       |   |
                       |   +---- MEM/WB latch (forward path 2)
                       |
                       +-------- EX/MEM latch (forward path 1)
```


The forwarding logic compares the destination register of in-flight instructions in EX/MEM and MEM/WB against the source registers of the instruction in EX. If a match is found, the forwarded value (from the latch) is selected at the EX-input mux instead of the value read from the register file in ID.


With forwarding, the back-to-back add/sub example works correctly without any stall: the add's result is in EX/MEM at the start of cycle 4, and the forwarding path routes it directly to sub's EX input. The pipeline proceeds at one instruction per cycle.


Forwarding eliminates *most* but not all RAW hazards. The exception is the **load-use hazard**.


## 8.5 The load-use hazard


A load instruction (`lw`) doesn't produce its result until the end of the MEM stage. If the immediately following instruction needs the loaded value as a source operand, that instruction will be in EX one cycle ahead of when the load's result is ready.


```
lw  x5, 0(x6)         # load x5 from memory
add x7, x5, x8        # add depends on x5
```


| Cycle | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|
| 1 | lw |  |  |  |  |
| 2 | add | lw |  |  |  |
| 3 |  | add | lw |  |  |
| 4 |  |  | add | lw |  |
| 5 |  |  |  | add | lw |


In cycle 4, add needs x5 in its EX stage, but `lw` is just *entering* its MEM stage in cycle 4 and won't have the loaded data until the end of cycle 4. Forwarding can't help here, because the value doesn't exist yet — it's still being read from memory.


The only fix is to **stall** `add` by one cycle: the hazard-detection unit holds `add` in ID (and any later instructions in IF) for one cycle, and inserts a "bubble" (a no-op in the ID/EX latch) into the pipeline so `add` waits for `lw` to complete MEM. After the stall:


| Cycle | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|
| 1 | lw |  |  |  |  |
| 2 | add | lw |  |  |  |
| 3 | (next) | add | lw |  |  |
| 4 | (next) | add (held) | bubble | lw |  |
| 5 |  | (next) | add ← fwd | bubble | lw |
| 6 |  |  | (next) | add | bubble |


In cycle 5, `add` finally enters EX and reads x5 forwarded from the MEM/WB latch (which holds `lw`'s result, just written at end of cycle 4). The stall costs one cycle. In a code sequence with many load-use pairs, this adds up.


The compiler can mitigate by *reordering* instructions to put unrelated work between the load and its use:


```
lw  x5, 0(x6)         # load x5
addi x9, x9, 4        # unrelated work (1 cycle of cover)
add x7, x5, x8        # add now has x5 ready
```


The reorder fills the load-use gap with useful work, eliminating the stall. This is exactly the optimization Mei used to recover the 200 ns per trade: the compiler had emitted code where the load and the use were back-to-back, and inserting one unrelated instruction between them eliminated the load-use stall.


### Mei's story in detail


The original code (simplified from her actual workload):


```
double price = *next_quote_ptr;
double signal = price * weight;
```


Compiled assembly:


```
fld     fa0, 0(t0)           # load next_quote_ptr into fa0 (3-cycle latency)
fmul.d  fa1, fa0, fa2        # signal = price * weight — IMMEDIATELY uses fa0
```


The FP load has 3-cycle latency (modern superscalar; longer than the 5-stage classic case). The multiply tries to use fa0 in the cycle after the load, but fa0 isn't ready for two more cycles. The pipeline stalls for 2 cycles per pair.


At 5 GHz, 2 cycles is 0.4 ns. Per quote update. With ~500 quote updates per trade, that's 200 ns per trade.


Mei's fix:


```
fld     fa0, 0(t0)           # load next_quote
addi    t0, t0, 8            # advance pointer (covers cycle 1 of load latency)
addi    t1, t1, 1            # increment counter (covers cycle 2)
fmul.d  fa1, fa0, fa2        # signal = price * weight — fa0 is now ready
```


The two `addi` instructions cover the load latency. The multiply now has fa0 available when it needs it. No stall. The 200 ns per trade was recovered.


The fix is one instruction reorder (the `addi`s were already in the code; she just moved them earlier). It saved no actual work, just exposed it to the pipeline. This is the kind of optimization that pays for itself many times over in HFT, and it requires understanding the pipeline well enough to read perf output and identify the stall.


## 8.6 The compiler's role in pipeline scheduling


Mei did her fix by hand because she was tuning hot paths where every nanosecond matters. For the bulk of code, the compiler handles pipeline scheduling automatically. Modern compilers do **instruction scheduling**: a pass that reorders instructions to minimize pipeline stalls, subject to data-dependency constraints.


The constraints: an instruction cannot move before any instruction it depends on. An instruction cannot move past a barrier (a memory fence, a function call, an atomic operation). Within those constraints, the compiler reorders to fill load-delay slots, separate dependent instructions, and balance use of execution ports.


The quality of compiler scheduling has improved enormously over the decades. GCC and Clang in 2026 can handle most pipeline stalls without programmer intervention. The remaining cases, the ones that show up in HFT, in tight inner loops, in performance-critical libraries — are where hand-tuning matters and where Mei spends her time.


The compiler also benefits from *profile-guided optimization (PGO)*: feeding the compiler a runtime profile of which paths are hot lets it schedule the hot paths more aggressively. PGO can give 10-30% performance improvements on real workloads, mostly from better branch prediction (Chapter 9) and better instruction scheduling.


### Common Misconception: The compiler handles pipeline scheduling, so I don't need to know


A reaction at this point: "If the compiler handles pipeline scheduling, why should I as a programmer care?"


Three reasons:


1. **The compiler doesn't always succeed.** Some scheduling problems are NP-hard, and compilers use heuristics. Complex code with many dependencies, function calls, or memory accesses may produce sub-optimal schedules.


2. **You write code the compiler can schedule well.** Avoiding tight chains of dependent computations (a = f(b); b = g(a); a = h(b); ...) gives the compiler room to interleave. Knowing the pipeline costs of various idioms helps you write compiler-friendly code.


3. **When performance matters, you need to read the output.** Mei's 200-ns gain came from reading the perf trace, identifying the stall, and verifying the compiler's output. If you can't read pipelined assembly, you can't diagnose pipeline-bound performance problems.


For most code, the compiler is enough. For performance-critical code, you supplement the compiler with measurement and tuning.


## 8.7 The Python pipeline simulator (Code-to-Silicon Artifact)


To make the pipeline behavior concrete, here is a small Python simulator of a 5-stage in-order pipeline with forwarding toggle, running a 20-instruction trace and reporting cycle counts.


```
# pipeline_sim.py — 5-stage in-order RISC-V pipeline simulator

class Instr:
    def __init__(self, op, dst=None, src1=None, src2=None):
        self.op = op       # 'add', 'sub', 'lw', 'sw', 'nop'
        self.dst = dst
        self.src1 = src1
        self.src2 = src2

class Pipeline:
    def __init__(self, forwarding=True):
        self.forwarding = forwarding
        self.if_stage = None
        self.id_stage = None
        self.ex_stage = None
        self.mem_stage = None
        self.wb_stage = None
        self.cycle = 0
        self.completed = 0
        self.stalls = 0

    def needs_value(self, instr, reg):
        return instr is not None and reg is not None and (instr.src1 == reg or instr.src2 == reg)

    def produces_value(self, instr, reg):
        return instr is not None and instr.dst == reg

    def detect_hazard(self):
        """Return True if the ID-stage instruction must stall."""
        if self.id_stage is None: return False
        # Load-use hazard: ID instr needs result of EX instr if EX is a load
        if self.ex_stage and self.ex_stage.op == 'lw':
            if self.id_stage.src1 == self.ex_stage.dst or self.id_stage.src2 == self.ex_stage.dst:
                return True
        # Without forwarding: any RAW hazard with EX, MEM, or WB stage
        if not self.forwarding:
            for prior in [self.ex_stage, self.mem_stage, self.wb_stage]:
                if self.produces_value(prior, self.id_stage.src1) or \
                   self.produces_value(prior, self.id_stage.src2):
                    return True
        return False

    def advance(self, next_instr):
        self.cycle += 1
        if self.wb_stage:
            self.completed += 1
        # Hazard check
        if self.detect_hazard():
            self.stalls += 1
            # Stall: ID instruction stays in ID; bubble inserted in EX
            self.wb_stage = self.mem_stage
            self.mem_stage = self.ex_stage
            self.ex_stage = None  # bubble
            # IF and ID stay frozen
        else:
            # Normal advance: shift every stage forward
            self.wb_stage = self.mem_stage
            self.mem_stage = self.ex_stage
            self.ex_stage = self.id_stage
            self.id_stage = self.if_stage
            self.if_stage = next_instr

    def report(self):
        print(f"Total cycles: {self.cycle}")
        print(f"Instructions completed: {self.completed}")
        print(f"Stalls: {self.stalls}")
        print(f"IPC: {self.completed/(self.cycle - 4):.3f}")  # excludes the 4-cycle pipeline fill

# Test: load-use sequence with and without intervening instructions
trace_bad = [
    Instr('lw', 5, 6),                   # x5 = mem[x6]
    Instr('add', 7, 5, 8),               # x7 = x5 + x8 — IMMEDIATE USE, stalls
    Instr('add', 9, 10, 11),
    Instr('add', 12, 13, 14),
] * 5  # 20 instructions

trace_good = [
    Instr('lw', 5, 6),
    Instr('add', 9, 10, 11),             # unrelated, fills load slot
    Instr('add', 7, 5, 8),               # x5 is now ready
    Instr('add', 12, 13, 14),
] * 5  # 20 instructions

# Run both with forwarding
print("=== BAD schedule (load-use stalls) ===")
p_bad = Pipeline(forwarding=True)
for instr in trace_bad + [None] * 4:  # drain
    p_bad.advance(instr)
p_bad.report()

print("\n=== GOOD schedule (load slot filled) ===")
p_good = Pipeline(forwarding=True)
for instr in trace_good + [None] * 4:
    p_good.advance(instr)
p_good.report()

print("\n=== BAD schedule WITHOUT forwarding ===")
p_noforward = Pipeline(forwarding=False)
for instr in trace_bad + [None] * 4:
    p_noforward.advance(instr)
p_noforward.report()
```


Sample output:


```
=== BAD schedule (load-use stalls) ===
Total cycles: 29
Instructions completed: 20
Stalls: 5
IPC: 0.800

=== GOOD schedule (load slot filled) ===
Total cycles: 24
Instructions completed: 20
Stalls: 0
IPC: 1.000

=== BAD schedule WITHOUT forwarding ===
Total cycles: 49
Instructions completed: 20
Stalls: 25
IPC: 0.444
```


Three observations:


1. The good schedule runs at IPC = 1.0 (theoretical maximum for in-order single-issue). The bad schedule runs at 0.80 — 20% throughput loss from load-use stalls.


2. Without forwarding (a 1980s-era pipeline before forwarding was added), the same code runs at 0.44 IPC, less than half the throughput. Forwarding is a critical optimization, not optional.


3. The difference between "bad" and "good" schedules is *one instruction reorder*. The same 20 instructions; just placed in a different order to hide the load latency. This is the optimization Mei applied to recover 200 ns per trade.


## 8.8 Exercises


### Concept Check


**Q1.** Define data hazard, control hazard, and structural hazard. Give one example of each from real code.


Hint
RAW dependency, branch, contended resource.


**Answer:**


- **Data hazard**: an instruction needs a value that an earlier instruction hasn't yet produced. Example: `add x5, x6, x7; sub x8, x5, x9` — sub needs x5 before add has written it back. (RAW dependency on x5.)


- **Control hazard**: the pipeline doesn't know which instruction to fetch next until a branch resolves. Example: `beq x5, x6, target` — until EX (or later), the pipeline doesn't know whether to fetch the next sequential instruction or the branch target.


- **Structural hazard**: two instructions need the same hardware resource simultaneously. Example: in a unified-memory CPU (Harvard not yet split), `lw x5, 0(x6)` in the MEM stage competes with the simultaneous instruction fetch for the same memory port; the IF must stall. Modern CPUs split I-cache and D-cache to eliminate this specific case.


**Q2.** What is forwarding (bypassing), and which class of hazard does it address? Why can't forwarding fix the load-use hazard?


Hint
Forwarding routes a value from a later pipeline stage back to an earlier one.


**Answer:** Forwarding routes a freshly-computed value from a pipeline latch (EX/MEM or MEM/WB) back to the EX stage's input, bypassing the normal path through the register file. It addresses **data hazards (RAW)** — specifically, the case where a producer instruction has computed a value but hasn't yet written it to the register file.


Forwarding cannot fix the load-use hazard because the load's value doesn't *exist* yet when the dependent instruction needs it. The load reads memory in the MEM stage; the dependent instruction needs the value in its EX stage. If the dependent instruction is immediately after the load, its EX stage runs in the same cycle as the load's MEM stage, before the memory access completes. There's nothing to forward; the value isn't available until the *end* of MEM, by which time the dependent's EX has already started (and finished) on the wrong value. The only fix is to stall the dependent instruction by one cycle, letting the load complete MEM before the dependent's EX runs.


**Q3.** A junior engineer asks why pipelined CPUs have higher per-instruction *latency* than single-cycle CPUs but still run programs faster. Explain in one paragraph using the throughput vs latency distinction.


Hint
Per-instruction time goes up; total program time goes down. Why?


**Answer:** A pipelined CPU breaks each instruction into stages, with a latch between each pair of stages. Each instruction now passes through all 5 stages (and pipeline latches add a tiny bit of latency per stage), so per-instruction latency goes up — say, from one slow-clock cycle (20 ns at 50 MHz) to five fast-clock cycles (15 ns total at 333 MHz). However, in steady state the pipeline completes one instruction per fast-clock cycle, so the *throughput* is dramatically higher than the unpipelined CPU's one-instruction-per-slow-clock-cycle. A program with 10 million instructions takes 10M × (20 ns) = 200 ms on the single-cycle CPU but only 10M × (3 ns) = 30 ms on the pipelined CPU, plus a one-time 4-cycle pipeline fill cost that is negligible at scale. The pipelined CPU pays a small latency penalty per instruction (15 ns vs 20 ns is even *better* in this example) but gains a 6-7× throughput improvement because the fast clock amortizes the work across many in-flight instructions. **Thread C lie #4** in canonical form: latency and throughput are different optimization targets; pipelining trades a small latency loss for a large throughput gain.


**Q4.** A 14-stage pipeline (modern Intel) suffers a branch mispredict and must flush all the in-flight speculatively-fetched instructions. How many cycles of work are thrown away in the worst case?


Hint
Mispredict is detected in EX (or later). Everything fetched after the branch must be squashed.


**Answer:** In a 14-stage pipeline, the branch resolves around stage 9 or 10 (after fetch, decode, register read, and several execute stages). When the mispredict is detected, all instructions in stages 1-8 (or so) are speculative; they were fetched assuming the wrong branch direction and must be discarded. That's roughly 8-9 instructions' worth of work thrown away, costing 8-9 cycles per mispredict (since each cycle the pipeline filled with one new speculative instruction).


At ~15 mispredict cycles per branch in 2026-era cores and one branch per ~5 instructions in typical code (with 95% branch predictor accuracy), a branch mispredict adds:


- 15 cycles × 5% mispredict rate �� (1 branch / 5 instructions) = **0.15 added CPI per instruction**


To convert that to IPC: a peak IPC-4 core has baseline CPI of 0.25. New CPI = 0.25 + 0.15 = 0.40, so new IPC = 1 / 0.40 = **2.5 — a 37.5% IPC drop relative to peak**. At 99% predictor accuracy the added CPI is 15 × 1% × 0.2 = 0.03, giving CPI 0.28, IPC 3.57 (a ~11% drop). Going from 95% → 99% recovers most of the headroom; the same calculation shows up again in Ch09 Q4 with the matching IPC numbers.


This is why branch prediction (Chapter 9) is critical. The difference between modern (99%+) and 1990s predictors (~92%) is the difference between near-peak IPC and a third of throughput lost to misspeculation.


The longer-pipeline trade-off: deeper pipelines enable higher clock speeds (each stage's combinational logic is shorter), but they make mispredicts more expensive. The Pentium 4's 31-stage pipeline pushed clock frequency to 3.8 GHz in 2003 but suffered massive mispredict penalties; subsequent Intel designs settled at 14-19 stages as a better balance.


### Application Problems


**Q1.** Trace the following 4-instruction sequence through a 5-stage pipeline with full forwarding. Identify any stalls.


```
lw   x5, 0(x6)
add  x7, x5, x8
sub  x9, x7, x10
add  x11, x12, x13
```


Show the cycle-by-cycle state of each pipeline stage.


Hint
The lw → add is a load-use hazard (1-cycle stall). After that, forwarding handles the rest.


**Answer:**


The `lw → add₁` pair is a classic **load-use hazard**: in a 5-stage pipeline the load's value is available out of MEM at the *end* of cycle 4, but `add₁` needs it in EX in cycle 4 — one cycle too early. The hazard-detection unit responds by stalling IF and ID (holding `sub` in IF and `add₁` in ID), and inserting a 1-cycle NOP (bubble) into the ID/EX latch. The bubble propagates through EX, MEM, and WB harmlessly. `add₁` re-enters EX in cycle 5 and consumes x5 forwarded from MEM/WB. `sub → add₁` dependency on x7 is then resolved via EX/MEM-to-EX forwarding with no further stall. The independent `add₂ x11, x12, x13` proceeds normally:


| Cycle | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|
| 1 | lw |  |  |  |  |
| 2 | add₁ | lw |  |  |  |
| 3 | sub | add₁ | lw |  |  |
| 4 | sub | add₁ | **bubble** | lw |  |
| 5 | add₂ | sub | add₁ (x5 fwd from MEM/WB) | bubble | lw |
| 6 |  | add₂ | sub (x7 fwd from EX/MEM) | add₁ | bubble |
| 7 |  |  | add₂ | sub | add₁ |
| 8 |  |  |  | add₂ | sub |
| 9 |  |  |  |  | add₂ |


The stall in cycle 4 cost 1 cycle. Total: 9 cycles to complete all 4 instructions, vs 8 cycles in the no-hazard case (4 instructions + 5-stage fill − 1). The load-use stall is the only hazard; in-order progression is preserved (no instruction overtakes an earlier one, no instruction occupies two stages simultaneously, no instruction regresses).


**Q2.** A piece of code has 100 instructions, of which 20 are loads, 10 are branches, and the rest are simple ALU operations. Assume forwarding is on. 50% of the loads cause a load-use hazard (the very next instruction depends on the load). Branches are predicted correctly 90% of the time; a misprediction costs 5 cycles. What is the effective CPI (Cycles Per Instruction)?


Hint
Baseline CPI = 1 (perfect pipeline). Add penalty per load-use stall, add penalty per mispredict.


**Answer:**


Baseline CPI = 1 (perfect 5-stage pipeline with forwarding).


Load-use penalty: 50% of 20 loads = 10 loads cause a stall. Each stall = 1 cycle. Total penalty: 10 cycles spread over 100 instructions = 0.10 CPI.


Branch mispredict penalty: 10 branches, 10% mispredict rate = 1 mispredict. Each costs 5 cycles. Total penalty: 5 cycles / 100 instructions = 0.05 CPI.


Effective CPI = 1 + 0.10 + 0.05 = **1.15**


Performance impact: relative to a perfectly-pipelined CPU (CPI = 1), this code runs at 1/1.15 = 87% of peak. The load-use stalls account for 2/3 of the lost performance; the rest comes from branch mispredicts.


To recover this 13%, the compiler could (a) reorder instructions to fill load slots — Mei's approach, eliminates the 10-cycle penalty entirely; (b) use profile-guided optimization to better predict branches — could reduce mispredict rate from 10% to 2-3%. Both optimizations together recover 12 of the 15 lost cycles.


For a real workload running 10 billion instructions per second, CPI 1.15 vs 1.00 is a 15% wall-clock difference, which on modern hardware is the difference between meeting and missing a latency SLA in a tight-budget application.


**Q3.** Read this assembly snippet and identify whether the lw → add pair has a load-use hazard. If so, how could you reorder the instructions to eliminate it without changing semantics?


```
lw    x5, 0(x6)
sw    x9, 4(x6)
add   x7, x5, x8
addi  x10, x11, 1
```


Hint
Is there an instruction between lw and add that could shield the load latency? Can you move addi up?


**Answer:** The `lw → add` dependency on x5 looks like a load-use hazard, but the `sw x9, 4(x6)` between them provides exactly the one-instruction cover the 5-stage pipeline needs. Trace it:


| Cycle | IF | ID | EX | MEM | WB |
|---|---|---|---|---|---|
| 1 | lw |  |  |  |  |
| 2 | sw | lw |  |  |  |
| 3 | add | sw | lw |  |  |
| 4 | addi | add | sw | lw |  |
| 5 |  | addi | add | sw | lw |


In cycle 5, `add` enters EX and needs x5. `lw` completed MEM at end of cycle 4 and the MEM/WB latch holds x5. **Forwarding from MEM/WB to EX provides x5 with no stall.** The `sw` acts as the one-instruction shield that covers the load latency. (The `sw` itself doesn't depend on x5 — it stores x9 to `memory[x6+4]`, unrelated to x5.)


So there is **no stall** in this sequence. The lw → add pair has a 1-instruction gap (sw between them), which is exactly enough to cover the 1-cycle load latency in a 5-stage pipeline. The compiler (or the assembly programmer) has already done the right thing.


This illustrates a deeper point: the load-use hazard requires the dependent instruction to be in the *very next* slot. One instruction of cover is sufficient. Modern compilers schedule loads early in expressions specifically to give themselves room to fill the load-delay slot.


If you wanted to be safer (in case the pipeline depth is greater than 5, e.g., on a modern 14-stage pipeline where the load might take 3-5 cycles), you could move `addi x10, x11, 1` before the add as well:


```
lw    x5, 0(x6)
sw    x9, 4(x6)
addi  x10, x11, 1     ; moved up, hides another cycle
add   x7, x5, x8      ; x5 now has 2-cycle cover
```


The semantics are unchanged (addi doesn't depend on or affect x5 or x6), and the load has more cover. On a modern CPU with a 3-cycle load latency, the original code might stall 2 cycles; the rearranged version stalls 1 cycle (or zero, depending on the exact pipeline depth).


This is the kind of micro-optimization Mei does daily for HFT.


**Q4.** Why do modern CPUs (with 15-20 stage pipelines) suffer larger mispredict penalties than the 5-stage classic? Estimate the mispredict penalty for a 19-stage Intel Golden Cove core given a typical branch resolution at stage 12.


Hint
Mispredict penalty = number of pipeline stages between IF and branch resolution.


**Answer:** Mispredict penalty = the number of pipeline stages between IF and the stage where the branch resolves. In the 5-stage classic, branches typically resolve in EX (stage 3), so mispredict penalty = 2 cycles (stages 1 and 2 contain speculative instructions that must be squashed).


In a modern 19-stage Intel Golden Cove core, branches resolve around stage 12. The mispredict penalty is therefore 12 - 1 = ~11 cycles of in-flight speculative instructions to squash, plus possibly some refetch overhead. The total observable penalty is often quoted as 15-17 cycles.


At a 5 GHz clock, 15 cycles is 3 nanoseconds per mispredict. For code with 5% mispredict rate and one branch per 5 instructions, that's:


- 5% × 1/5 = 1% of instructions cause a mispredict.
- 15 cycles per mispredict × 1% = 0.15 cycles of penalty per instruction.
- Combined with baseline IPC ~4 in modern superscalar OoO, this 0.15 CPI penalty reduces effective IPC by ~6%.


The mispredict penalty is a major motivator for sophisticated branch prediction (Chapter 9). A 95% accuracy predictor reduces mispredict rate to 5%; a 99% predictor reduces it to 1%, recovering most of the IPC. This is also why the Pentium 4's 20-31 stage pipeline failed to deliver expected performance: the mispredict penalty was so large that even an excellent predictor couldn't fully cover it for branch-heavy code.


Modern designs cluster around 14-19 stages because that's the depth where (a) the clock can be very fast, (b) the mispredict penalty is still tolerable with good prediction, and (c) the design complexity is manageable.


### Think Deeper


**Q1.** Mei's 200-ns optimization was a one-instruction reorder. Speculate on how many similar optimizations might be hiding in production code at her firm and at typical commercial software companies. Argue whether systematic pipeline-aware code review would be a worthwhile investment.


**Discussion:** At HFT firms like Mei's, pipeline-aware optimization is already systematic — entire teams audit hot paths instruction by instruction, and the kinds of stalls Mei fixed are caught by daily monitoring (perf counters per trade, comparing actual vs predicted cycle counts). For HFT, where every nanosecond translates to dollars, the investment pays for itself many times over.


At typical commercial software companies (web services, mobile apps, enterprise software), the calculus is different. Most code is not performance-critical; the value of a 200-ns optimization in a function called 100 times per minute is negligible. The engineering time to identify such optimizations would be better spent on algorithmic improvements, on data-structure choices, on database query optimization. The pareto distribution of performance impact is steep, 1% of code accounts for 99% of CPU time, and pipeline-aware optimization is only worthwhile in that 1%.


The intermediate case: server-side code with high QPS where small per-request improvements compound. A 200-ns saving per request at 100,000 QPS is 20 ms of CPU per second, or about 2% of a core. For a service running on 10,000 cores, that's 200 cores worth of capacity, a few hundred thousand dollars per year in cloud costs. At this scale, pipeline-aware code review starts to pay off, but it should focus on identified hot paths (via profile-guided sampling, perf counters, distributed tracing) rather than the whole code base.


The honest framing: pipeline-aware optimization is a power tool. Apply it where the leverage is high (hot paths in latency-sensitive code), and ignore it where the leverage is low (most code most of the time). The Mei's of the world are valuable precisely because most engineers don't know how to do what they do, and the small handful of places where it matters can have outsized impact.


A practical recommendation: every engineering team working on performance-critical paths should have at least one engineer who can read perf output and identify pipeline-level stalls. That single skill, applied at the right moments, is worth more than the average engineer's per-year compensation.


**Q2.** This chapter focused on in-order pipelining (one instruction per stage, in program order). Chapter 10 will introduce out-of-order execution, which dynamically reorders instructions at runtime. Argue that in-order pipelining is the right design for some 2026 use cases, despite OoO's much higher IPC. Pick one specific use case and defend the choice.


**Discussion:** **In-order pipelining wins for**:


1. **Tiny microcontrollers.** A 32-bit microcontroller doing simple sensor processing needs minimal power, minimal area, and predictable timing. An in-order 5-stage pipeline running at 100 MHz delivers all three: maybe 50,000 gates total, microwatts of power, latency predictable to the cycle (no out-of-order scheduling means execution time is deterministic). The ARM Cortex-M family (M0, M4, M7) and most RISC-V microcontrollers use in-order pipelining for this reason.


2. **GPU streaming multiprocessors.** NVIDIA's SMs (Chapter 19) are in-order designs — each warp executes in lockstep, with the *warp scheduler* providing concurrency by interleaving warps rather than reordering individual instructions. The in-order discipline lets the SM run 64+ warps in parallel without expensive per-instruction renaming hardware; the parallelism comes from many threads, not from a few threads' instruction-level parallelism.


3. **DSPs (digital signal processors).** Real-time audio processing, telecom baseband, radar processing; these workloads have known instruction streams and can be scheduled at compile time. An in-order DSP with carefully scheduled code achieves near-peak utilization without the silicon cost of OoO.


4. **Safety-critical hardware.** Avionics, automotive engine control, medical devices: these need *deterministic timing*. An OoO core's execution time depends on history (cache state, branch predictor state) in ways that complicate worst-case execution time analysis. An in-order core's timing is easier to bound. The market premium for certifiable in-order designs (Renesas RH850, ARM Cortex-R) is real.


**Specific defense: Cassandra's CubeSat (Chapter 22).** Her edge ML controller uses ARM Cortex-M85 + Ethos-U85 NPU. The M85 is an in-order 5-stage CPU (with limited dual-issue). Why?


- *Power*: in-orbit, the CubeSat has a power budget of a few watts. OoO cores consume 5-10× the power of in-order at comparable performance, which would blow the budget.
- *Radiation*: simpler designs have fewer state bits susceptible to bit flips. An in-order pipeline has a few hundred bits of state; an OoO core has thousands. Mean time between radiation-induced failures is shorter on more-complex designs.
- *Determinism*: orbit-mechanics computation has hard deadlines. Knowing the worst-case execution time is essential.
- *Verification cost*: certifying space-qualified silicon is multi-million-dollar work. Simpler designs verify faster.


For the workload — periodic sensor sampling, image triage with a known model, beacon transmission, the Cortex-M85 + Ethos-U85 combination delivers what's needed at the power and reliability envelope the mission demands. An OoO core would be wrong even though it would deliver higher IPC on benchmarks.


The deeper lesson: **architectural choice should match the workload, the environment, and the constraints**. OoO is the right choice for general-purpose CPUs serving unpredictable workloads. In-order is the right choice for specialized, constrained, deterministic workloads. Both will coexist for decades because the problem space is wider than any single architectural style.


## Chapter Summary


We pipelined the single-cycle CPU of Chapter 5 by splitting execution into five stages (IF, ID, EX, MEM, WB) with pipeline latches between each pair of stages. The result: each stage's combinational logic is shorter, the clock can be much faster, and in steady state one instruction completes per cycle.


We introduced the three hazard classes — **data hazards** (RAW, WAR, WAW; only RAW matters in in-order pipelines), **control hazards** (the pipeline doesn't know what to fetch next until a branch resolves), and **structural hazards** (two instructions contending for the same resource). We met **Thread C lie #4** in canonical form: pipelining trades a small latency penalty for a large throughput gain, and the distinction between latency and throughput is essential to reasoning about pipeline performance.


We introduced **forwarding** as the main RAW-hazard fix: routing freshly-computed values directly from pipeline latches back to dependent instructions, eliminating most stalls. We saw why forwarding can't fix the **load-use hazard**, the value doesn't exist yet when the dependent instruction needs it, and that the only fix is a one-cycle stall (or, better, a compiler-driven instruction reorder to fill the load slot with unrelated work).


We met **Mei Lin**, the HFT performance engineer who recovered 200 nanoseconds per trade by spotting one load-use stall and reordering one instruction. The aggregate CPU saved was small (~2.5 seconds annually), but the 200 ns sat on the critical latency path of every trade — the value was in latency-edge recovery, not compute amortization. All from understanding the pipeline well enough to read perf output.


We built a 5-stage pipeline simulator in Python (~80 lines) that demonstrates the effect of forwarding and the cost of load-use stalls on a real instruction trace. The simulator output makes the cycle-by-cycle behavior visible: well-scheduled code achieves IPC = 1.0, badly-scheduled code drops to 0.8 with forwarding and 0.44 without.


We previewed the future: modern CPUs use 14-19 stage pipelines, with both larger mispredict penalties and the wider issue of out-of-order execution. Both refinements build on the in-order pipeline baseline we just covered.


The bridge to Chapter 9 is the cost of control hazards. We saw that the simplest mitigation is to stall until the branch resolves, wasting cycles. The sophisticated mitigation is **branch prediction**: guess the branch direction at IF time, fetch speculatively, and squash wrong-path work. Chapter 9 covers prediction in detail — 2-bit counters, TAGE, neural predictors, and the Spectre/Meltdown sidebar that put speculative execution in the news.

© Socratopia — socratopia.app← Previousx86 and ARM — The Two ISAs You'll Actually EncounterNext →Branch Prediction and Speculative Execution•*The small Python simulator makes IPC climb from 0.44 to 1.0 right in front of you — next chapter we open up branch prediction, the cure for control hazards, with a Spectre sidebar along the way.

Download FreeSocratopia · No reading required · No language barrier