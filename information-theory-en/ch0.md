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