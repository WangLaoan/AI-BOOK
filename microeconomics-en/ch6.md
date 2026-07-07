# Chapter 6: Why Do Women Earn Less? — The Economics of Discrimination


In the United States in 2023, women working full-time year-round earned about 84 cents for every dollar men earned. This is the "gender wage gap" that makes its way into political speeches and op-eds. Black women earned about 70 cents, Hispanic women about 65 cents, compared to white men. Black men earned about 75 cents per white male dollar.


Now: what are we actually looking at? When we say women earn 84% of what men earn, we could mean at least three different things. We could mean "women are paid 84% as much per hour for the same work" — wage discrimination in the strict sense. We could mean "women end up in lower-paying jobs and lower-paying industries" — occupational sorting. Or we could mean "women work fewer hours, take more career breaks, and end up with lower lifetime earnings as a result" — a lifecycle pattern driven by family structure and social expectations. These three mechanisms are very different, they have different policy implications, and the headline number conflates them.


Careful labor economists break the gap into pieces. Roughly speaking, about half of the raw gap (the 16 cent gap) in the US is explained by "observable" differences — occupation, industry, hours worked, experience, education. The other half is unexplained. That doesn't mean the unexplained portion is all direct discrimination. It includes anything we haven't measured: differences in negotiation behavior, differences in job search, differences in preferences, differences in workplace match, and — yes — direct wage discrimination. Teasing these apart is one of the hardest empirical problems in labor economics.


This chapter is about what economics can and cannot tell us about why these gaps exist and persist. We'll examine Becker's classical theory that competitive markets should erode discrimination, Phelps's statistical discrimination theory that provides a different mechanism, the empirical evidence from audit studies and natural experiments, and Claudia Goldin's recent work on occupational structure and "greedy jobs." The goal isn't to settle a political debate — there are serious economists on different sides of normative questions. The goal is to give the reader a framework for asking the right questions and reading the empirical literature critically.


## 6.1 Becker's Theory: Why Competitive Markets Should Erode Discrimination


In 1957, Gary Becker published *The Economics of Discrimination*, which developed the first economic theory of wage discrimination. The core argument is beautiful in its simplicity.


Suppose some employers have a "taste for discrimination" — they prefer, for non-economic reasons, to hire white men over Black women, or men over women, or white over Black. These employers pay a premium to indulge their preference: they hire less-qualified white men at the same wage, or they pay more to hire white men and Black women equally qualified. Either way, discriminating employers have higher costs than non-discriminating employers for any given output.


Now introduce competition. A non-discriminating employer can hire Black women at a lower wage (because discriminating employers have pushed the market wage for Black women below productivity), and produces the same output at lower cost. The non-discriminating employer has a competitive advantage. Over time, discriminators lose market share to non-discriminators. Eventually, in a fully competitive market, discrimination should be driven to zero — because non-discriminating firms are more profitable and either displace discriminators or force them to stop discriminating to survive.


This was a powerful insight. It predicted that market competition, not anti-discrimination law, would be the main force eliminating discrimination. It predicted that discrimination would persist longest in uncompetitive industries (where discriminators could survive without competitive pressure) and in industries with low price sensitivity. And it suggested that increasing competition would itself be an anti-discrimination policy.


**What the theory got right:** Discrimination *has* declined over the past 60 years in the US. Black-white and gender wage gaps have narrowed, though not uniformly. In some industries and occupations, the narrowing has been substantial — the Black-white wage gap in federal government employment closed almost completely by the 1990s, for example. In some markets, discrimination seems to have become economically costly in ways that push firms away from it.


**What the theory gets wrong or incomplete:** Discrimination has persisted far longer than Becker's model would predict. The US economy has been notably competitive for most of the past 60 years, yet substantial wage gaps remain. If competition were sufficient to erode discrimination, we'd expect to see much smaller gaps by now. The simplest Becker model doesn't fit the long persistence.


Three fixes to the theory account for persistence:


*Employer-side discrimination isn't the only kind.* Becker's model focuses on employer tastes. But discrimination can come from customers (who prefer to buy from certain workers), from coworkers (who refuse to work alongside certain groups), and from the cumulative social structure. A restaurant with a racist customer base might lose more revenue from employing Black servers than it gains from the wage savings, even if the owner is non-discriminating. Coworker discrimination is especially subtle — the "culture fit" objection to hiring minority candidates often operates through existing employee preferences rather than through owner taste.


*Segregation can sustain wage gaps even without taste-based discrimination.* If men and women tend to work in different occupations and industries, and those occupations and industries have different productivity (or different rent-sharing norms), wages diverge even if no individual employer discriminates. This is the structural critique we'll develop in Section 6.4.


*Statistical discrimination has different competitive dynamics.* A firm that treats candidates differently based on group-average signals isn't paying a taste-based premium — it may be economically rational from the firm's perspective, even if it's harmful to individual candidates. We'll develop this next.


## 6.2 Statistical Discrimination


### Definition: Statistical Discrimination


**Statistical discrimination** occurs when an employer (or other decision-maker) uses group identity as a proxy for productive characteristics they can't directly observe. The employer isn't expressing taste-based preference; they're using the group average as a best-available predictor.


In plain language, this means: if an employer can't easily tell whether any individual candidate has skill X, and if some group of candidates has, on average, slightly lower X than another group, the employer treats candidates from the lower-average group as if they have lower X — even when many individuals in that group have high X.


Imagine Edmund Phelps's original 1972 setup. Suppose productivity in a job depends on some skill that's hard to measure. Men's productivity scores, across the population, are distributed around some mean. Women's productivity scores are also distributed around some mean, perhaps slightly lower on average due to some combination of unobservable factors (perhaps labor-market interruptions due to family responsibilities, or training differences, or just measurement noise — it doesn't matter for the argument). The standard deviations overlap heavily, so many individual women have higher productivity than the average man.


An employer deciding whom to hire doesn't see the individual productivity score directly. The employer sees a noisy signal (interview, resume, references) and has to make an inference. A rational Bayesian employer combines the individual signal with the group-average prior. If the group-average prior is lower for women, the employer's posterior estimate of productivity will also be lower for a woman with any given signal than for a man with the same signal. The employer pays the woman less — not because the employer dislikes women, but because the employer is making a statistically optimal prediction given available information.


Notice what this theory implies. Statistical discrimination is:


- *Individually harmful to many group members* (high-productivity women get paid less than their true productivity justifies)
- *Economically rational for the employer* (ex ante, before learning individual productivity, the employer is making the right prediction given the group prior)
- *Not eroded by competition* (competing employers face the same prediction problem and make the same statistical inference)
- *Self-reinforcing* (low expected wages discourage women from investing in skills, which keeps the group average lower, which sustains the discrimination)


The competitive pressure that Becker relied on to erode discrimination doesn't apply here. No firm has a competitive advantage from *not* engaging in statistical discrimination, because all firms face the same prediction problem. The individual harm is real but the individual employer isn't behaving irrationally.


This is a darker theory than Becker's. It predicts that discrimination will persist as long as (i) the relevant productive characteristics are hard to observe directly, and (ii) there are group-level differences in the underlying characteristic (whether real or perceived). The persistence isn't a bug in the theory; it's a feature.


**The self-reinforcing dynamic.** Suppose women are paid less than men for reasons that combine actual productivity differences (small) with statistical discrimination (larger). A young woman deciding whether to pursue a demanding career path sees the lower expected returns and invests less in skills. The group average really does fall. Employers' statistical discrimination becomes "correct" ex post, in the sense that the group average is now lower. The vicious cycle maintains itself.


This kind of equilibrium — where beliefs about group productivity become self-confirming through behavior — is called a *self-fulfilling statistical discrimination equilibrium*. It's very hard to escape without coordination (everyone investing more at once) or policy intervention (that shifts the equilibrium to a better one).


### Common Misconception


A natural reaction is: "Statistical discrimination is just a polite name for racism/sexism. The employer is being prejudiced but calling it rational."


This captures something real but misunderstands the theory. Statistical discrimination and taste-based discrimination are analytically distinct:


- *Taste-based discrimination*: the employer has a preference for Group A and would rather hire Group A even at a productivity cost. The employer pays a premium to indulge the preference.
- *Statistical discrimination*: the employer has no preference between groups. Given ambiguous information, the employer updates beliefs about each candidate based on the candidate's group. If the group signal is informative about productivity, the update is statistically correct.


The difference matters for policy. Taste-based discrimination can be eroded by competition (Becker) or by anti-discrimination law (making it costly to act on preferences). Statistical discrimination is harder — making the prediction illegal doesn't change the underlying information problem. Anti-discrimination law requires the employer to treat two candidates with identical signals identically, regardless of group, which prohibits the Bayesian use of the group prior. But this means the firm is now making worse predictions on average, which it may try to work around through proxies.


Both kinds of discrimination can coexist. Real-world discrimination often has both components, plus cultural factors, historical inertia, and customer preferences. Empirical research tries to decompose the observed wage gap into its components, which is hard but important. Different decompositions give different policy implications — if most of the gap is taste-based, competition-enhancing and enforcement-heavy policies work; if most is statistical, information-expanding policies work better; if most is occupational sorting, job-design and childcare-access policies work better.


Most careful analyses suggest all three components are present, with relative weights varying across industries and time periods. The policy response is therefore multi-pronged by necessity.


## 6.3 What the Evidence Actually Shows


Three kinds of evidence have been particularly illuminating.


**Audit studies.** A researcher sends pairs of fictitious resumes — identical except for names that signal different groups — to real job openings. If callbacks favor one group over the other, that's evidence of discrimination at the hiring stage.


The most famous audit study in economics is Bertrand and Mullainathan (2004, *American Economic Review*, "Are Emily and Greg More Employable Than Lakisha and Jamal? A Field Experiment on Labor Market Discrimination"), which sent resumes with typically-white names (Emily, Greg) and typically-Black names (Lakisha, Jamal) to help-wanted ads in Boston and Chicago. Identical resumes with different names got substantially different callback rates — roughly 50% more callbacks for white-sounding names. This result has been replicated in many different settings (across US cities, in different industries, for different ethnic groups).


More recent audit studies (using large-scale randomized field experiments at actual Fortune 500 firms) find discrimination rates in hiring that vary by firm, industry, and occupation. The most careful work — by Kline, Rose, and Walters (2022) — finds that discrimination is concentrated among a modest fraction of firms rather than being uniform across the economy. This suggests that discrimination isn't purely statistical (which would apply uniformly) but has a taste-based or organizational component at many firms.


Audit studies have been used for race, gender, age, and increasingly for other characteristics (names suggesting class, disability, pregnancy). The methodology is controversial — fictional resumes are artificial — but the findings are too consistent and too well-replicated to dismiss. Hiring discrimination is real at many firms.


**Twin and sibling studies.** When economists compare outcomes for identical or fraternal twins, they can partial out many unobservable family-level factors (parental education, neighborhood, early childhood environment). Comparisons of twins of different sex or race in some samples have been used to isolate discrimination from family background — though racial twin studies are rare because identical twins are necessarily the same race, and fraternal same-race twin comparisons can't isolate racial discrimination.


Twin studies for gender are more feasible, since fraternal twins can be a brother-sister pair. These studies find that brother-sister pairs have smaller wage gaps than random men-women comparisons, but the gap doesn't close to zero, suggesting that gender-specific factors (beyond family background) contribute to the wage gap.


**Natural experiments with compositional change.** When an industry's gender or racial composition changes for external reasons, economists can measure whether wages change in ways the competitive model predicts or in ways consistent with discrimination.


For example, when computerization made discrimination-exposure visible to management (in industries where productivity metrics became more measurable), the Black-white wage gap often closed as firms could no longer rely on subjective evaluations. When the NFL implemented the Rooney Rule (requiring minority candidates to be interviewed for coaching positions), the share of minority coaches rose substantially — suggesting that prior rates reflected discrimination rather than candidate-pool limitations.


Natural experiments are particularly persuasive when the change is exogenous (not driven by the wage-gap outcome we're trying to measure). Together with audit studies and twin studies, they paint a consistent picture: discrimination is real, affects labor market outcomes, but is not the only or even the largest factor in observed wage gaps.


## 6.4 Occupational Sorting and Greedy Jobs


Claudia Goldin won the 2023 Nobel Prize in Economics partly for her work on the gender wage gap. Her main contribution, built up over decades, is that a large portion of the remaining gender wage gap — after controlling for observable productivity factors — is explained by differences in how men and women are distributed across *occupations* and by how those occupations reward different work arrangements.


The "greedy job" hypothesis goes like this. Many high-paying jobs — corporate law, consulting, investment banking, corporate management, medicine — reward workers who are *available* in specific ways: long hours, on-call time, extended travel, flexibility to work weekends, willingness to prioritize work over family. These are "greedy" in the sense of consuming disproportionate time and energy.


Why do greedy jobs pay so well? Because the marginal output from a worker who is fully available is substantially higher than the marginal output from a worker who is partially available. A corporate lawyer who can work 60 hours a week is more than 1.5x as productive to the firm as one who works 40 hours, because complex cases require continuous attention and handoffs are costly. The *hourly* wage for greedy jobs is disproportionately high relative to ordinary-hours jobs — the firm is buying availability, not just hours.


Now add the observation that in the current social structure, women on average bear more of the responsibility for childcare and household management, particularly in partnered households with children. Women, on average, are therefore less able to take greedy jobs than men. The gender wage gap, in Goldin's framework, reflects partly this differential sorting into greedy vs. flexible jobs.


What's striking about Goldin's analysis is that it predicts the gap will *widen* when couples have children, because the availability-for-greedy-jobs constraint binds disproportionately on mothers. And indeed, the "motherhood penalty" — the wage gap between women with and without children — is substantially larger than the gender wage gap among childless men and women, which has mostly closed.


**Pharmacy as a case study.** Goldin and Katz (2016, *Journal of Labor Economics*, "A Most Egalitarian Profession: Pharmacy and the Evolution of a Family-Friendly Occupation") document the pharmacy transformation in detail. Historically, pharmacists worked in small independent shops where the owner-pharmacist had to be on-call and available for long hours. There was a substantial wage gap between male and female pharmacists, and a substantial gap in ownership. Then independent pharmacies were largely replaced by chain pharmacies (CVS, Walgreens, Walmart) that operated 24/7 with multiple pharmacists who could substitute for each other. Availability was no longer a one-person commitment. The gender wage gap in pharmacy narrowed dramatically. In Goldin and Katz's BLS and ACS analysis for roughly 2009–2012, female pharmacists earned in the range of 91–95 cents per dollar earned by male pharmacists depending on hours controls — a residual gap, but far smaller than in most comparably-paid professions, and substantially smaller than the gap in pharmacy's own earlier history.


This is a compelling descriptive case study rather than a cleanly-identified natural experiment (the industry transformation unfolded gradually over decades and was driven by consolidation and scale economies rather than by a discrete exogenous shock). But the correlation is striking. The job's technological change (from independent to chain model) made the work less "greedy" — a pharmacist could work regular shifts without being on-call — and the gender gap substantially narrowed. Something structural about the *job design* was producing much of the gender gap, not something intrinsic about men vs. women.


**Implications for policy.** Goldin's framework suggests that the most effective anti-gap policies would change the structure of greedy jobs (reduce their greediness, change how they're rewarded) or change the social division of household labor (shift some childcare toward men). Both are harder than just passing anti-discrimination laws, but potentially more effective at closing the remaining gap.


Some specific policies consistent with this framework:


- *Parental leave that includes use-it-or-lose-it provisions for fathers.* If fathers are incentivized to take leave, gendered patterns of childcare can shift.
- *Flexible and remote work in high-paying professions.* Greedy jobs become less greedy when remote work and flexibility are genuine options.
- *Childcare subsidies or access.* Reduces the binding constraint on mothers taking greedy jobs.
- *Reducing the wage premium for long-hour work.* More controversial, and harder to implement — the wage premium reflects real productivity differences, so reducing it has efficiency costs.


None of these are silver bullets. The gender wage gap is overdetermined — multiple mechanisms contribute to it — and no single policy addresses all mechanisms simultaneously.


## 6.5 Racial Wage Gaps


Racial wage gaps in the US have different dynamics than gender gaps in several ways.


**The gap has narrowed but plateaued.** The Black-white wage gap in the US narrowed substantially from the 1960s through the 1980s (the Civil Rights era and its aftermath), then plateaued or partially reversed from the 1980s onwards. Hispanic-white gaps have been more variable, influenced by immigration patterns.


**Decomposition suggests both productivity and discrimination components.** Studies that control for education, experience, and occupation find residual Black-white gaps of about 10-15%, compared with raw gaps of 25-30%. The residual has been attributed to various combinations of unobserved productivity differences (quality of schooling, social capital, employer discrimination, occupational segregation within industries).


**Audit studies consistently find discrimination.** As noted earlier, Bertrand and Mullainathan found substantial callback differences for white vs. Black-sounding names. More recent large-scale field experiments find that discrimination is concentrated at a subset of firms — a minority of firms discriminate substantially, while many firms show no detectable discrimination. This is useful for policy (focus enforcement on the discriminating firms) and important for understanding the overall pattern.


**Structural factors matter enormously.** Residential segregation, school funding disparities, generational wealth differences, and differences in network access contribute to Black-white and Hispanic-white wage gaps beyond any employer-level discrimination. Policy interventions that focus only on employer behavior miss a large share of the mechanism.


**The reverse-engineering question.** One striking empirical fact is that *within narrowly defined occupations*, Black-white wage gaps are often smaller than the raw wage gap. Most of the race-pay gap, in modern data, operates through occupational sorting rather than within-occupation discrimination. This is partly encouraging (within-job discrimination has weakened) and partly discouraging (the underlying sorting processes are harder to address).


I'll flag that racial wage gap research is politically contested in ways that gender gap research often isn't. Different empirical decompositions give different weights to different components, and which decomposition you use shapes which policies look promising. Most of the serious research tends to find a combination of (i) modest within-occupation wage differences attributable to discrimination, (ii) larger differences attributable to occupational and geographic sorting, and (iii) very large differences attributable to education, experience, and household wealth differences that predate the labor market. The three components compound each other, and addressing any one alone has limited impact.


## 6.6 What Thread A Takes From This Chapter


The discrimination literature makes several things clear for the rest of Thread A's labor-market investigation.


*Labor markets don't self-correct as cleanly as the Becker model suggested.* Competition does push against taste-based discrimination, but statistical discrimination and occupational sorting can persist indefinitely in competitive markets. This is one specific case of Chapter 5's broader point that the competitive benchmark misses important structural features of real labor markets.


*Multiple explanations for wage gaps are usually all partially right.* The "is it discrimination or productivity differences?" question is usually the wrong framing. It's usually both, plus occupational sorting, plus structural differences that predate the labor market. Effective analysis recognizes the multi-causal structure.


*Policy effectiveness depends on the mechanism.* Policies that address one mechanism may have minimal effect on others. Anti-discrimination enforcement helps with taste-based discrimination; blind review helps with some forms of statistical discrimination; childcare access helps with occupational sorting; housing desegregation helps with structural differences. A narrow policy addressing only employer behavior leaves much of the gap untouched.


*Discrimination and monopsony interact.* Chapter 7 will develop the monopsony argument that many labor markets have firms with wage-setting power. When employers have wage-setting power, they can sustain wage discrimination against groups with fewer outside options — the combination of discrimination and monopsony produces larger and more persistent gaps than either alone. This becomes important when thinking about how to close remaining wage gaps.


## 6.7 Exercises


### Concept Check


**Q1.** Explain Becker's theory of discrimination in your own words. Why does the theory predict that competition should erode discrimination over time? What's the key mechanism?


Hint
Think about what would happen in a race between two firms if one discriminates and one doesn't. What's different about their cost structures?


*Solution.* Becker's theory says that some employers have non-economic preferences — a "taste" for discrimination — that cause them to favor certain groups over others in hiring, even when the favored group isn't more productive. An employer with a taste for hiring white men over Black women, for example, will hire white men even when equally qualified Black women are available at a lower wage.


This preference is costly. The discriminating employer is either paying a wage premium to hire white men (when equally qualified Black women are cheaper) or accepting lower productivity by hiring less-qualified white men (when they could hire more-qualified Black women). Either way, the discriminating employer has higher per-unit costs than a non-discriminating employer with the same product.


The mechanism Becker highlighted is competition. A non-discriminating employer has a cost advantage: access to the labor pool depressed by other firms' discrimination means they can hire high-productivity workers at lower wages. In the long run, non-discriminating employers expand at the expense of discriminating ones, either acquiring market share or forcing discriminators out of business. The remaining market consists mostly or entirely of non-discriminating firms, and the wage gap closes through competitive pressure.


The theory is elegant and captures something real — competition does push against overt taste-based discrimination. But the predicted speed of erosion has been much faster than observed erosion. Sixty years after Becker's paper, substantial wage gaps remain in the US. The persistence suggests that (i) discrimination has components Becker's model doesn't capture (statistical discrimination, occupational sorting, structural factors), and (ii) competition is weaker in many labor markets than Becker assumed. Chapters 7 and later develop these extensions.


**Q2.** What distinguishes statistical discrimination from taste-based discrimination? Why is statistical discrimination harder to erode through competition?


*Solution.* Taste-based discrimination is grounded in employer preferences — the employer intrinsically prefers certain groups and is willing to pay to indulge that preference. The discriminating employer faces an economic cost (higher wages or lower-productivity workers) and loses competitive ground over time.


Statistical discrimination is grounded in information problems — the employer can't directly observe each candidate's productivity, so they use group identity as a proxy. If different groups have different productivity distributions (whether real or perceived), the employer's Bayesian-rational inference assigns different expected productivity to candidates from different groups based on their group identity, even when individual signals are identical.


The critical difference: statistical discrimination isn't economically irrational. The employer isn't paying a premium to discriminate; they're making a cost-minimizing prediction given the information they have. A competing employer facing the same information problem makes the same inference. There's no firm that gains a competitive advantage from not statistically discriminating, because the information problem is industry-wide.


This means competitive pressure doesn't push against statistical discrimination the way it pushes against taste-based discrimination. Both employer A and employer B use the same Bayesian reasoning and pay the same statistically-discriminatory wages. Neither loses share to the other from discrimination.


What does erode statistical discrimination is better information. If direct productivity signals improve — through more informative resumes, standardized testing, better interview techniques, performance data — the weight on the group-level prior decreases, and individual signal dominance grows. Anti-discrimination policies that force blind evaluation can reduce the use of the group prior, though they may also reduce overall prediction accuracy if the prior was informative.


Another erosion mechanism: if expected wages influence group-member investment in skills, then closing the information gap through policy can break the self-fulfilling equilibrium where low expected wages lead to low skill investment, which keeps the group average low, which sustains the discrimination. Policies that boost expected wages for historically-low-expected-wage groups (affirmative action, enforced equal opportunity) can shift the equilibrium over time.


**Q3.** Summarize Claudia Goldin's "greedy job" hypothesis. What's the key insight, and what does it predict about when gender wage gaps will be largest and smallest?


*Solution.* Goldin's greedy job hypothesis observes that high-paying jobs in many professions (corporate law, investment banking, consulting, senior management, many medical specialties) reward workers who are fully available — long hours, on-call time, flexibility to prioritize work over family, extensive travel. The hourly wage for such jobs is disproportionately high relative to flexible-hours alternatives.


The insight: when couples have children, someone has to bear the childcare burden, and under current social norms, women on average bear more of it. Women are therefore less able to take greedy jobs, particularly after having children. The gender wage gap in a greedy job is large (men predominate because greedy jobs reward male-typical household arrangements); in a flexible job, the gap is small.


Predictions:


- Gender wage gaps are largest in high-paying jobs with greedy structures (law, finance, corporate management).
- Gender wage gaps are smallest in high-paying jobs without greedy structures (pharmacy, after its chain-transformation; some technical fields).
- Gender wage gaps widen when couples have children (the motherhood penalty).
- Gender wage gaps are small among childless workers.


These predictions match the empirical data well. Gender wage gaps among childless men and women in their 20s are small or nonexistent; the gap opens with parenthood and grows over the next decade.


The framework implies that effective policies would change job structure (reducing greediness) or change the social division of household labor (shifting childcare toward men), rather than just enforcing equal pay for identical jobs. Pharmacy's transformation (Goldin and Katz 2016) provides compelling evidence: the pay gap narrowed substantially as the jobs became less greedy, even though a small residual gap remains.


**Q4.** The chapter notes that the "gender wage gap" of 84 cents on the dollar conflates three different mechanisms. What are they, and why does it matter which mechanism is dominant?


*Solution.* The three mechanisms:


1. *Within-job wage discrimination* — women paid less than men for literally the same job with the same qualifications.
2. *Occupational sorting* — women concentrated in lower-paying occupations and industries than men.
3. *Lifecycle differences* — women working fewer hours, taking more career breaks, and accumulating less experience over time, reducing lifetime earnings.


Why it matters:


If Mechanism 1 dominates, enforcement of anti-discrimination law (equal pay for equal work) is the primary policy response. Effective regulation requires detection, prosecution, and penalties severe enough to deter discrimination.


If Mechanism 2 dominates, the policy response is about changing the distribution of women across occupations and industries. This involves education and training programs, reducing barriers to entry in male-dominated fields, and addressing bias in hiring for particular occupations. Job-structure changes (less greediness) may close some gaps by making traditionally-male-dominated jobs more accessible.


If Mechanism 3 dominates, the policy response is about the social structure that produces differential labor-market participation. Childcare subsidies, parental leave (especially for fathers), household-labor division, and the general structure of family life matter more than employer-level interventions.


Different decompositions give different weights to these mechanisms, so different researchers and policymakers emphasize different interventions. Empirically, all three are operative in the US labor market. The raw gender wage gap of 16 cents gets decomposed roughly as: about 8 cents from observable productivity differences (education, experience, occupation, hours), with the remaining 8 cents unexplained. Of the unexplained portion, some is within-job discrimination and some is unmeasured occupational and lifecycle factors.


Conflating the three mechanisms leads to policy that misses much of the problem. A law that enforces equal pay for equal work addresses only Mechanism 1, leaving Mechanisms 2 and 3 intact. A childcare subsidy addresses Mechanism 3 but does little for women in industries where the gap is about within-job discrimination. Effective policy addresses all three, which is why "closing the gender wage gap" is not a single policy problem but a set of coordinated interventions.


### Application Problems


**Q1.** Connect to Chapter 4: The chapter mentions that discrimination has persisted longer than Becker's theory would predict. One explanation is that labor markets are less competitive than Becker assumed. Using the framework from Chapter 4 on antitrust and labor market concentration, explain how labor market concentration could sustain discrimination. What implications does this have for anti-discrimination policy?


Hint
In Chapter 4, we saw that concentrated labor markets give employers wage-setting power. How does wage-setting power interact with employer taste for discrimination? What happens to the Becker argument when employers face little competitive pressure?


*Solution.* Becker's argument depended on competitive pressure — a non-discriminating employer would gain a cost advantage from hiring discriminated-against groups at lower wages, and over time would displace discriminating competitors. The argument requires that employers face meaningful competition from other employers for workers.


In concentrated labor markets, employers face less competitive pressure. A dominant employer paying below-MRPL wages to some workers (either all of them, via monopsony markdowns, or specific groups, via discrimination) doesn't lose workers to competitors because competitors don't exist or are too few to absorb the labor supply. The Becker-style erosion mechanism is weakened.


In the extreme case of a pure monopsonist with taste-based discrimination, Becker's argument completely breaks. The monopsonist can sustain any wage gap it likes because workers have no alternative. If the monopsonist prefers hiring men over women and is willing to pay a premium to do so (taste-based), the firm can keep this up indefinitely — there's no competitor to win over the workers the monopsonist is refusing to hire, so no competitive pressure emerges.


More realistically, most US labor markets aren't pure monopsonies but have varying degrees of concentration. In highly concentrated markets, discrimination can persist much longer than Becker's argument would predict. In competitive markets (think: big cities with many employers), competitive pressure does push against taste-based discrimination more effectively.


Implications for policy:


*Anti-discrimination enforcement matters more in concentrated markets*, because competition does less of the work. A region with one major employer needs legal enforcement more than a region with many competing employers — both because the monopsonist has more ability to discriminate and because the monopsonist faces less competitive pressure against discrimination.


*Labor market competition policy is part of anti-discrimination policy.* Breaking up monopsonistic employers, eliminating non-compete agreements that constrain worker mobility, and promoting competition in labor markets all reduce employers' ability to sustain discriminatory wage gaps. This is a direct link between Chapter 4's antitrust framework and Chapter 6's discrimination framework.


*The combination of discrimination and monopsony is especially bad.* A concentrated employer with discriminatory tastes can sustain large wage gaps that are invisible to competitive pressure. Addressing both problems together — enforcement against discrimination in concentrated markets, and enforcement against concentration in markets where discrimination is a concern — produces better outcomes than either intervention alone.


This framework helps explain why wage gaps have persisted longer in some industries and regions than in others. Where labor markets are more competitive, the Becker mechanism works more effectively and discrimination has declined faster. Where labor markets are more concentrated, discrimination persists longer and anti-discrimination law plays a larger role. The policy lever varies accordingly.


**Q2.** Consider the "motherhood penalty" — the finding that women's wages decline substantially after having children while men's wages often rise. Using the material from Section 6.4 (greedy jobs), explain this pattern. Then identify specific workplace policies that might reduce the motherhood penalty, and analyze which mechanisms in the framework each policy addresses.


*Solution.* Goldin's framework explains the motherhood penalty as follows.


Before children, gender wage gaps are small in most US occupations. Men and women with similar education and early-career experience earn similar amounts in their 20s. This has been measured extensively and is robust across countries with low fertility rates.


After a first child, labor supply and job preferences diverge significantly. Mothers on average work fewer hours, seek more flexibility, decline promotions that require extended travel or on-call time, and sometimes leave greedy jobs for less-greedy ones. Fathers' labor market behavior changes much less in aggregate — some research finds a "fatherhood premium" where fathers earn slightly more than equivalent childless men, possibly because of increased motivation or because of employer assumptions about reliability.


The result: in the same profession, mothers shift toward less-greedy job structures (or reduce hours) while fathers maintain their original structure. Because greedy jobs pay disproportionately more per hour than flexible jobs, the wage gap opens and widens as children grow.


This is a structural explanation — it's not primarily about employer discrimination against mothers (though that exists and adds to the gap), but about how the structure of jobs interacts with gendered patterns of household labor.


Policies that might reduce the motherhood penalty:


*Parental leave with use-it-or-lose-it father quotas.* Countries like Sweden, Norway, and Iceland have father-specific leave that mothers can't transfer to fathers. This causes fathers to take leave they otherwise wouldn't, shifting household labor patterns over time. Addresses Mechanism 3 (lifecycle differences from parenthood) and Mechanism 2 (occupational sorting driven by flexibility needs).


*Subsidized high-quality childcare.* Reduces the opportunity cost of mothers working full-time in greedy jobs. Addresses Mechanism 3 and indirectly Mechanism 2.


*Flexible work arrangements in high-paying professions.* If greedy jobs can be performed with remote work and flexible hours, the greediness decreases and the wage premium for full availability decreases. This directly addresses the structural source of the gap. Examples include recent expansion of remote consulting work, remote-friendly law firm models, and video-based medical consultation.


*Reduction of overtime wage premiums.* Controversial — the high wages for long hours reflect real productivity differences in some jobs — but reducing the structural reward for greediness could close the gap. Some European countries have this through taxation of high incomes.


*Mandatory transparency around gender gaps.* Requiring firms to publicly disclose gender wage gaps (as the UK and a few other jurisdictions now do) creates reputational pressure that can accelerate change. Addresses Mechanism 1 (within-job discrimination) more than Mechanisms 2-3.


*Anti-discrimination enforcement for pregnancy and caregiving status.* Closes one specific channel (employer-level motherhood penalty from direct discrimination). Addresses Mechanism 1.


My read on effectiveness: the structural approaches (reducing greediness, shifting household labor division, childcare access) have larger long-run potential than the enforcement-based approaches because the motherhood penalty is largely structural rather than discriminatory in origin. But the enforcement approaches are easier to implement and have their own justification. A combination across the board is probably better than any single intervention.


**Q3.** The chapter reports that audit studies find significant hiring discrimination — the same resume gets different callback rates based on a name's ethnic or racial signal. Yet some researchers argue that hiring discrimination is concentrated at a minority of firms (a recent study found discrimination heavily concentrated at roughly 25% of firms). Using the material from this chapter, explain why this concentration matters for policy. Would concentration change your priorities for policy responses? Why or why not?


*Solution.* If discrimination were uniform across the economy, we'd expect anti-discrimination policy to focus on general education, industry-wide standards, and economy-wide enforcement. The marginal benefit of enforcement at any given firm would be similar to enforcement at any other firm.


Concentration at a minority of firms changes the policy calculus significantly:


*Targeted enforcement becomes more effective.* If 25% of firms account for most of the discrimination, enforcement resources can be focused on identifying and penalizing that subset rather than spreading thinly across all firms. Statistical methods can flag firms with anomalous hiring patterns, and targeted audit studies can verify discrimination at flagged firms. Penalties should be substantial enough to change firm behavior (or force exit), and should be pitched to create strong incentives for internal anti-discrimination practices.


*Competitive pressure among non-discriminating firms works*. The 75% of firms that aren't substantially discriminating are capturing market share from the discriminating 25%. Becker's mechanism is operating, just more slowly than Becker predicted. Policy that accelerates the competitive pressure (e.g., public shaming, transparency requirements) can speed the process.


*The nature of discrimination matters.* If the discriminating 25% are concentrated in specific industries (say, sectors with few college-educated hiring managers, or sectors with pricing power that insulates from competition), the policy response should target those industries more intensively. If the discriminating firms are spread evenly across industries, the response is different.


*Firm culture and training matter.* Concentration at specific firms suggests that discrimination is more about firm-specific factors (leadership, HR practices, corporate culture) than about industry-wide norms. This pushes toward interventions that work at the firm level — required training, diversity reporting, audit requirements — rather than at the economy-wide level.


*Statistical discrimination vs. taste-based implications.* Concentration suggests that a significant component of discrimination is taste-based (which varies across firms) rather than purely statistical (which would apply uniformly). Interventions that make discrimination costly for discriminators (audit visibility, treble damages, reputational penalties) can be effective against taste-based discrimination in ways that wouldn't work for uniform statistical discrimination.


Would concentration change my priorities? Yes — toward targeted enforcement, firm-level accountability, and leveraging competitive pressure. A concentrated discriminator is more vulnerable to enforcement and market pressure than a diffuse discrimination equilibrium, so the policy landscape is more tractable than early literature sometimes suggested.


A complicating factor: concentration at a minority of firms may not be stable. If 25% of firms are discriminating and being punished by competitive forces, one might expect them to exit or reform over time. If instead they persist for decades, there may be some mechanism protecting them (captured customer base, concentrated political power in specific regions, limited competitive pressure for non-wage reasons). Understanding why the concentrated discriminators persist is important for designing effective interventions.


### Think Deeper


**Q1.** Most of the chapter treated discrimination as wage discrimination — women and minorities earning less for the same or similar work. But research increasingly shows that discrimination also manifests in access (who gets hired at all), promotion (who gets advanced), and assignment (what tasks people are given within firms). Should anti-discrimination policy treat these different manifestations of discrimination the same way, or do they require different interventions? Think about what evidence would distinguish the cases.


**Discussion:** The manifestations of discrimination are analytically distinct and require different policy approaches.


*Access discrimination* (hiring stage) is where most audit studies find evidence. Blind hiring, diverse interview panels, required minority candidate slates (the Rooney Rule), and standardized evaluation criteria all target this. The mechanism is typically that employers make initial screening decisions under conditions of significant information asymmetry, where biases — both taste-based and statistical — can operate. Reducing the information asymmetry or constraining the use of group signals addresses access discrimination.


*Promotion discrimination* operates within firms after initial hiring. The person is already hired, has accumulated performance data, and is being evaluated for advancement. Here, information asymmetry is lower — the employer has direct productivity data. Bias that persists at promotion stage is more likely taste-based (conscious or unconscious preference for certain demographic groups in leadership) than statistical (since the individual's performance is observable). Interventions include transparent promotion criteria, required documentation of promotion decisions, and diverse evaluation panels for leadership positions.


*Assignment discrimination* is the allocation of different work tasks within a role. Minority workers assigned to less-visible projects, female employees given more administrative tasks while male colleagues get client-facing work, low-status employees given routine work while high-status colleagues get development opportunities — these all reduce later career outcomes without directly affecting wages in the current role. Assignment discrimination is especially hard to detect and measure; most research has focused on wages, hiring, and promotion.


Evidence that distinguishes them:


For *access*, audit studies at the application stage are definitive — identical resumes, different callback rates. The evidence is robust.


For *promotion*, internal firm data on promotion rates, controlling for performance, can identify discrimination. Legal cases based on internal data (sometimes obtained through discovery in litigation) have produced the best evidence. These data aren't usually public.


For *assignment*, task-allocation data is rarely collected systematically. Qualitative evidence and case studies suggest substantial assignment discrimination, but quantitative evidence is harder to produce.


The implication: most discrimination research and policy focus on access (and secondarily wages), because those are measurable. Promotion and assignment discrimination are under-researched, potentially important, and harder to address through current policy tools. A comprehensive anti-discrimination agenda would push for more transparency on promotion rates and task allocation within firms, which would both generate data and create accountability for discrimination at those stages.


The effective policy responses vary by stage. Blind review helps access but doesn't help promotion (post-hire, the candidate is identified). Performance-based criteria help promotion but don't help access (they apply after hiring). Transparent assignment of tasks might help assignment but is hard to enforce without changing organizational culture. Different manifestations of discrimination need different interventions.


A deeper question the field is wrestling with: discrimination in access, promotion, and assignment are mutually reinforcing. If minority candidates face access discrimination at hiring, fewer enter the pipeline for promotion. Those that do enter face assignment discrimination that gives them less compelling records. At promotion review, they have weaker evidence than their counterparts, and even non-discriminating promotion committees may promote them at lower rates. The pattern is cumulative and multi-stage, so isolating any single stage for intervention may miss the compounding effect.


**Q2.** Thread A asks: what is the labor market the reader will actually enter? The chapter's analysis of discrimination is sobering — the Becker mechanism has worked only partially, significant wage gaps persist, and the gaps reflect multiple mechanisms rather than any single one. If you were advising a young person (of any gender or race) entering the labor market now, what specific advice would you give that's supported by this chapter's framework? Keep the advice practical and grounded in the evidence.


**Discussion:** A few pieces of practical advice the chapter's analysis supports:


*Research the gender/race wage gap in your specific field before deciding on a career.* Some fields have larger gaps than others. Fields with greedy-job structures (corporate law, investment banking, consulting) have larger gender gaps. Fields with transparent compensation (government, many large companies with published pay bands) tend to have smaller gaps. If you're considering a field with large gaps, know what you're getting into.


*Know the firm-level variation.* Discrimination is concentrated at a minority of firms in most sectors. Some firms pay fairly, promote fairly, and create inclusive cultures. Others don't. Research matters. Ask current employees (through networks, alumni connections, professional platforms) about pay transparency, promotion patterns, diversity of leadership, and parental leave utilization. The best signal is often whether mothers in leadership positions exist and seem to have thrived — if senior women at a firm mostly have male partners who handle childcare, the firm's culture probably isn't friendly to dual-career households.


*Negotiate starting salary and continue to benchmark over time.* Men on average negotiate more aggressively at initial hire and throughout their careers. Women who don't negotiate can fall behind through compounding over years. Evidence suggests negotiation is valuable, particularly at the start — a higher starting salary compounds through your career via percentage raises. Women should negotiate knowing that they may be evaluated more harshly than men for doing so (a well-documented phenomenon), but the benefits of negotiation outweigh the costs in most cases.


*Plan for greedy-job effects if you plan to have children.* If you're in a greedy-job profession, know that the transition to parenthood will be difficult and will likely affect your career trajectory. Think about whether you want to make the greedy-job commitments required for advancement, or whether you want a different career structure that's less demanding on availability. If you and a partner both plan to work, discuss the division of household labor explicitly and plan to revisit the discussion when children arrive.


*Use employer choice strategically.* Certain employers have better parental leave policies, more flexible work arrangements, and more inclusive cultures than others. Optimize your employer selection around these dimensions, not just salary. A firm with a 10% higher salary but no parental leave and high-pressure culture may leave you worse off than a firm with slightly lower pay but a better structure.


*Build out-of-work networks.* Much of career advancement runs through informal networks that can be exclusionary. Professional organizations, mentorship programs, alumni networks, and industry associations all create access to information and opportunities that don't flow through internal firm networks. Building these networks takes deliberate effort.


*Be patient with, but demanding of, policy change.* Anti-discrimination policy works imperfectly but does work. Support candidates and policies that address labor market structure (childcare, parental leave, remote work flexibility, anti-monopsony enforcement) even when the immediate effects feel small. Over decades, the cumulative effect is significant.


*Know your rights and use them.* If you experience specific instances of discrimination, know how to document them and how to access enforcement mechanisms. Federal and state agencies exist for this. Many workers don't know the process; documenting and reporting discrimination is valuable not just for individual remedy but for the larger accountability system.


*Choose negotiations about hours and flexibility as carefully as about pay.* If you have a partner and childcare obligations, flexibility is often worth more than salary. Firms that offer real flexibility (not just token policies) are more valuable than firms that offer high salaries but expect 60-hour weeks.


This advice isn't universally right — each individual's circumstances differ. But the chapter's framework gives a general structure for thinking about these choices. The underlying analytical tools (understanding the three mechanisms, knowing about greedy jobs, recognizing monopsony, etc.) let the reader make informed decisions about their own career in a labor market that has systematic features the simple marginal-product theory misses.


## Chapter Summary


This chapter examined the economics of discrimination and its role in the gender and racial wage gaps. Becker's classical theory predicted that competition should erode taste-based discrimination; empirically, it has done so only partially and imperfectly. Statistical discrimination provides an alternative mechanism that competition doesn't erode, because rational Bayesian inference using group priors produces similar predictions across competing firms.


Claudia Goldin's "greedy job" hypothesis explains a substantial portion of the remaining gender wage gap as occupational sorting driven by job-structure characteristics (availability, long hours, on-call time) that interact with gendered patterns of household labor. The transformation of pharmacy from independent to chain model — which reduced job greediness and substantially narrowed the gender pay gap in the profession (Goldin and Katz 2016) — is compelling descriptive evidence supporting Goldin's framework.


Racial wage gaps have different dynamics, with structural factors (residential segregation, educational disparities, generational wealth) contributing substantially beyond employer-level discrimination. Audit studies consistently find hiring discrimination concentrated at a minority of firms, suggesting taste-based components that enforcement can address.


For Thread A's running investigation: labor markets don't self-correct as cleanly as the Becker model suggested. Multiple mechanisms contribute to wage gaps (direct discrimination, statistical discrimination, occupational sorting, lifecycle differences, structural factors). Effective policy addresses multiple mechanisms simultaneously. And the combination of discrimination and labor market concentration (Chapter 7's topic) produces wage gaps larger and more persistent than either alone.


Looking ahead: Chapter 7 develops monopsony — the idea that employers often have wage-setting power — which explains much of the remaining labor-market puzzles (firm effects, productivity-wage gaps, minimum wage evidence). Chapter 7's framework will build on Chapter 5's deviations from the competitive model and Chapter 6's findings on persistent discrimination. Together with Chapter 8's analysis of education, they complete Thread A's first four-chapter arc on the basic structure of labor markets as they actually exist.

© Socratopia — socratopia.app← PreviousWhere Do Wages Come From? — Labor Demand and Wage-SettingNext →Monopsony — When Employers Have the Power•*The chapter ends on a sobering note: markets can discipline discrimination, but only under conditions that often don't hold. Which missing condition worries you most?

Download FreeSocratopia · No reading required · No language barrier