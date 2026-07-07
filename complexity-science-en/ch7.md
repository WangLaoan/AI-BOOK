# Chapter 7: Real Networks Are Not Random


> **Background needed:** Chapter 6's network vocabulary; basic probability (heavy-tailed distributions). See Appendix A.3.


In 1967, Stanley Milgram, a social psychologist at Harvard, ran one of the strangest experiments ever conducted in the social sciences. He gave a folder to 296 randomly chosen residents of Wichita, Kansas, and Omaha, Nebraska, and asked each of them to forward the folder to a particular target person: a stockbroker in Boston, Massachusetts. The catch was that no one was allowed to mail the folder directly; it had to be passed person-to-person, with each recipient forwarding it to someone they knew on a first-name basis whom they thought might know the target.


Of the 296 starting folders, 64 reached the target. The mean number of intermediaries was 5.2, with a median of 5 and a maximum around 10. In the United States of 1967, with about 200 million people, the typical chain length connecting any two people through first-name acquaintances was about six. Milgram's collaborators called it the "small-world phenomenon," and the popular phrase "six degrees of separation" was born.


Milgram's experiment had its problems (selection bias in the starting population, self-reported acquaintance graphs, missing data from chains that did not complete). But the basic finding has been replicated many times since with much better data. The Microsoft Instant Messenger study of 2008 used 240 million users and 30 billion conversations to compute average path lengths in the global IM network: the average is 6.6 hops, and 78% of pairs are connected within 7 hops. Recent Facebook studies of their billion-user social graph give an average path length around 4.7. Whatever the precise number, real social networks are *small-world*: the typical path length grows much more slowly than the network size.


Around the same time as Milgram, a parallel set of empirical observations was emerging about the *connectivity structure* of real networks. Vilfredo Pareto had noticed in the 1890s that the wealth distribution in society follows a power law (a small fraction of people hold most of the wealth). George Kingsley Zipf, in the 1930s, noticed that word frequencies in any natural language follow a power law (the most common word is twice as common as the second most common, three times as common as the third, and so on). Felix Auerbach in 1913 had noticed that city sizes follow a power law (a few enormous cities; a long tail of small towns). The observation is so robust across so many domains that it has been called the "universal" feature of empirical distributions.


Beginning in the late 1990s, researchers began noticing the same power-law structure in network degree distributions. The web has it (a few hugely connected pages; a long tail of barely-connected ones). Citation networks have it. Protein-interaction networks have it. Scientific collaboration networks have it. The internet's router-level topology has it. Albert-László Barabási and Réka Albert published the first systematic explanation in 1999 (preferential attachment), and the term *scale-free network* entered the technical vocabulary.


This chapter does three things. First, it formalizes the small-world phenomenon through the Watts-Strogatz model. Second, it formalizes scale-free networks through the Barabási-Albert preferential attachment model and derives the resulting power-law degree distribution. Third, it surveys real-world networks to confirm that small-world and scale-free properties really are pervasive, and discusses what their pervasiveness implies about the dynamics of real networks. Storyline B of the book (power laws as a universal signature) gets its first systematic treatment here; we will return to its mechanistic explanation in Chapter 10 (self-organized criticality).


By the end of the chapter you should be able to: define the clustering coefficient and average path length and compute them for small examples; construct a Watts-Strogatz small-world network and observe how rewiring affects clustering and path length; derive the Barabási-Albert degree distribution from preferential attachment; recognize the empirical signatures of small-world and scale-free networks in real data; and explain why the giant-component phase transition behaves so differently on scale-free networks than on Erdős-Rényi.


## 7.1 Small worlds


A key insight, due to Watts and Strogatz in 1998, is that small-world structure is *not* a special property of either random or regular networks. It is a hybrid that emerges from a small modification of either.


A *regular ring* lattice on $n$
A *random graph* with the same number of vertices and edges has very short path lengths ($\bar{d} \sim \log n / \log \bar{k}$
The Watts-Strogatz construction interpolates between these two. Start with a regular ring lattice. Then, for each edge, with some small probability $p_w$
Watts and Strogatz showed (and this was the heart of their celebrated 1998 *Nature* paper) that the average path length drops sharply with very small $p_w$
The mathematical content is that a few long-range shortcuts dramatically reduce average path length while having minimal effect on local clustering. Real networks, the Watts-Strogatz model suggests, achieve their small-world properties by combining mostly local connectivity (which preserves clustering) with a sprinkling of long-range edges (which short-circuit the network globally).


### Code: simulate Watts-Strogatz


```
import networkx as nx
import numpy as np
import matplotlib.pyplot as plt

n = 1000; k = 10
p_values = np.logspace(-4, 0, 25)
clustering = []; path_length = []

for p in p_values:
    G = nx.watts_strogatz_graph(n, k, p)
    clustering.append(nx.average_clustering(G))
    path_length.append(nx.average_shortest_path_length(G))

# Normalize to p=0 values
C0, L0 = clustering[0], path_length[0]
plt.semilogx(p_values, [c/C0 for c in clustering], 'o-', label='C(p)/C(0)')
plt.semilogx(p_values, [l/L0 for l in path_length], 's-', label='L(p)/L(0)')
plt.xlabel('rewiring probability p'); plt.legend(); plt.show()
```


The plot reproduces the famous Watts-Strogatz figure. Path length $L$
## 7.2 Scale-free networks


The Erdős-Rényi random graph has a Poisson degree distribution: degrees concentrate near the mean, and very high degrees are exponentially rare. Real networks are different. They have *heavy-tailed* degree distributions, often well-approximated by power laws:


$P(k) \sim k^{-\gamma}$← PreviousNetwork BasicsNext →Spreading Processes on Networks•*Six degrees is structural, a handful of long-range edges short-circuiting a clustered world, and the next chapter sets epidemics and cascades loose on exactly that scaffolding.

Download FreeSocratopia · No reading required · No language barrier