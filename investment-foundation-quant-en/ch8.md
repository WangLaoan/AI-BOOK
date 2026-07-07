# Chapter 8: Money-Weighted vs Time-Weighted Return


A fund manager and one of her investors are looking at the same fund over the same two years, and they cannot agree on its return. The manager says the fund earned a positive return; she has the per-period numbers to prove it. The investor says he lost money; he has his account statements to prove it. Neither is lying. Neither has made an arithmetic error. They are computing two different, equally legitimate returns that answer two different questions, and in this case the answers disagree in sign.


This is the last and subtlest puzzle in the measurement of returns, and resolving it is genuinely important: performance-reporting standards in the investment industry exist largely to specify *which* return is reported, so that funds cannot flatter themselves by choosing the favorable one. By the end of this chapter you will know both returns, why they can diverge, and which question each one honestly answers.


## 8.1 The setup that splits the two returns


The two returns coincide when no money flows in or out during the measurement period. They split apart the moment the investor *adds to or withdraws from* the account partway through, because then the amount of money exposed to each period's return is no longer constant. Here is a clean, deliberately simple scenario we will carry through the whole chapter.


- **Time 0:** the investor deposits 100 USD into the fund.
- **During year 1:** the fund earns +10%, so the account grows from 100 USD to 110 USD by the end of year 1.


The investor put in 200 USD of his own money in total (100 USD at the start, 100 USD after year 1) and ended with 199.50 USD. So he is down 0.50 USD. Yet the fund itself had an up year and a down year that, compounded, were net positive. How can the investor lose money on a fund that made money? The answer is *timing*: he had roughly twice as much money riding on the bad year as on the good one. The two returns below make this precise.


## 8.2 The time-weighted return: judging the manager


The **time-weighted return** (TWR) measures the performance of the fund *per dollar invested in each period*, deliberately stripping out the effect of when the investor added or removed money. It does this by computing the return *within* each sub-period (between cash flows), when the invested amount is constant, and then geometrically linking those sub-period returns, exactly the geometric mean of Chapter 7.


In our scenario the cash flow at the end of year 1 splits the timeline into two clean sub-periods, each with its own return:


Link them geometrically and annualize:


$\text{TWR} = \left[(1 + 0.10)(1 - 0.05)\right]^{1/2} - 1 = (1.045)^{1/2} - 1 = 1.02225242 - 1 \approx 2.23\% \text{ per year}$2−1+2.99666...=0.99833