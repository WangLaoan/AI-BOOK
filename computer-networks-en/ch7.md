# Chapter 7: BGP, RPKI, and the Trust Graph of the Internet


If the internet has a load-bearing protocol, it is BGP. The Border Gateway Protocol is the only thing that holds the inter-domain internet together. Every autonomous system in the world speaks BGP at its edges. Every packet that crosses an AS boundary was forwarded based on a BGP-installed route. When BGP fails locally, parts of the internet go dark. When BGP fails badly enough, large fractions of the internet go dark, sometimes for hours.


This chapter is the longest in Part III for a reason: BGP is conceptually deceptively simple but operationally one of the most consequential protocols a network engineer can touch. We meet our second protagonist, **Dr. Anya Volkov**.


Anya did her PhD at TU Berlin on inter-domain routing convergence; she briefly worked at a Tier 1 transit ISP doing core-network engineering; she now leads the network team at the fictional "Crossroads CDN," an anycast CDN sized between Fastly and Cloudflare (roughly 200 PoPs across ~60 metros). She runs a couple of RIPE Atlas probes from her home network — a grad-school habit she never lost. The reason Anya recurs through Chapters 7, 21, 23, and 25 is that the trust graph of the internet *is* the operating surface of a CDN: BGP route hygiene (this chapter) is what determines whether your anycast prefixes reach the right users, whether route leaks black-hole your traffic, and whether RPKI-mis-issuance brings your customers down for hours. Her 4am pager is almost always about one of those.


We will cover BGP as a path-vector protocol with policy; the modern security layer of RPKI and ROAs; transit-vs-peering economics; the IXP graph; the January 2024 Orange Spain RPKI manipulation as a worked case; and a composite anycast-leak scenario (drawn from AS7007, Pakistan/YouTube, and the smaller regional leaks that hit anycast CDNs each quarter) as a second worked case. The wire-level artifact is a BGP path traced for a major prefix with RPKI validation status.


By the end of the chapter you should be able to read a BGP table snippet, identify the AS path, reason about whether a route is from a customer or a peer or a transit provider, and explain what RPKI ROAs are buying us in 2026.


## 7.1 The Inter-AS Problem


In the previous chapter we saw OSPF and IS-IS. Both protocols assume: (a) all routers in the routing domain trust each other and (b) the topology is fully knowable by every participant. Within a single organization (one AS), both assumptions are reasonable. Across organizational boundaries, both are wildly false.


The internet is a graph of approximately 75,000 autonomous systems (as of 2026). Each AS is operated by a distinct organization: an ISP, a content provider, an enterprise, a university, a government, sometimes a private individual with a strange amount of money. Different ASes have different commercial relationships: some pay each other for traffic, some peer for free, some compete fiercely, some are hostile to each other. No AS trusts another by default. No central authority dictates how packets should flow.


The inter-AS routing protocol must therefore:


1. Allow each AS to announce which prefixes it owns or is willing to deliver traffic for.
2. Allow each AS to filter and prefer the announcements it hears, applying its own policy.
3. Propagate announcements globally so every AS eventually learns how to reach every other AS.
4. Survive incidents (deliberate or accidental misconfiguration, attacks, link failures) without bringing the whole internet down.


OSPF and IS-IS cannot do this. They are optimized for trust and physics; the internet needs a protocol optimized for distrust and policy. That protocol is BGP.


## 7.2 BGP at the Conceptual Level


BGP is a *path-vector* protocol. Each router maintains a table of routes, where each route is a tuple of (destination prefix, AS path, next hop, attributes). When an AS announces a prefix, it sends the announcement to its neighbors with its own AS number prepended to the AS path. Each neighbor adds its own AS, and so on. By the time the announcement has propagated across the internet, the AS path of any given route shows exactly which ASes traversed it.


A simple example: AS 64500 owns prefix `203.0.113.0/24` and wants the world to know. It sends a BGP UPDATE message to its neighbors with:


```
NLRI: 203.0.113.0/24
AS_PATH: 64500
NEXT_HOP: 10.0.0.1
```


The neighbor (say, AS 64501) receives this announcement, decides to accept it, and re-announces it to its own neighbors with:


```
NLRI: 203.0.113.0/24
AS_PATH: 64501 64500
NEXT_HOP: &#x3C;some_IP_in_64501>
```


By the time the announcement reaches a distant AS (say, AS 64600), the AS path might look like:


```
AS_PATH: 64600 64550 64530 64510 64501 64500
```


This tells AS 64600 that to reach `203.0.113.0/24`, traffic will traverse the ASes 64550, 64530, 64510, 64501, 64500 in that order. AS 64600 may receive multiple announcements for the same prefix from different paths, and it picks the best one based on policy.


### 7.2.1 The BGP Decision Process


When a BGP router has multiple routes for the same prefix, it applies a deterministic decision process to pick the best. The canonical full ordering is:


1. **Highest WEIGHT** (Cisco-specific, but widely cloned): a router-local preference value not propagated to neighbors.
2. **Highest LOCAL_PREF**: a per-route preference value set by the local AS's policy, propagated within the AS but not across AS boundaries.
3. **Locally originated routes**: prefer routes originated by this router (via `network` or `redistribute`) over routes learned from neighbors.
4. **Shortest AS_PATH**: prefer fewer hops.
5. **Lowest ORIGIN type**: IGP &#x3C; EGP &#x3C; incomplete.
6. **Lowest MED (Multi-Exit Discriminator)**: if announced by the same neighbor AS, prefer the lower MED.
7. **eBGP over iBGP**: prefer routes learned from external neighbors over internal.
8. **Lowest IGP cost to next hop**.
9. **Tiebreakers**: oldest route, router ID, neighbor address.


The first step (LOCAL_PREF) is the most operationally important. LOCAL_PREF is how a network expresses its commercial relationships: routes from customers get high LOCAL_PREF (so the AS always uses customer-paid paths if available), routes from peers get medium LOCAL_PREF, routes from transit providers (the AS pays them) get lowest LOCAL_PREF.


This is the *commercial routing* that distinguishes BGP from OSPF/IS-IS. The shortest physical path is rarely what BGP picks; the most commercially advantageous path is. Often the two are wildly different.


### 7.2.2 The AS Path as a Loop Prevention Mechanism


If AS 64500 sees its own AS number in an AS path it has received, it discards the route. This prevents loops: the only way an AS sees its own AS number is if a route it announced has come back to it after traversing other ASes, which would create a routing loop if accepted.


This is BGP's only inherent loop prevention. There is no equivalent of IS-IS's link-state or OSPF's link-state databases. BGP relies on the AS path being trustworthy, which is one of BGP's deepest weaknesses: a malicious or misconfigured AS can prepend or omit AS numbers, and BGP has no way to verify whether the AS path is honest.


## 7.3 Transit, Peering, and the Commercial Internet


The internet's commercial topology has three main relationship types:


### 7.3.1 Transit


A *transit* relationship is when one AS pays another to carry its traffic to the rest of the internet. The customer announces its prefixes to the transit provider; the transit provider announces a default route (or the full BGP table) back. The customer pays per gigabit of traffic transferred, typically 0.20 to 5.00 USD per Mbps per month depending on volume and location (lower in well-connected hubs like Equinix Ashburn or Amsterdam AMS-IX).


If you operate a small network (an enterprise, a regional ISP, a startup), you typically have at least one transit provider, possibly two for redundancy. A "Tier 1" ISP is one that has no transit providers: it reaches the entire internet via peering relationships with other Tier 1s.


### 7.3.2 Peering


A *peering* relationship is when two ASes exchange traffic destined for each other (or each other's customers) without paying. Both sides agree that they have enough mutual traffic that the cost of paying transit is greater than the cost of running a direct connection. Peering is "settlement-free" by default (no money changes hands), though some peering relationships do involve payments ("paid peering").


Peering is often done at *Internet Exchange Points* (IXPs), neutral facilities where many networks meet to exchange traffic. Major IXPs include AMS-IX (Amsterdam), DE-CIX (Frankfurt), LINX (London), Equinix Ashburn, NTT-IX (Tokyo). At a large IXP, hundreds of networks share fabric, and each network peers with the others it has agreements with.


### 7.3.3 Customer


A *customer* relationship is the inverse of transit: a smaller AS pays the customer's provider to reach the internet. From the provider's perspective, customers are revenue; routes from customers get the highest LOCAL_PREF; the provider announces customer prefixes outward to the rest of the internet.


### 7.3.4 The "Don't Send Transit Routes Through Peers" Rule


A foundational rule of inter-AS routing: an AS should announce to a peer (or to a customer) only the prefixes that belong to itself or to its customers; never the prefixes learned from other peers or from transit providers. If it did, the AS would be effectively offering free transit to the peer, which would be commercial suicide and which would also potentially create routing loops.


The rule is enforced by *route filters* on BGP sessions. A correctly configured route filter on a peering session announces only the AS's own routes plus its customers'; the filter drops any attempt to leak routes from elsewhere. When the filter fails, you get a *route leak*, and bad things happen.


## 7.4 Route Leaks and the 2024 Orange Spain Incident


A *route leak* is when an AS announces routes outside the boundary of its commercial relationship: a transit customer's routes get leaked to a peer, or a peer's routes get leaked to another peer. The receiving AS, lacking context, may then prefer the leaked path (because BGP's shortest-AS-path tiebreaker prefers shorter paths, and a leak often shortcuts a longer correct path).


The result: traffic that should have flowed via a paid transit path instead flows via the leaker. The leaker's network is overwhelmed by traffic it did not bargain for; legitimate paths are bypassed; users see latency or outright failure.


### 7.4.1 The Orange Spain Leak — January 2024


On January 3, 2024, RIPE NCC's RIS observatory recorded an unusual event. An Orange Spain employee, working from home, logged into the company's RIPE NCC portal using a poor password ("ripeadmin"). An attacker, who had previously found this credential in a stealer-log dump, used it to log in and modify Orange Spain's ROA records.


The attacker added a single ROA (Route Origin Authorization) that authorized AS 49581 to originate Orange Spain's prefixes. AS 49581 was an obscure AS controlled by the attacker. The attacker did not actually announce the prefixes, but the modified ROA caused Orange Spain's own prefixes to fail RPKI validation everywhere RPKI was enforced, because the legitimate origin — Orange Spain's own AS 12479 — was no longer authorized by the new (malicious) ROA.


Networks that strictly enforced RPKI dropped Orange Spain's traffic. Orange Spain users lost connectivity to large parts of the internet. The outage lasted approximately three hours before Orange Spain corrected the ROA records.


This incident is unusual because it was a deliberate attack against RPKI itself, not against BGP announcements. The attacker did not need to control any routers or any prefixes; they only needed access to the RIPE NCC portal to modify ROAs. The blast radius came from networks correctly enforcing RPKI against the malicious authorization. The lessons: (1) RPKI is now strict enough to matter (validation enforcement was the mechanism that took Orange Spain offline); (2) the RIPE NCC portal needs better access controls (two-factor authentication, IP allowlisting, audit logging); (3) the trust chain in RPKI extends to the RIR portal, and that portal must be defended at least as well as the BGP routers themselves.


### 7.4.2 A Regional Anycast Leak (Anya's Composite Case)


Here is the kind of incident Anya Volkov runs into a few times a year. The scenario below is a composite — it draws on the AS7007 leak of 1997, the Pakistan/YouTube prefix leak of 2008, and the smaller regional leaks that hit anycast CDNs every quarter. It is not a single named real event; it is the pattern those events share. We will work the pattern, not the press release.


Imagine: a regional ISP runs a BGP session with a Tier 1 transit provider and a separate session with a peering exchange. By configuration error, the ISP's outbound filter on the transit session is missing a clause and leaks a prefix it learned from the IXP — specifically, a substantial portion of "Crossroads CDN" anycast prefixes (a fictional analog of Cloudflare's AS13335 or Fastly's AS54113). The transit provider, lacking its own inbound filter for that customer's announcements, accepts the leak and re-announces it to multiple Tier 1 ISPs before route monitoring catches the anomaly.


For about 90 minutes, traffic destined for Crossroads' anycast addresses in northern Europe takes an unintended detour through the leaker's network. The leaker does not have the capacity to handle the traffic; congestion and drops result. End users see timeouts and slow connections.


Anya, on call for Crossroads CDN's BGP team, gets paged at 4am Berlin time. Her workflow:


1. **Confirm the alert is real**: check BGPMon-style passive observatories for unusual announcements involving Crossroads' prefixes. Two independent observatories both report the same anomaly.


2. **Identify the leaker**: the AS path of the unwanted announcement reveals the leaker AS and the chain. The chain typically goes "[transit_AS] [leaker_AS] [original_origin_AS]"; the leaker is the middle one whose presence in the path is unexpected.


3. **Engage the leaker**: contact the NOC (Network Operations Center) of the leaker AS via their published contact information (in PeeringDB and in the RIR records). Direct engineering-to-engineering communication is usually fastest.


4. **Engage upstream transits**: if the leaker is slow to respond, contact the Tier 1 ISPs propagating the leak and ask them to filter the bad announcement. They will if you can show evidence (BGPMon screenshots, traceroute evidence, RPKI status).


5. **Announce more specific prefixes**: if the leaker is announcing a `/22`, announce four `/24`s covering the same space from Crossroads. Longest-prefix-match wins in BGP forwarding; more specific announcements pull traffic back.


6. **Post-incident**: track which Tier 1 ISPs did or did not enforce RPKI; which had route filters that should have caught the leak; engage industry peering coordinators (MANRS) about the underlying lack of filter discipline.


The 90-minute resolution is fast by historical standards. In 2010, similar incidents took 6 to 12 hours. The improvement comes from better detection (passive observatories now run in near-real-time), better engagement channels (modern peering coordination via Slack, Telegram, MANRS), and partial RPKI enforcement (some Tier 1s already filter RPKI-invalid routes, limiting the propagation of leaks).


Anya's recurring nightmare: a leak that her on-call cannot fix because the Tier 1 ISPs involved have policies that prefer the leaked path despite RPKI status. This has not yet happened at the scale of a 24-hour outage, but in 2026 the BGP community is still building toward universal RPKI enforcement.


## 7.5 RPKI and the Origin Authentication Problem


RPKI (Resource Public Key Infrastructure) is the security overlay for BGP that addresses the *origin authentication* problem: how do we know that an AS is actually authorized to announce a given prefix?


Without RPKI, BGP origin is unauthenticated. Any AS can claim to originate any prefix, and the routing system has no way to check. This is the mechanism behind many famous BGP incidents: the 2008 Pakistan Telecom YouTube hijack (PTCL announced YouTube's prefix, accidentally globally), the 2017 Rostelecom/AS12389 incident (briefly captured prefixes belonging to Mastercard, Visa, and HSBC for several minutes), and many others.


### 7.5.1 What RPKI Does


RPKI is a system of cryptographically signed records issued by the Regional Internet Registries (RIRs: ARIN, RIPE, APNIC, LACNIC, AFRINIC). For each prefix, the legitimate holder publishes a *Route Origin Authorization* (ROA) that says: "AS X is authorized to originate prefix P, up to prefix length L."


BGP routers (or relying-party software they query) check incoming announcements against the ROAs:


- **Valid**: the announcement's origin AS matches a ROA for the prefix.
- **Invalid**: the announcement's origin AS does not match any ROA, or the prefix length is longer than the ROA's max length.
- **Not Found** (NotFound): no ROA exists for the prefix.


Routers with strict policy drop invalid announcements. Routers with looser policy may de-preference them. Not Found announcements are typically accepted because so many legacy prefixes still lack ROAs.


### 7.5.2 RPKI Coverage in 2026


ROA coverage has climbed steadily:


| Year | % of IPv4 prefixes with ROA | % of IPv6 prefixes with ROA |
|---|---|---|
| 2018 | ~10% | ~15% |
| 2020 | ~20% | ~30% |
| 2022 | ~40% | ~55% |
| 2024 | ~50% | ~65% |
| 2026 | ~55% | ~65% |


These numbers move every quarter; the live dashboards live at NIST's RPKI monitor and at `rpki-monitor.antd.nist.gov` / `https://rpki.cloudflare.com/`. Treat the row above as a snapshot, not a constant. IPv6 leads because it is newer (deployers had no excuse for not creating ROAs from day one). IPv4 lags because of long-tail legacy prefixes whose original holders may not know how to create ROAs or may have lost contact with their RIR.


Most major content networks (Cloudflare, Google, Amazon, Microsoft, Facebook) maintain comprehensive ROAs and enforce RPKI on inbound BGP. Major ISPs (Tier 1 and Tier 2) are increasingly doing the same. The MANRS initiative tracks ISP compliance with four basic security disciplines, one of which is RPKI.


### 7.5.3 The Limits of RPKI


RPKI authenticates the origin AS, but it does not authenticate the AS path. An attacker who controls AS Y can announce "I am AS X for prefix P" by setting an AS path of `Y X` (claiming X is just upstream). RPKI cannot detect this; the origin (X) is correctly authorized, and the path is structurally valid.


The fix is *AS Path Validation*, partially addressed by the emerging ASPA (Autonomous System Provider Authorization) standard. ASPA lets an AS publish "my providers are A, B, C, and no one else should appear above me in an AS path." Combined with ASPA across the AS graph, the BGP-routed internet can detect a large class of route leaks and provider-relationship violations — though *full* cryptographic path attestation (the original BGPsec ambition) is not ASPA's goal and has not deployed at scale.


ASPA is in standardization at the IETF as of 2026 (the `draft-ietf-sidrops-aspa-*` document family — profile, verification, and protocol drafts). Early deployments exist; broad rollout is still ahead. Combined with RPKI, ASPA promises substantially stronger BGP security.


### Definition: ROA (Route Origin Authorization)


A cryptographically signed assertion, issued under the RPKI system, declaring that a specified autonomous system is authorized to originate a specified IP prefix, optionally up to a specified maximum prefix length. Routers and validators use ROAs to filter or de-prefer BGP announcements that conflict with the authorized origin.


In plain language, this means: a ROA is a "license to announce." The owner of an address block creates a ROA saying "AS X may announce this block," and other networks consult the ROA to verify whether a received announcement is legitimate.


## 7.6 BGP Communities


BGP includes a mechanism called *BGP communities*: a 32-bit (or, with extended communities, 64-bit) tag attached to a route that signals policy information. Communities have no inherent meaning to the protocol; they are interpreted by each AS according to its own conventions, or by widely-agreed-upon conventions.


Common community patterns:


- **Action communities**: "do not announce this route to AS Y" (the do-not-announce-to community); "set my LOCAL_PREF to 80 when re-announcing" (the LOCAL_PREF community).
- **Geographic communities**: "this route belongs to traffic in region X."
- **Customer communities**: "this customer should receive only routes for North America" (a routing-policy tag).
- **Blackhole communities**: special communities (RFC 7999 defines `BLACKHOLE`, value 0xFFFF029A) that ask the receiving AS to drop traffic to a specific prefix; used for DDoS mitigation.


A medium-complexity ISP might use 20 to 50 community values. A hyperscaler might use hundreds. Communities are how policy gets expressed on the wire; learning to read a route's community tags is a key BGP operations skill.


## 7.7 Internal BGP and How It Connects to Intra-Domain Routing


Within a single AS, routers run iBGP (internal BGP) among themselves to share knowledge of external routes. iBGP differs from eBGP in two important ways: (a) the AS path does not change between iBGP peers (since the AS does not change); (b) **a route learned from one iBGP peer is not re-advertised to another iBGP peer** (the iBGP split-horizon rule, which prevents internal loops). The split-horizon rule means a full mesh of iBGP sessions is required for every router to learn every route — which scales as N², making route reflectors or BGP confederations necessary at larger AS sizes.


The classical iBGP model is "full mesh": every iBGP-speaking router has a BGP session with every other iBGP-speaking router in the AS. This does not scale beyond about 100 routers (the number of sessions grows as $N^2/2$
- **Route reflectors (RR)**: one or more central routers reflect routes between other iBGP peers; instead of full mesh, all routers peer with the RR.
- **Confederation**: divide the AS into sub-ASes that run eBGP among themselves but appear externally as one AS. Less common than RRs.


Most modern ASes of any scale use route reflectors. A typical hyperscaler may have a hierarchy of RRs: top-level RRs that reflect to regional RRs that reflect to per-rack RRs.


The interaction with intra-domain routing: iBGP carries external route information; the intra-domain protocol (OSPF or IS-IS) carries internal topology. The iBGP next-hop addresses are resolved via the intra-domain protocol. So both protocols must be working for end-to-end BGP forwarding to succeed.


## 7.8 The Wire-Level Artifact: A BGP Path with RPKI Status


A typical operational query: trace the AS path for a major prefix and report its RPKI validation status.


Using `bgp.he.net` (Hurricane Electric's public BGP looking glass), one can search for `1.1.1.0/24` (Cloudflare's anycast resolver). A typical view in 2026:


```
Prefix:        1.1.1.0/24
Origin AS:     13335 (Cloudflare, Inc.)
RPKI:          Valid
ROA covers:    1.0.0.0/13 max-length /24, AS 13335

Best Path (from HE Frankfurt looking glass):
  AS Path:     6939 13335
  Next Hop:    216.66.86.110
  Local Pref:  100
  Communities: 6939:1004 6939:7117 6939:8841
```


Reading this:


- The prefix `1.1.1.0/24` is announced by AS 13335 (Cloudflare).
- The RPKI status is Valid (a ROA exists authorizing AS 13335 to originate this prefix, up to a /24).
- From the looking glass's vantage point in Frankfurt, the best path goes through Hurricane Electric (AS 6939) and then to Cloudflare.
- The local preference is 100 (default; HE has no special policy preferring or disfavoring this path).
- The communities tag the route with HE-specific policy markers.


This kind of read is the foundational operational query for BGP. Network engineers do dozens of these per week. When traffic to a prefix is misbehaving, the first question is "what does the BGP look like?", and the answer comes from queries like this.


## 7.X Exercises


### Concept Check


**Q1.** Why is BGP a path-vector protocol with policy, rather than a link-state protocol like OSPF?


Hint
What changes between intra-domain and inter-domain?


**Answer:** BGP is a path-vector protocol with policy because inter-domain routing has two properties that intra-domain routing does not: (1) the topology is too large for any one entity to know completely (75,000 autonomous systems globally, with topological details that no one AS sees); (2) the routing decisions must reflect commercial relationships (transit-vs-peering-vs-customer), not just shortest physical paths. A link-state protocol would require every AS to flood its full topology globally, which is computationally and operationally impossible. The path-vector approach lets each AS announce only what it cares to share (its prefixes plus the AS paths it has learned), and policy lets each AS make routing decisions based on business considerations. The cost is BGP's relative slowness in convergence (it takes minutes for global routing changes to propagate) and its security gaps (the AS path is not authenticated by default). The benefit is scalability and policy flexibility, both essential for the internet's commercial structure. Adding RPKI (for origin authentication) and ASPA (for path validation, emerging) closes some of the security gaps; the path-vector-plus-policy architecture itself is durable.


**Q2.** Distinguish transit from peering. Why is the LOCAL_PREF for peering routes higher than for transit routes?


Hint
Who pays whom in each relationship?


**Answer:** *Transit* is a paid relationship: a customer AS pays a transit provider AS to carry the customer's traffic to the rest of the internet. *Peering* is a settlement-free relationship: two ASes exchange traffic destined for each other (or each other's customers) without payment. From a route-selection perspective: a route to a destination via a peer costs nothing per byte (settlement-free), while a route to the same destination via transit costs money per byte (transit fee). To minimize cost, an AS should prefer peer routes over transit routes whenever both exist. The mechanism is LOCAL_PREF: peer routes get higher LOCAL_PREF (typically 100 or higher) than transit routes (typically 50 or lower), and customer routes get the highest LOCAL_PREF (typically 200 or higher; customers pay the AS to deliver to them, so the AS always prefers customer-destined paths). The first step of the BGP decision process is LOCAL_PREF, so this commercial layering is the dominant factor in route selection in BGP. The order from highest preference to lowest: customer > peer > transit, regardless of physical path length.


**Q3.** What is a route leak, and why is it different from a route hijack?


Hint
Both involve incorrect BGP announcements. The difference is intent and the position in the AS path.


**Answer:** A *route leak* is an announcement that violates the announcing AS's intended policy by being propagated to the wrong neighbors (typically, a customer AS leaks routes to a peer, or a peer leaks to another peer). The leaked route still shows the correct origin AS at the end of the AS path; the leaker is one of the intermediate ASes. Route leaks are usually accidental: a misconfiguration of route filters allows the leak to happen. A *route hijack* is an announcement claiming an origin AS that is not authorized to originate the prefix. The hijacker may insert its own AS as the origin of someone else's prefix, or may forge a more specific prefix to attract traffic. Route hijacks are sometimes accidental (the Pakistan Telecom YouTube hijack of 2008) and sometimes deliberate (the 2014 Canadian Bitcoin hijacks via AS7780, where attackers redirected mining-pool traffic to steal hashpower and the proceeds). Distinguishing them: a leak preserves the correct origin AS in the path; a hijack changes the origin or forges a more specific prefix. RPKI detects hijacks (because the origin AS is wrong relative to the ROA) but does not detect leaks (the origin is still correct). ASPA, the emerging standard, detects leaks by validating that no AS appears in the path that shouldn't be there given the providers each AS has declared.


**Q4.** What does a ROA say, and what happens when a router validates a BGP announcement against a ROA?


Hint
A ROA has three parts: a prefix, an origin AS, and a maximum length.


**Answer:** A ROA (Route Origin Authorization) is a cryptographically signed assertion saying: "AS X is authorized to originate prefix P, up to a maximum prefix length L." For example: "AS 13335 is authorized to originate 1.0.0.0/13, max length /24." This means AS 13335 can validly announce 1.0.0.0/13 or any more-specific prefix down to /24 (such as 1.1.1.0/24), but an announcement of 1.1.1.5/32 would fail validation because /32 is more specific than the /24 max length. When a router validates a BGP announcement against the RPKI: (1) The router (or its relying-party validator) finds the most specific ROA covering the announced prefix. (2) It checks whether the announcing AS in the BGP announcement matches the AS in the ROA. (3) It checks whether the announced prefix length is within the ROA's max-length. The announcement gets one of three states: *Valid* (the origin AS matches a ROA and the prefix length is acceptable); *Invalid* (a ROA exists for the prefix but the origin AS does not match, or the prefix length exceeds max-length); *NotFound* (no ROA covers the prefix). Routers with strict policy drop Invalid; routers with permissive policy de-preference them. NotFound is typically accepted because so many legacy prefixes lack ROAs.


### Application Problems


**Q1.** Anya Volkov sees a route leak as it begins to propagate. List the five operational steps she should take, in order, with timing estimates for each.


Hint
Confirm, identify, engage, contain, communicate.


**Answer:** (1) *Confirm (1-3 minutes)*: check two independent BGP observatories (RIPE RIS, BGPMon, Cloudflare's Radar, or the AS's own internal BGP looking glass) to confirm the alert is real and not a single-observer false positive. Real route leaks are typically visible from multiple vantage points within a minute or two of starting. (2) *Identify the leaker (3-5 minutes)*: examine the AS path of the anomalous announcement. The leaker is the AS whose presence in the path is unexpected; typically the second hop from the origin. Look up the leaker in PeeringDB to find their NOC contact information. (3) *Engage the leaker (5-30 minutes)*: contact the leaker's NOC via their published 24/7 channel: phone, Slack, Telegram, email. Direct engineering-to-engineering contact is much faster than escalating through transit providers. If the leaker is responsive and competent, they fix their filter and the leak ends within minutes. (4) *Engage upstream transits (parallel; 30-60 minutes)*: simultaneously, contact the Tier 1 or major Tier 2 ISPs propagating the leak. Show them the evidence (passive observatory screenshots, traceroute evidence, RPKI status) and request they filter the bad announcement. Their response time varies from minutes (well-trained NOCs) to hours (less trained ones). (5) *Defensive announcement (15-90 minutes if needed)*: if step 3 and 4 are slow, announce more-specific prefixes from your own network. Longest-prefix-match wins in BGP forwarding; even a leak of a /16 will be bypassed by a correctly announced set of /24s. This is a blunt tool (it bloats the global routing table briefly) but it works fast. The full incident is typically resolved within 30 to 90 minutes if all parties are responsive; longer if a key actor is slow. Anya's job is to keep all five threads going in parallel, not wait for one to finish before starting the next. *AI-collaboration sub-question*: ask an LLM to write a runbook for this incident; watch for Lie #6 (suggesting a sequence with no parallelism and no jitter, treating each step as a strict prerequisite for the next; in practice the steps overlap heavily, and a serial runbook would extend incident time three to five times).


**Q2.** A small ISP has two transit providers (AS-A and AS-B) and one peering relationship with a content network (AS-C). How should the ISP's BGP policy be configured to manage costs and ensure routing reliability?


Hint
LOCAL_PREF for each kind of relationship; route filtering for what to announce where.


**Answer:** *LOCAL_PREF policy*: routes from peer AS-C get LOCAL_PREF 200 (highest); routes from transit AS-A and AS-B get LOCAL_PREF 100 (default). This ensures that for any destination reachable via AS-C (which is content the ISP's customers consume), traffic flows via AS-C without transit fees. For destinations only reachable via transit, AS-A and AS-B are equal-priority; BGP will pick based on AS_PATH length (shorter wins) and then on traditional tiebreakers, distributing transit cost roughly evenly between the two. *Egress route filters*: announce only the ISP's own prefixes (and its customers') to each transit provider and to AS-C. Never announce routes learned from AS-A to AS-B, AS-A to AS-C, or AS-C to either transit. The route filter on each BGP session enforces this with explicit prefix-lists. *Ingress route filters*: from AS-A and AS-B, accept everything (the full BGP table, since they are transit providers); from AS-C, accept only AS-C's own prefixes plus AS-C's customers (a prefix-list of AS-C-related routes). *RPKI*: enable RPKI validation on all eBGP sessions; drop invalid announcements; configure ROAs for the ISP's own prefixes. *Communities*: tag routes from each neighbor with a community indicating the relationship (one community for AS-A, another for AS-B, another for AS-C), to allow downstream policy. *Failover behavior*: if AS-C drops its session, traffic to AS-C's prefixes will fall back to whichever transit (AS-A or AS-B) has the better path. If both transits drop, the ISP is effectively offline. *Redundancy considerations*: the two transit relationships should ideally go to different physical locations (different POPs) to survive a fiber cut; if both are in the same building, a fire affects both. *AI-collaboration sub-question*: ask an LLM to write the BGP config; watch for Lie #4 (using outdated practices like rejecting all routes by default and then individually permitting; modern practice uses explicit allow/deny lists with default-permit for transit and default-deny for peers).


**Q3.** Cloudflare's anycast address `1.1.1.1` is announced from hundreds of POPs worldwide. Explain how BGP makes this work, and identify the failure modes specific to anycast.


Hint
Multiple ASes (or one AS at multiple locations) all originate the same prefix. What does BGP do?


**Answer:** *Mechanism*: Cloudflare (AS 13335) announces `1.1.1.0/24` from each of its POPs worldwide via BGP. From the perspective of any given router on the internet, multiple BGP paths exist for `1.1.1.0/24`, each ending in AS 13335 but coming via different intermediate ASes. BGP applies its decision process: LOCAL_PREF (irrelevant if all paths have default), AS_PATH length (the shorter, typically the better), other tiebreakers. The result: each ISP in the world picks one of the announcing POPs based on its own view of "nearest" (shortest AS_PATH from its own AS). This means clients are routed to whichever POP is closest by BGP metrics, which usually correlates with geographic and topological closeness. *Failure modes specific to anycast*: (1) *Mid-flow re-route during BGP convergence*: if a POP withdraws (because Cloudflare takes it offline, or it loses its BGP session, or its transit ISP fails), the global routing reconverges, and some clients that had been routed to that POP get routed to a different POP. If they had stateful TCP sessions in progress, those sessions fail because the new POP has no state. This is why anycast is best suited to stateless protocols (DNS, HTTP/3 with QUIC's connection migration) rather than long-lived TCP sessions. (2) *Routing asymmetry*: forward and reverse paths may use different POPs (the forward AS path's "nearest POP" is not necessarily the same as the reverse). For TCP this is usually fine; for stateful processing it can confuse application logic. (3) *Imbalanced load*: BGP does not balance traffic in proportion to POP capacity. If one POP serves a disproportionate share of the world, it can be overloaded. Cloudflare manages this via BGP traffic engineering, withdrawing announcements from overloaded POPs or boosting AS_PATH length on overloaded POPs. (4) *Difficulty of debugging*: when a client reports problems, identifying which POP served them requires examining server logs (the POP's identifier is in the response headers); standard tools like `traceroute` from the client's perspective do not tell you which POP, only the path to the anycast IP. *AI-collaboration sub-question*: ask an LLM to design anycast policy; watch for Lie #5 (assuming you can pin connection state to a specific POP via cookies; anycast routes at the IP layer below cookies, so the routing may shift independently of any application state).


**Q4.** An enterprise wants to begin enforcing RPKI on its eBGP sessions to its two transit providers. List the deployment steps and operational considerations.


Hint
You need an RPKI validator, you need ROAs for your own prefixes, you need to configure the router policy.


**Answer:** *Step 1*: Identify all prefixes the enterprise originates. Confirm IP ownership records at the relevant RIR. *Step 2*: Create ROAs for all owned prefixes. ROAs are created at the RIR portal (ARIN, RIPE, APNIC, etc.). Specify the origin AS and the max-length. Use the most permissive max-length the enterprise might need (typically `/24` for IPv4 and `/48` for IPv6); covering more-specific announcements is the easy mode. *Step 3*: Deploy an RPKI validator. Run a service like Cloudflare's OctoRPKI, RIPE's Routinator, or NLnet Labs' Krill alongside the router. The validator periodically fetches the global ROA database from the RIR repositories, validates the cryptographic signatures, and exposes the validation state via RTR (RPKI to Router) protocol. *Step 4*: Configure the router to consume RPKI data via RTR from the validator. Add a policy clause to the eBGP session: "for each announcement received, query the validator; if state is Invalid, reject; if state is Valid, accept; if state is NotFound, accept with normal policy." *Step 5*: Monitor: track the percentage of received routes that are Valid/Invalid/NotFound. Set up alerts for Invalid routes (someone may be hijacking the enterprise's prefixes; investigate). Set up alerts for sudden changes in Valid/Invalid ratio (could indicate a misconfiguration or a ROA failure). *Step 6*: Communicate: tell the enterprise's transit providers that you are now enforcing RPKI; ask them to do the same (most are already; this is good citizenship signaling). Add the enterprise to the MANRS participant list. *Operational considerations*: (a) Validator availability: if the validator is down, the router falls back to its last cached RPKI state; the cache eventually expires; without cache, the router cannot validate, and a policy choice must be made about whether to accept all routes (open) or drop everything (closed). Most operators choose "open" for availability. (b) ROA scope: be careful with max-length. A ROA for `/22` with max-length `/24` allows the origin AS to announce up to four `/24`s; but if the operator only intends to announce the `/22`, max-length should be `/22` to prevent a leak of more-specifics. (c) Coordination with transit providers: confirm the transit accepts the enterprise's announcements (your ROAs do not prevent transit from filtering you out; if your ROA changes and the transit's filter doesn't match, your prefixes can become unreachable). *AI-collaboration sub-question*: ask an LLM to write the RPKI rollout plan; watch for Lie #2 (no consideration of validator-failure modes: the LLM may suggest a strict policy without thinking through what happens when the validator goes offline, leading to potential whole-network outage on a maintenance event).


### Think Deeper


**Q1.** Reflect on the deep tradeoff between BGP's distributed-trust model and the alternative of a centralized authority. Argue (a) why BGP's current model is the result of necessary tradeoffs, (b) whether a more centralized alternative could ever replace it, (c) what kind of incident or political force might trigger such a replacement.


**Discussion:** (a) BGP's current distributed-trust model exists because the internet has no global central authority for inter-AS routing, and creating one would require all major stakeholders (national governments, hyperscalers, ISPs) to cede sovereignty to a single entity. None will. The current model takes the only practical position: each AS makes its own routing decisions, subject to its own commercial interests and a thin layer of shared infrastructure (RIRs, IRRs, RPKI). This is messy but workable. (b) A more centralized alternative could in theory replace it: imagine a globally-recognized authority (an ICANN-like body) that publishes a definitive routing graph and signs every BGP announcement. Routers would only forward based on signed announcements. This would eliminate hijacks and leaks. It would also create a single point of political and technical control over the global internet, which most stakeholders would resist. Smaller-scale centralized routing is feasible (a hyperscaler's internal backbone is effectively a centralized SDN; a Stub network with single transit is implicitly centralized). Globally, centralization is unlikely without a massive political shift. (c) Triggers for replacement: (i) a catastrophic incident, like a multi-day global routing outage costing trillions, might force a re-architecture; (ii) a coordinated state-sponsored attack against BGP that exceeds the industry's ability to contain via current mechanisms might trigger an emergency response; (iii) a fundamental change in the internet's structure, perhaps consolidating to a handful of mega-networks, might make a more centralized model viable. None of these is imminent. The incremental evolution (RPKI, ASPA, MANRS, route observatories, peering hygiene) is the path of least resistance and is likely to remain so. The deeper lesson: distributed-trust systems are resilient against catastrophic failure precisely because they have no single point of failure; the cost is operational complexity and gradual security improvement rather than top-down fixes.


**Q2.** Argue (a) why route leaks are so common in 2026 despite decades of awareness, (b) what specific operational disciplines would substantially reduce them, (c) whether full prevention is achievable.


**Discussion:** (a) Route leaks are common because the discipline of correct route filtering is operationally non-trivial. An AS with hundreds of BGP sessions must maintain accurate prefix lists for each one, updated as customers' prefix allocations change, as peering relationships evolve, as transit relationships are added or dropped. The work is routine but unforgiving: one misconfigured filter can leak thousands of prefixes. Many ASes use IRR (Internet Routing Registry) data to auto-build route filters, but IRR data is often stale or incomplete. Network engineers also make manual mistakes: pasting the wrong AS in a config, copying a working config to a new neighbor without adjusting the filters. (b) Disciplines that would reduce leaks: (i) MANRS adoption (Mutually Agreed Norms for Routing Security): the four basic security disciplines are coordination contact, anti-spoofing, filtering, and global validation. MANRS-compliant ASes have substantially lower leak rates. (ii) IRR hygiene: every AS should keep its IRR records current; route filters should be auto-built from IRR. (iii) RPKI for origin authentication: prevents hijacks; partially helps with leaks (when a leak presents a wrong origin); does not directly help with leaks-with-correct-origin. (iv) ASPA: directly addresses leak-with-correct-origin by validating that no AS appears in the path that shouldn't be there given declared provider relationships. (v) Continuous monitoring: per-prefix passive monitoring detects leaks in real time; alerts trigger immediate response. (c) Full prevention is not achievable with current architecture because BGP is fundamentally an open protocol where any AS can announce any path; the validation layer (RPKI, ASPA) is opt-in and incomplete. Achieving full prevention would require either (i) global mandatory enforcement of all validation layers by all major networks, which is a coordination problem unlikely to be solved without a major incident; or (ii) a fundamental redesign of the routing protocol to make leaks structurally impossible, which is a decade-scale research project. Realistic 2026 to 2030 trajectory: leaks will continue at significant rates but will be detected and resolved faster; impact per leak will shrink because of better filtering and faster detection.


**Q3.** Consider the future of inter-AS routing in a world where most "ASes" are owned by a handful of hyperscalers and dominant CDNs. Will BGP still look like the protocol of 2026 in 2040, or will it have changed substantially?


**Discussion:** Two trends are visible. First, consolidation: the top 10 hyperscalers and CDNs (AWS, Azure, GCP, Cloudflare, Akamai, Fastly, Facebook, Apple, Microsoft, Google) collectively now move a majority of internet traffic. The rest of the ~75,000 ASes share the long tail. As this consolidation continues, the routing-graph "core" becomes smaller and more concentrated. Second, the operational practices around BGP are professionalizing: RPKI adoption, MANRS, automated tooling, peering coordination via shared platforms. These trends suggest several possible 2040 futures: *Conservative*: BGP still runs; the protocol is largely unchanged; the addition is widespread ASPA, mandatory RPKI for major peering, and routine automation. The internet routing is more reliable but recognizably the same architecture. *Moderate*: BGP runs, but among hyperscalers there is a "fast lane" that uses signed announcements, mandatory ASPA, and a smaller "trust set" of well-known networks. Smaller ASes operate in a "slow lane" with less stringent validation. The internet effectively bifurcates. *Aggressive*: An incident causes a major redesign. The new protocol (BGP-NG or something) has built-in path validation, signed announcements, integrated traffic engineering, perhaps drawn from segment routing experience. The transition takes a decade. *Hyperscalers go off-protocol*: For their own internal traffic and inter-hyperscaler exchange, the hyperscalers build private direct interconnects that bypass BGP entirely. BGP runs for "the rest of the internet" while a quietly more important private routing system runs for the dominant traffic. The most likely outcome is the conservative one with some moderate elements: BGP plus stronger validation. The internet's commercial structure resists radical change, but the technical layers can evolve incrementally without breaking it. By 2040, BGP will look similar but be operated more rigorously, in a topology that is more centralized but still technically distributed.


## Chapter Summary


BGP is the load-bearing protocol of the inter-domain internet. Every packet that crosses an AS boundary was forwarded based on a BGP-installed route. The protocol's path-vector-with-policy design reflects the internet's commercial structure: each AS announces what it owns, learns paths from neighbors, and makes routing decisions based on its commercial relationships (transit, peering, customer).


Route leaks (correctly-originated routes propagated to the wrong neighbors) and route hijacks (incorrect origins claiming someone else's prefixes) are persistent operational risks. RPKI (Route Origin Authorization records) addresses origin authentication; the emerging ASPA standard addresses path validation. Together, they will substantially raise the security floor when widely deployed; in 2026 they are growing but incomplete.


The 2024 Orange Spain leak and the composite anycast-leak scenario in §7.4.2 are worked examples showing how operational discipline (route filters, RPKI enforcement, fast NOC response) determines incident duration. Anya Volkov's runbook (confirm, identify, engage, contain, communicate, in parallel) is the modern norm.


Communities, internal BGP, and route reflectors are the structural mechanics that let BGP scale within and across ASes. The intra-domain protocols (OSPF, IS-IS from Chapter 6) carry topology within an AS; iBGP carries external routes within an AS; eBGP exchanges routes between ASes.


The wire-level artifact (a BGP path with RPKI status) is the basic operational query for inter-domain routing. Every network engineer should be able to read one.


Chapter 8 closes Part III with NAT, firewalls, and the asymmetric internet. NAT is the deployment-side response to IPv4 exhaustion; firewalls express security policy at the data plane; both interact with BGP and with the protocols we will build on top in Part IV (transport).

© Socratopia — socratopia.app← PreviousIntra-domain Routing: OSPF and IS-IS at LiteracyNext →NAT, Firewalls, and the Asymmetric Internet•*Hold onto this contrast: OSPF cares about physics; BGP manages policy first and physics second. That mental jump is the steepest climb in the book — ready to make it together?

Download FreeSocratopia · No reading required · No language barrier