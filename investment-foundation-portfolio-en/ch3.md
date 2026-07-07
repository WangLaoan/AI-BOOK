# Chapter 3: Correlation — The Hidden Engine of Diversification


This is the most important chapter in the book. Everything before it was preparation; much of what comes after is consequence. Here we prove the surprising claim from Chapter 1, that two risky assets can combine into something safer than either alone, not with a parable but with arithmetic you can check yourself. And we identify exactly *what* does the work, because once you see it, the efficient frontier (Chapter 4), the logic of priced risk (Chapter 6), and the whole case for diversification fall into place.


Make a prediction before we compute. We have Aster (expected return 10%, standard deviation 20%) and Borealis (expected return 4%, standard deviation 8%). Suppose you put 60% of your money in Aster and 40% in Borealis. The portfolio's *expected return* will clearly be a blend of 10% and 4%. Now the real question: will the portfolio's *risk* also be a simple blend of 20% and 8%, somewhere around 15%? Write down your guess. By the end of Section 3.3 you will see it is almost always *less*, and you will know precisely why.


## 3.1 A Portfolio's Expected Return Is the Easy Part


Start with the half of the answer that holds no surprises. The expected return of a portfolio is just the weighted average of the expected returns of its holdings, where the weights are the fractions of money in each.


### Definition: Portfolio Expected Return (two assets)


For a portfolio with weight $w_A$
$E[R_p] = w_A\, E[R_A] + w_B\, E[R_B]$.