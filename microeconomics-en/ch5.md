# Chapter 5: Where Do Wages Come From? — Labor Demand and Wage-Setting


A software engineer at a major tech firm makes somewhere between 180,000 USD and 400,000 USD per year, depending on seniority. A worker at an Amazon fulfillment warehouse makes roughly 35,000 USD per year. Both are working hard. Both are showing up reliably. Both are part of the same economy. Why is one earning ten times more than the other?


The standard economic answer, which you met in your introductory course, is that wages reflect productivity — the software engineer produces more value per hour than the warehouse worker, so the engineer earns more. This is intuitive and often correct. It is also, on its own, deeply incomplete.


Consider the following facts, which the "wages equal productivity" story struggles to explain:


- Two software engineers with identical skills earn substantially different wages depending on which firm they work for, which city they live in, and what year they started the job. Same work, different pay.
- A warehouse worker in a small town with one major employer earns roughly 10-20% less than the same worker in a nearby city with several competing employers. Same work, same skill, different labor-market structure.
- Real wages in the US have been growing slowly for four decades despite substantial productivity growth. The gap between productivity and median compensation has widened. Something is happening between "how much workers produce" and "how much workers earn."
- The minimum wage was raised from 4.25 USD to 5.05 USD in New Jersey in 1992. Classical labor theory predicted some job losses. Card and Krueger's famous study of fast-food restaurants found that employment in New Jersey didn't fall — if anything, it rose slightly. This result, replicated many times in different minimum-wage episodes, refuses to go away.


This chapter opens Thread A, the book's running investigation of how labor markets actually work. We'll start with the marginal-product theory of wages (because it's the foundation and captures a large chunk of reality), then move to its empirical limitations, and then set up the alternative frameworks — wage-posting, search, and monopsony — that fill the gaps. This chapter is scene-setting; the deeper investigations happen in Chapters 6 (discrimination), 7 (monopsony), and 8 (human capital vs. signaling).


The goal by the end of this chapter: the reader should understand the competitive benchmark, know what it explains, and see clearly where it fails. The rest of Thread A is about what to do when the benchmark doesn't hold.


## 5.1 The Marginal-Product Theory of Wages


The standard microeconomic account of wages goes like this. Firms hire workers because workers produce output that the firm can sell. A firm that hires one additional worker produces additional output (the *marginal product of labor*) that, at market prices, is worth some amount (the *marginal revenue product of labor*, or MRPL). A profit-maximizing firm hires workers up to the point where the MRPL of the last worker hired equals the wage.


If the wage is below the MRPL, the firm could hire more workers and each additional worker would contribute more than they cost. So the firm hires more. If the wage is above the MRPL, the firm is losing money on the marginal worker and should hire fewer. In equilibrium, across the labor market, wages settle at a level where the demand for labor (driven by firms' MRPL) equals the supply (driven by workers' willingness to work at various wages).


### Definition: Marginal Revenue Product of Labor (MRPL)


The **marginal revenue product of labor** is the additional revenue a firm earns by hiring one more worker, holding everything else constant. It equals the marginal product of that worker (how much extra output they produce) multiplied by the price at which that output sells.


In plain language, this means: the MRPL is how much *money* the next worker you hire brings in, not how much *output* they produce. A worker who produces five extra widgets an hour that sell for 10 USD each has an MRPL of 50 USD/hour. A worker who produces the same five widgets but the price has dropped to 5 USD each has an MRPL of 25 USD/hour. Same worker, same output, different wage implications.


The competitive benchmark says wages equal MRPL in equilibrium. This benchmark has two components:


- The worker's productivity matters (how many widgets she produces)
- The output market matters (what those widgets sell for)


So if software engineers earn more than warehouse workers, the benchmark predicts it's because software engineers either produce more output, or produce output that sells at higher prices, or both. For software, it's mainly the latter — the marginal output of one more software engineer at a major tech firm has enormous revenue value because software scales so well (one engineer's work can serve millions of users). For warehouse workers, the marginal output is physical and bounded (you can only pack so many boxes per hour).


This is not wrong. It captures a lot. But it's also incomplete in ways we'll examine.


## 5.2 What the Marginal-Product Theory Gets Right


Before criticizing, let's acknowledge the theory's substantial successes.


**Across industries, wages correlate with productivity proxies.** Industries with high output per worker (finance, tech, pharmaceutical research, consulting) pay more than industries with low output per worker (retail, food service, childcare). Even accounting for education differences, industry-level productivity differences explain a substantial share of wage variation.


**Within industries, more-educated workers earn more.** The returns to a bachelor's degree in the US labor market are roughly 60-70% above high school wages, averaged across fields. The returns to graduate degrees add another layer. Insofar as education increases productivity (which it does, at least in part — we'll complicate this with signaling in Chapter 8), wage premiums track productivity premiums.


**Workers with more experience earn more.** Experience raises productivity (learning by doing, accumulated skills, network development). Wage profiles rise with experience in most occupations. The pattern is consistent with the marginal-product theory.


**Wage premiums for scarcer skills are real.** Nurses command higher wages during shortages. Specific engineering specialties (AI/ML, cybersecurity) pay premiums that track skill scarcity. When a skill becomes abundant, its wage premium compresses. These patterns are consistent with the theory.


**Minimum wage effects are qualitatively consistent with demand curves.** In the long run and at sufficiently high levels, minimum wages do reduce employment in affected sectors. The classic evidence — Seattle's 15 USD minimum wage studies, large long-run historical experiments — shows that *some* employment effect exists even if the effect is often smaller than simple supply-and-demand predicts.


The marginal-product theory is not a toy; it's a rough-but-useful approximation that captures most wage variation in most markets most of the time. Any alternative theory has to explain this success too, not just the theory's failures.


## 5.3 What the Marginal-Product Theory Can't Explain


Here is where it gets interesting. Several empirical patterns in US and other labor markets consistently resist explanation by the simple competitive theory.


**Firm effects in wages.** When economists compare workers at different firms, controlling for worker characteristics (education, experience, occupation), they find substantial and persistent wage differences. The same worker earns different amounts at different firms, even when the work and productivity are the same. The canonical decomposition is the AKM framework (Abowd, Kramarz, and Margolis, 1999, *Econometrica*), extended for Germany by Card, Heining, and Kline (2013, *Quarterly Journal of Economics*) and for the US by Song, Price, Guvenen, Bloom, and von Wachter (2019, *Quarterly Journal of Economics*) using IRS employer-employee linked data. These studies consistently find that a substantial share of wage variation — roughly 10–15% in the US analyses — is attributable to firm effects rather than to worker characteristics. Who you work for matters, independently of what you do. Isaac Sorkin (2018, *QJE*) and Sorkin, Lachowska, Mas, and Saggio (2023) build on this literature to separate the part of firm effects that reflects rents from the part that reflects compensating differentials for non-wage amenities — an important refinement, but one that does not overturn the core finding of large and persistent firm effects.


The marginal-product theory predicts that firm effects should be close to zero in a competitive market. If Firm A pays less than Firm B for identical work, workers should leave A for B, driving wages into equality. That doesn't happen nearly as fast as the theory predicts. Search frictions, matching costs, non-wage amenities, and information problems all slow the equalization, and in some cases seem to prevent it entirely.


**Stable wage differentials across industries.** Some industries have paid higher wages than others for as long as we've measured, even for jobs with comparable skill requirements. Oil and gas workers have long earned more than retail workers doing comparable physical labor. Unionized auto-manufacturing workers earned substantial wage premiums for decades. These persistent differentials ("industry wage differentials") can't be explained by worker characteristics or by short-run market frictions; something structural is producing them.


> **Definition: Compensating differential.** A compensating differential is a wage difference that reflects differences in non-wage features of a job — working conditions, safety risk, commute difficulty, schedule flexibility, benefits, status, stability, or other amenities. In a competitive labor market where workers can freely choose across jobs, less pleasant or riskier work will pay more than comparable pleasant or safer work because otherwise no one would take the unpleasant job. Coal mining pays more than retail for reasons that include (but are not limited to) compensating differentials for physical danger and remoteness. The canonical reference is Rosen (1986, *Handbook of Labor Economics*). Compensating differentials are one of several candidate explanations for industry wage differentials; the Krueger and Summers (1988, *Econometrica*) "Efficiency Wages and the Inter-Industry Wage Structure" paper argued that compensating differentials alone cannot explain the full pattern of cross-industry pay gaps and that efficiency-wage and rent-sharing mechanisms must also contribute. We will refer back to this concept in later chapters when discussing why job characteristics matter for wages beyond strict productivity.


**Wage-setting that looks nothing like bidding.** The marginal-product theory implies that firms bid against each other for workers, with wages settling where MRPL equals supply-demand equilibrium. In practice, most firms don't bid for workers — they *post* wages. A job listing says "75,000-95,000 USD" based on the firm's internal pay scale, and applicants either accept it or don't. Workers don't negotiate their way up to MRPL; they take the posted wage or walk away.


This *wage-posting* pattern, well-documented in labor economics since the 1970s, doesn't fit the competitive benchmark cleanly. It fits a different model in which firms have some pricing power (we'll come back to this in Chapter 7) and workers have imperfect information about alternatives.


**Slow wage growth alongside productivity growth.** Since roughly 1980, US productivity has grown roughly 2.5x while median real wages have grown much less (0.3-0.5x depending on the measure). If wages tracked productivity as the theory predicts, wages should have kept up. Instead, a wedge has opened up, with productivity gains flowing increasingly to profits, to executive compensation, and to shareholders rather than to median workers. Explaining this wedge is an active research area, and candidate explanations include declining union coverage, rising market concentration (giving firms more wage-setting power), skill-biased technological change, globalization, and changes in how firms divide rents between workers and shareholders. None of these fit clean marginal-product theory.


**Large effects of policies that shouldn't matter much.** Minimum wage research since the 1990s has found that modest minimum wage increases often have small or zero effects on employment — much smaller than the competitive theory predicts. David Card and Alan Krueger's 1994 New Jersey study (comparing NJ fast-food restaurants after a minimum wage increase to PA restaurants where the minimum wage didn't change) was the first high-profile finding. Later studies using larger datasets and more sophisticated methods have largely confirmed that in the relevant range (modest increases from low baselines), employment effects are often modest.


This is a serious challenge to the competitive theory. In the classical model, a minimum wage above the equilibrium wage should reduce employment mechanically — firms hire fewer workers when labor becomes more expensive. The empirical finding that employment often doesn't fall much suggests either that the labor market wasn't at competitive equilibrium to begin with (monopsony story, Chapter 7) or that the "simple" supply-and-demand diagram is missing something important.


## 5.4 Wage-Posting, Search, and Frictions


Let's sketch the alternative framework that has emerged to address these puzzles.


**Wage-posting.** Instead of firms bidding against each other for workers in a centralized market, firms post wages and workers arrive as applicants. A firm that posts a low wage gets fewer applicants (the arrival rate of qualified candidates is lower). A firm that posts a high wage gets more applicants. The firm chooses a wage to balance the cost of higher wages against the benefit of having more applicants to choose from (which produces better matches, faster filling of vacancies, lower turnover).


The key departure from the competitive model: the firm faces an *upward-sloping supply curve of applicants* rather than a horizontal one. At the competitive benchmark, the firm can hire any number of workers at the market wage; if it tries to pay less, it gets zero workers. In the wage-posting model, the firm's wage determines how quickly it fills vacancies and how good the matches are, giving the firm pricing power over wages.


**Search frictions.** Workers don't instantly observe all job opportunities; they have to search. Firms don't instantly observe all potential employees; they have to screen and interview. Both sides incur costs — money, time, cognitive effort — to find matches. These frictions mean that at any given moment, workers are imperfectly matched to firms and firms are imperfectly matched to workers. Wages reflect the *surplus* from a match (the value the worker produces minus the worker's outside option) divided somehow between worker and firm — but the division depends on search frictions and bargaining power, not just on productivity.


In a frictionless market, wages equal productivity (because any firm paying below productivity loses the worker to another firm immediately). With frictions, firms can pay below productivity and keep the worker because searching for another job is costly. The size of the gap between wages and productivity reflects the size of the frictions.


**Implications for policy.** A minimum wage in a frictionless competitive market causes job losses. A minimum wage in a friction-rich market may not cause job losses, or may even increase employment (by making job search less costly — workers can afford to wait for a better match). This isn't magic; it's what happens when the market wasn't at competitive equilibrium to begin with. Card and Krueger's finding that minimum wages don't produce the predicted job losses is consistent with friction-rich, wage-posting labor markets.


## 5.5 The Minimum Wage Debate, Carefully


The minimum wage is the most-studied intervention in labor economics. Let's walk through what we actually know.


**The classical competitive prediction.** A minimum wage above the market-clearing wage reduces employment. The size of the reduction depends on the elasticity of labor demand — how sensitive employers are to wage changes. For low-wage sectors, classical estimates of labor demand elasticity were typically in the -0.5 to -1.0 range, meaning a 10% wage increase would reduce employment by 5-10%.


**Card and Krueger (1994).** Compared fast-food restaurants in New Jersey (which raised its minimum wage from 4.25 USD to 5.05 USD in 1992) to restaurants in Pennsylvania (which didn't). Found that New Jersey employment *rose slightly* relative to Pennsylvania — certainly didn't fall as much as the classical model predicted. This was the first high-profile challenge to the classical prediction and triggered thirty years of follow-up research.


**The Neumark–Wascher rebuttal.** Card and Krueger relied on telephone-survey data from restaurant managers. David Neumark and William Wascher (1995, 2000) re-analyzed the same episode using administrative payroll data from a subsample of the same restaurants and reached the opposite conclusion: New Jersey employment *fell* by roughly 4%. The disagreement turned in part on which data source was more accurate — telephone survey responses or payroll records — and Card and Krueger (2000) counter-responded using a different payroll dataset, again finding no job loss. The exchange illustrates a recurring pattern in minimum-wage research: findings are sensitive to data source, specification, and regional controls, and reasonable methodological choices can produce results that point in opposite directions. Readers should be cautious with confident summaries in either direction. The current balance of evidence leans toward small-to-zero employment effects at moderate minimum-wage levels, but the Neumark–Wascher critique remains live, particularly for higher minimums and lower-productivity regions.


**Later replications and extensions.** Cengiz, Dube, Lindner, and Zipperer (2019) used a bunching estimator across many US minimum wage increases and found essentially no evidence of job losses at typical minimum wage levels — the employment distribution shifted from below the new minimum to above it, with no drop in the total count of jobs near the minimum. Dube, Lester, and Reich (2010) used county-pair comparisons across state borders and found similar null effects. Neumark, Salas, and Wascher (2014) re-examined these methodologies and argued that controlling for long-run regional trends restores the employment effect — again, the debate did not settle with the Card–Krueger result. International research (UK, Germany, various European countries) has found broadly similar results for minimum wages that aren't pushed to very high levels relative to median wages.


**The Seattle exception.** Jardim, Long, Plotnick, et al. (2018) studied Seattle's large minimum wage increases (from 9.47 USD to 13 USD between 2014 and 2016). They found employment effects, particularly hours reductions. This was contested — other researchers found different results using different datasets — but the general view is that at sufficiently high minimum wage levels, employment effects do appear, particularly for less-experienced workers. A minimum wage of 15 USD in a low-wage region will have larger effects than 15 USD in a high-wage region.


**The current consensus.** Moderate minimum wage increases from low baselines have minimal employment effects. Large increases, particularly in low-wage regions, do have measurable employment effects. The "safe" range of minimum wage is often characterized as the minimum wage being less than 50-60% of the local median wage; above that, effects get more substantial. The distributional effects are mildly progressive (low-wage workers gain), and the main open question is not "do minimum wages reduce employment" but "at what levels do the employment costs start to outweigh the wage gains."


### Common Misconception


A common misreading: "Card and Krueger proved the minimum wage doesn't reduce employment."


This overstates the finding. What Card and Krueger (and subsequent literature) established is that moderate minimum wage increases often have small effects — smaller than simple supply-and-demand would predict. They didn't show that minimum wages *can't* reduce employment; they showed that at typical levels, the predicted reduction is often invisible or very small.


The correct statement is: the relationship between minimum wages and employment depends on how binding the minimum wage is relative to the underlying labor market structure. In monopsonistic markets (where firms have wage-setting power, discussed in Chapter 7), moderate minimum wages can actually raise employment while raising wages — a result that looks like magic to the competitive theorist but makes sense in a market with imperfect competition. In strongly competitive markets at minimum wages significantly above equilibrium, job losses appear.


This is a good example of why the competitive benchmark isn't wrong exactly — it's incomplete. Real labor markets have features the benchmark doesn't capture, and the right theory depends on which features dominate in a particular market.


## 5.6 What Thread A Will Build On


This chapter's agenda was to make the reader comfortable with the competitive benchmark while introducing the puzzles that will drive the rest of Thread A.


Chapter 6 will take up the wage gap question — why do women and racial minorities earn less on average than white men, controlling for observable characteristics? The competitive theory predicts these gaps should close through labor market competition (Becker's argument). The evidence suggests the gaps have closed partially but persistently refuse to close entirely. Something is sustaining them.


Chapter 7 will take up monopsony — the idea that many labor markets have firms with significant wage-setting power. If the marginal-product theory predicts wages equal productivity but we observe wages systematically below productivity, maybe the markets aren't competitive and firms are marking down wages the way Chapter 2's monopolist marks up prices. This reframes the minimum wage debate entirely (moderate minimum wages correct a market failure rather than creating one) and reframes the wage gap debate partially (firms with monopsony power can sustain wage discrimination longer than competitive firms could).


Chapter 8 will take up the education premium — is the wage return to a college degree due to skills learned (human capital) or signal sent (signaling)? This matters both for the education-policy debate and for the reader's own career decisions.


Chapters 9-10 will examine platform labor and the gig economy, where the institutional framework is different again and the classical categories of "worker" and "employer" are strained.


Chapter 19 will return to labor markets with behavioral tools — why people stay in bad jobs, why they don't negotiate, why they misjudge their own outside options. These behavioral factors interact with the market structures from Chapters 5-10 to produce the observed labor market outcomes.


Taken together, Thread A is an answer to the question "how does the labor market actually work?" — a question whose answer turns out to be substantially more complicated than the marginal-product theory suggests.


## 5.7 Exercises


### Concept Check


**Q1.** Explain, using your own example, the marginal revenue product of labor (MRPL) and how it determines wages in the competitive model. Be precise about the two factors that combine to produce MRPL.


Hint
Think of a specific job — a barista, a surgeon, a software developer. For each, what is the worker's additional output per hour, and what is that output worth?


*Solution.* Take a barista at a specialty coffee shop. Suppose this barista can serve 30 customers per hour, and each customer's purchase contributes 3 USD in gross margin (price minus cost of the coffee, cup, and operating overhead attributable to that transaction). The barista's MRPL is 30 × 3 USD = 90 USD per hour. This number has two components:


- *Marginal product (MP):* 30 additional customers per hour that this worker serves.
- *Price of output (or margin on that output):* 3 USD per transaction.


Multiplying them gives the revenue contribution of the marginal worker.


In the competitive model, the shop hires workers up to the point where the wage equals MRPL. If the prevailing wage is 18 USD/hour, the shop hires more workers as long as each one's MRPL exceeds 18 USD. The first barista hired is the most productive (MRPL 90 USD). The second is a bit less productive (maybe 75 USD — crowding the counter reduces efficiency). The third, 50 USD. The fourth, 25 USD. The fifth, 15 USD. At a wage of 18 USD, the shop hires four workers (the fifth would lose money). In equilibrium across all coffee shops, wages settle where labor demand (from firms' MRPL curves) equals labor supply.


Two things to notice. First, the same worker produces different MRPL at different firms depending on the output price — a barista at a chain with 1 USD margins has much lower MRPL than at a specialty shop with 3 USD margins, even if the worker's productivity (MP) is identical. Second, the same worker's MRPL changes with the number of other workers (diminishing returns) — the first barista is very productive, the fifth less so, because space and equipment become binding constraints.


The competitive theory predicts all barista wages should settle at a single level determined by market-wide supply and demand. In practice, we see substantial wage variation across firms, which suggests something beyond the pure competitive model is happening. That's what Chapters 7 will explore.


**Q2.** Identify at least three empirical findings about US labor markets that the simple competitive model has trouble explaining. For each, briefly describe what the competitive model predicts and how the observed pattern differs.


*Solution.* Three important ones:


*Firm wage effects.* The competitive model predicts that identical workers earn identical wages across firms (because any firm paying below the market wage loses workers to competitors). Empirically, matched employer-employee data show that 10-15% of US wage variation is explained by firm effects — who you work for matters even after controlling for worker characteristics. Some firms persistently pay 20-30% more than other firms for identical work. This gap shouldn't exist in a fully competitive market.


*Minimum wage employment effects.* The competitive model predicts that raising the minimum wage above the market-clearing wage reduces employment by an amount determined by labor demand elasticity (typically 5-10% employment loss for a 10% wage increase). Empirically, moderate minimum wage increases in the US have produced much smaller employment effects than predicted — often indistinguishable from zero. The empirical evidence doesn't match the competitive prediction at moderate levels.


*Productivity-wage gap.* The competitive model predicts that real wages should rise with labor productivity (since wages equal marginal product). Since roughly 1980, US productivity has grown roughly 2.5x while median real wages have grown much less, opening a substantial wedge between productivity and wages. The competitive model doesn't easily explain this wedge — it has to be attributed to rising market power (in output or labor markets), declining worker bargaining power, or other factors outside the basic model.


Each of these is a serious empirical anomaly that has pushed labor economics toward richer models incorporating frictions, bargaining, and imperfect competition. The anomalies aren't incompatible with the competitive model as a first approximation — the competitive model still explains most wage variation across broad categories — but they suggest that the competitive model alone isn't enough to understand the full picture.


**Q3.** Explain what "wage-posting" means and how it differs from the competitive-model assumption about how wages are set. What empirical observation does wage-posting help explain that the competitive model doesn't?


*Solution.* The competitive model assumes firms *bid* for workers in an auction-like process where each worker ends up at the firm offering the highest wage at which she's willing to work. Wages in the competitive model are determined by supply-and-demand intersection, continuously updated as conditions change.


Wage-posting describes the actual practice of most firms: they announce a wage (or wage range) for a position, and applicants decide whether to accept it. The wage is set in advance by the firm, based on the firm's internal pay scale, budget, and hiring strategy. Applicants don't typically bid up the wage through negotiation (though some high-skill professionals and executives do). If the posted wage is too low, the firm gets few applicants and the vacancy stays open; if it's high enough, the firm fills the position from the applicant pool.


The key difference: in wage-posting, the firm has *some* wage-setting power — it can post a lower wage and accept slower hiring, or post a higher wage for faster hiring. The firm faces an upward-sloping supply curve of applicants (higher wages → more applicants), which gives the firm monopsony-style pricing power. This is very different from the competitive model's assumption that the firm faces a horizontal labor supply at the market wage.


What wage-posting helps explain: firm wage effects. Under competitive bidding, identical workers should earn identical wages. Under wage-posting, different firms can sustain different wages for the same type of worker because the frictions in job search allow the wage differences to persist without workers instantly flowing to higher-paying firms. This matches the empirical firm-effects evidence.


Wage-posting also helps explain why employers don't always adjust wages quickly when labor market conditions change — firms have internal pay systems, adjustment costs, and equity concerns (among existing employees) that prevent frequent wage changes. The competitive model treats this as unimportant; the wage-posting framework takes it seriously.


**Q4.** The chapter describes the 1990s Card-Krueger minimum wage study and its findings. Explain the research design (what they compared), the result they found, and why the result was surprising under the competitive model.


*Solution.* Card and Krueger compared fast-food restaurants in New Jersey (which raised its minimum wage from 4.25 USD to 5.05 USD in 1992) with restaurants in eastern Pennsylvania (which didn't change minimum wage). The fast-food industry was chosen because it has many minimum-wage workers, making any employment effect visible in the data.


Research design: pre-intervention, they surveyed restaurants on both sides of the state border (fast-food chain locations with similar demographics). Post-intervention (about 8 months after the minimum wage rose), they resurveyed the same restaurants and compared employment changes on each side. The Pennsylvania restaurants serve as a control group — whatever changes are happening across fast-food restaurants generally should show up on both sides, while New Jersey additionally gets the minimum wage shock.


Result: New Jersey restaurant employment *rose slightly* compared to Pennsylvania. Under the competitive model, the minimum wage increase should have caused New Jersey employment to fall by 5-10% relative to Pennsylvania. It didn't.


Why surprising: the competitive model makes a specific mechanical prediction. A minimum wage above the market-clearing wage increases labor cost per worker, shifting the firm's labor demand curve to a lower equilibrium quantity. The prediction was quantitative, based on standard labor demand elasticity estimates. The data showed no such effect, and in fact showed a slight increase in employment.


The surprise provoked thirty years of follow-up research, much of it confirming and extending the original finding. We now know that moderate minimum wage increases in the US typically produce employment effects much smaller than the competitive model predicts. The leading explanation is that many US labor markets have some degree of monopsony power (Chapter 7), which means they weren't at competitive equilibrium to begin with — so the minimum wage is moving them toward a different equilibrium, not out of one. Monopsony-style labor markets can absorb modest minimum wage increases without employment losses, and in some ranges minimum wage increases can actually raise employment by correcting the firm's markdown of wages below MRPL.


This isn't the end of the story — at sufficiently high minimum wages, even monopsonistic markets see employment effects. But the Card-Krueger finding established that the simple competitive prediction was wrong in quantitative terms, which in turn forced labor economists to take alternative models seriously.


### Application Problems


**Q1.** Connect to Chapter 4: Chapter 4 introduced the antitrust framework and noted that labor market concentration has become a significant concern. Using this chapter's material on wage-posting and frictions, explain why labor market concentration (fewer employers in a region) can lower wages. Why is this concern relatively new for antitrust regulators, and what does it imply for labor-market policy?


Hint
Think about what changes in the wage-posting model when the number of competing firms goes from many to few. How does the worker's outside option change?


*Solution.* In the wage-posting model from this chapter, a firm posting a low wage gets fewer applicants — but "fewer" depends on how many alternative firms exist for workers to apply to. When many firms compete, a single firm's low wage loses a lot of applicant flow to competitors, so firms post wages close to MRPL. When few firms exist, workers have fewer alternatives, so the firm can post a low wage without losing many applicants. The firm's wage-setting power rises as concentration rises.


Concretely: a nurse in a small town with one hospital has few alternatives if the hospital pays below MRPL. She can commute a long distance to another hospital (costly), leave the profession (extreme), or stay and accept the low wage. In a big city with multiple competing hospitals, she can change jobs more easily, so any single hospital paying much below the market wage loses workers. The concentrated market sustains wage markdowns that the competitive market doesn't.


Empirical research since around 2015 (Azar, Marinescu, Steinbaum, and others) has documented that median US local labor markets are moderately-to-highly concentrated by standard HHI metrics. Wage effects of concentration are modest but real — typically 5-15% wage reductions in the most concentrated markets compared to the least concentrated, controlling for worker and job characteristics.


Why this concern is new for antitrust: traditional antitrust focused on product markets (where firms sell) rather than labor markets (where firms buy). The methodology to measure labor market concentration, and the evidence linking concentration to wages, is recent. Antitrust agencies are now updating their frameworks to incorporate labor effects, and the DOJ has begun bringing criminal cases against no-poach agreements and wage-fixing.


Implications for labor-market policy:


- *Merger review* should consider labor-market effects as well as product-market effects. A merger that doesn't raise product prices but reduces worker mobility should receive scrutiny.
- *Non-compete clauses* (which restrict workers from joining competing firms after leaving) give firms additional labor market power. The FTC's 2023 rule banning most non-competes was explicitly motivated by this concern.
- *Minimum wage policy* can correct labor market concentration effects — firms marking down wages in concentrated markets can absorb minimum wage increases without employment losses, as monopsony theory predicts (Chapter 7 will develop this).
- *Immigration and occupational licensing* affect labor market competition too. Policies that restrict labor supply (tight licensing, restrictive immigration) often give incumbent workers short-term wage gains at the expense of would-be entrants, and can give employers monopsony power over the restricted labor pool.


The point is that labor markets aren't a separate policy domain from product markets — the same market-power concerns apply, and the same institutional tools (antitrust, regulation, competition policy) can address them.


**Q2.** A researcher argues: "Card and Krueger's results have been replicated many times. Minimum wage increases don't cost jobs. We should raise the federal minimum wage to 20 USD/hour nationwide." Using the material in Section 5.5, evaluate this argument. What's right about it? What's oversimplified?


*Solution.*


What's right: Card and Krueger's core finding has been widely replicated. Moderate minimum wage increases from low baselines typically produce small-to-zero employment effects. The competitive model's prediction of substantial job losses from moderate minimum wage increases is not supported by the evidence. Within the relevant range, minimum wage increases redistribute income to low-wage workers without large employment penalties, which is consistent with labor markets having some degree of monopsony power that minimum wages can partially correct.


What's oversimplified: the argument generalizes from "moderate increases from low baselines have small employment effects" to "any minimum wage level will have small employment effects." This is wrong. The evidence supports a range-specific claim. At some level — often characterized as 60%+ of the local median wage — employment effects start to appear and grow. A federal minimum wage of 20 USD/hour would be roughly 55% of the federal median hourly wage, but that average hides enormous regional variation. In low-wage regions of Mississippi or Alabama, 20 USD/hour might be 80% or more of the local median, putting it far outside the range where employment effects are small. Seattle's experience at 15 USD (roughly 60% of local median) already showed some employment effects, particularly in reduced hours.


A better version of the argument: "Card and Krueger's results support modest federal and state-specific minimum wage increases. Federal minimum wage should be tied to local cost of living (or to a percentage of local median wage) rather than set at a nationwide fixed dollar amount. Regions with already-high wages can tolerate higher minimums; regions with low wages need more caution."


Also worth flagging: the conclusion depends on the goal. If the goal is to increase low-wage workers' pay without major employment costs, modest increases work. If the goal is also to compress wage differentials, reduce earnings inequality, or shift bargaining power toward low-wage workers, minimum wages are one tool among several (EITC expansion, union policy, benefits portability, non-compete restrictions). A nuanced policy would use multiple tools rather than pushing minimum wage to extreme levels.


The researcher's oversimplification is a useful teaching case of how empirical results get over-generalized in policy debates. The evidence is about moderate increases; the inference to extreme increases doesn't follow. Careful reading of empirical papers almost always shows this distinction, but careful reading isn't what happens in public debate.


**Q3.** The chapter notes that US productivity has grown roughly 2.5x since 1980 while median real wages have grown much less. Several explanations have been proposed: rising market power (firms with more pricing power keeping productivity gains), declining worker bargaining power (weaker unions), skill-biased technological change (productivity gains going to high-skill workers, not median workers), globalization (competitive pressure reducing median wages), and changes in how firms divide rents (more rents going to executives and shareholders). Pick two of these explanations and evaluate them using the framework of this chapter. Which does the evidence best support?


*Solution.* Let me take rising market power and skill-biased technological change, since they're often treated as rival explanations.


*Rising market power.* The basic argument: if firms in output markets or labor markets have more pricing power than they did in 1980, they can capture more of the productivity surplus. In output markets, this shows up as rising profit margins. In labor markets, it shows up as wage markdowns (wages below MRPL). The evidence: concentration has risen in many US industries over the past four decades (though the extent is contested). Labor share of income has declined in most developed economies, from about 65% of GDP to about 57% in the US. Profit margins have risen substantially over the same period. These patterns are consistent with rising market power.


Evaluating using this chapter: wage-posting theory gives firms some wage-setting power by default. If the power has grown (through concentration, declining union coverage, or other structural changes), firms can mark down wages further. This would show up as a growing wedge between productivity and wages — which is exactly what we see.


*Skill-biased technological change (SBTC).* The basic argument: technology has complemented high-skill workers and substituted for medium-skill workers, pushing up demand for high-skill labor and down demand for medium-skill labor. Median wages (which capture medium-skill workers) stagnate while high-skill wages grow. The evidence: wage premiums for college-educated workers have grown substantially since 1980. Returns to specific technical skills have grown even more. Routine jobs (office work, manufacturing) have contracted while non-routine cognitive jobs have expanded.


Evaluating using this chapter: SBTC operates within the marginal-product theory — the MRPL of high-skill workers rises, the MRPL of middle-skill workers falls. Wages follow MRPL changes under competitive assumptions. This explains wage divergence across skill levels but doesn't naturally explain why *total* labor compensation would fall relative to productivity (the productivity-wage gap at the economy-wide level).


Which does the evidence better support? Probably both, partially. SBTC explains much of the within-labor wage divergence (why college premiums have risen, why median wages have stagnated while high-skill wages have grown). Rising market power explains much of the labor-share decline (why total labor compensation has fallen as a share of output). Neither alone is sufficient; the combination fits better.


A more complete picture also includes globalization (competitive pressure reducing middle-skill wages in traded sectors), declining union coverage (reducing collective bargaining's wage effects), and changes in rent division (more going to executives and shareholders). These factors interact and compound.


Honest answer: labor economists are not in full consensus on which explanation matters most. The data are consistent with multiple stories, and different researchers weight them differently based on which empirical studies they find most persuasive. My read is that market power effects are probably underestimated in most public discussion — they explain both the labor share decline and the growing firm wage effects — but SBTC is also real and important. Anyone confident that one explanation dominates is going beyond what the data clearly support.


### Think Deeper


**Q1.** The chapter suggests that labor markets are better understood through a combination of the competitive benchmark and various deviations (wage-posting, search frictions, monopsony). A skeptic might say this is just adding epicycles to save a failing theory. Why not abandon the marginal-product framework entirely and use a different theory of wages? Is there a cleaner alternative, or does the combination approach capture something essential?


**Discussion:** The critique that the enriched competitive model is "epicycles" is worth taking seriously. Here's a charitable version: the marginal-product theory predicts wages equal productivity; empirical wages often diverge from productivity; to save the theory, economists add frictions, bargaining, market power, and so on. Each addition is justified, but the cumulative effect is a theory that's arguably testing against a moving target.


An alternative approach, associated with some heterodox traditions and some labor economists, would jettison the productivity-based framework entirely and build a theory of wages from institutional, bargaining, and sociological foundations. In this alternative, wages are set by:


- Institutional frameworks (unions, minimum wages, employment protection laws)
- Bargaining power (whose alternatives are better)
- Norms (what's considered "fair" at a given moment in a given industry)
- Class and social structure (historical patterns of division of rents)
- Bounded rationality and conventions (wages that stick to "usual" levels rather than adjusting to marginal conditions)


This approach has some virtues. It explains institutional variation across countries (Germany's works councils, Denmark's flexicurity, US's at-will employment) better than a purely market approach. It explains why wages don't always adjust even when productivity does. It takes the politics of wage-setting seriously.


It also has limitations. It doesn't predict quantitative wage changes in response to specific shocks as cleanly as the marginal-product theory does. It sometimes treats wages as purely socially-constructed, which makes hard to explain why productivity and wages correlate as strongly as they do. And it risks being too pluralistic — if wages depend on "many factors," the theory doesn't give sharp predictions.


My view: the combination approach is better than either extreme. The marginal-product theory captures real structural forces — more productive workers do tend to earn more, output-market conditions do affect labor demand, labor-demand elasticity does matter for policy. But on top of that structural layer, institutions, bargaining, and norms determine how the resulting surplus is distributed and how quickly wages respond to changing conditions. The "epicycles" critique is right that the combination isn't as elegant as a pure theory would be, but wages aren't an elegant phenomenon — they emerge from market forces and institutions interacting.


For practical purposes, the combination approach is what most modern labor economists use. A pure competitive theory misses too much reality; a pure institutional theory gives too-squishy predictions. The synthesis is ugly but useful.


**Q2.** Thread A's agenda is to give the reader a complete picture of how labor markets actually work. This chapter gave the framework; Chapters 6, 7, 8, 10, 19 will fill it in. Before we leave: what is the single most important thing you want the reader to take away from this chapter that will serve them in later chapters? And why is it that thing?


**Discussion:** If I had to pick one takeaway, it would be: *the competitive benchmark is a useful first-order approximation, but real labor markets have systematic departures from it that are not small and not self-correcting.*


Why this one? Because the most common cognitive mistake in thinking about labor markets is to assume the benchmark applies and to be surprised (or dismissive) when reality differs. "If a job is worth paying 20 USD/hour, someone will pay that" — well, not if workers have no alternatives, or don't know the alternatives, or can't easily switch. "Minimum wages must reduce employment" — well, not at moderate levels in markets with some monopsony power. "Women who are paid less must be less productive" — well, or they're in a market with wage-setting power used discriminatorily, or they're facing statistical discrimination that persists because the underlying demand for the good (output) is less price-sensitive than the demand for labor in the firm.


Once a reader internalizes that the benchmark is a starting point, not a conclusion, they're ready to evaluate specific claims about labor markets empirically. Does this particular market look competitive? What frictions are present? How concentrated is the employer side? What does the evidence actually show? These become askable questions.


The alternative — treating the competitive benchmark as ground truth — leads to analyses that are often wrong about specific markets and always too optimistic about the self-correcting nature of market problems. That's why this chapter's main pedagogical job is to hold the benchmark at arm's length, respect what it gets right, and name clearly what it misses.


As Thread A develops through Chapters 6-19, you'll see this pattern repeat. Each chapter will add a specific departure from the benchmark (discrimination, monopsony, signaling, behavioral frictions) and show the resulting empirical pattern. By the time we reach the synthesis in Chapter 20, the reader should have a coherent picture that's richer and messier than the simple benchmark — and that actually matches the labor market she's about to enter.


## Chapter Summary


The marginal-product theory of wages says that wages equal the marginal revenue product of labor (MRPL) in competitive equilibrium — the productivity of the worker times the price at which the output sells. This is a useful first approximation that explains a substantial amount of cross-industry and cross-skill wage variation.


But the theory has systematic empirical limitations. Firm effects in wages — the same worker earning different amounts at different firms — are 10-15% of US wage variation and persistent. Minimum wage increases at moderate levels produce smaller employment effects than the competitive model predicts. Productivity has grown much faster than median wages for four decades, opening a wedge the competitive model doesn't easily explain.


Alternative frameworks — wage-posting, search-theoretic models, monopsony (Chapter 7) — give firms some wage-setting power and account for many of these puzzles. The consensus view is that real labor markets are not perfectly competitive; they have frictions, bargaining, and market power that affect wages. The competitive model is a useful baseline but insufficient on its own.


This chapter opened Thread A (the labor market you will actually enter). Looking ahead:


- Chapter 6 takes up discrimination — why women and minorities earn less on average than white men — and evaluates competing explanations (taste-based discrimination, statistical discrimination, occupational sorting, structural factors).
- Chapter 7 takes up monopsony in detail, showing how concentrated labor markets sustain wage markdowns and reframing the minimum wage debate.
- Chapter 8 takes up the education premium and the signaling-vs-human-capital debate.


Together, Chapters 5-8 give the reader a complete picture of the modern labor market — competitive forces where they apply, frictions and concentration where they matter, and the social processes (discrimination, signaling) that layer on top. Chapter 5 provided the benchmark against which the rest will be understood.

© Socratopia — socratopia.app← PreviousAntitrust, Hospital Mergers, and the Limits of RegulationNext →Why Do Women Earn Less? — The Economics of Discrimination•*The chapter closes by saying the competitive model is a benchmark, not a description of reality — employer power, search friction, and social norms all push wages around. Want to follow those threads through the next chapters?

Download FreeSocratopia · No reading required · No language barrier