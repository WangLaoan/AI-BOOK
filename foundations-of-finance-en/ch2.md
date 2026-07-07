# Chapter 2: Compounding, Discounting, and the Spreadsheet That Runs the World


It is 6:45 a.m. in a suburban office park outside Minneapolis. Sarah Choi, twenty-eight years old, sits at her desk with her laptop open, two coffees in front of her, and a five-year operating model that — as of 6:43 a.m. — appears to be valuing the proposed acquisition target at 312 million USD dollars. Sarah is an FP&#x26;A analyst at a mid-cap specialty retailer. She has been at the company for three years. The acquisition target is a small competitor that her CFO has been quietly evaluating for the past six weeks. The model is due on the CFO's desk at 9:00 a.m. for a preliminary call with the company's board.


At 6:47 a.m., Sarah notices something. The model uses Excel's `=NPV()` function to compute the present value of five years of projected free cash flows from the acquisition. Sarah types in cell `H42`: `=NPV(0.085, B42:F42)`. The number that returns is 287 million USD. She then types in cell `H43`: `=B42/(1+0.085)^0 + C42/(1+0.085)^1 + D42/(1+0.085)^2 + E42/(1+0.085)^3 + F42/(1+0.085)^4`. The number that returns is 312 million USD.


The two numbers are different by twenty-five million dollars.


Sarah stares at the screen for forty-five seconds. She knows — has known for three years, and learned the hard way at her first internship — that Excel's `=NPV()` function has a famous and subtle bug. The function assumes the first cash flow arrives at the *end* of period one, not at time zero. So `=NPV(0.085, B42:F42)` is computing the present value of B42 as if it arrived in year 1, C42 as if it arrived in year 2, and so on. The "correct" interpretation for a project whose first cash flow happens *now* (at time zero) is to either multiply the result by `(1+0.085)` or to use `=XNPV()` with explicit dates. The bug has been in Excel since at least 1987. It has, by Sarah's rough estimate, cost the corporate-finance profession somewhere between ten and a hundred million person-hours of confusion over its lifetime.


She switches the formula. The CFO will see 312 million USD, not 287 million USD. This will change the strategic recommendation in a meaningful way. The deal is, at 312M USD, plausibly worth a 12 percent IRR. At 287M USD, it is a 14 percent IRR. The difference is what bonus pool gets allocated to the deal team if the acquisition closes, what board-level questions get asked, and — in some realistic world — whether the deal proceeds at all.


This chapter is about that. It is about the family of operations that Chapter 1 introduced (`PV = CF / (1+r)^t`) when those operations are applied to a *stream* of cash flows rather than a single cash flow, and about the spreadsheet conventions that govern how finance is actually computed in 2025. The chapter has two purposes. The first is to give you the geometric-series intuition that makes the discount sum tractable mentally. The second is to teach you the spreadsheet discipline that prevents the most common error in corporate finance — getting the timing wrong by one period because Excel quietly did it for you.


## 2.1 What Problem Is This Solving?


Chapter 1 handled one cash flow at a time. In practice, the world hands you streams of cash flows. A mortgage delivers a payment every month for thirty years (360 monthly cash flows). A corporate bond pays a coupon twice a year for ten years (20 semiannual cash flows) plus a balloon principal repayment at the end. A pension obligates you to pay a retiree a fixed amount every month for the rest of their life (an annuity of uncertain duration). A corporate project produces operating cash flows that vary year by year (an irregular series). To value any of these, you need to discount every cash flow separately and sum them up.


In the abstract, this is just an iteration of the Chapter 1 identity:


$PV = \sum_{t=0}^{T} \frac{CF_t}{(1+r)^t}$← PreviousThe Time Value of MoneyNext →Annuities, Perpetuities, and Mortgage Math•*The JPMorgan and Goldman blow-ups weren't one analyst slipping — they were processes that failed to catch errors any reviewer could spot in five minutes. Ready to move into Chapter 3 and meet the closed-form annuity formulas that finance pros actually carry in their heads?

Download FreeSocratopia · No reading required · No language barrier