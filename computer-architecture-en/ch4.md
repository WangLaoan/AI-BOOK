# Chapter 4: From Gates to Adders to ALUs


Once you have logic gates, the next question is what you can compute with them. The answer is: in principle, anything Boolean. But "in principle" is doing a lot of work in that sentence, because building a useful piece of arithmetic hardware out of bare gates means making real engineering trade-offs between area, delay, and energy. Every adder you have ever indirectly used, every `i = i + 1`, every `total += x`, every matrix multiplication, every cryptographic hash, was executed on a piece of silicon that someone designed gate by gate, optimizing those trade-offs.


This chapter is the bridge from raw logic to a usable arithmetic unit. We build a half-adder from two gates, extend it to a full-adder, chain full-adders into a ripple-carry adder, hit the critical-path wall, and respond with carry-lookahead. Then we generalize: the **ALU** (Arithmetic Logic Unit) bundles an adder with a few other operations and wraps them in selection logic that picks which operation's output to produce. The ALU is the heart of every CPU we discuss in the rest of the book, and it is the first thing we'll see in the single-cycle CPU of Chapter 5.


We also introduce **Thread B** in this chapter: the vector dot product, which will recur across every architectural era. We'll see the dot product as a sequence of multiply-accumulate operations on the scalar ALU here. Chapter 11 will show it vectorized in SIMD. Chapter 19 will show it as a GPU warp operation. Chapter 21 will show it on a TPU's systolic array. The same primitive, different hardware shapes, increasingly aggressive parallelism.


## 4.1 The half-adder


The simplest piece of arithmetic hardware is the half-adder. It takes two single-bit inputs A and B and produces a two-bit result: a sum bit S and a carry-out bit Cout.


| A | B | S | Cout |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |


Reading off the truth table, the sum bit is high when exactly one input is high; that is exactly the XOR function. The carry-out bit is high when both inputs are high — that is the AND function.


So a half-adder is:


```
A ---+---XOR--- S
     |
B ---+---AND--- Cout
```


Two gates total: one XOR and one AND. In CMOS, this is about 12-14 transistors of silicon.


The half-adder is called "half" because it adds two bits but doesn't accept a carry-in from a lower-order position. You can use it to add the *lowest* bits of two multi-bit numbers (the bits in position 0, where there is no lower position to carry from), but for any other bit position, you need to combine the previous position's carry-out with the current position's two input bits. That's three inputs, not two, and the half-adder isn't enough.


## 4.2 The full-adder


A full-adder takes three single-bit inputs (A, B, and a carry-in Cin) and produces two outputs (sum S and carry-out Cout).


| A | B | Cin | S | Cout |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |


The sum bit S is 1 when the count of 1s among (A, B, Cin) is odd. The carry-out Cout is 1 when at least two of (A, B, Cin) are 1.


The compact Boolean expressions:


$S = A \oplus B \oplus Cin$← PreviousLogic Gates and Boolean AlgebraNext →The Single-Cycle CPU — A Complete Mental Model•*ALU in hand, next chapter we wire it to registers and instruction memory and trace one full RISC-V instruction end to end through every wire. Ready to follow the bits?

Download FreeSocratopia · No reading required · No language barrier