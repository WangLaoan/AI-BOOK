# Chapter 8: Sequencing — How We Actually Read DNA


## Why This Chapter Exists


So far we have talked about the genome as a string of letters. We have discussed what those letters mean (Chapters 2-5), how they are regulated (Chapters 6-7), and why their regulation matters more than many popular accounts admit.


But how do we *know* what the letters are?


A human genome has roughly 3 billion base pairs. You cannot see a single DNA molecule with an ordinary microscope. The letters — A, T, G, C — are chemical distinctions, not things you can see by squinting at a cell. For nearly a century after Mendel, people did genetics without being able to read DNA at all. Reading the genome is a technology — a specific, historically young technology, with its own costs, limits, and error modes.


If you do not understand how DNA is read, you cannot evaluate claims about what genomics can do. This chapter is the reading-technology chapter. It is short and concrete, because the pattern is the same for everything from the Human Genome Project to your 23andMe report: take DNA, chop it, amplify it, read short fragments, reassemble them computationally.


*Thread B: sequencing technology is Tier 1 — we know how it works and how well. The claims people overlay on top are often much weaker.*


---


## 8.1 The Pre-1977 Problem


Before 1977, we could **count** genes (roughly), **map** them to chromosomes, and **infer** their products — but we could not **read** DNA sequences. It was like having a book you could weigh, X-ray, and photocopy at low resolution, but never actually open.


Frederick Sanger, working in Cambridge, changed that.


---


## 8.2 Sanger Sequencing (1977)


Sanger's chain-termination method was the first practical way to read DNA sequence. The trick was a chemical one.


### The setup


DNA polymerase, the enzyme that copies DNA (recall Chapter 3), works by adding one deoxynucleotide at a time to a growing strand, matching it to the template. Sanger realized: if you mix the normal deoxynucleotides with a small fraction of **dideoxynucleotides** (ddATP, ddTTP, ddGTP, ddCTP) that cannot be extended once incorporated, the polymerase will occasionally put in a dideoxy and stall.


Result: a population of DNA fragments of every possible length, each ending in a known base.


### The read


1. Run four reactions, each with one kind of dideoxy (initially each was labeled differently; later all four were put in one reaction with fluorescent tags of different colors).
2. Separate the fragments by size on a gel (or, later, by capillary electrophoresis).
3. Read off, from shortest to longest, which base terminated each fragment. That sequence of terminating bases is the DNA sequence.


Sanger sequencing is accurate — less than 1 error per 10,000 bases — but slow and expensive at scale. A single Sanger read gives you about 800-1000 bases of good sequence. Reading 3 billion bases at that rate, one reaction at a time, is impractical.


*Tier 1: Sanger sequencing is the historical reference method and is still used for validation of smaller sequences.*


---


## 8.3 The Human Genome Project (1990-2003)


The Human Genome Project sequenced one composite human genome using Sanger sequencing plus massive parallelization.


### Scale


- **Cost**: about 2.7 billion USD (in year-2000 dollars).
- **Time**: 13 years, with hundreds of scientists at more than 20 institutions across 6 countries.
- **Output**: a reference genome that is about 92% complete (the remaining 8% was repetitive heterochromatin that was only finished in 2022 with newer technology, becoming the "telomere-to-telomere" or T2T reference).


That single genome took the global biomedical community more than a decade. To read a genome on the same cost curve today would not give us personal genomics.


What changed was not that Sanger sequencing got cheaper. What changed was the arrival of a completely new class of technology: **next-generation sequencing**.


---


## 8.4 Next-Generation Sequencing (NGS) — The Illumina Era


Starting around 2005 (with Solexa, later acquired by Illumina), a new approach emerged: instead of reading one long fragment per reaction, read *millions* of very short fragments in parallel, on a single chip.


### The basic idea


1. **Fragment** the DNA into pieces about 200-500 base pairs long.
2. **Attach** each fragment to a surface on a flow cell, at a random location.
3. **Amplify** each fragment in place, making thousands of copies in a tiny cluster (so the signal is readable).
4. **Sequence by synthesis**: add fluorescently labeled nucleotides one at a time; after each addition, take a picture of the whole flow cell. The color at each cluster tells you which base was added. Repeat for ~100-300 cycles.
5. **Computationally assemble** the billions of short reads back into a genome by aligning them to a reference sequence.


### What makes it different from Sanger


- **Parallelism**: Modern Illumina sequencers run 10 billion or more reads per run.
- **Read length**: Much shorter (100-300 bases) than Sanger (~800 bases) — a tradeoff.
- **Cost**: Orders of magnitude cheaper per base.
- **Time**: Days to hours rather than years.


### The cost curve


A headline statistic worth internalizing:


| Year | Approximate cost to sequence one human genome |
|---|---|
| 2001 | 95,000,000 USD (HGP-era) |
| 2007 | 10,000,000 USD |
| 2010 | 50,000 USD |
| 2015 | 1,500 USD |
| 2022 | 200-600 USD |
| 2026 | 100-200 USD (at high volume) |


This is several orders of magnitude faster than Moore's Law in its heyday. The fall in sequencing cost is what made every downstream application of this book possible — personal genomics, polygenic risk scores, rapid diagnosis of rare diseases, cancer genomics, metagenomics, etc.


If you understand only one quantitative fact from this chapter, make it this one: **reading DNA cost 100M USD in 2001 and under 300 USD in the mid-2020s**. That change shaped the modern world of genetics.


*Tier 1: the cost curve is a measured, reported fact from the NIH NHGRI.*


---


## 8.5 Third-Generation Sequencing


Illumina solved cost and throughput but kept a tradeoff: short reads. Short reads struggle in repetitive regions of the genome — if a 150-base read lands in a stretch that is repeated many times across the chromosome, you cannot tell where it really came from.


Two technologies addressed this by producing **long reads**:


### Pacific Biosciences (PacBio) — Single Molecule Real-Time (SMRT)


A single DNA polymerase molecule is tethered to a tiny well. As it adds fluorescent nucleotides to a template, a camera watches the well and records which fluorophore flashed. Reads can be tens of thousands of bases long. Modern "HiFi" PacBio reads achieve high accuracy (>99.9%) at lengths up to ~25,000 bases.


### Oxford Nanopore


DNA is pulled through a tiny protein pore (a nanopore) embedded in a membrane. An electrical current across the pore is disturbed differently by each base as it passes. Software translates the electrical trace into a sequence. Reads can be very long — over a million bases in some cases — but historically at lower per-base accuracy, now substantially improved.


These long reads were essential for completing the T2T reference genome in 2022, for structural variant detection, and for sequencing in field settings (Nanopore devices fit in a pocket).


*Tier 1: both technologies are in production use in major labs.*


---


## 8.6 What You Actually Get From a Sequencer


When someone says "I sequenced the genome," the pipeline is roughly:


1. **Sample collection**: Blood, saliva, or tissue. The DNA is extracted with a standard chemistry kit.
2. **Library preparation**: DNA is fragmented and adapter oligonucleotides are ligated to each end so the sequencer can recognize the fragment.
3. **Sequencing**: The machine produces **raw reads** — short strings of bases with a **quality score** per base.
4. **Alignment**: Reads are computationally mapped to a reference genome using software like BWA or minimap2.
5. **Variant calling**: Tools (e.g., GATK, DeepVariant) compare the aligned reads to the reference and identify differences — SNVs, insertions, deletions, structural variants.
6. **Annotation**: Variants are labeled with their likely functional consequence using knowledge bases (e.g., is this variant in a gene, is it a known pathogenic variant).


Each step can fail in characteristic ways. A poor-quality sample gives fewer and noisier reads. A reference genome biased toward European ancestry gives more errors in calling variants in genomes from populations under-represented in that reference.


### Coverage


A key quality metric is **coverage depth** — how many independent reads cover each base on average. A "30x whole genome" means each base is sequenced, on average, 30 times. Higher coverage catches more variants and reduces error.


- **30x**: standard clinical whole-genome sequencing
- **100x+**: cancer tumor sequencing (where you need to see rare subclones)
- **10x**: consumer low-pass sequencing (cheaper, less complete)


---


## 8.7 Whole Genome vs. Whole Exome vs. Genotyping


Three common products in the consumer and research market look similar but measure different things.


### Whole Genome Sequencing (WGS)


Reads essentially all 3 billion bases of the genome. Can detect any kind of variant: SNVs, insertions, deletions, structural variants, non-coding variants.


- Cost (2026): ~200-500 USD clinical-grade
- Data: ~100 GB of raw reads
- Most comprehensive


### Whole Exome Sequencing (WES)


Only sequences the **exome** — the ~1-2% of the genome that codes for protein. Achieved by **capturing** exonic fragments with specially designed probes before sequencing.


- Cost (2026): ~100-300 USD
- Data: ~5 GB
- Misses non-coding variants (enhancers, regulatory regions, introns)
- Still widely used for diagnosing Mendelian diseases because most known disease variants are in protein-coding regions


### SNP Genotyping (the 23andMe default)


Uses a **microarray** — a chip with millions of short DNA probes, each designed to hybridize to a specific known SNP. The chip reads, for each of ~600,000-1,000,000 SNPs, which allele you have at that position.


- Cost (2026): ~50-200 USD consumer
- Data: very small (a table of SNP calls)
- **Does NOT read your whole genome**
- Only knows about the SNPs on the chip
- Most commercial ancestry and trait tests work this way


This distinction matters enormously. When 23andMe says "we analyzed your DNA at over 700,000 locations," that is 700,000 specific positions out of 3 billion — about 0.023% of your genome. They genotype a pre-selected set of common variants.


> **Common Misconception:** "23andMe sequenced my genome."


> Most 23andMe products are **SNP genotyping on a microarray**, not sequencing. The chip reads 700,000-900,000 specific positions. Your whole genome was not sequenced. Some companies (including 23andMe's premium tier in some regions) do offer sequencing, but the standard 99 USD product is a genotyping chip.


This is a Tier 1 technical fact that dramatically affects how you should read the report. We return to it in Chapter 10.


---


## 8.8 Imputation — The Statistical Magic


So how does a chip that reads 700,000 positions produce a report about millions of genetic variants? The answer is **imputation**.


### The idea


Human genetic variants are not independent of each other. Because of linkage (Chapter 2), alleles at nearby positions on the same chromosome tend to be inherited together in stable blocks called **haplotypes**. If you know which haplotype a person carries (inferred from the chip's 700,000 markers), you can make statistical predictions about all the millions of other variants in that haplotype.


### The procedure


1. Start with chip data: 700,000 genotyped SNPs.
2. Compare the pattern to a **reference panel** (e.g., the 1000 Genomes Project, or the more recent TOPMed, or the Haplotype Reference Consortium).
3. For each ungenotyped variant, ask: "Among people in the reference panel whose chip pattern resembles this person's in the surrounding region, what allele do they typically carry at this position?"
4. Output a probability distribution over possible genotypes for the ungenotyped variant.


### What imputation can and cannot do


- **Can**: reliably infer common variants in well-studied populations, where reference panels are dense.
- **Cannot**: accurately impute rare variants (low frequency means few reference examples).
- **Cannot**: work as well for populations underrepresented in reference panels — a longstanding equity problem in genomics we will revisit in Chapter 15 and 20.


### Why it matters for your report


When your report says you carry a particular variant, for many variants the answer comes from imputation, not direct measurement. The probability of error is usually low for common variants in European-ancestry populations (reference panels are best there) and higher elsewhere.


*Tier 1: imputation with high-quality reference panels; Tier 2: accuracy for understudied populations, which remains an active methodological area.*


---


## 8.9 Errors and Their Kinds


Every sequencing and genotyping technology has characteristic error modes. A healthy skepticism starts with knowing what they are.


### Illumina errors


- Base substitution errors around 0.1%-1% per base, reduced further by consensus of multiple reads.
- Difficulty with homopolymer runs (AAAAA…) and GC-rich regions.
- Systematic biases at certain motifs.


### Genotyping chip errors


- Probe design issues can cause some SNPs to be called wrong.
- "No calls" at problematic positions.
- Rare variants may be absent from the chip entirely.


### Interpretation errors


- A variant called correctly may be misclassified as pathogenic or benign if the clinical database is wrong (databases are updated regularly).
- A variant identified in a research context may be re-classified later as benign once more data accrues.


> **Common Misconception:** "If the test found a variant, the variant is there."


> Mostly yes, but not guaranteed. Clinical variant findings should be **confirmed** by an independent method (usually Sanger sequencing) before acting on them, especially for actionable findings that might lead to surgery (like BRCA1/2 calls). Consumer reports are not designed for such confirmation.


---


## 8.10 Your Report, Chapter 8


*Thread A checkpoint*


Pull out your 23andMe report again. Near the bottom, in small print, you will find a technical disclosure page. It says things like:


> "Genotyping was performed on a custom Illumina Infinium array."
> "Approximately 700,000 to 900,000 SNPs were genotyped."
> "Variants beyond those genotyped were statistically imputed from reference panels."
> "Not intended for diagnostic use."


Now, with this chapter, you can read those sentences with understanding:


- **"Custom Illumina Infinium array"** = a microarray chip, not a sequencer.
- **"700,000-900,000 SNPs"** = specific positions only, out of 3 billion bases.
- **"Imputed from reference panels"** = many reported variants are statistical predictions, not measurements.
- **"Not for diagnostic use"** = the company is explicit about the accuracy and confirmation requirements. Clinical decisions require Sanger confirmation.


These are not marketing disclaimers. They are honest technical limits of the product. The product is excellent for what it is — a cheap, fast, large-scale snapshot of common variants — but it is not what a diagnostic lab would give you when your physician sends out a test.


Chapter 10 returns to this in more detail, framing what a 23andMe report can and cannot tell you. Chapter 26 returns to it once more with the skills to read *any* genetics product critically.


---


## 8.11 Exercises


### Concept Check


**Q1.** In one paragraph, explain how Sanger sequencing reads a DNA sequence. What chemical trick makes it work?


**Answer:** Sanger sequencing copies a target DNA template with DNA polymerase in the presence of both normal deoxynucleotides (dNTPs) and a small amount of **dideoxynucleotides** (ddNTPs), which cannot be extended once incorporated. The result is a population of DNA fragments that terminate at every possible position, each ending in a known dideoxy base identified by a fluorescent tag. Separating the fragments by size (by gel or capillary electrophoresis) and reading off the terminating base at each length gives the sequence directly. The chemical trick is the chain-terminating dideoxy — it lets a reading mechanism that is inherently analog (copying DNA) produce discrete, readable output.


---


**Q2.** Contrast Sanger sequencing with next-generation Illumina sequencing along three dimensions: read length, parallelism, and cost per base.


**Answer:**


- **Read length**: Sanger produces long reads (~800 bases) per reaction. Illumina produces much shorter reads (typically 100-300 bases) per cluster.
- **Parallelism**: Sanger runs one or a small number of reactions at a time. Illumina reads millions to billions of fragments in parallel on a single flow cell.
- **Cost per base**: Illumina is several orders of magnitude cheaper per base than Sanger. Sanger remains preferred for short, high-accuracy reads of specific targets (validation, small gene analysis); Illumina dominates for whole-genome or large-scale work.


---


**Q3.** The cost of sequencing one human genome fell from about 95 million USD in 2001 to a few hundred dollars in the mid-2020s. What was the main technological change responsible for most of this drop?


**Answer:** The shift from Sanger sequencing (sequential, long-read, expensive per base) to next-generation sequencing (massively parallel short reads on a flow cell, pioneered by Illumina and Solexa around 2005). This moved sequencing from a reaction-at-a-time model to reading billions of fragments simultaneously, dropping the cost per base by many orders of magnitude. The fall outpaced Moore's Law during the 2007-2014 window.


---


**Q4.** Distinguish between whole genome sequencing, whole exome sequencing, and SNP genotyping. Which of these does a typical consumer 23andMe test use?


**Answer:**


- **Whole genome sequencing (WGS)** reads nearly all 3 billion bases of the genome.
- **Whole exome sequencing (WES)** reads only the protein-coding portion (~1-2% of the genome).
- **SNP genotyping** reads only specific, pre-selected positions (~700,000-1,000,000 common SNPs) using a microarray chip — it does not read any base you did not specifically ask it to.


A typical consumer 23andMe test uses **SNP genotyping on a microarray**. It is not sequencing; it is querying a chip of pre-designed probes. The output is restricted to the SNPs on the chip (plus imputed variants).


---


**Q5.** What is imputation, and why is it necessary to produce reports about millions of variants from a chip that only measures ~700,000 SNPs?


**Answer:** Imputation is a statistical procedure that predicts genotypes at positions not directly measured, using linkage patterns (haplotypes) from a large reference panel of fully sequenced genomes. Because nearby variants on a chromosome are inherited together in blocks, measuring ~700,000 well-chosen SNPs gives enough information to statistically infer the alleles at millions of nearby positions, assuming the person's ancestry is well-represented in the reference panel. Imputation is how a chip that measures fewer than a million positions produces a report about variants across the whole genome.


---


### Application Problems


**Q6.** A research lab wants to find the cause of a rare Mendelian disease in a family. They decide to perform whole exome sequencing at 100x coverage on the affected patient and both parents ("trio sequencing"). Briefly explain (a) why WES rather than WGS might be chosen here, (b) why 100x rather than 30x coverage, (c) why sequence both parents.


**Answer:**
(a) Most known Mendelian disease variants are in protein-coding regions, and WES is significantly cheaper than WGS per patient. For a rare disease with no identified gene yet, WES is a cost-effective first pass.
(b) Higher coverage improves variant-calling accuracy and catches rare or low-allele-fraction variants. For clinical diagnostics, extra depth reduces false negatives and lets the lab distinguish sequencing errors from real variants.
(c) Sequencing both parents allows **de novo** variant identification: a variant present in the child but absent from both parents is a strong candidate for a new germline mutation that may cause the disease. Without the parents, one cannot distinguish a rare inherited variant from a new mutation.


---


**Q7.** A friend says, "My 23andMe report told me I carry a rare variant linked to a serious disease, so I'm going to have prophylactic surgery." What advice would you give, based on what you learned in this chapter?


**Answer:**
First: **do not act on a consumer genotyping result for a major medical decision without clinical confirmation.** The 23andMe report is based on a chip genotype (or imputation), not Sanger-validated sequencing. Chip errors happen, and rare variants are particularly prone to miscalls. Before any irreversible decision:


1. The result should be confirmed by a CLIA-certified clinical laboratory with targeted Sanger sequencing or clinical-grade NGS.
2. The variant's pathogenicity should be reviewed by a clinical geneticist or genetic counselor — some variants once thought pathogenic are downgraded after more data accrues.
3. The decision should incorporate family history, other risk factors, and counselor-supported informed consent — not a consumer product disclaimer.


23andMe's own documentation says its results are "not intended for diagnostic use." The friend should get a confirmatory clinical test before any surgery.


---


**Q8.** Explain why sequencing technology quality matters more for populations under-represented in reference genomes than for populations well-represented. Give at least one concrete example of a downstream consequence.


**Answer:** Both the reference genome and reference panels used for imputation have historically been built largely from European-ancestry individuals. This creates several problems for people of other ancestries:


- **Reference bias in variant calling**: If your genome differs from the reference at many positions (because the reference is from a distant population), alignment is harder and some real variants may be missed.
- **Imputation accuracy**: Reference panels have fewer haplotype examples from under-represented populations, so imputation for those populations is less accurate.
- **Variant interpretation**: Clinical variant databases are built largely from European patient data; a variant common and benign in West Africans might be flagged as pathogenic because it is rare in the European-skewed database.


Concrete consequence: polygenic risk scores (Chapter 14) typically perform significantly worse in non-European populations because the training data and the imputation are less accurate. Some scoring equations have less than half the predictive power in African-ancestry individuals compared to European-ancestry individuals, leading to systematic inequity in clinical benefit from genomics. This is a serious, documented, ongoing issue in genomics.


---


### Think Deeper


**Q9.** The cost of sequencing fell from 95M USD to a few hundred dollars in about 20 years — a factor of roughly 500,000. Consider what this does and does not imply. List two things the cost drop makes possible that were not possible before, and two things it does *not* imply.


**Answer:**


**What the cost drop makes possible:**


1. **Personal genomics as a consumer product.** At 99-200 USD, genomic testing is affordable to tens of millions of people. Large-scale consumer datasets (23andMe's, AncestryDNA's) now exist that were inconceivable in 2001.
2. **Large population-scale studies.** Biobanks like UK Biobank, All of Us, China Kadoorie, and FinnGen sequence hundreds of thousands to millions of individuals, enabling GWAS and polygenic risk score development on scales that generate robust statistical power.
3. **Rapid clinical diagnosis.** A child in an ICU with an unknown disease can now be sequenced in days and variants prioritized against known clinical databases — something impossible when sequencing took months and cost thousands of dollars per patient.


**What the cost drop does NOT imply:**


1. **That we know what all the sequence means.** Reading the letters is much cheaper than understanding them. Interpretation of non-coding variants, rare variants, and complex trait architecture remains hard and expensive — it is a human-scientist bottleneck, not a sequencing one.
2. **That every question in biology can be answered by sequencing more.** Gene regulation (Chapter 6), epigenetics (Chapter 7), environmental interactions (Chapter 16), and many disease processes are not primarily sequence problems. Sequencing is necessary but not sufficient for most biological questions.
3. **That consumer genomic testing is the same as clinical diagnostics.** Different quality standards, different confirmation requirements, different downstream counseling. Cheap does not mean interchangeable.


---


**Q10.** Suppose a startup claims to offer "whole-genome personality insights" based on a 99 USD consumer test. Use what you have learned in Chapters 5-8 to list at least four specific reasons to be skeptical of this offering.


**Answer:**


1. **The test almost certainly is not WGS at 99 USD.** It is likely a SNP genotyping chip, which covers &#x3C;0.03% of the genome at specific positions.
2. **Personality is a polygenic trait** (Chapter 5, with more in Chapters 14-15) whose genetic architecture involves thousands of small-effect variants. Even with real WGS, current polygenic scores for personality explain a small fraction of variance, typically under 5-10%.
3. **Gene regulation and epigenetics shape behavior** (Chapters 6-7), and the test measures neither. Behavior depends on ongoing regulation in specific brain regions, which no DNA test captures.
4. **Environment and experience dominate behavioral traits in adulthood for most people**, and no genetic test can predict adult environment.
5. **Population bias**: if the startup's training data is European, predictions for other ancestries will be less accurate, unfairly and systematically.
6. **"Insights" is marketing language**. A reputable test would quote specific variance explained, confidence intervals, and the underlying scientific literature. A startup avoiding those numbers is probably selling decorative rather than actionable information.


---


**Q11.** Draw a diagram (describe it in words) of the pipeline from a DNA sample to a variant call. Identify one way each step could fail and affect the final result.


**Answer:**
The pipeline is roughly:


**Sample → DNA extraction → Library prep → Sequencing → Raw reads → Alignment → Variant calling → Annotation → Report.**


Step-by-step failure modes:


1. **Sample**: Contaminated sample (e.g., with bacterial DNA) → bacterial reads pollute the analysis.
2. **DNA extraction**: Degraded DNA → short fragments, reduced yield, uneven coverage.
3. **Library prep**: PCR amplification biases → some fragments are over-represented, leading to false "duplicate variants" or under-coverage elsewhere.
4. **Sequencing**: Systematic errors in certain motifs (GC-rich regions, homopolymers) → base substitution errors or dropouts in problem regions.
5. **Raw reads**: Low-quality reads (poor quality scores) → increased false positive calls if quality filtering is lax.
6. **Alignment**: Reference bias — reads that differ substantially from the reference may fail to align correctly → real variants missed, especially in non-European-ancestry samples.
7. **Variant calling**: Caller settings too lax → false positives; too strict → false negatives; structural variants often missed by short-read callers.
8. **Annotation**: Outdated or region-biased clinical databases → pathogenic variants misclassified or benign variants flagged as pathogenic.
9. **Report**: Variant reported to a non-expert user who may over-interpret it → clinical decisions made on unvalidated findings.


Each step has characteristic failure modes; a good lab knows them and uses controls, quality filters, and validation steps to manage each one.


---


## Sources and Further Reading


- Sanger, F., Nicklen, S., &#x26; Coulson, A.R. (1977). *DNA Sequencing with Chain-Terminating Inhibitors.* PNAS 74(12):5463–5467 — the original Sanger sequencing paper referenced in §8.2.
- Bentley, D.R., et al. (2008). *Accurate Whole Human Genome Sequencing using Reversible Terminator Chemistry.* Nature 456:53–59 — foundational paper on Illumina short-read sequencing.
- NHGRI, *DNA Sequencing Costs: Data* (genome.gov/sequencingcosts) — the canonical public dataset behind the "1B USD to 200 USD" cost-curve shown in §8.1.
- Jain, M., Olsen, H.E., Paten, B., &#x26; Akeson, M. (2016). *The Oxford Nanopore MinION: Delivery of Nanopore Sequencing to the Genomics Community.* Genome Biology 17:239 — long-read/nanopore sequencing background.
- 1000 Genomes Project Consortium (2015). *A Global Reference for Human Genetic Variation.* Nature 526:68–74 — the reference panel underlying imputation methods described in §8.8.
- Li, H. &#x26; Durbin, R. (2009). *Fast and Accurate Short Read Alignment with Burrows-Wheeler Transform.* Bioinformatics 25(14):1754–1760 — the BWA aligner and the computational pipeline behind modern sequencing.


## Chapter Summary


- **DNA sequencing** began with Sanger's chain-termination method (1977) — accurate but slow and expensive.
- **The Human Genome Project** sequenced one composite genome for 2.7B USD over 13 years using industrial Sanger.
- **Next-generation sequencing** (Illumina, from ~2005) made sequencing massively parallel. Short reads, cheap, fast.
- **Cost fell from 95M USD (2001) to ~200 USD (mid-2020s)** — many orders of magnitude, enabling personal genomics, biobanks, and rapid clinical diagnosis.
- **Long-read sequencing** (PacBio, Oxford Nanopore) complements short reads for repetitive regions and structural variants.
- **Whole genome**, **whole exome**, and **SNP genotyping** are three different products with three different cost/coverage profiles. Most consumer tests (23andMe) are SNP genotyping on a microarray — *not* sequencing.
- **Imputation** uses statistical haplotype inference from large reference panels to predict ungenotyped variants, making 700,000-SNP chips feel like larger datasets. Imputation quality depends on population representation.
- Sequencing has characteristic error modes at every step; clinical decisions should be based on validated results, not consumer reports.


### Thread status after Chapter 8


- **Thread A**: Your report is built on microarray genotyping plus imputation — not whole-genome sequencing. The fine-print disclaimers on the report now make sense.
- **Thread B**: Sequencing technology itself is Tier 1 (well-understood, mechanistically robust). Claims overlaid on top (e.g., "whole-genome personality insights") are usually Tier 3.
- **Thread C (Against Determinism and Denialism)**: Sequencing itself is a neutral measurement technology; it does not argue for or against any view of how genes shape lives. The determinism/denialism risks arise one step later, when specific variant readouts from a sequencer are interpreted as verdicts about a person's future (determinist framing) or dismissed as meaningless noise (denialist framing). Those interpretive moves are the subject of Chapters 10, 12, 13, and 14, where raw sequence data meets clinical and consumer claims.


Looking forward: Chapter 9 covers the Human Genome Project itself — what it achieved, what it did not, why the post-HGP era turned out to be surprisingly sobering, and what it set up for the personal-genomics era.

© Socratopia — socratopia.app← PreviousEpigenetics — Memory on Top of the SequenceNext →The Human Genome Project — What We Found, What We Expected, What Surprised Us•*Your 23andMe report isn't actually sequencing — it's SNP chip genotyping plus statistical imputation. Want to pull up that technical disclosure page at the bottom and read it together?

Download FreeSocratopia · No reading required · No language barrier