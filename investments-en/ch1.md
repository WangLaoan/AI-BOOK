# Chapter 1: What Is Risk, Really?


A Tuesday morning in February. The CIO of a 28 billion USD public pension wakes up to a phone that has been buzzing for an hour. The S&#x26;P closed down 4.3% the day before, the largest single-day move in eight months, and a member of the board, an elected official who has not opened the actuarial valuation since the spring meeting, is demanding to know whether the fund will fall below its 70% funded ratio threshold. The threshold matters. Below it the state's contribution rate ratchets up by statute, the local newspapers run "pension crisis" headlines, and three legislators announce candidacies for the next gubernatorial primary on the issue.


The Chief Risk Officer, a woman with twenty years across a balance-sheet bank, a sell-side desk, and now two pension systems, hands the CIO a single sheet of paper. On it are five numbers. The portfolio's one-day historical VaR at 99%. Its parametric VaR at the same level, using a thirty-day return covariance. Its maximum drawdown over the trailing twenty-four months. The current drawdown from peak. And a column labeled, with a deliberate absence of jargon, "probability of falling below 70% funded ratio in twelve months under three macro paths."


Those five numbers are not measuring the same thing. They are not even measuring the same kind of thing. And the difference between them is the difference between knowing what your portfolio is doing and feeling, vaguely, that it has gone down a lot.


This chapter is about that difference.


## 1.1 Five definitions of risk, each useful, none complete


If you have read Volume 1 of this series, or any introductory finance textbook, you have already met variance and standard deviation as the canonical measures of investment risk. The Markowitz framework, which we will derive rigorously in the next chapter, treats risk as the standard deviation of returns. It is mathematically clean, analytically tractable, and was a stunning intellectual achievement in 1952.


It is also incomplete in ways that matter.


To see why, suppose I offer you two portfolios. Portfolio A returns +8% every year, no variation. Portfolio B returns +20% in nine years out of ten and −90% in the tenth year. The geometric average of Portfolio B over a long horizon is approximately +1.4%, much worse than A. But over any single year, B's expected return is +9%, slightly better than A. Standard deviation captures something (B's annual returns scatter more widely than A's) but the standard deviation alone does not tell you that B is the kind of portfolio that destroys wealth.


The vocabulary practitioners use for risk is not one word but five. Each captures a different concern. Each is useful. None is complete. And the four allocator archetypes we will meet across this book, namely the endowment, the public pension, the family office, and the quant platform, privilege different definitions because their liabilities, their stakeholders, and their failure modes are different.


### Definition: Variance and standard deviation


Variance $\sigma^2$
$\sigma^2 = \frac{1}{T-1}\sum_{t=1}^T (r_t - \bar{r})^2$Next →Mean-Variance Optimization and Markowitz•*Want to compare how Magnolia, State Teachers', Apex, and Helios each translate the same drawdown into a totally different risk vocabulary? The 1973–74 callback at the end of the chapter is a great place to start that conversation.

Download FreeSocratopia · No reading required · No language barrier