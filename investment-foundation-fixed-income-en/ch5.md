# Chapter 5: Money-Market Yields: Discount Basis vs Add-On Basis


So far every bond we have priced lives in the world of years: coupons once or twice a year, maturities of three, five, ten years. But an enormous amount of money moves at the *short* end, in instruments that mature in days or months: Treasury bills, commercial paper, bank certificates of deposit, repurchase agreements. This is the **money market**, the plumbing of short-term finance, and it has a quirk that trips up the unprepared. Money-market instruments quote their yields on conventions that differ from bond yields, and even from each other. Two instruments offering the identical economic return can advertise two different "yield" numbers, and one of those numbers systematically understates what you actually earn.


This chapter is short and almost entirely about a single discipline: **never read a yield without knowing the convention behind it.** That discipline is **Thread C** in its purest form. A yield is not a fact of nature; it is a number produced by a calculation, and the calculation embeds assumptions about which dollar amount you divide by and how many days are in a year. Name those assumptions, or be misled.


## 5.1 Two ways to quote a short-term return


Imagine the simplest short-term instrument: a Treasury bill. It pays no coupon. You buy it today below its face value, and at maturity you collect the full face. Your entire return is the climb from price to face. Suppose a 180-day bill with 100 USD face sells for 98 USD. You make 2 USD on 98 USD invested over half a year. Easy enough. But how should that be quoted as an annualized "yield"? It turns out the market has historically used two genuinely different recipes, and they give two different numbers.


The first recipe, used to quote Treasury bills in some major markets, is the **bank discount yield**. It measures the gain as a fraction of *face value* and annualizes over a *360-day* year.


The second recipe, used for instruments like bank CDs and for stating a "true" return, is the **add-on yield**. It measures the gain as a fraction of the *price actually paid* and annualizes over the actual investment.


The gap between them is not a rounding detail. It is structural, and it always runs the same way: the discount yield comes out *lower* than the add-on yield for the same instrument. Understanding why is the whole point.


### Definition: Bank discount yield (discount basis)


The **bank discount yield** $DR$
$DR = \frac{D}{F} \times \frac{360}{t},$← PreviousYield to Maturity: The One Rate That Ties Price to Cash FlowsNext →The Term Structure I: Spot Rates and the Shape of the Curve•*The ending shows one 180-day bill (pay 98, get 100) wearing three numbers: 4.00% discount, 4.08% add-on, 4.14% bond-equivalent. The takeaway is a discipline, not a formula: before you trust a number, ask exactly how it was computed. Want to verify all three together?

Download FreeSocratopia · No reading required · No language barrier