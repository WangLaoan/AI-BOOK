# Chapter 4: Annuities and Perpetuities


A retiree will receive a pension of 30,000 USD a year for the next 20 years. A landlord collects 1,200 USD of rent every month. A bond pays its holder 50 USD of coupon every six months for a decade. Each of these is a *stream* of equal payments spaced evenly through time, and a stream like this is so common in finance that it has its own name: an **annuity**.


We could value any annuity with the tools we already have. A 20-year pension is just twenty single sums, each discounted back to today and added up. But "discount twenty payments one at a time" is slow and error-prone, and on an exam it is hopeless. So this chapter does two things. It builds a single shortcut formula that values an entire stream at once, and it confronts the one detail that trips up more candidates than any other in time-value problems: *when* during each period the payment arrives.


## 4.1 The shortcut hidden in a stream


Suppose you will receive a payment $PMT$
$PV = \frac{PMT}{(1+r)^1} + \frac{PMT}{(1+r)^2} + \cdots + \frac{PMT}{(1+r)^N}$← PreviousCompounding Frequency, the Effective Annual Rate, and Continuous CompoundingNext →Uneven Cash Flows, Net Present Value, and Solving for the Unknown•*The chapter closes with a built-in honesty check: when assumed growth meets the discount rate, the formula blows up, a warning that no cash flow can grow forever faster than its own discount rate, or it would be worth more than all the money in the world. Next we drop the equal-payment assumption and value any irregular stream. Want to watch NPV emerge together?

Download FreeSocratopia · No reading required · No language barrier