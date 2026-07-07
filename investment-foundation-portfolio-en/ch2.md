# Chapter 2: The Language of Return and Risk — Measuring What a Portfolio Does


A portfolio manager and a poet can both say a stock "did well last year" or "felt risky." The difference is that the portfolio manager can say *how* well and *how* risky, with a number, and then act on it. Chapter 1 argued that risk belongs to the portfolio and depends on how holdings move together. Before we can compute that (before correlation in Chapter 3, the frontier in Chapter 4, or CAPM in Chapter 6), we need the two most basic measurements in all of investing: *how much did it earn*, and *how much did it bounce around*. This chapter builds both, by hand, and is careful about a subtlety that trips up even working professionals: there is more than one honest way to average a return, and choosing the wrong one quietly lies to you.


We open, as promised, with a felt decision.


## 2.1 Two Ways to Average a Return, and Why It Matters


Suppose a fund earns **+50% in year one and −50% in year two.** A salesperson reports the "average annual return" as zero: take +50 and −50, add them, divide by two. Comforting. You broke even, on average.


Now check your bank balance. Start with 100 USD. After year one you have $100 \times 1.50 = 150$
The lesson is that returns *compound*, and compounding does not care about your arithmetic average. Make a judgment before reading on: *which number, the salesperson's 0% or some negative number, honestly describes what happened to your wealth?* The answer is the negative number, and finance gives it a precise name.


### Definition: Arithmetic vs Geometric Mean Return


For a series of periodic returns $R_1, R_2, \ldots, R_n$
- The **arithmetic mean return** is the simple average:


$\bar{R}_{\text{arith}} = \frac{R_1 + R_2 + \cdots + R_n}{n}$.