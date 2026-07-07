# Chapter 7: Should We Build It? Capital Budgeting and the Meaning of NPV


A company has 1,000K USD and a decision. It can build a new production line that it believes will throw off cash for the next several years. Should it?


This is the most fundamental decision in corporate finance, more fundamental, in a sense, than how to finance the firm, because *this* is where value is actually created or destroyed. We have spent five chapters on what a company is, whom it answers to, and how it raises money. Now the money is raised and sitting in the account, and the question is what to *do* with it. Choose good projects and the firm grows more valuable; choose bad ones and you burn the owners' wealth, no matter how cleverly you financed it. The discipline of making this choice well is **capital budgeting**, and its central tool is one of the most important ideas you will learn in this entire book: **net present value**, NPV.


Here is the trap the chapter is built to disarm. Most candidates can compute an NPV: plug the cash flows into a formula, discount, add them up. Far fewer can say *what NPV means*, *why it is the right rule*, or *why the assumptions, not the arithmetic, decide the answer*. We will compute NPV carefully, every step shown. But the computation is the easy part. The reasoning (what the number *is*, and where the judgment lives) is the part that makes you an analyst rather than a calculator. By the end, you should be able to look at an NPV and know exactly which of its inputs you would fight about.


## 7.1 First principles: which cash flows count?


Before any discounting, a more basic question: *which* cash flows belong in the analysis? Getting this wrong dooms the calculation no matter how precise the arithmetic, and it is where most real errors live.


The governing principle is that capital budgeting deals in **incremental, after-tax cash flows**: the cash flows that happen *because* of the project and would *not* happen without it. Four rules follow, and each corresponds to a classic mistake.


**Include only incremental cash flows.** Count what changes *because* you take the project. A cost the firm would bear anyway is not incremental and does not belong.


**Ignore sunk costs.** Money already spent and unrecoverable is gone regardless of your decision, so it is irrelevant to it. If the firm already spent 100K USD on a market study, that 100K USD is sunk; it should play *no* role in deciding whether to proceed. The only question is whether the *future* cash flows justify the *future* investment.


**Include opportunity costs.** If the project uses a resource the firm already owns (say, a vacant building it could otherwise rent out for 50K USD a year), the foregone rent is a real cost of the project, even though no cash changes hands. The resource is not "free" just because the firm owns it; using it for the project means giving up its next-best use.


**Include externalities.** A new project may affect the firm's *other* businesses. If a new product *cannibalizes* sales of an existing product, the lost sales are a cost of the new project. If it boosts sales of a complementary product, that gain counts too. The boundary of the analysis is the *whole firm*, not the project in isolation.


### Common Misconception


*"We've already spent 200K USD developing this project, so we can't abandon it now; we'd waste everything we've put in."*


This is the **sunk-cost fallacy**, and it is one of the most expensive errors in business (and in life). The 200K USD is *already spent* and cannot be recovered whether you continue or stop; it is *sunk*, and therefore irrelevant to the decision in front of you. The only rational question is forward-looking: *do the project's remaining future cash flows justify its remaining future costs?* If continuing has a negative NPV from here, the firm should stop, regardless of how much it has already poured in. "We've come too far to quit" feels like prudence and is actually a recipe for throwing good money after bad.


The discipline is brutal but correct: at every decision point, the past spending is gone, and you decide based only on incremental *future* cash flows. A firm that lets sunk costs drive its decisions will keep funding doomed projects to "justify" earlier spending, and destroy more value with each step. Capital budgeting, done right, has no memory: it only looks forward.


## 7.2 The time value of money, and what NPV is


Now the second pillar. A dollar today is worth more than a dollar next year, because a dollar today can be invested to become more than a dollar next year (and because the future is uncertain). So you cannot simply add up a project's cash flows across years; a dollar in year 3 is not the same thing as a dollar today. You must first *discount* each future cash flow back to its value today, using the firm's required rate of return.


That required rate is the **WACC** we built in Chapter 5, the return the firm must earn to satisfy all its capital providers. It is the **hurdle rate**: the minimum return a project must clear to be worth doing, because anything less fails to compensate the investors whose capital it uses. (Strictly, the right discount rate reflects the *project's* risk, which may differ from the firm's overall WACC; for a project of typical risk, the firm's WACC is the standard choice. We will use a given rate and flag this nuance.)


### Definition: Net present value (NPV)


The **net present value** of a project is the present value of all its incremental cash flows, discounted at the required rate of return $r$
$\text{NPV} = \sum_{t=0}^{N} \frac{CF_t}{(1+r)^t} = CF_0 + \frac{CF_1}{(1+r)} + \frac{CF_2}{(1+r)^2} + \cdots + \frac{CF_N}{(1+r)^N}$← PreviousWhen the Pie Does Change: Capital Structure II: Taxes, Distress, and AgencyNext →When IRR Lies: IRR, Payback, and the Project-Selection Traps•*Same project: one analyst gets +147K and accepts, another gets −78K and rejects, with no arithmetic error between them — the disagreement lives entirely in the assumptions. Next chapter we meet IRR, which looks like NPV but misleads in precise ways. Shall we expose it together?

Download FreeSocratopia · No reading required · No language barrier