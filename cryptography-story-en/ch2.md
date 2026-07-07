# Chapter 2: Vigenère: The Indecipherable Cipher


For nearly three hundred years, European cryptographers called it *le chiffre indéchiffrable* — the indecipherable cipher. Diplomats trusted it. Generals trusted it. The Confederate States Army trusted it through the American Civil War. The Vigenère cipher had a kind of triumphant aura: it was elegant, it was easy to use with paper and pencil, and — when held up to frequency analysis, the al-Kindi technique that had broken every previous European cipher — it survived. The frequency profile of an English text encrypted with Vigenère does not look like English; it looks flat, evenly distributed across the alphabet. To a 17th-century cryptanalyst, the cipher seemed to have crossed some invisible line into the unbreakable.


It had not. In the summer of 1854, a 62-year-old polymath in London named Charles Babbage — better known today as the inventor of the mechanical computer he never finished building — sat down with a Vigenère ciphertext and quietly took the cipher apart. He never published. Nine years later, in a small Berlin pamphlet, an obscure Prussian infantry major named Friedrich Kasiski did the same work and *did* publish. Vigenère had been *le chiffre indéchiffrable* for three centuries; in less than a decade in the middle of the 19th century, it became another lesson in why "no one has broken it yet" is the most dangerous sentence in cryptography.


This chapter is about that lesson. We will see how Vigenère works; why it defeats al-Kindi's frequency analysis; what assumption it secretly relies on; and how Babbage and Kasiski found the seam.


## 2.1 Why Caesar Failed and What to Try Next


Recall from Chapter 1 that the Caesar cipher and, more generally, any monoalphabetic substitution cipher fail because they preserve the statistical fingerprint of the plaintext. Whatever the language is, certain letters are common and others are rare, and a one-to-one substitution simply relabels the common letters under new names. Frequency analysis reads the names off the labels.


If you are designing a cipher in 1500 or 1550 with this critique in mind, you can see the shape of a fix immediately. The reason E always becomes the same ciphertext letter is that there is only one substitution table. If you used several substitution tables and rotated through them as you encrypted, then the same plaintext letter E would become *different* ciphertext letters at different positions in the message. The frequency profile would smear. With enough tables in rotation, the profile of the ciphertext would, in the limit, look essentially flat — uniform across all 26 letters. The al-Kindi attack would have nothing to grip.


This is what 16th-century cryptographers built. The fix has a name — *polyalphabetic substitution* — and a small genealogy of inventors. Leon Battista Alberti, a Florentine architect and humanist, described a cipher disk in 1466 that allowed the substitution to change in mid-message. Johannes Trithemius, a Benedictine abbot, published a *tabula recta* in 1518: a 26-by-26 table in which row $k$
The cipher itself is easy.


## 2.2 The Vigenère Cipher in Detail


You and your correspondent agree on a *keyword* — say, LEMON. You write the plaintext above the keyword, repeating the keyword as many times as needed to cover the plaintext:


```
Plaintext: A T T A C K A T D A W N
Keyword:   L E M O N L E M O N L E
```


For each column, treat the plaintext letter and the key letter as numbers (A = 0, B = 1, ..., Z = 25), add them mod 26, and convert back to a letter. So column 1: A + L = 0 + 11 = 11 = L. Column 2: T + E = 19 + 4 = 23 = X. Column 3: T + M = 19 + 12 = 31 mod 26 = 5 = F. Continuing across, the ciphertext is


```
L X F O P V E F R N H R
```


To decrypt, your correspondent writes the same keyword under the ciphertext, subtracts mod 26, and reads off the plaintext.


### Definition: Vigenère Cipher


The **Vigenère cipher** with keyword $K = k_0 k_1 \ldots k_{m-1}$
$c_i = (p_i + k_{i \bmod m}) \bmod 26.$← PreviousCaesar and the First CiphersNext →Mary Queen of Scots and the Babington Plot•*Vigenère hid single-letter frequencies and left its own periodic structure exposed — that seam is what Babbage pulled open. Want to walk through the Kasiski test together and watch it collapse?

Download FreeSocratopia · No reading required · No language barrier