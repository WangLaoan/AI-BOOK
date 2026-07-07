# Chapter 5: How AI Reads (and Misreads) Language


In Chapter 4, we discovered that AI vision works by detecting hierarchies of patterns — from raw pixels to edges to shapes to objects. The same deep learning engine powers language. But language has properties that make it fundamentally different from images, and understanding those differences is crucial to understanding both what language AI can do and where it goes wrong.


Consider what happens when you read the word "bank." Your brain doesn't retrieve a single meaning — it retrieves something much richer. The word sits in potential relationships with river, money, trust, slope, shot (basketball), robber, and a dozen other concepts. When you encounter "bank" in a sentence, the surrounding words instantly resolve the ambiguity: "the river bank" means something entirely different from "the bank vault." You accomplish this effortlessly in milliseconds.


Now consider teaching a computer to do the same. Where do you start? You can't take a photograph of "bank." There's no visual input to process. The only raw material you have is the symbol itself — the letters B-A-N-K — and the patterns of how it has appeared in vast amounts of text.


How do you get from letters on a screen to meaning in a mathematical model? This chapter tells that story.


## 5.1 From Words to Numbers: Tokenization


Every computation starts with numbers. Before a neural network can process text, that text must be converted into numbers. The process of breaking text into computational units is called **tokenization**.


### Tokens Are Not Always Words


You might assume that the natural unit of text is the word — one word, one number. But this turns out to be inconvenient for several reasons.


First, language has a nearly unlimited vocabulary. New words are coined constantly; technical domains have specialized vocabulary; names are unpredictable; typos create countless variations. A system that treats each word as an atomic unit needs a dictionary of every possible word, which is impractically large and fails completely on anything unfamiliar.


Second, words share internal structure. "Running," "runs," and "runner" all relate to the concept of running. "Unhappy," "unhelpful," and "unbelievable" all share the prefix "un-." A system that breaks words into smaller pieces can recognize these relationships.


### Definition: Token


A **token** is the basic unit of text that a language model processes. Tokens can be words, parts of words, or individual characters, depending on the tokenization method.


In plain language, this means: tokenization is the operation of chopping text into pieces the model can process. In modern large language models, the most common approach uses **byte-pair encoding** or similar methods that produce tokens roughly corresponding to common word fragments. "Running" might be one token. "Unbelievable" might be split into "un" + "believ" + "able" — three tokens. Punctuation is often its own token. Numbers are often split digit by digit.


When you type a message to ChatGPT, the very first thing that happens is your text is tokenized — converted from a string of characters to a sequence of token IDs, each ID being a number corresponding to a fragment of text in the model's vocabulary. The rest of the computation operates on these numbers.


### The Vocabulary


A modern large language model might have a vocabulary of 50,000 to 100,000 tokens — each token represented by a number from 0 to 99,999. Every piece of text you've ever seen can be expressed as a sequence of numbers from this vocabulary.


Your question about quantum physics? A sequence of numbers. Shakespeare's complete works? A sequence of numbers. The Python programming language? A sequence of numbers. The model you're interacting with right now treats all of these equivalently — as sequences of integers.


## 5.2 The Meaning of Meaning: Word Embeddings


Tokens are just integer IDs — arbitrary numbers. The token for "cat" might be 5,432. The token for "dog" might be 12,891. But "cat" and "dog" are related — both are domestic animals, both are pets, both appear in similar contexts. How can the model capture this relationship when the raw token IDs are arbitrary numbers?


The answer is **word embeddings**: representing each token not as a single integer but as a vector — a list of hundreds or thousands of numbers — where the position in that high-dimensional space carries meaning.


### From Integers to Vectors


Think of a simple version: imagine representing each word as a point in two-dimensional space (a plane), where the x-axis represents "animal-ness" and the y-axis represents "domesticity."


- "Cat" might be at position (0.9, 0.95) — very animal, very domestic
- "Dog" might be at position (0.9, 0.93) — very animal, very domestic, close to cat
- "Lion" might be at position (0.95, 0.1) — very animal, not domestic
- "Car" might be at position (0.0, 0.4) — not an animal
- "Hamster" might be at position (0.8, 0.98) — animal, very domestic


In this simplified space, the position of a word captures two facts about it. Words that are similar in meaning would cluster together: cat, dog, and hamster are nearby. Lion is closer to cat and dog than to car, but far from hamster.


Real word embeddings work the same way but in 768 or 1,024 or even more dimensions. There isn't a single dimension for "animal-ness" — the dimensions don't have human-interpretable labels. Instead, hundreds of dimensions collectively encode the word's meaning and usage patterns, in a way that emerges from training.


### Definition: Word Embedding


A **word embedding** is a dense vector representation of a word (or token) — a list of real numbers — where similar words have similar vectors (are close to each other in the vector space).


In plain language, this means: instead of representing "cat" as the single number 5,432, we represent it as a point in a 768-dimensional space, and that point has been placed so that semantically similar words are nearby. The mathematical distance between vectors corresponds to semantic distance between meanings.


### The Remarkable Arithmetic of Meaning


In 2013, researchers at Google made a discovery that surprised the entire field: word embedding arithmetic captures semantic relationships.


The most famous example: take the vector for "king," subtract the vector for "man," and add the vector for "woman." The resulting vector lands closest to "queen" in the embedding space.


$\text{king} - \text{man} + \text{woman} \approx \text{queen}$← PreviousHow AI Sees the WorldNext →The Attention Revolution•*Tokens, embeddings, the long-range context problem — the stage is now set. Chapter 6 delivers the mechanism that actually solved it: attention, which turned out to be all you need, and reshaped the field overnight.

Download FreeSocratopia · No reading required · No language barrier