# Chapter 7: Active Fundamental Equity Management


Pinecrest Partners runs a 1.2 billion USD long/short equity book from a small office in Greenwich, Connecticut. The team is six investment professionals plus three on the operations side. The lead PM founded the firm in 2012 after ten years at Lone Pine Capital. The book is concentrated: 35 to 50 longs, 25 to 35 shorts, with the largest long positions sized at 6-8% of capital and largest shorts at 3-4%. The fund runs at 0.5 net (long exposure minus short exposure divided by capital), typical for fundamental long/short equity.


On a Tuesday morning, the lead PM and a senior analyst are preparing the IC pre-read for two positions: a new long pitch in a specialty consumer products company and a new short pitch in a regional bank. The long pitch follows the Capital Group long-thesis template introduced in Chapter 6. The short pitch is structurally different: it must address borrow availability, days-to-cover, squeeze risk, and the catalyst chain that closes a short profitably. This chapter treats both.


## 7.1 What fundamental L/S equity is


Fundamental long/short equity is the practice of constructing concentrated portfolios of single-stock long positions (companies the manager believes are undervalued) and short positions (companies the manager believes are overvalued), with the long-short structure designed to reduce or modulate exposure to broad equity-market direction.


Two key features distinguish fundamental L/S from related strategies:


1. **Fundamental research drives positions.** The thesis for each position is a multi-thousand-word memo addressing the company's competitive position, financial trajectory, valuation, catalysts, and risks. Position sizing reflects conviction-weighted exposure to specific theses.


2. **Long-short structure reduces beta.** A fund with 100% long exposure and 50% short exposure has 50% net long. The market beta is approximately 50% × portfolio long-beta minus short-beta. A typical 0.5 net fund has portfolio beta of 0.4-0.6 vs the market, lower than long-only fund beta of approximately 1.0.


The fundamental L/S category includes firms ranging from 200M USD boutiques to 30B+ USD multi-strategy platforms (Citadel Wellington, Millennium have substantial fundamental L/S allocations). The category has produced famous public-faced firms (Lone Pine, Tiger Cubs, Pershing Square, though Pershing is more activist-concentrated than fundamental L/S, and many quiet successful boutiques.


The category has also produced spectacular failures: Tiger Global's marked-down 2022 venture-PE book, Archegos's 2021 implosion, Long Term Capital Management's 1998 collapse, multiple "value" funds that ran underwater for years before closing. The variance of fundamental L/S outcomes is wide, even among firms with similar approaches.


## 7.2 Kelly criterion and position sizing


A core question for any concentrated fund: how much capital to commit to each position?


The Kelly criterion provides a theoretical answer. Originally derived by John Kelly Jr. (1956) for information transmission and adapted to investing by Edward Thorp and others, the Kelly fraction $f^*$
$f^* = \frac{p \cdot b - (1-p)}{b}$

**Asymmetry of upside and downside.** The "success" case is +20% in price (loss of 20% for the short, which is gain of 20% for the position). The "failure" case is -50% in price (gain of 50% for the short; note this is a position loss of 50%). The 5% probability of -50% loss makes the asymmetric tail risk meaningful.