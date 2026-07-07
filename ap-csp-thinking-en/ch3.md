# Chapter 3: Numbers in a Computer's World: Integer Overflow, Floating-Point Reality, and Why 0.1 + 0.2 ≠ 0.3


> This chapter lives at Level 3 (Primitive Data Types), sitting on Level 2 (bytes) below. It is the first place on the ladder where the bits acquire *agreed meanings*: this byte pattern is an integer, that byte pattern is a fragment of a real number.


In 1996, the European Space Agency launched a rocket called the Ariane 5. About forty seconds into the flight, the guidance computer tried to convert a piece of horizontal velocity data, stored as a 64-bit floating-point number, into a 16-bit integer. The velocity was higher than the rocket designed for the previous generation had ever experienced, and the integer simply could not hold it. The conversion failed. The guidance system shut down. The rocket veered off course and self-destructed. The cost was about 370 million dollars. The cause was a representation choice that had once been fine and was now no longer fine.


This chapter is about what happens when we ask bits to represent numbers. It will not turn you into a numerical analyst. It will give you the mental move that, had the engineers practiced it explicitly, might have caught the Ariane bug in design review: *every numerical representation has limits, and the limits live at Level 3 of the ladder, not at Level 0.* The computer is not bad at math. The agreed meaning we have given to the bits has bounds, and good thinking respects those bounds.


## 3.1 Integers in a Box


In the abstract, integers go on forever. The number 17 exists. So does 1700, 17 trillion, and 17 followed by a thousand zeros. None of them require any special handling from a mathematician.


In a computer, integers live in a box of a fixed size. The size is usually 8, 16, 32, or 64 bits. With 8 bits, you have 256 possible patterns; with 16, you have 65,536; with 32, you have about 4.3 billion; with 64, about $1.8 \times 10^{19}$
That last number is enormous. There are about 7 billion seconds in 222 years; a 64-bit integer could count individual seconds for billions of years. So why do we ever run into trouble? Because we sometimes use smaller boxes than 64 bits (to save memory or follow a protocol's convention), and because there are cases where even 64 bits is not enough (counting nanoseconds since the start of the universe, for instance).


Here is the central fact of fixed-width integers: when you add 1 to the largest possible value, you do not get one more. You get the smallest possible value. The count wraps around.


A worked example. With 8 bits, suppose we use the patterns for the values 0 through 255 (this is called *unsigned* 8-bit, because there are no negatives). The pattern `11111111` is 255. Adding 1 to it gives `100000000`, which is 9 bits long. But the box is only 8 bits. The leading 1 falls off the end. What remains is `00000000`, which is 0. So in 8-bit unsigned arithmetic, $255 + 1 = 0$
This is not a bug in addition. It is a consequence of putting integers in a box and using a fixed width. The procedure that adds is mathematically correct given what it can see. What it cannot see is the carry that ran past the edge.


Signed integers (which can represent both positive and negative values) work similarly but with one bit used for the sign, and they wrap in two directions. With 8-bit signed integers, the range is roughly $-128$
The Ariane 5 disaster was an instance of this. A velocity that exceeded the 16-bit range tried to fit, and the system, when it failed to fit, did not silently wrap (which would have been catastrophic in a different way) but instead raised an error that the software was not prepared for. The downstream code expected the conversion always to succeed, because the velocity had never been that high in the previous rocket model. The lesson is not "integers are unreliable." The lesson is "the limits of your representation are part of the contract, and the contract has to be re-examined whenever the inputs change."


## 3.2 Why You Need Floating-Point at All


Integers can count things, but they cannot easily represent quantities like 1.5, 0.001, or 3.14159. For those, computers use a representation called **floating-point**, named after the fact that the decimal point (or, more accurately, the binary point) can "float" to wherever it needs to be.


The shape is similar to scientific notation. In decimal, we write a quantity like 6,022,000,000,000,000,000,000,000 as $6.022 \times 10^{23}$
A floating-point number in a computer has the same three components, but the mantissa is stored in binary and the exponent is a power of 2 (not 10). The standard format used in almost all modern computing is called **IEEE 754**, and the common single-precision version uses 32 bits split into: 1 bit for the sign, 8 bits for the exponent, and 23 bits for the mantissa. The double-precision version uses 64 bits, with 11 for the exponent and 52 for the mantissa.


You do not need to remember the exact split. You need to remember the *shape* of the tradeoff: a fixed number of bits is partitioned between *how big or small a number can get* (the exponent) and *how precise it can be* (the mantissa). When you spend more bits on range, you have fewer for precision, and vice versa.


This shape has consequences. A double-precision float can represent numbers as small as about $10^{-308}$
## 3.3 Why 0.1 + 0.2 ≠ 0.3


Now we come to the famous example. If you open almost any programming language and type `0.1 + 0.2`, the answer will not be exactly `0.3`. It will be something like `0.30000000000000004`. The first time most students see this, they conclude that "computers can't do decimal math."


This conclusion is wrong. The right conclusion is: *binary floating-point cannot exactly represent the decimal fraction 1/10.*


Here is why. In decimal, the fraction 1/3 cannot be represented exactly. If you try to write it, you get $0.33333...$
The same thing happens to 1/10 in binary. In base 2, the fraction 1/10 does not terminate; it is $0.000110011001100110011...$
Now do the same for 0.2: it is also represented as the closest binary fraction to 1/5, slightly off. When you add the two approximations, you get the closest representable binary fraction to *the sum of the two approximations*, which is very close to but not exactly 0.3. The "extra" $0.00000000000000004$
There is a subtle but important point here. Floating-point representations that use base 10 (called *decimal floating-point*, defined in a separate IEEE standard and used in some financial software) *can* represent 0.1 exactly. They would still have trouble with 1/3, just as we do when writing decimals. The lesson is not "computers can't do decimals." It is *base-2 representations cannot exactly capture base-10 fractions whose denominators are not powers of 2.* The problem is base mismatch, not computer incompetence.


If your application demands exact decimal arithmetic (anything dealing with monetary amounts, for instance), the answer is: do not use binary floating-point. Use a decimal type (most modern languages offer one), or scale your monetary values to whole numbers of cents and use integers. The error is not unavoidable; you just have to pick a representation that fits your problem.


## 3.4 Seen vs. Built


When you type `0.1 + 0.2` into a calculator app on your phone and see `0.3`, the **Seen** layer is showing you the answer rounded for display. The display routine knows that humans expect decimal arithmetic to work, so it hides the binary representation error by rounding before printing.


What was **Built**, underneath, is binary floating-point computation that produced `0.30000000000000004`, followed by a display-formatting routine that rounded to fewer digits. The Seen smoothness is courtesy of a final rounding pass.


This pattern recurs across computing. The Seen layer protects the user from the Built layer's quirks, at the cost of sometimes hiding important information. When you write a spreadsheet formula and see only two decimal places, the underlying computation has many more, and rounding-error surprises can appear when you sum a column. When a scientific instrument reports temperatures to one decimal, the internal value might be much more precise, or much less; the Seen number cannot tell you which. *The display is a representation choice too*, and a good engineer asks not only "what was computed" but "what was hidden in showing it to me."


## 3.5 The Ethics of Hidden Precision


A consequence of hiding representation reality is that decisions can quietly compound errors. In 1991, during the Gulf War, a Patriot missile defense system failed to intercept an incoming Scud missile, and 28 American service members died. One of the contributing causes was a floating-point drift: the system tracked time as a binary floating-point fraction of a second, and after about 100 hours of uptime, the accumulated rounding error in time tracking had grown to roughly a third of a second. At Scud-missile velocities, a third of a second of time error became a half-kilometer of position error, large enough that the interceptor's targeting routine looked in the wrong place and found nothing.


The Patriot software, at the time, had a known fix (a software update that improved the time-tracking arithmetic) that had been distributed but had not been installed at the particular battery that missed the Scud. The error itself was not a single mistake but a chain of choices: to use binary floating-point for time, to allow the system to run for very long uptimes between resets, to ship a fix without flagging its urgency clearly. Each choice had seemed reasonable in isolation. The accumulation was deadly.


The lesson is not "do not use floating-point." Floating-point is excellent, and modern computing depends on it. The lesson is that representation choices made at Level 3 propagate up the ladder, and the higher levels often *cannot see* what is happening below them. When you build a system whose downstream consequences matter, ask not only "is the answer right?" but "is the representation appropriate to what the answer will be used for?"


### Common Misconception


A common misconception about floating-point is that "computers have rounding errors because they use limited bits." This is true but unhelpful, because it suggests that more bits would solve the problem. They would not, in the deep sense that matters. No matter how many bits you use, binary floating-point cannot exactly represent 0.1, just as no number of decimal digits can exactly represent 1/3. Doubling the precision from single to double helps in practice (the rounding errors get much smaller and accumulate more slowly), but it does not change the kind of representation: it remains a base-2 approximation of base-10 fractions. Put plainly: the base of the representation determines which fractions are exact, and 0.1 is not exact in base 2 — no number of bits changes that.


## 3.6 Exercises


### Concept Check


**Q1.** In 8-bit unsigned integer arithmetic, what is the result of $200 + 100$

Hint
The mathematical answer is 300, but 8-bit unsigned can only hold values from 0 to 255.


**Answer:** The mathematical sum is 300. In 8 bits, the box holds values 0 through 255 ($2^8 = 256$
**Q2.** Explain in two sentences why 0.1 + 0.2 does not equal 0.3 exactly in most programming languages.


Hint
The reason has to do with what kind of representation is used, not with how clever the computer is.


**Answer:** Most languages use *binary* floating-point to represent fractions, and in base 2 the fraction 1/10 is a non-terminating repeating expansion (just as 1/3 is in base 10), so 0.1 cannot be stored exactly. The stored values are very close to but not exactly 0.1 and 0.2, and their sum is very close to but not exactly 0.3.


### Application Problems


**Q3.** *(Connects to Chapter 1, ladder reasoning.)* Suppose a financial application written by a hobbyist uses ordinary 64-bit floating-point to track account balances in dollars and cents. After several months of small daily transactions, an auditor notices that the totals are off by a few cents. Diagnose the problem and suggest two different fixes that live at different levels of the ladder.


Hint
First, name the level where the bug originates. Then think about whether the fix should be at the same level or higher.


**Answer:** The bug lives at Level 3 (primitive data types): the choice to use binary floating-point for monetary amounts. Binary floating-point cannot represent decimal cents exactly, so each transaction introduces a tiny rounding error, and the errors accumulate over months of activity. Two fixes at different levels: (1) **At Level 3**, change the representation. Use a decimal type (such as Python's `Decimal` or a fixed-point integer type that stores the amount in cents as an integer). This eliminates the source of the error. (2) **At Level 5 or 6** (procedures or modules), introduce a reconciliation procedure that detects and corrects accumulated drift; for example, periodically round the balance to the nearest cent and log the correction. This does not fix the underlying issue but contains its effect. The first fix is more robust and is what financial software actually does in practice; the second is the kind of workaround that appears in legacy systems and creates ongoing maintenance debt.


**Q4.** *(Connects to Chapter 2's noise margin.)* A friend says: "Since computers can have integer overflow, they aren't really reliable for arithmetic. Why don't we just use 1000 bits per integer to be safe?" Use what you have learned in this chapter and Chapter 2 to write a careful response.


Hint
Address both the technical point (does bigger fix it?) and the engineering point (what does bigger cost?).


**Answer:** Two things are right and one thing is wrong in your friend's framing. Right: the fact that overflow exists means we cannot treat fixed-width integers as identical to mathematical integers, and any system that handles values approaching the limits must check for it. Right: more bits push the limits further out, and for many applications a 64-bit integer's range is large enough to be safely treated as "essentially unlimited." Wrong: a thousand bits per integer is not a free choice. Each bit costs storage, transmission bandwidth, and arithmetic time. Operations on 1000-bit integers are much slower than on 64-bit integers, because the hardware must process them as a sequence of smaller chunks. For most use cases, 64 bits is large enough; for the cases where it is not (cryptography is the main one), specialized big-integer libraries do exist, but they pay a significant performance cost. The working engineer's habit is to *match the representation to the problem*: use 64-bit integers when they fit, switch to a bigger or different representation when the problem demands it, and check for overflow at the boundaries.


**Q5.** *(Connects to Chapter 2.)* When we computed in Chapter 2 that 8 bits give 256 possible patterns, we treated those 256 patterns as the integers 0 through 255. They could equally well be assigned to mean something else (for example, 256 different shades of gray, or 256 different characters). Describe what this tells you about the difference between Level 2 (bytes) and Level 3 (primitive data types).


Hint
Look at the bits. Look at what they mean. Are those the same thing?


**Answer:** At Level 2, an 8-bit pattern is just a particular arrangement of zeros and ones, one of 256 possible arrangements; it has no meaning of its own. At Level 3, that pattern is interpreted *as* something: as the integer 200, or as the character "x" in ASCII, or as the shade of gray 200/255. The bits do not change. What changes is the agreed convention for reading them. This is the heart of Level 3: *the bits acquire meaning by agreement*, and the same bits can be read with different conventions to mean different things. A photograph and a text file can have byte-for-byte identical patterns at Level 2 and be entirely different objects at Level 3, because they invoke different interpretation conventions. This will be central to Chapter 4, when we ask how the same physical bits become text, image, and sound by being interpreted under different schemes.


### Think Deeper


**Q6.** *Design a system.* You are designing a small system that counts steps for a fitness app. Each user might walk anywhere from zero to about 30,000 steps per day. Each step is recorded as a brief sensor event, accumulated into a daily total, and uploaded to a server once a day. Choose a primitive data type for the daily total. Justify your choice in terms of (a) range, (b) precision needs, (c) network and storage costs, and (d) what failure modes you have just eliminated and which remain.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Quick instinct check: would a 32-bit float work for daily step count? Why or why not?"


A reasonable answer is a 32-bit unsigned integer. Justifications: (a) **Range.** 30,000 fits easily in 16 bits, and even an outlier of a million steps fits in 32 bits with room to spare. So 32 bits is comfortable; 16 bits would be tighter (max 65,535) and risk overflow in an unusual event (a 24-hour walking marathon, a sensor stuck reporting events). (b) **Precision.** Steps are whole numbers; you do not need fractional precision, so integers are correct. Using floating-point here would be a mistake: it would buy precision you do not need and introduce a rounding-error class you do not need. (c) **Network and storage.** A 32-bit integer is 4 bytes per daily total, which is negligible. Going to 64 bits would double this for no real benefit. (d) **Failure modes eliminated.** Using integers eliminates rounding errors in step counting. Using 32 bits eliminates overflow for any realistic walking pattern. **Failure modes remaining.** Sensor noise (the device might mistake a hand wave for a step), connectivity (the upload might fail), interpretation (whose definition of "step" are we using?). The mental move the question is exercising is: representation choice is one of the cheapest defenses against future bugs. Picking the right type at Level 3 prevents whole categories of problem at Levels 5 through 8.


**Q7.** The Patriot missile incident hid a representation choice (binary fractions of a second for tracking time) inside a system whose users (the military operators) had no way to know it was there. Discuss who, in your view, bears responsibility for catching this kind of issue: the software engineers who chose the representation, the system integrators who put the missile defense into operational use, or the operational chain that decided how long batteries could run between resets? There is no single right answer; structure your discussion around the abstraction ladder.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "If you were the engineer who chose binary fractions for time, what could you have done that would have prevented this without rewriting the math?"


A careful look reveals that the question is itself a Seen-vs-Built question. To the operators (working at Level 8, the user-facing system), the Patriot's behavior appeared to be a single, indivisible thing called "the targeting system": you turn it on, it tracks. To the engineers (working at Levels 3 through 6), it was a chain of choices: how to represent time, how to update the clock, how to compensate for drift, how to recommend reset intervals. Responsibility distributes across the levels. The engineers chose a representation that was correct for short uptimes but accumulated error for long ones; this was a known property, but the system documentation may not have communicated it in ways that the operational chain understood. The system integrators specified operational profiles (battery uptime, reset schedules) without re-checking that the underlying representation supported them. The operational chain set deployment patterns (24/7 alert in Saudi Arabia) that pushed the system into regimes the engineers had not validated. *The disaster was not at any single level; it was at the seams between levels*, where assumptions made at a lower level were not carried up to the levels where decisions about deployment were being made. The general lesson, which we will return to in Layer III and Layer V, is that the higher the level, the easier it becomes to lose track of constraints from below, and good engineering culture builds explicit channels to keep those constraints visible.


## Chapter Summary


Integers in a computer live in a fixed-size box, and adding 1 to the largest possible value wraps to the smallest, a phenomenon called integer overflow. This is not a bug in addition; it is the contract of fixed-width integers. Real numbers are represented using floating-point, which stores a sign, a mantissa, and an exponent, allowing a wide range with limited precision. The IEEE 754 standard is what almost all modern computing uses for floating-point.


The famous oddity that 0.1 + 0.2 ≠ 0.3 in binary floating-point is not a computer limitation but a *base mismatch*: binary representations cannot exactly capture base-10 fractions whose denominators are not powers of 2, just as decimal cannot exactly capture 1/3. Decimal floating-point types exist and would not have this problem, but they have their own boundaries. The correct mental move is to recognize this as a representation choice at Level 3, not as a defect at Level 1.


Failures like the Ariane 5 explosion and the Patriot missile drift trace back to representation choices that were correct in their original context and became incorrect when the system's inputs or operating conditions changed. Representation is a contract, and contracts have to be re-examined when the situation changes. We saw in Chapter 1 that the abstraction ladder hides lower levels from higher ones; this chapter shows the cost of that hiding when the hidden constraint matters.


Chapter 4 will climb one rung and ask how *non-numerical* things, like text, image, and sound, become bits. The same Level-3 thinking move will recur: choose a representation, accept its limits, design the higher levels to respect them. Chapter 5 will then ask the question of what to *throw away* deliberately when storage or bandwidth is tight, which is the work of compression and the source of the first explicitly ethical choice computational thinkers face: what loss is acceptable, and to whom?

© Socratopia — socratopia.app← PreviousWhy Bits? The Information-Theoretic Argument for Binary RepresentationNext →Text, Image, Sound — Representation Choices and Their Tradeoffs•*0.1 plus 0.2 not equaling 0.3 isn't a bug—it's a base mismatch, the same way decimal can't capture one-third. The takeaway: representation is a contract, and contracts need re-examining. Chapter 4 turns text, image, and sound into bits next.

Download FreeSocratopia · No reading required · No language barrier