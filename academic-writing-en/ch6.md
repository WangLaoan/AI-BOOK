# Chapter 6: The Results Section


It is the summer after Mira's second year. Their introduction is drafted (Chapter 4). Their methods section has passed the colleague replication test (Chapter 5). The data are in: 312 policy documents coded, 24 interviews transcribed and analyzed, three years of municipal budget data extracted for each of the three cities.


Mira drafts a results section that runs to 4,800 words. Each finding gets its own paragraph. Each paragraph carefully describes the numerical or thematic result. Where there are patterns across cities, those patterns are described in long, careful prose. There are no tables and no figures.


Their advisor reads the section and writes back: *"Half of these paragraphs should be tables. The reader can't hold the comparison in their head when it's spread across four paragraphs."*


This is the deepest tension in results writing. Prose is good at narrative; data is bad at being narrated. The skilled results writer is constantly choosing — sentence by sentence — whether the next piece of evidence belongs in a table, a figure, or prose, and then writing prose that *guides the reader through* the data rather than *replacing* it.


This chapter is about that choice and the prose that surrounds it.


## 6.1 Vignette: When Prose Should Have Been a Table


Here is a paragraph from Mira's first-draft results section:


> *In Da Nang, the budget for adaptation infrastructure rose from 2.3 million USD in 2019 to 6.7 million USD in 2022, an increase of 191%. Operating expenditure for adaptation programs rose from 1.1 million USD to 1.8 million USD in the same period, an increase of 64%. In Cartagena, infrastructure budgets rose from 1.7 million USD to 4.2 million USD, an increase of 147%, while operating expenditure rose from 0.8 million USD to 1.1 million USD, an increase of 38%. In Casablanca, infrastructure budgets rose from 4.1 million USD to 5.3 million USD, an increase of 29%, while operating expenditure rose from 2.4 million USD to 2.9 million USD, an increase of 21%.*


Read it once. Now try to answer: which city showed the largest growth in operating expenditure? You probably had to read it again. Try again: which city's adaptation infrastructure budget started the highest? You had to count or compare. The prose is accurate; it is also nearly unreadable as comparison. Worse, even after careful reading, the *pattern* across cities is hard to see.


Here is the same data as a table:


| City | Infrastructure 2019 (M USD) | Infrastructure 2022 (M USD) | Growth | Operating 2019 (M USD) | Operating 2022 (M USD) | Growth |
|---|---|---|---|---|---|---|
| Da Nang | 2.3 | 6.7 | 191% | 1.1 | 1.8 | 64% |
| Cartagena | 1.7 | 4.2 | 147% | 0.8 | 1.1 | 38% |
| Casablanca | 4.1 | 5.3 | 29% | 2.4 | 2.9 | 21% |


And here is the prose that should *accompany* the table:


> *Across all three cities, infrastructure budgets grew faster than operating expenditure (Table 1) — a pattern consistent with the sequencing logic we develop in §5. The rate of infrastructure growth varied substantially: Da Nang and Cartagena nearly tripled their infrastructure spend, while Casablanca, starting from the highest 2019 base, grew its infrastructure budget by less than 30%. The asymmetric growth in Casablanca turns out to be central to the case-comparison in §4.3.*


The table carries the data. The prose carries the *interpretation* — what the data shows, what's surprising, what's coming next. This is the basic division of labor in a well-written results section, and Mira's first draft violated it by trying to make prose carry both jobs at once.


## 6.2 What Reviewers Look For in a Results Section


**Are the findings clearly presented?** Can the reader, on a careful first read, identify the key results? If the results are buried in prose, the answer is no.


**Are tables and figures used appropriately?** Are tables doing data work? Are figures doing pattern work? Is prose interpreting rather than replicating?


**Are claims appropriately calibrated to the data?** Hedging in results is generally light (the data are what they are) but interpretation language can creep in and overclaim. Reviewers will flag overclaims.


**Is there discipline between results and discussion?** A results section that interprets too aggressively is reaching into discussion territory. Some fields tolerate this (combined Results-and-Discussion); others insist on separation. The convention is venue-specific.


**Are statistical and methodological reporting standards met?** Different fields have specific norms — APA reporting standards, CONSORT for clinical trials, COREQ for qualitative reporting, PRISMA for systematic reviews. Reviewers in those fields expect compliance.


**Are negative or null results reported honestly?** Selective reporting is one of the integrity bright lines, and reviewers in pre-registration-aware fields are alert to it.


A results section that meets these expectations will not be the place a paper falls down. A results section that fails them will frustrate reviewers regardless of the strength of the underlying findings.


## 6.3 The Three Channels: Tables, Figures, Prose


A results section uses three channels to communicate. Each is good at a different kind of work, and the skilled writer assigns each piece of evidence to the channel where it works best.


### Tables


Tables are good at:


- **Side-by-side comparison** of multiple values across categories (the Da Nang/Cartagena/Casablanca example)
- **Precise values** that the reader may want to extract or verify
- **Multiple variables** for the same set of cases (a regression coefficients table; a descriptive statistics table)
- **Small numbers of comparisons** that benefit from precision


Tables are bad at:


- Showing **trends** or **shapes** in data (a figure does this better)
- Conveying **scale or magnitude** intuitively
- Communicating to readers who skim


A surprising fact, attributed to Edward Tufte: a single well-designed table can carry the work of three paragraphs. The corollary is that a poorly designed table can carry the work of zero paragraphs. The design rules for tables are easy to state and consistently violated:


- Use horizontal rules to separate header from body and to signal sub-sections; minimize vertical rules.
- Right-align numerical columns so that decimal points line up.
- Round to the precision the data support; don't report 3 decimal places when 1 is honest.
- Order rows by an analytical principle (size, alphabetical, comparison group), not by accident.
- Keep tables on a single page; if a table spans pages, the design has failed.
- Title tables informatively: not "Table 1: Results" but "Table 1: Adaptation budget changes across three mid-sized cities, 2019–2022."


### Figures


Figures are good at:


- **Trends over time** (a line chart of budget growth, year by year)
- **Distributions** (histograms, density plots)
- **Comparisons of patterns** rather than precise values (bar charts with adequate spacing)
- **Spatial relationships** (maps, network diagrams)
- **Communicating to skim readers** (a well-designed figure can carry the headline finding even if the prose isn't read)


Figures are bad at:


- **Precise values** (a reader cannot extract "6.7M USD" from a bar chart)
- **Many variables at once** (figures with too many lines, colors, or facets become noise)


The Tufte rules apply: maximize the data-ink ratio (every visual element should communicate data, not decorate); avoid 3D effects, rainbow palettes, and chartjunk; label directly rather than relying on legends where possible; and choose chart types that match the data structure.


For *this* book the design of figures matters less than the *decision to use* figures, because we are working in text-only Markdown and cannot include images. (A real paper version of this book would have many figures; the text edition relies on tables.) The principle that travels: when the finding is a *pattern* — a trend, a distribution, a comparative shape — a figure communicates better than prose.


### Prose


Prose is good at:


- **Interpretation** — what the data shows, what's surprising, what's important
- **Connecting findings to the introduction's questions** — answering "did we find what we set out to find?"
- **Framing what comes next** — pointing the reader toward the discussion
- **Handling exceptions, qualifications, and edge cases** that don't fit neatly in tables or figures


Prose is bad at:


- **Reporting many numbers in sequence** (the Mira example)
- **Showing comparison structure** (the table does this better)
- **Conveying patterns in distributions** (the figure does this better)


The prose in a results section should do interpretation, not data replication. A useful test: read each paragraph of your results section and ask, *"If the table and figure references were removed, would this paragraph still make sense?"* If yes, your prose is doing prose work. If no — if the paragraph collapses without the table — your prose is *replicating* table data and you should cut it.


### Definition: Showing Versus Telling in Academic Writing


In academic writing, **showing** means presenting evidence — data, examples, quotations — in a form that the reader can examine directly. **Telling** means stating a claim about that evidence in interpretive language. A well-written results section *shows* primarily, with prose that *tells* the reader what to look for in the showing.


In plain language: showing is the table, the figure, the quoted excerpt. Telling is the sentence that says *what the table demonstrates, what the figure reveals, what the excerpt illustrates.* New writers often *tell* without *showing* (assertions without evidence); experienced writers err in the opposite direction (showing without telling, leaving the reader to figure out the significance themselves). The right balance is to show liberally and tell precisely, with telling that points the reader at the part of the showing that matters.


### Common Misconception


A common misconception is that results sections should be neutral, uninterpreted, "just the facts." This is partly right (results should not over-interpret; that's discussion territory) and partly wrong (a completely uninterpreted results section is unreadable). Reviewers expect *signposting interpretation* — sentences that orient the reader to what each finding shows — without *theoretical interpretation* (which belongs in discussion).


The line is subtle but learnable. *"Across all three cities, infrastructure budgets grew faster than operating expenditure"* is signposting; it tells the reader what pattern is in the data. *"This pattern reflects the dominance of fiscal sequencing logics in mid-sized cities"* is theoretical interpretation; it goes beyond what the data shows to claim a *why*. Save the why for discussion.


## 6.4 The Six Moves Applied to Mira's Results


**Move 1 (genre/venue).** Same: research article, public-administration journal. Results sections in this venue typically run 1,500–2,500 words for mixed-methods comparative case studies, with substantial use of tables and figures. The three-paper read showed: 2–4 tables, 1–3 figures (where present), prose that signposts but does not interpret.


**Move 2 (structure).** Mira drafts the results structure: *6.1 Adaptation strategies adopted (organized by strategy type, with cross-case comparison table). 6.2 Budget patterns (with the budget-changes table from §6.1 of this chapter). 6.3 Institutional factors (with a comparative table of institutional features). 6.4 Cross-case patterns (synthesis prose, no new data).*


**Move 3 (calibration).** Voice: a mix of passive in describing data ("interviews indicated") and first-person plural in synthesis ("we observe that"). Hedging: minimal in describing what the data show; some in characterizing patterns (*"a pattern consistent with…"* rather than *"this proves…"*). Citation density: low — results sections are mostly self-contained.


**Move 4 (positioning).** Light positioning. Where Mira's findings echo or contradict prior work, this is *foreshadowed* in results (*"contrary to the megacity-focused literature, we observe…"*) and *developed* in discussion. The discipline between sections matters; reviewers in this venue dislike results sections that do extensive positioning.


**Move 5 (anticipated reviewer).** Predictable results objections: *"You're presenting the budget data without context — readers can't tell what those numbers mean against the cities' total budgets."* Fix: add a column for adaptation budget as a percent of total municipal budget. *"The comparison across cities elides differences in cost of living and currency."* Fix: report figures in PPP-adjusted dollars and note this in a footnote. *"You report the pattern but not the variance — how much does each city's adaptation strategy actually look like the cross-case pattern you're claiming?"* Fix: add disconfirming evidence and note its scope.


**Move 6 (AI).** Mira uses AI to: identify paragraphs that should be tables (the colleague-as-AI test); flag prose that drifts into theoretical interpretation; suggest table designs that compress multi-paragraph comparison. They do *not* use AI to generate findings. They check every number in every table against their source data.


The rewritten results section is 1,950 words, with three tables and a quotation block from interviews. The Da Nang/Cartagena/Casablanca budget paragraph from §6.1 of this chapter became a single sentence and a table.


## 6.5 Templates and Examples


**Opening a results section:**


> *"This section presents [findings] across [cases / conditions / time periods]. We organize the presentation around [organizing principle, often the research questions from §1]. Tables 1–[N] present [type of data]; Figures 1–[N] show [type of patterns]; the accompanying prose interprets the patterns and notes exceptions."*


This opener tells the reader the section's structure and the channel-assignment plan. It is short — three or four sentences — but it sets expectations.


**Introducing a table:**


> *"Table 1 reports [content] across [units]. [One sentence naming the headline pattern visible in the table.]"*


The table caption does the labeling work; the prose does the orienting work. Together they let the reader know what to look at and what they should see.


**Introducing a figure:**


> *"Figure 1 shows [shape/pattern] over [variable]. [One sentence naming the pattern.] Several features of the figure are worth noting: [feature 1]; [feature 2]; [exception, if any]."*


**Reporting a quantitative result with hedge calibration:**


> *"In the [model name] regression (Table N), [predictor] was significantly associated with [outcome] (β = [X], 95% CI [a, b], p = [value]). The magnitude — [interpret in real-world terms] — is consistent with [prior finding / theoretical expectation], though we note [limitation that affects interpretation]."*


**Reporting a qualitative finding:**


> *"A consistent theme across interviews was [theme]. Officials in all three cities described [pattern], often in language that emphasized [aspect]. One Da Nang official, for instance, characterized the situation this way: [quotation, with attribution to participant code or role, not name]. Variations on this theme appeared in [N] of [N] interviews; the principal exception was [city/case], where [contrasting pattern]."*


**Reporting a null or negative result:**


> *"We found no significant association between [predictor] and [outcome] (β = [X], 95% CI [a, b], p = [value]). The null result is informative because [why it matters — perhaps it contradicts prior findings, perhaps it suggests boundary conditions]. We discuss the interpretive significance in §[discussion section]."*


Null results are notoriously under-reported in academic publishing — a well-documented bias known as the *file-drawer problem*. Writing them up clearly and treating them as informative is good practice and contributes to the field's calibration.


## 6.6 Common Pitfalls


**Prose-as-table.** The most common: paragraph after paragraph reporting numbers that should be tables. Fix: scan each results paragraph and ask, "would this be clearer as a table?" When yes, make it a table.


**Table-as-prose.** The opposite: tables presented without orienting prose, leaving the reader to figure out what the table shows. Fix: every table needs a sentence telling the reader what to look at.


**The interpretation creep.** Results paragraphs drift into discussion language ("this finding suggests that the underlying mechanism is…"). Fix: discipline the prose to *signpost* the data without *theorizing* about it.


**The cherry-picked quotation.** A qualitative result is supported by a single vivid quote, with no indication of how representative the quote is. Fix: triangulate; report the prevalence of the theme; offer disconfirming examples where they exist.


**The null-result omission.** A planned analysis returned a null result and was quietly dropped. Fix: report the null. Hiding it is, in pre-registered work, scientific misconduct; in non-pre-registered work, it skews the literature.


**The under-reported variance.** Means are reported without distributions; central tendencies without spreads. Reviewers want to know not just *what* the average was but *how much variation* surrounded it. Fix: report SDs, ranges, IQRs, distributions, or — for qualitative work — the spread of perspectives.


**The cluttered figure.** A figure with seven lines, four colors, and a legend the reader has to consult repeatedly. Fix: redesign for clarity. Often the right move is to split one cluttered figure into two clean ones.


**The over-precise reporting.** Reporting four decimal places of precision when the underlying measurement supports two. Fix: round to the precision the data support; over-precision signals carelessness.


## 6.7 Scholar Profile: Edward Tufte and the Visual Display of Information


Edward Tufte (b. 1942) is a statistician, political scientist, and information designer whose 1983 book *The Visual Display of Quantitative Information* is the foundational modern text on data visualization. Tufte's central argument was that most graphical displays of data violate basic design principles — they include "chartjunk" (decorative elements that don't communicate data), they distort scale, they bury information in clutter — and that better design can dramatically improve a graphic's analytical power.


Tufte's principles include:


- **Maximize the data-ink ratio:** every drop of ink should communicate data, not decorate.
- **Avoid chartjunk:** 3D effects, gradient fills, decorative backgrounds — all of these usually subtract.
- **Show the data:** the reader's eye should be drawn to the data, not to the frame around it.
- **Tell the truth:** scales should be honest, distortions should be flagged.
- **Compare, compare, compare:** the most informative displays let the reader make explicit comparisons (small multiples, side-by-side panels).


A surprising fact often attributed to Tufte: *a single well-designed table can carry the work of three paragraphs.* The corollary, less often quoted: a poorly designed graphic can do worse than no graphic at all, because it actively misleads. The implication for academic writers is that table and figure design is not decoration — it is part of the argument. Time spent improving a figure is time spent improving the paper's persuasiveness.


A second surprising fact: Tufte's principles, developed long before the era of statistical software, anticipated many of the visualization choices that good packages now make by default. R's *ggplot2*, Python's *matplotlib*, and *seaborn* all default to layouts that respect Tufte principles. The bad figures in published papers in 2026 are usually bad because the writer overrode the defaults.


A third fact: Tufte's influence has reshaped not only academic figure design but also business intelligence dashboards, public health displays, and journalism. The COVID-19 era's case-rate trackers — the ones that worked, the ones we read every morning in 2020 — were direct descendants of Tufte's small-multiples and scatterplot approaches.


For graduate writers: every results section is a chance to apply Tufte's principles. Tables and figures that follow them will quietly increase a paper's clarity, citation rate, and influence. Tables and figures that violate them will quietly undermine an otherwise strong paper.


## 6.8 Reader's Manuscript Audit Prompt


Take the results section of your current manuscript. Perform the following audit:


**Find one paragraph that should be a table.** Read each paragraph and ask: *"Would this be clearer as a table?"* When you find a paragraph where the answer is unambiguously yes (the Da Nang/Cartagena/Casablanca paragraph in §6.1 is a paradigm case), redesign it.


The redesign has three parts:


1. **Build the table.** Sketch the rows, columns, and cell values on paper or in your editor. Title it informatively. Round to honest precision. Order rows by an analytical principle.


2. **Compress the prose.** Replace the paragraph(s) with one or two sentences that *introduce* the table and *signpost* what the reader should see in it.


3. **Compare.** Place the original prose paragraph and the new table-plus-sentences side by side. The new version should be shorter, faster to read, and easier to extract values from.


This is your fourth manuscript revision. Save the redesign as part of the portfolio.


A bonus: after the table-redesign, find one paragraph that does the *opposite* — a place where the writer states a conclusion without showing the data that supports it. Add a sentence or two of evidence, or note where the supporting evidence appears in a table elsewhere in the paper. Both kinds of revision — too-much-prose and too-little-evidence — sharpen the showing/telling balance.


## 6.9 Exercises


### Concept Check


**Q1.** What do tables, figures, and prose each do well, and what do they each do badly? Give one example of each in 1–2 sentences.


Hint
The three channels are unpacked in §6.3.


**Answer:** *Tables* do well at side-by-side comparison and precise values (e.g., the budget growth table in §6.1) and badly at trends, scale, and skim-readers. *Figures* do well at trends, distributions, comparisons of patterns, and skim-readers (e.g., a line chart of budget growth over time) and badly at precise values and many variables at once. *Prose* does well at interpretation, connecting findings to introduction questions, and framing what comes next, and badly at reporting many numbers in sequence and showing comparison structure.


**Q2.** What is the difference between *signposting interpretation* and *theoretical interpretation* in a results section?


**Answer:** *Signposting interpretation* tells the reader what pattern is visible in the data (*"infrastructure budgets grew faster than operating expenditure"*). *Theoretical interpretation* claims a *why* — the underlying mechanism, the broader meaning, the connection to theory. Signposting belongs in results; theoretical interpretation belongs in discussion. The line is subtle but learnable; reviewers will flag results sections that drift into theoretical interpretation.


**Q3.** What is the *file-drawer problem*, and how does responsible results-writing address it?


**Answer:** The file-drawer problem is the under-reporting of null or negative results in published papers, which skews the literature toward positive findings (because null results are quietly dropped — left in the file drawer). Responsible results writing addresses it by reporting null and negative results clearly, with the same care as positive results, and treating them as informative — particularly when they contradict prior work or suggest boundary conditions on a finding.


**Q4.** Name three Tufte design principles for tables and figures.


**Answer:** From §6.7: (1) maximize the data-ink ratio (every visual element communicates data); (2) avoid chartjunk (3D effects, decorative gradients, etc.); (3) show the data (the reader's eye should be drawn to the data, not the frame); (4) tell the truth (scales should be honest); (5) compare, compare, compare (use small multiples and side-by-side panels). Any three are correct.


### Application Problems


**Q1.** Take the Mira budget paragraph from §6.1 and redesign it. Build the table (you may use the one in §6.1 or design your own). Then write the prose that should accompany the table. The total word count of prose-plus-table should be substantially less than the original paragraph.


Hint
The §6.1 example shows one possible redesign. Try producing your own variant — different prose, perhaps a different ordering of table rows.


**Answer:** A successful response will produce a table that compresses the data and a prose section of 1–3 sentences that introduces and signposts the table. The most common improvements over the §6.1 example: ordering rows by an analytical principle (largest growth first; or by region) rather than the original order; adding a column for adaptation budget as a percent of total municipal budget (which addresses the reviewer objection from §6.4); separating infrastructure and operating into two tables if the comparison would be clearer that way.


**Q2.** Take a results section from a paper of your own. Find one paragraph that should be a table and redesign it. (This is the audit prompt from §6.8 applied to your own work.) Submit the original paragraph, the table, the new prose, and a 100-word reflection on what changed.


**Answer:** *Answers will vary.* A successful response will (a) accurately identify a prose-as-table paragraph, (b) produce a clear, well-titled table with rows ordered by an analytical principle, (c) write 1–3 sentences of accompanying prose that introduces and signposts, and (d) reflect on the change. The most useful reflections often note that the redesign exposed a *weakness in the underlying analysis* — e.g., that the writer realized one of the comparison categories was incoherent only when forced to align it as a table column.


**Sample Response (a prose-as-table paragraph from Mira's earlier draft, redesigned):** *Original paragraph (95 words): "Across the three cities, infrastructure budgets grew differently. In Da Nang the infrastructure budget rose from 12.4% of municipal expenditure in 2018 to 18.7% in 2023, while in Cartagena it grew from 9.8% to 14.2% over the same period, and in Casablanca it rose from 11.1% to 16.3%. Operating expenditure as a share of total budget fell from 64% to 58% in Da Nang, from 71% to 67% in Cartagena, and from 68% to 62% in Casablanca. The pattern is consistent across the three cases."* *Redesign (52 words of prose plus a 4-row table):*


> *Across all three cities, infrastructure spending grew faster than operating expenditure between 2018 and 2023 (Table 1). The pattern is consistent across regional contexts.*


> *Table 1. Budget composition, 2018 → 2023.*


> | City | Infrastructure (% of budget) | Operating (% of budget) |
|---|---|---|
| Da Nang | 12.4 → 18.7 | 64 → 58 |
| Cartagena | 9.8 → 14.2 | 71 → 67 |
| Casablanca | 11.1 → 16.3 | 68 → 62 |


*Reflection: total word count drops from 95 to 52, but the more important change is *legibility* — the reader can scan the table in three seconds and see the pattern, where the prose required reading three sentences and holding twelve numbers in working memory. The redesign also exposed an analytical weakness: the original paragraph implied uniformity ("the pattern is consistent") but the table makes visible that Cartagena's shift is smaller than the other two — a fact the prose smoothed away.*


**Q3.** Read the results section of two papers in your field — one heavily quantitative, one heavily qualitative. For each, characterize the channel-assignment: what does the writer use tables for, figures for, and prose for? Where does the assignment work? Where could it be improved? Write 250 words.


**Answer:** *Answers will vary.* Typical findings: heavily quantitative papers often use tables for descriptive statistics and regression coefficients, figures for marginal effects or interaction patterns, and prose for interpretation. Heavily qualitative papers often use prose for theme presentation, with tables (when present) used for participant characteristics or theme prevalence, and figures (rare) used for conceptual diagrams. Common improvement opportunities: quantitative papers often have figures that should be tables (when precise values matter) or tables that should be figures (when the headline finding is a pattern); qualitative papers often have over-long quotation paragraphs that could be compressed by tabulating themes.


**Q4.** Find a published null result in your field — ideally one that contradicts a previously published positive finding. How is the null result framed in the results section? Does the writer treat it as informative? Compare to a paper in your field that contains a positive result and consider: do the two results sections receive equal care? Write 250 words. (Connection to Chapter 5: pre-registration norms have begun to require null results to be reported as carefully as positive ones.)


**Answer:** *Answers will vary.* A typical successful response notes that null results in well-pre-registered work are increasingly reported with care equal to positive results (this is one of the post-replication-crisis reforms working). In non-pre-registered fields the asymmetry remains: null results often appear briefly, in supplementary tables, or are folded into discussion as caveats. The exercise teaches that the file-drawer problem is partly a writing problem — the technology of equal-care reporting exists; whether writers use it is a discipline question.


### Think Deeper


**Q1.** The chapter argues that signposting interpretation belongs in results, theoretical interpretation in discussion. Some venues — notably *Nature*, *Science*, and high-impact disciplinary journals with combined Results-and-Discussion sections — collapse the distinction. Where is the discipline between sections valuable, and where is it bureaucratic? Develop a position in 250–400 words.


**Discussion:** The discipline is valuable when it forces the writer to *show before telling* — to present the evidence clearly before claiming what it means. It is bureaucratic when it forces artificial separation between findings that genuinely belong together (e.g., a result whose interpretation is part of how the result was generated). Combined Results-and-Discussion sections work best for short papers with single tightly integrated findings; they work less well for long mixed-methods papers where the reader needs to absorb the data before being asked to interpret it. The most useful diagnostic: even in combined sections, the *order* matters — show first, interpret second, even within a paragraph. The discipline is partly about word order and partly about section labels; the word order matters more.


**Q2.** Tufte's principles were developed for static print. AI-era tools now generate interactive visualizations, animated explanations, and figure variants on demand. How might Tufte's principles need to evolve? Sketch your view in 250 words.


**Discussion:** Tufte's core principles (data-ink ratio, no chartjunk, comparison, honesty) translate well to interactive media. The principle of *small multiples* — showing many panels of the same chart type for comparison — is enhanced by interactive media (the reader can flip through panels). The principle of *avoid chartjunk* arguably tightens (interactive elements that don't communicate data are new chartjunk). New principles may emerge: *the static state must be informative* (so that screenshots and prints carry the message); *interactivity must be discoverable* (the reader shouldn't have to hunt for affordances); *animation must serve comparison* (animated chart transitions can both clarify and confuse). The principles of clarity and honesty don't change; the surface area to apply them grows. (Connection forward to Chapter 14: AI-generated visualizations need the same Tufte audit as human-generated ones, often more.)


**Q3.** The chapter says that "the line between *signposting* and *theoretical interpretation* is subtle but learnable." Some critics argue this line is *artificial* — that the choice of what to signpost is already an interpretive choice. How do you weigh the convention's value against the critic's point? Develop a position in 250–400 words.


**Discussion:** Both views are right. The choice of what to signpost is interpretive (deciding to highlight the budget growth pattern over, say, the year-to-year variance is a choice that frames what the reader sees). But this kind of *low-level* interpretation is unavoidable; even pure tables embed interpretive choices about what to include and how to organize. The convention is preserving a higher-level distinction: between *what the data shows* (low-level interpretation that is also accountable to the data directly) and *what the data means* (theoretical interpretation that requires the additional step of connecting findings to theory and prior work). The distinction is real, even if the line is fuzzy. Most reviewers can distinguish a results paragraph that drifts into discussion from one that doesn't, even if they can't articulate the exact rule. Skilled writers internalize the rule by reading a lot of well-written results sections in their venue and noticing where their drafts diverge. (Connection to Chapter 1's foreign-language thesis: the convention is one of the unwritten rules best learned by extensive reading.)


## Chapter Summary


The results section uses three channels — tables, figures, and prose — to communicate findings. Each channel is good at different work, and the skilled writer assigns each piece of evidence to the channel where it works best: tables for side-by-side comparison and precise values, figures for patterns and trends and skim-readers, prose for interpretation and signposting. The most common failure is *prose-as-table* — paragraphs that report multiple numbers in sequence when a table would communicate them better.


This chapter laid out the channel assignments (§6.3), applied the six moves to Mira's results (§6.4), offered templates for opening, table introduction, figure introduction, quantitative reporting, qualitative reporting, and null-result reporting (§6.5), eight common pitfalls (§6.6), and the contribution of Edward Tufte to the design of tables and figures (§6.7). The manuscript audit prompt (§6.8) added a fourth revision to your portfolio: a prose-to-table redesign.


Results sit at the center of the empirical paper. The introduction (Chapter 4) promised a contribution; the methods (Chapter 5) made it replicable; the results show what was found; the discussion (Chapter 7) interprets what it means. The discipline of *signpost before interpret* — showing what is in the data before claiming what it means — is the structural backbone of this chain.


In Chapter 7 we turn to the **discussion section**, where the interpretive work that results held back finally happens. Mira will write a discussion next, and we will see whether they can stay calibrated — neither overclaiming the meaning of their findings nor under-claiming what they have honestly shown.


> *Show what is in the data. Tell the reader what to look at. Save the meaning for later. Results discipline is the difference between a paper that earns its discussion and a paper that has skipped its results.*


© Socratopia — socratopia.app← PreviousThe Methods SectionNext →The Discussion Section•*This chapter hands you a new revision assignment — find a paragraph that should have been a table and actually rebuild it. Want to open your own draft and try the prose-to-table redesign now?

Download FreeSocratopia · No reading required · No language barrier