# Chapter 9: Liabilities, Bonds, and the Time Value of Money


When Northwind Tools needs 100,000 USD to expand its warehouse, it has choices. It could borrow from a bank, or it could issue **bonds**, IOUs sold to investors that promise to pay back a fixed amount at a future date plus interest along the way. Bonds raise a question that turns out to be the conceptual engine for the rest of this book: *how much is a promise to pay 100,000 USD in five years actually worth today?* The answer is "less than 100,000 USD," and exactly *how much less* is the **time value of money**, the single idea you need to understand bonds, and then to understand leases, the headline divergence of Chapter 10.


We will keep the mathematics intuitive (no heavy formulas; the logic is what matters). But we will be precise about one point that trips up many readers: *which* method amortizes a bond's premium or discount, because there is a common and wrong belief that the simple straight-line method is "the rule." It is not. Let us build up to that.


## 9.1 Current versus long-term, and the time-value idea


A liability is **current** if due within one year (Chapter 8: payables, accrued wages, the current slice of any long-term debt) and **long-term** if due later (bonds, multi-year loans, lease obligations). The split matters because current liabilities test near-term survival while long-term liabilities shape the capital structure. A long-term loan due in 13 months is long-term; the same loan a year later, with 1 month left, has become current, and companies reclassify the soon-due portion accordingly.


The reason long-term liabilities need special care is the time value of money.


### Definition: Time Value of Money and Present Value


A dollar today is worth more than a dollar in the future, because a dollar today can be invested to earn a return. The **present value (PV)** of a future amount is what it is worth *today*, computed by *discounting* it at an appropriate interest rate. The higher the rate or the longer the wait, the smaller the present value.


In plain language: money has a rent (interest), so a promise of cash later is worth less than cash now, and present value is just "future cash, marked down for the wait." You do not need the formula to hold the intuition: 100,000 USD promised in five years, discounted at 8 percent, is worth about 68,100 USD today, because 68,100 USD invested at 8 percent for five years would grow to about 100,000 USD. That marking-down is the whole game.


## 9.2 Bonds: the vocabulary and the worth


A bond has a **face value** (or par, the amount repaid at maturity, here 100,000 USD), a **stated (coupon) rate** (the fixed interest the bond promises on its face, say 6 percent, so 6,000 USD per year), and a **maturity** (here 5 years). But the bond does not necessarily *sell* for its face value, because the market has its own required rate, the **market (effective) rate**, which reflects current conditions and the issuer's risk. The interplay of stated and market rates determines the issue price.


### Definition: Premium, Par, and Discount


- If the **stated rate equals the market rate**, the bond sells at **par** (face value).
- If the **stated rate is below the market rate**, investors will not pay full face for a below-market coupon, so the bond sells at a **discount** (below face).
- If the **stated rate is above the market rate**, investors will pay extra for an above-market coupon, so the bond sells at a **premium** (above face).


In plain language: a bond's price adjusts so its *effective* yield matches what the market demands. A stingy coupon is compensated by a low price (discount); a generous coupon commands a high price (premium).


Northwind's bond pays 6 percent when the market wants 8 percent, so it sells at a **discount**. What is the issue price? It is the present value of everything the bond will pay, discounted at the *market* rate of 8 percent: the five annual coupons of 6,000 USD plus the 100,000 USD face at maturity.


- Present value of the five 6,000 USD coupons (an annuity), discounted at 8 percent: about 23,956 USD.
- Present value of the 100,000 USD face in five years, discounted at 8 percent: about 68,059 USD.
- **Issue price ≈ 23,956 + 68,059 = 92,015 USD** (the unrounded present value is 92,014.58, which rounds to 92,015 USD; we carry 92,015 USD from here).


So Northwind receives 92,015 USD today for a bond that will repay 100,000 USD, a **discount of 7,985 USD**. That discount is not a gift; it is *additional interest* the issuer effectively pays, spread over the bond's life. The entry at issuance:


```
Dr  Cash ...................................... 92,015
Dr  Discount on bonds payable ................. 7,985
    Cr  Bonds payable (face) ..................... 100,000
```


"Discount on bonds payable" is a **contra-liability**: it reduces the bond's carrying value, the liability-side mirror of Chapter 7's contra-asset allowance for doubtful accounts. The bond's **carrying value** starts at 92,015 USD (face 100,000 minus the 7,985 discount) and must rise to 100,000 USD by maturity. *How* it rises is the amortization question.


## 9.3 Amortizing the discount: the effective-interest method (the real rule)


### Definition: The Effective-Interest Method


Under the **effective-interest method**, interest expense each period equals the bond's *carrying value* times the *market (effective) rate*. The cash coupon paid is face times the stated rate. The difference between interest expense and the cash coupon is the amount of discount (or premium) amortized, which adjusts the carrying value toward face.


In plain language: you charge interest on what you actually owe (the carrying value) at the true market rate, pay the smaller stated coupon in cash, and the gap quietly grows the liability toward its face value. Work Northwind's first year:


- Interest expense = carrying value × market rate = 92,015 × 8% = **7,361 USD**.
- Cash coupon = face × stated rate = 100,000 × 6% = **6,000 USD**.
- Discount amortized = 7,361 − 6,000 = **1,361 USD**.
- New carrying value = 92,015 + 1,361 = **93,376 USD**.


The entry:


```
Dr  Interest expense .......................... 7,361
    Cr  Cash (coupon) ........................... 6,000
    Cr  Discount on bonds payable .............. 1,361
```


Continue the schedule. Each year, interest expense is the *new, higher* carrying value times 8 percent, so the expense rises over time as the liability grows toward face:


| Year | Beg. carrying (USD) | Interest exp. 8% (USD) | Coupon 6% (USD) | Discount amortized (USD) | End carrying (USD) |
|---|---|---|---|---|---|
| 1 | 92,015 | 7,361 | 6,000 | 1,361 | 93,376 |
| 2 | 93,376 | 7,470 | 6,000 | 1,470 | 94,846 |
| 3 | 94,846 | 7,588 | 6,000 | 1,588 | 96,434 |
| 4 | 96,434 | 7,715 | 6,000 | 1,715 | 98,149 |
| 5 | 98,149 | 7,851 | 6,000 | 1,851 | 100,000 |


The carrying value lands exactly on 100,000 USD at maturity, and total discount amortized (1,361 + 1,470 + 1,588 + 1,715 + 1,851 = 7,985 USD) equals the original discount. (The final year's amortization is nudged by a few dollars as a rounding plug so the carrying value hits face exactly, a normal real-world adjustment.) Notice the signature feature: **interest expense rises each year** (7,361 up to 7,851), because the method charges the true 8 percent yield on a growing liability.


## 9.4 The straight-line shortcut, and why it is not "the rule"


There is a simpler way to amortize: just spread the 7,985 USD discount evenly, 7,985 / 5 = 1,597 USD per year, making interest expense a flat 6,000 + 1,597 = 7,597 USD every year. This is the **straight-line method**, and it is tempting because it is easy. But here is the precise standards point this book insists on.


### GAAP vs. IFRS: which amortization method is required


> **The effective-interest method is the default under both US GAAP and IFRS.** It is the conceptually correct method because it reports a constant *rate* (the true market yield) on the actual carrying value.


> **Straight-line is only a US GAAP materiality-based shortcut**, permitted when its results are *not materially different* from the effective-interest method. It is **not** "the rule," and IFRS does not provide it as a free alternative. So do not describe a bond as "amortized straight-line" as if that were standard practice; the correct default is effective-interest, with straight-line tolerated only when the difference is immaterial.


> **The two methods give different carrying values each period.** Under effective-interest, Northwind's interest expense *rises* (7,361 → 7,851) and the carrying value follows a curved path; under straight-line, interest expense is *flat* (7,597) and the carrying value rises in equal steps. They reach the same 100,000 USD at maturity and amortize the same total 7,985 USD discount, but the *period-by-period* numbers differ, so the choice affects each year's reported interest expense and the liability shown on each year's balance sheet. (As of 2026-06.)


The reason to care is the same Thread A lesson as everywhere: a method choice reshapes the period numbers even when the lifetime total is fixed. A reader who assumes "straight-line" when the bond is actually on effective-interest (or vice versa) will mis-predict the interest expense and the liability for every year but the last.


(A premium works as the mirror image: the bond is issued *above* face, the carrying value *falls* toward face over time, interest expense is *below* the cash coupon, and under effective-interest the expense *declines* each year. The mechanics are identical with the signs flipped.)


## 9.5 Why this matters for what comes next


Present value is not a one-chapter curiosity; it is the engine of Chapter 10. A lease is, economically, a financed purchase: you get the use of an asset now and promise a stream of payments later. Valuing that promise, turning a stream of future lease payments into a single liability on today's balance sheet, is *exactly* the present-value discounting you just did for bond coupons. The right-of-use asset and lease liability that define modern lease accounting are present-value computations wearing different clothes. So the effective-interest method you just learned will reappear in Chapter 10 as the way a lease liability unwinds over time. Master it here, and leases (the volume's headline divergence) will feel familiar rather than alien.


## 9.6 Exercises


### Concept Check


**Q1.** A bond has a stated rate of 5 percent and the market rate is 7 percent. Will it sell at a premium, par, or discount? Explain in one sentence.


Hint
A below-market coupon must be compensated somehow.


**Answer:** At a **discount** (below face), because the bond's 5 percent coupon is below the 7 percent the market demands, so investors will only buy it for less than face value, which raises their effective yield to the market's 7 percent.


**Q2.** Under the effective-interest method, how is each period's interest expense computed, and how is the cash coupon computed? Which one changes from year to year for a discount bond, and why?


Hint
One is based on carrying value and the market rate; the other on face and the stated rate.


**Answer:** Interest expense = **carrying value × market (effective) rate**; the cash coupon = **face value × stated rate**. The cash coupon is *fixed* (face and stated rate never change), but **interest expense rises each year** for a discount bond, because the carrying value grows toward face each period and the market rate is applied to that growing carrying value.


**Q3.** True or false, and explain: "The standard way to amortize a bond discount is the straight-line method."


Hint
Reread the sidebar in §9.4.


**Answer:** **False.** The default under both US GAAP and IFRS is the **effective-interest method**. Straight-line is only a US GAAP *materiality-based shortcut*, permitted when its results do not differ materially from effective-interest, and IFRS does not offer it as a free alternative. Calling straight-line "the standard way" is wrong (as of 2026-06).


### Application Problems


**Q1.** A company issues a 200,000 USD, 4-year bond with a stated rate of 5 percent (annual coupons), when the market rate is 6 percent. The bond's issue price (present value of coupons plus face at 6 percent) is 193,070 USD. (a) What is the discount? (b) Give the issuance entry. (c) Compute interest expense, coupon, discount amortized, and ending carrying value for **year 1** under the effective-interest method.


Hint
Coupon = face × stated rate. Interest expense = carrying value × market rate. Discount = face − issue price.


**Answer:** (a) Discount = 200,000 − 193,070 = **6,930 USD**. (b) Issuance: Dr Cash 193,070; Dr Discount on bonds payable 6,930; Cr Bonds payable 200,000. (c) Year 1 under effective-interest:


- Interest expense = 193,070 × 6% = **11,584 USD** (rounded).
- Cash coupon = 200,000 × 5% = **10,000 USD**.
- Discount amortized = 11,584 − 10,000 = **1,584 USD**.
- Ending carrying value = 193,070 + 1,584 = **194,654 USD**.


**Q2.** For the same bond, the straight-line method would amortize the 6,930 USD discount evenly over 4 years. (a) Compute annual straight-line discount amortization and the resulting annual interest expense. (b) Compare year-1 interest expense under straight-line versus effective-interest (from Q1) and explain, in Thread A terms, why the carrying value on the year-1 balance sheet differs between the two methods. (c) State which method is the default and why the difference is permitted to be ignored only sometimes.


Hint
Straight-line spreads the discount evenly; effective-interest front-loads less. Compare the two expenses.


**Answer:** (a) Straight-line amortization = 6,930 / 4 = **1,732.50 USD per year** (≈ 1,733). Annual interest expense = coupon 10,000 + 1,733 = **11,733 USD**, flat every year. (b) Year-1 interest expense is **11,733 USD straight-line** versus **11,584 USD effective-interest** (from Q1), so straight-line shows ~149 USD more expense in year 1. The ending carrying values differ too (193,070 + 1,733 = 194,803 straight-line vs 194,654 effective-interest). This is Thread A: a method choice reshapes each period's interest expense and the liability shown on each year's balance sheet, even though both methods amortize the same 6,930 USD total and reach 200,000 USD at maturity. (c) The **effective-interest method is the default** (both US GAAP and IFRS) because it reports the true constant market yield on the actual carrying value; straight-line is tolerated only as a US GAAP shortcut *when the difference is immaterial*, as it nearly is here (~149 USD on a 200,000 USD bond), so the simplification does not mislead.


### Think Deeper


**Q1.** The effective-interest method makes a discount bond's interest expense *rise* every year, while the cash paid stays flat. To a non-accountant this seems backwards: the company's cash interest payment never changes, so why should its reported interest *expense* climb? Explain why the rising expense is actually the economically honest number, and what it reveals about the difference between cash paid and true economic cost.


**Discussion:** The key is to separate *cash paid* from *economic cost of borrowing*. The company did not really borrow 100,000 USD; it borrowed 92,015 USD (the issue price), and it must pay back 100,000 USD plus the coupons. The true cost of that borrowing is the market rate, 8 percent, applied to *whatever the company actually owes at each point in time*, and what it owes (the carrying value) grows each year as the unpaid discount accretes. So the honest interest expense rises, because the outstanding economic debt rises. The flat cash coupon is misleading as a measure of cost precisely because it is computed on the *face* value and *stated* rate, neither of which reflects the real economics of a bond sold at a discount. The effective-interest method reports a *constant rate* (8 percent) on a *growing base*, which is the faithful picture; straight-line reports a constant dollar amount, which is simpler but economically arbitrary. This is the same lesson as depreciation (Chapter 5) and revenue (Chapter 3): the cash number and the accrual number diverge, and the accrual number, when built honestly, captures economic reality that raw cash misses, which is exactly why Thread C insists we *also* track the cash separately. A good follow-up: if you were comparing two firms with identical bonds, one on effective-interest and one on (immaterially different) straight-line, would the *total* interest expense over the bond's life differ, and what does your answer say about where method choices do and do not matter?


## Chapter Summary


Long-term liabilities introduce the **time value of money**: a future dollar is worth less than a present one, and **present value** is future cash discounted for the wait, an intuition (not a formula) you now own. Applied to **bonds**, the interplay of the **stated rate** and the **market rate** sets the issue price: a below-market coupon sells at a **discount**, an above-market coupon at a **premium**, and a matching coupon at **par**. We issued Northwind's 6 percent bond into an 8 percent market for 92,015 USD (a 7,985 USD discount) and amortized it with the **effective-interest method**, where interest expense equals carrying value times the market rate, the discount accretes, and interest expense *rises* each year as the liability grows to its 100,000 USD face.


The standards point to carry forward: **effective-interest is the default under both US GAAP and IFRS**; **straight-line is only a US GAAP materiality-based shortcut, not "the rule,"** and the two methods produce different carrying values and interest expense each period even though they converge at maturity, Thread A once more. Most importantly, the present-value discounting and effective-interest amortization you learned here are the *exact engine* of lease accounting. Chapter 10 now uses them for the headline divergence of the entire volume: how US GAAP and IFRS each put a lease on the balance sheet, worked both ways and compared.


---

© Socratopia — socratopia.app← PreviousPayables, Accruals, Deferred Revenue, and Working CapitalNext →Leases — The Headline Divergence•*Northwind issued a 6 percent bond into an 8 percent market for 92,015 USD, a 7,985 USD discount, amortized by effective-interest as expense rises each year. Straight-line is only a US shortcut, and this engine is what leases run on.

Download FreeSocratopia · No reading required · No language barrier