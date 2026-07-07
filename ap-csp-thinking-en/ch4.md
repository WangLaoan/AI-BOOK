# Chapter 4: Text, Image, Sound — Representation Choices and Their Tradeoffs


> This chapter lives at Level 3 (Primitive Data Types) and reaches into Level 4 (Data Structures). It rests on Chapter 2's bits and Chapter 3's numerical conventions, and it sets up Chapter 5's question of *which bits to throw away*.


A book, a photograph, and a song look like three different kinds of things. One is made of letters and words. One is made of light. One is made of vibrations in the air. Yet by the time they reach a phone or a computer, they have all been turned into the same kind of thing: bits in a row.


How? Each had to be put through a representation procedure. The procedure for text takes characters and assigns each one a number. The procedure for an image takes light intensities at each pixel and turns them into numbers. The procedure for sound takes air pressure measurements at thousands of moments per second and turns them into numbers. In every case, the procedure is choosing what to keep and what to drop. The choices look different on the surface, but their *shape* is the same: continuous reality, sampled into a discrete grid, encoded into bits.


This shape is itself a thinking move. Once you see it for text, you see it everywhere.


## 4.1 Text Becomes Bits: From ASCII to Unicode


Look at any character you can type. What is it, really? It is a *symbol*: an agreed-upon visual mark that, in context, conveys a sound or an idea. To put it into bits, we need a procedure that maps each character to a number. The numbers can then be stored as bytes.


The first widely used such mapping (the name for the table of "which character corresponds to which number" is a *codepoint table*, and each individual entry is a *codepoint*) was **ASCII**, designed in 1963. ASCII uses 7 bits per character, giving 128 possible values. The mapping assigns numbers to the uppercase Roman letters A through Z (codes 65 through 90), the lowercase letters a through z (codes 97 through 122), the digits 0 through 9 (codes 48 through 57), a handful of punctuation marks, and some control codes for things like "newline" and "tab." If you have ever wondered why pressing a key seems to produce a character, this is part of why: the key sends an electrical event that the system interprets as the agreed-upon ASCII code, which a display routine then draws as a character glyph.


ASCII worked beautifully for the people it was designed for: English speakers in 1960s America. It worked less well as soon as anyone needed to write in any other language. French has accented characters; ASCII does not include them. German has the eszett (ß) and umlauts. Japanese has thousands of characters in three scripts. Arabic reads right to left and joins letters into ligatures. ASCII could not represent any of this.


For about thirty years, the industry's response was a patchwork. National extensions of ASCII (called "code pages") would assign the upper 128 codes to language-specific characters: one code page for Western European languages, another for Cyrillic, another for Greek, and so on. A file would carry an implicit assumption about which code page it used. When the assumption was wrong, the text would render as gibberish. (If you ever saw a string of question marks or strange box characters in an email, you were watching code-page mismatch in action.)


The eventual fix was **Unicode**, an effort to assign a single code (called a *codepoint*) to every character in every script in the world, with room for emoji, mathematical symbols, and historical scripts that nobody actively writes anymore. Unicode currently defines roughly 150,000 codepoints. To represent so many distinct values, more bits are needed: a Unicode codepoint can require up to 21 bits.


But texts in English mostly use characters that ASCII could already handle in 7 bits, and forcing every character to take 21 bits or more would inflate file sizes. So Unicode is usually stored using a clever encoding called **UTF-8**, which uses 1 byte for the original ASCII characters, and 2, 3, or 4 bytes for everything else. UTF-8 is now the standard encoding for almost all text on the web.


The lesson: even something as apparently simple as "store text in bits" is a chain of representation choices, each made under specific assumptions about who would use it and what range of writing they would need. ASCII was not "wrong"; it was right for its scope and incomplete for the world that adopted it.


## 4.2 Images Become Bits: Pixels, Depth, and the Sampling Decision


Light is continuous. A scene is continuously bright across continuously varying directions. To put it into a finite number of bits, we have to discretize it twice: in space and in intensity.


The spatial discretization is **pixelation**. We divide the image into a rectangular grid and record one value per cell. The grid is the *resolution*: a 1920-by-1080 image has about 2 million pixels. If we wanted twice the detail in each dimension, we would need four times as many pixels.


The intensity discretization is **bit depth**. For each pixel we record some number of bits telling us how bright it is, or what color. An 8-bit grayscale image uses one byte per pixel and gives 256 possible levels of brightness, from pure black (0) to pure white (255). A color image uses three values per pixel (red, green, blue), each 8 bits, for a total of 24 bits per pixel.


A worked example. Suppose you want to estimate the file size of an uncompressed color image at 1920-by-1080 with 24-bit color. The pixel count is $1920 \times 1080 = 2{,}073{,}600$
Now compare those file sizes to the actual JPEG files that came out of your phone's camera. Those are usually under 5 megabytes for a 12-megapixel photo. The difference is compression, which is Chapter 5. For now, the point is: *raw image data is enormous*, and every step of the modern photographic pipeline includes choices about what bits to keep and what bits to throw away.


What is being chosen, fundamentally? At the spatial level, *how fine a grid to use*. At each pixel, *how many bits to spend on intensity or color*. Both are representation choices, and both have consequences. A grid too coarse for a scene loses detail (a face from across the room renders as a few blocky cells). A bit depth too shallow for a scene introduces *banding*, where smoothly varying brightness instead shows visible step changes. Going higher on either dimension costs storage, transmission bandwidth, and processing time.


A subtle further choice: what does each pixel value *mean*? In one convention, "128" might mean "exactly halfway between black and white in physical brightness." In another, "128" might be tuned to look halfway between black and white *to the eye*, which is not the same thing because human eyes do not respond linearly to light. Most photographic file formats use the second convention (called *gamma encoding* — a curve that gives more bit precision to dark values, where the eye is more sensitive, and less to bright values, where the eye is less sensitive), because it allocates bits where the eye can tell the difference. This is a representation choice made specifically because the recipient (a human eye) has nonlinear sensitivity, and respecting that nonlinearity saves bits without losing perceived quality.


## 4.3 Sound Becomes Bits: Samples per Second, Bits per Sample


Sound, like light, is continuous: air pressure varies continuously over time. To capture it digitally, a microphone produces a continuously varying voltage proportional to air pressure, and an *analog-to-digital converter* measures that voltage many times per second.


The number of measurements per second is the **sampling rate**. CD-quality audio uses 44,100 samples per second, often written 44.1 kHz. (Why this odd-looking number? It is just over twice the highest frequency a human ear can typically detect, which is about 20 kHz. There is a theorem in signal processing, called the *Nyquist theorem*, that says you need at least twice your highest frequency of interest to capture a signal faithfully. We will not derive it; the lesson is that the sampling rate is chosen with respect to what the recipient can hear, just as image gamma is chosen with respect to what the recipient can see.)


The number of bits per sample is the **bit depth**, just as in images. CD audio uses 16 bits per sample, allowing 65,536 distinct amplitude levels. Higher-end audio uses 24 bits per sample.


A worked example. Estimate the size of one minute of CD-quality stereo audio. The sample rate is 44,100 per second per channel. The bit depth is 16 bits per sample, so 2 bytes. Stereo means two channels. So one second of audio is $44{,}100 \times 2 \times 2 = 176{,}400$
Again, the actual MP3 you might have on your phone is typically about 1 megabyte per minute. The difference is compression, which is Chapter 5. The raw, uncompressed audio is enormous.


The pattern is the same as for images: take something continuous, sample it on a regular grid (in time, in this case, rather than in space), record each sample as a finite number of bits. The representation choices are the same shape: *how often to sample* (analogous to image resolution) and *how many bits per sample* (analogous to image bit depth). The same tradeoffs apply: too sparse a sampling loses high-frequency content (the "tinniness" of low-bitrate audio), too few bits per sample introduces audible noise (the hiss of cheap recordings).


And the same gamma-encoding-style choice appears: bits per sample can be allocated *linearly* (each step is the same loudness change) or *logarithmically* (each step is the same multiplicative loudness change, matching how the human ear actually perceives loudness). CD audio is linear; most telephone audio is logarithmic.


## 4.4 The Common Pattern: Sample, Quantize, Encode


Three different media, three sets of jargon, one shape. Let us name the shape explicitly.


1. **Continuous reality.** Text exists as an open-ended sequence of meaningful symbols. Images exist as continuously varying light fields. Sound exists as continuously varying air pressure. In each case, the source is something a human or natural process produced without thinking about bits.


2. **Discretize to a grid.** Text is discretized as a sequence of symbols drawn from an agreed alphabet. Images are discretized as a rectangular grid of pixels. Sound is discretized as a sequence of regularly spaced time samples.


3. **Encode each grid cell as bits.** Each symbol gets a codepoint (Unicode). Each pixel gets a brightness or color value (8 bits per channel for typical photos). Each audio sample gets an amplitude value (16 or 24 bits typically).


The choices being made at each stage are choices about what to keep and what to drop. *The grid spacing decides what kinds of detail can be represented at all.* A pixel grid that is too coarse cannot show fine spatial detail no matter how many bits each pixel has. A sample rate that is too low cannot capture high-frequency sound. An alphabet that lacks a character cannot represent text using that character. *The bits per cell decide how finely each captured detail can be distinguished from its neighbors.* Eight-bit color cannot show subtle gradations; 16-bit color can.


These two dimensions (grid resolution and per-cell bits) are the universal levers of digital representation. When someone asks "how should we store this?", they are asking, implicitly, how to set these two knobs. The right setting depends on what the data is, who is going to consume it, and what the consumer can perceive or use.


## 4.5 Seen vs. Built


The Seen layer presents text, images, and sound as *what they appear to be*. You read words; you do not see codepoints. You see a face; you do not see a grid of pixels. You hear music; you do not hear 44,100 samples per second.


The Built layer is the chain of representation decisions sketched above. For text: pick an encoding (UTF-8 is the modern default), assign each character a codepoint, store the codepoints as bytes. For images: pick a resolution, pick a bit depth per channel, choose whether values are linear or gamma-encoded. For sound: pick a sampling rate, pick a bit depth, choose mono or stereo (or surround), choose whether amplitude is linear or logarithmic.


The Seen layer looks unified because the Built layer has been *standardized*. UTF-8, JPEG, PNG, MP3, WAV: these are widely adopted because two parties agreed on the representation, so the bits can travel from one device to another and arrive intact. When the standards work, you do not notice they are there. When they break (a font that does not include a character you wrote, a video codec your old player does not understand), the Built layer becomes visible, and usually you do not enjoy meeting it.


## 4.6 The Ethics of Standard-Making


Standards are decisions about *who is implicitly served*. ASCII implicitly served English speakers. Code-page extensions implicitly served the small handful of languages each happened to include. Unicode, in trying to serve everyone, made some choices that have remained contested: which historical scripts to include, how to handle scripts with regional variations, how to assign codepoints when a "character" could be argued to be one thing or several.


In images, the JPEG standard works extremely well on natural photographs but poorly on text-like or line-art-like images, because it was designed around the statistics of natural scenes. People whose work is mostly line art (architects, illustrators) had to either use a different format (PNG) or accept the artifacts JPEG introduces. The choice was reasonable for the standard's authors and inconvenient for some of its users.


In sound, the MP3 standard relied on psychoacoustic models — models of how the human ear actually processes sound — tuned for typical hearing. People with above-average hearing sensitivity, or with specific listening conditions, sometimes report that MP3 audio sounds "thin" compared to uncompressed. Most listeners cannot tell the difference. The standard's authors made a choice that worked well for the majority and was a small loss for the minority.


The pattern is general. *Every representation standard implicitly defines a typical user and serves that typical user well.* Atypical users get less from it. There is no representation that works equally well for everyone, because efficient representations exploit assumptions about the consumer. Whose typical-ness is encoded into a standard is itself a Level-9 question: who is in the room when the decisions are made; whose perception is taken as the baseline; whose use cases are taken as central. We will return to this thread in Layer V.


### Common Misconception


A common misconception is that "digital is better than analog because digital is exact." This collapses several layers at once. The bits themselves are crisp, in the sense Chapter 2 explained: noise margins make them reliably distinguishable. But what those bits *represent* is almost always a sampled, quantized approximation of an analog reality. A 24-bit color photograph is closer to the original scene than an 8-bit one, but neither is "exact"; both have discretized the continuous light field into a grid. A 192 kHz audio file is closer to the original sound than a 44.1 kHz one, but neither captures every nuance; both have sampled the continuous pressure wave at discrete instants. *Digital is reliable in transmission and storage; analog is continuous at the source; the conversion between them is a representation choice with limits.* Calling digital "exact" hides those limits and produces, in users and engineers alike, the kind of overconfidence that compounds into Patriot-missile-class mistakes.


## 4.7 Exercises


### Concept Check


**Q1.** Estimate the uncompressed size of a 10-megapixel color photograph stored at 8 bits per color channel.


Hint
Pixels times bytes per pixel.


**Answer:** 10 megapixels is 10 million pixels. At 8 bits per channel and 3 channels (red, green, blue), each pixel is 24 bits, or 3 bytes. The total raw size is $10{,}000{,}000 \times 3 = 30{,}000{,}000$
**Q2.** Why was ASCII insufficient for international use, and what general lesson does that tell you about representation choices?


Hint
Count the codepoints ASCII allowed. Think about scripts beyond the Roman alphabet.


**Answer:** ASCII used 7 bits, giving 128 possible codepoints, of which about 95 were printable characters; this was enough for English text and basic punctuation but nowhere near enough for accented Latin characters, let alone other scripts. The general lesson: *a representation that is sized to its original use case will not generalize, and the cost of insufficient sizing is paid by everyone outside the original scope.* This is the Built-layer cousin of the Seen-vs-Built lesson: when you make a choice about how much detail to keep, you are also making a choice about whose detail is kept.


### Application Problems


**Q3.** *(Connects to Chapter 1, ladder reasoning.)* A teacher prepares a slide presentation in English but presents it in a school district with many bilingual students. Two of the embedded text labels render as boxes of question marks when the slides are projected. Locate the bug on the abstraction ladder, hypothesize a cause, and propose a fix.


Hint
This is a representation problem. Which rung of the ladder is being violated?


**Answer:** The bug lives at Level 3 (primitive data types), specifically at the text-encoding sublevel. The most likely cause is a font-encoding mismatch: the slide file uses Unicode codepoints for non-ASCII characters (probably accented Latin letters, Chinese characters, or both), but the projector or its rendering software is using a font that lacks glyphs for those codepoints, so it draws the "missing glyph" placeholder (the box). A fix at Level 3: embed the necessary font in the slide file (most modern presentation formats support this), or ensure the projector has a Unicode-capable font installed. A fix at higher levels: standardize on a slide template that uses an embedded font. The thinking move: *when text "looks wrong," ask which step of the encoding chain broke down*, and check each step in order. The wrong question is "why is the projector broken." The right question is "where between codepoint and pixel did the assumption fail?"


**Q4.** *(Connects to Chapter 3, representation choices have limits.)* You are designing a system that records the loudness of city traffic, sampled once per second, for use in long-term urban planning studies. Each loudness reading ranges from about 30 to 90 decibels. Choose a bit depth per sample and justify it.


Hint
Think about the range, the precision the application needs, and the storage cost.


**Answer:** A reasonable answer is 8 bits per sample. The justification: the loudness range is 60 decibels (from 30 to 90), and urban planning studies typically care about 1-decibel resolution, which gives 60 distinct values; 8 bits provide 256 values, more than enough for 0.5-decibel resolution. Going to 16 bits per sample would buy precision the application does not need, double the storage, and waste network bandwidth if the data is uploaded to a server. Going to 4 bits would give only 16 levels, too coarse: a 4-decibel resolution would blur exactly the kinds of nuances (quiet streets versus moderately noisy ones) the study cares about. The mental move is the same one in Chapter 3: *match the representation to the application's actual needs*. Engineers often default to "double precision" because it is the language default, and most of the time double precision is overkill.


**Q5.** *(Connects to Chapter 2 and Chapter 3.)* Compare the representation choices made for text (UTF-8 codepoints), images (pixel grids with bit depth per channel), and sound (samples per second with bit depth per sample). What is the same about all three? What is different?


Hint
Use the "sample, quantize, encode" pattern from §4.4.


**Answer:** All three share the same shape: continuous (or open-ended) reality is discretized to a grid, and each grid cell is encoded as a finite number of bits. The grids differ in what they discretize: text discretizes the open set of possible characters into a fixed catalog of codepoints; images discretize the continuous light field into a rectangular spatial grid; sound discretizes the continuous pressure wave into a regular sequence of time samples. The per-cell encoding differs in scope: text codepoints can be 1 to 4 bytes (UTF-8), image pixels are typically 24 bits (or 32 with transparency), audio samples are typically 16 or 24 bits. The deeper similarity is that *the choice of grid spacing decides what can be represented at all*, and *the choice of bits per cell decides how finely each captured value can be distinguished*. These are the universal levers of digital representation.


### Think Deeper


**Q6.** *Design a system.* You are building a small accessibility tool that takes spoken English from a microphone, transcribes it to text, and translates the text into a second language. List the representation choices you would have to make at each stage: capturing the voice, transcribing to text, and outputting the translation. Identify at least one place where a representation choice could affect users with unusual speech patterns, regional accents, or low-resource languages.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "If you could only ask the design team ONE question about whose voices this tool serves, what would it be?"


A good answer walks through three stages:


- **Voice capture.** Sampling rate (16 kHz is enough for speech intelligibility; 44.1 kHz is overkill for words but captures more of the speaker's timbre, which downstream models can use); bit depth (16 bits per sample is standard); mono vs. stereo (mono is enough). The choice of sample rate affects whether the model can use prosody (rhythm and intonation), which matters in tonal languages or in cases where pitch distinguishes meaning.
- **Transcription to text.** What text encoding to output (UTF-8 is the universal choice now); what vocabulary the speech recognition model recognizes (which is itself a representation choice about which words and which pronunciations are "in scope"). Speakers with accents that the model was not trained on may receive low-quality transcripts; speakers of regional dialects may have their words rendered as "approximations" in standard form, losing meaning.
- **Translation output.** Choice of target language (a low-resource language may not have a well-developed model, leading to wooden or wrong translations); formatting decisions (does the output preserve the speaker's tone, hesitations, register?).


The accessibility lens makes the representation choices ethical, not just technical. Whoever set the sample rate, the model vocabulary, and the language coverage was implicitly choosing which speakers and which languages would be well served and which would be poorly served. *Every representation choice in this pipeline is also a choice about who the tool works well for.* This is Thread 3 in operation, applied to the choices of Chapter 4.


**Q7.** Consider photography under low-light conditions. A camera sensor captures light, but at low light levels, the signal it produces is small and the random electronic noise it produces is relatively large. Modern phone cameras use computational tricks (taking multiple exposures and combining them) to reduce noise. Discuss how this changes the meaning of "what the camera saw" and whether there are circumstances where the result could be misleading.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Is your phone's low-light photo 'the photo you took' — or something else? Make me a case for either answer."


A camera, especially a phone camera, is no longer a simple recorder of light. It is a *computational pipeline* that takes raw sensor data and applies many transformations: denoising, color correction, sharpening, sometimes face enhancement, sometimes synthesis of detail the sensor did not capture. Each transformation is a representation choice. The final photograph is a *processed inference* of what the scene might have looked like, given the available data and the assumptions baked into the processing pipeline. For most uses (sharing a memory, showing a friend), this is fine and produces better-looking photos than the raw sensor data would. But in legal or scientific contexts (a photograph used as evidence; a photograph documenting a medical condition; an astronomy image), the processed version can mislead. A modern phone might "improve" the moon by blending in details from a learned model rather than from the actual photographed photons, and a viewer with no idea this is happening could draw conclusions from "their" photograph that the photograph cannot support. The general thinking move: *when a representation is the result of substantial computation, treat the representation as a hypothesis*, and ask what the raw data actually supported. The line between "recording" and "synthesizing" used to be clean; modern computational photography has blurred it, and the blur has consequences that few users have been warned about.


## Chapter Summary


Text, images, and sound enter computers by the same general procedure: continuous (or open-ended) source data is discretized onto a grid, and each grid cell is encoded as bits. The grids differ in shape (a sequence of codepoints for text, a 2D pixel grid for images, a 1D sequence of time samples for sound), but the conceptual move is identical. The two levers of digital representation are *grid spacing* (what can be represented at all) and *bits per cell* (how finely the captured values can be distinguished). The cost of each lever's setting is paid in storage, transmission, and processing, and the benefit is paid in fidelity to the original source as perceived by the intended consumer.


ASCII gave way to Unicode because the original representation was correctly sized for its original users and inadequate for the world that adopted it. JPEG works well on photographs because its assumptions match natural-scene statistics, and it works less well on line art because its assumptions do not. MP3 compresses audio efficiently because it exploits psychoacoustic models of typical human hearing. In every case, the representation embeds assumptions about the typical consumer, and those assumptions are also choices about whom the representation serves well.


This chapter built directly on Chapter 2's bits (the substrate) and Chapter 3's representation choices (the contracts). Chapter 5 will take the next step: when storage or bandwidth is tight, what do you throw away on purpose? The answer is *compression*, lossless or lossy, and the choice of which to use is where representation discipline first becomes explicitly an ethical question.

© Socratopia — socratopia.app← PreviousNumbers in a Computer's World: Integer Overflow, Floating-Point Reality, and Why 0.1 + 0.2 ≠ 0.3Next →Compression as Design Choice: Lossless vs. Lossy, and Why That Choice Has Ethical Weight•*ASCII gave way to Unicode, JPEG suits photos but not line art, MP3 banks on typical human hearing—every standard quietly chooses who it serves best. Chapter 5 asks the next question: which bits do we throw away on purpose? That's the first openly ethical call.

Download FreeSocratopia · No reading required · No language barrier