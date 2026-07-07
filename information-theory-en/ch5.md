# Chapter 5: Channels and Capacity


The first half of this book, Chapters 1 through 4, has been about a single object: an information source, characterized by a probability distribution, sending symbols. We learned how to measure the information of a single outcome (self-information), of a distribution (entropy), of a pair (joint, conditional, mutual information), and of long sequences (the Asymptotic Equipartition Property). We saw how to compress a source losslessly down to its entropy.


The other half of Shannon's framework concerns *channels*: the noisy media over which messages are transmitted. Telephone wires, radio links, optical fibers, magnetic tapes, neural synapses, the human ear-brain system — all of these are channels. Each one corrupts what is sent in some characteristic way: bits flip, samples blur, signals fade.


The deep question Shannon answered in 1948 is: *given a noisy channel, what is the maximum rate at which information can be transmitted reliably across it?* The answer, given by the **channel capacity** $C$
This chapter sets up the machinery. We define channels, give the canonical examples (BSC, BEC, Z-channel, Gaussian), define capacity, and compute it for the canonical cases. The next chapter (Chapter 6) proves Shannon's coding theorem — the deepest theorem in the book.


The AI angle in this chapter is the *noisy channel model* of decoding: machine translation, speech recognition, even modern denoising diffusion can be viewed as channel-decoding problems. The noisy channel framework is older than the field of natural language processing, and it has resurfaced in modern guise as foundational to LLM-based decoding.


## 5.1 What Is a Channel?


A **discrete memoryless channel** (DMC) consists of:


The "memoryless" property means that successive uses of the channel are conditionally independent given the inputs: $p(y_1, \ldots, y_n \mid x_1, \ldots, x_n) = \prod_i p(y_i \mid x_i)$
The transition distribution can be encoded as a matrix $P$
$p(y) = \sum_x p(x) P_{xy}.$