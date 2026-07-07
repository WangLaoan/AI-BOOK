# Chapter 3: Market Power in Practice — Bundling, Versioning, and Two-Part Tariffs


In 1975 a clever executive at Gillette made a pricing decision that is still taught in business schools. Gillette's razor handles were then priced below their cost of production. The razor blades that fit those handles were priced far above the cost of production. Gillette was, in effect, giving away the razor handle in order to make money on the blades.


This seemed strange at the time. Handles are the physically impressive piece — a finely machined stainless steel instrument that feels like a real tool in your hand. Blades are tiny stamped strips of metal. Why make the impressive piece a loss leader and the trivial piece the profit center? Gillette's executives understood, long before academic economists wrote it up, that what they were really selling was *shaving* — and that shaving requires both a handle and blades, but in different proportions. A consumer buys one handle every few years and dozens of blades every year. The handle is the *access fee* to the blade market. Once you've bought a Gillette handle, you're locked into Gillette blades (they don't fit competing handles, thanks to a patent on the geometry), and Gillette can then mark the blades up substantially. Over the lifetime of a shaver, Gillette captures far more profit than it could by pricing a combined razor-plus-blades kit at a single uniform price.


The same logic now runs essentially the entire technology industry. HP sells inkjet printers at a loss, then sells cartridges at 400% markup. Sony sold PlayStation consoles below cost for years, recouping the loss on games and subscriptions. Keurig pioneered coffee pods tied to proprietary machines. Amazon charges 139 USD per year for Prime, and then sells Prime members products at close to wholesale prices. Costco charges a 60 USD annual membership fee and marks products up barely enough to cover in-store labor and real estate. In every case, the firm has separated the *access* from the *consumption*, priced them separately, and ended up with a pricing structure that a single-product price couldn't replicate.


This chapter is about three closely related pricing strategies: **bundling**, **versioning**, and **two-part tariffs**. All three are instances of the price-discrimination logic from Chapter 2, but they share an important twist — they sort customers *without* requiring the firm to know anything about them individually. The customer's choice from a menu of options reveals the customer's type. The firm designs the menu to maximize profit; the customer self-selects.


A running theme: the cleverness of these pricing strategies is not primarily about extracting more from any given customer. It's about expanding the menu of things the firm can sell so that different customer types buy different versions at different prices. In Chapter 2's language, these are sophisticated second-degree price discrimination mechanisms. Their welfare effects, like Chapter 2's, depend heavily on whether they expand the market or merely redistribute surplus.


## 3.1 Bundling


**Bundling** is the practice of selling two or more goods together as a single combined offering. Sometimes the goods are available separately too (that's called *mixed bundling*); sometimes the bundle is the only option (that's called *pure bundling*). Microsoft Office is a mixed bundle — you can buy Word, Excel, and PowerPoint separately, or all of them as Office 365. Cable TV channel packages were historically a pure bundle — you couldn't buy ESPN separately from the rest of the cable tier.


The puzzle bundling raises is: why would the firm ever combine things? If customers want Excel and don't want Word, isn't Microsoft losing a sale by only selling them together?


The answer involves a clean numerical example.


Suppose Microsoft faces two types of customers:


- 1 million *writers* who value Word at 100 USD and Excel at 20 USD
- 1 million *analysts* who value Word at 20 USD and Excel at 100 USD


Microsoft can't distinguish writers from analysts at the point of sale. What is the profit-maximizing pricing scheme?


**Option 1: Separate pricing.** Set a price for Word and a price for Excel, and let customers buy whichever they want.


At price 100 USD for each: writers buy Word (they value it at 100 USD, indifferent), analysts buy Excel. Each customer buys one product worth 100 USD. Revenue = 2M × 100 USD = 200M USD.


At price 20 USD for each: everyone buys everything. Revenue = 2M × 20 USD × 2 = 80M USD.


Best separate price is 100 USD, revenue 200M USD.


**Option 2: Pure bundling.** Sell Word + Excel bundled at a single price.


Each writer values the bundle at 120 USD. Each analyst values the bundle at 120 USD. If Microsoft prices the bundle at 120 USD, everyone buys. Revenue = 2M × 120 USD = 240M USD.


Bundling beats separate pricing by 40M USD. Why? Because bundling takes advantage of the fact that customer valuations for Word and Excel are *negatively correlated* — people who love Word tend not to love Excel much, and vice versa. When you bundle, you're averaging across the valuations, and both customer types end up at roughly the same bundle value. The firm can then extract that bundle value without losing either customer type.


**Option 3: Mixed bundling.** Sell Word for X USD, Excel for Y USD, and the bundle for Z USD, where Z &#x3C; X + Y. This can sometimes do better than either pure bundling or separate pricing — a full analysis gets tedious, but the intuition is that mixed bundling lets extreme customers (the writer who really doesn't want Excel) buy just the product they want, while less extreme customers take the bundle. Microsoft actually uses mixed bundling: Word, Excel, PowerPoint, and a few others are each available as Office 365 single-app subscriptions, alongside the Office 365 full-bundle subscription that gets you everything plus OneDrive.


The key insight — which is usually the reason firms bundle — is that bundling works best when customer valuations for the bundled products are **negatively correlated or weakly correlated**. When everyone who loves Word also loves Excel (perfect positive correlation), bundling offers no advantage: you can just set a high price for each and the same customers who buy one will buy the other. When valuations are negatively correlated, bundling's averaging effect lets the firm extract surplus from customers who otherwise would have bought only one product.


Cable TV was a textbook case. The Bravo channel and the ESPN channel have negatively-correlated demand — ESPN watchers and Bravo watchers overlap much less than random. Bundling them together lets the cable company sell both to both, earning more than pricing them separately. Unbundling (a la carte cable), which consumer advocates have long pushed for, would likely reduce total cable revenue by 10-30%, according to industry studies — which is why cable companies resisted it for so long.


A subtler point: bundling doesn't necessarily make consumers worse off. In the Microsoft example, writers get Word + Excel for 120 USD when separate pricing would have given them just Word for 100 USD; they gain Excel for 20 USD, which matches their Excel valuation, so they're exactly indifferent. Analysts similarly. Nobody is worse off. Total welfare rose because everyone consumes both products instead of just one. This is bundling as market expansion.


But bundling can also harm consumers. Consider pure bundling that excludes a la carte options. If you only want Excel and value it at 100 USD, but Microsoft only sells Office at 120 USD, you have to buy the whole bundle to get Excel — and if you can't afford 120 USD, you're priced out. The deadweight loss shows up as consumers who value one product but not the bundle, who would have been served with a la carte pricing and are excluded by bundling.


## 3.2 Versioning


**Versioning** is the practice of offering different quality or feature tiers of the same basic product at different prices, designed so that customers sort themselves based on willingness to pay.


The classic case is hardback vs. paperback books. A hardback is typically published first at 28 USD, and the paperback follows 6-12 months later at 16 USD. The marginal cost difference between hardback and paperback is perhaps 2 USD — the hardback has a stiffer cover and a dust jacket; the paperback doesn't. The price difference of 12 USD is price discrimination dressed up as product differentiation. Customers who are impatient or who want the prestige object pay 28 USD. Customers willing to wait pay 16 USD. The quality difference (cover, timing) is the fence that sorts them.


Software versioning follows the same pattern, often engineered more aggressively. Tax preparation software is sold in Basic, Deluxe, and Premier tiers. The Basic tier does most of what most users need but omits, say, self-employment schedules. The Deluxe adds schedules. The Premier adds rental property or investment handling. The marginal cost of adding these features to the Deluxe codebase, once you've already written the Basic codebase, is essentially zero — the firm simply compiles a version with the flags turned on. But by engineering the versions to exclude features some customers value, the firm sorts customers by WTP.


The sharpest cases of versioning involve *intentional degradation*. The economist Arthur Deneckere wrote a famous paper in the 1990s arguing that IBM actually shipped a more expensive version of its LaserPrinter and a cheaper version that was the same hardware with chips deliberately added to slow it down. The cheap printer was thus more expensive to manufacture than the expensive one. Why? Because the firm wanted to sell to both high-WTP buyers (who got the fast version) and low-WTP buyers (who got the slow one), and couldn't rely on high-WTP buyers to voluntarily take the slow version if the fast one was available at similar cost. Intentional degradation is a sorting technology. The degradation itself is pure deadweight loss; it exists purely to sort.


This case is a cautionary one. Versioning can look like a win for everyone (low-WTP customers get a product at a price they can afford), but when it involves intentional degradation, some of the "win" is illusory — real resources are spent making worse products just to preserve the sort.


Modern SaaS pricing follows versioning almost everywhere. Zoom has Basic (free, 40-minute meeting cap), Pro, Business, and Enterprise tiers. Slack has Free, Pro, Business+, and Enterprise Grid. Notion has Free, Plus, Business, and Enterprise. In each case, features like single sign-on, advanced admin controls, and unlimited history are reserved for higher tiers in ways calibrated to sort customers. For most SaaS companies, the marginal cost of providing a more-featured version is close to zero, and the tier structure is purely a sorting mechanism.


**A useful conceptual clarification.** Versioning and bundling are not the same thing, though they often travel together. Versioning is about *feature tiers* of what is otherwise the same product line (Basic / Pro / Enterprise). Bundling is about *combining multiple products* into a single offering (Word + Excel + PowerPoint). A firm can use both simultaneously — Microsoft Office is a bundle that comes in multiple tier versions (Personal, Family, Business, Enterprise, each with a different mix and price). When you look at a real pricing page, you're often seeing bundled versions — a second-degree price discrimination scheme with two sort dimensions at once.


## 3.3 Two-Part Tariffs


A **two-part tariff** is a pricing structure in which the customer pays an upfront access fee (the first part) and a per-unit price (the second part). Costco charges 60 USD a year to enter the store plus prices that are typically close to wholesale. Amazon Prime charges 139 USD a year for membership plus shipping that is typically free on most items. Printer manufacturers charge 120 USD for the printer plus 30 USD per ink cartridge. Gym memberships charge 50 USD a month plus, in some cases, 5 USD per class. Disneyland charges an entry fee plus (historically) separate ride tickets.


### Definition: Two-Part Tariff


A **two-part tariff** is a pricing structure with two components: a fixed access fee independent of how much the customer consumes, and a per-unit price that applies to each unit consumed. The firm uses the combination to extract more surplus than either a simple lump-sum price or a simple per-unit price could extract alone.


In plain language, this means: the firm is separating the *right to buy* from the *act of buying*. You pay once for the right to shop at Costco, and then separately for each thing you buy once inside.


The logic of two-part tariffs is instructive. In a simple monopoly problem (one type of customer, constant marginal cost), a two-part tariff allows the firm to extract the entire consumer surplus: set the per-unit price equal to marginal cost (so the customer buys the efficient quantity) and set the access fee equal to the entire consumer surplus at that price and quantity. The customer is exactly indifferent to participating; the firm captures everything above marginal cost. This is the first-best outcome from the firm's perspective *and* efficiency-maximizing total welfare (the right quantity is produced). Two-part tariffs can thus solve the deadweight-loss problem of simple monopoly pricing while still giving the firm all the surplus.


With heterogeneous customers, the problem gets more subtle. If different customer types have different demand curves, setting the access fee equal to the *lowest*-type surplus serves all customers (everyone is at least willing to pay the entry fee) but leaves surplus on the table from high-WTP customers. Setting the access fee equal to the *highest*-type surplus captures everything from high-types but excludes low-types. The optimal scheme usually extracts somewhere in between and sometimes calls for mixed bundling with multiple membership tiers.


Costco's famous pricing is well-studied. Costco sells products at close to wholesale cost — typical markups are 10-15% vs. 25-40% at a traditional grocery store. Costco earns most of its profit from the 60 USD annual membership fee. In fiscal year 2023, Costco had roughly 242 USD billion in revenue and roughly 4.5 USD billion in membership fee revenue. The membership fee is less than 2% of revenue but accounts for the majority of pretax profit, because the product margins are so thin. In other words, Costco is essentially a *pure* two-part tariff operator — the per-unit margin is set near marginal cost (at wholesale), and the access fee is where profit lives.


Amazon Prime is a similar but less pure case. Prime members pay 139 USD/year and then buy products with free two-day shipping. Amazon has disclosed that Prime members spend significantly more than non-members, and that they renew at very high rates. The access fee (Prime) creates a commitment effect — having paid 139 USD, I feel obligated to use Amazon for purchases I might otherwise make elsewhere, which raises the per-member lifetime value in ways that would be hard to achieve through per-transaction pricing.


The inkjet printer / cartridge case (often called a "razor-and-blades" model, echoing Gillette) is two-part tariff with a twist: the per-unit price is high rather than low, and the access good (printer) is below cost. HP's logic: capture the market early by pricing the printer where the low-WTP customer can afford the access, then extract on ongoing cartridge purchases. The model works as long as proprietary cartridges prevent arbitrage — HP has spent enormous resources on cartridge chips and legal enforcement to prevent third-party cartridges from working in HP printers. When third-party cartridges succeed (as they have for many older HP models), the two-part tariff collapses: customers bought the cheap access, and now buy blades at competitive prices, stranding HP with zero recovery on the printer loss.


**When do two-part tariffs work well versus badly for consumers?**


Two-part tariffs work well for consumers when the per-unit price is close to marginal cost. Costco is near-optimal for a heavy shopper: you pay 65 USD per year (Gold Star membership; raised from 60 USD in September 2024, the first increase in seven years) and then shop at prices very close to wholesale. Amazon Prime is similarly advantageous for heavy Amazon users.


Two-part tariffs work badly for consumers when the per-unit price is far above marginal cost (the printer-cartridge case) and when customers can't estimate their own consumption accurately at the point of paying the access fee (gym memberships — most new members overestimate how much they'll go). The gym case is one of the few economic cases that really benefits from behavioral analysis (Chapter 19), because the pricing structure exploits the predictable gap between how much people think they'll use something and how much they actually use it.


## 3.4 When Do These Strategies Raise Antitrust Concerns?


Bundling, versioning, and two-part tariffs are ordinary pricing strategies used by almost every firm with even modest market power. Most of the time they don't raise antitrust concerns — they're just the firm offering a sensible menu to its customers.


But sometimes they cross a line. The most famous case is Microsoft's bundling of Internet Explorer with Windows in the 1990s. The concern wasn't that Microsoft was bundling software — bundling is normal. The concern was that Microsoft was using its Windows monopoly to *leverage* a win in a separate market (web browsers), driving Netscape out and potentially entrenching a further monopoly. The logic of leverage bundling is: the firm with market power in market A can use bundling to foreclose competitors from market B, and once B is monopolized, further rents follow. Whether this actually happened in the Microsoft case was the subject of a decade of litigation, and economists remain divided about how much harm the bundling caused versus how much Internet Explorer would have won anyway.


A similar concern arises with platform bundling. Google's integration of Maps into Android phones, Apple's insistence on its App Store as the only iPhone app source, and Amazon's preferential placement of its own products on Amazon.com are all forms of bundling that regulators watch carefully. The question in each case is whether the bundling is efficiency-enhancing (consumers benefit from integration) or foreclosure-based (competitors are shut out of markets the dominant firm has no direct advantage in).


A different concern arises with two-part tariffs that effectively create switching costs. If your photo library is in iCloud, your productivity files are in OneDrive, your streaming library is in Spotify, and your shopping history is in Amazon — each with an access fee — then switching any of them has a real cost not just in money but in lost convenience. High switching costs reduce competition by making it expensive for customers to exit. The antitrust policy question is whether the switching costs reflect genuine value (your data is genuinely useful where it is) or artificial lock-in (your data could easily be portable but isn't because the firm doesn't want you to leave).


### Common Misconception


A common intuitive reaction to these pricing strategies is: "They're deceptive. The firm is hiding the true price behind a complicated structure."


This reaction captures something real — customers sometimes can't easily compare prices across a complicated menu — but it mostly misunderstands what's happening. In most cases of bundling, versioning, and two-part tariffs, the firm isn't hiding prices; it's presenting a *menu* that lets different customers pick the combination that suits them. A customer who would buy Word alone can still do so in a mixed-bundling regime. A customer who wants only basic features can still pick the Basic tier. The menu is wider than under single-price monopoly, and most customers are better off with more options rather than fewer.


The accurate critique isn't that these schemes are deceptive. The accurate critique is that they work well when:


- The customer can compare options and assess their own consumption accurately
- The menu is transparent (all tiers are clearly described)
- Third-party comparison tools exist (review sites, side-by-side comparisons)


and badly when:


- The customer can't predict their own usage (gym memberships, phone data plans)
- The menu is intentionally confusing (phone plans with per-minute overage charges)
- The customer can't easily compare across firms (health insurance plans with complex benefit structures)


Chapter 19 will give us the behavioral tools to analyze *why* certain pricing structures exploit customer mis-forecasting, and Chapter 20 will examine the regulatory response (consumer protection laws that require standardized disclosures, for example). For now, the key distinction is between pricing complexity that serves a legitimate sorting purpose (bundling that expands the market, versioning that serves different user types) and pricing complexity that exploits predictable customer errors.


## 3.5 Two Cases That Pull in Opposite Directions


Let me work through two cases in detail to show how the same pricing structure can look very different depending on the market.


**Case 1: Amazon Prime.** Amazon charges 139 USD per year for Prime membership. Members get free two-day shipping, Prime Video streaming, some free Kindle books, and access to Prime-exclusive deals. Non-members pay per-shipment shipping costs.


Is this a good deal for consumers? For heavy Amazon users (say, someone ordering 50+ times per year), Prime is clearly advantageous — per-shipment shipping costs without Prime would easily exceed 139 USD. The two-part tariff structure here benefits both parties: Amazon captures predictable annual revenue, the member captures significant shipping value, and the per-unit price (zero shipping on eligible items) is close to marginal cost from Amazon's fulfillment perspective.


Is there anything problematic? A few observations. First, the bundling of unrelated services (shipping + Prime Video + Kindle + grocery delivery) may create leverage effects. Amazon can subsidize Prime Video out of shipping margins in ways that standalone streaming services (Netflix, HBO Max) can't match. Second, the behavioral commitment effect may cause some Prime members to buy on Amazon in cases where a competitor would have offered better prices; the 139 USD sunk cost creates psychological lock-in. Third, Prime members get preferential placement and faster checkout, which advantages Amazon-sold items over third-party seller items — a form of self-preferencing that regulators have flagged in the EU and elsewhere.


On net, Prime is probably pro-consumer for heavy users and neutral-to-mildly-harmful for light users (who may still subscribe due to the commitment effect). The antitrust concerns are real but modest.


**Case 2: HP inkjet printer cartridges.** HP sells inkjet printers at or below cost and recovers through proprietary cartridge sales at high margins. Third-party cartridges and refill kits exist but are actively resisted through chip-based compatibility checks, firmware updates that brick non-HP cartridges, and litigation.


Is this a good deal for consumers? For light printing users, the low printer price is beneficial — you get a working printer for 80 USD that would cost 300+ USD if HP priced to cover its full cost. For heavy printing users, the cartridge costs are punishing — cartridge costs over the printer's life often exceed 1,500 USD, which is far more than a higher-upfront-cost printer with normal-margin supplies would have cost. The pricing structure effectively subsidizes light users at the expense of heavy users, and it creates a substantial surprise for users who don't read the fine print.


Worse, HP's arbitrage-prevention mechanisms have become aggressive. Firmware updates have been documented to block third-party cartridges that previously worked. Some printers refuse to print in black even when only color cartridges are empty. These behaviors go beyond protecting the two-part tariff and into consumer-hostile territory. The EU has repeatedly investigated HP's practices, and a 2023 class-action settlement required HP to refund some users affected by firmware-based cartridge rejection.


On net, this two-part tariff is a less-defensible case than Amazon Prime. The structure itself is legitimate — low access fee, high usage fee is a reasonable sorting mechanism for a firm with market power — but the arbitrage-prevention machinery has become extractive in ways that probably reduce total welfare.


The comparison illustrates the key point: the same pricing structure (two-part tariff) is legitimate or problematic depending on the details. Economists evaluating a pricing scheme don't ask "is bundling / versioning / two-part tariffs bad?" That's a category error. They ask: does this specific implementation expand or contract the market? Are customers able to assess the offer? Is arbitrage prevention pursued at reasonable cost or to an extractive extreme? Is there evidence of leverage into unrelated markets?


## 3.6 Exercises


### Concept Check


**Q1.** Explain, in your own words, why bundling two products together can be more profitable than selling them separately. What feature of customer valuations makes bundling particularly effective?


Hint
Think of customer valuations as having mean and variance. Bundling reduces variance across customers in the bundle's value. Why does that matter for pricing?


*Solution.* The key insight is that bundling reduces the *variance* in customer valuations for the bundled products, allowing the firm to set a single price that extracts value from most or all customers without excluding many.


Suppose you're selling two products to heterogeneous customers. Separate pricing forces you to pick a price per product. At any given price, the customers whose WTP falls below the price drop out, and the firm loses their entire surplus. Bundling lets you sum the WTPs across products before the customer decides, and if the individual valuations are negatively or weakly correlated, the sum of WTPs across the two products will be more similar across customers than either individual WTP. The bundle price captures more of each customer's total value.


Concrete example from the chapter: writers value Word at 100 USD and Excel at 20 USD (sum 120 USD); analysts value Word at 20 USD and Excel at 100 USD (sum 120 USD). At separate prices of 100 USD each, writers buy Word and analysts buy Excel, generating 200M USD in revenue. At bundle price of 120 USD, everyone buys both, generating 240M USD. The bundle extracts 20 USD per customer that separate pricing couldn't reach because the "unwanted" product was being left on the table.


Bundling is most effective when customer WTPs for the bundled products are *negatively correlated* — people who love one tend not to love the other. It's less effective when WTPs are positively correlated — people who love one tend also to love the other, in which case separate pricing already captures them. In that case, bundling offers no advantage and may even be worse (if it excludes single-product buyers who value the non-bundle option).


This is why bundles mix things customers often see as substitutes (writers might pick Word *or* Excel) rather than complements (which are better sold together anyway). The whole art of bundling is finding product combinations with negatively-correlated WTPs.


**Q2.** Versioning often involves "intentional degradation" — a firm producing two versions of essentially the same product, with the cheaper version deliberately worse. Why would a firm do this? What welfare problem does this create?


*Solution.* The firm deliberately worsens the cheap version to prevent *cannibalization* — the risk that high-WTP customers would buy the cheap version if it were just as good as the expensive one.


Imagine IBM has a fast laser printer it wants to sell to business customers for 5,000 USD and a slow laser printer it wants to sell to home users for 2,000 USD. If the slow printer is actually slow, businesses will pay the extra 3,000 USD for the fast one because their time is valuable. But if IBM made a single fast printer and tried to sell it for 5,000 USD to businesses and 2,000 USD to homes, it would have no way to prevent businesses from buying the 2,000 USD version. The "2,000 USD for home users" price collapses the moment the 5,000 USD business segment figures out they can get the fast product cheaper.


So IBM creates a genuinely-worse cheap version to maintain the sort. Businesses won't buy the cheap version because it's too slow for business use; home users are happy with the cheap version because their needs are less demanding. The sorting is stable.


The welfare problem is that the slow version is actually *more expensive* to manufacture than the fast version — IBM adds chips to the base hardware to slow it down. The intentional degradation is pure deadweight loss. Real resources are spent producing a worse product solely to preserve price discrimination. Compared to a counterfactual in which the firm could magically identify customer types and charge different prices for identical products, the degradation is a loss.


You see the same pattern in many modern contexts: airline "Basic Economy" that actively prevents seat selection and restricts carry-on, SaaS tiers with features artificially disabled, online video services with lower resolution on cheap plans. Each involves engineered inconvenience whose primary purpose is sorting. A world where firms could identify customer types cheaply (first-degree discrimination) would produce the same sorting with less resource waste — which is part of why the privacy-vs-pricing-efficiency tradeoff in Chapter 2 is so complicated.


**Q3.** A two-part tariff has a fixed access fee and a per-unit price. Under what conditions can a two-part tariff extract the full consumer surplus while maintaining efficient quantity? What happens to this result when customers are heterogeneous?


*Solution.* When all customers are identical (one type of customer), the firm can extract the full consumer surplus while maintaining efficient quantity as follows:


1. Set the per-unit price equal to marginal cost.


With the per-unit price equal to marginal cost, the customer buys the efficient quantity (where marginal value equals marginal cost), which maximizes total surplus. The access fee then transfers that entire surplus from the customer to the firm. The customer is exactly indifferent to participating. The firm captures every dollar above marginal cost. This is the first-best outcome from the firm's perspective.


The key condition is *homogeneity* — all customers are identical. If they are, the firm can set the access fee to exactly capture each one's surplus, and none will drop out.


With heterogeneous customers, this clean result breaks. Suppose customers come in two types — high-WTP and low-WTP. If the firm sets the access fee equal to the low-type's consumer surplus, all customers participate (including low-types, who get zero surplus, and high-types, who get positive surplus). The firm captures the low-type's surplus from everyone but leaves surplus on the table from high-types. If the firm sets the access fee equal to the high-type's consumer surplus, high-types are exactly indifferent, but low-types can't afford the access fee and drop out — the firm loses the low-type market entirely.


The optimal scheme with heterogeneity usually involves some combination: either a single access fee set between the two types (partial exclusion of low-types and partial extraction from high-types), or a menu of membership tiers (Costco's "Gold Star" at 65 USD vs. "Executive" at 130 USD with extra benefits), which lets different types self-select.


Real two-part tariffs almost always involve heterogeneous customers, so the pure extract-full-surplus result doesn't apply. But the underlying intuition — separating access from consumption lets the firm extract more than either alone — still holds and explains why these pricing structures are so common.


**Q4.** The chapter says bundling and versioning are instances of "second-degree price discrimination." What does that label mean, and how does it distinguish them from first-degree (individual) and third-degree (group) discrimination? Give an example that uses bundling or versioning but is clearly not first-degree or third-degree discrimination.


*Solution.* Second-degree price discrimination sorts customers via self-selection from a menu, without the firm knowing anything about each individual customer beforehand. The firm designs the menu; customers reveal their types by which option they pick.


This distinguishes it from:


*First-degree discrimination*, where the firm charges each customer their individually-assessed maximum WTP — requires individual-level information. A used-car salesperson negotiating from sticker price is approximating first-degree.


*Third-degree discrimination*, where the firm charges different prices to observable groups (students, seniors, by country). Requires group-level observable categories. Adobe student pricing is third-degree.


Bundling and versioning are second-degree because the firm doesn't know who the writers and who the analysts are in advance; it just designs a menu (Word alone, Excel alone, both bundled) and lets customers self-select.


Example: Netflix's basic / standard / premium tiers. Netflix doesn't ask whether you're a price-sensitive student — it just offers Basic (7 USD with ads), Standard (15 USD), and Premium (23 USD, with 4K and multiple household members). Customers sort themselves: a price-sensitive single viewer picks Basic, a family picks Premium. Netflix doesn't know who each customer is, but the tier pricing nevertheless extracts different amounts from different customers based on their revealed WTP. This is pure second-degree discrimination — it works without any individual-level or group-level information.


The same logic underlies most SaaS pricing, most airline fare classes, and most cable TV tier structures. Whenever you see a "menu" of offerings within a single firm that lets customers choose among quality / quantity / feature-set variations, you're probably looking at second-degree discrimination.


### Application Problems


**Q1.** Costco's financial disclosures show that membership fees account for roughly 2% of revenue but a majority of pretax profit. Using the framework of Section 3.3, explain how this pricing structure works. Then analyze whether a consumer should be indifferent between (a) Costco's two-part tariff model and (b) a conventional grocery store that bundles the access fee into product markups. What factors determine which is better for which consumer?


Hint
Work out what happens to total spending for a very light shopper, a moderate shopper, and a heavy shopper under each pricing model. The answer depends on whether the 60 USD annual fee is more or less than the markup premium the consumer would pay at the traditional grocery store.


*Solution.* Costco's pricing structure:


- Access fee: 60 USD/year (or 120 USD/year for Executive tier with extra benefits)
- Per-unit price: products marked up roughly 10-15% over wholesale, vs. 25-40% at traditional grocery


The structure works because heavy shoppers save more than 65 USD/year in per-unit savings, making them willing to pay the access fee. Light shoppers don't save enough to cover the fee and either don't join or join anyway for non-financial reasons (warehouse-size packs, specific products).


Comparing to a traditional grocery store that bundles the "fee" into product markups (using 2025 Costco fee levels):


- Very light shopper (spends 500 USD/year on groceries): At traditional grocery with 30% markup, paying roughly 115 USD in markup over wholesale. At Costco, paying 65 USD membership + ~12% markup on 500 USD, or ~60 USD in markup, total cost in markup/fees = 125 USD. Costco is slightly worse for the very light shopper.


- Moderate shopper (spends 3,000 USD/year): At traditional grocery with 30% markup, paying 690 USD in markup. At Costco: 65 USD membership + 12% markup on 3,000 USD = 360 USD + 65 USD = 425 USD in markup + fee. Costco saves the shopper about 265 USD/year.


- Heavy shopper (spends 10,000 USD/year): At traditional grocery, 2,300 USD in markup. At Costco: 65 USD + 1,200 USD = 1,265 USD. Costco saves about 1,035 USD/year.


The pattern: Costco's pricing is progressive in usage. Heavy users get more of the benefit of the low per-unit margin, and the access fee becomes a smaller share of total cost. Light users don't save much or anything. This is the standard two-part tariff outcome — heavy users prefer two-part tariffs with low per-unit prices; light users prefer bundled pricing (which effectively has no access fee).


Factors determining which is better:


- *Volume*: Heavier users benefit more from Costco.
- *Product variety*: Costco carries limited SKUs (roughly 4,000 vs. 40,000 at a conventional grocery), so consumers who need variety may not save enough on the limited selection.
- *Storage*: Warehouse-size packs require storage space.
- *Consumption profile*: The savings depend on buying things Costco actually sells at savings, not just any Costco product.


A sophisticated shopper can calculate their break-even and decide. Many shoppers don't do this calculation explicitly; they join Costco because of social signaling or specific product loyalty, and the economics work out well enough either way. The two-part tariff gives Costco a predictable annual revenue stream that compounds the product margin, which is why Costco's operating efficiency metrics are among the best in retail.


**Q2.** Connecting to Chapter 2: Both Chapter 2 (price discrimination) and Chapter 3 (bundling, versioning, two-part tariffs) discussed pricing strategies that require market power. Explain precisely why market power is necessary for these strategies to work, and what would happen to each strategy in a perfectly competitive market.


*Solution.* In perfect competition, firms are price-takers. No individual firm can charge any customer above the competitive market price without losing all customers to competitors.


For *price discrimination* (Chapter 2): Requires the firm to charge different prices to different customers for the same product. In perfect competition, customers being charged the higher price walk next door for the lower price. Price discrimination collapses to the single competitive price.


For *bundling*: Requires the firm to decline to sell the individual components separately (or to price them such that the bundle is preferred). In perfect competition, a firm that bundles loses customers to unbundling competitors who sell the components separately at the competitive prices. The bundle falls apart because each component faces its own competitive price.


For *versioning*: Requires the firm to sort customers into feature tiers at different prices. In perfect competition, the low-feature version faces competitive pressure that drives its price to cost; the high-feature version, if distinguishable enough from a cost standpoint, faces competition from other providers of the high-feature version. The differential pricing that makes versioning work isn't sustainable.


For *two-part tariffs*: Requires the firm to charge an access fee that exceeds the marginal cost contribution. In perfect competition, any firm charging a positive access fee loses customers to a zero-access-fee competitor. The two-part structure collapses to zero fixed fee and a competitive per-unit price.


In each case, the mechanism of the pricing strategy involves extracting more than the competitive price from some customers. Competitive entry undercuts that extraction. Market power — through differentiation, network effects, switching costs, patents, or brand — is what allows the firm to sustain the pricing structure against competitive pressure.


The policy corollary is that antitrust concerns are concentrated where these pricing structures are most aggressive and where market power is most entrenched. Printer cartridges, software, platforms — all are industries where these pricing strategies are most extractive, and all are industries where market power is structurally entrenched by network effects, compatibility standards, or switching costs. Chapter 4 will examine what antitrust policy does about this.


**Q3.** Consider the health insurance market, which is dominated by bundled offerings — a single premium buys access to a network of providers, coverage of various conditions, a deductible and coinsurance structure, drug formularies, and out-of-network provisions. The bundling is partly dictated by regulation (the ACA requires "essential health benefits") and partly by insurer choice. Using the framework of this chapter, analyze whether health insurance bundling is welfare-enhancing or welfare-reducing. What would "unbundling" look like, and what would its consequences be?


*Solution.* Health insurance bundling is a complicated case because it sits at the intersection of several market failures we haven't yet developed. The full analysis requires Chapter 11 (adverse selection) and Chapter 12 (moral hazard), which we haven't reached. But I can sketch the analysis using this chapter's framework and flag what changes when the information-economics tools are added.


*The pro-bundling argument.* Health risks are broad and hard to predict. A young healthy person might think they only need coverage for emergency injuries and basic primary care, not prescription drugs or mental health services. But a comprehensive bundle forces them to buy coverage for things they might eventually need, pooling their healthy years with riskier years for themselves and other insureds. This is partly a cost-sharing rationale (bundling lowers administrative cost per covered service) and partly an adverse-selection response (if we allowed unbundling, healthy people would buy narrow policies, and those who needed broader coverage would concentrate in the broader plans — the market would unravel in ways we'll see in Chapter 11).


From this chapter's framework: bundling allows the insurer to pool customer valuations across services in a way that sustains stable pricing. Without bundling, each covered service would have to price itself against self-selection, and negatively-selecting customers would concentrate in each service. Bundling spreads that.


*The anti-bundling argument.* Mandated bundles force consumers to pay for services they won't use. A young single man pays for maternity coverage in an ACA-compliant plan. Someone who never smokes pays for smoking-cessation support. The excess cost is a subsidy from low-usage customers to high-usage customers in ways that some find objectionable.


*Unbundling would produce what?* In a fully unbundled market, you'd see narrow policies tailored to specific services. This would lower premiums for healthy users and raise them for unhealthy ones. It would also cause the insurance market to unravel in ways that Chapter 11 will show: the sickest customers would concentrate in the broadest policies, those policies would become unaffordable, and eventually the market would collapse toward narrow policies that only cover minor risks. The ACA's comprehensive-coverage mandate is partly designed to prevent this unraveling.


*My read.* Health insurance bundling, while it does force cross-subsidization, is welfare-enhancing relative to fully unbundled markets because of the adverse-selection problem that unbundled markets face. The "fairness" cost (young healthy people subsidize older sicker people) is partly offset by the fact that the subsidy runs both directions over time — today's young healthy person is tomorrow's older sicker person. Single-country experiments with health-insurance deregulation generally support this: removing required coverage elements tends to cause markets to narrow and ultimately fail for high-risk customers.


This is one of the cases where the pricing-structure analysis of this chapter is incomplete without the information-economics analysis of Chapters 11-15. The reason bundling works for health insurance is not just the welfare math; it's the stability of the pooling equilibrium against adverse selection. We'll come back to this.


### Think Deeper


**Q1.** The chapter introduced the idea that bundling, versioning, and two-part tariffs are all ways for a firm to sort customers *without* explicitly knowing who each customer is. In a world of ubiquitous personal data, the sorting could be done directly — the firm could look at each customer and set an individual price without needing the menu. Would a fully-data-driven market be better or worse for welfare than a menu-based market? Which would be better for customers? Which for firms?


**Discussion:** The two regimes give different answers to the sorting problem and have different welfare and distributional consequences.


From a pure efficiency standpoint, a fully data-driven (first-degree) market is optimal. Every customer is charged their own WTP minus epsilon; every potential trade happens; deadweight loss is zero. Total surplus is maximized. Intentional degradation disappears (IBM no longer needs to produce slow printers to sort; it just charges each customer directly). So if we only cared about total welfare, first-degree discrimination dominates.


From a distributional standpoint, first-degree discrimination transfers all surplus to the firm. Consumers who would have enjoyed surplus above their WTP under a menu-based market get zero surplus under perfect individual pricing. This is a massive distributional shift from consumers to firms — in the aggregate, potentially billions of dollars annually in currently-competitive markets.


So the framework is: moving from menu-based to data-driven pricing trades off pure efficiency (+) against distributional equity (-). Whether that tradeoff is worth taking depends on how you weight those things.


Second-order considerations push me toward preferring menu-based pricing, or at least toward not moving all the way to first-degree:


- *Consumer surplus is a meaningful value*. A society where consumers enjoy surplus above transaction-specific amounts is more prosperous in a real sense, even if the accounting doesn't care where surplus goes.
- *Trust matters*. Customers increasingly learn when they've been individually priced, and their response (backlash, switching, distrust) imposes real costs on firms. A stable menu pricing regime may be better for long-run market function than a technically-optimal individual pricing regime that requires constant surveillance.
- *Errors in individual pricing are worse than errors in menu pricing*. If a firm's algorithm misjudges a customer's WTP, the customer pays an unfair price that they can't escape by choosing a different menu option. Menu-based pricing has self-correction — you can always pick the cheaper tier.
- *Political sustainability*. Economies that implement perfect individual pricing for essential goods (healthcare, housing) face political backlash strong enough to undo the regime. The menu approach is politically sustainable because the sorting looks voluntary.


For firms, individual pricing is a profit opportunity *if* they can sustain it. The catch is that customers fight back — through regulation, reputational pressure, switching, and informal price-sharing that breaks arbitrage. Firms that go too far into individual pricing often lose more in customer trust than they gain in immediate revenue.


So my expected equilibrium: firms will use richer data to improve menu design, sort customers more effectively within menus, and personalize promotions and recommendations — but outright personalized pricing will remain limited by customer backlash and regulatory response, except in markets (B2B, high-end commerce) where individual pricing is already normalized.


This is a reasonable view; it's contested by economists who think the efficiency gains from full personalization will eventually dominate the distributional concerns.


**Q2.** Thread C asks: what can we acceptably sort people on, and who decides? This chapter deepened the question by showing that many pricing structures sort people without asking direct questions. A customer self-selects into a tier, and the firm learns about them indirectly. Does this indirectness change the normative analysis? Is it more or less ethically troubling for a firm to sort customers by self-selection than by explicit attribute?


**Discussion:** The indirectness cuts both ways, and the analysis depends on what you think makes direct sorting problematic in the first place.


If direct sorting is problematic because it *imposes* a category on the customer (the firm decides you're a student and treats you differently), then self-selection sorting is less problematic because the customer chooses which category to be in. The versioning menu respects customer autonomy in a way that third-degree discrimination by observable attribute doesn't.


If direct sorting is problematic because it *extracts* more surplus than would be efficient or fair, then self-selection sorting is equally problematic — the menu is engineered to extract, and the customer's "choice" is limited to choosing among extraction options, not to avoiding extraction.


If direct sorting is problematic because it *relies on protected attributes* (race, gender, disability), then self-selection sorting may or may not be problematic depending on whether the menu's options correlate with those attributes. A versioning scheme that inadvertently sorts buyers by gender would be as troubling as explicit gender-based pricing.


I find the analysis tilts slightly more favorable to self-selection sorting than to attribute-based sorting, for two reasons.


First, self-selection respects a kind of privacy. The firm doesn't need to *know* anything about the customer beyond what they reveal through their choice. In an age of ubiquitous data collection, that matters. A menu-based sort can work even if the firm knows nothing about customer demographics; an attribute-based sort by definition requires attribute knowledge.


Second, self-selection forces the firm to design a menu that is at least internally coherent — each option has to be genuinely chosen by some customers, which constrains how extractive any single option can be. Attribute-based sorting has no such constraint; the firm can charge any price to any category with impunity, as long as the category is real.


But this is a partial argument. Self-selection sorting has its own pathologies, especially when customers misjudge their own consumption (the gym example). In those cases, the menu appears to offer free choice but exploits predictable errors. Chapter 19 and Chapter 20 will give us more tools for thinking about when "free choice" in a menu context is really free.


The right synthesis, I think: self-selection sorting is *generally* more respectful of consumer autonomy than attribute-based sorting, but that general preference can be overridden when the menu is designed to exploit predictable consumer errors rather than to offer genuine choice. Which leads naturally to Chapter 19 and the behavioral analysis of pricing.


## Chapter Summary


This chapter extended Chapter 2's price-discrimination framework by examining three specific pricing structures — bundling, versioning, and two-part tariffs — that sort customers via self-selection rather than individual or group identification.


Bundling profits from negatively-correlated customer valuations (Microsoft Office as a canonical case). Versioning profits from feature-tier sorting (software Basic/Pro/Enterprise; hardback/paperback; intentional degradation when necessary). Two-part tariffs profit from separating access from consumption (Costco, Amazon Prime, printer-and-cartridges). All three require the three conditions from Chapter 2 (market power, sortability, arbitrage prevention) but implement them through menu design rather than explicit customer identification.


The welfare analysis mirrors Chapter 2: these strategies can raise total surplus when they expand the market (serving customers who would otherwise be excluded), and can mostly redistribute surplus when the market was already well-served. Real markets often mix these effects. The policy question — when do these strategies cross into concerning territory — depends on specifics, and the most concerning cases typically involve leverage into adjacent markets (Microsoft/IE) or aggressive arbitrage prevention (HP/cartridges).


Looking ahead: Chapter 4 takes up antitrust policy — the legal-institutional response to market power and the pricing strategies it enables. We'll use hospital mergers as an extended case study, which also advances Thread B (healthcare markets) and foreshadows Chapter 7 (monopsony in labor markets) and Chapter 9 (platform market power). Chapter 9 will generalize this chapter's bundling logic to two-sided markets, where the "customer" on one side is the "product" sold to the other.

© Socratopia — socratopia.app← PreviousWhy Does Adobe Charge Students Less? — Price DiscriminationNext →Antitrust, Hospital Mergers, and the Limits of Regulation•*The chapter closes by showing bundling, versioning, and two-part tariffs are really three faces of the same underlying idea. Want to map out that shared logic together?

Download FreeSocratopia · No reading required · No language barrier