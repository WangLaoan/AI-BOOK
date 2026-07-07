# Chapter 8: Pigovian Taxes and Cap-and-Trade — Price versus Quantity Instruments


When the Coasean conditions fail and direct bargaining cannot solve an externality, the policy task is to design an intervention that aligns private incentives with social outcomes despite the parties' inability to bargain themselves. The two leading design families are *price instruments* (Pigovian taxes and subsidies) and *quantity instruments* (caps with or without tradable permits). They are not interchangeable; the choice between them is determined by structural features of the externality, especially the slope of the marginal damage function and the uncertainty about cost and benefit.


The chapter develops the comparison. We start with the textbook equivalence (in deterministic settings, a properly set tax and a properly set cap produce identical outcomes) and then introduce the realistic complications that break the equivalence. The central result (that price instruments dominate when the marginal damage curve is flat and quantity instruments dominate when the marginal damage curve is steep) is one of the most important theoretical contributions to environmental economics. The chapter explains the result intuitively, then applies it to three empirical cases: the U.S. SO₂ Acid Rain Program (cap-and-trade), the BC carbon tax (price instrument), and the EU Emissions Trading System (cap-and-trade with operational complications).


## 8.1 The Textbook Equivalence


In a deterministic world with perfect information about marginal costs and marginal damages, a Pigovian tax and a cap-and-trade system produce identical efficient outcomes.


Consider a polluter with marginal abatement cost (MAC) curve — the cost of reducing emissions by one more unit. MAC(R) = a + bR, where R is reduction relative to unregulated emissions, a is the cost of the first unit of reduction (the cheapest), and b is the rate at which the marginal cost rises as reduction increases. The polluter's incentive without intervention is to reduce nothing: emissions equal the unregulated level E0.


The marginal damage curve (MD) gives the harm per additional unit of emissions. In its simplest form MD is linear: MD(E) = c + dE, where E is total emissions, c is the marginal damage at zero emissions, and d captures how rapidly damage rises with each additional unit. (Distinct letters from MAC's a, b: the curves are unrelated.) Some treatments parameterize MD as a function of reduction rather than emissions; the qualitative analysis is the same.


The social optimum is where MAC = MD at the corresponding emission level, which means reducing emissions until the cost of one more unit of reduction equals the damage avoided by that unit. Let R_social denote the optimal level of reduction.


*Pigovian tax design:* Set a per-unit emissions tax at the rate t* = MD at the optimal emission level. Facing this tax, the polluter reduces emissions as long as MAC(R) &#x3C; t*, stopping at R = R_social. Government collects revenue from the remaining emissions.


*Cap-and-trade design:* Set the cap at E_social = E0 - R_social. Distribute permits (initial allocation can be free or auctioned) equal to E_social. The polluter must hold a permit for each unit emitted; they can buy or sell permits in a market. The market price of permits, in equilibrium, equals the MAC at the cap level, which equals MD at the optimum — the same shadow price t* that the Pigovian tax would have set.


In the deterministic case, the two designs converge: same total emissions, same marginal price faced by the polluter, same MAC at the optimum, same total reduction cost. The only difference is administrative: the tax produces government revenue from emissions; cap-and-trade can produce revenue too (if permits are auctioned) or transfer wealth to permit holders (if permits are freely allocated based on historical emissions, known as *grandfathering*).


### Definition: Equivalence Theorem


Under deterministic information about costs and damages, a Pigovian tax set at the marginal damage at the optimal emission level produces the same emissions level as a cap set at the optimal emission level and traded among regulated parties at a market-clearing price.


In plain language: in a world with no uncertainty, a tax and a cap are dual instruments — each can be designed to produce the same outcome as the other, and the choice between them is administrative rather than substantive.


This equivalence is the starting point. The interesting questions arise when we introduce the realistic complications.


## 8.2 Why Equivalence Breaks Under Uncertainty


In the real world, the regulator does not know the marginal abatement cost curve with certainty. They have estimates, but the estimates have error bars. The polluter knows their own MAC better than the regulator does.


Under this asymmetry, the tax and the cap produce different outcomes:


- *Tax under cost uncertainty.* If actual MAC turns out to be higher than the regulator estimated, the polluter reduces less than expected at the tax rate. Emissions are higher than planned. If actual MAC turns out to be lower than estimated, the polluter reduces more than expected. Emissions are lower than planned. The tax fixes the price the polluter faces; the resulting quantity depends on the realized MAC.
- *Cap under cost uncertainty.* If actual MAC is higher than estimated, the polluter still reduces to the cap level, but the marginal cost (and the permit price) is higher than the regulator anticipated. The economic cost of compliance rises. If actual MAC is lower than estimated, the permit price is lower than anticipated. The economic cost falls. The cap fixes the quantity; the resulting price depends on the realized MAC.


The two designs distribute the uncertainty differently. Under the tax, the *quantity* of emissions is uncertain, but the *cost* of compliance is known. Under the cap, the *quantity* is known but the *cost* is uncertain.


This raises the central design question: which uncertainty is worse?


### The Steep-MD versus Flat-MD Result


The answer depends on the slope of the marginal damage curve.


When the marginal damage curve is *steep* (damage rises rapidly with emissions, threshold effects, catastrophic risk above a level), uncertainty about quantity is dangerous. A small excess in emissions can produce a large excess in damage. The cap, which fixes the quantity, protects against this risk. The tax, which lets the quantity vary with realized MAC, exposes society to catastrophic outcomes if MAC turns out high.


When the marginal damage curve is *flat* (damage rises roughly linearly with emissions, no thresholds, no catastrophic regime), uncertainty about quantity is less dangerous. A small excess in emissions produces a small excess in damage. The tax, which lets the quantity vary, captures the welfare gain when MAC is low (more emissions but more abatement when cheap) and accepts the welfare loss when MAC is high (less emissions, more abatement only at high cost). The cap, which fixes the quantity regardless of MAC, can require very expensive abatement when MAC is high or sacrifice cheap abatement when MAC is low.


This result, derived in the 1970s and now standard in environmental economics (the theoretical framing here follows the Weitzman tradition without naming the paper or its author per §P-3), is a foundational insight. It explains why some externalities are addressed with taxes (CO2 in many jurisdictions, where the damage curve is roughly flat at the scale of any one jurisdiction's emissions changes) and others with caps (SO2 and NOx, where threshold effects in acid deposition motivated the cap-and-trade design).


The flat-MD versus steep-MD distinction is one of the cleanest *structural sub-diagnoses* within negative-externality analysis. The diagnostic discipline asks you to identify whether the marginal damage is approximately linear or has steep regions, and choose the instrument accordingly.


## 8.3 Three Empirical Cases


### Case 1: U.S. SO₂ Acid Rain Program (Cap-and-Trade)


The 1990 Clean Air Act Amendments established a cap-and-trade system for sulfur dioxide emissions from electric power plants. The cap was set at substantially below the unregulated emissions level (the cap declined over time in scheduled phases). Power plants received initial permit allocations and could trade them. By the early 2000s, SO₂ emissions had fallen substantially below the cap (industry over-complied because abatement costs fell faster than expected), permit prices fell, and the acid-deposition damage was dramatically reduced at a cost much lower than the regulatory predecessors (command-and-control technology mandates) had achieved.


The program is widely considered one of the most successful environmental interventions in U.S. history. Several factors contributed:


- *Steep MD.* Acid deposition has threshold effects on lake ecosystems, soil chemistry, and human health. Quantity certainty (the cap) protects against quantity overruns that would push ecosystems past tipping points.
- *Heterogeneous abatement cost across plants.* Different power plants face very different MAC curves (newer plants can install scrubbers cheaply; older plants face higher costs). Trading lets the cheap-abatement plants reduce more than the average, while the expensive plants buy permits. The total cap is met at lowest cost across the industry.
- *Verifiable monitoring.* SO₂ emissions can be measured at the smokestack reliably and cheaply. Permit compliance can be verified.
- *Initial allocation chosen for political feasibility.* Free allocation to existing plants based on historical emissions (grandfathering) made the program politically acceptable; the cost-savings from trading provided the economic benefit.


The Diagnosis Card:


> *Failure observed:* Pre-1990, U.S. power plants emitted SO₂ at levels causing widespread acid deposition damage.


> *Which assumption broke:* Assumption 2, negative externality. Real (damage to ecosystems and human health), diffuse affected public, with steep marginal damage at high emission levels (threshold effects on acid deposition).


> *Inefficiency mechanism:* Plants faced no cost for SO₂ emissions. MSC of electricity production exceeded MPC by the MEC. Plants produced at levels producing high deposition.


> *Intervention chosen:* Cap-and-trade, with a stringent cap declining over phases. Allowed plants to choose their compliance strategy (install scrubbers, switch to lower-sulfur coal, retire older capacity, or buy permits from plants that reduced more).


> *Second-order effects:* The cap-and-trade design lowered total compliance cost (estimates suggest substantially below the cost of command-and-control alternatives). It produced regional shifts in pollution as plants in some areas reduced more than others; some downwind communities saw less benefit than the average. Initial free allocation transferred wealth to incumbent plant owners. The program's transparency and visible success contributed to political support for related environmental regulations subsequently.


### Case 2: BC Carbon Tax (Price Instrument)


In 2008, the Canadian province of British Columbia implemented a province-wide carbon tax on combustion of fossil fuels. The tax rate started at 10 CAD per tonne CO2 and rose to 45 CAD per tonne by the late 2020s. Revenue was returned to taxpayers through reductions in income and corporate taxes (revenue-neutral design) and direct rebates to low-income households.


The BC carbon tax is one of the longest-running real-world carbon taxes and has been the subject of substantial empirical study. The structural reasons for choosing a tax rather than a cap:


- *Flat MD at the relevant scale.* CO2 has a near-linear marginal damage function at the scale of any one province's emissions changes (the global concentration of CO2 changes negligibly with provincial actions). Quantity uncertainty is less dangerous than under steep MD.
- *Heterogeneous abatement opportunities across the economy.* Carbon emissions come from transportation, heating, electricity, industry, and agriculture, with very different MAC curves. A single province-wide price lets each sector adjust at its own cost.
- *Administrative simplicity.* The tax was implemented as an add-on to existing fuel-purchase systems. No new permits, no new trading infrastructure.
- *Revenue recycling potential.* The tax produces revenue that can be returned to taxpayers, addressing distributional concerns and offsetting financing-cost arguments against carbon pricing.


The Diagnosis Card:


> *Failure observed:* CO2 emissions in BC contribute to global climate change with uncompensated harm on diffuse global future populations.


> *Which assumption broke:* Assumption 2, negative externality. Real, diffuse affected public, with flat marginal damage at the scale of provincial emission changes (though globally and over centuries, the cumulative MD has steep regions — see Chapter 22).


> *Inefficiency mechanism:* CO2 emitters pay no cost for the climate harm they impose. MSC of fossil-fuel use exceeds MPC by the MEC of climate damage.


> *Intervention chosen:* Province-wide carbon tax, revenue-neutral with reductions in income and corporate taxes and rebates to low-income households.


> *Second-order effects:* Empirical studies of BC fuel consumption have generally found that the tax reduced per-capita emissions relative to the rest of Canada, with effects that grew over the years following implementation. Distributional analysis showed that the revenue-recycling design produced net progressive distributional effects (the rebates more than offset the regressive incidence of the tax for most low-income households). Some industries argued for and received reduced rates or exemptions on competitiveness grounds, reducing the tax's coverage. The leakage problem (BC-based emitters shifting some activity to less-taxed jurisdictions) was estimated as modest at the implemented tax rates but would grow at higher rates.


### Case 3: EU Emissions Trading System (Cap-and-Trade with Operational Issues)


The EU ETS, launched in 2005, is a multi-country cap-and-trade system covering emissions from power generation, energy-intensive industries, and (since 2012) aviation within Europe. It is the world's largest carbon market by volume.


The EU ETS demonstrates both the strengths and the implementation challenges of cap-and-trade for a multi-jurisdiction, multi-sector, decade-scale problem.


Phase 1 (2005–2007) suffered from over-allocation of permits — member states' initial caps exceeded actual emissions, so permit prices crashed and the system produced little reduction. The lesson was that cap-setting under uncertainty about baseline emissions can fail badly if the caps are not stringent enough.


Phase 2 (2008–2012) introduced stricter caps and stricter monitoring, with prices rising substantially. The 2008 financial crisis then reduced economic activity and thus emissions, producing a surplus of permits that depressed prices for years.


Phase 3 (2013–2020) introduced an EU-wide cap (no more national caps), more auctioning of permits (rather than free allocation), and a market stability reserve to address the price-collapse problem from accumulated surpluses.


Phase 4 (2021 onward) tightened the cap further and expanded coverage to include maritime emissions. Permit prices reached substantial levels (over 80 EUR per tonne CO2 at times in 2022–2023).


The structural lessons from the EU ETS:


- Cap-setting in a multi-country, multi-sector system requires accurate baseline data; over-allocation in Phase 1 was the system's worst failure.
- The market stability reserve illustrates that cap-and-trade systems may need price-stabilization mechanisms to be politically robust through economic cycles.
- Free allocation can transfer wealth to incumbents but also makes the system politically tractable; the gradual shift to auctioning recovers public revenue.
- Sector coverage and exemptions matter; the early exclusion of major sectors and the inclusion of free allocations to vulnerable industries weakened the system's effective coverage.


The EU ETS shows that cap-and-trade is a workable tool but requires careful design, baseline measurement, and operational governance. The textbook equivalence with Pigovian taxes does not survive the operational complications.


## 8.4 The Hybrid Instruments


Real-world policy often uses hybrid designs that capture the strengths of both approaches.


### Cap with Price Floor and Price Ceiling


The cap is the primary instrument; price floors and ceilings constrain the permit price within a corridor. A price floor (e.g., a minimum permit price) prevents the price-collapse problem the EU ETS suffered. A price ceiling (e.g., a maximum permit price, sometimes called a *safety valve*) prevents the cost of compliance from spiking when MAC turns out high. The design moves closer to a Pigovian tax at the boundaries while preserving the cap's quantity certainty in the interior of the price corridor.


### Tax with Refundable Allocation


The tax is the primary instrument; some portion of the revenue is returned to affected industries based on historical activity, addressing competitiveness concerns. The hybrid preserves the marginal incentive of the tax (the firm still faces the full marginal price on additional emissions) while reducing the average burden on regulated industries (the firm receives back a lump sum based on historical levels). The hybrid is sometimes called an *output-based rebate* and is used in several real-world systems.


### Sector-Specific Hybrids


Different sectors face different MAC and MD curves, so a single instrument may not be optimal for all. Hybrid designs apply different instruments to different sectors: cap-and-trade for stationary point sources (where compliance verification is straightforward), Pigovian tax for diffuse emissions like fuel combustion (where permit trading would be administratively expensive), and direct regulation for catastrophic-risk activities (where neither tax nor cap can guarantee adequate protection).


The structural lesson is that the price-versus-quantity debate is rarely settled in favor of one or the other; most successful real-world systems blend the two with sector-specific designs.


### Common Misconception


*Misconception:* "Cap-and-trade lets polluters buy the right to pollute, which is morally inferior to a tax."


*Why this is wrong:* Both instruments let polluters pay rather than abate when paying is cheaper than abating; that is the *point* of marginal-cost-equalization. The cap sets the total quantity and lets the price emerge; the tax sets the price and lets the quantity emerge. Neither is morally distinct from the other in this respect. The difference is operational: cap-and-trade produces emissions that match the cap regardless of realized MAC; the tax produces emissions that vary with realized MAC. Calling one morally superior to the other confuses the instruments' rhetorical packaging with their economic structure. Both internalize the externality through prices that polluters must pay; both reduce emissions to the level the policy intended (the cap level for cap-and-trade, the tax-induced level for the tax). The right comparison is on the structural diagnosis (steep versus flat MD, observable versus unobservable activity, sector heterogeneity), not on moral framing.


## 8.5 What This Means for the Diagnosis Card


The Diagnosis Card for negative externalities can now be filled with greater specificity. Instead of the generic "Pigovian tax or cap-and-trade," the candidate-interventions line names the structural reasoning:


> *Candidate interventions:* If marginal damage is approximately linear and uncertainty about MAC is the dominant concern, a Pigovian tax with revenue recycling. If marginal damage has threshold effects or steep regions (catastrophic risk above a level), a cap-and-trade system with auctioned permits and a price floor. If sector heterogeneity is high and one instrument cannot work across all sources, sector-specific hybrid designs. If transaction costs of trading are high, a tax may be administratively superior even when quantity certainty would be theoretically better.


The structural sub-diagnoses narrow the choice. The remaining policy choice (rate level, cap level, sector boundaries, distributional design) is empirical and political. The diagnostic frame moves the conversation from "tax versus cap" tribally to the structural questions whose answers determine which instrument fits.


## 8.X Exercises


### Concept Check


**Q1.** State the textbook equivalence between a Pigovian tax and a cap-and-trade system, and identify the assumption that makes equivalence break under realistic uncertainty.


Hint
Under what information conditions does each instrument produce the same outcome?


**Answer:** In a deterministic setting with perfect information about marginal abatement costs and marginal damages, a Pigovian tax set at the marginal damage at the socially optimal emission level produces the same emissions as a cap set at the optimal emission level and traded among regulated parties at a market-clearing price. Both produce the same total emissions, the same marginal price faced by polluters, and the same total compliance cost (apart from administrative differences in how revenue is collected and distributed). Equivalence breaks under uncertainty about MAC: the tax fixes the price and lets the quantity vary with realized MAC, while the cap fixes the quantity and lets the price (and total compliance cost) vary with realized MAC. The two instruments distribute uncertainty differently — tax under-produces quantity certainty in favor of cost certainty; cap does the opposite. The structural sub-diagnosis (steep versus flat marginal damage) determines which form of uncertainty is more dangerous and therefore which instrument is preferred.


**Q2.** State the steep-MD versus flat-MD result and explain its intuition.


Hint
The instrument should provide certainty where the cost of uncertainty is higher.


**Answer:** When the marginal damage curve is steep (damage rises rapidly with emissions, threshold effects, catastrophic risk above a level), quantity uncertainty is more dangerous than cost uncertainty, and a cap-and-trade system dominates. The cap fixes the emission level at the social optimum; even when realized MAC is unexpectedly high or low, emissions stay at the cap, and the catastrophic-risk avoidance is preserved. When the marginal damage curve is flat (damage rises roughly linearly with emissions, no thresholds, no catastrophic regime), cost uncertainty is more dangerous than quantity uncertainty, and a Pigovian tax dominates. The tax fixes the marginal price; when realized MAC is unexpectedly high, the polluter abates less (paying the tax instead), and total compliance cost stays bounded. When realized MAC is unexpectedly low, the polluter abates more (because abating is cheaper than paying the tax), capturing the welfare gain from cheap abatement. The intuition is that the instrument should provide certainty where uncertainty is most costly: cap protects against catastrophic quantity outcomes when damage rises steeply, tax protects against catastrophic compliance-cost outcomes when damage rises slowly.


**Q3.** Explain why hybrid designs (cap with price floor and ceiling; tax with output-based rebate; sector-specific instruments) are common in real-world policy.


Hint
The textbook instruments are pure cases; real cases have multiple competing concerns simultaneously.


**Answer:** Hybrid designs respond to real-world conditions that the textbook pure cases do not handle well. Cap-with-price-corridor designs (price floor and price ceiling) preserve the cap's quantity certainty in the central range while protecting against extreme price outcomes that would either undermine the system politically (when prices crash, as happened in EU ETS Phase 1) or impose excessive cost (when prices spike if MAC is much higher than expected). Tax-with-refundable-allocation designs (output-based rebates) preserve the tax's marginal incentive (the polluter still faces the full marginal price) while reducing the average burden on regulated industries (the rebate addresses competitiveness concerns and reduces leakage to less-regulated jurisdictions). Sector-specific designs recognize that different sectors face different MAC and MD curves; using cap-and-trade for stationary point sources (where compliance verification is easy) and Pigovian tax for diffuse emissions (where permit trading is administratively expensive) handles the heterogeneity that a single instrument cannot. In practice, the political economy of climate and pollution policy also pushes toward hybrids: pure instruments have specific constituencies that resist, while hybrids can address multiple constituencies' concerns simultaneously at the cost of some theoretical purity.


### Application Problems


**Q1.** A regulator faces an externality with constant marginal damage of 30 USD per unit, MAC(R) = 5 + 0.5R USD per unit, and baseline (unregulated) emissions E0 = 1000. Compute the social optimum, the optimal Pigovian tax rate, and the optimal cap level. Show that they produce the same outcome.


Hint
Set MAC equal to MD, solve for the optimal reduction.


**Answer:** Social optimum: MAC(R) = MD gives 5 + 0.5R = 30, so R_social = 50 units of reduction. Optimal emissions = E0 - R_social = 1000 - 50 = 950.


Pigovian tax rate: t* = MD at the optimal emission level = 30 per unit.


Cap-and-trade cap: E_social = 950 units.


Under the tax, the polluter abates as long as MAC(R) &#x3C; t*. They abate the first unit at cost 5 (cheaper than the 30 tax), the second at cost 5.5, and so on, stopping at the unit where MAC(R) = 30, which is R = 50. Emissions = 950.


Under the cap, the polluter must hold 950 permits. They abate the first 50 units of reduction at their MAC, which yields a marginal cost of 30 at the cap level. If they want to emit more than 950, they must buy permits from another polluter. In equilibrium, the permit price equals MAC at the cap, which is 30 — the same as the tax rate.


Same total emissions (950), same marginal cost faced by polluter (30), same total reduction (50 units), same total cost of reduction (sum of MAC from 0 to 50, which is one-half × 50 × (5 + 30) = 875). The only difference is who collects the revenue and how the initial allocation is distributed.


**Q2.** Consider a pollutant with the following structure: marginal damage is 10 USD per unit for emissions below 500, and 100 USD per unit for emissions above 500 (a threshold above which damage steeply rises). MAC(R) = 5 + 0.2R. The regulator must choose between a tax of 10 USD per unit and a cap at 500 emissions. Discuss the trade-off, assuming MAC may be higher or lower than the regulator's estimate.


Hint
What happens under each instrument if realized MAC is higher than expected?


**Answer:** Assume baseline (unregulated) emissions E0 = 600. The MD function jumps from 10 (below threshold) to 100 (above threshold) at E = 500. Three observations pin down the social optimum:


- *Above the threshold* (E > 500): MD = 100 substantially exceeds the marginal abatement cost at any reduction level that leaves E > 500 (MAC at R = 100 is only 25, far below 100). So every unit of emissions above 500 is socially worth abating — MD exceeds MAC.
- *At the threshold* (E = 500, R = 100): MAC = 5 + 0.2 × 100 = 25. The relevant MD here is 10 (the damage from one more unit of emissions, since we are at the upper boundary of the below-threshold regime). MAC (25) > MD (10), so we should not abate further.
- *Below the threshold* (E &#x3C; 500): MD = 10, MAC at any R > 100 exceeds 25 > 10, so we should not abate beyond R = 100.


The social optimum is therefore E = 500 (R = 100, MAC = 25) — the threshold itself.


Now compare the two instruments under MAC uncertainty.


*Tax of 10 USD per unit.* The producer abates until MAC(R) = 10, giving R = 25, E = 575. **Emissions are above the threshold** and the catastrophic-damage regime (MD = 100) applies. The tax produces a welfare disaster. Even worse: if realized MAC is higher than the regulator estimated (say MAC = 10 + 0.4R), the tax delivers R = 0 and E = 600 — fully exposed to the threshold-regime damage. The price instrument cannot guarantee the quantity stays below the threshold.


*Cap at 500.* The producer must abate to R = 100 regardless of realized MAC. If MAC is higher than expected, the marginal cost of compliance is higher (permit price rises), but the threshold is respected and the catastrophic regime is avoided. If MAC is lower than expected, compliance is cheaper, but the cap still binds against threshold violation. The quantity instrument provides exactly the protection the threshold structure needs.


The cap dominates the tax in this steep-MD case. The general principle: when marginal damage has a step or steep region, quantity certainty matters more than cost certainty, and caps dominate taxes.


A hybrid design improves further: cap at 450 (well below the threshold) with a safety valve allowing emissions above the cap only at a high price (e.g., 100 USD per unit, matching the threshold-regime MD). This preserves quantity certainty against threshold violation in normal scenarios while preventing extreme compliance costs in the rare event of very high realized MAC. The hybrid captures the cap's quantity protection and the tax's cost ceiling simultaneously.


**Q3.** A small jurisdiction is considering a carbon-pricing system. The jurisdiction is a price-taker in international markets (so leakage is a real concern), MAC varies widely across sectors (industry, transportation, heating, agriculture), and political constraints require visible distribution of any revenue back to taxpayers. Recommend an instrument design and justify it using the chapter's framework.


Hint
Combine the structural sub-diagnoses (flat MD for CO2 in this jurisdiction, sector heterogeneity, leakage risk, distributional politics).


**Answer:**


> *Failure observed:* CO2 emissions in the jurisdiction contribute to global climate change without bearing the marginal external cost; the unregulated equilibrium produces too much emission.


> *Which assumption broke:* Assumption 2, negative externality. Real, diffuse global affected public, with approximately linear marginal damage at the scale of this jurisdiction's emission changes (because the global CO2 concentration is largely determined elsewhere).


> *Structural sub-diagnoses:* Flat MD (favors tax over cap), sector heterogeneity (favors a single price across sectors so each adjusts at its own cost), leakage risk (favors hybrid with industry-protection provisions or border adjustments), distributional politics (requires visible revenue-recycling).


> *Recommended design:* Pigovian carbon tax with the following features:


> - Single tax rate across sectors (avoids the cap-and-trade design's administrative complexity for diffuse emissions and the heterogeneity that would make sector-specific caps unworkable).
- Output-based rebates for trade-exposed industries (addresses leakage by reducing the average burden on competitively vulnerable sectors while preserving the marginal incentive on additional emissions).
- Revenue-neutral design with returns to taxpayers via income/payroll-tax reductions and direct rebates to low-income households (BC's approach, with empirically demonstrated net progressive distributional effect).
- Rising rate trajectory over time (so the marginal incentive grows as the economy adapts and the easy abatement is captured).
- Possible border carbon adjustment in coordination with major trading partners (to address leakage from international competition; complicated to implement but increasingly common in policy proposals).


> *Why not cap-and-trade?* The flat-MD sub-diagnosis favors tax over cap. The sector heterogeneity makes a single cap difficult to design. The administrative cost of permit trading is high for many diffuse sources (vehicle fuel, residential heating). The political demand for revenue recycling is easier to satisfy with tax revenue than with cap-and-trade auction revenue (the two are mathematically equivalent in revenue terms, but the politics of "we're returning your tax dollars" is cleaner than "we're returning your auction-purchase costs").


> *Second-order effects:* The tax's quantity outcome is uncertain — emissions reductions depend on the realized MAC across sectors. Industries with low MAC will reduce a lot; industries with high MAC will reduce less and pay the tax. The output-based rebates reduce leakage but partly offset the average price signal, requiring careful calibration. The revenue-recycling design's progressive impact depends on the recycling formula; getting it right requires distributional modeling. International coordination on border carbon adjustments is essential at higher tax rates but complex.


This problem illustrates how the structural sub-diagnoses map onto specific design choices. The diagnostic discipline gets you to "tax with output-based rebates and revenue recycling" rather than to a generic "carbon pricing system."


### Think Deeper


**Q1.** Climate change presents the steepest possible challenge to the price-versus-quantity instrument choice: globally, the marginal damage curve has both steep regions (potential tipping points, catastrophic outcomes above certain temperatures) and flat regions (linear damage in the central range). Different proposed climate policies emphasize different parts of this damage structure. Discuss the structural reasoning for and against (a) a globally coordinated carbon tax (favored by some economists), (b) a globally coordinated cap on cumulative emissions (favored by some climate scientists), and (c) standards-and-investment policies (favored by some progressive policy economists), and explain how the framework helps you see what is at stake in the disagreement.


**Discussion:** This is the most consequential application of the chapter's framework and previews Chapter 22.


The damage structure for climate is contested. Most damage functions used in modeling (the DICE-family models, for instance) assume roughly smooth marginal damage in the central range — temperature increases of 1°C, 2°C, 3°C each add roughly proportionate damage. Under this assumption, the marginal damage curve is flat enough that a Pigovian carbon tax is the textbook-preferred instrument.


But the damage structure has steep regions associated with tipping points: ice-sheet collapse, permafrost methane release, ocean circulation disruption, ecosystem collapse. The probability and timing of these tipping points are uncertain, but conditional on a given level of warming, the marginal damage near a tipping point is much higher than in the smooth central range. Under this structure, the cap dominates over the tax for the quantity certainty it provides.


The disagreement among policy proposals partly reflects different views on the damage structure.


(a) *Globally coordinated carbon tax.* This position emphasizes the flat-MD central range and the administrative simplicity of a tax (every emission gets the same price, sector and country alike). It accepts that the tax may not perfectly hit a quantity target but argues that the average outcome over the realized-MAC distribution is welfare-improving. Some economists favor this design.


(b) *Globally coordinated cap on cumulative emissions.* This position emphasizes the steep-MD region near tipping points and the need to keep cumulative emissions below a target (the "carbon budget" framing). The cap fixes the quantity. The price emerges from trading and may be volatile, but the quantity stays below the threshold. Some climate scientists and policymakers favor this design.


(c) *Standards-and-investment policies.* This position is partially outside the price-versus-quantity frame. It proposes that decarbonization requires changes in technology and infrastructure (electricity grids, transportation systems, industrial processes, building stock) that are not well-incentivized by either tax or cap because the changes have long lead times, network-effect dynamics, and coordination requirements that markets handle poorly. Direct standards (vehicle efficiency, building codes, electricity generation mix) and direct investment (clean-energy R&#x26;D, transmission infrastructure, deployment subsidies) address these coordination problems. Some progressive policy economists and many practical implementers favor this design.


The disagreement is genuinely substantive and is not resolved by the price-versus-quantity framework alone. The framework helps you see what is at stake by naming the underlying assumptions:


- If you believe the central damage range is flat and the threshold risk is well-managed by complementary mechanisms (insurance, adaptive policy, geoengineering as backstop), the carbon tax is sufficient.
- If you believe threshold risks are dominant and quantity certainty is necessary to avoid them, the cap is essential.
- If you believe the dominant constraint is coordination across long-lived infrastructure and the price signal alone is too weak to drive the necessary changes, standards-and-investment is essential.
- The three views are not mutually exclusive. Most actual climate policy frameworks combine elements: a carbon price (tax or cap) for the marginal-incentive component, sectoral standards for coordination-intensive technologies, and investment for the long-lead-time infrastructure.


The framework also clarifies what would change the disagreement. Empirical evidence on the damage curve shape (smoother or steeper than estimated, with tipping points closer or farther than expected) shifts the price-versus-cap question. Evidence on technology cost curves (cheaper or more expensive abatement than expected) shifts the tax-rate-versus-cap-level question. Evidence on coordination requirements (more or less complementarity needed across sectors) shifts the price-versus-standards question.


So thoughtful climate-policy debate is not "is carbon pricing good or bad?" It is "what does the damage structure look like, what does the technology cost curve look like, and what coordination problems need separate addressing?" The diagnostic framework helps you see these questions as the substantive ones; the price-versus-cap-versus-standards debate is the answer space.


We will develop this much more fully in Chapter 22 (climate as multi-failure case), where we steel-man at least two policy positions. The point here is that the framework of this chapter gives you the structural vocabulary to ask: where on the damage curve are we, which uncertainty matters most, and which instrument's failure mode would be worst if the empirical estimates are off.


Follow-up: Try this kind of structural decomposition on a less contested case (say, the SO2 acid-deposition problem of the 1990s). The cleaner case shows how the framework converges on a recommendation when the damage structure is unambiguous (steep MD favoring cap-and-trade). The contested cases differ because the empirical foundations are more uncertain, not because the framework is broken.


## Chapter Summary


The Pigovian tax and the cap-and-trade system are the two leading designs for negative-externality interventions when Coasean bargaining is infeasible. In a deterministic world they are equivalent (same total emissions, same marginal price, same compliance cost) but real-world uncertainty about marginal abatement cost breaks the equivalence and makes the choice between them substantive.


The structural result is: steep marginal damage (threshold effects, catastrophic risk) favors caps because quantity certainty protects against the catastrophic regime; flat marginal damage (smooth linear damage) favors taxes because cost certainty protects against extreme compliance costs. The structural sub-diagnosis is one of the cleanest applications of marginal analysis to instrument choice.


We examined three empirical cases: the U.S. SO₂ Acid Rain Program (cap-and-trade, classic steep-MD success), the BC carbon tax (price instrument, flat-MD case with revenue-neutral recycling), and the EU ETS (cap-and-trade with operational complications across phases). Each illustrates the structural reasoning at work, including the implementation challenges that the theoretical framework alone cannot anticipate.


Hybrid designs (cap with price corridor, tax with output-based rebate, sector-specific instruments) handle multiple structural conditions simultaneously and are common in real-world policy. The price-versus-quantity debate rarely settles in favor of a pure instrument; most successful systems blend the two with sector-specific tuning.


The chapter's structural reasoning also previews Chapter 22's deeper treatment of climate. Climate combines flat-MD central regions with steep-MD threshold regions, and the policy debate among carbon-tax advocates, cumulative-emissions-cap advocates, and standards-and-investment advocates partly reflects different views about which part of the damage structure dominates.


Chapter 9 turns to the tax-incidence question. We have said taxes and subsidies internalize externalities; we have not asked who actually pays the tax. The answer (economic incidence is determined by elasticities, not by who writes the check) is one of the cleanest results in microeconomics and one of the most consistently misunderstood in policy discussions.

© Socratopia — socratopia.app← PreviousThe Coase Theorem and Its Real-World LimitsNext →Tax Incidence — Who Actually Pays the Externality Tax•*The SO2 Acid Rain Program, the BC carbon tax, and the EU ETS each map onto a different structural call. Next chapter unpacks who actually pays the tax — want to read it together?

Download FreeSocratopia · No reading required · No language barrier