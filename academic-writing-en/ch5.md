# Chapter 5: The Methods Section


It is the spring of Mira's second year. The introduction we admired in Chapter 4 is now followed by a draft methods section. Mira has chosen a mixed-methods design for the comparative study of Da Nang, Cartagena, and Casablanca: archival analysis of policy documents, semi-structured interviews with 24 city officials and civil-society leaders (8 per city), and budget-data extraction from publicly available municipal financial reports.


They write a 600-word methods section that says, essentially: *"We collected policy documents and budget data from each city. We conducted interviews with relevant stakeholders. We coded the data thematically. The analysis was conducted using standard qualitative methods."*


Their advisor returns it with a single comment: *"Could anyone read this and replicate the study?"*


Mira sits with the question. They could not, themselves, read the section and replicate the study. They know what they did because they did it. But the section as written assumes a reader who already knows. That assumption is the deepest failure mode in methods writing, and it is the focus of this chapter.


## 5.1 Vignette: The Replication Test


In 2015 a large multi-team project — the Open Science Collaboration — attempted to replicate 100 published findings in psychology. The headline result was that only about 36% of the original findings were clearly replicated (Open Science Collaboration, *Science* 2015). The headline shocked the field. A quieter finding from the same project shocked methods writers: when the replication teams sat down to design their replications, a substantial share of the original methods sections — reported in the project's documentation and follow-up papers as roughly half or more — were judged insufficient to enable replication without contacting the original authors. Exact proportions varied by replication team and study; the directional finding has held up across follow-up reviews.


Read that again. More than half of the published methods sections in a major area of psychology were too thin to support the basic scientific procedure of "another researcher does what you did and sees what happens."


This is not a problem unique to psychology. Surveys in cognate fields (economics, sociology, parts of biology) have found similar patterns, often with the diagnosis that authors omit the small details — instrument calibration, randomization procedures, exclusion criteria, software versions — that turn out to matter. The methods section, in other words, is a place where the published norms of academic writing have been falling short of the published norms of academic *science*.


This chapter is about how to write a methods section that meets the science norm. It is about replicability — what it means, what it requires from prose, and why it is worth the extra paragraphs.


## 5.2 What Reviewers Look For in a Methods Section


Methods reviewers (and methods sections of any reviewer's read) ask a tight, predictable set of questions:


**Is this replicable?** Could a competent researcher in the same field, reading only this section, plan and execute a replication?


**Are the design choices justified?** Why this method and not an alternative? Why this sample and not a different one? Why this measurement instrument?


**Are the design choices appropriate?** Even if justified, are they actually fit for the question? A method can be defended for the wrong question.


**Are limitations acknowledged?** Methods sections that pretend to have no limitations get marked down. Calibrated methods sections name them.


**Are pre-specified procedures followed?** In fields with pre-registration norms, the methods section must align with the pre-registered protocol or explain deviations.


**Is the section the right length?** Too short suggests under-reporting; too long suggests inability to organize. Length norms vary by field; the three-paper read (Chapter 2) is your guide.


If your methods section answers these questions affirmatively, methods review is rarely the place where the paper falls down. If it doesn't, the paper is at risk regardless of how strong the contribution.


## 5.3 The Conventions of Methods Writing


Methods writing has its own register, and the register is consistent across most empirical fields with a few well-known variations.


### Voice and tense


The dominant convention is **passive voice in past tense.** *"Samples were prepared as follows."* *"Interviews were conducted in the participants' first language."* The passive voice removes the agent (the researcher) and emphasizes the procedure. This is the convention because methods are about the procedure, not about who performed it.


This convention has been challenged in recent decades. Many fields now accept first-person plural active voice for methods: *"We prepared samples as follows."* *"We conducted interviews in the participants' first language."* The shift is partly stylistic (active voice is often clearer) and partly political (passive voice was sometimes used to obscure researcher agency in ways that were criticized). Both conventions are now considered acceptable in most fields; the choice is largely venue-specific. The three-paper read tells you which to use.


What is *not* acceptable in most fields is mixing voices arbitrarily within the methods section. Pick one and stay with it.


### Level of detail


The level of detail required varies by method and by field. Some heuristics that travel:


- Anything a competent reader could reasonably get wrong if not specified, *should be specified*. Examples: the version of statistical software, the random seed used for randomization, the wording of survey questions, the inclusion and exclusion criteria for samples.
- Anything that a competent reader would know without being told *can be omitted*. Examples: the basic meaning of standard statistical tests in your field, the operating principles of standard equipment.
- The line between these two depends on the field. A chemistry paper does not need to explain how a mass spectrometer works; an interdisciplinary paper might.


### Structural conventions


Methods sections typically use sub-headings to organize the work. Common patterns:


- *Sample / Participants / Data sources*
- *Materials / Instruments*
- *Procedure*
- *Analysis*


For mixed-methods or multi-study papers, the structure usually nests: *Study 1 — Sample, Procedure, Analysis. Study 2 — Sample, Procedure, Analysis.*


For qualitative work, the structure often includes: *Setting, Participant selection, Data collection, Coding and analysis, Reflexivity statement.*


For computational work, the structure typically includes: *Data, Code, Computational environment, Analysis pipeline, Reproducibility statement.*


The structure should be discoverable on a skim. A reader should be able to scan your sub-headings and immediately answer the question: *what kind of study is this?*


### Definition: Replicability


In methods writing, **replicability** is the property that a competent researcher in the same field, reading only the methods section, could plan and execute a study following the same procedures and obtain analogous results, modulo the inherent variability of the phenomenon under study.


In plain language: replicability is not a guarantee that a replication will produce the same numerical result. It is a guarantee that a replication is *possible to attempt* — that the methods section provides enough information to design the replication. The phrase "modulo the inherent variability of the phenomenon" matters: in many fields (psychology, social science, parts of biology), replications do not produce identical results, and this is consistent with replicable methods. Replicability is an *enabling* property, not an outcome guarantee.


This distinction matters because the replication crisis has sometimes been read as "if methods sections were better, all studies would replicate." That is wrong. Better methods sections enable replication attempts; whether replications succeed depends on the underlying science. But without replicable methods sections, the attempts can't happen, and the science can't self-correct.


### Common Misconception


A common misconception is that a *brief* methods section is a *sophisticated* methods section — that experienced writers in the field can rely on shared assumptions to compress procedure into a few paragraphs. In practice, brevity in methods is much more often a sign of carelessness than sophistication. The senior reviewers who would understand a brief section are also the reviewers most likely to flag the brevity as inadequate, because they know what details are missing.


The fix: when in doubt, include the detail. Methods sections are not the place for stylistic compression. The genre rewards completeness.


## 5.4 The Six Moves Applied to Mira's Methods


Mira sits down with their advisor again to plan a methods rewrite.


**Move 1 (genre/venue).** Same as Chapter 4: research article, public-administration journal. Methods sections in this venue typically run 1,200–2,000 words for mixed-methods comparative case studies, with sub-headings for case selection, data sources, and analysis.


**Move 2 (structure).** They draft the structure first, before any prose: *5.1 Case selection rationale. 5.2 Data sources (5.2.1 Policy documents; 5.2.2 Interviews; 5.2.3 Budget data). 5.3 Analytic approach (5.3.1 Document coding; 5.3.2 Interview analysis; 5.3.3 Cross-case synthesis). 5.4 Limitations.*


**Move 3 (calibration).** Voice: third-person passive ("documents were collected") for the data-collection sub-sections, first-person plural active ("we coded the documents thematically") for the analytical sub-sections. Citation density: low; methods sections cite only specific instruments, prior protocols followed, or coding frameworks adopted. Hedging: minimal in describing what was done; appropriate in §5.4 limitations.


**Move 4 (positioning).** Methods sections position the work indirectly. By naming the protocols followed (e.g., a published interview-coding scheme), the writer signals adherence to disciplinary best practice. By justifying case selection against alternatives, the writer signals awareness of the design space.


**Move 5 (anticipated reviewer).** Predictable methods objections: *"Why these three cities?"* (defended in §5.1 case selection); *"How representative is your interview sample?"* (defended in §5.2.2, with explicit acknowledgment that it is not statistically representative but theoretically purposive); *"Are your codes reliable?"* (defended in §5.3.1 with inter-coder reliability statistics from a double-coded subset); *"Aren't budget data noisy across countries?"* (defended in §5.2.3 with notes on cross-country comparability adjustments and acknowledgment of residual noise in §5.4).


**Move 6 (AI).** Mira uses AI to: draft methods boilerplate based on their bullet-point notes; flag passive/active voice mixing; check whether their description of an interview protocol is detailed enough to enable replication ("Reading only this paragraph, what would you need to know to replicate the interview procedure?"). They do *not* use AI to invent procedures they did not perform.


The rewritten methods section is 1,650 words. It includes inter-coder reliability statistics, the full interview protocol in an appendix, the budget-comparability adjustment formula, and a clearly stated limitations paragraph.


## 5.5 Templates and Examples


Templates rarely transfer well across methods (a quantitative regression methods section looks nothing like a qualitative case-study methods section), but a few sentence-level patterns travel.


**Sample/Participants:**


> *"The sample comprised [N] participants (M_age = [X], SD = [Y]; [demographic breakdown]). Participants were recruited from [source] using [method]. The sample size was determined by [power analysis / theoretical saturation / availability], yielding [N], which provides [adequate power for / theoretical saturation across / coverage of] the dimensions of interest."*


**Procedure:**


> *"Each participant completed [tasks/interview/protocol] in a single [duration] session. The procedure was as follows. First, [step 1 with relevant detail]. Second, [step 2]. Third, [step 3]. The full protocol is available as supplementary material."*


**Analysis (qualitative):**


> *"Documents were imported into [software]. Initial coding followed an inductive approach informed by [framework]. After [N] documents had been coded, the codebook was reviewed and refined; [N1] codes were merged, [N2] new codes were added, and the earlier coded material was re-coded against the revised codebook. Inter-coder reliability was assessed on a 20% double-coded subset, yielding [κ = X]."*


**Analysis (quantitative):**


> *"Statistical analyses were conducted in [software, version]. We modeled [outcome] using [model type] with [predictors] and [random effects / clustering structure]. Coefficients are reported with [95% confidence intervals / standard errors]. All tests are two-tailed with α = .05. Code and data for replication are available at [repository]."*


**Limitations within methods (vs. in discussion):**


> *"The methods we describe here have several limitations. First, [limitation 1, briefly stated]. Second, [limitation 2]. We address the implications of these limitations for our findings in §[discussion section number]."*


Templates are starting points, not finished prose. The art is in the detail you fill in.


### A Lab-Science Worked Example


Mira's worked example is a qualitative-comparative study in policy. To make the contrast with a very different methodological tradition concrete, here is a brief sketch of what the same six-move planning produces for a transcriptomics study examining how mouse hippocampal neurons respond to chronic stress.


**Move 1 (genre/venue).** A high-impact biology journal whose methods sections run 800–1,500 words, organized as continuous prose under sub-headings (no numbered sub-sections), with substantial detail on reagents, instruments, and analysis pipelines.


**Move 2 (structure).** *Animals. Stress paradigm. Tissue collection. RNA extraction and quality control. Library preparation and sequencing. Read alignment and gene quantification. Differential expression analysis. Pathway enrichment. Statistical thresholds.*


**Move 3 (calibration).** Voice: third-person passive throughout (a near-universal convention in molecular biology). Hedging: minimal in describing what was done; reserved for limitations. Citation density: moderate, anchored to specific reagents (kit names with manufacturer and catalog) and analysis tools (with version numbers).


**Move 4 (positioning).** Implicit. Citing the originating publication of the chronic-stress paradigm signals lineage; citing the established alignment software signals adherence to community-standard pipelines. Deviation from a standard pipeline is itself a positioning move that requires explicit defense.


**Move 5 (anticipated reviewer).** Predictable methods objections: *"Was the sample size adequate?"* (defended via a power calculation); *"How were batch effects controlled?"* (defended via randomization across sequencing lanes and inclusion of batch as a covariate); *"Were technical replicates pooled or treated independently?"* (specified explicitly).


**Move 6 (AI).** AI is used to draft boilerplate around well-known kits and instruments (where the description follows manufacturer specs that the writer verifies), to flag passive/active voice drift, and to audit replicability ("Reading only this paragraph, can a postdoc set up the sequencing run?"). AI is *not* used to generate the analysis pipeline or the parameter choices; those reflect writer judgment about the specific data.


A short excerpt from the resulting methods (illustrative; details fictionalized to avoid implying any real study):


> *Adult male C57BL/6J mice (n = 24, age 10–12 weeks) were obtained from a commercial supplier and acclimatized for 7 days under standard housing (12:12 light–dark cycle; food and water ad libitum). Mice were randomly assigned to chronic restraint stress (n = 12) or control (n = 12) groups. Restraint was administered for 2 h per day for 21 consecutive days, following the established paradigm cited above. Following the final session, mice were sacrificed by rapid decapitation, hippocampi were dissected on ice, and tissue was flash-frozen in liquid nitrogen and stored at −80 °C until RNA extraction. Total RNA was extracted using the RNeasy Mini Kit (Qiagen, cat. no. 74104) following the manufacturer's protocol; integrity was assessed on an Agilent Bioanalyzer with RIN ≥ 8.0 required for inclusion. Libraries were prepared with the TruSeq Stranded mRNA kit (Illumina) and sequenced on a NovaSeq 6000 (paired-end, 150 bp) to ~30 million read pairs per sample. Reads were aligned to the GRCm39 mouse reference genome with STAR (v2.7.10) at default parameters; gene-level counts were obtained with featureCounts (v2.0.3). Differential expression was tested in DESeq2 (v1.40) with treatment group as the predictor and sequencing batch as a covariate. Genes with adjusted p &#x3C; 0.05 (Benjamini–Hochberg) and |log2 fold change| > 0.5 were considered differentially expressed.*


Three contrasts with Mira's qualitative methods are worth noticing. First, the *replication question* applies in a different form: a lab scientist asks not "could a colleague plan a replication?" but "could a competent postdoc rerun this in two weeks given the kit catalog and code?" Second, the citation pattern is dense around *tools* (kits, software, parameter defaults) rather than around *frameworks*. Third, limitations belong almost entirely in the discussion, not the methods; the methods section is closer to a recipe than to an argument.


The shared move-structure, however, is the same. The moves travel across methodological traditions; the surface conventions do not.


## 5.6 Common Pitfalls


**The under-specified methods section.** The most common failure: too brief, too high-level, omits the small details that turn out to matter. Fix: ask yourself the replication question — *could a competent reader plan a replication from this alone?* — and add detail until the answer is yes.


**The wrong-detail methods section.** The section is long but spends its words on the wrong things — extensive justification for well-established choices, light treatment of the unusual choices that actually need defense. Fix: lavish detail on the design choices that are unusual, brief on the ones that are conventional.


**The buried decision.** A consequential design choice (e.g., how outliers were handled) is buried in a sub-clause halfway through a paragraph. Reviewers can miss it; readers do miss it; the choice can later be challenged as "not transparent." Fix: surface consequential decisions in their own sentences, often their own paragraphs.


**The unjustified deviation.** The writer deviates from a standard procedure (e.g., uses a non-standard statistical test) without explaining why. Reviewers will assume the deviation was a mistake or convenience. Fix: justify any deviation explicitly, briefly, and with a citation when possible.


**The voice mismatch.** Some paragraphs in passive voice, others in active, with no clear pattern. Fix: pick one voice (or one principled mixing scheme) and stay with it.


**The limitations-as-decoration.** The section ends with three sentences of generic limitations ("our sample is small; future research is needed") that don't actually engage the specific limits of the design. Fix: name the specific limitations, not the generic ones; tie each to its implication.


**The pre-registration mismatch.** In fields with pre-registration norms, the methods section quietly diverges from the pre-registered protocol without flagging the divergence. This is a serious integrity issue and reviewers in pre-registration-aware fields will catch it. Fix: flag any deviation explicitly, with reasoning.


## 5.7 Scholar Profile: The Open Science Collaboration and the Methods-Replicability Diagnosis


In 2011, a small group of psychologists led by Brian Nosek launched what became the **Open Science Collaboration** — a multi-team, multi-institution effort to test how well published findings in psychology could be replicated. The headline result of their first major report (2015) — that only about 36% of 100 attempted replications produced clearly significant results in the same direction as the original — touched off the most consequential methodological debate in social science of the 21st century.


A surprising fact, less reported but more relevant for methods writers: in the course of preparing replications, the project teams documented that **more than half of the original methods sections were judged insufficient to enable replication without further information from the original authors.** The diagnosis spanned much of the discipline: missing inclusion criteria, missing instrument wordings, missing analysis decisions, missing software details. The replication crisis was not only a crisis of findings; it was, partly, a crisis of *methods writing*.


The Open Science Collaboration's broader contribution has been to make methods writing one of the central pressure points of post-replication-crisis science. Pre-registration norms have spread (across psychology, large parts of medicine, parts of economics). Open data and open code requirements have spread. *Registered Reports*, in which a journal accepts a paper based on its methods section *before* the data are collected, have become a small but growing genre. All of these reforms put the methods section under tighter scrutiny than it was under in 2010.


For graduate students entering empirical fields in 2026, the implication is direct: methods writing is no longer a routine compression exercise. It is a high-scrutiny, integrity-relevant section of every paper. The Open Science Collaboration's quieter finding — that under-specified methods sections are pervasive — is the warning. Write methods sections that pass the replication test.


A second surprising fact: replication rates vary substantially by sub-discipline within psychology, and one of the strongest predictors of higher replication rates is *fuller methods reporting in the original paper*. Methods writing isn't merely a record of what you did; it predicts whether your finding will survive the next decade's scrutiny.


## 5.8 Reader's Manuscript Audit Prompt


Take the methods section of your current manuscript. Identify a colleague — ideally someone in your subfield but not on your project — and run the following test:


**The replication question.** Hand them only your methods section (no introduction, no discussion). Ask: *"Could you, reading only this section, plan a replication of the study?"* Listen to their answer.


If they can plan a replication unambiguously, your methods section is doing its job.


If they have questions, list them. For each question, decide: should the answer be in the methods section, in supplementary material, or in an appendix? Add the missing information to the appropriate place.


If they cannot plan a replication, you have a substantial revision ahead. Begin with the most consequential gaps (the ones that would change a replication's results) and work outward.


This is your third manuscript revision. Save the colleague's question list as part of the portfolio.


(If you don't have a colleague available, a useful substitute is to read your methods section *yourself* with a six-month delay. If you cannot remember from the prose what software you used or how a coding decision was made, the prose hasn't recorded it.)


## 5.9 Exercises


### Concept Check


**Q1.** What is *replicability*, as the chapter has defined it, and how does it differ from "guaranteed identical results"?


Hint
The Definition box in §5.3 names replicability and the distinction.


**Answer:** Replicability is the property that a competent researcher in the same field, reading only the methods section, could plan and execute a study following the same procedures and obtain analogous results, modulo the inherent variability of the phenomenon. It differs from "guaranteed identical results" because in many fields replications routinely produce different numerical outcomes — replicability is about *enabling the attempt*, not guaranteeing the outcome.


**Q2.** Name three details that, per the chapter's heuristic, *should always be specified* in a methods section.


**Answer:** Anything a competent reader could reasonably get wrong if not specified — examples include the version of statistical software, the random seed used for randomization, the exact wording of survey questions, the inclusion and exclusion criteria for samples, and the calibration of instruments. Any three of these are correct.


**Q3.** What is the dominant voice convention in methods writing, and what is the now-accepted alternative?


**Answer:** The dominant convention is third-person passive past tense ("samples were prepared as follows"). The now-accepted alternative is first-person plural active voice ("we prepared samples as follows"). Both are acceptable in most fields; the choice is venue-specific. What is *not* acceptable is mixing voices arbitrarily within the methods section.


**Q4.** What was the surprising methods-writing finding from the Open Science Collaboration's 2015 report, and why does it matter for graduate writers?


**Answer:** That more than half of the original methods sections in the 100 papers being replicated were judged insufficient to enable replication without contacting the original authors. It matters because it shows that under-specified methods writing is pervasive in published work, that the field is now scrutinizing methods sections more closely than it once did (with pre-registration, open data, registered reports), and that graduate writers must aim higher than the historical norm — methods writing is integrity-relevant, not routine compression.


### Application Problems


**Q1.** Take the methods section from a paper of your own. Identify three specific decisions that are *under-specified* — places where a competent reader could not, from the prose alone, replicate the choice. For each, write the additional sentence(s) that would specify it.


Hint
Common under-specifications: software version, random seed, exact survey wording, inclusion/exclusion criteria, exact statistical model specification, exact interview protocol.


**Answer:** *Answers will vary.* A successful response will (a) accurately identify three under-specifications and (b) supply the missing detail in convention-appropriate prose. The most common under-specifications, in my reading of graduate-student methods sections: random seed (omitted entirely); software version (e.g., "in R" without version); statistical model details (e.g., random effects structure not specified); inclusion/exclusion criteria (stated abstractly without operationalization). (Connection to the chapter's heuristic: when in doubt, include the detail.)


**Sample Response (a hypothetical case modeled on Mira's draft):** *Three under-specified decisions: (1) "Interviews were transcribed and coded thematically" — the coding scheme is unspecified. Replacement: "Interviews were transcribed verbatim and coded in NVivo 14 using an inductive thematic approach informed by Braun and Clarke (2006); the codebook was developed across the first six interviews and applied to the remaining eighteen, with inter-coder reliability assessed on a 20% double-coded subset (κ = 0.78)." (2) "Budget data were collected from municipal websites" — the time period and the comparability adjustments are unspecified. Replacement: "Annual operating and capital budget figures were collected from each municipality's published budget documents for fiscal years 2018–2023; figures were converted to 2023 USD using IMF PPP rates and adjusted for cross-country accounting differences as described in Appendix A." (3) "Cases were selected for diversity" — the selection criteria are unspecified. Replacement: "Cases were selected using a purposive most-different design across three dimensions: regional context (Southeast Asia, Latin America, North Africa), fiscal regime (centralized vs. decentralized municipal finance), and adaptation history (early vs. recent adopter), per the typology in Hallegatte (2013)."*


**Q2.** Read the methods section of two papers in your field — one quantitative, one qualitative (or two of the same kind if your field is methodologically uniform). For each, list the section structure (sub-headings or implicit sub-sections). What do the structures share, and where do they differ? Write 200–300 words.


**Answer:** *Answers will vary.* A typical successful response will note that quantitative methods sections cluster around *Sample / Materials / Procedure / Analysis*, while qualitative methods sections include *Setting / Participant selection / Data collection / Coding / Reflexivity*. Both kinds typically begin with what was studied, move through how it was studied, and end with how it was analyzed — but the operationalization of each step is field-specific. The exercise teaches that methods structure is convention-driven, not natural; the structure you reach for is partly inherited.


**Q3.** A methods section ends with the sentence: *"The analysis was conducted using standard qualitative methods."* Rewrite this so that a competent reader could plan a replication. Add 100–150 words of detail.


**Answer:** A successful rewrite will specify: (a) the analytic approach (e.g., reflexive thematic analysis, framework analysis, grounded theory); (b) the software (e.g., NVivo 14, Atlas.ti 23, Dedoose); (c) the unit of analysis (e.g., individual transcripts, segmented utterances); (d) the coding protocol (inductive, deductive, mixed); (e) any inter-coder reliability or audit trail procedures; (f) how disagreements were resolved. Example: *"Interview transcripts were imported into NVivo 14 and analyzed using reflexive thematic analysis (Braun &#x26; Clarke). Initial coding was inductive; after the first eight transcripts, the codebook was reviewed and refined, then reapplied to the earlier transcripts. The first author conducted all coding; the second and third authors independently coded a 20% sub-sample, yielding inter-coder reliability of κ = 0.81. Disagreements were resolved by discussion. Themes were generated through clustering of codes and reviewed against the full transcript corpus for confirming and disconfirming evidence."*


**Q4.** Mira's six-moves methods plan in §5.4 anticipated four specific reviewer objections. For your own methods section, list the three objections you most expect a tough reviewer to raise, and for each draft a one-sentence answer. (Connection: this is Move 5 from Chapter 2 applied specifically to methods.)


**Answer:** *Answers will vary.* Common methods objections across fields: *(a) Sample is too small / not representative.* Answer: defend the sampling logic (theoretical saturation; statistical power calculation; comparability across cases). *(b) Outcome measure is invalid or noisy.* Answer: cite validation studies for the measure or describe the validation work performed. *(c) Confounders are not addressed.* Answer: name the major confounders and how the design or analysis controls for them. *(d) The procedure deviates from a standard one.* Answer: justify the deviation explicitly. The exercise teaches you to surface these objections in the methods section itself rather than waiting for the reviewer to raise them.


### Think Deeper


**Q1.** The replication crisis has put under-specified methods sections under new scrutiny. But some scholars argue that "full" methods specification is impossible — every procedure rests on tacit knowledge that cannot be fully verbalized (how exactly an interview was conducted; how the lab technician noticed when a sample was bad). Where does the line fall? Develop a position in 250–400 words.


**Discussion:** This is a real philosophical question with practical consequences. The strong "full specification is impossible" position is partly right: every empirical procedure rests on tacit skills that cannot be fully written down (this is one of Michael Polanyi's famous insights). The strong "everything must be in the methods section" position is also partly wrong: methods sections that try to verbalize everything become unreadable. The working compromise: specify everything that is (a) consequential for the result and (b) non-trivial to figure out from training in the field. Tacit knowledge that any competent practitioner has can be omitted. Tacit knowledge that the writer's specific implementation depends on must be named — even if it cannot be fully specified, the writer can name *that there is* tacit knowledge involved and direct the reader to additional resources (e.g., training videos, supplementary protocols, contact with the corresponding author). The question is not whether specification is complete; the question is whether a competent reader has enough to attempt a replication. (Connection to Chapter 1's foreign-language thesis: the conventions of "what counts as enough" are field-specific.)


**Q2.** Pre-registration norms — in which a study's design and analysis plan are filed publicly *before* data collection — are now widespread in psychology and parts of medicine and have begun to spread to economics and education research. How does pre-registration change methods writing? What new failure modes does it introduce? Sketch your view in 250 words.


**Discussion:** Pre-registration shifts methods writing from a *retrospective* genre (here is what we did) to a *prospective* genre (here is what we will do) — at least for the pre-registered components. This makes deviations between plan and execution into rhetorical events that must be flagged. New failure modes: (a) writers under-specify the pre-registration to preserve flexibility, then must explain "exploratory" deviations; (b) writers over-specify and then face the awkwardness of "we deviated because…"; (c) some writers attempt to write a methods section that disguises post-hoc decisions as pre-registered ones (a form of fraud). The new convention being established: pre-registered procedures are reported as the primary analyses; deviations are explicitly flagged; exploratory analyses are clearly labeled. Methods writing in pre-registration-aware fields is now more demanding *and* more honest than in the pre-pre-registration era. (Connection forward to Chapter 17: pre-registration is one of the structural reforms that the AI era complicates — AI-assisted analysis exploration can blur the prospective/retrospective line.)


**Q3.** AI tools can now help write methods sections — translating bullet-point procedure notes into convention-appropriate prose. What are the risks? Where is this an acceptable use? Develop a position in 250–400 words.


**Discussion:** AI is genuinely useful for methods boilerplate. Methods writing has highly conventional registers (passive past, sub-headings, sentence templates) and AI handles these well. Risks: (a) AI may *invent* procedural details that the writer did not perform (e.g., adding plausible-sounding inter-coder reliability statistics where none were computed); (b) AI may *omit* specific consequential details from the writer's notes because it doesn't recognize their importance; (c) AI may smooth across deviations from convention that the writer needed to flag. Acceptable uses: (a) translating bullet-point notes into convention-appropriate prose, with the writer verifying every specific detail; (b) checking voice consistency; (c) acting as the "replication test" reader (read the prose, identify what additional information would be needed to replicate). Bright line: every specific factual claim in the methods section must be one the writer has verified against their own records. AI cannot generate methods specifications — it can only repackage them. (Connection forward to Chapter 14: this is one of the safer AI-assisted writing applications under most current journal policies, with disclosure.)


## Chapter Summary


The methods section is where the introduction's promise must be made replicable. The genre's central demand is **replicability** — providing enough information that a competent reader could plan and execute a study following the same procedures. The Open Science Collaboration's 2015 finding that more than half of published methods sections in psychology were insufficient for replication put this demand under new pressure, and pre-registration, open-data, and registered-reports norms have continued to raise the bar.


This chapter laid out the conventions of methods writing — voice, tense, level of detail, structural sub-sections (§5.3) — and applied them to Mira's mixed-methods plan (§5.4). It offered templates for sample, procedure, analysis, and limitations sections (§5.5), seven common pitfalls (§5.6), and the contribution of the Open Science Collaboration to making methods writing a high-scrutiny, integrity-relevant section (§5.7). The manuscript audit prompt (§5.8) added a third revision to your portfolio: a colleague-administered replication test of your own methods section.


The methods section sits at the center of a chain of dependencies. The introduction (Chapter 4) promises a contribution; the methods deliver the means by which that contribution will be supported. The results (Chapter 6) are constrained by the methods. The discussion (Chapter 7) interprets the results within the limits the methods set.


In Chapter 6 we turn to the **results section** — where the data the methods generated are presented. Mira will write results next, and we will see whether their methods can carry the analytical weight the introduction asked them to.


> *A methods section that cannot be replicated is not a methods section. It is a record of work that nobody else can do.*


© Socratopia — socratopia.app← PreviousThe Introduction — Create A Research SpaceNext →The Results Section•*A methods section that can't be replicated isn't a methods section—it's a record of work nobody else can do. Want to find a colleague and run the replication test on your current draft?

Download FreeSocratopia · No reading required · No language barrier