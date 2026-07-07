# Chapter 5: Telegraph and the One-Time Pad


In 1917, in a small office in Berlin, a young AT&#x26;T engineer named **Gilbert Sandford Vernam** was working on a problem that did not, on its face, have anything to do with cryptography. He was trying to make the **teletype machine** — the new electromechanical device that was beginning to replace the manual telegraph operator — work more reliably over noisy lines. The teletype encoded each letter as a five-bit binary code (the *Baudot code*, named for the French inventor Émile Baudot), punched into a paper tape. Vernam wondered whether two paper tapes — one carrying the message, one carrying a "key" of random bits — could be combined electrically, on the fly, to produce an encrypted output, and combined again at the other end to recover the original. The answer turned out to be yes. The cipher he invented in the process was the **one-time pad**, and it is the only cipher in this book that is mathematically *unconditionally* secure: not "no one has broken it yet," but **no one ever can break it**, regardless of computational resources, regardless of mathematical genius, regardless of how long they try.


Three decades later, in 1949, in a paper called *Communication Theory of Secrecy Systems*, Claude **Shannon** at Bell Labs would prove this rigorously, in the language of information theory that he had largely invented for the purpose. Shannon's proof established that the one-time pad achieves what he named **perfect secrecy**: the ciphertext, by itself, contains *zero* information about the plaintext beyond its length. The cipher is provably immune to every attack, present and future, including by quantum computers (Chapter 16) and by alien civilizations.


And yet — this is the strange story of this chapter — the one-time pad is almost never used in practice. The mathematically perfect cipher exists, has existed for over a century, has been understood since 1949 to be the gold standard of cryptographic security, and is the cipher of choice for almost no one. Diplomats use it occasionally; spies use it sometimes; the most paranoid intelligence services use it for their most sensitive communications; the rest of the world, almost entirely, does not. Why?


The answer is operational, and it teaches one of the deepest lessons in applied cryptography. The one-time pad is *mathematically* perfect and *operationally* impossible. Its three requirements — that the key be truly random, that the key be at least as long as every message ever sent, and that the key be used exactly once — turn out to be so onerous in practice that the cipher collapses into a key-distribution and key-management problem that is harder than the cryptographic problem it was meant to solve. Most of the modern history of cryptography (and most of this book from here on) can be read as a series of attempts to find ciphers that are *almost* as secure as the one-time pad while being *vastly* more practical.


This chapter is about the cipher itself, the proof that it is unbreakable, and the operational constraints that have kept it on the shelf for a hundred years.


## 5.1 The Telegraph and the Crisis of Speed


To understand why the one-time pad arrived in 1917 specifically, we have to understand what the telegraph had done to cryptographic practice in the preceding seventy years.


Before the telegraph, communication had been *slow*. A diplomatic dispatch from Vienna to St Petersburg took weeks; a military order from London to a colonial commander in India took months. Cryptographers and their adversaries worked at this leisurely tempo. The Vienna chamber's three-hour window for opening, copying, decrypting, and resealing a postal letter (Chapter 4) was the *fast* end of the process. Cipher changes were feasible because the cipher itself only needed to operate on a few hundred letters per day per agency.


The telegraph — Morse's electric telegraph, deployed across Europe and the Americas in the 1840s and 1850s, and across oceans by the 1860s — collapsed the timeline. A message from London to Bombay that had taken three months by ship now took an hour. The cost of sending a message had also collapsed (by orders of magnitude over the next several decades), so the *volume* of telegraphic traffic exploded. By 1900 the major telegraph companies were carrying tens of millions of messages per year.


For cryptographers this created two new problems and one new opportunity.


The first problem was **traffic volume**. A diplomatic service that had previously sent a few hundred encrypted dispatches a year might now be sending several thousand a month. The codebooks had to be redesigned to handle the volume; the cryptanalysts on the other side had to handle correspondingly more work. Industrial-scale cryptographic infrastructure became necessary.


The second problem was **interception ease**. The telegraph wires ran through public space; tapping into them required only a wire splice and a Morse receiver. Wireless telegraphy (Marconi from 1895, mature by 1910) made interception trivial — anyone with a receiver in range could pick up the transmission with no physical access at all. Diplomatic and military telegrams were *open by default*; encryption was no longer a precaution against the determined adversary but a baseline operational requirement.


The new opportunity was **mechanization**. The telegraph and especially the teletype operated by mechanical and electrical processes; the encryption could, in principle, be built into the same machinery. Instead of a human cipher clerk laboriously substituting letters from a codebook, an electromechanical device could combine the message and the key at the speed of telegraphy itself. Vernam's invention in 1917 was the first practical realization of this idea — a cipher that operated in real time on the teletype's binary stream, using a paper-tape key.


The military and diplomatic context was World War I. Both sides were producing enormous volumes of encrypted radio traffic, and both sides were operating large cryptanalytic agencies (Room 40 in Britain, the *Chiffrierabteilung* in Germany — see Chapter 6 for the British operation in detail). Vernam's cipher was developed under wartime urgency, with the explicit hope of producing a system that would resist the enemy's cryptanalysts indefinitely. It worked. The U.S. Army's wartime field tests of the Vernam cipher concluded that the system was, when properly used, unbreakable. The technical details were classified.


## 5.2 The One-Time Pad in Detail


The cipher itself is staggeringly simple. The plaintext is a string of bits; the key is an equally long string of *random* bits, shared in advance between sender and receiver; encryption combines them by exclusive-or (XOR), bit by bit. Decryption combines the ciphertext with the same key by XOR, bit by bit, recovering the plaintext.


XOR — written $\oplus$
$0 \oplus 0 = 0 \quad 0 \oplus 1 = 1 \quad 1 \oplus 0 = 1 \quad 1 \oplus 1 = 0.$← PreviousThe Black ChambersNext →World War I and the Zimmermann Telegram•*Soviet agents had the mathematically perfect cipher — then reused keys because wartime production fell behind, and VENONA cracked their entire network through that one operational slip. Want to think through what 'perfect cipher, imperfect humans' really means?

Download FreeSocratopia · No reading required · No language barrier