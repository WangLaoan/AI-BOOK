# Chapter 8: Payables, Accruals, Deferred Revenue, and Working Capital


Chapter 7 looked at what the world owes Northwind. This chapter flips the view: what Northwind owes the world, at least the short-term part of it. These are the **current liabilities**, the obligations due within a year, and they are quietly some of the most revealing lines on a balance sheet. They include the bills Northwind has not yet paid suppliers, the wages employees have earned but not yet been paid, the taxes owed but not yet remitted, and, in a satisfying callback, the cash customers paid in advance for goods Northwind has not yet delivered, the **deferred revenue** we first created back in Chapter 2.


Together with the current assets from Chapter 7 (cash, receivables, inventory), current liabilities form a company's **working capital**, the financial pulse of day-to-day operations. We will build the working-capital picture, see what it signals (a bridge toward Volume III's liquidity analysis), and close with a deliberately light touch on one line that appears on nearly every real balance sheet and confuses nearly every reader: deferred income taxes.


## 8.1 Accounts payable and the accrual instinct


### Definition: Accounts Payable and Accrued Liabilities


**Accounts payable** are amounts owed to suppliers for goods or services already received but not yet paid for, typically backed by an invoice.


**Accrued liabilities** (accrued expenses) are obligations for costs already incurred but not yet billed or paid, recorded by an adjusting entry, for example wages earned by employees but not yet paid, interest owed but not yet due, or taxes accrued but not yet remitted.


In plain language: accounts payable is "we got the invoice, we just have not cut the check yet"; accrued liabilities is "we owe this even though no invoice has arrived, because we have already used the thing." Both exist for the same accrual reason you met in Volume I: an expense and its matching liability are recognized when the obligation is *incurred*, not when cash is paid.


Take wages. Northwind's employees earn 8,000 USD over the last four days of December, but payday is 3 January. Has Northwind incurred a cost in December? Yes, the employees worked. So on 31 December an adjusting entry recognizes the expense and the liability:


```
Dr  Wages expense ........................... 8,000
    Cr  Wages payable (accrued liability) ....... 8,000
```


When the cash goes out on 3 January:


```
Dr  Wages payable ........................... 8,000
    Cr  Cash ................................... 8,000
```


December bears the expense (matching the work to the period it benefited); January is just the cash settlement of an already-recorded obligation. The same pattern handles interest payable, income taxes payable, accrued utilities, warranty obligations, and more. The instinct to internalize: *a liability appears the moment an obligation is incurred, regardless of when it is paid.* This is the exact mirror of the receivables logic in Chapter 7, where revenue and its expected cost appeared at sale, not at collection.


## 8.2 Deferred revenue: a liability that becomes revenue


Now the callback. In Chapter 2, Meridian Software collected 1,200 USD upfront for a one-year subscription and we recorded it as **deferred revenue** (also called unearned revenue), a *liability*. It is worth dwelling on why a pile of collected cash is a liability rather than a happy revenue.


### Definition: Deferred (Unearned) Revenue


**Deferred revenue** is a liability representing cash a company has *received* for goods or services it has *not yet delivered*. It is settled not by paying cash but by *performing*, that is, by delivering the goods or services, at which point it is recognized as revenue.


In plain language: the customer has paid, so the company now *owes them the product*. Until it delivers, that obligation is a liability, and it is discharged by doing the work, not by writing a check. This is the clearest example of a liability settled by performing rather than paying, which is what makes it conceptually slippery.


Trace Meridian's 1,200 USD again from the liability side. On 1 January:


```
Dr  Cash .................................... 1,200
    Cr  Deferred revenue (liability) ............ 1,200
```


Then each month, as Meridian delivers a month of access, it earns 100 USD and the liability shrinks:


```
Dr  Deferred revenue ........................ 100
    Cr  Revenue ............................... 100
```


After six months, deferred revenue has fallen from 1,200 to 600 USD, and 600 USD of revenue has been recognized. The liability is a running tally of "service still owed to customers." For subscription and software businesses, deferred revenue is a *huge* and informative line: a growing deferred-revenue balance means customers are pre-paying for future service, often a sign of a healthy, sticky business (and a Volume III analyst watches it closely as a leading indicator). It is also the balance-sheet counterpart of the revenue-recognition judgment from Chapters 2 and 3: the same transaction lives as revenue on the income statement and as a shrinking liability here.


### Common Misconception


*"Cash received is always good news for the income statement."*


Not necessarily. Deferred revenue is the clean counterexample: a company can collect a fortune in cash (boosting the cash-flow statement) while recognizing very little revenue, because the cash came with an *obligation to perform* that is recorded as a liability. This is the inverse of the receivables case in Chapter 7 (where revenue was recognized but no cash had arrived). The two cases together teach the core accrual lesson of this book: *cash and revenue are different things on different timelines*, and the gap between them is exactly what Thread C, the cash-flow statement, exists to illuminate (Chapter 12).


## 8.3 Working capital: the operating pulse


Pull the current accounts together. Northwind's current assets and current liabilities at year-end:


| Current assets (USD) |  | Current liabilities (USD) |  |
|---|---|---|---|
| Cash | 88,000* | Accounts payable | 140,000 |
| Accounts receivable (net) | 463,000 | Wages payable | 18,000 |
| Inventory | 160,000 | Deferred revenue | 42,000 |
|  |  | Income taxes payable | 30,000 |
| **Total current assets** | **711,000** | **Total current liabilities** | **230,000** |


(*Cash, 88,000 USD, ties to the year-end cash that the cash-flow statement re-derives independently in Chapter 12, Thread C's articulation check.)


(The 18,000 USD wages payable here is Northwind's *total accrued wage balance at year-end*, not the same figure as the 8,000 USD single adjusting entry used to teach accruals in §8.1; that entry was one illustrative accrual, while this line is the full year-end balance.)


### Definition: Working Capital and the Current Ratio


**Working capital** = current assets − current liabilities. The **current ratio** = current assets ÷ current liabilities.


$\text{Working capital} = 711{,}000 - 230{,}000 = 481{,}000 \text{ USD}$← PreviousReceivables and the Allowance for Doubtful AccountsNext →Liabilities, Bonds, and the Time Value of Money•*Working capital 481,000 USD, current ratio 3.09, but a high ratio is not automatically healthy. Deferred income taxes get a bounded treatment: a company keeps two legal sets of books, and the line reconciles their timing gap.

Download FreeSocratopia · No reading required · No language barrier