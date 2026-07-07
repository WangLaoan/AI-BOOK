# Chapter 9: Risk Management: Governing, Budgeting, and Measuring Risk


The Investment Policy Statement (Chapter 8) decided *how much* risk Dr. Okafor should take. This chapter is about the machinery that makes sure she actually takes *that* much (no more, no less) and that the risks she bears are the ones she chose, identified, measured, and kept on a leash. That machinery is **risk management**, and it completes the planning toolkit. A common misunderstanding frames risk management as "avoiding risk." It is the opposite: risk management is about *taking the right risks deliberately* and *being paid for them*, while controlling or eliminating the risks that earn nothing. An investor who took no risk would earn no return; the goal is intentional, governed, well-compensated risk.


Open with a felt question. Two funds each lost 30% in a bad year. The first had set a clear risk limit, knew exactly which exposures could produce such a loss, had reserves and a plan, and the loss landed within the range it had told its investors to expect. The second was blindsided: it never measured the exposure that sank it, had no limit, and the loss came as a shock. Both lost 30%. Were they equally well-managed? Obviously not, and the difference is everything this chapter is about. *Risk management is not about avoiding losses; it is about never being surprised by them.*


## 9.1 A Risk-Management Framework


Risk management is best understood not as a single tool but as a *process*, parallel to the investment-management process of Chapter 1. A working framework has four parts.


### Definition: The Risk-Management Process


1. **Risk governance**: the top-level structure: who is responsible for risk, what the overall **risk tolerance** is (set consistently with the IPS), and how risk decisions are made and overseen. Governance answers "who decides how much risk, and who is accountable?"
2. **Risk identification**: cataloguing the risks the portfolio is actually exposed to, *before* they materialize: market risk, credit risk, liquidity risk, operational risk, and others. You cannot manage a risk you have not named.
3. **Risk measurement**: quantifying each exposure: how much could be lost, how likely, under what conditions. This is where measures like standard deviation, beta, and value-at-risk live, used with full awareness of their limits (Thread B).
4. **Risk management proper**: acting on the measurements: setting limits, **budgeting** risk across activities, hedging or reducing exposures that are too large or uncompensated, holding reserves, and monitoring continuously against the limits.


In plain language: *decide who's in charge and how much risk is allowed (govern); list what could hurt you (identify); figure out how badly and how likely (measure); then set limits and act to stay within them (manage).* The framework's whole purpose is that losses, when they come, fall within a range you *chose in advance and understood* — never the second fund's blindside.


## 9.2 Risk Tolerance and Risk Budgeting


Governance begins by fixing the overall **risk tolerance**, the total amount of risk the portfolio is permitted to take, flowing directly from the IPS. For Dr. Okafor, that was "moderate," reconciled from her ability and willingness. But a total risk tolerance is not yet actionable; it must be *allocated*, and that allocation is risk budgeting.


### Definition: Risk Budgeting


The process of allocating a portfolio's total risk tolerance across its various positions, asset classes, or strategies: deciding *where* the permitted risk is spent, so that the most risk is taken where it is best compensated, and the total stays within the overall tolerance.


In plain language: risk budgeting treats *risk* like a scarce resource to be spent wisely, the way a household budgets money. If the IPS permits a certain total portfolio risk, risk budgeting decides how much of that budget goes to equity risk, how much to interest-rate risk, how much (if any) to a tactical bet or an alternative position, putting the risk where the expected reward per unit of risk is highest (the Sharpe-ratio logic of Chapter 5, applied as an allocation of a risk budget). It also prevents an unnoticed concentration: without a risk budget, a portfolio can accumulate several positions that *individually* seem modest but *together* pile risk onto the same underlying driver, blowing through the total tolerance without anyone deciding to. Risk budgeting is how the abstract "moderate risk tolerance" becomes a concrete set of position-level limits.


The deep idea connecting risk budgeting back to the whole book: because risk is a *portfolio* property (Chapters 3–4), the risk budget must be spent on *contributions to portfolio risk* (a position's marginal effect on the whole, via its correlations) not on standalone volatilities. A position that diversifies (low or negative correlation with the rest) consumes little of the risk budget even if individually volatile; a position that piles onto an existing exposure consumes a lot. Risk budgeting is **Thread A** turned into a management discipline.


## 9.3 Kinds of Risk


Risk identification means naming the distinct ways a portfolio can lose value. The major categories:


- **Market risk**: losses from movements in market prices: equity prices, interest rates, exchange rates, commodity prices. This is the systematic risk of Chapter 4, the dominant risk for most portfolios, and the one beta and standard deviation chiefly measure.
- **Credit risk**: losses from a borrower or counterparty failing to pay (a bond issuer defaulting, a derivatives counterparty collapsing). Central to fixed income (Vol. VI) and to any position relying on someone else's promise.
- **Liquidity risk**: the risk of being unable to sell an asset quickly near its fair value when you need to, forcing a sale at a discount (or no sale at all). Acute for alternatives (Chapters 10–14) and in crises, when liquidity evaporates exactly when needed.
- **Operational risk**: losses from failed processes, systems, fraud, or human error, not a market move at all, but a breakdown in the machinery (a rogue trader, a settlement failure, a cyberattack).


These categories matter because *different risks need different management.* Market risk is managed by allocation, diversification, and hedging; credit risk by diversifying counterparties and demanding spreads; liquidity risk by holding reserves and limiting illiquid positions to what you can afford to lock up; operational risk by controls, audits, and redundancy. A portfolio can be beautifully diversified against *market* risk and still be sunk by an *operational* failure or a *liquidity* freeze, which is why identification must be comprehensive, not just "what's our standard deviation?" The second fund in our opening was blindsided precisely because it measured one kind of risk and ignored the one that killed it.


## 9.4 Measuring Risk, and Value-at-Risk Held Honestly


We have several risk measures already: standard deviation (total risk, Chapter 2), beta (systematic risk, Chapter 6). A fourth, ubiquitous in practice, is value-at-risk, and it is the perfect specimen for **Thread B**, because it is genuinely useful *and* notoriously dangerous when its limits are forgotten.


### Definition: Value-at-Risk (VaR)


An estimate of the maximum loss a portfolio is expected to suffer over a given time horizon, at a given confidence level. A "one-year 95% VaR of 167,000 USD" means: over one year, there is a 95% probability the loss will not exceed 167,000 USD (equivalently, a 5% probability it *will* exceed that).


**Worked example.** Suppose a 1,000,000 USD portfolio has an expected annual return of 8% and a standard deviation of 15%, and (a strong assumption, flag it) returns are approximately normally distributed. The 5th-percentile point of a normal distribution lies about 1.645 standard deviations below the mean. So the 5th-percentile return (the threshold of the worst 5% of outcomes, not the worst case) is:


$8\% - 1.645 \times 15\% = 8\% - 24.675\% = -16.675\%$← PreviousThe Investment Policy Statement: Turning a Person into a PortfolioNext →Reading the Alternatives — What "Alternative" Really Means•*VaR is Thread B's perfect specimen: a 167,000 USD 95% one-year VaR on a 1M portfolio is useful, yet silent about how deep the tail runs and resting on a fat-tail-violating normal assumption. With this, the Chapter 2-9 planning toolkit closes — and the Alternatives block widens the menu.

Download FreeSocratopia · No reading required · No language barrier