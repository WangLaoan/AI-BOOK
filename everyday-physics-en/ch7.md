# Chapter 7: How Does Your Phone Make Calls?


You press a name in your contacts list and speak. Half a second later, a person on the other side of the world hears your voice. In those half a second, your voice was converted from sound to electrical signals to numbers, those numbers were packaged into radio waves, those waves traveled from your phone to a cell tower, from the tower through fiber-optic cables under the ocean, up to a satellite, back down to another tower on another continent, back into radio waves, back into electrical signals, and finally back into the air pressure variations that move your friend's eardrum.


Every step of this journey involves physics you've already begun to understand. Let's trace the signal.


---


## 7.1 From Sound to Signal: The Conversion


Sound is a mechanical wave — a pattern of alternating high-pressure and low-pressure regions moving through air. When you speak, your vocal cords vibrate, pushing and pulling air in front of them. Those pressure variations spread outward like ripples on a pond, reaching the microphone on your phone.


Your phone's microphone converts sound into an electrical signal. Inside the microphone is a small membrane that vibrates with the incoming sound waves. The vibrating membrane changes the capacitance (the ability to store electric charge) or resistance of a circuit — and this changing electrical property creates a varying electric current that mirrors the sound wave's pattern. At this stage, the signal is **analog**: it varies continuously, taking any value, in direct proportion to the sound pressure.


### From Analog to Digital: Sampling


To transmit information efficiently over a phone network, the analog signal must be converted to **digital** — a representation using only the numbers 0 and 1. This process is called **analog-to-digital conversion** (ADC).


The process works by **sampling**: measuring the amplitude (strength) of the analog signal at regular, rapid intervals. For phone calls, the signal is typically sampled 8,000 times per second (8 kHz). Each sample's amplitude is then encoded as a binary number — in standard phone calls, using 8 bits (giving 256 possible amplitude levels). More sophisticated audio codecs (as used in modern smartphones) sample at higher rates with more bits per sample, producing higher fidelity.


Why does sampling work? Because human speech contains frequencies only up to about 3,400 Hz. A mathematical theorem (the **Nyquist-Shannon sampling theorem**) states that to accurately capture a signal of maximum frequency $f$
At the receiving end, a **digital-to-analog converter** (DAC) reconstructs the analog waveform from the digital samples, which then drives the speaker membrane, which moves air, which you hear as sound.


### Compression


Raw digital audio for phone calls would be 8,000 samples/second × 8 bits/sample = 64,000 bits/second (64 kilobits/second, or 64 kbps). Modern phone codecs (software algorithms for encoding and decoding audio) compress this dramatically — the Advanced Multi-Rate (AMR) codec used in most mobile calls can reduce the data rate to 4.75–12.2 kbps with essentially no audible degradation. This compression works by exploiting redundancy in speech: silence, repeated sounds, predictable patterns.


The result: a phone call uses far less network bandwidth than you might expect.


---


## 7.2 How Radio Waves Carry Information


The compressed digital signal (a stream of 0s and 1s) must now be transmitted through the air. This is done using radio waves — electromagnetic waves at frequencies lower than microwaves (recall from Chapter 2's table of the electromagnetic spectrum).


### Modulation: Writing Information onto a Wave


A radio wave by itself carries no information — it's just a pure, repetitive oscillation at a fixed frequency. To carry information, the wave must be *modified* in some way that encodes the data. This modification is called **modulation**.


The two classic types:


**Amplitude modulation (AM)**: Vary the amplitude (height) of the wave according to the signal. A 0 bit might correspond to small amplitude, a 1 bit to large amplitude. AM radio works on this principle. Drawback: noise often affects amplitude, corrupting the signal.


**Frequency modulation (FM)**: Vary the frequency slightly according to the signal. FM radio works this way. FM is more resistant to noise than AM because noise is more likely to affect amplitude than frequency.


Modern digital communications use more sophisticated modulation schemes — for example, **Quadrature Amplitude Modulation (QAM)** — that vary both amplitude and phase simultaneously to encode multiple bits per symbol, dramatically increasing the amount of information that can be carried. 4G LTE can use 64-QAM (encoding 6 bits per symbol) or 256-QAM (8 bits per symbol).


### Bandwidth and Information Capacity


How much information can a radio channel carry? This question was answered by Claude Shannon in 1948 in one of the most important results in information theory.


### Definition: Shannon's Channel Capacity Theorem


A channel with bandwidth $B$
$C = B \log_2\left(1 + \frac{S}{N}\right) \text{ bits per second}$← PreviousHow Does GPS Know Where You Are?Next →How Do Electric Cars Work?•*Next time you call someone across the world, picture your voice as 8,000 numbers per second riding invisible waves through cables and air. Ready to see electromagnetism spin a motor? Chapter 8 awaits.

Download FreeSocratopia · No reading required · No language barrier