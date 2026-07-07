# Chapter 6: Long-Lived Assets II — Impairment, Intangibles, R&#x26;D, and Goodwill


Chapter 5 followed an asset's cost *downward* in an orderly way: depreciation, a planned, gradual consumption of an asset that is still doing its job. This chapter handles the disorderly downward move: what happens when an asset *unexpectedly* loses value, when a factory's output is no longer wanted, a patent is leapfrogged by a rival, or an acquired business disappoints. That is **impairment**, and it is here that US GAAP and IFRS diverge most sharply in the entire volume. We also tackle the trickiest assets of all, the ones you cannot touch: intangibles, research-and-development spending, and goodwill. By the end you will understand why two honest companies that bought identical assets and then watched them sour can report very different losses, depending only on which rulebook they follow.


This is the densest sidebar chapter in the book, and the four divergences below are best taken one at a time; the payoff is that you will finally see the GAAP/IFRS philosophical split (relevance versus reliability, and IFRS's willingness to let assets recover) at its clearest.


## 6.1 Impairment: when an asset is worth less than its book value


An asset's **book value** (cost minus accumulated depreciation) is a bookkeeping number, not a market price. Usually that is fine. But sometimes events make clear that an asset can no longer earn back its book value: demand collapses, technology shifts, the asset is damaged. When that happens, continuing to carry it at book value overstates the company's assets and, eventually, its income. **Impairment accounting** writes the asset down to a more honest figure. The question is *when* to trigger the write-down and *how far* to write down, and that is exactly where the two rulebooks split.


### GAAP vs. IFRS: the impairment models (the sharpest divergence)


> Both frameworks test long-lived assets for impairment when indicators of trouble appear, but the *mechanics* differ in a way that systematically makes US GAAP recognize impairments **less often** (all as of 2026-06).


> **US GAAP — a two-step test:**


> 1. **Recoverability screen (undiscounted).** Compare the asset's book value to the *sum of its expected future cash flows, undiscounted*. If book value is *less than or equal to* those undiscounted cash flows, the asset is **not impaired**, full stop, even if its fair value today is below book value.
2. **Measure (if step 1 fails).** Only if book value *exceeds* the undiscounted cash flows do you write the asset down, and you write it down to **fair value** (a market-based, discounted figure).


> **IFRS (IAS 36) — a one-step test:** compare book value directly to the **recoverable amount**, defined as the *higher* of (a) fair value less costs to sell and (b) *value in use* (the present value of expected future cash flows, **discounted**). If book value exceeds the recoverable amount, write it down to the recoverable amount.


> **Why US recognizes impairment less often:** US GAAP's gatekeeper uses *undiscounted* cash flows, which are larger than discounted ones, so it is *harder to trip*. An asset whose discounted value has fallen below book value (and would be impaired under IFRS) can still pass the US undiscounted screen and escape any write-down. The trade-off: when the US test *does* trigger, it writes down to fair value, which can be a steeper cut than IFRS's recoverable amount (because IFRS may use the higher value-in-use figure).


Make it concrete. Northwind owns a specialized machine with a book value of 100,000 USD. A competitor's new model has hurt demand, an impairment indicator. Northwind estimates:


- Total *undiscounted* future cash flows from the machine: 105,000 USD.
- Fair value less costs to sell: 80,000 USD.
- *Value in use* (those future cash flows *discounted*): 90,000 USD.


**Under US GAAP:** Step 1 compares book value (100,000) to undiscounted cash flows (105,000). Since 100,000 ≤ 105,000, the machine is **not impaired**. No loss, book value stays 100,000 USD. Note that the US result holds even though fair value (80,000) sits well below book value: the undiscounted recoverability screen overrides it.


**Under IFRS:** the recoverable amount is the higher of fair value less costs to sell (80,000) and value in use (90,000), which is 90,000 USD. Book value (100,000) exceeds recoverable amount (90,000), so the machine **is impaired by 10,000 USD**, written down to 90,000 USD:


```
Dr  Impairment loss ......................... 10,000
    Cr  Accumulated impairment / Machine ........ 10,000
```


Same machine, same facts, same soured demand: a US reporter shows no loss and a 100,000 USD asset; an IFRS reporter shows a 10,000 USD loss and a 90,000 USD asset. That is the divergence in one example.


## 6.2 The reversal twist (and where CAS sits)


Now suppose the next year demand recovers and the machine's recoverable amount climbs back to 98,000 USD. Can the write-down be reversed? This is the recurring reversal fault line (Chapters 3, 4, 6, and 11), here in long-lived assets, but with a twist worth pinning down.


### GAAP vs. IFRS vs. CAS: impairment reversal


> - **IFRS (IAS 36) allows reversal** of a long-lived-asset impairment (except for goodwill, never) when the recoverable amount recovers, restoring book value up to what it *would have been* (net of the depreciation that would have continued), with the recovery recognized in profit. (Here that ceiling is non-binding, since the recoverable amount recovers only to 98,000 USD, below the asset's pre-impairment book value; §6.6 Q2 works a case where the ceiling actually bites.)
- **US GAAP prohibits reversal** of impairments on assets held for use. Once written down, the lower value becomes the new cost basis, period. (This is consistent with US GAAP's stance on inventory write-downs in Chapter 4 and contract-cost assets in Chapter 3: written-down assets do not recover on the books.)
- **China's CAS also prohibits reversal of long-lived-asset impairments, and is even stricter than IFRS, because the ban covers goodwill and other long-lived assets alike.** Here CAS sides with **US GAAP, against IFRS.**


> **Watch the scope carefully (a classic trap):** CAS prohibits reversing *long-lived-asset* impairments, but CAS *does permit* reversing *current-asset* impairments such as inventory write-downs (Chapter 4). So the correct statement is "CAS bans reversal of long-lived-asset (and goodwill) impairments," **not** "CAS bans all impairment reversals." Getting this scope right is exactly the kind of nuance a careful reader checks rather than over-generalizes. (As of 2026-06.)


So the same recovering machine: an IFRS company restores value and books a gain; a US or Chinese company leaves it written down. The recurring lesson across the book is that IFRS treats a write-down as potentially temporary while US GAAP (and, for long-lived assets, CAS) treats it as permanent, a one-way ratchet that is harder to manipulate but sometimes carries an asset below its recovered worth.


## 6.3 Intangible assets and amortization


Not all long-lived assets are physical. A **patent**, a **copyright**, a **trademark**, a purchased **customer list**, or **software** can be a long-lived asset too. The same capitalize-and-allocate logic applies, with one vocabulary change: spreading the cost of an *intangible* over its life is called **amortization** rather than depreciation, but it is the same idea (usually straight-line).


### Definition: Finite-Life vs. Indefinite-Life Intangibles


A **finite-life intangible** (a patent with 20 years of legal protection, say) is **amortized** over its useful life and tested for impairment when indicators appear.


An **indefinite-life intangible** (a well-known trademark a company intends to renew forever, say) is **not amortized at all**; instead it is **tested for impairment** at least annually.


In plain language: if the intangible's benefit has a foreseeable end, spread its cost to that end (amortize); if its benefit could plausibly last forever, do not spread the cost, but check every year whether it has lost value.


Worked example: Northwind buys a patent for 80,000 USD with 10 years of remaining useful life. Annual amortization is 80,000 / 10 = 8,000 USD, straight-line, exactly like depreciation. After 3 years its book value is 80,000 − 24,000 = 56,000 USD. If a rival's invention then makes the patent nearly worthless, it is tested and impaired down to its (now low) recoverable amount, under whichever framework's model applies from §6.1.


## 6.4 Research and development: the second-densest divergence


Here is one of the largest and most consequential GAAP/IFRS differences for technology and pharmaceutical companies, where R&#x26;D is enormous.


### GAAP vs. IFRS: R&#x26;D spending


> **US GAAP expenses essentially all research and development as incurred.** Whatever a company spends on inventing a product, it hits the income statement immediately; almost nothing is capitalized as an asset. (The one notable exception is certain software-development costs, which may be capitalized once technological feasibility is reached, ASC 985-20 / 350-40; this book does not pursue it.)


> **IFRS (IAS 38) splits R&#x26;D in two.** **Research** costs (investigating, seeking new knowledge) are expensed as incurred, like US GAAP. But **development** costs (turning research into a commercial product) **must be capitalized** as an intangible asset once six specific criteria are met (technical feasibility, intent and ability to complete and use or sell it, probable future economic benefits, adequate resources, and reliable cost measurement). The capitalized development asset is then amortized over its useful life.


> **China's CAS aligns with IFRS here**: research expensed, qualifying development capitalized.


> (As of 2026-06.)


The income-statement effect is large. Suppose Meridian Software spends, on a new product, 5,000,000 USD on research and 8,000,000 USD on development that meets the IFRS criteria.


- **Under US GAAP:** expense all 13,000,000 USD this year. Reported profit falls by 13,000,000 USD; no R&#x26;D asset appears on the balance sheet.
- **Under IFRS / CAS:** expense the 5,000,000 USD of research, but capitalize the 8,000,000 USD of development as an intangible asset. This year's expense is only 5,000,000 USD; the 8,000,000 USD sits on the balance sheet and is amortized over the product's life (say 8 years, 1,000,000 USD per year).


So in the year of heavy development, an IFRS reporter shows 8,000,000 USD *more* profit and an 8,000,000 USD asset that the US reporter does not. Over the whole product life the lifetime *total* nominal expense is identical (the US firm expensed it all now; the IFRS firm expenses research now and development over 8 years), but in any given year, and in present-value terms, the two can look dramatically different. This is Thread A and Thread B together: a legitimate measurement choice, differing by rulebook, reshaping reported earnings. An analyst comparing a US pharma firm to a European one *must* adjust for this, which is squarely a Volume III skill.


### Common Misconception


*"Capitalizing development costs (IFRS) is just a trick to inflate profits versus US GAAP."*


It is not a trick; it is a defensible position that capitalized development genuinely buys future benefit, exactly the §5.1 capitalize-or-expense logic. The honest point is subtler: capitalization *requires judgment* (are the six criteria met? what useful life? is the asset later impaired?), and judgment is a lever (Thread A). US GAAP's blanket expensing is cruder but far harder to manipulate; IFRS's capitalization is more economically faithful but demands trust in management's estimates. Neither is a trick; they trade faithfulness against verifiability, the same deep tension as everywhere in this chapter.


## 6.5 Goodwill


Finally, the strangest asset of all. When one company buys another for more than the fair value of its identifiable net assets, the excess is recorded as **goodwill**: the premium paid for things you cannot separately name and sell (reputation, workforce, synergy, market position).


### Definition: Goodwill


**Goodwill** is the excess of the purchase price of an acquired business over the fair value of its identifiable net assets (assets minus liabilities). It arises *only* in an acquisition; a company cannot record goodwill for its own internally built reputation.


In plain language: goodwill is what an acquirer paid above the worth of the specific things it bought, on the theory that the business as a whole is worth more than the sum of its parts. Two features matter for reading statements:


- **Goodwill is not amortized** under either US GAAP or IFRS. Instead it is **tested for impairment** at least annually (US GAAP now uses a simplified one-step comparison of a reporting unit's carrying amount to its fair value, a test separate from the recoverability-and-measurement procedure for *other* long-lived assets in §6.1; goodwill was simplified to this single step by ASU 2017-04 (issued 2017, effective for most public companies from 2020). Goodwill's pre-2017 procedure was *also* described as "two-step," but it was its own method (comparing a reporting unit's implied goodwill), not the §6.1 recoverability screen for held-and-used assets. IFRS tests at the cash-generating-unit level). If the acquired business disappoints, goodwill is written down, often in large, headline-grabbing impairment charges.
- **Goodwill impairment can never be reversed**, under *any* of the three frameworks. Even IFRS, which reverses other impairments, forbids reversing goodwill. So a goodwill write-down is permanent everywhere, an unambiguous admission that an acquisition was worth less than paid.


Because goodwill is born of a judgment (what the acquirer chose to pay) and tested by a judgment (the unit's fair value), it sits at the far "judgment" end of the Chapter 1 spectrum, the very example we used there. A large goodwill balance is a flag for a reader to watch (Volume III treats goodwill impairment as a red-flag topic).


## 6.6 Exercises


### Concept Check


**Q1.** State the US GAAP two-step impairment test and the IFRS one-step test, and explain in one sentence why US GAAP recognizes impairment less often.


Hint
The US gatekeeper uses undiscounted cash flows.


**Answer:** **US GAAP**: (1) a recoverability screen comparing book value to *undiscounted* future cash flows, impaired only if book value exceeds them; (2) if so, write down to *fair value*. **IFRS (IAS 36)**: one step, compare book value to the *recoverable amount* (the higher of fair value less costs to sell and discounted value in use) and write down to it if book value is higher. US GAAP recognizes impairment **less often** because its screen uses *undiscounted* cash flows, which are larger and therefore harder to fall below, so assets that would be impaired under IFRS's discounted test can pass the US screen.


**Q2.** A patent costs 60,000 USD with a 12-year useful life. (a) What is annual amortization? (b) Book value after 4 years? (c) If it had been an *indefinite-life* trademark instead, how would the annual accounting differ?


Hint
Finite-life intangibles amortize; indefinite-life ones do not.


**Answer:** (a) 60,000 / 12 = **5,000 USD per year**, straight-line. (b) After 4 years, accumulated amortization is 20,000 USD, so book value = 60,000 − 20,000 = **40,000 USD**. (c) An indefinite-life trademark is **not amortized at all**; instead it is **tested for impairment at least annually** and carried at cost unless impaired.


**Q3.** State how US GAAP and IFRS each treat development costs (as distinct from research costs), and name one industry where the difference is large.


Hint
Research is expensed by both; development is the split.


**Answer:** Both expense **research** as incurred. For **development**, **US GAAP expenses it too** (essentially all R&#x26;D is expensed), while **IFRS (IAS 38) requires capitalizing** development costs once six criteria are met, then amortizing them. The difference is large in **pharmaceuticals** (or software/technology), where development spending is enormous, so an IFRS reporter can show far higher current profit and a development asset that a US reporter does not (as of 2026-06).


### Application Problems


**Q1.** A logistics company owns a sorting machine with a book value of 240,000 USD. Demand has dropped (an impairment indicator). It estimates: undiscounted future cash flows 250,000 USD; fair value less costs to sell 190,000 USD; value in use (discounted) 210,000 USD. (a) Is the machine impaired under US GAAP, and if so by how much? (b) Under IFRS? (c) Explain the divergence in one sentence.


Hint
US: compare book value to undiscounted cash flows first. IFRS: compare to the higher of the two recoverable measures.


**Answer:** (a) **US GAAP**: step 1 compares book value (240,000) to undiscounted cash flows (250,000). Since 240,000 ≤ 250,000, the machine is **not impaired**; no loss. (b) **IFRS**: recoverable amount = higher of fair value less costs to sell (190,000) and value in use (210,000) = 210,000 USD. Book value (240,000) exceeds 210,000, so it is **impaired by 30,000 USD**, written down to 210,000 USD. (c) The same soured machine produces no loss under US GAAP (its undiscounted screen is not tripped) but a 30,000 USD loss under IFRS (its discounted recoverable amount has fallen below book value), the textbook illustration of US GAAP recognizing impairment less often.


**Q2.** Suppose the machine in Q1 is reported under **IFRS**, written down to 210,000 USD this year. Next year demand recovers and the recoverable amount rises to 235,000 USD; what the book value *would have been* (had there been no impairment, continuing normal depreciation) is 225,000 USD. (a) Can the impairment be reversed under IFRS, and to what amount? (b) What would happen under US GAAP and under China's CAS? (c) Tie this to the recurring fault line in the book.


Hint
IFRS reversal is capped at what book value would have been without the impairment. US GAAP and CAS forbid reversal for long-lived assets.


**Answer:** (a) Under **IFRS**, the impairment **can be reversed**, but only up to what book value *would have been* without the impairment, which is 225,000 USD (not the full 235,000 USD recoverable amount). So the machine is written back up from 210,000 to **225,000 USD**, with a 15,000 USD recovery in profit. (b) Under **US GAAP** the reversal is **prohibited**; the machine stays at 210,000 USD (less any depreciation). Under **China's CAS** the reversal is also **prohibited** for this long-lived asset, so CAS sides with US GAAP here, not IFRS. (c) This is the book's recurring fault line: IFRS treats a write-down as potentially temporary and lets the asset recover on the books, while US GAAP (and, for long-lived assets, CAS) treats it as permanent, the same split seen with revenue contract costs (Chapter 3) and inventory (Chapter 4). Note the scope twist: CAS *would* permit reversing an inventory write-down (a current asset), just not this long-lived machine.


### Think Deeper


**Q1.** Goodwill is not amortized; it sits on the balance sheet indefinitely and is only written down when an acquisition is judged to have soured. Critics say this lets companies carry inflated goodwill for years and then take one giant "big bath" write-down at a convenient moment. Defenders say amortizing goodwill on an arbitrary schedule is meaningless. Evaluate both sides, and connect the debate to the fact-measurement-judgment spectrum from Chapter 1.


**Discussion:** The critics have a real point about *timing discretion*: because goodwill impairment is triggered by a judgment about a reporting unit's fair value, management has latitude over *when* to recognize the loss, and there is a documented tendency to delay, then dump a huge write-down in a year already bad (a "big bath" that clears the decks and makes future years look better by comparison) or right after a CEO change (blame the predecessor). An indefinitely-carried, judgment-tested asset is the most manipulable position on the Chapter 1 spectrum, pure judgment, disagreement possible by millions. The defenders' point is also sound: amortizing goodwill over, say, 10 or 40 years would be an arbitrary number masquerading as precision, expensing a fixed slice annually whether or not the acquisition is actually deteriorating, which is arguably *less* informative than an impairment test that at least responds to real economic events. The honest reading is that *neither* approach makes goodwill trustworthy on its own; both leave it at the judgment end of the spectrum, which is precisely why a financial-statement reader treats a large goodwill balance as something to watch and to corroborate against cash flows and segment performance, the analytical move Volume III develops. A good follow-up: if you ran the rules, would you bring back goodwill amortization, keep impairment-only, or require more disclosure, and what does your choice reveal about how you weigh comparability, relevance, and resistance to manipulation?


## Chapter Summary


This chapter followed long-lived assets *downward* into trouble, and it is where US GAAP and IFRS diverge most. **Impairment** writes an asset down when it can no longer earn its book value, but the models differ: US GAAP's **two-step test** uses an *undiscounted* recoverability screen (then writes down to fair value), while IFRS's **one-step test** compares book value to the **recoverable amount** (the higher of fair value less costs to sell and discounted value in use). Because the US screen is undiscounted, **US GAAP recognizes impairment less often**, our worked machine showed no US loss and a 10,000 USD IFRS loss on identical facts. The **reversal** divergence returned (the recurring fault line of Chapters 3, 4, 6, and 11): IFRS reverses (except goodwill); US GAAP and, for long-lived assets, CAS prohibit reversal, with the careful scope point that CAS still permits reversing *inventory* write-downs.


We then handled the intangibles: **finite-life** intangibles are amortized, **indefinite-life** ones are only impairment-tested; **R&#x26;D** splits the rulebooks hard (US expenses all; IFRS/CAS capitalize qualifying development), with large income effects for tech and pharma; and **goodwill** is never amortized, only impairment-tested, and its impairment can never be reversed under any framework. Goodwill sits at the pure-judgment end of Chapter 1's spectrum. Chapters 5 and 6 complete the long-lived-asset side of the balance sheet. Chapter 7 now crosses to the current-asset side and a cleaner example of accrual judgment: receivables and the allowance for doubtful accounts.


---

© Socratopia — socratopia.app← PreviousLong-Lived Assets I — Capitalize, Expense, and DepreciationNext →Receivables and the Allowance for Doubtful Accounts•*On identical facts US GAAP shows no loss and IFRS a 10,000 USD loss, simply because the US screen is undiscounted. Reversals, R&D, and goodwill each diverge; goodwill is never reversed, at the pure-judgment end of the spectrum.

Download FreeSocratopia · No reading required · No language barrier