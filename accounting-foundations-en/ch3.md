# Chapter 3: How Transactions Move the Equation


In Chapter 2 we built the accounting equation and claimed it is an identity: true after every transaction, always balancing. A claim like that should make you suspicious until you have *watched* it survive a barrage of real events. So that is what this chapter is: we take one business through a string of transactions and, every single time, watch both sides of the equation move together and stay equal. By the end you will trust the identity not because we asserted it but because you saw it hold, again and again. And along the way we will hit a problem (what to do about *earning* money and *spending* it) whose solution expands the equation and hands us, in the next chapter, the famous debits and credits for free.


We will use the same business throughout: Maya's tutoring company, which we will formally name and adopt as our running example in Chapter 6. For now, just watch the equation.


## 3.1 Every transaction touches at least two accounts


Let us run six transactions and track the equation after each. We will keep a little table whose columns are the individual accounts, grouped under Assets, Liabilities, and Equity. The rule we are testing: after every transaction, total Assets must still equal total Liabilities plus Equity.


**Transaction 1: The owner invests 30,000 USD cash for common stock.**
Cash (an asset) goes up 30,000. Common Stock (equity) goes up 30,000.


|  | Assets |  | = | Liab. | + | Equity |
|---|---|---|---|---|---|---|
|  | Cash |  |  |  |  | Common Stock |
| T1 | +30,000 |  |  |  |  | +30,000 |
| **Bal** | **30,000** |  | **=** | **0** | **+** | **30,000** |


30,000 = 0 + 30,000. ✓ Two accounts touched: Cash and Common Stock. Notice the shape: an asset went up *and* a source went up, by the same amount.


**Transaction 2: The business borrows 10,000 USD from a bank (a note payable).**
Cash (asset) up 10,000. Notes Payable (liability) up 10,000.


|  | Cash |  | = | Notes Pay. | + | Common Stock |
|---|---|---|---|---|---|---|
| Bal | 30,000 |  |  | 0 |  | 30,000 |
| T2 | +10,000 |  |  | +10,000 |  |  |
| **Bal** | **40,000** |  | **=** | **10,000** | **+** | **30,000** |


40,000 = 10,000 + 30,000. ✓ Again an asset and a source both rose together.


**Transaction 3: The business buys equipment for 12,000 USD cash.**
This one is different. Equipment (asset) up 12,000; Cash (asset) *down* 12,000. The change is *within* the asset side: one asset became another. Liabilities and equity don't move at all.


|  | Cash | Equip. | = | Notes Pay. | + | Common Stock |
|---|---|---|---|---|---|---|
| Bal | 40,000 | 0 |  | 10,000 |  | 30,000 |
| T3 | −12,000 | +12,000 |  |  |  |  |
| **Bal** | **28,000** | **12,000** | **=** | **10,000** | **+** | **30,000** |


Total assets = 28,000 + 12,000 = 40,000 = 10,000 + 30,000. ✓ The equation balanced *without* the right side moving at all, because the left side's total didn't change; we just rearranged which assets we hold.


**Transaction 4: The business buys 1,500 USD of supplies on account (on credit, to pay later).**
Supplies (asset) up 1,500; Accounts Payable (liability) up 1,500. No cash moves yet; that is what "on account" means.


|  | Cash | Equip. | Supplies | = | Notes Pay. | A/P | + | C. Stock |
|---|---|---|---|---|---|---|---|---|
| Bal | 28,000 | 12,000 | 0 |  | 10,000 | 0 |  | 30,000 |
| T4 |  |  | +1,500 |  |  | +1,500 |  |  |
| **Bal** | **28,000** | **12,000** | **1,500** | **=** | **10,000** | **1,500** | **+** | **30,000** |


Assets = 41,500; Liabilities + Equity = 11,500 + 30,000 = 41,500. ✓ An asset and a liability rose together.


So far we have seen three distinct *shapes* of transaction, and all three balanced:


1. **Asset up, source up** (T1, T2, T4): the business got a new resource from a new source.
2. **Asset up, asset down** (T3): one resource was swapped for another.
3. (We have not yet seen *asset down* paired with a *liability* down, paying off a debt. You will in the exercises.)


There is no fourth structural possibility that breaks the equation, because, as Chapter 2 argued, reality is consistent: any change to "what the business has" must be matched by an equal change somewhere, either in another thing it has or in where things came from. **Every transaction touches at least two accounts, and the equation always rebalances.** That is Thread A, watched in motion.


## 3.2 The problem of earning and spending


Now we hit the events a business actually exists for: making money and using it up. These do not fit cleanly into the accounts we have so far, and watching *why* will expand the equation in exactly the way we need.


**Transaction 5: The business provides tutoring and is paid 4,000 USD in cash.**
Cash (asset) clearly goes up 4,000. But what's the other side? No liability was created; the business doesn't owe anyone. No owner invested. The business *earned* this money by doing work. Earning money makes the business *worth more to its owners*, so the other side is an **increase in equity.**


This is the key realization: **revenue increases equity.** When a business earns, the owners' residual claim grows. We could record it directly as an increase in equity, and that would balance:


|  | Cash | … | = | … | + | Equity |
|---|---|---|---|---|---|---|
| T5 | +4,000 |  |  |  |  | +4,000 (earned) |


Assets up 4,000, equity up 4,000, equation balanced. ✓ Good. But there is a practical problem. If we just pile every earning into one big "equity" number, we lose track of *how much the business earned this period*, which is the single thing owners most want to know. So instead of burying it, we open a *sub-account of equity* to collect earnings separately, and we call it **Revenue**. Revenue is not a new kind of thing; it is **equity, tracked separately because it tells us how the business performed.** Increasing revenue *is* increasing equity.


**Transaction 6: The business pays 2,500 USD cash for employee wages.**
Cash (asset) goes down 2,500. The other side? The business didn't take on a debt (it paid in cash) and no owner withdrew money. The business *consumed a resource to operate*; it used up value. Using up value makes the business *worth less to its owners*, so the other side is a **decrease in equity.**


So: **expenses decrease equity.** And by the same logic as revenue, we don't want to bury this in one equity number; we want to know *how much it cost to operate this period*. So we open another sub-account of equity to collect the using-up, and call it **Expenses.** An expense is **equity, tracked separately, that records value consumed in operating.** Increasing an expense *decreases* equity.


|  | Cash | … | = | … | + | Equity |
|---|---|---|---|---|---|---|
| T6 | −2,500 |  |  |  |  | −2,500 (expense) |


Assets down 2,500, equity down 2,500, balanced. ✓


There is one more event of this family: the owners taking money *out*.


**A look ahead: Dividends.** When the business later pays a **dividend**, a distribution of cash to the owners, cash goes down and equity goes down (the owners' claim shrinks because they took some of it home). A dividend is *not* an expense: nothing was consumed in operating the business; the owners simply withdrew part of their claim. But like revenue and expenses, it changes equity and we want to track it separately, so it too gets its own sub-account: **Dividends** (this book uses the corporation's Dividends throughout; **Drawings** is the sole-proprietor equivalent). A dividend *decreases* equity. We flag it now and use it in earnest from Chapter 6 on.


## 3.3 The expanded accounting equation


We have discovered that equity is not one lump. It has a permanent core and three temporary collectors that track *changes* in the owners' claim during a period. Writing equity out in full:


$\text{Equity} = \text{Common Stock} + \text{Retained Earnings} + \text{Revenue} - \text{Expenses} - \text{Dividends}$