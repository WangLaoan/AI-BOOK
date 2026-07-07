# Chapter 9: Income Taxes: The Gap Between the Tax Return and the Income Statement


A company's income statement reports income tax expense of 250. You go looking for where the company actually *paid* 250 in taxes, and you cannot find it: the cash that left for taxes was 200. The other 50 is a liability called "deferred tax." A new analyst's reasonable reaction is: *is this a gimmick? How can tax expense be a number different from the tax the company paid?*


It is not a gimmick, and understanding why is genuinely useful. The reason is that a company keeps **two sets of books** (one for its shareholders, in financial reporting under IFRS or US GAAP, and one for the tax authority, in the tax return under the tax code), and the two define income differently. The income statement reports tax based on *book* income; the company pays cash tax based on *taxable* income; and the difference between the two, where it is *temporary*, parks on the balance sheet as a deferred tax asset or liability. This chapter teaches you to read those deferred-tax accounts, because they are quiet but informative: a swelling deferred tax asset and the "valuation allowance" beside it can tell an analyst what management privately expects about future profits (Thread C).


## 9.1 Two sets of books, two definitions of income


This sounds shady but is entirely legitimate and universal. The financial statements and the tax return serve different masters with different rules:


- **Book income** (pretax income on the income statement) is computed under IFRS or US GAAP, designed to inform investors about economic performance.
- **Taxable income** is computed under the tax code, designed to raise revenue and pursue policy goals (encouraging investment, for instance). It often allows different timing for the same item.


Because the two rulebooks treat some items differently, book income and taxable income differ. Those differences come in two flavors, and the distinction is the key to the whole chapter.


### Definition: Permanent vs temporary differences


A **permanent difference** is an item treated differently for book and tax purposes that will *never* reverse: for example, interest on certain tax-exempt municipal bonds (book income but never taxable) or a fine that is expensed for books but never tax-deductible. Permanent differences affect the *effective tax rate* but create no deferred tax account.


A **temporary difference** is a difference in the *timing* of when an item hits book income versus taxable income, and it reverses over time. The total over the item's life is the same for book and tax; only the timing differs. Temporary differences create **deferred tax assets and liabilities.**


In plain language: a permanent difference is a permanent fork (the item is in one set of books and never the other). A temporary difference is a timing mismatch that eventually evens out (the item is in both, just in different years), and the deferred tax account holds the tax effect of the mismatch until it reverses.


## 9.2 How a deferred tax liability arises (and unwinds)


The most common temporary difference comes straight from Chapter 8: a company uses **straight-line depreciation for its books** but **accelerated depreciation for tax** (the tax code lets it deduct more early, to encourage investment). Early on, tax depreciation exceeds book depreciation, so taxable income is *below* book income, so the company pays *less* cash tax now than its book tax expense implies. That deferral is a **deferred tax liability (DTL)**: taxes postponed, owed later when the difference reverses.


Watch it with numbers. A company buys an asset for 1,000 (4-year life, no salvage). For books it uses straight-line (250/year); for tax it uses an accelerated schedule (400, 300, 200, 100 over the four years, summing to the same 1,000). Each year, pretax income *before depreciation* is 1,000, and the tax rate is 25 percent.


**Year 1:**


- Book pretax income $= 1{,}000 - 250 = 750.$
Taxable income $= 1{,}000 - 400 = 600.$
The difference, $187.5 - 150 = 37.5$
So income tax expense (book) = current tax (150) + deferred tax (37.5) = 187.5. The company *reports* 187.5 of tax expense but *pays* 150 in cash; the 37.5 builds the DTL.


Now follow the DTL across the asset's whole life. Track the *cumulative* difference between tax and book depreciation, times 25 percent:


| Year | Book deprec (cum) | Tax deprec (cum) | Cumulative temp. difference | DTL balance (×25%) |
|---|---|---|---|---|
| 1 | 250 | 400 | 150 | 37.5 |
| 2 | 500 | 700 | 200 | 50.0 |
| 3 | 750 | 900 | 150 | 37.5 |
| 4 | 1,000 | 1,000 | 0 | 0 |


The DTL **builds** while tax depreciation outruns book depreciation (Years 1–2), then **unwinds** to zero as book depreciation catches up (Years 3–4). This is the signature of a temporary difference: it is a timing loan from the tax authority (pay less now, more later), and the DTL on the balance sheet is the running balance of that loan. Over the asset's life, total depreciation (and total tax) is identical for book and tax; only the timing differed. (Note that the DTL balance is the same at the end of Year 1 and Year 3 (37.5), but Year 1 is mid-build and Year 3 mid-unwind — the direction depends on whether that year's tax depreciation still exceeds book depreciation.)


### Reading the DTL as an analyst


For most companies, the depreciation-driven DTL is benign and even *persistent*: a growing company keeps buying assets, so new DTLs build faster than old ones unwind, and the DTL balance grows and never really reverses in aggregate. Many analysts therefore treat a stable, growth-driven DTL almost like a long-term financing source (interest-free deferred tax), rather than a near-term cash obligation. The judgment that matters is whether a given DTL is *likely to reverse soon* (then it is more like real debt) or *to persist/grow* (then it is more like quasi-equity financing), a question the analyst answers from the company's investment trajectory.


## 9.3 The deferred tax asset and the valuation allowance


The mirror image of a DTL is a **deferred tax asset (DTA)**: a future tax *saving*, arising when the company has paid (or accrued) more tax now than its book expense, or has tax benefits (like loss carryforwards) it can use later.


Two common sources:


- **Temporary differences that reverse the other way:** a warranty provision expensed for books *now* but tax-deductible only *later* when paid; taxable income exceeds book income now (you cannot yet deduct the warranty), so the company pays more tax now and gets the deduction later: a DTA.
- **Net operating loss carryforwards:** a company with a tax loss this year can often carry it forward to offset *future* taxable income, reducing future taxes: a DTA representing that future benefit.


But a DTA is only worth something **if the company has future profits to use it against.** A future tax deduction or loss carryforward is useless to a company that never earns taxable income again. This is where the analyst's most interesting deferred-tax signal lives.


### Definition: Valuation allowance (US GAAP)


Under US GAAP, a deferred tax asset must be reduced by a **valuation allowance** to the extent it is *more likely than not* that some or all of the DTA will **not** be realized; that is, to the extent the company is not expected to generate enough future taxable income to use it. (IFRS reaches a similar result differently: it recognizes a DTA only to the extent realization is probable, without a separate "allowance" account.)


Here is why an analyst watches it (Thread C). The size of, and *changes in*, the valuation allowance reflect **management's own forecast of future profitability**, a forecast they rarely state so plainly anywhere else:


- **Raising the valuation allowance** (writing down the net DTA) says management now believes it is *less* likely the company will earn enough future profit to use its tax benefits. That is a quiet admission of a darker outlook, and it hits earnings (the write-down increases tax expense).
- **Releasing (reducing) the valuation allowance** says management now believes future profits are *more* likely: a vote of confidence. It *boosts* earnings (lowers tax expense), and a company can use a release to flatter a year's results. An analyst treats a big valuation-allowance release as both a signal of optimism *and* a low-quality, non-operating boost to earnings to be stripped out when judging sustainable profit.


So a swelling DTA paired with a *small* or *shrinking* valuation allowance is an implicit claim that good profits are coming; a large or growing allowance is management hedging against the opposite. The analyst reads these not as accounting trivia but as management's leaked expectations.


## 9.4 Effective vs statutory tax rate


A company rarely pays exactly the statutory tax rate. The **effective tax rate**, the rate it actually bears on book income, is:


$\text{Effective tax rate} = \frac{\text{Income tax expense}}{\text{Pretax income}}$← PreviousLong-Lived Assets: Capitalize or Expense, and the Impairment QuestionNext →Liabilities and Leases: Putting Obligations on the Balance Sheet•*A deferred tax liability isn't automatically near-term debt — for a growing, investing company it keeps rolling and behaves more like long-term financing. Worth chewing on which view fits the firm you're looking at, before Chapter 10 brings leases back onto the balance sheet.

Download FreeSocratopia · No reading required · No language barrier