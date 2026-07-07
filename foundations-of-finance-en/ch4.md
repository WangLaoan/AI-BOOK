# Chapter 4: Inflation, Real, and the Fisher Wedge


Sometime in 1923, in the city of Berlin, a man buys a beer in the late afternoon and, by the time he finishes it, the price of beer has gone up. Maybe not for that beer (he has already paid) but for the next one. The waiter brings the bill for the second beer and the price is different from the price of the first. By evening, when the man is paying with bills from his wallet, he discovers that the bills he is using are worth less than they were that morning. By the next morning, the cost of bread for breakfast has doubled from the previous morning's cost. By the end of November, the German mark has lost so much value that workers are paid twice a day, walk straight from the cashier to the bakery, and buy enough bread to last the next twelve hours.


This is hyperinflation. The numbers are by 1923 standards, and they remain among the most extreme price-level changes in recorded financial history. By the time the German currency stabilized in November 1923, one US dollar exchanged for 4.2 trillion marks. The pre-war exchange rate, in 1914, had been 4.2 marks per dollar. The mark had lost essentially all of its value.


The same century, far more sedately, has seen the US dollar lose roughly 96 percent of its purchasing power. A 1925 dollar buys what about 4 cents would buy today. This is *not* hyperinflation: it is the cumulative effect of a century of modest annual inflation (typically 2 to 4 percent in normal years, with a notable spike in the 1970s and another in 2021-23). The arithmetic is the same in both cases; only the rate differs.


Chapter 1 named inflation as one of the three reasons a future dollar is worth less than a present one. Chapters 2 and 3 built the present-value and annuity tools without distinguishing nominal from real cash flows. This chapter closes that gap. By the end, you will be able to derive the Fisher equation precisely (not just the approximation), read a TIPS quote, distinguish nominal and real interest rates in any context, and recognize when an apparently "high-return" investment is actually losing purchasing power.


## 4.1 What Problem Is This Solving?


Money has two roles. One is as a *unit of account* — a way of measuring economic value. The other is as a *store of value* — a way of preserving purchasing power across time. The two roles conflict whenever the unit of account is itself drifting. If you measure a project's expected returns in nominal dollars, but the dollars themselves are depreciating in purchasing power at 5 percent per year, then a "10 percent nominal return" is really a "5 percent real return" — and the project might be making you poorer in real terms even while its dollar value is growing.


The conflict shows up everywhere in finance. A bond paying a 4 percent coupon in an environment with 3 percent inflation is delivering only 1 percent real return — and the bondholder is losing 3 percent of purchasing power per year on the principal. A wage offer of 100,000 USD per year for the next five years is offering less and less purchasing power each year if inflation is positive. A pension that pays a fixed 50,000 USD per year for life is worth steadily less in real terms; pensioners who locked in 1985's level of payments and lived through the 30 percent cumulative inflation of 1985-1995 lost a third of their purchasing power. A homebuyer who locks in a 6 percent mortgage in an environment of 2 percent inflation is paying a 4 percent real rate; if inflation later rises to 5 percent, the real rate falls to 1 percent and the homebuyer wins (the loan principal becomes "cheap" to repay in inflated dollars).


The problem this chapter solves is: how do you separate the inflation wedge from the rest of the discount-rate identity? How do you compare cash flows in different inflation environments? And how do markets price inflation explicitly through TIPS, breakeven inflation rates, and inflation-linked derivatives?


The tool is the Fisher equation. It is named for Irving Fisher (1867-1947), a Yale economist who developed the formal relationship between nominal and real interest rates in his 1907 work on the theory of interest. The equation is one of the cleanest results in monetary economics; understanding it is the difference between thinking about returns in dollars and thinking about returns in actual purchasing power.


## 4.2 Nominal vs Real: The Basic Distinction


A *nominal* quantity is measured in the dollars of the period in which it is denominated. A bond paying 1,000 USD in five years pays 1,000 USD nominal, regardless of what 1,000 USD buys in five years versus what it buys today. A salary of 100,000 USD in year 1 of a contract is a 100,000 USD nominal salary, regardless of what 100,000 USD buys at the time it is paid.


A *real* quantity is measured in constant-purchasing-power units — typically expressed in terms of the dollars of a specific base year. A 1,000 USD nominal payment received in five years, if cumulative inflation over those five years is 10 percent, is worth approximately 909 USD in *today's* (base-year) dollars. The real value is what you can buy with the payment.


The bridge between nominal and real is the *inflation rate*. If the price level rises by $\pi$
To compute a *real* present value, you have two equivalent approaches:


(1) Deflate the nominal cash flows to real values, then discount at the *real* discount rate.
(2) Discount the nominal cash flows directly at the *nominal* discount rate.


Both give the same answer if the Fisher identity holds (which we derive next).


### Worked example


A bond pays 1,000 USD in 5 years. Expected inflation over those 5 years is 3 percent per year. The nominal discount rate is 6 percent.


**Approach 1 (real-on-real)**: Real value of 1,000 USD in 5 years = $1{,}000 / (1.03)^5 = 1{,}000 / 1.1593 = 862.61$
**Approach 2 (nominal-on-nominal)**: Discount the nominal cash flow at the nominal rate: $1{,}000 / (1.06)^5 = 1{,}000 / 1.3382 = 747.26$
Same answer to within rounding. The two approaches must agree by construction — both are computing the same economic quantity (today's purchasing-power equivalent of 1,000 USD in five years).


In practice, most financial calculations are done in nominal terms because (a) contracts are denominated in nominal currency, (b) observed market yields are nominal, and (c) the inflation rate over the life of the cash flow is uncertain and would have to be forecast. Real calculations are reserved for situations where the cash flow is contractually inflation-linked (TIPS, some pension formulas) or where the analyst explicitly wants to compare purchasing-power outcomes.


## 4.3 The Fisher Equation, Derived Precisely


The relationship between nominal and real interest rates is exact, not approximate. Start from the definitions:


If you invest one dollar today, after one period you have $1 \cdot (1+i)$
$\frac{1 \cdot (1+i)}{1+\pi}$← PreviousAnnuities, Perpetuities, and Mortgage MathNext →The Income Statement Through a Credit Lens•*The 2022 rate shock was the wake-up slap for a generation that grew up in low-inflation calm — pensions, mortgages, and TIPS all repriced in months. Part I ends here; ready to step into the world of the three financial statements together?

Download FreeSocratopia · No reading required · No language barrier