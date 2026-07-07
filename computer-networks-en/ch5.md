# Chapter 5: IPv4, IPv6, and the Address Story (2026 Reality)


In Chapter 3 we introduced MAC addresses for local frame delivery. In Chapter 4 we walked the modern Ethernet ladder. Now we climb one layer to the network layer, where addressing stops being local and becomes global. This is the IP layer, and it is where the internet's "internet-ness" first becomes visible: the property that a packet sent from one machine in Brooklyn can reach a specific machine in Seoul without either machine knowing how the route is laid out.


The chapter covers the two IP protocols that share the modern internet (IPv4 and IPv6), the 2026 dual-stack reality (India ~75% IPv6 leading the major economies, US ~50%, China still &#x3C;10% — surprising given the regulatory push there), the address-assignment mechanisms (DHCP, SLAAC), and the economic and operational realities (the IPv4 transfer market, CGNAT). We also meet our first protagonist, Jin Park, who works on the Korean fintech network where dual-stack pain is daily life.


By the end of the chapter you will be able to read an IPv4 header and an IPv6 header byte-by-byte; explain why CIDR notation exists; reason about subnet sizing; trace what happens when a phone's IP address changes during a session; and explain why 50 USD per IPv4 address is now a market price.


## 5.1 The Two Number Spaces


IP comes in two versions on the modern internet. They are not interoperable: an IPv4 packet cannot be delivered to an IPv6 address, nor vice versa, without a translation gateway in between.


*IPv4* uses 32-bit addresses. The address space is $2^{32} \approx 4.3$
*IPv6* uses 128-bit addresses. The address space is $2^{128} \approx 3.4 \times 10^{38}$
The transition from IPv4 to IPv6 began in earnest around 2008. As of mid-2026, global IPv6 adoption (the fraction of Google users reaching its services over IPv6, the most widely-cited proxy measurement) is around 45% with wide regional variation:


| Region | IPv6 adoption (2026, Google-stats proxy) |
|---|---|
| India | ~75% |
| Vietnam | ~60% |
| Saudi Arabia | ~55% |
| United States | ~50% |
| France | ~75% |
| Germany | ~70% |
| Japan | ~55% |
| Brazil | ~50% |
| Korea | ~30% |
| China | &#x3C;10% (operator-driven mobile-only deployments dominate; fixed-line IPv6 lags) |
| Africa (varies wildly by country) | 5-30% |


The adoption gradient correlates with two forces: how recently mobile data networks were built out, and operator-level policy. Countries that built 4G/5G mobile networks in the 2010s and later tended to deploy IPv6 from the start because IPv4 was already exhausted. China is a striking outlier: despite enormous push from regulators, end-user IPv6 reachability remains low because of widespread CGNAT and slow IPv6 enablement in fixed-line ISPs. These numbers shift several percentage points each year; treat them as a snapshot, not a constant. The current per-country dashboard lives at `https://www.google.com/intl/en/ipv6/statistics.html`.


The result is the *dual-stack reality*: most modern operating systems, networks, and applications support both IPv4 and IPv6 simultaneously. A typical 2026 smartphone running on a 5G network has both an IPv4 address (perhaps a CGNAT private address shared with thousands of other subscribers) and an IPv6 address (a globally routable one), and the application chooses which to use per-connection using a mechanism called *Happy Eyeballs* (RFC 8305).


### Definition: Dual Stack


A network configuration in which a host or network supports IPv4 and IPv6 simultaneously and independently. Each protocol has its own address, its own routing, and its own forwarding tables; the same host can have both. Modern operating systems prefer IPv6 when available and fall back to IPv4 otherwise.


In plain language, this means: your phone has two addresses for the same network interface. When you make a connection to a server, your phone looks up the server's name in DNS, gets back both an IPv4 address (`A` record) and an IPv6 address (`AAAA` record), and tries the IPv6 address first; if that fails or is slow, it falls back to IPv4. The mechanism is called Happy Eyeballs because the first version (RFC 6555) was about making the eyeballs (the user-facing client) happy by not waiting on a slow IPv6 fallback.


## 5.2 The IPv4 Header


The IPv4 packet header is 20 bytes (without options, which are rare in modern traffic). Its format:


```
0                   1                   2                   3
0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|Version|  IHL  |Type of Service|          Total Length         |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|         Identification        |Flags|      Fragment Offset    |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|  Time to Live |    Protocol   |         Header Checksum       |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                       Source Address                          |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Destination Address                        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Options                    |    Padding    |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```


Field by field:


- **Version (4 bits)**: always 4 for IPv4.
- **IHL (4 bits)**: Internet Header Length, in 32-bit words. Usually 5 (for 20 bytes) unless options are present.
- **Type of Service (8 bits)**: originally for routing priority, now repurposed as DSCP (Differentiated Services Code Point, 6 bits) plus ECN (Explicit Congestion Notification, 2 bits). DSCP gives the operator a way to mark traffic priority; ECN lets routers signal congestion without dropping packets, used by modern congestion-control algorithms.
- **Total Length (16 bits)**: total length of the packet (header + payload) in bytes. Maximum 65,535 but typically constrained to MTU.
- **Identification (16 bits)**: a per-packet ID used for fragmentation reassembly. Mostly historical; modern paths avoid fragmentation.
- **Flags (3 bits)**: includes the *Don't Fragment* (DF) bit, used in path-MTU discovery.
- **Fragment Offset (13 bits)**: for reassembling fragmented packets. Almost always zero on the modern internet.
- **Time to Live (8 bits)**: decremented by 1 at every router. When it reaches 0, the packet is dropped and an ICMP "Time Exceeded" message is sent back. Maximum 255 hops; typical values seen are 64 (Linux/Mac default) and 128 (Windows default).
- **Protocol (8 bits)**: identifies the next-layer protocol. 6 = TCP, 17 = UDP, 1 = ICMP, 41 = IPv6 (when tunneled in v4), 47 = GRE, 50 = ESP (IPsec), 132 = SCTP.
- **Header Checksum (16 bits)**: checksum of the IP header only (not the payload). Recomputed by every router because the TTL changes. The payload's correctness is the job of upper-layer checksums.
- **Source Address (32 bits)**: where the packet says it came from.
- **Destination Address (32 bits)**: where the packet is going.


### 5.2.1 IPv4 Address Format and CIDR


An IPv4 address is written as four decimal numbers separated by dots: `192.168.1.42`. Each number is one byte (0 to 255). The dotted-decimal notation is purely human-friendly; the wire format is just four bytes.


Originally, IPv4 addresses were divided into classes (A, B, C, D, E) based on the first few bits. Class A was a /8 (16 million addresses), Class B was /16, Class C was /24. This rigid scheme wasted addresses (a company with 1,000 employees got a /16 with 64K addresses) and ran out of /16 allocations by the early 1990s.


The fix was *Classless Inter-Domain Routing* (CIDR, pronounced "cider"), introduced in 1993. CIDR specifies a network as `prefix/length`, where the length tells you how many bits of the prefix identify the network. So `192.168.1.0/24` means the first 24 bits are the network prefix, and the remaining 8 bits identify hosts within that network (256 addresses, 254 usable). `10.0.0.0/8` means the first 8 bits are the network prefix (16 million addresses).


CIDR enables aggregation: a router that handles many small networks can announce one summary route covering all of them, reducing routing table size. This was essential to the internet's continued growth in the 1990s and remains essential today.


### 5.2.2 The Private Address Ranges and NAT


Three IPv4 address ranges are reserved for private use, meaning they are not routable on the public internet:


- `10.0.0.0/8` (10.0.0.0 to 10.255.255.255)
- `172.16.0.0/12` (172.16.0.0 to 172.31.255.255)
- `192.168.0.0/16` (192.168.0.0 to 192.168.255.255)


Your home network almost certainly uses one of these. Your office network probably does too. Many corporate networks layer multiple private spaces.


Because private addresses cannot route on the public internet, hosts using them cannot directly communicate with public services. The fix is *Network Address Translation* (NAT, covered in detail in Chapter 8): a NAT gateway translates the private source address of outgoing packets to its own public address, remembers the mapping, and reverses the translation on return packets. This is how home networks share a single public IP among many private devices.


### 5.2.3 The IPv4 Transfer Market


When IANA's central pool of IPv4 ran dry in 2011, the regional registries followed suit. ARIN (North America) ran out in 2015. The result: any organization that needs new IPv4 addresses must buy them from someone else who has unused ones.


This created the *IPv4 transfer market*. Brokers like IPv4.Global, Hilco Streambank, and others connect buyers and sellers. Prices have climbed steadily: from roughly 5 USD per address in 2014 to roughly 40 USD per address in 2022 to roughly 50 USD per address in 2025. A `/24` block (256 addresses) sells for roughly 12,500 USD. A `/16` (65,536 addresses) sells for around 3 million USD.


This is a market that did not exist 15 years ago and that economists treat as a fascinating example of a manufactured scarcity. The supply is fixed (no more IPv4 will ever be created); the demand grows with internet expansion; the price has nowhere to go but up. The 2026 forecast is roughly 60 to 80 USD per address by 2030.


The mere existence of this market is what makes IPv6 economically rational. The cost of acquiring IPv4 addresses for a new service is now substantial. The cost of using IPv6 is operational complexity. Past some threshold, IPv6 is cheaper than IPv4. We crossed that threshold in many regions, which is why adoption is climbing.


## 5.3 The IPv6 Header


The IPv6 packet header is exactly 40 bytes, twice the size of the basic IPv4 header but actually simpler in fields and processing.


```
0                   1                   2                   3
0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|Version| Traffic Class |               Flow Label              |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|         Payload Length        |  Next Header  |   Hop Limit   |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                                                               |
+                                                               +
|                                                               |
+                         Source Address                        +
|                          (128 bits)                           |
+                                                               +
|                                                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                                                               |
+                                                               +
|                                                               |
+                      Destination Address                      +
|                          (128 bits)                           |
+                                                               +
|                                                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```


Field by field:


- **Version (4 bits)**: always 6.
- **Traffic Class (8 bits)**: same role as IPv4 ToS, used for DSCP and ECN.
- **Flow Label (20 bits)**: identifies packets belonging to the same flow, hint for routers to keep them on the same path. Often unused; some load balancers use it.
- **Payload Length (16 bits)**: length of payload only (not including the 40-byte header). Maximum 65,535 bytes; jumbograms with extension headers can go larger.
- **Next Header (8 bits)**: the type of the next header. Same values as IPv4 Protocol field (6 for TCP, 17 for UDP, etc.), or an extension header type.
- **Hop Limit (8 bits)**: same role as IPv4 TTL, decremented at every router.
- **Source Address (128 bits)**.
- **Destination Address (128 bits)**.


What is different from IPv4:


- No fragmentation fields (fragmentation is end-to-end in IPv6, via extension headers; routers do not fragment).
- No header checksum (the upper layer checksum catches errors; this saves work at every router hop).
- Fixed 40-byte header length (no IHL field).
- Extension headers (for fragmentation, IPsec, routing options) are chained after the main header rather than crammed into the main header.


The simplifications matter because they make IPv6 packet forwarding cheaper per hop. Routers do not need to recompute checksums or reassemble fragments; they only look at the destination, decrement hop limit, and forward.


### 5.3.1 IPv6 Address Format


IPv6 addresses are 128 bits, written as eight groups of four hex digits separated by colons:


```
2001:0db8:0000:0000:0000:ff00:0042:8329
```


Two abbreviations are allowed:


- Leading zeros within each group can be omitted: `2001:db8:0:0:0:ff00:42:8329`.
- One run of consecutive zero groups can be replaced by `::`: `2001:db8::ff00:42:8329`.


So `2001:db8::1` is shorthand for `2001:0db8:0000:0000:0000:0000:0000:0001`.


CIDR notation works the same as IPv4: `2001:db8::/32` is the prefix `2001:0db8`. Common prefix lengths:


- `/32`: the size of a typical RIR-to-ISP allocation (a Tier 1 ISP might be allocated a /20 or /16 by its RIR — IANA delegates `/12` blocks to RIRs, RIRs delegate to LIRs/ISPs).
- `/48`: typical allocation to a corporate or large customer.
- `/56`: typical allocation to a residential customer from an ISP.
- `/64`: standard subnet size for end-user LANs. The lower 64 bits identify the interface; the upper 64 identify the network. The 64-bit split is enshrined in the spec because SLAAC (covered below) builds interface IDs to fill exactly that field; historically those IDs were derived from the MAC address (EUI-64), but modern OSes default to RFC 7217 stable-opaque IIDs plus RFC 8981 privacy extensions — see §5.4.2.


### 5.3.2 IPv6 Address Types


IPv6 has several address scopes:


- **Global unicast** (typically `2000::/3`): routable on the public internet.
- **Link-local** (`fe80::/10`): unique only within a single network segment; used for things like neighbor discovery. Every IPv6-capable interface has a link-local address automatically.
- **Unique Local Addresses (ULA)** (`fc00::/7`): the IPv6 equivalent of IPv4 private addresses, for internal use without routing on the public internet.
- **Multicast** (`ff00::/8`): for multicast groups.
- **Anycast**: an address shared by multiple hosts; routing picks the nearest. Looks like a unicast address from a structural standpoint.


There is no IPv6 broadcast. Functions that would have been broadcast in IPv4 (ARP, network discovery) use multicast in IPv6.


### 5.3.3 The Privacy Story: From EUI-64 to Stable-Opaque + Rotating


IPv6's original address autoconfiguration scheme (SLAAC) derived the lower 64 bits of an address from the MAC address (the EUI-64 method). This worked but had a privacy problem: your IPv6 address followed you wherever you went, because your MAC stayed the same. Servers could track you across networks because your interface ID never changed.


Two responses, both deployed by default on modern operating systems:


1. **Stable-but-opaque IIDs** (RFC 7217, 2014): the *persistent* address that listeners bind to is generated by hashing the network prefix, interface index, a per-host secret key, and other inputs. It is stable *for a given network* but does not leak the MAC and changes when the host moves to a different network. This has replaced EUI-64 as the default persistent address on Linux, Windows, macOS, iOS, Android.
2. **Privacy extensions / temporary addresses** (RFC 4941, now 8981): the OS additionally generates a *separate*, frequently-rotated random IID for outgoing connections, rotating it on the order of a day. Inbound listeners use the stable address; outbound clients use the rotating one.


When you ssh from an IPv6 client today, your client uses a rotating temporary address as the source; the server cannot easily fingerprint you across sessions. When you run a server, it binds to the RFC 7217 stable address. The original EUI-64 form is effectively deprecated for end-user devices in 2026 — you may still see it on legacy embedded gear.


## 5.4 Address Assignment: DHCP and SLAAC


A host needs an IP address to participate on a network. How does it get one?


### 5.4.1 DHCP (Dynamic Host Configuration Protocol) for IPv4


When you connect to a Wi-Fi network at a coffee shop, your laptop almost certainly uses DHCP to get an IPv4 address. The four-step exchange:


1. **DHCP Discover**: your laptop broadcasts (because it has no IP yet) a message saying "I need configuration." The destination IP is `255.255.255.255`, the broadcast.
2. **DHCP Offer**: the DHCP server (typically the home router or a corporate DHCP server) responds with an offered IP, subnet mask, default gateway, DNS server, and a lease time.
3. **DHCP Request**: your laptop replies, formally requesting the offered IP. (This is technically necessary because more than one DHCP server may offer; you pick one.)
4. **DHCP Acknowledge**: the server confirms the assignment.


The lease time is typically 1 hour to 24 hours. Halfway through the lease, the client tries to renew. If renewal fails (the server is offline, you have moved networks), the lease expires and the client must get a new address.


The whole exchange is on UDP ports 67 (server) and 68 (client). It happens before any real application traffic; you cannot use the internet until DHCP completes.


### 5.4.2 SLAAC (Stateless Address Autoconfiguration) for IPv6


IPv6 has DHCP too (called DHCPv6), but the default mechanism for getting an address is SLAAC, which is *stateless*: the network does not maintain a record of which addresses are in use. The exchange:


1. The host joins the link-local multicast group and sends a **Router Solicitation** (RS) to ask "are there any routers here?"
2. The router responds with a **Router Advertisement** (RA), which includes the network prefix (the upper 64 bits of the address) and various flags about how to configure.
3. The host generates its own interface ID and combines it with the announced prefix to form its full address. Historically the interface ID was derived from the MAC address (EUI-64), but modern operating systems default to **RFC 7217 stable-but-opaque IIDs** for the persistent address (a hash of the prefix, interface index, secret key, and other inputs) and add **RFC 8981 privacy extensions** (a separate, frequently-rotated address) for outgoing connections. The MAC-derived EUI-64 form is effectively deprecated for end-user devices in 2026.
4. The host performs **Duplicate Address Detection** (DAD): sends a Neighbor Solicitation for the address it just generated. If no one responds, the address is unused; the host claims it.


The whole exchange is built on ICMPv6, not on a separate protocol. There is no central server tracking addresses; each host picks its own.


DHCPv6 is also widely deployed and used for additional information (DNS server, NTP server) that SLAAC does not directly provide. Modern networks often use SLAAC for address assignment and DHCPv6 for the rest, or DHCPv6 for everything.


### 5.4.3 Why Mobile Networks Almost Always Use IPv6


Mobile carriers, especially in Asia, deploy IPv6 by default for several reasons. (1) They had no choice: by the time 4G LTE was rolling out widely (mid-2010s), IPv4 was exhausted, so giving every subscriber an IPv4 address was impossible. (2) The 3GPP standards for LTE and 5G specify IPv6 as a first-class protocol; an IPv4-only mobile network would be working against the standards. (3) Per-subscriber address management is easier with IPv6 because SLAAC scales without server-side state.


A typical 2026 LTE or 5G subscriber session: the device requests an IPv6 prefix delegation (a `/64` or `/56` block) and an IPv4-via-NAT64 entry. The device gets one IPv6 prefix to use natively, and an IPv4 lifeline that works through a NAT64 gateway translating to IPv6 inside the carrier's core. Pure-IPv4 destinations on the public internet are reachable via DNS64 + NAT64 translation. To the user, it just works; to the carrier, the v4 burden is contained to a few NAT64 gateways rather than distributed across every subscriber session.


## 5.4.4 The Wire-Level Artifact: DHCPv4 Exchange and SLAAC Sequence


These two captures are easy to reproduce and surprisingly instructive. They show the moment when a device joins a network and receives its identity.


### DHCPv4 on the Wire


Connect a Linux or macOS host to a Wi-Fi network and capture DHCP traffic:


```
# On Linux
sudo tcpdump -i eth0 -n 'port 67 or port 68'
# On macOS
sudo tcpdump -i en0 -n 'port 67 or port 68'
```


A typical DHCPv4 exchange (four packets):


```
08:00:01.234567 IP 0.0.0.0.68 > 255.255.255.255.67: BOOTP/DHCP, Request from aa:bb:cc:dd:ee:42, length 300
  DHCP Discover: xid 0x12345678, Hostname "laptop", Params 1,3,6,15

08:00:01.260123 IP 192.168.1.1.67 > 255.255.255.255.68: BOOTP/DHCP, Reply from aa:bb:cc:00:01:ff, length 548
  DHCP Offer: offered 192.168.1.42, lease 86400, server 192.168.1.1
  gateway 192.168.1.1, DNS 8.8.8.8 8.8.4.4

08:00:01.261456 IP 0.0.0.0.68 > 255.255.255.255.67: BOOTP/DHCP, Request from aa:bb:cc:dd:ee:42, length 300
  DHCP Request: xid 0x12345678, request 192.168.1.42, server 192.168.1.1

08:00:01.262789 IP 192.168.1.1.67 > 255.255.255.255.68: BOOTP/DHCP, Reply from aa:bb:cc:00:01:ff, length 548
  DHCP ACK: 192.168.1.42 to aa:bb:cc:dd:ee:42, lease 86400
```


Reading this trace: the client uses `0.0.0.0` as source and `255.255.255.255` as destination throughout because it has no IP address yet. The xid (transaction ID) links the request to the offer; the client formally selects the offered address in the DHCP Request step (necessary because multiple DHCP servers might have offered). The ACK commits the lease. After the ACK, the host has its address, gateway, and DNS.


### SLAAC on the Wire


On an IPv6-capable interface, capture ICMPv6 traffic:


```
sudo tcpdump -i eth0 -n icmp6
```


A typical SLAAC sequence (four packets):


```
08:00:02.001234 IP6 fe80::aabb:ccff:fedd:ee42 > ff02::2: ICMP6, router solicitation, length 16
  source link-layer address: aa:bb:cc:dd:ee:42

08:00:02.005678 IP6 fe80::1 > ff02::1: ICMP6, router advertisement, length 88
  flags: M=0, O=0, prefix 2001:db8:cafe:1::/64, preferred 86400, valid 604800
  source link-layer address: aa:bb:cc:00:01:ff

08:00:02.006789 IP6 :: > ff02::1:ffdd:ee42: ICMP6, neighbor solicitation
  for 2001:db8:cafe:1::aabb:ccff:fedd:ee42 (DAD — am I alone?)

08:00:02.750000 (silence — no response within ~1s means the address is unique)
```


Reading this trace: the host generates a link-local address (`fe80::aabb:ccff:fedd:ee42`) immediately from its MAC, then solicits a router. The router advertises its prefix (`2001:db8:cafe:1::/64`); the host appends a 64-bit interface ID (from its MAC or random) to form its global address. Duplicate Address Detection (DAD) asks "is anyone using this address?" via a Neighbor Solicitation to the solicited-node multicast for that address. Silence for ~1 second means the address is unique; the host claims it.


The contrast with DHCPv4 is instructive: SLAAC requires no central server and produces no lease record. The router does not track which clients have which addresses. Scale is free.


## 5.5 Jin Park's CGNAT Pain (Thread A)


We meet our first protagonist now. **Jin Park** is a mobile backend engineer at a Korean fintech we will call "Kakao Pay-Adjacent." Jin's company processes payments and issues virtual cards. Their stack is heavily mobile-first: gRPC over HTTP/3 between the app and the backend, custom retry logic, Korean PKI (NPKI) for regulatory reasons.


One Friday afternoon, Jin's pager goes off. Users on a specific carrier are reporting that their app sessions "drop randomly" every few minutes. They have to re-authenticate; sometimes they get logged out mid-payment.


Jin investigates. The pattern is: a session works for a few minutes, then suddenly the next gRPC call returns "connection reset" without any client- or server-side indication of why. The user retries; sometimes the retry succeeds, sometimes not. The error is intermittent and affects roughly 8% of the carrier's subscribers, but not the other 92%.


Jin traces what he can on the server side: the server sees a TCP connection from a public IP, valid traffic, then silence; eventually the server's own keep-alive probe (sent after `tcp_keepalive_time` minutes of idle) goes out, no response comes back, and the server gives up and clears the socket. From the server's perspective, the client just stopped responding. (Some CGNAT implementations do send a TCP RST to one or both sides when they evict the state; many do not, and the server simply sees the connection go dead. There is no FIN — a FIN is a deliberate close, which is exactly what a NAT timeout is not.)


Jin asks a friend at the carrier to investigate. The friend confirms: this carrier uses CGNAT (Carrier-Grade NAT) on its IPv4 lifeline. The pool of public IPv4 addresses is shared among tens of thousands of subscribers, with port-based session tracking. Each subscriber gets a small range of source ports on a shared public IP.


What is happening: the carrier's CGNAT box has a finite session-table size and a session timeout. When a subscriber's idle session exceeds the timeout (typically 30 to 120 seconds for TCP, much shorter for UDP), the CGNAT removes the entry. When the next packet from the subscriber arrives, the CGNAT has no record of the session and either drops it or assigns a fresh port mapping that the server does not recognize.


The 8% affected: those subscribers' sessions happen to be sitting in the long-tail timeout zone where the CGNAT removes them before the app's keep-alive can refresh them. The 92% unaffected: they have either active enough traffic to keep their session live, or they sit on the carrier's IPv6 stack where CGNAT is not a factor.


The fix: Jin's app needs to send TCP keep-alives more aggressively (every 15 seconds, well under the typical CGNAT timeout), or switch to QUIC (where connection ID-based migration handles the case where the NAT mapping changes). Jin chooses QUIC for the new release, but in the meantime ships a hotfix that reduces TCP keep-alive interval. The incident is closed within a day.


This is what CGNAT pain looks like in real life. It is not the only cost of IPv4 exhaustion, but it is the most concrete one for app developers. Carriers ran out of IPv4, deployed CGNAT, and now any app whose state lives in a TCP connection has to think about NAT timeouts.


We will return to Jin in Chapter 10 (when he migrates to QUIC), Chapter 15 (when QUIC's connection migration saves him during an LTE-to-Wi-Fi handoff), and Chapter 17 (when he deals with TLS 1.3 plus Korea's NPKI legacy).


## 5.6 NAT64, DNS64, and the v4/v6 Transition


When a v6-only host (let us say Jin's phone on a pure-v6 mobile network) needs to reach a v4-only server, two cooperating mechanisms do the work: DNS64 and NAT64.


**DNS64**: a special DNS resolver that, when asked for a hostname that has no AAAA record but does have an A record, synthesizes a synthetic AAAA record by embedding the IPv4 address inside a special IPv6 prefix (typically `64:ff9b::/96`, defined in RFC 6052). So the resolver returns "the AAAA for example.com is `64:ff9b::203.0.113.50`," where the last 32 bits of the synthetic v6 address encode the v4 address `203.0.113.50`.


**NAT64**: a gateway that watches for packets destined to the synthetic prefix, extracts the embedded v4 address, and translates the packet into v4 with itself as the source. The return path is reverse-translated. The v6-only host never knows v4 is involved; the v4 server never knows v6 is involved; the NAT64 gateway does the translation.


This is how Jin's phone, on the v6-only data network, can reach an old v4-only legacy server on the open internet. The DNS64/NAT64 combination is invisible to both endpoints.


### Common Misconception: NAT64 Solves All v4/v6 Interop


NAT64 works well for client-initiated TCP and UDP connections to v4 servers. It does not handle:


- Connections initiated *from* the v4 internet to a v6-only client (because the gateway has no return mapping; it could be fixed with port-mapping protocols but is rarely deployed).
- Applications that pass IPv4 addresses in their payloads (some old FTP and SIP applications). The gateway would need application-layer rewriting; this is called *NAT64 ALG* (Application-Layer Gateway) and is brittle.
- Protocols that don't use TCP or UDP (such as ICMP echo for `ping`). NAT64 handles ICMP echo as a special case, but more exotic protocols may not work.


The pragmatic conclusion: NAT64 covers ~99% of typical traffic. The remaining ~1% requires dual-stack or workarounds. This is why even networks that emphasize IPv6 (mobile carriers, modern cloud regions) often maintain v4 dual-stack on customer-facing infrastructure for a long tail of compatibility.


## 5.X Exercises


### Concept Check


**Q1.** State the size of the IPv4 address space and the IPv6 address space. Then state the size of a standard IPv6 end-user subnet allocation (`/64`). Compare the latter to the entire IPv4 space.


Hint
The numbers are in the headers above. Convert to a meaningful ratio.


**Answer:** IPv4 space: $2^{32} \approx 4.3 \times 10^9$
**Q2.** Walk the IPv4 header field by field, and identify three fields that change at every router hop. Explain why.


Hint
Look for the TTL and anything that depends on it.


**Answer:** The fields that change at every hop are: (1) *TTL (Time to Live)*: decremented by 1 at every router. The mechanism prevents packets from looping forever if routing is misconfigured; once TTL reaches 0, the packet is dropped and an ICMP Time Exceeded message is sent back. (2) *Header Checksum*: must be recomputed at every hop because the TTL changed (and the checksum covers the TTL field). This is a significant cost on high-throughput routers and is one of the reasons IPv6 eliminated the header checksum. (3) *Source/Destination MAC (in the Ethernet wrapping, not the IP header itself)*: the IP source and destination addresses do not change at routers (no NAT), but the MAC addresses around the IP packet are rewritten at every hop because they are local to each segment. So at each router boundary, the L2 frame is destroyed and a new one is built; the L3 IP packet inside survives unchanged (except for TTL/checksum). Routers also strip and rebuild the Ethernet preamble and FCS, but those are L2 wrappers around the IP packet.


**Q3.** Why does IPv6 not have a header checksum, when IPv4 does?


Hint
What protections does the lower layer offer, and what protections does the upper layer offer?


**Answer:** IPv4's header checksum exists because the upper-layer (TCP, UDP) checksums in the 1980s did not cover all the fields they needed to, and the network layer needed its own integrity check. IPv6 eliminates the header checksum because: (1) the link layer (Ethernet) has a strong 32-bit CRC that catches almost all corruption; (2) the upper-layer checksums (TCP, UDP) cover a pseudo-header that includes the IPv6 source and destination addresses, so any corruption of those addresses is detected end-to-end; (3) the cost of computing the checksum at every router hop was a significant burden at IPv4-era router speeds, and removing it makes IPv6 forwarding cheaper. The combination of strong L2 CRC plus end-to-end L4 checksum is judged sufficient. In practice, dropped or corrupted packets are caught either at the receiving NIC (CRC failure) or at the receiving host's TCP/UDP layer (checksum failure); the IPv4-era network-layer checksum was redundant.


**Q4.** Distinguish DHCP (used in IPv4) from SLAAC (used in IPv6). Why does IPv6 default to a stateless mechanism while IPv4 uses a stateful one?


Hint
Think about who keeps track of which addresses are in use.


**Answer:** DHCP is stateful: a DHCP server maintains a database of leases, mapping each MAC address to an assigned IP address, with a lease expiration time. When a client requests an address, the server consults its database, picks an unused address, and records the lease. The server's memory and persistence is required. SLAAC is stateless: the network advertises its prefix; each host independently generates its interface ID, claims the resulting full address (after Duplicate Address Detection to ensure no collision), and uses it. No server tracks the assignment; the host owns the address autonomously. IPv6 defaults to SLAAC because: (1) the address space is so vast that the chance of collision is negligible; (2) SLAAC scales to enormous numbers of hosts without server load; (3) hosts can use multiple addresses (privacy extensions cycle them) without coordinating with a central server. IPv4 needs stateful DHCP because: (1) the address space within a subnet is tiny (a /24 has 254 usable addresses); (2) collision-free assignment requires coordination; (3) the historical model assumed a central admin role. IPv6 deployments often combine SLAAC (for address assignment) with DHCPv6 (for additional information like DNS and NTP servers), getting the best of both: stateless scalability with stateful configuration distribution.


### Application Problems


**Q1.** Jin Park's CGNAT problem from §5.5: explain why TCP keep-alives every 15 seconds fix the issue, while application-level keep-alives every 60 seconds do not. What is the critical timing constraint?


Hint
The CGNAT session table has a timeout. Keep-alives must arrive more often than this timeout.


**Answer:** The CGNAT session-table timeout for TCP is typically 30 to 120 seconds; some aggressive deployments use as low as 30 seconds. If the CGNAT does not see any traffic on a flow for that interval, it removes the session entry. The next packet from the same client-server pair arrives at the CGNAT without a matching entry, and either the gateway drops it, or it allocates a new mapping with a different source port that the server does not recognize as part of the existing TCP session, and the server's response (with the wrong destination port) is dropped or generates a TCP reset. To prevent this, keep-alives must arrive more often than the CGNAT timeout. TCP keep-alives every 15 seconds comfortably fall under any reasonable CGNAT timeout. Application-level keep-alives every 60 seconds will likely keep the session alive on CGNAT boxes with 120-second timeouts but fail on CGNAT boxes with 30 or 60-second timeouts. The TCP-level keep-alive is set as a socket option (`TCP_KEEPIDLE`, `TCP_KEEPINTVL` on Linux) and the kernel sends a probe packet at the interval; the application does not need to be aware. The application-level keep-alive sends an application message at the interval, which also keeps the CGNAT entry alive but only at the application's heartbeat rate. The deeper lesson: when the network's middle has finite state, the endpoints must refresh that state frequently, and the frequency is governed by the middlebox's most aggressive timeout. *AI-collaboration sub-question*: ask an LLM to write the keep-alive logic; watch for Lie #2 (missing timeout/retry: setting TCP keep-alive at a default of 2 hours, which is wildly too long for CGNAT scenarios) and Lie #5 (no connection pooling: relying on fresh connections rather than maintaining a kept-alive pool, which sidesteps the issue but at significant handshake cost).


**Q2.** A company is migrating from an IPv4-only network with a `/16` allocation to an IPv6-first network. They will get a `/48` from their ISP. (a) How many usable end-user subnets can they create from the `/48` if they use `/64` per subnet? (b) Compare to their old IPv4 capacity.


Hint
Count the bits between /48 and /64.


**Answer:** (a) A `/48` allocation is 48 bits of fixed prefix. To create `/64` subnets, the remaining bits are $64 - 48 = 16$
**Q3.** A modern data center has hundreds of services, each addressable by IPv6 anycast. Explain how anycast works at the IP level and why it provides better failover than DNS round-robin.


Hint
Anycast is about routing announcing the same address from multiple places.


**Answer:** *Anycast* is a routing pattern where multiple physically distinct hosts (or service instances) all announce the same IP address into the routing protocol. When a packet is sent to that address, the network's routing protocols deliver it to whichever announcement is "closest" by the routing metric (typically lowest BGP AS-path-length, or lowest IGP cost, or some combination). Different sources may reach different instances; the same source may switch between instances over time as routing changes. The mechanism is purely at the IP layer: the announcements are made via BGP (across ASes) or IGP (within an AS); the routers along the path know nothing special about anycast; they just forward to "the destination as I have learned it." Anycast provides better failover than DNS round-robin for several reasons: (1) DNS responses are cached client-side for the TTL of the record, so a failed instance keeps receiving traffic until caches expire (typically tens of seconds to minutes), while anycast failover happens at routing convergence speeds (typically a few seconds for BGP, faster for IGP). (2) DNS round-robin is per-client: each client picks one address from a list, and that client stays on that address until DNS is queried again; anycast is per-packet: every packet is routed independently to the nearest instance. (3) Anycast is transparent to the client; round-robin requires client cooperation in retrying alternate addresses if the first fails. The classic anycast use case is DNS root servers (every recursive resolver queries `2001:503:ba3e::2:30` which is announced from hundreds of physical locations); the modern use case is CDN edge IPs (Cloudflare's `1.1.1.1`, `162.159.x.x` series, Google's `8.8.8.8`); and the production-typical use case is internal service discovery in modern data centers. *AI-collaboration sub-question*: ask an LLM to suggest a load-balancing design; watch for Lie #5 (no understanding of connection state: anycast within a TCP session can be problematic if routes change and the same packets start arriving at a different instance with no state; the application must be designed to tolerate this or pin sessions via consistent hashing).


**Q4.** A startup is planning a global service. They will have origin servers in three AWS regions and CDN edges in 50 cities. Design the addressing strategy, considering: anycast for the CDN edges, regional addresses for the origins, IPv6 first with IPv4 fallback.


Hint
Think about what should be anycast and what should be unique per-origin.


**Answer:** *CDN edges*: use a single anycast IP per service (one IPv6 anycast address and one IPv4 anycast address for legacy). All 50 cities announce this same address into the network via BGP from their ISP relationships. Clients receive a single AAAA record (and a single A record) from DNS; the routing fabric delivers them to the nearest edge. *Origin servers*: use unique regional addresses for each AWS region (one per origin), because origins handle stateful work that should not move under routing churn. The CDN edges connect to origins via stable regional addresses; clients never see origin addresses. *DNS*: publish AAAA and A records for the public-facing service name, pointing at the anycast addresses. Use a TTL of 60 to 300 seconds; even though anycast handles routing-level failover quickly, DNS-level changes (decommissioning a city or moving anycast) should propagate within minutes. *Happy Eyeballs* on the client: most modern OSes will try IPv6 first and fall back to IPv4 if v6 is not reachable, automatically. *Operational considerations*: monitor per-city traffic (anycast hides which edge handled which request unless logs are aggregated); test that route withdrawal from a single city correctly drains traffic to remaining cities; ensure the IPv4 anycast pool is sufficient to handle peak traffic in case IPv6 reachability degrades for some clients. *AI-collaboration sub-question*: ask an LLM to design the DNS and IP plan; watch for Lie #4 (suggesting IPv4 anycast and TCP without considering that v4 anycast can interact badly with TCP if intermediate routes flap mid-connection: anycast is fundamentally per-packet, and stateful protocols need either consistent routing or session pinning).


### Think Deeper


**Q1.** Argue (a) why IPv6 took 25 years to reach 45% adoption when IPv4 was clearly exhausted by 2011, (b) what the remaining barriers are, (c) when global adoption will pass 80%.


**Discussion:** (a) The slow adoption is a classic case of network effects creating inertia. IPv6 only becomes valuable when both endpoints support it; deploying IPv6 to your own network does nothing if your traffic still has to traverse IPv4 to reach v4-only servers. Early IPv6 deployers got no benefit and incurred operational cost. NAT44 (with private addresses and home-router NAT) provided a "good enough" patch for the IPv4 exhaustion: home users got connectivity even with one shared public IP per network. CGNAT extended this patch to mobile networks. As long as the patch worked, the economic motivation to migrate was weak. Carriers and content providers each waited for the other to move first. (b) Remaining barriers: (i) Long tail of legacy v4-only servers, especially in enterprise and government networks; these systems often run on hardware that is past end-of-life and migrating them risks breaking critical workflows; (ii) the operational cost of maintaining a parallel v6 stack alongside v4 is real, and many organizations have not budgeted for it; (iii) some application code still hard-codes v4 assumptions (parsing IP strings as "x.x.x.x" form, storing IPs in 32-bit integer fields, etc.); (iv) v6 introduces new operational concerns (privacy extensions, link-local addresses, the larger header size). (c) The trajectory points to 80% adoption around 2030 to 2032 globally, with significant regional variation. Asia and parts of Europe will exceed 80% earlier; the United States may be the late laggard at around 70% by 2032 because of the long legacy of v4-deep enterprise networks. IPv4 will persist as a long tail for decades; it will probably never disappear entirely. The IPv4 transfer market will remain economically active well into the 2030s, with prices climbing as supply remains fixed and demand grows.


**Q2.** Make an argument for whether the dual-stack model is sustainable indefinitely or whether eventually one of the two protocols (v4 or v6) will be retired. If the latter, which one and on what timeline?


**Discussion:** The dual-stack model is sustainable for a long time but not forever, and the eventual retirement is almost certainly IPv4. Reasons: (1) The cost of running parallel stacks compounds: every router maintains both routing tables; every host configures both; every developer's mental model carries both; debugging requires considering both. As the IPv6 stack matures, the IPv4 stack will increasingly be the legacy concern, costing operations time and budget. (2) The economic asymmetry is one-way: IPv6 addresses are essentially free; IPv4 addresses cost 50 USD+ each and rising. As prices climb, the per-organization cost of maintaining IPv4 reachability for legacy purposes will eventually exceed the cost of migration. (3) Standards bodies have stopped advancing IPv4: IETF's recent transport innovations (QUIC, HTTP/3) assume IPv6 is first-class; new features may be implemented v6-only by some vendors. The timeline: IPv4 will likely persist as a "courtesy" protocol with reduced support through the 2030s, becoming increasingly burdensome through the 2040s, and eventually retired from most networks by 2050. This is similar to the trajectory of analog TV broadcasts: they coexisted with digital for decades, then were retired country by country. The retirement of IPv4 will be country-by-country and ISP-by-ISP, not global flag-day. Some carriers in IPv6-leading countries (Japan, Korea, China) may stop offering IPv4 to new customers in the early 2030s. The very last IPv4 packets in major networks will likely fly sometime in the 2050s, when the cost-benefit of maintaining the stack collapses entirely. A bonus prediction: the IPv4 address transfer market will peak somewhere around 2035 to 2040 and then begin to collapse as demand fades, mirroring the trajectory of other manufactured-scarce assets that fall out of use.


**Q3.** Consider the future of the address layer if global IoT scales to a trillion devices by 2035 (a common projection). Can IPv6 actually support this scale? Are there subtle issues we have not addressed?


**Discussion:** Address-space-wise, a trillion devices is utterly trivial for IPv6: $10^{12}$
## Chapter Summary


IPv4 and IPv6 are the two network-layer protocols sharing the modern internet. IPv4 has 4.3 billion addresses (exhausted), IPv6 has $3.4 \times 10^{38}$
The IPv4 header is 20 bytes with checksum at every hop; IPv6 is 40 bytes with no checksum (link layer and upper layer cover integrity). Address assignment in IPv4 uses stateful DHCP; in IPv6, stateless SLAAC is default, often augmented by DHCPv6 for ancillary configuration. Privacy extensions in IPv6 rotate the lower 64 bits of the address to prevent cross-session tracking.


The economic reality: the IPv4 transfer market sells addresses for around 50 USD each, rising. The IPv6 transition is partly driven by this scarcity. CGNAT, the deployment-side response to IPv4 exhaustion, creates operational pain for application developers (as Jin Park's story illustrated); session timeouts in CGNAT boxes force application-level keep-alives and have been a major motivation for the move to QUIC.


The wire-level artifact (DHCPv4 exchange plus SLAAC sequence) is the entry point into reading address-assignment traffic on a real network. The traces are short and instructive; everyone who works with networking should capture and decode one at some point.


Chapter 6 takes us into intra-domain routing: how routers within a single network find each other and find their way around. OSPF and IS-IS are the two dominant protocols; the literacy is essential because it sets up Chapter 7's deeper dive into BGP, the protocol that holds the inter-AS internet together.

© Socratopia — socratopia.app← PreviousEthernet, Wi-Fi, and the DPU RevolutionNext →Intra-domain Routing: OSPF and IS-IS at Literacy•*Jin Park's CGNAT pager story shows how address exhaustion becomes application-layer pain—want to capture a DHCP or SLAAC exchange together and watch a device receive its identity live on the wire?

Download FreeSocratopia · No reading required · No language barrier