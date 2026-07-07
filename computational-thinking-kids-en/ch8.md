# Chapter 8: The Caesar Cipher and Why Simple Codes Fail


Imagine you need to send a secret message to a friend. You're in the same class, but you have to pass the note through three other students to get it there. Any of them might read it. How do you make sure only your friend understands the message?


You could write it in code — scramble the letters so that anyone who intercepts it sees only gibberish. Your friend, who knows the code, unscrambles it and reads the original message.


This is encryption: transforming a message so that only someone with the right key can read it. Humans have been doing this for thousands of years. And for most of those thousands of years, their codes were breakable — sometimes embarrassingly easily.


Understanding *why* simple codes fail is the first step toward understanding why modern encryption works. Let's start with the most famous simple code in history.


## 8.1 The Caesar Cipher


Julius Caesar used a simple encryption method in his military communications: shift every letter in the message forward by 3 positions in the alphabet.


A → D, B → E, C → F, ..., W → Z, X → A, Y → B, Z → C


The message "ATTACK AT DAWN" becomes "DWWDFN DW GDZQ."


To decrypt, the recipient shifts each letter *back* by 3: D → A, W → T, and so on.


The "key" in this case is the number 3 — the shift amount. If you know the key, you can decrypt instantly. If you don't, you'd need to figure out how the message was scrambled.


### Definition: Caesar Cipher


A Caesar cipher encrypts a message by shifting every letter forward by a fixed number of positions in the alphabet, wrapping around from Z back to A. The shift amount is the key.


In plain language, this means: slide the whole alphabet over by the same amount. To encrypt, shift forward; to decrypt, shift back. The sender and receiver both need to know the shift number.


Let's try it. Using a shift of 5:


- H → M
- E → J
- L → Q
- L → Q
- O → T


"HELLO" becomes "MJQQT."


To decrypt "MJQQT" with a shift of 5: shift each letter back by 5. M → H, J → E, Q → L, Q → L, T → O. We get "HELLO."


## 8.2 Why the Caesar Cipher Is Laughably Breakable


The Caesar cipher has a fatal flaw: there are only 25 possible keys (shifts of 1 through 25; a shift of 0 or 26 doesn't change anything). An attacker could simply try all 25 shifts and see which one produces readable text. This is called a **brute-force attack** — try every possible key until one works.


Twenty-five attempts. A human could do it in a few minutes. A computer could do it in microseconds.


But even without brute force, there's a more elegant way to break the Caesar cipher — and it reveals a fundamental weakness shared by many encryption schemes.


## 8.3 Frequency Analysis — The Code-Breaker's Secret Weapon


In English, some letters appear far more often than others:


| Letter | Frequency |
|---|---|
| E | 12.7% |
| T | 9.1% |
| A | 8.2% |
| O | 7.5% |
| I | 7.0% |
| N | 6.7% |
| S | 6.3% |
| ... | ... |
| Z | 0.07% |
| Q | 0.10% |


Now, the Caesar cipher shifts every letter by the same amount. So if 'E' is the most common letter in English, and the most common letter in the encrypted message is 'H', then the shift is probably 3 (E → H). That's it — one observation and the code is broken.


This technique is called **frequency analysis**: count how often each letter appears in the encrypted text, compare to the known frequencies of the original language, and deduce the key.


Frequency analysis doesn't just break Caesar ciphers — it breaks *any* cipher where each letter is always replaced by the same letter (called a substitution cipher). Even if you don't use a simple shift but scramble the alphabet randomly (A→Q, B→M, C→X, ...), the frequency pattern survives: the most common encrypted letter is probably 'E', the second most common is probably 'T', and so on.


### Common Misconception


**"A more complex substitution makes the cipher secure."** Using a randomly scrambled alphabet (rather than a simple shift) increases the number of possible keys from 25 to about $4 \times 10^{26}$
## 8.4 What Makes Encryption Good?


The lesson from frequency analysis is profound: **good encryption must destroy all patterns in the original message.**


An encrypted message should look like random noise — every letter (or number or bit) should appear with roughly equal frequency, with no detectable relationship between the encrypted text and the original. If *any* statistical pattern survives, a clever attacker can exploit it.


This connects to what we learned in Chapter 7: compression works by finding patterns, and good encryption *removes* all patterns. Recall Chapter 7's comparison table: compression exploits patterns while encryption destroys them—they work in opposite directions. That's why we said in Chapter 7 that you must compress before encrypting — after encryption, there should be no patterns left for compression to exploit.


It also connects to Chapter 5: an encrypted message should have maximum entropy — maximum unpredictability — for anyone who doesn't have the key. For someone *with* the key, the message is perfectly predictable (they can decrypt it). The key is what separates randomness from meaning.


### The Information-Theory Perspective


Remember from Chapter 5 that Claude Shannon defined information as **the reduction of uncertainty**. This concept is absolutely central to understanding encryption:


- For someone **without the key**, the encrypted message should carry **zero information** about the original. Every ciphertext letter should be equally likely. Their uncertainty about what the plaintext is should remain at maximum (maximum entropy).
- For someone **with the key**, the message is completely determined—they have perfect information. The key is what transforms randomness into meaning.


The Caesar cipher fails this test spectacularly. Even without the key, the ciphertext reveals information: the most common letter in the ciphertext leaks information about the most common letter in the plaintext (likely E). Frequency analysis exploits this leaked information step by step until the attacker has gathered enough bits to recover the original message.


**Good encryption must ensure that no patterns survive.** If even one statistical pattern remains—like "letter frequencies are preserved" or "some letters are always encrypted the same way"—the attacker can extract information bit by bit, just as frequency analysis does. That's why true security requires that encrypted text looks like maximum-entropy noise: completely unpredictable to anyone without the key.


## 8.5 A Slightly Better Cipher — The Vigenère


What if, instead of shifting every letter by the same amount, you varied the shift?


The Vigenère cipher uses a keyword. Suppose the keyword is "KEY." You shift the first letter by K (10), the second by E (4), the third by Y (24), then repeat:


Message:  H  E  L  L  O  W  O  R  L  D
Keyword:  K  E  Y  K  E  Y  K  E  Y  K
Shift:   10  4 24 10  4 24 10  4 24 10
Result:   R  I  J  V  S  U  Y  V  J  N


Now the same letter 'L' encrypts to different letters (J and V) depending on its position. Simple frequency analysis no longer works directly, because the frequency patterns are scrambled differently at each position.


The Vigenère cipher was considered unbreakable for centuries — it was called "le chiffre indéchiffrable" (the unbreakable cipher). But in the 1800s, cryptanalysts discovered that if you could figure out the keyword length, you could split the message into groups (every 3rd letter in our example) and apply frequency analysis to each group separately. The keyword length itself could be found by looking for repeated patterns in the encrypted text.


Every "unbreakable" cipher that preserves any structure in the relationship between the original and encrypted text has eventually been broken. This suggests a question: is there a cipher that's *truly* unbreakable? We'll discover the answer in Chapter 9.


## 8.6 Exercises


### Concept Check


**Q1.** Encrypt the message "COMPUTERS" using a Caesar cipher with shift 7.


**Answer:** C→J, O→V, M→T, P→W, U→B, T→A, E→L, R→Y, S→Z. Encrypted: "JVTWBALYZ"


Check by decrypting: J→C, V→O, T→M, W→P, B→U, A→T, L→E, Y→R, Z→S = "COMPUTERS" ✓


**Q2.** The following message was encrypted with a Caesar cipher: "WKH FRPSXWHU LV IDVW." Decrypt it.


Hint
Try common shifts (1-5). Which one produces readable English?


**Answer:** Try shift of 3 (backward): W→T, K→H, H→E, F→C, R→O, P→M, S→P, X→U, W→T, H→E, U→R, L→I, V→S, I→F, D→A, V→S, W→T. Result: "THE COMPUTER IS FAST." The shift was 3 — the classic Caesar shift.


**Q3.** In an encrypted message, the letter 'X' appears most frequently (14% of all letters). If this is a Caesar cipher of English text, what is the most likely shift?


**Answer:** In English, 'E' is the most frequent letter. If 'E' was shifted to 'X', the shift is the distance from E to X: E(5) to X(24) = 19 positions. So the shift is most likely 19. To verify, you'd decrypt the entire message using shift 19 and check if it reads as English.


**Q4.** Why does the Caesar cipher fail even without frequency analysis, given enough computing power?


**Answer:** Because there are only 25 possible keys (shifts 1–25). A computer can try all 25 in microseconds. For each key, it decrypts the entire message and checks if the result is readable text. This brute-force approach guarantees finding the key almost instantly. Any cipher with a small number of possible keys is vulnerable to brute force — you need enough keys that trying all of them is infeasible.


### Application Problems


**Q1.** You intercept a Caesar-encrypted message. Here are the letter frequencies you count:


| Letter | Count | Letter | Count |
|---|---|---|---|
| D | 15 | K | 8 |
| W | 12 | H | 7 |
| L | 11 | Others | &#x3C; 5 each |


What is the most likely shift? Decrypt the first few characters if the message starts with "DWW..."


Hint
The most common letter in the ciphertext (D, with 15 occurrences) likely corresponds to the most common letter in English (E).


**Answer:**


This is a real frequency analysis attack in action. Let's work through it systematically.


**Step 1: Establish Initial Hypothesis from Frequencies**


- Count the ciphertext letters: D (15), W (12), L (11), K (8), H (7)
- In typical English text, E is most common (12.7%), followed by T (9.1%), A (8.2%)
- Initial hypothesis: The most common ciphertext letter D probably comes from plaintext E
- If E encrypted to D: we need E + shift ≡ D (mod 26)

Position of E = 4, Position of D = 3
- So: 4 + shift ≡ 3 (mod 26) → shift ≡ -1 ≡ 25 (mod 26)


To decrypt with this hypothesis, we reverse the shift: subtract 25 (equivalent to add 1)

**Step 2: Test the Hypothesis**


- Decrypt "DWW" with shift +1 (or -25):

D → E, W → X, W → X → "EXX..."


This doesn't read as English. The hypothesis D→E is **wrong** ✗

**Step 3: Revise and Test Alternative Hypothesis**


- Looking at the other frequent ciphertext letters:

What if D → A (not E)?
- Position D = 3, Position A = 0
- If plaintext A encrypted to D: 0 + shift ≡ 3 → shift = 3


Decrypt "DWW" with shift 3 backward (subtract 3):
- D(3) - 3 = A(0), W(22) - 3 = T(19), W(22) - 3 = T(19) → "ATT..."


This could be "ATTACK"! ✓

**Step 4: Verify the Hypothesis**


- If shift = 3, check if other frequency patterns match:

W (second most common, count 12) should come from T → T is indeed the second most common English letter ✓
- L (count 11) should come from I → I is common in English ✓
- K (count 8) should come from H → H is common in English ✓
- H (count 7) should come from E → E is the most common, so 7 is reasonable ✓


All patterns align! The shift is **3**.

**Key Insight**
Notice that we didn't guess randomly — we systematically:


1. Made a hypothesis based on frequency theory (most common → most common)
2. Tested it by decrypting and checking if the result reads as English
3. When it failed, we tried the next most likely hypothesis
4. Verified our answer by checking if OTHER letter frequencies also matched


This is the **power** of frequency analysis: even without trying all 25 shifts, we can narrow it down in just 2-3 attempts by using the mathematical structure of letter frequencies.


**Q2.** You want to send the message "MEET ME AT NOON" using a Vigenère cipher with the keyword "SUN." Encrypt the message. Then explain why simple frequency analysis won't work on your encrypted text.


**Answer:**
Message:  M  E  E  T  M  E  A  T  N  O  O  N
Keyword:  S  U  N  S  U  N  S  U  N  S  U  N
Shift:   18 20 13 18 20 13 18 20 13 18 20 13
Result:   E  Y  R  L  G  R  S  N  A  G  I  A


Encrypted: "EYRL GRSN AGIA"


Why frequency analysis fails: The letter 'E' in the original appears three times, but it encrypts to three different letters (Y, G, I) because the keyword shift is different at each position. Similarly, 'T' encrypts to both L and N. The one-to-one relationship between original and encrypted letters is broken, so counting letter frequencies in the ciphertext reveals nothing directly about the original letter frequencies.


However, if an attacker discovers the keyword length is 3, they can group every 3rd character and analyze each group separately — the first group uses shift 18 (S), the second uses shift 20 (U), the third uses shift 13 (N). Within each group, frequency analysis works again.


**Q3.** Connect this chapter to Chapter 5's concept of information. From an attacker's perspective, how many bits of information does the key for a Caesar cipher contain? How does this compare to the information in a randomly scrambled alphabet?


**Answer:** Caesar cipher key: there are 25 possible shifts, so the key contains $\log_2 25 \approx 4.6$
Randomly scrambled alphabet: there are $26! \approx 4 \times 10^{26}$
But as we discussed, the scrambled alphabet is still breakable via frequency analysis. The 88-bit key gives a *false sense of security* because frequency analysis doesn't require trying all keys. It extracts information about the key from patterns in the ciphertext — each letter frequency observation provides some bits of information about the substitution table. After enough text, the attacker has gathered all 88 bits without ever trying a single key. This is why key size alone doesn't determine security — what matters is whether the encryption hides all patterns.


### Think Deeper


**Q1.** If a Caesar cipher is applied to a message in a language you don't know (say, Finnish), could you still break it? What would you need?


**Discussion:** You'd need the letter frequency distribution for Finnish (or whatever the language is). Every language has its own frequency profile — Finnish has different common letters than English. If you have the frequency table, the same analysis works: match the most common ciphertext letter to the most common Finnish letter. Without the frequency table, you'd still try all 25 shifts — brute force works regardless of language, since you just need a Finnish speaker (or dictionary) to check which shift produces readable text. The deeper point: frequency analysis exploits a *universal* property of natural languages — non-uniform letter frequencies — not anything specific to English.


**Q2.** Modern messaging apps say they use "end-to-end encryption." Based on what you've learned about why the Caesar cipher fails, what properties would truly secure encryption need to have?


**Discussion:** Based on our analysis, secure encryption needs at minimum:


1. **Enough possible keys** that brute force is infeasible (not 25 — more like $2^{128}$
**No preserved patterns** — the encrypted text must look like random noise with flat frequency distribution
2. **No relationship between key length and message length** that an attacker could exploit
3. **Different inputs should produce completely different outputs** — changing one letter of the original should change the entire encrypted message unpredictably


Whether all these properties can be achieved simultaneously — and at what cost — is what we'll explore in the next two chapters.


> **Unplugged Challenge**: ⏱ 30–35 minutes | 📊 Difficulty: Hard | 👥 Pairs or small group
> Here is a message encrypted with a Caesar cipher. Break it using frequency analysis:


> "GUVF VF N FRPERG ZRFFNTR. VS LBH PNA ERNQ GUVF, LBH WHFG OEBXR N PVCURE GUNG WHYVHF PNRFNE HFRQ GJRA GUBHFNAQ LRNEF NTB."


> Steps: (1) Count the frequency of each letter in the ciphertext. (2) Identify the most common letter. (3) Assume it corresponds to 'E' and calculate the shift. (4) Decrypt the entire message. (5) Does the result read as English? If so, you've broken the cipher!


## 8.7 The Symmetry of Compression and Encryption


In Chapter 7, we learned that compression works by *finding patterns* — redundancy, repetition, frequency skew — and removing them. In this chapter, we've learned that encryption works by *destroying patterns* — making the output look like random noise.


This is not a coincidence. They are inverse operations:


- **Compression** exploits the fact that English has non-uniform letter frequencies (E appears 12.7%, Q appears 0.1%). This redundancy can be removed, reducing file size.
- **Good encryption** destroys this redundancy, replacing it with uniform randomness. Once encrypted, the output is incompressible — there are no patterns left for a compressor to find.


This is why Chapter 7 warned: **always compress before you encrypt**. Compression removes redundancy, shrinking the message. Encryption then destroys what patterns remain. If you encrypt first, the output looks random and incompressible. If you then try to compress, nothing happens — the patterns are already gone. The order matters: compression → encryption, never the reverse.


The deeper insight: frequency analysis is just one way to read patterns. Every statistical property that survives encryption is a potential foothold for an attacker. This is exactly why Shannon's definition of information (Chapter 5) — the reduction of uncertainty — is central to security. Good encryption must ensure that encrypted text carries zero information about the plaintext for anyone without the key. Frequency distributions are just the beginning; true security requires that the attacker gains zero bits of information from analyzing the ciphertext.


## Chapter Summary


The Caesar cipher — shifting every letter by the same amount — is the simplest encryption scheme, and it's trivially breakable: only 25 possible keys, and frequency analysis reveals the shift from the letter distribution alone. Even more complex substitution ciphers that scramble the alphabet randomly fall to frequency analysis, because they preserve the *frequency pattern* of the original language.


The fundamental lesson: good encryption must destroy all statistical patterns in the original text. Any pattern that survives encryption is a foothold for an attacker. This connects to Chapter 5's information theory (encrypted text should have maximum entropy for anyone without the key) and Chapter 7's compression (encrypted text should be incompressible because it has no patterns).


In the next chapter, we'll meet a cipher that is mathematically proven to be unbreakable — not just hard to break, but literally impossible. But it comes with a devastating practical limitation that makes it nearly unusable. Understanding both its perfection and its limitation will set up the brilliant solution that arrives in Chapter 10.


**Key Thought:** Good encryption must destroy all patterns—any statistical foothold left intact is an invitation for attack.

© Socratopia — socratopia.app← PreviousCompression — Making Things SmallerNext →The One-Time Pad — Perfection and Its Price•*Caesar, Vigenère — any cipher that leaves a statistical fingerprint will eventually fall. Next chapter we meet a cipher mathematically proven unbreakable — but its price tag is so steep almost nobody uses it.

Download FreeSocratopia · No reading required · No language barrier