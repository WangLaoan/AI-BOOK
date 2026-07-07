# Chapter 4: Information Asymmetry as Diagnostic — Three Variants


We now turn to Assumption 3. The standard model says buyers and sellers know the same things about the good being traded. Real markets often violate this: one side knows something material that the other does not, and the trade goes wrong in characteristic ways. Information asymmetry is the third major failure category and is the topic of Chapters 14 through 17 of this book.


This chapter does for information asymmetry what Chapter 3 did for externalities: takes a casual concept and rebuilds it carefully, distinguishing the structurally distinct sub-cases that get confused in casual usage. The payoff is precision. By the end, you should be able to look at any candidate information-asymmetry case and ask which of three variants it is, because the inefficiency mechanism and the intervention space differ across the three.


The three variants are:


- **Hidden type**: one party has private information about a *fixed characteristic* relevant to the trade that the other party cannot observe. The seller of a used car knows whether it is a lemon; the buyer cannot tell. The insurance customer knows their actuarial risk class; the insurer can only estimate. This produces *adverse selection*, where the average quality in the market reflects the worst types' incentives.
- **Hidden action**: both parties know the relevant types at the start, but one party takes an *action after contracting* that the other cannot observe and that affects the contract's outcome. The insured driver chooses how carefully to drive after the insurance is in place; the insurer cannot watch. This produces *moral hazard*, where the cost-sharing in the contract distorts the unobservable action.
- **Hidden signal**: both parties would benefit from sharing information about types, but the act of sharing is itself complicated by the parties' incentives to misrepresent. The job applicant wants to communicate ability; the employer wants to know it; ordinary speech is cheap and easily mimicked. This produces *signaling and screening*, where the parties use costly observable actions as proxies for unobservable types.


The three variants share the broken-assumption label (Assumption 3) but diverge in what is hidden (a type versus an action versus a signal), when it is hidden (before contracting versus after versus during), and what the intervention space looks like (mandatory disclosure versus monitoring versus credential design). Confusing them produces interventions that target the wrong thing.


## 4.1 Variant 1: Hidden Type and the Adverse-Selection Mechanism


The first variant is the simplest and the most studied. One party has private information about a characteristic of the good or contract that the other cannot observe. The hidden characteristic is *fixed* (a property of the thing being traded, not of an action either party takes), and it is hidden *before* the trade occurs.


The canonical example is the resale market for industrial machinery. Sellers of used machines know whether their machines have been well-maintained or run hard; buyers cannot easily tell from inspection. The seller's private information drives a mechanism with a perverse structure.


Imagine a market with two types of used machine: good (worth 100k USD to a buyer) and bad (worth 50k USD). Suppose half the machines in the seller population are good and half are bad. If buyers could tell the types apart, the market would clear at appropriate prices: good machines at 100k USD, bad ones at 50k USD. But buyers cannot tell. They can only offer a single price reflecting their estimate of average quality.


If buyers naïvely offered 75k USD (the average), what happens? The good-machine sellers, who could get 100k USD if their quality were verified, walk away from the market, 75k USD is below their reservation price. The bad-machine sellers stay; 75k USD is above their reservation price. So the population of machines actually offered is biased toward bad. Buyers, recognizing this, lower their offered price further. More good-machine sellers exit. The price falls again. In the limit, only the worst machines remain in the market, and the price reflects only the lemon value. The good-machine market has collapsed.


### Definition: Adverse Selection


*Adverse selection* is the dynamic in which, in markets with hidden type information, the average quality of goods offered for sale (or the average risk of contracts written) is driven by the worst types' incentives to participate, causing better types to exit and the market either to function only at the low-quality end or to collapse entirely.


In plain language: when buyers cannot tell good from bad and price what they will pay accordingly, the good sellers walk away, the bad sellers stay, the average quality of what is offered falls, the buyers offer less, more good sellers walk away, and so on. The market gets stuck at a quality and price level driven by the worst types, not by the average types.


The inefficiency mechanism is loss of mutually beneficial trades that would have happened with full information. The good-machine sellers and buyers who would have been happy to trade at 100k USD are unable to find each other. Welfare is lost not because anyone is being deceived per se, but because the information structure prevents the market from sorting on quality.


The intervention space follows from the diagnosis:


- *Mandatory disclosure*: require sellers to reveal verifiable quality information (inspection reports, maintenance logs). Works when the underlying information is checkable.
- *Warranties and guarantees*: let good-type sellers signal their type by offering protections that bad-type sellers cannot profitably mimic. The good-type seller signs a warranty; the bad-type seller knows the warranty would be called and refuses to offer it.
- *Reputation systems*: let sellers' track records substitute for direct quality verification.
- *Government quality grades*: third-party certification (e.g., USDA grades for meat) lets buyers price by grade without each having to inspect.
- *Mandates*: require all parties to participate in the market regardless of type, eliminating the selection problem at the cost of forcing some parties to trade at unfavorable terms (the standard insurance-mandate move, which we examine in Chapters 14 and 19).


Notice that each intervention either makes the hidden type observable (disclosure, warranties, grades) or eliminates the incentive to act on it (mandates). The diagnosis points at one of these two strategies; nothing else fixes hidden-type problems.


## 4.2 Variant 2: Hidden Action and the Moral-Hazard Mechanism


The second variant inverts the timing. Both parties know the relevant types at the start of the contract. The hidden information is an *action* that one party takes after the contract is signed, an action the other party cannot observe and that affects the contract's outcome.


The canonical examples are insurance markets. An auto-insurance customer's driving carefulness is a behavioral choice they make after the policy is in place. A health-insurance customer's lifestyle choices around exercise, diet, and risky activity continue to evolve after enrollment. A fire-insurance customer's spending on smoke detectors and electrical maintenance can fall once the asset is insured.


The structural feature: insurance shifts risk from the insured to the insurer. Before insurance, the customer bears the full cost of an accident, so they take the full account of carefulness in their decisions. After insurance, the customer bears a smaller share of the cost, perhaps just the deductible. The marginal benefit of an additional unit of carefulness has dropped, so the customer takes less of it. The insurance contract, by reducing the customer's exposure, has changed the customer's incentive to manage risk.


### Definition: Moral Hazard


*Moral hazard* is the dynamic in which, after a contract that shifts risk from one party to another is in place, the party with reduced risk exposure takes less of the cost-reducing action (effort, care, caution) that the other party would prefer, because the cost is no longer fully theirs.


In plain language: insurance changes how careful you are. So does any other contract that shifts cost or risk away from the party whose actions affect outcomes. The hidden information is the action you take after the contract is in place, which neither party expected to be able to monitor and price.


The inefficiency mechanism is distortion of effort. The first-best allocation (full risk-sharing combined with first-best effort) is unavailable because the effort is unobservable. The insurance contract must trade off risk-sharing against effort incentives, and the resulting second-best contract has both more risk on the customer than ideal and less effort than ideal.


The intervention space here is contractual rather than regulatory in most cases:


- *Co-pays and deductibles*: keep the customer with skin in the game so they take some effort.
- *Experience rating*: adjust future premiums based on past claims, so the customer's long-run cost depends on their long-run effort even if the insurer cannot observe each instance.
- *Monitoring technology*: make the previously unobservable action observable. Telematics in auto insurance lets insurers see driving behavior directly. Workplace cameras let employers see worker effort. Each conversion of unobservable to observable shifts the contract toward the first-best.
- *Reputation and repeated interaction*: long-term contracting reduces moral hazard because the customer's long-run welfare depends on a track record.


Notice the pattern: moral-hazard interventions either reduce risk-shifting (co-pays, deductibles) or convert the unobservable to observable (monitoring, experience rating). They do not address what the type *was* (the customer's underlying carefulness disposition) because by assumption that was observable at the contracting stage. What they address is the post-contracting behavior.


## 4.3 Variant 3: Hidden Signal and the Signaling–Screening Mechanism


The third variant is the most subtle. Both parties would benefit from sharing information about types. The party with the hidden type wants to communicate it; the party without it wants to know. The problem is that ordinary speech is cheap. Anyone can claim to be a high type. The bad types' incentive to misrepresent contaminates the communication channel.


The solution that economic agents have evolved is to use *costly observable actions* as proxies. A college degree is costly to obtain, but it is more costly for the low-productivity type than for the high-productivity type, the low type drops out, finds the curriculum harder, has poorer outcomes. Because the cost ranks with productivity, employers can use the degree as a signal even though they cannot directly observe productivity. The high-productivity worker invests in the degree because the wage premium more than covers the cost; the low-productivity worker does not invest because the cost more than offsets the premium. The market sorts.


### Definition: Costly Signaling


A *costly signal* is an observable action whose cost differs systematically by type, such that high types find it profitable to undertake while low types do not. The signaling equilibrium uses these actions to separate types when the underlying types are unobservable.


In plain language: when you cannot tell two types apart by asking, you can sometimes tell by watching. If high types find some action cheap relative to low types, and the action has a verifiable price tag, then taking the action becomes a credible message that ordinary speech could never be.


The other side of the same dynamic is *screening*: the uninformed party designs a menu of contracts such that each type self-selects into the contract intended for them. An insurer offers a high-deductible low-premium policy and a low-deductible high-premium policy; the customer who knows their own risk type picks the policy whose terms favor their type. The insurer never had to observe types; the contract menu did the sorting.


The inefficiency mechanism here is unusual. The signaling equilibrium can be allocatively efficient (the right types end up in the right contracts), but the *signaling cost* itself is a deadweight loss. The high-productivity worker had to spend years and tuition on the degree partly to communicate their type, not just to acquire skills, if the degree's wage premium is half human-capital return and half signaling premium, then the signaling half is socially wasted (everyone pays the cost but only the relative ranking matters, and the relative ranking would be the same if everyone paid less). This is the credentialing-inflation argument and is one of the most important policy questions in the economics of education.


The intervention space:


- *Alternative low-cost signals*: apprenticeships, portfolio review, standardized testing, skills-based hiring. These work to the extent the cost differential by type holds for them.
- *Mandatory disclosure of types*: if types can be made observable directly, the signaling cost vanishes. Genetic testing for insurance underwriting is the controversial extreme case.
- *Caps on signaling-cost levels*: limits on tuition, restrictions on the degree-required-for-job listings. These reduce the cost but also reduce the signal's discriminating power.
- *Allowing the inefficiency*: if signaling cost is the price of having a market at all when types are hidden, banning it may collapse the market into adverse-selection mode. The judgment depends on the relative magnitudes of signaling cost versus adverse-selection loss.


## 4.4 The Three Variants Compared


A side-by-side comparison crystallizes the structure.


| Feature | Hidden Type (adverse selection) | Hidden Action (moral hazard) | Hidden Signal (signaling/screening) |
|---|---|---|---|
| What is hidden | Fixed characteristic of party | Action taken after contracting | Type that both parties want to share but cannot verify cheaply |
| When hidden | Before trade | After contract | During the entire interaction |
| Inefficiency mechanism | Good types exit; market collapses to lowest types | Effort distortion; second-best risk sharing | Signaling cost is deadweight; or screening contracts impose risk on uninformed party |
| Canonical intervention space | Disclosure, warranties, grades, mandates | Co-pays, deductibles, monitoring, experience rating | Alternative signals, type-disclosure mandates, signaling caps |
| Chapter that goes deep | Ch 14 | Ch 15 | Ch 16 |


The three variants are sometimes combined in real-world cases. The health-insurance market has hidden type (some buyers know their risk class), hidden action (buyers' choices after enrollment affect costs), and hidden signal (buyers' lifestyle choices serve as imperfect signals to underwriters). Chapter 19 will use the multi-variant frame to diagnose what is happening in the U.S. healthcare market. For now, the goal is to be able to name the variant precisely whenever you encounter a single one.


### Common Misconception


*Misconception:* "Asymmetric information is just lying or being dishonest."


*Why this is wrong:* Asymmetric information is a structural property of the market, not a moral failing of the parties. In all three variants, the party with the hidden information may be entirely honest and the inefficiency still appears. The good-machine seller is not lying; they simply have private knowledge of their machine's history that the buyer cannot verify. The insurance customer is not deceiving anyone; they are just choosing how careful to be after the contract is in place. The job applicant with the degree is signaling truthfully; the signaling cost is real, not pretended. The inefficiency comes from the structure of who knows what, not from dishonest behavior. The interventions accordingly are not "make people honest" (which they may already be) but "change the information structure" or "change the incentives."


## 4.5 Information Asymmetry Versus Property Rights and Externalities


The three Layer I failure modes (property rights, externality, information) sometimes overlap, and being able to keep them straight is part of the diagnostic discipline.


A *negative externality* and a *moral hazard* problem look superficially similar: in both, one party's action imposes a cost on another party who would prefer the action be different. The structural difference is that the externality crosses the *transaction boundary* (the affected party is not a counterparty to the activity), while moral hazard is *within* a contract (the affected party is the counterparty to the very contract whose action is hidden). The insurance customer's careless driving imposes a cost on the insurer, who is the counterparty. The factory's water pollution imposes a cost on the downstream user, who is not the counterparty.


The intervention space differs accordingly. Externalities call for taxes, quantity caps, or property-rights creation that reach across the transaction boundary. Moral hazard calls for contractual mechanisms that reach into the existing relationship: co-pays, monitoring, experience rating. Using one set of tools on the other problem produces predictable failures.


A *property-rights failure* and an *adverse-selection problem* also look superficially similar: in both, a market that would otherwise exist either does not exist or operates at a fraction of its potential volume. The structural difference is that the property-rights case has no clear holder of the bundle (so the trade has no party who can credibly transfer the asset), while the adverse-selection case has clearly identified parties but they cannot solve their information problem within the trade. The unassigned-rights atmosphere and the lemons used-machine market both show low volumes, but the former needs rights *created* while the latter needs information made *observable*.


These distinctions are the whole point of having a diagnostic discipline. The Diagnosis Card asks you to name the broken assumption precisely so that the intervention is matched to the diagnosis. Naming the assumption casually ("something is wrong with this market") is the path to misdirected policy.


## 4.6 Closing Layer I


With Chapter 4 we have unpacked three of the four classical assumptions. Property rights (Chapter 2) is foundational. Externalities (Chapter 3) is the workhorse of policy intervention. Information asymmetry (this chapter) has three distinct sub-cases. The fourth assumption (rationality) gets its own chapter much later (Chapter 18), where we examine specific behavioral findings and their policy implications. Layer I closes here.


Layer II (Chapters 5 through 9) takes the externality diagnosis to its operational conclusion: graphs, deadweight-loss math, intervention design, tax-incidence analysis. Layer III (Chapters 10 through 13) examines the public-goods and commons cases that combine property-rights and externality diagnoses in characteristic ways. Layer IV (Chapters 14 through 18) develops the three information-asymmetry variants and the rationality chapter in operational detail. Layer V (Chapters 19 through 24) applies the full diagnostic apparatus to modern multi-failure cases.


If Layer I has done its job, you now have the vocabulary to read any of the following layers without surprise: every chapter follows the four-step diagnostic discipline, every chapter ends with a filled Diagnosis Card, every intervention is named with its second-order effects. The discipline is the spine of the book.


## 4.X Exercises


### Concept Check


**Q1.** Distinguish hidden type from hidden action by stating what is hidden and when.


Hint
One is a property of the party; the other is something the party does after contracting.


**Answer:** In a hidden-type problem, what is hidden is a *fixed characteristic* of one party (the seller's machine quality, the insurance customer's risk class, the worker's productivity). The characteristic exists before any trade is contemplated and would be observable in principle if a cheap method of verification existed. The hiddenness is *before* the trade. The resulting dynamic is adverse selection: bad types' incentive to participate at any pooled price drives good types out of the market. In a hidden-action problem, both parties know the relevant types at the start of the contract. What is hidden is an *action* one party takes *after the contract is in place* that affects the contract's outcome (the insured's carefulness, the worker's effort). The hiddenness is *after* the trade. The resulting dynamic is moral hazard: the party with reduced exposure takes less of the cost-reducing action because the cost is no longer fully theirs.


**Q2.** Explain why mandatory disclosure is a candidate intervention for adverse selection but not for moral hazard.


Hint
What does each intervention need to accomplish, and is "disclose what you already know" sufficient for each?


**Answer:** Adverse selection happens because one party has private information about a fixed characteristic that the other cannot verify. Mandatory disclosure (requiring the informed party to reveal the characteristic with verifiable evidence) directly addresses the asymmetry by making the previously hidden information observable. If the characteristic is verifiable (a maintenance log, an inspection report, a credit score), disclosure can collapse the asymmetry and let the market sort on quality. Moral hazard, by contrast, is not about a characteristic that already exists and could be disclosed; it is about an action the party will take in the future, after the contract is in place. There is nothing to disclose at the contracting stage because the relevant information does not yet exist. The intervention space for moral hazard accordingly focuses on the future-action problem: co-pays and deductibles keep the party with skin in the game; experience rating links future premiums to past behavior; monitoring converts future actions from unobservable to observable. "Disclose what you already know" addresses the wrong problem for moral hazard because the problem is what you will do, not what you have.


**Q3.** State the inefficiency mechanism for hidden-signal cases (signaling and screening), and explain why even an efficient signaling equilibrium can carry a welfare cost.


Hint
The signal itself has a cost. Who pays it?


**Answer:** In hidden-signal cases, the parties cannot directly observe types but the high types have an incentive to communicate their type and the low types have an incentive to misrepresent. The solution that survives is a *costly signal* whose cost differs systematically by type, high types find it cheaper to undertake than low types, so they invest in it while low types do not, and the act of undertaking the signal becomes credible evidence of type. The signaling equilibrium can be allocatively efficient in the sense that types end up matched to the right contracts or roles. But the signaling cost itself is a real expenditure (years of education, costly licensing, expensive certifications), and that cost is a deadweight loss to the extent it serves only to communicate rank rather than to add productive value. Everyone in the market collectively spends on the signal; the relative ranking would be the same if everyone spent less. So the signaling equilibrium is partly a welfare-improving sorting mechanism and partly a welfare-destroying credential-inflation tax. The mix depends on what fraction of the signal's cost has independent productive value (the human-capital component) versus what fraction is pure ranking competition (the signaling component). Estimating that mix is one of the hardest empirical questions in the economics of education.


### Application Problems


**Q1.** A small reseller of refurbished smartphones offers a 90-day return policy. Their competitor offers no return policy. Diagnose using the information-asymmetry frame which variant is in play and how the return policy addresses it.


Hint
The customer cannot easily tell a well-refurbished phone from a poorly-refurbished one. What does the return policy reveal?


**Answer:**


> *Failure observed:* Refurbished-phone market has a hidden-type problem (customers cannot easily tell a well-refurbished phone from a poorly-refurbished one before purchase). Without intervention, the market faces adverse selection.


> *Which assumption broke:* Assumption 3, hidden-type variant. The fixed characteristic is the quality of the refurbishment, which the seller knows and the buyer cannot easily verify before purchase.


> *Inefficiency mechanism:* If buyers cannot tell quality apart, they will only pay an average price. Good-refurbishment sellers, whose cost of refurbishment is higher, get less than they need to break even and exit the market. Bad-refurbishment sellers stay. The market collapses toward low quality.


> *Candidate interventions:* The 90-day return policy is a *signaling and warranty* intervention. The good-refurbishment seller can profitably offer the policy because their actual return rate will be low (their phones are reliable). The bad-refurbishment seller cannot profitably offer the policy because their phones will fail and be returned at high cost — they would lose money on every sale. So the return policy separates the two types: customers learn that the seller offering the policy must believe in their refurbishment quality, while the no-policy seller's quiet signal is "I cannot afford to back this."


> *Second-order effects:* The return policy has costs even for the good seller (occasional returns from picky customers, administrative overhead, exchange-rate risk on the inventory tied up in returns). Some good sellers may not be able to afford the up-front capital required to offer a credible return policy, leaving the signal partly correlated with capitalization rather than quality. Customers who use the return policy abusively (return-and-rebuy cycles to get free use) impose costs that the seller passes through to honest customers. The intervention is good but imperfect, as all real interventions are.


**Q2.** A health-insurance company offers a discount for customers who agree to wear a fitness tracker that reports daily step counts to the insurer. Diagnose using the information-asymmetry frame which variant the discount is addressing, and discuss whether it addresses one variant at the cost of another.


Hint
The tracker reveals action, not type. But what does the act of agreeing to wear it reveal?


**Answer:**


> *Failure observed:* Health-insurance markets have both hidden-type (the customer knows their general fitness disposition; the insurer knows only what they can underwrite) and hidden-action (the customer's exercise after enrollment is not directly observable). The fitness tracker addresses both, but differently.


> *Which assumption broke:* Assumption 3, both hidden-type and hidden-action variants simultaneously.


> *Inefficiency mechanism (variant 1, hidden type):* Customers who self-select into the tracker discount are revealing themselves to be customers who are already fit or planning to be — they expect to meet the activity targets the discount is conditioned on. Customers with low fitness expectations decline the discount. The act of agreeing is itself a *signal* of type. The insurer's tracker-discount customer pool is therefore lower-risk than the average, which is helpful for underwriting but creates the second-order effect that the non-tracker pool is higher-risk and faces higher premiums.


> *Inefficiency mechanism (variant 2, hidden action):* For the customers who do enroll, the tracker converts the previously unobservable action (daily exercise) into observable data. The customer's marginal incentive to exercise has shifted: now their long-run premium depends on what the tracker sees. This addresses moral hazard by making the action observable.


> *Candidate interventions:* The tracker discount itself is the intervention; the question is whether it should be allowed, prohibited, or regulated. Variants include making the data fully voluntary (with informed consent), regulating what insurers can do with the data (anti-discrimination rules), publicly subsidizing the trackers (so price does not gate the technology), or banning insurer use of any biometric data (which addresses privacy concerns at the cost of preserving the moral-hazard problem).


> *Second-order effects:* The discount sorts the market into two pools by self-selection (one with lower risk and lower premiums, one with higher risk and higher premiums), reproducing the adverse-selection problem one level up. Privacy effects on the participating customers are real. Behavioral effects on non-participants — those who reject the data-sharing — may include feeling pressured into participating against their preferences. The pure efficiency gain from reduced moral hazard has to be netted against the redistributive effect and the privacy cost.


Notice that this problem shows two information-asymmetry variants operating simultaneously, with an intervention that hits one but creates new problems through the other. Real-world interventions often have this character; the diagnostic frame helps you see what the intervention is actually doing on each margin.


**Q3.** A graduate program reports that its graduates' average starting salary is twice the unselected applicant's average. The program asserts this proves the program's value-added. Diagnose using the signaling/screening frame, and discuss why this claim is hard to interpret without further information.


Hint
What did the program do to its students, and what did its students choose to do?


**Answer:**


> *Failure observed:* The program's claim is a causal claim (the program produces value-added) supported by an associational statistic (graduates earn more than applicants). The signaling/screening frame shows why the support is weak.


> *Which assumption broke (if any):* Not Assumption 3 per se. The issue is methodological: the statistic conflates three distinct mechanisms.


> *Inefficiency mechanism (the analytical problem):* Three mechanisms could produce the graduates-earn-more pattern.


> (a) *Human-capital effect:* The program actually teaches valuable skills, and graduates earn more because they have higher productivity.


> (b) *Signaling effect:* The program is selective and admits only high-ability applicants. Graduates earn more because they were already high-ability; the program's contribution is mostly to certify ability that already existed. The program is acting as a screening institution.


> (c) *Selection effect:* The program graduates only some of those who enter (others drop out, or take longer to finish). Graduates earn more because the program selected for those who could finish, who are also those most likely to earn well. Even if the program added no skills and provided no signal, the graduates-versus-applicants comparison would show a wage gap.


> Without further data — comparison with people of similar baseline ability who did not attend, comparison with people who attended but dropped out, comparison with people who were rejected and went elsewhere — the three mechanisms cannot be separated.


> *Candidate interventions:* From a market-failure perspective, no intervention is automatic; the question is what the program's claim actually demonstrates. If the program is mostly screening, the social return is lower than the private return to a graduate (because the credential is partly redistributing wages from non-credentialed competitors). If the program is mostly human-capital-adding, the social return is closer to the private return.


> *Second-order effects:* The conflation in the program's claim has policy implications. A regulator deciding whether to subsidize the program should know the screening-vs-skill mix; subsidies to a mostly-screening program produce credentialing inflation (more people get the credential, the credential's discriminating power falls, more is spent on signaling), while subsidies to a mostly-skill-building program produce real productivity gains. Without the diagnosis, the policy choice is in the dark.


This problem matters because the conflation of these three mechanisms is rampant in education marketing and in policy debate. The signaling/screening frame from Chapter 16 will give you tools to separate them.


### Think Deeper


**Q1.** Some have argued that the move from in-person dating to algorithmic matchmaking (dating apps) should reduce search costs and improve match quality. Others have argued that algorithmic matching can introduce new information asymmetries (one party knows their algorithmic profile better than the other, or the algorithm itself favors certain types over others). Apply the three-variant frame to the dating-app market and discuss whether algorithmic matching is a net information-improvement or introduces new failure modes.


**Discussion:** The dating market has long been the textbook case of all three information-asymmetry variants operating at once.


*Hidden type:* Both parties have hidden characteristics (long-run reliability, compatibility, the specific quirks that determine whether a relationship works) that they reveal only over time. Pre-algorithm, the cost of revealing was high (the person had to physically be present, interactions had to happen at length, much of the type information emerged from joint experience over months). Post-algorithm, parties can reveal a much wider sample of type information up front (interests, preferences, photos, written self-descriptions) at low marginal cost.


*Hidden action:* Both parties take actions after match (effort in relationships, honesty in communication, openness to commitment) that are not observable at the matching stage and that determine the match's success.


*Hidden signal:* Both parties try to signal their type through observable actions (the profile choices, the messaging style, the choice to invest in the platform's premium features). These are costly signals (premium subscriptions, high-effort profiles, careful photo curation) and they partially separate types from non-types.


The algorithmic change has compound effects on all three.


The *hidden-type* problem is partly improved by the high-information profile but introduces new asymmetries. The algorithm has more information about each user than any individual user has about themselves, and how that information is used is opaque. Users who learn how to optimize for the algorithm's matching rules have an advantage over users who do not. So the asymmetry partly shifts from user-versus-user to platform-versus-user.


The *hidden-action* problem is largely unchanged at the post-match stage but may be made worse at the matching stage. The algorithmic match reduces the effective cost of moving from one match to another (swipe to the next), which weakens the customer's marginal incentive to invest effort in any particular match. This is a moral-hazard intervention going the wrong direction: by reducing the cost of exiting, the platform reduces the incentive to invest.


The *hidden-signal* problem is restructured. The pre-algorithm signal mix (in-person presentation, social context) is replaced by the algorithmic signal mix (profile choices, premium subscriptions, messaging investment). The new signal set may be more or less informative than the old; the empirical answer is contested.


So the dating-app shift is not a net information-improvement in any simple sense. It improves the cheapness of revealing type information, worsens the matching incentive at the action stage, and restructures the signaling equilibrium. Whether the net welfare effect is positive depends on how much weight you place on each of the three margins. Reasonable economists looking at the same data can disagree on the overall sign.


The diagnostic move that pays off here is decomposing the situation into the three variants rather than asking "is the algorithm good or bad." The latter question has no clean answer; the former produces three crisp questions, each of which can be analyzed separately.


Follow-up: The same decomposition logic applies to job-matching algorithms, freelance-platform algorithms, and dating apps. In each case, the question "did the algorithm help or hurt?" decomposes into three separable questions about its effect on each information-asymmetry variant. We will return to this kind of decomposition in Chapter 21 (Big Tech and network effects), where the diagnostic question is what platform structure does to information flow in each of the three variants.


## Chapter Summary


We have unpacked Assumption 3 (symmetric information) into three structurally distinct variants.


The *hidden-type* variant produces *adverse selection*: a party with private information about a fixed characteristic cannot credibly signal type, and the market collapses toward the lowest-type incentive structure. The canonical interventions are mandatory disclosure, warranties, reputation systems, third-party grading, and mandates.


The *hidden-action* variant produces *moral hazard*: a party whose risk exposure has been reduced by a contract takes less of the cost-reducing action, distorting effort and forcing a second-best contract. The canonical interventions are co-pays, deductibles, experience rating, and monitoring technology that converts the hidden action into an observable one.


The *hidden-signal* variant produces *signaling and screening equilibria*: the parties use costly observable actions as proxies for unobservable types, with the signaling cost itself a deadweight loss whose magnitude depends on what fraction of the signal has independent productive value. The canonical interventions are alternative low-cost signals, type-disclosure mandates, and judgment about whether to cap signaling costs at the risk of collapsing the sorting mechanism.


The three variants can coexist in real markets. The health-insurance market shows all three simultaneously, as we will see in Chapter 19. The dating-app market shows all three in restructured form, as the exercises explored. Confusing the variants produces misdirected interventions, because the canonical interventions for each variant target different stages of the trade.


Layer I (Chapters 1 through 4) is now complete. We have the four-assumption frame, the Diagnosis Card, the property-rights bundle, the externality diagnosis with its pecuniary–real test, and the three information-asymmetry variants. Layer II (Chapters 5 through 9) takes externality analysis to operational depth. Layer III (Chapters 10 through 13) examines public goods and common-pool resources. Layer IV (Chapters 14 through 18) returns to information asymmetry and behavioral failures in operational detail. Layer V (Chapters 19 through 24) applies the full apparatus to modern multi-failure cases.


The discipline we have installed (name the assumption, trace the inefficiency, evaluate candidates, name the second-order effects) is the spine of the rest of the book. Every chapter from here on follows the same arc. The vocabulary should now feel natural; if it does not, return to Chapter 1 and re-read the Diagnosis Card before continuing.

© Socratopia — socratopia.app← PreviousExternality as Spillover — When the Tradeoff Crosses the Transaction BoundaryNext →Negative Externalities — Pollution, Congestion, and the Marginal-Social-Cost Frame•*Hold the three variants in your head — hidden type, hidden action, hidden signal — because real markets like health insurance and dating apps run all three at once, and untangling them is the job ahead.

Download FreeSocratopia · No reading required · No language barrier