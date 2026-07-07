# Chapter 1: The Bond as a Promise: Features, Cash Flows, and Contract Terms


Imagine a friend asks to borrow money from you. Before you hand anything over, you would want four things settled: how much you are lending, when you get it back, what you earn for the wait, and what happens if she runs into trouble. You have just invented a bond. Every bond on every market on earth, from a slip of government debt to a billion-dollar corporate issue, is an answer to those same four questions, written down and made tradable.


Here is the single idea this whole book turns on, and it is worth meeting it on page one: **a bond is a stream of dated cash flows.** Nothing more. A list of amounts and the dates they arrive. Once you truly believe that, every formula in the Fixed Income half of this book stops being something to memorize and becomes something you can rebuild from scratch, because each one is just a different question about that same list of cash flows. Pricing asks what the list is worth today. Yield asks what return the list earns. Interest-rate risk asks how the list's value reacts when rates move. Same list, three questions.


This chapter introduces the list and the words used to describe it. We will not price anything yet. We are learning to read the contract before we value it.


## 1.1 Four numbers and a promise


Let me make this concrete with a bond we will return to many times across the Fixed Income chapters. Call it the **Aurora 5% bond**. Aurora Manufacturing borrows money from investors by issuing this bond. Its terms:


- **Face value (par): 1,000 USD.** This is the amount Aurora promises to repay at the end.
- **Maturity: 5 years.** The repayment happens 5 years from issue.
- **Coupon rate: 5% per year, paid annually.** Each year Aurora pays interest equal to 5% of face, which is 50 USD.
- **Issuer: Aurora Manufacturing**, a corporation, which means the promise is only as good as Aurora's ability to pay.


So the Aurora bond's entire cash-flow list, from the buyer's point of view, is:


| End of year | Cash flow to bondholder |
|---|---|
| 1 | 50 USD (coupon) |
| 2 | 50 USD (coupon) |
| 3 | 50 USD (coupon) |
| 4 | 50 USD (coupon) |
| 5 | 50 USD (coupon) + 1,000 USD (principal) = 1,050 USD |


That table *is* the bond. Five small payments and one big one, on known dates. When we say "value the bond," we mean "value that table." Hold this picture; the rest of the block decorates it.


Notice already a quiet but important point. The face value (1,000 USD) is what Aurora repays. It is **not** what you pay to buy the bond. The price you pay is a separate number, set by the market, and it can be more or less than 1,000 USD. Confusing the two is the most common beginner's error, and Chapter 3 is built around keeping them apart.


### Definition: Bond


A **bond** is a contractual obligation in which an issuer borrows a fixed principal from investors and promises a defined schedule of cash flows: periodic interest (coupons) and the return of principal at maturity.


In plain language, a bond is a written, tradable IOU with a fixed timetable. The issuer is the borrower; the bondholder is the lender; the indenture (more on that below) is the contract spelling out the timetable and the fine print.


Two features distinguish a bond from a casual loan. First, the timetable is **fixed in advance**, so the cash flows are known (for a plain fixed-coupon bond) rather than discretionary. Second, the bond is usually **tradable**: you can sell your claim on those future cash flows to someone else without the issuer's involvement, which is why bonds have market prices that move every day.


## 1.2 The vocabulary of the cash flows


Each of the four numbers has a name and a job. Read these as descriptions of the table above, not as abstractions.


**Issuer.** The borrower. Who issues matters enormously, because the entire promise rests on their ability and willingness to pay. A national government borrowing in its own currency, a city, and a manufacturer are three very different promises even if the numbers on the table look identical. Chapter 2 maps the issuer landscape; Chapter 10 prices the risk that the issuer fails to pay.


**Par value (also face value or principal).** The amount repaid at maturity, here 1,000 USD. It is the reference amount on which the coupon is computed. By a near-universal convention, bond prices are quoted **per 100 of par**, so a price of "98.50" means 98.50 USD for every 100 USD of face. We will lean on this convention constantly, because it lets one price describe bonds of any face size.


**Maturity.** The date the principal comes back and the bond ends. Maturity is the longest reach of the cash-flow list. A bond can be short (under a year), intermediate (a few years), or long (decades), and as you will feel in Chapter 8, longer maturity generally means a price that swings more when rates move.


**Coupon rate and coupon payment.** The coupon rate (5%) is a percentage of par. The coupon payment is the actual cash (50 USD). Keep these distinct: the *rate* is fixed in the contract, but the *yield* an investor actually earns depends on the price paid, which floats. A bond bought below par earns more than its coupon rate; a bond bought above par earns less. That wedge between coupon rate and earned yield is the seed of Chapter 4.


### Definition: Coupon rate vs. coupon payment


The **coupon rate** is the annual interest stated in the bond's contract, expressed as a percentage of par. The **coupon payment** is the cash amount that rate produces, equal to the coupon rate times par (divided across the year if paid more than once).


In plain language: the rate is a promise written as a percent; the payment is the money. For the Aurora bond, the rate is 5% and the annual payment is $0.05 \times 1{,}000 = 50$
**Payment frequency.** How often coupons arrive. The Aurora bond pays once a year (annual), which keeps our first arithmetic clean. Most bonds in major markets actually pay **semiannually**, meaning twice a year. A 5% semiannual bond on 1,000 USD face pays 25 USD every six months, not 50 USD once. Frequency changes the cash-flow table and therefore the price, so it must always be stated. We will price both annual and semiannual bonds in Chapter 3.


## 1.3 The contract behind the cash flows


The cash-flow table tells you what is promised. The **indenture** tells you how strong the promise is and what happens when things go wrong. This is the legal contract between issuer and bondholders, and it is where a careful analyst earns their keep.


A few terms from the indenture you should be able to read:


**Covenants.** Promises the issuer makes beyond simply paying. *Negative covenants* restrict the issuer (for example, a limit on how much additional debt it may take on); *affirmative covenants* require actions (maintaining insurance, supplying financial statements). Covenants protect bondholders by keeping the issuer from quietly making the promise riskier after you have bought.


**Seniority.** The rank of your claim if the issuer fails and its assets are divided. *Senior* debt is paid before *subordinated* (junior) debt. Two bonds from the same issuer can carry different risk purely because one stands ahead of the other in line. Seniority is one reason two bonds with identical cash-flow tables can still trade at different prices.


**Currency.** The money the bond pays in. A bond paying in one currency exposes a foreign holder to exchange-rate risk on every cash flow, which is a real risk even if default never occurs.


### Definition: Indenture


The **indenture** is the legal agreement between a bond's issuer and its holders that specifies all of the bond's terms: principal, coupon, maturity, payment dates, seniority, covenants, and the remedies available to holders if the issuer defaults.


In plain language, the indenture is the rulebook. The cash-flow table is the headline; the indenture is the fine print that tells you how reliable the headline is. When this book later asks "what could go wrong with this promise," the answer almost always lives in the indenture.


### Common Misconception


Many beginners assume that "the coupon rate is the return I will earn." It is not. The coupon rate is a fixed percentage of *par*, but you almost never pay exactly par. If you buy the Aurora bond for 950 USD instead of 1,000 USD, you still collect 50 USD coupons and 1,000 USD at the end, so you earn *more* than 5% on your 950 USD outlay. Buy it for 1,050 USD and you earn *less* than 5%. The return you actually lock in is the **yield to maturity** (Chapter 4), and it equals the coupon rate only in the special case where price equals par. Whenever you catch yourself reading the coupon rate as a return, stop and ask: return on *what* amount?


## 1.4 When the cash flows are not so simple


The Aurora bond is a *plain vanilla* bond: fixed coupon, fixed maturity, fixed principal, no surprises. Most of this book lives here, because plain vanilla is where the core ideas are cleanest. But you should recognize three common ways a bond's cash-flow table can be reshaped, because the exam and the real world both feature them.


**Floating-rate notes.** Instead of a fixed coupon, the rate resets periodically against a reference rate, so the coupon payments are not known in advance. The cash-flow table has fixed dates but variable amounts. Floaters behave very differently from fixed bonds when rates move, a point Chapter 8 will let you see clearly.


**Zero-coupon bonds.** No coupons at all. The investor's only cash flow is the principal at maturity. The table collapses to a single future amount. You buy a zero below par and your entire return is the climb from price to par. Zeros look austere, but they are secretly the most important building block in the book: in Chapter 6 you will discover that *every* bond can be viewed as a bundle of zeros, one per cash flow.


**Embedded options.** Some bonds give one party the right to change the cash flows. A *callable* bond lets the issuer repay early (good for the issuer when rates fall); a *putable* bond lets the holder demand early repayment (good for the holder when rates rise); a *convertible* bond lets the holder swap it for the issuer's stock. These rights bend the cash-flow table in ways that depend on future events, which is exactly why the simple yield measures of Chapter 4 fall short for them and why Chapter 9 needs a special tool (effective duration) to measure their risk.


### Definition: Embedded option


An **embedded option** is a right, written into a bond's indenture, that lets the issuer or the holder alter the bond's cash flows (typically by accelerating or converting the principal) when it is advantageous to do so.


In plain language, an embedded option is a built-in escape hatch or upgrade. It belongs to one side, and that side will use it only when it helps them, which by definition means it works against the other side. Keep a flag in your mind: *whenever cash flows can change depending on the future, the plain tools will need adjusting.* We raise that flag here and cash it in fully in Chapter 9.


## 1.5 Why this framing pays off


Step back and notice what we have done. We have refused to treat a bond as a mysterious financial instrument and insisted it is a list of dated cash flows plus a contract describing how firm that list is. This is **Thread A** of the book, the present-value spine, and it will carry you a long way:


- In Chapter 3, "what is the bond worth?" becomes "what is that list of cash flows worth today?" The answer is present value, and there is nothing else to it.
- In Chapter 4, "what return does it offer?" becomes "what single rate makes the list's present value equal its price?" That is yield to maturity.
- In Chapter 8, "how risky is it?" becomes "how much does the list's present value move when the discount rate moves?" That is duration.


Three of the densest chapters in the book are, at heart, the same table seen from three angles. The vocabulary in this chapter, par and coupon and maturity and indenture, is just the labeling on that table. Learn to read the table fluently now, while the stakes are low, and the computation later will feel like bookkeeping rather than magic.


One honest note to carry forward, the first whisper of **Thread C** (the model is a map, not the territory): everything we just said assumes the issuer keeps its promise. A bond is a *promise* of cash flows, not a guarantee of them. For a sturdy government that prints its own currency, the gap between promise and reality is tiny. For Aurora Manufacturing, it is real, and Chapter 10 will price exactly that gap. We start with the promise because you must understand the promise before you can value the risk that it breaks.


## 1.6 Exercises


This is a vocabulary-and-concepts chapter, so the exercises are concept checks and short reasoning rather than computation. The computation begins in Chapter 3. Work each one before reading the answer.


### Concept Check


**Q1.** A bond has 1,000 USD face value and a 4% annual coupon. List its cash flows if it matures in 3 years and pays annually. Which single cash flow is the largest, and why?


Hint
The coupon payment is the coupon rate times face. At maturity, the holder receives the final coupon *and* the principal.


**Answer:** The annual coupon is $0.04 \times 1{,}000 = 40$
**Q2.** Explain, in one or two sentences, why a bond's face value and its market price are different numbers.


Hint
Face value is fixed by the contract. What determines price?


**Answer:** Face value is the fixed amount the issuer contracts to repay at maturity; it never changes. The market price is what an investor will pay *today* for the right to that future repayment plus the coupons, and it floats with market interest rates and the issuer's perceived risk. They coincide only by coincidence, in the special case where the market's required yield happens to equal the coupon rate (the "at par" case of Chapter 3).


**Q3.** Classify each as a fixed-rate, floating-rate, or zero-coupon bond: (a) pays 30 USD every six months on 1,000 USD face for 10 years, then returns 1,000 USD; (b) pays nothing until maturity, when it returns 1,000 USD; (c) pays a coupon that resets every quarter to a reference rate plus a margin.


**Answer:** (a) Fixed-rate: a constant 30 USD semiannual coupon (a 6% annual coupon paid semiannually) with principal at maturity. (b) Zero-coupon: a single cash flow at maturity, no coupons. (c) Floating-rate: the coupon is not known in advance because it resets against a reference rate. Recognizing the cash-flow *shape* from a verbal description is the skill this chapter is really teaching.


### Application Problems


**Q1.** Two bonds are issued by the same company on the same day with identical 1,000 USD face, 5% coupon, and 7-year maturity. Bond A is *senior*; Bond B is *subordinated*. Their cash-flow tables are identical. Give a clear reason why a rational investor would pay a different price for them, and say which one should cost more.


Hint
The tables are identical only if the company pays in full. What if it does not?


**Answer:** The tables are identical only in the world where the issuer pays everything it promised. If the company gets into financial trouble, seniority decides who gets paid first from limited assets. Bond A (senior) stands ahead of Bond B (subordinated) in line, so Bond A is more likely to be repaid in full and its promise is firmer. A rational investor pays *more* for the firmer promise, so **Bond A should command the higher price** (equivalently, a lower yield). This is the first hint that price reflects not just the cash-flow table but the *reliability* of that table, the theme Chapter 10 develops into credit spreads.


**Q2.** The Aurora 5% bond pays annually. Suppose instead it paid the same 5% coupon rate *semiannually*. Write out the new cash-flow table for the first two years and the maturity year (year 5), and state how the total cash paid over the bond's life compares with the annual version.


Hint
A 5% coupon paid semiannually means half the annual coupon every six months. Count the periods.


**Answer:** A 5% annual rate paid semiannually means $0.05 \times 1{,}000 / 2 = 25$
| Time | Cash flow |
|---|---|
| 0.5 yr | 25 USD |
| 1.0 yr | 25 USD |
| 1.5 yr | 25 USD |
| 2.0 yr | 25 USD |
| … | … |
| 5.0 yr | 25 USD + 1,000 USD = 1,025 USD |


Total coupons paid: $10 \times 25 = 250$
### Think Deeper


**Q1.** A zero-coupon bond pays a single 1,000 USD at maturity and nothing before. Some investors love zeros for goals with a fixed future date (a child's tuition in 18 years, say). Others avoid them. From only what you know so far, suggest one attractive feature and one drawback of a zero-coupon bond, and connect each to the cash-flow table.


**Discussion:** The cash-flow table for a zero is a single dot far out on the timeline. One attractive feature: **certainty of the end amount with no reinvestment puzzle.** A coupon bond hands you 50 USD each year, and what you ultimately earn depends on the rate you can reinvest those coupons at, an unknown future rate (a subtlety we will name in Chapter 4 as the reinvestment assumption). A zero has no interim coupons to reinvest, so the return you lock in at purchase is exactly the return you get if you hold to maturity. That makes zeros ideal for matching a known future liability. One drawback: **no cash until the end**, so a holder who needs income, or who may be forced to sell early, is exposed; and as Chapter 8 will reveal, that single distant cash flow makes a zero's price unusually sensitive to interest-rate moves, the most volatile bond of its maturity. A good follow-up to explore later: if every bond is secretly a bundle of zeros (Chapter 6), what does that say about how we should price an ordinary coupon bond?


## Chapter Summary


A bond is a stream of dated cash flows, defined by four numbers (issuer, par, maturity, coupon) and governed by a contract (the indenture) that says how firm those cash flows are. The coupon rate is a fixed percentage of par and is not the same thing as the return you earn, which depends on the price you pay. Most bonds we study are plain vanilla, but cash flows can be reshaped by floating rates, by stripping out coupons (zeros), or by embedded options that let one party change the flows when it suits them.


This chapter planted **Thread A**, the present-value spine: see a bond as its cash-flow table, and the hard chapters ahead become variations on one question. We will return to the **Aurora 5% bond** repeatedly, pricing it in Chapter 3, finding its yield in Chapter 4, viewing it as a bundle of zeros in Chapter 6, and measuring its risk in Chapter 8. We also heard the first whisper of **Thread C**: a bond is a promise, and the gap between promise and payment is the credit risk we will price in Chapter 10. Next, in Chapter 2, we leave the single bond and look at the markets where bonds are issued and traded, and at the small but essential arithmetic of how their prices are quoted.


> **Pair with official materials (Red Line 2):** The precise contract terminology, the current taxonomy of bond features, and the exact day-count and quotation conventions vary by market and are stated authoritatively in the official current CFA Institute Fixed Income readings. Use this chapter to understand *what the features do*; confirm the exact current definitions and any market-specific convention there. As of 2026-06, Fixed Income is roughly 11–14% of the Level I exam; verify against CFA Institute's current materials.


---

© Socratopia — socratopia.app← PreviousPrefaceNext →Where Bonds Live: Markets, Issuers, and How Bonds Trade•*The ending drops a hook: if every bond is secretly a bundle of zeros (Chapter 6), what does that say about pricing an ordinary coupon bond? We'll chase the Aurora 5% bond all the way to Chapters 8 and 10. Want to sketch its cash-flow table together right now?

Download FreeSocratopia · No reading required · No language barrier