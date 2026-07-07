# Chapter 2: Why Does Adobe Charge Students Less? — Price Discrimination


Open your laptop. Go to Adobe's website. Click on Creative Cloud. The price is 59.99 USD per month for the "All Apps" plan. Now, if you have a valid university email address, click on the student plan. Same software. Same feature set. Same updates. The price is 19.99 USD per month for the first year, then 29.99 USD.


That's a 67% discount for the first year, and a 50% discount after that, for software that costs Adobe approximately the same amount to deliver to either user. A professional graphic designer in San Francisco and a twenty-year-old at a state university are downloading the same bits from the same servers. Adobe knows this. Adobe wants it this way.


Now open a second tab. Go to an airline booking site and price a Monday morning Chicago-to-New York flight. Price it two weeks out — 189 USD for economy. Now price it two days out — 487 USD. Same plane, same seats, same jet fuel. Different prices. Different customers.


Now open a third tab. Go to a grocery store and look at cereal. Corn Flakes is 4.99 USD for a 12-ounce box, or 2.99 USD for an "awkward-size" 10-ounce box that only comes in a paper bag. Same cereal, sorted differently, at different effective prices per ounce.


What these three cases have in common is that a firm has figured out how to charge different prices to different people — or to the same person under different circumstances — for what is essentially the same product. Economists call this **price discrimination**, and it is one of the most common, most misunderstood, and most revealing phenomena in modern markets. In fact, once you know to look for it, you will start seeing it everywhere — and you will realize that the "one product, one price" assumption in introductory supply-and-demand diagrams is a simplification that doesn't match much of what firms actually do.


This chapter does three things. First, it unpacks why firms price-discriminate, under what conditions they can, and what the welfare consequences are. Second, it opens our thread on market limits (Thread C) by asking whether some of these sorts of sorting are acceptable and others aren't — and by whose criteria. Third, it sets up Chapter 3, which extends the same logic to bundling, versioning, and two-part tariffs.


## 2.1 Three Kinds of Sorting


Economists traditionally classify price discrimination into three "degrees." The labels are a bit stilted, but the distinctions are useful because each type requires different conditions to work.


**First-degree (perfect) price discrimination** is the idealized case where a firm charges each customer exactly their maximum willingness to pay — a different price for every buyer. A used-car dealer negotiating from a sticker price, a law firm quoting fees based on what the client seems able to afford, a hospital's sliding-scale billing for the uninsured — all are approximations of first-degree price discrimination. In its pure form it exists mainly in theory, because firms rarely know each customer's willingness to pay precisely enough to set that buyer's personal price. But with personal data and machine learning, the approximation is getting closer in some markets. (We'll come back to this with Amazon later.)


**Second-degree price discrimination** doesn't require the firm to know anything about individual customers. The firm offers a *menu* of options — different quantities, qualities, or bundles — and lets customers self-select. The Corn Flakes example is second-degree. The cereal company doesn't ask whether you're price-sensitive. It just offers a 12-ounce box at a premium price and a 10-ounce box at a discount, and leaves the decision to you. Price-sensitive shoppers pick the 10-ounce; convenience-sensitive shoppers pick the 12-ounce. The same logic underlies quantity discounts ("buy more, pay less per unit"), quality tiers ("first class, business, economy"), and two-part tariffs ("gym membership plus per-class fee"), which we'll unpack in Chapter 3.


**Third-degree price discrimination** groups customers into observable categories and charges each group a different price. Student discounts are the canonical case — being a student is observable (student ID) and students on average have lower willingness to pay than working professionals. Senior discounts work the same way, as do regional pricing (Netflix charges less in Brazil than in the US for reasons we'll get to), off-peak pricing at movie theaters, and ladies' night at a bar (though some US jurisdictions have ruled this unlawful under sex-discrimination statutes).


A given firm often uses all three. Adobe uses third-degree (student discount), second-degree (different subscription tiers with different feature sets — Photography plan, Single App plan, All Apps plan), and first-degree approximations (enterprise volume licensing negotiated deal by deal).


### Definition: Price Discrimination


**Price discrimination** is the practice of charging different prices to different buyers, or to the same buyer under different circumstances, for a good or service that is fundamentally the same in supply cost.


In plain language, this means: the firm is selling the same thing for more to some people and less to others, and the difference isn't driven by a difference in what it costs the firm to serve them. It's driven by a difference in what those buyers are willing to pay.


A few things this definition deliberately excludes:


- *Cost-based price differences are not price discrimination.* Shipping a package to rural Alaska costs a carrier more than shipping it in Manhattan. Charging more for the Alaska shipment reflects a genuine cost difference, not a strategic sort.
- *Quality differences at different prices are not price discrimination.* First class and economy on a flight have genuinely different costs (more cabin space, more crew, more food) and genuinely different products. But the *structure* is price discrimination if the quality gap is engineered to sort customers rather than to reflect cost, which is often the case. We return to this with second-degree sorting.
- *Peak-load pricing* is a hybrid. Peak-time electricity prices are genuinely higher because peak supply is more expensive (more expensive plants get dispatched), and they also price-discriminate (different customers have different time-of-use flexibility). Economists don't have a perfectly clean line between "cost-based" and "discriminatory" pricing; many real-world cases sit on the boundary.


## 2.2 Three Conditions for Price Discrimination


For any form of price discrimination to be profitable, three things have to be true. Every time we encounter a real example, we should check that all three hold — and when we find a market where one of them is starting to fail, we should expect the price discrimination to erode.


**Condition 1: The firm has some market power.** A firm in perfect competition, selling an identical product to identical customers, cannot charge different prices. If it tried — 50 USD to you, 60 USD to me — I would walk next door and buy at the competitive price. Price discrimination requires the firm to face a downward-sloping demand curve of its own, meaning its customers don't have costless substitutes. Market power comes from brand (Adobe has no close substitute for a serious graphic designer), network effects (Microsoft Office's format dominance), switching costs (your photo library is in iCloud), physical location (the airport coffee stand), or patents / copyrights.


**Condition 2: The firm can sort customers by their willingness to pay.** The firm needs some basis on which to treat different customers differently. For first-degree, it needs to learn each person's WTP individually — hard, but increasingly possible with data. For second-degree, it needs a menu of options that induces self-selection in the right direction. For third-degree, it needs observable categories (student ID, zip code, age, frequent-flyer tier) that correlate with WTP.


The sorting step is where price discrimination gets interesting and also where most of the welfare analysis happens. The sorting mechanism isn't free — Adobe has to verify student status, airlines have to design and maintain fare fences, cereal companies have to manufacture and stock the 10-ounce boxes. These costs are part of the economic analysis of price discrimination: a sorting scheme that generates X USD of extra profit but costs Y USD to maintain is only worth doing if X > Y.


**Condition 3: Arbitrage is blocked.** If price-sensitive customers can buy at the low price and resell to high-WTP customers at the high price, the scheme collapses. Adobe requires student-subscription users to agree to terms that prohibit re-selling their subscription. Airlines tie tickets to specific passengers (with ID check at boarding) to prevent Business Tom from buying four tickets on a discount weekend fare and reselling them to other business travelers. Pharmaceuticals use regional licensing and import restrictions to prevent cheaper overseas drugs from flowing into high-price markets.


When arbitrage can't be blocked, the price discrimination falls apart. That's why price discrimination is generally stronger in services (hard to resell a haircut) than in physical goods, and stronger in digital goods with DRM than in physical goods with no tracking. It's also why you see different levels of price discrimination in different eras — Amazon's experiments with personalized pricing in 2000 were dialed back after customer backlash, partly because people *could* compare prices in chat rooms, breaking the arbitrage barrier informally.


## 2.3 Welfare: Who Gains, Who Loses?


The welfare analysis of price discrimination is more interesting than most people expect. In your introductory course you probably saw a diagram where a monopolist setting a single price creates deadweight loss — the triangle of trades that would have happened at a lower price but didn't. Price discrimination, done well, can *eliminate* that triangle by letting the monopolist serve both high-WTP and low-WTP customers at different prices.


Here is a concrete numerical example to make the logic bite.


Suppose Adobe produces Creative Cloud at a marginal cost of approximately 0 USD (it's a digital download, so serving one more user costs Adobe essentially nothing). Suppose the market has two types of customer:


- 10 million working professionals, willing to pay up to 60 USD per month
- 10 million students, willing to pay up to 20 USD per month


**Scenario A: Single price.** Adobe can charge 60 USD or 20 USD.


At 60 USD, Adobe sells to 10 million professionals. Revenue = 600 USD million per month. Students buy nothing.


At 20 USD, Adobe sells to all 20 million users (both types value the software at at least 20 USD). Revenue = 400 USD million per month.


Profit-maximizing single price is 60 USD. Adobe earns 600 USD million. Students — who would happily pay 20 USD for software that costs Adobe nothing to deliver — are excluded. From a social welfare standpoint, that exclusion is deadweight loss: a trade worth making (student gains 20+ USD in value, Adobe loses nothing) just doesn't happen.


**Scenario B: Third-degree price discrimination.** Adobe charges 60 USD to professionals, 20 USD to students, and prevents arbitrage (no selling your student subscription).


Revenue = 10M × 60 USD + 10M × 20 USD = 800 USD million. Adobe is better off by 200 USD million.


Students are better off by 20 USD each × 10M = 200 USD million in consumer surplus they didn't have before. They now get the software they value.


Professionals are no worse off than in Scenario A.


Total welfare has risen by the 200 USD million students now capture. The previously-excluded low-WTP customers are now served. This is a classic welfare result: **third-degree price discrimination often *improves* welfare when the alternative is monopoly pricing that excludes low-WTP customers.**


Hold on to that result. It cuts against most people's intuition that discriminatory pricing is exploitative.


**But the result depends on the specifics.** If you change the numbers so that students would have been served even at the single price, then adding discrimination just transfers surplus from students to Adobe without creating any new trades. In that case, discrimination moves welfare around (students worse off, Adobe better off) without expanding total welfare.


More generally: whether price discrimination raises or lowers total surplus depends on whether it *expands the market* (serving customers who would otherwise be excluded) or merely *redistributes surplus* (extracting more from customers who would have been served anyway). Both happen in practice, which is one reason price discrimination is politically controversial.


**A caveat on the worked example.** The two-type, perfectly separable setup above — 10 million professionals at WTP 60 USD, 10 million students at WTP 20 USD, with no heterogeneity within each group — is a pedagogical simplification designed to make the welfare logic transparent. Real markets have continuous distributions of willingness-to-pay rather than two sharply separated types, and firms typically consider second-degree discrimination (different tiers with different quality levels, letting customers self-select) before resorting to uniform pricing. A more realistic model would show that the welfare comparison between "single price" and "two-price discrimination" is rarely the actual choice firms face — the actual choice is typically among different versioning, bundling, and tier structures. The directional conclusion (that discrimination can expand the market) survives in the richer models, but the clean numerical predictions here should not be extrapolated without care.


### Common Misconception


A natural reading is: "Third-degree price discrimination is good because it lets more people buy things." But this is not quite right.


The accurate statement is: *price discrimination is good from a total-surplus standpoint when it expands the market enough that the surplus gain to newly served customers exceeds any surplus transfer from previously served customers to the firm.* In the Adobe example above, the expansion effect dominated because students were completely excluded in the single-price regime. In a market where low-WTP customers are already served, adding discrimination mostly just transfers surplus to the firm.


The deeper point: total welfare can rise *while distribution shifts* in ways people dislike. Adobe earns more; professionals pay the same; students gain. Total welfare rises. But if Adobe used its extra profit to lobby for policies that hurt consumers generally, we might reasonably consider the distributional shift problematic even while the efficiency effect is positive.


This tension — efficiency improves, distribution shifts, and we disagree about whether the combined effect is good — is not unique to price discrimination. It runs through most of this book. Chapter 1's separation between fairness and efficiency gave us the conceptual frame; this chapter gives us the first concrete case where the frame really bites.


## 2.4 Some Cases Worth Working Through


The abstraction is more useful after we walk through a few cases in detail.


**Why does Adobe charge students 60% less?** Students have lower willingness to pay than working professionals. They are also, from Adobe's perspective, *strategically valuable*: someone who learns Photoshop at 19 is likely to demand Photoshop at 29 when they're employed, and to influence employer purchase decisions. The student discount is a combination of immediate price discrimination (serve the low-WTP segment) and lifetime-value investment (build habits for future high-WTP revenue). The verification of student status is simple (email with .edu domain, or valid ID through a verification service), arbitrage is blocked by account-tied licensing, and Adobe's market position is strong enough that there's no close competitor offering professionals a better deal. All three conditions hold clearly.


**Why do airlines use "fare fences" like the Saturday-night stay?** Business travelers and leisure travelers have very different willingness to pay — a business trip that absolutely must happen Tuesday is worth thousands of dollars to the traveler, and the company pays anyway. A leisure trip that's flexible in date is worth much less. The airline wants to charge the business traveler 800 USD and the leisure traveler 200 USD, but it can't ask passengers "are you a business traveler?" at the booking screen. Instead, it *engineers* a fare fence: cheap tickets require a Saturday-night stay or a 14-day advance purchase. Business travelers can't accept the Saturday stay (they'd miss Saturday-night dinner with family), so they pay the full fare. Leisure travelers cheerfully take the Saturday night. The fence does the sorting without any direct question.


Notice something subtle: the fare fence is costly to both sides. The airline has to maintain a complicated fare structure. The leisure traveler has to structure their trip around an arbitrary constraint. In economics language, there's *deadweight loss from sorting* — trips that would have happened absent the fence don't happen with it. The fence is profitable only because enough business travelers end up paying the full fare; the leisure traveler's inconvenience is a cost the airline imposes in order to sort.


With the rise of corporate credit card data and booking-class detection, airlines have gotten better at sorting without requiring Saturday-night stays. That's part of why modern ticket pricing looks less structured than 1990s pricing — the sorting has moved from explicit fences to algorithmic pricing based on revealed behavior.


**Why does Amazon charge different prices to different customers?** Amazon has experimented with personalized pricing since at least 2000 (it was caught showing different DVD prices to different customers, a small scandal at the time). Modern Amazon uses dynamic pricing that changes by the minute, and tested personalized pricing at the individual level in various categories. The limit has not been technological — Amazon clearly can sort customers by WTP using browsing history, device, zip code, and purchase history — but *reputational and regulatory*. Customers don't like learning that they paid more than the person next to them for the same product, and political pressure has constrained the most aggressive forms of personalized pricing.


This case is worth flagging because it points toward where price discrimination is heading. The technology for perfect first-degree price discrimination now exists in many markets. The constraints are social — customer trust, reputational damage, potential regulation — not technical. We'll come back to this with Chapter 20's discussion of algorithmic pricing as a form of choice architecture.


**Why are pharmaceuticals so much cheaper in Canada than in the US?** Most brand-name drugs sell for a fraction of their US price in Canada. The pharmaceutical firm is engaging in third-degree price discrimination between countries, with Canada classified as lower-WTP (due to single-payer bargaining power, discussed in Chapter 15) and the US as higher-WTP. The firm blocks arbitrage by regulatory mechanism — US drug imports from Canada were effectively illegal for most of the past several decades, a restriction pharmaceutical firms lobbied hard to maintain. When politicians periodically propose to allow Canadian drug imports, they are proposing to *break the arbitrage barrier* and thus collapse the price discrimination. Whether that's a good idea is contested: it would lower US prices, but might also cause pharmaceutical firms to raise Canadian prices or restrict supply to Canada, making Canadians worse off.


## 2.5 Thread C Opens: When Is Sorting Acceptable?


You may have noticed that we've been treating price discrimination as a morally neutral sorting technology. It isn't, in practice. Let's take that on directly.


Consider these cases:


- Adobe charges students less for Creative Cloud. Most people think this is fine or even generous.
- A movie theater charges seniors less for a matinee ticket. Most people think this is fine.
- A car dealer charges a woman 10% more than a man for the same car, as some audit studies have documented. Most people think this is not fine.
- A used-car dealer offers a higher price to a buyer who seems financially desperate. Most people think this is not fine.
- A for-profit hospital charges an uninsured patient 50,000 USD for a procedure that the hospital bills an insurance company 15,000 USD for. Most people find this uncomfortable.
- An online retailer quietly shows higher prices to customers browsing from zip codes with higher income. Most people find this uncomfortable.
- Amazon's internal data team identifies customers likely to pay more due to browsing behavior and shows them higher prices. Most people find this creepy.


These are all price discrimination. The sorting mechanism differs (observable category vs. self-selection vs. individualized inference), the transparency differs (students know they're getting the discount; Amazon's algorithmic targets often don't), and our moral reactions differ. Why?


One proposal: **we're comfortable with price discrimination when the sorting criterion is something we'd endorse on redistributive grounds.** Students have less money; seniors have less money; charging them less aligns with how we'd want surplus distributed anyway. We're uncomfortable when the sorting targets people in ways we wouldn't endorse — charging women more because women are socialized to negotiate less aggressively is exploiting a feature of society we'd rather fix than monetize.


Another proposal: **we're comfortable with transparent sorting and uncomfortable with hidden sorting.** A student knows she's getting a discount and can compare to the full price. An Amazon customer shown a personalized higher price may never know. When sorting is invisible, it feels like manipulation in a way that visible sorting doesn't.


A third proposal: **we're comfortable with sorting on stated attributes and uncomfortable with sorting on inferred attributes.** The airline fence is (roughly) transparent — you can see that the cheap fare requires a Saturday night. The algorithmic personalized price is inferred from your browsing behavior without telling you what's been inferred.


Notice that all three of these proposals are normative, not positive. Economics alone doesn't tell us which sorts of discrimination are acceptable. Economics tells us the welfare and distributional consequences; which of those consequences we *want* depends on values beyond economics. We will revisit this with many variants — organ markets (Chapter 16), nudges (Chapter 20), rent regulation (Chapter 21) — and the underlying tension will keep recurring.


Thread C's running question for the rest of the book: *what are the legitimate criteria by which a market may sort people, and what are the illegitimate ones, and who decides?* For now, note that even the simplest case of student discounts has a normative component we don't usually notice.


## 2.6 Exercises


### Concept Check


**Q1.** Explain, in your own words, why perfect competition rules out price discrimination. What feature of competitive markets breaks as soon as a firm gains enough market power to discriminate?


Hint
Think about what a high-WTP customer does when Firm A charges them 60 USD but Firm B in the same market charges 40 USD. Then think about what changes if Firm A is the only viable seller.


*Solution.* In perfect competition, all firms face the same competitive price, and any firm charging above that price loses all its customers to a competitor. A firm cannot sustain a 60 USD price to one customer and a 40 USD price to another because the 60 USD customer will walk to a competitor selling at 40 USD (or at the competitive price, whichever is lower). Price discrimination requires that the firm's customers *can't* easily walk away, and that requires the firm to offer something — through brand, network effects, switching costs, patents, location, or other differentiation — that customers can't get from a competitor at the competitive price.


The feature that breaks is the assumption that the firm faces a *horizontal* demand curve (any customer available to any firm at the market price). In monopoly or monopolistic competition, each firm faces a *downward-sloping* demand curve, meaning there are customers on the demand curve with higher WTP than the single price the firm is considering, and customers with lower WTP who are excluded. A downward-sloping demand curve is essentially a menu of different-WTP customers, and whenever that menu exists, the firm has the potential to discriminate.


This is why we expect to see price discrimination in concentrated markets (pharmaceuticals, airlines, software) and not in commodified ones (wheat, gasoline, generic electronics). The degree of market power sets the ceiling on how much discrimination is possible.


**Q2.** The chapter distinguishes first-, second-, and third-degree price discrimination. For each one, give a fresh example (not one used in the chapter) and explain how the sorting works — specifically, who the firm is trying to charge more to, and how it figures out which customer is which.


*Solution.* Fresh examples:


- *First-degree.* A used car salesperson negotiating with a customer on the lot, extracting information about the customer's alternatives, budget, and urgency and adjusting the final price accordingly. The salesperson is trying to charge each customer something close to their maximum WTP; the sorting happens through the negotiation itself (what offers the customer rejects, how long they stay, whether they test-drive the more expensive model). This is first-degree because the firm is (attempting to) charge each individual their personal WTP, not a group-average price.
- *Second-degree.* A movie streaming service offers a 9.99 USD plan with ads and a 15.99 USD plan without ads. Ad-tolerant customers (often price-sensitive) pick the lower tier; ad-intolerant customers (often less price-sensitive) pick the higher. The firm doesn't need to know which customer is which — customers sort themselves through the menu. Netflix's "basic / standard / premium" tiers work similarly, using both ad presence and video quality as sorting dimensions.
- *Third-degree.* A museum charges 20 USD for adults and 10 USD for children. The sorting is on observable category (age) that the museum can verify trivially at the door. Children are the price-sensitive group (their parents have a budget, and parents are the actual decision-makers); the lower price expands the market to include families who wouldn't have visited at 20 USD per person.


Notice that the same firm can use all three. A car dealership uses third-degree pricing implicitly (showing different offers to buyers in different zip codes), second-degree through trim packages (base / mid / top), and first-degree through final-price negotiation.


**Q3.** The chapter argues that price discrimination can *raise* total welfare in some cases. Walk step by step through the Adobe example to explain why that happens. Then identify what assumption in the example, if changed, would make the welfare conclusion different.


*Solution.* Walking through the Adobe example:


- Under single-price monopoly pricing, Adobe sets 60 USD and serves only the 10 million professionals willing to pay that much. Adobe profit: 600M USD. Professional consumer surplus: 0 USD (everyone is exactly at WTP). Student consumer surplus: 0 USD (not served). Total welfare: 600M USD.
- Under third-degree price discrimination, Adobe sets 60 USD for professionals and 20 USD for students. Adobe profit: 800M USD. Professional consumer surplus: still 0 USD. Student consumer surplus: 0 USD (price set at their WTP). Total welfare: 800M USD.
- Welfare rose by 200M USD. The source of the gain is that 10 million students who were previously excluded are now served. Serving them costs Adobe essentially nothing (marginal cost of digital download is near zero), so every new sale is pure welfare gain.


What assumption would change the conclusion?


*Assumption that matters*: that students would *not* have been served at the single-price monopoly outcome. In the example, Adobe's single-price optimum was 60 USD, which excludes students. If we instead assume students were already being served — say Adobe's single-price optimum was 20 USD, serving everyone — then adding discrimination (charging professionals 60 USD while keeping students at 20 USD) just transfers surplus from professionals to Adobe. Total welfare doesn't rise because no new trades are created.


This is a general lesson: discrimination's welfare effect is positive when it expands the market and ambiguous or zero when it merely redistributes surplus among already-served customers. Real markets are usually a mix. Airline fare discrimination expands the market (some leisure travelers fly who wouldn't at a single high price) and redistributes surplus (business travelers pay more than they would in a single-price world). The net welfare effect depends on which dominates, which depends on the demand-curve shape.


**Q4.** Three conditions must all hold for price discrimination to be profitable: market power, sortability, and arbitrage prevention. Pick one of the chapter's examples — Adobe student pricing, airline Saturday-stay fares, or pharmaceutical regional pricing — and explain what would happen to the scheme if each of the three conditions failed in turn.


*Solution.* Take pharmaceutical regional pricing (same drug, much cheaper in Canada than in the US).


*Market power fails.* If many pharmaceutical firms produced identical versions of the same drug (as happens with generics after patent expiry), no firm could sustain a big price difference across regions. A cheaper Canadian source would pull US prices toward it, and the price gap would collapse. This is why generic drugs don't show the same cross-border gap as patented brand-name drugs — generics face competition, so no single manufacturer has the pricing power to sustain discrimination.


*Sortability fails.* The sort is by country of purchase, using legal and logistical infrastructure (Canadian pharmacies, Canadian health system pricing, different regulatory frameworks). If the firm could no longer tell which country a buyer was purchasing in — for instance, because of a unified North American drug-purchasing platform — it couldn't charge different prices to different buyers. In practice, the sorting is pretty robust because of the underlying legal infrastructure, so this isn't the first failure mode we'd expect.


*Arbitrage fails.* This is the live failure mode. If US consumers could freely import the same drug from Canada — buying at the Canadian price and consuming in the US — then the Canadian price would set the effective US price. The US-Canadian gap would collapse, or the firm would have to raise the Canadian price to protect US revenue. When US politicians propose to allow Canadian drug imports (a perennial proposal), they are proposing to break the arbitrage barrier. The pharmaceutical industry lobbies hard against this because they understand the price discrimination is the profit model.


The failure of arbitrage is the most common live threat to price discrimination schemes. It's why you see so much effort by firms to block resale — DRM on digital goods, account-tied subscriptions, regional lockouts on video games, ID checks on discounted tickets. Each of these is arbitrage-prevention infrastructure. When it fails (or when a court rules part of it unenforceable), the price discrimination erodes.


### Application Problems


**Q1.** A new university-aged learner comes to you asking: "I can get the Creative Cloud student plan for 19.99 USD/month, but my older sister — who is a professional designer — has to pay 59.99 USD for the same software. That seems really unfair to her. Why should my discount come out of her pocket?" Using the material from Section 2.3, explain whether the sister's higher price actually is a transfer from her to you, or whether something else is happening. Be precise about the counterfactual.


Hint
What would the price be if Adobe had to charge both of you the same price? Would it be 19.99 USD, 59.99 USD, or something in between? That counterfactual is where the analysis lives.


*Solution.* The student's instinctive framing — "my discount comes out of my sister's pocket" — assumes that Adobe would charge 19.99 USD to everyone if it didn't discriminate. That assumption is almost certainly wrong, and making it explicit shows why.


If Adobe had to charge a single price, it would optimize over the full demand curve. Given that professionals have much higher WTP than students, and are the more lucrative segment, Adobe's single-price optimum would be close to or at the professional price — roughly 59.99 USD, possibly somewhat lower if the student market is large enough to pull the optimum down. It would *not* be 19.99 USD, because at 19.99 USD Adobe would be leaving enormous professional surplus on the table. The sister's price would be about the same whether price discrimination exists or not.


What actually changes with discrimination? The student gets to buy software at 19.99 USD that she otherwise wouldn't have bought at all. Adobe earns an additional 19.99 USD × (student market size) in revenue that it wouldn't have earned otherwise. The sister is unaffected — she was going to pay close to 59.99 USD either way.


So the correct answer to the sister is: "My discount doesn't come out of your pocket. Without discrimination, Adobe would charge you roughly what it charges you now, and students like me would simply be priced out of the market. With discrimination, students get access, Adobe earns extra revenue, and your price is essentially unchanged."


This is a textbook case where third-degree price discrimination is Pareto-improving — nobody is worse off, some people are better off. The discrimination expands the market rather than redistributing surplus among the already-served. Note that this conclusion depends on the demand-curve structure we assumed; in other examples, discrimination genuinely does transfer surplus from one group to another. The empirical question for any real market is which pattern dominates.


A tangential observation: the sister's intuitive framing of unfairness reflects something real about our social psychology — we tend to read pricing differences as distributional transfers even when they aren't. This is one reason price discrimination remains controversial even when it's welfare-improving, and why firms like Amazon are cautious about personalized pricing despite its potential profitability.


**Q2.** Uber's surge pricing multiplies the base fare by a surge factor (often 1.3x to 3x or more) when demand is high relative to available drivers. Many people find surge pricing objectionable; some cities have capped or regulated it. Using the framework of Chapter 1 (price as coordination mechanism) and Chapter 2 (price as sorting mechanism), analyze surge pricing as (a) a rationing device, (b) a driver-supply incentive, and (c) a form of price discrimination. Is surge pricing more or less defensible than the airline Saturday-stay fence? Be specific.


Hint
Remember that price discrimination is one *kind* of differential pricing. Surge pricing may or may not fit — check the three conditions for discrimination carefully. What is Uber sorting on? Is the sorting by buyer type, or by buyer circumstance?


*Solution.* Surge pricing does three things simultaneously, which is why analyzing it requires more than one framework.


*(a) As a rationing device (Chapter 1).* When demand exceeds supply at the base fare, something has to ration. Without surge pricing, the rationing happens through wait times — riders wait 30 minutes for a car instead of 5 — or through availability failure ("no drivers available"). Surge pricing substitutes price-based rationing for queue-based rationing. As with the gasoline example from Chapter 1, this sorts riders by willingness to pay rather than by patience. The person with the highest-value trip (medical urgency, a flight they can't miss) gets the car; the person with a lower-value trip (getting home from a bar) delays or walks. This is efficient in the Chapter 1 sense: high-value uses get the scarce resource.


*(b) As a driver-supply incentive.* Surge pricing is visible to drivers as well as riders. A driver in a low-surge area at 11 PM sees a 2.5x surge three miles away and moves toward it. Over 30 minutes, drivers flow to the surging area, supply increases, and the surge declines. This is Hayekian signaling in action — the price communicates "supply is needed here" without anyone explicitly telling drivers where to go. Empirical studies of Uber (including some internal ones that the company has published) find that supply responds fairly strongly to surge within 30-60 minutes, so this mechanism works in practice, not just in theory.


*(c) As price discrimination.* Here it gets interesting. At first glance, surge looks like price discrimination because different riders face different prices at the same moment. But check the three conditions. Uber has market power (weakly — Lyft competes, but they tend to surge similarly because they face the same supply-demand imbalance). Sorting is by *circumstance, not by buyer type* — the person who pays a 3x surge on Friday night might be the same person who gets a 1x fare on Tuesday morning. This isn't really third-degree discrimination (different prices to different types of customer) — it's closer to peak-load pricing, which is a mix of cost-based pricing and demand-based pricing. It does extract surplus from riders with urgent trips, so it has a discriminatory flavor, but it's more accurately understood as time-varying pricing driven by genuine supply-demand dynamics.


*Is surge pricing more or less defensible than the Saturday-stay fence?* The airline fence is pure price discrimination — it engineers an inconvenience (Saturday stay) whose sole function is to sort customers. No physical scarcity is involved; the plane seats exist whether you stay Saturday or not. Surge pricing responds to genuine physical scarcity (limited drivers in the area) and also increases supply (more drivers come). I think surge pricing is substantially more defensible on efficiency grounds — it rations a genuinely scarce resource and calls forth more supply — even though it is more visibly painful to riders.


On equity grounds, surge pricing is more problematic: the Saturday stay inconveniences leisure travelers mildly, while surge pricing can be unaffordable for low-income riders in exactly the moments they need transport most (emergency, late at night, bad weather). A common regulatory response is to cap surge *during declared emergencies* (hurricanes, blizzards) when the distributional stakes are highest, while leaving ordinary demand-based surge alone. That hybrid recognizes both the efficiency argument for surge and the equity concern with its worst cases. We'll see this logic again in Chapter 20 on behavioral economics and in Chapter 22 on public goods.


**Q3.** An online retailer begins using a machine-learning pricing algorithm that shows different prices to different visitors based on their browsing history, device, time of day, and zip code. In early trials, the retailer finds that it makes 8% more revenue compared to uniform pricing. Using the material from Sections 2.3 and 2.5, analyze (a) the welfare effect (is this improving or just redistributing?), (b) the political sustainability (will customers and regulators tolerate this?), and (c) what institutional designs might preserve the efficiency gains while addressing the political concerns.


*Solution.*


*(a) Welfare effect.* The analysis depends on whether personalized pricing is expanding the market or just extracting more from existing customers. In the Adobe-style case where students were excluded at uniform pricing, personalized pricing would expand the market and raise total surplus. In most online retail cases, the items are being sold at uniform price already — the personalized pricing raises prices for some customers and possibly lowers them for others, which is mostly a redistribution from customer surplus to firm profit. The 8% revenue increase is evidence of extraction, not expansion (if the firm were expanding the market significantly, we'd expect quantity changes as well, not just revenue).


So the efficiency case for personalized pricing is weak in a mature retail setting. The firm gains, consumers on average lose, and total surplus is roughly unchanged. This is closer to the "discrimination as redistribution" pattern than the "discrimination as market expansion" pattern.


*(b) Political sustainability.* Personalized pricing is politically fragile for several reasons traced in Section 2.5. The sorting is hidden (customers don't know what price others see). The sorting is based on inferred attributes (browsing history, zip code proxies for income) rather than stated categories. Discovery of personalized pricing reliably produces backlash — see Amazon's 2000 DVD pricing incident, Princeton Review's SAT tutoring price variation (flagged in 2015 for correlating with Asian-American zip codes), and Staples' similar ZIP-code pricing. Regulators in the EU and some US states have begun to consider requirements for pricing transparency that would directly constrain personalized pricing.


*(c) Institutional designs.* A few options:


First, *require transparency.* Mandate that customers be shown both their price and a reference price (e.g., the median price that similar customers pay). This preserves the firm's ability to personalize while letting customers understand what's happening. Loses some of the firm's extractive power because customers who learn they're being charged more will shop elsewhere; but preserves the efficiency gains when personalization genuinely expands access.


Second, *restrict sorting variables.* Forbid personalization based on protected attributes (race, gender, disability) and their proxies (zip code, device type that correlates with income, browsing patterns that proxy demographics). This is consistent with existing US anti-discrimination law; applying it to pricing algorithms is an active regulatory frontier.


Third, *mandate price-matching.* Require firms to honor the lowest price they've shown to any customer in a recent period. This largely kills personalized pricing, but preserves surge-like dynamic pricing (which responds to supply-demand conditions rather than customer type). It's a blunt tool.


Fourth, *industry self-regulation.* Firms commit publicly not to use certain variables. This is the current status for most large retailers — personalization is done through targeted promotions rather than directly differentiated prices, partly because firms fear backlash more than they fear regulation.


My reading is that some combination of transparency requirements and restrictions on protected-attribute proxies will emerge as the regulatory equilibrium in most jurisdictions over the next decade. The efficiency case for personalized pricing in mature retail is too weak, and the reputational and equity concerns too strong, to sustain the most aggressive forms long-term.


### Think Deeper


**Q1.** Section 2.5 suggested three proposals for why we find some price discrimination acceptable and other forms objectionable: (i) sorting aligned with redistributive goals feels acceptable, (ii) transparent sorting feels acceptable, (iii) sorting on stated attributes feels acceptable. Pick the case of a hospital's sliding-scale billing for uninsured patients — charging more to higher-income uninsured patients and less to lower-income ones. Which of the three proposals best explains our intuitive reaction to this case? Or does the case reveal something the three proposals miss?


**Discussion:** Hospital sliding-scale pricing is a fascinating test case because it hits all three proposals in partially contradictory ways.


Proposal (i) — sorting aligned with redistributive goals — fits cleanly. Charging less to low-income patients is consistent with how we'd want healthcare surplus distributed, and it echoes the tax-like logic of progressive pricing. Most people react positively to this framing.


Proposal (ii) — transparency — cuts the other way. Hospital pricing is notoriously opaque. The price the uninsured patient is billed is often ten times what the insurer pays for the same procedure, and the negotiating process to get the bill reduced is hidden from view. The sliding scale, when it exists, is often not advertised clearly, and patients who don't know to ask pay the sticker price. If transparency is our criterion, hospital billing fails badly.


Proposal (iii) — stated attributes — sits in the middle. Income is stated (via documentation), and sliding scales can be reasonably formal. But in practice, the assessment is often informal, with substantial case-by-case discretion and patient advocacy determining who gets how much reduction.


What the case reveals that the three proposals may miss is a fourth concern: *procedural justice.* Hospital billing's objectionable character isn't just about sorting — it's about whether the process feels respectful, legitimate, and trustworthy. A patient who negotiates from a position of illness and financial fear experiences the pricing as coercive even if the eventual sticker price ends up being lower than the insurer's rate. A patient who's given a clear up-front price, possibly with financial assistance, experiences the same eventual outcome as legitimate.


A fuller normative theory of price discrimination might need to include procedural criteria alongside the substantive ones. When is the sorting happening? Is the customer informed before the transaction or billed after the fact? Can they exit the transaction if they don't like the terms? For hospitals in emergency situations, the answer to the last question is often no, which makes any pricing scheme coercive in ways that ordinary consumer transactions aren't. This points toward Chapter 14 on information asymmetry in healthcare, where we'll see that the pricing problem is tangled with the information problem and can't really be addressed separately.


**Q2.** Price discrimination becomes much more powerful when firms can collect and use individual-level data. Some economists have argued this is a welfare gain — more sorting means more market expansion, more trades happening, more value realized. Others argue it's a welfare loss — all the gains go to the firms, consumers lose surplus they used to retain, and the distributional shift dwarfs any efficiency improvement. Who's right? Does it depend, and on what? What evidence from real markets should move us one way or the other?


**Discussion:** Both sides are capturing real effects, and the net direction genuinely depends on the market. Let me disentangle.


The argument for welfare gain runs: in markets where single-price monopolies exclude many potential customers, richer data allows firms to price-discriminate in ways that serve those previously-excluded customers. This is the Adobe-student dynamic scaled up. If I could actually measure each customer's WTP, I could in principle sell to every customer for whom WTP > marginal cost, which is the first-best outcome. The welfare gain shows up in new trades that didn't happen before.


The argument for welfare loss runs: in markets that were already serving most customers at roughly a single price, richer data just lets firms extract more of the surplus that was previously going to consumers. No new trades happen; money shifts from consumers' pockets to firms' pockets. Since consumer surplus and firm profit are both components of total welfare, the *total* doesn't fall, but the distribution shifts substantially toward firms.


Which story dominates empirically is the question. A few pieces of evidence:


- *In airline markets*, careful studies (e.g., Puller and Taylor, Dana, and others) have found that dynamic pricing and fare segmentation have expanded market coverage — more passengers fly, prices have fallen on average even as they've become more variable — suggesting the market-expansion dynamic is real in that industry.
- *In pharmaceutical markets*, regional price discrimination (branded drug pricing by country) has almost certainly expanded global access to medicines, with the counterfactual of uniform global pricing likely producing much higher prices in low-income countries. This is close to the student-pricing case scaled up.
- *In online retail*, the evidence is murkier. Early experiments suggested potential 5-10% revenue gains from personalized pricing without major quantity changes, implying mostly extraction. But retailers that have tried it publicly have mostly retreated under reputational pressure, so we don't have clean large-scale data.
- *In algorithmic housing rentals and insurance pricing*, there's emerging evidence that richer data allows pricing that effectively excludes historically-marginalized groups — a specific efficiency loss layered on top of distributional concerns.


My reading is that richer data enables both patterns simultaneously, and the regulatory task is to encourage the market-expansion applications (pharmaceutical patient-assistance programs, student discounts, income-based pricing) while constraining the extraction applications (personalized retail pricing based on inferred price-sensitivity). That requires distinguishing the two, which is hard but not impossible. Pure theoretical welfare analysis can't distinguish them — the diagrams look the same. Only market-by-market empirical work can, and that's a large part of modern industrial organization research.


A deeper challenge: even "market-expansion" applications have a surveillance cost that doesn't show up in the surplus calculation. Adobe knows you're a student. The pharmaceutical firm knows your zip code and household income. The patterns that emerge from these data can be used for price discrimination today and for other things tomorrow. We will come back to this with choice architecture and defaults in Chapter 20. For now: the question "is richer-data price discrimination a welfare gain?" depends not just on the static surplus math but on what the data enables beyond the immediate pricing decision. That's a harder question, and it's one economics alone can't answer.


**Q3.** Thread C's running question is: what are the legitimate criteria by which a market may sort people, and who decides? This chapter surfaced the question implicitly. Looking ahead to Chapter 16 (where we'll ask whether kidneys should be sellable) and Chapter 20 (where we'll ask about the ethics of nudges), what do you think is the right procedural question to ask about any proposed sorting? Propose a criterion and defend it.


**Discussion:** This is genuinely open, and I want to offer a criterion I find defensible rather than a consensus answer — other views are reasonable.


My candidate criterion: *a sorting mechanism is legitimate to the extent that (i) the sorted-into parties understand the sort before they're bound by it, (ii) the sort is based on attributes or behaviors the sorted parties can meaningfully change or avoid, and (iii) the sort doesn't weaponize features of the social system we'd like to reform.*


Criterion (i) handles the transparency concern. Personalized pricing where the customer doesn't know what they're being sorted on fails this test; student discounts pass.


Criterion (ii) handles the agency concern. Sorting by zip code raises concerns because zip code is hard to change (especially for poor people). Sorting by browsing behavior is more ambiguous — you can change your behavior, but you often don't know that the behavior is being watched.


Criterion (iii) is the hardest one to apply. If the gender wage gap is partly caused by societal pressures on women to negotiate less aggressively, then a car dealer using negotiation skill as the sorting criterion is exploiting a feature of society we'd rather reform. The criterion says: don't use sorting to lock in features of the social system we're trying to change.


This is an imperfect criterion, and it's not the only plausible one. Other candidates include: *anti-commodification* (some goods, like votes or kidneys, shouldn't be sold regardless of how efficient the market would be) and *consequentialist* (whatever produces the best outcomes, accounting for all values, is legitimate). I lean toward the procedural criterion above because it's implementable — you can check whether a given sort satisfies it — in ways that anti-commodification and consequentialist criteria often aren't.


The "who decides" question is even harder. In a democracy, the answer is nominally "voters, through elected representatives." In practice, much regulation of sorting happens through administrative agencies, professional self-regulation, and firm-level choices shaped by reputational risk. I don't think there's a clean answer; different societies will answer it differently, and what matters most is that the question gets asked explicitly rather than hidden behind "let the market decide."


You'll have your own view on this. The main skill this thread is asking you to develop is: when you see a sorting mechanism in the wild (Chapter 16's kidney markets, Chapter 20's defaults, Chapter 21's rent policies), you ask the question instead of accepting the sort as natural.


## Chapter Summary


Price discrimination — charging different prices to different buyers or to the same buyer under different circumstances for what is fundamentally the same product — is one of the most common practices in real markets and one of the most revealing. The three degrees (first, second, third) differ in the sorting technology they use, but all require the same three conditions to sustain: market power, sortability, and arbitrage prevention.


The welfare analysis is subtler than a first look suggests. When price discrimination *expands* the market by serving previously excluded customers, it can raise total welfare (as in the Adobe student example). When it mainly *redistributes* surplus from customers to firms, it may leave total welfare roughly unchanged while shifting who gains. Real markets mix these two effects.


This chapter deepened the Hayekian coordination story from Chapter 1 by showing what prices look like when the "one price clears the market" simplification breaks. It also opened Thread C by asking which kinds of sorting are legitimate — a question no amount of welfare math resolves by itself, because it depends on values beyond efficiency.


Looking ahead: Chapter 3 extends this chapter's logic to bundling, versioning, and two-part tariffs — pricing strategies that sort customers without asking who they are. Chapter 4 then asks what antitrust policy does with firms that use market power (and thus price discrimination) in ways we want to constrain, using hospital mergers as a case study that also advances Thread B. Chapter 9 later generalizes the pricing logic to platform markets, where one side's customers are the product being sold to the other side — and where the welfare and distributional stakes scale up dramatically.

© Socratopia — socratopia.app← PreviousHow Markets Coordinate — The Price Mechanism at WorkNext →Market Power in Practice — Bundling, Versioning, and Two-Part Tariffs•*The chapter ends with a genuinely counterintuitive claim: price discrimination can sometimes raise total welfare. Want to work through exactly when that's true and when it isn't?

Download FreeSocratopia · No reading required · No language barrier