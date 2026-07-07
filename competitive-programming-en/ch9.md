# Chapter 9: Strongly Connected Components


In an undirected graph, "connected" is straightforward: two vertices are in the same connected component iff there's a path between them. BFS or DFS from any vertex reveals its component in $O(n + m)$
Directed graphs are subtler. In a directed graph, there's a difference between "u can reach v" and "v can reach u." Two vertices are in the same **strongly connected component (SCC)** iff each can reach the other. SCCs partition the vertices of any directed graph into groups — within a group, every vertex reaches every other vertex; between groups, reachability is one-directional.


This chapter teaches two algorithms for finding SCCs in $O(n + m)$
## 9.1 Definition and Intuition


### Definition: Strongly Connected Component


In a directed graph $G$
In plain language, this means: within an SCC, everyone can reach everyone, following edge directions. Different SCCs are separated: reachability between them goes one way (or not at all).


### Example


Consider this small directed graph:


- Vertices: 1, 2, 3, 4, 5, 6, 7, 8
- Edges: 1→2, 2→3, 3→1, 2→4, 4→5, 5→4, 5→6, 6→7, 7→6, 7→8


SCCs:


Within each SCC, all vertices are mutually reachable. Between SCCs, edges go one-directionally: SCC $\{1,2,3\}$
### The Condensation DAG


If you collapse each SCC into a single "super-vertex," the graph you get is a DAG (directed acyclic graph). Call this the **condensation** $G^{scc}$
The condensation is always a DAG — if it had a cycle of SCCs, those SCCs would be mutually reachable and should have been a single SCC.


For our example:


Super-edges: A → B (from edge 2→4), B → C (from 5→6), C → D (from 7→8).


The condensation is a directed chain: A → B → C → D.


### Definition: Condensation


The **condensation** of a directed graph is the graph obtained by contracting each strongly connected component into a single vertex. The resulting graph is always a DAG.


### Why SCCs Matter


- **Many graph problems become trivial on DAGs.** If you can condense a general directed graph into its condensation DAG, then run DAG-specific algorithms, you get powerful reductions.
- **SCCs reveal structural information.** Which sets of vertices are fully interconnected? Which are one-way? For social networks, SCCs = "echo chambers" (Thread B, Section 9.5).
- **2-SAT.** The classical 2-SAT problem reduces to finding SCCs in an implication graph (Section 9.6).


## 9.2 Kosaraju's Algorithm


Kosaraju's is the simplest SCC algorithm to explain. It runs DFS twice.


### The Algorithm


```
Kosaraju(adj):
  n = len(adj)
  visited = [false]*n
  finish_order = []
  DFS1(u):
    visited[u] = true
    for v in adj[u]:
      if not visited[v]:
        DFS1(v)
    finish_order.append(u)
  for s from 1 to n:
    if not visited[s]:
      DFS1(s)

  adj_T = reversed graph
  visited = [false]*n
  components = []
  DFS2(u, component):
    visited[u] = true
    component.append(u)
    for v in adj_T[u]:
      if not visited[v]:
        DFS2(v, component)
  for s in reverse(finish_order):
    if not visited[s]:
      component = []
      DFS2(s, component)
      components.append(component)
  return components
```


Complexity: $O(n + m)$
### Why It Works


**Claim.** After the two passes, each DFS2 tree is one SCC.


**Key observation 1:** If $u$
**Key observation 2:** The vertex with the latest finish time in the first DFS pass belongs to a "source SCC" — an SCC in the condensation with no incoming edges from other SCCs. (This takes proof, but the intuition: a source SCC has no predecessors, so DFS completes it last.)


**Key observation 3:** When we run DFS2 on $G^T$
The same logic applies recursively: the next-latest-finishing unvisited vertex is in a source SCC of the remaining condensation. Repeat.


### Common Misconception


"Kosaraju's requires three DFS passes, two forward and one reverse." No — it's two DFS passes total. The first is on $G$
## 9.3 Tarjan's Algorithm


Tarjan's is slightly harder to understand but more practical: it finds all SCCs in a single DFS pass using discovery times and low-links — the same technique we used for bridges in Chapter 8.


### The Idea


For each vertex $u$
- **disc[u]** = DFS discovery time.


We only relax $\text{low}[u]$
If `low[u] == disc[u]`, then $u$
### The Algorithm


```
timer = 0
disc = [-1]*n
low = [-1]*n
on_stack = [false]*n
stack = []
components = []

TarjanDFS(u):
  global timer
  timer += 1
  disc[u] = low[u] = timer
  stack.push(u)
  on_stack[u] = true
  for v in adj[u]:
    if disc[v] == -1:
      TarjanDFS(v)
      low[u] = min(low[u], low[v])
    elif on_stack[v]:
      low[u] = min(low[u], disc[v])
  if low[u] == disc[u]:
    component = []
    while true:
      v = stack.pop()
      on_stack[v] = false
      component.append(v)
      if v == u:
        break
    components.append(component)

for s from 1 to n:
  if disc[s] == -1:
    TarjanDFS(s)
```


Complexity: $O(n + m)$
### Why It Works


The low-link at $u$
**Claim.** When `low[u] == disc[u]`, the vertices on the stack from $u$
The proof follows by induction on DFS tree structure, using the fact that back edges from within an SCC must stay within the SCC (or we'd be able to escape, contradicting `low[u] == disc[u]`).


### Kosaraju vs. Tarjan


| Feature | Kosaraju | Tarjan |
|---|---|---|
| DFS passes | 2 | 1 |
| Requires reverse graph | yes | no |
| Code complexity | lower | higher |
| Constant factor | slightly higher (two passes) | slightly lower |
| Preferred for SCC | often | often (especially for implementation simplicity) |


Both run in $O(n + m)$
## 9.4 Building the Condensation


Once you have the SCCs, building the condensation is simple.


```
BuildCondensation(adj, components):
  n = len(adj)
  scc_id = [0]*n   // which component each vertex belongs to
  for i, comp in enumerate(components):
    for u in comp:
      scc_id[u] = i

  num_sccs = len(components)
  cond_adj = array of num_sccs empty sets
  for u from 1 to n:
    for v in adj[u]:
      if scc_id[u] != scc_id[v]:
        cond_adj[scc_id[u]].add(scc_id[v])
  return cond_adj
```


Complexity: $O(n + m)$
Once you have the condensation DAG, you can run any DAG algorithm on it: topological sort, DP on DAG, longest path, etc.


## 9.5 Thread B Continues: Echo Chambers


### The Problem


> **Thread B, Chapter 9.** In a social network's directed follower graph (person $u$


### Modeling


This is exactly the SCC problem on the follower graph. Apply Tarjan's or Kosaraju's.


```
FindEchoChambers(follow_adj):
  return SCCs of follow_adj
```


Complexity: $O(n + m)$
Output: a list of SCCs, where each SCC of size > 1 is an "echo chamber." (SCCs of size 1 are just individuals; they're not meaningful echo chambers.)


### Interpretation


An echo chamber of size $k$
Identifying these is a precursor to many downstream analyses: which echo chambers dominate a network, how information flows between them (via the condensation DAG), and how to design interventions to bridge them.


## 9.6 Application: 2-SAT


A beautiful application of SCCs is solving **2-SAT**.


### The Problem


You have $n$
In general, SAT is NP-hard. But 2-SAT (exactly 2 literals per clause) is solvable in $O(n + m)$
### The Implication Graph


Each clause $(a \lor b)$
Build a graph with $2n$
### The Algorithm


1. Find SCCs of the implication graph.
2. If any variable $x_i$
Otherwise, a satisfying assignment can be constructed by topologically sorting the condensation DAG and processing in reverse topological order.


Complexity: $O(n + m)$
We'll not implement this fully, but it's a striking example of how SCC plumbing enables elegant solutions to seemingly unrelated problems.


## 9.7 Exercises


### Concept Check


**Q1.** Consider the directed graph with edges: 1→2, 2→3, 3→1, 3→4, 4→5, 5→6, 6→4. Find all SCCs.


**Answer:**


SCCs: $\{1, 2, 3\}$
**Q2.** What is the condensation of the graph from Q1?


**Answer:** Two super-vertices (call them A = $\{1,2,3\}$
**Q3.** True or false: in an undirected graph, every connected component is also a strongly connected component.


**Answer:** This doesn't apply directly — SCC is a directed-graph concept. If you think of an undirected edge as two directed edges (u→v and v→u), then yes, every undirected connected component becomes a single SCC. In practice: the SCC concept is specifically meaningful for directed graphs; for undirected, we just say "connected components."


**Q4.** For a DAG with no cycles, how many SCCs does it have?


**Answer:** Exactly $n$
This is a useful property: a directed graph is a DAG iff every SCC has size 1.


**Q5.** Kosaraju's algorithm uses the reverse graph in its second pass. Why is this necessary?


**Answer:** The first pass on $G$
On $G^T$
Without reversing, DFS from a source SCC in $G$
### Application Problems


**Q1.** Given a directed graph with $n \le 10^5, m \le 10^6$

Hint
Tarjan's or Kosaraju's gives the list of SCCs.


**Answer:**


```
ScrCount(adj):
  components = Tarjan(adj)   // or Kosaraju
  num = len(components)
  max_size = max(len(c) for c in components)
  return (num, max_size)
```


Complexity: $O(n + m) = 1.1 \cdot 10^6$
**Q2.** Given a directed graph, determine whether it has a Hamiltonian path in its condensation (i.e., a single path that visits every SCC exactly once).


Hint
The condensation is a DAG. A DAG has a Hamiltonian path iff it has a unique topological ordering (no two vertices are "incomparable" in the partial order).


**Answer:**


1. Compute SCCs and build the condensation DAG.
2. Run topological sort on the condensation.
3. For each consecutive pair in the topo order, check if there's a direct edge in the condensation. If all consecutive pairs have a direct edge, a Hamiltonian path exists.


```
HasHamiltonianPathInCondensation(adj):
  components = Tarjan(adj)
  cond_adj = BuildCondensation(adj, components)
  topo = TopoSort(cond_adj)
  for i from 0 to len(topo) - 2:
    if topo[i+1] not in cond_adj[topo[i]]:
      return false
  return true
```


Complexity: $O(n + m)$
**Q3.** (Thread B continuation.) You have the follower graph of $n = 10^5$

Hint
Find all SCCs, then filter by size.


**Answer:**


```
CountEchoChambers(follow_adj, threshold):
  components = Tarjan(follow_adj)
  num_chambers = 0
  total_size = 0
  for comp in components:
    if len(comp) >= threshold:
      num_chambers += 1
      total_size += len(comp)
  return (num_chambers, total_size)
```


Complexity: $O(n + m) = 6 \cdot 10^5$
This is a real analysis one might run on a social network — identifying tight-knit groups that circulate information.


**Q4.** Given a directed graph, output for each vertex $u$

Hint
This is $n$

**Answer:**


1. Compute SCCs and the condensation DAG.
2. For each SCC, compute the number of vertices reachable in the condensation (by DP on the DAG in reverse topological order).


Since the condensation DAG has at most $n$

```
ReachableCounts(adj):
  n = len(adj)
  components = Tarjan(adj)
  scc_id = [0]*n
  scc_size = [0]*len(components)
  for i, comp in enumerate(components):
    for u in comp:
      scc_id[u] = i
    scc_size[i] = len(comp)
  cond_adj = BuildCondensation(adj, components)
  topo = TopoSort(cond_adj)
  reach = [0]*len(components)
  for c in reversed(topo):
    reach[c] = scc_size[c]
    for nxt in cond_adj[c]:
      reach[c] += reach[nxt]
    # Note: this overcounts if two children share descendants.
    # Correct version requires bitmask or different representation.
  # For the simple case (tree-shaped condensation), above works.
  # For general DAG, use inclusion–exclusion or bit-based reachability.
  return [reach[scc_id[u]] for u in 1..n]
```


Note the subtlety: when the condensation DAG has paths that converge, the simple sum overcounts. For exact counts on general DAGs, one needs either inclusion–exclusion or a different approach (e.g., bitwise OR of reachability sets, $O((n/64) \cdot (n + m))$
For most competitive programming problems, the simple approach works when the condensation is "nearly tree-like," or when the output is just the size of the reachable set and overcounting isn't an issue for the specific question.


**This problem connects back to Chapter 5 (DP on DAG) and forward to Chapter 22 (inclusion–exclusion for counting).**


### Think Deeper


**Q1.** Tarjan's SCC algorithm and Tarjan's bridge algorithm (Chapter 8) both use discovery times and low-links. What's the key difference in how `low` is defined?


**Discussion:**


- **Bridge detection (Chapter 8, undirected graph):** `low[u]` = min discovery time reachable from u's subtree via any edge (tree or back), excluding going back through the parent. "Low" represents "the earliest ancestor I can reach from my subtree."


- **SCC (Tarjan's, directed graph):** `low[u]` = min discovery time reachable from u's subtree via DFS edges and back edges, but only considering vertices currently on the DFS stack. The "on-stack" condition is critical: it restricts us to our current SCC in progress.


The difference reflects the structural difference: in undirected graphs, we want to find edges whose removal disconnects — any reachable ancestor counts. In directed graphs, we want to find SCCs — we need to distinguish ancestors in the current SCC from those in finished (already-popped) SCCs.


**Q2.** Is it possible for a directed graph to have exactly one SCC? What does that tell us about the graph?


**Discussion:**


Yes: if the entire graph is one SCC, then every vertex can reach every other. Such a graph is called **strongly connected**.


An undirected graph can always be made strongly connected by converting edges to pairs (u→v and v→u). A directed graph is strongly connected iff: (1) every vertex is reachable from every other, or equivalently, (2) it is connected (as an undirected graph) and every edge is on some cycle.


Strongly connected digraphs come up in many applications: transportation networks (can you get anywhere from anywhere?), web graphs (which portions of the web are mutually reachable?), and software dependency analysis.


**Q3.** The 2-SAT application (Section 9.6) reduces SAT to SCC. Can we reduce SCC to 2-SAT? Why is this kind of reduction useful?


**Discussion:**


Reductions both ways:


- **SAT → SCC:** 2-SAT can be solved in linear time via SCC (as shown). General SAT cannot be reduced to SCC because SAT is NP-complete while SCC is in P. This means 2-SAT is fundamentally easier than general SAT.


- **SCC → 2-SAT:** We can trivially express "does vertex $u$


**Why reductions matter:** They reveal which problems are "equivalent in hardness." 2-SAT ≡ SCC means that improving one algorithm improves the other. Understanding reductions is central to theoretical computer science and to competitive programming (where recognizing a problem as "SCC in disguise" or "2-SAT in disguise" can unlock a solution).


## Chapter Summary


**Strongly connected components** partition a directed graph into maximal mutually-reachable subsets. Both **Kosaraju's** (two DFS passes) and **Tarjan's** (one DFS pass with low-link reasoning) compute SCCs in $O(n + m)$
**Thread B** continued: we found echo chambers in the social network's directed follower graph.


**Thread B progress:**


- Chapter 7 (BFS): shortest chain of introductions.
- Chapter 8 (DFS + bridges): weak-tie friendships.
- Chapter 9 (SCC): echo chambers.
- Coming: Chapter 12 (bipartite matching — team assignment), Chapter 18 (network flow — information pathways).


We also previewed **2-SAT**, a satisfiability problem that reduces to SCC in the implication graph.


Chapter 10 pivots back to **Thread A**. We return to the Scheduling Problem — last seen with a greedy in Chapter 6 — and reformulate it as a DP problem. We'll tackle the full general case: jobs with arbitrary (non-unit) durations. The DP gives us an $O(n^2)$© Socratopia — socratopia.app← PreviousDepth-First Search — Traversal, Cycles, and BridgesNext →Classical DP — LIS, LCS, Knapsack•*2-SAT reducing to SCC means two seemingly unrelated problems are equivalent in algorithmic complexity — want to trace through exactly how the implication graph is constructed and why that reduction is valid?

Download FreeSocratopia · No reading required · No language barrier