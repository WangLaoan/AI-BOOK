# Chapter 4: Yield to Maturity: The One Rate That Ties Price to Cash Flows


In Chapter 3 we took the market yield as given and computed the price. But walk onto a real trading desk and you will find the information flowing the other way. Screens quote *prices*. What an investor wants to know is the *return*: if I pay this price for this bond, what rate am I actually earning? Answering that question means running the pricing equation backwards, holding the price fixed and solving for the yield. The answer has a name you have heard before you understood it, and now you will understand it: **yield to maturity**.


Yield to maturity is the most-quoted single number in fixed income, and also the most quietly misunderstood. It is genuinely useful, a clean one-number summary of a bond's return. It also makes a promise it cannot fully keep, and a careful analyst knows exactly where the promise frays. So this chapter does two jobs. First, define and compute YTM. Second, and just as important, state precisely what it assumes and what it does and does not guarantee. That second job is where **Thread C**, the model is a map and not the territory, truly begins.


## 4.1 The same equation, read backwards


Recall the Aurora 5% bond priced at 957.88 USD when the market yield was 6%. Now flip the problem. Someone shows you the Aurora bond trading at 957.88 USD and asks: what return does that price imply? You already know, because we built it: the yield that makes the cash flows present-value to 957.88 USD is 6%. That 6% is the yield to maturity.


### Definition: Yield to maturity (YTM)


The **yield to maturity** of a bond is the single discount rate $y$
$P = \sum_{t=1}^{n} \frac{C}{(1+y)^t} + \frac{F}{(1+y)^n}.$← PreviousPrice Is Present Value: Valuing a Bond from Its Cash FlowsNext →Money-Market Yields: Discount Basis vs Add-On Basis•*The ending makes the reinvestment assumption bite: a 5% par bond whose coupons reinvest at 3% realizes only 4.82%, not 5%. YTM is a conditional model of return, not a guarantee. Next come money-market conventions — want to verify that 4.82% together first?

Download FreeSocratopia · No reading required · No language barrier