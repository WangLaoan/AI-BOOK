# Chapter 4: The Efficient Frontier — Systematic Risk, Diversifiable Risk, and the Best Trade-offs


Chapter 3 gave us the engine: a single formula in which correlation drives how much risk diversification cancels. This chapter does two things with that engine. First it answers a question the two-asset case left hanging: *if some risk diversifies away, is there risk that does not, no matter how many assets you hold?* The answer (yes, and it has a name) is the most consequential idea in asset pricing. Second, it runs the engine across *all possible weights* to draw the picture every later chapter refers back to: the **efficient frontier**, the set of best-possible portfolios. We end with the surprising fact that even the safest *blend* of Aster and Borealis is safer than the safest single one.


Begin with a felt question. You diversify by adding holdings, and Chapter 3 showed each low-correlation addition cuts portfolio risk. So push it to the limit: if you kept adding more and more imperfectly correlated stocks (a hundred, a thousand), could you drive your portfolio's risk all the way to *zero*? Make a guess. The answer reveals the deepest structure in the chapter.


## 4.1 Two Kinds of Risk


Picture building an equally weighted portfolio and adding stocks one at a time, each with a 30% standard deviation, each pair correlated about 0.30 with the others (a realistic figure for stocks in one economy). Watch what happens to portfolio risk as the number of holdings $N$
||
|---|
| 1 | 30.0% |
| 2 | 24.2% |
| 5 | 19.9% |
| 10 | 18.2% |
| 20 | 17.4% |
| 50 | 16.8% |
| → ∞ | **16.4%** (the floor) |


The pattern answers our opening question. Adding stocks cuts risk rapidly at first (from 30% to under 20% by the fifth stock), but the gains *shrink*, and the risk does **not** fall to zero. It approaches a floor of about 16.4% and stops. You cannot diversify below it no matter how many stocks you own. Diversification is powerful and it is *bounded*.


Why the floor? Look back at the variance formula's structure. As you add assets, each individual asset's *own* variance gets divided by larger and larger weights-squared and fades toward nothing. But the *cross terms*, the covariances between assets, never vanish; they pile up. In the limit, the only risk left is the average *covariance* among the holdings: the risk they *share*. That shared, undiversifiable risk is the floor, and it splits all risk cleanly into two kinds.


### Definition: Systematic and Non-Systematic Risk


- **Systematic risk** (also *market risk* or *non-diversifiable risk*) is the portion of an asset's risk that comes from forces affecting *all* assets together: the economic cycle, interest rates, inflation, broad market sentiment. Because it hits everything at once, it *cannot* be diversified away. It is the floor.
- **Non-systematic risk** (also *idiosyncratic*, *firm-specific*, or *diversifiable risk*) is the portion unique to a single asset: a product recall, a lawsuit, a CEO's departure, one firm's botched quarter. Because these shocks are independent across firms, holding many assets *averages them away*. It is the part above the floor that diversification removes.


In plain language: total risk = the risk everything shares (systematic) + the risk unique to each name (non-systematic). The first kind you are stuck with; the second kind you can shed for free by diversifying. In our table, the drop from 30% down toward 16.4% is the non-systematic risk being diversified away; the 16.4% that remains is the systematic risk the whole market carries.


This split has a profound consequence that Chapter 6 will turn into the central equation of asset pricing. If non-systematic risk can be eliminated *for free* simply by diversifying, then the market should not *reward* you for bearing it: why pay someone to carry a risk they could have shed at no cost? Only systematic risk, the risk no one can escape, should earn a return. **The market pays for systematic risk and pays nothing for diversifiable risk.** Hold that idea; it is the seed of CAPM.


### Common Misconception


*"A risky stock is risky, period; its risk is a fixed property of the stock."*


A stock's *total* risk is fixed, but the part of it that *matters to a diversified investor* is not the total. It is only the systematic part, and the rest is, to that investor, free to discard. Two stocks with identical 30% standard deviations can contribute very differently to a diversified portfolio if one carries mostly systematic risk and the other mostly firm-specific risk. The investor who holds a stock *in isolation* bears its full 30%; the investor who holds it *inside a diversified portfolio* effectively bears only its systematic slice, because the idiosyncratic slice cancels against everything else. So "how risky is this stock?" has two different honest answers depending on whether it is held alone or in a portfolio, and Chapter 6's beta will measure precisely the systematic slice that survives diversification.


## 4.2 Drawing the Opportunity Set


Now run the engine the other way (not adding assets, but sweeping all possible *weightings* of a fixed set) to draw the menu of portfolios available to you. Return to Aster ($E[R]=10\%$
At one end sits 100% Borealis, at the point $(8\%, 4\%)$
This bowed curve of all available portfolios is the **opportunity set** (or *minimum-variance frontier* once we trace its left edge). Each point is a feasible portfolio; the curve's shape is dictated entirely by the correlation engine. With many assets rather than two, the same logic fills in a whole region, and its left boundary, the lowest risk achievable for each level of return, is the frontier we care about.


## 4.3 The Global Minimum-Variance Portfolio


The leftmost point on the bowed curve, the single portfolio with the lowest possible risk of any blend, has a name and is worth computing, because it delivers a small shock that crystallizes the whole chapter.


### Definition: Global Minimum-Variance (GMV) Portfolio


The portfolio of available assets with the *smallest standard deviation* of all feasible portfolios: the leftmost tip of the minimum-variance frontier. For two assets, its weight in asset A is:


$w_A^{\text{GMV}} = \frac{\sigma_B^2 - \rho\,\sigma_A\sigma_B}{\sigma_A^2 + \sigma_B^2 - 2\rho\,\sigma_A\sigma_B}$