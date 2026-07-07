# Chapter 7: The Term Structure II: Forward Rates and Par Rates (Three Views of One Curve)


Chapter 6 gave us the spot curve, one rate per maturity, and ended on a provocative claim: once you know today's 1-year and 2-year spot rates, the rate for borrowing *one year from now, for one year* is no longer free to be anything. The market has already pinned it down. This chapter shows how, and the mechanism is the single most powerful idea in all of finance: **no free lunch.** If a rate could be anything, someone could lock in a riskless profit, and the act of grabbing that profit would move prices until the free lunch vanished. So the rates fit together.


That mechanism is **Thread B**, and this chapter is where it earns its keep on the fixed-income side. We will derive **forward rates**, the rates the curve implies for future periods, purely from the requirement that no arbitrage exist. Then we will meet **par rates**, a third way to express the same information. The grand conclusion is that spot rates, forward rates, and par rates are not three different facts about the world; they are **three consistent views of one underlying term structure**, each convertible into the others. And the no-arbitrage logic we sharpen here is exactly the tool that will price forwards, futures, and options in Chapters 15 and 16.


## 7.1 The forward rate: a rate agreed today for a future period


Picture two ways to invest money for two years, given the spot curve. **Path one:** lend for two years at the 2-year spot rate $z_2$
Both paths start with one unit today, both end two years later, and both are riskless (every rate is locked in at the start). If they produced different final amounts, you would borrow via the cheap path and lend via the rich one, pocketing a certain profit with no money down. No-arbitrage forbids that. So the two final amounts must be equal:


$(1 + z_2)^2 = (1 + z_1)(1 + f_{1,1}).$