# Chapter 9: Stratified and Cluster Sampling Done Right (and Wrong)


A municipal water utility wants to estimate the average household water consumption in its service area. The area covers about 60,000 households spread across three zones: an older urban core with small lots, a mid-density suburban ring, and a newer outer suburb with larger lots and irrigation systems. The three zones are very different on water consumption. The utility's research team is considering two designs.


Design A: a simple random sample of 600 households drawn from the full service area.


Design B: a stratified random sample with 200 households drawn from each zone.


Design B is, for this question, the better design. The reasoning involves a small but important piece of theory: when a population has identifiable subgroups that differ on the variable of interest, sampling each subgroup separately can deliver a more precise estimate than sampling the whole. This chapter explains why, and also explains the symmetric story for cluster sampling, where the units within a cluster are similar to each other and the design intentionally samples whole clusters.


These two designs, plus their pathologies, complete our tour of probability sampling. After this chapter, Layer II is closed, and we can turn to causal inference.


## 9.1 Stratified Random Sampling


### Definition: Stratified Random Sampling


**Stratified random sampling** is a probability-sampling design in which the population is first divided into mutually exclusive subgroups called *strata*, and a random sample is drawn independently within each stratum.


In plain language: split the population into chunks where each chunk is internally similar, sample randomly from each chunk, and combine the results.


The combined estimate is constructed by weighting each stratum's sample mean by the stratum's known share of the population. For example, if stratum A is 50% of the population, stratum B is 30%, and stratum C is 20%, the stratified estimate is $0.5 \bar{x}_A + 0.3 \bar{x}_B + 0.2 \bar{x}_C$
### 9.1.1 Why Stratification Helps


The mathematical fact: when the strata are *internally homogeneous* (units within a stratum are similar to each other on the variable of interest) and *between-stratum heterogeneous* (different strata are different on the variable), stratified sampling has lower variance than SRS at the same total sample size.


The intuition: in an SRS of 600 from the water-utility population, the realized sample might happen to over-represent the high-consumption outer suburb (just by luck of the draw), and the resulting estimate would be pulled high. With stratified sampling, the design *guarantees* that 200 are from each zone (by construction), so the by-zone proportions are fixed and not subject to sampling luck.


The variance reduction depends on how different the strata are on the outcome. If the strata are very different (large between-stratum variability) and units within each stratum are similar (small within-stratum variability), stratified sampling is much better than SRS. If the strata are barely different from each other, stratified sampling is barely better than SRS.


A useful slogan for the design principle: *strata should be internally homogeneous and externally heterogeneous*. The opposite arrangement (heterogeneous within, similar across) gives you no benefit from stratification.


### 9.1.2 How Many Per Stratum: Two Allocation Rules


Once you've chosen strata, how do you divide your total sample size across them?


**Proportional allocation.** Each stratum's sample size is proportional to its share of the population. If a stratum is 30% of the population, it gets 30% of the sample. This produces a sample whose realized stratum proportions exactly match the population's, and the combined estimate is straightforward.


**Optimal (Neyman) allocation.** Each stratum's sample size is proportional to its share of the population *times* the standard deviation of the outcome within the stratum. Strata with more internal variability get more sample. This produces lower variance than proportional allocation when strata differ in internal variability.


In practice, proportional allocation is common because it's simpler. Optimal allocation requires estimates of within-stratum standard deviations, which are often not known in advance. The choice between them is a trade-off between simplicity and efficiency.


### 9.1.3 When Stratification Goes Wrong


Several pathologies can creep into a stratified design.


**Strata defined post hoc.** The design is supposed to define the strata *before* sampling, so the stratum probabilities are known and the sampling within each stratum is genuinely random. Analysts who define strata after looking at the data can inadvertently inject their own biases. The stratification then becomes a kind of model fitting rather than a design choice.


**Wrong strata.** If the strata you chose don't correspond to the dimensions on which the population varies on the outcome, stratification gains little. For the water-utility example, if you stratified by alphabetical order of last name (clearly unrelated to consumption), the stratified estimate would have variance no better than an SRS.


**Heterogeneous strata.** If the strata are internally heterogeneous (units within a stratum are not similar on the outcome), stratification doesn't reduce variance much. The mathematical condition for benefit is internal homogeneity; without it, the design's promise doesn't materialize.


**Incorrect weighting at aggregation.** When combining stratum estimates, each stratum's mean must be weighted by its known share of the population, not by its share of the sample. Using sample-share weights produces the SRS-like result (and worse, can be a biased version of it if the strata are unequal in size). This is a processing error of the kind we named in Chapter 4.


A subtle one: if stratum proportions in the population are not exactly known, the weighting introduces a small error. For well-defined strata (e.g., U.S. Census geographic divisions), the weighting is precise. For fuzzy strata (e.g., "young adults" vs. "older adults" defined at age 35), the weighting can be sensitive to where the boundary is drawn.


### 9.1.4 A Worked Example


A national education survey is interested in college enrollment rates among 18-to-24-year-olds. Past data suggests big regional differences. The survey designers decide to stratify by region (Northeast, Midwest, South, West) and to sample 600 from each region, for a total $n = 2400$
Suppose the regional population proportions are: Northeast 17%, Midwest 21%, South 38%, West 24%.


The within-region sample sizes (600 each) are not proportional to population. With proportional allocation, the South would get 0.38 × 2400 = 912 and the Northeast 408. The designers chose equal allocation instead, which is fine for getting precise estimates *within each region* (each region has 600), but the combined national estimate has to use the population weights, not the sample weights.


If each region's sample enrollment rate is $\hat{p}_{NE}, \hat{p}_{MW}, \hat{p}_S, \hat{p}_W$
$\hat{p}_{nat} = 0.17 \hat{p}_{NE} + 0.21 \hat{p}_{MW} + 0.38 \hat{p}_S + 0.24 \hat{p}_W$ and reports a 95% confidence interval. Is this trustworthy? What should be done differently?