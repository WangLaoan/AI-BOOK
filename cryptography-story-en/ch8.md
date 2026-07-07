# Chapter 8: Shannon and the Birth of Modern Cryptography


In October 1945, with the war in the Pacific just ended and the Bletchley Park machines being broken up for scrap, a 29-year-old electrical engineer at Bell Telephone Laboratories sat down to write a classified paper on a problem that had been on his mind for several years. His name was **Claude Elwood Shannon**. The classified version, *A Mathematical Theory of Cryptography*, circulated within the U.S. military and intelligence community in 1945. A declassified and substantially revised version, *Communication Theory of Secrecy Systems*, was published in the *Bell System Technical Journal* in October 1949.


The 1949 paper is, by general consensus, the founding document of modern cryptography. Before Shannon, cryptography was a craft — a collection of techniques developed empirically, tested by adversarial cryptanalysis, refined through trial and error, with no overall theoretical framework. After Shannon, cryptography was a *mathematical discipline*, with formal definitions of security, theorems about what was achievable, and a precise vocabulary for reasoning about ciphers. Shannon did for cryptography roughly what Newton did for mechanics: he wrote down the framework that turned an empirical practice into a science.


This chapter is about that paper and what it changed. We will see Shannon's framework — *plaintext*, *ciphertext*, *key*, *encryption function*, *decryption function*, all rigorously defined in terms of probability distributions; **perfect secrecy**, formally defined and shown to require keys as long as plaintexts; **computational secrecy**, the practical compromise that everyone uses; **confusion** and **diffusion**, the design principles that guide every modern cipher. We will also see the broader intellectual context — Shannon's parallel founding work in *information theory* (the 1948 paper *A Mathematical Theory of Communication*, which created the discipline that eventually gave us digital communications, data compression, and error-correcting codes) and how cryptography fits within that larger framework.


## 8.1 Who Was Shannon?


Claude Shannon was born in 1916 in Petoskey, Michigan, the son of a probate judge. He showed early aptitude for both engineering and mathematics — his master's thesis at MIT in 1937, *A Symbolic Analysis of Relay and Switching Circuits*, applied Boolean algebra to electrical relay circuits and is sometimes cited as the most consequential master's thesis ever written. The thesis showed that any logical proposition could be implemented as an electrical circuit using relays, and any relay circuit could be analyzed as a logical proposition. This is the intellectual foundation of digital electronics. Every computer chip ever built rests on the framework Shannon laid out at age 21.


Shannon spent most of his career at Bell Labs, with a later professorship at MIT. His 1948 paper *A Mathematical Theory of Communication* founded **information theory** — the mathematical study of how information is encoded, transmitted, compressed, and protected against noise. Information theory is one of the half-dozen fundamental contributions of 20th-century science; its consequences include modern digital telecommunications, data compression (everything from JPEG to MP3 to ZIP), error-correcting codes (used in every digital storage and transmission system), and the entire mathematical apparatus that supports modern signal processing.


Shannon's cryptographic work was a parallel application of the same intellectual framework. The 1949 paper applies information-theoretic reasoning to the question of how a cipher conceals information from a cryptanalyst. The deep insight is that *cryptography is about information*, in a precise quantitative sense: the cipher's job is to ensure that the ciphertext, by itself, contains no useful information about the plaintext, while the ciphertext-plus-key contains exactly the plaintext. Once you have that quantitative framework, you can ask precise questions about how much key material is needed for various levels of secrecy, what the trade-offs are, and what is fundamentally impossible.


## 8.2 The Cipher as a Mathematical Object


Shannon's first contribution was a precise mathematical definition of what a cipher *is*. Before Shannon, "cipher" was an informal term covering everything from the Caesar cipher to elaborate codebooks; analyses of ciphers were ad-hoc. Shannon defined a cipher as a mathematical object with several components.


### Definition: Cipher (Shannon's framework)


A **cipher** consists of:


In addition, the cipher operates over **probability distributions**:


These distributions induce a distribution over ciphertexts via the encryption function, and they are the basis of all of Shannon's analysis.


This framework looks abstract but it is enormously clarifying. Before Shannon, asking "is this cipher secure?" was a vague question; after Shannon, it becomes precise: "given the distributions $P_P$
The framework also makes precise what an *adversary* is: an adversary is a function (or, in modern terms, a computational procedure) that takes the ciphertext as input and produces a guess about the plaintext as output. The cipher's security is measured by how good the adversary's guess can be. Different security definitions correspond to different adversary models — passive observers (Eve), active modifiers (Mallory), adversaries with computational bounds, adversaries with unlimited resources, adversaries with side-channel access. Shannon's framework supports all of these as variations on the basic structure.


This is one of the reasons cryptography became a real discipline after Shannon: there was a precise, agreed-upon language for talking about ciphers, security, and adversaries. Before Shannon, every cryptographer had her own informal vocabulary; after Shannon, the discipline could converge on standard definitions and standard theorems.


## 8.3 Perfect Secrecy


Shannon's most famous cryptographic theorem, which we previewed in Chapter 5, concerns *perfect secrecy*.


### Definition: Perfect Secrecy (Shannon)


A cipher provides **perfect secrecy** if, for every plaintext $p \in \mathcal{P}$
$\Pr[P = p \mid C = c] = \Pr[P = p].$← PreviousEnigma and Bletchley ParkNext →The DES Era and the NSA•*Shannon built the foundation but left public-key cryptography entirely off the map — want to run that entropy code on some real text and see how much information different languages actually carry?

Download FreeSocratopia · No reading required · No language barrier