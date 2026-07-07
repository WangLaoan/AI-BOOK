# Chapter 8: Depth-First Search — Traversal, Cycles, and Bridges


BFS (Chapter 7) explores a graph layer by layer — first the neighbors, then their neighbors, then further out. **DFS (depth-first search)** does the opposite: it dives as deep as possible along one path before backtracking.


That difference changes everything. BFS is about distances. DFS is about structure. DFS reveals **which edges are part of the exploration tree, which go back to ancestors (cycles), which cross between subtrees**. These distinctions let DFS answer questions BFS cannot: detecting cycles, finding articulation points and bridges, topologically sorting a DAG, and — by Chapter 9 — finding strongly connected components.


In this chapter we master DFS. We'll formalize the DFS tree, introduce discovery/low-link values (the key trick for bridge and SCC detection), and apply DFS to our **Thread B — social network** to find the bridges in a friendship graph: the single friendships whose removal would disconnect communities.


## 8.1 DFS: Recursive and Iterative


DFS starts at a source, picks an unvisited neighbor, recurses into it, and so on until no unvisited neighbor is found — then backtracks.


### Recursive DFS


```
visited = array of size n, all false

DFS(u):
  visited[u] = true
  for v in adj[u]:
    if not visited[v]:
      DFS(v)
```


This is the cleanest form. It mirrors the mathematical structure of the recursion.


Complexity: $O(n + m)$
### Iterative DFS


Recursive DFS is simple and beautiful, but has one practical hazard: the recursion depth can exceed the call stack's capacity. For a graph that's a long chain of $n = 10^5$
Solution: convert to iterative using an explicit stack.


```
IterativeDFS(s):
  visited[s] = true
  stack = [s]
  while stack not empty:
    u = stack.top()
    let (u, iter) = current state of this frame
    if there's another unvisited v in adj[u]:
      visited[v] = true
      stack.push(v)
    else:
      stack.pop()
```


This is a bit fiddly; if you need to do complex things on enter / exit of each vertex (e.g., computing discovery and low-link for articulation-point detection), iterative DFS is less elegant. Prefer recursive DFS where possible; switch to iterative only when stack depth concerns demand it.


**Complexity budget check:** if $n \le 10^5$
## 8.2 The DFS Tree


DFS from a source $s$
The DFS tree is crucial because it classifies the graph's edges.


### Definition: DFS Tree Edge Classification


In an undirected graph, after DFS completes, each edge falls into one of two classes:


- **Tree edge:** used by DFS to discover a new vertex (i.e., edge $(u, v)$
**Back edge:** connects a vertex to one of its ancestors in the DFS tree. These represent cycles.


In a directed graph, there are four classes:


- **Tree edge:** same as above.
- **Back edge:** connects a vertex to an ancestor in the DFS tree. These represent cycles (specifically, they prove the graph has a cycle).
- **Forward edge:** connects a vertex to a descendant (but not via the tree path). Doesn't create a cycle.
- **Cross edge:** connects a vertex to another subtree (neither ancestor nor descendant).


In plain language, this means: once DFS is run, every edge is categorized by its relationship to the tree. Categorizing edges is how we detect cycles and other structural properties.


### Why This Matters


- **Cycle detection:** The graph has a cycle iff the DFS tree has at least one back edge.
- **Topological sort:** If a directed graph has no back edges (i.e., it's a DAG), DFS finishing order gives a topological ordering.
- **Articulation points and bridges:** Discovered by comparing discovery times to low-link values (Section 8.5).
- **SCC:** Discovered by Tarjan's (Chapter 9) algorithm, which uses the DFS tree and low-links.


## 8.3 Cycle Detection


In an undirected graph, cycle detection is straightforward.


```
DFSForCycle(u, parent):
  visited[u] = true
  for v in adj[u]:
    if not visited[v]:
      if DFSForCycle(v, u):
        return true
    else if v != parent:   // v is ancestor, but not direct parent (edge back edge)
      return true
  return false

HasCycle(adj):
  for s from 1 to n:
    if not visited[s]:
      if DFSForCycle(s, -1):
        return true
  return false
```


Complexity: $O(n + m)$
For directed graphs, cycle detection requires tracking whether a vertex is "currently on the DFS stack." A back edge points to such a vertex.


```
onStack = array of size n, all false
visited = array of size n, all false

DFSDirectedCycle(u):
  visited[u] = true
  onStack[u] = true
  for v in adj[u]:
    if not visited[v]:
      if DFSDirectedCycle(v): return true
    else if onStack[v]:
      return true
  onStack[u] = false
  return false

HasDirectedCycle(adj):
  for s from 1 to n:
    if not visited[s]:
      if DFSDirectedCycle(s):
        return true
  return false
```


Complexity: $O(n + m)$
## 8.4 Topological Sort


A **topological sort** (or topological ordering) of a directed acyclic graph (DAG) is an ordering of the vertices $v_1, v_2, \ldots, v_n$
### Definition: Topological Order


A **topological order** of a DAG is a linear ordering of vertices such that for every directed edge $u \to v$
In plain language, this means: if there's a dependency "$A$
### DFS-Based Topological Sort


Run DFS. When each vertex finishes (pops off the stack), prepend it to a list. The resulting list is a topological order.


```
TopoSortDFS(adj):
  n = number of vertices
  visited = array, all false
  order = []
  DFSForTopo(u):
    visited[u] = true
    for v in adj[u]:
      if not visited[v]:
        DFSForTopo(v)
    order.append(u)
  for s from 1 to n:
    if not visited[s]:
      DFSForTopo(s)
  return reverse(order)
```


Complexity: $O(n + m)$
### Kahn's Algorithm (BFS-based Topological Sort)


Alternative: count in-degrees, start with vertices of in-degree 0, peel off layer by layer.


```
Kahn(adj):
  in_degree = array, count of incoming edges for each vertex
  queue = [v for v in 1..n if in_degree[v] == 0]
  order = []
  while queue not empty:
    u = queue.dequeue()
    order.append(u)
    for v in adj[u]:
      in_degree[v] -= 1
      if in_degree[v] == 0:
        queue.enqueue(v)
  if len(order) &#x3C; n: return "cycle detected — no topo order exists"
  return order
```


Complexity: $O(n + m)$
### Common Misconception


"Topological order is unique." In general, no — a DAG can have many valid topological orderings. If you want a specific one (e.g., lexicographically smallest), that's an additional constraint that changes the algorithm (use a min-priority queue in Kahn's).


## 8.5 Articulation Points and Bridges


Now we come to one of the classical applications of DFS: identifying vulnerable parts of an undirected graph.


### Definitions


A **bridge** is an edge whose removal disconnects a connected component.
An **articulation point** (or **cut vertex**) is a vertex whose removal (along with its incident edges) disconnects a connected component.


In plain language, this means: a bridge is a single edge that, if cut, splits the graph; an articulation point is a single vertex that, if removed, splits the graph. Both are measures of the graph's robustness.


### Example: Thread B — Bridges in the Social Network


> **Thread B, Chapter 8.** In our social network, identify all **bridge friendships**: friendships whose severing would disconnect two communities. These are the "weak ties" that hold the network together.


This is a concrete, well-known social-network question. Algorithmically, it's the bridge-detection problem on an undirected graph.


### Discovery Time and Low-Link


Run DFS. For each vertex $u$


The key insight: for an edge $(u, v)$


### The Algorithm


```
timer = 0
disc = [-1]*n
low = [-1]*n
parent = [-1]*n
bridges = []
art_points = set()

DFSBridges(u):
  global timer
  timer += 1
  disc[u] = low[u] = timer
  children = 0
  for v in adj[u]:
    if disc[v] == -1:   // v unvisited; tree edge
      parent[v] = u
      children += 1
      DFSBridges(v)
      low[u] = min(low[u], low[v])
      if low[v] > disc[u]:
        bridges.append((u, v))
      // non-root articulation point check (safe inside the loop):
      if parent[u] != -1 and low[v] >= disc[u]:
        art_points.add(u)  // non-root with stuck child
    else if v != parent[u]:  // back edge
      low[u] = min(low[u], disc[v])
  // Check AP condition for root only after all children processed
  if parent[u] == -1 and children > 1:
    art_points.add(u)  // root with multiple children

for u from 1 to n:
  if disc[u] == -1:
    DFSBridges(u)
```


Complexity: $O(n + m)$
### Tracing the Algorithm


Let's walk through a small example: a graph where vertices 1, 2, 3 form a triangle, and vertex 4 connects only to 2.


Edges: 1-2, 2-3, 3-1, 2-4.


Run DFS from 1:


- Visit 1: `disc[1] = low[1] = 1`. Neighbors: 2, 3.
- Go to 2: `disc[2] = low[2] = 2`. Neighbors: 1 (parent, skip), 3, 4.

Go to 3: `disc[3] = low[3] = 3`. Neighbors: 2 (parent, skip), 1.

1 is visited and not parent: back edge. `low[3] = min(3, disc[1]) = 1`.


Back to 2: `low[2] = min(2, low[3]) = 1`. Is edge (2, 3) a bridge? `low[3] = 1 > disc[2] = 2`? No, $1 \not> 2$
Go to 4: `disc[4] = low[4] = 4`. Neighbors: 2 (parent, skip). Back.
`low[2] = min(1, low[4]) = 1`. Is edge (2, 4) a bridge? `low[4] = 4 > disc[2] = 2`? Yes! Bridge: (2, 4).


Back to 1: `low[1] = min(1, low[2]) = 1`. Is edge (1, 2) a bridge? `low[2] = 1 > disc[1] = 1`? No, $1 \not > 1$

Bridges found: (2, 4). Makes sense: removing edge 2-4 isolates vertex 4.


Articulation points: 2 (removing 2 isolates 4). Check: 2 has children 3 and 4 in the DFS tree. `low[3] = 1 &#x3C; disc[2] = 2` → not an AP from this child. `low[4] = 4 ≥ disc[2] = 2` → AP from this child. So 2 is an articulation point.


### Common Misconception


"A bridge is also an edge incident to a leaf (degree-1) vertex." Yes in this specific case, but not in general. A graph like a "dumbbell" (two triangles connected by one edge) has a bridge (the connecting edge) where neither endpoint is a leaf. Bridges aren't just leaf-edges; they are any single edge whose removal disconnects the graph.


## 8.6 Thread B Progress


Thread B's running social network graph has now been analyzed two ways:


- **Chapter 7 (BFS):** Shortest chain of introductions between two people.
- **Chapter 8 (DFS + bridges):** Identify weak-tie friendships — the single connections holding communities together.


Upcoming Thread B milestones:


- **Chapter 9:** Strongly connected components (for directed follower graphs — "echo chambers").
- **Chapter 12:** Bipartite matching (assign people to teams with no two friends on the same team).
- **Chapter 18:** Network flow (maximize communication pathways between two communities).


Each chapter adds algorithmic depth to the same underlying network.


## 8.7 Exercises


### Concept Check


**Q1.** Run DFS from vertex 1 on the graph with edges: 1-2, 1-3, 2-4, 3-4, 4-5. List the DFS tree edges and the back edges.


**Answer:** Assume neighbors are explored in increasing index order.


- Visit 1. Neighbors: 2, 3. Go to 2.
- Visit 2. Neighbors: 1 (parent, skip), 4. Go to 4.
- Visit 4. Neighbors: 2 (parent, skip), 3, 5. Go to 3.
- Visit 3. Neighbors: 1, 4. 1 is an ancestor (visited, not parent): back edge (3, 1). 4 is parent, skip. Return.
- Back at 4. Go to 5.
- Visit 5. Neighbors: 4 (parent, skip). Return.
- Back to 4, 2, 1. Done.


DFS tree edges: 1-2, 2-4, 4-3, 4-5.
Back edges: 3-1. (And implicitly: from vertex 4 to vertex 3's back edge to 1, which we just identified.)


In this run, there's one back edge (3-1), indicating a cycle (1-2-4-3-1).


**Q2.** Can a BFS tree have back edges? Why or why not?


**Answer:** In an undirected BFS tree, edges that are not tree edges connect vertices at the same or adjacent levels (Chapter 7 exercise Q3). These are sometimes called "non-tree edges." BFS doesn't use the terminology "back edges" (which specifically refers to DFS tree), but the spirit is similar: both BFS and DFS find all connectivity; DFS's structure makes cycle identification cleaner.


**Q3.** Give an example of a directed graph that has a forward edge and a cross edge.


**Answer:**


- Forward edge: Consider vertices 1 → 2 → 3 and also 1 → 3. In DFS starting at 1, we might go 1 → 2 → 3. When we return to 1, we then see the edge 1 → 3, which points to a descendant. That's a forward edge.
- Cross edge: Consider a graph with four vertices 1, 2, 3, 4 and edges 1 → 2, 1 → 3, 3 → 2. DFS from 1 might go 1 → 2 (finish 2), back to 1, then 1 → 3. From 3, we see edge 3 → 2. Vertex 2 is not a descendant or ancestor of 3 — it's in a different subtree. That's a cross edge.


Cross edges exist only in directed graphs; undirected graphs only have tree and back edges.


**Q4.** For the graph from Section 8.5 (triangle 1-2-3 plus edge 2-4), is vertex 3 an articulation point?


**Answer:** No. Removing vertex 3 leaves vertices 1, 2, 4 with edges 1-2 and 2-4; still connected.


**Q5.** In the articulation-point algorithm from Section 8.5, why does the root (DFS start vertex) need a special case?


**Answer:** The rule `low[v] >= disc[u]` says: "from v's subtree, you cannot reach anyone strictly better than u." For a non-root u, reaching $u$
But the root has no parent. So the root is an articulation point iff it has 2+ children in the DFS tree (meaning its subtrees can only be connected through it).


### Application Problems


**Q1.** Given a directed graph, output a topological order if one exists, or "NO" if the graph has a cycle. $n \le 10^5, m \le 10^6$

Hint
Use either DFS-based topo sort or Kahn's algorithm.


**Answer:**


```
TopoSort(adj):
  n = len(adj)
  visited = [false]*n
  onStack = [false]*n
  order = []
  has_cycle = false
  DFS(u):
    if has_cycle: return
    visited[u] = true
    onStack[u] = true
    for v in adj[u]:
      if not visited[v]:
        DFS(v)
      elif onStack[v]:
        has_cycle = true
        return
    onStack[u] = false
    order.append(u)
  for s from 1 to n:
    if not visited[s]:
      DFS(s)
    if has_cycle: return "NO"
  return reverse(order)
```


Complexity: $O(n + m) \le 1.1 \cdot 10^6$
**Q2.** In Thread B's social network, you have $n = 10^4$

Hint
Standard bridge-finding algorithm from Section 8.5.


**Answer:**


Apply the discovery/low-link algorithm from Section 8.5. Complexity $O(n + m) = 1.1 \cdot 10^5$
Output: the list of bridge edges.


**Interpretation for the social network:** these are "weak ties" — friendships whose severing would split the network into disconnected components. Famously, such ties are sociologically important: they often carry information between otherwise-isolated groups.


**Q3.** Given a directed graph with $n \le 10^5$

Hint
Either DFS-based cycle detection or Kahn's (check whether topo order has all vertices).


**Answer:**


```
HasCycleDirected(adj):
  n = len(adj)
  visited = [false]*n
  onStack = [false]*n
  DFS(u):
    visited[u] = true
    onStack[u] = true
    for v in adj[u]:
      if not visited[v]:
        if DFS(v): return true
      elif onStack[v]:
        return true
    onStack[u] = false
    return false
  for s from 1 to n:
    if not visited[s]:
      if DFS(s): return "YES"
  return "NO"
```


Complexity: $O(n + m) = 1.1 \cdot 10^6$
**Q4.** (Chapter 8 + Chapter 6 connection.) Given a DAG representing task dependencies, compute the shortest time to complete all tasks given that tasks on different nodes can run in parallel. Each task has a known processing time.


Hint
This is "longest path in a DAG" — but can also be seen as topological-order DP. For each vertex, compute the earliest time it finishes given its predecessors have all finished.


**Answer:**


```
EarliestFinishTime(adj, time):
  n = len(adj)
  order = TopoSort(adj)
  finish = [0]*n
  for u in order:
    start = 0
    for v in adj_reverse[u]:  # predecessors
      start = max(start, finish[v])
    finish[u] = start + time[u]
  return max(finish)
```


Complexity: $O(n + m)$
This is DP on a DAG: once we have topological order, each vertex's answer depends only on its predecessors, which have already been processed.


**Connects back to Chapter 5:** DP on a DAG is one of the most common DP forms. The topological order gives us the "evaluation order" the DP requires.


### Think Deeper


**Q1.** Kahn's algorithm and DFS-based topological sort both produce valid topological orders. Does one produce "better" (more useful) orders than the other?


**Discussion:**


- **DFS-based:** produces the reverse postorder. Often encodes tree structure well — good for recursive dynamic programming on DAGs.
- **Kahn's:** naturally works layer by layer — good when you want to pick the lexicographically smallest topo order (by using a priority queue), or when you want to add/remove vertices dynamically (edges coming in/out require you to maintain in-degree counts anyway).


For most contest problems, either works. Pick the one that matches your code style. Kahn's is often slightly easier to implement correctly because it's iterative and doesn't need cycle-detection machinery.


**Q2.** A tree has no cycles. DFS on a tree therefore has no back edges. What does this imply about articulation points and bridges?


**Discussion:**


- **Every internal node (non-leaf) is an articulation point.** Removing it disconnects the tree.
- **Every edge is a bridge.** Removing any edge disconnects the tree.


This is consistent with the tree being the "most bridge-y" graph structure: it has zero redundancy.


The low-link algorithm (Section 8.5) correctly identifies this. Every non-leaf vertex $u$
**Q3.** In iterative DFS, if we replace the stack with a queue, we get BFS. This small change produces totally different behavior. What's the deeper pattern here?


**Discussion:**


The difference is the **order of processing**.


- Stack (LIFO): latest discovered vertices are processed first → deep exploration → DFS.
- Queue (FIFO): earliest discovered vertices are processed first → layer by layer → BFS.


The underlying abstract algorithm is the same: "explore all reachable vertices, track which are visited." The data structure determines the order.


More abstractly: many graph algorithms can be thought of as "pick a container, add the source, and while the container isn't empty: remove a vertex, expand it, add its unvisited neighbors." The choice of container type defines the algorithm:


- Stack → DFS
- Queue → BFS
- Priority queue (min) → Dijkstra (Chapter 13)
- Deque with 0/1 weights → 0-1 BFS (Chapter 7)


This is one of the most elegant abstractions in algorithm design.


## Chapter Summary


**DFS** is the depth-first sibling of BFS. While BFS gives us unweighted shortest paths in $O(n + m)$
We introduced **discovery time and low-link values** — two numbers per vertex that together let us identify bridges and articulation points. The algorithmic trick is that `low[v] > disc[u]` means "from v's subtree, you cannot bypass u to reach u's ancestors" — exactly the definition of a bridge.


**Thread B** continued: we used DFS to find bridge friendships in the social network — the weak ties holding communities together.


**Thread B progress:** BFS (Chapter 7) → DFS + bridges (this chapter) → SCC (Chapter 9) → bipartite matching (Chapter 12) → network flow (Chapter 18).


Chapter 9 takes us directly to the next layer. We'll study **strongly connected components** in directed graphs — the algorithm (Tarjan's) uses DFS with low-link values almost identically to how we used them for bridges here. If you're comfortable with low-link reasoning after this chapter, Chapter 9 will feel natural.

© Socratopia — socratopia.app← PreviousBreadth-First Search and Unweighted Shortest PathsNext →Strongly Connected Components•*The low-link reasoning you learned for bridges reappears almost unchanged in Chapter 9 for strongly connected components — how comfortable you feel with it now will determine how smooth that chapter goes.

Download FreeSocratopia · No reading required · No language barrier