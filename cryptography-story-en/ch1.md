# Chapter 1: Caesar and the First Ciphers


In a tent outside the walls of Munda, in southern Spain, on a March morning in 45 BCE, a Roman dispatch rider hands a sealed wax tablet to Julius Caesar. The civil war is in its closing weeks. Caesar breaks the seal and finds writing that looks like nonsense: *KRVWLOH IODQNV PXQGD DW GDZQ*. He moves three letters back in his head, mechanically, the way you might count change. *HOSTILE FLANKS MUNDA AT DAWN.* A legate's intelligence report, sent under the cipher Caesar shared with his commanders. He has just used what may be the oldest cipher in continuous historical use, and what is certainly the first cipher most people in the world ever learn. It is named for him.


The story of cryptography begins here, not because Caesar invented secret writing — he did not — but because his cipher is so simple and so clear that we can use it as a microscope. With it we can ask, in tiny letters, all the questions that the rest of this book will ask in larger ones. What does it mean to hide a message? What does it mean to break one? Why is one cipher harder than another? And why, in the end, is every cipher in this chapter going to lose to a single insight from a Baghdad scholar nine centuries later?


## 1.1 The Idea of a Secret Letter


Long before Caesar, people were trying to write things that not everyone could read. The Egyptians scratched substituted hieroglyphs into the tomb of the nobleman Khnumhotep II around 1900 BCE, not for secrecy in the military sense, but for a kind of priestly mystique: the substitutions were a riddle for the literate. The Hebrew scribes of the late Biblical period used a substitution scheme called *atbash*, in which the first letter of the alphabet swaps with the last, the second with the second-to-last, and so on. In the Book of Jeremiah, the word *Sheshach* appears where, by atbash, the word *Babel* (Babylon) should have been; readers in the know unscrambled it on the fly. The Greeks at Sparta wrapped a strip of leather around a wooden rod called a *scytale* and wrote across the wraps; unrolled, the strip was gibberish, and could only be read by re-wrapping it around a rod of the same diameter. This is a transposition cipher — the letters are not changed, only rearranged.


These early systems share a common and somewhat charming flaw: their secrecy depends on a clever trick rather than on a key that the sender and receiver can change. Once you know that a message is in atbash, every atbash message is open to you forever. Once you know to wrap the leather around a rod, you only need to try a handful of diameters. Cryptography in this period was a craft, not a science. It was clever, sometimes elegant, and always brittle.


Two ideas were missing. The first is the idea of a *key*: a piece of information that the sender and the receiver share, that controls the cipher, and that can be replaced when needed without changing the cipher itself. The second is the idea of *the worst-case adversary*: someone who knows everything about your method except the key. Both ideas would take centuries to articulate; we will meet them by name in Chapter 8 and Chapter 10. But the Caesar cipher takes the first quiet step toward them.


## 1.2 The Caesar Cipher in Detail


According to the Roman biographer Suetonius, Caesar wrote in cipher to his generals, "substituting the fourth letter of the alphabet, namely D, for A, and so with the others." Most retellings simplify this to a shift of three. The exact shift does not matter; the point is that there is a shift, that the sender and receiver agree on it in advance, and that they can change it.


We can write the cipher in plain language. Number the letters of the English alphabet from 0 to 25, so that A is 0, B is 1, and so on through Z, which is 25. Pick a shift $k$
$c = (p + k) \bmod 26$Next →Vigenère: The Indecipherable Cipher•*Two structural flaws brought Caesar down — too few keys, and too much plaintext structure left exposed. Want to run frequency analysis on a real ciphertext together and watch it crack open?

Download FreeSocratopia · No reading required · No language barrier