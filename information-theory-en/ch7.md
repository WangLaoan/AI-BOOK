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