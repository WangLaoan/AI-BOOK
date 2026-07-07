# Chapter 7: Breadth-First Search and Unweighted Shortest Paths


For the first six chapters, our problems have been about optimization over a sequence or a small combinatorial space — jobs, coins, subarrays. Now we turn to a new kind of structure: **graphs**. A graph is just a set of nodes and connections between them, but that simple abstraction captures an enormous range of real-world problems: social networks, roads, dependencies between tasks, transitions in a game, relationships between any two things.


This chapter introduces the first graph algorithm every competitive programmer learns: **breadth-first search (BFS)**. It's simple to implement, easy to analyze, and surprisingly versatile — it solves not just "can I reach there from here?" but also the entire class of **unweighted shortest path problems**.


And we begin **Thread B** — The Social Network. A graph of $n$
## 7.1 Graphs: Vocabulary and Representation


### Definition: Graph


A **graph** $G = (V, E)$
- A graph is **undirected** if edges have no direction (edge $\{u, v\}$
A graph is **directed** (a **digraph**) if edges have a direction (arc $(u, v)$
A graph is **weighted** if each edge has an associated number (weight, cost, length).
- A graph is **simple** if it has no self-loops (edges from a vertex to itself) and no multi-edges (two edges between the same pair of vertices).


Throughout competitive programming, $|V|$
### Two Main Representations


**Adjacency list.** For each vertex $u$

```
adj = array of n lists
for each edge (u, v):
  adj[u].append(v)
  // for undirected: adj[v].append(u)
```


Iteration over a vertex's neighbors: $O(\deg(u))$
**Adjacency matrix.** A 2D array $A$

```
A = n x n array
for each edge (u, v):
  A[u][v] = 1
  // for undirected: A[v][u] = 1
```


Iteration over all neighbors of $u$
### When to Use Which


- $n \le 10^3$
$n \ge 10^5$
Algorithms like Floyd-Warshall (Chapter 13) naturally use adjacency matrix.
- BFS, DFS, Dijkstra: use adjacency list.


**Complexity budget check (Chapter 3 reflex):** at $n = 10^5$
## 7.2 Breadth-First Search


BFS explores a graph in "layers": start at a source, visit all its neighbors, then their unvisited neighbors, then the next layer, and so on — until no unvisited reachable vertices remain.


### Definition: Breadth-First Search


**BFS** from a source vertex $s$
In plain language, this means: you process vertices in the order they are discovered. First the source. Then all neighbors of the source. Then all unvisited neighbors of those. And so on.


### The Algorithm


```
BFS(adj, s):
  n = number of vertices
  dist = array of size n, initialized to infinity
  dist[s] = 0
  queue = new queue
  queue.enqueue(s)
  while queue is not empty:
    u = queue.dequeue()
    for each v in adj[u]:
      if dist[v] == infinity:
        dist[v] = dist[u] + 1
        queue.enqueue(v)
  return dist
```


After BFS completes, `dist[v]` is the number of edges in the shortest path from $s$
### Trace on a Small Graph


Vertices: $\{1, 2, 3, 4, 5, 6\}$
Initial: `dist = [0, ∞, ∞, ∞, ∞, ∞]`, queue = [1].


- Dequeue 1. Visit neighbors 2, 3. `dist[2] = 1, dist[3] = 1`. Queue: [2, 3].
- Dequeue 2. Visit neighbors 1 (already visited), 4. `dist[4] = 2`. Queue: [3, 4].
- Dequeue 3. Visit neighbors 1, 4 (both visited), 5. `dist[5] = 2`. Queue: [4, 5].
- Dequeue 4. Visit neighbors 2, 3 (both visited). Queue: [5].
- Dequeue 5. Visit neighbors 3 (visited), 6. `dist[6] = 3`. Queue: [6].
- Dequeue 6. Visit neighbors 5 (visited). Queue: [].


Final: `dist = [0, 1, 1, 2, 2, 3]`.


### Complexity


Each vertex is enqueued at most once: $O(n)$
**Total BFS complexity: $O(n + m)$ Linear in the size of the graph. Excellent.


This is a critical baseline. When you see a graph problem with $n, m \le 2 \cdot 10^5$
## 7.3 Thread B Begins: Shortest Chain of Introductions


Here is our first problem in Thread B.


### The Problem


> **Shortest Chain of Introductions.** A social network has $n$


### Modeling as a Graph


Vertices are people. Edges are friendships. The problem is: find the shortest path from $a$
The graph is undirected because friendship is symmetric. The graph is unweighted because we count introductions, not weighted distances.


### Why BFS?


An unweighted shortest path in a graph is exactly what BFS computes. Run BFS from $a$

```
ShortestChain(adj, a, b):
  dist = BFS(adj, a)
  if dist[b] == infinity:
    return -1
  return dist[b]
```


Complexity: $O(n + m)$
### Common Misconception


"BFS works only on trees." BFS works on any graph — directed, undirected, with cycles, disconnected. What BFS gives you is specifically the shortest **unweighted** distance: the number of edges. It does *not* give you shortest path with edge weights (that's Dijkstra — Chapter 13).


Another common misconception: "BFS finds all simple paths." It does not. BFS visits each vertex once and gives you the distance to it, not a list of all paths. Enumerating all simple paths is an exponential-time problem in general.


## 7.4 Variations: Multi-Source BFS and BFS on Grids


### Multi-Source BFS


Sometimes the problem has multiple starting points, and you want the distance from "any of them" to every other vertex.


> **Example.** An $n \times m$


You could run BFS from each fire and take the minimum. That's $O(k \cdot (nm))$
**Multi-source BFS:** initialize the queue with *all* fire cells (with distance 0). Run standard BFS. The result is exactly the distance from each cell to the nearest fire.


```
MultiSourceBFS(adj, sources):
  dist = array of size n, all infinity
  queue = empty
  for s in sources:
    dist[s] = 0
    queue.enqueue(s)
  while queue not empty:
    u = queue.dequeue()
    for v in adj[u]:
      if dist[v] == infinity:
        dist[v] = dist[u] + 1
        queue.enqueue(v)
  return dist
```


Complexity: $O(n + m)$
### Definition: Multi-Source BFS


**Multi-source BFS** is a variant of BFS started simultaneously from multiple sources, producing for each vertex its distance to the nearest source.


### BFS on Grids


Grids are a special case. Each cell is a vertex; each cell has up to 4 neighbors (up, down, left, right). We don't build an explicit adjacency list; we compute neighbors on the fly.


```
GridBFS(grid, sr, sc):
  n, m = grid dimensions
  dist = n x m array, all infinity
  dist[sr][sc] = 0
  queue = [(sr, sc)]
  while queue not empty:
    (r, c) = queue.dequeue()
    for each (dr, dc) in [(1,0),(-1,0),(0,1),(0,-1)]:
      nr, nc = r+dr, c+dc
      if 0 &#x3C;= nr &#x3C; n and 0 &#x3C;= nc &#x3C; m and
         grid[nr][nc] is passable and dist[nr][nc] == infinity:
        dist[nr][nc] = dist[r][c] + 1
        queue.enqueue((nr, nc))
  return dist
```


Complexity: $O(n \cdot m)$
This is the standard template for "shortest path on a grid" problems. Common variants: 8-directional movement (add 4 diagonal neighbors); weighted cells (switch to Dijkstra, Chapter 13); multi-agent (state includes positions of all agents).


## 7.5 The State Graph Pattern


Some problems don't look like graphs at first glance but become graphs when you think of the problem's **state space**.


### Definition: State Graph


A **state graph** for a problem is a graph whose vertices are the problem's states, and whose edges are the allowed transitions between states.


In plain language, this means: even if the problem doesn't mention "graphs" or "vertices," if it has a state (a configuration of the system) and rules for moving between states, it's a graph, and you can apply graph algorithms like BFS.


### Example: Word Ladder


> **Problem.** Given a start word, an end word, and a dictionary of valid words (all of length $L$


State graph: vertices are dictionary words. Edges: two words are connected iff they differ by exactly one letter. BFS from start to end gives the answer.


Complexity: $O(|dict|^2 \cdot L)$
### Example: 15-Puzzle Minimum Moves


> **Problem.** A $4 \times 4$


State graph: vertices are the $16! / 2 \approx 10^{13}$
BFS works in principle but $10^{13}$
### Example: Bitmask States


> **Problem.** A robot in a grid must collect all keys before reaching the exit. Keys are specific cells. What's the minimum number of moves?


State = (current position, bitmask of keys collected so far). Transitions: move to a neighbor (no bitmask change) or pick up a key (bitmask update).


State space: $O(n \cdot m \cdot 2^k)$
This is a preview of Chapter 19's bitmask DP, but in a BFS context.


## 7.6 0-1 BFS (Preview)


BFS assumes unit-weight edges. What if some edges have weight 0 and others weight 1? Standard BFS gives wrong answers. But a variant, **0-1 BFS**, handles this case in $O(n + m)$
The trick: use a **deque** (double-ended queue) instead of a standard queue. When traversing a 0-weight edge, push to the *front*; a 1-weight edge, push to the back. This preserves the invariant that the deque's contents are monotonically non-decreasing in distance.


```
ZeroOneBFS(adj, s):  // adj[u] = list of (v, weight) where weight in {0, 1}
  dist = array, all infinity
  dist[s] = 0
  deque = [s]
  while deque not empty:
    u = deque.pop_front()
    for (v, w) in adj[u]:
      if dist[u] + w &#x3C; dist[v]:
        dist[v] = dist[u] + w
        if w == 0:
          deque.push_front(v)
        else:
          deque.push_back(v)
  return dist
```


We'll see 0-1 BFS applications later (Chapter 13 discusses when to prefer it over Dijkstra). For now: remember that BFS isn't just for unit weights; it generalizes slightly.


## 7.7 Connected Components via BFS


BFS from a vertex $s$
To find all components:


```
FindComponents(adj, n):
  visited = array of size n, all false
  component_id = array of size n, all -1
  components = []
  current_component = 0
  for s from 1 to n:
    if not visited[s]:
      component = []
      queue = [s]
      visited[s] = true
      component_id[s] = current_component
      while queue not empty:
        u = queue.dequeue()
        component.append(u)
        for v in adj[u]:
          if not visited[v]:
            visited[v] = true
            component_id[v] = current_component   // v first visited
            queue.enqueue(v)
      components.append(component)
      current_component += 1
  return components, component_id
```


Complexity: $O(n + m)$
**Note.** In many applications, we need to know *which* component each vertex belongs to, not just the component count. The `component_id` array gives us this in the same pass: `component_id[v] = current_component` is assigned exactly when $v$
### Common Misconception


"Connected components only apply to undirected graphs." For directed graphs, the right concept is **strongly connected components** (SCC, Chapter 9) — where every pair of vertices is reachable from each other. For "weakly connected" directed graphs (ignoring edge directions), BFS on the undirected version works.


## 7.8 Exercises


### Concept Check


**Q1.** Run BFS from vertex 1 on the graph with edges (undirected): $\{1\text{-}2, 2\text{-}3, 3\text{-}4, 4\text{-}1, 5\text{-}6\}$
**Answer:** Vertices 1–4 form a cycle; 5 and 6 form a separate component.


- `dist[1] = 0`
- `dist[2] = 1`, `dist[4] = 1` (both direct neighbors of 1)
- `dist[3] = 2` (via 2 or 4)
- `dist[5] = infinity`, `dist[6] = infinity` (different component)


**Q2.** BFS from vertex 1 on a graph with 100 vertices and 200 edges has what complexity?


**Answer:** $O(n + m) = O(300) = O(1)$
**Q3.** Why does BFS use a queue (FIFO) and not a stack (LIFO)?


**Answer:** The queue ensures vertices at distance $d$
If you used a stack (LIFO), you'd get DFS, which visits vertices in depth-first order and does *not* guarantee shortest paths. Stacks are for DFS (Chapter 8), queues are for BFS.


**Q4.** For the social network problem, if $n = 10^6$
**Answer:** $O(n + m) = 1.1 \cdot 10^7$
In practice, be mindful of constant factors: each BFS iteration involves a queue operation and an adjacency list read. In C++, this is fast (about 10 ns per step). In Python, it's slower (~100 ns per step), and you might need PyPy or numpy tricks for tight limits.


**Q5.** In multi-source BFS, does the order of initial sources in the queue matter?


**Answer:** No. What matters is that all sources have `dist = 0` when BFS begins. Their relative order in the initial queue doesn't affect the final distances, because BFS processes them all before moving to distance 1.


### Application Problems


**Q1.** (Social Network Thread B extension.) You have the friendship graph of $n = 10^5$

Hint
Each query runs its own BFS. How many total operations?


**Answer:**


For each query, run BFS from $a_k$
With $q = 100, n = 10^5, m = 2 \cdot 10^5$
If $q = 10^5$
**Q2.** Grid BFS: given an $n \times m$

Hint
Grid BFS template. Move to 4 neighbors.


**Answer:**


```
GridShortestPath(grid, r1, c1, r2, c2):
  n, m = dimensions
  dist = n x m array, all infinity
  if grid[r1][c1] == '#' or grid[r2][c2] == '#':
    return -1
  dist[r1][c1] = 0
  queue = [(r1, c1)]
  while queue not empty:
    (r, c) = queue.dequeue()
    if (r, c) == (r2, c2):
      return dist[r][c]
    for (dr, dc) in [(1,0),(-1,0),(0,1),(0,-1)]:
      nr, nc = r+dr, c+dc
      if 0 &#x3C;= nr &#x3C; n and 0 &#x3C;= nc &#x3C; m and
         grid[nr][nc] == '.' and dist[nr][nc] == infinity:
        dist[nr][nc] = dist[r][c] + 1
        queue.enqueue((nr, nc))
  return -1
```


Complexity: $O(n \cdot m) = 10^6$
**Q3.** You have a graph with $n$

Hint
By contradiction. Suppose a BFS tree edge went between levels $d$

**Answer:**


Suppose for contradiction that the BFS tree has an edge $(u, v)$
So no edge connects vertices at distance $\ge 2$
**Application in practice:** this fact is used in BFS-based shortest path algorithms and in checking whether a graph is bipartite (it is iff no non-tree edge connects two vertices at the same level — which means no odd cycles).


**Q4.** (Multi-source BFS application — Chapter 7 exercise that connects forward to Chapter 13.) Given a grid with several "fire" cells and several "safe" cells, for each safe cell compute the distance to the nearest fire. Run multi-source BFS once; don't rerun for each safe cell.


Hint
Use the multi-source BFS template from Section 7.4.


**Answer:**


```
FireDistances(grid):
  n, m = dimensions
  dist = n x m, all infinity
  queue = empty
  for each cell (r, c) with grid[r][c] == 'F':
    dist[r][c] = 0
    queue.enqueue((r, c))
  while queue not empty:
    (r, c) = queue.dequeue()
    for (dr, dc) in [(1,0),(-1,0),(0,1),(0,-1)]:
      nr, nc = r+dr, c+dc
      if 0 &#x3C;= nr &#x3C; n and 0 &#x3C;= nc &#x3C; m and
         grid[nr][nc] != '#' and dist[nr][nc] == infinity:
        dist[nr][nc] = dist[r][c] + 1
        queue.enqueue((nr, nc))
  return dist
```


Complexity: $O(nm)$
Compare with running separate BFS for each fire, then taking min: $O(k \cdot nm)$
**This connects forward to Chapter 13** (weighted shortest path with multiple sources is "multi-source Dijkstra" and uses the same trick).


### Think Deeper


**Q1.** BFS computes unweighted shortest paths in $O(n + m)$
**Discussion:**


BFS is asymptotically optimal for unweighted shortest paths in the general case: any algorithm must at least look at the neighbors of the source vertex, which requires $\Omega(\deg(s))$
However, for specific structured problems, you can sometimes do better:


- If the graph has special structure (e.g., a tree), some queries can be answered in $O(\log n)$
If you're asking for the shortest path between two specific vertices (not all pairs), you can terminate BFS early once you reach the target, potentially saving time.
- Bidirectional BFS (from both source and target simultaneously) can reduce constants in practice.


For the general, all-pairs, unweighted shortest-path problem, $O(n + m)$
**Q2.** Compare BFS's memory usage on a large graph. For a grid of size $n \times m$
**Discussion:**


Three memory buckets:


Total: $O(nm)$
For memory-constrained problems (e.g., $n, m = 10^4, nm = 10^8$
**Q3.** In Thread B, we'll revisit the social network graph across several chapters. For each of the following questions, would BFS alone suffice, or do you need something more advanced?


(a) "Is there a path from person A to person B?"
(b) "What's the shortest chain between A and B?"
(c) "How many friendship components are there?"
(d) "Is the friendship graph bipartite (two-colorable)?"
(e) "Are there any echo chambers in the directed follower graph?"
(f) "What's the maximum number of people we can put on teams such that no two friends share a team?"


**Discussion:**


(a) BFS. Run BFS from A; check if B is visited.
(b) BFS. This chapter's main application.
(c) BFS. Run BFS to find each component, count.
(d) BFS with 2-coloring. Possible with BFS alone: color the source 0, neighbors 1, their neighbors 0, etc. Check consistency. (An extension, not covered here explicitly but implied by Section 7.8's Q3.)
(e) Requires SCC — Chapter 9.
(f) Requires bipartite matching — Chapter 12.


This shows that BFS is the foundation: it answers the easiest questions cleanly in $O(n + m)$
Thread B is the story of building that toolkit piece by piece — starting with BFS today.


## Chapter Summary


**BFS** is the foundational graph algorithm: $O(n + m)$
We introduced graph representations (adjacency list for sparse, matrix for dense), traced BFS on a small example, and saw variations: **multi-source BFS** (start from multiple sources simultaneously, same complexity), **grid BFS** (implicit graph where neighbors are computed on the fly), and **0-1 BFS** (deque-based, handles weights 0/1).


We opened **Thread B** by solving the "shortest chain of introductions" problem in our social network — the first of five increasingly sophisticated questions about the same graph.


And we previewed the **state graph pattern**: many non-graph problems become graph problems once you recognize the state space. This is a recurring theme in competitive programming.


In Chapter 8, we switch to **depth-first search** — a sibling of BFS that explores deeply before widely. We'll use DFS to detect cycles, find articulation points and bridges, and topologically sort. Thread B will continue: DFS answers questions about connectivity and structure that BFS alone doesn't.

© Socratopia — socratopia.app← PreviousGreedy AlgorithmsNext →Depth-First Search — Traversal, Cycles, and Bridges•*The state graph pattern — treating each problem configuration as a graph vertex — is one of BFS's most powerful tricks. Want to try recognizing one together in a real contest problem?

Download FreeSocratopia · No reading required · No language barrier