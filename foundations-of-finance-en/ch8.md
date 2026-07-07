# Chapter 8: Ratios, Accruals Quality, and How to Smell Trouble


A forensic accountant working for an activist short-selling fund sits in his Manhattan office on a Tuesday night in 2019 and pulls up the most recent annual report of Wirecard AG, a German payments processor that has been one of the darlings of European tech for several years. The company's revenue has grown at 32 percent annually for five years; reported EBITDA margins exceed 30 percent — extraordinary for a transaction-processing business. The stock trades at 30 times earnings, valuing the company at €24 billion, making it briefly larger than Deutsche Bank.


The forensic accountant has been studying Wirecard for eighteen months. He works for a fund that profits from finding fraudulent or grossly overstated companies before the market catches on. His ratios, his accruals analysis, and his on-the-ground checks in Singapore and the Philippines all point in one direction: a significant portion of Wirecard's revenue and cash flow has been fabricated. Specifically, he believes that the €1.9 billion of cash supposedly held in trust accounts with third-party processors in Asia does not exist.


His firm published a report in 2018, then another in 2019. Both were dismissed by Wirecard, by German regulators, and by most equity analysts as the work of short-sellers with conflicts of interest. The company's stock price, briefly hit after each report, recovered within weeks.


On June 18, 2020, Wirecard announced that it could not confirm the existence of €1.9 billion in cash. By June 22, the CEO had been arrested. By June 25, the company filed for insolvency. The stock that had been worth €24 billion was worth roughly zero within ten days.


The forensic accountant who had been ringing the alarm for two years was vindicated, but he had been right not because he was clairvoyant — he had been right because he was systematic. He had read the ratios. He had computed the accruals. He had cross-checked the disclosed cash with on-the-ground verifications. He had done the work that the equity analysts, the regulators, and the auditors had failed to do.


This chapter is about that work. The ratios that signal trouble. The accruals quality measures that distinguish genuine earnings from accounting constructs. The structural patterns that recur across decades of corporate fraud: from Enron in 2001 to Wirecard in 2020 to Luckin Coffee in 2020. The analytical disciplines that allow a thoughtful reader of financial statements to identify trouble before the official discovery.


## 8.1 What Problem Is This Solving?


Chapters 5, 6, and 7 walked the income statement, balance sheet, and cash flow statement. Each chapter ended with the observation that the financial statements are subject to significant judgment — and that the judgments are sometimes aggressive, sometimes fraudulent. The question this chapter answers: how do you systematically identify the signals of trouble?


The answer comes from several complementary disciplines:


**(1) Ratio analysis**: certain ratios capture leverage, liquidity, profitability, and efficiency in standardized ways that allow cross-period and cross-company comparison. Trends and outliers in these ratios are meaningful.


**(2) Accruals analysis**: Sloan accruals quality and related measures identify the gap between earnings and cash, distinguishing genuine cash-generating performance from accounting-driven income.


**(3) Fraud screens**: the Beneish M-Score and related quantitative measures aggregate multiple signals into a probability score for accounting manipulation.


**(4) Structural pattern recognition**: the historical record of corporate frauds reveals recurring structural patterns — special-purpose entities, related-party transactions, geographic complexity, mismatched cash and revenue growth — that should trigger heightened scrutiny.


This chapter integrates these disciplines. By the end, you will have a systematic framework for distinguishing healthy financial performance from troubled, manipulated, or fraudulent performance — and the case studies will demonstrate how the patterns recur with depressing regularity across decades.


## 8.2 Leverage — How Much Debt the Company Carries vs Its Earnings


When a credit analyst first sits down with a company's financials, leverage is the question they ask before anything else. The single most-watched metric in middle-market and large-cap credit is **debt-to-EBITDA**: total debt divided by trailing-twelve-month EBITDA. Under ASC 842 / IFRS 16, "total debt" now typically includes capitalized operating-lease liabilities (a change post-2019 that pushed many lease-heavy borrowers' reported leverage up sharply — see Ch 6). For Aerolink that means 60M USD of bank debt (pre-refinancing of Ch 11) plus 245M USD of right-of-use lease liabilities equals 305M USD of total debt against 34M USD EBITDA — **8.0× including leases, 0.8× excluding**. The "right" number depends on the analyst's lease-treatment convention; mature credit shops always carry both.


The rating tiers track this metric closely. Under about 2.0× is investment-grade territory; 2.0-4.0× corresponds roughly to BBB- through BB+; 4.0-6.0× is BB-to-B; above 6× pushes into CCC or distressed. These thresholds are imperfect — a stable utility at 5× looks different from a cyclical at 5× — but they anchor the conversation.


Two cross-checks. **Debt-to-Equity** uses the accounting book value of equity in the denominator; less useful than debt-to-EBITDA (equity is more manipulable) but a sanity check against extreme capital structures. **Interest coverage** (EBIT / interest expense) measures how many times the company's operating profit covers its interest obligations: above 4× is comfortable, 2-4× moderate, below 2× stressed, below 1× signals the company cannot cover interest from operations and is consuming cash to pay it. For lease-heavy businesses, the **fixed-charge coverage** ratio — (EBIT + Rent) / (Interest + Rent) — captures the full burden of fixed obligations. Aerolink's interest coverage at 20M USD EBIT / 4.7M USD interest = 4.3× looks healthy, but its fixed-charge coverage, including ~35M USD of annual aircraft lease expense, drops to 2.0× — the more honest read of fixed-cost cushion.


Leverage ratios anchor every covenant in every leveraged credit agreement. Covenants are typically written with cushion to current levels (5.5× allowed against current 4.0× is a common starting point); the cushion shrinks toward 0 in stress; covenant breaches trigger acceleration rights. The credit analyst's leverage view *is* the covenant view.


## 8.3 Liquidity — Can the Company Pay What's Due Next Quarter


Leverage tells you about the company's debt over years. Liquidity tells you whether it can meet the bills that arrive Monday. Three ratios in increasing order of conservatism. **Current ratio** (Current Assets / Current Liabilities) treats receivables and inventory as good liquidity — fine for stable businesses, optimistic for ones with collection or obsolescence problems; above 2.0 is generally healthy, below 1.0 is a warning that near-term obligations may exceed near-term claims-to-cash. **Quick ratio** (current assets minus inventory, divided by current liabilities) removes inventory — useful for retailers in a downturn where the inventory you cannot move at retail price is not really worth book value. Above 1.0 is healthy. **Cash ratio** (cash and short-term investments alone, over current liabilities) is the most defensive read — below 0.5 is normal, above 1.0 suggests excess cash that probably should be deployed (or returned to shareholders).


These ratios matter most in two contexts: cyclical businesses where revenue can drop suddenly, and high-leverage businesses where interest payments must be funded regardless of operating performance. For Aerolink the numbers come in comfortably: current assets of 58.7M USD (Cash 32M USD + AR 24.7M USD + Inventory 2M USD) against current liabilities of 24M USD (AP 14M USD + accrued 10M USD) gives current ratio 2.45, quick ratio 2.36, cash ratio 1.33. Healthy across the board. The cash ratio specifically reflects the discipline of holding 32M USD of cash against a 50M USD revolver — defensive positioning that the customer-concentration thread justifies.


## 8.4 Profitability — Where Operating Performance Actually Lives


Margins ladder down the income statement. **Gross margin** (Gross Profit / Revenue) reflects pricing power and cost efficiency at the most direct level — what you sell for, less what it cost to deliver. Cross-industry comparison is essentially meaningless (software companies routinely run 80%+ gross margins; commodity manufacturers struggle to maintain 15-25%); the meaningful comparison is to peers in the same industry and to the company's own trend. **Operating margin** (EBIT / Revenue) extends the read to include SG&#x26;A and R&#x26;D; it strips out the effects of financial structure and is the cleanest cross-company operating comparison. **Net margin** (Net Income / Revenue) goes all the way through interest and taxes — useful for shareholder return analysis but heavily influenced by capital structure choices.


Returns to capital are the deeper question. **ROE** (Net Income / Equity) is the accounting return to shareholders; DuPont decomposes it as Net Margin × Asset Turnover × Equity Multiplier, which lets the analyst see whether ROE moves are coming from margins, asset productivity, or leverage. **ROIC** (NOPAT / Invested Capital, where invested capital = Debt + Equity) is the cleaner read because it strips out capital-structure effects. The fundamental discipline: ROIC above WACC creates value; ROIC below WACC destroys value, period. A company growing earnings while its ROIC drops below WACC is making the shareholders poorer with every retained dollar — even though headline accounting earnings look fine. **ROA** (Net Income / Total Assets) is reported everywhere but is less analytically useful than ROIC.


The senior practitioner discipline is to look at five-year trends, not single-year snapshots. A company with stable accounting earnings but a steadily declining ROIC is often masking real deterioration through capitalization choices, working-capital absorption, or acquisition accounting. Pinnacle Logistics (Aerolink's larger competitor) shows ROIC around 12% against an estimated 9% WACC; Aerolink's ROIC sits at roughly 8% against the same ~8.6% WACC — barely covering capital cost. Sponsor-driven adjusted EBITDA narratives often obscure this; pulling out the ROIC trend cuts through them.


## 8.5 Efficiency — How Well Working Capital Cycles


Beneath the leverage and profitability ratios lie the operational details that drive them. **Asset turnover** (Revenue / Total Assets) measures asset productivity: capital-intensive industries (utilities, manufacturers, airlines) run low — 0.3-0.5 — because they need expensive fixed assets to produce a dollar of revenue; service businesses can run 1.0-3.0. **Inventory turnover** (COGS / Average Inventory) tells you how fast the company moves stock; falling inventory turnover (rising days of inventory on hand) almost always precedes margin pressure, because excess inventory eventually requires markdowns to clear. **Receivables turnover** (Revenue / Average Receivables) is the inverse of DSO; falling turnover means customers paying more slowly — the exact pattern that drove Aerolink's CCC expansion in Ch 7. **Payables turnover** (COGS / Average Payables) is the inverse of DPO; falling turnover means stretching suppliers, which generates cash short-term but stresses supplier relationships and eventually backfires.


Efficiency ratios are the operational early-warning system. Deteriorating efficiency typically precedes deteriorating leverage and liquidity by two to six quarters. The pattern is: customers pay slower → DSO rises → working capital absorbs cash → leverage rises as net debt grows or revolver is drawn → interest coverage falls → covenants tighten. The chain plays out in slow motion in well-monitored businesses; it plays out in months when an operating shock hits. Aerolink's CCC expansion from 18 to 30 days over eight quarters (Ch 7) is exactly this pattern — and the OrbitOne-driven slow payment is exactly the kind of single-customer dependency that turns a working-capital trend into a financial crisis under the wrong conditions (the kind explored in Ch 23's capstone).


## 8.6 Sloan Accruals Quality


In a famous 1996 paper, Richard Sloan of the University of Michigan documented that companies with high "accruals" — large differences between accounting earnings and cash flow — tended to have weaker future earnings and lower stock returns than companies with low accruals.


The intuition: companies that report earnings well in excess of their cash generation are often using aggressive accounting (revenue acceleration, expense deferral, capitalizing operating costs) that boosts current earnings at the cost of future earnings. The "accrual" component is mean-reverting; the "cash" component is more persistent.


**Sloan Accruals Measure**:


$Accruals = \frac{NI - CFO}{Average Total Assets}$← PreviousCash Flow — Where the Money Actually GoesNext →Markets, Order Books, and Price Discovery•*Enron, Wirecard, Luckin keep replaying the same structural pattern — cash-revenue divergence, geographic complexity, auditor strain. Next chapter we step onto a Citadel trading floor at 9:30:00.000 sharp — want to walk in with me?

Download FreeSocratopia · No reading required · No language barrier