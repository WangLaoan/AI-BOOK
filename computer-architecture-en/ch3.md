# Chapter 3: Logic Gates and Boolean Algebra


There is a tradition in computer architecture textbooks of starting from the physics of transistors: a brief tour of semiconductor doping, the operation of a MOSFET, the way two MOSFETs combine to form an inverter, and then up from there to logic gates. The tradition is honest about where computers come from, and I do not want to dismiss it. But I want to be honest in a different way: for the working programmer, the transistor view is one abstraction layer too low to be useful.


What the working programmer needs is the layer just above transistors: the gate-and-flip-flop view, where the building blocks are AND, OR, NOT, and a small set of derived elements like flip-flops and registers. From those, every higher abstraction in this book can be assembled. The transistors below are real and physical, and modern silicon is made of billions of them, but the gate is the unit at which "what computation can this circuit do?" becomes the meaningful question.


So this chapter starts at gates and works upward. We will see that AND, OR, and NOT are sufficient to compute any Boolean function whatsoever. We will see that NAND alone is sufficient, which is why silicon engineers love it. We will introduce sequential logic, circuits that remember, through the D flip-flop, the simplest unit of storage. And we will build a register, a bank of flip-flops with addressing logic, as the bridge to Chapter 4's adders and Chapter 5's complete CPU. The transistor counts are not the point; the *combinational and sequential* dance is the point.


## 3.1 The basic gates


A **logic gate** is a circuit that takes one or more binary inputs and produces a binary output. The relationship between inputs and output is fully specified by a **truth table**, which enumerates every possible input combination and the corresponding output.


There are seven gates that show up constantly. You should know each one cold.


### AND


The AND gate produces 1 if and only if all inputs are 1.


| A | B | A AND B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |


The standard symbol is `A ∧ B` in formal notation, or just `A &#x26; B` in C/Python, or `A · B` in some older textbooks (treating it like multiplication, which it morally is when inputs are 0 or 1).


### OR


The OR gate produces 1 if at least one input is 1.


| A | B | A OR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |


Notation: `A ∨ B`, `A | B`, or `A + B`.


### NOT


The NOT gate (also called an inverter) takes one input and flips it.


| A | NOT A |
|---|---|
| 0 | 1 |
| 1 | 0 |


Notation: `¬A`, `~A`, `!A`, or a bar over the variable: $\bar{A}$
### NAND, NOR


NAND is AND followed by NOT. NOR is OR followed by NOT.


| A | B | A NAND B | A NOR B |
|---|---|---|---|
| 0 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |


These exist because in real CMOS silicon, building NAND and NOR is *easier* than building AND and OR. The physics favors inverting gates; non-inverting AND and OR are typically built as NAND-then-NOT and NOR-then-NOT respectively. Modern logic synthesis tools generally express designs in terms of NAND and NOR primitives for this reason.


### XOR


XOR (exclusive-OR) produces 1 if exactly one input is 1 (i.e., the inputs differ).


| A | B | A XOR B |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |


Notation: `A ⊕ B`, `A ^ B`. XOR is the workhorse of cryptography, parity computation, half-adders (Chapter 4), and a thousand small bit-twiddling tricks. It has the algebraically convenient property that `A XOR A = 0` and `A XOR 0 = A`, which means XOR is its own inverse: if you encode by XOR-ing with a key, you decode by XOR-ing with the same key.


### XNOR


XNOR is XOR followed by NOT: produces 1 if the inputs are *equal*.


| A | B | A XNOR B |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |


XNOR is the equality predicate on single bits. The way you compare two N-bit words for equality is to XOR them and check whether all bits of the result are zero, or equivalently, XNOR them and check whether all bits are one.


## 3.2 Boolean algebra


Logic gates obey an algebra, just as numbers do. The algebra is called Boolean algebra (after George Boole, who formulated it in 1847 without any computer in mind), and knowing the identities lets you simplify circuits the way knowing arithmetic identities lets you simplify expressions.


The identities you must know:


**Commutative:** `A ∧ B = B ∧ A`, `A ∨ B = B ∨ A`. (XOR is also commutative.)


**Associative:** `(A ∧ B) ∧ C = A ∧ (B ∧ C)`, similarly for OR and XOR.


**Distributive:** `A ∧ (B ∨ C) = (A ∧ B) ∨ (A ∧ C)`, and (this is the one new beyond ordinary arithmetic) `A ∨ (B ∧ C) = (A ∨ B) ∧ (A ∨ C)`. OR distributes over AND in Boolean algebra; this has no analog in ordinary arithmetic.


**Identity:** `A ∧ 1 = A`, `A ∨ 0 = A`.


**Annihilator:** `A ∧ 0 = 0`, `A ∨ 1 = 1`.


**Complement:** `A ∧ ¬A = 0`, `A ∨ ¬A = 1`. (The latter is the "law of the excluded middle.")


**Idempotent:** `A ∧ A = A`, `A ∨ A = A`. Unlike arithmetic, repeating a variable doesn't change a Boolean expression's value.


**Absorption:** `A ∧ (A ∨ B) = A`, `A ∨ (A ∧ B) = A`. These are non-obvious; verify with truth tables.


**De Morgan's laws (the most important):** `¬(A ∧ B) = ¬A ∨ ¬B`, and `¬(A ∨ B) = ¬A ∧ ¬B`. "The negation of an AND is the OR of negations; the negation of an OR is the AND of negations." De Morgan's laws are how you toggle between AND-of-ORs and OR-of-ANDs representations of the same function, and they show up constantly in circuit minimization.


### Definition: Functional completeness


A set of Boolean operators is **functionally complete** if every Boolean function can be expressed using only those operators.


In plain language, you have a functionally complete set if you can compute *anything* with just those gates, no matter how complicated.


The set `{AND, OR, NOT}` is functionally complete; this is the foundation of all digital logic. So is `{NAND}` alone, and so is `{NOR}` alone — either gate by itself is enough to build any other gate, and therefore any circuit.


**Why NAND alone is functionally complete:**


- `NOT A = A NAND A` (both inputs are A, output is 1 only when both A's are 1, i.e., 0 only when A is 1).
- `A AND B = NOT (A NAND B) = (A NAND B) NAND (A NAND B)`.
- `A OR B = (NOT A) NAND (NOT B) = (A NAND A) NAND (B NAND B)` (by De Morgan's law).


So with only NAND gates, you can synthesize NOT, AND, and OR, and therefore any function whatsoever. Silicon engineers exploit this constantly. A standard-cell library might include NAND2, NAND3, NOR2, NOR3, and a few utility gates (XOR, multiplexer, flip-flop), and the synthesis tool maps any logical expression onto repeated uses of those primitives.


### Common Misconception: NAND-completeness means NAND is the fastest way


A common confusion: that NAND-completeness implies NAND is the *fastest* way to build any circuit. It is not. NAND is functionally complete, meaning you *can* build any circuit from NAND alone, but a direct AND-OR-NOT implementation is typically faster (fewer gate delays in the critical path) and uses less area. Engineers use NAND-completeness as a *theoretical* foundation (any function is computable in gates) and as a *practical* foundation (any function maps to a small cell library), but they do not literally synthesize everything as pure NAND networks.


The reason NAND or NOR is preferred over AND or OR in CMOS is not theoretical completeness but a physics fact: a CMOS NAND gate uses four transistors (two PMOS in parallel, two NMOS in series), and an AND gate is a NAND followed by an inverter, using six transistors. So NAND is cheaper, faster, and lower-power than AND at the transistor level. Logic synthesis takes advantage of this when it can.


## 3.3 Combinational circuits


A **combinational circuit** has output that depends only on its current inputs. There is no memory, no notion of "before" or "after"; given the inputs, the output is determined. Combinational circuits are functions in the mathematical sense.


All of the gates above are combinational. So are circuits built by wiring gates together with no feedback loops. The classic combinational building blocks are:


### Multiplexer (mux)


A multiplexer selects one of several inputs and routes it to the output, controlled by a select signal. A 2-to-1 multiplexer:


| Sel | Out |
|---|---|
| 0 | A |
| 1 | B |


Logic: `Out = (NOT Sel AND A) OR (Sel AND B)`.


A 4-to-1 mux needs 2 select bits to choose among 4 inputs; an 8-to-1 mux needs 3 select bits; in general, a $2^n$
### Decoder


A decoder takes $n$
| I1 | I0 | Y3 | Y2 | Y1 | Y0 |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 |


Decoders convert encoded representations into one-hot representations. They appear in register-file address decoding (a 5-bit register index activates exactly one of 32 register-read enables), memory address decoding, and instruction decoding.


### Adder (preview)


The 1-bit half-adder takes two bits and produces a 2-bit sum (sum and carry-out):


| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |


Sum = `A XOR B`. Carry = `A AND B`. So a half-adder is one XOR plus one AND. We treat the full adder, the ripple-carry chain, and carry-lookahead in Chapter 4.


### Definition: Critical path


The **critical path** of a combinational circuit is the longest delay from any input to any output, measured through the chain of gates the signal must traverse.


In plain language, the critical path is *the slowest route through the circuit*, and it bounds how fast the circuit can run. If the critical path is 5 gates long and each gate has a 100-picosecond delay, the circuit's output stabilizes 500 picoseconds after its inputs change. Any clock cycle shorter than that will leave the circuit's output in an indeterminate state.


The clock frequency of a CPU is bounded by the critical path of its longest combinational block (typically the ALU's slowest operation, the longest cache-tag comparison, or a similarly deep computation). When CPU vendors squeeze a process generation for higher clock speeds, much of the work is shortening critical paths: replacing long carry chains with carry-lookahead, splitting deep combinational blocks across pipeline stages, careful logic synthesis to minimize gate depth.


This is the first appearance of a theme that will recur: **all CPU speed-up tricks come down to making the critical path shorter, or running more critical paths in parallel.** Pipelining (Chapter 8) splits a long combinational path into shorter stages. Out-of-order execution (Chapter 10) runs multiple critical paths concurrently. SIMD (Chapter 11) runs the same critical path on multiple data sets in parallel. Even the GPU (Chapter 19) is, at its core, an enormous parallelization of one short critical path.


## 3.4 Sequential logic: the flip-flop


Combinational circuits compute, but they don't remember. To build anything that responds to time, a counter, a state machine, a CPU that fetches one instruction after another — we need circuits with memory. The basic unit of memory in digital logic is the **flip-flop**.


### The SR latch


The simplest memory element is the SR (Set-Reset) latch, built from two cross-coupled NOR gates:


```
+-----+
   S --|     |
       | NOR |-- Q
       |     |
   +---|     |
   |   +-----+
   |     |
   |     |
   |   +-----+
   +---|     |
       | NOR |-- ~Q
       |     |
   R --|     |
       +-----+
```


The output Q is fed back into the input of the bottom NOR, and the output of the bottom NOR is fed back into the input of the top NOR. The S (Set) input forces Q to 1; the R (Reset) input forces Q to 0. When both S and R are 0, the latch *holds* whatever value Q currently has, because the feedback loop sustains the state.


| S | R | Q (next) | Notes |
|---|---|---|---|
| 0 | 0 | Q (hold) | Memory state |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | undefined | Both NORs forced to 0; race on release |


The "S = R = 1" case is forbidden because the behavior on release depends on which input drops first, producing a metastable state that may take an unpredictable time to settle. Real designs use a different latch (the D latch) that avoids this case structurally.


The SR latch is the foundation of all digital memory. Its behavior, *the output sustains itself by feedback*, is how transistors, which are themselves stateless devices, can collectively form a stateful system.


### The D flip-flop


The workhorse of synchronous digital design is the **D flip-flop** (Data flip-flop). A D flip-flop captures the value of its D input *at the moment of a clock edge* and holds that value on its Q output until the next clock edge.


```
+---------+
  D--|         |--Q
     |         |
 CLK-|>        |--~Q
     +---------+
```


The triangle on CLK indicates "edge-triggered", the flip-flop responds to the rising edge of the clock, not to the clock's level. Between clock edges, changes on D are ignored. At each rising clock edge, D's current value is captured into Q.


This is the unit of state in essentially every CPU. A register containing 64 bits is 64 D flip-flops, all sharing a clock. A processor's program counter is a register that, at each clock edge, captures whatever value its input has — which might be the previous PC plus 4 (for sequential execution) or a branch target (for jumps).


### Definition: D flip-flop


A storage element that, at each rising (or falling) edge of a clock signal, captures the value of its data input and holds that value on its output until the next clock edge.


In plain language, a D flip-flop is *a one-bit memory cell that updates on a clock tick*. Multiple flip-flops sharing a clock form a synchronous system, where all state changes happen simultaneously at each clock edge.


### Timing constraints


Flip-flops impose two timing constraints on the combinational logic feeding them:


A circuit "meets timing" if, between any pair of consecutive clock edges, the combinational logic feeding each flip-flop produces a stable result with $t_{su}$
The clock period is therefore bounded:


$T_{clk} \geq t_{cq} + t_{combinational} + t_{su}$← PreviousNumbers, Bits, and the Encoding of RealityNext →From Gates to Adders to ALUs•*Next chapter we wire these gates into half-adders, full-adders, and on to a real ALU — the heart of every CPU is just a few pages away. Ready to wire it up together?

Download FreeSocratopia · No reading required · No language barrier