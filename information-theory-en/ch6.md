# Chapter 6: The Channel Coding Theorem


In 1948, Shannon proved a result that nobody believed for years afterwards.


The conventional wisdom of mid-century communication engineering held that noise was an enemy. Any noisy transmission medium (a telephone wire, a radio link, a magnetic tape) corrupted some fraction of the bits passing through it. To get a low error rate, you had to lower the transmission rate: send each bit slowly enough, with enough redundancy, that the receiver could be confident of the original. The noisier the channel, the slower you had to go. To achieve *zero* error, you would have to slow to zero. Reliable communication and high transmission rates were thought to be in fundamental tension, with a continuous trade-off between them.


Shannon proved this folk wisdom wrong. He showed that for any noisy channel with capacity $C$
This is the **Channel Coding Theorem**. It is the deepest result in information theory, and arguably one of the most beautiful results in all of mathematics. The proof technique, random coding, is simultaneously elegant and stunning. Shannon proved that good codes exist not by constructing one, but by showing that the *average* of all possible codes (with codewords drawn at random) achieves capacity. Therefore at least one code does. Engineers spent the next fifty years trying to find such codes; the modern era of LDPC and Turbo codes (Chapter 7) is essentially the story of catching up to Shannon's promise.


This chapter proves the theorem in the i.i.d. discrete case. The proof is technical but worth following carefully; the random-coding argument and the joint-typicality decoding strategy are the most-cited proof techniques in information theory and reappear in modern guises in deep learning theory.


## 6.1 The Setup


Let's be precise about what we are claiming. A code of rate $R$


The **error event** is $\{\hat{m} \neq m\}$
$\bar{P}_e = \frac{1}{2^{nR}} \sum_{m=1}^{2^{nR}} \Pr(\hat{m} \neq m \mid \text{sent } m).$← PreviousChannels and CapacityNext →Practical Coding•*Random coding, joint-typicality decoding, Fano's inequality — that trio is among the most quoted proof techniques in all of information theory; want to step with me into Chapter 7 and watch fifty years of engineers finally catch up to Shannon's promise?

Download FreeSocratopia · No reading required · No language barrier