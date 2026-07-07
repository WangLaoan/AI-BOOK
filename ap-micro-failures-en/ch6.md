# Chapter 6: Positive Externalities — Underproduction at Equilibrium


Chapter 5 examined negative externalities, activities whose social cost exceeds the private cost, producing over-production at the private equilibrium. This chapter develops the mirror-image case: activities whose social benefit exceeds the private benefit, producing under-production. The diagnostic frame is symmetric, but the intervention space inverts. Where negative externalities call for taxes or caps, positive externalities call for subsidies or mandates. The structural lesson is that the broken assumption (Assumption 2) does not predict the policy direction; the sign of the externality does.


The intuition is the same as in Chapter 5 but pointed the other way. A factory that pollutes considers its private cost but not the cost it imposes on third parties (it produces too much. A homeowner who vaccinates considers their private benefit but not the benefit they confer on third parties through reduced transmission) they consume too little. The producer who shares basic-research findings cannot capture the full social value of the downstream applications they enable, they invest too little in research. Each case is the same diagnostic move applied to a benefit rather than a cost.


The chapter develops the parallel machinery, the modern examples that replace the older Pigou-bee canon, and the candidates for intervention with their characteristic second-order effects.


## 6.1 The Wedge, Mirror Image


Consider a market for influenza vaccinations at a community clinic, with the following private and external structure (the units are doses per week):


- Marginal private benefit (MPB), reflecting the buyer's personal willingness to pay for protection: MPB(Q) = 50 - 0.10 Q USD per dose.
- Marginal external benefit (MEB), reflecting reduced transmission risk to others: MEB(Q) = 20 USD per dose (constant for simplicity; more realistic models have MEB falling as Q rises and approaching zero at herd-immunity thresholds).
- Marginal cost (MPC, equal to marginal supply cost): MPC(Q) = 5 + 0.05 Q USD per dose.


The private equilibrium is where MPB = MPC: 50 - 0.10 Q = 5 + 0.05 Q, so 45 = 0.15 Q, Q_private = 300 doses per week. At this quantity, the price is MPB(300) = 50 - 0.10 × 300 = 20 USD per dose.


The social optimum is where MSB = MPC, where MSB = MPB + MEB = 50 - 0.10 Q + 20 = 70 - 0.10 Q. Setting 70 - 0.10 Q = 5 + 0.05 Q: 65 = 0.15 Q, Q_social = 433.33 doses per week. The social-optimum price (in the sense of what producers receive) is MPC(433.33) = 5 + 0.05 × 433.33 = 26.67 USD per dose.


The private market under-produces by 433.33 - 300 = 133.33 doses per week. The deadweight loss is the triangle between MSB and MPC over the range of foregone consumption. At Q_private, the wedge between MSB and MPC is MSB(300) - MPC(300) = (70 - 0.10 × 300) - (5 + 0.05 × 300) = 40 - 20 = 20 USD per dose. (This is exactly the MEB, as expected.) The triangle has base 133.33 and height 20, giving DWL = one-half × 133.33 × 20 ≈ 1,333.33 USD per week.


That 1,333.33 USD per week is the welfare available from successful intervention. Any subsidy or mandate that closes the wedge captures this gain (or some of it, net of implementation cost).


### Definition: Pigovian Subsidy


A *Pigovian subsidy* is a per-unit subsidy on the externality-generating activity, set equal to the marginal external benefit at the socially optimal quantity. When properly calibrated, it shifts the consumer's effective price down by exactly MEB, aligning private and social benefits and producing the socially optimal quantity through unchanged private optimization.


In plain language: pay the consumer (or producer) a per-unit amount equal to the benefit-per-unit they confer on others at the right output level, and they will choose to produce or consume the right amount of their own accord. The subsidy does not force them; it changes their incentive structure so that their private optimum is the social optimum.


For the vaccine example, the Pigovian subsidy is 20 USD per dose. With this subsidy, the buyer's effective price is 20 - 20 = 0, but the demand curve they face is MPB(Q) = 50 - 0.10 Q. At the subsidized clinic, they choose the Q at which their willingness to pay (MPB) equals the price they actually face (zero after subsidy), so Q = 500. But the supply curve is MPC(Q) = 5 + 0.05 Q, which can only deliver Q = 433.33 at the supply price of 26.67. So the clinic raises its supply price to clear the market. The consumer pays 6.67 USD net (the 26.67 supply price minus the 20 subsidy), and the equilibrium quantity is 433.33, the social optimum. The subsidy cost is 20 × 433.33 = 8,666.67 USD per week, of which 1,333.33 represents the recovered deadweight loss and the rest is a transfer to the consumer and producer.


## 6.2 The Graph in Words


For the vaccine example, the diagram has three curves on the standard Q–P axes.


- *Private demand curve* (MPB): downward-sloping straight line from (0, 50) at the vertical axis through (500, 0) at the horizontal axis. This is the buyers' personal willingness to pay.
- *Social demand curve* (MSB = MPB + MEB): downward-sloping straight line parallel to private demand but shifted *up* by 20 USD. Starts at (0, 70), passes through (433.33, 26.67), reaches (700, 0).
- *Supply curve* (MPC): upward-sloping straight line starting at (0, 5) with slope 0.05. Passes through (300, 20) and (433.33, 26.67).


The *private equilibrium* is the intersection of private demand and supply: (300, 20).


The *social optimum* is the intersection of social demand and supply: (433.33, 26.67).


The *deadweight loss triangle* has its vertices at:


- (300, 20), the private equilibrium.
- (433.33, 26.67), the social optimum.
- (300, 40), the social-benefit-at-private-quantity, vertically above the private equilibrium.


The triangle has horizontal base 133.33 (between Q = 300 and Q = 433.33) and vertical height 20 (between price 20 and 40). Area = one-half × 133.33 × 20 ≈ 1,333.33 USD per week.


Notice the mirror symmetry with Chapter 5's diagram. In the negative-externality case, the social cost curve sits above the private cost curve, and the social equilibrium is to the *left* of the private equilibrium. In the positive-externality case, the social benefit curve sits above the private benefit curve, and the social equilibrium is to the *right* of the private equilibrium. The wedge in each case is the externality magnitude. The deadweight loss in each case is the triangle between the relevant social curve and the unmodified opposite curve.


## 6.3 Three Modern Examples


The Pigou orchard-bee example is banned (per §5.1 of the topic prompt and Chapter 3's modernization discussion). The replacements:


### Example 1: Vaccine Herd Immunity


Vaccination is the textbook modern positive-externality case. Each vaccinated person reduces not just their own risk of infection but also the transmission probability they would otherwise have presented to others. The MPB to the vaccinated person is the reduced personal risk; the MEB to others is the reduced infection risk they no longer face. For diseases with high transmission rates, the MEB can substantially exceed the MPB, and the under-consumption wedge at the private equilibrium can be large.


The diagnostic structure:


> *Failure observed:* Voluntary vaccination uptake is below the level that would minimize total social risk of infection, because each potential vaccinee weighs their personal benefit but not the transmission benefit to others.


> *Which assumption broke:* Assumption 2, positive externality. Real (the transmission rate is a physical property of the population, not a price-mediated effect), unidirectional in the sense that the vaccinator confers benefit on the unvaccinated, diffuse (everyone in contact with the vaccinator gains).


> *Inefficiency mechanism:* MSB of vaccination exceeds MPB by MEB. At the private equilibrium, the vaccinator's MPB equals price; the MEB is left on the table. Some who would benefit society by getting vaccinated do not get vaccinated, and the population's collective protection against transmission stays below the optimum.


> *Candidate interventions:* Subsidies (free or below-cost vaccinations at clinics, with the subsidy funded by general revenue or insurance pooling); mandates (school-enrollment requirements, employer-mandate provisions); information campaigns (especially in the presence of rationality issues — Chapter 18 — that may compound the externality); active outreach (vaccinators going to where unvaccinated populations are, rather than requiring travel to clinics).


> *Second-order effects:* Subsidies cost public funds, with the usual financing deadweight loss. Mandates raise consent questions and may produce backlash that reduces voluntary uptake elsewhere (a behavioral second-order effect not present in the marginal frame). Information campaigns are cheap but slow and have variable effectiveness depending on the source's credibility. Outreach is operationally costly but reaches populations that subsidies alone do not.


The combination of interventions usually dominates any single one. The U.S. childhood vaccination schedule combines subsidies (free vaccines through the Vaccines for Children program), mandates (school-enrollment requirements), and active outreach (pediatrician visit reminders). The combination produces uptake rates that no single instrument could achieve.


### Example 2: Basic Research Funded by Private Firms


A pharmaceutical company conducting basic research on a biological pathway produces knowledge that, once published, can be used by competitors developing therapeutics that compete with the original company's products. The firm captures only a fraction of the social value of the research; the rest accrues to competitor firms and to the general scientific community. So the firm's private optimization underinvests in basic research relative to the social optimum.


The diagnostic structure parallels the vaccine case but with different intervention candidates.


> *Failure observed:* Pharmaceutical company under-invests in basic research because much of the value spills over to competitors and the broader scientific community.


> *Which assumption broke:* Assumption 2, positive externality. The MEB on competitors and the broader research community substantially exceeds the MPB the originating firm captures.


> *Inefficiency mechanism:* MSB of an additional unit of basic research substantially exceeds the firm's MPB, because most of the knowledge becomes publicly available. The firm therefore stops investing at a level much lower than the social optimum.


> *Candidate interventions:* Direct public funding of basic research (e.g., NIH and NSF grants), which converts the externality into a publicly-financed activity from the start; tax credits for R&#x26;D, which subsidize the private firm to invest closer to the social level; patent protection for upstream discoveries, which lets the firm capture more of the downstream value at the cost of monopoly rents; matching grants where the private firm and a public sponsor jointly fund research; advance-market commitments where the public sponsor agrees to purchase the eventual product at a high price, guaranteeing the firm captures more of the value.


> *Second-order effects:* Direct public funding requires raising tax revenue (financing deadweight loss) and depends on government's ability to select valuable research lines. R&#x26;D tax credits subsidize firms that would have done the research anyway (the inframarginal problem — the credit pays for research that did not need the subsidy to occur). Patents create temporary monopolies with their own deadweight loss in the patent-protected product market. Matching grants share costs but may distort research toward what the public sponsor will match. Advance-market commitments work for products with clear specifications (a specific vaccine, a specific antibiotic) but less well for open-ended research.


This example illustrates that even when the diagnosis is clear, the choice among interventions is hard. Each instrument addresses the externality at a different point in the value chain (input, output, downstream rights) and produces different second-order effects. The optimal portfolio is usually a mix.


### Example 3: Broadband Infrastructure Buildout


A telecom firm considering whether to build out broadband to a low-density rural area weighs the revenue from new subscribers against the capital cost of infrastructure. The MPB to the firm is the subscription revenue; the MEB is the broader productivity gain to the region from connectivity (remote work becomes feasible, telehealth becomes feasible, online education becomes feasible). The MEB can substantially exceed the MPB, particularly in regions where the lack of broadband is a binding constraint on existing economic activity.


This example has features worth noting:


- The MEB has multiple components: direct benefit to non-subscriber residents through indirect effects (their neighbors now work remotely and spend locally), reduced congestion on alternative communication channels, ecosystem effects on local labor markets.
- The MEB rises with adoption (network-effect dynamic, see Chapter 21), so the optimal subsidy is non-linear in Q.
- The MEB may be partly capturable by the firm through bundling with other services, complicating the diagnostic frame.


The Diagnosis Card:


> *Failure observed:* Rural broadband buildout falls below the level that would maximize total regional welfare because the firm captures only subscription revenue, not the broader productivity gain.


> *Which assumption broke:* Assumption 2, positive externality, plus possibly a property-rights complication if the infrastructure is durable and the firm cannot fully appropriate its future returns.


> *Inefficiency mechanism:* MSB of broadband buildout exceeds firm's MPB by the regional MEB. Firm builds out less than the social optimum.


> *Candidate interventions:* Direct subsidies (grant programs that pay for some fraction of the buildout cost); guaranteed-purchase commitments (the public sponsor commits to subscribe at scale, raising the firm's expected revenue); regulatory mandates (requirements that telecom firms serve all areas as a condition of holding spectrum or other rights); public-private partnerships (the public sponsor builds the infrastructure and lets the firm operate it on terms that share costs and benefits); municipal broadband (the public sponsor builds and operates the infrastructure directly).


> *Second-order effects:* Direct subsidies have financing cost and may attract gaming (firms competing for subsidies for buildout they would have done anyway). Guaranteed-purchase commitments work but require accurate forecast of needs. Regulatory mandates raise costs that may be passed to other customers (cross-subsidies that are not necessarily Pareto-improving). Public-private partnerships have governance complexity. Municipal broadband risks public-sector inefficiency or political capture.


The U.S. has tried versions of most of these (the Rural Electrification model from the 1930s, the Universal Service Fund, more recent broadband-buildout grant programs). The empirical record is mixed, better than no policy, worse than the optimum the frame would predict, with the gap driven by implementation imperfections and political-economy frictions.


## 6.4 Why Subsidies Have Their Own Cost


The textbook treatment sometimes presents the Pigovian subsidy as a clean closure of the externality wedge. The reality is messier. Three categories of subsidy second-order effects deserve naming.


### Financing Cost


Subsidies require revenue. Revenue requires taxes. Taxes have their own deadweight loss, the marginal cost of public funds is generally above one (raising one USD of revenue costs more than one USD of welfare). So a subsidy that recovers X USD of externality-induced deadweight loss while requiring Y USD of revenue at a cost of Y × m USD of welfare (where m > 1 is the marginal cost of funds) is welfare-improving only if X > Y × (m - 1) plus implementation cost.


For high-MEB cases (vaccines, high-impact basic research), the recovered deadweight loss substantially exceeds the financing cost. For low-MEB cases, the financing cost can eat the welfare gain and intervention does not pay.


### Inframarginal Transfer


A subsidy paid uniformly to all subscribers, all vaccinations, all research projects pays for activity that would have happened anyway (the inframarginal activity) as well as for the activity at the margin that the subsidy actually induces. The welfare-relevant gain is only the marginal activity; the inframarginal pay is a transfer with no efficiency gain.


For a Pigovian subsidy set at MEB, the welfare-improving portion is the *new* activity between the private equilibrium and the social optimum. The portion paid on inframarginal activity is a transfer to the existing producers and consumers, not an efficiency gain. The fiscal cost of the subsidy substantially exceeds the welfare gain it recovers.


This is one reason real-world positive-externality interventions often use *targeted* subsidies (only to consumers who would not otherwise participate, only to producers above a base level, only to projects above a base scale), to reduce the inframarginal pay while retaining the marginal incentive effect. Targeting comes with its own administrative cost.


### Behavioral Response


Subsidies can change behavior in ways the marginal model does not anticipate. A vaccine subsidy that makes vaccination free at the clinic may also signal that the vaccine is important, which produces additional uptake through the *expressive* channel rather than the *price* channel. Conversely, a subsidy can backfire: if the subsidy is seen as government endorsement of the activity, it may attract skepticism from populations that distrust government, *reducing* uptake. Either direction is possible, and the empirical mix depends on context.


### Common Misconception


*Misconception:* "If a positive externality exists, the optimal intervention is a subsidy equal to the marginal external benefit."


*Why this is wrong:* The Pigovian-subsidy result assumes a textbook setting with zero financing cost, no inframarginal transfer concern, no behavioral response, and accurately known MEB. None of these are satisfied in real cases. The optimal intervention typically involves a subsidy *below* MEB (because financing cost makes the higher subsidy welfare-destroying) combined with targeting rules (to reduce inframarginal pay) and possibly non-price instruments (mandates, public provision, information campaigns) that hit the same margin with different cost structure. The textbook MEB-equal-subsidy is the corner case of a richer optimization problem.


## 6.5 Mandates as an Alternative to Subsidies


For some positive externalities the optimal intervention is not a subsidy but a *mandate*, a regulation requiring participation in the externality-generating activity. School-attendance mandates require children to be enrolled in school. Vaccine mandates require certain immunizations as a condition of school enrollment, employment, or service eligibility. Seatbelt mandates require drivers to use safety equipment that confers spillover benefits on passengers and on the broader population (through reduced accident severity and health-system load).


When is a mandate preferable to a subsidy? Three conditions:


1. *The MEB is large and stable.* Mandates rule out the optimization that subsidies preserve. If the MEB is well-known and large, the rule-based mandate captures most of the welfare gain without requiring the subsidy's financing cost.
2. *The mandate is enforceable.* Compulsory schooling works because enrollment is checkable. Mandates on hard-to-verify activities (volunteer civic participation, low-stakes safety equipment) are harder to enforce and may not get the optimal participation rate even nominally.
3. *The mandate does not face strong autonomy or consent objections.* Mandates impose participation on parties who may not consent. Where consent objections are strong (medical procedures for adults, behavior choices in private spaces), the welfare gain from mandates is partly offset by the cost imposed on the unwilling. Subsidies preserve choice at the cost of less complete coverage.


The trade-off between subsidies and mandates is one of the central debates in positive-externality policy. We will return to it in the steel-manned Layer V chapters (especially Chapters 19 and 20 on healthcare mandates).


## 6.X Exercises


### Concept Check


**Q1.** State the inefficiency mechanism for a positive externality in terms of marginal social benefit and marginal private benefit. Compare to the negative-externality mechanism.


Hint
The wedge has the same form but opposite direction.


**Answer:** A positive externality produces a wedge between marginal social benefit (MSB) and marginal private benefit (MPB). The wedge equals the marginal external benefit (MEB). The private market settles where MPB = MPC, before the social optimum where MSB = MPC. The private quantity is therefore *less* than the social quantity by the amount that satisfies (MSB - MPC) at the private quantity. The deadweight loss is the area between MSB and MPC over the range of foregone activity. Symmetrically with negative externalities, the producer's or consumer's private optimization is internally rational; the inefficiency comes from the externality not entering their calculation. The negative case has MSC > MPC and over-production; the positive case has MSB > MPB and under-production. Both follow from Assumption 2 failing, but the policy direction inverts: negative cases call for taxes or caps (reduce activity), positive cases call for subsidies or mandates (increase activity).


**Q2.** Compute the socially optimal quantity, the deadweight loss at the private equilibrium, and the Pigovian subsidy rate for a market with MPB(Q) = 30 - 0.10 Q, MPC(Q) = 5 + 0.05 Q, and constant MEB = 10.


Hint
Same procedure as Q5.2 in Chapter 5 but with MSB instead of MSC.


**Answer:** Private equilibrium: MPB = MPC gives 30 - 0.10 Q = 5 + 0.05 Q, so 25 = 0.15 Q, Q_private ≈ 166.67. Private price = 30 - 0.10 × 166.67 ≈ 13.33.


Social optimum: MSB = MPC where MSB = MPB + MEB = 40 - 0.10 Q. Setting 40 - 0.10 Q = 5 + 0.05 Q gives 35 = 0.15 Q, Q_social ≈ 233.33. The price the producer would receive at this quantity is MPC(233.33) = 5 + 0.05 × 233.33 ≈ 16.67.


Foregone activity: Q_social - Q_private = 233.33 - 166.67 ≈ 66.67.


Deadweight loss: one-half × foregone quantity × wedge at private equilibrium. The wedge at Q_private is MSB(Q_private) - MPC(Q_private) = (40 - 0.10 × 166.67) - (5 + 0.05 × 166.67) = 23.33 - 13.33 = 10. So DWL = one-half × 66.67 × 10 ≈ 333.33.


Pigovian subsidy rate: 10 per unit (equal to MEB). With the subsidy, the consumer pays the producer's price minus the subsidy. The consumer's net price at Q_social is 16.67 - 10 = 6.67, which is below MPB(Q_social) = 30 - 0.10 × 233.33 = 6.67 (with rounding). So the consumer is content. The producer receives 16.67, which equals MPC(Q_social), so they break even at the margin. The total subsidy cost is 10 × 233.33 ≈ 2,333.33, of which 333.33 is the recovered deadweight loss and 2,000 is an inframarginal-plus-incremental transfer.


This last computation shows the *inframarginal transfer* issue concretely: the subsidy costs much more than the welfare gain it recovers, because much of the payment goes to activity that would have happened anyway. Real-world intervention design tries to target the marginal activity, with associated administrative cost.


**Q3.** Compare the structural mirror symmetry between negative and positive externalities. What is the same, and what inverts?


Hint
Diagnostic frame, intervention sign, wedge magnitude, deadweight-loss form.


**Answer:** What is the same: the diagnostic frame (Assumption 2 failing), the existence of a wedge (between the social and private curves of the relevant cost or benefit), the deadweight-loss triangle (area between MSC or MSB and the opposite private curve over the range of inefficient quantity), and the structural logic (private optimization is internally rational; the inefficiency is the omission of an external effect from the private calculus). What inverts: the sign of the wedge (MSC > MPC for negative; MSB > MPB for positive), the direction of inefficient quantity (over-production for negative; under-production for positive), the intervention direction (taxes or caps to reduce activity for negative; subsidies or mandates to increase activity for positive), and the location of the social optimum relative to the private equilibrium (left for negative; right for positive). The chapter's deeper point is that the broken-assumption label does not pin down the policy direction; the sign of the externality does. This is why the diagnostic discipline insists on naming not just "externality" but specifically the sign and magnitude.


### Application Problems


**Q1.** A private high school's graduates have a higher college admission rate than the regional average. The school argues this justifies public subsidy of its tuition because the regional graduate pool benefits when local schools are excellent. Using the chapter's framework, diagnose whether a positive externality exists and what the right intervention design would be.


Hint
What is the MEB on whom, and how would you measure it?


**Answer:**


> *Failure observed:* The school claims its graduates' superior outcomes confer broader regional benefits, justifying public investment.


> *Which assumption broke (if any):* Possibly Assumption 2, positive externality, but the magnitude and sign require careful analysis.


> *Inefficiency mechanism (candidate):* If the school's graduates do contribute to the region's economic productivity, civic participation, or human-capital base in ways the family does not capture in tuition decisions, then MSB > MPB and the family's tuition optimization is below the social optimum. But the magnitude of MEB depends on what specifically the graduates do — if they leave the region for college and do not return, the regional MEB is small. If they remain in the region and contribute to local productivity, the regional MEB is larger.


> *Candidate interventions:* Tuition subsidies (matching grants, vouchers, direct payments to the school), direct public funding (the school becomes partly publicly funded), or no intervention if the MEB is small or capturable through other channels (school's reputation increases its enrollment and revenue, which is private appropriation of much of the social return).


> *Second-order effects:* Tuition subsidies are regressive if they go to families who can afford full tuition without the subsidy — the inframarginal transfer problem in acute form. Public funding makes the school's curriculum and governance subject to public oversight, which has its own tradeoffs. The biggest second-order effect is *substitution* — public funds going to the private school may displace funding that would otherwise go to public schools serving lower-income students, which has its own positive-externality structure and is likely the bigger MEB. The diagnostic frame is symmetric, but the policy question is which margin matters more: which intervention produces the largest net MEB increase per dollar of public spending?


The deeper analytical move here is to ask whether the school is genuinely producing an externality or whether it is *capturing* a positional rent (the high admission rate of its graduates may largely reflect selection of high-ability students rather than school value-added, see Chapter 4's Q3 application problem). If selection rather than value-added is the dominant mechanism, the externality argument is much weaker. The frame from Chapter 4 (signaling and screening) and Chapter 16 (the signaling/human-capital decomposition) is the relevant addition.


**Q2.** A municipality is considering a subsidy program for solar-panel installation on residential roofs. Each installed system generates clean electricity that displaces grid electricity that would otherwise have been produced from fossil fuels. Diagnose the positive externality, distinguish it from the private benefit, and discuss the inframarginal-transfer concern.


Hint
What does each installed system do for the homeowner, and what does it do for the broader population?


**Answer:**


> *Failure observed:* Residential solar installations are below the level that would maximize total social welfare given the displaced-emissions externality from grid electricity.


> *Which assumption broke:* Assumption 2, positive externality. The MEB to the broader population (reduced air pollution, reduced climate-change contribution) is not captured in the homeowner's installation decision.


> *Inefficiency mechanism:* Homeowners weighing solar installation consider the financial return (avoided electricity bills, eventual resale value), perhaps the personal-values benefit (alignment with environmental preferences), and the up-front capital cost. They do not weigh the broader social benefit from displaced-emissions externalities. So the privately optimal installation rate is below the socially optimal rate by an amount that depends on the magnitude of the displaced-emissions MEB.


> *Candidate interventions:* Direct subsidies (state or federal tax credits, e.g., the U.S. solar investment tax credit and various state-level programs); net-metering rules (homeowners can sell excess generation to the grid at retail or wholesale rates, raising the financial return); regulatory mandates (some jurisdictions require solar on new construction). Each has different financing and behavioral structures.


> *Inframarginal-transfer concern:* A subsidy paid to all installers includes a transfer to those who would have installed without the subsidy (the inframarginal homeowners). The welfare-relevant gain is the marginal installations the subsidy actually induces. The fiscal cost substantially exceeds the welfare gain. Targeting can reduce this — subsidies graduated by income, by installation size, or by displacement of dirty grid electricity rather than by installed capacity. But targeting has administrative costs.


> *Second-order effects:* Subsidies financed from regressive taxes can have net regressive distributional impact (the subsidy itself goes to homeowners with capital, while the taxes are paid more broadly). Net-metering can create cross-subsidies in the grid (non-solar customers effectively pay for solar customers' grid infrastructure). Mandates raise construction costs and may shift building to non-mandate jurisdictions. The displacement effect itself (how much fossil-fuel generation is actually reduced) depends on the grid mix and can be smaller than the nameplate solar capacity suggests, particularly in regions with predominantly clean baseload (where solar displaces other clean generation rather than coal or gas).


**Q3.** A research foundation considers funding open-source scientific software whose use would substantially accelerate research across many fields. The original developer would charge a license fee in the absence of open-source funding, capturing some private benefit. Diagnose the positive externality and discuss how the funding decision interacts with the property-rights frame of Chapter 2.


Hint
What rights do open-source licenses preserve or surrender, and how does that affect the MEB structure?


**Answer:**


> *Failure observed:* Open-source scientific software is underprovided because the developer cannot capture the full social value of broad usage; private developers either charge license fees (reducing usage) or do not develop the software at all.


> *Which assumption broke:* Assumption 2 (positive externality), with a related Assumption 1 (property rights) component — the software has very low replication cost so exclusion rights are technically feasible (the developer can charge for licenses) but enforcement is costly and selective enforcement is morally awkward in a research community.


> *Inefficiency mechanism:* The MSB of widespread use of high-quality scientific software substantially exceeds the MPB capturable by the developer through license fees. The developer's private optimization yields either a smaller-than-optimal user base (with license fees suppressing use) or no development at all (if the expected license revenue is below the development cost).


> *Candidate interventions:* (1) Foundation funding for the developer that requires open-source release. The developer is paid for development; the software is then non-excludable for users. (2) Patent or copyright protection with mandatory licensing at controlled rates — preserves some private incentive while capping the deadweight loss from monopoly pricing. (3) Public-domain commitment in exchange for prizes or recognition (an honor-based system). (4) Pure market with paid licenses, which is the status-quo default and produces the under-provision outcome.


> *Second-order effects:* Foundation funding requires the foundation to identify which projects to fund (selection cost), creates dependence of the project on continuing foundation support, and may shape the software toward what the foundation values rather than what users value. Controlled-rate licensing preserves some private incentive but introduces administrative cost of rate-setting and verification. Honor-based systems work for some communities and not others. The status quo accepts the under-provision.


> *Connection to Chapter 2 property rights:* The open-source software case illustrates a property-rights structure intentionally narrowed — the developer surrenders the exclusion right (anyone can use) but preserves the credit right (attribution). The intervention is not "create rights" or "clarify rights" (Chapter 2's level-1 or level-2 moves) but rather "preserve specific narrow rights while waiving the broader bundle." This is a case where the diagnostic frame benefits from understanding the rights bundle as separable.


### Think Deeper


**Q1.** Compulsory schooling is one of the most successful and widespread interventions for a positive externality. Yet it has been criticized from multiple angles: as cultural homogenization, as paternalist override of family decisions, as inefficient relative to alternative arrangements (homeschooling, unschooling, voucher systems). Apply the positive-externality framework rigorously to compulsory schooling and discuss how the framework helps or fails to help with the cultural and autonomy criticisms.


**Discussion:** The economic case for compulsory schooling is among the cleanest applications of positive-externality analysis.


The MEB has multiple identifiable components: literacy and numeracy increase economic productivity in adulthood; basic civic education supports democratic participation; common educational experience facilitates social cohesion and labor-market mobility; epidemiological resilience improves as the population is better able to evaluate public-health information; the cumulative knowledge base of the society compounds across generations. Each of these is a real spillover beyond what the parent and child individually capture in the schooling decision.


Estimates of the MEB for completing high school have been the subject of substantial empirical work. The wage premium of high-school completion is partly private benefit (the graduate captures higher wages) and partly social benefit (the productivity gain spills over through higher tax revenue, lower welfare-program use, lower crime rates). The non-wage social benefits (civic participation, public-health, intergenerational human-capital transmission) are harder to measure but plausibly large.


Given these magnitudes, the subsidy + mandate combination is the textbook intervention: schools are publicly funded and attendance is required up to a certain age. The combination addresses both the financing constraint (some families could not afford schooling without subsidy) and the externality wedge (some families with means might not choose to send children to school without the mandate).


The criticisms have legitimate force in directions the marginal frame does not handle.


*Cultural homogenization:* Public schools necessarily teach a specific curriculum, in a specific language, with a specific cultural orientation. Families whose values differ from the curriculum's values experience the mandate as an imposition. The framework does not weigh this cost in its marginal calculation; it only weighs the externality wedge. Whether the externality gain justifies the autonomy cost is a value judgment outside the framework.


*Paternalist override:* The mandate by definition overrides some families' decisions. The framework justifies this by reference to the externality (the family's decision affects third parties), but the override is real and depends on whether you accept that some externalities are large enough to override decisional autonomy. Reasonable people draw the line differently.


*Alternative arrangements:* Homeschooling, unschooling, and voucher systems may capture some of the same externality at lower autonomy cost. The framework is silent on which specific institutional form is optimal; it only insists that *some* intervention is warranted by the externality. The choice among interventional forms depends on empirical questions about which forms actually capture the externality at what compliance and administrative cost.


So the framework gets you to "intervention warranted" but does not get you to "this specific institutional form is optimal." The latter requires additional analysis the framework does not provide. This is true generally: positive-externality analysis identifies the case for intervention; institutional analysis chooses the form. Both moves are necessary; neither is sufficient. The mistake to avoid is treating the framework as if it determined the institutional form, which leads to overconfident policy claims that the analysis does not support.


This is also a case where the steel-manning frame of Layer V is relevant. The educationist-progressive position emphasizes the externality and the welfare gain from universal schooling. The decentralist-conservative position emphasizes the autonomy cost and the institutional choice question. The disagreement is rarely about whether the externality exists (it does); it is about how to weigh it against autonomy and which institutional forms to use to capture it. Naming this clearly is the move that converts a tribal disagreement into an analytical one.


## Chapter Summary


Positive externalities mirror negative ones structurally. The wedge is MSB > MPB; the inefficiency is under-consumption or under-production at the private equilibrium; the deadweight loss is the triangle between MSB and MPC over the range of foregone activity. The intervention direction inverts: where negative externalities call for taxes or caps to shrink activity, positive externalities call for subsidies or mandates to expand it.


We constructed the diagnostic machinery numerically (vaccine example) and described it spatially (the mirror of Chapter 5's central diagram). The deadweight-loss area gives the welfare available from successful intervention; the Pigovian subsidy rate equals MEB at the optimum.


Three modern examples replaced the older Pigou canon: vaccine herd immunity, private R&#x26;D in pharmaceuticals, rural broadband infrastructure. Each fits the diagnostic frame and has its own intervention catalog with characteristic second-order effects.


We named three categories of subsidy second-order effects: financing cost (the marginal cost of public funds is above one), inframarginal transfer (subsidy payments to activity that would have happened anyway), and behavioral response (subsidies can signal endorsement, with effects in either direction). These second-order effects mean the textbook "subsidy equal to MEB" is the corner case of a richer optimization problem; in practice, optimal subsidies are below MEB and combined with targeting and non-price instruments.


Mandates are an alternative to subsidies, preferable when MEB is large and stable, mandates are enforceable, and autonomy objections are weak. The choice between subsidies and mandates is one of the central debates in positive-externality policy and recurs throughout Layer V.


Chapter 7 turns to the bidirectional case (Coase theorem). When the externality is jointly produced and the affected parties can identify each other and bargain, the Pigovian intervention may not be necessary. The chapter develops the theorem precisely, then unpacks its real-world limits, when bargaining works, when it does not, and why the misreading of Coase as "leave it to the market" is widespread but wrong.

© Socratopia — socratopia.app← PreviousNegative Externalities — Pollution, Congestion, and the Marginal-Social-Cost FrameNext →The Coase Theorem and Its Real-World Limits•*The textbook line that subsidy equals MEB turns out to be just the corner case — financing cost, inframarginal transfers, and behavioral signals all push the real optimum below it. Want to dig into Coase together next?

Download FreeSocratopia · No reading required · No language barrier