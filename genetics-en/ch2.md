# Chapter 2: Mendel's Peas — Heredity Becomes a Science


In Chapter 1 we left a puzzle on the table. Pre-Mendelian theories of heredity assumed inheritance was a blending process — traits from two parents mixed smoothly, like paint. But blending makes a strong prediction: variation should disappear over generations, as extremes are repeatedly averaged with moderates. That prediction fails against the ordinary observation that populations stay variable generation after generation. The alternative we sketched was **discrete particulate inheritance**: the units passed from parent to child are countable particles that combine without blending.


That alternative is attractive, but saying it is not proving it. How would you actually demonstrate that heredity is particulate? What kind of experiment would do the job? This is where Gregor Mendel comes in.


Between 1856 and 1863, a monk in a monastery garden in what is now Brno, in the Czech Republic, ran an experiment of breathtaking methodical clarity. He chose the right organism. He chose the right traits. He chose the right sample sizes. He applied the right statistics. And when he published in 1866, he had demonstrated — for anyone willing to read him — that inheritance is discrete, particulate, and mathematically tractable. The shocking part of the story isn't what Mendel did. The shocking part is that **nobody noticed** for 35 years. We'll come back to that at the end.


## 2.1 Why Peas? Why Those Traits?


Before we work through Mendel's experiments, it's worth asking a harder question than students usually ask: why did Mendel choose peas at all? And why choose the particular traits he tracked? The answer reveals why Mendel's work succeeded where others' had failed.


Peas (*Pisum sativum*) have a set of features that, in retrospect, make them nearly ideal for studying heredity:


- **They self-pollinate naturally.** If you leave a pea plant alone, it pollinates its own flowers. This means Mendel could generate "pure-breeding" lines — plants that, when self-pollinated for several generations, produced offspring identical to themselves in whatever trait he was tracking. Without pure-breeding lines, any cross would be muddled by variation within each parent.
- **They can be cross-pollinated deliberately.** By cutting off the male parts of a flower and brushing pollen from a different plant onto the stigma, Mendel could control which plant was the father of each seed. He could run controlled crosses on a scale that would have been impossible with animals.
- **Short generation time.** Peas produce seeds in a few months. Mendel could see a new generation of results each growing season — across eight years, he worked through many generations.
- **Each plant produces many offspring.** Each cross yielded dozens or hundreds of seeds, which could be grown into dozens or hundreds of new plants. This gave him large enough samples to see statistical regularities clearly.
- **Discrete, easily scored traits.** This is the subtle one. Mendel deliberately chose traits that came in distinct categories rather than continuous gradations — tall vs. short, round vs. wrinkled seed, yellow vs. green seed, purple vs. white flower, etc. With discrete either-or traits, ratios are obvious at a glance. With continuous traits (like height in humans), the pattern is harder to see.


That last point deserves dwelling on. If Mendel had chosen to study, say, pea plant weight — a continuous trait that takes any numerical value — he would have seen offspring with a continuous distribution of weights and might have concluded, wrongly, that blending inheritance was happening. By choosing traits with sharp categorical distinctions, he made it easier for the underlying discreteness to show up in the data.


In hindsight, we know that Mendel's traits were each governed, conveniently, by single genes with two alleles each — making them unusually clean cases. Most real-world traits are more complex (Chapter 5 will take this up in detail). But Mendel's choice of peas and traits wasn't luck — he chose specifically for traits where he'd seen clean inheritance patterns in preliminary observations. He was working a method, not stumbling into results.


### Common Misconception


**"Mendel ran a small experiment in a monastery garden."** The popular image of Mendel is of a kindly monk pottering about with peas as a hobby. The reality is different. Mendel worked with **approximately 28,000 pea plants** over eight years. For each cross he was tracking, he carefully counted hundreds or thousands of offspring. He had formal training in physics and mathematics (he'd studied at the University of Vienna before returning to the monastery) and approached biology with a mathematical physicist's intuitions about data and ratios. He was not a hobbyist; he was running one of the largest, most carefully designed biological experiments of the 19th century. The monastery setting is historically accurate but rhetorically misleading — the work was massive and professional.


## 2.2 The First Cross — Dominant and Recessive


Let's walk through Mendel's first and most famous experiment. Start with two pure-breeding lines of peas:


- **Line A:** tall plants, and every time they self-pollinate, their offspring are tall.
- **Line B:** short plants, and every time they self-pollinate, their offspring are short.


Now cross them: take pollen from a tall plant and use it to fertilize a short plant, and vice versa. Grow the resulting seeds. The offspring — the **F1 generation** (short for "first filial") — are all tall.


Not a mix. Not medium height. Not a range. Every single F1 plant is tall, as tall as the tall parent.


This alone is a shock. If blending were correct, F1 plants should be halfway between the parents — medium height. They aren't. Whatever makes plants tall has somehow completely suppressed whatever makes them short, in the F1 generation.


Now take two F1 plants (both tall) and cross them. Or equivalently, let one F1 plant self-pollinate. Grow the resulting seeds. The offspring — the **F2 generation** — are a mix of tall and short plants. But not a 50-50 mix. Not a continuous spread. In Mendel's actual data, 787 of the F2 plants were tall and 277 were short. That ratio is approximately 3:1.


Two things about this are startling. First, the "short" trait, which disappeared completely in F1, comes roaring back in F2. Whatever causes short plants was not destroyed in the F1 — it was only hidden. Second, the ratio is precise: 3 tall to 1 short, not some random number. A numerical pattern this clean demands explanation.


Mendel's explanation was the following. Each plant carries two copies of each "factor" for a trait (what we now call two **alleles** of each **gene**). The tall pure-breeding parent carries two copies of the tall-factor; write this TT. The short pure-breeding parent carries two copies of the short-factor; write this tt. When parents reproduce, each parent passes one of their two factors — chosen at random — to each offspring. So a cross of TT × tt can only produce offspring who get T from the tall parent and t from the short parent: genotype Tt.


Now here's the crucial move. Mendel proposed that in a Tt individual, the T factor is **dominant** — it masks the t factor completely, so the plant is tall. The t factor is **recessive** — it's present but invisible in the presence of T. This explains why all F1 plants are tall: they are all Tt, and T dominates.


When we cross two F1 plants (Tt × Tt), each parent passes either T or t, with 50-50 probability. There are four equally likely combinations in the offspring:


|  | T (from parent 2) | t (from parent 2) |
|---|---|---|
| **T (from parent 1)** | TT | Tt |
| **t (from parent 1)** | Tt | tt |


The table above is a **Punnett square** — named after Reginald Punnett, who formalized this visual tool in the early 1900s. Each cell shows one equally likely genotype for the offspring.


Of the four cells, three contain at least one T (TT, Tt, Tt) — these plants are tall. One cell contains only t (tt) — that plant is short. The expected ratio of tall to short in F2 is 3:1. Exactly what Mendel observed.


### Definition: Allele, Genotype, Phenotype


An **allele** is one of the possible versions of a gene. For Mendel's height gene, the two alleles are T (tall-promoting) and t (short-promoting).


A **genotype** is the specific combination of alleles an individual carries at a given gene. TT, Tt, and tt are the three possible genotypes for this gene.


A **phenotype** is the observable trait that results. For Mendel's height gene, the phenotypes are tall or short. Tt is a heterozygote (it has one of each allele) whose phenotype is tall, because T is dominant to t.


In plain language: the genotype is what you *have* in your DNA; the phenotype is what you *look like*. They are not the same thing, and a major theme of this book will be how complicated the relationship between them can get.


### Definition: Homozygous and Heterozygous


A genotype is **homozygous** if the two alleles at a gene are the same — both T, or both t. TT and tt are homozygous genotypes.


A genotype is **heterozygous** if the two alleles at a gene are different — one T and one t. Tt is a heterozygous genotype.


In plain language: homozygous means "both copies match"; heterozygous means "one of each." The F1 generation in Mendel's cross was uniformly heterozygous (all Tt). Self-pollinating F1 yields 1/4 homozygous-dominant TT, 2/4 heterozygous Tt, and 1/4 homozygous-recessive tt, in the F2.


## 2.3 What the 3:1 Ratio Really Tells Us


We've derived the 3:1 ratio from the assumption of discrete alleles, random segregation, and dominance. That derivation might feel like bookkeeping, but it's a major theoretical victory. It tells us several things at once.


**First, variation is preserved.** The t allele, which vanished from the F1 phenotype, was never destroyed. It was carried, invisibly, in heterozygous F1 plants, and it reappeared in F2 exactly as predicted by particulate inheritance. Blending can't explain this. Blending predicts the short trait should have diluted into oblivion in F1 and stayed gone. Particulate inheritance predicts it returns. Data support particulate inheritance.


**Second, the ratio is not any ratio — it's specifically 3:1 in this case.** The ratio is a statistical signature of a specific mechanism: two alleles per gene, random segregation into gametes, dominance of one allele over the other in heterozygotes. If any of these assumptions were different, the ratio would be different. If alleles blended in heterozygotes instead of one dominating, you'd see a 1:2:1 ratio of phenotypes (tall : medium : short) rather than 3:1. If each parent had three alleles per gene instead of two, the math would change again. The 3:1 ratio is diagnostic of a specific mechanism, and it's the signature that the mechanism is operating.


**Third, inheritance is probabilistic at the individual level, deterministic at the population level.** Any single F2 plant could be TT, Tt, or tt — we don't know in advance which. But if we look at hundreds or thousands of F2 plants, the ratios emerge with high precision. This is the same principle that governs coin flips: any single flip is unpredictable, but a thousand flips will be close to 500 heads. Mendel's insight was to treat heredity statistically, which is why he needed large numbers of plants.


### Common Misconception


**"Dominant means the allele is stronger or better."** In ordinary speech, "dominant" has connotations of being more common, more powerful, or more desirable. None of this is true of dominant alleles in genetics. Dominance is just a statement about what happens in heterozygotes — about which allele's phenotype appears when the two alleles are different. A dominant allele can be much rarer than a recessive allele (for example, Huntington's disease, which we'll meet in Chapter 12, is caused by a dominant allele that is fortunately rare). A dominant allele can be worse for the organism (many disease-causing alleles are dominant). A dominant allele can have no obvious relationship to the recessive allele's "strength" at a molecular level. All "dominant" means is: **when paired with the recessive allele, this is the phenotype you see.** Nothing more.


## 2.4 The Second Law — Independent Assortment


Mendel's second experiment was subtler and more ambitious. Instead of tracking one trait at a time, he tracked two.


Consider seed shape (round vs. wrinkled) and seed color (yellow vs. green). Pure-breeding round-and-yellow crossed with pure-breeding wrinkled-and-green gives an F1 generation that is, uniformly, round and yellow. So round is dominant to wrinkled, and yellow is dominant to green — two separate dominance relationships.


Now cross F1 with F1 (equivalent to self-pollination). What do you see in F2?


Mendel's data: out of 556 F2 seeds, there were **315 round-yellow, 108 round-green, 101 wrinkled-yellow, and 32 wrinkled-green.**


That ratio — approximately **9:3:3:1** — is the signature of independent assortment. Let me show you how it arises and why it's significant.


Set up the cross formally. Let R = round allele, r = wrinkled allele. Let Y = yellow allele, y = green allele. F1 individuals are heterozygous at both genes: genotype RrYy. Now: when an F1 plant produces a gamete (pollen or egg), it passes one allele from each gene. If the two genes assort independently, the F1 plant produces four equally likely types of gametes: RY, Ry, rY, ry.


When two such F1 plants cross, each plant contributes one gamete, and any of the four possible gametes from each parent can combine with any of the four from the other. That's a 4×4 = 16-cell Punnett square:


|  | RY | Ry | rY | ry |
|---|---|---|---|---|
| **RY** | RRYY | RRYy | RrYY | RrYy |
| **Ry** | RRYy | RRyy | RrYy | Rryy |
| **rY** | RrYY | RrYy | rrYY | rrYy |
| **ry** | RrYy | Rryy | rrYy | rryy |


Now classify each cell by **phenotype** (what the seed actually looks like), using our dominance rules (R dominant to r, Y dominant to y):


- Any cell with both at least one R and at least one Y → **round, yellow**
- Any cell with at least one R but no Y → **round, green**
- Any cell with no R but at least one Y → **wrinkled, yellow**
- Any cell with no R and no Y → **wrinkled, green**


Counting: 9 of the 16 cells are round-yellow, 3 are round-green, 3 are wrinkled-yellow, 1 is wrinkled-green. The ratio is **9:3:3:1**. Mendel's data (315:108:101:32) matches within sampling error.


The critical assumption that makes this work is that the two genes assort independently — that a gamete getting R vs. r has no effect on whether it gets Y vs. y. This is Mendel's **second law**, the **law of independent assortment**. In modern language: genes located on different chromosomes assort independently into gametes. (Mendel got lucky here — most of the traits he studied happened to be on different chromosomes. Genes on the same chromosome don't assort independently; they show linkage, a phenomenon discovered much later and touched on in Chapter 11.)


### Definition: Mendel's Laws of Heredity


**Mendel's First Law (Segregation):** Each individual carries two alleles per gene. In forming a gamete, one allele is passed, chosen at random from the two. Both alleles have equal probability of being passed.


**Mendel's Second Law (Independent Assortment):** Alleles at different genes are passed into gametes independently of one another — the allele passed at one gene does not affect which allele is passed at another gene.


In plain language: you have two copies of every gene; when you make a sperm or egg cell, each one gets a random one of the two copies; and the random draws at different genes are independent of each other. This is the deep principle behind every inheritance calculation in classical genetics.


## 2.5 Working with Punnett Squares — A Practical Tour


Punnett squares are the workhorse tool of Mendelian genetics calculations. Let's work through several cases so you can fluently produce the expected ratios from any cross.


**Case 1: Single gene, heterozygote × homozygous recessive (test cross).** Cross Tt × tt. Each parent makes gametes:


- Tt parent: half T, half t
- tt parent: all t


Punnett:


|  | T | t |
|---|---|---|
| **t** | Tt | tt |
| **t** | Tt | tt |


Offspring: half Tt (tall), half tt (short). Ratio 1:1. This is called a **test cross** because it tests whether an unknown tall plant is TT or Tt: if all offspring are tall, the parent was TT; if offspring are half tall and half short, the parent was Tt.


**Case 2: Single gene, incomplete dominance (preview of Chapter 5).** Suppose we're not in Mendel's pea world but in a world where a heterozygote is intermediate — say, a pink snapdragon from red × white parents. Cross two pink plants (both Rr, but now R and r are codominant/incomplete). Offspring:


- 1/4 RR (red)
- 2/4 Rr (pink)
- 1/4 rr (white)


Phenotype ratio is now 1:2:1 (red:pink:white), not 3:1. The mathematical structure is the same; the phenotype-to-genotype mapping has changed. This is why Mendel needed to choose traits with clean dominance relationships — anything else would have muddied the ratios.


**Case 3: Two genes, both heterozygous × both homozygous recessive.** Cross RrYy × rryy. Each RrYy parent makes four kinds of gametes (RY, Ry, rY, ry) in equal proportion. The rryy parent makes only ry gametes. So offspring genotypes are all 1/4:


- 1/4 RrYy (round, yellow)
- 1/4 Rryy (round, green)
- 1/4 rrYy (wrinkled, yellow)
- 1/4 rryy (wrinkled, green)


Phenotype ratio 1:1:1:1. This is a two-gene test cross and is a beautifully clean way to confirm that two genes assort independently.


**Case 4: Computing a specific offspring probability without drawing the full square.** For many practical problems, you don't need the whole Punnett square. If a cross is Aa × Aa, and you want to know the probability of an aa offspring, it's just (1/2)(1/2) = 1/4. If you want the probability of Aa specifically (not just "A-dominant phenotype"), it's 2×(1/2)(1/2) = 1/2, because there are two ways to get heterozygous offspring (A from parent 1 and a from parent 2, or vice versa).


For two independent genes, probabilities multiply. For AaBb × AaBb, the probability of an offspring being aabb is (1/4)(1/4) = 1/16. This is why the 9:3:3:1 ratio divides the 16 cells the way it does — the probabilities of events at each gene multiply, and 1/16 × 16 cells = the proportions we computed.


The arithmetic is simple; developing intuition for it takes practice. That's what the exercises at the end of this chapter are for.


## 2.6 Why Mendel Was Ignored — A Lesson in Scientific Reception


Mendel published his results in 1866 in the *Proceedings of the Natural History Society of Brünn*, a respectable but obscure journal. He sent reprints to several prominent biologists, including Carl von Nägeli, a leading authority on heredity at the time. Nägeli read it, didn't understand it, wrote back with a condescending suggestion that Mendel try different experiments, and filed the paper away.


For the next 35 years, almost nobody read Mendel. There are a few cited references to his work in the intervening literature, but they are fleeting and do not recognize what Mendel had actually done. Mendel himself eventually became the abbot of his monastery and stopped doing experimental work; he died in 1884 without any suggestion that his discovery would be remembered.


Then, in 1900, **three separate biologists** — Hugo de Vries in Holland, Carl Correns in Germany, and Erich von Tschermak in Austria — independently replicated the essential results of Mendel's work in their own plant experiments, all within a few months of each other. Each then discovered Mendel's 1866 paper while searching the literature. Each cited it. Each conceded priority. From 1900 onward, "Mendelism" became the organizing framework of the new science of genetics (a word coined in 1905 by William Bateson, one of the early enthusiasts of the rediscovered Mendel).


Why was Mendel ignored for 35 years? Historians of science offer several answers, none of them completely satisfying alone.


**The audience wasn't ready.** The prevailing framework in 19th-century biology was Darwinian evolution focused on continuous variation — the slow accumulation of small differences as natural selection acted on populations. Mendel's discrete, yes/no traits looked peripheral to this framework. Reviewers like Nägeli didn't see how Mendel's pea ratios were supposed to illuminate the gradual evolution of continuous traits like body size. (They do, as R. A. Fisher showed in the 1910s — but that synthesis was fifty years away.)


**The journal was obscure and the paper dense.** The statistics Mendel used were unfamiliar to most biologists. His use of ratios and combinatorics read as abstract, mathematical, almost un-biological. 19th-century biology was largely descriptive; mathematical biology was a minority pursuit.


**Nobody else was doing the same experiment.** It took 35 years until three other biologists happened upon similar cross-breeding experiments (largely because the tools and traditions of hybridization research had matured by 1900). Until they saw the pattern themselves, Mendel's 1866 paper had no context — it was a correct answer to a question nobody else was yet asking clearly.


The lesson is worth absorbing: science is a social process. Even a correct, well-demonstrated result needs an audience prepared to understand it, a community of researchers running similar experiments, and repeat independent discoveries before it becomes established. Mendel was right, alone, in 1866. He was right, confirmed, recognized, and absorbed into the scientific mainstream by 1905. Those 35 years are a cautionary tale about how even brilliant work can fail to propagate.


### Common Misconception


**"Scientists immediately recognize good work."** Popular scientific storytelling often presents a great discovery and its adoption as nearly simultaneous. It was not so for Mendel, and it is not so in general. Major scientific discoveries frequently go unrecognized for years or decades — Barbara McClintock's work on transposable elements (the 1940s–50s, recognized with a Nobel Prize in 1983), Lynn Margulis's work on endosymbiotic origin of mitochondria (1960s, widely accepted only in the 1980s), and the plate tectonics revolution (1910s proposals by Wegener, confirmed only in the 1960s) are other examples. Understanding that science can be slow to recognize good work is part of understanding how science actually operates — and part of being a thoughtful reader of current scientific controversies, where the mainstream today may be revised tomorrow.


## 2.7 Your Report, Chapter 2


> **Your Report, Chapter 2**


> The envelope is still closed, but let's ask: when you open it, one of the sections will describe several genetic traits and state what genotype you carry at each — something like "ABCC11 gene: GG, associated with wet earwax (typical European type)" or "HERC2 gene: AG, associated with a mix of blue and brown eye color alleles." Every entry of this form is straightforwardly Mendelian — a single gene with discrete alleles, showing a traceable phenotype pattern.


> **Notice what kind of claim this is.** It's the simplest kind of genetic claim: single gene, small number of alleles, clear dominance relationships. This is **tier 1 science** — strongly established, reliable, essentially certain. The test tells you which alleles you carry at these specific, well-characterized loci. If it says you carry GG at ABCC11, you carry GG.


> **Notice what the claim doesn't do.** It doesn't (usually) tell you anything about your intelligence, personality, disease risk for most conditions, or other complex traits. The Mendelian traits on the report are a small, selected set of clean cases — ones where a single gene has a clear effect. Most traits you care about are not on this part of the report because most traits are not Mendelian in this clean way. Chapter 5 will explain why most real traits are complex rather than simple.


> **Genes that appear in this section:** commonly a handful of earwax-type, taste-perception (bitter taste, cilantro aversion), hair-curl, eye-color-influencing loci. These are showy and fun — "yes, your report claims you can taste PTC bitter compounds" — but they are a narrow slice of your genome. The heavy clinical content (carrier status, polygenic risk, ancestry, drug metabolism) lives elsewhere in the report, and we'll encounter each in its own chapter.


> For now: when you eventually open the envelope and see these Mendelian trait calls, remember what we've just done in this chapter. You now know exactly what "GG" means (you are homozygous at this position), what "AG" means (you are heterozygous), what "dominant" means (the phenotype expressed in heterozygotes), and what it would mean if the test said "you carry the XYZ variant" for some single-gene trait. Every entry of this form is built on Mendel's 1866 paper.


## 2.8 Against Both Determinism and Denialism (Chapter 2 edition)


A brief but essential note. Mendel's traits are exactly the cases where genetic determinism is most nearly correct. If you are homozygous for the recessive allele in one of Mendel's pea experiments, you WILL be short — not "probably short" or "short if your environment cooperates," but short. For these single-gene, strong-effect, clean-dominance traits, genes are close to destiny.


This is an important admission. Some genetic effects are near-deterministic. We should not be embarrassed to say so.


But — and this is crucial — **most traits people care about are not like Mendel's pea height.** Human height is the product of hundreds of genes and substantial environmental effects (Chapter 5 and Chapter 15 will return to this). Intelligence is the product of thousands of variants and enormous environmental effects (Chapters 15, 16, and 21). Disease risk for most common conditions (diabetes, heart disease) involves hundreds of variants, none deterministic. The Mendelian cases that Mendel studied — and that dominate intro-biology textbooks — are **unrepresentatively simple**.


So the right position is: yes, there exist traits where genetic determinism is nearly correct — namely, single-gene Mendelian disorders. But the popular "genes are destiny" story takes these simple cases as the template for everything, which is exactly where it goes wrong. Genes-are-destiny is right for sickle cell disease and Huntington's (Chapter 12) and wrong for nearly everything else.


Symmetrically, the denialist position — "genes don't really matter" — is wrong even for Mendel's peas. The pea plant's height **is** determined by its alleles, and no amount of social construction or environmental intervention will make a homozygous-recessive dwarf pea tall. Denialism fails on the clean Mendelian cases first, before it even gets to the complex cases.


The middle position is the one this chapter strengthens: **for a narrow but real set of traits, genes nearly determine phenotype; for a much wider set of traits — the ones most people actually care about — genes set a range within which environment and chance operate.** Learning to tell which kind of trait you're looking at is central to reading genetics well.


## 2.X Exercises


### Concept Check


**Q1.** A pure-breeding purple-flowered pea plant is crossed with a pure-breeding white-flowered pea plant. All F1 offspring are purple. When F1 plants are self-pollinated, the F2 generation shows 3 purple : 1 white. Use this pattern to determine: (a) which allele is dominant and which recessive, and (b) the genotypes of the two pure-breeding parents and the F1 plants.


Hint
The allele that's expressed in the F1 heterozygotes is the dominant one. Pure-breeding means homozygous.


**Answer:** The F1 plants are all purple even though they came from a purple × white cross, so the F1 plants must be heterozygous and expressing the dominant trait. Therefore **purple is dominant and white is recessive.** Let P = purple allele (dominant), p = white allele (recessive).


(a) Purple is dominant; white is recessive.


(b) The pure-breeding purple parent must be homozygous: **PP**. The pure-breeding white parent must be homozygous: **pp** (if it were Pp, it would show the purple phenotype, not white, because P is dominant). The F1 plants, formed by PP × pp, are uniformly **Pp** (heterozygous). When Pp × Pp is crossed (or Pp is self-pollinated), the offspring distribute as 1/4 PP : 2/4 Pp : 1/4 pp — which is 3/4 purple phenotype (PP and Pp both look purple) and 1/4 white phenotype (only pp is white). This gives the observed 3:1 ratio in F2.


---


**Q2.** Explain in your own words the difference between a genotype and a phenotype. Give one example where two different genotypes have the same phenotype, and explain why.


Hint
Think about a heterozygote and a homozygous-dominant individual in Mendel's pea experiments.


**Answer:** A **genotype** is the specific combination of alleles an individual carries at a gene — what's actually present in the DNA. A **phenotype** is the observable trait that results from that genotype (possibly modulated by environment).


The key point is that the mapping from genotype to phenotype is not one-to-one. In Mendel's pea experiments, both the homozygous-dominant genotype **TT** and the heterozygous genotype **Tt** produce the same phenotype: tall. They look identical because T is dominant to t — when T is present in even one copy, the plant is tall, regardless of what the other allele is. So two different genotypes (TT and Tt) yield the same phenotype (tall). A test cross (crossing the tall plant with a homozygous-recessive tt plant, as described in Section 2.5) can distinguish TT from Tt by examining the offspring: a TT parent produces only tall offspring, while a Tt parent produces roughly half tall and half short offspring.


More generally, genotype-to-phenotype mappings can be much more complex than this clean dominant/recessive case — incomplete dominance, codominance, epistasis, environmental effects, and developmental noise can all produce situations where the same genotype produces different phenotypes or vice versa. Chapter 5 will explore this complexity.


---


**Q3.** In a cross of two heterozygous pea plants (Tt × Tt), what is the probability that a single offspring has the tt genotype? Show the reasoning step by step.


Hint
Each parent passes one allele to the offspring, chosen at random from its two.


**Answer:** Each parent is Tt, so each parent can pass either T (with probability 1/2) or t (with probability 1/2) to the offspring. For the offspring to be tt, both parents must pass t.


The probability of parent 1 passing t = 1/2.
The probability of parent 2 passing t = 1/2.
These events are independent (each parent's choice is not affected by the other's).


So the probability both pass t = (1/2)(1/2) = **1/4.**


This matches the Punnett square in Section 2.2 (one out of four cells is tt) and Mendel's observed 3:1 tall:short ratio in F2 (approximately 3/4 of offspring are tall, 1/4 are short).


---


**Q4.** What is Mendel's Law of Independent Assortment? State the law in your own words, and describe what experimental result supports it.


Hint
What happens when you cross plants that differ in two traits simultaneously?


**Answer:** **Mendel's Law of Independent Assortment** states that the alleles of different genes segregate into gametes independently of one another. That is: whether an individual passes a particular allele at gene A has no effect on which allele it passes at gene B. The allele choice at each gene is an independent random draw.


The key experimental result supporting this law is the **9:3:3:1 ratio** observed in the F2 generation of a dihybrid cross (Section 2.4). When two pure-breeding pea lines differing in two traits (e.g., round-yellow vs. wrinkled-green) are crossed to get F1 heterozygotes (RrYy), and the F1s are intercrossed, the F2 generation shows four phenotype categories in approximately 9:3:3:1 proportions. This specific ratio is what you'd predict if — and only if — each gene's alleles segregate independently of the other's. If the alleles at the two genes moved together into gametes as a linked pair, you'd see a very different ratio (more round-yellow and wrinkled-green, fewer of the "mixed" phenotypes). Mendel's observation of 315:108:101:32 (a good match to 9:3:3:1) is strong experimental evidence for independent assortment.


**Caveat (anticipating Chapter 11):** This law holds for genes located on different chromosomes. Genes on the same chromosome can be "linked" and do NOT assort independently. Mendel got lucky that the seven pea traits he studied happened to be on different chromosomes or were far enough apart to appear unlinked in his sample sizes. Linkage is one of the first major additions to Mendel's framework that 20th-century geneticists developed.


---


**Q5.** What does it mean to say that a trait "skips a generation"? Use the framework of dominant and recessive alleles to explain this observation, and give a specific example of how this can happen.


Hint
Think about a recessive trait that is invisible in heterozygotes but reappears in homozygotes.


**Answer:** A trait "skips a generation" when it is visible in a grandparent, absent in a parent, and reappears in a grandchild. This is a classic signature of **recessive inheritance**.


Here's how it works. Suppose a trait (call it T for "trait of interest") is caused by a recessive allele t. Someone homozygous recessive (tt) shows the trait. If that person has children with an unaffected partner who is a heterozygous carrier (Tt), the children can be either Tt (carriers, not showing T) or tt (showing T) — depending on which allele the affected parent passes (always t, since they're tt) and which the carrier parent passes (T or t, equally likely). So half the children are affected, half are carriers.


Now suppose instead that the affected grandparent (tt) has children with an unaffected homozygous partner (TT). All children are Tt — unaffected carriers. The trait doesn't show in this generation. Now one of those Tt carriers has children with another Tt carrier — and in this grandchild generation, 1/4 of the children will be tt, showing the trait. The trait has "skipped" the parent generation and reappeared in the grandchildren.


**Specific example (preview of Chapter 12):** Cystic fibrosis is caused by recessive mutations in the CFTR gene. A grandparent might be homozygous for a CFTR mutation (cf/cf), have cystic fibrosis, and have children who are all heterozygous carriers (Cf/cf). These carrier children don't have the disease themselves. If two of them (or, more realistically, two unrelated carriers) have children together, about 1/4 of those grandchildren will be cf/cf and have cystic fibrosis — the trait has skipped the carrier-parent generation. This is why carrier screening is important for families with a history of recessive genetic disease.


### Application Problems


**Q1.** Consider two genes in peas, both of which you can assume assort independently. Seed color: Y = yellow (dominant) vs. y = green (recessive). Pod color: G = green pod (dominant) vs. g = yellow pod (recessive). A dihybrid plant YyGg is crossed to yygg. Using the multiplication rule (rather than drawing the whole Punnett square), compute the expected fraction of offspring that are: (a) yellow seed, green pod; (b) yellow seed, yellow pod; (c) green seed, green pod; (d) green seed, yellow pod. Verify that the four fractions sum to 1.


Hint
For each gene, compute the probability of each phenotype separately, then multiply across genes (since they're independent).


**Answer:** First, consider each gene separately.


**For seed color (Y/y gene):** The cross is Yy × yy. The Yy parent passes Y with probability 1/2, y with probability 1/2. The yy parent passes y with probability 1. So offspring are: 1/2 Yy (yellow phenotype), 1/2 yy (green phenotype). Probability of yellow seed = 1/2; probability of green seed = 1/2.


**For pod color (G/g gene):** The cross is Gg × gg. Same structure: 1/2 Gg (green pod), 1/2 gg (yellow pod). Probability of green pod = 1/2; probability of yellow pod = 1/2.


Now multiply for each combination (since the genes assort independently):


(a) **Yellow seed, green pod** = P(yellow) × P(green pod) = (1/2)(1/2) = **1/4**


(b) **Yellow seed, yellow pod** = P(yellow) × P(yellow pod) = (1/2)(1/2) = **1/4**


(c) **Green seed, green pod** = P(green) × P(green pod) = (1/2)(1/2) = **1/4**


(d) **Green seed, yellow pod** = P(green) × P(yellow pod) = (1/2)(1/2) = **1/4**


Sum: 1/4 + 1/4 + 1/4 + 1/4 = 1. ✓


**Check:** The expected ratio is 1:1:1:1, which is exactly what we'd expect from a dihybrid test cross (two heterozygous genes crossed with homozygous-recessive genes) — matching the general rule stated in Section 2.5 Case 3. The multiplication rule gives the right answer much faster than drawing a 4×2 Punnett square would have.


---


**Q2.** A couple is worried about cystic fibrosis. The husband's grandmother had cystic fibrosis (cf/cf). The husband himself does not have cystic fibrosis. The wife has no family history of the disease. The couple is considering testing to determine whether to screen their future children. Using Punnett-square reasoning and the fact that cystic fibrosis is autosomal recessive:


(a) What are the possible genotypes of the husband, given that his grandmother was affected but he is not?


(b) Assume, for simplicity, that the husband's grandmother was cf/cf, and the husband's grandfather was Cf/cf (a carrier). What is the probability that the husband is Cf/cf (a carrier) vs. Cf/Cf (not a carrier)?


(c) Suppose the husband's probability of being Cf/cf is estimated at 1/2 (roughly what the preceding part would give). Assume the wife is not a carrier. What is the probability that any one of their children will have cystic fibrosis?


(d) Suppose the wife's pre-test probability of being a carrier is 1/25 (roughly the US average frequency). Now what's the probability that any one of their children will have cystic fibrosis?


Hint
Work through the pedigree generation by generation. For each child, the probability of being affected is the probability that both parents pass the cf allele, which depends on their genotypes.


**Answer:**


**(a) The husband's possible genotypes.** The husband's grandmother is cf/cf. His grandmother's children — the husband's parent — must have received a cf allele from the grandmother. (The grandmother can only pass cf, since she's homozygous.) So the parent is either Cf/cf (carrier, if the grandfather passed Cf) or cf/cf (affected, if the grandfather passed cf). Assuming the husband's parent is not affected (is alive, unaffected, had children), the parent is Cf/cf.


The husband's parent is Cf/cf. The parent passes either Cf (1/2) or cf (1/2) to the husband. The husband's other parent (the other grandparent's child) has a less specified history; let's assume they are Cf/Cf (not a carrier) for simplicity — this is not quite right for a general case but captures the main logic.


Then the husband's genotype is Cf/Cf (with probability 1/2) or Cf/cf (with probability 1/2). Both are consistent with the husband not having cystic fibrosis. So the husband's possible genotypes are **Cf/Cf or Cf/cf**.


**(b) Probability husband is Cf/cf.** Set up the pedigree step by step.


- Grandmother: cf/cf — passes only cf.
- Grandfather: Cf/cf — passes Cf with probability 1/2, cf with probability 1/2.
- Their child (the husband's parent): either Cf/cf (if grandfather passed Cf, probability 1/2) or cf/cf (if grandfather passed cf, probability 1/2). Since we are told the parent is unaffected, the parent is Cf/cf, conditional on having no cystic fibrosis.
- Assume the husband's other grandparent pair contributed Cf/Cf (a simplification consistent with no known CF on that side). The husband's parents are therefore Cf/cf × Cf/Cf.
- Their children: 1/2 Cf/Cf, 1/2 Cf/cf. Neither genotype presents with CF.


Since the husband is unaffected (which is true for both possible genotypes), no further conditioning applies. **P(husband is Cf/cf) = 1/2.**


**(c) Probability of affected child, assuming wife is Cf/Cf.** If the wife is Cf/Cf, she passes only Cf, so no child can be cf/cf: **P(affected child) = 0.** This assumption trivializes the problem — the more informative scenario, which the question is really pointing at, is part (d), where the wife's carrier status is drawn from the population.


**(d) Probability of affected child, with realistic carrier frequencies.**


Let A = event husband is Cf/cf (probability 1/2 from part b).
Let B = event wife is Cf/cf (probability 1/25 given the population base rate).
These events are independent (husband and wife are unrelated).


**P(both carriers) = (1/2)(1/25) = 1/50.**


Given both carriers, the probability that any one child is cf/cf (affected) is 1/4 (standard Mendelian, Cf/cf × Cf/cf).


**P(child affected) = P(both carriers) × P(cf/cf | both carriers) = (1/50)(1/4) = 1/200.**


So any one child has about a 1/200 (0.5%) chance of having cystic fibrosis. For comparison, the population baseline for a random couple (where both parents have a 1/25 carrier probability) is P(affected) = (1/25)(1/25)(1/4) = 1/2500 (0.04%). The husband's family history has multiplied the risk by roughly 12×.


This calculation motivates genetic testing for couples with family histories of recessive disease — and illustrates why the "skipping a generation" phenomenon from Q5 matters clinically. (We'll revisit carrier screening ethics and practice in Chapter 12.)


---


**Q3.** In a two-gene Punnett square (dihybrid cross of AaBb × AaBb, with both genes showing simple dominance), you get the classic 9:3:3:1 phenotype ratio. What ratio of offspring genotypes would you expect? Specifically, what fraction of offspring are (a) AABB, (b) AaBB, (c) AaBb, (d) aabb? Verify that the nine distinct genotypes sum to 1.


Hint
Use the multiplication rule. Each gene independently gives 1/4 AA : 2/4 Aa : 1/4 aa.


**Answer:** For each gene, the cross Aa × Aa gives 1/4 AA, 1/2 Aa, 1/4 aa. Similarly for Bb × Bb. Since the two genes assort independently, genotypes at the two genes multiply.


The nine genotype combinations and their probabilities:


| Genotype | P(gene A) | P(gene B) | Product |
|---|---|---|---|
| AABB | 1/4 | 1/4 | 1/16 |
| AABb | 1/4 | 1/2 | 2/16 |
| AAbb | 1/4 | 1/4 | 1/16 |
| AaBB | 1/2 | 1/4 | 2/16 |
| AaBb | 1/2 | 1/2 | 4/16 |
| Aabb | 1/2 | 1/4 | 2/16 |
| aaBB | 1/4 | 1/4 | 1/16 |
| aaBb | 1/4 | 1/2 | 2/16 |
| aabb | 1/4 | 1/4 | 1/16 |


Specifically:


(a) **AABB = 1/16**
(b) **AaBB = 2/16 = 1/8**
(c) **AaBb = 4/16 = 1/4**
(d) **aabb = 1/16**


Sum check: 1/16 + 2/16 + 1/16 + 2/16 + 4/16 + 2/16 + 1/16 + 2/16 + 1/16 = 16/16 = 1. ✓


**Phenotype check (connecting back to 9:3:3:1):**


- A- B- (dominant at both): AABB + AABb + AaBB + AaBb = 1/16 + 2/16 + 2/16 + 4/16 = 9/16 ✓
- A- bb (dominant at A, recessive at B): AAbb + Aabb = 1/16 + 2/16 = 3/16 ✓
- aa B- (recessive at A, dominant at B): aaBB + aaBb = 1/16 + 2/16 = 3/16 ✓
- aa bb (recessive at both): aabb = 1/16 ✓


Phenotype sum: 9:3:3:1 ✓


This is the full genotype distribution underlying the phenotype ratio. Notice how much information is hidden by only looking at phenotypes — there are 9 distinct genotypes but only 4 distinct phenotypes, because dominance collapses several genotypes into one phenotype class. Techniques in molecular biology (from Chapter 3 onward) let us distinguish the genotypes directly, rather than inferring them from crosses — a major advance over the phenotype-only era of classical genetics.


### Think Deeper


**Q1.** Suppose you discover a new plant species where, unlike peas, heterozygotes show an intermediate phenotype between the two homozygotes (incomplete dominance — the preview in Section 2.5 Case 2). A naive observer crosses two such plants and sees offspring in a 1:2:1 phenotypic ratio. This observer argues: "This is clearly blending inheritance — the intermediate form is just a blend of the two extremes, and the 1:2:1 is just what you'd expect from random combinations."


Is the naive observer right? What's the key observation that distinguishes blending inheritance from incomplete dominance, even though both can produce intermediate phenotypes in heterozygotes?


**Discussion:** The naive observer is almost right but crucially wrong. The distinction turns on what happens in subsequent generations.


**Under genuine blending inheritance,** the intermediate heterozygote should produce offspring that are uniformly intermediate (or at least tightly clustered around intermediate). Blending predicts that once you mix red and white paint to get pink, you cannot recover red or white from pink — the information has been destroyed.


**Under incomplete dominance with particulate inheritance,** the intermediate heterozygote (Rr, in our red-pink-white example) produces offspring showing all three phenotypes when crossed with another intermediate: 1/4 red (RR), 1/2 pink (Rr), 1/4 white (rr). The pink heterozygotes can "re-separate" the original alleles, because the alleles were never physically blended — they were just both expressed, producing an intermediate phenotype in the heterozygote.


So the **critical test**: cross two intermediate (pink) plants. If blending is correct, all offspring should be intermediate (all pink). If particulate inheritance with incomplete dominance is correct, offspring should segregate into 1:2:1 red:pink:white.


Mendel's tests, of course, showed the latter pattern in pea experiments and similar for any organism with incomplete dominance. Red alleles and white alleles are not destroyed in pink heterozygotes — they're preserved intact and can separate again in the next generation. This is the critical test that rules out blending even when heterozygotes look intermediate.


**Deeper point:** Incomplete dominance and blending inheritance can produce the same F1 phenotype (the intermediate), but they produce very different F2 and later-generation results. Blending predicts convergence to uniform intermediate; incomplete dominance predicts segregation back to all three classes. The ability to re-derive pure-breeding lines from heterozygotes (red from pink × pink crosses, for example) is fundamental evidence that the particulate theory is correct even in cases where heterozygotes look intermediate.


This also connects to a common popular misconception about genetics: that heritability or genetic influence implies "you are some blend of your parents." In fact, you inherit discrete alleles from each parent, and your "blend" at any gene is a specific combination (homozygous-either-parent or heterozygous) rather than a continuous mixture. Even when a trait looks intermediate, its genetic basis is typically particulate.


---


**Q2.** In the chapter we claimed that it took 35 years for Mendel's work to be recognized, and gave several reasons — the audience wasn't ready, the journal was obscure, nobody else was running similar experiments. But there's another possibility we didn't discuss: **maybe Mendel was lucky**. That is, maybe Mendel's results were cleaner than they should have been, because he unconsciously or consciously selected the traits that fit his theory and dropped the ones that didn't. The statistician R. A. Fisher argued in 1936 that Mendel's published ratios are *too good* — closer to the expected 3:1 or 9:3:3:1 than random sampling should produce. What do you make of this possibility? Does it undermine the conclusions of this chapter? Under what circumstances would "too-good-to-be-true" data be a serious concern?


**Discussion:** This is a real controversy in the history of biology and has been debated for nearly a century. Let me lay out what's known and what it means.


**The Fisher critique.** In 1936, R. A. Fisher (a major early 20th-century geneticist and statistician) analyzed Mendel's published data using chi-squared tests. His finding: across the many crosses Mendel reported, the data match the predicted ratios *better* than chance alone would produce. The probability that Mendel's actual data would be this close to theoretical expectation, if randomly sampled, is very small. Fisher's conclusion: either Mendel or his assistants unconsciously (or consciously) selected data points that fit the theory, or discarded crosses that didn't. Fisher did not accuse Mendel of fraud outright, but did suggest some form of selection bias was at work.


**Possible resolutions.**


One view (Fisher and some successors): Mendel's data are too clean, and some degree of selection bias or unconscious adjustment is real. This doesn't mean Mendel's theory is wrong — the theory has been confirmed thousands of times in the century since. It means the specific data Mendel reported may have been "cherry-picked" in ways that overestimated cleanness.


Another view (various historians of biology): Mendel's experimental methodology may have been cleaner than Fisher credited. For example, if Mendel had a habit of re-counting unclear or intermediate seeds until he got a definite classification, the resulting data would be more discrete than a naive count would show — without conscious fraud. Alternatively, some re-analyses have suggested Fisher's statistical argument depends on specific assumptions that are not obviously correct.


A third view: The "too good" criticism is partly real but not devastating. Even granting that some of Mendel's reported counts look statistically unlikely, the overall pattern — 3:1 and 9:3:3:1 in huge samples, replicated by three independent rediscoveries in 1900, and replicated daily in genetics classrooms for a century — is robust. Mendel's conclusions are among the most solidly confirmed in all of biology.


**Does this undermine the chapter?** No, not really, for two reasons. First, the theoretical framework (particulate inheritance, the two laws) is supported by enormous bodies of evidence accumulated since 1900 by many independent researchers, with no possible connection to any selection bias by Mendel in 1866. Second, even if Mendel's specific published counts were somewhat cherry-picked, the qualitative pattern — yes, 3:1 ratios; yes, 9:3:3:1 ratios — is unambiguous and easily replicated.


**When would "too-good-to-be-true" data be a serious concern?** When the claim being made is novel, the replication is limited, and the statistical pattern depends on the specific data. In such cases, the possibility that the data have been selectively reported is a real threat to the conclusion. For Mendel, the modest concern about selection in the original 1866 dataset is more than compensated by century-plus of independent replication.


**Broader lesson.** Science doesn't rely on any single dataset being perfect. A theory that's confirmed by hundreds of independent experiments across many laboratories is robust even if any individual experiment is slightly questionable. Mendel's specific data quality is of historical interest; the theory itself is secure. This is a reminder of an important principle in scientific reading: trust the preponderance of evidence across many studies, not the cleanness of any single dataset. We'll return to this when we discuss reading genetics news in Chapter 26.


---


**Q3.** Mendel chose peas partly because their traits were clean and categorical. Most human traits are not categorical — they are continuous (varying on a numerical scale). If Mendel had been unable to find clean discrete traits and had only had continuous traits to study (like human height), could he have discovered the same laws of heredity? What challenges would he have faced?


**Discussion:** This question is actually deeply illuminating about the history of genetics, because it addresses one of the main reasons Mendel was ignored for 35 years.


**Mendel probably could not have discovered his laws from continuous traits alone.** The reason is that continuous traits are typically **polygenic** — they arise from the combined action of many genes each with small effects, plus substantial environmental variation (Chapter 5 will develop this formally). The result is that continuous traits in offspring appear to blend smoothly with parents, and the discrete 3:1 and 9:3:3:1 ratios that Mendel saw are completely hidden by the smoothing effect of many genes and environments.


If Mendel had tried to study human height in a family, here's what he'd have seen: parents have specific heights; children have heights clustered somewhere between the parents, with substantial variation around the average. The heights look continuous and roughly intermediate — exactly the pattern predicted by blending inheritance. There is no obvious 3:1 ratio, no 9:3:3:1, no crisp Punnett square interpretation.


This is, in fact, roughly the mistake that 19th-century biologists like Francis Galton (Darwin's cousin) made. Galton studied continuous human traits (height, intelligence test performance) and developed the first statistical framework for heredity — regression toward the mean, correlation coefficients, etc. — but concluded that heredity was essentially a blending process, because that's what continuous traits look like at first glance. Galton's mistake was not that his observations were wrong; it was that continuous traits disguise the discrete particulate mechanism operating underneath.


**How was the discrepancy eventually resolved?** The reconciliation came in 1918 with R. A. Fisher's paper "The Correlation Between Relatives on the Supposition of Mendelian Inheritance," which showed mathematically that if a continuous trait is affected by many genes (each with small Mendelian effects) plus environmental variation, the statistical patterns observed by Galton (blending-looking continuous traits with regression to the mean) are exactly what Mendelism predicts. Blending-looking inheritance is mathematically compatible with particulate inheritance, once you realize many particles are summing their effects. This synthesis — the "modern synthesis" of Mendelian genetics and quantitative biometry — took another decade to fully absorb, but by the 1930s biologists understood that continuous and discrete traits are both governed by the same Mendelian rules at the molecular level.


**So the answer to the original question:** No, Mendel almost certainly could not have discovered his laws from continuous traits alone. The discrete traits he chose were not a convenience — they were the essential tool that let him see the particulate mechanism. Had he only had continuous traits, he would likely have reached a Galtonian conclusion (heredity is a smoothing, regression-to-the-mean process) and missed the discreteness entirely. This is a beautiful example of how the choice of system can make or break a scientific discovery: the right organism and right traits reveal a pattern that the wrong ones would hide.


**Forward connection to the book:** This also motivates why the later chapters of this book (especially Chapters 14, 15, 21) are harder than the early ones. Once we're dealing with complex traits (height, intelligence, disease risk), we can't just run a Punnett square. We need the statistical apparatus of polygenic inheritance, heritability, and variance decomposition to see the Mendelian structure hiding beneath. Everything builds on the foundation in this chapter, but the real work of modern genetics is figuring out how discrete Mendelian inheritance produces the continuous patterns we actually see in people.


## Sources and Further Reading


- Mendel, G. (1866). *Versuche über Pflanzen-Hybriden* (*Experiments on Plant Hybrids*), Verhandlungen des naturforschenden Vereines in Brünn — the original paper; English translations widely available from MendelWeb (mendelweb.org).
- Griffiths, A.J.F., et al. *Introduction to Genetic Analysis* (current edition, W.H. Freeman) — standard undergraduate textbook treatment of Mendelian laws, Punnett squares, and the 3:1 and 9:3:3:1 ratios.
- Bateson, W. (1909). *Mendel's Principles of Heredity.* Cambridge University Press — the 1900s-era rediscovery and the coining of the term "genetics"; a primary-source window into scientific reception.
- Orel, V. (1996). *Gregor Mendel: The First Geneticist.* Oxford University Press — the standard scholarly biography, including discussion of the "too-good-to-be-true" Fisher controversy over Mendel's statistics.
- Online Mendelian Inheritance in Man (OMIM) at omim.org — curated catalog of single-gene human traits and disorders whose inheritance patterns follow the logic introduced in this chapter.


## Chapter Summary


Mendel did three things in one experimental program. He **chose the right system** — peas with discrete traits, self-pollinating and cross-pollinating easily, generations measured in months, thousands of individuals countable. He **applied the right methodology** — large sample sizes, controlled crosses, careful quantitative ratios. And he **drew the right conclusions** — heredity is carried by discrete particles (alleles), which segregate randomly into gametes (the First Law) and assort independently across genes (the Second Law). The signatures of this mechanism are the 3:1 ratio in F2 of a single-gene cross and the 9:3:3:1 ratio in F2 of a two-gene cross.


Genotype, phenotype, homozygous, heterozygous, dominant, recessive — these are the basic vocabulary of Mendelian genetics, all built from Mendel's experiments. The Punnett square is the visual tool for computing expected offspring ratios from any parental cross. For two independent genes, probabilities multiply — which is why (1/4)(1/4) = 1/16 and (1/2)(1/2) = 1/4.


From Chapter 1, we entered with the question of why pre-Mendelian theories failed: they assumed blending inheritance, which predicts variation decays. Chapter 2 has now answered: inheritance is particulate, variation is preserved because particles are preserved, and the specific mathematical ratios of offspring in controlled crosses are diagnostic of the underlying particulate mechanism. The theoretical advance is complete. What remains is the physical mechanism: **what is a particle made of?** That's Chapter 3, where we meet DNA — the molecular substrate of all the reasoning we've just done.


We also got our first clear view of the dual traps. For Mendel's clean single-gene traits, genetic determinism is approximately correct — having the tt genotype makes a pea plant short, period. For the complex traits of Chapter 5 and beyond, determinism fails because so many genes and environments are involved that no single genotype determines outcome. Recognizing when you're in Mendelian territory (narrow, important, clean) versus polygenic territory (broader, messy, most traits) is already one of the most useful skills this book teaches. Chapter 5 will start unpacking what's "beyond Mendel" — epistasis, polygenicity, incomplete dominance, and the many ways real traits deviate from pea-style simplicity. Chapter 15 will give us the statistical machinery to handle those complications rigorously.


The 23andMe envelope still sits unopened. One section of it — the "Traits" section with items like earwax type, bitter taste perception, and single-gene eye-color alleles — is now readable to you. You know what "homozygous" means. You know what "dominant" and "recessive" mean. You know why a particular genotype leads to a particular phenotype. By Chapter 27, every other section will also be readable. One step at a time.

© Socratopia — socratopia.app← PreviousThe Oldest Question — Why Do Children Resemble Their Parents?Next →The Molecule of Life•*You can now actually read the Traits section of that 23andMe report — earwax type, bitter taste, those single-gene items are pure Mendel. Ready to find out what those particles are physically made of in Chapter 3?

Download FreeSocratopia · No reading required · No language barrier