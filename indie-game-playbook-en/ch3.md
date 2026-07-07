# Chapter 3: Indie vs Side-Project: Two Fundamentally Different Ambitions, Different Rules


A common scene at indie meetups: two developers comparing notes about projects they each call "my indie game." Developer One has been working on theirs for three years. They are trying to ship to Steam, expect commercial revenue, work on the project most nights and weekends, and have begun spending money on assets. They feel guilty about not having a Steam page yet. Developer Two has been working on theirs for three years. They work on it occasionally when the mood strikes, have no intention of ever asking for money for it, will probably itch.io-release it eventually for free, and the satisfaction of building it is the entire point. They feel no guilt about anything in particular.


Both developers are using the phrase "my indie game." Both are using it correctly in the casual sense. But the projects are running on completely different operating systems. The rules that apply to Developer One do not apply to Developer Two, and vice versa. Trying to give the same advice to both is a category error.


My subject here is that category split. The split between *indie project* and *side project* is one of the most important and least often named distinctions in indie game development. Most failures of indie projects (in the commercial sense) come from running the project on side-project rules. Most frustrations of side projects come from running them on indie-project rules. The two are different ambitions, and they have different rules, and the most expensive thing you can do is have an indie project that you are accidentally treating as a side project, or a side project that you are accidentally pressuring as an indie project.


Alex has commitments and a cut list. Alex now needs to declare, explicitly, which kind of project this is — because the answer changes everything downstream.


## 3.1 Two Ambitions


The two ambitions are not "serious" and "casual." Both are serious. The difference is about the *intended outcome* of the project: what success looks like, and what you are willing to do to get there.


### Definition: Indie Project


An *indie project* is a project intended to be shipped commercially to a paying audience, with the developer reasonably expecting (though not necessarily achieving) revenue, distribution, and post-launch engagement. The indie project is a small business; the game is a product; the developer is, at minimum, a sole proprietor and may be operating under a registered entity. Marketing is part of the work, not optional. The launch is a real launch with a date and a press push. Post-launch support is a planned commitment with a finite or open horizon.


### Definition: Side Project


A *side project* is a project pursued for the satisfaction of building it, without commercial intent. The developer may release the project (for free, on itch.io or a personal site, or as open-source code) or may not release it at all. Marketing is optional and usually absent. There is no launch in the indie sense; release is whenever it feels done. Post-launch is also optional; the developer can walk away whenever satisfied. Side projects are sometimes called "passion projects" or "labor of love" projects, though those phrasings can sound dismissive in a way side projects do not deserve.


The two ambitions look identical at the activity level for the first weeks or months — both involve a developer in a room making a game. They diverge sharply as the project ages. The indie project picks up obligations (marketing, page setup, community management, financial tracking). The side project does not pick up those obligations and is correct not to. The indie project develops a launch window with real external dates. The side project has no launch window. The indie project, post-launch, has post-launch support work for at least a few months. The side project has no post-launch.


These differences mean that "the same advice" applied to both produces opposite-direction errors:


- Telling a side-project developer to "set up a Steam page early" is bad advice (they do not need a Steam page; the project will release on itch.io for free).
- Telling an indie-project developer that "marketing can wait until you feel ready" is bad advice (the marketing window has structural deadlines tied to the launch).
- Telling a side-project developer that "you should scope down so you can ship in a year" is bad advice (the side project does not need to ship in any particular window; the satisfaction of building it can sustain a five-year arc).
- Telling an indie-project developer that "the joy of making it is what matters" is bad advice (it is also what matters, but it is not sufficient; the project's commercial intent makes certain practical work mandatory).


The advice is not wrong in general; it is wrong against the *other* kind of project. The category split is what makes the advice apply correctly.


## 3.2 The Confusion Tax


The most common and most expensive failure mode here is *not picking*. The developer does not declare to themselves which kind of project they are doing, and the project drifts. Specifically, a developer almost always drifts in one direction: starting as a side project (low pressure, low obligations) and gradually accumulating indie-project ambitions (it would be nice if people paid for this; maybe a Steam page; maybe a small launch push). The drift is incremental. At no point does the developer explicitly say "I am converting this to an indie project."


The result is the indie-pretending-to-be-side-project, which is the most expensive configuration in the category split. Why? Because the developer has indie-project ambitions but is running on side-project rules. They expect commercial outcomes (revenue, a real player base) but have not done the work that produces commercial outcomes (marketing setup, launch timing, community building). When the project ships and underperforms relative to the developer's quiet hopes, they experience it as failure even though the project did fine for what it was actually set up to be. The disappointment is harsh because the expectation was indie-scale while the execution was side-project-scale, and the gap between the two manifests as a sense of underachievement that has more to do with mis-categorization than with the project itself.


The opposite drift is less common but also expensive: side-project-pretending-to-be-indie. The developer declares an indie project but cannot summon the marketing work, the launch-window discipline, or the post-launch support, because their actual motivation is side-project (satisfaction in the building). They keep telling themselves they should be doing the indie work; they keep not doing it; they feel chronically guilty about not behaving like an indie. The honest move would be to convert it explicitly to a side project, accept that, and free the energy that was being burned on guilt. They usually do not, because admitting "this is a side project" feels like admitting failure even though it isn't.


Both drifts have a single cure: explicit declaration, at the start, of which category the project is in, with the rules that follow.


### Common Misconception


The misconception is that "indie" and "side project" are points on a spectrum, with "more serious" on one end and "more casual" on the other. They are different categories with different success criteria and different obligations, present-or-absent rather than graduated. The spectrum framing lets you tell yourself "I'm being somewhat indie about it" without declaring; the categorical framing forces the declaration. Explicit mid-project conversion (in either direction) is fine and sometimes the honest move; what is harmful is drift without conversion.


## 3.3 The Different Rule Sets


Once the category is declared, the rules follow. They are not subtle; they are structural.


For the **indie project**, the rule set includes:


- **Marketing is not optional.** It is one of the four major work streams (along with design, implementation, and content production). The Steam page goes up early. Marketing time is roughly 10% of dev time once the page is up, scaling to higher in the pre-launch window. (Chapter 16 will return to this in detail.)
- **The launch has a date.** The date is set 30 days in advance and is treated as a real deadline, with launch-week work planned backwards from the date. (Chapter 14 will return to this.)
- **The launch is a process, not an event.** A pre-launch period of 30 days with specific weekly milestones. Wishlist building. Press and creator outreach. Demo timing. Festival circuits if applicable.
- **Post-launch support is planned.** A finite post-launch window (say, three months) with a patch cadence and a community channel, ending in an honest end-of-support announcement when the time comes. (Chapter 19.)
- **Financial framing.** A registered business entity (sole proprietorship is usually enough; an LLC or local equivalent is sometimes appropriate). Bank account and accounting separate from personal finance. Tax planning for revenue. Steam revenue reporting. This is not exciting work; it is part of the indie project's operating system.
- **Realistic expectations.** Most indie games on Steam do not recoup development cost. Lifetime revenue for the median Steam release, per multiple analyst sources, is in the low thousands of USD. This is not a problem with your specific project; it is the structure of the market. Planning for "ship and quit day job" is structurally unrealistic for a first project; planning for "ship, learn, retain day job, decide whether to do a second" is reasonable.


For the **side project**, the rule set includes:


- **There is no obligation to ship.** If the project never finishes, that is fine; the satisfaction was in the building. The project does not owe anyone its existence.
- **Marketing is unnecessary.** The audience is whoever happens to find it on itch.io, or no audience at all. Marketing time is approximately zero.
- **There is no launch.** "Release" is whatever feels appropriate. A quiet itch.io upload. A link shared with friends. A post on a forum.
- **Quality target is personal.** The quality the project must meet is "I am satisfied with this" or "this is fun for my friends to try," not "this is good enough to compete with other Steam releases." The quality target is set by what would make you proud, not by what would survive a Steam release week.
- **Cost is whatever you are willing to put in.** No financial planning; treat any spending as a hobby cost.
- **Time horizon is open.** Five years on a side project is fine; ten years is fine; never finishing is fine. The project does not have an expiration.
- **Pivoting freely is fine.** You can decide mid-project to make a different game and start over. There is no commercial commitment.


These two rule sets are not interconvertible. The indie project's rules are about being responsible to a market and to future players who paid; the side project's rules are about being responsible to yourself. Running the indie rules on a side project produces unnecessary suffering. Running the side-project rules on an indie project produces underperformance and false expectations.


The declaration matters because the consequences of the declaration are everywhere downstream.


## 3.4 Worked Application: Alex Declares


Alex declares: **indie project**. Why? Because Alex's filter answers (Chapter 1) included "I would not eagerly hand off making this game" (the making is the point) but also "I want this in front of players who would care about it." Alex wants people to play the game, paid, on Steam. Alex is willing to do the marketing work (reluctantly, but willing). Alex wants the launch to be a real launch, not an itch.io upload that scrolls past on a Tuesday.


The declaration has consequences. Alex registers a sole proprietorship in their jurisdiction (some readers will need to do this immediately for tax compliance, depending on where they live). Alex opens a separate bank account for the project. Alex picks a project name (the puzzle game gets a working title) and registers the Steam page placeholder at month 6 (Chapter 15 covers the Steam page in detail; month 6 is when Alex will start serious page work, but the page itself goes up at month 9 or so). Alex starts thinking about marketing channels and which one they could plausibly sustain (Chapter 16 will work this out; for now, Alex tentatively picks an existing puzzle-game-loving Discord community and a single social platform).


Alex also accepts the financial framing. Alex's expectations for the project are not "this will replace my day-job income." Alex's expectation is "this will ship, will be a real Steam release, will probably sell low thousands of copies in lifetime, and will pay for itself plus maybe a modest second-project budget; if it does substantially better, great, but I am not banking on that." This expectation is calibrated to the median outcome, not the dream outcome. The dream outcome is welcome if it arrives. The plan is for the median.


Suppose, instead, Alex had declared: **side project**. Then the implications are different. Alex would not register a business entity. The cut-list discipline of Chapter 2 would still apply, but the hour-budget question would matter less because there is no deadline; if it takes five years, it takes five years. Alex would skip Chapter 14 through 17 entirely (no launch process, no Steam page, no marketing minimum, no press outreach). Alex would skip Chapter 19's post-launch support planning. The book would be roughly half-length for Alex.


Alex did not declare side project, so the book remains in indie-project mode for our running example. But you, the reader, may have declared side project, and that is a perfectly valid choice — and means the back half of this book is less relevant to your specific case. The honest thing to do is to know which half applies to you.


One note before moving to Decided vs Defaulted: most public indie discourse treats "indie" as the commercial category by default and is essentially silent on successful side projects (because their success criterion is internal and produces no public output to draw audiences). If you see indie content that treats indie as a single category, remember it is talking to a self-selected indie-project audience; if you have declared side project, much of that content is not for you.


## 3.5 Decided vs Defaulted


The Defaulted path is to never declare. The developer carries an indeterminate mix of indie and side-project intuitions in their head, behaves as a side project for the first year (no marketing, no Steam page, no launch planning), then begins to absorb indie-project ambitions in year two (it would be nice if people paid; maybe I should have a Steam page), and arrives at month 18 with all of the indie ambitions and none of the indie infrastructure. Marketing is suddenly urgent and there is no time. The Steam page is built in a rush. The launch is unplanned. The post-launch is improvised. The result is the indie-pretending-to-be-side-project, with the corresponding underperformance, and the developer's primary takeaway is "indie game development is brutal," which is a misdiagnosis: indie game development *as actually executed* was brutal; indie game development *as planned from the start* would have been merely difficult.


The Decided path is to declare at the start, in writing, which category the project is in. If indie: accept the rule set, start the marketing infrastructure at the appropriate week (Chapter 14 will give the calendar), and treat the launch as a real commercial milestone. If side project: accept the rule set, allow yourself the freedom of an open-ended timeline, and decline to feel guilty about not doing the marketing work that does not apply. Re-declare only if the project's circumstances genuinely change. Do not let the declaration drift unspoken.


Defaulted is the most common and most expensive choice in this category. Decided is the cheap and obvious one. The reason most indies do Defaulted is that Decided requires admitting, up front, what kind of work you are signing up for; indie-project work is harder than side-project work, and saying so out loud feels intimidating. The Defaulted path is a way of postponing the decision indefinitely, at substantial accumulated cost.


## 3.6 Platform Declaration


The ambition declaration is incomplete without a platform declaration. "I am making an indie game" leaves underspecified the question of *where* the game lives — Steam, itch.io, console (Switch eShop, PlayStation, Xbox / Game Pass), mobile (iOS, Android), or some combination. Each platform has different economics, different launch processes, different audience expectations, and different overhead; choosing them deliberately is part of the project's operating system, not an afterthought to be settled near launch.


### Definition: The Platform Set


The *platform set* is the explicit list of distribution channels the indie project commits to support at launch (and the explicit list of channels it deliberately *does not* support). The set is declared with the ambition declaration: indie projects pick a platform set whose economics and obligations match the project; side projects can pick freely (itch.io, free distribution, anywhere convenient) because no commercial obligations follow.


Declaring "indie on Steam" is different from declaring "indie on Steam + Switch" or "indie on itch.io + Steam later." Each pairing has different work attached. Picking one and being explicit about it removes ambiguity that otherwise produces late-project panic ("should I be porting?") or under-investment ("we should have set up the Switch dev kit at month 6, not month 22").


The major platforms and what they imply:


- *Steam*: the current indie default; large addressable audience; algorithmic discoverability with the launch-process work this book describes (Chapter 14-17); 30% platform cut; the bulk of this book is calibrated to a Steam launch.
- *itch.io*: low-overhead distribution; smaller commercial reach (most itch.io purchases are pay-what-you-want or small premium); good for side projects, for demo distribution alongside a Steam release, and for indie projects whose audience already lives on itch.io.
- *Switch eShop*: requires Nintendo dev-kit approval (process with real lead time), separate certification, and platform-specific QA. Substantial work; meaningful audience; not feasible as an afterthought. Either commit to it from early (and budget the 2-4 months of porting / certification work) or defer to a post-launch port decision.
- *PlayStation / Xbox*: similar to Switch in approval and certification overhead; the audience match depends on genre (cozy and platformers do well; some genres find smaller audiences). Treat as a deliberate scope addition, not a free expansion.
- *Xbox Game Pass / PlayStation Plus*: subscription channel rather than retail; deals are negotiated individually and can be transformative (revenue, exposure) or distracting (the deal's timeline misaligns with the launch). Usually post-launch territory for first-time indies.
- *Mobile (iOS / Android)*: a different commercial structure (typically free-to-play with in-app purchases, ad monetization, or low premium prices). Not a simple port of a Steam-shaped game; the design has to be calibrated to mobile play patterns. Not the indie default; budget seriously or defer.


The honest platform declaration matches the project's scope. For Alex's puzzle game: **Steam launch (primary)**, with itch.io demo distribution alongside Steam Next Fest. Switch / PlayStation / Xbox are deferred — porting a small puzzle game post-launch is feasible if the Steam launch produces enough revenue to justify the porting work, but is not part of the initial scope; mobile is rejected (the puzzle game's design is calibrated to mouse-based interaction). The platform set is one line in the declaration document: "Steam-first; itch.io for demo distribution; console / mobile deferred until post-launch evaluation."


The platform declaration also affects pricing, marketing channels, and post-launch support (Chapter 19): each declared platform comes with its own patch pipeline, community channel, and storefront management. Adding platforms after the declaration requires re-opening the project's scope; doing so silently is the same drift failure mode as Chapter 6's feature creep, just at the distribution layer.


## 3.7 What the Postcard View Doesn't Show


The public indie record is a story about indie-project commercial outcomes — launches, sales numbers, Steam metrics, viral moments. The side-project category is structurally invisible: there are no public side-project sales numbers (because there are no sales), no postmortems by side-project developers about how they "didn't ship" (because they don't owe anyone the writeup), no metrics by which side-project success is publicly visible. The result is that aspiring indies entering the field see only the indie-project shape, absorb the assumption that "real" game development is the indie-project category, and then experience guilt when they cannot summon the marketing-and-launch work that side-project work doesn't require.


The published examples themselves often pretend to no-decision: "I just made what I wanted to make" elides whether the developer was running on indie or side-project rules. The retrospective collapses the distinction because by the time the retrospective is written, the developer has been doing it long enough that the declaration is implicit in their identity. New developers reading the retrospective cannot reconstruct the declaration from the retelling and assume there was none to make.


The honest reference for the side-project category is the developer who shipped a free game on itch.io, told a small audience about it, was satisfied with the response, and moved on without writing a postmortem. These developers exist in significant numbers and are entirely invisible in the public discourse because their success criterion produced no public signal. Modeling your declaration on the visible indie-project examples specifically because they are the only examples visible reproduces the spectrum confusion §3.2 names. Side project is a real category; its invisibility is not evidence of its illegitimacy.


## 3.X Exercises


### Concept Check


**Q1.** State the difference between an indie project and a side project in one sentence each, and name one concrete obligation each has that the other does not.


Hint
These are different categories, not points on a spectrum. The obligations are structural, not graduated.


**Answer:** An indie project is intended to ship commercially to a paying audience, with the developer expecting revenue and operating as a small business. A side project is pursued for the satisfaction of building it, with no commercial intent and no obligation to ship. The indie project carries the obligation of marketing work (Steam page, outreach plan, launch process — none of which a side project requires). The side project has an open-ended timeline; the indie project must ship within a defined window or its commercial value erodes.


**Q2.** What is the indie-pretending-to-be-side-project failure mode, and why is it the most expensive configuration in the category split?


Hint
The mismatch is between ambitions and infrastructure.


**Answer:** It is the configuration where the developer carries indie-project ambitions (commercial outcomes, expected revenue, a real player base) but operates on side-project rules (no marketing, no launch planning, no community building, no Steam page). It is the most expensive configuration because it produces underperformance against the developer's expectations: at ship, the project does what side-project infrastructure produces — a quiet release with few sales — and the developer experiences this as failure even though it is exactly what their setup predicted. The cure is to do the indie infrastructure work or to genuinely lower expectations to side-project levels.


**Q3.** Why is treating "indie" and "side project" as points on a single axis (the spectrum framing) the wrong move?


Hint
The obligations are binary, not graduated.


**Answer:** Because the obligations of each category are present-or-absent, not graduated. You either have a Steam page or you do not; either have a planned launch date or you do not; either have a post-launch support plan or you do not. The spectrum framing implies these obligations could exist "partially," which they cannot. Its real effect is that developers do not have to declare, and the absence of declaration is what produces the drift problem. A categorical framing forces explicit declaration, which closes the drift.


### Application Problems


**Q1.** Take Alex's case: Alex declared indie project, registered a sole proprietorship, opened a project bank account, and committed to a 30-day pre-launch process. Now consider a different developer, Riley, who is making a similar puzzle game but is doing it in the evenings after a stable software job, has no plans to ever leave the day job, and finds the satisfaction of building puzzles to be the main reward. What category should Riley declare, and what would change about Riley's planning relative to Alex's?


Hint
The category is about ambition, not about the project's surface features.


**Answer:** Riley should declare a side project. The signal is in Riley's stated reward (satisfaction in the building), the absence of plans to leave the day job (so commercial revenue is not load-bearing on Riley's life), and the indefinite time horizon (a side project can take five years). Riley's project may look identical to Alex's at the activity level, but the ambition is structurally different.


Differences in Riley's planning:


- Riley does not need to register a business entity (no commercial intent, though Riley should still check local rules on income from hobby projects in case they end up releasing for any money, even modest amounts).
- Riley does not need a Steam page. Riley releases on itch.io, free or pay-what-you-want.
- Riley does not run a 30-day pre-launch process. Riley releases when satisfied; release is a quiet event.
- Riley does not commit to a post-launch patch cadence. Riley fixes bugs if they care to.
- Riley's hour budget can be 200-400 hours per year for five years if that is what Riley wants; the calibrated-scoping math (Chapter 2) still applies but with a longer time horizon.
- Riley does not need to read Chapters 14-19 of this book; those chapters are for indie-project work that Riley is not doing.
- Riley specifically does not need to feel guilty about not doing marketing. Side projects do not have marketing obligations. Guilt about marketing is the most common drift symptom that indicates side-project-pretending-to-be-indie, and Riley can spot and refuse it.


If Riley later decides that the project is going so well that they want to commercialize it, Riley converts explicitly to indie project at that moment, picks up the corresponding rule set, and proceeds. The conversion is fine if it is explicit. Drift without conversion is the failure mode.


**Q2.** A developer says: "I want to make my game and ship it for free on itch.io, but I would also like a real launch with some attention, and I would not say no to donations. Which category am I in?"


Hint
The question is what *category* they are committing to, not the specific tactical choices.


**Answer:** The developer's stated wishes are mixed and need to be resolved. The honest move is to translate the wishes into the categorical commitments and see which way the project actually leans.


"Ship for free on itch.io" is consistent with a side project (free release, low-pressure platform), but is *also* consistent with an indie project that chose itch.io because that is the right commercial platform for the game (indie projects do not require Steam).


"A real launch with some attention" is an indie-project ambition (marketing work, outreach, community building, a launch window) and is not consistent with side-project rules.


"Would not say no to donations" is closer to side project than indie project (donations as a passive accept rather than as a planned revenue stream), though donation-based revenue can support either category.


The resolution: the developer is leaning indie project but with itch.io as the platform. The right move is to declare indie project (commercial intent + planned launch attention), pick itch.io as the platform deliberately, plan a launch process appropriate to itch.io (which differs from Steam: different marketing channels, different audiences, different launch-week tactics), and commit to the indie-project work that is needed for "a real launch with some attention" to actually happen. Donations are then a possible revenue stream within the indie-project frame.


If the developer realizes they do not want to do the indie-project work needed to support "a real launch with some attention" — if the marketing labor feels wrong, the launch process feels heavy, the community building feels misaligned with their reasons for making the game — then the honest move is to declare side project and drop the "real launch with attention" expectation. You cannot have indie outcomes without indie infrastructure. The category declaration is also a declaration about what work you are willing to do.


**Q3.** Suppose Alex, 9 months into the spine project, is approached by a publisher who is interested in funding the rest of development in exchange for a revenue share. What category and ambition questions are now in play, and how should Alex think through whether to accept?


Hint
Publisher involvement does not just change funding; it changes the project's relationship to time, scope, and post-launch obligations.


**Answer:** Publisher involvement converts the project from solo-indie to publisher-funded indie, which is a different sub-category within the indie-project space. The category does not change (it was indie; it stays indie), but the rule set within indie changes significantly:


*What stays the same*: marketing is still required (the publisher will partner on it but Alex still has to do creator-facing work); the launch is still a planned commercial event; post-launch support is still planned.


*What changes*: the timeline becomes shared with the publisher's release schedule (Alex no longer fully owns the launch date). Scope decisions become shared (the publisher will weigh in on cut-list calls and may push for scope that fits their marketing playbook). Financial structure changes (Alex now has obligations to the publisher's revenue share, contract terms, milestone payments). Decision authority on the game becomes partially shared. Post-launch support obligations may be contractually specified.


How Alex should think about it:


1. *Cash and runway*: does the publisher's funding extend Alex's effective hour budget meaningfully? If yes (Alex can quit the day job earlier or hire a contractor for music), the offer is potentially valuable. If no (the funding is small relative to Alex's saved runway), it may not be worth the loss of decision autonomy.


2. *Marketing leverage*: does the publisher actually bring marketing reach Alex cannot get alone? Some publishers do (real press relationships, festival access, Steam relationship), some do not (the deal is basically a loan against revenue, which is rarely worth the trade-off in autonomy).


3. *Contract terms*: standard indie-publisher contract considerations apply (revenue split, recoupment, IP retention, termination clauses, milestone definitions). Alex should get a contract lawyer who has experience with game publishing contracts. Many indie deals contain terms that are bad for indies; a lawyer pays for itself.


4. *Autonomy fit*: Alex's category declaration was indie project with strong personal vision (the puzzle game is a specific Alex-shaped design). A publisher who would push for scope changes that compromise the design is a bad fit; a publisher who would back the design and provide only logistical support is a good fit. The fit question is independent of the money.


5. *Walk-away point*: if the publisher's offer comes with terms that would make Alex unable to do the work as they envisioned it, the honest move is to decline and continue as solo indie, even if the funding is attractive. A project executed on someone else's terms is no longer the project Alex declared as indie at the start; it is a different project that happens to share the title.


The category split does not by itself answer the publisher question, but the categorical clarity does ensure that Alex evaluates the offer against the *actual* ambition (commercial indie release with personal vision intact), rather than letting publisher attention drift them into a different ambition without noticing.


**Q4.** A reader says: "The category split feels too rigid. Real life is messier. I want to do my project for fun *and* see if it can make money. Why can't I just do both?"


Hint
The reader can do both. The question is whether the project has to declare one as primary.


**Answer:** You can do both, in the following sense: any project, indie or side, can be fun. The category declaration is not about whether the project is fun. It is about what infrastructure the project commits to and what outcomes it is configured for.


What the reader is asking, precisely: "Can the project be set up to support both possible outcomes without committing to either?" The answer is no, not really, and the reason is that the infrastructure choices are different. The indie infrastructure (Steam page, marketing channel, launch date, post-launch plan) is significant work. If you have not done that work, you cannot have indie outcomes; the project will quietly release without attention regardless of how good it is. The side-project infrastructure (the absence of those obligations) is correspondingly the absence of indie outcomes.


So "do both" decomposes into: "commit to indie infrastructure, and also enjoy the project for its own sake (which any project can be)." That is the indie-project category. The fun is not the category-defining property; the commercial-intent + infrastructure is.


What the reader probably wants, and what is fine: declare side project, build the project for fun, see how it goes. If the project turns out to be unusually good, convert to indie project at month 12 or whenever the conversion makes sense — explicitly, with the corresponding pickup of obligations and infrastructure. This is the legitimate path the reader is reaching for. The path is real; it just requires the explicit conversion step. What is not fine is "don't pick, see what happens, drift" — that is the indie-pretending-to-be-side-project failure mode, with the cost I described above.


The category split is not too rigid; it is precisely as rigid as the underlying obligations, which is the rigidity of the world, not of the framing.


### Think Deeper


**Q1.** Consider the published indie literature: most of it implicitly assumes the reader is doing an indie project. What would a parallel literature for side-project developers look like, and why does it not exist in similar abundance?


**Discussion:** A side-project literature would emphasize: stamina across multi-year projects without commercial deadlines; motivation without external accountability; personal-meaning satisfaction criteria (knowing when you are done by your own standards, not market standards); finding small audiences for free releases; collaborating with other side-project developers in non-commercial frames; the craft of making something you are proud of regardless of whether anyone else cares.


Why it does not exist in similar abundance: the indie-project audience is far better at *acting like an audience* — subscribing, paying, sharing — because they are already framed in commercial terms. Side-project audiences read quietly and infrequently. The content business is therefore selected toward indie-project content because that audience pays.


A second, inverse selection: the people who would naturally write a side-project literature — developers who deeply love their craft and have made many side projects over long periods — do not typically want to monetize their content. The whole point of their orientation is that it is not about commerce. So the natural authors are exactly the people least likely to publish.


Side-project developers can learn from indie content by translating it: keep what is generic (craft, design, motivation, multi-year solo structure), discard what is indie-specific (marketing, Steam page work, launch timing). Most indie content does not announce which is which. This book tries to be explicit.


**Q2.** Apply the category question to a current or planned project of yours. Which category are you in? If you cannot answer without ambiguity, what specifically is ambiguous, and what would you need to commit to in order to resolve the ambiguity?


**Discussion:** A self-diagnosis. Three patterns.


"Indie project" without hesitation: check whether you have started the indie infrastructure (Steam page, marketing channel, launch planning). If yes, the declaration is honest. If no, you are drifting; start the infrastructure work soon.


"Side project" without hesitation: check whether you feel guilty about not doing marketing work, not having a Steam page, not having a launch plan. No guilt means the declaration is honest. Guilt is the symptom of a hidden indie ambition you have not declared — either declare indie and pick up the work, or investigate the guilt and let it go.


"Not sure" or "both" or "somewhere in the middle" is the dangerous answer, and the work is to resolve it. Resolution usually goes one of two ways: (a) you have been hoping for indie outcomes without doing indie work — declare and commit to indie; or (b) you have been pressuring yourself with indie obligations you do not want — declare side project and free the guilt.


In either case, write down one or two sentences: "This is an indie project. I commit to [list]." or "This is a side project. I release myself from [list]." Read it back. Notice whether it is what you actually want. The act of writing it down is what closes the drift.


**Q3.** Side-project successes are largely invisible in public discourse because their success criteria are internal to the developer. Is this invisibility a problem to be fixed, or a feature of the side-project category? What follows from your answer?


**Discussion:** A genuine open question with two reasonable positions.


Position A: a problem to be fixed. Invisibility distorts the public picture of indie development, pressuring side-project developers into unnecessary indie work and leaving them without role models. A healthier ecosystem would celebrate side-project successes — itch.io showcases for personally meaningful free releases, retrospectives, community structures that recognize the work as legitimate.


Position B: a feature of the category. The point of a side project is that its value is internal; publicizing it shifts the value structure toward external recognition, moving the project toward indie territory. The invisibility protects the category from being colonized by indie metrics. Embrace it, work quietly, let satisfaction be the reward.


Both have weight. Synthesis: visibility is fine when the developer wants it (sharing a free game with a small community is not marketing for revenue); its absence is fine when they don't. The harm is not invisibility itself — it is the discourse's tendency to *equate* visibility with success, which makes side-project developers feel unsuccessful when invisible. You can change your internal version: refuse the visibility metric for your own work.


The category split is not just about setup; it is about evaluation. Holding yourself to the wrong category's success criteria is one of the most reliable producers of unnecessary unhappiness in indie work.


## Chapter Summary


Indie projects and side projects are different categories with different obligations and success criteria, not points on a spectrum. The most expensive failure mode is the indie-pretending-to-be-side-project: a developer with indie ambitions running on side-project rules, who experiences underperformance as failure even though it is exactly what their infrastructure predicted.


The cure is explicit categorical declaration at the start. Indie: marketing required, launch as planned process, post-launch support, financial framing as small business. Side project: no marketing obligation, release whenever, no launch pressure, success criteria internal to the developer. Either is fine; only mid-project drift without declaration is harmful.


Alex declared indie project. If you declared side project, the back half of this book is less relevant; skim accordingly. The cost of declaring is one paragraph of writing; the cost of drifting is two years of mismatched expectations.

© Socratopia — socratopia.app← PreviousYour First Idea Is Too Big: Calibrated ScopingNext →Solo vs Pair vs Trio: The Team Decision and the Rare 3-Person Sweet Spot•*Alex declared indie in one paragraph; drifting between the two categories for two years costs much more. Want to write your own declaration together — which category, which platform, what success means — before the next chapter's team decision compounds it?

Download FreeSocratopia · No reading required · No language barrier