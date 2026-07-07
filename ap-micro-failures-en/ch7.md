# Chapter 7: The Coase Theorem and Its Real-World Limits


We have spent two chapters on externalities and their Pigovian interventions. Both chapters implicitly assumed that the affected third party is either unable or too costly to identify and bargain with directly. So policy operates through a tax, subsidy, cap, or mandate that the government imposes on the producer or consumer without involving the affected party in the trade. That is the modal real-world situation. But it is not the only situation.


Some externality cases have a specific structural feature: the affected parties are identifiable, the costs are estimable, and bargaining between the parties is feasible. In those cases, a different intervention strategy becomes available — assign clear property rights and let the parties bargain to the social optimum. The theoretical foundation for this approach is the Coase theorem.


The Coase theorem is one of the most-cited and most-misread results in microeconomics. The cited version (often paraphrased as "if transaction costs are zero, bargaining produces the efficient outcome regardless of how rights are assigned") is technically correct but importantly misleading without its qualifications. The real-world limits (what happens when the assumptions fail) are where the diagnostic action lies.


This chapter does three things. First, state the theorem precisely. Second, work through cases where bargaining does and does not solve the externality problem. Third, identify the three structural conditions that determine which side of the theorem's domain you are on. The chapter modernizes the canonical example (the rancher-farmer case of the original Coasean expositions is banned per §5.1) and uses two contemporary cases instead: a noise externality between a neighbor's HVAC unit and an adjacent property, and a workspace externality between two startups sharing a coworking space.


## 7.1 The Theorem, Stated Precisely


The Coase theorem is best understood as a conditional claim with explicit assumptions. The folk statement loses force without them.


**Coase theorem (precise version):** In a setting with (a) clear, well-defined, transferable property rights; (b) zero transaction costs to bargaining; and (c) no income effects in the relevant range; the bargaining outcome between affected parties is *Pareto-efficient* and *invariant* with respect to how the initial property rights are assigned.


Each clause does work. Clear, well-defined, transferable rights mean the bargaining has a starting point that both parties recognize and can transact over. Zero transaction costs mean the parties can identify each other, negotiate, write a contract, and enforce it without dissipating the gains from trade in bargaining costs. No income effects in the relevant range mean the parties' willingness to pay or accept does not depend strongly on which side starts with the right (a side-payment that transfers wealth does not change the bargaining equilibrium because the parties' marginal valuations are roughly constant in wealth at the relevant scale).


The conclusion has two parts:


- *Pareto-efficient outcome.* The post-bargaining allocation maximizes total surplus given the parties' preferences and technology. No further trade can make either party better off without making the other worse off.
- *Invariant outcome.* The same level of the externality activity emerges regardless of who starts with the right. The distributional consequences differ across initial assignments (whoever has the right benefits from receiving payment for not exercising it or for tolerating its exercise), but the quantity of the externality is the same.


The intuition for invariance: regardless of who starts with the right, the party who values it more will end up holding it after bargaining. If the polluter has the right to pollute, the affected party will pay them to reduce pollution up to the point where the marginal payment equals the marginal harm. If the affected party has the right to clean air, the polluter will pay them for permission to pollute up to the point where the marginal payment equals the marginal value of polluting. In either case, the marginal trade-off is the same (the polluter's marginal value of polluting equals the affected party's marginal cost of being polluted) and so the equilibrium pollution level is the same.


That is the textbook result. It is correct under the stated assumptions. It is also, in real cases, almost never satisfied.


## 7.2 A Numerical Walkthrough


Consider the HVAC noise externality. A homeowner's central air-conditioning unit (the polluter) operates during summer afternoons. The neighbor (the affected party) finds the noise unpleasant. The marginal value of each hour of operation to the homeowner is positive and declining (the first hour of cooling is most valuable, the tenth hour less so). The marginal harm of each hour of operation to the neighbor is positive and roughly constant (each hour is about equally annoying).


Concrete numbers. Homeowner's marginal value of operation hours per day: MV(h) = 30 - 2h USD per hour, where h is hours per day. Neighbor's marginal cost of operation hours per day: MC(h) = 4 USD per hour, constant.


The social optimum is where MV(h) = MC(h): 30 - 2h = 4, so h_social = 13 hours per day.


Now consider two initial assignments of the right.


**Case A: Homeowner has the right to operate the HVAC freely.** Without bargaining, the homeowner operates up to MV(h) = 0, so h = 15 hours per day. The neighbor's total cost is 4 × 15 = 60 USD per day.


Can the neighbor pay the homeowner to reduce operation? The neighbor's willingness to pay for reducing operation from 15 to 14 hours is 4 USD (the marginal harm at 15). The homeowner's willingness to accept is MV(15) = 30 - 30 = 0 USD (their marginal value at hour 15 is zero). The neighbor pays 4 USD (or anything between 0 and 4) and the homeowner reduces by one hour. Both parties are better off.


This continues. At h = 14, the neighbor's willingness to pay is 4, the homeowner's willingness to accept is MV(14) = 2. The neighbor pays at least 2 (and up to 4), and the homeowner reduces by another hour.


At h = 13, the neighbor's willingness to pay is 4, the homeowner's willingness to accept is MV(13) = 4. The trade is exactly balanced. No further reduction is mutually advantageous.


At h = 12, the neighbor's willingness to pay is still 4, but the homeowner's willingness to accept is MV(12) = 6. The homeowner would lose more in foregone value than the neighbor gains in reduced harm. No trade.


So the bargaining equilibrium under Case A is h = 13 — the social optimum.


**Case B: Neighbor has the right to a quiet afternoon (the HVAC cannot operate without their consent).** Without bargaining, h = 0. The homeowner's total foregone value is the integral of MV from 0 to 15, which is one-half × 15 × 30 = 225 USD per day.


Can the homeowner pay the neighbor to allow operation? At h = 0, the homeowner's marginal value is MV(0) = 30, and the neighbor's marginal cost is MC(0) = 4. The homeowner pays at least 4 (and up to 30), and the neighbor allows one hour. Both better off.


This continues up to h = 13, the social optimum, where MV = MC.


The bargaining equilibrium under Case B is also h = 13 — the same social optimum.


Notice the invariance. The same physical outcome (13 hours of operation per day) emerges from both initial assignments. The distributional consequences differ: under Case A, the homeowner receives payment from the neighbor and ends up with more wealth; under Case B, the neighbor receives payment from the homeowner and ends up with more wealth. But the externality activity itself converges to the social optimum in either case.


This is the Coase theorem at work. The market does not "internalize" the externality in the Pigovian sense (no tax); instead, the parties bargain to internalize it themselves, and the outcome is efficient.


### Definition: Coasean Bargaining


*Coasean bargaining* is the direct negotiation between an externality-generating party and an affected party, made possible by clear property rights, in which side payments adjust each party's incentive structure to achieve the socially efficient activity level without a third-party intervention.


In plain language: when property rights are clear and bargaining is cheap, the parties can solve the externality problem by paying each other to adjust the activity. The government does not need to set a Pigovian tax; the parties set the equivalent through their own contracts.


The corollary: if the parties can solve the problem themselves, the Pigovian-tax intervention may be unnecessary and even counterproductive (taxes have administrative costs; if bargaining is feasible, those costs are avoidable). The Coasean result thus provides an alternative to the Pigovian frame, applicable in specific structural conditions.


## 7.3 The Three Structural Conditions That Determine Where Coase Applies


The Coase theorem is technically correct but its applicability depends on three structural conditions that limit the real-world domain. Each condition, when violated, points to a different mode of intervention.


### Condition 1: Identifiable, Clear, Transferable Property Rights


The parties have to know who holds the right and what the right covers. Vague rights (the "uncertain mineral rights" example of Chapter 2) prevent bargaining because the parties cannot identify what is on offer. Non-transferable rights prevent the side payments that drive the Coasean outcome.


When this condition fails, the diagnosis falls back to Chapter 2's property-rights framework. The intervention is to clarify or assign the rights, after which bargaining may become feasible (or after which a Pigovian intervention becomes designable).


### Condition 2: Low Transaction Costs


The parties have to identify each other, negotiate, contract, and enforce at a cost low enough to leave net gains from trade.


Real-world transaction costs include:


- *Identification cost.* The polluter and the affected party have to know who the other is. For a small number of identifiable parties (the HVAC and the neighbor next door), this is easy. For diffuse externalities (carbon emissions from a power plant affecting everyone), this is impossible.
- *Negotiation cost.* The parties have to communicate, propose terms, evaluate counter-offers, reach agreement. This rises with the number of parties (the *N-party bargaining* problem) because each pair of parties must negotiate or some coordinated process must replace pairwise negotiation.
- *Contracting cost.* The agreement has to be written or otherwise made enforceable. Standard contract law handles many cases; novel cases may require custom contract design with legal advice.
- *Enforcement cost.* The agreement has to be enforced if either party fails to comply. This is feasible for clear, observable violations but harder for outcomes that depend on unobservable actions (the moral-hazard problem of Chapter 4 appears here).


The two-party HVAC case has low transaction costs because both parties can find each other (they live next door), can communicate easily, can write a simple agreement, and can enforce by reciprocal pressure or by formal legal process. So Coasean bargaining works.


The carbon-emissions case has astronomical transaction costs. The polluter (the power plant) and the affected parties (everyone in the path of the resulting climate impact, including people not yet born) cannot identify each other in any operational sense. Coasean bargaining is not just costly; it is not even conceptually possible. Pigovian intervention is the alternative.


Between these poles sits a range of intermediate cases. A small number of affected parties with high per-party harm: bargaining is feasible. A moderate number of parties: bargaining is feasible with cooperative-association structure (homeowners' associations, neighborhood compacts). A large number of dispersed parties: bargaining is not feasible and Pigovian intervention is required.


### Condition 3: No Significant Income Effects in the Relevant Range


The invariance result depends on the parties' marginal valuations being roughly constant across the wealth-redistribution that the initial-rights assignment implies. If the parties' willingness to pay or accept depends strongly on their wealth, the post-bargaining allocation will differ depending on who starts with the right, and the invariance fails.


In the HVAC example, both parties' marginal valuations are roughly constant in wealth at the small scale of the side payments (a few dollars per day). So invariance approximately holds. In larger-stakes cases (industrial pollution affecting community health, with potentially substantial transfers between parties), income effects can be material, and the post-bargaining outcomes differ (sometimes substantially) depending on who starts with the right.


This is where the standard "Coase theorem says it does not matter who starts with the right" misreading goes wrong. The theorem says invariance holds *under the no-income-effects assumption*. The assumption fails for many real cases. When it fails, the distribution of rights matters not just distributionally (which is unavoidable) but allocatively (the equilibrium quantity of the externality activity differs depending on the initial assignment).


In practice, this means the choice of initial rights assignment is a *substantive* policy decision even in cases where Coasean bargaining is feasible. If the polluter starts with the right, the equilibrium pollution level may be higher than if the affected party starts with the right, because the polluter's marginal valuation of pollution rises with their wealth more sharply than the affected party's marginal cost of being polluted rises with theirs (or some analogous asymmetry).


The Coase corollary, properly stated, is: *if* the no-income-effects assumption holds, the initial assignment of rights affects only distribution and not allocation. If the assumption fails, both distribution and allocation depend on the assignment, and the policymaker has to think about which assignment produces which equilibrium.


## 7.4 The Reciprocity Insight


Coase's deepest contribution is not the invariance result per se but the *reciprocity insight*. The classical pre-Coase view was that an externality has a clear "source" (the polluter) and a clear "victim" (the affected party), with the policy task to make the source pay the victim. Coase observed that this view is wrong: externalities are *jointly produced*.


Return to the HVAC case. The noise externality exists because the HVAC operator chose to put their unit in a location where the neighbor lives, *and* because the neighbor chose to live in a location adjacent to the HVAC. Either choice could have been different. If the neighbor had moved elsewhere, the HVAC would still operate but would not bother anyone. If the HVAC had been placed on the other side of the homeowner's house (further from the property line), the operation would still impose private cost but not external cost. Both parties contributed to the existence of the externality by their joint location choices.


This matters because it changes the policy question. The pre-Coase view asked: how do we make the polluter pay? The Coase view asks: which party can avoid the externality at lower cost? Whoever can avoid more cheaply is, in the efficiency sense, the "right" party to bear the obligation. The location of liability does not follow from a moral judgment about who caused the harm; it follows from the engineering question of who can avoid it more cheaply.


This is a hard insight. It runs against deep moral intuitions. The intuition is that the polluter caused the harm and so should bear the cost. The Coasean insight is that in a world of joint location choices and joint activity choices, calling one party "the polluter" and the other "the victim" is itself a choice we make about how to frame the situation. The economically efficient framing is to identify who can avoid more cheaply and assign the obligation accordingly.


This does not mean moral judgments are irrelevant. They tell us how we want to distribute the welfare consequences of the externality. But the *efficient* allocation (who actually does the avoiding) is determined by the relative avoidance costs, and the rights assignment that produces the efficient allocation is the one that places liability on the lower-cost avoider.


### Common Misconception


*Misconception:* "The Coase theorem proves that government intervention in externalities is unnecessary; private bargaining will solve the problem."


*Why this is wrong:* The theorem says private bargaining will produce the efficient outcome *under* clear rights, zero transaction costs, and no significant income effects. Each condition fails in most real cases. Carbon emissions involve billions of affected parties spread across centuries — transaction costs are infinite. Most pollution involves diffuse harm on parties who cannot easily identify the polluter or each other. Many externality activities operate at scales where income effects are non-trivial. The theorem identifies a specific small class of cases (clearly identifiable two-party or small-N-party situations with well-defined rights) where bargaining is feasible. For the much larger class of cases outside this domain, the theorem implies that some form of structured intervention (Pigovian tax, cap, regulation, or rights creation followed by trading) is needed precisely because private bargaining cannot solve the problem. The libertarian read of Coase as "leave it to the market" misreads the theorem by ignoring its assumptions.


## 7.5 Two Modern Worked Cases


### Case 1: Two Startups Sharing a Coworking Space


A small office contains two startups: an analytics firm that needs focused quiet work and a software-as-a-service firm that has frequent customer calls. The analytics firm finds the calls distracting; the SaaS firm cannot do its work without calls. They share the lease on the same single floor.


Diagnose using the Card.


> *Failure observed:* The two firms' compatibility is poor. Without coordination, the analytics firm bears the noise cost; the SaaS firm bears the silent-pressure cost if they reduce calls.


> *Which assumption broke:* Assumption 2, negative externality, bidirectional (the analytics firm's preference for quiet imposes operational cost on the SaaS firm; the SaaS firm's calls impose cost on the analytics firm). Both firms contributed to the situation by signing the joint lease.


> *Inefficiency mechanism:* MSC of either firm's activity exceeds MPC by the MEC of disrupting the other. The activity levels at the private equilibrium (each firm operating as if the other did not exist) produce harm beyond what either bears.


> *Candidate interventions (Coasean):* The two firms can bargain. They might split the space (assign one party a quiet end and the other a call end), schedule calls during specific hours, fund a phone booth or partition, or one firm can buy out the other's lease. Each is a side payment of some form (an investment in shared infrastructure, a time-allocation contract, a buyout). The Coasean conditions hold: parties identifiable, transaction costs low, no major income effects.


> *Second-order effects:* If they split the space, the analytics firm gets quieter conditions but loses some flexibility; the SaaS firm gains call space but loses some collaboration with the other side. If they schedule, both firms gain predictability but lose some adaptive capacity. If they buy out, one firm gains full control and the other relocates with some inconvenience.


Notice that in this case, the Pigovian intervention (a third party imposing a noise rule) would be both unnecessary and likely worse than the Coasean outcome, because a third party does not know which party can avoid more cheaply. The two firms know.


### Case 2: HVAC Noise to an Adjacent Property


We worked through this case numerically in §7.2. The bargaining outcome converges to the social optimum (13 hours per day in the example) regardless of initial rights assignment.


But notice that the case in reality is rarely just between the two parties. There may be a third neighbor on the other side, a property association with its own rules, a municipal noise ordinance with thresholds. As the number of parties grows, the transaction costs of pure bilateral bargaining rise. At some scale, a formal mechanism (a homeowners' association rule, a municipal noise ordinance) replaces pure bargaining. The hybrid system retains some Coasean elements (parties can petition for variances) within an institutional structure that handles the multi-party coordination problem.


## 7.6 What Coase Means for Policy Design


Three takeaways.


First, the Coase theorem is a *narrow* result with broad implications. The narrow result is that bargaining produces efficient outcomes in a specific class of cases (clear rights, low transaction costs, no income effects). The broad implication is that *where these conditions hold*, the policy task is to facilitate bargaining (by clarifying rights, lowering transaction costs through contract templates and dispute resolution mechanisms, and so on) rather than to impose a Pigovian intervention.


Second, the Coase theorem is *limited* — most real-world externality problems do not satisfy the conditions. For these cases, the policy task is to choose among intervention forms (Pigovian taxes, caps, regulations, rights creation followed by trading), with the choice determined by the structural sub-diagnosis we developed in Chapter 5.


Third, the rights-assignment question is a substantive policy decision even when Coasean bargaining is feasible. Income effects, distributional concerns, and pre-existing entitlements all matter. The Coase theorem does not say "rights assignment does not matter"; it says "rights assignment does not matter for the efficient quantity *under* the no-income-effects assumption." Once you relax that assumption, the assignment matters substantively, and you have to choose.


These takeaways set up Chapter 8 (Pigovian taxes versus cap-and-trade) and Chapter 9 (tax incidence). For cases outside the Coasean domain, those chapters develop the alternative intervention designs.


## 7.X Exercises


### Concept Check


**Q1.** State the Coase theorem precisely, including all three assumption clauses.


Hint
The folk version drops the assumptions; the precise version keeps them.


**Answer:** The Coase theorem states that in a setting with (a) clear, well-defined, transferable property rights; (b) zero transaction costs to bargaining; and (c) no significant income effects in the relevant range of wealth redistribution, the bargaining outcome between affected parties is Pareto-efficient (no further trade can improve either party without harming the other) and invariant with respect to the initial assignment of rights (the same equilibrium quantity of the externality activity obtains regardless of who starts with the right). The distributional consequences differ across initial assignments (whoever has the right captures rent) but the equilibrium quantity is the same. Each assumption clause does work: clear rights allow bargaining to start; zero transaction costs allow the bargaining to complete without dissipating the gains; no income effects keep the marginal valuations constant in wealth so the side payments do not change the bargaining equilibrium. The result is widely cited in shortened forms that drop one or more of these assumptions, producing misleading conclusions about its scope.


**Q2.** Explain the reciprocity insight and why it is the deepest of Coase's contributions.


Hint
Externalities are not produced by one party alone.


**Answer:** The reciprocity insight is that externalities are jointly produced by the parties' choices of location, activity, and timing. The pre-Coase view treated the externality as having a clear "source" (the polluter) and a clear "victim" (the affected party), with the policy task being to make the source compensate the victim. Coase observed that this framing is itself a choice (the externality would not exist if either party had chosen differently (the polluter could be elsewhere, the affected party could be elsewhere). Both parties contributed by their joint location decisions. The efficient assignment of liability does not follow from a moral judgment about who caused the harm; it follows from an engineering question about who can avoid the externality at lower cost. The lower-cost avoider should bear the obligation, because welfare is maximized when the avoidance happens where it is cheapest. This is the deepest of Coase's contributions because it changes the policy framing from punitive ("make the polluter pay") to allocative ("place liability where avoidance is cheapest"). It does not say moral judgments are irrelevant) they tell us how to distribute the welfare consequences, but it does say that the efficient outcome is determined by avoidance costs, not by who is "at fault."


**Q3.** Distinguish the Coasean intervention space from the Pigovian intervention space, and state the structural conditions that determine which applies.


Hint
The three assumption conditions for Coase determine when the Pigovian alternative is necessary.


**Answer:** The Coasean intervention space involves clarifying property rights and lowering transaction costs to enable direct bargaining between the externality-generating party and the affected party. The Pigovian intervention space involves a third-party (usually government) imposition of a tax, subsidy, cap, or regulation that aligns private incentives with social outcomes. The three structural conditions determine which applies:


- *Identifiability and clarity of property rights:* If rights are unclear or not transferable, Coasean bargaining cannot start; the intervention is to clarify rights (Chapter 2's framework), and Pigovian alternatives may also be considered.
- *Transaction costs:* If the affected parties are diffuse, not identifiable, or numerous enough that coordination is expensive, transaction costs exceed the bargaining gains; Pigovian intervention substitutes for impossible Coasean bargaining.
- *Income effects:* If income effects are large enough that the post-bargaining allocation depends on initial rights assignment, the policymaker must choose the rights assignment with allocative consequences in mind; the choice itself is a Pigovian-style substantive policy decision.


The classes overlap: in some cases, the policy is to clarify rights *and* impose a Pigovian backstop in case bargaining fails. In other cases, the rights assignment substitutes entirely for Pigovian intervention (cap-and-trade systems, Chapter 8, are an example: the policy creates new tradable rights and then lets bargaining produce the efficient quantity). The diagnostic discipline is to ask, for each specific case, whether the Coasean conditions hold, and to choose the intervention accordingly.


### Application Problems


**Q1.** A homeowner's central air conditioning unit operates with marginal value MV(h) = 25 - h USD per hour for h hours per day. The neighbor's marginal cost is MC(h) = 5 USD per hour. Compute the social optimum and the equilibrium outcomes under both initial rights assignments.


Hint
Use the same procedure as the §7.2 walkthrough.


**Answer:** Social optimum: MV(h) = MC(h) gives 25 - h = 5, so h_social = 20 hours per day.


Case A (homeowner has the right): Without bargaining, homeowner operates to MV(h) = 0, so h = 25 hours per day (in practice capped at 24, but assume continuous for the example). The neighbor's marginal cost at h = 25 is 5, the homeowner's marginal value at h = 25 is 0. The neighbor pays up to 5 to reduce operation by an hour; the homeowner accepts any positive payment. Trading continues to h = 20, where MV = 5 = MC. No further mutually advantageous trade. Equilibrium h = 20.


Case B (neighbor has the right): Without bargaining, h = 0. The homeowner's marginal value at h = 0 is 25; the neighbor's marginal cost at h = 0 is 5. The homeowner pays up to 25 for the first hour, the neighbor accepts at least 5. Trading continues to h = 20, where MV = 5 = MC. Equilibrium h = 20.


Same equilibrium quantity in both cases (the invariance result). The distributional outcomes differ: under Case A, the neighbor pays the homeowner roughly 5 USD per reduced hour for hours 21–25 (depending on bargaining details), total transfer roughly 5 × 5 = 25 USD per day. Under Case B, the homeowner pays the neighbor for hours 1–20; the average per-hour payment is roughly (25 + 5)/2 = 15, total transfer roughly 15 × 20 = 300 USD per day. The transfer differs by a factor of more than 10 across initial assignments, while the equilibrium hours of operation are identical.


This is the Coase invariance in operation: the same physical outcome, very different distributional outcomes. The policy choice of who starts with the right is a substantive distributional decision even when it does not affect efficiency.


**Q2.** A small office building has one tenant whose business generates significant pedestrian traffic that benefits the building's other ground-floor retail tenants (the high traffic produces walk-in customers). The building manager is considering renegotiating leases to reflect these spillovers. Diagnose using the Card, and discuss the limits of the Coasean approach when many parties are involved.


Hint
The spillover is positive, the parties are identifiable, but how many of them are there?


**Answer:**


> *Failure observed:* The high-traffic tenant generates positive spillovers for other tenants without capturing the value; the high-traffic tenant under-invests in attracting traffic relative to the social optimum within the building.


> *Which assumption broke:* Assumption 2, positive externality (the traffic benefits other tenants), unidirectional from the high-traffic tenant to the other tenants.


> *Inefficiency mechanism:* MSB of the high-traffic tenant's investment in attracting traffic exceeds MPB (the high-traffic tenant captures only their own incremental sales, not the other tenants' incremental sales). The tenant under-invests in traffic-attracting activities (signage, hours, marketing).


> *Candidate interventions (Coasean):* The other tenants can pay the high-traffic tenant for traffic-attracting investments. The building manager can facilitate this by lower rent for the high-traffic tenant subsidized by higher rent for the beneficiary tenants. The lease structure itself can include traffic-sharing arrangements.


> *Limits of pure Coasean bargaining:* The number of beneficiary tenants is small (a handful), so bilateral bargaining is in principle feasible. But each tenant has incentive to free-ride (let other tenants pay the high-traffic tenant and benefit anyway), which makes voluntary contribution difficult. This is the *public-good* structure (Chapter 11) within the building — the high-traffic tenant's traffic attraction is non-excludable for the beneficiaries (you cannot stop a customer who came for the high-traffic tenant from then shopping at the others).


> *Hybrid interventions:* The building manager acts as a coordinator. They can impose a rent structure that captures the externality (high-traffic tenant pays lower rent, beneficiary tenants pay higher rent, with the differential reflecting the externality magnitude). The manager solves the free-rider problem because they can require participation as a condition of the lease.


> *Second-order effects:* The manager's intervention solves the coordination problem at the cost of imposing rent terms that some tenants might prefer not to pay. The accuracy of the rent differential depends on estimating the externality magnitude. Beneficiary tenants who would not have located in the building without the high-traffic tenant face a distributional rent shift but no welfare loss (they are still better off in the building than not). Beneficiary tenants who would have been happy in the building without the high-traffic tenant pay rent for benefits they value less than the rent.


This problem illustrates how the Coasean frame, while applicable in principle, requires institutional support (the building manager as coordinator) when the number of parties is more than two. The lease structure substitutes for individual bargaining; the manager's institutional role lowers transaction costs and prevents free-riding. Without the manager, the externality might persist as the beneficiaries fail to coordinate.


**Q3.** A homeowner whose property is upwind of a neighbor's grilling activity finds the smoke unpleasant during summer barbecue season. The neighbor knows about the complaint but values their grilling time. Diagnose using the Card and discuss why this case is genuinely Coasean despite the parties' potential reluctance to bargain.


Hint
Bargaining can happen even when one side dislikes the activity in principle.


**Answer:**


> *Failure observed:* Grilling smoke imposes external cost on the upwind homeowner. The neighbor's grilling activity is below the social optimum if the upwind homeowner has no recourse; or above the social optimum if the neighbor faces no constraints.


> *Which assumption broke:* Assumption 2, negative externality. Real, identifiable, bidirectional (the neighbor chose to live adjacent to the upwind homeowner; the upwind homeowner chose to live adjacent to the neighbor; both choices contributed).


> *Inefficiency mechanism:* MSC of the grilling activity exceeds MPC by the MEC of smoke on the upwind homeowner. Without intervention, the neighbor optimizes at h_private where MPB = MPC, beyond the social optimum h_social where MPB = MSC.


> *Coasean conditions:* Parties identifiable (they live next to each other), property rights effectively clear (most jurisdictions allow grilling but recognize a homeowner's general right to use their property), transaction costs low (a conversation between neighbors), no significant income effects in the small per-event scale.


> *Candidate interventions (Coasean):* The upwind homeowner can pay the neighbor to grill less, grill at different times, grill in a different location, or invest in better smoke control (a different grill, a different fuel, a windscreen). The neighbor can adjust grilling behavior without payment if the upwind homeowner expresses preferences clearly. Either direction works.


> *Why parties might resist bargaining:* The Coasean frame predicts efficient outcomes but does not address the social dynamics of neighborly relationships. Many neighbors resist explicit bargaining because the implicit framing ("you should pay me for tolerating you" or "I should pay you for not being annoyed") feels confrontational. Informal accommodation through goodwill is common but may not converge to the social optimum because the parties cannot verify the marginal calculation.


> *Second-order effects:* Explicit Coasean bargaining can damage neighborly relationships even when the welfare math is favorable. The informal-accommodation approach preserves the relationship but may leave welfare on the table. Hybrid approaches (an HOA rule, a municipal ordinance with informal exceptions) provide an institutional frame that depersonalizes the bargaining.


This case illustrates the limits of pure Coasean analysis even when the conditions are nominally satisfied. The bargaining cost in social terms can be higher than the bargaining cost in monetary terms; the parties may rationally avoid explicit bargaining to preserve relationships. The diagnostic frame helps you see what the welfare math says; the social institutional frame (Chapter 13's polycentric governance, in part) helps you see how the bargaining actually happens in real communities.


### Think Deeper


**Q1.** The reciprocity insight argues that liability should be assigned to the lower-cost avoider, not to whoever is morally "at fault." Some critics argue that this is morally repugnant — it asks the victims of a polluter's activity to bear the cost of moving away if their cost of moving is less than the polluter's cost of reducing pollution. Discuss whether the reciprocity insight is morally defensible, where it is most controversial, and how a thoughtful policymaker should weight efficiency against distributional moral concerns.


**Discussion:** This is one of the deepest tensions in applied economic theory.


The reciprocity insight is descriptively correct: in many real cases, the assignment of liability to the lower-cost avoider produces a Pareto-efficient outcome. If the upwind homeowner can move at low cost and the polluter's cost of reducing pollution is high, then assigning liability to the upwind homeowner (no obligation on the polluter) produces a higher total welfare than assigning liability to the polluter. The homeowner moves; everyone is better off in total.


But the welfare math hides a distributional choice. By assigning liability to the upwind homeowner, we are saying that their *moving* is the optimal response, which puts the cost of accommodating the polluter's activity on the upwind party. The polluter continues, the upwind party moves. From the polluter's perspective, they have done nothing wrong; from the upwind party's perspective, they have been forced to abandon their home because someone else decided to do something annoying nearby.


The moral defensibility depends on several factors.


(1) *Who came first.* If the upwind homeowner has lived there for decades and the polluter just opened, there is a strong moral case that the polluter should bear the cost. The pre-existing party did not consent to the new activity; the new party can be considered to have implicitly accepted that they were entering an existing situation. The "coming to the nuisance" doctrine in nuisance law roughly captures this.


(2) *Distributional considerations.* If the polluter is wealthy and the upwind party is not, the welfare math may favor the upwind party moving (low monetary cost) but the distributional concern is that the wealthy polluter is effectively pricing out the poorer homeowner. Whether this is acceptable depends on broader views about the legitimacy of wealth-based crowding-out.


(3) *Public-good aspects.* If the polluter is providing a service that benefits the broader community (a hospital with helicopter access, a school with playground noise), the community may have an interest in the polluter continuing even at the upwind party's cost. The upwind party's cost is real but the broader benefit may dominate.


(4) *Health effects.* If the externality affects health (pollution, noise causing sleep disruption), the cost of "moving" is not just monetary; it includes health damage during the period before moving is complete. The marginal calculus has to count this.


The thoughtful policymaker, equipped with the diagnostic frame, separates the efficiency question (who can avoid more cheaply?) from the distributional question (who should bear the cost?). The two questions can have different answers, and the policy decision integrates them. The Coasean frame is silent on the integration; it just identifies the efficient quantity. The integration is a value judgment outside economics.


Two illustrative cases. In the HVAC example, the bargaining outcome converges to 13 hours of operation regardless of initial assignment (if income effects are negligible). The distributional question of who pays whom is the only thing the rights assignment determines. A policymaker might choose to assign the right to the neighbor (so the homeowner pays for permission to operate) on the grounds that pre-existing residents have priority over new operating choices. The efficiency is unchanged; the distribution favors the pre-existing residents.


In a case with significant income effects (say, a polluting factory in a low-income neighborhood) the bargaining outcome may favor more or less polluting activity depending on the initial assignment. Assigning the right to the residents (factory must purchase permission) produces less pollution because the residents' wealth threshold for accepting payment is binding. Assigning the right to the factory (residents must purchase reduction) produces more pollution because the residents' willingness-to-pay is constrained by their income. A policymaker concerned about distributional fairness assigns the right to the residents; a policymaker concerned only about aggregate welfare picks the assignment that maximizes total surplus (which depends on the income-effect direction).


So the answer is: the reciprocity insight is morally defensible *as an efficiency claim* — placing liability on the lower-cost avoider does maximize total welfare. It is not a complete moral theory; it does not say what to do when efficiency and distribution conflict. A thoughtful policymaker uses the insight to identify what the efficient assignment would be, then makes a distributional judgment about whether the efficient assignment is also the fair one. Sometimes they coincide; sometimes they do not. Naming the distinction openly is the analytical discipline that the Coasean frame supports.


## Chapter Summary


The Coase theorem is a conditional result: under clear rights, zero transaction costs, and no significant income effects, bargaining between affected parties produces the efficient quantity regardless of how rights are initially assigned. The result is widely cited in misleading shortened form ("if transaction costs are zero, bargaining is efficient") that drops the assumptions and produces overconfident policy claims.


The three structural conditions (identifiable rights, low transaction costs, no income effects) define the domain of Coasean intervention. For two-party or small-N-party cases with clear rights and low coordination costs, Coasean bargaining substitutes for Pigovian intervention. For diffuse externalities with billions of affected parties (carbon emissions, broad pollution, climate change), transaction costs preclude bargaining and Pigovian intervention is necessary.


The reciprocity insight is the deepest of Coase's contributions. Externalities are jointly produced by parties' location, activity, and timing choices. The efficient assignment of liability is to the lower-cost avoider, not to whoever is morally "at fault." This insight is descriptively correct but is silent on the distributional question (it tells you what is efficient, not what is fair). Thoughtful policy integrates the efficiency analysis with distributional judgments.


We worked through two modern cases (the HVAC noise externality and the coworking-space shared-resource externality) to illustrate Coasean dynamics. We also examined the limits of Coasean analysis when the conditions fail: diffuse externalities, multi-party coordination, and significant income effects each push the policy toward institutional or Pigovian alternatives.


Chapter 8 examines the alternative-intervention design space for cases outside the Coasean domain: Pigovian taxes versus cap-and-trade. The two are not interchangeable; the choice depends on the structural sub-diagnoses (constant versus quantity-dependent MEC, smooth versus threshold marginal damage, observable versus measurable activity). Chapter 9 then traces who actually pays the externality tax once incidence is properly accounted.

© Socratopia — socratopia.app← PreviousPositive Externalities — Underproduction at EquilibriumNext →Pigovian Taxes and Cap-and-Trade — Price versus Quantity Instruments•*Coase's deepest insight — that externalities are jointly produced — tells you what's efficient but stays silent on what's fair. Next chapter is Pigovian tax versus cap-and-trade; want to work through it together?

Download FreeSocratopia · No reading required · No language barrier