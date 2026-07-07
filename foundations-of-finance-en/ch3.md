# Chapter 3: Annuities, Perpetuities, and Mortgage Math


A homebuyer in suburban Phoenix signs the closing documents on a thirty-year fixed-rate mortgage. Loan amount: 400,000 USD. Annual rate: 6.0 percent. Monthly payment: 2,398.20 USD. The loan officer slides the amortization schedule across the desk — a printout that runs to four pages, listing the principal-and-interest split for each of the next 360 monthly payments. The homebuyer flips to month 1. Of the 2,398.20 USD payment, 2,000.00 USD is interest, and only 398.20 USD reduces the loan balance. The homebuyer flips to month 360, the last payment, and reads 11.92 USD of interest, 2,386.28 USD of principal. Somewhere between those two pages, the split crosses 50/50.


The homebuyer asks the loan officer when the crossover happens. The loan officer — accustomed to this question — answers without hesitation: "Month 222. After about 18 and a half years, the monthly payment finally starts going more to principal than to interest." The homebuyer does the math: 222 months is about 61.7 percent of the way through the loan term. The crossover is not at month 180 (the halfway point in time). It is heavily backloaded.


Why? Because the loan officer is selling a mathematical object that is genuinely counterintuitive — an *amortizing annuity* — and the homebuyer's intuition about "fair" linear repayment is colliding with the actual arithmetic of compound interest. The arithmetic is the same arithmetic introduced in Chapter 1 (the discount-rate identity) and summed in Chapter 2 (the geometric series). What is new in this chapter is the *closed form*: the recognition that certain very common patterns of cash flows have algebraic shortcuts so useful that financial professionals carry the formulas in their heads.


This chapter covers the three closed-form patterns that show up everywhere in finance: the annuity, the perpetuity, and the growing perpetuity. It then applies them to mortgages, bonds, and the dividend-discount model. By the end, you will know why the first mortgage payment is mostly interest, how to compute the price of a coupon bond by hand, and what the famous Gordon growth model says about stock valuation — and what it cannot say.


## 3.1 What Problem Is This Solving?


Chapter 2 showed you how to sum a discounted cash flow stream using the geometric series. For a stream of 100 USD per year for ten years at 8 percent, you computed the sum manually as 671 USD. For most real-world situations, this is sufficient: type the cash flows into a spreadsheet, use `=XNPV()`, get the answer.


But certain patterns repeat constantly. A mortgage is a stream of *equal* monthly payments over a fixed term. A traditional pension annuity is a stream of equal annual payments over the retiree's lifetime. A coupon bond is a stream of equal semiannual interest payments plus a balloon principal repayment at maturity. A preferred stock or perpetual bond is a stream of equal payments that continues forever. A common stock with constant dividend growth is a stream of payments that grow at a constant rate forever.


These patterns are not exotic; they describe the majority of contracts in modern finance. Because they recur, finance has developed closed-form expressions for their present values. Memorizing four formulas (annuity PV, perpetuity PV, growing perpetuity PV, future value of annuity) lets you compute the value of a mortgage, a bond, a preferred stock, a dividend-paying common stock, or a pension liability in one line of mental math. Without these formulas, every valuation requires a spreadsheet. With them, you can sanity-check the spreadsheet, and you can build intuition for what drives the answer.


There is a second purpose. The closed forms reveal *which variables drive valuation*. The Gordon growth model says $P = D/(r-g)$
## 3.2 The Annuity: Equal Payments Over a Fixed Term


An *ordinary annuity* is a stream of equal payments made at the *end* of each period for a fixed number of periods. (An *annuity-due* has payments at the start of each period; the distinction matters but the math is essentially the same with a one-period shift.)


For an ordinary annuity of $C$
$PV_A = \sum_{t=1}^{T} \frac{C}{(1+r)^t} = C \cdot \frac{1 - (1+r)^{-T}}{r}$← PreviousCompounding, Discounting, and the Spreadsheet That Runs the WorldNext →Inflation, Real, and the Fisher Wedge•*Maya's weighing whether to buy or lease that twenty-sixth ATR-72 for the MedExpress route — the annuity formula puts both options on the same ruler. Want to run her numbers together and see which way she'd defensibly go?

Download FreeSocratopia · No reading required · No language barrier