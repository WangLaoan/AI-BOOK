# Chapter 5: MVP — Build the Smallest Thing That Tests Your Hypothesis


Alex and Jordan have talked to 30 restaurant owners. They know the problem: unpredictable demand costs independent restaurants 15,000-25,000 USD per year. They know customers would pay for a solution. They're excited. Jordan opens a code editor and starts architecting a machine learning pipeline with real-time weather integration, POS system connections, and a beautiful dashboard.


Stop. Not yet.


The most expensive lesson in entrepreneurship is building a beautiful product that nobody uses. And the most common cause isn't ignorance — it's enthusiasm. You finally understand the problem. You can see the solution. The temptation to build the whole thing is overwhelming.


But here's the question that should haunt every founder: **What if you're still wrong?**


Customer discovery (Chapter 4) reduced your uncertainty, but it didn't eliminate it. Customers told you about their problems. They did NOT confirm that your specific solution is the right answer. The only way to know is to test — and the cheapest, fastest way to test is to build the absolute minimum that generates learning.


That's what an MVP is. Not a crappy product. Not version 0.1. A hypothesis test in product form.


---


## 5.1 What "Minimum" Actually Means


The term "Minimum Viable Product" was popularized by Eric Ries in *The Lean Startup*, but it's widely misunderstood. Let's break down each word.


**Minimum**: The smallest possible scope. Not "everything we'd eventually want." Not "the features we're most excited about." The absolute least you can build and still learn something.


**Viable**: It must actually work for the user. A minimum product that doesn't solve the problem isn't viable — it's just broken. Minimum doesn't mean low quality. It means narrow scope with adequate quality.


**Product**: Something a customer interacts with. Not a pitch deck. Not a business plan. Not a conversation. An actual experience — even if it's manual, scrappy, or ugly.


The confusion comes from interpreting "product" as "software" or "technology." An MVP doesn't have to be software. It doesn't have to be scalable. It doesn't even have to be automated. It has to generate learning about whether your solution works.


### Definition: Minimum Viable Product (MVP)


An MVP is the smallest investment of effort that allows you to test your most critical hypothesis about your product with real customers. It is designed to maximize learning per unit of effort, not to deliver a complete solution.


In plain language, this means: what's the cheapest, fastest thing you can do to find out whether your idea works — with real people, not in theory?


The key phrase is "most critical hypothesis." You have many assumptions about your business. An MVP should test the riskiest one — the assumption that, if wrong, invalidates everything else.


For Alex's demand prediction tool, the riskiest assumption isn't "can we predict demand?" (that's a technical question they'll answer later). It's "will restaurant owners change their ordering behavior based on a prediction?" If the answer is no — if owners look at a prediction and order based on gut instinct anyway — the whole business fails regardless of prediction accuracy.


### Common Misconception


**"Our MVP needs to look professional, or customers won't take us seriously."** This depends entirely on your market. For consumer apps competing with polished competitors, yes, a minimum level of design quality is necessary. But for B2B tools, enterprise software, or niche products, customers care about whether the product solves their problem, not whether the UI is pixel-perfect. Many legendary MVPs were ugly, manual, or barely functional — and customers loved them because they solved a real problem. Don't hide behind polish as a way to avoid launching.


---


## 5.2 Types of MVPs


There's no single MVP template. The right type depends on your hypothesis, your customer, and your resources.


**Concierge MVP**: You deliver the service manually, person by person, without any technology. The customer gets the same outcome they'd get from the finished product, but behind the scenes, you're doing everything by hand.


Example: Food on the Table (now defunct) started by having the founder personally go grocery shopping for one family, building meal plans based on their preferences and local store sales. One customer, fully manual. This tested whether the service was valuable before building any technology.


When to use: When you need to validate the value of the outcome before investing in the delivery mechanism. Best for service-oriented products.


**Wizard of Oz MVP**: The customer interacts with what appears to be a technology product, but behind the scenes, humans are doing the work. The customer doesn't know it's manual.


Example: Zappos founder Nick Swinmurn didn't build an e-commerce platform or buy inventory. He took photos of shoes at local stores, posted them on a simple website, and when someone ordered, he went to the store, bought the shoes at full price, and mailed them. The customer experience was "buy shoes online" — a technology product. The reality was a guy running to shoe stores.


When to use: When you need to test whether customers will use a digital product, but building the technology is expensive. The Wizard of Oz approach lets you validate demand without the technical investment.


**Landing Page MVP**: A single web page that describes your product and invites visitors to sign up, pre-order, or join a waitlist. No product exists — you're testing whether the value proposition resonates enough for people to take action.


Example: Buffer (social media scheduling tool) started as a landing page describing the concept, with a pricing page and a "sign up" button. When people clicked "sign up," they saw a message: "We're not ready yet — enter your email to be notified." The conversion rate told the founders whether demand existed.


When to use: When your primary uncertainty is "does anyone want this?" rather than "can we deliver this?" Quick and cheap — you can test a landing page in a weekend.


**Single-Feature MVP**: You build one feature — the one that matters most — and release it. No settings, no customization, no secondary features. Just the core value proposition, implemented for real.


Example: Early Twitter was just one feature: post 140-character messages. No photos, no retweets, no threads, no DMs. Just short text posts. That single feature was enough to validate the core behavior (people want to broadcast short thoughts publicly).


When to use: When the value of your product is in the core interaction and you need real usage data, not just interest signals.


**Pre-Sale MVP**: You sell the product before building it. Customers pay now, receive the product later. Kickstarter and Indiegogo are platforms built on this model.


When to use: When you need both demand validation and funding. Pre-sales are the strongest demand signal (people pay actual money) and can fund development. Works best for physical products, defined creative projects, or tools with clear deliverables.


---


## 5.3 How to Choose Your MVP Type


The choice depends on what you're testing:


| Primary Uncertainty | Best MVP Type |
|---|---|
| "Will customers actually value this outcome?" | Concierge MVP |
| "Will customers use a digital version of this?" | Wizard of Oz MVP |
| "Does anyone even want this category of product?" | Landing Page MVP |
| "Is the core interaction engaging and useful?" | Single-Feature MVP |
| "Will people pay for this before it exists?" | Pre-Sale MVP |


You can also combine types. Alex could start with a concierge MVP (manually predicting demand for 5 restaurants) and then, once the value is validated, build a Wizard of Oz MVP (a dashboard that looks automated but is actually Alex updating predictions manually each morning).


The cardinal sin of MVP selection is choosing the type that's most fun to build rather than the type that tests the most important hypothesis. Building a beautiful single-feature app is more enjoyable than manually calling restaurant owners every morning. But if your biggest risk is "will owners trust and act on predictions?", the manual approach answers that question faster.


> **Real-World Case Study: Zappos**


> Zappos is the definitive MVP story. Nick Swinmurn had a hypothesis: people would buy shoes online, despite the conventional wisdom that you need to try shoes on before buying.


> The traditional approach would have been: build a website, negotiate with shoe brands, lease warehouse space, buy inventory, set up shipping logistics, and then find out if anyone wants to buy shoes online. Cost: hundreds of thousands of dollars. Time: 6-12 months.


> Swinmurn's approach: take photos of shoes at a local shoe store. Put them on a basic website. When someone orders, buy the shoes at the store and mail them. Cost: a few hundred dollars. Time: a few weeks.


> This was a Wizard of Oz MVP — the customer experience appeared to be a real e-commerce store, but the back end was a guy driving to Foot Locker. And it worked. People ordered shoes. They were happy with the experience (despite slow shipping). Demand was validated. Only then did Swinmurn build the real infrastructure.


> Key insight: Swinmurn didn't test "can we build an e-commerce platform?" (a technical question). He tested "will people buy shoes without trying them on?" (the market risk). By testing the right question, he avoided spending months on the wrong thing.


---


## 5.4 Alex Builds an MVP


> **Alex's Journey**: Alex and Jordan debate the MVP approach for a full day.


> Jordan's instinct: build a prediction model using weather data, local event calendars, and historical POS data. "Give me six weeks and I can build something that predicts demand with 80% accuracy."


> Alex's counter: "We don't even know if restaurant owners will USE a prediction. What if they get a prediction and ignore it because they trust their gut more? Let's test that first."


> They decide on a concierge MVP. Here's the plan:


> - Alex will call five restaurant owners every morning at 7 AM
- Using a simple spreadsheet model (no machine learning — just historical averages adjusted for day of week, weather, and local events), Alex will give each owner a prediction: "You'll probably have 45-55 covers today"
- Alex will then suggest an ordering adjustment: "Based on that, I'd order 10% less chicken than usual"
- At the end of each day, Alex texts the owners to ask: how many covers did you actually have? Did you follow the ordering suggestion?


> Cost: 0 USD (Alex's time). Technology: Google Sheets and a phone. Time to launch: 2 days.


> Week 1 results: predictions are rough (±30% accuracy). Two of five owners followed the ordering suggestions. Three ignored them. The two who followed saved a combined 180 USD in food waste.


> Week 2: Alex adjusts the model. Accuracy improves to ±20%. Three owners now follow suggestions. One owner says: "This is already worth something to me — can you keep doing this?"


> The riskiest hypothesis — "will owners change behavior based on predictions?" — is being validated. Not perfectly, not at scale, but with real evidence.


**What the MVP is NOT doing**: It's not testing scalability, pricing, technology architecture, or market size. It's testing one thing: do restaurant owners find enough value in demand predictions to change their ordering behavior?


**What happens next**: If the MVP validates the behavior-change hypothesis, the next step is a Wizard of Oz MVP — building a simple dashboard that displays predictions (still generated semi-manually by Alex and Jordan), testing whether owners will check a tool daily instead of receiving a phone call.


---


## 5.5 The Most Common MVP Mistake: Building Too Much


In Ries's original formulation, "If you're not embarrassed by your first version, you launched too late." This is often taken as permission to ship garbage. The real insight is subtler: you should launch before you're comfortable, because comfort means you've spent time on features that might not matter.


Why do founders build too much?


**Fear of judgment**: "If it doesn't look good, people won't take us seriously." In most markets, this fear is overblown. Customers who have a real problem are incredibly forgiving of rough edges if the core solution works. It's people without a real problem who judge your UI.


**Technical excitement**: "We could add X, and it would only take two more weeks." Every "two more weeks" feature delays learning by two more weeks. And those two weeks are always four weeks in reality.


**Perfectionism disguised as quality**: "We can't launch until it's right." Right for whom? You don't know what "right" looks like yet — that's the whole point of the MVP. Launching imperfect and learning is faster than polishing in isolation and hoping.


**Scope creep through edge cases**: "What if the user does X?" Most edge cases affect 1% of users. Build for the 99% case. Handle edge cases after you confirm the 99% case works.


The practical test: before adding any feature to your MVP, ask "Will the absence of this feature prevent us from learning whether our core hypothesis is true?" If the answer is no, don't build it. Not "don't build it yet" — don't build it into the MVP. You can build it later, when you know it matters.


---


## 5.6 Measuring What Matters


An MVP is worthless without measurement. You need to know, with specificity, what you're looking for.


Before launching your MVP, define:


**Your hypothesis in falsifiable form**: Not "people will like this" but "At least 3 of 5 restaurant owners will follow ordering suggestions within 2 weeks." If the result is below your threshold, the hypothesis is not validated.


**Your metrics**: What specific numbers will you track? For Alex's MVP:


- Prediction accuracy (predicted vs actual covers)
- Behavior change rate (what % of suggestions were followed)
- Reported savings (dollars saved when suggestions were followed)
- Retention (do owners keep engaging day after day?)


**Your success criteria**: What results would convince you to proceed to the next step? What results would convince you to pivot? Define these BEFORE you see the data — afterward, it's too easy to rationalize any result.


**Your timeline**: How long will you run this experiment? Long enough to get meaningful data, short enough to maintain urgency. For a concierge MVP, 2-4 weeks is usually sufficient.


### Definition: Falsifiable Hypothesis


A falsifiable hypothesis is a specific, measurable prediction that can be proven wrong. In the MVP context, it means defining exactly what result would tell you your idea doesn't work, so that you can't rationalize away negative evidence.


In plain language, this means: before you test, decide what "failure" looks like. If you don't define failure in advance, you'll find a way to interpret any result as success.


> **Decision Journal prompt**: Return to the opportunity you identified in Chapter 1. Design an MVP for it. Which type would you use — Concierge, Wizard of Oz, Landing Page, Single-Feature, or Pre-Sale? What is the riskiest hypothesis you need to test, and what is the smallest thing you could do this week to test it?


---


## 5.7 Exercises


### Concept Check


**Q1.** What does each word in "Minimum Viable Product" mean, and why is each word important?


**Answer:** *Minimum* means the smallest possible scope — only what's necessary to test your most critical hypothesis. Important because building more than necessary wastes time and money on assumptions that might be wrong. *Viable* means it actually works for the user at an adequate quality level — it delivers enough value to be usable. Important because a product that's too broken to use generates no useful learning. *Product* means something a customer interacts with — not a business plan, survey, or conversation, but an actual experience. Important because real interaction with a solution produces insights that hypothetical discussions cannot. The combination means: the narrowest thing that works well enough that real customers use it, generating real data about whether your solution addresses their problem.


**Q2.** Explain the difference between a Concierge MVP and a Wizard of Oz MVP. When would you choose each?


**Answer:** In a *Concierge MVP*, the customer knows the service is being delivered manually — there's no pretense of technology. The founder personally delivers the service to a small number of customers. Use this when testing whether the outcome itself is valuable, regardless of how it's delivered. In a *Wizard of Oz MVP*, the customer believes they're interacting with a technology product, but humans are doing the work behind the scenes. The customer doesn't know it's manual. Use this when testing whether customers will engage with a digital interface, adopt a particular workflow, or use a product in a specific way. The key difference: Concierge tests the VALUE of the outcome. Wizard of Oz tests the EXPERIENCE of the product.


**Q3.** Why does the chapter argue that building too much is the most common MVP mistake? Give two reasons.


Hint
Think about what you lose by building more than necessary, and what psychological forces drive overbuilding.


**Answer:** Two reasons: (1) *Every feature delays learning.* An MVP exists to generate learning about your most critical hypothesis. Features that don't contribute to that learning are pure waste — they consume development time without reducing uncertainty. Two extra weeks of building means two extra weeks before you discover whether your fundamental assumption is correct. If the assumption is wrong, those two weeks of feature work are completely lost. (2) *You don't know which features matter yet.* Before real customer usage, your intuition about what features are important is unreliable. Founders consistently overvalue features they're excited about and undervalue features customers actually need. The only way to learn what matters is to launch with the minimum and observe what customers request, struggle with, or ignore. Building more features before launch means committing resources to guesses when you could be committing resources to evidence.


**Q4.** What is a falsifiable hypothesis and why should you define one before launching an MVP?


**Answer:** A falsifiable hypothesis is a specific, measurable prediction that can be proven wrong — for example, "at least 3 of 5 restaurant owners will follow ordering suggestions within 2 weeks" rather than "restaurant owners will find this useful." You should define it before launching because without pre-defined failure criteria, you'll unconsciously rationalize any result as positive. If 2 of 5 owners follow suggestions, is that success or failure? Without a prior threshold, you'll convince yourself it's "encouraging early traction." With a prior threshold of 3, you'll recognize that the hypothesis was not validated and needs investigation. Defining failure in advance is the discipline that prevents MVPs from becoming self-fulfilling prophecies.


### Application Problems


**Q1.** You want to build a platform that connects dog owners with local dog walkers (like Uber for dog walking). Design an MVP for this concept. Specify: (a) the type of MVP, (b) what hypothesis it tests, (c) what you would build/do, (d) your success criteria, and (e) your timeline.


Hint
Think about what the riskiest assumption is. Is it "will dog owners pay for this?" or "can we find reliable dog walkers?" or "will owners trust a stranger with their dog?" Start with the assumption that, if wrong, kills the business.


**Answer:**
(a) *Type*: Wizard of Oz MVP (combined with elements of Concierge).


(b) *Hypothesis tested*: "Dog owners in [specific neighborhood] will pay 15-20 USD for on-demand dog walking from a vetted stranger, booked through a simple interface." The riskiest assumption is trust — will people hand their house keys and their beloved pet to someone they found online? This is more critical than the technology or the marketplace dynamics.


(c) *What to build/do*: Create a simple landing page with a "Book a Walk" form (date, time, dog's name, address). No matching algorithm — YOU personally vet 3-5 dog walkers (friends, acquaintances, people from local dog walking groups). When a booking comes in, you manually text the most appropriate walker, confirm availability, and reply to the customer with the walker's name and photo. After the walk, you text the customer to ask how it went. Charge via Venmo or simple payment link.


(d) *Success criteria*: Within 4 weeks, at least 10 unique customers complete a paid walk, with a repeat booking rate of 40%+ (meaning 4+ customers book a second walk). Average satisfaction rating of 4.5/5 or higher. At least 8 of 10 customers respond positively when asked "Would you recommend this to a friend?"


(e) *Timeline*: 4 weeks. Week 1: recruit 3 walkers, build landing page, start marketing in local Facebook/Nextdoor groups. Weeks 2-4: fulfill bookings and collect data.


*What this tests and what it doesn't*: This tests whether owners will trust the service, whether walkers will be reliable, and whether the unit economics are viable (15-20 USD per walk, splitting with the walker). It does NOT test scalability, matching algorithm efficiency, or multi-city expansion. Those are later questions that only matter if trust and demand are validated first.


**Q2.** Consider the following MVPs. For each, identify what's wrong with the approach and suggest a better alternative.


(a) A founder building a language learning app creates a fully functional app with 10 languages, speech recognition, gamification, and social features before showing it to anyone. Time to build: 14 months.


(b) A founder wanting to test a meal delivery service creates a beautiful website, sets up payment processing, and runs Facebook ads — but has no kitchen, no delivery capability, and no plan for what happens when someone orders.


(c) A founder building an AI writing assistant creates a landing page that says "Coming Soon — Sign Up for Updates" with no description of what the product does, who it's for, or what problem it solves.


**Answer:**


(a) *Problem*: This isn't an MVP — it's a full product built in isolation for 14 months. The founder has no idea which of the features (10 languages? gamification? social?) actually matters to users. Most features were likely guesses. After 14 months, they might discover that users only want 3 languages, don't care about gamification, and love a feature the founder never considered.
*Better approach*: Single-feature MVP with one language. Core interaction only: a user completes a daily lesson. No gamification, no social features, no speech recognition. Test whether the teaching method is effective and whether users return daily. Total build time: 4-6 weeks. Add features based on user behavior, not guesses.


(b) *Problem*: This creates a customer experience with no back end. When someone orders, they'll have a terrible experience (no food delivered, refund needed), which doesn't generate useful learning — it just creates angry customers. You've tested "will people click a button?" but not "will people value the service?"
*Better approach*: Concierge MVP. Cook meals yourself (or partner with a local restaurant). Deliver to 5-10 customers personally. Test whether the food and delivery experience create satisfaction and repeat orders. The website can be simple — even a Google Form. What matters is the service experience, not the ordering interface.


(c) *Problem*: This is too minimum to be viable. It tests nothing meaningful — people sign up for "coming soon" pages for everything. A sign-up for a vague concept tells you nothing about whether people would actually use or pay for the specific product. There's no hypothesis being tested, no value proposition to evaluate, and no learning to be gained.
*Better approach*: Landing page MVP with specificity. Describe exactly what the product does: "An AI assistant that writes first drafts of blog posts for SaaS marketers. You provide a topic and keywords; we deliver a 1,000-word draft in 10 minutes." Include pricing. Include a "Buy Now" or "Start Free Trial" button. Measure how many visitors click. This tests a specific value proposition with a specific audience, which is useful data.


**Q3.** Return to Alex's concierge MVP (Section 5.4). After four weeks, here are the results: Prediction accuracy: ±15%. Behavior change: 4 of 5 owners follow suggestions regularly. Reported savings: 150-250 USD/week across all 5 restaurants. But one owner says: "I love the predictions, but I'd never pay for a tool I have to check. Can you just text me what to order each morning?" Design the next MVP iteration based on these results.


Hint
The results validate the core hypothesis (owners will change behavior) but reveal a UX insight (they don't want to check a tool). How does this change what you build next?


**Answer:** *Analysis of results*: The core hypothesis is strongly validated — 4/5 owners change behavior, savings are real and significant (150-250 USD/week = 7,800-13,000 USD/year across 5 restaurants). Prediction accuracy is acceptable at ±15%. The critical UX insight from the one owner's comment: restaurant owners don't want to log into a dashboard. They want the answer pushed to them in their existing workflow (phone/text).


*Next MVP iteration*: A Wizard of Oz MVP with automated-looking text delivery.


*What to build*: A system that sends each restaurant owner a daily text at 7 AM with: (1) predicted covers for the day, (2) specific ordering recommendations ("Order 20% less chicken, 10% more fish — we expect a slower Monday"), (3) a simple reply mechanism ("Reply OK to confirm you'll adjust, or SKIP to ignore").


*Behind the scenes*: Alex still generates predictions semi-manually (spreadsheet model enhanced with a few more data inputs), but delivery is automated via a simple SMS service (Twilio, 20 USD/month). This creates the APPEARANCE of an automated product while Alex manually inputs predictions each morning.


*What this tests*: (1) Will owners engage with SMS-based delivery better than phone calls? (2) Does the "reply OK/SKIP" mechanism create a measurable behavior loop? (3) Can Alex maintain prediction quality while scaling from 5 to 15 restaurants?


*Success criteria*: Scale to 15 restaurants within 4 weeks. Achieve 80%+ daily engagement (owners reply to the text). Maintain ±15% prediction accuracy. At least 10/15 owners follow recommendations on 70%+ of days.


*Key decision this enables*: If 15 restaurants engage via SMS, the next step is building actual technology (the ML prediction model Jordan has been wanting to build). The manual approach validates demand and UX; the technology investment becomes justified by proven engagement.


### Think Deeper


**Q1.** The Dropbox video MVP (mentioned in Chapter 1) validated demand without a product. But Drew Houston was a technical co-founder who could credibly promise to build what he showed. What about non-technical founders who can't build the product themselves? Does the MVP framework work differently for them, and if so, how?


**Discussion:** The MVP framework absolutely works for non-technical founders, but the available MVP types shift. A non-technical founder can't build a Single-Feature MVP (no coding ability) but can execute a Concierge MVP (manual service delivery), a Landing Page MVP (using no-code tools like Carrd or Webflow), a Pre-Sale MVP (selling the concept), or a Wizard of Oz MVP (using no-code tools for the front end and manual work for the back end).


The deeper insight is that many of the best MVP types don't require technical skills at all. Zappos's MVP was buying shoes at retail and mailing them — no technology. Food on the Table's MVP was personal grocery shopping — no technology. The Concierge MVP, which tests the most fundamental question ("is the outcome valuable?"), is inherently non-technical.


Non-technical founders actually have a potential advantage in the MVP phase: they're less tempted to over-engineer. A technical founder's instinct is to build; a non-technical founder's instinct is to figure out a scrappy alternative. In the MVP phase, scrappy alternatives are usually the right approach.


That said, if the product's core value IS technical (an AI that does something no human can do efficiently, a platform that requires real-time matching at scale), a non-technical founder will eventually need a technical co-founder or hired team. The MVP phase delays this investment — but doesn't eliminate it.


**Q2.** The chapter presents MVPs as universally applicable. But some products can't be tested incrementally — you need the full system for it to work (a social network needs a critical mass of users; a marketplace needs both buyers and sellers). How do you MVP a product that requires scale to deliver value?


**Discussion:** This is the "chicken-and-egg" or "cold start" problem, and it's one of the hardest challenges in startup building. The MVP approach still applies, but requires creativity:


*Strategy 1: Start with single-player value.* Build something useful even without network effects. Instagram was useful as a photo filter tool even before the social network was large. Yelp was useful for reading reviews even before many people were writing them. Find the value that exists at scale=1.


*Strategy 2: Constrain the market.* Instead of launching a marketplace for "everyone," launch for one neighborhood, one category, or one community. Airbnb started in one city (San Francisco) during events when hotels were sold out. The marketplace was tiny but dense, which made it feel full. Facebook started at one university. Uber started with black car service in one city.


*Strategy 3: Seed one side manually.* If your marketplace needs both supply and demand, provide one side yourself initially. Uber recruited its first drivers personally. DoorDash founders personally delivered food. By being the supply side, you can test whether demand exists.


*Strategy 4: Fake it at small scale.* For a social network, you don't need millions of users to test whether the core interaction is valuable. You need 50-100 active users in a tight community. Recruit them manually, observe their behavior, and see if the interactions you predicted actually happen.


The common thread: you can't MVP at full scale, but you can MVP at small scale within constraints. The learning from small-scale experiments (do people engage? do they return? do they pay?) is predictive of larger-scale behavior — not perfectly, but enough to make informed decisions about whether to invest in scaling.


---


## Chapter Summary


The MVP is your cheapest, fastest path from hypothesis to evidence. It comes in many forms — concierge, Wizard of Oz, landing page, single-feature, pre-sale — each suited to testing different types of uncertainty. The universal principle is to build the minimum that generates maximum learning.


The most common mistake is building too much: adding features that don't test your core hypothesis, polishing beyond what's necessary, or building technology when manual delivery would answer the same questions faster. The discipline of the MVP is asking, before every feature: "Does this help us learn whether our fundamental assumption is correct?"


Alex's concierge MVP — manually texting demand predictions to five restaurant owners — cost nothing, took two days to launch, and validated the most critical hypothesis: that restaurant owners will change ordering behavior based on predictions. This evidence, not a business plan, is what justifies the next investment of time and money.


But the MVP is just the beginning. What happens when the data comes back mixed? When some things work and others don't? When you need to decide between pushing forward and changing direction? Chapter 6 takes on the hardest ongoing decision in a startup: when to persevere and when to pivot. And as we'll see, the Decision Journal from Chapter 1 becomes a crucial tool for making that call.

© Socratopia — socratopia.app← PreviousCustomer Discovery — Get Out of the BuildingNext →Iteration and Pivoting — Your First Idea Is Almost Certainly Wrong•*Write down your single riskiest assumption — the one that, if wrong, kills the business — then the cheapest test that could disprove it. If your current MVP spec doesn't match that test, you're building too much, and the extra scope is simply deferring the truth you most need to hear.

Download FreeSocratopia · No reading required · No language barrier