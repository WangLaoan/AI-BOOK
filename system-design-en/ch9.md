# Chapter 9: Load Balancing, Networking, and APIs


For seven chapters, we have been talking about what happens inside a data center: databases that store data, caches that serve it quickly, message queues that decouple producers from consumers. But there is a question we have been quietly assuming away: how does a request from a user's browser in Singapore actually reach SocialSnap's application server?


The answer involves multiple layers of infrastructure, each doing a specific job. Understanding these layers is not just academic — choices made at the network layer directly determine how your system scales, how it fails, and what kinds of applications you can build.


Let's trace a request from start to finish.


## 9.1 The Journey of a Request


A user types `www.socialsnap.com` into their browser and presses Enter. What happens?


**Step 1: DNS resolution.** The browser asks a DNS (Domain Name System) server: "What is the IP address of `www.socialsnap.com`?" DNS is the internet's phone book — it translates human-readable domain names into machine-readable IP addresses. The DNS server responds with one or more IP addresses.


**Step 2: TCP connection.** The browser establishes a TCP connection to one of those IP addresses. TCP (Transmission Control Protocol) is a connection-oriented protocol: it performs a three-way handshake (SYN → SYN-ACK → ACK) to establish a reliable connection before any data is sent.


**Step 3: TLS handshake.** For HTTPS connections, an additional TLS (Transport Layer Security) handshake negotiates encryption keys. This adds another 1-2 round trips of latency.


**Step 4: HTTP request.** The browser sends an HTTP GET request through the encrypted connection.


**Step 5: Routing to the application.** The IP address the browser connected to is not necessarily a single application server. It might be the IP address of a load balancer — an intermediary that forwards the request to one of several application servers.


**Step 6: Application processing.** The application server processes the request (querying the cache, the database, etc.).


**Step 7: Response.** The response travels back through the same chain.


In a small system, steps 1-4 are handled by internet infrastructure (ISPs, DNS servers), and step 5 is trivial (only one server). But at SocialSnap's scale, step 5 is where interesting system design decisions live.


## 9.2 Load Balancers — Distributing the Work


Suppose SocialSnap runs five application servers. Which server should handle an incoming request? The answer cannot be "always server 1" — server 1 would be overwhelmed while servers 2-5 sit idle. You need a component that distributes requests intelligently across available servers.


That component is the **load balancer**.


### Definition: Load Balancer


A **load balancer** is a component that receives incoming requests and distributes them across a pool of backend servers, with the goals of maximizing throughput, minimizing latency, and avoiding overwhelming any single server.


In plain language: a load balancer is a traffic cop at the entrance to your server farm. Every request comes to the load balancer first. The load balancer decides which server should handle it, then forwards the request there.


### Load Balancing Algorithms


**Round Robin:** Requests are distributed sequentially to each server in the pool. Request 1 → Server A, Request 2 → Server B, Request 3 → Server C, Request 4 → Server A, and so on. Simple, fair, but ignores server load — a server that is slow due to a heavy request will receive the next request just the same as a fast, idle server.


**Weighted Round Robin:** Servers have assigned weights proportional to their capacity. A server with weight 3 receives three times as many requests as a server with weight 1. Useful when servers have different hardware specs.


**Least Connections:** The next request goes to the server with the fewest active connections. Better than round robin for workloads where request processing time varies widely — a slow server accumulates many active connections and receives fewer new ones.


**Least Response Time:** The next request goes to the server with the lowest average response time and fewest active connections. Requires the load balancer to measure response times for each backend.


**IP Hash / Sticky Sessions:** The server that handles a request is determined by a hash of the client's IP address. The same client IP always routes to the same server. This provides "sticky sessions" — the same user is always routed to the same server. We will see in Chapter 11 why sticky sessions are usually the wrong solution to the session problem.


### Health Checks


A load balancer that routes requests to a dead server is worse than no load balancer. Load balancers maintain the list of healthy servers by performing periodic **health checks** — lightweight requests (typically `GET /health`) sent to each server. If a server fails to respond within a timeout, it is marked unhealthy and removed from the pool. When it recovers and starts responding to health checks, it is added back.


**Active health checks:** The load balancer proactively pings each backend on a schedule (every 5 seconds, say).


**Passive health checks:** The load balancer monitors responses from real traffic. If a server returns 5xx errors or times out, it is marked unhealthy.


Health checks transform the load balancer into a component that improves availability: when a server dies (crashes, gets stuck in an infinite loop, runs out of memory), the load balancer stops sending traffic to it within one health check interval, and the remaining servers absorb its traffic.


### Common Misconception


"A load balancer means we have high availability." Having a load balancer does not automatically create high availability. If you have one load balancer and it fails, the entire system fails — you have created a new **single point of failure (SPOF)**. Truly high-availability systems have redundant load balancers (an active load balancer with a standby that takes over if the primary fails, or multiple active load balancers in a cluster). The load balancer must be at least as available as the SLA you are trying to meet.


## 9.3 Layer 4 vs Layer 7 — The Two Kinds of Load Balancing


Load balancers operate at different layers of the networking stack, and the layer determines what information they can use to make routing decisions.


To understand the layers, a brief orientation: the OSI model (Open Systems Interconnection model) describes network communication as a stack of seven layers. The relevant ones for our purposes:


**Layer 4 — Transport Layer:** This is where TCP and UDP live. At Layer 4, the load balancer sees source IP, destination IP, source port, destination port, and transport protocol (TCP or UDP). It cannot see the content of the data being transmitted.


**Layer 7 — Application Layer:** This is where HTTP, HTTPS, SMTP, and other application protocols live. At Layer 7, the load balancer can see the actual content of HTTP requests: the URL path, HTTP headers, cookies, and the request body.


### Layer 4 Load Balancing


A Layer 4 (L4) load balancer routes requests based on network-level information: IP addresses and TCP ports. It does not look at the HTTP content. Its job is essentially IP packet forwarding — extremely fast because it requires minimal inspection.


**How it works:** A TCP connection arrives at the L4 load balancer's IP. The load balancer selects a backend server and forwards the TCP stream to that server. The backend server terminates the TCP connection and reads the HTTP request.


**Advantages:** Very fast (no payload parsing). Low latency. Handles any TCP or UDP protocol, not just HTTP.


**Limitations:** Cannot make content-based routing decisions. If you want to route `/api/video` to video processing servers and `/api/search` to search servers, an L4 load balancer cannot help — it does not read the URL.


### Layer 7 Load Balancing


A Layer 7 (L7) load balancer reads the application-layer content of requests — specifically, the HTTP request including URL, headers, and sometimes the body. This enables **content-based routing**.


**Content-based routing examples:**


- Route `/api/video/upload` to the video upload server fleet (which has high-memory instances for large payloads)
- Route `/api/search` to the search server fleet (which runs Elasticsearch)
- Route requests with a `Beta-User: true` header to the beta application server fleet
- Route requests from mobile apps (`User-Agent: SocialSnapMobile`) to a server fleet optimized for mobile API responses
- Route requests by geographic region (via geolocation of IP)


**SSL termination:** L7 load balancers typically terminate TLS at the load balancer. The browser establishes an encrypted HTTPS connection with the load balancer. The load balancer decrypts the request, inspects it, and forwards it (often unencrypted) to backend servers on the internal network. This offloads TLS processing (computationally expensive) from application servers to the load balancer.


**Advantages:** Content-based routing, SSL termination, header manipulation, rate limiting (covered in Section 9.7).


**Cost:** L7 load balancers are slower than L4 (they must parse the full HTTP request) and more expensive to operate. They are also protocol-specific — an L7 HTTP load balancer cannot route gRPC traffic without gRPC-specific support.


For most web applications, L7 load balancing is the right choice: the content-based routing and SSL termination benefits outweigh the performance overhead.


## 9.4 Consistent Hashing — Solving the Cache Affinity Problem


The round-robin and least-connections algorithms distribute requests evenly, which is good for application servers (which are stateless — each server can handle any request). But they create a problem for caches.


Imagine SocialSnap's Redis cache is a cluster of three nodes: Redis-1, Redis-2, Redis-3. The application hashes each cache key to determine which node stores it: `hash(key) mod 3`. Key `user:42:profile` is stored on node `hash("user:42:profile") mod 3 = 1` — Redis-1.


This works fine until a Redis node fails or a new node is added. If Redis-1 fails, you now have only two nodes. The formula changes to `hash(key) mod 2`. Suddenly, most cached keys route to a different node — the cache is invalidated. Every key that would have gone to Redis-1 now routes to a different node. You get a mass cache miss event.


Adding a node has the same problem: with 4 nodes instead of 3, `hash(key) mod 4` routes almost every key to a different node.


**Consistent hashing** solves this.


### Definition: Consistent Hashing


**Consistent hashing** is a distribution technique where both cache nodes and cache keys are mapped to positions on a conceptual ring (hash space). Each key is stored on the first node clockwise from its position on the ring.


In plain language: imagine a circular number line from 0 to 2³²-1 (a 32-bit hash space). Place each cache node at a position on this circle, determined by hashing the node's name. Place each cache key at a position determined by hashing the key. A key is assigned to the nearest node clockwise from its position.


The critical property of consistent hashing: when a node is added or removed, only the keys that map to that node need to be reassigned. All other keys remain on their existing nodes.


**With 3 nodes and modulo hashing:** Adding a fourth node invalidates ~75% of cached keys (most keys hash to a different server under the new modulo).


**With consistent hashing:** Adding a fourth node affects only ~25% of keys — those that now fall in the segment of the ring assigned to the new node. The other 75% stay on their current nodes.


This is why distributed caches (Redis Cluster, Memcached clients) use consistent hashing for key distribution. Load balancers also use it for IP-hash-based routing when cache affinity is important.


## 9.5 DNS — The Phone Book of the Internet


DNS (Domain Name System) is so foundational that it is easy to overlook. Before a request reaches any load balancer, it must resolve a domain name to an IP address.


### How DNS Works


DNS is a hierarchical, distributed database of domain name → IP address mappings. The resolution process:


1. Browser checks its local cache (recently resolved domains are cached with a TTL).
2. Operating system checks its local cache (similar).
3. Query is sent to the configured DNS resolver (usually provided by the ISP or corporate network).
4. If the resolver has the answer cached, it returns it.
5. If not, the resolver queries root nameservers (which know which nameservers are authoritative for each top-level domain like `.com`).
6. Root nameserver points to the TLD nameserver for `.com`.
7. TLD nameserver points to SocialSnap's authoritative nameserver (configured when the domain is registered).
8. SocialSnap's authoritative nameserver returns the IP address.


The final answer is cached at each layer with the TTL specified in the DNS record. Common TTLs: 300 seconds (5 minutes) for frequently-changing records, 86400 seconds (24 hours) for stable records.


### DNS as a Load Balancer


DNS records can contain multiple IP addresses. When a client resolves a domain, it receives multiple IP addresses. Clients typically try the first IP address in the list; if it fails, they try the next. Different clients receive the list in different rotation orders (round-robin DNS), spreading load across multiple data centers or load balancer IPs.


DNS-based load balancing is a coarse-grained tool — it operates at the geographic level (route users in Asia to the Singapore data center, users in Europe to the Frankfurt data center). For intra-data-center load balancing, dedicated load balancers are used.


### DNS TTL and Cache Invalidation


The DNS TTL creates a familiar freshness problem (recall Chapter 7 on cache TTLs). If SocialSnap needs to change its IP address (migrating to a new data center), the DNS record change propagates slowly — clients that cached the old IP will continue using it until their TTL expires. With a 24-hour TTL, a small fraction of users might be directed to the old IP for up to 24 hours after migration.


During a migration, DNS engineers typically lower the TTL well before the change (from 24 hours to 5 minutes), make the change, observe that it propagates, then raise the TTL back. This is DNS TTL management — and it is exactly the same tradeoff between freshness and performance that we saw with caching in Chapter 7.


## 9.6 HTTP, TCP, and WebSockets — The Protocol Layer


HTTP is the protocol of the web, and most application traffic flows over it. But HTTP comes in multiple versions, each with different performance characteristics, and some applications need a different protocol altogether.


### HTTP/1.1


The traditional version of HTTP. Each HTTP/1.1 request is sent over a TCP connection. Connections can be reused (persistent connections), but requests must complete sequentially on a single connection — you cannot send a second request until the first response is received. Browsers work around this limitation by opening multiple parallel connections (typically 6 per domain), but this wastes resources.


### HTTP/2


HTTP/2 introduces **multiplexing**: multiple requests and responses can be interleaved on a single TCP connection simultaneously. A browser can send 100 requests over one HTTP/2 connection and receive responses as they complete, in any order. This eliminates the head-of-line blocking problem of HTTP/1.1.


HTTP/2 also supports server push (the server proactively sends resources the client will need), header compression, and stream prioritization. For web applications, HTTP/2 typically reduces page load times by 15-30% compared to HTTP/1.1.


### HTTP/3 and QUIC


HTTP/3 replaces TCP with QUIC (Quick UDP Internet Connections) at the transport layer. QUIC is built on UDP but adds the reliability guarantees of TCP with better performance: faster connection establishment (1-RTT instead of 3-RTT for HTTPS), better handling of packet loss (no head-of-line blocking at the transport layer), and native connection migration (if you switch from Wi-Fi to cellular, QUIC maintains the connection).


HTTP/3 is increasingly deployed but still less universal than HTTP/2. The choice between HTTP versions is typically handled by the web server and CDN layer rather than application code.


### TCP vs UDP


For application developers, the fundamental transport layer choice is TCP vs UDP.


**TCP (Transmission Control Protocol):**


- Connection-oriented (three-way handshake before data transfer)
- Reliable: every packet is acknowledged; lost packets are retransmitted
- Ordered: data arrives in the order it was sent
- Flow control: adjusts transmission rate based on receiver capacity


**UDP (User Datagram Protocol):**


- Connectionless: no handshake, just send packets
- Unreliable: packets may be lost, duplicated, or reordered without notification
- No ordering guarantees
- No flow control
- Lower overhead, lower latency


**When to use UDP:** Applications that tolerate some data loss but require low latency. Video streaming: a dropped video frame is acceptable; waiting to retransmit it creates visible stuttering. Online games: a dropped position update is overwritten by the next one; a retransmission would make the player's avatar jump. DNS queries: small, fast, best-effort (if the query is lost, just retry). Voice calls: a brief audio dropout is less disruptive than a delay from TCP retransmission.


**When to use TCP:** Any application where data loss is unacceptable — web pages, file transfers, email, database connections, API calls.


For SocialSnap's API, TCP (via HTTP) is the right choice. For a future real-time features (live video streaming, a multiplayer feature), UDP might be appropriate.


### WebSockets — Full-Duplex Real-Time Communication


HTTP is a request-response protocol: the client sends a request, the server sends a response. The server cannot proactively send data to the client without the client asking first.


But SocialSnap's notification feature needs the server to push notifications to connected users in real time. When someone likes Alice's post, Alice should see a notification badge update immediately — not on her next page load.


**WebSockets** provide full-duplex communication: after an initial HTTP handshake (which upgrades the connection to the WebSocket protocol), both client and server can send messages to each other at any time. The connection stays open. The server can push data whenever it wants.


**HTTP polling (without WebSockets):** The client sends `GET /notifications/count` every 5 seconds to check for new notifications. Simple to implement, but wasteful: 99% of polling requests find nothing new, yet consume server resources and add latency (up to 5 seconds before a notification appears).


**Long polling:** The client sends `GET /notifications/count` and the server holds the connection open without responding until a new notification exists. When one arrives, the server responds, and the client immediately sends another request. Better than polling (no empty responses), but still one-directional (server cannot push independently of client requests).


**WebSockets:** The client opens a WebSocket connection. When a notification is generated (by the like event processor reading from the message queue, per Chapter 8), the notification service pushes it through the WebSocket directly to Alice's connected browser. Sub-second latency. No polling overhead.


The cost of WebSockets: they are stateful, long-lived connections. The server must maintain connection state for every connected client. With 100,000 concurrent users on WebSocket connections, a single server must manage 100,000 open connections — each consuming memory. Scaling WebSocket servers requires careful session management (similar to the stateful session problem we will explore in Chapter 11).


## 9.7 REST, GraphQL, and gRPC — The API Design Question


When two services communicate, they need to agree on an interface: what operations are available, what data formats to use, and how to express errors. This interface is the **API (Application Programming Interface)**.


Three API styles dominate modern system design: REST, GraphQL, and gRPC. Choosing between them requires the detective's approach from Chapter 6: reason from access pattern clues.


### REST — Representational State Transfer


REST is the dominant style for public web APIs. It uses HTTP verbs (GET, POST, PUT, DELETE, PATCH) to express CRUD operations on resources, identified by URLs.


```
GET  /users/42                   → fetch user 42
POST /users                      → create a new user
PUT  /users/42                   → replace user 42's data
PATCH /users/42                  → partial update of user 42
DELETE /users/42/posts/101       → delete post 101 by user 42
```


Responses are typically JSON. REST is stateless: each request contains all information needed to process it.


**REST's strengths:**


- Universally understood — every HTTP client can consume REST APIs without special tooling
- Human-readable (URLs are descriptive, JSON is inspectable)
- Cacheable — GET requests can be cached at any layer (CDN, browser, proxy)
- Great for public APIs that external developers will consume


**REST's weaknesses:**


**Over-fetching:** A REST endpoint returns the full resource. If you need only the user's name and photo URL, `GET /users/42` returns everything (bio, email, follower count, join date, etc.). The extra fields are wasted bandwidth.


**Under-fetching:** A page might need data from multiple resources. To show Alice's profile page with her recent posts and follower count, you might need:


```
GET /users/42           → Alice's profile
GET /users/42/posts     → Alice's recent posts
GET /users/42/followers → Alice's follower count
```


Three separate HTTP requests, each with its own network round trip.


### GraphQL — Query as the API


GraphQL, developed by Facebook and released publicly in 2015, was designed specifically to solve REST's over-fetching and under-fetching problems.


In GraphQL, the client specifies exactly what data it wants in the query:


```
query {
  user(id: 42) {
    username
    photoUrl
    posts(limit: 5) {
      title
      createdAt
    }
    followerCount
  }
}
```


This single query returns exactly the fields requested — no more, no less — in a single HTTP request. The server resolves each field from wherever it lives (database, cache, another service).


**GraphQL's strengths:**


- Eliminates over-fetching and under-fetching
- Single endpoint for all queries and mutations
- Self-documenting (the schema describes all available types and operations)
- Excellent for complex, nested data fetching (social graphs, content hierarchies)
- Ideal for mobile clients on limited bandwidth


**GraphQL's weaknesses:**


- More complex to implement on the server (requires a schema, resolvers for each field)
- Caching is harder — because queries are POST requests with custom query bodies, HTTP-level caching does not work; caching must be done at the application level
- Over-flexible queries can be a security problem (a client can construct a deeply nested query that generates enormous database load)
- Adds a GraphQL runtime layer to the server
- Steeper learning curve for API consumers accustomed to REST


**When GraphQL is the right choice:** When many different clients (web, mobile, third-party developers) need to fetch the same underlying data in different shapes. Facebook's news feed, for example, is rendered differently on web, Android, and iOS — but the underlying data (posts, users, reactions) is the same. GraphQL lets each client request exactly what it needs from a single API.


### gRPC — High-Performance Service-to-Service Communication


gRPC is a high-performance RPC (Remote Procedure Call) framework developed by Google. It uses Protocol Buffers (Protobuf) for serialization — a binary format that is far more compact and faster to parse than JSON.


A gRPC service definition in Protobuf:


```
service UserService {
  rpc GetUser (GetUserRequest) returns (User);
  rpc UpdateBio (UpdateBioRequest) returns (User);
}

message GetUserRequest {
  int64 user_id = 1;
}

message User {
  int64 id = 1;
  string username = 2;
  string bio = 3;
}
```


From this definition, gRPC auto-generates client and server code in multiple languages (Go, Python, Java, Node.js, etc.). The client calls `userService.GetUser(request)` and gets back a `User` object — exactly like calling a local function.


**gRPC's strengths:**


- Extremely fast: binary Protobuf serialization is 3-10x smaller than JSON and faster to parse
- Strong typing: the schema defines every field and type; mismatches are caught at compile time
- Auto-generated client code: no manual HTTP client construction or JSON parsing
- Built-in support for streaming: gRPC supports server-side streaming, client-side streaming, and bidirectional streaming over HTTP/2
- Ideal for service-to-service communication in microservices architectures


**gRPC's weaknesses:**


- Binary format is not human-readable — debugging requires tooling
- Browser support is limited (gRPC requires HTTP/2 features that browsers partially support via gRPC-Web)
- Protocol Buffers schema management requires tooling
- Overkill for simple external APIs


**When gRPC is the right choice:** Internal service-to-service communication where performance matters and both sides are under your control. A microservices architecture where the user service, post service, and notification service call each other thousands of times per second — gRPC's performance advantage over REST is significant at this volume.


### The Detective's Choice — Reading API Clues


Recall Thread C (the Detective's Discipline) from Chapter 3. The API style choice follows directly from reading the access pattern clues:


**Clue: external API consumed by third-party developers** → REST. It is universally understood, well-documented, and plays nicely with HTTP tooling.


**Clue: many different clients (web, iOS, Android, smart TV) need the same data in different shapes** → GraphQL. It eliminates the "build a different endpoint for each client" problem.


**Clue: internal service-to-service calls at high frequency** → gRPC. Performance and strong typing are worth the setup cost.


**Clue: simple CRUD operations with a small, stable API surface** → REST. GraphQL's complexity is not justified.


**Clue: real-time bidirectional communication** → WebSockets (not REST, GraphQL, or gRPC in their standard forms, though gRPC streaming is an option).


Most production systems use more than one: a REST API for public consumers, gRPC for internal services, and WebSockets for real-time features.


## 9.8 API Gateways and Rate Limiting


As SocialSnap grows, the application server handles everything: authentication, authorization, request routing, rate limiting, logging, and the actual business logic. This becomes unwieldy. An **API gateway** separates the cross-cutting concerns from business logic.


### Definition: API Gateway


An **API gateway** is an intermediary service that sits between clients and backend services. It centralizes cross-cutting concerns: authentication, rate limiting, SSL termination, request routing, protocol translation, and logging.


In plain language: the API gateway is the front door to your services. All requests enter through it. It checks credentials, enforces limits, routes to the right service, and logs everything — before the request ever reaches business logic code.


**API gateway responsibilities:**


**Authentication/Authorization:** Verify the JWT token or API key on every request. If invalid, reject immediately. Backend services receive only authenticated requests.


**Rate limiting:** Enforce per-user or per-API-key request quotas. Prevent any single user from sending 10,000 requests per second.


**Request routing:** Route `/api/users` to the user service, `/api/posts` to the post service, `/api/search` to the search service. (In a microservices architecture, the API gateway is the single entry point that routes to many backend services.)


**Protocol translation:** Accept REST requests from mobile clients and translate to gRPC for backend services.


**Logging and observability:** Log every request with timing, status codes, and client identity.


### Rate Limiting — Protecting Against Abuse


**Rate limiting** is the practice of capping the number of requests a single client can make in a time window.


Why rate limit?


- **Prevent abuse:** A bot scraping your entire user database would send millions of requests. Rate limiting stops it.
- **Prevent accidental overload:** A client with a misconfigured retry loop might send thousands of requests per second unintentionally.
- **Ensure fair access:** No single user should be able to degrade the service for others.
- **Protect backend services:** Rate limits at the API gateway prevent cascading overload.


**Common rate limiting algorithms:**


**Fixed window:** Count requests per time window. If a user sends more than 100 requests in a minute, reject the excess. Simple but creates a "burst at window boundary" problem: 100 requests at 11:59:59, 100 more at 12:00:00 — 200 requests in 2 seconds, while the stated limit is 100/minute.


**Sliding window:** Track the timestamp of each recent request. Count how many requests occurred in the last 60 seconds at any given moment. More accurate, but requires storing a timestamp per request.


**Token bucket:** A bucket holds tokens (up to a maximum capacity). Tokens are added at a fixed rate (e.g., 10 per second). Each request consumes one token. If the bucket is empty, reject the request. The bucket allows brief bursts (up to bucket capacity) while enforcing an average rate (the refill rate). This matches how most real users behave: bursts of activity, then idle.


**Leaky bucket:** Requests enter a queue (the "bucket") and are processed at a fixed output rate. Bursts are smoothed out. Excess requests are queued or rejected. Ensures a steady output rate regardless of input bursts.


In practice, token bucket is the most common algorithm for API rate limiting: it allows legitimate bursts while enforcing sustained rate limits.


**Storage for rate limiting:** Rate limit counters must be shared across all API gateway instances (otherwise, a user can bypass limits by routing requests to different instances). This is typically stored in Redis — using the per-user token bucket state, with atomic `INCR` and expiration commands. Notice the pattern: Redis appears again, used here for its atomic counters and sub-millisecond access times, just as it was used for SocialSnap's cache in Chapter 7.


## 9.9 The Tradeoff Matrix — Load Balancing and API Design


Two new rows for the Tradeoff Matrix:


| Architectural Choice | Latency | Consistency | Availability | Operational Complexity |
|---|---|---|---|---|
| L7 Load Balancer | ↑ slight (+1-2ms parsing) | ↔ | ↑↑ (health checks, traffic distribution) | ↑ (SSL termination, routing rules, L7 inspection) |
| API Gateway | ↑ slight (+1-5ms per-request) | ↔ | ↑ (centralized abuse protection) | ↑ (additional component, configuration) |
| gRPC over REST | ↓ (3-10x smaller messages, faster parse) | ↔ | ↔ | ↑ (Protobuf schema management, tooling) |
| GraphQL over REST | ↑ slight (resolver overhead) | ↔ | ↔ | ↑ (schema design, query complexity management) |


Notice that load balancers and API gateways add a small latency cost (the request must pass through them) in exchange for significant availability and operational benefits. The latency cost is typically worth it — 2ms overhead for a component that eliminates entire classes of failures.


## 9.10 Exercises


### Concept Check


**Q1.** What is the difference between a Layer 4 and a Layer 7 load balancer? Give a specific routing rule that can be implemented with L7 but not with L4.


**Answer:** A **Layer 4 (L4) load balancer** operates at the transport layer. It sees only the source IP, destination IP, source port, and destination port. It cannot read the content of the data stream. Routing decisions are based purely on network-level information.


A **Layer 7 (L7) load balancer** operates at the application layer. It reads the full HTTP request — URL path, headers, cookies, and optionally the request body. Routing decisions can be based on any HTTP-level attribute.


**Routing rule implementable only with L7:**


"Route all requests with URL path starting with `/api/video/` to the video processing server farm, and all other requests to the general application server farm."


This requires reading the URL path, which is part of the HTTP request body — application-layer information. An L4 load balancer sees only that a TCP connection arrived on port 443; it cannot distinguish `/api/video/upload` from `/api/users/42`. An L7 load balancer parses the HTTP request and can apply the URL-based routing rule.


**Q2.** What is consistent hashing? Explain why it outperforms simple modulo hashing when nodes are added or removed from a cache cluster.


**Answer:** **Consistent hashing** places both cache nodes and cache keys on a conceptual circular hash space (a "ring"). Each key is assigned to the nearest node clockwise from its position on the ring.


**Why modulo hashing fails at scale:** With `N` nodes, each key maps to `hash(key) mod N`. When a node is added (N becomes N+1), almost every key's assignment changes — because nearly every key hashes to a different position under `mod(N+1)` versus `mod N`. Adding one node to a 10-node cluster changes the assignment of approximately 91% of all keys. The entire cache is effectively invalidated.


**Why consistent hashing is better:** When a node is added to the ring, only the keys in the segment of the ring that the new node "takes over" are reassigned. All other keys remain on their existing nodes. For a cluster of N nodes where a new node is added, approximately 1/N of keys are reassigned — exactly those that now belong to the new node's segment.


Numerically: adding a 4th node to a 3-node consistent hashing cluster reassigns ~25% of keys (1/4 of the ring now belongs to the new node). Adding a 4th node to a 3-node modulo cluster reassigns ~75% of keys. The difference is dramatic for large caches where a mass cache miss event would flood the database.


**Q3.** What is a WebSocket, and how does it differ from standard HTTP for real-time applications? Name one application where WebSockets are the right choice and one where HTTP polling would be sufficient.


**Answer:** A **WebSocket** is a communication protocol that provides full-duplex, bidirectional communication between a client and server over a single, persistent TCP connection. After an initial HTTP handshake that upgrades the connection, either party can send messages at any time without waiting for the other to request.


**How it differs from standard HTTP:** Standard HTTP is request-response: the client initiates every exchange. The server cannot proactively send data — it can only respond to requests. For real-time applications (notifications, live data), the client must poll repeatedly to check for updates, which is inefficient and adds latency.


With WebSockets, the server can push data the moment it is available. No polling, no repeated connections, sub-second delivery.


**WebSocket is the right choice:** A real-time chat application. When Alice sends a message to Bob, Bob's browser should display it immediately — without polling. The server pushes the message through Bob's open WebSocket connection the moment it is received. Polling would add 5-30 seconds of latency (depending on polling interval) and enormous server overhead.


**HTTP polling is sufficient:** A dashboard that shows today's total sales revenue, updated every 15 minutes. The data changes infrequently; 15-minute polling intervals mean the client sends 4 requests per hour. The overhead is negligible, and the latency (up to 15 minutes) is acceptable for this use case. Adding a WebSocket would solve a problem that doesn't exist here.


**Q4.** What is the token bucket algorithm for rate limiting? How does it handle burst traffic differently from a simple fixed-window counter?


**Answer:** The **token bucket algorithm** maintains a "bucket" with a maximum capacity of `max_tokens` tokens. Tokens are added to the bucket at a fixed rate (e.g., 10 tokens per second, up to the maximum). Each request consumes one token. If the bucket is empty, the request is rejected (or queued).


**Key property:** The bucket can accumulate tokens up to its capacity during periods of inactivity. This stored capacity allows brief bursts above the sustained rate.


**Example:** Max capacity = 50 tokens. Refill rate = 10 tokens/second. A user is idle for 5 seconds — the bucket fills to 50 tokens. They then send 50 requests in 1 second — all are served (50 tokens consumed). The 51st request is rejected.


With a **fixed-window counter** (100 requests per minute), the same user could send 100 requests at 11:59:59 and another 100 at 12:00:01 — 200 requests in 2 seconds — without triggering the limit. The fixed window does not penalize bursts that straddle window boundaries.


**Difference in burst handling:** Token bucket enforces a hard rate limit even within a time window — you can only burst up to `max_tokens` regardless of when the burst occurs. Fixed window allows a 2x burst at window boundaries because both windows reset independently. For protecting backend services against sudden load, token bucket provides more predictable limits.


### Application Problems


**Q1.** SocialSnap is considering switching from REST to GraphQL for its mobile API. The mobile app currently makes 4 REST calls to render the home feed: `GET /users/{id}`, `GET /feed`, `GET /users/{id}/following_count`, and `GET /notifications/count`. Using the decision framework from Section 9.7, analyze whether GraphQL is the right choice here. What gains would it provide, and what costs would you need to accept?


Hint
Think about the number of round trips the mobile app currently requires. Then think about what GraphQL's single-endpoint model would change. What does caching look like for REST vs GraphQL? What does the server-side implementation cost look like?


**Answer:**


**Applying the detective's framework:**


**Clues in favor of GraphQL:**


The mobile app makes 4 separate REST calls to render a single screen. Each call is a separate network round trip (~50-100ms on a mobile network each). Total time before the home feed can render: 200-400ms in serial requests, or ~100-150ms if parallelized. GraphQL would combine all four into a single query:


```
query HomeFeed {
  me {
    username
    photoUrl
    followingCount
    unreadNotificationCount
  }
  feed(limit: 20) {
    postId
    author { username photoUrl }
    content
    likeCount
    createdAt
  }
}
```


One request, one round trip, exactly the fields needed. Mobile bandwidth savings from eliminating over-fetched fields and extra request overhead.


**Clues against GraphQL (or requiring careful handling):**


Caching: REST's `GET /feed` can be cached at the CDN or browser level (HTTP-level caching). GraphQL queries are POST requests (custom query bodies), and HTTP caching does not apply. Caching must be handled at the application level — in the GraphQL client (like Apollo Client's normalized cache) or in the server's resolver layer (using Redis, per Chapter 7).


Server-side complexity: The REST endpoints are simple database queries. The GraphQL server requires schema definition, resolver functions for each field, and protection against deeply nested queries (query depth limits, complexity limits) that could generate enormous database load.


**Recommendation:**


GraphQL is the right choice for the mobile API, with two conditions:


1. Implement query depth and complexity limits to prevent abusive queries.
2. Implement application-level caching for the feed resolver (cache the rendered feed with a short TTL, as discussed in Chapter 7) to compensate for the loss of HTTP-level caching.


The 4→1 request reduction is a significant win on mobile networks. The server-side complexity is a one-time investment. The caching strategy requires thought, but the building blocks from Chapter 7 apply directly.


**Q3.** SocialSnap's engineering team wants to add a global presence feature: a green dot on user avatars indicating whether a user is currently online. The system needs to know, for any given user, whether they have been active in the last 5 minutes. With 2 million daily active users, approximately 100,000 users are online at any peak moment. Design the data model and API for this feature. What is the write volume? How would you store and expire presence data? What protocol should the client use to update its presence?


Hint
Each logged-in user needs to "heartbeat" the server periodically to stay marked as online. Think about how often that heartbeat should fire, what the total write volume is, and what storage type can handle that volume with automatic expiry. The TTL concept from Chapter 7 is directly applicable.


**Answer:**


**Presence data model:**


Each user's presence is a single Redis key with a TTL:


```
Key:   presence:{user_id}
Value: {last_seen: timestamp, status: "online"}
TTL:   5 minutes (300 seconds)
```


A user is "online" if their presence key exists. The key expires automatically after 5 minutes of inactivity — no background cleanup job needed. Redis's native key expiration handles this precisely.


**Write volume:**


For presence to work, clients must send periodic heartbeats to refresh the TTL. A 30-second heartbeat interval ensures users with a 5-minute TTL stay online as long as they are active:


- 100,000 concurrent online users × 1 heartbeat / 30 seconds = ~3,333 writes per second


Each write is `SET presence:{user_id} {payload} EX 300` — a single Redis command, sub-millisecond. Redis comfortably handles 100,000+ writes per second on a single node. This is an appropriate workload for a key-value store (Chapter 6, Section 6.3).


**API design:**


Two endpoints:


```
POST /api/presence/heartbeat
  → Auth required. Updates presence:{user_id} TTL. Returns 200.
  → Called every 30 seconds by active clients.

GET /api/users/{user_id}/presence
  → Returns { "online": true/false, "last_seen": "..." }
  → Checks Redis: EXISTS presence:{user_id}
```


**Protocol for client updates:**


If the client already has a WebSocket connection open (for notifications, from Section 9.6), the heartbeat can be sent as a WebSocket message — avoiding a full HTTP request-response cycle per heartbeat. The WebSocket server handles `{ "type": "heartbeat" }` messages by refreshing the Redis TTL. This reuses the existing WebSocket infrastructure rather than adding a new HTTP endpoint.


If the client does not have a WebSocket, an HTTP POST every 30 seconds is perfectly acceptable at this frequency.


**Online status lookup for feed rendering:**


When rendering a feed with avatars, the client can batch-query presence for all visible users: `MGET presence:42 presence:107 presence:88 ...` — a single Redis multi-key read. The response indicates which user IDs have presence keys (online) and which do not.


**Q2.** (Connects to Chapter 8's message queues and Chapter 7's caching) SocialSnap's notification count badge (displayed in the top navigation) updates in real time. When Alice gets a new like, her browser should show the updated count within 1 second. Design the end-to-end architecture for this feature, from the "like" event in the database through to the notification appearing in Alice's browser. Your design should address: the event flow, the protocol for pushing to the browser, and how this interacts with the rate limiting system.


Hint
Trace the like event from Chapter 8 forward. The message queue publishes a "post.liked" event. Something consumes that event and needs to get a notification to Alice's browser. What protocol enables server-push? And if there are 100,000 concurrent WebSocket connections, what does rate limiting for WebSocket traffic look like?