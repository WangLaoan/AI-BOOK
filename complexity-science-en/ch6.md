# Chapter 6: Network Basics


> **Background needed:** Linear algebra basics (matrix-vector multiplication, eigenvectors). See Appendix A.2.


In 1998, Sergey Brin and Larry Page were graduate students at Stanford with a hunch. The web was growing too fast for any classification scheme to keep up; the existing search engines (AltaVista, Excite, Lycos) returned long lists of pages ranked by keyword density, which produced wretched results because the people writing keywords were often spammers. Brin and Page noticed that the web was not just a collection of pages; it was a graph. Each page contained hyperlinks to other pages. The structure of who links to whom encoded a kind of distributed vote of confidence: if many pages link to a given page, that page is probably important; if a few important pages link to it, that page is probably very important.


The two students wrote down a simple algorithm to compute, for every page on the web, a ranking based on this recursive logic. They called it PageRank. The algorithm reduces, mathematically, to finding the dominant eigenvector of an enormous adjacency matrix (the matrix of who links to whom on the web). Brin and Page implemented it, attached a search front-end, and named the system Google. By 2000 it had taken over web search; by 2010 it had reorganized human knowledge access; by 2024 it was the foundation of a company worth more than two trillion dollars.


PageRank is the canonical example of a single graph-theoretic insight reshaping a global system. It is also a clean illustration of why network analysis matters in complex systems. The web is not just a collection of pages. The pattern of who links to whom is what determines value, attention, and ultimately what ideas spread. The network *is* the relevant object of analysis, not the individual nodes.


This chapter develops the basic apparatus of network analysis. It does five things. First, it introduces the language of graphs and their adjacency matrices. Second, it defines the key local structural quantities: degree, clustering, path length. Third, it introduces the four principal centrality measures (degree, betweenness, eigenvector, PageRank) and shows what each one captures. Fourth, it studies the simplest theoretical model of a random graph (Erdős and Rényi) and the surprising connectivity transition it exhibits. Fifth, it shows how PageRank is just an eigenvector of the right matrix and how that fact organizes a great deal of the technology you use every day.


By the end of the chapter you should be able to: move fluently between graph drawings, adjacency matrices, and edge lists; compute degree, betweenness, eigenvector centrality, and PageRank by hand on small graphs; state and explain the Erdős-Rényi giant-component phase transition; and recognize centrality computations as eigenvalue problems on the adjacency matrix.


## 6.1 Graphs, adjacency matrices, edge lists


A *graph* is a pair $(V, E)$
There are several variations to keep track of:


- An *undirected graph* has edges with no preferred direction. The friendship graph of a school is undirected: if A is friends with B, then B is friends with A.
- A *directed graph* has edges with direction. The follow graph of Twitter is directed: A can follow B without B following A.
- A *weighted graph* has edges with associated numerical weights. The road network of a country is naturally weighted by road length or driving time.
- A *multigraph* allows multiple edges between the same pair of vertices. A multilayer network might have several different edge types.
- A *simple graph* allows at most one edge between any pair of vertices and no self-loops. Most of this chapter assumes simple graphs unless noted.


The complete specification of a graph can be given in three equivalent ways.


The *adjacency matrix* $A$
The *edge list* is a list of pairs $(i, j)$
The *adjacency list* (often used in code) gives, for each vertex, the list of its neighbors. This is intermediate in efficiency between the matrix and the edge list and is often the most convenient for algorithms.


For example, consider a simple undirected graph on 4 vertices with edges $(1,2), (1,3), (2,3), (3,4)$
$A = \begin{pmatrix} 0 &#x26; 1 &#x26; 1 &#x26; 0 \\ 1 &#x26; 0 &#x26; 1 &#x26; 0 \\ 1 &#x26; 1 &#x26; 0 &#x26; 1 \\ 0 &#x26; 0 &#x26; 1 &#x26; 0 \end{pmatrix}.$