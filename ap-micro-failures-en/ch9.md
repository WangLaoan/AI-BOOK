# Chapter 9: Tax Incidence — Who Actually Pays the Externality Tax


We have spent four chapters on externalities and the policy interventions that can address them. We have not yet asked the question that determines whether a policy actually does what it intended: when a Pigovian tax (or any other tax) is imposed on a particular party, who *really* bears the burden of that tax?


The standard intuition is that whoever writes the check to the government bears the tax. A 2 USD per gallon gasoline tax paid at the pump comes out of the consumer's pocket. A 10 USD per ton carbon tax paid by the cement plant comes out of the plant's profit. A 1 USD per pack cigarette tax paid by the tobacco company is paid by the tobacco company.


The standard intuition is wrong. The economic incidence (who actually bears the burden) is determined by *elasticities*, not by statutory assignment. Whoever writes the check is determined by administrative convenience. Whoever bears the burden is determined by who can move away from the taxed activity at lower cost. Sometimes these are the same party; often they are not. Understanding this distinction matters because tax-incidence misunderstandings are the source of much policy confusion.


This chapter is positioned at the end of Layer II for two reasons. First, the incidence question applies to any tax (or subsidy) in the externality intervention space, so it is the natural close of the chapters on Pigovian instruments. Second, the incidence frame is the bridge between Layer II (externalities) and Layer III (public goods and commons), where the distributional question becomes a different shape but the underlying analytical move is the same. Chapter 24 (housing markets) will revisit incidence in a more complex multi-failure setting.


## 9.1 The Statutory–Economic Incidence Distinction


Two definitions to keep straight.


**Statutory incidence:** Who is legally required to pay the tax to the government. Whoever writes the check. The statute says "gasoline retailers shall pay 2 USD per gallon sold," and the retailers write the check. Whoever writes the check has the statutory incidence.


**Economic incidence:** Whose welfare is reduced by the tax. Whoever ends up worse off (through higher prices paid, lower prices received, lower wages, or lower returns on investment) has the economic incidence.


The two are not the same. The statutory party can pass the tax on to others through prices. A retailer charged 2 USD per gallon can raise the pump price; consumers then pay part of the tax through the higher price. A cement plant charged 10 USD per ton can raise the wholesale cement price; downstream users (construction firms, ultimately building buyers) pay part of the tax through higher prices. The flow of the burden depends on the price-elasticity structure of the market.


### Definition: Economic Incidence


*Economic incidence* of a tax is the distribution of the tax's burden across market participants, determined by the elasticities of supply and demand, regardless of which party is statutorily required to remit the tax to the government.


In plain language: who actually pays the tax is determined by who cannot easily avoid the taxed activity, not by who hands the money to the government. The more elastic side (more able to substitute away) bears less of the tax; the less elastic side (less able to substitute away) bears more.


This single insight reorganizes much of how policy discussions should run. If a politician says "let's tax corporations to fund X," the analytical move is to ask: how elastic is the corporation's supply (its ability to relocate or reduce activity in response to the tax) compared to the elasticity of the corporation's customers (their ability to substitute away from the corporation's products)? The answer tells you who ends up paying.


## 9.2 The Elasticity-Burden Split


Consider a simple supply-demand market. Demand curve D(P) downward-sloping with elasticity ε_D &#x3C; 0 (more negative = more elastic). Supply curve S(P) upward-sloping with elasticity ε_S > 0 (more positive = more elastic). At the pre-tax equilibrium, supply and demand meet at price P0 and quantity Q0.


A per-unit tax t is imposed. The standard graphical analysis shifts the supply curve up by t (if statutory incidence is on suppliers) or shifts the demand curve down by t (if statutory incidence is on buyers). Either way, the new equilibrium is at a higher consumer price and a lower producer price, with the difference equal to t.


The share of the tax borne by consumers (the *consumer share of incidence*) depends on the relative elasticities. The standard result:


> Consumer share of incidence = ε_S / (ε_S - ε_D) = ε_S / (ε_S + |ε_D|)


> Producer share of incidence = -ε_D / (ε_S - ε_D) = |ε_D| / (ε_S + |ε_D|)


(Note: ε_D is negative, so -ε_D = |ε_D|.) The two shares sum to one.


The result has three structural features worth committing to memory.


**Feature 1: Statutory incidence does not matter for economic incidence.** The same elasticity split applies whether the tax is collected from the seller or the buyer. The market endogenously redistributes the burden through price adjustments.


**Feature 2: The more inelastic side bears more.** If demand is highly inelastic (consumers cannot substitute away), most of the tax falls on consumers regardless of who writes the check. If supply is highly inelastic (producers cannot substitute away), most of the tax falls on producers.


**Feature 3: The result is independent of the tax level (at least at the margin for small taxes).** Whatever fraction of the first dollar of tax falls on each side also falls on subsequent dollars (for small enough taxes that elasticities are approximately constant).


### Worked Numerical Example


Suppose ε_D = -0.5 and ε_S = 1.5. A tax of 6 USD per unit is imposed.


Consumer share = 1.5 / (1.5 + 0.5) = 0.75 (three-quarters of the tax. Producer share = 0.5 / (1.5 + 0.5) = 0.25) one-quarter.


If the pre-tax price was 40 USD, the post-tax consumer price rises to roughly 40 + 0.75 × 6 = 44.50 USD. The producer's after-tax price falls to roughly 40 - 0.25 × 6 = 38.50 USD. The gap between consumer price and producer price equals the tax (44.50 - 38.50 = 6).


Notice: the result is the same whether the statute says "consumer pays the tax at point of sale" (in which case the producer charges 38.50 and the consumer pays 6 of tax) or "producer pays the tax to the government" (in which case the producer charges 44.50 and remits 6 to the government). The economic outcome is identical.


## 9.3 Why This Matters for Externality Policy


Tax-incidence theory has implications for how policymakers should think about who actually pays the externality tax.


### Case 1: Inelastic Demand for the Polluter's Product


Consider a Pigovian tax on cement production. Cement is a necessary input for construction; in the short run, construction firms have limited substitutes (it takes years to switch to alternative materials at scale). So short-run demand for cement is highly inelastic.


The tax on cement production therefore falls largely on cement *buyers* (construction firms, ultimately building owners and tenants) rather than on cement producers. The Pigovian tax was meant to make cement production reflect its full social cost; it ended up passing through largely to downstream users.


This is not necessarily a bad outcome — the tax still produces the right marginal incentive (cement plants produce less when cement is more expensive, regardless of who is paying), and the price signal eventually shifts construction toward lower-cement designs. But the political-economy framing of "we're making polluters pay" is misleading: the polluters are passing most of the cost on. Distributional concerns about which downstream parties end up bearing the tax become important.


### Case 2: Elastic Demand and Inelastic Supply


Consider a tax on a luxury good like high-end leather wallets. Consumers can substitute toward lower-end wallets or other accessories with relatively low cost; demand is highly elastic. Suppliers have specialized production (skilled craftspeople, established supplier networks); short-run supply is relatively inelastic.


The tax falls largely on *producers* (the leather-goods firms and their workers) rather than on consumers. Consumers shift to substitutes; producers cannot easily redeploy their specialized capacity. The producer's after-tax price falls substantially; consumer prices rise modestly.


For an externality tax, this case is relatively uncommon because externality-generating goods typically have specific demand characteristics, but the general principle applies: elastic demand and inelastic supply means producer-side incidence.


### Case 3: Both Sides Elastic — The Carbon-Leakage Problem


Consider a carbon tax in a single jurisdiction with open trade. The supply of carbon-intensive products in this jurisdiction faces elastic alternative supply from other jurisdictions; demand can also substitute by importing from less-taxed jurisdictions. Both sides are elastic.


The result is *leakage*: substantial supply (and emissions) shifts to other jurisdictions, and the local industry contracts. The tax burden is split between local producers (who lose market share) and local consumers (who pay higher prices), but the externality is not addressed because emissions just relocate.


This is the central problem motivating border-carbon-adjustment proposals: if you tax carbon at home, you need to tax imports' embedded carbon at the same rate to prevent leakage. Otherwise the price signal weakens because both sides can substitute away from the local-taxed activity.


### The Pigovian-Tax Refinement


The basic Pigovian result (set the tax at MEC at the optimum) assumes the tax actually produces the right marginal incentive at the polluter level. Under incidence analysis, this still holds — the marginal incentive at the polluter is the full tax amount, regardless of who bears the economic incidence. But the *distributional* and *political* dimensions of the policy depend on the incidence pattern.


Three policy implications:


- **Choose statutory incidence based on administrative convenience.** Whoever writes the check is determined by who is easiest to monitor and collect from, not by who should "bear the burden." For a carbon tax on motor fuels, retailers are the natural collection point (relatively few, regulated, easy to monitor); the economic burden then flows through to consumers and ultimately to anyone who consumes products with embedded transportation costs.
- **Manage distributional consequences through revenue recycling.** The economic-incidence pattern often leaves households with regressive net effects (low-income households spend higher fractions on heating and transportation, which are price-elastic at the household level but inelastic for low-income consumers without alternatives). Revenue recycling (rebates, lower payroll taxes, direct payments) can offset this. The BC carbon tax of Chapter 8 illustrates the design.
- **Address leakage through border adjustments.** If both sides of a market are elastic with respect to local versus international supply, the tax produces leakage rather than emission reduction. Border carbon adjustments (taxing the embedded carbon in imports) restore the price signal but introduce complexity in measurement and trade-treaty compliance.


### Common Misconception


*Misconception:* "If a tax is collected from a corporation, the corporation bears the burden."


*Why this is wrong:* Statutory incidence (who writes the check) and economic incidence (who bears the burden) are different concepts. The corporation may pass the tax on to consumers through higher prices, to workers through lower wages, or to suppliers through lower input prices. The share passed on depends on elasticities. A corporate tax on a firm with inelastic demand and elastic supply (a price-taker on the demand side, easy substitution among workers or suppliers) might pass through entirely to consumers; the corporation's owners bear nothing. A corporate tax on a firm with elastic demand and inelastic supply (price-competitive product, specialized workforce) might fall on workers through lower wages or on shareholders through lower returns. The phrase "the corporation pays the tax" is misleading because it conflates the legal-entity payment with the actual burden distribution. Honest political-economy analysis names the incidence pattern, not just the statutory payer.


## 9.4 Three Empirical Cases


### Case 1: Cigarette Taxes (Inelastic Demand for Existing Smokers)


Cigarette demand for established smokers is highly inelastic in the short run (addiction); for new smokers it is more elastic (alternatives, decisions not to start). A cigarette tax falls almost entirely on smokers — both consumers (who pay higher prices) and producers (who see reduced profit margins on the elastic portion of demand).


The empirical record from U.S. state-level cigarette taxation and from international cases supports this picture. Cigarette prices rise by close to the full tax amount; established smokers reduce consumption by relatively small percentages (the inelastic-demand finding); new-smoker initiation falls by larger percentages (the elastic-demand finding for first-time decisions). The combined effect is a net reduction in smoking over decades, with most of the short-run burden on smokers.


The distributional consequence is regressive in a particular way: cigarette taxes fall most heavily on low-income smokers (who have higher smoking rates and inelastic demand at the household level). Whether this is acceptable depends on whether the policy's primary purpose is revenue raising (regressive in this sense), externality reduction (the externality on second-hand smoke and health-care-system costs is real), or paternalism (improving smokers' long-run welfare).


### Case 2: BC Carbon Tax Revisited (Pass-Through to Consumers)


The BC carbon tax was implemented at the wholesale fuel level (statutory incidence on fuel distributors). Empirical studies generally found that retail fuel prices rose by approximately the full tax amount, indicating substantial pass-through to consumers. Consumers bore most of the economic incidence; producers bore little.


The progressive distributional offset came from the revenue-recycling design — rebates to low-income households and reductions in income/corporate taxes. Net incidence (tax minus rebate) on low-income households was modestly progressive; on high-income households, modestly regressive in the sense that they paid more in absolute terms but the rebate did not fully offset. The combined design illustrates how incidence theory feeds into distributional policy choice: choose statutory incidence for administrative simplicity, manage actual incidence through complementary policies.


### Case 3: Corporate Income Taxes


Corporate income taxes are a more complex case because they affect multiple margins: shareholders' returns (capital), workers' wages (labor), and consumers' prices (output). The incidence depends on the elasticity of each factor's mobility and substitutability.


Empirical research has produced a range of estimates. In small open economies (where capital is highly mobile internationally), corporate tax incidence falls substantially on labor (workers in the taxed jurisdiction) because capital can relocate while labor cannot. In large closed economies, the incidence is more shared across capital, labor, and consumers. The political claim that "corporations pay corporate taxes" is approximately true only in the limited sense that the corporation's accountants remit the payment; the economic burden distributes across multiple parties through the elasticity-determined mechanisms above.


This case matters for externality policy when policymakers consider corporate-tax-style instruments (a carbon tax remitted by corporations, an emissions surcharge on corporate income). The same elasticity analysis applies, and the pattern of who actually pays may differ substantially from the political framing.


## 9.5 The Subsidy Case


The same incidence analysis applies symmetrically to subsidies. A Pigovian subsidy for vaccinations, paid to the clinic, can be passed through to consumers via lower prices, to suppliers via higher input prices, or split between them. The split is determined by the same elasticity formulas.


A subsidy to vaccine consumers (e.g., a rebate at the point of vaccination) is equivalent to a subsidy to vaccine producers (e.g., a payment per dose to the clinic) — the same elasticity split applies, and the equilibrium price and quantity are the same. Choosing where to apply the subsidy is again an administrative question.


A subsidy for renewable energy development, paid to power producers, can be passed through to electricity consumers via lower prices, to grid operators via lower fees, or accrue to producer profits. The empirical distribution depends on the relative elasticities, and the policy's distributional effect on each margin is determined by the same calculations.


The structural lesson is: the elasticity analysis is general. Whoever cannot easily avoid the taxed (or subsidized) activity bears most of the tax (or captures most of the subsidy). Statutory assignment does not change this.


## 9.X Exercises


### Concept Check


**Q1.** Distinguish statutory incidence from economic incidence, and explain why the two are not generally the same.


Hint
What does each concept measure, and what does the statute control versus what the market controls?


**Answer:** Statutory incidence is determined by law: which party is legally required to remit the tax to the government. The statute specifies who writes the check. Economic incidence is determined by elasticities: whose welfare is actually reduced by the tax, through higher prices paid, lower prices received, lower wages, or lower returns on investment. The two diverge because the statutory party can pass the tax on through prices to other market participants. If a tax is statutorily on the seller but demand is inelastic, the seller raises prices and the buyer pays most of the tax. If a tax is statutorily on the buyer but supply is inelastic, the seller's pre-tax price falls and the seller pays most of the tax. The market endogenously redistributes the burden until elasticities determine the final pattern. The implication is that political claims about "who pays the tax" based on statutory incidence are usually misleading; the economic incidence is what matters for welfare analysis and for honest distributional discussion.


**Q2.** State the elasticity-burden formula and use it to compute the consumer share of a tax when demand elasticity is -0.5 and supply elasticity is 1.


Hint
The more inelastic side bears more.


**Answer:** Consumer share of incidence = ε_S / (ε_S + |ε_D|). With ε_S = 1 and |ε_D| = 0.5, consumer share = 1 / (1 + 0.5) = 2/3 ≈ 67%. Producer share = 1/3 ≈ 33%. Two-thirds of the tax falls on consumers because their demand is the more inelastic side (consumers cannot substitute away from the taxed good as readily as producers can substitute away from producing it). For a 9 USD tax, the consumer price rises by approximately 9 × 2/3 = 6, and the producer's after-tax price falls by approximately 9 × 1/3 = 3. The gap is the tax amount. The result holds regardless of statutory assignment.


**Q3.** Explain why the carbon-leakage problem is a tax-incidence problem.


Hint
Leakage happens when one side of the market can substitute. What does that mean for who actually pays?


**Answer:** Carbon leakage occurs when a jurisdiction imposes a carbon tax and carbon-intensive production shifts to less-taxed jurisdictions. From the incidence perspective, the local supply of carbon-intensive products is elastic with respect to alternative international supply, and local demand can also substitute toward imports. Both sides of the market can substitute away from the local-taxed activity. With high elasticity on both sides, the tax produces a large quantity reduction (in the local market) and small price changes (because the elastic supply and demand absorb the burden through quantity adjustments rather than price adjustments). The local burden is split between local producers (who lose market share) and local consumers (who pay slightly higher prices, but mostly substitute to imports). The externality is not addressed because the carbon emissions just relocate. This is the central economic motivation for border carbon adjustments: by taxing the embedded carbon in imports at the same rate as the local tax, you make the local market less elastic with respect to international substitution, restoring the marginal incentive to actually reduce carbon-intensive production. Without the border adjustment, the unilateral carbon tax becomes a tax on local manufacturing without an offsetting carbon reduction — the tax incidence falls on local activity while the externality persists globally.


### Application Problems


**Q1.** A jurisdiction imposes a 1 USD per pack tax on cigarettes. Pre-tax, the average pack price was 6 USD. Established smokers' demand has elasticity -0.4; supply elasticity is 2.0. Compute the consumer and producer shares of the tax, the new consumer price, and discuss the distributional pattern.


Hint
The pattern follows from the elasticity ratio.


**Answer:** Consumer share = 2.0 / (2.0 + 0.4) ≈ 0.83 (83%). Producer share = 0.4 / 2.4 ≈ 0.17 (17%).


Consumer price rises by approximately 1 × 0.83 ≈ 0.83 USD, to 6.83 USD. Producer's after-tax price falls by approximately 1 × 0.17 ≈ 0.17 USD, to 5.83 USD.


Distributional pattern: Most of the tax falls on smokers (consumers), reflecting the inelastic-demand structure of cigarette markets for established smokers. The tax is regressive in the sense that low-income households have higher smoking rates and bear a higher proportional burden. From a welfare perspective, the regressive incidence is real but is partly offset by the larger health benefits per dollar of tax for low-income smokers (reduced smoking-related health costs that disproportionately fall on low-income populations). Whether the net effect is progressive or regressive depends on which margin (income, health, addiction) you weight.


The Pigovian rationale (addressing second-hand smoke and health-system externalities) is strong; the distributional pattern requires complementary policies (e.g., revenue recycling to low-income households, smoking-cessation subsidies) to be defensible from a fairness perspective.


**Q2.** A national-level carbon tax of 50 USD per ton CO2 is proposed. Domestic supply of carbon-intensive goods has elasticity 0.5 with respect to local prices; demand has elasticity -0.4. International substitution is available for both supply (imports of carbon-intensive products) and demand (exports of domestic carbon-intensive products to global markets where the tax does not apply). Discuss who bears the tax and what additional policies would be needed to actually reduce emissions.


Hint
The presence of international substitution changes effective elasticities.


**Answer:** The basic elasticity calculation, ignoring international substitution: consumer share = 0.5 / (0.5 + 0.4) ≈ 56%. Producer share = 44%. The tax would split roughly evenly between domestic consumers and producers.


But international substitution changes the picture. Domestic supply can shift to less-taxed jurisdictions (effective supply elasticity rises). Domestic demand can shift to imports (effective demand elasticity rises in absolute value). Both sides become more elastic with respect to international alternatives.


The effective consumer-share-of-tax remains the same arithmetic, but more of the tax falls on adjusted prices that consumers can avoid by substituting toward imports. The producer-side burden becomes more concentrated on workers and shareholders in the affected industries who cannot easily relocate or repurpose. The result is significant leakage (carbon-intensive production shifts internationally), modest domestic price changes, and limited emission reduction.


Additional policies needed:


- *Border carbon adjustments:* tax imports' embedded carbon at the same rate, and rebate the domestic carbon tax on exports. This restores the effective elasticity of the local market by closing the leakage channel.
- *Sector-specific output-based rebates:* for trade-exposed industries that face international competition, rebates that preserve marginal-incentive but reduce average burden.
- *International coordination:* working with major trading partners to implement carbon pricing simultaneously, reducing the leakage potential overall.


The incidence analysis is what reveals why a unilateral carbon tax can fail to address the externality: the elasticities permit substitution away from the local-taxed activity, so the tax produces displacement rather than reduction. The distributional pattern within the country might still be regressive (energy-intensive goods are bigger budget shares for low-income households), requiring revenue recycling, but the overall environmental outcome depends on whether the leakage channels are closed.


**Q3.** A subsidy of 1,000 USD per household is proposed for residential solar-panel installations. The subsidy is paid to the installer. Demand elasticity for solar installations is -1.2 (homeowners are price-sensitive given other uses for capital); supply elasticity is 0.8 (installers have limited skilled-labor capacity in the short run). Compute how the subsidy is distributed between consumers and installers.


Hint
Symmetric to tax analysis. Whoever is more inelastic captures more of the subsidy.


**Answer:** Consumer share of subsidy = ε_S / (ε_S + |ε_D|) = 0.8 / (0.8 + 1.2) = 0.4 (40%). Installer (producer) share = 1.2 / 2.0 = 0.6 (60%).


The subsidy is partially captured by installers because the installer-supply side is more inelastic (limited skilled-labor capacity in the short run; installers cannot easily expand to meet the subsidy-induced surge in demand). The installer's effective price rises by 1,000 × 0.6 = 600 USD per installation. The consumer's net price falls by 1,000 × 0.4 = 400 USD.


Implication: The subsidy was nominally for homeowners, but most of the value flows to installers in the short run. Over time, as the installer industry expands (supply becomes more elastic), the consumer share of the subsidy will rise. The short-run distributional outcome is that homeowners get less of the subsidy than the headline number suggests, while installer profits rise.


This is the *inframarginal and capture* concern in Pigovian-subsidy design (Chapter 6). A subsidy structured to make the externality-internalizing transfer go to the consumer (e.g., a tax credit claimed by the homeowner rather than paid to the installer) does not change the elasticity-determined incidence; the price-elasticity dynamic is the same regardless of statutory channel. To improve the consumer-share, the policymaker needs to either expand installer capacity (which is what happens over time) or design the subsidy in a way that limits installer capture (e.g., a price cap on subsidized installations, which has its own distortions).


### Think Deeper


**Q1.** A common populist proposal is to "tax the rich" by raising taxes on luxury goods or financial transactions. The implicit theory is that the wealthy buyers will bear most of the tax. Using the incidence framework, evaluate whether this theory holds and discuss what kinds of taxes actually fall on the wealthy in economic incidence terms.


**Discussion:** This is the empirical question that tax-incidence theory most directly addresses, and the answer is often surprising.


The implicit theory: wealthy people buy luxury goods, so a luxury-goods tax falls on the wealthy.


The incidence reality:


*Luxury-goods taxes.* Demand for luxury goods is often elastic at the household level (the wealthy can substitute toward other luxury goods, toward higher savings, or toward goods purchased in jurisdictions without the tax). Supply is often relatively inelastic (specialized producers with concentrated capacity, established supplier networks). The luxury-goods tax falls largely on producers and workers in the luxury-goods industries, who may not be the wealthy. The famous historical illustration: U.S. taxes on yachts and other luxuries in the early 1990s produced substantial unemployment among boat-builders and other skilled workers in luxury industries; revenue was modest because the wealthy substituted toward foreign-bought yachts. The intended "tax the rich" outcome did not materialize.


*Financial-transaction taxes.* The incidence depends on the elasticities of supply and demand for trading. High-frequency traders have very elastic demand (they can relocate, shift to untaxed markets, or simply stop trading marginal positions); the wealthy as a class are heterogeneous in their elasticities. The tax may fall on traders and trading firms (whose employees are often well-compensated but not the ultra-wealthy), on pension funds and other large-volume traders, or on retail investors via reduced market liquidity. The effective incidence on the ultra-wealthy is rarely as high as the political framing suggests.


*What actually falls on the wealthy.* Three categories work better than luxury or transaction taxes for actually taxing wealth:


- *Income taxes on top marginal rates.* The elasticity of high-income earners' labor supply is empirically modest at the relevant rate ranges; the tax falls largely on the earners.
- *Capital-gains taxes.* The elasticity of capital allocation is higher (capital is mobile internationally), but a substantial portion of the tax falls on the holders of capital, especially when the tax cannot be avoided by relocation.
- *Estate taxes.* The elasticity of "dying" is zero, so estate taxes fall fully on the inheritor (or on the deceased's planning choices to reduce the inheritance). The estate tax is the cleanest example of inelastic-side incidence on the wealthy.
- *Wealth taxes (in jurisdictions where capital cannot easily flee).* Same logic — high inelasticity of wealthy holders to relocate produces high incidence.


So the analytical move is to ask "what is the elasticity of the wealthy with respect to the proposed tax?" rather than "do the wealthy buy this thing?" The answer often shifts the policy recommendation substantially.


The implicit-theory error is also revealing politically: it explains why some popular "tax the rich" policies do not work as intended, and why some unpopular ones (estate taxes, wealth taxes in closed systems) might work better but face stronger opposition. The framework helps you see that the political opposition aligns roughly with where actual economic incidence falls, while the political support is for policies whose nominal incidence sounds progressive but whose actual incidence may not be.


## Chapter Summary


Statutory incidence (who legally writes the check) and economic incidence (whose welfare is actually reduced by the tax) are different concepts. The statutory party can pass the tax on through price changes to others. The economic burden is determined by elasticities: whoever cannot easily avoid the taxed activity bears most of the tax.


The elasticity-burden formula gives the consumer share of incidence as ε_S / (ε_S + |ε_D|) and the producer share as |ε_D| / (ε_S + |ε_D|). The result is independent of statutory assignment, valid for small taxes at the margin, and applicable to both taxes and subsidies. The more inelastic side bears more.


For externality taxes, the incidence pattern matters because it determines who is actually paying for the externality reduction. A cement tax may pass through largely to construction-industry buyers; a carbon tax in an open economy may produce leakage rather than emission reduction; a corporate-tax-style instrument may fall partly on workers and consumers rather than on capital. Each pattern has implications for distributional analysis and for policy effectiveness.


We examined three empirical cases (cigarette taxes, BC carbon tax, corporate income taxes) and showed how the incidence pattern in each can be substantially different from the political framing. The cigarette tax falls heavily on smokers; the BC carbon tax fell on consumers with progressive offset via revenue recycling; corporate taxes' incidence depends on the open-versus-closed economy and the elasticities of capital, labor, and consumers.


The subsidy case is symmetric to the tax case. A Pigovian subsidy is captured by whichever party is more inelastic — the supply-side (producers, especially in short-run capacity-constrained industries) often captures more of the subsidy than the politically targeted consumer would. The renewable-energy subsidy analysis illustrates this.


Three policy lessons follow from incidence analysis:


1. Choose statutory incidence based on administrative convenience, not on who you want to bear the burden.
2. Manage distributional consequences through revenue recycling, complementary subsidies, or border adjustments rather than by adjusting the statutory incidence.
3. Address leakage through border adjustments when the taxed activity has elastic alternative supply or demand.


Layer II closes here. We have built the negative-externality machinery (Chapter 5), the positive-externality mirror (Chapter 6), the Coasean alternative (Chapter 7), the price-versus-quantity instrument choice (Chapter 8), and the incidence framework (Chapter 9). Each chapter applies the Diagnosis Card from Layer I and ends with a fuller catalog of intervention options.


Layer III (Chapters 10 through 13) turns to the related but distinct case of public goods and common-pool resources. These cases combine property-rights failures (Chapter 2) with externality dynamics (Chapter 3) in characteristic ways. The Excludability × Rivalry 2×2 organizes the analysis. Public goods (non-excludable, non-rival) face systematic underprovision. Common-pool resources (non-excludable, rival) face systematic overuse. The intervention space draws on the tools developed in Layer II but adapts them to the specific structural features of these cases.

© Socratopia — socratopia.app← PreviousPigovian Taxes and Cap-and-Trade — Price versus Quantity InstrumentsNext →The Excludability × Rivalry 2×2 — Where Each Good Type Lives•*Hold onto one line: pick statutory incidence for administrative convenience, then manage the distributional consequences through revenue recycling. Next we move into public goods and the commons — want to read on together?

Download FreeSocratopia · No reading required · No language barrier