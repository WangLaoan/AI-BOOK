# Chapter 8: How Is Money Actually Created?


Ask a random person on the street where money comes from, and you will hear some version of: "The government prints it." This is not wrong exactly — the Treasury does print physical currency, and the Federal Reserve creates reserves that banks hold in accounts at the Fed. But physical currency is a tiny fraction of the money supply, and Fed-created reserves are a smaller fraction than most people realize. In the United States, more than 90% of the money used in daily transactions — the balances in checking accounts and money-market funds — was *created by commercial banks* when they made loans.


That sentence sounds unbelievable to most people the first time they hear it. Banks create money? Out of thin air? Don't they just lend out deposits that savers bring in? The textbook story — banks as intermediaries between savers and borrowers — is not wrong, but it gets the mechanics backwards. When a bank makes a loan, it doesn't take money from a saver and hand it to a borrower. It creates a new deposit in the borrower's account, simultaneously creating both a new asset (the loan) and a new liability (the deposit) on its balance sheet. The money did not exist before the loan was made.


This mechanic is central to understanding monetary policy, financial crises, and why financial systems are inherently fragile. This chapter walks through it carefully.


## 8.1 Two Kinds of Money


First, distinguish two types of money in a modern economy:


**Base money (sometimes called M0 or "high-powered money")**: Physical cash in circulation plus reserves that commercial banks hold in accounts at the central bank. This is the money the central bank directly creates. In the US, base money in 2023 was roughly 5 trillion USD.


**Broad money (M2)**: Base money plus the deposits households and firms hold in commercial banks (checking accounts, savings accounts, small time deposits) plus certain money-market fund balances. In the US in 2023, M2 was roughly 21 trillion USD — four times base money.


The gap — roughly 16 trillion USD — represents money created by the commercial banking system through lending. When you hold a 10,000 USD checking account balance, you are holding "money" that exists only as a ledger entry at your bank. The bank owes you that 10,000 USD (it is a liability on the bank's balance sheet); you hold it as an asset. From the perspective of your spending power, it is indistinguishable from 10,000 USD in cash.


### Definition: Money Supply


The **money supply** is the total amount of money circulating in an economy. Different definitions (M0, M1, M2, M3) include progressively broader categories of financial assets based on their liquidity.


In plain language: "money" in modern economies is mostly electronic balances in bank accounts, not physical cash. The total money supply is vastly larger than the cash or reserves that exist in the system.


## 8.2 How a Loan Creates Money


Walk through the mechanics of a bank loan concretely.


Imagine you want to borrow 100,000 USD to buy a house. You go to your bank and qualify for a mortgage. On the day the loan is issued, the bank does two things simultaneously in its ledger:


**Asset side**: The bank records a new loan to you for 100,000 USD. This is an asset — the bank expects you to pay it back with interest.


**Liability side**: The bank credits 100,000 USD to your checking account. This is a liability — the bank owes you that money, because deposits are legally the bank's debt to you.


Notice what just happened. Before the loan, your checking account had some existing balance (say 5,000 USD). After the loan, it has 105,000 USD. The extra 100,000 USD did not come from any other account. No saver's balance went down. The bank did not take money out of a vault. It simply created a new ledger entry on each side of its balance sheet, and 100,000 USD of new money appeared in the money supply.


You then use that 100,000 USD to buy the house. The money moves to the seller's account (possibly at a different bank). The seller's bank now has a 100,000 USD asset (a claim on your bank, which owes them the money) and a 100,000 USD liability (the new balance in the seller's account). The total money supply is still 100,000 USD higher than before you took out the loan.


This is how most money is created. Every time a bank makes a loan, new money comes into existence. Every time a loan is repaid, money disappears. The money supply expands when bank lending expands and contracts when it shrinks.


### Definition: Fractional Reserve Banking


**Fractional reserve banking** is a system in which commercial banks hold only a fraction of customer deposits as reserves at the central bank, lending out (or otherwise deploying) the remainder. This system allows the total money supply to exceed base money.


In plain language: banks don't keep all your deposits sitting in their vaults. They use most of your deposits (or, more accurately, they make loans that create new deposits) while keeping only a small reserve to meet daily withdrawals.


## 8.3 The Textbook Money Multiplier and Why It's Misleading


The standard textbook explanation of this process describes a **money multiplier**: the central bank creates base money; commercial banks keep a fraction as reserves and lend out the rest; the loans become deposits in other banks, which keep fractions and lend the rest; and the process multiplies base money into a larger money supply.


If the required reserve ratio is 10%, the textbook formula says base money of 100 USD ultimately supports broad money of 1,000 USD (1/0.10 = 10× multiplier). This story makes intuitive sense and shows up in every introductory macro textbook.


It is also misleading, for several reasons.


**First, the causal direction is usually reversed.** The textbook suggests that the central bank creates reserves, and then banks lend up to the limit those reserves allow. In practice, in modern economies, banks first decide to lend (based on profitable lending opportunities and capital adequacy constraints), create deposits through those loans, and only then seek the reserves they need to settle payments. The central bank supplies reserves elastically to meet demand at the target policy rate. Banks are not "limited" by reserves; they are limited by capital requirements, by profitable lending opportunities, and by risk management.


**Second, reserve requirements are not the binding constraint in most rich economies.** The US eliminated reserve requirements entirely in 2020. The UK and Canada have effectively no reserve requirements. In these systems, the multiplier formula is undefined because the denominator is zero — yet banks still create money through lending, just regulated by other constraints.


**Third, the multiplier concept understates the endogeneity of money creation.** Money supply in a modern economy is largely endogenous — it expands when credit demand is high and profitable lending is available, and contracts when credit demand is low. The central bank influences this but does not directly control it.


### Common Misconception


"The Fed 'prints money' by expanding the money supply." This is an imprecise shorthand that confuses the mechanics. The Fed does create base money (currency and reserves). But most of what people mean by "the money supply" is created by commercial banks through lending — and this expansion is not something the Fed does directly. The Fed influences it through interest rates (which affect the demand for loans) and through regulation (capital requirements, etc.), but the money creation itself happens in commercial banks. When QE is described as "printing money," what actually happens is that the Fed buys assets and credits commercial bank reserves — which is base money creation, but not broad money creation unless banks then lend against those reserves, which they largely did not after 2008.


## 8.4 Why Banks Are Different from Other Firms


This mechanic — banks as money-creators rather than intermediaries — has profound consequences for how banks differ from other firms.


**Banks perform maturity transformation.** A bank's deposits are short-term and withdrawable on demand. A bank's loans are long-term (mortgages for 30 years, business loans for 5 years). The bank borrows short and lends long, profiting from the difference in interest rates across the term structure. This transformation is economically useful — it lets savers hold liquid assets while borrowers get long-term finance — but it makes banks inherently fragile. If depositors all want their money back at once, the bank cannot sell its long-term loans quickly enough to meet demand.


**Banks operate on thin capital.** A typical commercial bank has equity (owner capital) equal to maybe 10% of its assets, and sometimes much less. For every 1 USD of equity, the bank holds roughly 10 USD of loans. If loan losses exceed the equity cushion, the bank is insolvent. This leverage is economically useful — it amplifies returns to equity — but it leaves very little margin for error.


**Banks are interconnected.** When you pay a mortgage from Bank A to Bank B, reserves move from Bank A's account at the Fed to Bank B's account. Banks settle thousands of such payments daily through the interbank payment system. If one bank fails, the others are exposed through these relationships. In 2008, this interconnectedness created a system-wide crisis when a few failures threatened to cascade.


**Banks create the payment system.** When you write a check, use a debit card, or transfer money electronically, you are using the commercial banking system as a payment infrastructure. If the banking system fails, economic activity stops — not just lending, but basic transactions. This is why governments cannot tolerate widespread bank failure in the way they might tolerate, say, the failure of a retail chain.


## 8.5 Bank Runs and Deposit Insurance


The combination of maturity transformation and thin capital creates the possibility of bank runs.


Suppose you deposit 50,000 USD at a bank. Along with many other depositors, this funds the bank's loan portfolio. Now a rumor spreads that the bank is in trouble. You worry you might lose your deposits. What do you do?


If you are the first to the bank, you can withdraw your 50,000 USD in cash and put it under your mattress. The bank has enough cash on hand for the first few depositors to withdraw. But if many people try the same thing, the bank runs out of cash. It would need to sell loans to raise more cash, but loans are not liquid — it cannot sell a 30-year mortgage for face value on short notice. The bank fails. Later depositors lose their money.


Here is the crucial insight: *the rational action for an individual depositor is to withdraw if they think others will withdraw.* This is a self-fulfilling prophecy. Even if the bank is fundamentally sound, a panic can make it fail. Bank runs are not about actual insolvency; they are about coordinated expectations of insolvency.


### Deposit Insurance


The solution to bank runs, developed in the US after the Great Depression, is **deposit insurance**. The Federal Deposit Insurance Corporation (FDIC) guarantees deposits up to 250,000 USD per depositor per bank. If the bank fails, the FDIC pays depositors up to that limit.


The effect: depositors no longer have reason to run the bank, because they cannot lose their money (up to the insured limit). The self-fulfilling run dynamic is broken. Bank runs by retail depositors became extremely rare in the US after 1934.


Deposit insurance is a powerful tool — and also creates its own problems. If deposits are insured, depositors don't care about the bank's risk-taking. Banks can take more risk than they should, knowing their depositors won't flee. This is **moral hazard**, and it is why deposit insurance must be combined with regulation that constrains bank risk-taking directly.


### Definition: Moral Hazard


**Moral hazard** in banking is the tendency for insured or supported parties to take more risk than they would otherwise, because someone else bears part of the downside. Deposit insurance creates moral hazard because depositors don't police the bank's risk-taking.


In plain language: when the consequences of risky behavior fall on someone else, people take more risks. Deposit insurance protects depositors but can make banks riskier unless regulation fills the gap.


## 8.6 The Central Bank as Lender of Last Resort


Even with deposit insurance for retail depositors, banks have other funders who can run — wholesale creditors, corporate depositors with balances above the insured limit, counterparties in repurchase agreements. And banks can face liquidity problems even when they are fundamentally solvent, if they cannot sell long-term assets quickly enough to meet short-term demands.


The central bank's role as **lender of last resort** addresses this problem. When a solvent but illiquid bank is in trouble, the central bank lends against the bank's assets at a penalty rate. The bank can meet its obligations, and as long as its underlying loans are sound, it survives the liquidity problem.


This role dates to Walter Bagehot's 1873 principle: in a crisis, lend freely, at high rates, against good collateral. The "freely" prevents contagion. The "high rates" discourages abuse. The "good collateral" ensures the central bank doesn't take losses on unsound banks.


The Fed plays this role in US crises. In 2008, it provided hundreds of billions of dollars in emergency lending to banks and other financial institutions. In 2020 (COVID), it opened new facilities within weeks to ensure liquidity for every corner of the financial system. In 2023, it rapidly provided liquidity support when Silicon Valley Bank failed, preventing a broader bank run.


### Thread A (COVID) — The Fed in March 2020


One of the most important lessons of 2020 was how much the Fed had learned from 2008. In 2008, the Fed's response was aggressive but proceeded step by step — it took months to fully mobilize emergency facilities. In March 2020, the Fed announced essentially everything in one weekend: zero interest rates, QE at unprecedented scale, dollar swap lines with other central banks, emergency lending facilities for nearly every type of financial institution.


The speed mattered. By moving fast, the Fed prevented the liquidity crisis that had amplified 2008 from recurring. Markets that had seized up in the first week of March stabilized within days of the full policy response. The Fed's response was so fast and so large that some critics argued it went too far — but the alternative, a 2008-style slower response, would plausibly have produced far worse outcomes.


The larger lesson: crisis response is about speed and scale, and central banks have learned that early overwhelming response is better than cautious escalation. We return to this theme in Chapter 13.


## 8.7 Shadow Banking


Not all financial intermediation happens in commercial banks. A parallel system — often called **shadow banking** — performs bank-like functions outside the regulatory perimeter.


Shadow banking includes:


*Money market mutual funds*: Offer deposit-like products (redeemable at 1 USD per share) but are technically investments in short-term securities. In 2008, one money market fund "broke the buck" (net asset value fell below 1 USD), triggering a run on the broader money market fund industry.


*Repo markets*: Repurchase agreements are short-term loans collateralized by securities. Banks and other financial institutions finance their holdings by repoing securities overnight. When repo markets froze in 2008 and 2020, it disrupted financial functioning across the system.


*Asset-backed commercial paper*: Short-term debt issued by special-purpose vehicles that hold longer-term assets. A classic form of maturity transformation outside the banking system.


*Broker-dealers and investment banks*: Large financial firms that engage in proprietary trading, market-making, and financing activities. Before 2008, these operated with very high leverage and very short-term funding. Most of the 2008 crisis propagated through this segment of the system.


*Hedge funds and private credit funds*: Lesser regulated institutions that make loans and provide financing outside the commercial banking system.


Why does shadow banking exist? Two reasons. First, non-bank institutions can often provide financial services at lower cost because they face lighter regulation (no capital requirements, no deposit insurance premiums, no routine examination). Second, financial innovation — securitization, derivatives, structured finance — created new ways to perform bank-like functions without being a bank.


The problem: shadow banks perform maturity transformation and are leveraged, so they are vulnerable to runs in the same way as commercial banks. But they lack deposit insurance and lender-of-last-resort access. When shadow bank runs happen, they propagate rapidly through the interconnected financial system. The 2008 crisis was essentially a run on the shadow banking system, and its resolution required the Fed to extend lender-of-last-resort support to non-bank institutions that had no prior access.


Post-2008 regulation (Dodd-Frank in the US, Basel III internationally) attempted to bring some shadow banking activities under the regulatory perimeter. The effort has been partial. Shadow banking continues to be large, and new forms emerge as regulation shifts. Chapter 13 develops this at length.


## 8.8 Thread C (Political Economy) — Why Bank Regulation Is Hard


Bank regulation is politically contested in ways that may seem surprising given banking's history of repeated crises. Thread C's framework illuminates why.


*Concentrated beneficiaries of loose regulation*. Large banks and their shareholders benefit directly from regulatory loosening — higher profits, more flexible operations, less compliance burden. These are a small number of well-organized, politically active participants.


*Diffuse costs of loose regulation*. The costs of loose regulation fall on society broadly: crises that hurt the economy, bailouts funded by taxpayers, lost output and employment. These costs are large in aggregate but spread across millions of people, none of whom feel the direct incentive to lobby against each marginal regulatory loosening.


*Complex, technical regulatory decisions*. Bank regulation involves highly technical questions (capital ratios, liquidity coverage ratios, stress test methodologies) that are hard for non-specialists to evaluate. Regulatory capture — industry influence over regulators — is facilitated by the technical complexity. Critics can be dismissed as not understanding the issues.


*Revolving door between industry and regulators*. Key regulatory positions are often filled by people who have worked in the industry and may return to it after government service. This creates soft alignment of interests that doesn't require explicit corruption.


The result: despite the obvious social costs of financial crises, bank regulation tends to drift toward looseness during good times, requires crisis episodes to prompt tightening, and gradually loosens again as memory fades. The pattern is visible in US financial regulation across the post-war period: tight after the Great Depression, gradual loosening through the 1970s-90s, the 2008 crisis prompting tightening (Dodd-Frank), and gradual loosening again in the 2010s culminating in the 2023 SVB failure that exposed weaknesses in Dodd-Frank's implementation.


Chapter 13 will engage this cycle in detail.


## 8.9 Exercises


### Concept Check


**Q1.** Distinguish base money (M0) from broad money (M2). Why is M2 so much larger than M0?


**Answer:** Base money (M0) is the money directly created by the central bank: physical currency in circulation plus reserves that commercial banks hold in accounts at the central bank. Broad money (M2) includes base money plus deposits that households and firms hold in commercial banks (checking accounts, savings accounts, small time deposits) plus certain money-market fund balances.


M2 is much larger than M0 because most "money" in modern economies was created by commercial banks through lending, not by the central bank. When a bank makes a loan, it simultaneously creates a new asset (the loan) and a new liability (a deposit in the borrower's account). The new deposit is new money, but it was not created by the central bank — the central bank only created the small amount of base money that supports the system. In the US in 2023, M0 was roughly 5 trillion USD; M2 was roughly 21 trillion USD. The gap of 16 trillion USD represents money created by commercial banks, not by the Fed.


**Q2.** Why is the textbook "money multiplier" story misleading in modern economies?


**Answer:** The textbook story says the central bank creates reserves, banks keep a fraction and lend the rest, and the process multiplies base money into the full money supply by a factor determined by the reserve ratio. This story has three problems in modern economies.


First, the causal direction is backwards. Banks don't wait for reserves and then lend up to the limit. They lend based on profitable opportunities and capital adequacy, creating deposits as they lend, and then seek the reserves needed to settle payments — and the central bank supplies reserves elastically at the policy rate.


Second, reserve requirements are not typically binding. The US eliminated reserve requirements in 2020; the UK and Canada have effectively no reserve requirements. In these systems, the textbook multiplier formula is undefined, yet banks still create money.


Third, the multiplier concept suggests a mechanical process, when actual money creation is much more endogenous — it responds to credit demand, to banks' willingness to lend, to capital adequacy, to regulation. Saying "the Fed controls the money supply by controlling reserves" is a rough approximation that masks important mechanics.


**Q3.** Why are bank runs self-fulfilling, and how does deposit insurance break this dynamic?


**Answer:** A bank run is self-fulfilling because the rational action for an individual depositor depends on what they expect other depositors to do. If you expect others to withdraw their deposits, the bank will fail to have enough liquidity, and it is rational for you to withdraw first. If you expect others to stay, the bank is stable and you have no reason to withdraw. Both outcomes — run or no run — can be equilibria, and expectations can flip between them suddenly.


Deposit insurance breaks this dynamic by guaranteeing deposits regardless of what happens to the bank. The government promises that if the bank fails, the depositors will be paid up to the insured limit (250,000 USD per depositor in the US). With this guarantee, depositors have no reason to run — they cannot lose their money by staying put. The self-fulfilling run dynamic disappears because individual action no longer depends on others' actions.


The trade-off is moral hazard: insured depositors don't police bank risk-taking, so banks can take excessive risk. This requires regulation (capital requirements, liquidity requirements, supervision) to fill the gap that market discipline would otherwise provide.


**Q4.** What is shadow banking, and why is it a source of systemic risk?


**Answer:** Shadow banking refers to financial institutions and activities outside the commercial banking system that perform bank-like functions: maturity transformation (funding long-term assets with short-term liabilities), credit intermediation (channeling funds from savers to borrowers), and leverage (operating with more debt than equity). Examples include money market funds, repo markets, asset-backed commercial paper issuers, broker-dealers, and certain hedge funds and private credit funds.


Shadow banking is a source of systemic risk because:


- It performs the same fragile transformation as commercial banks (borrowing short, lending long) but without the safety net of deposit insurance or routine access to the central bank's lender-of-last-resort function.
- It is highly interconnected with the commercial banking system, so problems in shadow banking propagate to commercial banks through funding relationships.
- It is less regulated than commercial banks, so risk accumulates in places where standard safeguards are absent.
- Runs in shadow banking happen faster and harder than runs in commercial banking (no deposit insurance, wholesale creditors who move quickly), making resolution more difficult.


The 2008 crisis was largely a run on the shadow banking system. Its resolution required the Fed to extend emergency liquidity support to institutions outside its normal regulatory perimeter. Chapter 13 develops this in depth.


### Application Problems


**Q5.** A small bank has 100 million USD in customer deposits, 90 million USD in loans outstanding, and 10 million USD in reserves at the Fed. A customer withdraws 5 million USD in cash. Walk through what happens to the bank's balance sheet, and consider what the bank must do to rebalance.


Hint
Remember that reserves are assets; deposits are liabilities. What happens to both when cash leaves the bank?


**Answer:**


*Before the withdrawal:*


- Assets: 10 million USD in reserves at the Fed, 90 million USD in loans outstanding. Total: 100 million USD.
- Liabilities: 100 million USD in customer deposits.
- Equity: 0 (for simplicity; normally there is some equity).


*After the withdrawal:*
The customer's 5 million USD leaves the bank as cash. The customer's deposit is reduced by 5 million USD (liability down by 5 million USD). The bank's reserves at the Fed are reduced by 5 million USD (it either hands over physical cash from its vault, replenishing from reserves via the Fed's cash operations, or equivalently, transfers the obligation).


So the balance sheet becomes:


- Assets: 5 million USD in reserves, 90 million USD in loans. Total: 95 million USD.
- Liabilities: 95 million USD in deposits.


The balance sheet still balances, but the bank has much less liquidity. Reserves dropped from 10 million USD to 5 million USD — from 10% of deposits to about 5%.


*What the bank must do:*


If reserve levels are too low for safe operation, the bank has options:


- Borrow reserves from another bank in the overnight interbank market (borrow federal funds from a bank with surplus reserves).
- Borrow reserves from the Fed via the discount window (at a slightly higher rate).
- Sell short-term assets to raise cash.
- Reduce its lending going forward to rebuild reserves organically.


The first option (borrowing in the fed funds market) is the standard response. The fed funds market exists precisely to redistribute reserves among banks based on daily fluctuations in each bank's reserve position. The Fed influences the rate in this market through its open market operations, which is how it controls short-term interest rates.


This exercise illustrates why reserves matter at the individual-bank level (banks need them to settle daily payment flows) even though they don't constrain aggregate lending in the mechanical way the textbook multiplier suggests.


**Q6.** A commercial bank makes a 500,000 USD loan to a business. Trace how this loan creates money, what happens to M2, and what happens to the central bank's balance sheet.


Hint
Think about the bank's balance sheet entries and what happens at the Fed.


**Answer:**


*At the commercial bank:*


The bank adds 500,000 USD to the business's deposit account (a liability for the bank — it owes the business that money) and records a 500,000 USD loan as an asset. The bank's balance sheet expands by 500,000 USD on both sides. No money came from another account; the bank created the deposit through the act of lending.


*Impact on M2:*


M2 includes all deposits in commercial banks. The business's account balance rose by 500,000 USD, so M2 rose by 500,000 USD. The money supply grew by 500,000 USD as a direct consequence of the loan being made.


*Impact on the central bank's balance sheet:*


Nothing happens at the central bank. No reserves are created or destroyed. The Fed's balance sheet is unchanged. Base money is unchanged.


The bank may, however, need more reserves as a consequence of the loan. When the business spends the 500,000 USD (say, to pay a supplier whose account is at a different bank), the two banks must settle the payment through their reserve accounts at the Fed. The originating bank's reserves drop; the receiving bank's reserves rise. If the originating bank is short on reserves, it borrows them in the interbank market or, if the system as a whole is short, the Fed supplies them through open market operations.


So the loan itself does not affect the Fed's balance sheet, but the payment flows arising from the loan may require reserve redistribution. The Fed's role is to ensure that the banking system has sufficient reserves to settle payments smoothly, not to "permit" the lending itself.


This exercise shows concretely why the textbook money multiplier story is misleading: the money was created at the commercial bank, not at the Fed, and the Fed's balance sheet is unchanged by the money creation.


**Q7.** The central bank of a small country wants to expand the money supply to fight a recession. It has three tools: (a) cut the policy interest rate, (b) buy government bonds (QE), or (c) make direct lending to banks. Walk through how each would affect the money supply and which would have the largest effect.


Hint
Think about whether each action directly creates broad money, or whether it works through encouraging banks to lend.


**Answer:**


*(a) Cutting the policy interest rate.*


The central bank lowers the rate at which it lends to commercial banks (and at which banks lend to each other in the overnight market). Lower rates reduce the cost of credit for borrowers, stimulating demand for loans. If banks respond by increasing lending, new deposits are created through the loan-creation mechanism, and the money supply grows.


The size of the effect depends on the responsiveness of loan demand to interest rates. In normal times this is substantial. At the "zero lower bound" (when rates are already near zero), cutting further has limited room to operate.


*(b) Buying government bonds (QE).*


The central bank buys bonds from banks and other financial institutions. When it buys a bond, it credits the seller's reserve account. Base money expands directly by the amount of the purchase.


But this is base money, not broad money. Whether broad money expands depends on what banks do with the new reserves. In 2008-2020 QE, most of the expansion in reserves sat idle in bank accounts at the Fed — banks had plenty of reserves but did not substantially expand lending (because loan demand was weak). So QE expanded base money enormously but had a muted effect on M2 and on inflation.


The mechanism by which QE is supposed to stimulate is: lower long-term interest rates (by raising bond prices), which lowers borrowing costs across the economy, which stimulates borrowing and lending. This is one step removed from direct money supply expansion.


*(c) Direct lending to banks.*


The central bank lends directly to commercial banks, which can then lend to their customers. This is the "discount window" or emergency lending facility. The central bank credits the bank's reserve account and records a loan to the bank.


This creates base money (the bank's reserves rise) and expands the bank's capacity to lend, but again, whether broad money expands depends on whether banks actually lend against the new resources.


*Comparison and effectiveness:*


In normal conditions, the interest rate cut is most directly effective because it works on both sides (cheaper loans encourage borrowing; banks are willing to lend at the new rates). The other tools are blunt.


In crisis conditions (2008, 2020), all three are used together. QE provides liquidity and lowers long rates. Direct lending addresses acute liquidity shortages. Rate cuts stimulate demand. The total effect is larger than any single tool alone.


The broader lesson: monetary policy works through multiple channels, not just through direct money supply expansion. Chapter 10 develops the full transmission mechanism.


### Think Deeper


**Q8.** Some economists argue that because banks create money through lending, the financial system's vulnerability to crises is inherent — you cannot have banks creating money without also having the possibility of runs, bankruptcies, and contagion. Is this argument right? What does it imply for financial regulation?


**Discussion:** The argument has a strong version and a weaker version, both with merit.


*Strong version*: Any system that performs maturity transformation (funding long-term assets with short-term liabilities) is inherently fragile. When funders become anxious, they pull out their short-term funding, and the institution cannot quickly sell its long-term assets to replace the funding. Collapse is possible even for fundamentally sound institutions. This is true of commercial banks, shadow banks, or any parallel system.


The strong version implies that you cannot have a banking system without the possibility of crises. The best you can do is reduce their frequency and severity through regulation — capital buffers, liquidity requirements, stress tests, deposit insurance, central bank support — but you cannot eliminate the underlying fragility without eliminating maturity transformation, which would dramatically reduce the efficiency of the financial system.


*Weaker version*: The current system has features that are not inevitable — high leverage, excessive short-term funding, opaque connections across institutions, inadequate capital to absorb losses. These can be reduced through regulation without eliminating banking. The crises of the past 30 years reflect not inherent fragility but specific regulatory failures that left leverage too high and supervision too weak.


*What this implies for regulation:*


Any realistic regulatory framework must accept some residual fragility. The goal is not to eliminate crises entirely but to reduce their frequency, their severity, and the damage when they occur. Key elements:


- *Higher capital requirements* give banks more of a buffer to absorb losses before becoming insolvent. Post-2008 regulation (Basel III) doubled capital requirements for large banks; this reduced but did not eliminate fragility.
- *Liquidity coverage ratios* require banks to hold enough liquid assets to survive a 30-day stress scenario without central bank support.
- *Lender-of-last-resort standing facilities* provide credible support for solvent but illiquid institutions.
- *Resolution frameworks* provide orderly ways to wind down failed institutions without causing contagion.
- *Macroprudential supervision* monitors the system as a whole, not just individual institutions, for risks that emerge from interconnections.


None of this prevents crises. It changes their frequency and severity. The 2008 crisis was so severe because pre-crisis regulation was inadequate on all these dimensions simultaneously. Post-2008 regulation has made future crises less likely to be as severe, but it has not — and cannot — eliminate them.


This is a specific application of Thread C: robust regulation is politically hard to maintain because its beneficiaries are diffuse. Expect future crises, and expect them to prompt further regulatory reform, which will loosen over time, which will enable the next crisis.


**Q9.** The rise of cryptocurrency and stablecoins presents a potential new form of money outside the commercial banking system. If crypto became widely used as a medium of exchange, what would this do to the central bank's ability to conduct monetary policy?


**Discussion:** The question raises several related issues about monetary sovereignty.


*If crypto becomes widely used for transactions*: The central bank's ability to affect economic activity through interest rate policy depends on people borrowing and holding claims denominated in the domestic currency (dollars, euros, yen). If a significant fraction of transactions moved to crypto or non-sovereign stablecoins, the central bank would still control the domestic currency but would have less leverage over total economic activity.


In a country where, say, 30% of transactions happened in Bitcoin, a domestic rate cut would affect the 70% of activity in domestic currency but not the crypto portion. Monetary transmission would weaken proportionally.


*Financial stability implications*: Crypto markets are extremely volatile, highly leveraged, and connected to the traditional financial system through various channels. A crypto crash could spill over into traditional finance (as the 2022 collapses demonstrated — though the direct impact on the broader economy was limited). As crypto grows, these spillovers could become systemically important, pulling the central bank into roles it is not structured to play.


*Currency substitution*: In countries with weak monetary credibility (Argentina, Venezuela, Turkey at various points), citizens already substitute away from the domestic currency — historically toward US dollars, increasingly toward crypto and stablecoins. This substitution undermines the central bank's control further. For these countries, crypto is a practical threat to monetary sovereignty. For countries with strong currencies (US, Eurozone), crypto is less immediately threatening but still worth monitoring.


*Central bank digital currencies (CBDCs)*: Many central banks are developing their own digital currencies, partly as a response to crypto. A CBDC could provide the convenience of digital transactions (that crypto offers) while maintaining the central bank's monetary control. Multiple countries have launched or are piloting CBDCs. How widely they will be adopted and what their effects will be remains to be seen.


The honest answer is that crypto's impact on monetary policy will depend on adoption scale — which is still highly uncertain. If crypto remains a speculative asset class held by a small fraction of households, it has limited effect on monetary policy. If it becomes widely used as a medium of exchange, effects could be substantial. The range of plausible outcomes is wide, and central banks are appropriately focused on maintaining their tools in all scenarios.


This is a specific instance of the book's humility: the financial system is constantly evolving, and yesterday's regulatory framework may not be adequate for tomorrow's institutional landscape. Chapter 22 will return to this open-endedness.


## Chapter Summary


Most money in modern economies is created by commercial banks when they make loans, not by central banks. This mechanic — the simultaneous creation of a loan asset and a deposit liability on the bank's balance sheet — is the foundation of how modern financial systems work. Base money created by the central bank (currency plus reserves) is a small fraction of broad money (M2) that includes all commercial bank deposits.


The textbook "money multiplier" story is a misleading simplification. In reality, banks lend based on profitable opportunities and capital adequacy, creating deposits as they lend, and the central bank supplies reserves elastically to meet payment settlement needs. The central bank influences money creation through interest rates, regulation, and emergency lending, but it does not mechanically control the money supply through reserve injection.


Banks are fragile because they perform maturity transformation, operate with thin capital, and are highly interconnected. Bank runs are self-fulfilling: rational individual action depends on expectations of others' actions. Deposit insurance breaks this dynamic but creates moral hazard, which requires regulation to offset. The central bank's lender-of-last-resort function provides critical support for solvent but illiquid institutions.


Shadow banking — bank-like activities outside the commercial banking system — grew enormously before 2008 and was the epicenter of the crisis. Post-2008 regulation brought some shadow banking under the regulatory perimeter but the category remains important and vulnerable to new forms of fragility.


Thread A showed how the Fed's 2020 response — rapid, massive, comprehensive — reflected lessons from 2008. Thread C explained why bank regulation tends to loosen during good times and tighten only in crisis response. Chapter 9 will use this banking foundation to examine inflation — what causes it, how it interacts with money creation, and why the 2021 surge was such a surprise.

© Socratopia — socratopia.app← PreviousWhy Does Unemployment Hurt So Much?Next →What Causes Inflation? — And Why the Answer Changed in 2021•*Money is a byproduct of bank lending — this recognition gives you a fundamentally different starting point for understanding monetary policy. The central bank controls interest rates, which influence willingness to lend, which shapes money supply. Chapter 10 picks this up.

Download FreeSocratopia · No reading required · No language barrier