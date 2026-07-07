# Chapter 7: Compression — Making Things Smaller


In the last chapter, we calculated that a single 12-megapixel photo takes 36 megabytes of raw data — 288 million bits. Your phone can hold thousands of photos. If each one were stored at full size, you'd run out of space fast.


But you don't run out of space (at least not that fast), because your phone doesn't store the raw data. It stores a *compressed* version — the same image, represented in far fewer bits. A 36 MB raw photo might become a 3 MB JPEG file. Same picture. One-twelfth the space.


How is that possible? If the photo needs 288 million bits of information, how can you represent it in 24 million? The answer lies in a simple observation: real photos are full of *patterns*, and patterns are shortcuts.


## 7.1 The Power of Patterns


Consider this sequence of letters:


AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA


That's 40 A's. In raw form, it takes 40 bytes (one per character). But you could also describe it as: "40 × A" — just 4 characters. Same information, one-tenth the size.


Now consider this sequence:


QWJFMXZPRLTBDKGHNCVSYAOIEU


That's 26 characters. Can you compress it? Not really — there's no pattern, no repetition, no shortcut. You'd have to store every character individually.


This is the fundamental principle of compression: **compression finds and exploits patterns.** The more patterns in your data, the more you can compress it. The less pattern, the less compression is possible.


### Definition: Compression


Compression is the process of encoding information using fewer bits than the original representation by exploiting patterns, redundancy, and structure in the data.


In plain language, this means: if data has shortcuts — repeated sections, predictable patterns, information that can be inferred from context — compression uses those shortcuts to represent the same content in less space.


## 7.2 Run-Length Encoding — The Simplest Compression


The simplest compression technique is **run-length encoding**: replace consecutive repetitions with a count and a value.


Original: AAABBBBBCCDDDDDDDD
Run-length encoded: 3A5B2C8D


Original: 18 characters. Compressed: 8 characters. Savings: 56%.


But run-length encoding only works when there are long runs of repeated values. If every character is different:


Original: ABCDEFGHIJ
Run-length encoded: 1A1B1C1D1E1F1G1H1I1J


That's *worse* — 20 characters instead of 10! Compression can actually make data larger if the data doesn't match the compression method's assumptions.


This reveals an important truth: **no compression method works well on all data.** Every method exploits specific kinds of patterns. If your data doesn't have those patterns, the compression fails — or even backfires.


### Compression vs. Encryption: A Critical Distinction


You've learned about encryption in Chapters 8–10. Now you're learning about compression. These two concepts are fundamentally different — don't confuse them:


| Aspect | **Compression** | **Encryption** |
|---|---|---|
| **Goal** | Reduce file size | Hide meaning from unauthorized readers |
| **Output looks like** | Structured (JPEG, ZIP) or still somewhat readable | Completely random noise |
| **Can I recover the original?** | Yes — bit-for-bit identical | Yes — only with the correct key |
| **Key concept** | **Exploits patterns** and redundancy | **Destroys all patterns** and creates randomness |
| **Example** | "AAAA..." → "4×A" | "HELLO" → "URYYB" (Caesar cipher) |
| **Entropy** | Compressed file has *lower* entropy (less random) | Encrypted file has *maximum* entropy (looks random) |


**Critical Connection:** Compression removes redundancy. Encryption destroys what's left. This is why the order matters: **compress first, then encrypt**.


If you encrypt first, the output looks random — no patterns remain. Then compression can't find anything to exploit, and you've wasted the opportunity to reduce file size. But if you compress first (removing redundancy), then encrypt (destroying remaining patterns), you get the smallest encrypted file possible.


This order matters in real systems: when you send a file over the internet encrypted, it's typically compressed first.


## 7.3 Beyond Repetition — Finding Subtler Patterns


Real data has patterns much subtler than simple repetition.


In English text, the letter 'E' appears about 13% of the time, while 'Z' appears less than 0.1% of the time. We could exploit this: give common letters short codes and rare letters long codes, saving space overall. (This is essentially what Huffman coding does — a common technique used in many compression formats.)


In a photograph of a blue sky, neighboring pixels are almost identical shades of blue. Instead of storing each pixel's full color independently, you could store the first pixel's color and then store only the *differences* from one pixel to the next. Since most differences are tiny (or zero), they take fewer bits to represent.


In a video, most of each frame looks identical to the previous frame — only the moving parts change. So video compression stores a full "key frame" occasionally and then stores only the changes between frames. A 2-hour movie might have millions of frames, but most of each frame is inherited from the frame before it.


All of these techniques share the same principle: **find what's predictable and store only what's surprising.** This connects directly to Shannon's information theory from Chapter 5 — the predictable parts carry low information, so they can be encoded cheaply; the surprising parts carry high information and must be stored fully.


### Common Misconception


**"Compressed files have less information."** In lossless compression, the compressed file has exactly the same information — just represented more efficiently. Think of it like this: "Doctor" and "Dr." carry the same information; "Dr." is just a shorter encoding. The information isn't lost; the representation is more compact. (Lossy compression *does* discard information — we'll discuss that in section 7.5.)


## 7.4 Lossless Compression — Not a Bit Lost


Lossless compression guarantees that you can reconstruct the original data perfectly — not a single bit of difference. Compress, decompress, and you get back exactly what you started with.


ZIP files, PNG images, and FLAC audio are all lossless. When you zip a folder of documents and then unzip it, every word, every space, every formatting mark is identical to the original.


How much can lossless compression save? It depends entirely on the data:


| Data Type | Typical Compression Ratio |
|---|---|
| English text | 2:1 to 3:1 (50–67% savings) |
| Source code | 3:1 to 4:1 (67–75% savings) |
| Database tables | 3:1 to 5:1 |
| Random data | 1:1 (no savings at all) |
| Already compressed data | 1:1 or worse |


That last row is important: you can't compress data that's already been well-compressed. The first compression removed the patterns; there's nothing left for a second compression to exploit.


## 7.5 Lossy Compression — Trading Perfection for Size


Sometimes, getting back the *exact* original isn't necessary. When you look at a photo, your eyes can't distinguish between two nearly identical shades of blue. When you listen to music, your ears can't hear certain very quiet sounds masked by louder ones.


Lossy compression exploits these human limitations by *throwing away* details you won't notice. The decompressed result isn't identical to the original — but it's close enough that you can't tell the difference.


**JPEG images**: JPEG divides an image into small blocks and discards fine details within each block that human eyes are unlikely to notice. Result: a 36 MB raw photo becomes 3–5 MB as a JPEG, with no visible difference to most viewers. But zoom in closely and you might see subtle "blocking artifacts" — tiny squares where the compression smoothed over details.


**MP3 audio**: MP3 uses a model of human hearing to identify sounds you can't perceive — a quiet sound masked by a loud one, frequencies at the edge of human hearing — and discards them. A 32 MB raw audio track becomes 3–4 MB as an MP3.


**Streaming video**: Services that stream video use aggressive lossy compression. A raw video at 1080p resolution would require about 3 gigabytes per minute. With compression, it's roughly 30 megabytes per minute — 100 times smaller. This is why video sometimes looks "blocky" on a slow internet connection — the compression is being pushed harder to fit the available bandwidth.


The key trade-off: the more you compress, the more quality you lose. A JPEG saved at very high compression might be only 100 KB, but it'll look fuzzy and blocky. Saved at mild compression, it might be 2 MB but look nearly perfect. This trade-off — size versus quality — is a fundamental engineering decision, not a mathematical one.


## 7.6 The Limits of Compression — Shannon's Floor


Here's a profound question: is there a limit to how much you can compress data? Or could a clever enough algorithm compress anything down to nothing?


Shannon answered this in his 1948 paper. The answer: **yes, there is a hard limit, and mathematics can calculate it.**


The limit is called **entropy** — the average information content per symbol. Shannon proved that no lossless compression scheme can compress data below its entropy. This is called the **source coding theorem**.


What does this mean in practice? If a message has an entropy of 2 bits per character, then no matter how clever your compression algorithm is, you cannot represent the message using fewer than 2 bits per character on average. You can come close to this limit — and modern compression algorithms do — but you cannot beat it.


And random data has maximum entropy: each bit is equally likely to be 0 or 1, independent of all other bits. Maximum entropy = 1 bit per bit. You can't compress it at all! This is why the table in section 7.4 shows that random data has a compression ratio of 1:1.


### Definition: Entropy (Information-Theoretic)


Entropy is the average amount of information (in bits) per symbol in a message. It represents the theoretical minimum number of bits per symbol needed to encode the message without losing information.


In plain language, this means: entropy measures how much genuine "surprise" is in your data. High entropy (high surprise, low predictability) means the data can't be compressed much. Low entropy (low surprise, high predictability) means there are patterns to exploit, and compression can save a lot of space.


## 7.7 Meanwhile, Your Photo...


Remember your photo from Chapter 1? In Chapter 6, we saw that it's stored as a grid of 12 million pixels, each with 24 bits of color data — 36 megabytes total.


Now it gets compressed. Your phone saves it as a JPEG file. The compression algorithm:


1. **Analyzes blocks of pixels** for color patterns and smooth gradients
2. **Identifies fine details** that human eyes can barely perceive
3. **Discards those imperceptible details** (this is the "lossy" part)
4. **Encodes the remaining data** using pattern-based lossless compression


Result: your 36 MB raw photo becomes a 3 MB JPEG file. Twelve times smaller. The image looks identical to your eyes, but about 90% of the raw data has been removed.


This compressed photo is what gets stored, transmitted over the internet, and viewed on screens. Most of the raw binary data from Chapter 6 was redundant — the blue sky didn't need 24 unique bits per pixel when all the sky pixels were nearly the same shade.


### The Critical Ordering: Compress Before Encrypting


In the next Part, the photo will be encrypted — scrambled so that only the intended recipient can view it. But first, note something fascinating: **compression and encryption are fundamentally in tension.**


**Why?** Because:


- **Compression** works by finding and exploiting patterns in data. The more predictable the data, the more it can be compressed.
- **Good encryption** *removes* all patterns — an encrypted file should look like maximum-entropy random noise to anyone without the key. Every bit should be equally likely to be 0 or 1.


This creates a critical ordering rule: **Always compress first, then encrypt. Never the reverse.**


**What happens if you encrypt first?**


- Your compressed file is now encrypted → it looks like random noise
- You try to compress the encrypted file → compression algorithm finds no patterns to exploit
- Result: the compressed file is almost the same size as the encrypted file (maybe even slightly larger due to compression overhead)


**What happens if you compress first, then encrypt?**


- Your raw photo (36 MB) is compressed to JPEG (3 MB) → you've already removed the redundant patterns
- You encrypt the 3 MB file → it becomes 3 MB of encrypted noise (no room to compress further)
- Result: small file size AND encryption security


This isn't just a practical engineering tip — it reveals a deep connection between three concepts you've learned:


- **Chapter 5 (Information)**: Compression reduces high-entropy data by finding low-entropy patterns. Encryption increases entropy to maximum.
- **Chapter 6 (Binary)**: Compressed data has lower entropy (more predictable). Encrypted data has maximum entropy (completely unpredictable).
- **This Chapter (Compression)**: Shannon's source coding theorem sets a floor on compression. Entropy is the limit.


The relationship between compression and encryption is a beautiful example of how ideas in computer science interlock with precision.


## 7.8 Exercises


### Concept Check


**Q1.** Apply run-length encoding to: RRRRRGGGBBBBBBB. What is the compression ratio?


**Answer:** Run-length encoded: 5R3G7B. Original: 15 characters. Compressed: 6 characters. Compression ratio: 15:6 = 2.5:1 (60% savings).


**Q2.** Apply run-length encoding to: RGBRGBRGBRGB. Is this effective?


**Answer:** Run-length encoded: 1R1G1B1R1G1B1R1G1B1R1G1B. Original: 12 characters. Compressed: 24 characters. This is terrible — the "compressed" version is twice as large! Run-length encoding fails here because there are no consecutive repetitions. This illustrates why different data needs different compression methods.


**Q3.** Which of the following can be losslessly compressed the most? Rank from most compressible to least:


- (a) A page of English text
- (b) A page of random characters
- (c) A page containing only the letter 'A' repeated 1,000 times
- (d) A page of source code


Hint
Think about how predictable each type of data is. More predictable = lower entropy = more compressible.


**Answer:** From most compressible to least:


1. **(c)** 1,000 A's — extremely low entropy, almost completely predictable. Can be compressed to something like "1000×A" — enormous savings.
2. **(d)** Source code — has high structure and many repeated keywords (if, then, return, etc.). Typically 3:1 to 4:1 compression.
3. **(a)** English text — predictable letter frequencies and word patterns. Typically 2:1 to 3:1 compression.
4. **(b)** Random characters — maximum entropy, zero predictability. Cannot be compressed at all (1:1 ratio).


**Q4.** Explain why you can't compress a ZIP file to make it significantly smaller by zipping it again.


**Answer:** The first ZIP compression already found and exploited the patterns in the data. The resulting ZIP file is designed to be as compact as possible — its remaining bytes have high entropy (they encode the compressed data plus a small overhead for the compression scheme itself). A second compression finds almost no new patterns to exploit, so the result is approximately the same size (or even slightly larger due to ZIP header overhead). You can't squeeze information below its entropy, and good compression already approaches the entropy floor on the first pass.


### Application Problems


**Q1.** A webcam captures video at 30 frames per second, each frame 640×480 pixels with 24-bit color. Calculate the raw data rate in megabytes per second. If compression achieves a 50:1 ratio, what's the compressed rate? Is this feasible for a typical internet connection of 10 megabits per second?


Hint
Calculate raw data per frame, then per second. Remember: 1 byte = 8 bits.


**Answer:**


- Pixels per frame: $640 \times 480 = 307{,}200$
Bits per frame: $307{,}200 \times 24 = 7{,}372{,}800$
Frames per second: 30


The compressed rate of 4.4 megabits/s fits within a 10 megabit/s internet connection. Without compression (220.8 megabits/s), it would need 22 times more bandwidth than available. This is why video compression makes video calling possible — the raw data rate is far beyond what any typical internet connection can handle.


**Q2.** You're designing a compression scheme for weather data. Each day's record contains: temperature (integer from -50 to 50), weather type (sunny, cloudy, rainy, snowy), and wind speed (0–100 mph). How many bits does a raw encoding of one day's data require? Can you design a more efficient encoding by exploiting patterns typical in weather data?


**Answer:** Raw encoding:


- Temperature: -50 to 50 → 101 possible values → $\lceil\log_2 101\rceil = 7$
Weather type: 4 possibilities → $\lceil\log_2 4\rceil = 2$
Wind speed: 0–100 → 101 possible values → $\lceil\log_2 101\rceil = 7$
Total raw: 16 bits per day


For a more efficient scheme exploiting weather patterns:


- Temperature changes day to day are usually small (typically ±5 degrees). Store the first day's temperature in 7 bits, then store daily *differences* in 4 bits (range -8 to +7 covers most daily changes). Savings: 3 bits per day after the first.
- Weather type on a given day is correlated with the previous day (sunny days tend to follow sunny days). You could use 1 bit for "same as yesterday" and 2 bits for "different, and it's type X." Average savings: about 1 bit per day if weather persists 60% of the time.
- Similar approach for wind speed changes.


This is the same principle as photo compression: store the first value fully, then store differences. Small differences need fewer bits. This connects to Chapter 5: predictable changes carry less information per symbol, so they can be encoded in fewer bits.


**Q3.** A friend claims: "JPEG compression proves that most of the data in a photo is useless." Is this an accurate characterization? What's a more precise way to state what JPEG does?


**Answer:** This is inaccurate. The data JPEG discards is not "useless" — it's *imperceptible to human eyes*. The difference matters: the discarded data is real, physical information about the image. A scientist analyzing the image under a microscope, or an algorithm performing precise color measurements, might need exactly those fine details that JPEG threw away.


A more precise statement: "JPEG compression proves that most of the data in a photo is *redundant relative to human visual perception*." The photo contains far more precision than your eyes can distinguish. JPEG exploits the specific limitations of human vision — our poor sensitivity to fine color variations, our inability to see subtle texture differences in smooth regions — to reduce file size. A different species with better color vision might find JPEG images noticeably degraded where we see no difference. Compression is always relative to a model of what matters.


### Think Deeper


**Q1.** If entropy sets a hard floor on compression, does that mean a sufficiently long random sequence can never be compressed? Could there be an undiscovered mathematical pattern in what we call "random" data?


**Discussion:** By definition, truly random data has no pattern. If a sequence has a pattern — any pattern at all, no matter how subtle — it's not truly random, and that pattern could be used for compression. Shannon's theorem is mathematical: if a source genuinely produces independent, equally-likely bits, the entropy is 1 bit per bit, and no compression is possible. But in practice, "random" is tricky. A pseudorandom sequence generated by a computer (see Chapter 22) looks random but is actually produced by a formula — and if you know the formula and the starting value (the "seed"), you could "compress" the sequence to just those two pieces of information. This is the distinction between randomness and apparent randomness, which we'll explore in Part VII.


**Q2.** We said compression should happen *before* encryption, not after. Why? What would happen if you encrypted first and then tried to compress?


**Discussion:** Good encryption transforms data into something that is indistinguishable from random noise — every bit appears equally likely to be 0 or 1, with no detectable patterns. This is a deliberate design goal of encryption (we'll see why in Part III). Since compression relies on finding patterns, and encrypted data has no discernible patterns, compression after encryption does essentially nothing — the compressed file is the same size as the encrypted file, possibly even slightly larger due to compression overhead. Compress first (exploit patterns while they're still visible), then encrypt (hide the patterns from everyone except the intended recipient). This ordering isn't just a practical tip — it reveals a deep connection between information, pattern, and security.


> **Unplugged Challenge**: ⏱ 25–30 minutes | 📊 Difficulty: Medium | 👥 Pairs
> Write a message of exactly 100 characters that you think would be very easy to compress (lots of patterns). Then write another 100-character message that would be very hard to compress (as random as possible). For the first message, design a compression scheme and calculate the compressed size. For the second message, try to compress it — you should find it nearly impossible to do better than 100 characters. What does this teach you about the relationship between predictability and compressibility?


> **Record Your Results:**


> | Message Type | Original Size | Patterns Found | Compression Method | Compressed Size | Compression Ratio | Success? |
|---|---|---|---|---|---|---|
| Easy to Compress | 100 chars | _________________ | _________________ | _____ chars | ______% | Y/N |
| Hard to Compress | 100 chars | _________________ | _________________ | _____ chars | ______% | Y/N |


> **Observations:**


> - What pattern did you repeat in the "easy" message? _________________________________
- Could you compress the "hard" message below 95 characters? Why or why not? _________
- How does the number and clarity of patterns affect compressibility? __________________


## Chapter Summary


Compression works by finding and exploiting patterns in data. Run-length encoding handles simple repetitions. More sophisticated methods exploit letter frequencies, pixel similarities, and frame-to-frame redundancy in video. Lossless compression preserves every bit; lossy compression sacrifices imperceptible details for dramatically smaller files.


Shannon's source coding theorem sets a hard mathematical limit: you cannot compress data below its entropy — the average information content per symbol. Random data has maximum entropy and can't be compressed at all. Patterned data has low entropy and can be compressed dramatically.


Our photo's journey continues: from raw binary in Chapter 6, it's now compressed to one-twelfth its size. But before it can travel across the internet to reach someone else, it needs protection. How do you send a message that only the intended recipient can read — even if everyone else can see the transmission? That's the subject of Part III: Encryption.


**Key Thought:** Compression finds and removes patterns; encryption must destroy all patterns to ensure security.

© Socratopia — socratopia.app← PreviousWhy Binary? — The Language of Zeros and OnesNext →The Caesar Cipher and Why Simple Codes Fail•*Compression hunts for patterns; good encryption has to destroy every last one — they're literally inverse operations. Next part we transform the photo again, so no one can sneak a look while it's traveling.

Download FreeSocratopia · No reading required · No language barrier