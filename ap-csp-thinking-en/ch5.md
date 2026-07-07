# Chapter 5: Compression as Design Choice: Lossless vs. Lossy, and Why That Choice Has Ethical Weight


> This chapter lives at Level 4 (Data Structures) and Level 5 (Procedures): we are choosing structured ways to throw away bits we judge to be redundant or unimportant. It rests on Chapter 4's representations and previews the systems thinking of Layer III.


Chapter 4 showed that raw audio takes about 10 megabytes per minute and raw photographs of phone-camera quality run 25 to 30 megabytes each. The phone you carry probably has tens of thousands of photos and hours of music on it, in something less than a hundred gigabytes total. The math does not work out unless something has been compressed by a factor of five or more, often a factor of ten or more.


That something is the work of this chapter. **Compression** is the deliberate reduction of the number of bits used to represent data. There are two fundamentally different ways to do it: lossless (where the original can be reconstructed exactly) and lossy (where only an approximate reconstruction is possible). The choice between them is the first design decision in this book that is explicitly an *ethical* decision as well as a technical one, because what you choose to throw away depends on who is using the data and what they need to do with it.


## 5.1 Why Compression Is Possible at All


If you flip a fair token a hundred times and write down the sequence, no compression scheme can reliably make that sequence shorter than 100 bits. Each flip is independent and equally likely; there is no pattern to exploit.


But almost no real data is like that. Text in English uses the letter "e" far more than "z." Photographs of real scenes have large patches of similar color. Audio recordings of speech contain pauses and predictable rhythms. In each case, the data has *structure*, and structure means redundancy, and redundancy means that some bits are doing the same job as their neighbors.


The first general principle of compression is: **find the redundancy and don't transmit it twice.** This is the basis of lossless compression.


The second general principle is: **find the parts the recipient cannot perceive and don't transmit them at all.** This is the basis of lossy compression.


The same data, compressed by these two principles, gives wildly different file sizes. A photograph in lossless PNG might be 8 megabytes. The same photograph in lossy JPEG might be 800 kilobytes, ten times smaller, with quality differences that most viewers cannot detect. The difference is that PNG kept everything (just packed it efficiently), while JPEG threw away details that the human visual system tends not to notice.


## 5.2 Lossless Compression: Same Information, Fewer Bits


Lossless compression rearranges and recodes data so that exactly the same content can be recovered. The compressed file is shorter; the decompressed result is bit-for-bit identical to the original.


The simplest lossless idea is **run-length encoding**. If you see the same value repeated many times in a row, replace the repetition with "this value, that many times." A row of pixels that goes `white white white white white white black black black` could be stored as `(white, 6) (black, 3)`. For data with lots of runs (icons, simple graphics, fax documents) this is dramatically efficient. For data without runs (natural photographs, audio) it does almost nothing.


A more general lossless technique is **dictionary compression**. The compressor scans the data, builds a small lookup table of the patterns that occur often, and replaces each occurrence of a common pattern with a short reference to the table. The ZIP format and the gzip format both work roughly this way. Modern lossless image formats (PNG) and lossless audio formats (FLAC) build on similar ideas.


A third lossless technique exploits the statistics of the data more directly. **Huffman coding** assigns shorter bit sequences to symbols that occur more often. In English text, "e" might be assigned a 3-bit code while "z" gets a 12-bit code. Because "e" appears far more often than "z," the average length per symbol drops significantly.


There are limits to lossless compression. A famous theoretical result (the Shannon source coding theorem, which we will not prove) says that the average bits per symbol cannot drop below a particular threshold called the *entropy* of the source, which is roughly "how much genuine information each symbol carries on average." Data that is already nearly random (like an encrypted file, or a compressed file) has very high entropy and cannot be losslessly compressed further. This is one reason you cannot ZIP a ZIP file and get something smaller.


Lossless compression is the right choice whenever exact reconstruction is required: source code (a single missing character can break a program), text documents (you want every word preserved), medical images used for diagnosis (a subtle detail in a scan can change a diagnosis), legal records, scientific measurements that will be re-analyzed later.


## 5.3 Lossy Compression: Throwing Away the Bits the Eye and Ear Cannot See


Lossy compression takes a different bet. It asks: *if the data is going to be consumed by a human eye or ear, can we throw away the parts that human perception cannot reliably detect?* If yes, those parts are pure cost; we are storing and transmitting bits that have no perceptual value.


Lossy image compression (JPEG is the dominant example) exploits several features of human vision. The eye is more sensitive to changes in brightness than to changes in color, so the color channels can be stored at lower resolution than the brightness channel. The eye notices large-scale variation in an image more than small-scale variation, so high-spatial-frequency details can be quantized more coarsely. JPEG, working block by block on an image, converts each block into a frequency-domain representation, throws away or coarsely quantizes the high frequencies, and stores what remains. The decoded image, viewed normally, looks almost identical to the original; zoomed in, you can sometimes see characteristic JPEG artifacts (the "blockiness," the "ringing" around sharp edges).


Lossy audio compression (MP3, AAC, Opus) exploits psychoacoustic effects. The human ear cannot distinguish a quiet sound that occurs just after a loud one (*temporal masking*). It cannot reliably hear a quiet tone in the presence of a loud tone at a nearby frequency (*frequency masking*). It is less sensitive to very high and very low frequencies than to middle ones. Lossy audio codecs analyze each short slice of audio, identify which frequencies are masked or below sensitivity thresholds, and discard them. The decoded audio sounds close to the original to most listeners under most conditions.


A worked example of the scale of savings. Uncompressed CD audio at 1.4 megabits per second compressed to MP3 at 128 kilobits per second is about an 11-to-1 compression ratio. Uncompressed 24-bit color photographs at 24 bits per pixel compressed to JPEG at "high quality" settings are roughly a 10-to-1 ratio; at "medium quality" settings, perhaps 25-to-1. The savings are large because the redundancy and perceptual irrelevance in real-world audio and image data is enormous.


Lossy compression is the right choice whenever the only consumer is human perception, the bandwidth or storage savings are significant, and an approximate reconstruction is acceptable. Most consumer photographs, streamed music, video calls, and YouTube videos use lossy compression. *They have to.* The raw data rate would be unaffordable for almost any consumer use case.


## 5.4 Generation Loss: When Lossy Compounds


A subtle property of lossy compression is **generation loss** — the term comes from analog photography, where each photographic copy of a copy was visibly worse than the last. Each time you re-encode an already-lossy file, more detail is lost. A JPEG photograph that has been opened, edited, and re-saved as JPEG several times has been through several rounds of lossy compression, and the artifacts accumulate. By the tenth generation, the image can be visibly degraded.


This is one of the reasons professional workflows store original photographs in lossless formats (RAW, TIFF, PNG) and only export to JPEG at the final delivery step. The lossless original is the *authoritative* version. The JPEG is a derived view. If you ever need to re-edit, you go back to the original, not to the previous JPEG.


The same applies to audio. Editing a song from its lossless master is fine; re-encoding an MP3 multiple times accumulates artifacts.


There is no equivalent property for lossless compression. Decompressing and recompressing a PNG yields exactly the same data (perhaps in a different byte arrangement, but identical when decoded). Lossless is *idempotent* in this sense; lossy is not.


## 5.5 Seen vs. Built


To a user, a JPEG photograph is just *the photograph*. The fact that it has been compressed (and what was discarded in the compression) is invisible. The Seen layer presents the result.


The Built layer is the entire chain of compression decisions: which codec to use, what quality setting, what tradeoffs between file size and fidelity. Those decisions were made by camera firmware authors, by app developers, by streaming-service engineers. Each represents a value judgment about what tradeoff the typical user would accept.


Sometimes these decisions become visible. A video call that briefly stutters or "pixelates" is the bandwidth-adapted compression suddenly throwing more away than usual to fit through a narrower pipe. A streamed song that drops to lower fidelity on a slow network is the same effect for audio. Most of the time, the Built layer keeps quiet, and the Seen layer looks reliable. The reliability is purchased by these compression engineers making the discards in the places users will least notice.


## 5.6 The Ethics of What You Throw Away


This is Thread 3 in its first detailed appearance. Every lossy compression choice is also a choice about *what gets discarded and on whose behalf*. That choice has consequences that the discarder may not have considered.


**Medical imaging.** Diagnostic X-rays, CT scans, and MRI images are usually stored losslessly (in formats like DICOM lossless) for an important reason: lossy compression discards "imperceptible" details on the assumption that the consumer is a typical human visual system looking at the image normally. A radiologist is not a typical visual system; the radiologist may be looking for a subtle gray-level variation a few pixels wide that a JPEG compressor would assume was noise and quantize away. A bad compression choice could erase a tumor's signature. The conservative choice is to store losslessly and pay the storage cost.


**Voice transcription and accent.** Lossy audio compression at low bitrates can erase the subtle acoustic features that distinguish dialects, accents, and individual voices. For most listeners, this is fine. For speech recognition systems trained on those features, it is a quiet degradation. Speakers of dialects underrepresented in the training data of speech recognizers may experience worse performance with compressed audio, while majority speakers get away with it. The compression choice, made for general efficiency, lands unequally.


**Photographic evidence.** A surveillance video stored at high compression may lose exactly the small details (a face, a license plate, a hand gesture) that the video was kept for. Courts and investigators sometimes find that "the evidence" has been corrupted by routine compression. The compression engineer was not malicious; the compression engineer was optimizing for bandwidth under the assumption that the video would be casually watched.


**Color accuracy in skin tones.** Historical lossy compression standards were tuned on test images whose subjects' skin tones were predominantly light. When applied to darker skin tones, the same standards can compress in ways that introduce artifacts or reduce visible detail. This is an instance of the typical-user-implicit-in-the-standard problem from Chapter 4, taken to its lossy conclusion: a standard that throws away "what the typical user won't notice" can throw away what an atypical user *would* have wanted.


The general principle: *every lossy choice has a downstream profile of who notices the loss and who does not.* For most consumer uses, the loss is invisible and the savings are valuable. For some uses, the loss is consequential and lossless should have been chosen. Engineers should ask not only "is the loss imperceptible?" but "imperceptible to whom, and for what purpose?"


### Common Misconception


A common misconception is that "compression makes data smaller" without further qualification. What compression actually does is *trade one resource against another*: storage and bandwidth are reduced, at the cost of some combination of processing time (to compress and decompress), fidelity (if lossy), and flexibility (the compressed form may be harder to edit). Lossless compression trades storage for time, no fidelity cost. Lossy compression trades storage for time *and* fidelity, with the fidelity loss tuned to be invisible under typical consumption. There is no compression scheme that makes data smaller for free; the savings come from somewhere, and a thinking engineer asks where.


## 5.7 Exercises


### Concept Check


**Q1.** Explain in two sentences the difference between lossless and lossy compression.


Hint
The difference is about what you can recover from the compressed file.


**Answer:** Lossless compression encodes data more efficiently so that the original can be reconstructed exactly bit-for-bit; the compressed file is smaller but contains all the same information. Lossy compression discards parts of the data judged to be redundant or imperceptible, allowing much larger size reductions; only an approximation of the original can be reconstructed.


**Q2.** Name two file formats that are designed for lossless compression and two designed for lossy compression. Briefly explain why each was chosen for its intended use.


Hint
The chapter named several. Group them by lossless vs. lossy and by what kind of data they handle.


**Answer:** Lossless: PNG (image format, used for screenshots, line art, anything where exact pixel values matter), FLAC (audio format used by audiophiles and audio archivists), ZIP and gzip (general-purpose lossless compression of any file type). Lossy: JPEG (the dominant image format for photographs because typical photographic data has enormous perceptual redundancy that JPEG can exploit), MP3 and AAC (audio formats for music and podcasts where the savings are necessary for streaming and storage at scale). Each lossless format was designed for cases where exact reconstruction matters; each lossy format was designed for cases where typical human perception is the only consumer and bandwidth or storage is constrained.


### Application Problems


**Q3.** *(Connects to Chapter 1, ladder; Chapter 4, representation.)* A school photographer takes high-resolution portraits of every student and emails parents low-quality JPEG previews so they can decide whether to purchase prints. The original studio archives keep RAW (lossless) files of the same photographs. Discuss why this two-format workflow makes sense in terms of representation choices and ethical considerations at each step.


Hint
Each format has a different consumer and a different purpose. Map each to its appropriate setting.


**Answer:** The two formats serve two different consumers with two different needs. The JPEG previews are for the parents, who view them quickly on a phone or computer screen to decide whether to buy a print; lossy compression is appropriate because the preview's only job is to look like the portrait, the bandwidth saving is significant (a previewing parent doesn't want to download 30 megabytes), and any details lost would not affect the decision to purchase. The RAW archive is for the studio's own future use: re-printing, color correction, possible portrait restoration. Lossless storage is appropriate because the studio may need every captured detail (the subtle shadow on a cheek, the texture of fabric), and once those details are gone they cannot be recovered. The ethical dimension: the studio is the steward of the originals on the families' behalf, so any choice to compress those originals would be a quiet decision to make the families' future options worse without their knowledge. The two-format workflow respects this. The mental move from the ladder: lossy compression is fine at Level 7 (the email application showing a preview); the lossless original should be preserved further down (Level 4, the data-structure-level archive). Different uses, different representations.


**Q4.** *(Connects to Chapter 4's typical-user-implicit-in-standard problem.)* Discuss why lossless compression is the standard choice for medical imaging files but lossy compression is the standard choice for streaming video. Frame your answer in terms of who the consumer is and what they need.


Hint
Two different consumers, two different needs, two different acceptable losses.


**Answer:** Medical imaging files (CT scans, MRI, X-rays) are consumed by trained radiologists looking for specific patterns of intensity variation, including subtle ones that might indicate disease. A "typical viewer" model would assume those subtle variations are imperceptible noise and discard them, which could erase clinically meaningful information. Lossless compression preserves every bit, accepting the storage cost as a necessary price for diagnostic reliability. Streaming video, by contrast, is consumed by general viewers under typical viewing conditions, with no need for sub-perceptual detail. Lossy compression discards what those viewers cannot reliably see, achieving the bandwidth savings without which video streaming would not be economically feasible. The general principle: *match the loss profile to the consumer's needs*. When the consumer is doing close, expert analysis of subtle features, use lossless. When the consumer is a general user under normal conditions, lossy is usually justified, and the savings are worth the imperceptible loss.


**Q5.** *(Connects to Chapter 2; bits and information.)* Why can you not losslessly compress a file that has already been compressed (or encrypted)? Explain in terms of Shannon's idea of information from Chapter 2.


Hint
Lossless compression works by exploiting predictability. What does already-compressed data look like in terms of predictability?


**Answer:** Lossless compression works by finding redundancy and statistical patterns in the data, then encoding those patterns more efficiently than the original. Once a file has been compressed (or encrypted, which has similar effects), nearly all such patterns have been removed; what remains looks statistically close to random. Shannon's reframe from Chapter 2 helps: each bit of already-compressed data is close to "one bit of resolved uncertainty," meaning the data carries close to maximum information per bit, and no further squeezing is possible. Trying to compress already-compressed data either has no effect (the new file is the same size) or makes it slightly larger (because the compression metadata adds overhead). This is one reason why repeated re-compression of the same file does not yield ever-smaller results: the first pass already removed the patterns the second pass would have looked for.


### Think Deeper


**Q6.** *Design a system.* Imagine you are running a video-conferencing tool used by clinical-genetic counselors discussing patient images with families. Outline how you would choose compression settings for: (a) the video of the counselor's face during conversation; (b) the audio of the counselor's voice; (c) any clinical images shown during the call (genetic test reports, chromosome images, family pedigrees). Justify each choice with respect to what the consumer needs and what loss profile is acceptable.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Whose compression preference matters most in this call: the counselor's, the family's, or the clinical image's? Defend your choice."


A thoughtful answer differentiates by consumer need:


- **(a) Counselor's face video.** Lossy compression at reasonable quality is fine. The consumer (the family) is using the video to read body language, eye contact, and tone, all of which survive moderate compression. Bandwidth savings are essential for video calls to work over typical home networks. A reasonable choice: a modern lossy video codec at adaptive bitrates, sized for the family's connection.
- **(b) Counselor's voice audio.** Lossy compression at speech-quality settings is appropriate. Speech is highly compressible without losing intelligibility; the consumer (the family, listening) cares about clarity of words, not high-fidelity audio. A reasonable choice: a speech-optimized lossy codec (Opus has speech modes) at moderate bitrate.
- **(c) Clinical images.** This is where the design gets careful. If a chromosome image is being shown so the family can see it during the conversation, lossy compression is risky: subtle features that the counselor is pointing at may be the very ones the compressor discards. A defensible choice is *separate channels*: the counselor's video and voice use lossy compression for efficiency, but the clinical images are sent as lossless attachments that the family can also download for review. This decoupling matches each consumer's need with appropriate compression for that need.


The general design move: *don't apply one compression policy to all the data in a system*. Different streams have different consumers and acceptable loss profiles. Bundling them all into one heavily-compressed pipe is convenient and sometimes harmful.


**Q7.** Discuss whether automatic compression decisions made by software (a phone deciding to send a "compressed for messaging" version of a photo, a social-media site auto-converting uploads to lossy formats) should require user awareness. Are there cases where users should be explicitly informed, or even asked, about the compression choice?


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "When was the last time an app silently compressed something for you? Did you wish you'd known?"


A range of answers is reasonable here, and the most thoughtful discussions distinguish *kinds* of cases. For most casual sharing (sending a meme to friends, posting a vacation snapshot), automatic lossy compression is invisible and welcome; explicit prompts would just be friction. For sharing that may be archival or important (a photo of a deceased grandparent shared with relatives; a recording of a historic event), users would often want to know that the version they sent was compressed and that the original is still available to them. For sharing where the compression might compromise the purpose (medical photos shared with a doctor; evidentiary images shared with an investigator; artistic photographs shared in a portfolio), users should have the option to send losslessly, and the system should make this option discoverable. The general principle is *consent-by-default-and-easy-override*: lossy is fine as the silent default for the casual case, with an obvious way to choose lossless when it matters. This is itself a representation-level ethical choice: the system can either treat all photographs as if they were vacation snapshots (cheap and silent) or treat them as if they might sometimes be more, and give the user the controls. Most current systems make the lazy choice; the better engineering choice is the more careful one.


## Chapter Summary


Compression reduces the number of bits used to represent data, in one of two fundamentally different ways. Lossless compression rearranges and recodes data so the original can be reconstructed exactly; the savings come from exploiting redundancy and statistical predictability. Lossy compression discards parts of the data judged to be imperceptible to the typical consumer; the savings are much larger but cannot be recovered. Lossless is the right choice when exact reconstruction matters (medical records, source code, archival originals). Lossy is the right choice when the consumer is human perception under typical conditions and bandwidth or storage constraints would otherwise make the use case impossible (streaming, casual photography, voice calls).


Every lossy compression choice embeds an implicit model of "the typical consumer" and what that consumer can perceive. When real consumers diverge from the model (a radiologist looking for subtle features, a court trying to identify a face in a surveillance video, a speech recognizer trained on accents underrepresented in the original tuning data), the loss profile lands unequally. The same standard that serves typical users well can serve atypical users poorly. This is the first place in the book where representation discipline becomes an explicitly ethical question.


This chapter built directly on Chapter 4's representations and on Chapter 2's Shannon reframe of the bit as resolved uncertainty. Generation loss in lossy compression is one of the structural consequences of choosing lossy: each re-encoding compounds the damage, so the lossless original is the authoritative version and the lossy form is a derived view.


Layer I ends here. By this point, you should be able to read a digital photograph as a chain of representation choices, from voltages up through bits, bytes, primitives, structured data, and finally a procedure that decoded a JPEG file into pixels on a screen. Each rung of that ladder is a design decision someone made; each decision left someone better and someone worse served; each decision can be re-examined.


Chapter 6 begins Layer II by asking a question we have so far been quietly assuming the answer to: *what is an algorithm?* So far we have talked about procedures as if their meaning were obvious. Layer II will treat the algorithm itself as the central object of computational thinking, distinct from any code that implements it, and the move-rich heart of every computational discipline.

© Socratopia — socratopia.app← PreviousText, Image, Sound — Representation Choices and Their TradeoffsNext →What an Algorithm IS: A Mental Object, Not a Code Snippet•*Lossy compression embeds a model of the 'typical user'—and radiologists, court surveillance reviewers, and speakers of underrepresented accents are the ones who keep falling outside it. Chapter 6 climbs to Layer II with a question we've been assuming we knew: what actually is an algorithm?

Download FreeSocratopia · No reading required · No language barrier