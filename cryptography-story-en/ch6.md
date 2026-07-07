# Chapter 6: World War I and the Zimmermann Telegram


On the evening of 16 January 1917, a telegram in cipher passed through the British-controlled transatlantic cable from Berlin to the German embassy in Washington, D.C. It was addressed, in onward routing, to Heinrich von Eckardt, the German minister in Mexico City. The text proposed that, in the event of the United States entering the European war on the Allied side, Mexico should ally with Germany; in return, after a German victory, Mexico would receive back the territories it had lost to the United States in the 1840s — Texas, New Mexico, Arizona. The telegram was signed *Zimmermann*, the German foreign minister.


Within hours of its transmission, a copy was on the desk of a small office in the basement of the Old Admiralty building in London. The office was called **Room 40**. Its director was Reginald **Hall**, the head of British naval intelligence — a small, intense, wall-eyed man with a permanent half-smile that gave him his nickname "Blinker." Hall already knew that the telegram had been sent. He knew that it was important. And, within twenty-four hours, his cryptanalysts — chief among them the Reverend William **Montgomery**, a 46-year-old Presbyterian theologian seconded to Room 40 from his university post — had partially decrypted the most consequential cryptographic intercept of the 20th century to date.


This chapter tells how that happened, what it took to use the decryption without revealing the source, and why a single decrypted telegram brought the United States into a world war that, until then, the United States had been determined to stay out of. It is also our first chapter in which the cryptanalytic break is not the *destruction* of an enemy state (Mary Stuart, Chapter 3) but the *recruitment* of a major neutral power. The leverage is greater. The stakes are correspondingly higher.


We meet **Room 40**, the British wartime cryptanalytic agency, as the recognizable institutional ancestor of GCHQ. We meet the **ADFGVX** cipher, the German army's wartime field cipher, and we see how a single brilliant Frenchman broke it under impossible time pressure during the German Spring Offensive of 1918. And we see the modern doctrine of **source protection** in cryptanalysis crystallize: how to use a decryption without exposing the fact that you can decrypt.


## 6.1 The State of Wartime Cryptography in 1914


When the European war broke out in August 1914, the major belligerents had cryptographic apparatuses of varying sophistication.


**Germany** had highly developed military and diplomatic codebooks. The German diplomatic service used a series of large *codebooks* — books of perhaps 10,000 to 25,000 entries, each mapping a word, phrase, or proper name to a four-digit or five-digit code group — combined with an additional *superencipherment* layer (a polyalphabetic or arithmetic transformation applied to the code groups before transmission). The combination of codebook plus superencipherment was, in 1914, regarded as essentially unbreakable. The German military used different but related systems for radio and field communication.


**Britain** entered the war with no peacetime cryptanalytic capability worth the name. The Deciphering Branch of the Post Office had been dismantled in 1844 (Chapter 4). The Admiralty had a small signals office that monitored foreign naval radio traffic, but it had little independent cryptanalytic capacity. As war broke out, Captain Hall, newly appointed director of intelligence, recruited mathematicians, classicists, and linguists from the universities and from the Royal Navy reserve. They were assembled in Room 40 of the Old Admiralty building (the room number stuck as the office's name even after it expanded to several rooms and several hundred staff). By 1916 Room 40 employed about a hundred analysts, organized into sections for diplomatic and naval traffic, with a steady stream of intercepts coming from naval radio listening stations and from the Admiralty's tap on the German transatlantic cables.


**France** had a substantial cryptanalytic tradition going back to the *cabinet noir* (Chapter 4) and operated the Bureau du Chiffre throughout the war. France's most famous wartime cryptanalyst, the artillery captain **Georges Painvin**, would in 1918 break the German army's ADFGVX cipher under field conditions, in time to detect and counter the German Spring Offensive. We will meet his work in §6.4.


**The United States** had effectively no cryptanalytic capability before April 1917. Yardley's MI-8 — the agency that became, in the 1920s, the "American Black Chamber" before Stimson closed it (Chapter 4) — was founded in June 1917 in response to wartime need. Until then, the U.S. relied on Allied (mostly British) intelligence for cryptographic information.


**Russia** had the *чёрный кабинет* tradition but its operations during the war were degraded by the chaos of mobilization, revolutionary disturbances from 1916 onward, and the eventual collapse of the Tsarist regime. Russian capture of German naval codebooks at the Battle of Tannenberg (August 1914) and from the wreck of the German cruiser *Magdeburg* (also August 1914) provided the British with their initial entry into German naval traffic — the *Magdeburg* codebook, salvaged from the wreck and shared with London, gave Room 40 its first foothold.


The cryptographic state of play in 1914 was, in summary, that the major continental powers had inherited the Black Chamber tradition, that Britain had to reconstruct its capability from scratch, and that the United States was completely out of the game. By 1917 — when the Zimmermann telegram was sent — Room 40 had become an exceptionally capable cryptanalytic operation, fully comparable to the German *Chiffrierabteilung* and arguably superior in working through diplomatic codes.


## 6.2 The Zimmermann Telegram


The diplomatic background. By January 1917 Germany was contemplating the resumption of *unrestricted submarine warfare* — sinking neutral merchant ships without warning in the waters around Britain. The German High Command believed (correctly) that unrestricted submarine warfare offered the best chance of starving Britain into surrender within months; they also believed (correctly) that it would almost certainly bring the United States into the war on the Allied side. The German political leadership, including Foreign Minister **Arthur Zimmermann**, was looking for ways to mitigate the U.S. response.


The Zimmermann telegram was Germany's contingency plan. If the United States entered the war, Mexico would be invited to join the Central Powers; in return, Mexico would (after Allied defeat) recover the territories of Texas, New Mexico, and Arizona. Japan, the telegram suggested, might also be drawn into the alliance. The telegram instructed von Eckardt, the German minister in Mexico City, to make the proposal to the Mexican government if and when the United States declared war.


The telegram was sent in two ways. The primary route was the German diplomatic channel via the German embassy in Washington, which was permitted by President Wilson to use a German diplomatic cable for messages relating to peace overtures (a remarkable concession, granted in early 1917 in the hope of facilitating a negotiated peace). Germany used this peace-related channel for the Zimmermann telegram by encrypting it in a routine German diplomatic code and sending it to Washington for onward forwarding to Mexico City. A backup copy was sent over the Swedish diplomatic cable (Sweden, neutral, was carrying some German diplomatic traffic as a courtesy).


The British had taps on both cables. They had also obtained portions of the relevant German diplomatic codebook by various means over the previous two years. Within hours of transmission, both copies of the telegram were in the hands of Room 40.


## 6.3 The Decryption


The telegram was encrypted in a German diplomatic code known to Room 40 as **Code 0075** — a five-digit codebook with about 10,000 entries, used for diplomatic traffic between Berlin and the German embassies in the Americas. Room 40 had partial entries for Code 0075 from previous intercepts; the codebook had been in use since 1916 and the British had been accumulating decryptions. They did not have the full codebook, but they had perhaps 60–70% of the entries for the most common diplomatic vocabulary.


The decryption was led by Montgomery, working with the cryptanalyst **Nigel de Grey**. Their first pass on the telegram — completed within hours of the intercept — produced a partial plaintext with several gaps where the code groups were not in their existing dictionary. The partial plaintext was, however, immediately recognizable as the most explosive document of the war: an explicit German offer of an anti-American military alliance with Mexico.


Montgomery and de Grey spent the next several weeks completing the decryption. They worked through the gaps using context (the telegram's structure suggested what kinds of words must appear in the missing positions), comparison with other intercepted Code 0075 traffic, and judicious guessing. By mid-February they had a complete plaintext.


The codebook details, in summary: Code 0075 was a *two-part* code, meaning that the encoding direction (plaintext → code group) used one ordering of the codebook and the decoding direction (code group → plaintext) used a different ordering. This is a substantial security improvement over a one-part code, since it forces the analyst to reconstruct two separate dictionaries rather than one. Two-part codes were standard in major-power diplomatic services by 1914, and Room 40's dictionary-building process for Code 0075 had taken many months of accumulated intercept analysis. By January 1917 the dictionary was substantially complete, and the Zimmermann telegram was in their grasp from the moment it crossed the cable.


The cipher itself, beyond the codebook layer, included a *superencipherment* — a numerical transformation of the code groups that further disguised them. Code 0075's superencipherment had also been broken by Room 40 over the preceding year. By the time Zimmermann's telegram arrived, the cipher was open to them.


## 6.4 The Source-Protection Problem


Hall now had the most explosive intelligence document of the war and an immediate operational problem: how to *use* the decryption without revealing that British intelligence had broken Code 0075 — a break that Britain wanted to preserve for the rest of the war.


If the British simply handed the decryption to the United States, the Germans would deduce (correctly) that the British were reading their diplomatic traffic. The Germans would change Code 0075. Britain would lose its window into German diplomatic communications. The intelligence value of the decryption, large as it was, was not worth that loss — unless Hall could find a way to disguise the source.


Hall's solution was a small masterpiece of intelligence tradecraft. He needed to make the British acquisition of the telegram appear to have come from somewhere *other* than a cryptanalytic break. He arranged it as follows.


The telegram had been forwarded from Washington to Mexico City. The forwarding was done by the German embassy in Washington using the *commercial* telegraph network (Western Union and its peers); the original cable transmission from Berlin to Washington had been on the diplomatic channel, but the onward leg was on commercial cables. Hall arranged for British agents in Mexico City to acquire — via an inside source at the Mexican telegraph office — a copy of the *forwarded* version of the telegram, encrypted in a slightly older German diplomatic code (Code 13040, the predecessor to Code 0075 and known to be partly compromised).


The story Hall presented to the United States was: a British agent in Mexico City had obtained, through corruption or theft at the Mexican telegraph office, the German diplomatic telegram to von Eckardt. British intelligence had decrypted it from a known weak diplomatic code. The original cable interception by Room 40 was concealed; the codebook break was concealed; Room 40 itself was concealed.


The story was *partially* true: the Mexican-sourced copy did exist, and the British had received it, although they had decrypted it from the same Room 40 work as the original. The partial truth was sufficient cover. The Germans, when they investigated the leak (they did, immediately, after the telegram became public), concluded that the breach had occurred in Mexico City — that the Mexican telegraph office's security was poor and that German diplomatic codes might be compromised in Mexico but not in transit between Berlin and Washington. They changed the codes used between Berlin and Mexico but did not abandon Code 0075 for transatlantic traffic. Room 40 continued reading German diplomatic traffic for the remainder of the war.


This is the classic **source-protection** problem in cryptanalysis, and Hall's solution is a textbook example of how to address it. The principle is to construct a *plausible alternative source* for the intelligence — preferably one that is partially true, ideally one that is locally verifiable by the adversary's investigation, definitely one that points away from the actual cryptanalytic capability. Bletchley Park, twenty-five years later, would face the same problem on an industrial scale and develop similar techniques (the famous "ULTRA" intelligence was always presented to Allied commanders as having come from agents in occupied Europe rather than from the Enigma decryptions). The NSA in the modern era has a similar concept under the name *parallel construction*: when a court case is built on intelligence whose true source is classified, the prosecution constructs an alternative chain of evidence that arrives at the same conclusion through (apparently) legitimate channels. The principle is unchanged from Hall in 1917; the techniques scale.


## 6.5 The Telegram Goes Public


Hall presented the decrypted telegram to the U.S. ambassador in London, **Walter Hines Page**, on 22 February 1917. Page transmitted it to Washington the same day. Wilson was shown the telegram on 24 February. Wilson released the text to the U.S. press on 1 March.


The American reaction was, by the standards of pre-Pearl Harbor American politics, extraordinary. The Hearst papers, which had been antiwar, swung in favor of war. The Midwestern isolationist press, which had been distrustful of British propaganda, swung in favor of war. President Wilson, who had won re-election in November 1916 on the slogan "He kept us out of war," sought a declaration of war from Congress on 2 April 1917; Congress declared on 6 April. American troops began arriving in France in the summer.


The decisive factor was not, by itself, the Zimmermann telegram. Germany's resumption of unrestricted submarine warfare on 1 February 1917 (announced before the telegram broke; effective immediately) was already pushing American opinion toward war. The telegram, however, was the *concrete* and *unambiguous* evidence of German hostility — Germany had not just been sinking American ships through submarine recklessness, it had been *plotting* against the United States with a foreign power. The combination of submarine warfare and the telegram was enough.


The cryptographic break did not, on its own, bring the United States into the war. But it was the *most discrete* event in the chain — the event that converted "we should consider going to war" into "we must go to war." The leverage of cryptanalysis on geopolitical outcomes was, with the Zimmermann telegram, demonstrated at unprecedented scale.


## 6.6 The ADFGVX Cipher and Painvin's Break


The Zimmermann telegram was a *diplomatic* cryptanalytic event. The military side of WWI cryptography had its own dramas, and the most consequential was the breaking of the **ADFGVX cipher** — the German army's primary field cipher in 1918 — by the French cryptanalyst **Georges Painvin** in the spring of 1918.


The cipher itself was a clever combination of two classical techniques: a *Polybius square* (a substitution that converts each letter to a pair of symbols drawn from a fixed alphabet — in this case, the six letters A, D, F, G, V, X, chosen because they sounded distinct from each other in Morse code and were unlikely to be confused under noise) and a *columnar transposition* (the resulting string of pairs was written into a rectangle of fixed dimensions and read off in a permuted column order).


### Definition: ADFGVX Cipher


Encryption proceeds in two stages.


*Stage 1 (substitution)*. Arrange the 26 letters of the alphabet (plus the 10 digits, in the ADFGVX variant) into a 6 × 6 grid, with rows and columns labeled by the letters A, D, F, G, V, X. Each plaintext letter is replaced by the two letters at the intersection of its row and column. So the plaintext "ATTACK" becomes a string of 12 ADFGVX letters.


*Stage 2 (transposition)*. The Stage 1 output is written into a rectangular grid whose width is determined by the *transposition keyword*. The columns of the grid are then read off in alphabetical order of the keyword's letters (with ties broken by position).


The two keys — the 6 × 6 substitution grid and the transposition keyword — were both changed daily. The keyspace was very large (the 6 × 6 substitution alone had $36!$
The cipher was deployed in March 1918 to support the German Spring Offensive, the "Kaiserschlacht", Germany's last major attempt to win the war on the Western Front before American troops arrived in decisive numbers. The Germans needed secure tactical communications during the offensive. The ADFGVX cipher was their answer.


The French Bureau du Chiffre, under the direction of Major **François Cartier**, recognized the cipher as a serious problem from the moment it appeared in March 1918. Cartier assigned the problem to Painvin, his most brilliant cryptanalyst — a 32-year-old artillery captain seconded to the Bureau, who in civilian life had been a paleontologist. Painvin worked on the cipher essentially without sleep for several months. His method exploited the fact that the Germans, like all field operators under operational pressure, made mistakes — they sometimes encrypted closely related messages on the same day, with the same daily keys, allowing differential analysis. Painvin's most celebrated break, of the so-called "Radiogramme de la Victoire" of 1 June 1918, was decrypted within twenty-four hours of intercept and revealed German troop movements for the next phase of the offensive. The intelligence allowed the French to concentrate reserves at the right places. The German offensive failed within weeks.


Painvin's work is one of the great individual cryptanalytic achievements of the war. It reportedly cost him his health — he is said to have lost 15 kilograms during the months of work — but the result, by some Allied estimates, may have shortened the war by months. The ADFGVX cipher itself was eventually replaced by even more complex German systems, but by that point the Spring Offensive was spent and the strategic initiative had passed to the Allies.


### Common Misconception: "A complex-looking cipher is a strong cipher."


The ADFGVX cipher was visually impressive and combinatorially large — its full description fills several pages and its keyspace is enormous. None of this saved it from a determined adversary working under operational pressure. Painvin's break exploited not the cipher's structure per se but the *operational reuse* of daily keys across multiple related messages, plus the existence of cribs (predictable phrases at predictable positions in military traffic), plus his own extraordinary ingenuity.


This is the same lesson we saw with Mary's nomenclator in Chapter 3 and with the Black Chambers' routine cracking of homophonic ciphers in Chapter 4: visual complexity and large keyspaces are *necessary but not sufficient* conditions for cryptographic security. The cipher must also resist the structural attacks that an analyst can devise, and it must resist them under realistic operational conditions where operators make mistakes, reuse keys across related messages, and produce cribs.


Modern cryptography addresses this lesson by *adversarial security analysis*: a cipher is published openly, attacked by the global cryptanalytic community for years, and accepted only after surviving determined attack. The ADFGVX cipher had no such open analysis; it went from design directly to deployment, with no community of attackers between the German cryptographers who designed it and the French cryptographer who broke it. Painvin's Bureau colleagues did not have the luxury of pre-deployment analysis. Modern systems do not have this excuse.


## 6.7 The Institutional Lessons of Room 40


Room 40 grew, between 1914 and 1918, from a small ad-hoc operation into the most important cryptanalytic agency in the world. Several institutional lessons from its development would shape every subsequent cryptanalytic agency.


**Recruit broadly**. Hall recruited mathematicians (most famously the future Cambridge professor Frank Adcock, who was actually a classicist, but the principle is illustrative), classicists (Reverend Montgomery, who broke the Zimmermann telegram), linguists, naval officers, and even concert pianists (whose ear for pattern proved valuable). The breadth of recruitment foreshadowed Bletchley Park's similar policy in WWII (Chapter 7) and remains a feature of modern signals intelligence agencies.


**Centralize traffic, decentralize analysis**. Room 40 collected all intercept traffic centrally and routed it to specialized sections (diplomatic, naval, U-boat operations) for analysis. This allowed cross-correlation across traffic types and prevented the analytic bottlenecks that would have arisen if individual sections had to manage their own collection.


**Protect sources at all costs**. Hall's handling of the Zimmermann telegram is the foundational example of the principle that the *cryptanalytic capability* is more valuable than any single intelligence product. Modern agencies operate on the same principle.


**Integrate with operations**. Room 40 was part of the Admiralty, not a standalone agency; its analysts worked alongside operations officers, and intelligence flowed quickly from analysis to action. This integration was a key reason for Room 40's effectiveness during the U-boat campaigns of 1916–1918, where decrypted U-boat position reports allowed the Royal Navy to redirect convoys and reduce shipping losses. The same integration principle would later underpin Bletchley Park's role in the Battle of the Atlantic.


These lessons institutionalized the model that would carry through to GCHQ, the NSA, and their global peers. Room 40 was disbanded after the war as part of general demobilization, but its institutional knowledge survived in successor offices and was reactivated for WWII as Bletchley Park (Chapter 7).


## 6.8 Code: The ADFGVX Cipher


Here is the ADFGVX substitution stage in Python. The transposition stage is left as an exercise; the substitution alone is enough to see the cipher's structure.


```
ADFGVX_LABELS = "ADFGVX"


def make_polybius_square(keyword):
    """Build a 6x6 Polybius square from a 36-character keyword
    (A-Z plus 0-9). The keyword determines the order of letters
    in the square."""
    if len(keyword) != 36 or len(set(keyword)) != 36:
        raise ValueError("Keyword must be 36 distinct characters.")
    return {
        keyword[r * 6 + c]: ADFGVX_LABELS[r] + ADFGVX_LABELS[c]
        for r in range(6) for c in range(6)
    }


def adfgvx_substitute(plaintext, square):
    """Replace each plaintext character with its two-letter code."""
    return ''.join(square[ch] for ch in plaintext.upper() if ch in square)


# Example
keyword = "BTALPDHOZKQFVSNGJCUXMREWY1234567890I"  # 36 distinct chars
square = make_polybius_square(keyword)
print(adfgvx_substitute("ATTACKATDAWN", square))
```


The transposition stage is a routine implementation of column-permuted writing-and-reading; we leave it to Application Problem Q3 below.


A modern implementation, of course, would not stop at ADFGVX — it would use AES-GCM (Chapter 9) and would be safe by default. The point of the exercise is to see how a 1918 cipher was constructed; the lesson is that even a thoughtfully constructed classical cipher could not survive a determined analyst with cribs and key reuse.


## 6.9 Exercises


### Concept Check


**Q1.** What was the Zimmermann telegram, and what was its political effect on the United States?


Hint
A German offer of an anti-American military alliance.


**Answer:**


The Zimmermann telegram was a diplomatic cable sent by German Foreign Minister Arthur Zimmermann on 16 January 1917 from Berlin to the German minister in Mexico City, via the German embassy in Washington. It proposed that, if the United States entered the European war on the Allied side, Germany and Mexico should ally against the U.S.; in return, after Allied defeat, Mexico would receive back the territories of Texas, New Mexico, and Arizona. It also suggested that Japan might be drawn into the alliance.


The telegram was intercepted and decrypted by British naval intelligence (Room 40), passed to the U.S. government in late February 1917 with careful source protection, and released to the U.S. press on 1 March 1917. Combined with Germany's resumption of unrestricted submarine warfare on 1 February 1917, the telegram converted American public opinion toward war within a few weeks. President Wilson sought a declaration of war from Congress on 2 April 1917, and the declaration followed on 6 April. American troops began arriving in France in the summer of 1917 and contributed decisively to the Allied victory in 1918.


The telegram is often cited as the single intelligence event with the largest geopolitical consequence in the period before WWII. The cryptanalytic break was not the only cause of American entry into the war, but it was a *concrete* and *unambiguous* event that crystallized opinion in a way that the more diffuse evidence of German hostility had not.


**Q2.** What was Room 40, and how did it differ institutionally from the British Deciphering Branch that had been dismantled in 1844?


Hint
Room 40 was a wartime, naval-affiliated, technically advanced operation.


**Answer:**


**Room 40** was the British naval intelligence cryptanalytic office during World War I, operating from the Old Admiralty building in London under the direction of Captain Reginald Hall. It was founded in late 1914, grew to about a hundred analysts by 1916, and was responsible for breaking German diplomatic and naval ciphers throughout the war. Its most famous decryption was the Zimmermann telegram in early 1917.


It differed from the **British Deciphering Branch** of the Post Office (the 18th- and 19th-century state-cryptanalytic office, dismantled in 1844 after the Mazzini affair, Chapter 4) in several institutional respects:


- **Wartime urgency**: Room 40 was created for and operated under wartime urgency; its activities were largely insulated from the kind of public scrutiny that had destroyed the Deciphering Branch.
- **Naval affiliation**: Room 40 was part of the Admiralty, not the civilian Post Office, and reported through the military chain of command. This gave it operational protection from civilian political reform.
- **Technical sophistication**: Room 40 worked on the much more demanding ciphers of the early 20th century — telegraphic codebooks with superencipherment, and from 1917 the early electromechanical cipher machines — using methods from mathematics and signals analysis that did not exist in the Deciphering Branch's era.
- **Recruited workforce**: Room 40 deliberately recruited from universities and from the broader intellectual class, building a professional staff with diverse backgrounds. The Deciphering Branch had been a small civil-service office staffed by career clerks.


Room 40 was disbanded after the war but its institutional knowledge survived in successor offices and was reactivated as **Bletchley Park** in 1939 (Chapter 7), which in turn became **GCHQ** after WWII. The Deciphering Branch had no such succession; its closure in the 1840s left a sixty-year institutional gap. Room 40's wartime success reversed this institutional history and established a continuous British cryptanalytic agency that has now operated continuously for over a century.


**Q3.** Explain Hall's source-protection strategy for the Zimmermann telegram. Why was it necessary, and what does it teach about the management of cryptanalytic intelligence in general?


Hint
Direct attribution to British cryptanalysis would have caused the Germans to change their codes.


**Answer:**


Hall's strategy was to attribute the British acquisition of the Zimmermann telegram to a *non-cryptanalytic* source — a corrupt or compromised insider at the Mexican telegraph office. The story Hall presented to the United States was that British agents in Mexico City had obtained the telegram via the Mexican commercial telegraph network, and had decrypted it from an older German diplomatic code that was already known to be partly compromised. The actual interception (Room 40's tap on the Berlin-to-Washington cable) and the actual decryption (Room 40's substantial dictionary for Code 0075) were concealed.


The strategy was *necessary* because attributing the decryption to British cryptanalytic capability would have caused the Germans to change Code 0075 — and possibly to overhaul their entire diplomatic cryptographic system. Britain would have lost its window into German diplomatic communications for the remainder of the war. The intelligence value of the Zimmermann telegram, large as it was, was not worth the loss of ongoing decryption capability. By providing a plausible alternative source, Hall preserved both the immediate intelligence value (the telegram brought the U.S. into the war) and the ongoing cryptanalytic capability (Room 40 continued reading German traffic for the rest of the war).


The general lesson is the principle of **source protection** in cryptanalytic intelligence: the *capability* is almost always more valuable than any single *product*, and intelligence services routinely sacrifice the immediate operational use of a decryption in order to preserve the underlying capability. Bletchley Park applied the principle on an industrial scale (Chapter 7); the NSA in the modern era applies it under the name *parallel construction* (where intelligence-derived information is laundered through apparently independent investigative chains for use in court). The principle is one of the deepest in intelligence tradecraft and has been operative continuously since at least Walsingham's time (Chapter 3).


**Q4.** Describe the two stages of the ADFGVX cipher and explain why the cipher's large keyspace did not save it from Painvin's break.


Hint
Substitution then transposition; large keyspace is necessary but not sufficient for security.


**Answer:**


The **ADFGVX cipher** combines two stages.


*Stage 1 (substitution)*: Each plaintext character is replaced by a two-letter code using a 6 × 6 Polybius square indexed by the letters A, D, F, G, V, X. The square's contents are determined by a daily key (a 36-character permutation of the alphabet plus digits). The plaintext is converted into a string of ADFGVX letters of double the length.


*Stage 2 (transposition)*: The Stage-1 output is written row-by-row into a rectangular grid whose column count is determined by a daily transposition keyword. The columns are then read off in alphabetical order of the keyword's letters, producing the final ciphertext.


The keyspace was very large: the 6 × 6 substitution alone had $36! \approx 10^{41}$
Painvin's break exploited not the cipher's keyspace but its **operational weaknesses**. The Germans, under the pressure of supporting the Spring Offensive of 1918, encrypted multiple related messages with the same daily keys; this allowed Painvin to compare ciphertexts of related plaintexts and isolate the transposition pattern. He also exploited *cribs* — predictable phrases at predictable positions in standard military traffic (e.g. unit identifications, time and date stamps, standard salutations). Once he had a working partial transposition, he could reduce each daily ciphertext to its underlying ADFGVX substitution and attack the substitution by frequency analysis on the bigram pairs.


The general lesson is that **cryptographic strength depends on more than keyspace size**. A cipher must also resist:


- *Structural attacks* that exploit specific properties of the cipher (Painvin's transposition reconstruction).
- *Operational attacks* that exploit reuse of keys across related messages.
- *Crib attacks* that exploit predictable plaintext fragments.


The ADFGVX cipher's large keyspace did not save it from a determined analyst working with cribs and operational reuse. Modern ciphers are designed with all three of these attack classes in mind, and the design discipline — published cipher, open analysis, years of attack survival — that produces modern ciphers like AES is the institutional response to the kind of failure that Painvin exploited. Mary Stuart's nomenclator (Chapter 3) failed for similar reasons; the lesson is now over four hundred years old and is still routinely re-learned by cipher designers who skip the open-analysis step.


### Application Problems


**Q1.** Suppose you are running a wartime cryptanalytic agency. You have just decrypted a foreign cable that proves the foreign government is plotting an attack on your country in three days. If you reveal the decryption to your military leadership, they can prevent the attack — but the foreign government will deduce that your cryptanalytic capability is real and will change their codes. Discuss the trade-offs and propose a strategy.


Hint
Source protection vs immediate operational need.


**Answer:**


The trade-off is between *immediate operational benefit* (preventing the attack) and *long-term cryptanalytic capability* (continuing to read foreign traffic). Both are real and substantial; the right balance depends on:


- **Magnitude of the attack**. If the attack would cause massive losses (Pearl Harbor scale), the immediate operational need probably outweighs the loss of cryptanalytic capability. If the attack is small or symbolic, the capability is more valuable and should be preserved.
- **Future value of the capability**. If the codebreak is your only window into the foreign government's communications, losing it is catastrophic; if you have multiple windows or expect the foreign government to change codes soon anyway, losing this one is less damaging.
- **Plausibility of alternative sources**. If you can construct a plausible alternative explanation for your knowledge of the attack (a tip-off from an agent, a chance observation, a public source that pointed in the right direction), you can act on the intelligence while protecting the source. If no such alternative exists, you face a stark choice.


A reasonable strategy combines several elements:


1. *Construct cover.* Identify or create a plausible alternative source for the intelligence. Was there an agent in the foreign government who could plausibly have leaked it? A neutral third country whose intelligence services might have shared the information? A press leak that could have alerted observers to the plotting? Build the cover story.
2. *Selective disclosure.* Tell only the operations officers who absolutely need to know, and brief them with the cover story. Don't write the true source into operational orders or planning documents.
3. *Conditional action.* If possible, take *defensive* preparations (move forces to better positions, raise readiness levels) that do not require attribution. Reserve overt counterattack for after the foreign government's first move, when defensive action is justified by the attack itself rather than by foreknowledge.
4. *Plan for capability loss.* If you believe the foreign government will eventually deduce the source despite your cover, prepare for the loss in advance: identify their likely next cipher, position cryptanalysts to attack it quickly, and minimize the operational disruption from the transition.


The historical precedents are instructive. Pearl Harbor (1941) is the canonical case where the U.S. arguably had cryptanalytic intelligence that should have prevented the attack but failed to act on it in time, partly due to source-protection concerns and partly due to organizational confusion. Coventry (1940) is the (apocryphal) case where the British supposedly let a German bombing raid proceed in order to protect ULTRA — a story with no documentary basis but that captures the kind of trade-off intelligence services face. Midway (1942) is the case where the U.S. Navy successfully used Magic decryptions to ambush the Japanese fleet while preserving the source by attributing the intelligence to a chance reconnaissance flight.


The general principle: source protection is paramount, but it is not absolute. Single events of overwhelming consequence can justify the loss of the capability; the threshold is high but not infinite. Real intelligence services live with this trade-off as a continuous operational concern.


**Q2.** A two-part code (used in Code 0075 and similar diplomatic codes) uses different orderings for encoding and decoding, while a one-part code uses the same ordering for both. Explain how the two-part structure makes cryptanalysis significantly harder, and why two-part codes were standard in major-power diplomatic services by 1914.


Hint
With a one-part code, knowing one entry tells you something about its neighbors.


**Answer:**


A **one-part code** assigns code groups in alphabetical (or some other systematic) order: ABANDON might be code 1234, ABATE might be code 1245, ABBREVIATE might be code 1256, and so on. Once an analyst recovers a few entries, the surrounding entries can be guessed by interpolation: if code 1234 = ABANDON and code 1256 = ABBREVIATE, then codes between them probably correspond to words alphabetically between them. The one-part structure provides the analyst with strong inferences from any partial recovery.


A **two-part code** assigns code groups *randomly* in the encoding direction: ABANDON might be 1234, ABATE might be 7891, ABBREVIATE might be 4567 (no relationship between numerical neighbors and alphabetical neighbors). For decoding, the codebook holder maintains a *separate*, alphabetically-sorted reverse dictionary: code 1234 → ABANDON, code 1235 → MILITARY, code 1236 → ATTACK, etc. The two dictionaries together support encoding (look up the word in alphabetical order, find the random code) and decoding (look up the code in alphabetical order, find the word). The encoder and decoder must share both dictionaries.


The cryptanalytic disadvantage of the two-part code is that **partial recovery does not help interpolate the rest**. Knowing that code 1234 = ABANDON tells you nothing about what code 1235 means, because the codebook ordering is random. The analyst must recover each entry independently, typically through context and statistical analysis of the traffic. For a 10,000-entry codebook, this is a much larger reconstruction task than for a one-part code with the same number of entries.


Two-part codes were standard in major-power diplomatic services by 1914 because they were known (since at least the late 19th century) to provide significantly more cryptanalytic resistance than one-part codes, at the modest operational cost of maintaining two dictionaries instead of one. The cost of maintaining the two dictionaries was tractable for diplomatic services that already operated formal cipher offices with trained clerks; the security benefit was substantial. By 1914 every major diplomatic service had moved to two-part codes for important traffic.


The Allied break of Code 0075 took years of accumulated traffic analysis precisely because of the two-part structure. Room 40's success was partly due to the volume of intercepts they had over years (which, even with random codebook ordering, eventually allowed reconstruction of most entries by context) and partly due to the eventual capture or compromise of partial codebooks from various sources. The two-part structure delayed but did not prevent the break.


**Q3.** Implement the transposition stage of the ADFGVX cipher in Python. Given a string of ADFGVX letters and a transposition keyword, write the string into a rectangle of width equal to the keyword length, then read the columns in alphabetical order of the keyword's letters.


Hint
Use sorted() with a key function to get the column reading order.


**Answer:**


```
def adfgvx_transpose_encrypt(stage1_output, transposition_keyword):
    """Apply the transposition stage of ADFGVX.
    Write stage1_output row-by-row into a grid of width len(keyword);
    read columns in alphabetical order of keyword letters (ties broken
    by original column position)."""
    width = len(transposition_keyword)
    # Pad to a complete rectangle if needed
    if len(stage1_output) % width != 0:
        stage1_output = stage1_output + 'X' * (width - len(stage1_output) % width)
    # Build the grid as a list of rows
    rows = [stage1_output[i:i + width] for i in range(0, len(stage1_output), width)]
    # Determine the reading order of columns
    indexed_keyword = list(enumerate(transposition_keyword))
    reading_order = [pos for pos, _ in sorted(indexed_keyword, key=lambda x: (x[1], x[0]))]
    # Read each column in the determined order
    ciphertext = []
    for col in reading_order:
        for row in rows:
            ciphertext.append(row[col])
    return ''.join(ciphertext)


# Example: 12-character ADFGVX string, keyword "WAR" (width 3)
stage1 = "ADFGVXADFGVX"
keyword = "WAR"
print(adfgvx_transpose_encrypt(stage1, keyword))
# Reading order: A=position 1, R=position 2, W=position 0
# Columns in reading order: 1, 2, 0
# Column 1: D G D G  Column 2: F X F X  Column 0: A A A A
# Ciphertext: DGDG FXFX AAAA -> "DGDGFXFXAAAA"
```


To decrypt, the receiver needs the same keyword (so the same column reading order), inverts the column ordering (reading order → original positions), reconstructs the grid by writing the ciphertext back into columns in the inverse order, and reads the rows for the Stage-1 output. The reverse operation is left to the reader as a small additional exercise; it is a routine inversion of the encrypt function.


A working full ADFGVX implementation (Stage 1 substitution + Stage 2 transposition) is about 50 lines of Python and is a classical exercise in any cryptography course. It is also a small monument to a cipher that, despite its visual complexity and large keyspace, fell to a determined analyst in months under operational pressure. The lesson — that security against a determined adversary requires more than keyspace size — was paid for in 1918 with the lives of many German soldiers in the failed Spring Offensive.


### Think Deeper


**Q1.** The Zimmermann telegram is one of the few cryptanalytic events in history whose direct geopolitical consequence is undisputed. Compare its impact with two other cryptanalytic events from this book (Mary Queen of Scots, Chapter 3; or look ahead to Bletchley Park's WWII work in Chapter 7). What pattern do you see in *when* cryptanalysis has decisive geopolitical effect?


**Discussion:**


The three events have different scales and different mechanisms but share some common features.


**Mary Queen of Scots (1586)**: a single decrypted letter directly determines the fate of one head of state. Geopolitical consequence is significant (it consolidates Elizabeth's reign and weakens Catholic opposition in England) but bounded; the decryption affects one person's life and one political outcome.


**Zimmermann telegram (1917)**: a single decrypted telegram brings a major neutral power into a world war. Geopolitical consequence is enormous; the U.S. entry is generally credited with deciding the war's outcome, with millions of lives at stake.


**Bletchley Park / Enigma (1939–1945)**: a continuous stream of decryptions over six years contributes to Allied victory in WWII. Geopolitical consequence is foundational; some estimates suggest the war was shortened by 2–4 years, with corresponding consequences on the order of 10–20 million lives.


The pattern: cryptanalysis has decisive geopolitical effect when (a) the decrypted material reveals the *intentions* of an actor whose intentions matter at strategic scale, (b) the timing allows the receiving party to act on the intelligence in a way that shapes the outcome, and (c) the receiving party is *politically capable* of acting (has the institutional flexibility to convert intelligence into action quickly).


The Zimmermann telegram had all three: the German offer to Mexico was a strategic-scale revelation; the timing (early 1917) coincided with American political reconsideration of neutrality; Wilson and the U.S. political system were capable of converting the intelligence into a war declaration within weeks. Mary's letters had (a) but not (b) or (c) at strategic scale — Walsingham's exploitation was tactical (kill Mary) rather than strategic. Bletchley Park had all three but at sustained operational tempo rather than discrete events.


The pattern suggests that single-event cryptanalytic interventions with geopolitical scale are rare; most cryptanalytic intelligence accumulates incrementally and shapes decisions at the margin. The Zimmermann telegram is the clearest single-event case in the historical record, and its uniqueness is part of why it is so often invoked in discussions of intelligence's geopolitical impact.


**Q2.** The ADFGVX cipher's failure illustrates that complex-looking ciphers can still fall to determined cryptanalysis. Compare this with the modern AES cipher, which has resisted serious attack for over twenty years. What structural and institutional differences explain the difference in outcomes?


**Discussion:**


The structural and institutional differences are profound and worth laying out.


**Structural differences**:


- AES is a *block cipher* with a carefully designed nonlinear substitution layer (the S-box) and a strong diffusion layer. The S-box is constructed from algebraic operations in a finite field, with provable resistance to differential and linear cryptanalysis. The cipher's design was the result of decades of academic study of block-cipher design, drawing on the lessons of DES (Chapter 9) and its analyses.
- ADFGVX is a hand-cipher with a Polybius substitution and a columnar transposition. Both components were classical techniques known to be individually weak; the combination provided some additional security but not enough to resist sophisticated attack. The cipher had no published analytic foundation; it was designed by German military cryptographers in 1918 with the expectation that the combination would be hard to break, but without the formal techniques (differential cryptanalysis, linear cryptanalysis) that did not yet exist.


**Institutional differences**:


- AES was selected through an *open competition* sponsored by NIST from 1997 to 2001. Fifteen candidate ciphers were submitted by international teams; the candidates were analyzed by the global academic cryptanalytic community for years; weaknesses (including some mathematical attacks that did not directly threaten the candidates but that informed the analysis) were published openly; the winner (Rijndael, designed by Joan Daemen and Vincent Rijmen of Belgium) was selected partly because it survived more attack than the others. This process was the deliberate institutional response to the lessons of cryptographic failure throughout the 20th century.
- ADFGVX was designed by the German military, deployed within months, and never published or analyzed externally. The first analyst to seriously attack it was Painvin, working under wartime conditions in Paris with a few months of available time. There was no community of analysts; there was no time for analysis before deployment; there was no opportunity to identify and fix weaknesses before enemies exploited them.


**The key lesson**: modern cryptography's security is *institutional* as much as *mathematical*. AES is strong not just because Joan Daemen and Vincent Rijmen are clever (they are) but because hundreds of cryptanalysts have attacked it for two decades and not found a serious weakness. ADFGVX was weak not just because its design was inferior but because no one had a chance to attack it before it was deployed. The institutional discipline of open analysis, sustained over years, is the most important contribution of late 20th century cryptography to the discipline. We will see this in detail in Chapter 9 (the AES competition) and Chapter 16 (the NIST PQC competition, which followed the same model for post-quantum candidates).


The general lesson for the engineer: do not invent your own cipher, do not deploy a cipher that has not been openly analyzed for years, and do not trust a cipher whose security rests on the obscurity of its design. The engineering principle is *Kerckhoffs's principle* (Chapter 1) raised to the institutional level. Modern cryptography has internalized this principle to a degree that 1918 German military cryptographers could not.


**Q3.** Painvin's break of ADFGVX was a heroic individual achievement, conducted under extreme time pressure, that may have shortened the war by months. Modern cryptanalysis is conducted by large institutional teams with industrial computing resources. Has the *individual* still has a role to play in cryptanalysis, or has cryptanalysis become entirely an institutional discipline?


**Discussion:**


Both individuals and institutions continue to matter, but the balance has shifted significantly toward institutions.


**The institutional contribution dominates** for the routine work of large-scale cryptanalysis. Modern signals-intelligence agencies maintain teams of hundreds or thousands of analysts, with industrial computing resources (the NSA is widely believed to operate the largest supercomputer installation in the world); the routine work of breaking deployed protocols, analyzing intercepted traffic, and maintaining decryption capabilities for legacy ciphers is institutional. Academic cryptanalytic groups at major universities also operate as small institutions, with grad students and postdocs working under faculty direction; the most important academic results are typically the products of multi-year collaborations rather than individual heroics.


**The individual still matters** for the moments of structural insight that open new attack avenues. The work of Eli Biham and Adi Shamir on differential cryptanalysis (1990, Chapter 9), Don Coppersmith's contributions to lattice cryptanalysis (1990s, Chapter 16), Daniel Bernstein's continuous critical work on protocol security (2000s–present), Joan Daemen and Vincent Rijmen's design of AES (1998–2000) — these are individual or small-team contributions whose impact is foundational. Even within large institutional cryptanalytic agencies, the biggest breakthroughs are typically attributed to small teams of exceptional individuals.


The rough division of labor in modern cryptanalysis is: **institutions do the volume work and provide the resources; individuals find the structural insights that give the institutions new capabilities**. A new cryptanalytic technique published by a single brilliant academic can become, within months, the basis of a large institutional cryptanalytic program; a deep mathematical idea found by a graduate student can shape what the NSA computes for the next decade. Painvin's role in 1918 is a smaller-scale ancestor of this pattern. He was a single brilliant individual operating with very limited resources, and his ideas had institutional consequences (the French Bureau du Chiffre's exploitation of his work shaped Allied operations for the closing months of the war).


So the modern equivalent of Painvin is not extinct; he or she might be a graduate student at Stanford, or a researcher at Microsoft Research, or, perhaps still, a young analyst at GCHQ or the NSA whose name will not be public for decades. The individual contribution has shifted from the operational tempo (where institutions now dominate) to the structural-insight tempo (where individuals still routinely find ideas that change what institutions can do). Both kinds of contribution are necessary, and the field would be much weaker without either.


## Chapter Summary


**World War I** was the war in which cryptography became *industrial*. The volume of telegraph and radio traffic exploded; the cryptanalytic apparatuses on both sides scaled to match; and the consequences of cryptographic events scaled with them. The war's most consequential cryptanalytic event was the **Zimmermann telegram** of January 1917 — a German offer of an anti-American military alliance with Mexico, intercepted and decrypted by **Room 40** in London, transmitted to the United States with careful source protection by Captain Reginald **Hall**, and used to bring the United States into the war within weeks of its public release. The cryptographic break was not the only cause of American entry, but it was the most discrete and unambiguous event in the chain.


The decryption itself was the work of Reverend William **Montgomery** and Nigel **de Grey**, working from Room 40's substantial existing dictionary for the German diplomatic Code 0075. The cipher was a two-part codebook with superencipherment, considered very strong in its day; it fell to Room 40's accumulated work on previous intercepts plus the *Magdeburg* codebook captured by the Russians in 1914. Hall's source-protection strategy — attributing the British acquisition of the telegram to a Mexican telegraph leak rather than to British cryptanalysis — preserved the underlying capability for the rest of the war and is a textbook example of intelligence tradecraft.


The military side of WWI cryptography produced the **ADFGVX cipher** (German army, 1918), a combination of Polybius substitution and columnar transposition that was visually impressive and had a very large keyspace. The French cryptanalyst **Georges Painvin** broke the cipher under field conditions in spring 1918, exploiting operational reuse of daily keys and predictable cribs in military traffic. His most famous decryption (the "Radiogramme de la Victoire" of 1 June 1918) revealed German troop movements during the Spring Offensive and contributed to the failure of that offensive — possibly shortening the war by months.


We met the recurring themes **B** (the lineage of state cryptanalytic apparatuses, here in Room 40 as the institutional ancestor of GCHQ) and the broader pattern of how cryptanalysis-driven intelligence shapes geopolitical outcomes at strategic scale. We previewed several themes that will reappear in later chapters: the **source-protection** doctrine that would be applied at industrial scale by Bletchley Park (Chapter 7); the **adversarial security analysis** discipline whose absence doomed ADFGVX and whose presence makes modern AES robust (Chapter 9); and the **institutional vs. individual** balance in modern cryptanalytic work that began to crystallize in WWI and matured through Bletchley Park into the modern signals-intelligence agencies.


In Chapter 7, we will see WWII cryptography at its absolute peak: the **Enigma machine**, the Polish mathematicians who first cracked it, and **Bletchley Park** — the largest, most consequential, and most thoroughly classified cryptanalytic operation in history.

© Socratopia — socratopia.app← PreviousTelegraph and the One-Time PadNext →Enigma and Bletchley Park•*Painvin cracked the ADFGVX cipher under live battlefield pressure — want to try building out the transposition stage of that cipher together and see where the weaknesses hide?

Download FreeSocratopia · No reading required · No language barrier