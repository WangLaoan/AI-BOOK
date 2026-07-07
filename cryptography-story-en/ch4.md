# Chapter 4: The Black Chambers


For most of European history, what looked from the outside like an orderly postal service (diplomatic dispatches between ambassadors, letters of credit between merchants, the routine correspondence of European monarchs) was quietly, on the inside, a cryptographic battlefield. In Vienna, in Paris, in Versailles, in St Petersburg, in London, governments operated specialized offices whose job was to intercept the diplomatic mail of every other government, decrypt it, copy it, reseal it, and forward it on with such craft that the recipients suspected nothing. These offices were called, in German, *Kabinets-Kanzleien* — cabinet chanceries. In French they were *cabinets noirs*. In English we call them, with their continental name half-translated, **Black Chambers**.


The greatest of them, and the one that became the model for the others, was the Vienna **Geheime Kabinets-Kanzlei**, founded informally under Leopold I in the late 17th century and formalized under Maria Theresa in the 1740s. By 1750 it employed about ten people and was processing every diplomatic letter that passed through Vienna's central post office. Its workflow was a marvel of bureaucratic efficiency, refined over generations into a small choreography that could open, copy, decrypt, recover, and reseal a diplomatic dispatch in well under three hours: fast enough that the courier did not notice the delay.


This chapter is about that institution: what it did, how it did it, why it mattered, and what its descendants look like in our own era. Walsingham's small operation against Mary Stuart (Chapter 3) was the *first sketch* of state cryptanalysis in the English-speaking world. The Black Chambers were the *industrialization* of the same idea — the moment when state cryptanalysis stopped being a matter of one Phelippes in one Walsingham's office and became a permanent bureaucratic function staffed, funded, and refined across reigns. Every modern intelligence agency descends from this lineage. The NSA at Fort Meade is the Vienna *Kabinets-Kanzlei* at scale.


## 4.1 Why Postal Interception?


Before we follow the workflow into the Vienna chamber, ask why a state in 1750 would invest in interception at all. The answer reveals something about the nature of diplomacy in the early-modern period that does not always survive into the popular memory.


European diplomacy from roughly 1648 (the Peace of Westphalia, which established the principle of resident embassies) onward was conducted predominantly by **letter**. Ambassadors stationed at foreign courts wrote regular dispatches back to their home governments, weekly or more often, describing the political situation, reporting overheard remarks at receptions, summarizing audiences with the host monarch, transmitting orders received, and asking for guidance. The letters traveled by courier (sometimes a personal employee of the embassy, more often the regular postal service of the host country). They were the lifeblood of foreign policy. To know what the foreign ambassador was telling his home government, and what his home government was telling him, was to know the strategic intentions of the foreign power.


Governments understood this. They knew their letters were vulnerable, and they encrypted them: every diplomatic service of the period maintained ciphers, codebooks, and key changes for its embassy traffic. They also understood that *other* governments' letters were vulnerable in the same way and were waiting to be read. The investment in cryptanalytic capacity was, by 1700, a standard part of the apparatus of statecraft. It was as expected as a treasury or an army. Vienna led; Paris was close behind; Versailles, London, St Petersburg, and Stockholm all maintained substantial Black Chambers; the smaller German and Italian states ran proportionally smaller ones.


The volume was substantial. Vienna in the 1750s processed somewhere between 80 and 100 letters per day on average — every diplomatic letter that passed through the Vienna mail. Some were copied entire and forwarded with decryptions to the Empress's foreign-policy advisors; others, judged uninteresting, were quickly resealed and sent on. Over a year this came to perhaps 25,000 letters opened, of which a few thousand were judged worth full cryptanalytic attention. The Empress's morning briefing routinely included intercepted summaries of what the French, Prussian, and Russian ambassadors had reported home overnight.


This is **strategic surveillance**, conducted at industrial scale, on the diplomatic correspondence of every major European power, by every major European power, simultaneously, for at least 150 years. The modern internet's traffic-analysis programs — which we will meet again in Chapter 17 — are the direct descendants. The *technology* is utterly different (a Vienna postal clerk vs a fiber-optic tap in Bude); the *institutional logic* is identical.


## 4.2 The Vienna Workflow


The Vienna *Kabinets-Kanzlei* operated on a schedule built around the post-office routine. Diplomatic letters arrived at the central post office in batches, several times a day. By prior arrangement with the postmaster — codified in 1742 by an internal regulation that survives in the Austrian state archives — the postmaster set aside the diplomatic batch and delivered it directly to the *Kabinets-Kanzlei* rather than putting it into the public delivery rotation.


The chamber took possession at 7 a.m. in summer, 8 a.m. in winter. The seven-stage workflow that followed had been refined into a small ceremony.


**Stage 1: Inventory.** A clerk catalogued the letters by sender, recipient, point of origin, and apparent weight and thickness. Letters from particular senders — the French and Prussian ambassadors, in the 1740s and 1750s — went to the front of the queue. Routine commercial correspondence went to the back, often to be resealed unopened.


**Stage 2: Opening.** The chamber's most skilled operatives were the *Lösematter* — "loosener-people," the seal-openers. The standard technique was to apply gentle steam from a small kettle, just enough to soften the wax seal without melting it, and then to pry the seal up using a thin blade slipped between the seal and the paper. A skilled Löser could open a wax seal in under a minute and leave it intact enough to be reapplied at the end of the process with no visible disturbance. For double-sealed letters, where the writer had used wax both inside and outside an outer wrapper, the technique was the same but slower; for letters with elaborate impressed signets, the chamber kept a small library of replicated signets so that any disturbance to the original could be repaired with a fresh impression in matching wax.


**Stage 3: Copying.** Once open, the letter went to the *Schreiberei*, the writing room, where a team of fast copyists transcribed the entire contents word for word. Vienna employed about a dozen copyists in the 1750s, working in pairs (one reading aloud, one writing), and could produce a complete copy of a typical four-page letter in perhaps fifteen minutes. The copy went to the cryptanalysts; the original went back to the resealing room.


**Stage 4: Resealing.** The original was resealed with the same wax (warmed gently from the underside), the same impression, and the same exterior creases. The resealed letter went back to the postmaster within the chamber's standing window — typically by 10 or 11 a.m. — to be inserted into the regular delivery flow. Couriers waiting for diplomatic mail at the post office collected their letters as if no diversion had happened. The delay was at most three hours; on a fast day, two.


**Stage 5: Cryptanalysis.** The copy went to the cryptographic section, where it was logged by sender and date and matched against the chamber's existing analytic file for that sender. Most major diplomatic services kept their ciphers in use for years, sometimes decades, between major changes. Vienna had complete or near-complete solutions to the working ciphers of all of its major rivals at any given moment, and a freshly intercepted letter could often be decrypted in under an hour by a clerk simply applying the known key. New ciphers (when they appeared) went to the chamber's senior cryptanalysts, who attacked them with frequency analysis, with crib-based attacks (guessing the standard salutation and signature lines, which were highly stereotyped in diplomatic correspondence and provided abundant cribs), and with comparison to known traffic from the same sender in the previous cipher.


**Stage 6: Translation and analysis.** The decrypted plaintext was translated into German if necessary (most diplomatic correspondence was in French, the lingua franca of 18th-century European diplomacy; some was in Latin, Italian, or other languages depending on origin). The translated decryption was forwarded to the *Staatskanzlei*, the state chancery, where senior officials selected items for the Empress's morning briefing.


**Stage 7: Filing and follow-up.** The decryption and original-language copy were filed in the chamber's analytic file for that sender, indexed, and used to refine the chamber's understanding of the sender's cipher and habits. Particularly telling letters were sometimes flagged for *exploitation* — a foreign-policy action by Vienna, in response to the intelligence, that would be most useful when the foreign government did not yet know its dispatch had been read. Vienna was excellent at this kind of slow exploitation, in which the source of the intelligence was hidden behind weeks of indirection.


The whole workflow was so rehearsed by the 1750s that interruptions were rare. New cryptanalysts joined the chamber as apprentices and learned by watching. Senior chamber chiefs served for decades. The institution had an institutional memory that no individual cryptanalyst could match: a cipher that had defeated a single Phelippes in 1586 might fall, in 1750, to a Vienna clerk who happened to know that the same key signature had appeared in Saxon dispatches four years earlier. Continuity of records across decades was as much a cryptanalytic asset as any individual's brilliance.


## 4.3 The Ciphers Being Read


What kinds of ciphers were the Black Chambers reading? Mostly they were nomenclators, of the kind we met in Chapter 3, but vastly more elaborate than Mary's. An 18th-century French diplomatic nomenclator might have:


- 26 (or more) symbols for letters of the alphabet, sometimes with multiple symbols per letter (so that the most common letters could be encrypted by any of several different symbols, partially hiding their frequency).
- 500 to 2,000 codebook entries for words, names, and short phrases.
- A handful of nulls (meaningless symbols inserted to disrupt analysis).
- Conventions for inserting numbers, dates, and proper names.


Some used **homophonic substitution** — multiple cipher symbols for each plaintext letter, with the most common letters (E, S, A in French) getting the most homophones. This is a real improvement on simple monoalphabetic substitution, because it actively flattens the frequency distribution: an analyst counting the most common cipher symbols sees several mid-frequency symbols rather than one dominant one. But the analyst can compensate by counting *combinations* of symbols, by identifying which symbols always cluster with which (homophones for the same letter tend to behave the same in their neighbors), and by exploiting the codebook entries (which leak when they appear in identifiable contexts). The Vienna chamber broke homophonic ciphers routinely.


A few states attempted **polyalphabetic** ciphers (Vigenère and its variants, Chapter 2) for diplomatic use. Vienna handled these with the same tactics that Babbage and Kasiski would later codify: looking for repetitions, hypothesizing key periods, attacking each period as a separate substitution. Vienna did not formally publish these techniques (state secrecy), but the chamber's working files — declassified in the 19th century and now in the Austrian state archives — show the standard moves clearly. We are in the strange historical position of knowing that the techniques existed in working state cryptanalytic offices for more than a century before Babbage and Kasiski formalized them in the academic literature. This is, again, the recurring pattern of state-secret cryptanalysis: the institutions know more than the public knows, and the gap can be a century or more.


A few governments attempted to defeat the Black Chambers by changing ciphers more frequently. France did this most aggressively in the late 18th century, sometimes changing diplomatic ciphers as often as every six months. Vienna kept up by allocating a small but continuous flow of cryptanalytic attention to the latest French ciphers and by maintaining a continuous comparison between old and new versions, which often revealed structural similarities the French had not bothered to remove. The arms race between cipher rotation and cryptanalytic effort foreshadowed the modern arms race between TLS cipher-suite upgrades and adversarial pressure on those suites; we will see the modern version in Chapter 17.


## 4.4 The Politics of Reading Other People's Mail


By the mid-18th century the existence of Black Chambers was a kind of open secret in European diplomacy. Ambassadors knew their letters were probably being read. They wrote in cipher partly to make the reading harder, but they also conducted important conversations *outside* the postal channel — in personal audiences with monarchs, in conversations with trusted intermediaries, occasionally by burned dispatches sent by personal courier outside the postal system. Diplomatic correspondence was a *partially* reliable channel: not a leakproof one, and everyone knew it.


This created a small but persistent tension in 18th-century diplomacy. The cryptographic arms race was real (Vienna kept up), but the *political* response was muted. No major state lodged formal protests at the Vienna chamber's existence; everyone was running their own. The Treaty of Westphalia, the Treaty of Utrecht, none of the great peace conferences ever raised the question of postal sanctity for diplomatic mail. The institution was tolerated because it was universal.


This is interesting historically and worth pausing on, because it sets a precedent that has shaped the politics of state surveillance to the present. The argument **"everyone does it, so no one can complain"** is exactly the argument made by the major signals-intelligence agencies of the 21st century when their interception programs are exposed. The Vienna chamber was the first large-scale instance; the NSA's PRISM program (revealed in 2013) is one of the latest. The institutional logic is unchanged in 270 years. We will return to this in Chapter 9 (the NSA's institutional history) and Chapter 17 (the modern Crypto Wars).


There was also, throughout this period, a sotto voce moral discomfort. Several monarchs — Friedrich Wilhelm I of Prussia, in particular — periodically expressed misgivings about the practice and threatened to shut down their own chambers; the chambers always survived, because the *intelligence value* outweighed the *moral discomfort* in every cabinet that examined the trade-off. A modern reader will find this familiar. The same calculation, in essentially the same form, has been made by every major power in every decade since.


### Common Misconception: "Sealed letters were inviolable in the early-modern period."


A common modern assumption is that postal mail before the 19th century was sealed, protected by religious or moral norms, and that interception was rare and shocking. This is approximately the opposite of the truth.


Postal mail in the 17th and 18th centuries was *routinely* opened by state actors. Not just diplomatic mail; also commercial correspondence (Vienna read merchant letters for economic intelligence), private correspondence of suspect individuals, and the personal mail of foreign visitors. The wax seal was, in cryptographic terms, a *tamper-evidence* mechanism that worked against amateur opening but was completely defeated by the professional steam-and-resealing techniques of the chambers. Letters from a sender who used a particularly elaborate signet were opened more carefully but were opened nonetheless.


The 19th century saw a partial shift, driven by the establishment of national postal services with explicit statutory protections for mail privacy. These protections were honored *for ordinary citizens, in peacetime, within the issuing country*. They were never honored for foreign diplomatic mail in transit through the issuing country (which is what the Black Chambers had specialized in), and they were quietly broken in wartime even for citizens' mail. The Universal Postal Union conventions of 1874 and after established a thin layer of formal mail-privacy norms across borders, but these too were honored more in the breach than in the observance whenever a war or a serious intelligence interest was at stake.


The modern equivalent is the doctrine that "interception of foreign-to-foreign communication is generally permitted, while interception of domestic-to-domestic communication generally requires a warrant." This doctrine, which still governs most national signals-intelligence agencies today, descends directly from the early-modern norm that diplomatic mail in transit was fair game. The Vienna chamber, one might say, is the institutional ancestor of every Foreign Intelligence Surveillance Court in the world. The continuity is striking once you look for it.


## 4.5 An Institutional Genealogy


The Vienna *Kabinets-Kanzlei* and its peers shaped every later European intelligence institution. The English equivalent of the Vienna chamber — the Deciphering Branch of the Post Office, founded around 1703 and refined under the Walsingham-influenced bureaucratic tradition — was active throughout the 18th century and into the 19th. It was disbanded in 1844 after a parliamentary scandal in which it emerged that the Branch had been intercepting the mail of an Italian political refugee resident in London, Giuseppe Mazzini, on behalf of foreign governments. Public outrage forced the Branch's closure. The British capability did not vanish, but it did go underground; it would re-emerge in the 20th century as Room 40 (Chapter 6) and ultimately as GCHQ.


The French *cabinet noir* survived through the Revolution, through Napoleon, through the Restoration, and into the late 19th century, when it was replaced by more diversified surveillance institutions. The Russian *чёрный кабинет* (*chyornyi kabinet*) was founded under Peter the Great and survived until the fall of the Romanovs.


The American story is shorter and instructive. The United States, founded in part as a protest against the surveillance practices of the British state, did *not* establish a national peacetime cryptanalytic agency until well into the 20th century. Herbert Yardley's MI-8 (the "American Black Chamber") was founded during World War I, operated through the early 1920s, and was famously shut down in 1929 by Secretary of State Henry Stimson with the line "Gentlemen do not read each other's mail." The Stimson position represented a peculiarly American moral discomfort with state surveillance that was almost completely absent from continental practice. It did not last: the Army's Signal Intelligence Service was founded in 1930 to fill the gap, and after Pearl Harbor — when it became apparent that more intelligence might have prevented the attack — the United States built up the institution that became, after several reorganizations, the **NSA** in 1952. The arc from Vienna to Fort Meade is unbroken.


This genealogy matters because it tells us something about what state cryptanalytic agencies *are*. They are not a 20th-century invention. They are a 17th-century invention that was already mature by 1750, that scaled with technology (telegraph, then radio, then computers, then fiber optics), but that did not change in essence. The intelligence value of reading other states' communications has been continuously appreciated by every state with the capacity to do so, for roughly four centuries. The political and moral debate over the practice — interesting in its own right, and still active in the form of the Crypto Wars (Chapter 17) — has never resolved in favor of restraint, because the intelligence value is too high.


## 4.6 What This Tells Us About the Future of Cryptography


The Black Chambers represent the *demand side* of the cryptographic arms race. As long as there are states with the resources and motivation to invest in cryptanalysis at industrial scale — and there will be, indefinitely — there is a continuous adversarial pressure on every cipher in deployment.


This shapes how we should think about cryptographic security in the modern era. A cipher that is "secure today" is secure against the adversaries who have looked at it so far, with the resources they have devoted to the task. It may not be secure against an adversary who can devote 10,000 cryptanalysts and a thousand petaflops of computing power for a decade. The 18th-century French diplomats believed their best ciphers were secure; Vienna read them anyway. The 21st-century equivalent is that the cryptography we are deploying today must withstand not only academic attack but the focused adversarial attention of state agencies that may have resources we do not know about. (There are reasonable estimates that the NSA's annual cryptographic budget exceeds the sum of all academic cryptography funding worldwide, by a factor of perhaps 100. This shapes the threat model whether we acknowledge it or not.)


This is one of the reasons that *open* cryptography (published designs, broad academic scrutiny, freely available implementations) is so important. The Vienna chamber's ciphers were a state monopoly; the Vienna chamber's *cryptanalytic capability* was a state monopoly; the Vienna chamber's *targets* had no academic community to consult. Modern cryptography, by contrast, places its security in *public* algorithms whose strength has been argued in *public* peer review for decades, with an open community of attackers continuously probing for weaknesses. This is not a perfect defense — state agencies still have resources and access that academia does not — but it is a much better defense than the 18th-century state diplomats had against Vienna. A cipher whose security depends on no one looking is fragile; a cipher whose security depends on everyone looking and not finding a flaw is much more robust. We will see this principle made explicit in Chapter 8 (Shannon) and Chapter 9 (the AES competition).


The 18th century also gives us a small comfort. Vienna's read-and-resealed letters were forwarded *intact* to their intended recipients. The letters arrived. The diplomatic correspondence functioned. The interception was, in a strange way, a *parallel* to the legitimate communication, not a replacement for it. The ambassador in Vienna talked to his home government; Vienna also listened. The Empress took her morning intelligence briefings. Life went on. The world did not collapse from the chambers' existence; great powers operated, treaties were signed, wars were fought, peace was made.


The modern reader, contemplating the NSA's interception programs and worrying that they undermine the basic functioning of secure communication, can take a small grim comfort from the historical record: civilization has been operating with comprehensive state surveillance of high-value communication since at least the 1740s, and so far, the institutions of diplomacy, commerce, and (more recently) personal communication have continued to function. They have functioned imperfectly, with periodic failures and abuses, but they have functioned. There may be lessons here for the design of post-Snowden cryptographic infrastructure: build for *some* level of state interception as a long-term given, rather than for a world where interception will never happen. The Diffie-Hellman key exchange (Chapter 10), end-to-end encryption (Chapters 13–14), and post-quantum cryptography (Chapter 16) are all moves in this direction.


## 4.7 A Note on the British Decryption Branch


A small case study is worth telling because it captures the way Black Chambers ended in the 19th century — when they ended at all. In 1844 the British Deciphering Branch of the Post Office was at the center of a parliamentary scandal that bears the name of its principal target, Giuseppe Mazzini.


Mazzini was an Italian republican exile resident in London, plotting from a distance for the unification and republican government of Italy. The British government, under pressure from the Austrian and other continental governments, agreed to intercept Mazzini's mail and to share the contents with foreign agencies. The interception was conducted by the Deciphering Branch under the formal authorization of warrants signed by the Home Secretary.


In 1844 the practice was exposed in *The Times* and in a series of parliamentary speeches. The exposure produced a scandal that has no continental parallel for the period. The British public was outraged. The chief defense — that interception was a normal practice of every European state — fell flat in a culture that had spent the previous century distinguishing itself from continental absolutism on exactly this kind of issue. The Home Secretary defended the practice. Parliament debated. A select committee was appointed. Its report, in 1845, found the practice legal under existing statute but recommended that it be sharply restricted. The Deciphering Branch was effectively dismantled within a few years; its institutional memory was lost; British signals intelligence essentially ceased as a peacetime function for the next sixty years.


Two things are worth noting about this episode.


First, the *political* reaction was specific to British liberal political culture and was not replicated on the continent. Vienna, Paris, St Petersburg, Stockholm, Berlin all continued their interception programs throughout the 19th century without comparable scandal. The Mazzini affair shows that public opposition to state cryptanalysis is *possible* and can produce *institutional consequences*, but it requires a particular political culture, and that culture is rare.


Second, the *operational* reaction was to drive the capability underground rather than to abolish it. British signals intelligence reappeared in the late 19th century as a small Admiralty function and grew enormously during World War I as Room 40 (Chapter 6). The institutional gap of sixty years is a real cost — Britain went into WWI with a smaller cryptanalytic capability than it might otherwise have had — but the gap was not permanent. By 1918 Britain had Room 40, by 1939 it had Bletchley Park, by 1947 it had GCHQ, and by 1952 GCHQ was a full peer of the new American NSA. The 1844 dismantling was overcome.


The lesson for the modern reader: state cryptanalytic capabilities are *politically possible to dismantle* but are *operationally easy to rebuild*, and the rebuilding tends to be faster than the dismantling. This shapes the realistic horizon of any modern political reform of state surveillance: even if it succeeds, it tends to be temporary unless reinforced by continuous political vigilance. We will see this in Chapter 17, where the post-Snowden reforms in the United States have already been substantially eroded by subsequent political reaction.


## 4.8 Code: Steam-and-Reseal in Modern Form


It is harder to give a code example for a chapter about postal interception than for one about ciphers. But the principle of "intercept, copy, decrypt, forward as if untouched" has a direct modern equivalent, and it is worth seeing in code.


A modern man-in-the-middle attack on TLS — the exact analogue of Vienna's beer-barrel-equivalent — works as follows. The attacker positions herself between the client and the server (perhaps as a malicious Wi-Fi access point, or a compromised ISP router, or a state actor at a fiber-optic tap). When the client tries to connect to the server, the attacker presents her own TLS certificate to the client, and separately establishes a TLS connection to the real server. The attacker decrypts the client's traffic, optionally modifies it, re-encrypts it under the server's key, and forwards. To the client and the server, the conversation appears to be working; the attacker reads everything.


The defense — the reason this attack does not succeed routinely against modern HTTPS — is the *certificate authority* infrastructure: the client checks that the server's certificate is signed by a trusted CA, and the attacker cannot produce such a certificate (without compromising a CA, which is rare but not impossible). The certificate check is the steam-resistant seal of modern cryptography.


Here is the principle in 25 lines of Python pseudocode:


```
# Vienna 1750, in modern form. NOT a working exploit; for illustration only.

def vienna_intercept(client, real_server, attacker_cert, attacker_key):
    # Step 1: client opens a connection. Attacker accepts in place of server.
    client_conn = accept_tls_handshake(client, attacker_cert, attacker_key)

    # Step 2: attacker opens her own connection to the real server, with
    # her own (legitimate) client identity.
    server_conn = open_tls_connection(real_server)

    # Step 3: forward traffic, decrypted in the middle.
    while True:
        msg_from_client = client_conn.read()    # decrypted plaintext
        log_for_analysis(msg_from_client)       # the Phelippes step
        # Optionally inject a forgery here (the Walsingham-postscript step).
        server_conn.write(msg_from_client)

        msg_from_server = server_conn.read()
        log_for_analysis(msg_from_server)
        client_conn.write(msg_from_server)
```


This works only if the client does not check the certificate. With certificate checking, the client refuses the attacker's certificate and the attack fails. Without certificate checking — for instance, against a developer who has disabled checking "just for testing" — the attack works perfectly. The Vienna technique, refreshed with TLS terminology, is alive and operational in 2026.


The deep point is that **the attack and the defense have not changed in essence in 270 years**. The attacker intercepts a channel and presents herself as the legitimate counterparty. The defender requires some form of authentication — a wax signet that the attacker cannot forge, or a certificate signed by a trusted CA, that survives the interception. The cryptographic primitives have changed enormously (a digital signature is not a wax seal), but the institutional structure of attack and defense is recognizably the same. We will see digital signatures constructed in Chapter 13 and we will see the certificate-authority infrastructure discussed in Chapter 17.


## 4.9 Exercises


### Concept Check


**Q1.** Define the term *Black Chamber* and identify the major European examples in the 18th century.


Hint
The institution and its location.


**Answer:**


A **Black Chamber** is a state institution dedicated to the systematic interception, decryption, and exploitation of diplomatic and other high-value correspondence. The term comes from the French *cabinet noir* and the German *Kabinets-Kanzlei*. The major 18th-century European Black Chambers were:


- **Vienna**: the *Geheime Kabinets-Kanzlei*, the largest and most institutionally refined, formalized under Maria Theresa in the 1740s.
- **Paris**: the *cabinet noir* of the French monarchy, active from at least the late 17th century.
- **St Petersburg**: the *чёрный кабинет* of the Russian Tsars, founded under Peter the Great.
- **London**: the Deciphering Branch of the Post Office, founded around 1703, dismantled after the Mazzini affair of 1844.
- Smaller chambers operated in Berlin (Prussia), Stockholm, Copenhagen, and several Italian and German states.


Each handled tens of thousands of intercepted letters per year, with workflows refined over generations. The institutional model (opening, copying, decrypting, resealing, forwarding within a tight time window) was essentially the same across all of them, and it is the direct ancestor of modern signals-intelligence agencies.


**Q2.** What is *homophonic substitution* and how does it improve on simple monoalphabetic substitution?


Hint
"Homophonic" means "same-sounding" — multiple symbols stand for the same letter.


**Answer:**


A **homophonic substitution** cipher allows multiple ciphertext symbols to stand for the same plaintext letter. Typically the most common letters of the language (E, A, S, T in English; E, S, A in French) are assigned several ciphertext symbols each, while rare letters (J, X, Q, Z) get only one. The user picks among the homophones for a given plaintext letter when encrypting — sometimes randomly, sometimes by a systematic rotation.


The improvement over simple monoalphabetic substitution is that the **frequency profile of the ciphertext is flattened**. The single dominant peak that al-Kindi's frequency analysis exploits — the most common ciphertext letter standing for E — disappears, because E's contribution is split across several ciphertext symbols. An analyst counting the frequencies of individual cipher symbols sees a much flatter distribution.


The cipher is not, however, fully secure. The codebook entries (if any) leak as before. The homophones for the same letter tend to behave alike in their *neighbors*: if you look at digraph frequencies, you can often identify which ciphertext symbols cluster with which by their before-and-after patterns, and from this recover the homophone groups. Once you know the groups, the cipher reduces to a normal monoalphabetic substitution and falls. The Vienna chamber broke homophonic ciphers as a matter of routine; modern academic descriptions of the techniques can be found in Friedman's 1920s manuals.


**Q3.** What political event in 1844 led to the dismantling of the British Deciphering Branch, and why was the British reaction politically distinctive in 19th-century Europe?


Hint
A famous Italian exile resident in London.


**Answer:**


The **Mazzini affair** of 1844 exposed the British Deciphering Branch's interception of the mail of Giuseppe Mazzini, an Italian republican exile resident in London, undertaken on behalf of the Austrian and other continental governments. The exposure in *The Times* and in parliamentary speeches produced a scandal severe enough to lead to a parliamentary inquiry and the effective dismantling of the Deciphering Branch within a few years.


The British reaction was politically distinctive because the same practice was being carried out, on a similar or larger scale, by every other major European state — Vienna's *Geheime Kabinets-Kanzlei*, the French *cabinet noir*, the Russian *чёрный кабинет* — without comparable public scandal. The British political culture of the early Victorian period had developed a particular sensitivity to state surveillance as a violation of liberal principles, partly in self-conscious distinction from continental absolutism. This sensitivity was strong enough to produce an institutional consequence; in continental states it was not.


The institutional gap was, however, eventually closed. British signals intelligence reappeared as a small Admiralty function in the late 19th century, grew into Room 40 during WWI (Chapter 6), and ultimately became GCHQ. The political dismantling of state cryptanalytic capability turned out to be temporary — about sixty years, in the British case. This is a sobering datum for any modern political reform of state surveillance: the operational rebuilding tends to be much faster than the political dismantling.


**Q4.** Explain the difference between *passive interception* (as practiced by the Black Chambers) and *active man-in-the-middle attack* (as practiced by Walsingham against Mary Stuart in Chapter 3). Why is the active attack more dangerous, and what cryptographic property defends against it?


Hint
Read versus modify.


**Answer:**


**Passive interception** reads the message in transit but does not modify it; the recipient receives the same letter that was sent (perhaps slightly delayed by the time required to copy it). The Black Chambers were almost entirely passive: they wanted to maintain the appearance that the postal channel was working normally, because any disruption would alert the foreign government to the interception and might prompt a cipher change.


**Active man-in-the-middle attack** modifies messages in transit, inserts forged messages, deletes inconvenient ones, or impersonates one of the parties. Walsingham (or Phelippes acting on his behalf) added a forged postscript to Mary Stuart's letter to elicit the names of the assassins; the recipient (Babington) had no way to detect the modification.


The active attack is more dangerous because the attacker can **shape the conversation** rather than merely observe it. A passive attacker learns what the parties are saying to each other; an active attacker can make the parties say things they did not in fact say, or believe things their counterpart did not in fact say. This is a much greater capability and admits much more sophisticated exploitation.


The cryptographic property that defends against active attack is **integrity**, typically provided by a *message-authentication code* (MAC) appended to each encrypted message, or by a *digital signature*. A MAC is computed from the message and a shared secret key (which only the legitimate sender and receiver have); any modification to the message changes the expected MAC, and the receiver detects the modification. A digital signature uses the asymmetric primitives of public-key cryptography (Chapter 11) to provide an even stronger guarantee — the signature cannot be forged without the sender's private key, and the receiver can verify it with the sender's *public* key alone.


Modern protocols always provide integrity and confidentiality together. The standard mode of operation for AES in 2026 is AES-GCM, which combines encryption and authentication in a single primitive; the older practice of encrypting without integrity (which was common as late as the early 2000s) led to a series of celebrated attacks (the BEAST attack on TLS 1.0, the POODLE attack on SSL 3.0) that turned on missing integrity guarantees. Mary Stuart's nomenclator had no integrity at all; it was the textbook vulnerability of its era.


### Application Problems


**Q1.** Suppose you are a French diplomat in 1750 writing a dispatch from your embassy in London to the foreign ministry in Versailles. You assume your letter will be intercepted at the Vienna chamber (or at any of the other chambers it passes near). Sketch the three most useful operational measures you can take *outside* of the cipher itself to reduce the intelligence value of the interception.


Hint
Think about volume, content, channel choice.


**Answer:**


Three operational measures, in order of effectiveness:


1. **Use a parallel out-of-band channel for the most sensitive material.** Send the politically sensitive dispatch by *personal courier* — a trusted embassy employee who travels with it physically, never letting it enter the postal system, rather than by post. Reserve the postal channel for routine and lower-value correspondence. This is the early-modern equivalent of "talk in person about the important things; use the office phone for the unimportant ones." Vienna cannot intercept what does not pass through Vienna's postal system.


2. **Pad the postal channel with abundant low-value traffic.** Send many letters, not few. Make the high-value ones look like the low-value ones in length, format, and superficial content. The Vienna chamber chose which letters to attack carefully based on its sense of which were valuable; a flood of routine traffic raises the cost of cryptanalytic attention and lowers the marginal value of any one decryption. This is the predecessor of modern "cover traffic" and "padding" defenses against traffic analysis.


3. **Avoid stereotyped salutations and signatures.** Diplomatic correspondence of the era was full of standard phrases ("J'ai l'honneur de vous informer que…", "Je suis avec un profond respect…"). These provided abundant *cribs* — known plaintext fragments at predictable positions — that made cryptanalysis dramatically easier. Varying the phrasing, padding with nulls, or splitting routine elements into separate sentences scattered through the letter raises the cryptanalytic cost. This is the predecessor of the modern advice to never let the adversary know what plaintext fragments correspond to what ciphertext positions.


The general principle behind all three measures is that **operational security multiplies the effective security of the cipher**. A weak cipher in a disciplined operational regime can be more secure than a strong cipher in a sloppy regime. Mary Stuart's cipher was weak; Mary Stuart's operational discipline was very poor (she trusted the courier absolutely). The combination was lethal.


**Q2.** A homophonic substitution cipher uses 5 symbols for E (the most common French letter), 3 each for A, I, N, O, R, S, T, and 1 each for the rest. How many distinct ciphertext symbols are there in total? Estimate the work required to recover the homophone groups by digraph analysis on a 5,000-letter ciphertext.


Hint
Sum the symbol counts. For digraph analysis, ask yourself how many distinct ciphertext digraph patterns appear in 5,000 letters.


**Answer:**


Total symbols: $5 + 8 \times 3 + 17 \times 1 = 5 + 24 + 17 = 46$
For the digraph analysis: a 5,000-letter ciphertext contains 4,999 digraphs. With 46 symbols in the cipher, the number of *possible* digraphs is $46^2 = 2116$
The cryptanalytic strategy is roughly: for each ciphertext symbol $s$
The total work, by hand, was probably a few weeks of focused effort by an experienced cryptanalyst on a stable cipher, with prior partial knowledge from earlier intercepts speeding the work. With modern computing the same analysis is essentially instantaneous. Homophonic ciphers were never a long-term defense against the chambers; they were a hassle that delayed decryption by a few weeks.


**Q3.** The Vienna chamber operated a tight three-hour window for opening, copying, and resealing letters before forwarding. Suppose you are designing a *modern* state interception capability for fiber-optic internet traffic. What is the analogous "window" — the maximum delay you can introduce without alerting the parties, and why is this constraint much more severe in the digital case?


Hint
Think about how internet protocols detect delay.


**Answer:**


In the digital case the analogous window is on the order of **milliseconds** — sometimes microseconds. The constraint is much more severe than in the postal case for several reasons:


1. **Internet protocols measure round-trip time** (RTT) and react to anomalies. TLS handshakes have timeouts; HTTP traffic measures latency for performance; TCP itself adapts congestion windows based on observed RTT. A delay of even 100 ms — far longer than any plausible interception processing — would be visible in performance traces and could be detected by a vigilant network operator. The Vienna chamber's three-hour window was acceptable because postal couriers did not measure their own transit time precisely; an extra three hours was lost in the noise of weather, road conditions, and horse fatigue. Internet traffic has no such noise.


2. **The volume is much larger**. A modern fiber-optic backbone carries terabits per second; processing all of that traffic in real time requires custom hardware (GPUs, FPGAs, or specialized ASICs) that can keep up with the line rate. The Vienna chamber's hundred letters per day was tractable for a dozen clerks; a Tbps fiber tap requires petascale processing.


3. **End-to-end encryption shifts the work**. With pervasive HTTPS (and now post-quantum HTTPS rolling out), the interception captures *encrypted* traffic; the attacker has at most the metadata (source, destination, packet timing, TLS handshake parameters), not the plaintext. The decryption step, which Vienna did inline, is no longer feasible inline; modern signals intelligence stores the encrypted traffic and attacks the cryptography offline, sometimes years later. (This is the "harvest now, decrypt later" strategy that is the central concern of post-quantum cryptography, Chapter 16.)


The result is that modern state interception is qualitatively different from Vienna's. It is *passive* (observe, store) rather than *active* (read, exploit, forward); the bulk of the cryptanalytic work is *offline* rather than inline; and the attacker's leverage depends on their ability to *eventually* break the cryptography, possibly years after the interception. The 18th-century chamber's three-hour window has become a permanent deferred attack, with the encrypted traffic sitting in storage waiting for the day when the cipher falls or quantum computers arrive.


This is, in some ways, a *stronger* attack than Vienna's: the passive observer leaves no trace, can be operated continuously, and can be exploited at leisure. The Vienna chamber's careful three-hour resealing was a vulnerability — a slip in the resealing might alert a foreign embassy — a constraint the modern observer does not have. Vienna had to work fast to stay invisible; the modern observer is invisible by construction.


### Think Deeper


**Q1.** The argument "everyone does it" was the institutional defense of 18th-century Black Chambers against any moral or legal critique. The same argument is made today by signals-intelligence agencies in defense of modern interception programs. Is there a coherent ethical position that distinguishes legitimate state intelligence from illegitimate state surveillance, and if so, what is it?


**Discussion:**


This is a genuinely contested ethical question and there is no consensus answer. A few of the main positions are worth laying out, because the debate they describe will return in concrete form in Chapter 17.


The **state-prerogative position** holds that the management of foreign affairs requires intelligence, that intelligence requires interception of foreign communications, and that this is a legitimate and necessary function of any modern state. On this view, the Vienna chamber and the NSA are continuous with the legitimate functions of statecraft, and the principal ethical question is one of *competence* (do the agencies operate efficiently?) rather than *legitimacy*. The state-prerogative position has been the dominant one in continental European political theory since at least Vattel and is broadly the operating doctrine of most modern intelligence services.


The **liberal-rights position** holds that individual privacy in communication is a fundamental right and that state interception is presumptively a violation of that right, requiring strong justification (typically: targeted, judicially authorized, individually warranted). On this view, the Black Chambers were systematic violations of the rights of every diplomat whose mail was intercepted, and modern bulk interception programs are systematic violations of the rights of every internet user whose traffic is stored. The liberal-rights position has been most strongly developed in Anglo-American legal theory and was the basis of the British reaction to the Mazzini affair.


A **distinguishing principle** that some theorists draw is between *targeted* interception (justified by individualized suspicion of wrongdoing, authorized by a magistrate, time-limited) and *bulk* interception (untargeted, programmatic, indefinite). On this view, targeted interception against a foreign ambassador suspected of espionage is plausibly legitimate, while bulk interception of all internet traffic is plausibly not. This is roughly the position of post-Snowden reform proposals in the United States and Europe; it has been incompletely implemented, with bulk programs continuing in modified forms.


A **structural-asymmetry critique** argues that the practical question is not the principle but the *power asymmetry*: when one party (the state) has comprehensive surveillance capabilities and the other (the citizen) does not, the relationship is inherently coercive regardless of what is being done with the information. On this view the existence of capabilities is itself the wrong, even if no abuse has yet occurred. This position is most strongly developed in critical surveillance studies and has not made much headway in legal practice.


The honest summary is that the ethics here are *contested*, that the contest has been going on for at least 270 years, and that no resolution is in sight. The history we have traced, Vienna, Mazzini, Yardley, Stimson, Snowden, is a record of the same debate recurring in slightly different forms, with the operational practice continuing more or less unchanged underneath. We will see the latest round in Chapter 17.


**Q2.** The Vienna chamber's institutional memory across decades was a major cryptanalytic asset — a cipher unsolved by one generation might fall to a successor with access to fifty years of intercepted traffic and analytic notes. Is there a modern analogue, and what does it imply about the long-term security of cryptographic infrastructure?


**Discussion:**


There is a direct modern analogue, and it has a name: **harvest now, decrypt later**. State signals-intelligence agencies are widely believed to be storing encrypted internet traffic at scale, with the expectation that future cryptanalytic capabilities — most prominently, large quantum computers (Chapter 16) — will allow them to read what they cannot read today. The encrypted traffic is the modern equivalent of a Vienna analytic file: stored against a future moment when its contents become accessible.


The implications for long-term security are significant. A communication that you encrypt today using RSA-2048 or ECC-256 should be assumed *readable in 2050 or 2060* by any state actor that has been recording it. This horizon makes the choice of cryptography for *long-lived secrets* — medical records, intellectual property, classified government documents, personal communications that you do not want exposed in twenty years — a much harder problem than for *short-lived secrets* like a session-level credit-card number that becomes useless in a few weeks.


The standard response is to deploy *post-quantum cryptography* (Chapter 16) for any communication whose secrecy you want to extend into the post-quantum era. NIST standardized Kyber (for key exchange) and Dilithium (for signatures) in 2024, and major systems are now deploying *hybrid* stacks that combine classical and post-quantum primitives so that even if one half falls, the other holds.


But there is a deeper lesson, parallel to the Vienna case: the *institution* matters as much as the *technique*. The agency that maintains continuous storage and continuous cryptanalytic effort across decades has a structural advantage over the user who deploys a single cipher and assumes it will hold. Long-term cryptographic security is not a one-time engineering choice; it is an *ongoing operational posture* of cipher rotation, key rotation, forward secrecy, and continuous adaptation to new attacks. Modern cryptographic engineering increasingly recognizes this, and the discipline of *cryptographic agility* — building systems that can swap out cipher suites without re-architecting — is now a routine concern in protocol design. The Vienna chamber would have approved.


**Q3.** Walsingham's apparatus (Chapter 3) and the Vienna chamber were both state cryptanalytic operations, but their political contexts were very different — Walsingham worked under a sovereign Queen with no parliamentary oversight; Vienna under an Empress with broad ministerial accountability; modern agencies under various forms of statutory and judicial oversight. Does the *quality of oversight* meaningfully affect what cryptanalytic agencies do, or does the operational logic dominate?


**Discussion:**


The honest historical answer is that oversight has shaped cryptanalytic agencies *somewhat*, but the operational logic dominates over the long term.


Cases where oversight has clearly shaped behavior: the British dismantling of the Deciphering Branch after the Mazzini affair (1844–1909), the Stimson closure of MI-8 (1929–1930), the post-Watergate FISA reforms in the United States (1978), the post-Snowden USA Freedom Act (2015). In each case, public scandal led to genuine institutional change, with agencies losing capabilities or accepting new constraints.


But in each case the changes were eventually eroded or worked around. British SIGINT rebuilt as Room 40 within a generation. American SIGINT rebuilt as the Army's Signal Intelligence Service within a year of MI-8's closure. FISA was substantially expanded after September 2001 in ways that allowed the bulk programs Snowden later exposed. The USA Freedom Act ended the Section 215 telephony metadata program but other bulk authorities remain.


The pattern is that *oversight constrains the most visible abuses*, *forces the institutions to be slightly more careful*, and *occasionally produces real institutional changes that last for years*, but it does not change the fundamental incentive structure that produces cryptanalytic agencies in the first place. Every modern state with the resources to maintain a SIGINT capability has one, regardless of the form of government, and every such agency tends over time toward the maximum capability its political environment will tolerate.


The realistic implication for modern political reform is that oversight is *necessary but insufficient*. To genuinely constrain state cryptanalytic capability you need a combination of: (a) statutory limits with serious enforcement mechanisms; (b) technical infrastructure (end-to-end encryption, post-quantum cryptography, decentralized architectures) that makes some interceptions infeasible regardless of authorization; and (c) ongoing political vigilance to catch and reverse the inevitable encroachments. The technical layer is what cryptographic engineering can contribute. We will spend most of the rest of the book on it.


## Chapter Summary


The **Black Chambers**, *cabinets noirs*, *Kabinets-Kanzleien*, were the institutional industrialization of state cryptanalysis. The Vienna **Geheime Kabinets-Kanzlei**, refined under Maria Theresa in the 1740s, processed every diplomatic letter passing through Vienna's central post office in a tight three-hour workflow of opening, copying, decrypting, and resealing. Comparable chambers operated in Paris, St Petersburg, Berlin, London, and the smaller European capitals. The institutional pattern lasted at least 150 years on the continent and was the direct ancestor of modern signals-intelligence agencies.


Three points carry forward:


- The chambers handled mostly **nomenclators** of the kind we met in Chapter 3, often elaborated with **homophonic substitution** (multiple ciphertext symbols per common plaintext letter) and large codebook sections. Vienna broke them as a matter of routine. The lesson is that *institutional* cryptanalysis (many people, long memory, continuous traffic) is qualitatively more powerful than the lone-genius cryptanalysis of Walsingham's Phelippes.
- The political toleration of state cryptanalysis was nearly universal in 18th-century Europe; the **Mazzini affair** of 1844 in Britain is the rare counter-example, and even it was eventually reversed. The historical pattern is that political dismantling of state SIGINT is *possible* but *temporary*, on a horizon of decades.
- The **modern descendants** of the Black Chambers (GCHQ, NSA, and their continental peers) operate by the same institutional logic, scaled by many orders of magnitude. The 18th-century chamber's three-hour postal window has become a permanent deferred attack on stored encrypted traffic, with **harvest-now-decrypt-later** as the operational doctrine. This shapes every choice of long-term cryptography in the modern era.


We met the recurring theme **B** (the lineage of state cryptanalytic apparatuses, from Walsingham to Vienna to Bletchley to Fort Meade) at the moment of its institutional crystallization. We saw the modern equivalent of Vienna's steam-and-reseal in the form of the TLS man-in-the-middle attack, and the modern defense (certificate authorities) as the descendant of the early-modern wax signet. The technical primitives change radically across the centuries; the structural pattern is recognizable across all of them.


In Chapter 5 we will see the next great cryptographic invention, the **one-time pad**, and we will see why, despite being mathematically perfect, it has been used only rarely in practice. The Vienna chamber, which broke every cipher it routinely encountered, would have been completely defeated by a properly used one-time pad. That such a cipher existed in 1917 and was almost never deployed in the century since is one of the strangest stories in cryptography, and we turn to it next.

© Socratopia — socratopia.app← PreviousMary Queen of Scots and the Babington PlotNext →Telegraph and the One-Time Pad•*The Black Chamber's logic survives intact — a modern TLS man-in-the-middle is the exact digital equivalent. Want to look at the code and see how the three-hour workflow maps onto today's network attacks?

Download FreeSocratopia · No reading required · No language barrier