# Chapter 8: Capital Budgeting in Practice


The conference room on the eighteenth floor of FleetMobil's headquarters, on a Tuesday morning in October, holds nine people. Around the table: the corp dev VP, the segment GM for process control &#x26; automation, the segment CFO, two analysts from the corp dev team, the head of strategic planning, the chief operating officer, the CFO, and the CEO. On the screen: the Capital Request Memo for Project Phoenix, a proposed 400 USD million expansion of FleetMobil's process-control segment into Vietnam.


The room is the company's Investment Committee meeting. The meeting occurs monthly. Today's agenda has three Capital Request Memos: a small bolt-on acquisition (65M USD), a manufacturing facility refurbishment (45M USD), and Project Phoenix. The first two will likely be approved with minimal discussion. The third, the Vietnam expansion, will consume 90 minutes.


Chapter 1 introduced Project Phoenix as the example of how discount-rate choices alter capital decisions. This chapter develops the surrounding framework: how real companies actually decide what to fund and what to reject. We will walk through the standard Capital Request Memo format, the IC process, sensitivity and scenario analysis, hurdle rates that diverge from WACC, and real options as the lens for decisions with embedded sequential choices.


The chapter's case studies: FleetMobil's Project Phoenix (option to expand) and Helix Therapeutics' Phase 3 program (option to abandon). Both teach how real options correct NPV's blindspots for decisions where the firm retains future choice.


The Three Chairs at the Table sidebar pits a corp dev VP, a CFO, and a business-unit GM against each other on the question of capital allocation between segments. The practitioner cameo walks through the FleetMobil corp dev VP preparing the Vietnam CRM.


## 8.1 The Capital Request Memo Format


The CRM is the standard document by which proposed capital projects are submitted to the IC for approval. Most large industrials have a standardized template. FleetMobil's template has eight sections.


**Section 1: Executive Summary (1 page).** Project name, requested capital, expected IRR, payback period, key strategic rationale, and IC recommendation. The first page contains the essential decision information.


**Section 2: Project Description (2-3 pages).** What the project is, why it is being proposed, what business unit it serves, where it sits in the firm's strategic plan. Includes physical description (for capital projects), strategic context, and competitive positioning.


**Section 3: Financial Analysis (3-5 pages).**


- Initial capital outlay schedule (year-by-year capital deployment).
- Projected revenue and operating cash flow (typically 10-year horizon plus terminal value).
- Sensitivity analysis (NPV and IRR at different WACC, different growth assumptions, different terminal multiples).
- Scenario analysis (base, upside, downside cases with specific assumption changes).
- Comparison to hurdle rate.


**Section 4: Strategic Rationale (2 pages).** Why this project fits the firm's strategy. Connection to recent acquisitions, geographic expansion plans, or capability development.


**Section 5: Risks (1-2 pages).** Specific risks identified by the corp dev team, plus mitigations. Operational, financial, regulatory, competitive risks. Distinguished from upside risks.


**Section 6: Integration Plan (1-2 pages, for M&#x26;A or post-investment integration).** Operational plan for the post-investment period. Specific milestones, integration team, expected synergies.


**Section 7: IC Recommendation (0.5 page).** The corp dev team's recommendation: approve, conditionally approve, defer, or reject. Brief rationale.


**Section 8: Appendices (variable).** Supporting documentation: comparable transactions, market data, organizational charts, contract drafts.


The CRM is the artifact of the decision. The decision itself is made in the IC meeting after debate. The CRM provides the analytical basis; the meeting provides the qualitative overlay.


## 8.2 Project Phoenix: The Vietnam Expansion


Project Phoenix is FleetMobil's proposed 400M USD expansion into Vietnam. The expansion would establish a new process-control manufacturing facility in Ho Chi Minh City, with capacity to serve emerging Southeast Asian markets and to export back to US/EU customers seeking diversified supply chain.


**Financial summary from the CRM:**


| Year | Capital Outlay | Revenue | Operating CF | Free CF |
|---|---|---|---|---|
| 1 | -120M USD | 0 USD | 0 USD | -120M USD |
| 2 | -180M USD | 0 USD | 0 USD | -180M USD |
| 3 | -100M USD | 40M USD | 5M USD | -95M USD |
| 4 | 0 USD | 120M USD | 24M USD | 24M USD |
| 5 | 0 USD | 200M USD | 52M USD | 52M USD |
| 6 | 0 USD | 250M USD | 68M USD | 68M USD |
| 7 | 0 USD | 290M USD | 82M USD | 82M USD |
| 8 | 0 USD | 320M USD | 92M USD | 92M USD |
| 9 | 0 USD | 340M USD | 98M USD | 98M USD |
| 10 | 0 USD | 360M USD | 105M USD | 105M USD |
| Terminal | 0 USD | 360M USD | 105M USD | 480M USD (8× FCF) |


Cumulative capital deployed: 400M USD.
Total free cash flow over 10 years plus terminal: ~1.13B USD.
NPV at 9.0% WACC: ~+140M USD (the explicit discount-factor build is in §8.7 Q5).
NPV at 12.0% emerging-markets hurdle: ~+60M USD.
IRR: ~13.5%.


**The corp dev team's recommendation:** Conditional approval. Conditions: (1) finalize land lease and Vietnamese government incentives package; (2) obtain commitment from at least two anchor customer contracts representing 80M USD+ of year-3 revenue; (3) achieve internal cost-benefit study confirming the projected cost structure.


The IC meeting reviews the CRM, debates the assumptions, and decides whether to approve.


## 8.3 The Investment Committee Process


The IC meeting is the place where capital allocation actually happens. The dynamics are as much political as analytical. At FleetMobil:


**Pre-meeting preparation (1-2 weeks):**


- CRM distributed to IC members 1 week in advance.
- Corp dev team holds informal walk-throughs with key IC members (CFO, COO, segment heads).
- Sensitivity analyses run on specific questions raised in the walk-throughs.
- Updated CRM circulated 2 days before meeting.


**The meeting (typically 60-90 minutes per major decision):**


1. *Project description* (10 minutes): segment GM presents the project rationale, strategic fit, and operational plan.


2. *Financial analysis* (15 minutes): corp dev VP walks through the financial projections, sensitivity, and scenario analysis. The CFO challenges assumptions.


3. *Risk discussion* (20-30 minutes): the most extensive section. IC members raise specific risks, customer concentration, regulatory exposure, competitive response, execution risk. The corp dev team's risk-mitigation responses are tested.


4. *Strategic positioning* (10 minutes): the CEO and COO weigh in on how the project fits the firm's broader strategy. Competitive landscape considerations.


5. *Capital allocation context* (10 minutes): what does approving this project mean for other projects in the pipeline? Is the project pipeline being optimized?


6. *Decision* (5-10 minutes): IC chair (typically the CFO at FleetMobil) calls for a vote. Approve, conditionally approve, defer, or reject.


For Project Phoenix specifically:


**Segment GM (Process Control):** "Vietnam is our largest growth opportunity over the next decade. Southeast Asian manufacturing demand is growing 8%+ annually. Existing US-based supply chains are increasingly seen as risky by major OEM customers. Our process-control products have a 25%+ market share in similar geographies (Japan, South Korea); we should have 15-20% share in Vietnam within 5 years if we execute well."


**Corp dev VP:** "The financial analysis supports the project at base case. NPV of 140M USD at corporate WACC; 60M USD at emerging-markets hurdle. IRR of 13.5%, above our 12% emerging-markets hurdle. Sensitivity: NPV remains positive at 13% hurdle (30M USD); turns negative at 14%+ hurdle. The project is robust at our standard hurdle but marginal at the upper-end stress hurdle."


**CFO:** "Three concerns. First, customer concentration. The base case projects 200M USD of year-5 revenue. The two anchor customers we're targeting represent 120M USD of that, 60% concentration. If we lose one anchor, year-5 revenue drops to 80M USD, and NPV turns negative. Second, currency exposure. The 10-year FCF stream is denominated in VND. Currency volatility could be material. Third, geopolitical risk. The US-Vietnam trade relationship has been volatile. If tariffs are imposed, our export-back-to-US strategy fails."


**Corp dev VP:** "On customer concentration: the conditions on approval (anchor customer contracts representing 80M USD+ of year-3 revenue) directly mitigate this. We won't proceed without the contracts.


"On currency: we plan to hedge the first 3 years of expected USD-denominated revenue and to negotiate local-currency contracts where possible. Long-term currency exposure is a real risk; our analysis stress-tests at 15-20% VND devaluation, where NPV drops to 40M USD, still positive.


"On geopolitical: this is the residual risk. We can't fully hedge it. Our analysis assumes baseline trade conditions; a 25% tariff would reduce export revenue by ~30M USD annually starting year 5, taking 200M USD+ out of NPV. The project becomes marginal under that scenario."


**COO:** "Our existing Vietnamese operations team has 18 people. They can support the new facility's design phase but cannot operate a 400M USD plant. We'd need to hire and train 250+ Vietnamese employees plus expatriate 8-10 senior managers from US. Hiring timeline is 18-24 months for the local team. This is execution risk, not financial risk."


**CEO:** "The strategic fit is strong. We've been talking about Southeast Asian expansion for 3 years. We've passed on three smaller opportunities. This is the right scale. My concern is the political-economy dimension. We're investing 400M USD in Vietnam at a moment when US politics is increasingly suspicious of foreign manufacturing. We need to brief the relevant Congressional offices, particularly our Senator's office, before announcement. We need to be clear that this expansion serves US strategic interest, diversifying away from China, rather than offshoring jobs."


**IC chair (CFO):** "I'm going to recommend conditional approval. Conditions: (1) anchor customer commitments by Q1 2026; (2) Vietnamese government incentives package finalized by Q2 2026; (3) updated geopolitical assessment briefing from external counsel by Q1 2026; (4) hiring plan validated with HR. Capital deployment subject to all conditions being met. Anyone disagree?"


The IC approves the conditional approval unanimously. Project Phoenix moves to the conditional-approval phase. The corp dev team will return to the IC in 6 months with updated information.


**The meeting's outcome:** the IC has used its time on the qualitative dimensions (concentration risk, geopolitical risk, execution risk) more than the quantitative dimensions (NPV, IRR). The numbers were the gate (the project must clear the financial bar). The conversation was about what the numbers don't capture. This is the actual pattern of IC decision-making in mature industrials.


## 8.4 Hurdle Rates vs WACC


Chapter 1 introduced the distinction between WACC and hurdle rate. Real companies typically apply hurdle rates that are 150-400bp above the corporate WACC. FleetMobil's hurdle-rate framework:


- *Corporate WACC*: 9.0% (computed at target capital structure).
- *Process control segment hurdle*: 11% (WACC + 200bp for normal projects).
- *Process control growth projects*: 12% (WACC + 300bp for new geographies or product extensions).
- *Process control emerging markets*: 12-13% (WACC + 300-400bp for emerging-market-specific projects).
- *Aerospace segment hurdle*: 12% (higher than process control due to higher cyclicality).
- *Aerospace growth projects*: 13% (WACC + 400bp).
- *Climate segment hurdle*: 10% (lower than process control due to higher cash-flow stability).
- *M&#x26;A projects*: typically 13-14% (WACC + 400-500bp for integration risk).


The premium above WACC reflects:


**Capital rationing.** FleetMobil has more positive-NPV projects than capital available. The hurdle rate forces projects to clear a higher bar so only the best survive.


**Forecast optimism correction.** Business-unit GMs are systematically optimistic in their projections. The hurdle rate corrects for this bias.


**Real options not in the model.** The firm's option to redeploy capital elsewhere has value that the hurdle rate prices implicitly.


**Distress and operational considerations.** The firm cannot afford to take on every positive-NPV project. The hurdle rate disciplines the pipeline.


The risk of using a *single* hurdle rate across all projects: the firm under-invests in high-risk-adjusted-return projects and over-invests in low-risk-adjusted-return projects. The disciplined approach is project-specific hurdle rates that reflect the project's risk profile.


For Project Phoenix, the IC applied the 12% emerging-markets hurdle. The NPV at 12% is 60M USD, positive but modest. The IC's qualitative considerations (concentration, geopolitical, execution risk) effectively raise the implicit hurdle further. The conditional approval is the IC's way of imposing additional risk mitigation rather than rejecting the project outright.


## 8.5 Sensitivity and Scenario Analysis


The CRM's financial section includes both sensitivity and scenario analysis. The two are distinct.


**Sensitivity analysis:** vary one assumption at a time while holding others constant. Measures the project's exposure to each specific assumption.


Example for Project Phoenix:


- NPV at WACC 8%: +185M USD
- NPV at WACC 9%: +140M USD
- NPV at WACC 10%: +100M USD
- NPV at WACC 11%: +78M USD
- NPV at WACC 12%: +60M USD


The sensitivity table reveals: 100bp WACC change moves NPV by approximately 50M USD. The project is robust at standard WACC; marginal at hurdle WACC.


Other one-way sensitivities (year-5 revenue):


- 200M USD revenue: NPV +140M USD
- 150M USD revenue: NPV +44M USD
- 100M USD revenue: NPV -44M USD


The 25% revenue decline (from 200M USD to 150M USD) reduces NPV by ~96M USD. The project is sensitive to revenue assumptions.


**Scenario analysis:** vary multiple assumptions together to create distinct scenarios.


Example for Project Phoenix:


- *Base case*: 200M USD year-5 revenue; 26% EBITDA margin; 14% tax rate; WACC 9%. NPV +140M USD.
- *Upside*: 250M USD year-5 revenue; 28% margin; 14% tax; WACC 9%. NPV +245M USD.
- *Downside*: 150M USD year-5 revenue; 24% margin; 16% tax; WACC 9%. NPV +35M USD.
- *Severe downside (concentration loss)*: 80M USD year-5 revenue; 22% margin; 16% tax; WACC 9%. NPV -53M USD.
- *Severe downside (tariff)*: 200M USD revenue but -30M USD annual export loss; 24% margin; WACC 9%. NPV -26M USD.


The scenarios reveal the project's full risk profile. The severe downside scenarios are negative-NPV; the IC's conditional approval directly mitigates these scenarios.


Sensitivity and scenario analysis together provide the IC with the analytical basis for the decision. Neither replaces the qualitative discussion; both inform it.


## 8.6 Real Options — Decision-Tree Treatment


We have referenced real options throughout (Chapter 1's reading trail, Chapter 4's growth-option mention). Here we develop them in detail for capital budgeting.


A *real option* is the firm's right (but not obligation) to take a future action contingent on information revealed later. Real options arise when:


- The firm makes an initial investment that creates a future opportunity (option to expand).
- The firm makes an investment that can be halted if results disappoint (option to abandon).
- The firm has the flexibility to switch between alternative strategies (option to switch).


NPV calculations implicitly assume a *static* decision: the firm commits to the project today and proceeds regardless of what happens. Real options recognize that the firm retains *future choice* at decision points, which is itself valuable.


### 8.6.1 Option to expand — Project Phoenix


Project Phoenix has an embedded option to expand. The initial 400M USD investment establishes the Vietnamese manufacturing presence. If the operation succeeds, FleetMobil can deploy additional capital (estimated 250M USD) to expand to Vietnamese-domestic plus broader Southeast Asian production. The expansion option is valuable because:


- The firm only commits the expansion capital if the initial operation succeeds (revealing favorable market response).
- The expansion's expected NPV is meaningful (~80M-120M USD based on internal analysis) if exercised in the favorable scenario.
- The option is worth more than zero even though it is not in the base-case NPV.


**Decision-tree treatment:**


Year 1: Invest 400M USD in Project Phoenix.
Year 3-4: Observe initial market response.


- *Favorable response* (probability 40%): Year 5 revenue tracks above 250M USD. NPV of expansion option (additional 250M USD investment yielding additional 300M USD+ of NPV) = 300M USD.
- *Base response* (probability 40%): Year 5 revenue ~200M USD. Expansion is marginal; NPV of expansion option = 50M USD.
- *Disappointing response* (probability 20%): Year 5 revenue ~150M USD or less. Expansion is unattractive; option not exercised; NPV = 0 USD.


Expected value of expansion option: $0.40 \times 300M USD + 0.40 \times 50M USD + 0.20 \times 0 USD = 120M USD + 20M USD + 0 USD = 140M USD$
The real-options framework therefore *adds* 140M USD to Project Phoenix's expected NPV. The base-case NPV of 140M USD plus the option value of 140M USD = 280M USD total expected value.


This adjustment changes the IC discussion. Project Phoenix is more valuable than the static NPV suggests because of the embedded expansion option. The IC should weight the option value, not just the static NPV.


### 8.6.2 Option to abandon — Helix Phase 3


Helix Therapeutics' Phase 3 oncology candidate has an embedded option to abandon. After Phase 3 interim readout (occurring at month 12), Helix can either:


- Continue to full Phase 3 readout and commercialization (additional 80M USD investment).
- Abandon the program if interim results are disappointing (saving the 80M USD).


The static NPV of the Phase 3 program (per Q7 of Chapter 1) is approximately 516M USD (under success) or -139M USD (under failure), probability-weighted to 287M USD expected NPV.


The abandonment option *reduces* the downside. If interim readout is disappointing (probability 25% conditional on getting to interim), Helix can abandon and save 80M USD. The abandonment-option NPV: $0.25 \times 80M USD = 20M USD$
**Decision-tree treatment:**


Year 1-2: Invest 100M USD in Phase 3 trial setup and early enrollment.
Month 12: Interim readout.


- *Strong positive results* (probability 30%): high confidence in success; full investment justified.
- *Modest positive results* (probability 45%): proceed with adjustments; consider partnering for commercialization.
- *Negative interim results* (probability 25%): abandon; save the remaining 80M USD of trial costs plus avoid commercialization expense.


The abandonment option saves expected value: $0.25 \times (80M USD + \text{commercialization avoidance}) = 20M USD+$
The two derivations agree: the saved-capital calculation here (0.25 USD × 80M USD = 20M USD) and the expected-NPV differential developed in Q7 (306M USD − 287M USD = 19M USD) converge once rounding in the discount factors is accounted for. They are two routes to the same answer.


Combined with the base case: Helix's Phase 3 program with the abandonment option has higher expected NPV than the static NPV calculation suggests, because the downside is bounded by the option.


### 8.6.3 The general framework


Real options matter when:


- The project has sequential investment phases (not a single one-time commitment).
- Future information will reveal valuable information about success probability.
- The firm retains the choice to expand, abandon, switch, or otherwise modify the strategy based on revealed information.


Real options do *not* matter when:


- The project is fully committed at the initial decision (no future flexibility).
- Future information will not be available in time to modify the strategy.
- The firm's flexibility to act on new information is constrained by external factors (contractual commitments, regulatory constraints, capital availability).


The discipline: identify the *decision points* in the project's life. At each decision point, quantify the firm's optionality and the value of that optionality. Add the optionality value to the static NPV.


For most large capital projects, the optionality value is 10-30% of the static NPV — not trivial but not transformational. For projects with high uncertainty and meaningful decision flexibility, optionality can be 50%+ of the static NPV.


### 8.6.4 What the chapter does NOT cover


This chapter treats real options through decision-tree and sensitivity-table frameworks. The more rigorous treatment using stochastic calculus (Black-Scholes for financial options, similar adaptations for real options) is Volume 4 territory and is not covered here.


The decision-tree treatment is sufficient for most capital-budgeting applications. It captures the qualitative insight (the firm has future choice that has value) and provides a quantitative estimate that is good-enough for IC purposes. The stochastic-calculus treatment provides more precision in specific contexts (especially when continuous decision-making is required) but is rarely the marginal value-add for typical capital-budgeting decisions.


## 8.7 Three Chairs at the Table — Capital Allocation Across Segments


(Assigned cast: Corp dev VP / CFO / business-unit GM.)


The conference room at FleetMobil, on a quarterly capital allocation review. Three speakers: Linda, the corp dev VP; Marcus, the FleetMobil CFO; and Steve, the GM of the aerospace segment.


**Marcus (CFO):** "Capital allocation is the firm's highest-leverage decision. We have 1.8B USD of capital available for deployment over the next 3 years (combining organic investment, M&#x26;A, dividends, buybacks). The distribution across segments is the question."


**Linda (Corp dev VP):** "The 3-year capital plan currently breaks down as: process control 35% (630M USD), aerospace 25% (450M USD), climate 20% (360M USD), corporate 10% (180M USD for shared infrastructure), and M&#x26;A 10% (180M USD, currently unallocated by segment). The split reflects the segments' relative EBITDA contributions: process control 40%, aerospace 30%, climate 30%."


**Steve (Aerospace GM):** "I want to push back on the 25% allocation for aerospace. Our segment is at 30% of EBITDA and generating 40% of incremental EBITDA growth in the trailing 24 months. Why is capital allocation at 25% if we're generating disproportionate growth? We should be at 30-35% of capital."


**Marcus:** "Steve, your incremental EBITDA growth has been strong, no dispute. But your incremental ROIC is below corporate average. Process control's incremental ROIC is 18%; aerospace's is 14%. The capital allocation should follow ROIC, not EBITDA contribution."


**Steve:** "The lower ROIC reflects the heavier investment we've been making in capacity expansion. That's lumpy. Once the new line is at full utilization, ROIC normalizes to 17-18%."


**Linda:** "We've heard that argument from aerospace for 3 quarters now. The data hasn't supported it yet. Maybe the new line will hit its targets; maybe it won't. We need to see the data before increasing allocation."


**Steve:** "What about the Latin American expansion opportunity? We've identified two specific opportunities: Brazil aerospace components MRO and Mexican manufacturing for the AeroJet 250 program. Each requires 80 USD-120M of capital. Combined NPV: ~80M USD at the segment hurdle of 13%. If we don't fund them in this 3-year cycle, we lose the windows."


**Marcus:** "Steve, that's a good question. Linda, what's our position on the Latin American aerospace opportunities?"


**Linda:** "We've reviewed both. The Brazil MRO project clears 13% hurdle by 35M USD of NPV. The Mexico manufacturing project clears 13% hurdle by 50M USD of NPV. Both are within our risk tolerance. The question is: where do we find the capital? If we approve both, we need to either (a) defer something else in aerospace, (b) shift capital from another segment, or (c) increase overall capital allocation to aerospace at the expense of returns to shareholders."


**Marcus:** "I'd consider (b). Climate is generating 30% of EBITDA but only consuming 20% of capital. Their incremental ROIC is 16%, below process control's 18% but above aerospace's 14%. Climate has more capital allocation than they probably need; we could shift 80 USD-120M from climate to aerospace for Latin America."


**Steve:** "I'd accept that."


**Linda:** "I need to validate with climate's GM that the proposed reallocation doesn't damage their growth trajectory. Their 20% allocation funds three planned projects: a US capacity expansion (150M USD), a European acquisition target (100M USD), and an R&#x26;D investment for next-generation products (110M USD). Reducing by 80 USD-120M means killing one of those. The R&#x26;D investment is the most flexible (we can defer 6-12 months); the European acquisition is the most strategic (window is closing); the US expansion is the most certain.


"If we cut 80M USD from R&#x26;D investment (defer 9 months), climate moves to ~17% allocation and the impact is just timing on R&#x26;D milestones. That's the easiest reallocation. We'd be cutting 4% of climate's 3-year capital to fund the Latin American aerospace opportunities. Both segments are within their hurdle rates; the reallocation reflects incremental ROIC priorities."


**Marcus:** "I'd approve that reallocation. Linda, schedule a conversation with climate's GM. Steve, you should formally submit CRMs for the Brazilian MRO and Mexican manufacturing within 30 days, conditional on the climate reallocation being agreed."


**Steve:** "Done. Thank you."


The meeting moves to the next agenda item.


**Lessons from the discussion:**


1. *Capital allocation is contested*: business-unit GMs naturally argue for more capital for their segments. The corp dev team's role is to be the honest broker, evaluating opportunities across segments on consistent ROIC and risk metrics.


2. *ROIC > EBITDA contribution as allocation metric*: capital should follow incremental ROIC, not just EBITDA contribution. A segment generating high EBITDA at low incremental ROIC should not receive disproportionate capital.


3. *Reallocation is normal*: capital allocation is reviewed quarterly and adjusted based on opportunities and segment performance. Segments accept reductions if the firm's overall allocation is rational.


4. *The hurdle is the gate*: every project must clear its segment hurdle rate. Above-hurdle projects compete on incremental ROIC. Below-hurdle projects are rejected regardless of segment.


5. *Real options inform allocation*: a segment with significant near-term opportunities (Latin America aerospace) has higher option value than a segment with stable but slower growth. Capital allocation can shift toward the higher-option-value segment.


The Cascade campaign (introduced Chapter 4, developing through Chapter 9) targets FleetMobil's overall capital allocation. Cascade argues that FleetMobil should reduce growth capital (because incremental ROIC is below cost of equity) and return more capital to shareholders. Chapter 9 develops the activist intervention in detail.


## 8.8 From the Desk — FleetMobil's Corp Dev VP Preparing the CRM


(Cameo format M. Anchor artifact: the CRM template for the Vietnam plant; sensitivity analysis.)


*Voice note on Linda: where David in Ch 2 marks his decade by the deals he killed, Linda marks hers by the *qualitative dimensions* she discovered the IC cared about and the deal model did not. Her standing private list — never written down, only kept in her head — is the 11 qualitative dimensions she has seen kill otherwise-quant-approved deals. She will, when relaxed, recite them in the order she encountered them rather than alphabetical: "customer concentration" (the Permian deal), "founder-CEO retirement timing" (the family-business deal), "IC bandwidth in Q4" (the November deal), and so on. The qualitative-dimension catalog, recited in chronological-discovery order, is the voice tell.*


The document on the corp dev VP's desk, 8 weeks before the IC meeting, is a Microsoft Word document titled `Project_Phoenix_CRM_v17.docx`. Linda has been working on Project Phoenix for 18 months, including 9 months of detailed financial modeling and risk assessment.


The current draft includes the standard 8-section structure (per §8.1), with each section refined through multiple rounds of review with the segment GM, the segment CFO, the head of strategic planning, and Linda's internal team of 4 analysts.


**The financial analysis section (Section 3) contains:**


- Base case NPV and IRR computation with detailed cash flow breakdowns.
- Sensitivity analysis: NPV at WACC 8-12%; NPV at year-5 revenue 100M-300M USD; NPV at year-10 terminal multiple 6-10× FCF.
- Scenario analysis: base, upside, downside, severe downside (concentration), severe downside (tariff).
- Comparison to the 12% emerging-markets hurdle rate.
- Real-options analysis: decision-tree treatment of the expansion option in years 5-7.


**The risk section (Section 5) lists:**


- Customer concentration risk (top 2 customers = 60% of year-5 revenue; mitigation: anchor customer contracts as approval condition).
- Currency risk (10-year VND exposure; mitigation: hedging program for first 3 years, local-currency contracts where possible).
- Geopolitical risk (US-Vietnam trade relationship volatility; mitigation: external counsel briefing, congressional engagement).
- Execution risk (hiring 250+ employees in 18 months; mitigation: HR scaling plan, retention bonuses for key local hires).
- Competitive response risk (incumbents may increase capacity; mitigation: speed-to-market advantage from being first major Western competitor in this product category).


**Linda's reflection on preparing the CRM:**


"Preparing this CRM has been the most analytically complex project I've worked on in 14 years at FleetMobil. The Vietnam expansion is the firm's largest single capital commitment in a decade: significantly larger than typical bolt-on acquisitions, in a new geography, with new customers, new regulatory regime, new workforce, new currency. Every section of the analysis required cross-functional input.


"The financial modeling alone took 3 months. We built a base case from bottom-up customer interviews, top-down market sizing, and competitor benchmarks. We built the sensitivity grid to test which assumptions move the answer most. We built the scenario analysis to capture the worst-case outcomes.


"The risk section was where I spent the most time on qualitative judgment. The financial numbers told us the project is moderately attractive at our standard hurdle. The risk discussion told us the project is high-risk: concentration, currency, geopolitical, execution. The mitigation strategies in the CRM are not afterthoughts; they are the difference between a project we should approve and a project we should not approve.


"My recommendation in the CRM (Section 7) is 'conditional approval,' which is the most analytically honest recommendation. We can't approve unconditionally; the risks are too elevated. We can't reject; the strategic opportunity is too significant. We approve conditional on specific risk mitigations that, if achieved, reduce the risk profile to acceptable. If the conditions are not met, the project does not proceed.


"The IC will debate this for 90 minutes. I'll be prepared to defend every number in the model. I'll also be prepared to acknowledge that the IC's qualitative discussion may identify issues we haven't fully considered. That's the value of the IC process. The CRM is the analytical basis; the IC is the qualitative overlay; the decision is the synthesis.


"This is my 47th major CRM in 14 years. I've seen every approval and rejection pattern. I've seen projects approved that should have been rejected (where the qualitative concerns were waved away) and projects rejected that should have been approved (where the qualitative concerns were over-weighted). The IC chair (CFO) is the one who keeps the process honest. If she's good (and Marcus is very good), the IC's decisions are mostly right. If she's not good, the firm's capital allocation drifts toward whatever the loudest segment GM wants."


The CRM is presented at the IC. Conditional approval is granted (per §8.3). Project Phoenix proceeds to the conditions phase. In 6 months, the corp dev team will return with updated information; the IC will make the final approval or rejection decision then.


## 8.9 Chapter Synthesis


Five things the reader can now answer.


**What is the standard Capital Request Memo (CRM) format?** Executive summary, project description, financial analysis, strategic rationale, risks, integration plan (for M&#x26;A), IC recommendation, appendices. The CRM is the artifact; the IC meeting is the decision.


**How does the IC process actually work?** Pre-meeting preparation (1-2 weeks). The meeting (60-90 minutes for major decisions): project description, financial analysis, risk discussion, strategic positioning, capital allocation context, decision. The qualitative discussion (risks, strategy, competing opportunities) typically dominates the quantitative discussion (NPV, IRR).


**Why do firms use hurdle rates higher than WACC?** Capital rationing (more positive-NPV projects than capital); forecast optimism correction; real options not in the model; distress and operational considerations. A single hurdle rate across all projects is suboptimal; project-specific hurdles by segment, geography, and risk profile are the discipline.


**What is the difference between sensitivity and scenario analysis?** Sensitivity varies one assumption at a time. Scenario analysis varies multiple assumptions together to create distinct scenarios. Both inform the IC discussion; neither replaces it.


**How do real options correct NPV's blindspots?** NPV implicitly assumes a static decision; the firm commits today regardless of future information. Real options recognize that the firm retains future choice at decision points (expand, abandon, switch, defer). The optionality value adds to the static NPV. For Project Phoenix, the option to expand adds ~140M USD to the static NPV of 140M USD. For Helix Phase 3, the option to abandon bounds the downside.


Chapter 9 turns to capital allocation at the firm level: Buffett's five-bucket framework, the activist's intervention, and the EPS-linked compensation distortions. Cascade Partners' escalation on FleetMobil moves from the Chapter 4 13D filing to the Chapter 9 public letter demanding 4B USD of accelerated buybacks. The capital-allocation conversation across the firm is the synthesis question.


## 8.10 Exercises


### Concept Check


**Q1.** Why do firms typically apply hurdle rates higher than WACC? Identify three specific reasons.


Hint
WACC reflects the firm's marginal cost of capital. Hurdle rates reflect operational discipline above the cost-of-capital threshold.


**Answer:** Three reasons:


1. **Capital rationing**: firms have more positive-NPV projects than they can fund. The hurdle rate forces projects to clear a higher bar so only the best survive.


2. **Forecast optimism correction**: business-unit projections systematically overestimate revenues and underestimate costs. The hurdle rate provides a margin of safety against this bias.


3. **Real-options pricing**: the firm's option to deploy capital elsewhere has value not captured in static NPV. The hurdle rate prices this option implicitly.


Other reasons sometimes cited:


- Distress and operational considerations (the firm cannot afford to take every positive-NPV project).
- Risk premium for specific project characteristics (new geography, new product, integration risk).


**Q2.** Distinguish sensitivity analysis from scenario analysis. Provide an example of each for Project Phoenix.


Hint
Sensitivity: one variable at a time. Scenario: multiple variables together.


**Answer:**


*Sensitivity analysis* varies one assumption while holding others constant. Example for Project Phoenix:


NPV vs WACC:


- WACC 8%: NPV +185M USD
- WACC 9%: NPV +140M USD
- WACC 10%: NPV +100M USD
- WACC 11%: NPV +78M USD
- WACC 12%: NPV +60M USD


This shows how sensitive NPV is to the WACC assumption alone. A 100bp WACC increase reduces NPV by approximately 40 USD-50M.


*Scenario analysis* varies multiple assumptions together to capture distinct outcome scenarios. Example for Project Phoenix:


- *Base case*: 200M USD year-5 revenue; 26% EBITDA margin; 14% tax rate; WACC 9%. NPV +140M USD.
- *Upside*: 250M USD year-5 revenue; 28% margin; 14% tax; WACC 9%. NPV +245M USD.
- *Downside*: 150M USD year-5 revenue; 24% margin; 16% tax; WACC 9%. NPV +35M USD.
- *Severe downside (tariff)*: 200M USD revenue but -30M USD annual export loss; 24% margin; 16% tax; WACC 9%. NPV -26M USD.


Scenario analysis captures the joint movement of multiple variables. Sensitivity isolates each variable's contribution. Both are useful; both should be in the CRM.


**Q3.** Explain how the option to expand changes Project Phoenix's expected value. Why does the expansion option not appear in the static NPV calculation?


Hint
Static NPV assumes the firm proceeds without future modifications. Real options recognize the firm's choice to deploy additional capital if conditions are favorable.


**Answer:**


The static NPV calculation for Project Phoenix assumes:


- The firm invests 400M USD in the initial Vietnamese facility.
- The firm operates the facility for 10 years per the projection.
- The firm does not add capacity, change strategy, or make additional investments.


The real-options framing recognizes that the firm retains *future choice* at year 5-7 based on the operation's success. If the operation is performing well, the firm can deploy additional capital (~250M USD) to expand. If the operation is disappointing, no expansion. The expansion option is valuable because:


- The firm only commits the expansion capital in the favorable scenario.
- The expansion's expected NPV in the favorable scenario is meaningful (300M USD+ of additional NPV).
- The option costs nothing to acquire (it is created by the initial investment).


Expected value of expansion option (per §8.6.1):


$E[\text{option}] = 0.40 \times 300M USD + 0.40 \times 50M USD + 0.20 \times 0 USD = 140M USD$← PreviousEquity, Convertibles, and the Issuer's Going-Public DecisionNext →Capital Allocation: The CEO's Hardest Job•*Phoenix's expansion option adds roughly $140M on top of the static NPV. Chapter 9 zooms out to the firm level, where Cascade's 14-page public letter puts FleetMobil's entire capital allocation on trial — want to read it together?

Download FreeSocratopia · No reading required · No language barrier