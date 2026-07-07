# Chapter 8: Greeks: Constant Vol and Under the Smile


The Westbridge risk officer has a daily report that goes to the head trader, the head of risk management, and the CRO. It is one page. At the top: the portfolio delta, gamma, vega, theta, rho, vanna, volga, charm. Below the Greeks: the P&#x26;L explained breakdown for the previous day, with delta-explained, gamma-explained, vega-explained, theta-explained, cross-gamma-explained, and an "unexplained residual" line. At the bottom: a Greeks-aggregation table showing portfolio Δ/Γ/Vega/Vanna/Volga buckets by strike and tenor across the 1500-trade derivatives book.


The report distills, in a single page, the working sensitivity profile of the firm's derivatives book. The Greeks are the working currency of every options trader's day. Understanding them, computing them, aggregating them, attributing P&#x26;L to them, and hedging them are five distinct working-quant skills, each developed in this chapter.


## 8.1 First-Order Greeks: Delta, Gamma, Vega, Theta, Rho


The Greeks are partial derivatives of the option price with respect to its inputs. We give the standard BSM formulas; the underlying derivations apply Itô's lemma to the BSM closed form and use $\phi(x) = (2\pi)^{-1/2} e^{-x^2/2}$
### Definition: First-Order Greeks (BSM, European Call)


$\Delta = \frac{\partial C}{\partial S} = e^{-q\tau} N(d_1)$