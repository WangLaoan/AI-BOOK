# Chapter 2: Numbers, Bits, and the Encoding of Reality


Before you can reason about what the machine does, you have to know what the machine is doing things *to*. The answer is bits. Always bits. The CPU you read about in Chapter 1, with its caches and pipelines and out-of-order execution, never sees an integer or a float in the way you write them on a whiteboard. It sees patterns of high and low voltages, organized into groups of 32 or 64 at a time, that some convention tells it to interpret as a number.


The conventions matter. They are the difference between `0x80000000` meaning the integer −2147483648 and the same bit pattern meaning the (positive) integer 2147483648. They are the reason `0.1 + 0.2` does not produce exactly 0.3 in any IEEE-754 floating-point system on Earth. They are why AI inference in 2026 routinely uses FP8 and even FP4 number formats that would have been laughable for general computation a decade ago, and why those formats nevertheless work for their intended purpose.


This chapter walks the conventions: binary and hex, two's complement signed integers, IEEE 754 floating-point in real detail, character encoding (because text is also bits, and you have to know how), and a first look at the mixed-precision number formats that Chapter 23 will treat fully. The goal is fluency: when you see `0x4048F5C3`, you should be able to tell me, without a tool, that this is the IEEE 754 single-precision representation of approximately 3.14.


## 2.1 Binary, hex, and the bottom of the abstraction


You almost certainly know that a computer represents numbers in binary. You may not have thought hard about *why* hex exists alongside binary, why it's specifically base 16 and not some other base, and when each is appropriate to use.


Binary is what the hardware actually does. Every wire carries either roughly 0 V (a 0) or roughly the supply voltage (a 1). Every register, every cache line, every byte in memory is, at the bottom, a sequence of these voltages. When a CPU performs an operation, it operates on these voltage patterns directly, with no intermediate interpretation.


But binary is awful for humans to read. A 32-bit integer written in binary is 32 characters of `0` and `1`, with no visual structure beyond the digits themselves. The number 3,735,928,559, written as `11011110101011011011111011101111`, is essentially impossible to remember, hard to copy correctly, and gives you no intuition for what part of the bit pattern is what.


Hex (base 16) solves the readability problem cleanly because 16 is exactly 2⁴, so every hex digit corresponds to exactly four binary digits. The mapping is:


| Hex | Binary | Hex | Binary |
|---|---|---|---|
| 0 | 0000 | 8 | 1000 |
| 1 | 0001 | 9 | 1001 |
| 2 | 0010 | A | 1010 |
| 3 | 0011 | B | 1011 |
| 4 | 0100 | C | 1100 |
| 5 | 0101 | D | 1101 |
| 6 | 0110 | E | 1110 |
| 7 | 0111 | F | 1111 |


Memorize this table. You will use it constantly. The 32-bit binary number above becomes `0xDEADBEEF` in hex, four bytes, eight hex digits, immediately recognizable as a debug marker (a tradition dating to early Unix that you will see in countless memory dumps).


The conversion is mechanical. Group the binary digits into chunks of four, starting from the right. Each chunk becomes one hex digit. Going the other way, expand each hex digit into its four bits. There is no arithmetic involved, no carrying, no positional reasoning beyond what the table gives you. After enough practice the conversion becomes automatic.


### Definition: Byte, word, doubleword, quadword


The smallest unit that most architectures address individually is the **byte**, eight bits. You cannot ask a typical modern CPU to load just one bit from memory; it loads at least a byte at a time, and often more. (Hardware can manipulate individual bits within a register, but the memory subsystem deals in bytes.)


Larger units have conventional names that vary slightly across architectures and documentation. The Intel/AMD tradition is:


| Name | Size | Typical use |
|---|---|---|
| Byte | 8 bits | Characters, small integers, individual flags |
| Word | 16 bits | Originally the "native" size on 16-bit CPUs; today's `short int` |
| Doubleword (DWORD) | 32 bits | `int` on most platforms; pointer on 32-bit systems |
| Quadword (QWORD) | 64 bits | `long long`; pointer on 64-bit systems |
| Octword / DDQWord | 128 bits | SIMD lane in SSE; `__int128` extension |


The names date from when the "word size" of a CPU meant the size of its primary integer register, but since "word" then meant different things across machines (16 bits on PDP-11, 32 bits on VAX, 36 bits on PDP-10), the modern usage just fixes the names by size in bytes. When someone says "the chip is 64-bit," they typically mean its general-purpose registers are 64 bits wide and its addresses are 64 bits wide.


### Common Misconception: A 64-bit CPU loads 64 bits per memory access


A common confusion: that "32-bit" and "64-bit" refer only to the width of the integer registers, and therefore that on a 64-bit system, every load reads 64 bits.


In fact, a 64-bit CPU can issue 8-bit, 16-bit, 32-bit, and 64-bit loads, all with their own instruction encodings. The "64-bit" label refers to the *widest* general-purpose operation the chip supports, the width of its virtual addresses, and the width of its primary integer register file. The actual memory traffic per instruction depends on the data type the instruction names.


That said, the *cache* always operates at the granularity of cache lines, typically 64 bytes (covered in Chapter 13). So even when your code says "load one byte," the hardware actually pulls 64 bytes into L1 cache. This is why reading the byte at address `0x1000` may "warm up" the bytes from `0x1000` through `0x103F` for free, and why an adjacent byte read a moment later may be much faster than expected. The byte-granularity instruction is a programmer-facing illusion; the cache-line-granularity behavior is the hardware reality.


## 2.2 Unsigned and signed integers


A 32-bit register can hold one of 2³² = 4,294,967,296 distinct bit patterns. The question is what those patterns *mean*. The same pattern means different numbers depending on which convention you've chosen, and the CPU itself often doesn't care which convention you're using; it just operates on the bits.


### Unsigned integers


The simplest interpretation: read the bit pattern as a standard binary representation of a non-negative integer. The bit pattern `00000000 00000000 00000000 00000101` is 5. The pattern `11111111 11111111 11111111 11111111` is 4,294,967,295 (which is 2³² − 1, the largest representable value). Unsigned 32-bit integers range from 0 to 2³² − 1 inclusive.


Addition and subtraction on unsigned integers are straightforward in the sense that they're the school-algorithm operations applied in base 2. The catch is what happens when the result doesn't fit in 32 bits. If you add `0xFFFFFFFF + 1`, the true mathematical result is 4,294,967,296, which needs 33 bits to represent. The hardware drops the top bit and stores `0x00000000`. This is **wraparound**, and it is the *defined* behavior of unsigned integer arithmetic in C, C++, and most other systems languages. Unsigned overflow is not undefined behavior; it just wraps modulo 2³².


### Signed integers, and why two's complement


For signed integers, the natural first guess is sign-magnitude: reserve the top bit to indicate the sign (0 for positive, 1 for negative) and use the rest of the bits for the magnitude. So `0x80000005` would mean "negative five" because the top bit is 1 and the bottom bits form the binary representation of 5.


This is intuitive and almost universally wrong as an implementation choice. Sign-magnitude has two distinct representations of zero (positive zero and negative zero), and addition requires checking the signs of the operands and deciding whether to add or subtract magnitudes. The hardware needed to do this is genuinely complicated.


The convention that essentially every modern CPU uses for signed integers is **two's complement**. In two's complement, the top bit still indicates the sign (1 means negative, 0 means non-negative), but the negative numbers are encoded such that addition and subtraction work uniformly with the same hardware that handles unsigned arithmetic. The encoding of a negative number −n (for n > 0) is obtained by taking the bit pattern for the positive integer (2³² − n) and reinterpreting it.


Concretely, for an 8-bit signed integer:


| Bit pattern | Unsigned interpretation | Signed (two's complement) interpretation |
|---|---|---|
| 00000000 | 0 | 0 |
| 00000001 | 1 | 1 |
| 01111111 | 127 | 127 |
| 10000000 | 128 | −128 |
| 10000001 | 129 | −127 |
| 11111110 | 254 | −2 |
| 11111111 | 255 | −1 |


Notice that the signed range is asymmetric: −128 to +127 for 8-bit, where the negative side has one more representable value than the positive side. This is because zero "lives" with the positive numbers in this scheme (since 0 has a 0 in its sign bit), so the positive side spends one of its representations on zero, leaving 127 strictly positive values, while the negative side gets all 128 of its representations for actual negative numbers.


To negate a two's complement number, flip every bit and add one. For example, to compute −5 as an 8-bit signed integer: start with 5 (`00000101`), flip every bit (`11111010`), add 1 (`11111011`). The result, `11111011`, is the encoding of −5. Verify by adding it to +5: `00000101 + 11111011 = 1 00000000`, where the leading 1 falls off the top of the 8-bit register, leaving `00000000`, which is zero. Perfect — addition just works.


### Definition: Two's complement


A signed integer representation in which the value of a bit pattern $b_{n-1} b_{n-2} \ldots b_1 b_0$
$v = -b_{n-1} \cdot 2^{n-1} + \sum_{i=0}^{n-2} b_i \cdot 2^i$← PreviousWhy Hardware Matters Below CodeNext →Logic Gates and Boolean Algebra•*Bits in hand, the next chapter starts making silicon dance with them — flip-flops, registers, and on toward an ALU. Want to build it together?

Download FreeSocratopia · No reading required · No language barrier