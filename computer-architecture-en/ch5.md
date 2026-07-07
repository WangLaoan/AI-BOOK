# Chapter 5: The Single-Cycle CPU — A Complete Mental Model


You can stop here and have a working understanding of a computer. We have built bits, gates, registers, and an ALU. The next step is to put them together. A single-cycle CPU — one that executes one complete instruction per clock cycle — is the simplest organization that deserves the name "processor," and it is the only organization simple enough that you can hold the whole picture in your head at once.


That is exactly why we will build one. The pedagogical value of the single-cycle CPU is not that anyone ships single-cycle CPUs in 2026 (essentially no one does, for reasons we will see at the end of this chapter), but that the single-cycle organization makes the relationship between *what an instruction means* and *what the hardware does to execute it* visible in a way that more sophisticated designs deliberately hide. Pipelining (Chapter 8), out-of-order execution (Chapter 10), superscalar issue (Chapter 10), and the rest of the modern bag of tricks all operate by complicating this baseline. To know what they're complicating, you have to know the baseline cold.


By the end of this chapter, you will be able to trace a RISC-V `addi` instruction from instruction fetch through register read, ALU compute, and register write-back, naming every wire and every multiplexer the bits cross along the way. This is the *workflow #1* the syllabus committed to.


## 5.1 The five datapath blocks


A single-cycle CPU consists of five major blocks, plus the wires and multiplexers that connect them. The blocks are:


1. **Program Counter (PC)**, a register holding the address of the instruction currently being executed.
2. **Instruction Memory (I-Mem)** — read-only memory holding the program's instructions.
3. **Register File** — the 32 general-purpose registers (`x0` through `x31` in RISC-V), each 32 bits wide.
4. **ALU**, the arithmetic-logic unit from Chapter 4.
5. **Data Memory (D-Mem)** — read/write memory for the program's variables and data structures.


Plus a **Control Unit** that decodes each instruction and produces the control signals telling the other blocks what to do.


Here is the high-level diagram:


```
+-----+
                       | PC  |
                       +--+--+
                          |
                          v
                       +-----+
                       |I-Mem|
                       +--+--+
                          |
                          v  (instruction word, 32 bits)
                       +-----+
                       | CTRL|
                       +--+--+
                          |
                          | (control signals)
                          v
       +------+        +-----+        +------+
       | Reg  | -----> | ALU | -----> | Data |
       | File |        |     |        | Mem  |
       |      | &#x3C;----- |     | &#x3C;----- |      |
       +------+        +-----+        +------+
```


The arrows are intentionally schematic; the real diagram has muxes and immediate generators wedged into several places that we'll add as we go. But the structure is: fetch, decode, read registers, compute in the ALU, possibly access data memory, write the result back to a register. Five steps. One cycle.


### Definition: Datapath


The **datapath** is the collection of blocks that perform actual computation on data: registers, ALU, memories, multiplexers, and the wires connecting them. The datapath holds and transforms data.


The **control unit** is separate. It does not touch the data; it produces signals that tell the datapath blocks what to do (which register to read, which ALU operation to perform, whether to write to memory). The clean separation between datapath and control is one of the foundational architectural simplifications, and it makes the design more tractable.


## 5.2 RISC-V instruction encoding (a working subset)


To make this concrete we need to fix an instruction set. We use RISC-V, specifically the RV32I base, with a subset sufficient to trace a few representative instructions. The encoding is 32 bits per instruction, with several distinct formats.


The format we focus on first is the **I-type** (Immediate), which encodes instructions with one source register, one destination register, and a 12-bit immediate value. The layout:


```
31         20 19    15 14   12 11     7 6      0
+-------------+--------+-------+--------+--------+
| imm[11:0]   | rs1    | funct3| rd     | opcode |
+-------------+--------+-------+--------+--------+
```


- `opcode` (7 bits): the broad class of instruction (ALU-immediate, load, store, branch, etc.).
- `rd` (5 bits): destination register (one of x0..x31).
- `funct3` (3 bits): sub-operation within the opcode class (selects ADD vs SUB vs AND vs OR for ALU-immediate, for example).
- `rs1` (5 bits): source register.
- `imm[11:0]` (12 bits): a signed 12-bit immediate value, sign-extended to 32 bits when used.


The instruction `addi x5, x6, 42` adds 42 to the contents of register x6 and stores the result in register x5. Its encoding:


- opcode = `0010011` (the OP-IMM opcode)
- rd = 5 (binary `00101`)
- funct3 = `000` (ADD-immediate)
- rs1 = 6 (binary `00110`)
- imm = 42 (binary `000000101010`, sign-extended to 12 bits)


Assembling: `000000101010 | 00110 | 000 | 00101 | 0010011` = `00000010101000110000001010010011` = `0x02A30293`.


This is the bit pattern that lives in I-Mem at the address PC points to.


### Other formats


For completeness:


- **R-type** (Register-Register): `funct7 | rs2 | rs1 | funct3 | rd | opcode`. Used for `add x5, x6, x7` (no immediate; both sources are registers).
- **S-type** (Store): immediate split into two pieces, with rs1 (base address), rs2 (data to store), and the displacement assembled from the split immediate. Used for `sw x6, 0(x5)` (store word).
- **B-type** (Branch): similar split, with the immediate scaled by 2 for the branch target offset.
- **U-type** (Upper-immediate): 20-bit immediate in the upper bits. Used for `lui` (load upper immediate).
- **J-type** (Jump): another scaled immediate format for `jal` (jump and link).


The splits in S and B formats look ugly to humans but are a deliberate choice: they allow the same wires in the hardware to carry the same bits regardless of instruction format, simplifying the immediate-generation logic. This is one of the small RISC-V design choices that pays off in implementation simplicity, which Chapter 6 will return to.


## 5.3 Tracing `addi x5, x6, 42` end to end


Let's walk through every cycle of executing `addi x5, x6, 42`. Assume the instruction is at memory address 0x1000. Before the cycle starts:


- PC contains 0x1000.
- Register x6 contains the value 100 (decimal).
- Register x5 contains some old value we don't care about; it will be overwritten.


### Step 1: Instruction fetch (cycles 0 → 0+ε)


The PC's value (0x1000) is fed to I-Mem's address input. I-Mem's data output produces the 32-bit instruction word at address 0x1000, which is our encoded `addi x5, x6, 42` = `0x02A30293`.


```
PC ---> [I-Mem] ---> 0x02A30293 (instruction word)
```


In a real CPU, I-Mem is typically L1 instruction cache (Chapter 13); for the single-cycle baseline, we treat it as a black-box memory that returns the requested word after some combinational delay.


### Step 2: Decode (cycles 0+ε → 0+2ε)


The instruction word flows into two places simultaneously:


1. **Field extraction**. The 32 bits are split into the fields named in §5.2:


- ALUSrc = 0 (use rs2_val from register file, not the immediate)
- The immediate is computed but ignored.


The hardware path: rs1_val (from x6) and rs2_val (from x7) go to the ALU's ADD, result writes to x5. The immediate generator runs (producing some garbage value from whatever the imm field bits happen to be), but the ALUSrc mux ignores it.


### `lw x5, 0(x6)` (load word from address x6 + 0 into x5)


The instruction format is I-type (the 0 is a 12-bit signed displacement immediate).


- The ALU computes x6's contents + 0 (the immediate, sign-extended).
- The result is used as the data memory address.
- MemRead = 1, so D-Mem produces the word at that address.
- MemToReg = 1, so the writeback mux selects the memory data, not the ALU result.
- The memory data is written to x5.


### `sw x6, 0(x5)` (store the contents of x6 to the address x5 + 0)


The instruction format is S-type.


- The ALU computes x5's contents + 0 (the displacement).
- The result is used as the data memory address.
- MemWrite = 1, so D-Mem writes rs2_val (which is the contents of x6) to that address.
- RegWrite = 0, so no register is updated.


### `beq x5, x6, offset` (branch if x5 == x6)


The instruction format is B-type.


- The ALU is configured to subtract x5 from x6 (or to perform an equality comparison; implementations vary).
- The Zero flag is set if the result is zero (i.e., x5 == x6).
- The Branch control signal is asserted, and the branch-target address (PC + sign-extended offset) is computed in parallel.
- The PC-source mux selects the branch target if (Branch AND Zero) is true; otherwise it selects PC + 4.


This is the simplest possible branch implementation. Real CPUs predict branches before the comparison resolves (Chapter 9), but the basic single-cycle approach is what we just described.


## 5.6 The single-cycle organization's fatal flaw


The single-cycle CPU is pedagogically beautiful. Every instruction completes in exactly one cycle. The control unit is a simple lookup table. The mental model is clean. There are no pipeline hazards, no out-of-order complications, nothing to keep track of beyond the current instruction.


It is also commercially impossible, and has been since approximately 1990. Here's why.


The clock period of a single-cycle CPU must accommodate the *slowest* instruction's worst-case path through the datapath. For most simple ALU instructions, the path is: PC → I-Mem → decode → register read → ALU → writeback. Each block takes some time; the sum of those times is the cycle period.


For a load, the path is: PC → I-Mem → decode → register read → ALU (compute address) → D-Mem → writeback. The added D-Mem access roughly doubles the path length compared to a simple ADD.


In our pre-cache, pre-pipeline single-cycle baseline, the cycle period must cover the full sequential dependency chain of the slowest instruction (the load). I-Mem and D-Mem are physically separate in the Harvard-style single-cycle organization — so they don't compete for the same memory port — but within a single load instruction, the D-Mem access depends on the ALU output (effective address), which depends on the register read, which depends on the decoded instruction from I-Mem. The two memory accesses are *physically separable* (no port contention) but *not temporally overlappable* in this organization: the load's critical path is I-Mem → decode → reg read → ALU → D-Mem → writeback, all sequential within one cycle. With on-chip SRAM at ~5 ns per access, the load cycle is roughly 5 (I-Mem) + 1 (decode) + 2 (reg read) + 2 (ALU) + 5 (D-Mem) + ~1.5 (writeback + mux) ≈ **16.5 ns**, giving a maximum clock of ~60 MHz. Q3 below works through this in more detail.


Modern CPUs run at 5 GHz, which is 100× faster than the single-cycle organization could ever achieve. Three things make this possible:


1. **Caches.** L1 instruction and data caches let most accesses complete in 1-3 cycles instead of 10-100. Chapter 13 covers this.


2. **Pipelining.** Split the instruction execution into stages, each with its own latch, and overlap them: while instruction N is in the writeback stage, instruction N+1 is in the ALU stage, N+2 is in the decode stage, and N+3 is being fetched. Each stage's combinational logic is shorter than the whole instruction, so the clock can be much faster. Chapter 8 covers pipelining.


3. **Out-of-order execution.** Even within a pipeline, instructions need not execute strictly in program order. By renaming registers and scheduling dynamically, the CPU can fill execution slots that would otherwise be wasted by stalls. Chapter 10 covers this.


A modern CPU executes an instruction in something like 0.2 ns (5 GHz cycle), with multiple instructions in flight, achieving real throughput of 4-6 instructions per cycle on typical code. That is roughly 100,000× the throughput of the single-cycle organization at the same process technology.


### Common Misconception: If single-cycle is obsolete, why teach it


A reaction at this point: "If single-cycle is so bad, why teach it at all?"


Because pipelining and out-of-order execution don't *replace* the single-cycle organization; they *complicate* it. Every modern CPU still has, conceptually, the same five blocks (PC, I-Mem, register file, ALU, D-Mem) doing the same work; the difference is how the work is sequenced. Pipelining inserts latches between the blocks and overlaps multiple instructions in flight. Out-of-order execution adds rename tables, reservation stations, and a reorder buffer that decouples issue order from commit order. But the underlying data movement, fetch instruction, read registers, compute, write back, is the same.


If you understand the single-cycle organization, every modern technique becomes "what does this technique *add* to the single-cycle baseline?" Without the baseline, the techniques are floating in space.


The single-cycle CPU is the keystone. Build it first; then add stones on either side.


**A word on niches.** Cassandra's CubeSat uses an ARM Cortex-M85 plus an Ethos-U85 NPU. The M85's main pipeline is in-order, fairly shallow (single-issue with limited dual-issue), and conceptually closer to "complicated single-cycle" than to a Skylake-class OoO core. Her radar-trigger code runs on that pipeline; her deterministic timing analysis depends on it. The single-cycle baseline of this chapter is the right mental model for that class of silicon — the family of embedded controllers, microcontrollers, and FPGA-soft CPUs where simplicity, area, and predictable timing matter more than raw IPC. Chapter 22 picks this thread up; for now, note that "obsolete in HFT and inference" doesn't mean "obsolete in embedded."


## 5.7 A Python single-cycle RISC-V simulator (Code-to-Silicon Artifact)


Here is a minimal single-cycle RISC-V simulator that executes `addi x5, x6, 42`, then prints the post-execution state. About 120 lines, supporting a subset of RV32I (ADDI, ADD, SUB, AND, OR, XOR, LW, SW, BEQ).


```
# minimal_rv32.py — single-cycle RV32I subset simulator

class CPU:
    def __init__(self, imem_words, dmem_words=256):
        self.pc = 0
        self.regs = [0] * 32  # x0..x31
        self.imem = list(imem_words)  # instructions as 32-bit ints
        self.dmem = [0] * dmem_words  # words

    def step(self):
        # === Fetch ===
        instr = self.imem[self.pc >> 2]  # PC is byte address; >>2 to word index
        # === Decode ===
        opcode = instr &#x26; 0x7F
        rd = (instr >> 7) &#x26; 0x1F
        funct3 = (instr >> 12) &#x26; 0x7
        rs1 = (instr >> 15) &#x26; 0x1F
        rs2 = (instr >> 20) &#x26; 0x1F
        funct7 = (instr >> 25) &#x26; 0x7F
        imm_i = sign_extend((instr >> 20) &#x26; 0xFFF, 12)  # I-type immediate
        imm_s = sign_extend(((instr >> 25) &#x3C;&#x3C; 5) | ((instr >> 7) &#x26; 0x1F), 12)
        imm_b = sign_extend(
            (((instr >> 31) &#x26; 1) &#x3C;&#x3C; 12) |
            (((instr >> 7) &#x26; 1) &#x3C;&#x3C; 11) |
            (((instr >> 25) &#x26; 0x3F) &#x3C;&#x3C; 5) |
            (((instr >> 8) &#x26; 0xF) &#x3C;&#x3C; 1),
            13)

        # === Read registers ===
        rs1_val = self.regs[rs1]
        rs2_val = self.regs[rs2]

        # === Default next PC ===
        next_pc = self.pc + 4

        # === Decode + execute (combined for brevity) ===
        if opcode == 0b0010011:  # OP-IMM: addi, andi, ori, xori
            imm = imm_i
            if funct3 == 0b000:    result = (rs1_val + imm) &#x26; 0xFFFFFFFF      # addi
            elif funct3 == 0b111:  result = rs1_val &#x26; imm                       # andi
            elif funct3 == 0b110:  result = rs1_val | imm                       # ori
            elif funct3 == 0b100:  result = rs1_val ^ imm                       # xori
            else: raise NotImplementedError(f"OP-IMM funct3={funct3}")
            if rd != 0: self.regs[rd] = result
        elif opcode == 0b0110011:  # OP: add, sub, and, or, xor
            if funct3 == 0b000 and funct7 == 0:
                result = (rs1_val + rs2_val) &#x26; 0xFFFFFFFF
            elif funct3 == 0b000 and funct7 == 0b0100000:
                result = (rs1_val - rs2_val) &#x26; 0xFFFFFFFF
            elif funct3 == 0b111: result = rs1_val &#x26; rs2_val
            elif funct3 == 0b110: result = rs1_val | rs2_val
            elif funct3 == 0b100: result = rs1_val ^ rs2_val
            else: raise NotImplementedError(f"OP funct3={funct3}")
            if rd != 0: self.regs[rd] = result
        elif opcode == 0b0000011 and funct3 == 0b010:  # LW
            addr = (rs1_val + imm_i) &#x26; 0xFFFFFFFF
            if rd != 0: self.regs[rd] = self.dmem[addr >> 2]
        elif opcode == 0b0100011 and funct3 == 0b010:  # SW
            addr = (rs1_val + imm_s) &#x26; 0xFFFFFFFF
            self.dmem[addr >> 2] = rs2_val
        elif opcode == 0b1100011 and funct3 == 0b000:  # BEQ
            if rs1_val == rs2_val:
                next_pc = (self.pc + imm_b) &#x26; 0xFFFFFFFF
        else:
            raise NotImplementedError(f"opcode={bin(opcode)}")

        self.pc = next_pc

    def dump(self, regs_to_show=range(5, 9)):
        print(f"PC = 0x{self.pc:08X}")
        for r in regs_to_show:
            print(f"x{r:&#x3C;2d} = 0x{self.regs[r]:08X} ({self.regs[r]})")

def sign_extend(value, bits):
    sign_bit = 1 &#x3C;&#x3C; (bits - 1)
    return (value &#x26; (sign_bit - 1)) - (value &#x26; sign_bit)

# Encode addi x5, x6, 42:
#   opcode = 0010011, rd = 00101, funct3 = 000, rs1 = 00110, imm = 000000101010
# Assembled = 0x02A30293

cpu = CPU(imem_words=[0x02A30293])
cpu.regs[6] = 100  # initialize x6
print("Before:")
cpu.dump()
cpu.step()
print("\nAfter executing addi x5, x6, 42:")
cpu.dump()
```


Running this produces:


```
Before:
PC = 0x00000000
x5  = 0x00000000 (0)
x6  = 0x00000064 (100)
x7  = 0x00000000 (0)
x8  = 0x00000000 (0)

After executing addi x5, x6, 42:
PC = 0x00000004
x5  = 0x0000008E (142)
x6  = 0x00000064 (100)
x7  = 0x00000000 (0)
x8  = 0x00000000 (0)
```


x5 is now 142 (= 100 + 42), and PC has advanced from 0 to 4. The simulator's `step()` method is, line by line, the cycle-by-cycle behavior the datapath of §5.4 implements. Read the code and the datapath side by side; the mapping is direct.


This simulator runs in roughly 1 microsecond per instruction on modern hardware. A real RISC-V chip runs at 1-5 GHz and executes 4-6 instructions per cycle. The simulator is 10,000-50,000× slower than the silicon. The slowdown is what specialized hardware buys you.


## 5.8 Exercises


### Concept Check


**Q1.** In the single-cycle datapath, what is the role of the `ALUSrc` control signal? For each of `addi`, `add`, `lw`, `sw`, state whether `ALUSrc` should be 0 or 1.


Hint
ALUSrc selects between the register-file's rs2 output and the sign-extended immediate as the ALU's second operand.


**Answer:** `ALUSrc` selects the source of the ALU's second operand. `ALUSrc = 0` selects rs2_val (register-register operation); `ALUSrc = 1` selects the immediate.


- `addi`: ALUSrc = 1 (second operand is the immediate).
- `add`: ALUSrc = 0 (second operand is x_rs2).
- `lw`: ALUSrc = 1 (second operand is the 12-bit displacement immediate; the ALU computes the effective address rs1 + displacement).
- `sw`: ALUSrc = 1 (same reason, the ALU computes rs1 + displacement as the store address; the data being stored, rs2_val, is routed to the data memory's data-in port directly, not through the ALU).


**Q2.** Why does the single-cycle CPU's clock period need to accommodate the *slowest* instruction, even if most instructions are faster?


Hint
The clock runs at one frequency. What happens if a cycle ends before a slow instruction has finished?


**Answer:** The clock has a single frequency, and the flip-flops capture their inputs at every clock edge. If the cycle ends before the slowest instruction's computation has stabilized (e.g., before the ALU has finished or before D-Mem has returned the loaded word), the destination flip-flops capture either an incomplete intermediate value or the previous instruction's stale state, corrupting program execution. The cycle period must therefore be long enough that *every* instruction's worst-case path completes within it. In the single-cycle organization, the slowest instruction (typically a load, which traverses I-Mem → decode → register read → ALU → D-Mem → writeback) determines the cycle period. Faster instructions waste the unused slack at the end of their cycle. This is the fundamental inefficiency that pipelining (Chapter 8) addresses by breaking the long path into shorter stages, allowing each stage's clock to be faster.


**Q3.** In RISC-V, register x0 is hardwired to always read as zero, and writes to x0 are silently discarded. Why is this useful? Name two instruction patterns that depend on this property.


Hint
What if you want to compute "zero plus something" or to throw away the result of an instruction?


**Answer:** Hardwiring x0 to zero lets the assembler implement several common operations as encodings of standard instructions, rather than requiring dedicated opcodes:


- **`mv x5, x6`** (move x6 to x5): assembled as `addi x5, x6, 0`. The "0 + x6" computation produces x6, which is written to x5.
- **`li x5, 0`** (load immediate 0 to x5): assembled as `addi x5, x0, 0`. Reading x0 yields 0, adding 0, writing 0 to x5.
- **`nop`** (no-operation): assembled as `addi x0, x0, 0`. Reads x0 (= 0), adds 0, "writes" 0 to x0, which is discarded. The instruction has no architectural effect.
- **`neg x5, x6`** (negate): assembled as `sub x5, x0, x6`. Computes 0 − x6.
- **`not x5, x6`** (bitwise not): assembled as `xori x5, x6, -1`. (Doesn't use x0, but uses a similar economy.)


Hardwiring x0 effectively gives RISC-V a "free" implicit operand of zero for any instruction, eliminating the need for separate move, load-zero, no-op, and negate opcodes. This is one of the small RISC-V design decisions that pays off in encoding density and decoder simplicity. The x86 ISA, in contrast, has dedicated `MOV`, `NOP`, `NEG`, and similar opcodes, costing encoding space and decoder complexity.


**Q4.** The single-cycle datapath uses one I-Mem and one D-Mem (two physically separate memories). Why? What problem would arise if instructions and data were in a single memory accessed once per cycle?


Hint
A load instruction does what in one cycle? It fetches the instruction, then later in the same cycle, reads from data memory. If the same memory holds both...


**Answer:** A single-cycle CPU performs both an instruction fetch (every cycle) and a data memory access (for `lw`/`sw` instructions) within the same cycle. If both were served from a single physical memory, that memory would need two read ports active simultaneously: one for instruction fetch and one for the load. Most simple memory designs (single-port SRAM, the bulk of DRAM) cannot perform two simultaneous accesses in one cycle. The single-cycle organization sidesteps this by using two physically separate memories — Harvard architecture (instructions and data in different memories), as opposed to von Neumann architecture (instructions and data in the same memory).


In modern CPUs the issue is handled differently. The L1 cache is typically split into L1I (instruction cache) and L1D (data cache), each independently accessible, physically Harvard at the cache level, even though they share the L2/L3 caches and DRAM at lower levels (physically von Neumann from L2 down). This split caches design gives the Harvard advantage at the most-frequently-accessed level while sharing the storage at the levels below where the bandwidth constraints relax. Chapter 13 covers cache organization, including this split-L1 approach.


### Application Problems


**Q1.** Trace the execution of `lw x5, 8(x6)` through the single-cycle datapath. Assume x6 contains 0x1000 and the word at memory address 0x1008 contains 0xDEADBEEF. State the value at every major datapath signal: PC, instruction bits, control signals, ALU inputs/output, D-Mem inputs/output, register write-data, and post-cycle state of x5 and PC.


Hint
LW is I-type. The 12-bit immediate is the displacement (8). ALUSrc=1, MemRead=1, MemToReg=1, RegWrite=1.


**Answer:**


**Pre-cycle state:** PC = (some address; say 0x2000); x6 = 0x1000; word at D-Mem[0x1008] = 0xDEADBEEF; x5 = (old value, irrelevant).


**Step 1 — Fetch:** I-Mem at PC = 0x2000 returns the instruction word for `lw x5, 8(x6)`. Encoding: opcode = 0000011 (LOAD), funct3 = 010 (word), rs1 = 00110 (6), rd = 00101 (5), imm = 000000001000 (8). Assembled: `0x00832283`.


**Step 2 — Decode:** Control unit produces: RegWrite = 1, ALUSrc = 1, MemRead = 1, MemWrite = 0, MemToReg = 1, ALUOp = ADD, Branch = 0.


**Step 3 — Register read:** rs1 = 6 → register file reads x6 → rs1_val = 0x1000.


**Step 4 — Immediate generation:** imm[11:0] = 0x008 → sign-extended to 0x00000008.


**Step 5 — ALU operand mux:** ALUSrc = 1 selects the immediate → second operand = 0x00000008.


**Step 6 — ALU:** ALU computes 0x1000 + 0x0008 = 0x1008 (the data memory address).


**Step 7 — D-Mem access:** MemRead = 1, address = 0x1008 → D-Mem returns 0xDEADBEEF on its data output.


**Step 8 — Writeback mux:** MemToReg = 1 selects the D-Mem data → writeback data = 0xDEADBEEF.


**Step 9 — PC update:** PC + 4 = 0x2004. Since Branch = 0, the next PC is 0x2004.


**Step 10 — Clock edge:** RegWrite = 1 and rd = 5 → x5 captures 0xDEADBEEF. PC captures 0x2004.


**Post-cycle state:** PC = 0x2004; x5 = 0xDEADBEEF; x6 = 0x1000 (unchanged); D-Mem[0x1008] = 0xDEADBEEF (unchanged, only read).


This trace shows the same datapath used for `addi` in §5.3, with three differences: MemRead is on so D-Mem is consulted; MemToReg = 1 routes the memory data (not the ALU result) to the writeback; the ALU's role is to compute the effective address, not the final result.


**Q2.** A junior engineer proposes a "simplified" single-cycle CPU with no immediate generator: all instructions must use register-register operands only. They argue this saves the immediate generator hardware. Critique this proposal: name three RISC-V instructions or programming patterns that become more expensive or impossible without immediates.


Hint
How do you load a constant into a register without immediates? How do you access a struct field at a known offset?


**Answer:** The immediate-free proposal saves a small amount of hardware (an immediate generator is maybe 50-100 gates) at the cost of making most real programs vastly more expensive to execute:


1. **Loading constants.** Without immediates, you cannot put a constant value into a register in a single instruction. You would need to load every constant from data memory: `lw x5, &#x26;constant_value` (which itself uses an immediate as the displacement, so this approach is circular). The workaround would be to dedicate a chunk of data memory to "the constants the program uses" and load from there, which requires both extra memory and extra cycles per load. Common patterns like `i = 0`, `count = 100`, `mask = 0xFF` would all require an extra memory access. A typical program with hundreds of constants would slow down by perhaps 2× and require thousands of bytes of additional read-only data memory.


2. **Struct/array field access.** The C statement `struct.field` typically compiles to a load with a constant displacement: `lw rd, offset(rs1)`. Without immediates, you'd need to compute the address by first loading the offset into a register (via the constant-loading workaround above) and then adding. Every struct access doubles in instruction count. For object-oriented code or complex data structures, this is a 2-3× slowdown.


3. **Branch targets.** Branches use immediates for their target offsets (`beq rs1, rs2, offset`). Without immediates, every branch would require precomputing the target address into a register, then using a register-based jump. Loop overhead doubles or triples.


4. **Bonus: encoding density.** RISC-V's 32-bit instructions can encode a 12-bit immediate in addition to two source registers and a destination. Removing immediates forces every "use a constant" operation into a separate load, doubling the instruction count and roughly doubling the code size. The "RISC-V compressed" extension (C extension, 16-bit instructions) further depends on immediates being available.


The proposal fails on the most basic test: does it work at scale? It does not. The immediate generator is essentially free (negligible hardware) and is one of the highest-leverage features in any practical ISA. A "no immediates" ISA is a curiosity, not a real architecture.


**Q3.** Estimate the cycle period of the single-cycle CPU of §5.4 if every block has the following latencies: I-Mem read = 5 ns, decode = 1 ns, register file read = 2 ns, ALU = 2 ns, D-Mem read = 5 ns, writeback mux = 0.5 ns, register file write setup = 1 ns. What is the maximum clock frequency? Which instruction class determines the cycle period?


Hint
Sum the worst-case path (LW: I-Mem + decode + reg read + ALU + D-Mem + mux + reg write setup).


**Answer:**


The path lengths:


- **ALU instruction (e.g., `addi`):** I-Mem (5) + decode (1) + reg read (2) + ALU (2) + writeback mux (0.5) + reg write setup (1) = **11.5 ns**.
- **Load instruction (`lw`):** I-Mem (5) + decode (1) + reg read (2) + ALU (2) + D-Mem (5) + writeback mux (0.5) + reg write setup (1) = **16.5 ns**.
- **Store instruction (`sw`):** I-Mem (5) + decode (1) + reg read (2) + ALU (2) + D-Mem (5) = **15 ns**.
- **Branch (`beq`):** I-Mem (5) + decode (1) + reg read (2) + ALU (2) + PC mux ≈ **10.5 ns**.


The load (16.5 ns) determines the cycle period. The clock period is 16.5 ns; maximum frequency is 1/16.5 ≈ 60.6 MHz.


The takeaway: **load is the worst instruction in a single-cycle organization**, and the entire clock is throttled to its latency. In Chapter 8, pipelining will let the load take multiple cycles (it remains a multi-cycle operation in the sense that the load's effect doesn't appear in the register file until later) while still issuing one instruction per cycle, raising effective throughput dramatically. This is the central trade pipelining makes: longer per-instruction latency (because the instruction crosses multiple pipeline stages) in exchange for higher throughput (because multiple instructions are in flight simultaneously).


**Q4.** The single-cycle datapath has an adder used for `PC + 4` and an ALU used for arithmetic. Could these be merged into a single shared adder? Discuss the area, performance, and complexity trade-offs.


Hint
The two adders run in parallel in the single-cycle organization. If you share one, what has to change?


**Answer:** They could be merged, but the trade-off is unattractive. Let's walk through it.


**Sharing approach:** Use the ALU for both arithmetic operations *and* PC increment. The ALU would have an additional mode select to choose "second operand = 4 (the constant)" and would compute PC + 4 when commanded. The PC + 4 logic and the ALU operand muxes would all share the same adder.


**Area saving:** A 32-bit fast adder is maybe 5000 gates. Sharing one between PC+4 and ALU saves roughly that much, which is a few percent of a 1980s-era CPU's area, and essentially noise in a 2026 CPU (which has billions of gates total).


**Performance cost:** The current organization computes PC + 4 *in parallel* with the ALU's arithmetic operation. Both finish around the same time, and the next PC is ready by the end of the cycle. If you share one adder, you must serialize: either compute PC + 4 first, then arithmetic, or vice versa. Serialization doubles the critical path through the adder, doubling the cycle period and halving the clock speed. This is a catastrophic cost compared to the trivial area savings.


**Complexity cost:** Sharing also complicates the control logic. The ALU's mode select must include a "PC + 4" mode, the input muxes for the ALU must include a route from PC and from a constant 4, and the output muxes must route the result back to the PC for the increment case. The added muxes and wires may consume as much area as the saved adder, defeating the purpose.


**Verdict:** Don't share. The pattern of "duplicate cheap functional units to parallelize them" is fundamental to fast CPU design. The cost of an extra adder is small; the cost of serializing operations that could run in parallel is enormous. This same principle scales up: superscalar CPUs (Chapter 10) have multiple ALUs precisely because parallel execution beats area savings.


A related observation: the PC increment doesn't need a full 32-bit adder. Adding 4 to PC only requires adding 1 to the bit 2 position with a carry chain on the upper bits, and the carry chain rarely propagates far (since PC + 4 is a small change). A specialized PC-increment circuit can be much smaller and faster than a general adder. Real CPUs use this optimization, having a tiny PC-increment circuit alongside the full-width ALU.


### Think Deeper


**Q1.** The single-cycle CPU completes one instruction per cycle but at a low clock frequency. A modern pipelined CPU completes one instruction per cycle (in steady state) at a much higher clock frequency. Why is "instructions per cycle" the same in both cases, but "cycles per second" so different? What does this tell us about the right way to measure CPU performance?


**Discussion:** The instructions-per-cycle (IPC) metric measures *throughput in instruction units per clock cycle*. Both the single-cycle CPU and a modern pipelined CPU can sustain IPC = 1 in steady state (the modern CPU's superscalar variants exceed this, but a simple in-order pipelined CPU sits at 1). What differs is the *clock cycle*: the single-cycle CPU's clock might be 50 MHz (20 ns period); the pipelined CPU might be 5 GHz (0.2 ns period). The pipelined CPU is 100× faster in absolute terms not because each instruction takes fewer cycles, but because each cycle is 100× shorter.


This reveals that **performance is the product of three terms**: cycles per second (clock frequency), instructions per cycle (IPC), and operations per instruction (the algorithm's efficiency). All three matter; optimizing one in isolation can be misleading. This is sometimes formalized as the "iron law" of processor performance:


$\text{Time} = \frac{\text{instructions}}{\text{program}} \times \frac{\text{cycles}}{\text{instruction}} \times \frac{\text{time}}{\text{cycle}}$← PreviousFrom Gates to Adders to ALUsNext →What Is an ISA — A Reference ISA Taught Properly (RISC-V)•*Baseline built, next chapter asks the deeper question: what is an ISA as a contract, and why teach with RISC-V instead of x86 or ARM? Want to dig into the answer together?

Download FreeSocratopia · No reading required · No language barrier