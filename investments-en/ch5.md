# Chapter 5: Tactical Asset Allocation and the Allocator's Mental Model


State Teachers' tactical allocation team produces a 200-word memo every Friday afternoon. The memo follows a fixed format. Top line: a single proposed tactical tilt (overweight or underweight an asset class relative to SAA, plus a magnitude in 25-basis-point increments). Second paragraph: the rationale for the tilt, in three sentences. Third paragraph: the kill criteria, meaning the specific conditions under which the tilt would be reversed or terminated. Fourth paragraph: the time horizon, sized at 3-12 months. Fifth paragraph: the consultation history: who else on the team agreed, who disagreed, who recused.


The memo is sent to the CIO, the consultant, and four members of the IC. It is logged in a permanent record. If the IC approves at its monthly meeting, the tilt is implemented. If the kill criteria fire before the IC meeting, the tilt is held pending the IC review. Tilts that are held but not yet approved cap at 50 basis points.


This Friday's memo, dated three weeks before the September IC meeting, proposes a 50bp overweight of TIPS within the bond sleeve, funded by a corresponding underweight of intermediate-duration nominal Treasuries. The rationale paragraph: "Real yields on 10-year TIPS at 2.4% are near the historical 70th percentile of post-2003 distribution. Breakeven inflation at 2.35% suggests market is pricing roughly target inflation, despite recent labor-market data suggesting potential supply-side upside surprise. The relative cheapness of TIPS at current breakevens, combined with elevated risk of upside-inflation surprise, supports a modest overweight."


The kill criteria paragraph: "Unwind the tilt if: (a) real yields fall below 1.5% (the lower bound of recent range, signaling Fed accommodation); (b) breakeven inflation widens beyond 2.7% (the tilt's thesis is then in the price); (c) PCE inflation prints two consecutive months below 2.2% (signaling demand-side weakening that compresses inflation expectations across both sides of the spread)."


The memo's last paragraph notes that the team's macroeconomist disagreed: she views breakevens as already adequately compensating for the labor-market risk and prefers a neutral position. The lead PM and the head of fixed income concur with the overweight; the macro researcher's dissent is noted. The CIO's role is to bring the disagreement to the IC, present both arguments, and let the IC vote.


This is what tactical asset allocation looks like in disciplined institutional practice. It is not market timing in the speculative sense. It is structured, modest deviation from the strategic policy under explicit rules, with documented kill criteria and recorded dissents. The discipline is the point, much more than the tilt magnitude.


## 5.1 What TAA is and is not


**Tactical asset allocation** is the systematic, rule-governed deviation from strategic allocation in response to current market conditions, valuation signals, or regime-conditional views.


It is not market timing in the casual sense. It is not "stocks will rally next quarter, let's add equity exposure." It is "valuation-based, multi-signal, risk-budgeted tilts within explicit bounds, with documented entry and exit conditions."


The distinction matters because TAA-as-discipline produces different outcomes from TAA-as-speculation. TAA-as-discipline contributes modest, occasionally meaningful, generally non-disastrous incremental return. TAA-as-speculation generates large bets, occasional wins, frequent losses, and the structural inability to defend the framework when the bets go wrong.


### The structural case for TAA


If markets were perfectly efficient and prices always equaled fundamental value, there would be no case for TAA: the static SAA would be optimal in every state. TAA exists because markets exhibit persistent valuation-based predictability over horizons of 3-10 years.


The empirical regularities that support TAA:


- **Mean reversion in equity valuations.** Cyclically-adjusted P/E ratios (CAPE) and similar valuation measures revert toward long-run averages over decade-plus horizons. High CAPE periods are followed by lower-than-average returns; low CAPE periods are followed by higher-than-average returns. The predictive power is modest at the 1-year horizon and meaningful at the 10-year horizon.


- **Carry across currencies and asset classes.** High-yielding assets and currencies systematically outperform low-yielding ones over moderate horizons. The Koijen-Moskowitz-Pedersen-Vrugt 2018 paper extended this insight across multiple asset classes (Chapter 16).


- **Trend.** Asset classes that have outperformed over the trailing 6-12 months continue to outperform for a period. This is the momentum factor extended to asset-class scale; trend-following CTAs harvest it.


- **Spread relationships.** Credit spreads, term premia, and value spreads exhibit cyclicality that statisticians and economists can identify ex post. Spreading positions across these relationships generates returns when the spread compresses (mean-reversion) or widens further (trend).


None of these regularities is large enough that a static TAA program would consistently beat passive SAA. All are large enough that disciplined TAA can add 50-150 basis points per year in expected return, with substantial period-by-period variation.


### The lookback bias problem


The empirical evidence for TAA strategies almost universally comes from backtests on historical data. Every empirical TAA framework has been chosen, refined, and validated against the same historical periods. This creates a selection problem: the strategies that survive into published form are those that happened to work in the historical sample. Strategies that did not work were discarded.


The result: published TAA backtests systematically overstate forward-looking returns. This is the lookback-bias problem, and Chapter 22 will treat it rigorously as part of the replication-crisis discussion. For now, the operational point: a TAA framework that produced 8% annual alpha in a 30-year backtest is more likely to produce 2-3% alpha forward than 8%. The realistic expected return is much lower than the backtest suggests.


This is why disciplined TAA programs:


- Size their tilts modestly (typically 50-200 basis points around SAA targets, not 10+ percentage points).
- Use multiple independent signals rather than a single signal.
- Specify kill criteria ex ante so positions can be unwound when conditions change.
- Document the rationale and dissent so the framework can be re-evaluated periodically.
- Accept that some tilts will fail; the program's success is measured over many tilts and many years, not single bets.


## 5.2 Valuation-based TAA


The most rigorous TAA framework is valuation-based. The intuition: when an asset class is expensive (high CAPE, low forward yield, narrow spread), forward returns are lower than the average; when an asset class is cheap, forward returns are higher. The TAA program tilts away from expensive asset classes toward cheap ones.


### GMO and Research Affiliates


Jeremy Grantham's GMO and Rob Arnott's Research Affiliates have been the most influential public practitioners of valuation-based TAA. Both publish 7-year forecasts of asset-class returns based on current valuations.


GMO's framework: for each asset class, compute current valuation (CAPE for equities, real yield for bonds, current yield for credit). Forecast 7-year return as the long-run average minus a partial mean-reversion correction (current valuation reverts partway toward long-run mean over 7 years). Combine with current cash flow (dividend yield, coupon, etc.) and an estimate of margin growth (for equities).


The framework has produced systematically below-consensus equity forecasts since the late 2010s, when CAPE rose above its long-run average. GMO has been "wrong" in the sense that equities have continued to outperform their CAPE-implied forward returns; GMO would argue it has been "early" in the sense that the eventual mean-reversion is coming.


This timing question (is GMO wrong, or just early?) is the central operational risk of valuation-based TAA. The strategy can be right about the eventual outcome and wrong about the path. In the meantime, the institution implementing it underperforms passive 60/40, and the IC may lose confidence in the framework before the eventual payoff arrives.


### AQR's value-based asset allocation


Cliff Asness and AQR have a related but more diversified framework. Rather than a single valuation signal per asset class, AQR uses multiple signals (CAPE plus other equity-valuation metrics, real yield plus term-structure metrics for bonds, etc.) and combines them through factor-style optimization. The framework is less directional than GMO: AQR tends to recommend modest tilts of 1-3 percentage points around SAA, not 10+ point shifts.


AQR's approach has been more durable in the post-2017 environment, partly because of the smaller tilt sizes and partly because the multi-signal approach prevents over-reliance on any single metric. AQR has also been transparent about the post-publication decay of value-based strategies; the firm acknowledges that the value premium has compressed and adjusts position sizing accordingly.


### Applied to State Teachers


State Teachers' tactical team uses a framework similar in spirit to AQR's. The team produces monthly valuation scorecards for each asset class:


- US equities: CAPE, P/E, P/B, dividend yield, earnings yield gap vs Treasuries
- International equities: same metrics, plus PEG ratios and economic-cycle-stage indicators
- US bonds: real 10-yr yield, term premium estimates, breakeven inflation
- Credit: option-adjusted spreads vs IG and HY, peer rolls
- Commodities: roll yield and inventory-vs-demand metrics
- Real estate: cap rate vs Treasury yield spread, vacancy trends


Each metric is scored as percentile of post-2003 distribution. The composite score across metrics produces a single "valuation signal" per asset class on a -2 to +2 scale (where -2 is most expensive, +2 is cheapest).


The tactical tilt is then a small function of the composite score, with a maximum tilt size set by the IPS (typically 2.5 percentage points around SAA per asset class). The tactical signal in any given month is small; tilts accumulate to material magnitude only when multiple signals align in the same direction.


The team's actual TAA contribution to fund returns over a 10-year horizon has averaged approximately +30bp per year, with two years of negative contribution and one year of -100bp (the 2022 TIPS overweight that did not pay off as the team expected). The +30bp per year is modest in absolute terms but is incremental to the SAA return, which is the primary driver. Over a decade, +30bp is meaningful in compound terms (870M USD on a 28B USD fund).


## 5.3 The kill criteria discipline


The single most important discipline of TAA is the specification of kill criteria, the conditions under which a tilt is reversed or terminated.


Why kill criteria matter so much:


1. **They force the analyst to think about what would falsify the thesis.** A tilt with no kill criteria is a thesis that can never be wrong. Kill criteria force articulation of the conditions under which the analyst would admit error.


2. **They constrain the analyst's behavioral biases.** The most common TAA failure is averaging down into losing tilts ("the thesis is still right, the position has just gotten more attractive at the lower price"). Pre-specified kill criteria prevent this: when the criteria fire, the tilt unwinds regardless of how the analyst feels about it.


3. **They provide governance discipline.** The IC can review the kill criteria and assess whether they are reasonable. If the kill criteria are too loose, the IC pushes back. If they are too tight, the analyst will need to defend why early termination is appropriate.


4. **They enable performance evaluation.** A tilt that fired its kill criteria and unwound at a small loss is a successful application of risk discipline. A tilt that lost money because the kill criteria were ignored is a failure of process, not of analysis.


### Kill criteria categories


Effective kill criteria fall into three categories:


**Price-based.** Specific levels at which the position unwinds. "Unwind if S&#x26;P 500 falls 8% from entry." "Unwind if EUR/USD breaks below 1.05." These are mechanical; they require no judgment to apply.


**Spread-based.** Specific spread or valuation levels. "Unwind if HY OAS widens beyond 800bp." "Unwind if breakeven inflation widens beyond 2.7%." These require monitoring the underlying spread metric but are still mechanical.


**Event-based.** Specific events that change the thesis. "Unwind if Federal Reserve restarts QE." "Unwind if consumer confidence falls below 70." These require judgment because the "event" must be interpreted, but they are still ex ante specified.


Bad kill criteria, the kind that should be edited before approval, are vague ("unwind if the thesis no longer holds"), self-referential ("unwind if the tilt loses 100bp"), or based on the analyst's discretion alone ("unwind if I change my mind"). Each of these defeats the discipline.


### Capital constraint kill criteria


A separate kill criterion category that institutional TAA programs use: capital-driven. "Unwind if cumulative loss across active tactical positions exceeds 200bp of fund AUM." This is a portfolio-level cap on tactical book risk, distinct from the per-tilt criteria.


Most institutional TAA programs operate with both per-tilt kill criteria (specific to each position) and book-level caps (specific to the overall TAA program). The book-level cap prevents the program from accumulating multiple correlated tilts that produce a larger-than-intended portfolio risk.


## 5.4 Why most TAA programs fail


The empirical evidence on institutional TAA has been mixed. Many programs have failed to add value over their lifetime. The reasons recur across failures.


**Position size too large.** Programs that tilt 10+ percentage points around SAA produce large losses when wrong and large wins when right. Over a long history with imperfect signals, the losses tend to dominate the wins in cumulative terms, especially when accompanied by behavioral biases that compound losses.


**Single-signal reliance.** Programs that rely on one valuation metric (CAPE only, real yield only) are subject to the failure mode of that single signal. Multi-signal programs are more robust because the signals partially offset.


**Forgotten cost of being early.** A correct directional view that is early by 2-3 years can produce cumulative underperformance that destroys the political viability of the program. GMO's CAPE-based equity calls have been "right" in the eventual sense but have cost their institutional clients substantial opportunity cost in the meantime.


**Behavioral biases.** Averaging down, anchoring on entry prices, refusal to admit error, narrative-driven decision-making. These are universal human tendencies that disciplined process is supposed to constrain. When the process is loose, the tendencies take over.


**Selection bias in success stories.** The TAA programs we hear about are the ones that worked. Survivorship bias is real. Surveying public-facing institutional CIOs about their TAA contributions is misleading; the CIOs whose TAA programs failed are not the ones presenting at conferences.


The institutional TAA programs that have worked over multi-decade horizons share characteristics: disciplined process, modest tilt sizes, multi-signal frameworks, documented kill criteria, ongoing post-mortems, and the political will to defend the framework during periods of underperformance. These are not characteristics that emerge naturally; they are built deliberately and reinforced over time.


## 5.5 From the desk: a 200-word tilt memo


The State Teachers tactical PM, Carlos Reyes, files the following memo on a Friday afternoon in mid-October:


> **TACTICAL TILT MEMO**
> Date: 2026-10-16
> Submitter: C. Reyes, Tactical Allocation
> Proposed tilt: **+50bp TIPS, -50bp Intermediate Treasury** within the LDI sleeve
> Tilt size: 50bp of fund AUM (within 2.5pp IPS per-asset-class cap)
> Effective: pending IC approval at November meeting


> **Rationale.** 10-year TIPS real yield is 2.4%, 70th percentile of post-2003 distribution. Breakeven inflation is 2.35%, at long-run target. Recent labor-market data shows wage growth running 4.1% YoY (above the trend consistent with 2% inflation) and unit labor costs accelerating in the past two quarters. The mismatch between elevated labor costs and benign market-implied inflation creates an asymmetric setup: limited downside from current TIPS valuations, meaningful upside if inflation expectations rerate higher. The substitution from nominal Treasuries maintains overall duration coverage while improving inflation-conditional payoff.


> **Kill criteria.** Unwind if any one of: (a) real yields fall below 1.5%; (b) breakeven inflation widens beyond 2.7%; (c) two consecutive PCE prints below 2.2%; (d) cumulative position loss exceeds 75bp.


> **Time horizon.** 9-12 months. If thesis has not played out by Q4 2027 and none of the kill criteria has fired, reassess for rotation.


> **Dissent.** Macroeconomist S. Patel disagrees; views breakevens as adequately pricing labor risk. No other dissents.


The memo is 198 words, just under the 200-word ceiling. It is precise about magnitude, rationale, kill criteria, horizon, and dissent. The CIO receives it that afternoon, forwards it to the consultant and four IC members. The macroeconomist's dissent will be discussed at the IC meeting; she will present her counterargument in approximately three minutes.


This is the operational discipline of TAA. Every Friday, every proposed tilt, every kill criterion, and every dissent are documented, archived, and available for performance review. The CIO can pull the file in two years and read it: did the thesis hold? Did the kill criteria fire appropriately? Was the macroeconomist's dissent prophetic or contrarian-for-its-own-sake? Each archived tilt becomes a data point in the framework's own evaluation.


After three years and forty tilts, the team has a tilt-level performance database that reveals patterns. The tilts that worked best had three specific characteristics: multi-signal alignment (5+ of 8 metrics pointing the same direction), modest tilt sizing (under 100bp), and clear kill criteria that did not fire mid-thesis. The tilts that failed shared characteristics: single-signal driven, sized to maximum allowed, and with kill criteria that the team rationalized away when they fired.


This kind of meta-analysis of the TAA program itself is what mature institutional TAA looks like. It is rare. Most programs do not maintain rigorous archives, do not perform systematic post-mortems, and therefore do not learn from their own history. The programs that do, like the discipline at this State Teachers desk, separate themselves over decades.


## 5.6 The allocator's mental model


Stepping back from the specifics of TAA, what is the broader allocator's mental model?


An institutional allocator manages capital with several layers operating simultaneously:


**Strategic layer.** The SAA, set with multi-year discipline, encoding long-horizon risk-return preferences and liability structure. Reviewed annually; changed deliberately.


**Tactical layer.** Modest, rule-governed deviations from SAA based on valuation signals and regime indicators. Reviewed monthly or quarterly; changed within explicit limits.


**Risk-management layer.** Real-time monitoring of portfolio risk against the IPS and against board-level constraints. Reviewed daily; triggers de-risking action when limits breach.


**Operational layer.** Manager selection, rebalancing discipline, cash management, performance attribution. Reviewed continuously.


Each layer has its own decision rights, its own time horizon, and its own discipline. The allocator's mental model is not "make good decisions"; it is "operate each layer with its own appropriate discipline, recognize when the layers conflict, and resolve the conflicts through documented governance."


The most common failure is confusing the layers. The strategic layer gets pulled into tactical thinking when boards over-respond to recent performance. The tactical layer gets pulled into risk-management territory when bad tilts accumulate without explicit risk-budget caps. The risk-management layer gets pulled into strategic territory when crisis-time decisions override the IPS without due process. Each conflation produces worse outcomes.


The discipline: keep the layers separate. The annual SAA review is for strategic; the monthly TAA meeting is for tactical; the daily risk dashboard is for risk; the rebalancing protocol is for operational. Each meeting has its own agenda; each decision has its own decision-maker. The IPS specifies the boundaries.


This separation of layers is the central organizational principle of institutional asset management. It is invisible to most observers because the work happens in the document trails and meeting cadences rather than in headline numbers. But it is the discipline that distinguishes professional institutional management from amateur.


## 5.7 The Allocator's Apprenticeship


How does this change what an allocator does with capital?


**First**, separate the SAA decision from the TAA decision and from the risk-management decision. Each has its own decision rights, its own time horizon, and its own evaluation framework. Conflating them undermines all three.


**Second**, for TAA, size positions modestly and use multi-signal frameworks. Single-signal tactical bets are speculation, not TAA. Multi-signal frameworks with modest position sizing are the institutional standard.


**Third**, specify kill criteria for every tactical position before entering it. The kill criteria are the discipline that constrains behavioral bias and forces explicit articulation of what would falsify the thesis.


**Fourth**, maintain a tactical archive with rigorous post-mortems. Every tilt becomes a data point. After enough data points, the framework's own performance can be evaluated. Most TAA programs do not do this; the ones that do separate themselves over decades.


**Fifth**, accept that TAA contributes modestly to total return. The 30-50bp per year that mature institutional TAA programs achieve is meaningful in compound terms but is small relative to the SAA and the manager-selection contributions. Treat TAA as one of three or four contributors to alpha, not the dominant one.


**Sixth**, defend the framework during periods of TAA underperformance. The political durability of the framework is at least as important as the technical quality of the signals. A framework that gets shut down after two bad years cannot deliver its long-run value.


## 5.8 Where this chapter feeds the rest of the book


This chapter sits between Chapter 4 (SAA) and the asset-class deep dives that follow. The tactical-allocation logic returns in Chapter 9 (active vs passive), Chapter 16 (cross-asset Carry), Chapter 20 (portfolio construction with views), and Chapter 22 (backtesting honesty, where the tactical-strategy backtests are subject to the same replication-crisis discipline as factor backtests).


The single sentence to carry forward from Chapter 5: *TAA is rule-governed deviation from SAA with documented kill criteria, not market timing in the speculative sense*.


## 5.X Exercises


### Concept Check


**Q1.** Why does GMO's valuation-based TAA framework produce sustained periods of underperformance even when the framework is "right" about long-run mean reversion?


Hint
What is the difference between being right about the eventual outcome and being right about the path?


**Answer:** Valuation-based TAA frameworks like GMO's bet on mean reversion of valuation metrics (CAPE, real yields, spreads) toward long-run averages. The mean reversion happens, eventually, but over decade-plus horizons that are longer than the political and behavioral capacity of most institutional investors to sustain.


When CAPE rises to 30 (long-run average around 17), the GMO framework would have called equities expensive and forecast below-average forward returns. But CAPE could stay at 30 for 5+ years before reverting, during which equities continue to compound at near-historical rates. An institution that reduced equity allocation based on the GMO call would underperform passive 60/40 over those years.


The framework is "right" about the eventual mean reversion (CAPE has reverted from 30+ to 17 multiple times in history) but "early" in the sense that the timing is unpredictable. The institution implementing the call bears the opportunity cost during the wait.


The deeper issue: post-1980 cycles in U.S. equity have featured longer-than-historical periods of elevated CAPE, possibly because of structural changes in the economy (more intangible-heavy businesses with higher sustainable margins), possibly because of monetary policy regimes that have favored equity multiples. If the long-run CAPE mean has shifted upward, then frameworks calibrated to the pre-1980 mean are systematically wrong about what "expensive" means.


The operational implication: valuation-based TAA must be sized modestly, signaled by multiple indicators, and accompanied by the political will to defend the framework during periods when it underperforms. Programs that lack the political durability shut down before the eventual mean reversion arrives, and the institution gives up on the framework just before it would have paid off.


**Q2.** A TAA team proposes a tilt with kill criterion "unwind if the thesis no longer holds." What is wrong with this kill criterion, and how should it be edited?


Hint
What makes a kill criterion mechanical and enforceable?


**Answer:** "Unwind if the thesis no longer holds" is not a kill criterion in any operational sense. It is a tautology: the position is held while the analyst believes in it and unwound when they don't. The criterion provides no constraint on the analyst's behavior and no discipline that can be enforced externally.


The problems:


1. **Not mechanical.** A useful kill criterion can be checked by reading the market data. "Unwind if real yields fall below 1.5%" is mechanical. "Unwind if the thesis no longer holds" requires judgment.


2. **Subject to motivated reasoning.** The analyst who is wrong about a position will rationalize away most evidence against it. "The position is down 200bp, but the underlying thesis is still intact — the market is just being irrational temporarily." This is not a kill criterion working; it is a kill criterion failing because it depends on the analyst.


3. **Not auditable.** A governance review of the TAA program asks: did kill criteria fire when they should have? With "thesis no longer holds," there is no objective standard to audit.


How to edit:


The right approach is to articulate, ex ante, three or four specific conditions that would falsify the thesis:


- A price-based criterion (specific level at which position unwinds).
- A spread or valuation criterion (specific level of the underlying signal at which position unwinds).
- An event-based criterion (specific event that changes the thesis).
- A loss-based criterion (cumulative position loss at which position unwinds regardless).


For example, if the original thesis was "TIPS are cheap because breakevens are too low given labor-cost pressure," the kill criteria might be:


- Unwind if breakeven inflation widens beyond 2.7% (thesis is in the price)
- Unwind if real yields fall below 1.5% (Fed accommodation has changed regime)
- Unwind if two consecutive PCE prints come in below 2.2% (labor-cost story has faltered)
- Unwind if position loss exceeds 75bp (book-level risk discipline)


Any one of these firing unwinds the position. The criteria are mechanical, auditable, and pre-specified. The analyst's discretion is constrained.


**Q3.** Why do multi-signal TAA frameworks tend to outperform single-signal frameworks on a forward-looking basis?


Hint
What is the risk of a single-signal framework when the chosen signal is noisy or has changed in its predictive power?


**Answer:** Multi-signal frameworks have several advantages over single-signal frameworks:


1. **Diversification across signal noise.** Each valuation signal is noisy: it has measurement error, predictive imprecision, and regime-dependent reliability. Averaging across multiple signals reduces idiosyncratic noise in the composite, leaving signal that is more reliably forward-predictive.


2. **Robustness to signal-specific regime changes.** A single signal may lose its predictive power if the underlying market structure changes. CAPE has been less predictive of 7-year returns in the post-2010 period than in earlier decades, possibly because the cyclical earnings adjustment misses the structural margin expansion of intangible-heavy businesses. A multi-signal framework that included CAPE alongside several other valuation metrics would have continued to function when CAPE alone weakened.


3. **Smaller signal-specific position sizing.** A multi-signal framework that requires alignment of 5+ of 8 signals before tilting confers natural discipline on position sizing. Tilts only happen when the signal "vote" is meaningfully one-sided; mediocre signals produce smaller tilts. The framework self-regulates.


4. **Less vulnerable to data mining.** A framework that uses multiple signals chosen for different reasons is harder to retrofit to historical data than a single signal chosen because it produced the best backtest. The forward-looking performance is closer to expectations.


5. **Easier political defense.** A multi-signal framework that is currently bearish can be defended on multiple grounds. A single-signal framework that is bearish can only be defended on that single signal, which is exposed if it fails.


The cost of multi-signal frameworks is operational complexity: more data inputs, more computation, and more debate about how to combine signals. Most institutional TAA programs accept this cost because the diversification benefits are real.


The deeper point: TAA is the application of statistical-learning principles to asset allocation. The ensemble-of-models intuition that has driven modern machine learning is the same intuition that makes multi-signal TAA superior to single-signal TAA. The principle is general: averaging across many imperfect predictors produces a more reliable composite than reliance on any single predictor.


**Q4.** Why are tactical tilts typically capped at small magnitudes (50-250 basis points) rather than allowed to grow into large positions when conviction is high?


Hint
What is the cost of being wrong with a large tilt versus a small tilt? What does "conviction is high" tell us?


**Answer:** Three reasons:


1. **Loss magnitude under wrong views.** A 50bp tilt that goes wrong by 20% costs 10bp of fund AUM. A 500bp tilt that goes wrong by 20% costs 100bp, fully 10× as much. The asymmetric cost of being wrong with large versus small tilts is the central reason for size caps. Even high-conviction tilts can be wrong, and the cost of catastrophic wrong tilts overwhelms the benefit of large right tilts in cumulative terms.


2. **Conviction is a poor signal.** Behavioral finance has demonstrated that subjective conviction is a weak predictor of trade outcomes. Analysts feel highly confident about positions that are not statistically more likely to succeed. Sizing tilts by conviction therefore amplifies the wrong dimension. Sizing tilts by the *amount of confluent signal* (5 of 8 indicators pointing the same way) is a more rigorous discipline.


3. **Compounding effects on framework viability.** A single 500bp tilt that loses 100bp can shut down a TAA program for years (political damage, framework loss of confidence, IC pulls back the program). A 50bp tilt that loses 10bp is a learning experience, not a catastrophe. The framework's political durability requires keeping position sizes within the range where individual mistakes do not threaten the program.


4. **Risk-budget integration.** A TAA program's tilts contribute to overall portfolio risk. Large TAA tilts can push the fund's overall risk beyond the IPS-approved bounds. Size caps ensure the TAA program operates within its share of the risk budget, leaving room for SAA-driven risk and manager-selection-driven risk.


The institutional standard for TAA position sizes (50-250bp per asset class, with overall TAA book limits around 200-400bp) reflects all of these considerations. Programs that operate outside this range — either much smaller (the TAA is not meaningful) or much larger (the TAA is essentially the SAA), typically have governance problems.


### Application Problems


**Q1.** Magnolia's tactical allocation team proposes a 250bp overweight of emerging-market equities, funded by a corresponding underweight of US equities, on the rationale that EM CAPE is 12 (40th percentile) while US CAPE is 32 (95th percentile). Construct a multi-signal evaluation of this tilt.


Hint
What other valuation signals exist for EM vs US? What economic-cycle indicators matter?


**Answer:**


Multi-signal evaluation:


**Valuation signals (all current; 40th percentile = cheap, 95th percentile = expensive):**


- EM equity CAPE: 12 [cheap]
- EM equity dividend yield: 3.1% (60th percentile vs US 1.7%) [slightly cheap]
- EM equity earnings yield gap vs Treasury: 4.5% (50th percentile) [modest]
- US equity CAPE: 32 [very expensive]
- US equity dividend yield: 1.7% (10th percentile) [expensive]
- US equity earnings yield gap vs Treasury: 1.2% (25th percentile) [expensive]


Valuation composite: clearly favors EM. 5 of 6 valuation signals point toward EM overweight.


**Cyclical and regime indicators:**


- US dollar trade-weighted level: 95th percentile of recent decade [expensive] (means EM currencies cheap, supports EM thesis)
- EM economic momentum (Citi Surprise Index): -0.5 standard deviation: economic data missing expectations
- EM political risk indicator (composite of EIU and others): 60th percentile (elevated risk vs trend)
- China-specific risk: 75th percentile (geopolitical, real estate, deflation)
- EM corporate earnings revisions: -0.2 (modestly negative)


Cyclical composite: mixed. Currency favors EM. Economic momentum is negative. Political and China risk are elevated.


**Trend indicators:**


- EM equity trailing 12-month return: -3% (negative)
- US equity trailing 12-month return: +18% (very positive)
- EM-US relative trailing 12-month: -21% (strongly mean-reverting setup)


Trend composite: ambivalent. The mean-reversion case is supportive of EM (large relative drawdown over the trailing year). The momentum case argues against EM (negative absolute returns indicate continued weakness).


**Composite evaluation:**


The valuation case for EM overweight is clear and strong. Multiple valuation signals align. The cyclical case is mixed: currency supports the tilt, but economic momentum and political risk do not. Trend is ambivalent.


For a 250bp tilt (the maximum allowed per asset class), the multi-signal alignment is only partial. A more disciplined position would be a smaller tilt (100-150bp) given the cyclical headwinds, or a tilt held in reserve until the cyclical and trend signals also align.


**Kill criteria for the tilt:**


- Unwind if EM CAPE rises above 20 (thesis is in the price)
- Unwind if US CAPE falls below 22 (thesis is in the price from the other side)
- Unwind if USD trade-weighted falls below 92 (currency support has reversed)
- Unwind if China-specific risk indicator falls below 60th percentile (China headline risk has abated, but typically takes a clear catalyst such as Taiwan resolution or a US-China trade agreement)
- Unwind if cumulative position loss exceeds 100bp (book-level risk discipline)


**Time horizon:** 18-24 months. Valuation-based mean reversion of large CAPE differentials typically plays out over 2-5 years, but the 250bp tilt size and the kill criteria limit the downside if the thesis remains delayed.


**Recommended action:** approve a 150bp tilt (smaller than proposed) with the above kill criteria; revisit for potential size increase if cyclical and trend indicators improve over the next 6 months.


**Q2.** Helios Capital's volatility pod proposes a tactical short-volatility position in 30-day SPX variance swaps on the rationale that the implied-vol VIX term structure has gone into significant contango (1-month VIX 12, 3-month VIX 18). The pod argues this contango is "rich" and worth shorting. Evaluate using the TAA discipline.


Hint
What is the contango "saying" about the market? What are the kill criteria for a short-vol position?


**Answer:** The contango (1-month VIX at 12 vs 3-month VIX at 18) is the market's pricing of higher expected volatility in the future relative to the near term. The shape can reflect:


1. **Anticipated event risk.** Specific upcoming events (earnings season, central bank meeting, election, geopolitical resolution) increase implied vol for the period that includes them but not the period before them.


2. **Mean-reversion expectations.** The market may believe current realized vol is unusually low and is "due" to mean-revert higher.


3. **Term-structure premium.** Longer-dated vol typically trades at a premium to shorter-dated vol because of greater uncertainty over longer horizons. The "premium" can be 1-3 vol points in normal conditions; 6 vol points (12 vs 18) is materially larger than typical.


The short-vol thesis: short the 3-month variance swap (paying 18-vol on the short side; collecting realized vol on the long side). If realized vol over the 3-month period averages below 18, the position pays off. If realized vol comes in above 18 (the contango proved right, vol did rise), the position loses.


**Evaluation:**


**Signal alignment:**


- VIX absolute level: 12-18 is below long-run average (around 18 over the post-1990 period). Implied vols are not especially elevated; the contango is the unusual feature.
- VIX skew: needs separate analysis. If skew is also elevated, the term structure may be reflecting tail risk.
- VVIX (vol of vol): would need to be checked. Elevated VVIX suggests the market is uncertain about its own vol forecasts.
- Recent realized vol: if recent realized has been very low (8-10), the contango may be partly mean-reversion-driven.


**Risk of short vol:**


Short volatility is famously asymmetric: the position earns modest premia in normal conditions and produces catastrophic losses in tail events. The 2018 "vol-mageddon" (the sudden market spike on February 5, 2018) and the 2020 COVID drop demonstrated this. Short-vol positions are not "free money" even when the term structure looks rich: they are bets on the absence of tail events.


**Position sizing:**


For Helios's vol pod, the position size depends on:


- The pod's risk budget allocation (typically constrained by VaR contribution)
- The expected payoff: if the contango compresses by 2 vol points over the 3-month period (vol curve flattens to 14-16), the position earns roughly 2 vol points × notional × vega
- The tail risk: a 2008-style or COVID-style event would produce vol prints of 60+, an instantaneous loss of 40+ vol points


A reasonable position size is constrained by the tail-risk loss. If the pod's VaR contribution cannot exceed 5% of fund risk budget, and the tail scenario implies a 40-vol-point loss, the maximum notional is calculable from the VaR framework.


**Kill criteria:**


- Unwind if VIX rises above 25 (vol regime is shifting; thesis becoming wrong)
- Unwind if VVIX rises above 100 (vol-of-vol is signaling regime change)
- Unwind if realized vol exceeds 18 (the implied was right, thesis is wrong)
- Unwind if cumulative position loss exceeds the pod's pre-allocated risk-budget consumption for this tilt
- Unwind if a specific tail-trigger event occurs (Fed emergency action, large credit event)


**Recommended action:**


Approve the short-vol position with disciplined sizing (10-15% of vol pod's risk budget, not larger) and aggressive kill criteria. The contango is rich but the asymmetric tail risk argues for modest sizing. Hard-coded kill criteria are mandatory because short-vol is the canonical position where behavioral biases cause analysts to hold through losses, hoping for mean reversion.


**Q3.** An Apex Wealth client portfolio is overweight technology stocks by 8 percentage points relative to a 45% public equity benchmark (so 53% in stocks, of which technology is overweight). The Apex PM proposes a tactical tilt to reduce the technology overweight to 4 percentage points. Walk through the considerations.


Hint
What is the IPS-permitted range for the equity tilt? What are the tax implications of reducing technology exposure for a UHNW client?


**Answer:**


**Considerations:**


**IPS constraints:** Apex's IPS for the typical 50-100M USD household likely specifies a public equity allocation range (e.g., 40-50%) with sub-allocations including a sector tilt range. If technology is permitted to be ±10 percentage points around the benchmark technology weight, the 8-point overweight is within range but at the upper end. The IPS may also specify maximum single-sector exposure (e.g., no sector more than 40% of equity).


**Tax considerations:** This is the dominant consideration for a UHNW client. Reducing the technology overweight by selling positions realizes capital gains. If the positions were held for the post-tax-loss-harvest cycle (typically the harvest cycle is 12-18 months), the gains are likely long-term and taxed at 23.8% (federal LTCG plus NIIT) plus state. For a 200M USD household with 20M USD of technology overweight, reducing to 5M USD overweight implies selling 15M USD in technology. At an average tax basis of 5M USD, this implies 10M USD of gains, 2.4M USD in federal taxes plus state. The tax cost is meaningful and must be weighed against the rationale for reducing the overweight.


**Direct indexing benefits:** If the technology exposure is held through direct indexing (rather than through ETFs), the position can be reduced by selling individual high-basis names while keeping low-basis names. This reduces the realized gain. Direct indexing also provides flexibility to harvest losses elsewhere to offset technology gains.


**The thesis for reduction:**


- Technology overvaluation (US tech CAPE multiples elevated, Mag-7 concentration risk)
- Idiosyncratic regulatory risk (antitrust, AI regulation, China decoupling)
- Concentration risk in the household's overall wealth picture (if the founder has substantial concentrated holdings in their former employer)


**Alternative actions:**


1. **Don't reduce.** Maintain the overweight and accept the concentration risk. Recommended if the household has long-horizon conviction in technology and the tax cost is prohibitive.


2. **Reduce via harvesting other gains.** Find offsetting losses in the rest of the portfolio (low-basis legacy positions trading at losses, fixed-income positions trading below par from rate moves). Use the losses to offset the technology gains. Reduces tax cost but requires having the offsetting losses available.


3. **Reduce gradually over multiple tax years.** Spread the realization over 3-4 years to manage the tax bracket. Reduces tax cost but the technology overweight persists for years before reaching target.


4. **Use protective puts on the position.** Buy out-of-the-money puts on technology ETFs to hedge tail risk without selling. Maintains the position and basis, adds modest downside protection. Reduces vega exposure to tech but costs 0.5-1.5% per year in premium.


5. **Donate appreciated technology positions to the client's foundation or DAF.** Removes the position from the portfolio at fair value (avoiding the capital gains tax) and generates a charitable deduction. Beneficial for clients with charitable intent.


6. **Engage in a Roth conversion or estate-planning move involving the technology positions.** Specific to client's broader financial planning.


**Recommended action:**


The Apex PM should bring this to the client's quarterly IPS review with three or four specific options, costed for both expected return impact and tax cost. The decision is the client's, not the PM's: the PM provides analysis and recommendation, the client chooses among the alternatives.


If the client is charitably inclined, option (5) is structurally superior. If not, option (2) followed by gradual rebalancing is often the best balance of risk reduction and tax efficiency. Option (4) protective puts is appropriate if the client has high conviction but wants tail protection. Option (1) maintaining the overweight is appropriate if the household has high conviction and the position is consistent with the long-horizon view.


This is the difference between institutional TAA and UHNW TAA: institutional TAA is purely about asset allocation; UHNW TAA must always integrate tax management as a primary consideration, often dominant.


### Think Deeper


**Q1.** Discuss whether tactical asset allocation can survive in a world of efficient markets. Even if markets are not perfectly efficient, what conditions would need to hold for TAA to contribute consistent value over many decades?


**Discussion:** In a perfectly efficient market, all information is reflected in prices. Forward-looking returns are constant across asset classes after adjustment for risk. Tactical deviations from the strategic allocation cannot add value, because the strategic allocation already encodes the optimal trade-off. TAA in this world is pure noise (sometimes lucky, sometimes unlucky) with zero expected value.


But markets are not perfectly efficient. They exhibit several persistent regularities:


1. **Valuation-based mean reversion.** CAPE-like metrics predict 7-10 year forward returns at a modest but non-zero level. The R-squared is small (10-20%) but the slope is meaningful for long-horizon institutional investors.


2. **Cross-asset carry premium.** Higher-yielding assets and currencies systematically outperform lower-yielding ones over moderate horizons, even after risk adjustment.


3. **Trend or momentum at the asset-class level.** Asset classes that have outperformed over the trailing 6-12 months continue to outperform for a period.


4. **Risk-on/risk-off cyclicality.** Periods of high cross-asset correlation alternate with periods of low correlation. Regime-conditional positioning can outperform unconditional positioning.


These regularities are not large enough to support speculative trading, but they are large enough to support disciplined TAA at the 30-100bp per year level of contribution.


For TAA to contribute consistently over many decades, several conditions must hold:


**First**, the underlying market regularities must persist. If, for example, the value premium has been arbitraged away (which the post-2007 evidence suggests at least partially), then frameworks dependent on it must be reduced or replaced. The investor must remain alert to which empirical regularities are still alive.


**Second**, the institutional capacity to defend the framework must be maintained. TAA produces years of underperformance during which the political will to defend the framework is tested. Programs that get shut down during these periods fail to capture the eventual mean-reversion payoff. The political durability is at least as important as the technical quality.


**Third**, position sizing must be disciplined. The historical performance of TAA programs has been damaged more by individual large losing tilts than by sustained mediocre results. Position sizing caps (50-250bp per tilt) prevent catastrophic individual losses.


**Fourth**, the framework must update with the evolving evidence. The post-2007 changes in factor returns (HML decline, momentum compression, BAB compression) imply that frameworks heavily reliant on these factors must be revised. Static frameworks die slowly. Adaptive frameworks survive.


The honest summary: TAA can contribute consistent value over decades only with disciplined process, modest sizing, multi-signal frameworks, institutional political durability, and ongoing framework adaptation. Programs that meet these requirements are rare. Programs that do not meet them fail to deliver value, sometimes destroy value, and sometimes shut down before their value would have emerged.


**Q2.** Some argue that TAA is intellectually inferior to passive SAA, because the TAA programs that succeed are indistinguishable from luck given the statistical noise. Construct a rebuttal that acknowledges the statistical challenge but defends the legitimacy of TAA as a discipline.


**Discussion:** The statistical critique has force. Over a single decade, even a disciplined TAA program's results can be entirely consistent with luck. The annual contribution of mature TAA is typically 30-100bp, against a portfolio volatility of 10-15%. The Sharpe ratio of the incremental TAA contribution is small in any single year; even over 20+ year horizons, the statistical power to distinguish skilled TAA from lucky randomness is limited.


This is correct. The rebuttal must engage with it.


**First**, the statistical critique applies to single-program evaluation, not to the methodology. Across many programs operating under the same discipline, the average performance is informative. If a hundred institutions running similar valuation-based TAA frameworks all contribute +50bp on average over 30 years, the methodology is doing something, even if any individual program's 30-year track record cannot definitively distinguish skill from luck.


**Second**, the framework provides governance discipline beyond the return contribution. Even if the technical TAA contribution were zero, the existence of a TAA process forces explicit articulation of: (a) what valuations matter and how to interpret them, (b) what regime indicators are relevant, (c) when to revise the strategic framework. Institutions without TAA frameworks make these decisions ad hoc; institutions with frameworks make them deliberately and revisably.


**Third**, the alternative to disciplined TAA is not "no tactical positioning." It is "ad hoc tactical positioning by individuals, in response to short-term news or market sentiment, without documented rationale or kill criteria." The ad hoc alternative is empirically worse than disciplined TAA. The choice is not between "TAA with statistical noise" and "no TAA": it is between "disciplined TAA" and "undisciplined tactical decisions."


**Fourth**, the framework's value compounds over decades through institutional learning. A 30-year archive of tilt memos with kill criteria and post-mortems is a research asset. The institution learns which signals work in its environment, which fail, and which require revision. This learning is unavailable to institutions that do not document and review.


**Fifth**, the statistical critique that "results are consistent with luck" can be made against many institutional disciplines that we nonetheless practice: manager selection (the statistical power to distinguish a 0.5 IR manager from a 0 IR manager is low over the typical evaluation horizon), risk management (the cost of avoiding rare tail events is hard to measure precisely), even SAA itself (the impact of a 5-percentage-point change in equity weight is hard to attribute statistically over a single decade). These disciplines are practiced because the institutional benefit of discipline is real, even when the statistical evidence at the program level is weak.


The legitimate response: TAA is a discipline, and the discipline has value beyond the statistical detectability of its return contribution. The statistical critique should constrain the magnitude of resources devoted to TAA (it should be modest, sized to its plausible contribution) and the political defense of the framework (it should not be evaluated on single-year results), but should not lead to the abandonment of the discipline.


**Q3.** Imagine a state-funded sovereign wealth fund (similar in structure to Norway's GPFG) is designing its TAA framework. What features would be appropriate, and how might these differ from State Teachers' framework?


**Discussion:** A sovereign wealth fund (SWF) at GPFG's scale (over 1 trillion USD) operates under different constraints than a state pension. The TAA framework reflects these.


**Scale considerations:**


The fund's size limits the tactical maneuverability. A 50bp tilt on a 1T USD fund is 5B USD of capital reallocation. Moving 5B USD in any asset class without market impact requires either spreading over weeks/months or accepting significant transaction costs. The fund's TAA must accommodate this by using:


1. Longer time horizons for tilt implementation (6-12 months to enter, similar to exit)
2. Carry-friendly positioning where the cost of waiting is low
3. Derivative implementation where possible (futures, options) to avoid moving the underlying cash market
4. Multiple geographic and currency-specific markets to distribute the position


**Mandate considerations:**


GPFG's mandate is broad: invest the surplus of the Norwegian sovereign for the benefit of current and future generations. The mandate prioritizes long-horizon return generation, ethical screens (the fund has explicit divestments based on the council of ethics), and modest risk relative to the fund's stake in Norwegian economic stability.


The framework should:


1. Operate at modest tilt sizes (within 2.5-5% of any asset class) because the mandate emphasizes long-horizon stability
2. Document the rationale for any tilt with reference to the fund's published investment principles
3. Exclude certain assets entirely (cannabis, weapons of war, certain extractive industries) without question, even if TAA logic would suggest tilting toward them
4. Engage with the underlying investee companies as a long-term shareholder rather than purely as a tactical trader


**Political considerations:**


The fund's tactical decisions are public, debated in Norwegian parliament, and subject to media commentary. Even small tactical mistakes generate political fallout. The framework must be:


1. Defensible at a public level (signal-based, documented, with kill criteria that the public can understand)
2. Transparent in process (research methodology, decision-making, performance attribution)
3. Resilient to public-facing critique during periods of underperformance


This is markedly different from State Teachers' framework, which is accountable to a smaller stakeholder set and operates more privately.


**Specific framework features:**


1. **Multi-decade time horizon.** The fund's effective horizon is multi-generational. Tactical tilts should be sized to allow long holding periods if the thesis takes years to play out.


2. **Multi-signal alignment requirement.** Given the political sensitivity, tilts should only be implemented when 6+ of 8 signals align in the same direction. Marginal cases stay neutral.


3. **Conservative position sizing.** Tilts capped at 2.5% per asset class (not the 5% that some smaller funds use). The combination of size and political risk argues for conservatism.


4. **Long-horizon kill criteria.** Less price-based, more event-based and regime-based. A price-based kill that triggers in a routine market wobble is operationally expensive at this scale.


5. **Public communication strategy.** The fund publishes its quarterly investment commentary. Major TAA tilts are mentioned in the public commentary with explicit rationale.


6. **Integration with asset-specific allocations.** Within asset classes (e.g., within equities), the fund can deploy further tactical positioning (regional tilts, sector tilts, currency hedges) without changing the SAA. This sub-asset-class TAA may be where most of the tactical edge is found, given the scale challenges of moving the top-level SAA.


How this differs from State Teachers:


- **Smaller tilt sizes** (2.5% vs 2.5%, the same in percentage terms but larger in absolute dollars by a factor of ~36)
- **Longer time horizons** for implementation (6-12 months vs 1-3 months)
- **More public-facing communication**
- **Mandate-driven constraints** (ethical screens) that State Teachers does not have
- **Multi-decade horizon vs 14-year liability duration**


The conceptual framework is similar: disciplined tactical deviations from SAA with documented kill criteria, though the implementation scale and political context differ substantially. The general principles travel; the specific operations adapt to the fund's size and accountability structure.


## Chapter Summary


Tactical asset allocation is the rule-governed deviation from strategic asset allocation in response to current market conditions, valuation signals, or regime indicators. It is structured, modest, and disciplined, not market timing in the speculative sense.


The empirical case for TAA rests on persistent regularities: valuation-based mean reversion (CAPE-like metrics predict forward returns at modest but meaningful levels); cross-asset carry; trend; spread cyclicality. None of these is large enough to support speculative trading. All are large enough to support disciplined TAA at 30-100bp per year contribution.


The institutional disciplines that produce successful TAA include: modest tilt sizing (50-250bp per position); multi-signal frameworks (5+ of 8 indicators aligning before tilting); pre-specified kill criteria (price-based, spread-based, event-based); rigorous post-mortems and archives; political durability through periods of underperformance.


State Teachers' weekly tilt memo (the 200-word document covering rationale, kill criteria, time horizon, and dissents) exemplifies the discipline. The memo is filed, archived, and available for performance review. Over enough archived memos, the framework's own performance can be evaluated and the framework adapted.


The allocator's mental model operates in layers: strategic (SAA, annual review); tactical (TAA, monthly review); risk-management (daily monitoring); operational (continuous). Each layer has its own decision rights, time horizon, and discipline. Conflating them produces worse outcomes than separating them.


Most TAA programs fail because they conflate the layers, size positions too large, rely on single signals, lack kill criteria, ignore behavioral biases, or are politically unable to defend the framework during periods of underperformance. The programs that succeed share characteristics that are not natural — they are built deliberately and reinforced over time.


Looking forward: Chapter 6 begins the deep dive into equity valuation; Chapters 7-10 fill out equity investing. Chapter 16 introduces cross-asset Carry rigorously. Chapter 20 returns to portfolio construction with Black-Litterman as a Bayesian TAA framework. Chapter 22 evaluates TAA frameworks under the same replication-crisis discipline as factor backtests.


The single sentence to carry forward: *TAA is rule-governed deviation from SAA with documented kill criteria, not market timing in the speculative sense*.

© Socratopia — socratopia.app← PreviousStrategic Asset Allocation and LDINext →Equity Valuation Frameworks•*Want to try writing our own 200-word tilt memo on something current — full kill criteria, time horizon, dissent log — and see whether it would survive an IC review the way section 5.5 sketches?

Download FreeSocratopia · No reading required · No language barrier