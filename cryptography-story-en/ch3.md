# Chapter 3: Mary Queen of Scots and the Babington Plot


On the morning of 8 February 1587, in the great hall of Fotheringhay Castle in Northamptonshire, England, Mary Stuart — Queen of Scots, dowager Queen of France, claimant to the throne of England, and prisoner of Elizabeth I for nineteen years — was led to a low scaffold draped in black. She wore a dress of crimson velvet, the color of Catholic martyrdom. The executioner's first axe-stroke struck the back of her head; the second severed her neck; the third was needed to cut through the last sinew. When the headsman lifted her head by the hair to show the witnesses, the head fell, leaving him holding a wig. Mary's actual hair, beneath, was short and grey.


She was 44 years old. She had been a queen since she was six days old. The chain of events that brought her to the scaffold had many threads — religion, politics, the Tudor succession, the Spanish ambassador's plotting — but the *immediate* cause of her death was a cryptographic failure. In the summer of 1586, a young Catholic gentleman named Anthony Babington had organized a plot to assassinate Elizabeth, free Mary, and put her on the English throne. He and Mary corresponded in cipher. Their cipher was broken. The decryptions were used at her trial. Her own letters, in her own cipher, sentenced her.


This chapter is about that break. It is the first time in this book that we will see cryptanalysis kill someone, and not the last. It is also our first encounter with two ideas that will run through the rest of the book: the **active attack**, in which the cryptanalyst does not merely read the messages but injects forged content; and the **state cryptanalytic apparatus**, the institution that systematically intercepts, decrypts, and exploits its enemies' communications. Walsingham's Elizabethan apparatus is small and personal. By Chapter 4 we will see it scaled to a continental industry; by Chapter 7 to an Allied war effort employing 9,000 people; by Chapter 9 to the NSA. The chain runs from a dim cottage in Chartley to Fort Meade.


## 3.1 Mary's Situation


To understand the cipher, you have to understand the politics. Mary Stuart had been Queen of Scotland in her own right since infancy, Queen of France by marriage at sixteen, widowed at eighteen, and Queen of Scotland again. Her tumultuous Scottish reign ended in 1567 with her forced abdication after the murder of her second husband, Lord Darnley, and her marriage to the principal suspect, the Earl of Bothwell. She fled to England in 1568, expecting Elizabeth, her cousin, to receive her as a fellow sovereign. Instead, Elizabeth confined her under house arrest. The confinement lasted nineteen years. Mary moved among various English country houses under the custody of a series of jailers, the last of whom was Sir Amias Paulet, a stern Puritan who took his guard duties seriously.


Why did Elizabeth not simply let Mary go? Because Mary was the genealogically senior Catholic claimant to the English throne. Elizabeth was, in the eyes of Catholic Europe and the papacy, illegitimate (she was the daughter of Anne Boleyn, whose marriage to Henry VIII Rome had never recognized). If Mary was free, every English Catholic plotter and every continental Catholic king had a focal point. Elizabeth's chief minister, Sir Francis Walsingham — a fierce Protestant and the founder of what we would now call English foreign intelligence — viewed Mary as a permanent existential threat to the regime.


But Elizabeth could not simply have Mary executed. She was a sovereign queen; killing her would set a precedent that monarchs could be deposed and killed by other monarchs, a precedent Elizabeth herself was reluctant to establish. She needed a *reason* — a clear, public, legally documented plot in which Mary herself was implicated. Walsingham set about producing one.


## 3.2 Walsingham's Apparatus


Walsingham ran a network of agents and informers across Europe — students at French and Italian universities, Catholic priests in London, English merchants in Antwerp and Paris, occasional double agents inside Mary's own household. He paid for this network out of his own funds and the Queen's privy purse. The intelligence flowed back to his small office at the Court at Greenwich, where it was sorted and acted upon.


The most important member of the apparatus, for our purposes, was a man named **Thomas Phelippes** — a forger and cipher expert of formidable skill. Phelippes was small, stocky, and pock-marked; according to Mary's later jailer, he could imitate handwriting so precisely that even close associates could not distinguish his forgeries. He was also a working cryptanalyst, able to break the ciphers of his day by frequency analysis and pattern recognition. Walsingham used Phelippes as his cipher arm: every intercepted Catholic letter went to Phelippes for decryption, and every forged letter that needed to leave the office in Phelippes's hand carried his signature trick of being indistinguishable from the original writer's.


Walsingham also recruited a young double agent, **Gilbert Gifford** — a Catholic gentleman, ostensibly loyal to the Queen of Scots, who had crossed to France, made contact with Mary's representatives in Paris (chiefly the bishop Thomas Morgan), and offered himself as a courier. Gifford promised to smuggle letters between Paris and Mary at her current confinement at Chartley Hall. He delivered, on his return to England, directly to Walsingham. Walsingham now held both ends of Mary's correspondence.


The smuggling channel itself was a small piece of operational genius. Mary at Chartley was nominally cut off from outside communication — Paulet was strict, and obvious channels (visitors, household staff, formal messengers) were watched. Gifford suggested that letters be hidden in the bung of a beer barrel delivered weekly by a local brewer to Chartley. The brewer, paid by Walsingham, was complicit. Letters from Paris were sealed in a watertight pouch, hidden in the bung, delivered to Chartley with the beer; Mary's secretary retrieved them; Mary read them; her replies went out the same way, in fresh pouches in the bung of the empty returning barrels. Mary thought she had a secure secret channel. She had, in fact, been given a channel that ran through Walsingham's hands in both directions, with Gifford as the courier and Phelippes as the reader.


This is, in the modern jargon, a **man-in-the-middle attack** of the most thorough kind. Mary believed she was talking to her supporters. She was talking to her supporters *and* to Walsingham, with Walsingham able to read everything she wrote and everything written to her. This is exactly the situation that modern cryptography is designed to prevent: the *channel* is compromised, but the *cipher* must still protect the contents. Mary's cipher did not.


## 3.3 The Cipher


Mary used what was called a **nomenclator** — a hybrid system that combines a substitution cipher (one symbol for each letter of the alphabet) with a *codebook* (a list of frequently used words, names, and phrases, each replaced by a single special symbol). Mary's nomenclator had:


- 23 symbols for the letters of the alphabet (the Latin alphabet of her day had no J, U, or W).
- 36 symbols for short common words and names ("the", "and", "but", "Queen", "Spain", "Pope", "Elizabeth").
- 4 special symbols ("nulls") that meant nothing — they were inserted to confuse the analyst.
- 1 symbol that doubled the next letter.


Each symbol was a small cluster of strokes, vaguely cabalistic in appearance — circles, hooks, and crosses. Visually they looked impressive; cryptographically they offered very modest security.


The nomenclator's *theoretical* advantage over a pure substitution cipher is that the codebook entries hide the frequencies of the most common words. The word "the" in plaintext does not appear at the most-common-trigram position in the ciphertext, because it has been replaced by a single non-letter symbol. Similarly, common names — which would otherwise stand out as repeated short patterns — are flattened to single symbols. So a nomenclator partially defeats the al-Kindi frequency attack at the trigram and word level.


Its *practical* weakness is that it does almost nothing to defeat the frequency attack at the *letter* level. The 23 letter-symbols are still in one-to-one correspondence with the 23 letters of the alphabet. Their frequencies still match those of the underlying Latin or French or English (Mary wrote her ciphered letters mostly in French, with some English and Latin); a competent cryptanalyst who counted letter-symbols and matched the distribution against French letter frequencies could recover the substitution in a few hours. The codebook entries, once you know they exist, also leak: short non-letter-symbol elements that appear over and over are obviously frequent words, and a clever analyst can guess "the", "and", "Queen" by their position in sentence patterns. Phelippes — who had been doing this kind of work for years — broke Mary's nomenclator essentially on sight.


Mary believed her cipher gave her real protection. It gave her almost none. The illusion was sustained partly by her isolation (she had no way of testing her cipher against an actual cryptanalyst), partly by the visual impressiveness of the symbols, and partly by the reasonable belief that her courier was safe. None of these compensated for the cipher's structural weaknesses. We have seen the same pattern with Caesar (Chapter 1, broken by frequency analysis) and Vigenère (Chapter 2, broken by Kasiski). It is the deepest recurring failure mode in cryptographic history: a user trusts a cipher that the technically literate analyst can already crack.


### Common Misconception: "If I can't read it, neither can my enemy."


The most pervasive mistake in cryptographic history, possibly the most pervasive, is the assumption that if a cipher *looks* unbreakable to its user, it is unbreakable to a determined adversary. Mary, looking at her dense forest of cabalistic symbols, could not see how anyone could decode them. But Phelippes could. The fact that *she* could not see the structure did not mean the structure was not there; it meant only that she was not a cryptanalyst.


The modern discipline addresses this misconception with what is called **adversarial security analysis**: a cipher is considered secure only if it has been published and attacked by a wide community of cryptanalysts for many years without falling. The cipher's designer has the *least* informed view of whether the cipher is secure, because she is biased. The community has the *most* informed view. We will see this institutionalized in the AES competition (Chapter 9), where 15 candidate ciphers were published for open analysis by the global cryptographic community over five years; the winner, Rijndael, had survived more attack than any of the others. Mary had no such community. She had a clever-looking notation and a dangerously confident user.


## 3.4 The Babington Plot


In the spring of 1586, a young English Catholic gentleman named Anthony Babington — 25 years old, wealthy, idealistic, and incautious — became the focal point of a plot to assassinate Elizabeth and free Mary. The plot's architects in the background were the exiled Catholic priest John Ballard (operating in England under cover) and the Spanish ambassador in Paris, Bernardino de Mendoza. The plan was to recruit a small group of Catholic gentlemen who would attack Elizabeth's person while a Spanish invasion force landed in support; Mary, freed by simultaneous English Catholic action, would assume the throne.


In June 1586, Babington wrote to Mary describing the plan in detail. He named the conspirators. He described the proposed assassination ("the dispatch of the usurping Competitor"). He asked for Mary's approval. The letter went via the bung of a beer barrel, that is, it went directly to Walsingham.


Phelippes decrypted it. Walsingham read it. Now the question was Mary's reply. If Mary wrote back agreeing to the assassination, Walsingham had what he needed; if she replied evasively or refused, the plot could not be made to fall on her in court. Walsingham waited.


Mary, on 17 July 1586, wrote a long reply. She approved the plot. She discussed the practical arrangements for her own escape. She named which lords she expected to support her. The letter is preserved in the State Papers, in Phelippes's decryption, and it is very long and very specific.


Walsingham now had what he needed. But he wanted something more: he wanted the names of the assassins. Mary's reply did not include them — she had been careful enough on that one point. So Walsingham instructed Phelippes to commit the **forgery** that became the most famous in cryptographic history.


## 3.5 The Forged Postscript


Phelippes, working in Mary's nomenclator (which he had completely solved), composed a brief additional postscript in Mary's voice. The postscript asked Babington to send her, by the next courier, the names of the six gentlemen who would carry out the assassination. The postscript was added to the bottom of Mary's actual reply, in the encrypted form, and the whole letter — Mary's genuine text plus Phelippes's forged appendix — was forwarded to Babington as if it had come straight from Chartley.


Babington, suspecting nothing, prepared a reply that named the six. By the time he had written it, Walsingham had moved. The conspirators were arrested in early August. They were tried in September. They were hanged, drawn, and quartered at St Giles's Fields on 20 September.


Mary's trial began at Fotheringhay on 14 October. The evidence against her was the decrypted correspondence — including her own approval of the assassination, which Phelippes presented in court alongside his decryption key, the recovered nomenclator. Mary protested, accurately enough, that the postscript naming the assassins was a forgery. But the bulk of the evidence — her own letter approving the plot — was genuine, and Walsingham did not need the forgery to convict her. The forgery had served its purpose at the *prior* moment, by pulling Babington's list of names into the open in time to make arrests; at trial, the genuine letter sufficed.


Mary was convicted of treason. Elizabeth signed the death warrant on 1 February 1587 (and immediately tried to disclaim responsibility for sending it). The execution followed a week later.


This is the first time in this book that cryptography directly killed a head of state, but it will not be the last. The Zimmermann telegram (Chapter 6) brought the United States into a world war. Bletchley Park's Enigma break (Chapter 7) is estimated to have killed millions of Axis soldiers and saved millions of Allied ones. The NSA's interception programs (Chapter 9 and Chapter 17) shape modern foreign policy. The throughline is that cryptanalysis, since at least 1586, has been a tool of state power on the same scale as armies and treasuries. To understand modern cryptography you have to understand this fact, because it shapes everything from the politics of the Crypto Wars (Chapter 17) to the design of standards (Chapter 9, Chapter 12) to the very existence of agencies like GCHQ and the NSA.


## 3.6 Active vs. Passive Attacks


Walsingham's operation against Mary was an **active attack** in the modern cryptographic sense. He did not just read her messages; he injected forged content into the channel. Modern cryptography distinguishes carefully between two adversary models:


- A **passive adversary** can read every message that crosses the channel but cannot modify them, delete them, reorder them, or inject new ones. Eve in our usual three-character setup, when she just listens, is passive.
- An **active adversary** can do all of those things. She is sometimes called Mallory in the cryptographic literature; her capabilities are much greater, and the cipher must do correspondingly more to defend against her.


Phelippes is an active adversary. He reads Mary's encrypted reply, decrypts it, *adds* a forged postscript that he encrypts in Mary's own cipher, and forwards it to Babington as if it were the original. Babington has no way to detect the modification. The cipher contains no integrity check; the channel contains no authenticator. This is the same vulnerability that, in the 21st century, would force the deployment of *authenticated encryption modes* like AES-GCM and ChaCha20-Poly1305 on the entire internet. We will see the modern incarnation of this idea in Chapter 13, with hash-based message authentication codes and digital signatures, and again in Chapter 9, with authenticated encryption.


The general lesson: a cipher that protects only *secrecy* (Eve cannot read the message) but not *integrity* (Mallory cannot modify it) is dangerously incomplete in a setting where the channel is contested. Modern protocols always provide both. The 16th-century nomenclator provides neither: it gives weak secrecy and no integrity at all. Mary, encrypting in the nomenclator, was protected against neither passive nor active attack.


A third capability — *authentication*, the assurance that the sender is who she claims to be — is closely related to integrity. Babington had no way to verify that the postscript was from Mary; he relied on the fact that the rest of the letter was clearly hers, on the cipher being "her" cipher, and on the courier being trusted. Modern cryptography solves this with digital signatures (Chapter 13) — Mary would have signed her letter with her private key, and Babington would have verified the signature with her public key, and the forged postscript would not have verified. But of course Mary did not have a private key, and even if she had, the kind of mathematics underlying signatures would not be invented for another 380 years.


## 3.7 Phelippes's Smiley Face


A small detail of the historical record is worth telling because it captures the personality of the apparatus. When Phelippes decrypted Mary's reply approving the plot — the letter that he and Walsingham had been waiting for — he forwarded the decryption to Walsingham with a small drawing in the margin: a smiling face. We do not know the exact form of the drawing (the original document is in the State Papers and the marginalia are partial), but historians describe it as the first known emoji in English government correspondence. Phelippes was happy. The trap had closed.


This is a frivolous detail, but it captures something true: cryptanalysts work hard for breakthroughs and they take pleasure in them. Bletchley Park's mathematicians (Chapter 7) reportedly cheered when they broke a particular Enigma rotor configuration; the EFF DES Cracker team (Chapter 9) celebrated their first DES key recovery with champagne. The work is intellectually thrilling, and also, sometimes, lethal. In 1587 a smiley face in a margin of a state paper was, indirectly, the death warrant of a queen.


## 3.8 Code: A Toy Nomenclator Break


In the spirit of giving you a working tool, here is a small Python implementation of a nomenclator simulator and its frequency-based break. The nomenclator here is simpler than Mary's — letter symbols only, no codebook entries, but the principle is identical.


```
import random
import string
from collections import Counter

def make_random_substitution():
    """Make a random one-to-one map from A-Z to A-Z."""
    letters = list(string.ascii_uppercase)
    shuffled = letters[:]
    random.shuffle(shuffled)
    return dict(zip(letters, shuffled))


def encrypt_substitution(plaintext, sub):
    return ''.join(sub.get(ch.upper(), ch) for ch in plaintext)


def break_substitution(ciphertext):
    """Crude break: assume highest-frequency cipher letter is E,
    next is T, then A, O, I, N, S, H, R."""
    standard_order = "ETAOINSHRDLCUMWFGYPBVKJXQZ"
    cipher_letters = [ch for ch in ciphertext.upper() if ch.isalpha()]
    counts = Counter(cipher_letters)
    cipher_order = [ch for ch, _ in counts.most_common(26)]
    # Pad with any unused letters to handle short ciphertexts.
    used = set(cipher_order)
    for ch in string.ascii_uppercase:
        if ch not in used:
            cipher_order.append(ch)
    inverse = dict(zip(cipher_order, standard_order))
    return ''.join(inverse.get(ch, ch) if ch.isalpha() else ch for ch in ciphertext.upper())
```


On a passage of a few hundred letters, this crude attack will get most letters right and require only minor manual correction (you spot a few words that are *almost* English and propose swaps). On Mary's nomenclator, which had codebook entries, Phelippes would also have had to spot the codebook entries by their distinctive symbol shapes and guess their meanings from context. But the principle is identical. A monoalphabetic substitution, even dressed up in cabalistic symbols, falls to frequency analysis in an afternoon.


## 3.9 What Mary Should Have Done


It is sometimes a useful exercise to ask, with the benefit of hindsight, what cryptographic options were *available* to Mary in 1586 that would have given her real protection. The honest answer is: very few.


A polyalphabetic Vigenère-like cipher (Chapter 2) was known in principle by 1586 — Bellaso had published in 1553, Vigenère himself had published in 1586, and the autokey variant was already in print. If Mary had used a long Vigenère keyword, or better an autokey, on her correspondence, Phelippes would have struggled. Kasiski examination, which would eventually break Vigenère, was three centuries in the future; in 1586, frequency analysis on a Vigenère ciphertext would not have been productive. So a Vigenère cipher *would* have given her real protection against Phelippes.


But Mary's cipher predated Vigenère's popularization, and none of her advisors were sophisticated cryptographic engineers. She used what was available, and what was available was a nomenclator. This is, again, a recurring lesson: real-world cryptographic security is constrained by what you can implement and operate, not by what is theoretically possible. Even in 2026, ordinary users continue to use weak cryptography (or no cryptography) because the strong tools are too inconvenient or too poorly explained. The pattern is 440 years old.


Beyond the cipher, Mary's other catastrophic failure was the **channel**. The beer-barrel route was too good to be true and she should have suspected it. A modern cryptographer would say that her *trust model* was wrong: she trusted the courier (Gifford) absolutely, and her cipher provided no protection against a courier who reads the contents. Modern protocols are designed against exactly this scenario — they assume the channel is fully under adversary control (the so-called Dolev-Yao model), and they place all the security in the cryptography itself, not in the trustworthiness of the network. Mary did the opposite. She placed all her security in the trustworthiness of the courier and almost none in the cipher. When the courier turned out to be Walsingham's, the cipher was the only thing left, and the cipher was not enough.


## 3.10 Exercises


### Concept Check


**Q1.** Define the difference between a *substitution cipher* and a *nomenclator*. Why does a nomenclator give somewhat more protection than a pure substitution against frequency analysis on common words?


Hint
A nomenclator combines two things.


**Answer:**


A **substitution cipher** replaces each letter of the plaintext with a single corresponding ciphertext symbol; the same letter always becomes the same symbol. A **nomenclator** does this for individual letters and *additionally* maintains a small codebook of common words and names, each of which is replaced by its own dedicated symbol. So in a nomenclator the word "the" might be encrypted as a single special symbol rather than as three separate substituted letters, and the same for "Queen" or "Spain" or "Pope."


This gives somewhat more protection against frequency analysis at the *trigram* and *word* level: the most common word in English ("the") and the most common French word ("le") do not appear as repeated trigrams in the ciphertext, because they have been collapsed to single symbols. So an analyst counting the frequencies of three-letter cipher sequences will not find an obvious "the" peak. However, the letter-symbols in the nomenclator are still in one-to-one correspondence with letters of the alphabet, and *those* frequencies, the standard E-T-A-O-I-N-S profile, leak through unchanged. A skilled analyst recovers the letter substitution from these frequencies, and then identifies the codebook entries by their distinctive symbol shapes and their position in sentence patterns. The analyst's job is somewhat harder than for a pure substitution, but not by much.


**Q2.** Walsingham's operation against Mary was an *active attack*. Phelippes did not just read messages; he forged a postscript. Distinguish *passive* from *active* attacks and give one modern example of each.


Hint
A passive adversary listens; an active adversary modifies.


**Answer:**


A **passive adversary** can observe every message that crosses the communication channel but cannot modify them. She is the standard "Eve" of our running scenario when she just eavesdrops. An **active adversary** can additionally modify, delete, reorder, or inject messages. She is sometimes called "Mallory" in the cryptographic literature.


Modern examples:


- *Passive*: An ISP that logs the destination IP addresses of all its customers' traffic for traffic-analysis purposes. The ISP can see the traffic but does not modify it. (See Chapter 17 on data retention laws.)
- *Active*: A coffee-shop attacker running a fake Wi-Fi access point ("evil twin") who intercepts customers' connections, presents her own TLS certificate to the customer, and decrypts the traffic before forwarding to the real destination. This attack, a TLS man-in-the-middle, is exactly Walsingham's beer-barrel attack in modern form, and is defeated by the same kind of cryptography (authenticated key exchange and digital signatures) that we will meet in Chapters 10, 11, and 13.


The general lesson is that a cipher that protects only secrecy is fragile in the presence of an active attacker, and modern protocols always pair encryption with integrity (a message-authentication code or a digital signature) precisely to defend against the active case.


**Q3.** The forged postscript that Phelippes added to Mary's reply asked Babington to name the assassins. Why did Walsingham want this specific information, and what does it teach about how cryptanalysis is used in real intelligence work?


Hint
Think about who Walsingham could and could not arrest before the postscript was answered.


**Answer:**


Without the names, Walsingham could arrest Mary (she had approved the plot in her own letter), and Babington (he had named himself by writing to Mary), but he could not arrest the actual assassins, and in particular he could not be sure of preventing them from carrying out the killing. Some of them were unknown to him by name. The postscript was a deliberate move to elicit, in writing and in the same encrypted channel, exactly the missing piece of intelligence.


This teaches a deep truth about real-world cryptanalysis: the *highest-value use* of a broken cipher is often not just to read what is being said, but to *use the broken cipher as a controlled communication channel* to pull additional information into view. Bletchley Park (Chapter 7) did this constantly: knowing what the Germans were saying, the British arranged actions in the world that would provoke specific German radio responses, which Bletchley would then decrypt and use to confirm or refine their understanding. The NSA in the modern era has built entire operations around this principle. Cryptanalysis, used skillfully, is not just a window into the enemy's mind; it is an instrument for shaping what the enemy chooses to say. We will return to this idea in Chapter 9 (the NSA's exploitation of DES) and in Chapter 17 (the lawful-access debate).


**Q4.** What two distinct things does a modern authenticated encryption scheme (such as AES-GCM) provide, and which of them was missing from Mary's cipher?


Hint
The word "authenticated" is doing the work.


**Answer:**


A modern authenticated encryption scheme provides **confidentiality** (the ciphertext does not reveal the plaintext to an adversary who lacks the key) *and* **integrity** (the recipient can detect any modification to the ciphertext, including additions, deletions, and reorderings). The "authenticated" half of the name refers to the integrity guarantee: every ciphertext carries a small *tag* that the recipient verifies; if the tag does not match, the recipient knows the ciphertext has been tampered with and rejects it.


Mary's nomenclator provided weak confidentiality (defeated by Phelippes's frequency analysis) and *zero* integrity. There was no tag, no signature, no checksum that could detect Phelippes's forged postscript. Babington had no way to know that the bottom of the letter was not from Mary, and Mary had no way to know that the assassins had been named only because of a forgery in her own voice. The cipher's complete failure to authenticate is what made the active attack possible. We will see in Chapter 13 how digital signatures and message authentication codes solve this problem in the modern era, and how, until they were invented in the late 20th century, every cipher in regular use had Mary's vulnerability, and many active attacks succeeded against many people.


### Application Problems


**Q1.** Mary wrote in French. Suppose her plaintexts followed the standard French letter frequency distribution (E ≈ 14.7%, A ≈ 7.6%, S ≈ 7.9%, T ≈ 7.2%, I ≈ 7.5%, ...). She used a nomenclator with 23 letter-symbols and 36 codebook entries. Estimate, qualitatively, how many letters of ciphertext Phelippes would need before he could reliably break the letter substitution by frequency analysis.


Hint
For Caesar-style frequency attacks, ~100 letters of ciphertext is often enough; for general substitution, more is required because there are 26 mappings to figure out instead of 1.


**Answer:**


For a single Caesar shift, 50–100 letters often suffice because you only need to identify the most common letter to recover the shift. For a general monoalphabetic substitution, you need enough text that the frequency distribution of the ciphertext stably reflects the underlying language distribution; typically this means **300–600 letters of ciphertext** for confident recovery, with shorter texts requiring more guessing-and-checking against likely word patterns.


Mary's letters were *long*, often a full page or more, several hundred letters of ciphertext per letter, and Phelippes had access to a stream of them. By the time Mary wrote her reply approving the Babington plot, Phelippes had been intercepting her correspondence for months and had thousands of letters of ciphertext under the same nomenclator. The substitution was, by then, completely solved. The 17 July reply, over a thousand words, was an open book to Phelippes within minutes of arrival. He decrypted it, drew the smiley face in the margin, and gave it to Walsingham.


The general lesson is that **cryptographic security depends on traffic volume**. A cipher used for one or two short messages may resist a cryptanalyst who lacks enough data to count statistics; the same cipher used for a year of regular correspondence is statistically open to attack. Modern protocols guard against this with **per-message keys** or per-message random initialization vectors, so that the effective key changes with every message and the analyst never accumulates enough traffic under any one key. We will meet this idea in Chapter 9 (modes of operation for block ciphers) and in Chapter 10 (Diffie-Hellman per-session keys).


**Q2.** Suppose you are Mary in 1586 and you want to upgrade your cipher. You are aware of the Vigenère cipher (Chapter 2) and have a trusted secretary who can help. Design a protocol — what cipher, what key, what operating procedure, that would have given you real protection against Phelippes. Identify three operational risks that remain.


Hint
Pick a cipher, pick a key length, decide how to share the key and how often to change it.


**Answer:**


A reasonable 1586 protocol:


1. **Cipher**: Vigenère autokey — the variant in which a short primer is followed by the plaintext as the continuing key. This is far more resistant to Kasiski than basic Vigenère with a repeating short keyword.
2. **Primer (key)**: A 12–15 letter passphrase, agreed in advance and changed every 30 days.
3. **Key sharing**: The new primer is communicated by trusted personal courier (a Catholic gentleman, never the same one twice), in the form of a memorized phrase, never written down.
4. **Operational procedure**: Encrypt outgoing letters with the current primer + autokey continuation. Burn the plaintext drafts immediately. Keep no records of past primers or past plaintexts. Number each letter with a sequence number, so that missing letters are detectable.


Three operational risks remain:


- **Channel compromise still allows traffic analysis**. Even with an unbreakable cipher, Walsingham still knows that letters are flowing between Mary and certain correspondents at certain times. Patterns of traffic, frequency, length, timing, leak intelligence even if the contents are perfectly hidden. Modern cryptographic systems are increasingly aware of this risk and use techniques like *padding* and *cover traffic* to suppress it; in 1586 there is no good defense.
- **The new primer has to reach the correspondent somehow**. A trusted courier is the obvious method, but he can be compromised — Walsingham has shown what one Gilbert Gifford can do. If the primer is intercepted, the entire 30 days of subsequent traffic is open. This is the fundamental key-distribution problem that public-key cryptography (Chapter 10) finally solves, in 1976. In 1586 there is no good solution.
- **Operational discipline is hard to maintain**. Plaintexts not burned, primers reused past their expiration, secretaries who turn coat — every cryptographic system in history has been undone more often by operational error than by mathematical attack. Mary's actual cipher fell partly because of the cipher and partly because of the courier. Even a perfect cipher would have left her vulnerable to the courier. Operational security is the silent partner of cryptographic security, and it is the harder of the two.


The modern lesson, applied to 1586: cryptography alone is necessary but not sufficient. The *system* matters: the cipher, the key management, the traffic patterns, the trusted parties, the discipline. We will see this lesson reappear in nearly every subsequent chapter, most pointedly in Chapter 7 (where operator errors helped Bletchley Park crack Enigma) and in Chapter 9 (where the security of DES depended as much on key management as on the cipher itself).


**Q3.** The Babington plot's key cryptographic event was Phelippes's *forgery* of a postscript in Mary's cipher. Sketch how a modern digital signature scheme (such as RSA signing, which we will meet in detail in Chapter 11) would prevent this forgery, even granting that Phelippes has fully broken the encryption.


Hint
A digital signature lets the recipient verify that a particular message came from the sender, not just that it was readable.


**Answer:**


A digital signature scheme works as follows. Each user has a *signing key* (private; only she has it) and a *verification key* (public; anyone has it). To sign a message, the user runs the message through her signing key, producing a *signature* — a short tag that depends on both the message and the signing key. Anyone with the verification key can check whether the signature is valid for that message; if even a single character of the message has been changed, the signature does not verify.


Suppose Mary in 1586 had had RSA signing. She would have:


1. Generated a key pair, kept the signing key secret, distributed her verification key to Babington (perhaps by personal courier — distributing a *public* key is one-way, so a single secure channel suffices and there is no ongoing risk).
2. Signed every letter, including every postscript she wrote, with her signing key.
3. Sent the signed letter through the (compromised) beer-barrel channel.


Babington would receive the letter, decrypt it (perhaps even with the same nomenclator, used now only for confidentiality), and *verify the signature* against Mary's verification key. Phelippes's forged postscript would be unsigned (because Phelippes does not have Mary's signing key), or if Phelippes attempted to sign with a fake key, the signature would not verify against Mary's authentic verification key. Babington would reject the postscript. The forgery would fail.


Two important caveats for modern readers: (a) the security of this scheme depends on Mary's signing key actually being kept secret — modern history is full of cases where private keys leaked through implementation bugs, side-channel attacks, or poor key storage; (b) the security depends on Babington actually having Mary's *real* verification key — if Walsingham could substitute his own verification key for Mary's during the initial distribution, he could forge to his heart's content. This is the *key-distribution problem* for public-key crypto, and it is solved in modern systems by a *public-key infrastructure* (PKI) of certificate authorities and webs of trust. The PKI for 16th-century Catholic plotters did not exist; Mary would have had to invent one, which is asking a lot.


Still: the principle is sound. Digital signatures, invented in the 1970s and standardized in the 1990s, would have saved Mary Stuart's life in 1586 — if she had had them. Their absence is not a moral failing on her part; it is a 400-year-old absence in human knowledge. We will see them constructed in detail in Chapter 13.


### Think Deeper


**Q1.** Walsingham could have arrested Mary on the basis of her actual letter to Babington (which approved the plot). Why did he go to the trouble of forging a postscript? What does this teach about the relationship between *legal* sufficiency and *operational* sufficiency in intelligence work?


**Discussion:**


Walsingham wanted both. Mary's actual letter would have been sufficient to convict her at trial, and indeed, at trial, it was the centerpiece of the evidence. But the actual letter would *not* have been sufficient to *prevent the assassination of Elizabeth*. The conspirators were already in motion; some of them were unknown to Walsingham. Arresting Mary alone would have alerted the conspirators, who might have accelerated the assassination plan and possibly succeeded. To prevent the assassination, Walsingham needed the names, and to get the names quickly, he forged.


This is the difference between *legal* sufficiency (enough evidence to convict in court) and *operational* sufficiency (enough information to act preemptively to prevent harm). The two are often in tension. Modern intelligence services live with this tension constantly: a wiretap that produces enough information to disrupt a plot is often (in many jurisdictions) inadmissible as evidence at trial, and intelligence services must choose whether to *use* the information operationally and forfeit prosecution, or *withhold* the information for use as evidence and accept the operational risk. The Bletchley Park decryptions during WWII were used operationally (to win battles) but were classified for 30 years partly because admitting their use would have compromised future cryptanalytic work.


Walsingham's forgery was, in modern terms, an *operational* action that produced *operational* intelligence (the names) at the cost of producing some *inadmissible* (because forged) evidence. He had enough genuine evidence elsewhere; the forgery served only to elicit the names and was not needed at trial. This is sophisticated intelligence tradecraft — sophisticated for 1586, sophisticated even today, and it is one reason Walsingham is still studied as a founding figure of modern intelligence work.


**Q2.** Mary's case illustrates that cryptographic *secrecy* is only one component of communication security; *integrity* and *authentication* matter at least as much, and *operational* factors (channel choice, courier trust, traffic patterns) often dominate. Pick a contemporary scenario (for instance, two journalists communicating about a sensitive source, or a dissident in an authoritarian country corresponding with a foreign editor) and identify which of these failure modes is most likely to compromise them today. Justify briefly.


**Discussion:**


For a journalist–source pair, modern end-to-end encrypted messaging tools (Signal, in particular) provide very strong cryptographic secrecy, integrity, and authentication. The ciphers themselves are essentially unbreakable by passive adversaries within the lifetime of the conversation. So the cryptographic failure modes that destroyed Mary are largely closed.


What remains? The dominant failure modes in 2026 are:


- **Endpoint compromise**: the cryptography is unbroken, but the source's phone is infected with spyware (NSO Group's Pegasus, for example) that reads the plaintext on the screen before it is encrypted. The cipher is irrelevant if the endpoint is owned. This has been the cause of most journalist-source compromises in the last decade.
- **Traffic analysis**: even an encrypted channel reveals *who* is talking to *whom*, *when*, and *how often*. Authoritarian states often do not need to read the messages; knowing that journalist X talks to civil servant Y at 3 a.m. once a week is already enough to harm Y. Tor and similar tools partially defend against this, but they are slow and add their own risks.
- **Operational error**: the source uses an unencrypted backup channel "just this once," takes a screenshot of the conversation and mails it to themselves, talks about the source with a colleague over a tapped phone, gets photographed entering the journalist's apartment, or uses the source's real name in metadata. The bulk of modern source-protection failures are of this kind. The cryptography is doing its job; the human is not.
- **Coercion**: a state actor with physical access to the source can compel her to produce her decryption keys at the cost of imprisonment or torture. Cryptography offers no defense against this kind of attack; only physical-security planning does.


The honest summary is that modern cryptography has solved many of the cryptographic failure modes that killed Mary, but it has done nothing about the operational and coercive failure modes, and those are the ones that dominate today. The lesson of 1586, that cryptography is *necessary but not sufficient*, has not aged at all.


**Q3.** The Babington plot is the first time in this book that we see a head of state killed because of a cryptographic break. Look ahead: what other moments in the book correspond to *politically catastrophic* outcomes from cryptographic events (for one side or the other), and what pattern emerges?


**Discussion:**


Looking ahead through the syllabus:


- **Chapter 6**: The Zimmermann telegram. Britain's Room 40 decrypts a German diplomatic telegram proposing a German-Mexican alliance against the United States; the leak (carefully laundered to disguise the cryptanalytic source) brings the United States into WWI, contributing decisively to Germany's defeat.
- **Chapter 7**: Bletchley Park's Enigma break. Estimated to have shortened WWII by 2–4 years, with corresponding savings of 14–21 million lives, and with corresponding costs to the Axis side of similar magnitude.
- **Chapter 9**: The DES era and the NSA's hidden 15-year lead in differential cryptanalysis. Politically less dramatic but reshaped the relationship between government and academic cryptography for decades, contributing to the climate that produced the modern Crypto Wars.
- **Chapter 10**: GCHQ's classified invention of public-key cryptography. The 24-year delay in publication shaped the institutional landscape of modern cryptography in ways that are still being unwound.
- **Chapter 12**: The NSA's Dual_EC_DRBG backdoor in elliptic-curve random number generation. A documented case of state-sponsored cryptographic sabotage of a public standard, with implications for trust in standards bodies that persist to the present.
- **Chapter 14**: Bitcoin's emergence as the first state-resistant electronic currency. Politically catastrophic for some governments' attempts at capital controls; politically liberating in some authoritarian contexts.
- **Chapter 17**: The Crypto Wars themselves — the live battle between governments seeking exceptional access to encrypted communications and cryptographers insisting that "good guys only" backdoors are mathematically impossible.


The pattern that emerges: cryptography has been a **lever of state power** since at least 1586, and the ratio of leverage has only grown. A 16th-century cryptanalytic break determined the fate of two queens and one English Catholic conspiracy; a 20th-century break determined the fate of a world war; a 21st-century break could, in principle, determine the security of every encrypted communication on earth. The stakes have scaled by factors of millions, but the underlying drama is recognizable across the centuries: someone is trying to send a message that only the intended reader can read; someone else is trying to read it.


Mary lost her life in 1587 because her cipher was weak and her channel was compromised. She is the first major casualty in a long roll. The roll is not closed.


## Chapter Summary


In 1587 Mary Stuart was executed for treason on the basis of her own letters approving the assassination of Elizabeth. The letters had been encrypted in a **nomenclator** — a hybrid of substitution cipher and small codebook — that her cryptanalyst, Thomas **Phelippes** of Sir Francis **Walsingham**'s intelligence service, had completely solved. Mary's correspondence with Anthony Babington flowed through a beer-barrel channel that Walsingham himself had constructed, with the double agent Gilbert **Gifford** as courier; this is a textbook **man-in-the-middle attack** with the additional refinement that Phelippes added a *forged postscript* in Mary's cipher to the letter approving the plot, eliciting the names of the assassins. The genuine letter sufficed for the trial; the forgery enabled the arrests.


Three concepts foregrounded by this chapter will recur throughout the book:


- **Active vs passive adversaries**: a passive adversary reads; an active adversary modifies. Mary's cipher (and Babington's reading of it) provided no defense against the active case. Modern cryptography pairs **encryption** (for secrecy) with **authenticated encryption** or **digital signatures** (for integrity), addressing exactly Mary's vulnerability. We will meet the modern primitives in Chapter 9 (authenticated encryption) and Chapter 13 (digital signatures).
- **State cryptanalytic apparatus**: Walsingham's small operation is the seed of every later state intelligence apparatus, from Vienna's Geheime Kabinets-Kanzlei (Chapter 4) to Room 40 (Chapter 6) to Bletchley Park (Chapter 7) to the NSA and GCHQ (Chapters 9, 10, and 17). The institutional pattern — invest in cryptanalysis as a state function, exploit silently, occasionally compromise civil liberty — is 440 years continuous and unbroken.
- **Operational security as the silent partner**: even a perfectly designed cipher fails if the channel is wrong, the courier turns, the keys leak, or the discipline lapses. Mary's cipher was weak; her channel was compromised; her trust model was wrong. Each failure was sufficient for catastrophe; together they were lethal. The lesson is unchanged in 2026: cryptography is *necessary but not sufficient* for communication security.


We met the recurring themes B (state-secret cryptanalysis, here in Walsingham's small but lethal operation) and previewed the later use of **digital signatures** (Chapter 13) as the technical fix for forgery attacks. In Chapter 4, we will see Walsingham's small apparatus scale up: across centuries of European postal interception, every great power built an institutional cryptanalytic office, and the **Black Chambers** became the model for modern intelligence agencies.

© Socratopia — socratopia.app← PreviousVigenère: The Indecipherable CipherNext →The Black Chambers•*Walsingham didn't just read the messages — he injected a forged one into the channel. That active attack problem wasn't solved until digital signatures arrived centuries later. Want to talk through what that means?

Download FreeSocratopia · No reading required · No language barrier