# Chapter 8: NAT, Firewalls, and the Asymmetric Internet


NAT was meant to be temporary. In the early 1990s, the IETF accepted Network Address Translation as a stopgap to slow the depletion of IPv4 addresses while IPv6 was being designed and deployed. Three decades later, NAT is everywhere, and the original IPv6 transition is still in motion. NAT will outlive almost every protocol in this book; it has shaped how applications are designed, how connections are initiated, and how peer-to-peer communication is engineered.


This chapter covers NAT in its many variants, firewalls as the data-plane expression of security policy, and the asymmetric-internet implications (server-initiated traffic to clients behind NAT is hard; peer-to-peer requires hole-punching; CGNAT creates session-table pain that we already met with Jin Park in Chapter 5).


By the end of the chapter you will be able to distinguish NAT44, NAT64, and DS-Lite; reason about stateful vs stateless firewall semantics; trace a STUN/TURN/ICE exchange for a WebRTC connection; and articulate why the internet's apparent asymmetry is an artifact of NAT and firewall deployment, not of any underlying protocol.


## 8.1 Why NAT Exists


The original IPv4 design assumed every host on the internet would have a globally unique address. By the early 1990s this was clearly going to run out (4.3 billion addresses, billions of new devices coming online). The IETF began work on IPv6 in 1995. In parallel, the community adopted three temporary measures to extend IPv4's lifetime:


1. **CIDR** (1993): efficient allocation, eliminating the classful waste of /A, /B, /C boundaries. Covered in Chapter 5.
2. **Private address ranges** (RFC 1918): three blocks (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) reserved for unrouted internal use.
3. **NAT** (1994 onward): a translation mechanism letting many private addresses share one public address.


NAT was sold as a stopgap. Operators loved it because it: (a) extended IPv4's life by allowing many internal devices to share one public IP; (b) provided a side-effect of network-edge security (internal devices were not directly reachable from outside); (c) was easy to deploy on existing routers without new infrastructure.


The intended replacement (IPv6) was supposed to make NAT unnecessary. It mostly does, but IPv6 deployment took 30 years, and during that time NAT became deeply entrenched.


### 8.1.1 The Core Translation Mechanism


A NAT gateway sits between a private network and the public internet. When an internal host wants to send a packet to a public destination:


1. Internal host: source IP = `192.168.1.42`, destination IP = `203.0.113.50`, source port = `54321`, destination port = `443`.
2. NAT rewrites the outgoing packet's source IP and source port: source IP = `198.51.100.1` (the NAT's public IP), source port = `60001` (some new port).
3. NAT stores a mapping: `(192.168.1.42:54321 → 198.51.100.1:60001)` in its connection-tracking table.
4. The public destination sees the packet as coming from `198.51.100.1:60001`.
5. When the destination replies, the packet arrives at `198.51.100.1:60001`. NAT looks up the mapping, finds `192.168.1.42:54321`, rewrites the destination IP and port, and forwards.


The internal host is unaware of the translation. The public destination is unaware too, except that it cannot easily distinguish the internal host from other devices sharing the same NAT.


### 8.1.2 The State Problem


Notice the subtle thing: the NAT must maintain *state* (the mapping table). Every active connection requires an entry. The entries must be cleaned up when connections end, or the table fills.


For TCP, NAT can detect connection establishment (SYN) and teardown (FIN, RST) and update the table accordingly. For UDP and other connectionless protocols, NAT has no clean signal; it relies on a timeout (typically 30 to 300 seconds of idleness before a mapping is removed).


This statefulness is the deep cost of NAT. The address layer of the internet was originally stateless: every router treats each packet independently. NAT injects state at the AS boundary (or at the home network boundary, or at the enterprise edge), and that state creates new failure modes.


## 8.2 NAT44 and Its Variants


NAT44 is the original NAT: translating IPv4 private to IPv4 public. Within this family there are several variants based on how mappings are created and reused.


### 8.2.1 Cone NATs


The taxonomy from the original STUN spec (RFC 3489, later superseded by RFC 5389 / RFC 8489) distinguishes four NAT types. Note: the IETF BEHAVE working group later deprecated this *cone/symmetric* classification as too coarse; modern terminology (RFC 4787) decomposes NAT behavior into two orthogonal axes — *mapping behavior* (endpoint-independent / address-dependent / address-and-port-dependent) and *filtering behavior* (same axes for what packets are accepted). The four-cone vocabulary still appears in legacy documentation and is worth knowing for that reason, but flag it as historical when you see it.


**Full Cone NAT**: once a mapping `(internal_IP:port → external_IP:port)` is created, any external host can send packets to `external_IP:port` and the NAT will forward them to `internal_IP:port`. This is the most permissive.


**Restricted Cone NAT**: a mapping is created the same way, but only the external host that received the first outgoing packet (matched by IP only) can send packets back. If `192.168.1.42` sends to `203.0.113.50` and gets a mapping, only packets from `203.0.113.50` will be returned; packets from `203.0.113.51` will be dropped.


**Port-Restricted Cone NAT**: like restricted cone, but the restriction includes the source port. Only packets from `203.0.113.50:443` will be returned; even `203.0.113.50:444` will be dropped.


**Symmetric NAT**: a different mapping is created for each (internal IP+port, external IP+port) pair. If `192.168.1.42:54321` sends to `203.0.113.50:443`, mapping might be `198.51.100.1:60001`. If the same internal endpoint sends to `203.0.113.51:443`, a *different* external port like `60002` is allocated. Symmetric NATs are the hardest to traverse with peer-to-peer protocols.


In practice, home routers typically implement port-restricted cone or full cone. Enterprise firewalls and CGNAT often implement symmetric NAT for security reasons. The variant matters when you are debugging why peer-to-peer doesn't work.


### 8.2.2 Port Allocation Strategies


The NAT must pick an external port for each new mapping. Common strategies:


- **Port preservation**: try to use the same external port as the internal port. If the port is already in use, fall back to a fresh allocation. This is the default in many home routers.
- **Sequential allocation**: pick external ports sequentially (60001, 60002, 60003, ...). Simple but predictable, which has security implications.
- **Random allocation**: pick external ports randomly within an available range. More secure (harder to predict for attackers attempting injection).


Modern NAT implementations typically use random allocation for security, especially in CGNAT where the predictability of mappings could be used to bypass intended access controls.


## 8.3 CGNAT (Carrier-Grade NAT)


As IPv4 ran out and home subscribers grew faster than available addresses, ISPs began deploying NAT at the carrier level: many subscribers share a single public IPv4 address, with the carrier's CGNAT box doing the translation. This is *Carrier-Grade NAT* or *Large-Scale NAT (LSN)*.


### 8.3.1 How CGNAT Works


A CGNAT deployment looks like:


```
Subscriber A (10.x.x.x) ─┐
Subscriber B (10.x.x.x) ─┼─→ CGNAT ─→ Public IPv4
Subscriber C (10.x.x.x) ─┘            (shared by all)
```


Each subscriber gets a private IP from the carrier's private space (often `10.0.0.0/8` or `100.64.0.0/10`, a special range reserved for CGNAT in RFC 6598). The CGNAT box translates outbound packets from many subscribers to a smaller pool of public IPs, sharing port ranges per subscriber.


A common partition: each public IP is divided among, say, 1000 subscribers, each getting a range of ~60 ports. With ~64,000 ephemeral ports per IP and ~60 per subscriber, this gives roughly 1000:1 oversubscription. Subscribers who exceed their port allocation experience connection failures.


### 8.3.2 CGNAT Pain Points


Three operational pains:


**Port exhaustion**: a single user with many concurrent connections (a power user, a poorly-written app that opens hundreds of connections) can exhaust their allocated port range. Future connections fail until older ones close.


**Session table overflow**: the CGNAT box has finite memory for active sessions. If many subscribers are simultaneously busy, the table fills, and the oldest or least-active sessions are evicted.


**Timeouts** (Jin's problem from Chapter 5): TCP and UDP sessions are evicted from the table after idleness timeouts. The IETF recommended minima are 2 hours 4 minutes for an established TCP connection (RFC 5382) and 2 minutes for UDP (RFC 4787) — but these are *minima* for spec compliance, not what real CGNAT operators run. Real-world CGNAT timeouts are aggressively tuned for table size, often 5-15 minutes for idle TCP and 30-60 seconds for UDP. The shorter the operator-chosen timeout, the more often subscriber sessions get evicted under idle, and the more keep-alive traffic well-behaved apps must send to survive.


**Server-initiated connections impossible**: a user behind CGNAT has no permanent public IP/port mapping; connections must be initiated outward. Hosting any kind of server (game lobby, file sharing, video conference) requires either UPnP port forwarding (often disabled at CGNAT), or relay infrastructure (TURN, used in WebRTC).


**Logging asymmetry**: when a CGNAT-shared IP is seen committing abuse on the internet, identifying which subscriber was involved requires the CGNAT operator to map the public-IP:port pair plus timestamp back to a specific subscriber's private IP. Some operators do this; some do not. The result is that NAT-shared addresses are often used by attackers because attribution is harder.


### 8.3.3 The Carrier's View


From the carrier's perspective, CGNAT is a necessary cost. Without it, the carrier cannot serve new subscribers in regions where additional IPv4 addresses are unavailable. With it, the carrier serves vastly more subscribers from the same address pool, at the cost of operational complexity and customer-facing pain.


This is why mobile carriers in Asia (China, Korea, Japan) led IPv6 adoption: deploying IPv6 to subscribers eliminates the CGNAT requirement for outbound traffic. Subscribers get a fresh public IPv6 prefix; IPv4 destinations are reached via DNS64/NAT64 in the carrier core; the carrier's pain is concentrated at a few NAT64 boxes rather than spread across the entire subscriber base.


## 8.4 NAT64 and DS-Lite


NAT64 translates between IPv6 and IPv4 (covered briefly in Chapter 5). It is most useful for IPv6-only client networks that need to reach IPv4-only destinations.


DS-Lite (RFC 6333) is a different mechanism: the carrier deploys IPv6-only access to subscribers, but tunnels their IPv4 traffic over IPv6 to a centralized NAT44 (CGNAT) in the carrier core. The subscriber's CPE (customer premises equipment) encapsulates IPv4 packets in IPv6 (4in6 tunneling); the central NAT44 decapsulates and performs translation.


DS-Lite is less common than NAT64 in practice. NAT64 has the cleaner architecture (the carrier core is pure IPv6; only the NAT64 gateway does v4 translation), while DS-Lite preserves the IPv4-aware semantics at the subscriber's CPE.


## 8.5 Firewalls: Stateful and Stateless


A *firewall* is a security-policy enforcement point: it inspects packets and either forwards or drops them based on configured rules. Firewalls are deployed at network boundaries (between an enterprise and the internet, between two security zones, in front of a sensitive server).


### 8.5.1 Stateless Firewalls


A *stateless firewall* applies rules to each packet independently, with no memory of previous packets. Rules typically match on packet header fields (source/destination IP, ports, protocol, TCP flags) and have actions (allow, deny, log).


Example stateless rule: "allow TCP from any source to destination 203.0.113.0/24 port 443." Every packet matching this rule is allowed; no context about whether it is part of an established connection.


Stateless firewalls are simple, fast, and predictable. They cannot enforce things like "allow return traffic for connections we initiated"—because they have no memory of initiated connections.


### 8.5.2 Stateful Firewalls


A *stateful firewall* tracks active connections. When an outbound TCP SYN is observed, the firewall records that connection in a table; subsequent packets in the same connection are matched against the table and allowed. When the connection terminates (FIN, RST, or timeout), the entry is removed.


Stateful firewalls are conceptually closer to NAT (both maintain connection tables) and often implemented together in the same device. Most modern firewalls are stateful.


Stateful firewalls support powerful policies:


- "Allow outbound TCP to any destination; allow return traffic." Internal hosts can initiate connections; external hosts cannot initiate to internal hosts.
- "Allow inbound TCP from any source to port 443 on host X; allow inbound TCP from source IP Y to port 22 on host X." External access permitted only to specific services on specific hosts.
- "Deny all UDP from outside; allow UDP responses to outbound queries." The firewall maintains state about outbound queries and allows responses to match.


### 8.5.3 Connection Tracking and conntrack


On Linux, the kernel's connection-tracking system is called `conntrack`, exposed via `nftables` (or the older `iptables`). `conntrack` maintains a table of active flows with state machine information (NEW, ESTABLISHED, RELATED, INVALID for TCP; similar states for UDP), and provides the substrate for stateful firewall rules.


A typical Linux firewall configuration on a small server might be:


```
# Allow established and related (return traffic for our outbound connections)
nft add rule inet filter input ct state established,related accept

# Drop invalid (malformed)
nft add rule inet filter input ct state invalid drop

# Allow SSH from a specific source
nft add rule inet filter input ip saddr 203.0.113.0/24 tcp dport 22 accept

# Drop everything else
nft add rule inet filter input drop
```


This is the canonical "stateful firewall plus allow-list" pattern. Return traffic for our own outbound connections is allowed via `conntrack`'s "established" state; everything else is dropped unless explicitly allowed.


### 8.5.3.1 The Wire-Level Artifact: conntrack -L Traced


Inspecting the connection-tracking table shows the NAT state in action. On a Linux box acting as a NAT gateway:


```
sudo conntrack -L -n -p tcp
```


Sample output (a client `192.168.1.42:54321` connecting to `203.0.113.50:443`, NATted to `198.51.100.1:60001`):


```
tcp      6 86390 ESTABLISHED src=192.168.1.42 dst=203.0.113.50 sport=54321 dport=443 \
    packets=142 bytes=18234 \
    src=203.0.113.50 dst=198.51.100.1 sport=443 dport=60001 \
    packets=310 bytes=94201 mark=0 use=1
```


Reading each field:


- `tcp 6`: protocol (TCP; 6 is the IP protocol number).
- `86390`: seconds until the entry expires if no traffic arrives.
- `ESTABLISHED`: the TCP state machine has seen SYN, SYN-ACK, ACK; both directions are flowing.
- First direction (`src=192.168.1.42 ... sport=54321`): the client's original packet.
- Second direction (`src=203.0.113.50 ... dst=198.51.100.1 sport=443 dport=60001`): the server's return, with the NAT-translated addresses. The server's view of the source is `198.51.100.1:60001`; the conntrack table maps that back to `192.168.1.42:54321` on the way in.


A UDP entry for DNS looks similar but shorter-lived:


```
udp      17 25 src=192.168.1.42 dst=1.1.1.1 sport=51234 dport=53 \
    packets=1 bytes=64 \
    src=1.1.1.1 dst=198.51.100.1 sport=53 dport=51234 \
    packets=1 bytes=80 mark=0 use=1
```


The timeout here is 25 seconds — UDP's stateless nature means conntrack evicts the entry much sooner. This is the CGNAT timeout problem Jin faced in Chapter 5 in microcosm: if the application goes silent for 25+ seconds on a UDP flow, the return path may be gone before the next packet.


Reproduce on any Linux machine acting as a NAT gateway: establish an outbound TCP connection from a client on the LAN, then run `conntrack -L`. The entry appears within milliseconds of the SYN.


### 8.5.4 Application-Layer Firewalls


Modern firewalls often inspect beyond layer 4. *Next-generation firewalls* (NGFW) examine application-layer headers and payloads, applying rules like:


- "Allow HTTP to any destination, but block HTTP requests with header X."
- "Allow HTTPS, but block certificates not in our trust list."
- "Inspect HTTP payloads for SQL injection patterns; drop matching requests."


These features blur the line between firewall and intrusion-prevention system (IPS) and intrusion-detection system (IDS). They also fundamentally conflict with end-to-end encryption: to inspect HTTPS, the firewall must terminate the TLS connection (acting as a MITM with a trusted certificate), which has its own security implications.


## 8.6 Hole-Punching: P2P Across NAT


When two hosts behind different NATs want to communicate directly (without going through a relay server), they face the asymmetric-internet problem: neither host can initiate a connection to the other, because neither has a publicly reachable address.


The standard solution is *hole-punching*: both hosts simultaneously initiate outbound traffic to each other through a coordination server, causing both NATs to install mappings that subsequently allow incoming traffic. With careful timing, the result is a bidirectional UDP flow between the two NATted hosts.


### 8.6.1 STUN, TURN, ICE


The protocol family for hole-punching:


**STUN (Session Traversal Utilities for NAT)**: a host queries a public STUN server to learn its own external IP and port. This tells the host how it appears to the public internet, which is needed to coordinate hole-punching.


**TURN (Traversal Using Relays around NAT)**: when hole-punching fails (e.g., both endpoints are behind symmetric NATs), a TURN server relays traffic between the two. This always works but adds latency, bandwidth cost, and a single point of failure.


**ICE (Interactive Connectivity Establishment)**: the orchestration protocol that combines STUN and TURN with multiple candidate paths. ICE tries direct connection first, falls back to STUN-assisted hole-punching, falls back to TURN-relayed traffic if needed.


### 8.6.2 A Simplified Hole-Punching Sequence


Two hosts, A and B, both behind their own NATs, want to establish UDP communication. They use a coordination server (S):


1. Both A and B contact S over established connections.
2. A queries S to learn its public mapping: "I am behind a NAT; what is my external IP and port?" S responds.
3. B does the same.
4. S tells A: "B is at public IP `X.X.X.X:5050`."
5. S tells B: "A is at public IP `Y.Y.Y.Y:6060`."
6. A sends a UDP packet to `X.X.X.X:5050`. The packet exits A's NAT (creating a mapping) and reaches B's NAT, but B's NAT does not yet have a mapping back to A, so it drops the packet.
7. B sends a UDP packet to `Y.Y.Y.Y:6060`. This creates a mapping in B's NAT and reaches A's NAT, which now has a mapping (from step 6) allowing the packet through.
8. A receives B's packet. Subsequent packets flow in both directions.


For this to work, the timing must be approximately simultaneous (within a few seconds). The coordination server provides the timing signal.


### 8.6.3 The Symmetric NAT Problem


Hole-punching fails if either NAT is symmetric: the external port allocated for traffic to S is not the same as the external port allocated for traffic to B (and to other destinations), because symmetric NATs allocate fresh ports per destination. So A's external mapping for traffic to B differs from A's mapping for traffic to S; B does not know which port to send to.


In such cases, ICE falls back to TURN: both hosts maintain connections to a TURN relay, and the relay forwards traffic between them. WebRTC connections that fail through hole-punching automatically use TURN, at the cost of latency and the relay's bandwidth.


## 8.7 The Asymmetric Internet: Implications for Application Design


The combined effect of NAT and firewalls is that the modern internet is asymmetric: clients can initiate connections to servers; servers usually cannot initiate connections to clients. Connection direction is now a load-bearing assumption in almost every protocol.


Consequences:


**Server push patterns**: pure server-push (server sends to client without a client request) is hard. Common workarounds: long polling (client makes a long-running request, server responds when data is available), WebSockets (client establishes a connection, server sends arbitrary data on it), Server-Sent Events (similar to WebSockets but one-way).


**Notifications**: mobile push notifications go through Apple Push Notification Service (APNs) or Firebase Cloud Messaging (FCM), centralized services that maintain persistent connections to phones and relay messages from app servers. Direct server-to-device push is generally not possible.


**Peer-to-peer**: file sharing, video conferencing, gaming. All use some flavor of STUN/TURN/ICE plus often a centralized coordination server.


**Mobile-app sessions**: apps must keep connections alive (heartbeats, keep-alives) to receive server-initiated updates. The mobile network may aggressively close idle connections to save battery and radio resources; apps work around this with adaptive keep-alive intervals.


**Microservices**: within a data center, NAT and firewalls are typically configured to be more permissive (or use SDN-based virtual networks that have no NAT). Between data centers, public internet asymmetry rules.


## 8.X Exercises


### Concept Check


**Q1.** Distinguish stateful from stateless NAT. What state does stateful NAT keep, and what happens when that state expires?


Hint
The state is per-connection; expiration is by timeout.


**Answer:** Stateless NAT applies a transformation to each packet independently (e.g., always rewrite source IP X to source IP Y, regardless of destination or port). Stateless NAT is rare and used mostly for 1:1 NAT (one private IP maps to one public IP, often for "DMZ" pinning). Stateful NAT maintains a connection table: each entry records the mapping between an internal (private IP, port, protocol) tuple and an external (public IP, port) tuple, plus the destination's IP and port. The table grows as new outbound connections are initiated and shrinks as connections complete or timeout. For TCP, NAT typically removes entries when it observes FIN handshakes; for UDP and other connectionless protocols, it relies on a timeout (typically 30 to 300 seconds of idleness). When state expires, future packets matching the old internal tuple either get a fresh external port (if the internal endpoint initiates again) or are dropped (if they arrive from the external side without a matching entry). This is the source of Jin Park's CGNAT pain from Chapter 5: a TCP session with no keep-alive can fall out of the CGNAT table and become unreachable until the internal endpoint sends fresh traffic that re-creates a mapping.


**Q2.** Why is a symmetric NAT harder to traverse with hole-punching than a cone NAT?


Hint
What changes about the external mapping for the same internal endpoint sending to different destinations?


**Answer:** A cone NAT (full, restricted, or port-restricted) allocates the same external port for a given internal (IP, port) tuple regardless of destination. So if internal endpoint `192.168.1.42:54321` sends a packet to any destination, the external mapping is always `198.51.100.1:60001`. To enable hole-punching, the coordination server can tell the remote peer "your peer is at `198.51.100.1:60001`," and the remote peer can send to that address; the mapping is the same as the one created by traffic to the coordination server, so the NAT accepts the incoming packet. A symmetric NAT allocates a different external port per destination. The mapping for traffic to the coordination server is `60001`; the mapping for traffic to the remote peer is `60002`. The coordination server cannot tell the remote peer about port `60002` because the mapping doesn't exist yet (it will be created when the internal endpoint sends the first packet to the remote peer). Even after both sides initiate, they don't know each other's actual mappings; the only way to discover them is for both to send packets and observe the responses, which is exactly what hole-punching is. The complication is that the external port the remote peer should send to is what would be allocated for the remote peer's specific IP, not for the coordination server's IP. The standard fallback is TURN-relay, which always works because both endpoints can initiate to a public TURN server.


**Q3.** What is the difference between a stateless firewall and a stateful firewall? Give one rule that only a stateful firewall can express.


Hint
Memory of past packets in the same connection.


**Answer:** A *stateless firewall* applies rules to each packet independently, with no memory of past packets. Rules match on packet header fields (source/destination IP, ports, protocol, TCP flags) and have actions (allow, deny, log). A *stateful firewall* maintains a table of active connections. As packets are observed, the firewall updates its connection state; subsequent packets in the same connection are matched against the table. A rule that only a stateful firewall can express: "Allow inbound TCP traffic that is part of a connection we initiated outbound; deny inbound TCP traffic that initiates a new connection." A stateless firewall would have to allow all inbound TCP packets (or none); it cannot distinguish "this packet is in response to our outbound SYN" from "this packet is an unsolicited inbound SYN." The stateful firewall observes the outbound SYN, records the connection, and matches the inbound SYN-ACK against the recorded state to allow it. Other examples: stateful TCP normalization (detecting and dropping malformed flag combinations), ALG (Application-Layer Gateway, where the firewall opens ports based on observed application traffic), and FTP active-mode (where the firewall opens the data port based on the control channel's PORT command). Modern firewalls are almost always stateful; pure-stateless firewalls are used only for very high-rate filtering where the cost of state tracking is prohibitive.


**Q4.** Why is the modern internet asymmetric, and what protocols are most affected?


Hint
Connection-initiation direction is now structural.


**Answer:** The internet is asymmetric because most clients are behind NAT and/or stateful firewalls, both of which permit outbound-initiated connections but deny inbound-initiated connections. A client can connect to any public service; a public service generally cannot initiate a connection back to a specific client. This is the connection-direction asymmetry. Affected protocols and applications: (1) *Server-push*: server-initiated messages to clients are blocked at the client's NAT/firewall. The workaround is to have the client maintain a persistent outbound connection (long polling, WebSockets, Server-Sent Events) over which the server can push. (2) *Peer-to-peer*: two clients behind different NATs cannot directly connect; they need hole-punching (STUN/ICE) or relay (TURN). (3) *Voice/video calling*: in WebRTC, the call setup uses ICE to negotiate paths, falling back to TURN if hole-punching fails. (4) *Mobile push notifications*: cannot be done via direct connection from the app's server to the device; instead routed through APNs (Apple) or FCM (Google), which maintain persistent connections to devices. (5) *Hosting servers from a residential connection*: a home user wanting to run a public web service must either configure NAT port-forwarding (often disabled in CGNAT) or use a relay service (Tailscale, Cloudflare Tunnel) that maintains a persistent outbound connection from the home to the relay. (6) *Gaming lobbies and matchmaking*: typically use a central server to coordinate, with TURN-style relays for peer-to-peer game traffic when hole-punching fails. The asymmetry is so pervasive that protocols and applications often build around it as a load-bearing assumption.


### Application Problems


**Q1.** A startup wants to enable peer-to-peer voice calls in their app. List the components they need to deploy to handle the various NAT scenarios.


Hint
STUN, TURN, signaling server. Some are needed always; some are fallbacks.


**Answer:** *Signaling server*: a centralized server that helps the two clients find each other and exchange initial connection information. Typically a WebSocket-based service running on the cloud. The clients connect to the signaling server when they open the app; the signaling server relays "I want to call you" messages between clients. This is always required and serves as the trust anchor. *STUN servers*: clients query STUN servers to learn their public external IP and port (their NAT mapping). STUN is lightweight; standard public STUN servers (Google's `stun.l.google.com:19302`) work for most cases, or the startup can run their own. *TURN servers*: when hole-punching fails (symmetric NATs on both sides, restrictive firewalls), the clients fall back to relaying media through a TURN server. TURN servers are bandwidth-heavy and must be operated where they have plenty of network capacity; many deployments use third-party services (Twilio Network Traversal, Xirsys, Cloudflare Calls) rather than self-hosting. *ICE library on the client*: a library that implements ICE, integrating STUN and TURN. Most platforms have native or near-native ICE support (WebRTC libraries on browsers, native iOS/Android libraries). *Application-layer integration*: orchestrate the call setup using the signaling server, exchange ICE candidates between clients, then let the ICE machinery negotiate the best path. Audio/video codec selection happens after the path is established. *Failure handling*: TURN relays should fail gracefully if they are saturated; clients should know when a call is degraded due to TURN-relayed audio (higher latency). For metric and observability purposes, track the percentage of calls that use direct (peer-to-peer) connectivity vs TURN-relayed, since TURN bandwidth costs scale with this percentage. *AI-collaboration sub-question*: ask an LLM to design the architecture; watch for Lie #1 (using TCP semantics for voice/video, which is the wrong choice; voice/video uses UDP under WebRTC's SRTP for latency reasons) and Lie #5 (missing connection pooling/reuse considerations for the signaling server, where a single TLS connection per client should be reused).


**Q2.** A company is configuring a stateful firewall on a Linux server that will host a public HTTPS service. Write the firewall rules in `nftables` syntax with comments explaining each rule.


Hint
Allow established/related, allow SSH from admin source, allow HTTPS from anywhere, drop everything else.


**Answer:**


```
# Create the inet filter table (works for both IPv4 and IPv6)
nft add table inet filter

# Create the input chain with default policy DROP
nft add chain inet filter input { type filter hook input priority 0 \\; policy drop \\; }

# Allow loopback traffic (server talking to itself)
nft add rule inet filter input iif "lo" accept

# Allow established and related connections (return traffic for our outbound)
# This is the canonical "stateful return" rule
nft add rule inet filter input ct state established,related accept

# Drop invalid (malformed) packets
nft add rule inet filter input ct state invalid drop

# Allow SSH from admin source IP only
nft add rule inet filter input ip saddr 203.0.113.10 tcp dport 22 ct state new accept

# Allow inbound HTTPS from anywhere
nft add rule inet filter input tcp dport 443 ct state new accept

# Allow inbound ICMP for diagnostic purposes (ping, traceroute) with rate limit
nft add rule inet filter input ip protocol icmp icmp type echo-request limit rate 5/second accept
nft add rule inet filter input ip6 nexthdr icmpv6 icmpv6 type echo-request limit rate 5/second accept

# Log dropped packets at low rate (for diagnostics)
nft add rule inet filter input limit rate 1/second log prefix "fw-drop: "

# Default policy drops everything else (already set on chain creation)
```


Rule-by-rule reasoning: Loopback is allowed because the server's own services often communicate with each other via 127.0.0.1; the established/related rule is the most-frequently-matched and should appear early for performance. The SSH rule restricts inbound SSH to a specific admin source IP (consider adding a second source for redundancy and never using SSH password authentication, only keys). HTTPS is allowed from anywhere (port 443; both TCP and QUIC over UDP if needed; add `udp dport 443` rule for HTTP/3). ICMP is allowed with rate limiting to prevent ICMP flood attacks while preserving diagnostic capability. The final log rule helps when debugging unexpected drops; rate-limit it to avoid filling logs in an attack. *AI-collaboration sub-question*: ask an LLM to write the firewall config; watch for Lie #4 (using outdated `iptables` syntax instead of `nftables`, which is the modern default on most distributions since 2018-2020). Also watch for Lie #2 (omitting rate-limiting on ICMP, which leaves the server vulnerable to ICMP-flood DDoS).


**Q3.** Jin Park's app is failing on the carrier's CGNAT (Chapter 5). The carrier confirms its CGNAT timeout for TCP is 60 seconds. Jin needs to fix the keep-alive behavior. Walk through three options and their tradeoffs.


Hint
TCP keep-alive at OS level, app-level keep-alive, switch to QUIC.


**Answer:** *Option 1: OS-level TCP keep-alive*. Set socket options `SO_KEEPALIVE` plus `TCP_KEEPIDLE`, `TCP_KEEPINTVL`, `TCP_KEEPCNT`. For a 60-second CGNAT timeout, set `TCP_KEEPIDLE=30` (start probing after 30 seconds idle), `TCP_KEEPINTVL=10` (probe every 10 seconds), `TCP_KEEPCNT=3` (give up after 3 missed probes). Tradeoff: works automatically; no application changes needed; modest battery cost (a small probe packet every 30+ seconds). Drawback: the default TCP keep-alive is 2 hours on Linux, which is wildly too long for CGNAT; must explicitly configure per-socket. Also, OS keep-alive only refreshes the TCP session; the CGNAT entry stays alive but the app does not see application-level activity. *Option 2: Application-level keep-alive*. Send a small "ping" message at the application protocol layer every 30 seconds. Tradeoff: works for any underlying transport (TCP, WebSocket, QUIC); also provides application-level health detection (you know whether the app server is healthy, not just whether the TCP connection is alive). Drawback: requires application-protocol changes; slightly more bandwidth than OS keep-alive; doesn't help if the app pipeline blocks the ping. *Option 3: Switch to QUIC*. QUIC includes built-in connection migration: if the client's mapping changes (because the CGNAT timed out and a fresh mapping was allocated when the next packet arrived), the QUIC client sends from the new mapping; the server, seeing the new (IP, port) but the same connection ID, updates its mapping. The session continues uninterrupted. Tradeoff: most resilient; eliminates the timeout class of bugs entirely; also benefits from QUIC's faster handshakes and stream multiplexing. Drawback: requires migrating the application from TCP/HTTP/2 to QUIC/HTTP/3, which is a larger engineering effort. Jin's recommended path: short-term hotfix is Option 1 (OS keep-alive, ship in days); long-term solution is Option 3 (QUIC migration, ship in months). Option 2 is a middle ground useful for application-protocol contexts where Option 1 alone isn't enough (e.g., the app server has its own session timeout). *AI-collaboration sub-question*: ask an LLM to write the keep-alive code; watch for Lie #2 (using default OS keep-alive settings without explicit configuration, which are 7200 seconds on Linux—useless for CGNAT) and Lie #6 (no jitter on the keep-alive interval, so all clients sync their keep-alives and create traffic spikes).


**Q4.** A company is migrating from a single-NAT deployment to a multi-NAT enterprise topology. List the new failure modes they should expect.


Hint
Multiple NATs in series, asymmetric routing, fragmentation, ALG issues.


**Answer:** (1) *Asymmetric routing*: outbound traffic may go through NAT A, return traffic through NAT B. The return packet does not match any state in NAT B, gets dropped or rerouted, breaking connections. The fix is route policy ensuring symmetric routing for stateful flows (typically via source-based routing or by anchoring flows to a specific NAT instance). (2) *Cascaded NAT and double translation*: a packet may be NAT'd at one boundary (private to public internal), then NAT'd again at another (public internal to public external). Each NAT has its own state table; debugging requires walking both. (3) *ALG conflicts*: some protocols (FTP, SIP, SQL Server) include IP addresses in their application-layer payloads. NAT must rewrite these too via Application-Layer Gateway (ALG) functionality. ALG is brittle; if implemented inconsistently across multiple NATs, the protocol breaks. The fix is usually to avoid the affected protocols or use encrypted variants that don't expose addresses to inspection. (4) *Fragmentation issues*: MTU may differ across the multi-NAT path. If a NAT performs translation but doesn't update path-MTU information, fragmented packets may be silently dropped. The fix is enabling PMTUD (Path MTU Discovery) and ensuring all NATs propagate ICMP messages. (5) *Increased connection-table pressure*: each NAT has its own state; the company's total state is spread across many devices. Capacity planning and monitoring must account for multiple NAT instances rather than one. (6) *Logging and debugging complexity*: tracing a single connection requires correlating events across all NATs in the path. Logging discipline is essential. (7) *Failover scenarios*: when one NAT fails, in-flight connections may not survive failover; the new NAT lacks the state. Stateful failover (active-passive NAT pairs with synchronized state) is possible but adds complexity. (8) *Security policy interactions*: each NAT may have its own firewall rules; ensuring consistent policy across all of them is a coordination challenge. The general lesson: every additional stateful middlebox is a new failure point; the operational discipline must scale with the deployment. *AI-collaboration sub-question*: ask an LLM to design the multi-NAT topology; watch for Lie #2 (no consideration of state synchronization between NAT instances, which is essential for any kind of HA failover) and Lie #5 (treating connection pools as if they pin to a NAT, when in fact connections traverse whichever NAT the route picks, which may change mid-flow).


### Think Deeper


**Q1.** Argue (a) whether NAT has been a net positive or net negative for the internet, (b) what the world would look like if NAT had not been invented and IPv6 had been deployed faster, (c) what we have learned from NAT's accidental persistence.


**Discussion:** (a) Net effect: arguably positive in the short term, negative in the long term. *Positive*: NAT extended IPv4's life by decades and gave the world time to design and deploy IPv6 gradually rather than under emergency pressure. It also accidentally provided a security boundary (internal devices are not directly reachable from outside), which has prevented many classes of attacks that would have been trivial if every device had a public IP. *Negative*: NAT created the asymmetric internet, which broke the original end-to-end principle (any host can initiate a connection to any other host). Peer-to-peer protocols, real-time communication, distributed systems all become much harder. The complexity tax across application development, testing, debugging is enormous. (b) Without NAT and with faster IPv6 deployment: every device has a globally routable address; peer-to-peer protocols just work; WebRTC's TURN servers become unnecessary; many security workarounds become unnecessary. But: more devices directly attackable; faster proliferation of vulnerable services; possibly worse outcomes in security and privacy. The net effect depends on whether the architectural cleanness would have been used to advance privacy and security at the same pace. Probably mixed: better connectivity in some ways, worse in others. (c) What we learned: (i) workarounds for short-term problems become long-term infrastructure; the "temporary" stopgap is the permanent state; (ii) architectures should design for the failure modes they will create, not just the problems they aim to solve; (iii) the end-to-end principle is more fragile than its theorists imagined; (iv) the security side-effects of design choices are at least as important as the intended effects. NAT was a pragmatic engineering decision in 1994 that we are still paying for and benefiting from in 2026.


**Q2.** Make an argument for whether the asymmetric internet (caused by NAT and firewalls) will eventually be "fixed" by widespread IPv6 deployment, or whether it is now permanent.


**Discussion:** Probably permanent. Reasons: (1) Even with universal IPv6, most networks still deploy stateful firewalls that block inbound-initiated traffic by default; the asymmetry comes from the firewall, not from NAT specifically. Removing NAT does not remove the firewall. (2) The asymmetric model has become embedded in application design: protocols like WebRTC, WebSocket, HTTP/2 server-push, mobile push notifications, all assume the client can initiate. Building applications that expect inbound-initiated traffic to clients would require redesigning all of these. The inertia of installed applications is enormous. (3) Security and privacy reasoning: in 2026, devices that are reachable from the public internet are attacked within seconds. Even with universal IPv6 and no NAT, most networks would still want to block inbound connections to most hosts. The asymmetry is a feature of security policy, not just of address scarcity. (4) Mobile and IoT trends: increasingly, devices are designed assuming they live behind some kind of mediating service (push notifications, message brokers, central coordination). The asymmetric internet is the assumption that mobile and IoT have grown up with; their architectures are unlikely to change. The deeper insight: NAT was originally a stopgap for IPv4 exhaustion, but the asymmetric model it enabled turned out to be a useful architectural pattern for many other reasons. NAT will fade as IPv6 deploys, but the asymmetry will persist via firewalls and through application design assumptions. The 2050 internet is asymmetric whether or not NAT survives.


**Q3.** Consider the security model implicit in NAT: "no inbound connections unless explicitly initiated outbound first." Argue whether this model is good, bad, or appropriate-for-its-time.


**Discussion:** The model is *appropriate for its time but inappropriate as a security model*. *Why appropriate*: in the early 2000s, most internet users had little to no understanding of network security. The default open posture (every device has a public IP, every port reachable) was demonstrably catastrophic; the Code Red and Slammer worms infected hundreds of thousands of machines in hours because they were reachable. NAT's accidental security model "no inbound" made these attacks impossible at the address-translation layer. This was a real benefit. *Why inadequate as a security model*: NAT does not authenticate users, does not control what malicious users can do once they have a connection (the connection's payload can do anything within the protocols allowed), does not detect malicious outbound traffic (a compromised device can attack the entire internet from inside the NAT). It is purely a connection-direction filter, which is a small subset of what real security requires. *The pragmatic verdict*: NAT provides a baseline security floor that prevents the most stupid attacks; real security requires defense in depth (host-level firewalls, application security, monitoring, patching, user education). NAT as "the security mechanism" is dangerous because it gives a false sense of security; NAT as "one element in a layered defense" is fine. The post-NAT world (more direct connectivity) will still need security; it will just have to live in the application and the host rather than at the address-translation layer. The IPv6 future, where every device has a public IPv6 address but most are protected by host-level firewalls, is closer to the right model: explicit security policy per host, rather than implicit "we hid you behind NAT" security.


## Chapter Summary


NAT was a stopgap that became infrastructure. The basic mechanism (translate private to public addresses, maintain state per connection) has spawned many variants: NAT44 in homes and enterprises, CGNAT at carriers, NAT64 for v6-to-v4 transition, DS-Lite as an alternative carrier model. Each variant adds its own operational pains: state-table pressure, port exhaustion, timeout-induced session breaks (Jin's pain from Chapter 5), and the asymmetric-internet implication for application design.


Firewalls are the security-policy expression at the data plane. Stateless firewalls apply rules per packet; stateful firewalls track connections and can express policies like "allow return traffic for our outbound connections." Modern application-layer firewalls extend into deep packet inspection, with the tradeoff of conflicting with end-to-end encryption.


Hole-punching (STUN, TURN, ICE) is the engineering response to the asymmetric internet: when two NATted hosts want to communicate, they coordinate through a third party to install matching NAT mappings, with TURN-relay as the fallback. WebRTC's call-setup pathways depend on this entirely.


The asymmetric internet is now structural. Server-initiated communication to clients requires either pre-established outbound connections (WebSockets, long polling) or centralized push services (APNs, FCM). Peer-to-peer requires hole-punching. Hosting servers from residential connections requires NAT port-forwarding or relay services.


Part III closes here. We have walked from physical media to inter-AS routing to NAT and firewalls. Part IV (Chapters 9-12) climbs to the transport layer: TCP, UDP and QUIC, congestion control, and the socket API. This is where unreliable network becomes reliable byte stream (for those who want it), and where the constraints from Chapter 1 reach their full expression in the protocol design.

© Socratopia — socratopia.app← PreviousBGP, RPKI, and the Trust Graph of the InternetNext →TCP: The Mental Model and the Real Behavior•*The internet's asymmetry isn't intrinsic — it's an artifact of NAT and firewall deployment. Carry that lens into Part IV when we climb into the transport layer.

Download FreeSocratopia · No reading required · No language barrier