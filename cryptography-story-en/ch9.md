# Chapter 9: The DES Era and the NSA


In May 1973, the U.S. National Bureau of Standards (NBS, now NIST) issued an unusual public solicitation. It asked the world's cryptographers, in a Federal Register notice, to submit candidate encryption algorithms suitable for federal use. The problem the NBS was trying to solve was that government agencies and businesses outside the military were beginning to need encryption — for electronic banking, for civilian communications, for protecting commercial data — and there was no standard cipher available. Each agency was rolling its own; the results were uneven and incompatible.


The 1973 solicitation got few serious responses. A second solicitation in 1974 produced one credible candidate: an algorithm called **Lucifer**, developed by a team at IBM led by Horst **Feistel**. After an extensive review process — which included, controversially, **NSA modifications** to the algorithm and the key length — the algorithm was published as the **Data Encryption Standard (DES)** in 1977. It became the world's first openly standardized, mathematically analyzable, civilian-grade symmetric cipher.


For the next 25 years, DES was the cryptographic workhorse of the world's computers. It encrypted bank ATM PINs, protected commercial communications, secured database fields, and was implemented in millions of hardware devices. It survived essentially every cryptanalytic attack of its era. Its eventual fall, in 1998, came not from a structural break but from the brute-force assault of a custom-built machine: the Electronic Frontier Foundation's **DES Cracker**, which searched the entire DES key space in three days for a price tag of 250,000 USD. By then DES was already known to be obsolete; the brute-force demonstration was the public funeral.


This chapter is the story of DES — its design, its hidden NSA modifications, its 25-year reign, and its successor, the **Advanced Encryption Standard (AES)**, selected in 2001 by an open NIST competition that produced the cipher every modern computer uses today. It is also the chapter in which we meet several enduring patterns of modern cryptography: the **AES competition** as a model for collaborative cryptographic standardization; **differential cryptanalysis** as a powerful structural attack discovered (publicly) by Biham and Shamir in 1990 but known internally to the NSA fifteen years earlier; and the **NSA institutional history** that runs from Yardley's MI-8 (Chapter 4) through Bletchley Park's transatlantic cooperation (Chapter 7) to the modern signals-intelligence apparatus.


## 9.1 The Background: The Need for a Civilian Cipher


By the early 1970s, cryptography was undergoing a fundamental shift. For most of its history, cryptography had been a state activity — diplomats, military officers, intelligence services. The civilian sector had little need for encryption: business correspondence was conducted by telephone or postal mail, financial transactions were settled by clearing houses with their own internal security, and personal communications were not encrypted at all.


The shift was driven by the rise of *electronic data processing*. Banks were beginning to operate on networked computers; ATMs were appearing in the late 1960s and required encrypted PIN transmission; corporate databases were storing sensitive information that needed protection; the early ARPANET was demonstrating that computers could communicate across long distances over potentially insecure channels. Civilian encryption was no longer a niche concern; it was rapidly becoming a routine engineering requirement.


The cryptographic situation in 1972 was grim. Civilian organizations had a few options:


- **Use military-grade ciphers**: legally and operationally impossible. Military ciphers were classified, and the U.S. government had export controls on cryptographic technology.
- **Roll your own**: very common, often disastrous. Most homemade ciphers were trivially breakable; a few were strong but were closely held by individual companies.
- **Use commercial proprietary algorithms**: each large company (IBM, Burroughs, Honeywell) had its own algorithms; none were published; there was no community of analysts checking them.


The result was a balkanized cryptographic landscape with poor security across the civilian sector. The NBS's 1973 solicitation was a deliberate attempt to fix this by producing a single, openly published, government-blessed civilian cipher that everyone could use.


## 9.2 IBM's Lucifer and the NSA's Modifications


IBM's Lucifer algorithm, developed in 1971 by Feistel and his team at IBM's Yorktown Heights research center, was a 128-bit block cipher with a 128-bit key. It was one of the first ciphers to use the **Feistel network** structure that Feistel had pioneered: the cipher operates by splitting the block into two halves, applying a non-linear function to one half (using a round subkey), XORing the result into the other half, then swapping the halves. The structure has the elegant property that decryption uses the same operations as encryption, just with the round subkeys in reverse order.


When IBM submitted Lucifer to the NBS for evaluation, the NBS forwarded the algorithm to the **National Security Agency (NSA)** for security review. The NSA proposed modifications. The published Data Encryption Standard, released in 1977, differed from the original Lucifer in several important ways:


- **Key length reduced from 128 bits to 56 bits.** Lucifer's 128-bit key was reduced (the published DES standard uses a 56-bit key with 8 parity bits, totaling 64 bits transmitted but only 56 bits of effective key). This was the most controversial modification.
- **S-boxes redesigned.** The substitution boxes in DES are different from those in Lucifer. The NSA designed the published S-boxes; the design criteria were not published at the time.
- **Number of rounds set to 16.** The Lucifer specification had a different round count; the standardized DES used 16.


The reduced key length immediately drew suspicion. With a 56-bit key, the brute-force search space is $2^{56}$
Was the theory correct? In retrospect, almost certainly yes. NSA's role in the DES design was officially disclosed (in part) in the 1990s; the agency's interest in keeping civilian cryptography readable to itself was confirmed by various leaks and admissions over the years. The 56-bit key was a deliberate compromise: strong enough for routine civilian use, weak enough for state-level cryptanalysis.


The S-box modifications were even more controversial in their day. The original Lucifer S-boxes were considered weak by some analysts; the NSA's replacement S-boxes had subtle structural properties that the academic community could not understand at the time. Various conspiracy theories circulated: that the NSA had inserted a *backdoor* (a property that allowed efficient decryption knowing only an additional secret key), that the NSA had weakened the S-boxes to make cryptanalysis easier, that the modifications were actively malicious. The truth, revealed slowly over the following two decades, was the opposite: the NSA had *strengthened* the S-boxes against an attack the academic community had not yet discovered. We will get to this story in §9.5.


## 9.3 The Structure of DES


To understand how DES was both eventually broken and how its design has shaped modern cryptography, we need to look at the algorithm in some detail.


DES operates on **64-bit blocks** of plaintext, producing **64-bit blocks** of ciphertext, using a **56-bit key** (transmitted as 64 bits with 8 parity bits). The encryption proceeds in three stages.


**Initial permutation (IP)**: the 64 bits of the plaintext are permuted according to a fixed table. This permutation has no cryptographic significance; it is an artifact of the original hardware design that made the algorithm efficient on certain 1970s chips. Modern implementations would omit it.


**16 Feistel rounds**: the heart of the cipher. Each round operates on the 64-bit state, split into a 32-bit left half $L$
$L' = R, \qquad R' = L \oplus F(R, K_i),$← PreviousShannon and the Birth of Modern CryptographyNext →Diffie-Hellman: The Public-Key Revolution•*The AES competition's open process became the template for every major cryptographic standard since — want to step through the conceptual AES round code and see confusion and diffusion actually at work?

Download FreeSocratopia · No reading required · No language barrier