# Chapter 8: Interest-Rate Risk I: Duration as Sensitivity (Macaulay, Modified, Money Duration, PVBP)


We know from Chapter 3 that when yields rise, bond prices fall. That tells us the *direction*. This chapter and the next answer the question that actually matters to anyone holding bonds: by *how much*? If rates jump by one percentage point, does my bond lose 1% of its value, or 5%, or 12%? The answer differs enormously across bonds, and measuring it is the single most heavily tested skill in fixed income, and one of the most useful in practice. The measure is called **duration**, and despite its forbidding reputation it is, at heart, just **Thread A** with a derivative taken: duration is how steeply the present-value sum responds when you nudge the discount rate.


Before any formula, build the intuition, because the formula is meaningless without it. Picture two bonds. Bond A pays back almost everything soon; Bond B pays back almost everything far in the future. When rates move, which price moves more? Recall from Chapter 3 that distant cash flows are discounted by larger exponents, so they are more sensitive to the rate. Bond B, with its money parked far out, swings more. Duration is the precise way to say "how far out, on average, is this bond's money," and that average arrival time turns out to *be* its sensitivity. Hold that picture: **duration measures how far away a bond's value sits in time, and that is exactly what makes it rate-sensitive.**


## 8.1 Duration as the balance point of the cash flows


Let me make the "average arrival time" idea concrete with a bond we can compute completely. Take a 3-year bond, 100 face, 5% annual coupon (cash flows 5, 5, 105), priced at par because its yield equals its coupon at 5% (verify: it prices to 100.00).


Each cash flow has a present value, and we can ask: what fraction of the bond's total value does each one represent? Then weight each cash flow's *time* by that fraction. The result is the value-weighted average time to receive the bond's money.


| Time $t$
Cash flow | PV at 5% | Weight (PV/Price) |
|---|---|---|
| 1 | 5 | 4.7619 | 0.047619 | 4.7619 |
| 2 | 5 | 4.5351 | 0.045351 | 9.0703 |
| 3 | 105 | 90.7029 | 0.907029 | 272.1088 |
|  |  | **100.0000** | 1.000000 | **285.9410** |


The value-weighted average time is the sum of the last column divided by the price:


$\text{Macaulay duration} = \frac{285.9410}{100} = 2.8594 \text{ years}.$← PreviousThe Term Structure II: Forward Rates and Par Rates (Three Views of One Curve)Next →Interest-Rate Risk II: Convexity and the Honest Limits of Duration•*We land on duration's crack: it overstates declines and understates gains because the real price-yield line is curved. Want to chase that curvature into Chapter 9 together, and figure out how often an immunized manager must rebalance?

Download FreeSocratopia · No reading required · No language barrier