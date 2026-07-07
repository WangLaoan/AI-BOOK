# Chapter 6: Why Binary? — The Language of Zeros and Ones


Computers use 0s and 1s. Everyone knows that. But *why*?


Most people assume it's because engineers couldn't think of anything better — that binary is a limitation we're stuck with. The truth is exactly the opposite. Binary is a deliberate choice, and it's brilliant. Understanding why reveals something deep about how we can represent *anything* — any number, any letter, any color, any sound — using nothing but two symbols.


## 6.1 Why Not Ten?


Humans use the decimal system — ten digits, 0 through 9. We grew up counting on ten fingers, so base 10 feels natural. Why don't computers use it?


They *could*. Early computers in the 1940s actually experimented with decimal circuits. But there was a problem: reliability.


A decimal circuit needs to distinguish between 10 different voltage levels — say, 0.0V for digit 0, 0.5V for digit 1, 1.0V for digit 2, and so on up to 4.5V for digit 9. But electrical signals aren't perfect. They wobble, they degrade over distance, they pick up interference from nearby wires. If your signal is supposed to be 2.0V (digit 4) but noise pushes it to 2.3V, is that digit 4 or digit 5?


With binary, you only need to distinguish two states: low voltage (0) and high voltage (1). As long as your signal is *roughly* in the right range, you can tell which state it represents. The gap between "definitely 0" and "definitely 1" is huge compared to the noise level. Binary is robust.


Think of it this way: it's easy to tell whether a light bulb is ON or OFF, even from across a room. But telling whether a light bulb is at 40% brightness versus 50% brightness? Much harder. Binary is like using only ON and OFF — maximally distinguishable, maximally reliable.


### Definition: Binary (Base 2)


Binary is a number system that uses only two digits: 0 and 1. Each digit is called a **bit** (short for "binary digit"). Every number, letter, color, or piece of data in a computer is represented as a sequence of bits.


In plain language, this means: computers reduce everything to yes/no, on/off, true/false, 0/1. Not because they can't handle more options, but because two options are the most reliable to build in hardware. Every other capability is built on top of this foundation.


## 6.2 Counting in Binary


In decimal, each position represents a power of 10:


The number 347 means: $3 \times 100 + 4 \times 10 + 7 \times 1$
In binary, each position represents a power of 2:


| Position | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|
| Value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |


The binary number 11010110 means:


$1 \times 128 + 1 \times 64 + 0 \times 32 + 1 \times 16 + 0 \times 8 + 1 \times 4 + 1 \times 2 + 0 \times 1 = 214$← PreviousWhat Is Information?Next →Compression — Making Things Smaller•*Raw binary is a memory hog — your photo weighs 36 MB. Next chapter we meet something that feels like magic: shrinking that pile of data to one-twelfth its size without losing a single thing that matters.

Download FreeSocratopia · No reading required · No language barrier