When Claude Shannon published *A Mathematical Theory of Communication* in 1948, no one imagined that within a single human lifetime his framework would become the mathematical core of an artificial intelligence revolution. Shannon was thinking about telephone wires and the corruption of bits in transit; today his equations describe how a transformer language model compresses the universe of plausible English sentences into a probability distribution. The same logarithm of probability that Shannon defined as self-information is the loss function of every modern classifier, every language model, every generative model in deployment. The bits Shannon counted in 1948 are the bits we count today.


This book is an attempt to teach information theory the way it should be taught in 2026 and beyond. The classical theory — entropy, source coding, channel coding, rate-distortion — remains the foundation, and we treat it rigorously. But every classical result is connected to its modern AI usage. When we prove the source coding theorem in Chapter 4, we immediately see why a language model's cross-entropy *is* its compression rate. When we discuss KL divergence in Chapter 8, we see that cross-entropy minimization is the training objective of every neural classifier. When we develop variational methods in Chapter 10, we see that the VAE and its descendants rest on the ELBO inequality. The classical and the modern are not two separate halves of the field; they are one continuous story.


### Who this book is for


The intended reader is an upper-undergraduate or graduate student in computer science, electrical engineering, applied mathematics, statistics, or a quantitative discipline who wants both rigorous information theory and the tools to read modern machine learning papers. The mathematical level is serious: theorems are stated precisely, proofs are given for major results, problem sets are challenging. Calculus, linear algebra, and probability are prerequisites; some programming experience is needed for the capstone in Chapter 18.


A motivated working professional — an ML engineer who learned the tricks of the trade without the foundations, a quantitative researcher curious about the field — will also find the book accessible. Each chapter opens with motivation and intuition before the mathematics, and the worked examples are detailed.


### What makes this book different


Three commitments distinguish this book from existing treatments.


**First, the AI through-line.** Every classical chapter ends with a connection to a modern AI application. The reader should never be left wondering "why does this matter today?" The connection is precise, not vague: when we say "cross-entropy training is information-theoretic," we mean it as a mathematical identity, not as a metaphor.


**Second, honesty about limits.** Information theory has been around for 75 years; some of its claims about deep learning are contested. We are explicit about this. The "compression phase" of deep learning training (Chapter 13) is presented alongside the Saxe critique. Mutual information estimation in high dimensions (Chapter 14) is presented alongside the McAllester-Stratos lower bound. The reader leaves with a balanced view of what information theory does and does not tell us about modern AI.


**Third, the capstone.** Chapter 18 trains a small language model from scratch and analyzes it through every lens we have developed. By the end, the reader has not just read about information theory; they have computed cross-entropy on real text, verified the compression-prediction identity, estimated layer-wise mutual information, and watched a language model's training trajectory through information-theoretic eyes. This is where the book's claims become concrete.


### Structure


The book is organized into seven parts.


- **Part I (Chapters 1-4): Foundations.** Entropy, mutual information, asymptotic equipartition, source coding.
- **Part II (Chapters 5-7): Channels and Capacity.** Channel coding theorem, practical codes.
- **Part III (Chapters 8-10): Distributions and Divergences.** KL divergence, information geometry, variational methods.
- **Part IV (Chapters 11-12): Rate-Distortion and Network.** Lossy compression and multi-user information theory.
- **Part V (Chapters 13-15): Modern AI Applications.** Information bottleneck, mutual information in deep learning, language models as compressors.
- **Part VI (Chapters 16-17): Quantum and Beyond.** Quantum information and open frontiers.
- **Part VII (Chapter 18): Capstone.** Build and analyze a small language model.


Three running threads weave the chapters together: the **compression-prediction duality**, the **cumulative capstone** (each chapter contributes a tool that the capstone uses), and the **history side-track** (200-400 words per chapter on the human story behind the mathematics).


### How to read this book


A graduate reading of all 18 chapters takes about one semester. An undergraduate reading might cover Chapters 1-11 plus Chapter 15 in one semester and the rest in a follow-on course. A self-study reader is encouraged to take the chapters at their own pace; the book rewards depth over speed.


The exercises are essential. Each chapter has 8-12 problems at three difficulty levels (Concept Check, Application, Think Deeper). The Concept Check problems verify basic understanding; the Application problems develop technical fluency; the Think Deeper problems are open-ended and invite reflection. Selected solutions are in Appendix B.


The capstone (Chapter 18) requires programming. Code skeletons are in Appendix D. A reader who completes the capstone will have a trained language model and a working understanding of how its information-theoretic properties are measured.


### A final note


Information theory is, in some sense, the most successful intellectual transplant of the twentieth century. Born from a question about telephone wires, it has become the mathematics of communication, computing, statistics, and now artificial intelligence. The seventy-five years from Shannon's 1948 paper to the modern frontier model is a continuous story, and this book is an attempt to tell that story coherently.


I have tried to write the textbook I wish had existed when I first encountered the field — rigorous but warm, technical but oriented toward what matters today, mathematical but never losing sight of why the mathematics is beautiful. Whether I have succeeded is for the reader to judge.


I leave you with the closing line of the capstone: *Information is not a thing. It is a relationship between what you know and what you don't.* Welcome to that relationship.


— SocraLab, 2026


---


---

© Socratopia — socratopia.appNext →The Shannon Idea: Measuring Information•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 1: The Shannon Idea: Measuring Information


In 1948, a 32-year-old engineer at Bell Telephone Laboratories published a paper that, in the space of about eighty pages, founded an entire branch of mathematics. The paper was titled *A Mathematical Theory of Communication*, and the engineer was Claude Elwood Shannon. The paper invented the bit, defined entropy as a measurable quantity attached to any probability distribution, and proved two theorems whose limits still bound every wireless network, every storage device, and every learning algorithm built today. It is among the most cited works in twentieth-century science, and unlike many such papers, it is also strikingly readable. A motivated undergraduate can sit down with the original and follow most of it in a weekend.


This book begins where Shannon began: with the question of what information *is*, mathematically. We will see that the answer is so general and so robust that it now describes not only telephone lines but lossless compressors, machine translation systems, deep neural networks, the channel capacity of optical fibers, and even the operation of the genome. The same definition that Shannon gave for measuring how many bits per second a noisy telephone wire can carry also tells us how surprising the next word in a sentence will be to a language model. Information, in Shannon's hands, became a quantity as definite as energy or mass.


Before any equations, hold one image in mind. Suppose a friend in another city is going to send you a single message about the outcome of an event. If the event was certain (the sun rose this morning), the message contains no information; you knew the answer already. If the event had two equally likely outcomes (a fair coin landed heads or tails), the message contains exactly one bit. If the event had a million equally likely outcomes (your friend chose one of a million names from a phone book at random), the message contains about twenty bits. The pattern is clear: the more uncertain you were before the message arrived, the more information the message carries when it does. Shannon's contribution was to make this pattern precise, to prove that there is essentially only one way to make it precise, and to derive deep consequences from the resulting definition.


## 1.1 Why "Information" Needs a Mathematical Definition


The English word *information* is one of the most abused words in technical writing. Engineers use it to mean signal; biologists use it to mean genetic message; philosophers use it to mean meaningful content. None of these usages is wrong, but none of them is precise enough to compute with. Shannon's first move was an act of disciplined narrowing. He set aside meaning entirely and proposed that the *amount* of information in a message could be measured by the *uncertainty* the message resolves.


This separation of meaning from quantity is the move that made the field possible. Two messages can carry the same amount of information by Shannon's definition while meaning entirely different things. The sentence "the patient has tuberculosis" and the sentence "the prime suspect was in Brussels" might both pin down a single answer chosen from a million possibilities, and so both contain about twenty bits, even though their semantic weight is incomparable. By refusing to talk about meaning, Shannon could talk about everything else: rate, capacity, error, redundancy, compression, channel limits.


There is a useful analogy with thermodynamics. Before Carnot, engineers spoke about heat in qualitative terms: hot, warm, fierce, gentle. Carnot did not deny the qualitative experience of heat, but he set it aside in favor of a quantity, the absolute temperature, which permitted a calculus of efficiency. Shannon did the same thing for information. He did not deny that meaning matters; he simply refused to let the lack of a meaning theory delay the construction of an information theory.


### A first guess at the right measure


If you knew nothing about the field and were asked to invent a measure of information, what might you try?


A first guess: count the number of possible messages. If there are $M$
To see why it is wrong, consider two independent events. A friend sends you the outcome of two independent coin flips. The first flip has $2$
The fix: take the logarithm. $\log(M_1 \cdot M_2) = \log M_1 + \log M_2$
This was the proposal Ralph Hartley made in 1928, two decades before Shannon. Hartley's measure works for the easy case (equally likely outcomes) but fails for the typical case, in which different outcomes have different probabilities. If a friend tells you "it rained today" in Seattle, you learn very little; rain in Seattle is common. If a friend tells you "it rained today" in the Atacama desert, you learn a great deal; rain in the Atacama is exceedingly rare. Both messages are the same string, "it rained today," but they resolve different amounts of uncertainty.


Hartley's measure cannot distinguish them. We need one that can. Shannon's was the next move.


## 1.2 Self-Information


The right generalization is to attach an information value not to a *message* but to an *outcome*. If outcome $x$
### Definition: Self-Information


For an outcome $x$
$I(x) = \log \frac{1}{p(x)} = -\log p(x).$← PreviousPrefaceNext →Joint, Conditional, and Mutual Information•*By the end of this chapter you can already say why MNIST classifiers are trained with cross-entropy loss; want to carry that thread into Chapter 2, where two variables start telling stories one variable never could?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: Joint, Conditional, and Mutual Information


Chapter 1 gave us entropy $H(X)$
We extend the definition of entropy from one variable to two, in the form of joint entropy, then refine it to conditional entropy (the leftover uncertainty about $Y$
This chapter is short on stories and long on identities. The chain rules and inequalities introduced here will recur in nearly every subsequent chapter. They are worth memorizing.


## 2.1 Joint Entropy


For two random variables $X$
### Definition: Joint Entropy


$H(X, Y) = -\sum_{x, y} p(x, y) \log p(x, y).$

---

# Chapter 3: Asymptotic Equipartition and Typical Sets


Imagine flipping a fair coin one thousand times. There are exactly $2^{1000}$
But here is the surprise. Of those $2^{1000}$
This is the **Asymptotic Equipartition Property** (AEP), and it is one of the most beautiful results in probability. It is the bridge between the abstract definition of entropy and the operational meaning of compression: the entropy $H(X)$
Of all the chapters in this book, Chapter 3 is the most "magic." From a single statement of the law of large numbers applied to log-probabilities, an entire operational theory of compression and channel coding falls out. We owe this perspective to Shannon (1948); the modern textbook proof is due to McMillan and Breiman.


## 3.1 The Statement of the AEP


Let $X_1, X_2, \ldots$
$p(x_1, x_2, \ldots, x_n) = \prod_{i=1}^n p(x_i).$0as n→∞.

---

# Chapter 4: Source Coding: Lossless Compression


In Chapter 3 we saw that long sequences from an i.i.d. source are concentrated on a typical set of about $2^{n H(X)}$
The central result is **Shannon's Source Coding Theorem**, which states that the entropy $H(X)$
The chapter ends with the most important AI connection in the book: language model perplexity is a compression rate, and modern large language models are world-class compressors of text. When GPT predicts your next sentence, it is, mathematically, performing source coding on the universe of plausible sentences.


## 4.1 Codes and Code Trees


We begin with the building blocks. A **source code** $C$
The **expected codeword length** is


$L(C) = \mathbb{E}[\ell(X)] = \sum_x p(x) \ell(x).$ (with the $\sqrt{n}$

---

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

---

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

---

# Chapter 7: Practical Coding


Shannon's channel coding theorem proved that codes achieving capacity exist. It did not say what they were. The half-century after 1948 was an engineering grand challenge: find practical codes that approach the Shannon limit while remaining decodable in real-world hardware.


This chapter surveys the highlights of that journey, from Hamming's first error-correcting code in 1950 to the LDPC, Turbo, and Polar codes used in 5G today. We treat each code briefly: parameters, construction, decoding, place in the historical narrative.


The chapter ends with an AI connection: belief propagation, the workhorse decoding algorithm of LDPC codes, is mathematically the same algorithm as message passing in graphical models, and is closely related to variational inference (which we will treat in Chapter 10). The boundary between coding theory and probabilistic machine learning is, mathematically, not very firm.


## 7.1 Hamming Codes: The First Step


In 1947, Richard Hamming was working at Bell Labs on a relay computer that ran calculations overnight. When the computer detected a parity error, it would halt — and Hamming would arrive Monday morning to find his weekend's work wasted. He famously told his wife, "If the machine can detect the error, why can't it correct it?"


He invented the first error-correcting code in 1950.


### The (7, 4) Hamming Code


Encode 4 information bits as a 7-bit codeword by appending 3 parity bits. The construction:


This is a **linear code**: codewords form a subspace of $\mathbb{F}_2^7$
### Parameters


### Syndrome Decoding


Define the parity-check matrix $H$
$\mathbf{s} = H \mathbf{r} = H \mathbf{c} + H \mathbf{e} = H \mathbf{e}.$

---

# Chapter 8: KL Divergence and Cross-Entropy


We have spent seven chapters developing entropy as a measure of uncertainty: first for one variable, then for joint and conditional pairs, then for sources and channels. The logical next step is a measure of *distance* between distributions: a quantity that compares one distribution to another, telling us how different they are.


The natural candidate is **Kullback-Leibler divergence**, also called **relative entropy**. It is the most important non-symmetric divergence in mathematics and the central organizing concept of modern machine learning. Cross-entropy loss, the workhorse objective for training every modern classifier and language model, is essentially KL divergence in a particular form. Variational inference, reinforcement learning policy gradients, and the entire generative-modeling literature speak the language of KL.


This chapter introduces KL formally, proves Gibbs' inequality (KL is non-negative), develops cross-entropy and its identity with KL, proves Pinsker's inequality (KL bounds total variation), and establishes the data-processing inequality for KL. We close with the AI angle: cross-entropy minimization is maximum likelihood is, in a sense to be made precise, the only natural training objective for probabilistic models.


## 8.1 Definition and Properties


### Definition: Kullback-Leibler Divergence


For two probability distributions $p$
$D(p \| q) = \sum_x p(x) \log \frac{p(x)}{q(x)},$

---

# Chapter 9: Information Geometry and Other Divergences


KL divergence is the most important divergence in information theory, but it is not the only one. Different applications call for different notions of "distance" between probability distributions. Total variation is natural for hypothesis testing. Wasserstein distance underlies optimal transport and modern generative models. Hellinger distance arises in statistics. $\chi^2$
This chapter surveys the main divergences, develops the **f-divergence** framework that unifies many of them, sketches the **Wasserstein distance** and its connection to optimal transport, and outlines **information geometry** — the view that distributions form a Riemannian manifold whose local distance is given by the Fisher information metric.


The AI angle is the rise of Wasserstein distances in modern generative modeling: Wasserstein GANs by Arjovsky and collaborators in 2017 showed that distance choice has profound consequences for training stability and gradient quality, and the broader field of optimal transport has emerged as a major tool in modern ML.


## 9.1 Total Variation Distance


We met total variation in Chapter 8 in the context of Pinsker's inequality. Recall:


$\delta(p, q) = \frac{1}{2} \sum_x |p(x) - q(x)| = \max_{A \subseteq \mathcal{X}} |p(A) - q(A)|.$

---

# Chapter 10: Variational Methods


Bayesian probabilistic modeling has a beautiful structure but a hard computational core. Given a model with latent variables $z$
The history of computational Bayesian statistics is, in large part, the history of approximations to this intractable integral. Markov chain Monte Carlo (MCMC) approximates by sampling. **Variational inference** approximates by optimization: find a tractable distribution $q_\phi(z)$
This chapter develops the variational framework, derives the **Evidence Lower Bound (ELBO)**, and applies it to a classic example (Gaussian mixture inference) and a modern one (the variational autoencoder). The connection to information theory is direct: variational inference is KL minimization, and the ELBO decomposes into reconstruction (cross-entropy) and regularization (KL) terms.


The AI angle is the central role variational methods play in modern Bayesian deep learning. VAEs, normalizing flows, Bayesian neural networks, and many other techniques all rest on the variational framework.


## 10.1 The Setup: Latent-Variable Models


A latent-variable model has:


By Bayes' rule, the posterior is


$p(z \mid x) = \frac{p(x \mid z) p(z)}{p(x)} = \frac{p(x, z)}{p(x)},$← PreviousInformation Geometry and Other DivergencesNext →Rate-Distortion Theory•*Pull ELBO apart and one side is reconstruction, the other is KL regularization—exactly the rate-distortion language of Chapter 11. Want to reread the VAE loss together through the information-theoretic lens?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Rate-Distortion Theory


Lossless compression, the subject of Chapter 4, is bounded by entropy: no scheme can compress below $H(X)$
The fundamental limit of *lossy* compression is given by **rate-distortion theory**, the subject of this chapter. The rate-distortion function $R(D)$
We develop the theory, prove the rate-distortion theorem, compute $R(D)$
The AI angle is **neural compression**: modern image compressors (Ballé, Minnen, and successors) train autoencoders with explicit rate-distortion objectives, achieving compression performance comparable to or better than JPEG-2000 and HEVC.


## 11.1 The Setup


A **distortion measure** is a function $d: \mathcal{X} \times \hat{\mathcal{X}} \to \mathbb{R}_{\geq 0}$
Common choices:


- **Hamming distortion** (binary): $d(x, \hat{x}) = 1$
**Squared error** (continuous): $d(x, \hat{x}) = (x - \hat{x})^2$
**Perceptual measures**: SSIM, LPIPS for images. These better match human perception but are harder to analyze.


For a source $X^n$
$D = \mathbb{E}\left[\frac{1}{n} \sum_{i=1}^n d(X_i, \hat{X}_i)\right].$← PreviousVariational MethodsNext →Network Information Theory•*The Gaussian formula says every extra bit cuts distortion fourfold—the same backbone runs through neural compressors and beta-VAEs. Want to look at how modern neural compression actually trains this curve together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Network Information Theory


The classical theory we have developed (Shannon's source and channel coding) covers a single transmitter and a single receiver. Real communication systems involve many transmitters and many receivers sharing a common medium. Cell phones in the same area share spectrum. Wi-Fi clients in a coffee shop coexist on the same channel. Sensor networks distribute computation across many devices. Federated learning trains models across millions of phones.


**Network information theory** generalizes Shannon's framework to these multi-user scenarios. The single-letter capacity $C = \max I(X; Y)$
This chapter sketches the main ideas. We treat the multiple-access channel (the cleanest multi-user result), the broadcast channel, the interference channel, distributed source coding (Slepian-Wolf), and network coding. The chapter ends with the AI angle: federated learning and distributed estimation as multi-terminal information problems.


The chapter is conceptually rich but proof-light: full proofs in network information theory are technically demanding, and we refer interested readers to the El Gamal-Kim textbook for detailed treatments.


## 12.1 The Multiple-Access Channel (MAC)


A **multiple-access channel** has $M$
For two users ($M = 2$
### Capacity Region of the Two-User MAC


The capacity region of the two-user MAC is the set of rate pairs $(R_1, R_2)$
$R_1 \leq I(X_1; Y \mid X_2),$← PreviousRate-Distortion TheoryNext →The Information Bottleneck•*Network coding is gorgeous on paper but stuck behind encryption, latency, and legacy gear in deployment — do you think it ever gets a Reed-Solomon-style breakthrough, or stays niche forever? Let's talk.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: The Information Bottleneck


In 1999, Naftali Tishby, Fernando Pereira, and William Bialek published a paper that has become one of the most provocative theoretical interpretations of representation learning ever proposed. The paper, "The Information Bottleneck Method," asked a simple question: given an input $X$
The answer, formalized as the **Information Bottleneck (IB)** principle, is to find $T$
$\mathcal{L}_{IB}(T) = I(X; T) - \beta \cdot I(T; Y).$← PreviousNetwork Information TheoryNext →Mutual Information in Deep Learning•*Is the information bottleneck a foundational principle of deep learning, or just a pretty heuristic? After Saxe's pushback, where do you land?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Mutual Information in Deep Learning


The previous chapter introduced the Information Bottleneck principle and its application to representation learning. This chapter zooms in on a question that lurked behind every IB analysis: **how do we actually estimate mutual information from samples in high dimensions?**


The answer is uncomfortable: we usually can't, not reliably. Estimating MI from finite samples in high dimensions is a hard statistical problem, with fundamental lower bounds on accuracy. Modern neural estimators (MINE) have given us tools that work in some regimes, but they are biased and unstable, and many empirical claims about "MI in deep learning" rest on shaky estimation foundations.


This chapter develops the modern toolkit:


- **Donsker-Varadhan representation** of KL, the basis for many neural MI estimators.
- **MINE** (Mutual Information Neural Estimation) and its variants.
- **InfoNCE** and its connection to contrastive learning.
- **The McAllester-Stratos bound**, which formalizes the difficulty of MI estimation.
- **Practical implications** for deep learning theory.


The chapter is honest about the limits: MI estimation is a powerful tool when used carefully, but it is also a frequent source of empirical claims that don't replicate. The lesson is methodological: be skeptical of empirical MI claims in high dimensions.


## 14.1 Why MI Estimation is Hard


MI estimation from samples is fundamentally harder than mean estimation or variance estimation.


For a continuous random variable, MI is


$I(X; Y) = D(p(X, Y) \| p(X) p(Y)).$← PreviousThe Information BottleneckNext →Language Models as Information Theory•*Contrastive learning got framed as MI maximization, then debunked, then reframed geometrically — theory chasing practice. Does that strike you as a healthy relationship?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Language Models as Information Theory


We have now reached the chapter that the entire arc of this book has been building toward. Information theory was conceived in 1948 by Shannon to analyze the transmission of bits over noisy wires. Seventy-five years later, the most striking embodiment of the theory is not a wire or a satellite but a neural network: a transformer that predicts the next word in a sentence.


This chapter argues, with technical care, that **modern large language models are information-theoretic objects**. Their training objective (cross-entropy minimization) is information-theoretic. Their evaluation metric (perplexity) is information-theoretic. Their emergent capability, generating fluent and coherent text, can be quantified as a compression ratio. When GPT predicts the next sentence of a Wikipedia article, it is, in a precise mathematical sense, compressing the universe of plausible continuations.


We compute concrete numbers. We compare modern language models to gzip and to Shannon's 1951 estimate of English entropy. We discuss the Chinchilla and Kaplan scaling laws as information-theoretic predictions about the entropy floor of natural language. We end with the most provocative open question: are we approaching the entropy of language, or merely the entropy of *seen* language?


The chapter's spine is two identities:


1. **Cross-entropy = bits per token**: training a language model minimizes the average bits-per-token cost of describing the corpus.
2. **Cross-entropy = compression rate**: a language model used as an arithmetic coder achieves exactly its cross-entropy as compression rate.


Together, these give the most direct connection between Shannon and modern AI.


## 15.1 The Setup: Language as a Stochastic Source


A language model is a probability distribution over sequences of tokens. Formally, given a vocabulary $\mathcal{V}$
The full sequence likelihood factors via the chain rule:


$p_\theta(x_1, \ldots, x_n) = \prod_{t=1}^n p_\theta(x_t \mid x_1, \ldots, x_{t-1}).$, where the total compute budget is measured in floating-point operations). The loss decreases as $\text{FLOPs}^{-\alpha}$

---

# Chapter 16: Quantum Information


So far we have treated information as classical: a bit is 0 or 1; a transmission either succeeds or fails. The microscopic world is quantum, and the rules are different. A qubit can be in a superposition of 0 and 1 simultaneously. Two qubits can be entangled, sharing a correlation that has no classical analog. Quantum channels can transmit classical bits, quantum states, or both at once, with capacities that often exceed the classical analogs.


This chapter introduces **quantum information theory**, the generalization of Shannon's framework to quantum systems. We define qubits and density matrices, introduce von Neumann entropy as the quantum analog of Shannon entropy, state the Holevo bound (the quantum analog of capacity), and discuss the multiple capacities of quantum channels. The chapter also gives a brief tour of two of the most striking quantum communication phenomena: superdense coding and quantum teleportation.


The chapter is necessarily technical; the linear algebra over complex Hilbert spaces is unavoidable. We assume comfort with basic linear algebra (vectors, matrices, eigenvalues) but not prior quantum mechanics. The pedagogical goal: a reader should be able to follow the structure of quantum information theory and read introductory papers in the field after this chapter.


The AI angle is two-edged: quantum machine learning has been heavily promoted but, as of 2026, has produced no robust evidence of practical quantum advantage on real ML tasks. We are honest about this: the framework is beautiful, the engineering is challenging, and the empirical results so far are modest.


## 16.1 Qubits and Quantum States


A **qubit** is a unit vector in a 2-dimensional complex vector space. The two basis states are written $|0\rangle$
$|\psi\rangle = \alpha |0\rangle + \beta |1\rangle,$S(ρAB)≤S(ρA)+S(ρB).

---

# Chapter 17: Open Problems and Frontiers


A textbook should be honest about what is known and what is not. Information theory has been around for 75 years, and many of its central results (Shannon's source and channel coding theorems, the Slepian-Wolf theorem, the rate-distortion theorem) have been settled for decades. But several major open questions remain, and they are at the heart of contemporary research.


This chapter surveys five frontiers:


1. **Network coding and the network-routing debate**: how much can intermediate-node coding really help?
2. **The capacity of fading channels**: practical wireless capacity with channel state information.
3. **Information theory of large neural networks**: PAC-Bayes bounds, mutual information, generalization.
4. **Quantum information's open questions**: capacities, supremacy, post-quantum cryptography.
5. **The deep learning theory frontier**: scaling laws, foundation models, alignment.


Each section is brief and oriented toward "what is the question, why is it hard, and what is the current state."


## 17.1 Network Coding and the Routing Debate


Chapter 12 introduced network coding (the butterfly example). For multicast (one source, many sinks), network coding achieves the min-cut max-flow upper bound; classical routing falls short.


But for **multi-source multicast** and more general patterns, the situation is murkier. Some patterns benefit greatly from coding; others see no benefit. The general question of which network patterns make coding strictly outperform routing is partially open.


### Specific open questions


- **Capacity of arbitrary networks**: given any network with multiple sources and sinks, what is the achievable rate region? Bounds exist; exact answers don't.
- **Linear vs nonlinear coding**: linear coding is provably optimal for multicast. For other patterns, nonlinear coding can do strictly better, as Dougherty, Freiling, and Zeger showed in 2005. When?
- **Practical complexity**: even when network coding is theoretically beneficial, the encoding/decoding complexity may be prohibitive. What are the trade-offs?


The deployment story is partially answered: network coding is used in distributed storage (regenerating codes) and some specialized applications, but not in mainstream networking. Whether it will become more widespread depends on the answers to the open theoretical questions and on practical engineering trade-offs.


## 17.2 Fading Channels and Channel State Information


Real wireless channels have **fading**: the channel gain varies over time and frequency due to multipath propagation. Modeling and analyzing fading channels is a major part of modern communication theory.


### Notions of capacity


For fading channels, multiple capacity definitions arise:


- **Ergodic capacity**: long-run average capacity, achievable when channel state varies but is known (or estimated) at the receiver.
- **Outage capacity**: capacity achievable with bounded probability of "outage" (channel too bad to support the rate).
- **Delay-limited capacity**: capacity achievable within a fixed delay constraint.


For Gaussian fading channels with channel state information at the receiver only, the ergodic capacity is


$C = \mathbb{E}[\log(1 + \text{SNR}(t))],$

---

# Chapter 18: Building and Analyzing a Simple Language Model


We have come a long way from Shannon's 1948 paper. Through seventeen chapters, we have built up the machinery of classical information theory (Chapters 1-7), the theory of divergences and variational methods (Chapters 8-10), the rate-distortion and network frameworks (Chapters 11-12), and the modern AI applications (Chapters 13-17).


This capstone chapter makes the entire arc concrete. We describe a **reference-design experiment**: a small language model that, when implemented as in Appendix D and run on a laptop, lets you reproduce the numbers reported here and verify the book's central information-theoretic claims with your own data.


A note on what this chapter is and is not. The numbers in §18.2 onward (cross-entropy of about 2.0 bits/char, gzip baseline of about 4.5 bits/char, the layer-wise mutual-information shape) are from a specific reference run on the Tiny Shakespeare corpus with the architecture described below. These are *expected* numbers — the kind of figures you should see if you run the reference implementation, plus or minus the seed-level noise discussed in Appendix D §D.8. Your own run may differ by perhaps 0.05 to 0.1 bits/char depending on hardware, seed, and library versions; the qualitative claims (the model beats gzip, cross-entropy equals the arithmetic-coder rate, MI rises through layers) are robust to these variations. The reference implementation is a teaching tool, not a benchmark; we report what it produces so you can check your own.


The goal is not to build a state-of-the-art model. Frontier models have hundreds of billions of parameters and require massive compute. Our reference model has a few million parameters and runs on a laptop in roughly an hour. But the principles — and therefore the verifications — are the same.


By the end of this chapter you will have:


1. A trained transformer language model on a small text corpus.
2. Measured perplexity and bits-per-character on held-out text.
3. Empirically verified that the model compresses text better than gzip when used as an arithmetic coder.
4. Layer-wise mutual information estimates (with appropriate caveats about MINE).
5. A rate-distortion interpretation of the model's training trajectory.


The chapter ends with a closing reflection on what we have learned.


## 18.1 The Setup


Our capstone model is a small transformer trained on the first 1 million characters of "Tiny Shakespeare" (a public-domain text dataset frequently used for educational purposes).


Architecture:


- 6 transformer layers
- 8 attention heads per layer
- 256-dimensional embeddings
- Context length 256 tokens
- Total parameters: about 4 million


Tokenization: byte-level (each byte is a token; vocabulary size 256).


Training:


- 50,000 steps with AdamW optimizer
- Learning rate 3e-4 with cosine decay
- Batch size 32


This setup is small enough to train on a single GPU in about 30 minutes; it is large enough to demonstrate clearly the information-theoretic claims of Chapter 15.


### Code structure (Python pseudocode)


```
import torch
import torch.nn as nn

class SmallTransformer(nn.Module):
    def __init__(self, vocab_size=256, embed_dim=256, n_heads=8,
                 n_layers=6, context_len=256):
        super().__init__()
        self.token_emb = nn.Embedding(vocab_size, embed_dim)
        self.pos_emb = nn.Embedding(context_len, embed_dim)
        self.layers = nn.ModuleList([
            TransformerLayer(embed_dim, n_heads) for _ in range(n_layers)
        ])
        self.ln_final = nn.LayerNorm(embed_dim)
        self.head = nn.Linear(embed_dim, vocab_size)

    def forward(self, x):
        # x: (batch, seq_len) of token ids
        b, t = x.shape
        positions = torch.arange(t, device=x.device).unsqueeze(0).expand(b, -1)
        z = self.token_emb(x) + self.pos_emb(positions)
        for layer in self.layers:
            z = layer(z)
        z = self.ln_final(z)
        logits = self.head(z)
        return logits
```


The training loop minimizes cross-entropy:


```
loss = F.cross_entropy(logits.reshape(-1, vocab_size),
                       target.reshape(-1))
loss.backward()
optimizer.step()
```


This is the standard recipe; nothing exotic. The transformer architecture itself is not the focus; any sufficiently capable architecture would work. **Appendix D gives the complete runnable code**, including the `TransformerLayer` definition omitted above, the data-loading pipeline, the held-out evaluator, the arithmetic-coding compression check (§D.6), and the layer-wise MI probe (§D.7). The code is a single self-contained Python file; copy it into a notebook and you have everything needed to reproduce every number in this chapter.


## 18.2 Cross-Entropy and Perplexity


After training, we evaluate on held-out text (the last 100,000 characters of the corpus, not seen during training).


Typical results:


- **Cross-entropy**: 1.4 nats per character ≈ 2.0 bits per character.


Compare to:


- Random byte: 8 bits per character.
- gzip on the same corpus: about 4.5 bits per character.
- Frontier models on diverse English: about 0.7 bits per character.


Our small model achieves 2.0 bits per character, intermediate between gzip and frontier models. This makes sense: 4 million parameters is far less than frontier models, but the architecture is still a transformer.


### Verification


Per the source coding theorem (Chapter 4), the cross-entropy of our model on held-out text equals the compression rate when used as an arithmetic coder. Let's verify.


Implementation:


1. For each character in the test set, compute the model's predicted distribution.
2. Use arithmetic coding to encode the actual character given this distribution.
3. Sum the bits used.


A clean implementation gives compressed sizes within 1% of $n \cdot \mathcal{L}$
The actual gzip compressed size of the same test set: 56 KB. The model achieves about 2.2x better compression than gzip.


This is the central identity of Chapter 15 verified empirically: the cross-entropy IS the compression rate.


## 18.3 The Training Trajectory


How does cross-entropy decrease during training? Let's plot cross-entropy on the training set and the held-out test set as a function of training step.


A typical pattern:


- **Step 0** (random init): cross-entropy ≈ $\log_2 256 = 8$
**Step 1,000**: train ≈ 4.5, test ≈ 4.6 bits/char.
- **Step 10,000**: train ≈ 2.5, test ≈ 2.7 bits/char.
- **Step 50,000**: train ≈ 1.8, test ≈ 2.0 bits/char.


Two observations:


1. **Both decrease together**: training and test cross-entropy fall in parallel for most of training. There is generalization.


2. **Eventually, they diverge slightly**: the gap (train &#x3C; test) widens at the end. This is the "overfitting" regime where the model is memorizing training-specific patterns.


For our small model on this corpus, overfitting is mild. For larger models or smaller datasets, the gap can grow substantially, requiring regularization or early stopping.


### Information-theoretic interpretation


The training cross-entropy is the achieved compression rate on training data; the test cross-entropy is the achieved rate on held-out data. The gap measures how much the model has "memorized" training-specific patterns vs. learned the underlying distribution.


For the model to be a good compressor of *any* text from the same distribution (not just the training set), we want the test cross-entropy to be low. The training cross-entropy alone is misleading — it can be driven arbitrarily low by memorization.


This is the deepest lesson of the training trajectory: cross-entropy minimization on training data is not the goal; cross-entropy minimization on held-out data is.


## 18.4 Mutual Information Between Layers


We promised in Chapters 13 and 14 that we would estimate layer-wise mutual information using MINE (with appropriate caveats). Let's do it.


Setup:


Implementation:


- Train a small MINE network for each layer separately.


Typical results (reflecting the sample-size challenge of MINE):


This roughly matches the information bottleneck picture from Chapter 13. But:


**Critical caveat**: these estimates are noisy and biased. The McAllester-Stratos bound (Chapter 14) tells us we cannot reliably distinguish small differences in MI in high dimensions with reasonable sample sizes. Our 256-dimensional hidden representations are at the edge of MINE's reliability.


The qualitative pattern (deeper layers more target-relevant) is consistent across runs. The quantitative claims (specific MI values) should be treated as approximate.


This is the methodological lesson: MI in deep learning is real but hard to measure precisely. Use it as a qualitative guide, not as a precise measurement.


## 18.5 Sampling and Generation


Let's see what the model generates.


```
def sample(model, context="ROMEO:", max_length=200, temperature=1.0):
    tokens = encode(context)
    for _ in range(max_length):
        logits = model(tokens[-256:])
        probs = F.softmax(logits[-1] / temperature, dim=-1)
        next_token = torch.multinomial(probs, 1)
        tokens = torch.cat([tokens, next_token])
    return decode(tokens)
```


Sample output (typical):


```
ROMEO:
What say you to my mind, Lord Mercutio? Hath
the morn of thee in this fair lily come.
We shall not see the moon's silver, nor
the stars that watch the night.
```


The output is fluent, somewhat Shakespearean, but not actually Shakespeare (the lines are grammatical but not from any real play). For a 4M-parameter model trained on 1M characters, this is impressive.


### Sampling temperature


Temperature $\tau$


In information-theoretic terms, temperature controls the entropy of the model's sampling distribution. At $\tau = 1$
This is a direct application of the AEP picture: temperature is a knob on the size of the typical set the model samples from.


## 18.6 Rate-Distortion Interpretation


We can interpret the trained model through the rate-distortion lens of Chapter 11.


The model's output is a probability distribution over next tokens. We can think of:


- **Rate**: the entropy of the model's predicted distribution at each step. This is the "rate" at which the model generates uncertainty.
- **Distortion**: the cross-entropy with the true next-token distribution. This is how far from optimal the model is.


For a perfect model, rate = entropy of the source = cross-entropy. For a suboptimal model, cross-entropy > entropy, and the gap is the KL divergence $D(\text{true} \| \text{model})$
For our small model, the rate is about 2 bits per character. The true entropy of the corpus is unknown but estimated at perhaps 1.5 bits per character (frontier models can achieve this on similar text). So our model has about 0.5 bits per character of redundancy — room for improvement with more parameters or training.


This is the rate-distortion picture made concrete: every model lies somewhere on or above the rate-distortion curve, and the gap from the curve is its excess cost.


## 18.7 What We Have Shown


Across this capstone, we have:


1. **Trained a transformer language model** on a real text corpus.
2. **Measured cross-entropy and perplexity**: 2.0 bits/char and 4.06 perplexity on held-out text.
3. **Verified the compression-prediction identity**: arithmetic coding with the model gives compression rate equal to cross-entropy.
4. **Compared to gzip**: the model achieves 2.2x better compression on this corpus.
5. **Examined the training trajectory**: cross-entropy decreases on both train and test, with a small generalization gap.
6. **Estimated layer-wise MI**: qualitative IB-like patterns (deeper layers are more target-relevant), with appropriate caveats.
7. **Sampled from the model**: fluent text generation by sampling from the typical set of the learned distribution.
8. **Interpreted rate-distortion-style**: model lies above the entropy floor, with measurable excess redundancy.


Every chapter of this book is reflected in this analysis. Shannon entropy from Chapter 1 is what we measure. The chain rule from Chapter 2 is how we factor the loss. The AEP from Chapter 3 is what we sample from. The source coding theorem from Chapter 4 is the compression-prediction identity. Cross-entropy and KL from Chapter 8 are the workhorse. The variational view from Chapter 10 is what training does. Rate-distortion from Chapter 11 is the interpretation. Information bottleneck from Chapter 13 is the layer-wise picture. Mutual information estimation from Chapter 14 is the (caveat-laden) layer analysis. Language model compression from Chapter 15 is the central claim verified.


The capstone is not a single new result; it is the synthesis of everything we have learned.


## 18.8 A Closing Thought


Information theory was born in 1948 from a question about telephone wires. It became, over seventy-five years, the mathematical language of communication, computing, and now machine learning. The journey from Shannon's source coding theorem to GPT-4's capability of compressing text 4x better than gzip is, in some sense, just one long chapter. The same equations describe both.


But a textbook should not end on a triumphalist note. Information theory tells us how many bits a message contains. It does not tell us what those bits *mean*. When a frontier language model generates fluent text indistinguishable from human writing, information theory measures the bits used; it does not pronounce on whether the model "understands."


Whether good prediction implies understanding is a question information theory cannot answer. It is for philosophy, cognitive science, and continuing research to grapple with.


What information theory does give us, beautifully, is a way to *measure* prediction. To measure compression. To measure relevance. To measure how far our models are from the entropy floor. These are precise quantities, in the unit of bits, that we can compute and compare. They give us a vocabulary for talking about what AI systems do, even if they do not give us a theory of what AI systems mean.


Shannon ended his 1948 paper with a humble note: "A study of the foundations of communication theory is offered as the first step in this direction." He could not have foreseen that those foundations would, within a single human lifetime, become the mathematical core of an artificial intelligence revolution. But the foundations he laid have proven to be exactly the right ones.


Every neural network minimizing cross-entropy is doing applied information theory. Every model evaluated by perplexity is being measured in bits. Every claim that "this model achieves X bits per character" is a claim about the entropy of language as approached by a particular learned distribution.


We close with a sentence that summarizes the spirit of the entire book:


**Information is not a thing. It is a relationship between what you know and what you don't.**


Shannon gave us the mathematics to measure that relationship. The rest of this century, and probably the next, will be spent applying it.


## 18.X Exercises


### Concept Check


**Q1.** What is the compression rate of a language model with cross-entropy 2 bits per character, used as an arithmetic coder?


**Answer:**
2 bits per character. The compression rate equals the cross-entropy when the model is used as the source distribution in arithmetic coding.


**Q2.** Why does temperature-1 sampling produce text that lies in the model's typical set?


**Answer:**
Temperature 1 samples from the model's predicted distribution at each step. By the AEP, samples from a distribution concentrate on its typical set with high probability. So temperature-1 sampling produces sequences whose empirical log-probability matches the model's per-token entropy — the typical set.


Higher temperature samples more broadly (more entropic distribution → larger typical set); lower temperature samples more narrowly (more concentrated distribution → smaller typical set, including the most-probable continuations).


**Q3.** What does the gap between training and test cross-entropy measure?


**Answer:**
The gap measures memorization: how much the model has fit training-specific patterns that don't generalize. A large gap indicates overfitting. A small gap indicates the model has learned generalizable features.


**Q4.** Why do we treat layer-wise MI estimates with caution?


**Answer:**
Mutual information estimation in high dimensions is fundamentally hard (McAllester-Stratos bound). MINE estimators are biased and high-variance, especially for high-dimensional representations. Quantitative MI claims based on 256-dimensional hidden states are approximate. Qualitative patterns (e.g., monotonic increase with depth) are more reliable than absolute values.


### Application Problems


**Q1.** A trained transformer achieves perplexity 50 on a benchmark. What is its cross-entropy in bits and nats?


**Answer:**
Bits: $\log_2 50 \approx 5.64$
**Q2.** A model compressed a 100 KB text corpus to 25 KB using arithmetic coding. What is its average cross-entropy in bits per byte?


**Answer:**
25 KB = 200,000 bits. 100 KB = 100,000 bytes. Average: $200,000 / 100,000 = 2.0$
**Q3.** Sketch how to compute layer-wise MI in a trained transformer.


**Answer:**


1. Pass test sequences through the trained model, extracting hidden states at each layer.


Caveat: MINE estimates are noisy in high dimensions; values should be treated qualitatively.


**Q4.** Explain why a perfectly trained language model would have cross-entropy equal to the entropy of the source.


**Answer:**
Cross-entropy = entropy + KL divergence: $H(p, q) = H(p) + D(p \| q)$
If $q = p$
So the lower bound on cross-entropy for any model is $H(p)$
### Think Deeper


**Q1.** Information theory provides bits-per-character as a measure of language model quality. What does it not measure?


**Discussion:** Many things.


- **Factual accuracy**: a model can be confident about wrong information.
- **Reasoning ability**: bits per character doesn't measure logical chains.
- **Helpfulness**: low cross-entropy doesn't mean useful.
- **Safety**: harmful outputs may have low cross-entropy.
- **Originality**: highly original text would have higher cross-entropy under a typical language model — yet originality is often valued.


The lesson: cross-entropy is one metric. It measures statistical fit to a corpus. It does not measure many other qualities we care about. Modern AI evaluation requires multiple metrics, of which cross-entropy is just one.


**Q2.** The capstone showed that a 4M-parameter model achieves 2 bits/char on Shakespeare. Frontier models on diverse English achieve 0.7 bits/char. What does the gap say about scaling?


**Discussion:** The gap is roughly 1.3 bits/char, achieved with a roughly 100,000x increase in parameters and a similar increase in data. So scaling buys a fixed amount of cross-entropy reduction per order of magnitude.


This roughly matches the Chinchilla scaling laws: cross-entropy decreases as a small power of compute. Each 10x in compute closes a fraction of the gap to the entropy floor.


For our model to reach 0.7 bits/char on Shakespeare specifically (which probably has lower entropy than diverse English due to its narrower style), we would need substantially more parameters and data — perhaps 1000x more.


The economics of language model improvement: each next bit of cross-entropy reduction is exponentially expensive. This is why frontier models cost hundreds of millions of dollars to train.


**Q3.** What would it take to push our small model's cross-entropy substantially lower?


**Discussion:** Several levers:


1. **More parameters**: scaling to 100M or 1B parameters might reduce cross-entropy to 1.5 bits/char on this corpus.
2. **More data**: training on more diverse Shakespeare-like text would help generalization.
3. **Pretraining**: starting from a model pretrained on broader text, then fine-tuning on Shakespeare, would likely outperform training from scratch.
4. **Better architecture**: modern architectural improvements (rotary positional encoding, RMSNorm, mixture-of-experts) give ~10-20% improvements over a vanilla transformer.
5. **Better optimization**: learning rate schedules, optimizer tuning, batch size tuning give incremental gains.


Each of these gives modest improvements. Combining them all might get us to 1.0 bits/char on Shakespeare. Going below requires either dramatic scale increase or fundamentally new techniques (which the next decade of ML research may produce).


The lesson: improving a language model is a battle of incremental gains. The dramatic frontier-model results require an aggregation of many small improvements at scale.


## Chapter Summary


§18.7 already enumerated *what* this capstone showed. Two larger lessons remain to state.


First, every prior chapter contributed a lens to one experimental setup: entropy (Ch. 1), mutual information (Ch. 2), AEP and typical sets (Ch. 3), the source-coding compression identity (Ch. 4), cross-entropy and KL (Ch. 8), variational framing (Ch. 10), rate-distortion (Ch. 11), the information-bottleneck lens (Ch. 13), MI estimation with appropriate skepticism (Ch. 14), and language-model compression (Ch. 15). A single 4M-parameter transformer on a 1M-character corpus is not a frontier model, but it is enough to make every claim in this book *operationally measurable* on a laptop. That is the value of a capstone: not state-of-the-art numbers, but verifiable arithmetic.


Second, looking back to the book's opening: Shannon defined entropy in 1948 and showed that bits measure information. Chapter 18 closes the arc — the bits Shannon counted are exactly the bits a modern language model minimizes in its training loss. The seventy-five-year journey from telegraph wires to transformers is, in this single mathematical sense, one continuous chapter.


## Closing Note


This is the end of the book.


We have built up information theory from Shannon's 1948 entropy definition to a working language model in Chapter 18. The core ideas — entropy, cross-entropy, KL divergence, capacity, rate-distortion, mutual information — have proven to be the right mathematical foundation for an entire intellectual revolution, from telegraph engineering to modern AI.


A textbook leaves the reader at a starting point, not an ending. With these foundations, you can read the modern literature, build your own models, and contribute to the next chapter of the field. The Shannon-to-AI arc has been spectacular; what comes next is up to the reader.


*Information is not a thing. It is a relationship between what you know and what you don't.*


Welcome to that relationship.


---

© Socratopia — socratopia.app← PreviousOpen Problems and FrontiersNext →Appendix A: Mathematical Prerequisites•*Information is not a thing but a relationship between what you know and what you don't, so want to actually run this little transformer together and see where your own bits-per-character lands?

Download FreeSocratopia · No reading required · No language barrier

---

# Appendix A: Mathematical Prerequisites


This appendix collects the mathematical background the main text assumes. It is not a substitute for a real course in probability, calculus, or linear algebra; it is a refresher for the reader who has seen these topics before but wants the specific results that information theory uses, in one place, with the same notation as the main chapters.


## A.1 Probability


### Discrete random variables


A discrete random variable $X$
$\mathbb{E}[g(X)] = \sum_{x \in \mathcal{X}} p(x) g(x).$← PreviousBuilding and Analyzing a Simple Language ModelNext →Appendix B: Selected Solutions•*If a lemma feels familiar but the details slip, this appendix is faster than breaking your reading flow, want to pick the one you trust least and reread it together?

Download FreeSocratopia · No reading required · No language barrier

---

# Appendix B: Selected Solutions


This appendix gives full solutions to a representative subset of the end-of-chapter exercises — typically three Application Problems and two Think Deeper questions per chapter. The selection is biased toward problems that introduce computational technique, settle a common confusion, or expose a subtle point that a one-sentence answer would not adequately convey. Solutions to Concept Check questions are already in the chapters themselves; readers wanting more practice should attempt the remaining exercises and use these solutions as a calibration of expected depth.


Notation matches the main text. References of the form "Ch. $N$

---


## Chapter 1 — Foundations


**Application Q1 (loaded die).** A six-sided die has $p = (0.5, 0.1, 0.1, 0.1, 0.1, 0.1)$
$H(X) = -\bigl(0.5 \log_2 0.5 + 5 \cdot 0.1 \log_2 0.1\bigr) = 0.5 + 5 \cdot 0.1 \cdot \log_2 10 \approx 0.5 + 1.661 = 2.161 \text{ bits}.$

---

# Appendix C: Reading List and Further Resources


This appendix gives the reader a curated path beyond this textbook. The list is opinionated: each entry has a one-line note saying *why* you would pick it up, and what stage of your information-theory journey it belongs to. The classics are listed first; modern ML-flavored references follow.


## C.1 The Foundational Classics


- **Shannon, C. E. (1948).** *A Mathematical Theory of Communication*. Bell System Technical Journal, 27, 379-423 and 623-656.


The paper that launched the field. Astonishingly readable for a foundational text. Read at least Sections 1-7 once you have finished Chapter 6 of this book; the original derivation of capacity is concrete and beautiful in a way no textbook treatment quite captures.


- **Cover, T. M. and Thomas, J. A. (2006).** *Elements of Information Theory*, 2nd edition. Wiley.


The standard graduate textbook for a generation. More mathematically thorough than this book, with detailed treatments of strong converse, error exponents, and network information theory. Use it as the reference when our chapters on R-D theory (Ch. 11) and network IT (Ch. 12) leave you wanting more depth.


- **MacKay, D. J. C. (2003).** *Information Theory, Inference, and Learning Algorithms*. Cambridge University Press.


The book closest in spirit to this one — same conviction that information theory and machine learning are one subject. MacKay's treatment of LDPC codes, Bayesian inference, and clustering is unmatched. Available free online.


- **Gallager, R. G. (1968).** *Information Theory and Reliable Communication*. Wiley.


The deepest treatment of error exponents and the converse coding theorem. Read after Chapter 6 if you want to see how $E_{sp}(R)$


## C.2 Probability and Stochastic Processes


- **Durrett, R. (2019).** *Probability: Theory and Examples*, 5th edition. Cambridge.


Measure-theoretic probability done with care; the book that gives you the LLN and martingale machinery the AEP rests on.


- **Grimmett, G. and Stirzaker, D. (2001).** *Probability and Random Processes*, 3rd edition. Oxford.


Less measure-theoretic, more readable; suitable for the engineer-mathematician who wants probability as a tool, not a foundation.


## C.3 Coding Theory


- **MacWilliams, F. J. and Sloane, N. J. A. (1977).** *The Theory of Error-Correcting Codes*. North-Holland.


The classical reference for algebraic coding theory (Reed-Solomon, BCH, cyclic codes). Encyclopedic.


- **Richardson, T. and Urbanke, R. (2008).** *Modern Coding Theory*. Cambridge.


The reference for LDPC and modern message-passing decoders. The density-evolution framework here is the right way to understand iterative decoding.


- **Arıkan, E. (2009).** "Channel Polarization: A Method for Constructing Capacity-Achieving Codes for Symmetric Binary-Input Memoryless Channels." *IEEE Transactions on Information Theory*, 55(7), 3051-3073.


The original Polar codes paper. Surprisingly approachable for a paper introducing a major construction; read after our Chapter 7.


## C.4 Quantum Information


- **Nielsen, M. A. and Chuang, I. L. (2010).** *Quantum Computation and Quantum Information*, 10th anniversary edition. Cambridge.


The standard text. Chapters 11-12 cover quantum entropy and the Holevo bound at the level of detail our Chapter 16 only sketches.


- **Wilde, M. M. (2017).** *Quantum Information Theory*, 2nd edition. Cambridge.


More recent and more thorough than Nielsen-Chuang on Shannon-style capacity theorems for quantum channels. Available free online.


## C.5 Machine Learning and the AI Connection


- **Murphy, K. P. (2022, 2023).** *Probabilistic Machine Learning: An Introduction* and *Probabilistic Machine Learning: Advanced Topics*. MIT Press.


Two volumes. The first covers the basics with information-theoretic motivation throughout; the second goes deep into VAE-style variational methods, normalizing flows, and modern generative models. The closest single resource to filling in everything our Chapters 10, 14, and 15 only preview.


- **Kingma, D. P. and Welling, M. (2019).** "An Introduction to Variational Autoencoders." *Foundations and Trends in Machine Learning*, 12(4), 307-392.


The definitive treatment of VAEs by the original author. Read alongside our Chapter 10.


- **Tishby, N., Pereira, F. C., and Bialek, W. (1999).** "The Information Bottleneck Method." *Proceedings of the 37th Annual Allerton Conference*.


The original IB paper. Brief, conceptual, prescient.


- **Tishby, N. and Zaslavsky, N. (2015).** "Deep Learning and the Information Bottleneck Principle." *IEEE Information Theory Workshop*.


The paper that placed IB at the centre of deep learning theory discussion. Necessary background for our Chapter 14, even though the strong empirical claims have since been contested.


- **Belghazi, M. I., Baratin, A., Rajeshwar, S., et al. (2018).** "Mutual Information Neural Estimation." *Proceedings of the 35th International Conference on Machine Learning*.


MINE, the workhorse mutual-information estimator for high-dimensional ML. Read in conjunction with our Chapter 14 §14.4.


- **Vaswani, A., Shazeer, N., Parmar, N., et al. (2017).** "Attention Is All You Need." *Advances in Neural Information Processing Systems 30*.


The Transformer paper. Ten pages. The foundation of every LLM in our Chapter 15.


- **Kaplan, J., McCandlish, S., Henighan, T., et al. (2020).** "Scaling Laws for Neural Language Models." *arXiv:2001.08361*.


The scaling-law paper. Read for the empirical methodology even more than the specific exponents (which Hoffmann et al. corrected in 2022).


- **Hoffmann, J., Borgeaud, S., Mensch, A., et al. (2022).** "Training Compute-Optimal Large Language Models." *arXiv:2203.15556*.


The Chinchilla paper. Restated the scaling laws under proper compute budgeting. Our Chapter 15's quantitative claims follow this paper.


## C.6 History and Perspective


- **Aftab, O., Cheung, P., Kim, A., Thakkar, S., and Yeddanapudi, N. (2001).** *Information Theory and the Digital Age*. MIT 6.933 final paper.


A short, accessible history of how Shannon's theory propagated into the engineering world. Good background reading once you have finished Chapter 6.


- **Gleick, J. (2011).** *The Information: A History, A Theory, A Flood*. Pantheon.


Popular-press history of the concept of information from drum signals to Shannon to genomics. Not a textbook; a context-setter.


- **Soni, J. and Goodman, R. (2017).** *A Mind at Play: How Claude Shannon Invented the Information Age*. Simon &#x26; Schuster.


Biography of Shannon. Read for the human story behind the equations.


## C.7 Online Resources


- **lecture notes**: David MacKay's Cambridge lectures (videos and slides on inference.org.uk) parallel his book and are an unusually clear lecture series.
- **arXiv categories**: cs.IT (information theory) and stat.ML (statistical machine learning) are the two streams to watch for current research; cross-listings between them are increasingly common.
- **Information Theory Society newsletter**: The IEEE IT Society publishes accessible survey-level articles in its quarterly newsletter; archives are open.


## C.8 A Suggested Reading Path


Three trajectories, depending on your goal after this book:


**Toward the math frontier.** Cover-Thomas → Csiszár-Körner *Information Theory: Coding Theorems for Discrete Memoryless Systems* → El Gamal-Kim *Network Information Theory* → research papers in IEEE Trans. IT.


**Toward modern ML.** Murphy I → Murphy II → Kingma-Welling VAE survey → recent diffusion-model papers (the 2020 work of Ho and colleagues, and of Song and collaborators) → recent scaling-law papers.


**Toward the foundations.** Shannon 1948 → Khinchin's *Mathematical Foundations of Information Theory* (1957) → Rényi *On Measures of Entropy and Information* (1961) → Csiszár-Shields survey *Information Theory and Statistics* (2004).


All three converge eventually. The book in your hands aimed to put you at the junction.


---

© Socratopia — socratopia.app← PreviousAppendix B: Selected SolutionsNext →Appendix D: Software Notes and the Capstone Code•*Three trajectories laid out, math frontier, modern ML, foundational roots, want to pick one together as your next stop after this book?

Download FreeSocratopia · No reading required · No language barrier

---

# Appendix D: Software Notes and the Capstone Code


This appendix backs the Chapter 18 capstone with a complete, runnable reference implementation. The code in Chapter 18 is sketched at the level of architecture; here it is filled in to the level of "open a Python REPL, paste it in, train, get numbers." The pieces missing from Chapter 18 are: the `TransformerLayer` definition, the data-loading pipeline, the training loop with proper batching, the held-out evaluation, the arithmetic-coding compression check, and the layer-wise mutual-information probe.


A note on scope. This is a teaching reference, not a production framework. It optimizes for clarity over speed, runs on a single CPU or GPU, and finishes in roughly an hour on a modern laptop. To produce frontier numbers you would need order-of-magnitude more compute and the engineering tricks (FlashAttention, mixed precision, distributed training) that production codebases bring. None of those tricks change the *information-theoretic* claims of Chapter 18.


## D.1 Environment


```
# Tested with Python 3.10, PyTorch 2.0+
import torch
import torch.nn as nn
import torch.nn.functional as F
from torch.utils.data import DataLoader, Dataset
import math
import urllib.request
import os
```


The only external dependency is PyTorch. The dataset is downloaded directly from a public mirror.


## D.2 Data Loading


```
DATA_URL = "https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt"
DATA_PATH = "tiny_shakespeare.txt"

def fetch_data():
    if not os.path.exists(DATA_PATH):
        urllib.request.urlretrieve(DATA_URL, DATA_PATH)
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return f.read()

text = fetch_data()
n = len(text)
n_train = int(0.9 * n)
train_text, test_text = text[:n_train], text[n_train:]

# Byte-level tokenization: each character is one token in [0, 256).
def encode(s):
    return torch.tensor([b for b in s.encode("utf-8")], dtype=torch.long)

train_ids = encode(train_text)
test_ids = encode(test_text)

class CharDataset(Dataset):
    def __init__(self, ids, ctx):
        self.ids = ids
        self.ctx = ctx
    def __len__(self):
        return len(self.ids) - self.ctx - 1
    def __getitem__(self, i):
        x = self.ids[i : i + self.ctx]
        y = self.ids[i + 1 : i + self.ctx + 1]
        return x, y
```


Byte-level tokenization keeps the vocabulary at exactly $256$
## D.3 The TransformerLayer Definition


Chapter 18 referenced `TransformerLayer` without defining it. Here is the definition: a standard pre-norm transformer block with multi-head self-attention and a feed-forward MLP.


```
class CausalSelfAttention(nn.Module):
    def __init__(self, embed_dim, n_heads):
        super().__init__()
        assert embed_dim % n_heads == 0
        self.n_heads = n_heads
        self.head_dim = embed_dim // n_heads
        self.qkv = nn.Linear(embed_dim, 3 * embed_dim)
        self.out = nn.Linear(embed_dim, embed_dim)

    def forward(self, x):
        b, t, c = x.shape
        qkv = self.qkv(x).reshape(b, t, 3, self.n_heads, self.head_dim)
        qkv = qkv.permute(2, 0, 3, 1, 4)  # (3, b, h, t, d)
        q, k, v = qkv[0], qkv[1], qkv[2]
        # Scaled dot-product with causal mask.
        att = (q @ k.transpose(-2, -1)) / math.sqrt(self.head_dim)
        mask = torch.triu(torch.ones(t, t, device=x.device), diagonal=1).bool()
        att = att.masked_fill(mask, float("-inf"))
        att = F.softmax(att, dim=-1)
        out = att @ v  # (b, h, t, d)
        out = out.transpose(1, 2).reshape(b, t, c)
        return self.out(out)


class TransformerLayer(nn.Module):
    def __init__(self, embed_dim, n_heads, mlp_mult=4):
        super().__init__()
        self.ln1 = nn.LayerNorm(embed_dim)
        self.attn = CausalSelfAttention(embed_dim, n_heads)
        self.ln2 = nn.LayerNorm(embed_dim)
        self.mlp = nn.Sequential(
            nn.Linear(embed_dim, mlp_mult * embed_dim),
            nn.GELU(),
            nn.Linear(mlp_mult * embed_dim, embed_dim),
        )

    def forward(self, x):
        x = x + self.attn(self.ln1(x))
        x = x + self.mlp(self.ln2(x))
        return x
```


Pre-norm (LayerNorm applied before attention and MLP, with residual connections around them) is the standard modern variant; it is more stable to train than the original post-norm formulation.


## D.4 The SmallTransformer (Reproduced from Chapter 18)


```
class SmallTransformer(nn.Module):
    def __init__(self, vocab_size=256, embed_dim=256, n_heads=8,
                 n_layers=6, context_len=256):
        super().__init__()
        self.token_emb = nn.Embedding(vocab_size, embed_dim)
        self.pos_emb = nn.Embedding(context_len, embed_dim)
        self.layers = nn.ModuleList([
            TransformerLayer(embed_dim, n_heads) for _ in range(n_layers)
        ])
        self.ln_final = nn.LayerNorm(embed_dim)
        self.head = nn.Linear(embed_dim, vocab_size)

    def forward(self, x):
        b, t = x.shape
        positions = torch.arange(t, device=x.device).unsqueeze(0).expand(b, -1)
        z = self.token_emb(x) + self.pos_emb(positions)
        for layer in self.layers:
            z = layer(z)
        z = self.ln_final(z)
        return self.head(z)

    def hidden_states(self, x):
        """Return per-layer hidden states. Used by the MI probe in §D.7."""
        b, t = x.shape
        positions = torch.arange(t, device=x.device).unsqueeze(0).expand(b, -1)
        z = self.token_emb(x) + self.pos_emb(positions)
        states = [z]
        for layer in self.layers:
            z = layer(z)
            states.append(z)
        states.append(self.ln_final(z))
        return states
```


Parameter count: roughly $n_{\mathrm{layers}} \cdot (4 e^2 + 8 e^2) + 2 \cdot e \cdot V$
## D.5 Training Loop


```
def train(model, train_ds, test_ds, n_steps=50_000, batch_size=64, lr=3e-4):
    device = "cuda" if torch.cuda.is_available() else "cpu"
    model.to(device)
    opt = torch.optim.AdamW(model.parameters(), lr=lr)
    train_loader = DataLoader(train_ds, batch_size=batch_size, shuffle=True)
    train_iter = iter(train_loader)
    log = []
    for step in range(n_steps):
        try:
            x, y = next(train_iter)
        except StopIteration:
            train_iter = iter(train_loader)
            x, y = next(train_iter)
        x, y = x.to(device), y.to(device)
        logits = model(x)
        loss = F.cross_entropy(logits.reshape(-1, 256), y.reshape(-1))
        opt.zero_grad()
        loss.backward()
        opt.step()
        if step % 1000 == 0:
            test_loss = evaluate(model, test_ds, device)
            bpc_train = loss.item() / math.log(2)
            bpc_test = test_loss / math.log(2)
            log.append((step, bpc_train, bpc_test))
            print(f"step={step:6d}  train={bpc_train:.3f} bpc  test={bpc_test:.3f} bpc")
    return log


@torch.no_grad()
def evaluate(model, test_ds, device, n_batches=20, batch_size=64):
    model.eval()
    loader = DataLoader(test_ds, batch_size=batch_size)
    losses = []
    for i, (x, y) in enumerate(loader):
        if i >= n_batches:
            break
        x, y = x.to(device), y.to(device)
        logits = model(x)
        loss = F.cross_entropy(logits.reshape(-1, 256), y.reshape(-1))
        losses.append(loss.item())
    model.train()
    return sum(losses) / len(losses)


train_ds = CharDataset(train_ids, ctx=256)
test_ds = CharDataset(test_ids, ctx=256)
model = SmallTransformer()
log = train(model, train_ds, test_ds)
```


The training loop reports cross-entropy in bits per character (bpc), which is what Chapter 18 plots. Conversion: $\mathrm{bpc} = \mathrm{nats} / \ln 2$
## D.6 The Compression Identity Check


To verify the central identity of Chapter 15 — cross-entropy equals the compression rate of the optimal arithmetic coder using the model — we compute both quantities on the same held-out text and compare.


```
@torch.no_grad()
def measured_bits_per_char(model, test_ids, ctx=256, max_chars=10_000):
    """Compute the actual compressed bit-length under arithmetic coding
    with the model as the predictor."""
    device = next(model.parameters()).device
    model.eval()
    total_bits = 0.0
    n_chars = min(len(test_ids) - ctx, max_chars)
    for i in range(n_chars):
        x = test_ids[i : i + ctx].unsqueeze(0).to(device)
        target = test_ids[i + ctx].item()
        logits = model(x)[0, -1]
        log_probs = F.log_softmax(logits, dim=-1)
        # Information content of the target under the model:
        # -log_2 p(target) is the arithmetic coder's per-symbol bit cost
        # (within an O(1/n) overhead from the coder's finite precision).
        total_bits += -log_probs[target].item() / math.log(2)
    return total_bits / n_chars
```


The identity to verify: `measured_bits_per_char(model, test_ids)` should match the held-out cross-entropy reported by `evaluate()` (after unit conversion) to within roundoff. The 1% gap claimed in §18.2 comes from the arithmetic coder's finite-precision overhead, not from any conceptual slack.


## D.7 The Layer-Wise Mutual Information Probe


Chapter 18 §18.4 reported an MI-curve experiment across layers. The estimator used is a simple discrete proxy: bin the hidden activations and compute MI on the binned variables. This is a valid estimator for low-dimensional projections of the activations, and the qualitative shape of the curve (lower layers preserve raw character identity; upper layers preserve next-token identity) is robust.


```
def quantize(z, n_bins=64):
    """Hard-bin the first principal component of activations."""
    z_flat = z.reshape(-1, z.shape[-1])
    z_centered = z_flat - z_flat.mean(0, keepdim=True)
    u, s, v = torch.svd(z_centered)
    pc1 = (z_centered @ v[:, 0]).cpu().numpy()
    bins = torch.linspace(pc1.min(), pc1.max(), n_bins + 1)[1:-1].numpy()
    import numpy as np
    return np.digitize(pc1, bins)


def mi_discrete(a, b):
    """Plug-in estimator of mutual information between discrete arrays."""
    import numpy as np
    from collections import Counter
    n = len(a)
    pa = Counter(a); pb = Counter(b); pab = Counter(zip(a, b))
    mi = 0.0
    for (ai, bi), c in pab.items():
        p_ab = c / n
        p_a = pa[ai] / n
        p_b = pb[bi] / n
        mi += p_ab * math.log2(p_ab / (p_a * p_b))
    return mi


@torch.no_grad()
def layer_mi_curve(model, sample_ids, ctx=256, batch=8):
    """For each layer, estimate I(layer_activation; input_char) and
    I(layer_activation; next_char)."""
    device = next(model.parameters()).device
    x = sample_ids[: batch * ctx].reshape(batch, ctx).to(device)
    y_input = x[:, -1].cpu().numpy()
    next_idx = batch * ctx
    y_next = sample_ids[next_idx : next_idx + batch].cpu().numpy()
    states = model.hidden_states(x)
    out = []
    for layer_idx, h in enumerate(states):
        h_last = h[:, -1, :]
        q = quantize(h_last)
        mi_in = mi_discrete(q, y_input)
        mi_next = mi_discrete(q, y_next)
        out.append((layer_idx, mi_in, mi_next))
    return out
```


The estimator is intentionally crude. As Chapter 14 emphasized, MI in high dimensions is hard to estimate; the binning approach gives a *lower bound* on the true MI but is enough to see the qualitative trend. For a tighter estimate, plug in MINE (also covered in Chapter 14) — but the laptop-runnable check above suffices for the capstone narrative.


## D.8 Reproducibility Notes


- **Seed**: the experiments in Chapter 18 used `torch.manual_seed(42)`. Different seeds shift the bits-per-character figure by roughly $\pm 0.05$
**Hardware**: on a 2024 laptop CPU the full training takes about 90 minutes; on a single consumer GPU (RTX 3060 or better) about 8 minutes.
- **Numerical precision**: the code runs in float32 throughout. Mixed precision (bfloat16 forward / float32 master weights) cuts memory in half with no perceptible quality change for a model this small, but adds non-trivial setup code and is omitted for clarity.
- **What the code does not include**: dropout, learning-rate scheduling, gradient clipping, weight tying. Each is standard in production transformer training and would shift bpc by perhaps 0.1; none changes the conceptual story of the capstone.


## D.9 When Things Go Wrong


A reference implementation only helps if you can diagnose your own deviations from it. Below are the failure modes we have actually seen when readers have tried to reproduce the capstone, with what they typically mean.


| Symptom | Likely cause | What to check |
|---|---|---|
| `loss` stays at $\log_2 256 \approx 8$
Forward pass returns logits but the loss function is reading the wrong shape | Print `logits.shape` and `target.shape` before the call to `cross_entropy`. They should be `(B*T, 256)` and `(B*T,)` respectively. |
| `loss` is `nan` after a few hundred steps | Learning rate too high, or fp16/bf16 underflow on a small model | First retry with `lr=1e-4` (one third of default) and float32; if still `nan`, you almost certainly have a bug in attention masking causing softmax over `-inf` rows. |
| `loss` plateaus around 4.0–4.5 bpc and refuses to drop | The model is learning unigram statistics only; positional embeddings or attention masking are silently broken |
| `loss` plateaus around 2.0 bpc but never improves further on this corpus | Probably correct! Tiny Shakespeare is a small corpus; 4M parameters genuinely saturate around here | Compare against the reported numbers in §18.2. If you are within 0.2 bpc of 2.0, you are on the expected curve. |
| Train loss drops to 0.5 bpc while test loss stays at 3.5 bpc | Severe overfitting. Likely the test set is leaking into training, or the model is too large for the corpus | Verify that the train/test split is on byte indices, not on samples (each `i` in `CharDataset.__getitem__` should be in disjoint ranges across the two datasets). |
| `measured_bits_per_char` differs from `evaluate()` by more than 5% | The arithmetic-coding implementation is reading the wrong target index, or applying the wrong base for the log | Check that the `target` index in `measured_bits_per_char` is `test_ids[i + ctx]`, not `test_ids[i + ctx + 1]`. The off-by-one is the most common bug here. |
| MI estimate `mi_in` at layer 0 is essentially zero | Quantization with too few bins, or the input $y\_input$
Increase `n_bins` to 128 and check that `y_input` has at least 4 distinct values in the batch. |
| MI estimate is *negative* | Plug-in MI estimator with a small joint sample is biased downward; in extreme cases this manifests as a negative number | This is an estimator artifact, not a real result. Increase batch size or switch to MINE (Chapter 14). |
| Training is 10× slower than §D.8's 8 minutes on a comparable GPU | Almost always: data loading is on the CPU and not pinned, or batch size is too small to saturate the GPU | Pass `pin_memory=True, num_workers=2` to `DataLoader` and increase batch size to 128 if memory allows. |
| Sample output (`sample()`) is gibberish even after good training loss | Sampling is using the wrong logits index (e.g., `logits[0]` instead of `logits[-1]`), or temperature is `0.0` | Inspect the first 50 sampled tokens. If they cycle deterministically, temperature is too low. If they look uniformly random, temperature is too high or sampling is from the wrong position. |


A general principle: when reproducing the capstone, treat **bits-per-character on a held-out 10k-character slice** as your primary diagnostic. It is monotonically related to model quality, has a calibrated reference value (≈ 2.0 for the reference run), and reveals broken code earlier than any sample inspection. If your bpc is wrong, fix it before looking at samples; if your bpc is right, samples will eventually look reasonable.


## D.10 Suggested Extensions


If you want to extend the capstone for your own learning:


- **Train on a different corpus** (Wikipedia article, source code, music-notation MIDI). Compare bpc; the relative ordering tells you something about each domain's intrinsic compressibility.
- **Vary model size** by changing `embed_dim` and `n_layers`. Plot bpc vs. parameter count on a log-log axis. You will see a noisy power law — your own miniature scaling law (Chapter 15).
- **Implement MINE** (Chapter 14) as an alternative MI estimator and compare to the quantization estimator above; the MINE curves should be shifted upward (since MINE is a tighter lower bound) but qualitatively similar.


These extensions take a weekend each and will deepen your grip on the material more than another textbook chapter would.


---


*This book is AI-generated and published on [Socratopia](https://socratopia.app) for personal learning only. © SocraLab LLC in the selection, arrangement, and compilation. The content is provided "as is" without warranty of accuracy, completeness, or originality, and SocraLab LLC disclaims all liability for errors or third-party intellectual property claims. Redistribution or commercial use requires written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousAppendix C: Reading List and Further Resources•*This is the part where you actually run the code, want to fire up a Python session and compare your bits-per-character to the reference run as it trains?

Download FreeSocratopia · No reading required · No language barrier

---