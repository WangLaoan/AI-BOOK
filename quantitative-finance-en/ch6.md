# Chapter 6: The Volatility Surface


It is 7:00 AM on November 4, 2024. The head of vol trading at Westbridge Securities, a senior trader named Elena, is standing in front of her monitors. The SPX vol surface is up on screen 1, the EUR/USD vol surface is up on screen 2, the swaption cube is up on screen 3, and the risk-aggregator with the firm's overnight exposure is up on screen 4. Eight minutes later, the desk will gather for the morning huddle. Before then, Elena will run a checklist that she has run every morning for ten years.


The first thing Elena does is *not* read the implied vols. The first thing she does is look at the shape of the surface against the previous day's close. The shape of the surface, more than its level, tells her what the market thinks happened overnight. A parallel up-shift in the surface means realized vol came in higher than expected. A steepening of the skew (puts more expensive relative to calls) means the market is more worried about a downside event. A flattening of the term structure means the market expects short-dated vol to converge to long-dated. Each pattern carries information. Elena reads the patterns.


This chapter develops the vol surface as the market's *quoting language* for vanilla options. We will define what implied vol is, walk through the standard quoting conventions (ATM vol, 25-delta risk reversal, 25-delta butterfly, term-structure slope), build the canonical SPX surface snapshot of 2024-11-04, and present the Maya Chen Calibration Diary entry #1 (post-election Heston failure at 5-delta wings). The reader leaves the chapter able to read a vol surface like a desk does, and able to identify the structural reasons why BSM is wrong (a topic Chapters 7-11 will address with successively more sophisticated models).


## 6.1 What Is Implied Volatility?


Given a market price $C^{\text{mkt}}$
$C^{\text{BSM}}(S, K, T, r, q, \sigma_{\text{imp}}) = C^{\text{mkt}}.$172.4