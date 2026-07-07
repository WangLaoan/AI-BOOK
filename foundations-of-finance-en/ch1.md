# Chapter 1: The Time Value of Money


In late September of a fiscal year that has not quite ended, the treasurer of a Memphis-based regional air-freight company sits at a small conference table with two financing offers in front of her. Both pieces of paper would, if signed, hand her company sixty million dollars. The first is from a syndicate of regional banks: a five-year senior term loan at SOFR plus 275 basis points, secured by the company's aircraft fleet. The second is from a private-placement consortium: a seven-year senior note at a fixed coupon of 6.85 percent, also secured by the fleet but with a tighter covenant package. Both proposals would fund the same thing: refinancing an expiring loan that helped buy the airline's twenty-five leased turboprops. Both would settle on the same day. And the two pieces of paper are not, in any meaningful sense, comparable yet.


To compare them, she needs one tool. Not a regulation, not a covenant, not a credit-rating opinion. A tool from the first chapter of any serious finance book ever written. She needs to put both offers on the same axis: not "rate," not "tenor," not "secured by what." A common axis called *present value*. And the moment she puts both offers on that axis, the right answer will not be the one with the lower coupon, and it will not be the one with the longer tenor. It will be the one she can defend to the board with one sentence and a spreadsheet.


This chapter is about that axis. The axis is older than every modern financial instrument and underlies every later chapter of this book. It is the time value of money, the recognition that a dollar today is not the same thing as a dollar tomorrow, and that the difference is something you can measure.


## 1.1 What Problem Is This Solving?


Money does not behave well across time. Pay a contractor today and the contractor cashes the check today; pay a contractor a year from now and three things can happen to the contractor in the intervening twelve months that did not happen in the first scenario. The contractor's other clients might pay early, leaving the contractor flush — making your payment less valuable to them than it would have been a year ago. Inflation might erode what the contract sum buys at the lumber yard, so that the same dollars buy less plywood. Or the contractor might worry that you, the payor, will not actually pay — and discount the contract internally to reflect that risk. Each of these is a way that a future dollar is worth less than a present one. Each is a real, measurable wedge between *promised cash* and *cash you can spend now*.


Finance professionals get paid, in large part, to keep those three things straight. Confusing a future dollar with a present dollar is the most common mistake amateur investors make, and it is the most common mistake corporate finance teams make when they do not respect the discipline. It is the mistake that leads a procurement officer to claim a five-year supplier contract "saves 1M USD" without acknowledging that those savings arrive only after five Christmases. It is the mistake that leads a homebuyer to celebrate a thirty-year mortgage payment of 2,400 USD a month, at five percent interest, without understanding that the first month's payment is almost entirely interest, that the bank is renting money to them at a price they have not stopped to compute, and that over the life of the loan they will pay roughly the same amount in interest as in principal. Both of these mistakes are made every day. Both are dissolved by the same single tool.


So the problem this chapter solves is: when you face a stream of cash that arrives at different times, how do you reduce that stream to a number that lets you compare it to *another* stream, one with different timing, different size, different risk? The answer is the discount-rate identity. You will see this identity several thousand times in this book. The goal of this chapter is to make sure that by the end of it, you can derive it from first principles, criticize the rate it asks for, and recognize when it is the wrong tool.


## 1.2 Three Reasons a Future Dollar Is Worth Less


Before any formula, name the three forces. Each one is independent of the other two; each one can be small or large; in combination, they determine *the discount rate*, the interest rate at which you would happily trade a future dollar for fewer present dollars.


### 1.2.1 Opportunity cost


A dollar you receive today is a dollar you can do something with for the next year: lend it out, invest it, pay down debt, buy a Treasury bill. A dollar you receive a year from now is a dollar you cannot do any of those things with for twelve months. The price of *not having the dollar for twelve months* is the rate of return you could have earned on a comparably safe alternative. If a one-year Treasury bill yields 4.5 percent, then the opportunity cost of waiting a year for a dollar from someone who promises one to you is at least 4.5 percent. You could have had the Treasury bill instead. This is the minimum wedge, the *risk-free* component.


In plain language: a dollar today is worth more because you can put it to work. A dollar next year is worth less because you cannot.


### 1.2.2 Inflation


Even if both dollars are equally safe and you have no other use for them, the dollar you receive a year from now will buy slightly less than the dollar you receive today. A gallon of gasoline that costs 3.50 USD today will plausibly cost 3.57 USD in a year if inflation runs at 2 percent. The dollar's *purchasing power* erodes. Treasury Inflation-Protected Securities (TIPS) exist specifically to disentangle this wedge from the opportunity-cost wedge; we will read TIPS quotes carefully in Chapter 4. For this chapter, the point is: inflation is the second independent reason a future dollar is worth less than a present one, and it is measured in the change in the price level of a basket of goods, not in any individual investor's expectation.


### 1.2.3 Risk


The first two wedges assume you actually receive the future dollar. But the contractor you paid might go out of business. The bond issuer might default. The counterparty to your forward contract might disappear. So the *third* wedge is the probability-weighted hit to expected cash, plus a premium for bearing the variance. You are not just discounting for the time you wait; you are discounting for the uncertainty that the payment will land at all. This is called the *risk premium*, and we will spend a great deal of Chapters 11, 17, 20, and (rigorously) Volume 3 unpacking it.


Three wedges. Opportunity cost, inflation, risk. Each one a real number with a real source. The *discount rate* you apply to a future cash flow is the sum of all three.


## 1.3 The Discount-Rate Identity, Derived


The forces above are economic. Now we make them arithmetic.


Suppose someone offers you 100 USD in one year, with certainty, and your opportunity cost of capital is $r$
Whatever you pay today, call it $PV$
$PV \cdot (1+r) = 100$Next →Compounding, Discounting, and the Spreadsheet That Runs the World•*Three friends, three different discount rates — savings, mortgage, expected stock return — which one would you actually pick for your own dollar? Want to walk into Chapter 2 together and tie that gut answer to the no-arbitrage logic underneath?

Download FreeSocratopia · No reading required · No language barrier