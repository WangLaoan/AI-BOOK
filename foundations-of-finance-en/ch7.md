# Chapter 7: Cash Flow — Where the Money Actually Goes


It is a Thursday morning in mid-April. Aerolink Logistics' board of directors convenes at 10:00 a.m. in the company's Memphis headquarters for the quarterly meeting. There are eleven people in the room: five board members (two from the founders' side, two from Catalyst Partners the growth-equity sponsor, one independent), the CEO (the founder), the CFO, Maya Patel (the Treasurer), the General Counsel, the Chief Operating Officer, and an observer from Catalyst's senior team. The agenda has six items. The fourth item, scheduled for forty-five minutes, is titled "Cash Flow Update and Cash Conversion Cycle." The CFO will present; Maya will field detailed questions.


The CFO opens with a single slide. The slide has one chart and one table. The chart shows Aerolink's monthly cash from operations over the past 24 months — visibly trending sideways and slightly down despite a 12 percent year-over-year revenue increase. The table shows the cash conversion cycle, broken out by component, for each of the past 8 quarters.


| Quarter | DSO (days) | DIO (days) | DPO (days) | CCC (days) |
|---|---|---|---|---|
| Q1 2024 | 36 | 4 | 22 | 18 |
| Q2 2024 | 38 | 4 | 23 | 19 |
| Q3 2024 | 40 | 5 | 24 | 21 |
| Q4 2024 | 42 | 5 | 24 | 23 |
| Q1 2025 | 43 | 5 | 24 | 24 |
| Q2 2025 | 45 | 5 | 24 | 26 |
| Q3 2025 | 47 | 5 | 25 | 27 |
| Q4 2025 | 50 | 5 | 25 | 30 |


The cash conversion cycle has grown from 18 days to 30 days over eight quarters — a 12-day expansion, or roughly 5 million USD of additional working capital tied up in receivables. The CFO frames the issue plainly: "Our top-line growth is real, but the growth is being absorbed by receivables. OrbitOne — our anchor customer at 62 percent of revenue — has unilaterally extended its payment terms from net-30 to net-45 over the past four quarters; we have not been able to push back without risking the relationship. The net effect is that our cash from operations is roughly flat year-over-year despite EBITDA growth of 8 percent."


The Catalyst board member, who chairs the audit committee, asks the obvious question: "Are we comfortable with this trajectory? At what point does the working capital build start affecting our debt capacity?"


The CFO turns to Maya. Maya has the answer ready. She has run scenarios. At the current trajectory, by Q4 2026 the CCC could reach 38-40 days, which would tie up an additional 3 USD-4M in working capital. With current cash of 32M USD and a 30M USD undrawn revolver, the company can absorb this within its existing liquidity. But if the anchor customer extends terms further (a scenario Maya considers plausible if the e-commerce industry continues to face margin pressure), or if a recession compresses overall revenue, the working-capital absorption combined with reduced cash generation could push the company toward needing to draw the revolver — which would trigger the covenant tested on a quarter-end debt basis.


The conversation lasts 47 minutes. The board agrees: (1) the CFO will negotiate with the anchor customer to formalize the payment terms with discounts for earlier payment; (2) Maya will set up a daily cash management report tracking receivables aging; (3) the company will pre-arrange an upsized revolver (50M USD instead of 30M USD) to provide cushion. The decisions are recorded in the board minutes; the meeting moves to the next agenda item.


---


> **Aerolink financial snapshot — the canonical state at this point in the book.** Several later chapters will modify Aerolink's capital structure as the company refinances, goes public, and ultimately weathers a crisis. To keep the trajectory legible, here is the *as-of-Q4-2025* baseline that anchors Chapters 7 through 12 — the state the company is in when the CFO presents the slide above:


> | Item | Value | Notes |
|---|---|---|
| Revenue (TTM) | 180M USD | Stable contract air-freight base |
| EBITDA (TTM) | 34M USD | 18.9% margin |
| EBIT | 20M USD | After 14M USD D&#x26;A |
| Cash from operations | ~22M USD | Flat YoY despite EBITDA growth (working-capital drag — §7.0 above) |
| Cash on hand | 32M USD | Defensive position vs concentration risk |
| Accounts receivable | 24.7M USD | 50-day DSO at year-end |
| Bank term loan | 60M USD | Pre-refinancing; matures 2026 (Ch 11 §11.8 refinances this to 75M USD unitranche) |
| Right-of-use lease liability | 245M USD | ASC 842 / IFRS 16, 25 leased ATR-72-600 aircraft |
| **Financial-debt leverage** | **1.76× ex-lease** | 60M USD / 34M USD EBITDA — the figure Ch 1's Maya cited at the bank-syndicate offer comparison |
| **Total leverage** | **~8.0× incl-lease** | 305M USD / 34M USD; mature credit shops carry both metrics |
| Customer concentration | 62% OrbitOne / 18% MedExpress / 20% other | Single biggest credit concern (Ch 1, Ch 5, every credit decision afterward) |
| Blended WACC | ~8.6% | Derived in §7.4 below |
| Revolver commitment | 30M USD (upsizing to 50M USD per board decision above) | Undrawn at quarter-end |


> The narrative arc across the next several chapters:


> - **Chapter 8** (statement analysis): uses this snapshot as the analytical specimen for leverage, liquidity, profitability, efficiency, and Sloan accruals quality.
- **Chapter 9** (market microstructure): Aerolink is private; the chapter treats Aerolink as a hypothetical small-cap to illustrate spread economics that would apply if it were public.
- **Chapter 10** (equity markets): projects Aerolink's eventual IPO at 260M USD revenue / 58M USD EBITDA / 10× multiple, raising 324M USD primary plus 48.6M USD greenshoe.
- **Chapter 11** (debt markets, §11.8): refinances the 60M USD bank term loan into a 75M USD unitranche at 9.35%, lifting financial-debt leverage from 1.76× to 2.2× ex-lease (and total leverage to ~9.4× incl-lease) — the *post-refinancing* state that holds through Chapter 12.
- **Chapter 12** (money markets): adds a small CP program for quarter-end smoothing.
- **Chapter 16** (M&#x26;A and LBO): Catalyst Partners runs a dual-track IPO/sale.
- **Chapter 18** (pensions): post-IPO, the first ratings call with Moody's.
- **Chapter 23** (capstone crisis): the post-IPO Aerolink at 275M USD revenue / 52M USD EBITDA / 41% concentration faces a macro shock; revolver pull, sponsor support, and crisis-period operational discipline carry the company through.


> Cross-chapter numbers in this book always reconcile back to one of two states: the *pre-refinancing baseline* above (Ch 1, Ch 7, Ch 8) or the *post-refinancing / post-IPO state* (Ch 10 onward). When a later chapter cites a different leverage figure than 1.76×, it is referencing the post-refinancing or post-IPO state. The 1907-style cross-temporal confusion this table prevents is real and worth the page.


This is the kind of conversation that happens in board rooms across mid-cap America, every quarter. The income statement looks healthy; the balance sheet looks adequate; but the cash flow tells the real story. Until you read all three statements together — and specifically until you walk the cash flow line by line — you do not understand the actual financial position of the business.


## 7.1 What Problem Is This Solving?


The income statement and balance sheet, as we have seen, are subject to significant accounting judgment. Revenue can be recognized in periods other than when cash is collected. Expenses can be recognized in periods other than when cash is paid. Assets can be capitalized that some analysts would expense. Liabilities can be disclosed but not recognized. The earnings number that emerges is the result of many judgment calls; it can be moved meaningfully by different choices on individual items.


Cash, by contrast, is harder to fake. It either entered the bank account during the period or it did not. The cash flow statement reconciles the accounting-based earnings figure to the actual cash that moved through the business, and the reconciliation reveals everything the income statement was hiding.


The problem this chapter solves is: what is the company actually producing in cash, and where is that cash going? The answer determines:


- Whether the company can service its debt
- Whether it can fund its capital expenditures from internal cash generation
- Whether it can pay dividends or buy back stock
- Whether it has the flexibility to weather a downturn
- Whether the reported earnings reflect genuine operating performance or accounting choices


For credit analysts, cash flow is the bedrock metric — debt service ratios are computed against cash flow, not earnings. For equity analysts, free cash flow is the input to DCF valuations. For executives, the cash flow statement is the score-card on operational and capital-allocation discipline.


## 7.2 The Cash Flow Statement: Three Sections


Under US GAAP and IFRS, the cash flow statement is organized into three sections:


1. **Cash flow from operations (CFO)**: cash generated by the core business activities.
2. **Cash flow from investing (CFI)**: cash spent on or received from long-term assets and investments.
3. **Cash flow from financing (CFF)**: cash from issuing or repaying debt and equity, and from paying dividends.


The sum of CFO + CFI + CFF equals the change in cash during the period. Adding the beginning cash balance gives the ending cash balance — which must match the balance sheet.


### Cash flow from operations


Two methods are permitted: the indirect method (starting from net income and adjusting for non-cash items and working-capital changes) and the direct method (showing actual cash receipts and payments by category). The vast majority of US public companies use the indirect method because it is easier to prepare from accounting records.


A typical indirect-method CFO statement:


```
Net income                                          XX
   (+) Depreciation &#x26; amortization                  XX
   (+) Stock-based compensation                     XX
   (+) Deferred taxes                               XX
   (+/-) Other non-cash items                       XX
   (-) Increase in accounts receivable              XX
   (-) Increase in inventory                        XX
   (+) Increase in accounts payable                 XX
   (+/-) Other working-capital changes              XX
Cash flow from operations                           XX
```


Each line has analytical meaning:


- **D&#x26;A addback**: D&#x26;A is a non-cash charge on the income statement; adding it back converts net income closer to cash. The size of D&#x26;A relative to net income indicates the capital intensity of the business.


- **SBC addback**: Stock-based compensation is a non-cash charge. Adding it back gets to cash. But as discussed in Chapter 5, the economic cost is real (shareholder dilution). Some analysts compute "free cash flow ex-SBC" as a more conservative metric.


- **Deferred taxes**: the difference between book tax expense and cash tax payments. Generally adds back when deferred tax liabilities increase; subtracts when DTLs decrease.


- **Working capital changes**:


*Increase in AR* (customers paying slowly or new sales not yet collected) reduces cash — subtracted.
- *Increase in inventory* (building stock) reduces cash — subtracted.
- *Increase in AP* (paying suppliers more slowly) increases cash — added.


The working-capital changes are often the most telling part of the CFO statement. A company with strong net income growth but weak CFO due to working-capital build is converting earnings into receivables and inventory rather than into cash. This is exactly the Aerolink pattern from the opening.


### Cash flow from investing


```
Capital expenditures                                (XX)
Acquisitions                                        (XX)
Sale of property/business                            XX
Purchase of investments                             (XX)
Sale of investments                                  XX
Cash flow from investing                            (XX)
```


The major item is typically capital expenditures (capex). This includes new property, plant, and equipment, plus capitalized software, plus other long-lived investments. For capital-intensive industries, capex can equal or exceed CFO — meaning the company is reinvesting all its operating cash into maintaining or growing its asset base.


For acquisitions, the cash paid for an acquired business appears here (net of cash acquired). Proceeds from divestitures appear here as positive cash flow.


CFI is almost always negative for growing companies (they are investing more than they are divesting). For mature companies, it should approximate the depreciation level — enough to maintain the asset base without growing it.


### Cash flow from financing


```
Debt issuance                                        XX
Debt repayment                                      (XX)
Equity issuance                                      XX
Equity buyback                                      (XX)
Dividends paid                                      (XX)
Cash flow from financing                             XX or (XX)
```


CFF reflects the company's capital-structure decisions: how much it borrows or repays, how much equity it issues or buys back, and how much it pays out to shareholders.


For a mature company, CFF is typically negative — the company generates more cash than it needs and returns the surplus to shareholders through dividends and buybacks. For a growing company, CFF may be positive — the company is raising capital to fund growth.


The cumulative pattern of CFF across years reveals the company's capital-allocation philosophy:


- Persistent debt reduction = deleveraging strategy
- Persistent buybacks = capital return to shareholders
- Persistent dividend increases = focus on income-oriented investor base
- Persistent debt issuance = growth-funded-by-leverage strategy


## 7.3 Free Cash Flow: The Analytical Workhorse


CFO captures cash from operations but does not account for the capex required to maintain the business. *Free cash flow* (FCF) deducts capex to give a measure of cash available to investors after operating and investing requirements:


$FCF = CFO - Capex$← PreviousThe Balance Sheet as a Snapshot of BetsNext →Ratios, Accruals Quality, and How to Smell Trouble•*Trust cash, distrust earnings — that's the transferable discipline this chapter leaves you with. Next chapter we add ratios and Sloan accruals to sniff out Enron and Wirecard; want to do that together?

Download FreeSocratopia · No reading required · No language barrier