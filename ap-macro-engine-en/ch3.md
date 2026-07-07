# Chapter 3: Nominal vs. Real, and Why Inflation Compounding Matters


Here is a number that should be more disturbing than it usually feels: at 3 percent annual inflation, the dollar in your pocket loses about half its purchasing power in roughly 23 years. Not "feels weaker." Not "buys a bit less." *Half.* And 3 percent is a moderate inflation rate that most central banks and economists would describe as "well-managed" or even "below ideal."


A 25-year-old who saves 10,000 USD in a checking account earning zero interest, and who lives in a 3-percent-inflation economy, will find that money buys roughly 5,000 USD of today's goods by the time she is 48. That is not because something went wrong. That is *baseline inflation* doing what inflation does, compounded over a normal career arc.


Chapter 2 introduced the nominal-vs-real distinction in passing, in the context of GDP growth. This chapter unfolds it carefully. The mathematics is not difficult: it is the geometric compounding you may already have seen for compound interest, but the policy and life consequences are deep and counterintuitive. By the end, you will be able to convert between nominal and real quantities precisely, compute compound inflation over arbitrary periods, and recognize why headlines that report nominal numbers without inflation adjustment can be deeply misleading.


## 3.1 The Bath of Prices


Recall the bathtub from chapter 1. Stocks change through flows. The price level is a stock: a measurement at a single moment of how expensive things are. Inflation is the flow-rate at which the price level changes. The bathtub here holds "how much it costs to buy a representative basket of goods"; inflation is how fast the water rises.


A simple version of the price level: pick a base year, say 2020. Assign the base year a price-index value of 100. In every subsequent year, recompute the index as 100 × (cost of the same basket today / cost of the same basket in 2020). If the basket costs 12 percent more in 2024 than in 2020, the 2024 index is 112. Chapter 4 explores which basket (CPI, PCE, or GDP deflator), but for now any one will do.


**Nominal** means measured in the prices of each year. A nominal value of "32,000 USD per year in 2024" is a measurement made in 2024 dollars. Nominal values rise both because of underlying real change *and* because of price-level inflation.


**Real** means measured in the prices of a fixed reference year. A real value of "32,000 USD per year in 2020 dollars" is a measurement that holds the price level constant at its 2020 level. Real values change only when something genuinely real changes; they are not contaminated by inflation.


### Definition: Nominal value


A **nominal value** is a quantity measured at the prices prevailing at the time of measurement.


In plain language, this means a nominal value uses today's dollars. If you sold a car last year for 25,000 USD and a car this year for 27,000 USD, both of those are nominal values. They are not directly comparable as measurements of "how much economic value did I get?" because the dollars in the two years have different purchasing power.


### Definition: Real value


A **real value** is a quantity measured at the prices of a chosen fixed reference year, usually called the *base year*.


In plain language, this means a real value strips out the effect of price-level change. If we convert both car-sale prices to 2020 dollars, we can compare them as honest measurements of real value received.


The conversion formula:


$\text{Real value in base-year dollars} = \text{Nominal value} \times \frac{\text{Base-year price index}}{\text{Current-year price index}}$← PreviousGDP as Flow — What It Measures, What It Doesn'tNext →The Price Level — CPI vs. PCE vs. GDP Deflator•*Chapter 4 will show how CPI, PCE, and the GDP deflator can each report a different inflation number for the very same month. Want to guess the structural reasons first, jot a hypothesis, then check it against the actual answer together?

Download FreeSocratopia · No reading required · No language barrier