# Chapter 6: The Term Structure I: Spot Rates and the Shape of the Curve


We have been quietly cheating. Since Chapter 3 we have discounted every one of a bond's cash flows at a *single* rate, the yield to maturity. But pause on how strange that is. A coupon arriving in one year and a principal arriving in ten years live in completely different interest-rate worlds, yet we have been discounting both at the same number. Is a dollar one year out really subject to the same rate as a dollar a decade out? Markets say no. There is a whole **structure** of rates, one for each horizon, and this chapter introduces it.


The payoff is large. Once you see that each maturity carries its own rate, two things click into place. First, you learn the genuinely correct way to price any bond, as a bundle of single payments each discounted at *its own* rate. Second, you can read the **yield curve**, the market's snapshot of rates across maturities, whose shape carries real information about the economy. And lurking underneath is the first appearance of **Thread B**, no free lunch: the rates at different maturities are not independent numbers; they are bound together by arbitrage, a constraint we will exploit hard in Chapter 7 and again throughout the derivatives block.


## 6.1 The cleanest possible bond: a single dated payment


To build a structure of rates, start with the simplest instrument, the one whose rate is unambiguous: a zero-coupon bond. It has exactly one cash flow, the face value at maturity. Its yield is therefore a pure, clean rate attached to a single date, with no coupons muddying the picture. We give that rate a name.


### Definition: Spot rate


A **spot rate** (or zero-coupon rate) $z_t$
$PV = \frac{C_t}{(1 + z_t)^t}.$, so $z_2 = 2.5\%$