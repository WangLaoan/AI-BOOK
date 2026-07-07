# Chapter 6: Debt Capacity and the Credit Agreement


The first day of January 2021 finds three men in a conference room on the 39th floor of a Manhattan office building. They are signing the credit agreement for Stellar Distribution Holdings' 415 USD million Term Loan B and 80 USD million revolving credit facility. The signatures, when affixed by 4:30 p.m., will close the financing that completes Pegasus Capital Partners' acquisition of Stellar at 585 USD million enterprise value, 6.5× the prior twelve months' EBITDA of 90 USD million.


The men, in order around the table: Pegasus's deal partner; Stellar's CEO (now a partial roll-over equity holder with 5M USD of personal capital remaining in the post-close company); and a managing director from the lead arranger bank, the agent for a syndicate of 14 institutional investors who will hold the 415M USD TLB on their balance sheets for the next five to seven years.


The credit agreement they are signing is 287 pages long. It contains 17 schedules, 9 exhibits, and a separate intercreditor agreement of 64 pages. Embedded in the document are the financial covenants, the negative covenants, the events of default, the mechanic for collateral, the conditions for incremental debt, the EBITDA add-back definitions, the restricted-payments basket, the asset-sale provisions, the rules for designating restricted vs unrestricted subsidiaries, and the precise language that controls everything Stellar can and cannot do for the duration of the loan.


The TLB priced at SOFR + 475 basis points. With SOFR currently at approximately 4.5%, the all-in current coupon is 9.25%. Stellar will pay interest only for five years; the 415M USD principal matures at year 7. The credit is BB- rated by Moody's, B+ by S&#x26;P. The lender base includes Apollo, KKR Credit, Owl Rock, Blackstone Credit, Antares, Crescent, and seven other specialized credit funds.


This chapter teaches the reader how to read this credit agreement. We will cover: what lenders actually look at when sizing debt capacity; the architecture of a leveraged loan term sheet; the contractual distinction between incurrence covenants and maintenance covenants (and why the modern LBO market has migrated toward incurrence-only); the EBITDA add-back games that allow sponsors to manufacture covenant cushion; the restricted-payments basket that controls dividend recaps and other equity-friendly transactions; and the J. Crew trapdoor and Serta uptier mechanics, the basket-leak techniques that Chapter 20's LME treatment will develop in full.


The chapter's Three Chairs at the Table sidebar sits a CFO, a sponsor, a lead arranger, and an agency-side institutional lender at the same table on the question of covenant negotiation. The practitioner cameo walks through the lead arranger associate's term-sheet preparation on the Stellar deal. The chapter closes by previewing Chapter 20's deep treatment of liability-management exercises.


## 6.1 What Lenders Actually Look At


A lender approaching a new credit decision evaluates the borrower across five primary dimensions. Each dimension drives a specific component of the pricing and structure.


### 6.1.1 Leverage


The most-watched single metric: total debt divided by EBITDA. For Stellar at LBO entry: 495M USD total debt / 90M USD EBITDA = 5.5× leverage. This is at the high end of "middle-market PE LBO" territory; investment-grade industrials typically operate at 1.5×–3.0× leverage, while sponsored credits typically range from 4.0× to 7.0× at entry.


Practitioner judgments on leverage:


- *Gross leverage vs net leverage*: gross debt divided by EBITDA versus net debt (debt minus unrestricted cash) divided by EBITDA. Practice varies; covenants typically reference net leverage to give the borrower credit for cash holdings.
- *First-lien leverage vs total leverage*: first-lien debt only (excluding second-lien, mezzanine, preferred) is a separate measure. The credit agreement may have a first-lien leverage covenant that is tighter than the total leverage covenant.
- *Leverage at peak vs trough*: a cyclical business at the peak of its cycle (high EBITDA) shows lower nominal leverage than the same business at the trough (low EBITDA). A lender looking at peak EBITDA-based leverage may be lulled into approving a structure that becomes 1.5× higher at the cycle's trough.


For Stellar, the 5.5× leverage at entry is supported by Pegasus's 215M USD equity injection (a 37% equity contribution). The loan-to-value ratio is 71%, leaving the lenders comfortable that asset coverage cushions the credit.


### 6.1.2 Interest coverage


EBITDA divided by interest expense. For Stellar at entry: 90M USD EBITDA / (415M USD × 9.25% interest at SOFR+475 + 80M USD revolver × ~7% interest expected) = 90M USD / (38.4M USD + 5.6M USD) = 90M USD / 44M USD = 2.05× interest coverage.


Interest coverage of 2× is considered tight for a leveraged credit. Comfortable interest coverage for an investment-grade industrial is 5×+; for a leveraged credit, 2.5× is the typical floor. Stellar's 2.05× reflects the high cost of debt (SOFR+475) combined with elevated SOFR (4.5%).


Practitioner adjustments:


- *Cash interest vs total interest*: PIK (payment-in-kind) interest is not cash-paid; the coverage metric using only cash interest is higher than the metric using total interest. Some covenants use cash-interest coverage to give the borrower credit for PIK structures.
- *EBITDA add-backs*: management compensation adjustments, one-time charges, and other add-backs to EBITDA can inflate the coverage metric. (See §6.4 for the EBITDA add-back game.)
- *Hedge-adjusted interest*: if the borrower has hedged its floating-rate debt with interest-rate swaps, the effective interest is lower than the nominal interest. Coverage calculations may or may not include hedge benefits.


### 6.1.3 Asset coverage


For collateralized lending, the value of the collateral relative to the loan amount. For Stellar's TLB (secured by substantially all of the company's assets):


- Estimated enterprise value at the TLB's secured priority: 585M USD (the LBO enterprise value).
- TLB principal: 415M USD.
- Asset coverage ratio: 585M USD / 415M USD = 1.41×.


An asset coverage ratio above 1.0× means the assets cover the secured debt; above 1.5× provides meaningful cushion. Stellar's 1.41× is reasonable for a sponsored credit at the first-lien level.


For asset-light businesses (software, services), asset coverage is partly inferred from going-concern value rather than liquidation value. For asset-heavy businesses (real estate, manufacturing, distribution), asset coverage can use tangible-asset-based valuations.


### 6.1.4 Cash flow stability


The qualitative judgment of how predictable the borrower's cash flows are. Lenders apply a multiplier to leverage and coverage metrics based on cash-flow stability assessment:


- *Highly stable cash flows* (utilities, certain healthcare, certain consumer staples): lenders accept higher leverage (5×+) and lower coverage (2×).
- *Moderately stable* (specialty distribution, industrial services, regulated industries): typical leverage 4–6×, coverage 2.5×.
- *Volatile* (semiconductors, commodities, retail, hospitality): tighter leverage limits (3–4×) and higher coverage requirements (3×+).


Stellar Distribution operates in specialty industrial distribution with 60% industrial OEM exposure (cyclical) and 20% oil &#x26; gas E&#x26;P exposure (highly cyclical). Lender's cash-flow stability rating: moderate-to-volatile. The 5.5× leverage at entry is on the high side; the lender requires structural protections to compensate.


### 6.1.5 Sponsor (for sponsored deals)


For PE-sponsored credits like Stellar, the lender evaluates the sponsor as effectively a co-borrower in spirit:


- *Sponsor reputation*: track record of supporting portfolio companies through difficulty, willingness to inject additional equity to prevent default. Top-tier sponsors (Blackstone, KKR, Carlyle, Apollo) command tighter pricing and looser covenant packages.
- *Sponsor's commitment to the credit*: equity contribution as percentage of EV, partner involvement, board presence.
- *Sponsor's portfolio context*: how many portfolio companies has the sponsor recently had trouble with; what is the sponsor's current fundraising posture (a sponsor in fundraising mode is more likely to support a troubled credit to avoid the negative track-record signal).


For Stellar, Pegasus is a respected mid-market sponsor. Pegasus has 3 prior PE wins in adjacent sectors, 1 loss, and 1 continuation fund. Pegasus is in fundraising mode for Fund V. The combination is reasonable; lenders rate Pegasus as a "tier 2" sponsor (not Blackstone-tier, but credible). Pricing reflects this: SOFR+475 is moderate for a 5.5× leverage credit with a tier-2 sponsor.


## 6.2 The Architecture of a Term Sheet


The Stellar TLB term sheet, when delivered to Pegasus's deal team three months before close, is a 14-page document with the following structure:


**Section 1: Borrower &#x26; Guarantors.** Stellar Distribution Holdings, Inc. as Borrower. All material domestic subsidiaries (defined as those with >5% of consolidated EBITDA) as Guarantors. Foreign subsidiaries excluded unless specified.


**Section 2: Facility.** 415M USD Term Loan B, 7-year maturity. 80M USD Senior Secured Revolving Credit Facility, 5-year maturity.


**Section 3: Pricing.** Term Loan B: SOFR + 475 bps; Floor: 0.50%; OID: 99 (1% original issue discount). All-in cost approximately 950bps over current SOFR. Revolver: SOFR + 225 bps unused fee 37.5 bps; drawn fee SOFR + 225 bps.


**Section 4: Amortization.** Term Loan B: 1% per annum mandatory amortization (4.15M USD/year), with remaining balance due at maturity (380M USD bullet).


**Section 5: Mandatory Prepayments.**


- 100% of excess cash flow (above 5M USD annual carve-out) for leverage above 4.0×; 75% for leverage 3.0–4.0×; 50% for leverage 2.0–3.0×; 0% for leverage below 2.0×. (Sponsor-friendly excess cash flow waterfall.)
- 100% of net proceeds from asset sales above 10M USD annual carve-out (unless reinvested in business within 12 months).
- 100% of net proceeds from issuance of debt above specified amounts.
- 100% of net proceeds from insurance recoveries above 5M USD (unless reinvested).


**Section 6: Voluntary Prepayments.** Prepayable at any time at par; first six months subject to 1% prepayment penalty (soft call).


**Section 7: Security.** Substantially all assets of Borrower and Guarantors. Includes: accounts receivable, inventory, equipment, intellectual property, equity in subsidiaries, contracts, real property. Excludes: certain real property worth less than 5M USD individually; certain non-material intellectual property; deposit accounts excluded from cash collateral arrangement; foreign assets above specified thresholds.


**Section 8: Financial Covenants.**


- *Incurrence-only*: maximum total net leverage of 6.0× tested only on incremental debt incurrence, dividend payments, restricted-payments transactions, certain asset dispositions, and other specified triggering events. No maintenance covenant on quarterly basis. (This is the modern sponsored-LBO standard.)
- (No FCCR maintenance covenant.)
- (No interest coverage maintenance covenant.)


**Section 9: Negative Covenants.**


- *Liens*: customary permitted liens, plus baskets for additional secured debt up to 50M USD.
- *Indebtedness*: permitted indebtedness includes (a) the Credit Facilities themselves; (b) capital lease obligations up to 25M USD; (c) "ratio debt", additional debt that can be incurred so long as pro forma total net leverage does not exceed 6.0×; (d) a "free-and-clear" basket of 200M USD of debt that can be incurred without ratio compliance.
- *Restricted payments*: permitted restricted payments include (a) the Closing Date dividend to sponsor of 5M USD; (b) ongoing dividends and equity buybacks limited by the "available amount" basket (initially 0 USD; builds 50% of consolidated net income); (c) management compensation up to 20M USD annually; (d) tax distributions to the holding company.
- *Investments*: permitted investments include (a) cash equivalents; (b) intercompany investments; (c) acquisitions up to 100M USD annually (M&#x26;A basket); (d) "ratio investments" up to 6.0× pro forma leverage.
- *Asset sales*: permitted asset sales include sales for fair value; reinvestment of proceeds within 12 months (otherwise mandatory prepayment).
- *Restricted vs Unrestricted Subsidiaries*: standard designation flexibility. Borrower may designate certain subsidiaries as Unrestricted (removing them from the credit's collateral and covenants), subject to leverage compliance and other conditions.


**Section 10: EBITDA Add-Back Cap.** Consolidated EBITDA for covenant calculation purposes may include adjustments for: (a) non-cash items; (b) restructuring charges; (c) integration costs from acquired businesses, up to 18 months post-close; (d) cost-savings initiatives with reasonable expectation of realization within 18 months; (e) one-time gains/losses. *Total adjustments are capped at 25% of unadjusted consolidated EBITDA*, a modern sponsor-friendly cap, tight enough to prevent abuse but generous enough to allow legitimate operational adjustments.


**Section 11: MFN.** *Most-favored-nation* protection: if Borrower incurs incremental term loans within 12 months of close at a spread more than 50bps above the original TLB pricing, the original TLB pricing is reset to within 50bps of the incremental loan pricing. *MFN sunset*: protection expires after 12 months, a sponsor-friendly sunset that allows the sponsor to refinance with incremental debt at higher pricing without resetting the original TLB.


**Section 12: Events of Default.** Customary, including: failure to pay principal or interest; breach of representations or covenants (subject to standard cure rights); cross-default to other debt above 25M USD; bankruptcy/insolvency; ERISA defaults; change-of-control.


**Section 13: Required Lenders.** Most amendments require 50.1% of Term Loan B holders by principal. Certain "Sacred Rights" (changes to principal, interest, maturity, pro-rata waterfall, MFN, sacred-rights definition itself) require affected lender consent.


**Section 14: Sacred Rights.**


- Reduction in principal payment.
- Extension of principal payment due date.
- Reduction in interest rate.
- Modification of pro-rata sharing.
- Release of substantially all of the collateral.
- Modification of the definition of "Sacred Rights" itself.


**Section 15: Conditions Precedent.** Customary closing conditions, including: PE sponsor equity injection of 215M USD; refinance of existing debt; specific corporate documents; legal opinions; representations; absence of material adverse change.


These 14 sections define the contractual envelope within which Stellar will operate for the next 5-7 years. Each section is the result of negotiation between Pegasus's deal team, Pegasus's outside counsel (Kirkland &#x26; Ellis for Stellar), the lead arranger's deal team, and the lead arranger's outside counsel. The negotiation typically takes 6-8 weeks; the most-contested sections are Sections 8 (covenants), 9 (negative covenants, particularly the restricted-payments basket), 10 (EBITDA add-back cap), and 11 (MFN structure).


## 6.3 Incurrence Covenants vs Maintenance Covenants


The single most important architectural choice in modern leveraged credit: whether to have *maintenance* covenants or *incurrence-only* covenants.


### 6.3.1 Maintenance covenants (legacy structure)


A maintenance covenant requires the borrower to meet specified financial tests on a quarterly (or sometimes semi-annual) basis. Typical maintenance covenants:


- *Maximum total leverage*: 5.5× at close, stepping down 0.25× per quarter to 4.0× by Q12.
- *Minimum interest coverage*: 2.5× at close, stepping up to 3.5× by Q12.
- *Minimum fixed-charge coverage*: 1.25× minimum, including CapEx and lease payments.


If the borrower fails any maintenance covenant at the test date, the borrower is in default. The default rights of lenders include accelerating the loan (declaring the principal immediately due), assigning the agent to negotiate amendments, exercising remedies against collateral. In practice, lenders rarely exercise the default rights immediately; they typically negotiate an *amendment* (relaxing the covenant temporarily) in exchange for fees, additional collateral, increased pricing, or other consideration.


Maintenance covenants were the standard structure for leveraged loans through the mid-2010s. They provide lenders with strong early-warning protection: the borrower must demonstrate financial health every quarter, and any deterioration triggers a negotiation. Lenders historically valued this protection, accepting it as the price of providing the credit.


### 6.3.2 Incurrence-only covenants (modern sponsored structure)


An incurrence-only covenant requires the borrower to meet specified financial tests *only* when the borrower takes specific actions (incurring incremental debt, paying dividends, making restricted-payments, certain asset dispositions). Between specified actions, the borrower can operate freely without triggering covenant tests.


The Stellar TLB uses an incurrence-only structure. Stellar is not required to demonstrate quarterly compliance with any leverage or coverage ratio. As long as Stellar does not take a triggering action (incurring new debt, paying a dividend, etc.), the company operates without covenant pressure.


The shift from maintenance to incurrence-only structures, in the 2010s and beyond, was driven by:


- *Sponsor demand*: PE sponsors want operational flexibility to manage portfolio companies through difficulty without lender negotiation.
- *Credit market competition*: in a low-interest-rate environment with high credit-fund demand for LBO paper, sponsors had bargaining power to demand looser structures.
- *Risk transfer*: maintenance covenants effectively forced lenders to actively manage their portfolios. Incurrence-only structures let lenders behave more passively, accepting the trade-off of less early-warning protection in exchange for the higher spreads that come with the riskier structure.


### 6.3.3 The trade-off


Incurrence-only structures benefit the borrower (operational flexibility, no quarterly covenant pressure) and benefit the lender to a smaller degree (passive portfolio management, no need to staff for active amendment negotiations). The cost falls on the lender's *information position* in early-warning terms.


Under maintenance covenants, the lender sees the borrower's deteriorating performance early (quarterly test failures, requested amendments) and can negotiate concessions. Under incurrence-only, the lender sees deterioration only when the borrower takes a triggering action (which a struggling borrower avoids) or when the borrower defaults outright.


The result: incurrence-only structures lead to *later* and *deeper* distress events. When a borrower in an incurrence-only structure actually defaults, the borrower's financial position has typically deteriorated for several quarters without any lender intervention. The recovery rate for incurrence-only credit defaults is approximately 50-65%, versus 75-85% for maintenance-covenant credits (academic studies based on 1990s-2010s data; recent data is more limited).


The modern leveraged-loan market accepts this trade-off. Lenders price the additional risk into the spread. Borrowers value the flexibility highly enough to pay for it. The system is in equilibrium, though the equilibrium is sensitive to credit-cycle conditions.


## 6.4 The EBITDA Add-Back Game


Consolidated EBITDA, for covenant-calculation purposes, is *not* simply the EBITDA as reported on the borrower's income statement. The credit agreement defines a specific computation that adjusts reported EBITDA for various items. These adjustments, the EBITDA add-backs, are where the game is played.


### 6.4.1 Standard add-backs (defensible)


The following adjustments are widely accepted in leveraged-finance practice:


- *Non-cash items*: stock-based compensation, depreciation, amortization, asset write-downs.
- *Interest expense*, *income tax expense*: standard EBITDA adjustments.
- *One-time non-recurring items*: legitimate restructuring charges, integration costs from acquisitions, specific litigation settlements, asset-sale gains/losses.
- *Cost savings from realized initiatives*: cost savings actually achieved within the trailing 12 months.


### 6.4.2 Sponsor-friendly add-backs (more contested)


Beyond the standard list, sponsors often negotiate for additional add-backs:


- *Run-rate cost savings*: estimated cost savings from initiatives currently in progress but not yet fully realized. Typically required to be "reasonably achievable" within 18-24 months. This is a major point of negotiation.
- *Pro-forma adjustments for acquired EBITDA*: when the borrower acquires another business, the acquired business's EBITDA is added to consolidated EBITDA on a pro-forma basis from the acquisition date forward, often with synergy add-backs that may not yet be realized.
- *Management adjustments*: certain compensation accruals or bonuses excluded.
- *Currency effects*: foreign-currency translation effects normalized to constant-currency.


### 6.4.3 Aggressive add-backs (limit-pushing)


In aggressive negotiations, sponsors have pushed for:


- *Hypothetical cost savings*: cost savings from initiatives not yet started but planned.
- *Anticipated revenue synergies*: incremental revenue from acquired businesses' cross-selling, with no realization required.
- *"Run-rate everything"*: every conceivable improvement modeled as if already achieved.
- *Sponsor management fees added back*: fees paid to the sponsor for "management services" excluded from EBITDA (which actually were paid in cash).


The 2010s saw a steady drift toward more aggressive add-backs, until pushback from institutional lenders and rating agencies began to constrain the practice.


### 6.4.4 The cap mechanism


The Stellar TLB caps total add-backs at 25% of unadjusted EBITDA. With Stellar's reported 90M USD EBITDA, the cap is 22.5M USD of total add-backs, allowing adjusted EBITDA to be at most 112.5M USD.


The cap matters because covenant ratios use *adjusted* EBITDA in the denominator. Higher adjusted EBITDA = lower leverage = more headroom for additional debt, dividends, and other restricted-payments transactions. A sponsor pushing the EBITDA add-back cap aggressively manufactures covenant cushion that the actual underlying business cannot support.


Stellar's 22.5M USD add-back cap is moderate. It allows for: standard non-cash items (probably 5 USD-8M), legitimate integration costs from the three bolt-on acquisitions during the hold (probably 4 USD-7M), and modest run-rate cost savings (5 USD-10M). Together approximately 15 USD-25M of legitimate add-backs.


A more aggressive cap of 35% would allow 31.5M USD of add-backs, including more speculative cost savings and revenue synergies. A 50% cap (rare but seen in highly competitive sponsored deals) would allow 45M USD of add-backs, essentially manufacturing 45M USD of EBITDA out of accounting adjustments.


### 6.4.5 Pro-forma EBITDA gaming


A particular abuse pattern: when the borrower acquires a smaller company, the acquired business's EBITDA is added to consolidated EBITDA pro-forma. Sponsors push for *pro-forma synergy add-backs* that allow the acquired EBITDA to be inflated by anticipated synergies. The borrower's leverage on a "Trailing Twelve Months" pro-forma basis can be lower than its leverage on an actual TTM basis.


Stellar, after acquiring its three bolt-on targets in years 2-3 of the LBO, will have 135M USD of pro-forma EBITDA per the credit agreement's calculation (including synergy adjustments), even though actual realized EBITDA may be 100 USD-115M. The leverage covenant compliance is tested on the pro-forma number, giving the sponsor more flexibility.


The lender's defense: pro-forma synergy add-backs are typically capped (e.g., 25% of pro-forma EBITDA from acquired businesses) and required to be "reasonably achievable within 18 months." Lenders also retain the right to challenge the calculation if synergies are clearly not being realized; in practice, the challenge requires significant evidence and is rarely pursued except in distressed credits.


## 6.5 The Restricted-Payments Basket


The restricted-payments basket controls what the borrower can pay out to its equity holders (dividends, buybacks, stock repurchases) without triggering covenant tests. This is the central battleground for sponsor-equity-friendly extraction during the hold period.


### 6.5.1 The "available amount" mechanism


The Stellar TLB's restricted-payments basket builds incrementally:


- *Initial basket*: 0 USD at close.
- *Build*: 50% of consolidated net income each year that the borrower maintains compliance with the leverage covenant.


If Stellar generates 40M USD of consolidated net income per year, the basket grows by 20M USD per year. After 3 years of compliance, the basket has 60M USD available for restricted payments.


### 6.5.2 Restricted payments authorized


The basket can be used to fund:


- Cash dividends to shareholders.
- Stock buybacks from shareholders.
- Special dividends to the sponsor.
- Purchase of management stock options held by departing executives.
- Other distributions to equity.


### 6.5.3 Carve-outs from the basket


Independent of the available-amount basket, the credit agreement typically permits:


- Standard tax distributions (essentially passing through any tax obligations to the parent).
- Management compensation up to specified limits.
- Specific named transactions (the Closing Date 5M USD dividend to sponsor in Stellar's case).


### 6.5.4 Sponsor extraction during the hold


The Stellar TLB allows Pegasus to extract up to 60M USD+ (after 3 years) without leverage covenant retesting. In year 4, Pegasus could pursue a dividend recap (incurring additional debt and using the restricted-payments basket to fund a special dividend to the sponsor). The dividend recap is typically structured as:


- Incur additional 100M USD of mezzanine debt under the ratio-debt basket (so long as pro-forma leverage stays below 6.0×, easily met given the EBITDA add-backs and pro-forma adjustments).
- Use the 100M USD proceeds to fund a 100M USD special dividend to the Pegasus Fund IV equity.
- The basket is drawn down by 100M USD.


The economics: Pegasus receives 100M USD of cash mid-hold (improving sponsor IRR substantially); Stellar's leverage rises from 5.5× to ~6.5×; the lender base accepts the structural change because it was contractually permitted.


The Cascade Partners' Chapter 18 LP intervention will argue against Pegasus pursuing this kind of dividend recap, on grounds that the value transfer to the sponsor (and modest carry to the GP) destroys aggregate firm value. A dividend recap is, mechanically, a creditor wealth transfer: the new debt creates an incremental tax shield that benefits equity, while the higher leverage shifts a larger share of distress cost onto pre-existing creditors. The trade-off / pecking-order frame from Chapter 4 explains why management can rationalize the transaction even when the net economic value created is modest.


## 6.6 J. Crew Trapdoor and Serta Uptier: Preview


Two specific structural techniques have shaped the modern leveraged credit landscape:


### 6.6.1 The J. Crew trapdoor


In 2016, J. Crew transferred intellectual property assets (the company's brand and trademark rights) from a Restricted Subsidiary (where they were collateral for the existing lenders) to an Unrestricted Subsidiary (outside the lender's collateral). The transfer was permitted under the credit agreement's general flexibility around Unrestricted Subsidiary designations. The Unrestricted Subsidiary then issued new debt secured by those IP assets, with the proceeds used to pay down the parent's existing debt at par or par-plus-modest-premium.


The economic effect: existing lenders lost the IP collateral that backed their position. The new debt holders (typically the same sponsor's affiliates or a specific subset of the existing lenders, chosen for their willingness to participate) gained senior secured position in the IP. The remaining lenders found themselves "structurally subordinated" to the new debt in the IP.


The "trapdoor" mechanic was permissible because the credit agreement's Restricted vs Unrestricted Subsidiary designation flexibility allowed the transfer. After J. Crew, credit agreements began including "J. Crew blocker" language preventing IP transfers to Unrestricted Subsidiaries. Stellar's TLB likely includes some version of this protection.


### 6.6.2 The Serta uptier transaction


In 2020, Serta Simmons (a mattress company in financial distress) executed a "non-pro-rata uptier" transaction. The mechanic:


- Serta's existing first-lien lenders were divided into two groups: those who agreed to participate in the new transaction (the "participating" lenders) and those who did not (the "excluded" lenders).
- The participating lenders agreed to exchange their existing first-lien debt for new "super-priority" first-lien debt (above the existing first-lien priority).
- The excluded lenders retained their original first-lien debt but were now subordinated to the new super-priority debt.


The economic effect: the participating lenders gained seniority and received cash from the borrower's existing assets. The excluded lenders were dropped down the priority stack. The borrower received cash (from the new super-priority issuance) and survived in the short term.


The Serta uptier was challenged in court across two separate lines of cases, and both eventually narrowed the structure. The bankruptcy court confirmed Serta's plan in June 2023; the Fifth Circuit reversed on December 31, 2024 (*In re Serta Simmons Bedding, L.L.C.*, 125 F.4th 555 (5th Cir. Dec. 31, 2024)), holding that the exchange did not qualify as an "open market purchase" under the credit agreement's specific language. Separately, the New York Supreme Court Appellate Division (First Department) in *Ocean Trails CLO VII v. MLN Topco Ltd.*, 2024 N.Y. Slip Op. 04372 (App. Div. 1st Dep't Aug. 27, 2024), reached the same conclusion on Mitel's structurally similar uptier, also holding the transaction was not an "open market purchase" under Mitel's credit agreement. Both rulings narrowed the "open market purchase" pathway that the early-2020s LMEs leaned on.


The 2024 Fifth Circuit decision has reset uptier risk pricing across the leveraged-loan market. Credit agreements now routinely include "anti-uptier" protections requiring pro-rata treatment of all existing lenders in any uptier transaction. Stellar's TLB likely includes some version of these protections (Chapter 20 develops the LME framework in full).


### 6.6.3 The implications for modern credit agreements


The J. Crew and Serta mechanics have reshaped credit-agreement design:


- *J. Crew blockers*: language preventing material asset transfers to Unrestricted Subsidiaries or to non-Guarantor Subsidiaries.
- *Anti-uptier protections*: language requiring pro-rata treatment of all first-lien lenders in any senior debt incurrence.
- *Tighter restricted-payments basket*: limits on the borrower's ability to distribute value out of the lender's collateral.
- *Stronger MFN provisions*: limits on the borrower's ability to incur incremental debt at higher pricing without resetting existing pricing.


These protections are typically present in modern 2024+ vintage credit agreements but are absent or weak in older credit agreements. The 2023-2026 LME wave has been driven partly by borrowers using older credit agreements with weaker protections; newer credit agreements increasingly include the J. Crew and Serta blockers.


## 6.7 Three Chairs at the Table: Covenant Negotiation


(Assigned cast: CFO / sponsor / lead arranger / agency-side institutional lender.)


The conference room on the 39th floor, six weeks before the close of Stellar's LBO. Around the table: Stellar's CEO/CFO (Mark, who will retain a 5% post-close equity stake); the Pegasus deal partner (Helen); the lead arranger's deal MD (David); and the senior credit officer from one of the syndicate's major institutional buyers (Robert, who runs a 4B USD portfolio of leveraged loans at a credit fund). The negotiation is about the covenant package: specifically, whether the deal will be incurrence-only or include a leverage maintenance covenant.


**Helen (Pegasus partner):** "The market is incurrence-only for credits of this size and sponsor caliber. Stellar has stable distribution-business cash flows; the equity contribution is 37%; we have a robust EBITDA add-back framework. Our previous Fund III deals were all incurrence-only. There's no precedent for us accepting a maintenance covenant on a credit like this."


**David (Lead arranger MD):** "Helen, the market is broadly incurrence-only for sponsored deals, agreed. But Stellar is 5.5× leverage at entry, which is in the higher-half of sponsored credits in current vintage. With current market conditions, interest rates volatile, credit spreads widening at the BB- range, our institutional buyers are asking for more structural protection on credits at this leverage level. A leverage maintenance covenant with a single test point, say, leverage of 6.5× at the end of year 2, would meaningfully improve the syndication."


**Robert (Credit officer):** "Speaking for the institutional buyer side. At my fund we look at every credit in the context of our portfolio's stress scenarios. A 5.5× leverage credit at SOFR+475 is at the high end of what we'll accept without maintenance protection. The trade-off we're being asked to make: looser structural protections in exchange for higher pricing. We can do that math; it's how the market works. But for Stellar specifically, cyclical distribution business, oil &#x26; gas exposure, the downside scenarios are real. A leverage maintenance covenant at 6.5×, tested annually, would give us the contractual mechanism to negotiate amendments if performance deteriorates. Without it, by the time we know there's a problem, the problem is already significant."


**Mark (CEO/CFO):** "From the operator's chair. Maintenance covenants force me to manage the business toward the covenant test, not toward the long-term value creation. If I'm tight on a 6.5× leverage covenant in any given quarter, I'll cut investment, defer integration spending, manage working capital aggressively, all of which destroys long-term value to make the short-term test. I've operated under maintenance covenants at two prior portfolio companies; both times I made decisions for quarterly compliance that I wouldn't have made if the structure had been incurrence-only. The institutional value of incurrence-only is the operational flexibility it gives the management team."


**Helen:** "Mark's point is real. We've seen the data. PE-owned companies under maintenance covenants underperform the same companies in incurrence-only structures by 1.5-2% of annual EBITDA growth. The lender's protection comes at a real operational cost."


**David:** "The synthesis offered to me by the buy-side: an incurrence-only structure for the first two years (giving management the flexibility to integrate the bolt-ons and implement cost-savings), then a leverage maintenance covenant kicks in at year 3, testing annually at 5.5× for the remainder of the term. That gives Helen and Mark 2 years of pure flexibility, then the syndicate the protection it wants in the back-end years. Pricing reflects the structure: SOFR+475 for years 1-2, stepping down to SOFR+400 if leverage covenant is in compliance at year 3."


**Robert:** "That's an interesting structure. It gives us the protection in the back-end years when distress is most likely (most LBOs that get into trouble are 2-3 years post-close), with management flexibility in the front-end years when integration is happening. The price step-down is consistent with reduced lender risk over time. I could support that structure."


**Helen:** "I need to think about whether the year-3 leverage maintenance trigger is workable. If our base case has leverage at 4.5× by year 3 (down from 5.5× entry through operational improvement and partial deleveraging), and the maintenance covenant is at 5.5×, we have 1× of cushion. That's enough for a normal downturn but tight for a real distress scenario. Mark, what do you think?"


**Mark:** "If our exit is targeted for years 4-5, the maintenance covenant at year 3 is mostly informational. The real concern is the bolt-on M&#x26;A activity in years 2-3, which can push leverage up by 0.5-1× temporarily during integration. We'd need a "step-up" provision allowing leverage of 6.0× temporarily for 12 months following a bolt-on, then stepping back to 5.5×."


**Robert:** "The step-up for bolt-ons is reasonable. Most credit agreements include similar mechanics. We can work that in."


**David:** "OK, let me draft the structure: incurrence-only for years 1-2 (giving Helen and Mark the operational flexibility); leverage maintenance covenant of 5.5× kicks in at the end of year 2, tested annually; step-up to 6.0× temporarily for 12 months following any acquired-EBITDA-driven leverage increase; pricing of SOFR+475 in years 1-2, stepping to SOFR+400 if leverage covenant is in compliance at year 3 (giving Stellar an incentive to deleverage); and pricing steps down further (SOFR+375) if leverage drops below 4.5×. The structure provides progressive incentives and protections."


**Helen:** "I think this works. Step-down pricing is meaningful (75bps savings would be 3M USD annually on 415M USD). Operational flexibility in years 1-2 is preserved. Year-3 protection comes online when most needed. Mark, you OK with this?"


**Mark:** "Yes, with the bolt-on step-up. The 5.5× test would be tight but not impossible if we execute as planned. If we miss substantially, we'd be in amendment negotiation, which is the natural place to be."


**Robert:** "Approved on my end, pending final document review. This structure addresses our portfolio's risk concerns while providing the borrower with reasonable operational flexibility."


The structure is agreed in principle. The lawyers draft the credit agreement language over the following six weeks. The final structure that closes: incurrence-only for years 1-2, leverage maintenance at 5.5× kicking in year 3, with the step-up and pricing-step-down mechanics negotiated. The structure is unusual (most modern sponsored credits are pure incurrence-only) but reflects the specific dynamics of the Stellar deal: high leverage at entry, cyclical exposure, mid-tier sponsor.


The synthesis: covenant negotiation is a multi-party negotiation among the borrower (preferring flexibility), the sponsor (balancing the borrower's flexibility against lender requirements for the syndication), the lead arranger (advocating for the syndication's marketability), and the institutional buyer (demanding structural protection commensurate with the credit's risk profile). The outcome is rarely the "pure" sponsor-friendly or lender-friendly structure but a negotiated synthesis specific to the deal's profile.


## 6.8 From the Desk — A LevFin Associate Builds the TLB Term Sheet


(Cameo format A. Anchor artifact: real-style 415M USD TLB term sheet.)


The document on the LevFin associate's desk at the lead arranger bank, three months before the Stellar close, is a 14-page Microsoft Word document titled `Stellar_TLB_Term_Sheet_v23.docx`. The associate, Yuan, has been working on the Stellar deal for 8 weeks. The current draft (v23) represents the lead arranger's proposed structure to take to syndication. It will receive 7 more revisions before final close.


*Voice note on Yuan: throughout this cameo, Yuan refuses to round any number that lives in a credit agreement. She will write 4.85% rather than ~5%, OID 99.0 rather than "1 point of OID", 475 bps rather than "around 475". Her standing line to her analysts: "the credit agreement is the contract; round numbers belong in pitchbooks." When you read Yuan, that is the voice tell.*


The document's first page contains the standard "Term Sheet" header with the lead arranger's logo, the borrower's name, the facility size, and the date. The substantive contents:


**Pricing summary box (top of page 1):**


- Facility: 415M USD Senior Secured Term Loan B; 7-year maturity (final maturity January 2028).
- Pricing: SOFR + 475 bps, OID 99.0 (1% discount). Floor 0.50%.
- All-in yield to maturity: 947 bps over current SOFR for held-to-maturity buyers; 1,051 bps for buyers reflecting the OID.
- Amortization: 1% annually, with bullet at maturity.


**Covenant package summary (page 2-3):**
The proposed covenant structure (post the §6.7 negotiation outcome):


- *Financial covenants*: incurrence-based maximum total net leverage of 6.0×; leverage maintenance covenant of 5.5× kicks in Q9 (year 3 quarter 1), tested annually thereafter. Step-up to 6.0× for 12 months following acquired-EBITDA-driven leverage increase above 5.0×.
- *Restricted payments*: available amount basket builds at 50% of consolidated net income, subject to leverage compliance. Initial 0 USD basket. Mandatory leverage test of 5.5× for any restricted payment.
- *Incremental debt*: ratio debt available subject to 6.0× pro-forma leverage; free-and-clear basket of 200M USD.
- *Asset sales*: customary; reinvestment within 12 months avoids mandatory prepayment.
- *J. Crew blocker*: language preventing material asset transfers to Unrestricted Subsidiaries.
- *Anti-uptier provisions*: pro-rata treatment requirement for any senior debt incurrence.
- *EBITDA add-back cap*: 25% of unadjusted EBITDA.


**Sponsor-friendly provisions:**


- MFN protection with 12-month sunset.
- Excess cash flow waterfall as described in §6.2 (favorable for the borrower).
- Voluntary prepayment at par after 6-month soft-call period (1% premium during the soft-call).


**Lender-friendly provisions:**


- Step-up pricing during distress periods.
- Sacred rights protections requiring affected-lender consent for material amendments.
- Quarterly compliance certificates (delivered 45 days post-quarter-end).
- Annual audited financial statements (delivered 90 days post-fiscal-year-end).


**Pricing comparison to comparable deals (back of document):**


- Comparable deal 1: 620M USD TLB for sponsored industrial distributor, 5.0× leverage, 24% EBITDA add-back cap, incurrence-only. Pricing: SOFR + 425, OID 99.5. (More attractive than Stellar's 475bps reflecting lower leverage.)
- Comparable deal 2: 310M USD TLB for sponsored specialty distributor, 6.0× leverage, 30% EBITDA add-back cap, incurrence-only. Pricing: SOFR + 550, OID 98.5. (Less attractive than Stellar reflecting higher leverage and add-back cap.)
- Comparable deal 3: 480M USD TLB for sponsored healthcare distribution, 5.5× leverage, 22% EBITDA add-back cap, incurrence-only with delayed maintenance covenant. Pricing: SOFR + 460, OID 99.0. (Most comparable to Stellar; pricing similar.)


The term sheet establishes Stellar's pricing in a defensible range based on the comparable deals. Stellar's pricing of SOFR+475 reflects:


- The 5.5× leverage at entry (above peer median of 5.0×, but with structural protections including the delayed maintenance covenant).
- The 25% EBITDA add-back cap (tighter than the most generous comp deals).
- The mid-tier sponsor (Pegasus is a credible mid-market name but not Blackstone-tier).
- The current credit market conditions (spreads widening across BB- credits).
- The borrower-friendly EBITDA cap and excess cash flow waterfall.


**Yuan's reflection:**


"Building a TLB term sheet is partly art, partly negotiation, partly market-comparable. The math gets you to a defensible range. The negotiation gets you to a specific point within the range. The market comparable is the validation that the range itself is defensible.


"My job on the Stellar deal has been to take the deal team's read of the credit (Pegasus's analysis of Stellar's free cash flow, my MD's read of Pegasus's sponsor caliber, the buy-side's appetite for new sponsored credit) and translate it into the specific contractual language that will define Stellar's operations for the next 5-7 years. Every term in this 14-page document was discussed, debated, sometimes fought-over. The EBITDA add-back cap was the longest single negotiation. The covenant structure was the second-longest. The MFN sunset was the third.


"The deal will close in 6 weeks. The syndication will launch in 4 weeks. My job in the next 4 weeks is to defend each provision of this term sheet to the institutional buyer base — going onto investor calls with my MD, walking through the rationale for each provision, fielding questions about why this is a better deal than the comparable deals, why our credit deserves the spread we're charging. The syndication process is the market test. If the deal clears at the proposed pricing with our investor base subscribed, the term sheet was the right structure. If the deal doesn't clear, we revisit the pricing or the structure.


"This is my fourteenth Stellar-sized sponsored credit syndication. Each one has subtle differences. Each one teaches me something about how the institutional buyer base is thinking. After enough deals, I have a working model of which provisions are 'must-haves' for the buyer base, which are 'nice-to-haves,' and which are pure sponsor wins. Junior associates rotate through this seat for 18-24 months. By month 18, they have the working model. By month 36, they have enough credibility to lead syndication negotiations themselves."


The term sheet, eventually finalized at v30, is the contractual artifact that controls Stellar's debt position through 2028. Every line was negotiated. Every line has consequences. The document's reading is itself a discipline that takes years to develop, and the practitioners who develop it well become the senior officers of leveraged-finance practices, the partner-level dealmakers at sponsors, and the senior credit officers at institutional buy-side firms.


## 6.9 Chapter Synthesis


Five things the reader can now answer.


**What do lenders evaluate when sizing debt capacity?** Five primary dimensions: leverage (debt to EBITDA), interest coverage (EBITDA to interest), asset coverage (collateral to loan), cash-flow stability (qualitative judgment by industry and business), and sponsor (for sponsored credits, the sponsor's track record and commitment).


**What is the difference between maintenance and incurrence covenants?** Maintenance covenants require quarterly demonstration of financial-ratio compliance; incurrence covenants apply only when the borrower takes specific actions (incremental debt, dividends, restricted payments). Modern sponsored LBOs are typically incurrence-only; legacy investment-grade and lower-quality credits retain maintenance covenants. The shift to incurrence-only has produced later, deeper distress events with lower recovery rates.


**How do EBITDA add-backs game covenant calculations?** Add-backs adjust reported EBITDA upward for non-cash items, restructuring charges, integration costs, run-rate cost savings, and pro-forma acquired-EBITDA synergies. The cap (typically 25% of unadjusted EBITDA in modern deals) limits the abuse. Aggressive add-backs manufacture covenant cushion that the underlying business cannot support.


**What is the restricted-payments basket?** The mechanism controlling the borrower's ability to distribute value to equity holders. Typically builds at 50% of consolidated net income each year subject to covenant compliance. Allows dividend recaps, special dividends, and other equity-extraction during the hold. Sponsor-friendly structures provide more basket flexibility.


**What are the J. Crew trapdoor and Serta uptier mechanics?** The J. Crew trapdoor: transferring valuable IP assets from Restricted to Unrestricted Subsidiaries to escape lender collateral. The Serta uptier: existing first-lien lenders are split into "participating" and "excluded" groups; the participating group exchanges into super-priority debt, leaving the excluded lenders structurally subordinated. Both mechanics have led to credit-agreement protections (J. Crew blockers, anti-uptier provisions) that are increasingly standard in 2024+ vintage agreements. Chapter 20 develops the LME framework in full.


Chapter 7 turns to equity and the issuer's going-public decision. Helix Therapeutics' four-way financing decision returns in detail, with convertible bond mechanics and the comparison to direct listings, SPACs, and dual-class share structures. The contractual machinery this chapter has built around debt and the contractual machinery Chapter 5 has built around preferred equity will recombine in Chapter 7's exploration of public-market issuer-side decisions.


## 6.10 Exercises


### Concept Check


**Q1.** A leveraged buyout is at 5.5× leverage. The senior secured Term Loan B is at SOFR + 475 bps. The current SOFR is 5.0%. What is the all-in current coupon? If SOFR drops to 3.5% (a significant rate decline), what does the all-in coupon become? Comment on how floating-rate TLB pricing differs from fixed-rate bond pricing.


Hint
All-in coupon = SOFR + spread. Floating rates move with the benchmark. Fixed rates do not.


**Answer:**


All-in coupon at SOFR 5.0%: 5.0% + 4.75% = **9.75%**.


All-in coupon if SOFR drops to 3.5%: 3.5% + 4.75% = **8.25%**. (A 150bp reduction in all-in coupon.)


How floating-rate TLB pricing differs from fixed-rate bond pricing:


- *Interest-rate risk*: TLB has minimal interest-rate risk for the lender (the coupon resets quarterly to current SOFR). Fixed-rate bonds have material interest-rate risk; the bond's market price moves inversely with rates.
- *Borrower's interest expense*: TLB borrowers see their interest expense fluctuate quarterly with SOFR. Fixed-rate borrowers have predictable interest expense.
- *Spread risk*: both TLBs and fixed-rate bonds have credit-spread risk. If the borrower's perceived credit quality deteriorates, the credit spread widens, and the market price of either instrument drops. For TLBs, the existing holders' position deteriorates in market value (they continue to receive the original spread, but new comparable issuances are now wider). For fixed-rate bonds, the same effect occurs.
- *Hedging*: borrowers typically hedge TLB interest-rate risk via interest-rate swaps, converting the floating rate to fixed. The cost of the hedge depends on the swap curve.
- *Lender base*: TLBs attract floating-rate lenders (specialized credit funds, CLOs, BDCs). Fixed-rate bonds attract long-duration fixed-income investors (insurance companies, pension funds, traditional mutual funds).


For Stellar's 415M USD TLB at SOFR+475, a 150bp SOFR drop saves the borrower approximately 6.2M USD of annual interest expense. Conversely, a 150bp SOFR rise costs 6.2M USD annually. The borrower's interest-coverage covenant calculations must account for the floating-rate sensitivity, especially if rates are rising sharply.


**Q2.** Explain the trade-off between incurrence-only and maintenance covenant structures from the lender's perspective. Why has the modern sponsored LBO market migrated to incurrence-only?


Hint
Incurrence-only gives the borrower flexibility but reduces the lender's early-warning protection. Maintenance covenants force quarterly transparency at the cost of borrower flexibility. The market's choice reflects credit-cycle conditions and competition for sponsored business.


**Answer:**


From the lender's perspective:


*Maintenance covenants* provide:


- Early-warning protection: borrower's deteriorating performance triggers covenant violations quarterly, alerting the lender.
- Negotiation leverage: each violation requires an amendment, giving the lender opportunity to extract fees, additional collateral, or pricing.
- Active portfolio management: lenders can adjust their position (sell, hedge, increase reserves) when violations occur.


*Maintenance covenants* require:


- Active monitoring infrastructure: lenders must maintain compliance-tracking systems.
- Negotiation capacity: lenders must be able to negotiate amendments under time pressure.
- Higher staff costs for active position management.


*Incurrence-only covenants* provide:


- Passive portfolio management: lenders accept the credit's structural risk and price it into the spread.
- Lower operational costs: no quarterly compliance tracking required.
- Acceptance of higher spreads to compensate for the structural risk reduction in lender protections.


*Why the market migrated to incurrence-only:*


(a) *Competition for sponsored deal flow*: in the low-interest-rate environment of 2014-2022, PE deal flow grew rapidly, and sponsored credit became a target asset class for institutional buyers. Lenders competed aggressively for sponsored mandates, agreeing to looser structures to win business.


(b) *Sponsor demand*: PE sponsors valued operational flexibility highly and were willing to pay higher pricing for incurrence-only structures. The market discovered that sponsors would accept 25-50bp of additional spread for the structural flexibility.


(c) *Risk transfer*: institutional buyers (CLOs especially) operated on a fundamental "buy and hold" thesis. They priced the additional credit risk into the spread and accepted the trade-off. As long as the syndication market clears, lenders accepted the credit risk pricing.


(d) *Defaults and recoveries*: the late-2010s and early-2020s saw the data on incurrence-only credits accumulate. Recovery rates were lower than under maintenance structures (50-65% vs 75-85%), but the higher spreads on incurrence-only structures partly compensated. The risk-adjusted return calculation made incurrence-only acceptable to the institutional buyer base.


(e) *Credit-cycle conditions*: the 2014-2022 period was a benign credit environment with low default rates. Institutional buyers' tolerance for structural risk was high because actual losses were low.


The 2023-2026 LME wave has tested this equilibrium. As more sponsored credits have hit distress, the institutional buyers have started pushing back on the most aggressive incurrence-only structures. The current 2026 vintage typically includes some structural protection (J. Crew blockers, anti-uptier provisions, tighter restricted-payments baskets, sometimes a delayed maintenance covenant). The market is in transition.


**Q3.** An aggressive sponsor pushes for 40% EBITDA add-back cap (versus the modern standard of 25%). The borrower's actual reported EBITDA is 80M USD. What is the maximum add-back at each cap level? At the higher cap, what is the maximum adjusted EBITDA? At a 5.5× leverage covenant, what is the maximum total debt the borrower can carry at each cap level?


Hint
Max add-back = cap × unadjusted EBITDA. Max adjusted EBITDA = unadjusted + max add-back. Max total debt = leverage covenant × max adjusted EBITDA.


**Answer:**


At 25% cap:


- Max add-back: 25% × 80M USD = 20M USD
- Max adjusted EBITDA: 80M USD + 20M USD = 100M USD
- Max total debt at 5.5×: 550M USD


At 40% cap:


- Max add-back: 40% × 80M USD = 32M USD
- Max adjusted EBITDA: 80M USD + 32M USD = 112M USD
- Max total debt at 5.5×: 616M USD


The 40% add-back cap allows the borrower to carry 66M USD of additional debt while still complying with the same 5.5× covenant ratio. The additional debt is "manufactured" by the EBITDA add-back, not by actual increased earnings.


The lender's protection at the 25% cap: actual EBITDA stress (a real decline in operating performance) becomes visible relative to the smaller covenant cushion. At the 40% cap, the borrower has more headroom to manufacture compliance through add-backs (some legitimate, some questionable). Distress is harder to detect; lender intervention is delayed.


A modern lender's discipline: the 25% cap is the bound that limits abuse while accommodating legitimate operational adjustments. Anything above 30% is increasingly considered aggressive; above 40% is "borrower-friendly to the point of structural concern" and typically requires additional offsetting protections (tighter covenants on a different ratio, faster amortization, lower restricted-payments basket).


**Q4.** Explain the J. Crew trapdoor and Serta uptier in plain language. What kind of clauses do modern credit agreements include to prevent these?


Hint
J. Crew: transferring assets out of the lender's collateral. Serta: re-prioritizing certain lenders above others within the existing collateral. The defenses constrain Unrestricted Subsidiary designation and require pro-rata treatment.


**Answer:**


*J. Crew trapdoor:* the borrower transfers valuable assets (typically intellectual property, trademarks, or other intangible value) from a Restricted Subsidiary (where the assets are collateral for the existing lenders) to an Unrestricted Subsidiary (outside the credit agreement's reach). The Unrestricted Subsidiary then issues new debt secured by those transferred assets. Cash proceeds from the new debt are used to refinance the original debt at par or modest premium. Existing lenders lose the collateral they thought they had; the new debt holders gain senior position in the IP.


The mechanic was possible because traditional credit agreements gave the borrower flexibility to designate subsidiaries as Restricted or Unrestricted, and to transfer assets between them, subject to relatively loose conditions.


*Serta uptier:* the borrower divides existing first-lien lenders into "participating" and "excluded" groups. The participating lenders exchange their existing first-lien debt for new super-priority first-lien debt (ranking above the existing first-lien). The excluded lenders retain their original first-lien but are now structurally subordinated to the new super-priority. The participating lenders receive their debt back (often at par) plus a fee for participation; the excluded lenders receive nothing additional and find themselves dropped down the priority stack.


The mechanic was possible because the existing first-lien debt did not include language requiring pro-rata treatment of all first-lien lenders in any senior debt incurrence. The borrower could selectively offer participation to a subset of lenders.


*Modern credit-agreement defenses:*


*J. Crew blockers:*


- Limit on Unrestricted Subsidiary designation: typically requires that the designation does not exceed specified thresholds of consolidated EBITDA or assets.
- Asset-transfer restrictions: requires fair-value compensation for asset transfers to non-Loan Parties.
- Specific exclusion of certain critical assets (named IP, intellectual property generally, brand assets) from Unrestricted Subsidiary transfers.
- Senior debt incurrence at Unrestricted Subsidiaries treated as restricted-payments under the parent's credit agreement (limiting the amount).


*Anti-uptier provisions:*


- Pro-rata treatment requirement: any senior debt incurrence must be offered to all existing first-lien lenders on pro-rata basis.
- "Sacred rights" provisions: amendments affecting priority require affected-lender consent.
- Restrictions on intercreditor agreements: limits the borrower's ability to negotiate side agreements with subsets of lenders.


These protections are typically present in 2024+ vintage credit agreements. Older credit agreements (pre-2020) often lack these protections, which is why the J. Crew and Serta mechanics were possible at those companies. The 2023-2026 LME wave has been partly driven by sponsors and borrowers exploiting the gaps in older credit agreements.


The defensive provisions in modern credit agreements significantly reduce but do not eliminate the LME risk. Sophisticated borrowers and sponsors continue to find new creative structures; lenders continue to add protections in response. Chapter 20 develops the LME framework in full, including the latest Mitel 2024 and Serta Fifth Circuit 2024 court rulings that have shaped the contractual landscape.


**Q5.** A credit agreement defines the leverage ratio as "Consolidated Total Debt divided by Consolidated EBITDA for the most recently ended four fiscal quarters, on a pro-forma basis." A borrower closes an acquisition on the last day of Q3 that adds 40M USD of pro-forma EBITDA (post-synergy) but 250M USD of new debt. Pre-acquisition trailing EBITDA was 100M USD and total debt was 400M USD. Compute pro-forma leverage as defined. Identify the two specific definitional choices that most affect the answer.


Hint
"Pro forma" means treat the acquisition as if it had been in place for the full LTM window. The two levers are (i) what counts in EBITDA add-backs and (ii) whether synergies are included.


**Answer:**


Pro-forma total debt: 400M USD + 250M USD = 650M USD.
Pro-forma EBITDA: 100M USD + 40M USD = 140M USD.
Pro-forma leverage: 650M USD / 140M USD = **4.64×**.


The two definitional choices that most affect the answer:


1. *Whether synergies are included in pro-forma EBITDA.* If the 40M USD is reported "post-synergy" but only 25M USD is realized and 15M USD is run-rate, a tighter agreement would require excluding the unrealized 15M USD, reducing pro-forma EBITDA to 125M USD and leverage to 5.20×.
2. *The look-back period treatment.* If the acquired business's LTM EBITDA includes a one-time gain (e.g., a 5M USD legal settlement received), the agreement may require excluding it. Excluding 5M USD brings EBITDA to 135M USD and leverage to 4.81×.


Both choices are negotiated in the definitions section, not the covenant section, which is why definitions matter as much as the ratio itself.


### Application Problems


**Q6.** Compute Stellar Distribution's relevant leverage and coverage metrics at LBO entry. EBITDA 90M USD; total debt 495M USD; interest expense estimated 44M USD; pre-LBO operating cash flow 75M USD; capital expenditure 5M USD. Annual amortization 4.15M USD.


(a) Compute net leverage (assume 20M USD of pre-LBO cash on balance sheet retained).
(b) Compute interest coverage.
(c) Compute fixed-charge coverage (EBITDA / (interest + amortization + CapEx + tax)).
(d) Compute debt service coverage (operating cash flow / (interest + amortization)).


Hint
Net leverage = (debt − cash) / EBITDA. Coverage ratios divide EBITDA or cash flow by interest and other fixed charges.


**Answer:**


**(a) Net leverage:**
Net debt: 495M USD − 20M USD = 475M USD
Net leverage: 475M USD / 90M USD = **5.28×**


(Down from 5.5× gross leverage due to the cash holdings.)


**(b) Interest coverage:**
90M USD / 44M USD = **2.05×**


(Just above the 2× minimum that modern credit agreements typically require.)


**(c) Fixed-charge coverage:**
Assume tax = 21% × (75M USD − 44M USD interest) = 21% × 31M USD = 6.5M USD


FCCR: 90M USD / (44M USD + 4.15M USD + 5M USD + 6.5M USD) = 90M USD / 59.65M USD = **1.51×**


(Below the 1.75-2.0× typical minimum for healthy credits; reflects the high leverage at entry.)


**(d) Debt service coverage:**
75M USD / (44M USD + 4.15M USD) = 75M USD / 48.15M USD = **1.56×**


(Below the 1.75-2.0× typical minimum; the high interest burden is the constraint.)


**Implications:** Stellar is at the high end of leverage and the low end of coverage at LBO entry. The structure is workable because:


- Stellar's distribution business has relatively stable cash flows (60% industrial OEM customers with multi-year contracts).
- Pegasus's 215M USD equity provides asset cushion.
- The credit agreement is incurrence-only for years 1-2, providing operational flexibility.
- The expected deleveraging trajectory (free cash flow used for amortization, mandatory prepayments, and voluntary prepayments) brings leverage down over time.


The financial profile would be untenable for an investment-grade industrial expected to maintain coverage indefinitely. For a 5-year sponsored hold with a planned exit, the profile is acceptable, with the understanding that operating performance must improve to maintain coverage and to enable the exit.


**Q7.** A borrower has a 25% EBITDA add-back cap and reports 100M USD of unadjusted EBITDA. The borrower identifies the following adjustments:


- Stock-based compensation: 8M USD
- Restructuring charges (one-time): 5M USD
- Integration costs from an acquisition completed 6 months ago: 4M USD
- Estimated run-rate cost savings (achievable in 18 months): 12M USD
- Pro-forma acquired EBITDA synergies: 6M USD


Total proposed add-backs: 35M USD. Are these within the cap? If not, which add-backs should be retained (assume the borrower prioritizes the most-defensible items)?


Hint
The cap is on total add-backs. Sort by defensibility: non-cash items first, then realized one-time charges, then realized cost savings, then run-rate cost savings, then pro-forma synergies.


**Answer:**


Cap: 25% × 100M USD = 25M USD. Proposed total: 35M USD. Excess: 10M USD.


The borrower must reduce add-backs by 10M USD. Sort by defensibility (most to least):


1. Stock-based compensation: 8M USD (most defensible, clearly non-cash).
2. Restructuring charges (one-time): 5M USD (defensible, actually paid, one-time in nature).
3. Integration costs (recent acquisition): 4M USD (defensible, actually paid, related to integration).
4. Estimated run-rate cost savings (18-month): 12M USD (less defensible, projection-based, not yet realized).
5. Pro-forma acquired EBITDA synergies: 6M USD (least defensible, speculative).


Retain (by priority):


- Stock-based comp: 8M USD
- Restructuring charges: 5M USD
- Integration costs: 4M USD
- Subtotal: 17M USD


Remaining budget: 25M USD - 17M USD = 8M USD


Add: estimated run-rate cost savings, capped at 8M USD (instead of the proposed 12M USD). The borrower can defend 8M USD of run-rate savings if achievable within 18 months and supported by specific initiatives. The remaining 4M USD of cost savings is excluded.


Drop entirely: pro-forma acquired EBITDA synergies (6M USD).


Final adjusted EBITDA: 100M USD + 8M USD + 5M USD + 4M USD + 8M USD = 125M USD.


Adjusted EBITDA at 125M USD is 25M USD above unadjusted EBITDA — exactly at the 25% cap. The covenant calculation uses 125M USD; leverage at 495M USD debt = 3.96×, well below the 5.5× covenant.


**Lender's perspective:** the add-back cap is binding. The lender would scrutinize:


- Whether stock-based comp adjustments are legitimate (audit confirmed).
- Whether restructuring charges are one-time (not recurring).
- Whether integration costs relate to the named acquisition (not general operating expenses re-labeled).
- Whether run-rate cost savings have specific operational plans (memos, headcount actions, contractual changes).


If the lender disputes any add-back, the calculation would be re-done with the disputed amount excluded. The borrower's 125M USD adjusted EBITDA could drop to 115M USD or 110M USD depending on the disputes, raising the leverage ratio commensurately.


The discipline: the EBITDA add-back cap is the contractual mechanism limiting abuse, but the *quality* of the underlying add-backs is also subject to lender scrutiny. A borrower pushing the cap aggressively without operationally-defensible add-backs faces a lender challenge that may force a re-calculation.


**Q8.** Stellar's TLB carries SOFR + 475 bps with a 1% SOFR floor and 99.0 OID on a 7-year tenor. SOFR is currently 5.0%. (a) Compute the all-in cash coupon. (b) Compute the OID's annualized yield contribution assuming straight-line amortization. (c) Estimate the all-in yield to maturity (cash coupon + OID amortization). (d) If the loan is repaid at par at year 4 (early prepayment), what is the realized yield to the lender?


Hint
OID is the discount at issuance. Lender pays 99.0 and receives 100 at maturity, plus quarterly coupons in between. The 1% per dollar over 7 years is roughly 14 bps per year on a straight-line basis. Early prepayment accelerates the OID gain.


**Answer:**


(a) All-in cash coupon: SOFR 5.0% + 4.75% = **9.75%**.


(b) OID = 100 − 99.0 = 1.00 point. Straight-line amortization over 7 years: 1.00 / 7 = **14.3 bps per year**.


(c) All-in YTM ≈ 9.75% + 0.143% = **9.89%**. (A more precise IRR calculation gives a similar figure given the modest OID size.)


(d) At year-4 par prepayment, the lender receives the remaining 1.00 point of unaccreted OID at the prepayment date. Realized yield approximately: cash coupon 9.75% + accelerated OID over 4 years (1.00 / 4 = 25 bps) = **10.00%**.


The OID component is small but meaningful, and the call protection (typically 101 soft-call in year 1) plus accelerated OID recovery means the lender's realized yield rises modestly on early prepayment. This is one reason CLO managers tolerate prepayment risk on sponsored TLBs: the math is friendly to the lender.


**Q9.** Apply the J. Crew blocker analysis to Stellar Distribution. Stellar holds a portfolio of distribution-agreement IP (exclusive territory rights with industrial OEM customers) worth an estimated 80M USD. A standard J. Crew blocker in Stellar's TLB caps Unrestricted Subsidiary designation at 10% of consolidated EBITDA. Stellar's consolidated EBITDA is 90M USD. (a) What is the maximum EBITDA contribution that may be designated to an Unrestricted Subsidiary? (b) Could Stellar transfer the 80M USD IP portfolio to an Unrestricted Subsidiary under this constraint? (c) What additional protection would a 2024-vintage agreement typically add?


Hint
The cap is on EBITDA, not asset value. The IP itself does not generate EBITDA on its own; the operating business does. Modern blockers also restrict specific assets, not just totals.


**Answer:**


(a) Max EBITDA designation: 10% × 90M USD = **9M USD of EBITDA**.


(b) The 80M USD IP portfolio itself does not generate standalone EBITDA; it generates royalty income or is embedded in operating contracts. If the IP is transferred without the operating contracts, the recipient Unrestricted Subsidiary has assets but minimal EBITDA, and the 10% cap is not the binding constraint. The binding constraint is the **asset-transfer fair-value rule**: any transfer to a non-Loan Party requires fair-value compensation back to the Restricted Group. Stellar would have to pay 80M USD back to the Restricted Group, defeating the purpose of the J. Crew trapdoor.


(c) A 2024-vintage agreement typically adds:


- A **named-asset exclusion** carving out IP, brands, and distribution-agreement rights from Unrestricted Subsidiary transfers entirely.
- A **debt incurrence cap** at Unrestricted Subsidiaries that counts against the parent's restricted-payments basket.
- **Anti-double-dip language** preventing the Unrestricted Subsidiary from accessing the Restricted Group's collateral pool indirectly through inter-company arrangements.


The 10% EBITDA cap is the first line of defense; the named-asset exclusion and the fair-value rule are the actually-binding constraints in a J. Crew scenario.


**Q10.** A 2026-vintage TLB has the following ratchet provision: spread = SOFR + 475 bps at leverage above 5.0×; SOFR + 425 bps at 4.0-5.0×; SOFR + 375 bps below 4.0×. Stellar enters at 5.5× and projects deleveraging to 4.6× by year 3 and 3.8× by year 5. SOFR is assumed flat at 4.5%. Compute the all-in coupon at each leverage tier and the total interest expense for years 1, 3, and 5 on the 415M USD TLB (assume no amortization for simplicity). What is the total interest savings from the ratchet over the 5-year hold?


Hint
Walk through each year: identify the applicable tier, compute the all-in coupon, multiply by principal. Compare to a flat SOFR+475 baseline.


**Answer:**


Ratchet tier mapping:


- Year 1 (leverage 5.5×): SOFR + 475 = 4.5% + 4.75% = **9.25%**. Interest: 415M USD × 9.25% = **38.4M USD**.
- Year 3 (leverage 4.6×): SOFR + 425 = 4.5% + 4.25% = **8.75%**. Interest: 415M USD × 8.75% = **36.3M USD**.
- Year 5 (leverage 3.8×): SOFR + 375 = 4.5% + 3.75% = **8.25%**. Interest: 415M USD × 8.25% = **34.2M USD**.


Flat SOFR+475 baseline interest: 38.4M USD per year × 5 years = 192.0M USD.


Ratchet trajectory (years 1, 2 at 9.25%; year 3 at 8.75%; years 4, 5 at 8.25% — assuming deleveraging is monotonic):


- Years 1-2: 2 × 38.4M USD = 76.8M USD
- Year 3: 36.3M USD
- Years 4-5: 2 × 34.2M USD = 68.4M USD
- Total: **181.5M USD**


Savings from ratchet: 192.0M USD − 181.5M USD = **10.5M USD over 5 years**.


The ratchet is a real economic incentive: 10.5M USD of interest savings (about 2.5% of the original loan principal) for the borrower who deleverages on plan. It also aligns the lender's interest with the borrower's success: the lender accepts lower spread as credit risk falls, which is the rational pricing of a less-risky exposure.


### Think Deeper


**Q11.** Modern sponsored leveraged loans are predominantly incurrence-only. This structure provides borrowers with operational flexibility but reduces lender early-warning protection. In a stressed credit environment (e.g., the 2023-2026 LME wave), is this the correct equilibrium? What should change?


Hint
The current structure works in benign credit environments. The LME wave reveals stress in the structure. Should lenders demand maintenance covenants back? Should pricing reflect the structural risk more explicitly?


**Model answer (~200 words):**


The incurrence-only equilibrium reflects 2014-2022 benign credit conditions, when institutional buyers (CLOs, credit funds, BDCs) accepted structural risk in exchange for spread premium and operational efficiency. The 2023-2026 LME wave has revealed weaknesses: recovery rates on sponsored credits are running below the 50-65% historically projected, asymmetric information lets borrowers conceal deterioration until they take a triggering action, and J. Crew and Serta mechanics exploit incurrence-only flexibility in ways older agreements did not anticipate. Pure maintenance covenants would over-correct: they impose real operating costs (forced quarterly compliance management, deferred investment, conservative working-capital posture) that ultimately reduce collateral value. The reformist proposal gaining traction is a "modified incurrence" structure — incurrence-only for years 1-2 of the loan, then a single annual leverage test kicks in at year 3+. Stellar's TLB approximates this: incurrence-only early, a 5.5× maintenance test from year 3. The 2024+ vintage has paired this with tighter restricted-payments baskets, mandatory pro-rata anti-uptier language, and stronger J. Crew blockers. The right answer is not maintenance covenants for everyone; it is structural protection that scales with leverage and vintage stage, plus pricing that reflects realized recovery experience rather than 2014-era assumptions.


**What a strong answer includes:**


- Distinction between cyclical and structural causes of the current equilibrium
- Recognition that pure maintenance covenants impose real costs on borrower value (and thus collateral)
- Discussion of the modified incurrence structure as a middle path
- Specific reference to 2024+ vintage protections (J. Crew blockers, anti-uptier, RP baskets)
- Acknowledgment that pricing should reflect realized recovery data, not academic assumptions


**What a weak answer misses:**


- Treats covenant choice as a binary (maintenance vs incurrence) without exploring hybrids
- Ignores that incurrence-only delivered real benefits to borrowers and collateral values in 2014-2022
- Confuses pricing-side fixes (spread compensation) with structural-side fixes (covenant design)


**Q12.** A sponsor approaches you (the lead arranger) with a proposed 200M USD dividend recap on a portfolio company currently at 4.5× leverage. The recap would push leverage to 5.8×. The credit agreement's leverage covenant for restricted payments is 5.5×. Walk through the analysis you would conduct before agreeing to lead the financing.


Hint
The financing must comply with covenant constraints. If it doesn't comply, the financing requires amendment. Consider: lender willingness, fee economics, portfolio implications.


**Model answer (~200 words):**


The proposed recap breaches the 5.5× RP-basket covenant by 30 bps and requires lender consent. First, run the covenant arithmetic: at 200M USD, pro-forma leverage hits 5.8×; a 130M USD recap stays at 5.5× exactly without amendment. Second, stress-test the borrower's ability to carry 5.8× — trailing twelve-month EBITDA stability, interest coverage at the new leverage (must clear 2×), cash position, M&#x26;A pipeline, and cyclical exposure. A deteriorating EBITDA trajectory makes the recap value-destructive regardless of legal feasibility. Third, sound out the lender base: lenders with concentrated exposure may resist; CLOs with smaller positions may agree for fees. Recent operating quarters drive the politics. Fourth, design offsetting protections: a step-down covenant (5.8× for 12 months, then back to 5.5×), a 75% excess-cash-flow sweep until leverage normalizes, a 25-50 bp spread bump, and tighter reporting. Fifth, price the amendment (typically 50-100 bps on the 415M USD existing TLB, i.e. 2 USD-4M, paid by the sponsor) and the incremental debt issuance fee (1-2%). Finally, treat the decision as a portfolio decision: 5 USD-10M of fees on a borderline credit can destroy 50M USD of future deal flow if the credit later fails. Approve only if performance, sponsor reputation, and lender appetite all align.


**What a strong answer includes:**


- Explicit covenant arithmetic and the alternative of resizing the recap
- Borrower credit analysis (coverage, cash, cyclical position) at the new leverage
- Reading the lender base (CLO/credit-fund appetite, exposure concentration)
- Offsetting structural protections (step-down, ECF sweep, pricing bump)
- The portfolio/reputational lens for the lead arranger, not just the transaction fee


**What a weak answer misses:**


- Treats the covenant breach as a pure documentation problem rather than a credit decision
- Ignores that the recap can be resized to fit under the covenant
- Quotes amendment fees without naming who pays (the sponsor)
- Skips reputational and franchise implications for the arranger


**Q13.** Stellar's TLB is incurrence-only for years 1-2 with a 5.5× maintenance leverage covenant kicking in at year 3. A competing structure would have been a 6.0× leverage covenant maintained from day one (i.e., a looser maintenance covenant). From the lender's perspective, which structure provides better protection against credit deterioration? Argue both sides.


Hint
The incurrence-then-maintenance structure delays the trigger but sets it tighter when it does arrive. The day-one-maintenance structure provides immediate visibility but at a looser threshold. Think about *when* lender intervention matters most.


**Model answer (~200 words):**


The two structures embed different theories of credit deterioration. The incurrence-then-maintenance structure (Stellar's) assumes that early-year stress is dominated by integration noise and one-time charges, which would trigger spurious violations under a day-one covenant; by year 3, the integration window has closed and reported EBITDA approaches steady-state, so a tighter 5.5× test produces signal rather than noise. The day-one 6.0× structure assumes the opposite — that early-year deterioration is the most predictive signal of eventual default and that lenders need continuous visibility from closing, even if the threshold is loose. Empirically, the LME literature supports a middle position. Most LBO defaults occur in years 3-5, not years 1-2, because the integration noise hypothesis is largely correct. But the 6.0× day-one structure does catch the rare year-1 catastrophic failures (commodity-price collapses, customer bankruptcies, regulatory shocks) that the Stellar structure misses entirely. The strongest answer recognizes that the choice depends on industry: cyclical commodity-exposed credits should favor day-one maintenance even at a loose threshold; stable subscription or contracted-revenue credits like Stellar's distribution business can safely accept the incurrence-then-maintenance trade. The two structures are not strictly comparable on protection; they protect against different failure modes.


**What a strong answer includes:**


- Recognition that the structures differ in *when* the trigger fires, not just *how tight*
- The integration-noise hypothesis as the rationale for delayed maintenance
- Empirical observation that most LBO defaults cluster in years 3-5
- Industry-dependent answer: cyclical vs stable credits favor different structures
- The point that day-one-loose vs delayed-tight protect against different failure modes


**What a weak answer misses:**


- Picks one structure as universally superior without conditional reasoning
- Confuses tightness of the threshold with timing of the trigger
- Ignores the asymmetric failure modes (early catastrophic vs late deterioration)


**Q14.** The "available amount" basket in Stellar's credit agreement is built on the formula: 50% of consolidated net income from closing, plus equity contributions, plus net proceeds from asset sales not used for debt repayment. Pegasus Sponsor wants to dividend-recap 100M USD at year 3. Stellar's cumulative net income through year 3 is projected at 80M USD; no incremental equity has been contributed; 20M USD of asset-sale proceeds were retained. Is the recap permitted by the basket, ignoring other covenants? Discuss the trade-off the 50%-of-CNI rule embeds — why 50% and not 100%?


Hint
Compute the basket: 0.5 × cumulative CNI + equity contributions + retained asset sale proceeds. Compare to 100M USD. The 50% rule is a sharing arrangement: profits are split between debt paydown and equity payout.


**Model answer (~200 words):**


Available-amount basket at year 3: 0.5 × 80M USD + 0 USD equity + 20M USD asset sales = 40M USD + 20M USD = **60M USD**. The 100M USD recap is not permitted under the basket alone; Pegasus would need to either (i) wait until cumulative CNI reaches 160M USD, (ii) inject 40M USD of new equity to expand the basket dollar-for-dollar, or (iii) negotiate a basket amendment. The 50%-of-CNI rule embeds a structural sharing arrangement between debt and equity. At 100%, every dollar of profit could flow to the sponsor as a dividend, and debt would only deleverage through mandatory amortization and asset sales. At 0%, all profit would be locked in for the lender's benefit (effectively a 100% excess-cash-flow sweep), and equity would have no current return until full repayment. The 50% rule splits the difference: half of profits accrete to lender protection (cash on the balance sheet that can be used to pay down debt or absorb losses), half accumulate as equity-friendly basket capacity. Modern incurrence-only structures typically run the rule between 50% and 100% depending on credit quality and sponsor leverage. The 50% level is conservative and signals that the lender base demanded a meaningful share of the profit stream for cushion building.


**What a strong answer includes:**


- Correct basket computation and a clear "not permitted" conclusion
- The three alternatives Pegasus could pursue (wait, inject equity, amend)
- Framing the 50% rule as a *sharing* arrangement between debt and equity
- Comparison to the 0% and 100% endpoints to show the rule's economic content
- Recognition that the percentage is negotiated and signals credit quality


**What a weak answer misses:**


- Arithmetic error in the basket calculation
- Treats the 50% rule as a default rather than a negotiated outcome
- Misses that an equity injection can expand the basket dollar-for-dollar


## Chapter Summary


This chapter has taught the reader to read a leveraged-loan credit agreement.


Lenders evaluate borrowers across five dimensions: leverage (debt to EBITDA), interest coverage (EBITDA to interest), asset coverage (collateral to loan), cash-flow stability (qualitative by industry), and sponsor (for sponsored credits, the sponsor's track record and commitment).


The architecture of a TLB term sheet includes pricing (spread over benchmark, OID, floor), covenant package (incurrence-only or maintenance), negative covenants (liens, debt, restricted payments, investments, asset sales), EBITDA add-back framework, MFN protections, and sacred-rights provisions.


The modern shift from maintenance to incurrence-only covenants has provided borrowers with operational flexibility at the cost of lender early-warning protection. Recovery rates on incurrence-only credits are lower, but spread premiums during the holding period partly compensate. The structure is in equilibrium subject to credit-cycle conditions.


EBITDA add-backs game covenant calculations. The cap (typically 25% of unadjusted EBITDA in modern deals) limits abuse while accommodating legitimate operational adjustments. Aggressive add-backs (40%+ cap, with hypothetical cost savings and pro-forma synergies) manufacture covenant cushion that the underlying business cannot support.


The restricted-payments basket controls dividends, buybacks, and other equity-friendly distributions. The "available amount" mechanism builds the basket incrementally with consolidated net income. Sponsor-friendly structures provide more basket flexibility.


The J. Crew trapdoor and Serta uptier mechanics have shaped modern credit-agreement design. J. Crew blockers and anti-uptier provisions are increasingly standard in 2024+ vintage agreements. Chapter 20 develops the LME framework in full, including the 2024 court decisions that have reset uptier risk pricing.


Chapter 7 turns to equity and the issuer's going-public decision. Helix Therapeutics' four-way financing decision returns in detail. The contractual machinery of debt this chapter has established and the contractual machinery of preferred equity that Chapter 5 has established will recombine in Chapter 7's exploration of the IPO process, convertible-bond mechanics, dual-class share structures, royalty financings, and strategic partnerships.

© Socratopia — socratopia.app← PreviousTrade-Off Theory, Pecking Order, and the VC Cap TableNext →Equity, Convertibles, and the Issuer's Going-Public Decision•*Chapter 7 reassembles this debt machinery with Chapter 5's preferred-equity toolkit on Helix Therapeutics' four-way financing table. Want to guess which option the CFO actually picks before we open the board memo together?

Download FreeSocratopia · No reading required · No language barrier