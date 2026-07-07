# Chapter 2: Why Bits? The Information-Theoretic Argument for Binary Representation


> This chapter lives at Level 1 of the abstraction ladder, sitting on Level 0 (physical voltage) and supporting Level 2 (bytes) above.


In Chapter 1 we sketched a stack from voltage to social impact and gave the bottom rung a name: the bit. We did not, though, ask the question that any thoughtful student should ask: why a bit? Why not a "tit," with three possible values? Or a "dit," with ten, so that arithmetic would look like arithmetic?


The honest answer is that someone decided. People decided in the 1940s, looking at the physical components available to them, that two-state devices would be the practical floor of computing. The decision could have gone differently. Computers with three states (called "ternary" computers) have been built; the Soviet Setun in the 1950s was the most famous. They worked. They are not what we ended up with. To understand why bits won, you need to see the design tradeoff the choice resolves.


That tradeoff is between **physical implementability** and **expressive convenience**, and it is the first instance in the book of a thinking move you will see again and again: when two desirable things are in tension, computational thinkers pick the implementation that survives the worst case and let the other side adapt.


## 2.1 What a Bit Actually Is


A **bit** is the smallest possible amount of information: a single yes-or-no, on-or-off, present-or-absent. In a physical computer, a bit is stored as something that has two reliably distinguishable states. That "something" can be:


- a voltage on a wire that is either above or below a threshold,
- a magnetic region on a disk that points one way or the other,
- a tiny capacitor that is either charged or discharged,
- a pulse of light that is either bright or dim in an optical fiber.


In every case, the engineering work has gone into making the two states as far apart as possible, so that drift, noise, or interference cannot accidentally turn one into the other.


What a bit is *not* is a tiny number. We label the two states 0 and 1 because that lets us do arithmetic on them, but the underlying thing is not really a number. It is a *choice that has been made*. When we say a bit "is 1," we mean a measurable physical state matches the convention we agreed counted as 1. The bit is not number-shaped at its source. We made it number-shaped on the way up the ladder.


## 2.2 Why Two States: The Noise Margin Argument


Here is the heart of the chapter, and it is worth slowing down for. Imagine you wanted to build a computer that used ten states per "digit" instead of two. You might decide that 0.0 volts means digit 0, 0.5 volts means digit 1, 1.0 volts means digit 2, and so on up to 4.5 volts for digit 9.


Now imagine the wire that carries that voltage runs near a power supply, or near another wire, or through a slightly warm chip. Voltage in real circuits jitters. It does not stay where you put it. It might drift by 0.1 volts in one direction, or 0.2 volts in another. If your "digit 3" sits at 1.5 volts, and a stray field nudges it to 1.7 volts, what was a 3 might now look like a 4. Your computer would, in effect, hallucinate digits.


You could fix this by spreading the ten states further apart. Instead of using 0 to 4.5 volts, use 0 to 9 volts, in 1.0-volt increments. Now your "digit 3" sits at 3.0 volts, with 0.5 volts of slack on either side before it gets confused with digit 2 or digit 4. Better, but you have just doubled the voltage requirement, the power consumption, and the heat output. Push it further, to 0 to 90 volts, and your slack is excellent, but your chip melts.


Notice what is doing the work in that fix: the *gap* between adjacent states grew, not the total voltage range. You could in principle pack ten states between 0 and 1 volt instead, and the total range would be small — but each gap would be only 0.1 volts, well inside the noise floor of a real wire, and the system would still hallucinate digits. The relevant quantity is the gap between states, given the noise the system actually has to tolerate.


Now make the same calculation with only two states. State 0 is below 1.0 volts; state 1 is above 2.0 volts. There is a whole volt of "forbidden zone" between them. Voltage can jitter by 0.5 volts and the reading is still unambiguous. The components stay small, cool, and fast.


This is the **noise margin** argument, and it is what won the design debate in the 1940s and has won it again every generation since. Two states are the easiest to keep apart physically. Every step up to three, ten, or more states pays in voltage, power, heat, or component precision, and the gain (a few extra distinguishable digits) is small compared to what you can recover by using more two-state components in parallel. If you want to count higher, you do not add states to one bit. You add more bits.


## 2.3 Counting in Bits


Once we have bits, we can group them and count higher. The procedure is identical to counting in our familiar base 10, except the carry happens after 1 instead of after 9.


In base 10, counting goes: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, then carry, giving 10, 11, 12, and so on. Each position has 10 possible values, and a position's contribution is its digit multiplied by a power of 10.


In base 2, counting goes: 0, 1, then carry, giving 10, 11, then carry again, giving 100, 101, 110, 111, and so on. Each position has 2 possible values, and a position's contribution is its digit (0 or 1) multiplied by a power of 2.


A worked example. Take the four-bit string `1011`. Reading right to left, the positions correspond to $2^0 = 1$
Going the other way, to convert 13 into binary, repeatedly find the largest power of 2 that fits: 8 fits (and $13 - 8 = 5$
A small table for reference:


| Decimal | Binary | Why |
|---|---|---|
| 0 | 0 | nothing |
| 1 | 1 |
| 2 | 10 |
| 3 | 11 |
| 4 | 100 |
| 5 | 101 |
| 7 | 111 |
| 8 | 1000 |
| 10 | 1010 |
| 16 | 10000 |
| 31 | 11111 |
| 32 | 100000 |


Notice the pattern in the right column: writing a number in binary is the same as expressing it as a sum of distinct powers of 2. Every positive integer can be expressed this way in exactly one manner, which is why binary is unambiguous.


The number of bits needed to represent $N$
## 2.4 Shannon's Reframe: A Bit Is Resolved Uncertainty


Claude Shannon, working at Bell Labs in the 1940s, gave the bit a second meaning that is worth carrying with you, especially if you go on to study any kind of information theory or AI later. Shannon's idea was that a bit is not just a physical state; it is *the amount of information you receive when one of two equally likely possibilities is resolved.*


Think of it this way. Before someone flips a fair two-sided token, you do not know which side will come up. The two outcomes are equally likely. When the token lands and you see "heads," your uncertainty has been resolved. The *amount* of resolved uncertainty is exactly one bit.


If someone flips two tokens and tells you both results, you have received two bits of information. If they flip a single token but it is heavily weighted toward heads (say, 99% of the time), then learning "heads" tells you almost nothing new (you would have guessed it anyway), so you received far less than one bit. Learning "tails," in that case, would be a genuine surprise and would carry more than one bit of information.


We will not go into the formula for this. (It involves a logarithm, and the chapter is supposed to stay accessible.) What you should take away is the conceptual picture. *A bit is the unit of resolved uncertainty.* When you read that a sensor "transmits 1 megabit per second," that is one million distinguishable-yes-or-no choices being resolved each second on the receiving end. When you read that a video file "takes 10 megabits," that is ten million bits' worth of detail that someone, somewhere, recorded and that your video player will reconstruct.


This reframe will help you in Chapter 4, when we ask how text, image, and sound each get encoded into bits, and in Chapter 5, when we ask how compression squeezes out the bits that turn out to have been redundant.


## 2.5 Seen vs. Built


When you tap a touchscreen, you do not see bits. You see a smooth surface that responds. The screen is *Seen* as continuous.


What was *Built* underneath is a grid of tiny capacitive sensors, each one telling the system whether or not your finger is detectably nearby. Each sensor's report is, fundamentally, one bit. A whole touchscreen, refreshed sixty times a second, is generating millions of bits per second that the system reassembles into a smooth pointer experience.


A reasonable question to sit with: would the experience feel any different if each sensor could report ten levels of nearness instead of two? The answer, mostly, is no. The system would have to be redesigned to handle more states, the noise margin would shrink, the manufacturing would get more expensive, and the user would notice approximately nothing. The choice to use bits at the bottom does not reduce the system's expressiveness. It only constrains *how* the expressiveness is implemented: by combining many bits, fast, rather than by making each bit do more.


This is the Seen-vs-Built lesson at Level 1. The Seen layer can be smooth, continuous, and rich, even when the Built layer is made of millions of tiny binary decisions. Indeed, the smoothness *requires* the binariness, because only by keeping each individual decision crisp can the system avoid drowning in noise.


## 2.6 The Ethics of Choosing the Cheapest Representation


The choice of binary is so deeply embedded that it feels neutral, but it has had consequences. Some of those consequences are good. Binary digital storage is roughly self-correcting: small physical perturbations do not flip bits often, and when they do, error-correcting codes can detect and repair the damage. Audio and image recordings made digitally do not degrade over re-copies the way magnetic tape and film prints did.


Some consequences are subtler. Because the cheapest representation is whatever can be made into many bits cheaply, the things that *are* easy to digitize have flourished, and the things that resist digitization have lost cultural ground. Music in equal temperament (where each note can be one of twelve pitches per octave) digitizes more cleanly than music in microtonal traditions; a lot of human musical practice has quietly accommodated. Text in alphabetic scripts digitized first; logographic scripts (like Chinese characters) took longer to gain proper computational support, and the lag had real costs for the people whose first language used them.


The decision to base computing on bits was not anyone's deliberate aesthetic preference. It was a noise-margin argument. But every "neutral" representation choice is, from far enough away, an aesthetic preference, because it makes the world that fits it easier to compute over and the world that does not fit it harder. Throughout this book, when we ask "who decided, on whose behalf," remember that the simplest physical choices can have the longest social shadows.


### Common Misconception


A common misconception about binary is that it reflects a limitation of computers: "computers can't count higher than two, so we have to use binary." This gets the argument backward. Computers can represent any number you like; the question is what physical representation makes that practical. The reason we use bits is not that we cannot do better; it is that, given the realities of noise and physics, two states per device is the best tradeoff for keeping signals reliable while packing many devices into small spaces. Other representations (ternary, decimal at the hardware level) are not impossible. They were tried. They lost the engineering competition. The choice was a design decision, not a constraint.


## 2.7 Exercises


### Concept Check


**Q1.** State the noise margin argument for binary representation in two sentences.


Hint
Compare what happens when voltage jitters in a two-state system versus a ten-state system.


**Answer:** A physical signal can be kept reliable only if the states it carries are spaced far enough apart that small voltage drifts cannot confuse them. Two states allow the largest possible "forbidden zone" between distinguishable values for a given voltage budget, which is why binary devices are easier to build, smaller, cooler, and more reliable than devices that try to carry more states per signal.


**Q2.** Convert these binary numbers to decimal: `100`, `1010`, `11111`. Convert these decimal numbers to binary: 6, 20, 64.


Hint
For binary to decimal, sum powers of 2. For decimal to binary, subtract the largest power of 2 that fits, and repeat.


**Answer:** Binary to decimal: `100` is $2^2 = 4$
**Q3.** How many bits are needed to represent each of the following: a single yes-or-no answer; a number from 0 to 7; a number from 0 to 1000; a single character in a 256-character set?


Hint
For $N$

**Answer:** A yes-or-no needs 1 bit ($2^1 = 2 \ge 2$
### Application Problems


**Q4.** *(Connects to Chapter 1.)* A friend insists that "computers store everything as 0s and 1s, so they have to lose detail." Using the ladder from Chapter 1, explain at what level the friend's intuition is right, at what level it is wrong, and how to correct the framing.


Hint
Locate "0s and 1s" and "detail" at their respective rungs.


**Answer:** "0s and 1s" lives at Level 1 of the ladder. "Detail" (as in the perceived richness of a photograph or piece of music) lives at Level 4 or higher, where bits have been organized into structures that represent that detail at the desired resolution. The friend is right that the underlying medium is bits. The friend is wrong that this *forces* a loss of detail. Detail is lost only if the higher-level encoding chose to discard it, which is a representation choice made at Level 3 or 4 (Chapter 4 will show how text, image, and sound make this choice). At Level 1 itself, bits are not "lossy"; they are just two-state units. Whether a system preserves detail or sheds it depends on choices made several rungs up. The corrected framing: "Computers represent things as bits, and *the choice of how to encode those bits* determines what gets kept."


**Q5.** *(Connects to Chapter 1, Levels 0 and 1.)* An old USB cable degrades in quality and starts to corrupt data occasionally. Where on the ladder does the corruption originate, and where on the ladder do you experience it? Explain why the noise margin argument is relevant.


Hint
Think about which rung the physical cable lives at, and which rung the corruption first becomes visible.


**Answer:** The corruption originates at Level 0 (physical voltage). The cable's degraded insulation or worn connector lets noise creep into the signal, occasionally pushing a voltage across the boundary between "0" and "1." You experience the corruption at Level 7 or above: a file that fails to copy correctly, a video that glitches, a download whose checksum fails. The noise margin argument predicts exactly this failure mode. Binary works because the voltage gap between states is *normally* much larger than the noise floor. When a cable degrades, the noise floor rises, and once it crosses the noise margin, bit flips become possible. This is why USB and other protocols include error-detecting codes at higher levels: those codes catch the rare Level-0 problem before it becomes a Level-7 disaster.


**Q6.** *Design a system.* Imagine you are designing a small wireless sensor that reports the temperature of a refrigerator once every minute. The temperature ranges from -5 to +15 degrees Celsius (a span of 20 degrees), and you would like 0.5-degree resolution. How many bits per reading do you need? What other engineering tradeoff (mentioned in the chapter) might push you toward sending more or fewer bits?


Hint
First count distinct values, then look up bits required. Then think about what physical constraint matters when transmitting wirelessly.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "If you only had 4 bits per reading, what would you be giving up — and would the fridge's owner notice?"


With 0.5-degree resolution across a 20-degree span, there are 40 distinct values you would like to distinguish (or 41 if you include both endpoints). You need 6 bits per reading, since $2^5 = 32$
### Think Deeper


**Q7.** Shannon's reframe says that a bit is "the amount of resolved uncertainty when one of two equally likely outcomes occurs." Suppose someone tells you the result of a fair coin toss, and someone else tells you the result of a roll of a fair six-sided die. Which message carries more information? Use Shannon's intuition (no formulas needed) to explain why.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Before you do any math: which message *felt* like it told you more, and why?"


The die roll carries more information, because you started out more uncertain about it. With the coin, there were two equally likely outcomes, so learning the result resolves one bit's worth of uncertainty. With the die, there were six equally likely outcomes, so learning the result resolves more than two bits' worth (since two bits could distinguish only four equally likely outcomes). The exact value (about 2.58 bits) is a logarithm, but the qualitative reasoning is what matters: *the more uncertain you were beforehand, the more information you receive when the uncertainty is resolved.* This intuition will return in Chapter 5 (compression: the more predictable your data, the fewer bits you need to send it) and in Chapter 20 (machine learning: a model that is already pretty sure about an answer learns less from a confirming example than from a surprising one). The bit is not just a hardware unit; it is a unit of *learning*.


## Chapter Summary


The bit is the foundation of computing, but only because of a specific engineering argument. Binary won the design competition in the 1940s because two states can be kept apart most reliably under realistic physical conditions, an argument called the *noise margin*. Ternary and decimal alternatives have existed and worked; they lost because every additional state per device costs voltage, power, and precision, and the same expressive range can be recovered by adding more bits instead of more states.


Bits are not numbers at their source; they are choices, and we make them number-shaped by agreeing on a convention. Counting in binary mirrors counting in decimal but carries after 1 instead of after 9; the number of bits needed to represent $N$
This chapter built directly on Chapter 1's ladder: bits live at Level 1, resting on the physical Level 0. Chapter 3 will climb to Levels 2 and 3 and ask what happens when we try to put *numbers* into bits, especially numbers like 0.1 that the binary system cannot represent exactly. The misnomer "computers can't do decimals" turns out to be a representation choice at Level 3, not a limitation at Level 1. Chapters 4 and 5 will then ask the same question for text, images, sound, and the conscious throwing-away of bits called compression. By the end of Layer I, you will have a working sense of how the world becomes bits and what happens to it on the way.

© Socratopia — socratopia.app← PreviousThe Abstraction Ladder: From Voltage to IdeaNext →Numbers in a Computer's World: Integer Overflow, Floating-Point Reality, and Why 0.1 + 0.2 ≠ 0.3•*Shannon's reframe of a bit as resolved uncertainty quietly threads forward to compression in Chapter 5 and machine learning in Chapter 20. Next stop is Level 3, where bits get agreed to mean numbers—and 0.1 plus 0.2 stops equaling 0.3.

Download FreeSocratopia · No reading required · No language barrier