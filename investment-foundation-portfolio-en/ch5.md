# Chapter 5: Adding a Risk-Free Asset — the Capital Allocation Line, the CML, and the Sharpe Ratio


The efficient frontier of Chapter 4 was built entirely from risky assets, and it came out *curved*. This chapter adds one more ingredient (a genuinely risk-free asset, like cash or a short-term government bill) and watches something remarkable happen: the curve straightens into a line, the menu of smart portfolios collapses to a single optimal risky portfolio that *everyone* should hold, and we get a clean number, the Sharpe ratio, that lets us rank any two portfolios in the world by the only thing that ultimately matters: return *per unit of risk*.


Start with a felt decision. You have found the best risky portfolio you can build. Now your cautious aunt wants something safer, and your bold nephew wants something racier. Must you build each of them a *different* risky portfolio? The answer (no, you build them the *same* risky portfolio and just mix it with cash differently) is one of the most elegant and practically useful results in finance. Let us see why.


## 5.1 What a Risk-Free Asset Does to the Picture


### Definition: The Risk-Free Asset


An asset whose return is known with certainty over the investment horizon: zero standard deviation, and (because its return never varies) zero covariance with every risky asset. In practice it is approximated by a short-term government bill held to maturity, paying the risk-free rate $r_f$
Now combine the risk-free asset (call its position weight $1-y$
$E[R_C] = (1-y)\,r_f + y\,E[R_P] = r_f + y\,(E[R_P] - r_f)$