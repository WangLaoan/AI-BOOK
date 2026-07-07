# Chapter 9: TCP: The Mental Model and the Real Behavior


We have reached the transport layer. In Chapter 1 we said the network is unreliable, unordered, and asymmetric. The application wants a reliable byte stream. The protocol that bridges this gap, for the past 45 years and counting, is TCP.


TCP is the single most-deployed protocol on the modern internet. Almost every HTTP request, every email, every SSH session, every file transfer, every database connection rides on TCP. Its mental model is "open a connection, send bytes, get them delivered in order to the other side, close the connection." The application sees a stream of bytes; TCP hides the unreliability, the reordering, the variable latency. Everything is the application's problem above; everything is TCP's problem below.


This chapter develops TCP from first principles. The 3-way handshake. Sequence numbers. The sliding window. Congestion control's slow start, congestion avoidance, fast retransmit. Why TCP got harder for fast and lossy links. The wire-level artifact is a full TCP handshake plus slow-start traced via `tcpdump` and `ss`.


By the end you should be able to look at a TCP exchange in tcpdump and explain every field, every flag, every state transition. This is the deepest wire-fluency moment in the book; everything above the transport layer depends on understanding TCP.


## 9.1 What TCP Promises


The TCP service contract:


**Reliable delivery**: every byte the sender writes will be delivered to the receiver eventually, or the connection will be terminated with an error. There is no "partial delivery" outcome where the receiver gets some bytes and then nothing.


**In-order delivery**: the byte stream the receiver reads is exactly the byte stream the sender wrote, in the same order. If the sender writes "ABCDEFG," the receiver reads "ABCDEFG."


**Flow control**: the receiver can throttle the sender. If the receiver's buffer is full, the sender pauses until the receiver makes room.


**Congestion control**: the sender adjusts its rate based on observed loss and delay, to avoid swamping the network.


**Full-duplex**: data flows in both directions independently. Either side can send when it has data; either side reads when data is available.


**Connection-oriented**: a connection is explicitly established before data flows and explicitly torn down at the end. The connection has a state machine.


What TCP does not promise:


- **Message boundaries**: TCP is a byte stream, not a message stream. The sender writes 100 bytes in one `write()` call; the receiver might read those 100 bytes in one `read()`, in two `read()`s of 50 each, or in any other combination. Applications that need message boundaries must implement them on top (e.g., length-prefixed framing, delimiter-based framing, HTTP's header-then-body).
- **Low latency**: TCP optimizes for throughput and reliability, not for latency. A retransmission requires a round trip; congestion control responds to perceived loss by reducing rate; head-of-line blocking can stall the receiver waiting for a missing packet.
- **Bounded jitter**: TCP makes no guarantee about how stable the delivery rate is over time.
- **Per-packet priority**: every byte in a connection is treated equally. Higher-priority traffic needs a separate connection or a different protocol (Differentiated Services at the IP layer, or QoS in the network).


These tradeoffs are why QUIC and other modern transports exist: when an application needs low latency, multiplexed streams, or smarter loss handling, TCP's "one byte stream, no priorities" model is restrictive. We will see QUIC in Chapter 10.


## 9.2 The TCP Header


A TCP segment header is 20 bytes (without options, which are common):


```
0                   1                   2                   3
0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|          Source Port          |       Destination Port        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                        Sequence Number                        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Acknowledgment Number                      |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|  Data |           |U|A|P|R|S|F|                               |
| Offset| Reserved  |R|C|S|S|Y|I|            Window             |
|       |           |G|K|H|T|N|N|                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|           Checksum            |         Urgent Pointer        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Options                    |    Padding    |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                             data                              |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```


Field by field:


- **Source Port (16 bits)** and **Destination Port (16 bits)**: identify the sending and receiving processes. Range 0 to 65535. The four-tuple (source IP, source port, destination IP, destination port) uniquely identifies a TCP connection.
- **Sequence Number (32 bits)**: identifies the position of the first byte of this segment in the byte stream. Used for ordering and detecting missing data.
- **Acknowledgment Number (32 bits)**: identifies the next byte the sender of this segment expects to receive. Cumulative: an ACK of N means "I have received all bytes up to N-1; please send byte N next." Valid only if the ACK flag is set.
- **Data Offset (4 bits)**: header length in 32-bit words. Minimum 5 (no options), maximum 15 (60 bytes with options).
- **Reserved (6 bits)**: historically reserved; partially repurposed for ECN-Echo and CWR flags.
- **Flags (6 bits)**: URG, ACK, PSH, RST, SYN, FIN. The two most important are SYN (synchronize sequence numbers; used in handshake) and ACK (acknowledgment is valid; set on most segments except the very first).
- **Window (16 bits)**: the receiver's available buffer space, in bytes (with window scaling extension, up to 1 GB). Used for flow control: the sender will not send more unACK'd data than the window allows.
- **Checksum (16 bits)**: 16-bit one's complement checksum of header and payload, plus a pseudo-header containing the source and destination IPs. Catches corruption end-to-end.
- **Urgent Pointer (16 bits)**: with the URG flag set, indicates where urgent data ends. Almost never used in modern traffic.
- **Options (variable)**: extensions to the basic header. Common options: MSS (Maximum Segment Size), Window Scale, Timestamps, SACK Permitted.


The options field is where TCP grew. Window scaling (RFC 1323) extends the window from 16 bits to 30+ bits; timestamps allow precise round-trip-time measurement; selective acknowledgments (SACK) allow the receiver to indicate non-contiguous gaps in received data. These extensions are essential on modern fast/lossy networks.


## 9.3 The 3-Way Handshake


To establish a connection, TCP performs the classic 3-way handshake:


```
Client (initiator)                Server (listener)
       |                                  |
       |  SYN (seq=x)                     |
       |--------------------------------->|
       |                                  |
       |       SYN-ACK (seq=y, ack=x+1)   |
       |&#x3C;---------------------------------|
       |                                  |
       |  ACK (seq=x+1, ack=y+1)          |
       |--------------------------------->|
       |                                  |
       |       &#x3C;connection established>   |
```


Step-by-step:


1. **Client sends SYN**: source port = a fresh ephemeral port (chosen by client OS); destination port = the well-known service port (e.g., 443 for HTTPS); flags = SYN; sequence number = `x` (a random initial value, chosen to avoid collision with stray packets from old connections); ACK number = 0 (ignored because ACK flag is not set). Optionally, TCP options like MSS, window scale, timestamp, SACK permitted are included.


2. **Server responds with SYN-ACK**: source port = the well-known service port; destination port = the client's ephemeral port; flags = SYN, ACK; sequence number = `y` (also random); ACK number = `x+1` (acknowledging the client's SYN). Optionally, the server includes its own MSS, window scale, etc., negotiating these parameters.


3. **Client sends ACK**: sequence number = `x+1`; ACK number = `y+1` (acknowledging the server's SYN). The connection is now established. The client can also begin sending data in this segment (a "piggybacked" payload).


After the 3-way handshake, the connection is in the ESTABLISHED state. Data can flow in both directions. Each byte sent has a sequence number; each segment received generates an ACK back to the sender.


### 9.3.1 Why 3-Way and Not 2-Way?


A natural question: why does the client need to send a final ACK? Why not just have the server begin sending data immediately after the SYN-ACK?


Because of *delayed-duplicate segments*. Suppose the client sends a SYN, gets no response (it was dropped), and retransmits a fresh SYN. The original SYN is still floating around; it eventually arrives at the server, which interprets it as a new connection request and responds with a SYN-ACK. The client receives this unexpected SYN-ACK and discards it (because the client's sequence numbers are different now), but the server has already committed resources.


If the protocol were 2-way (server sends data right after the SYN-ACK), the server would be sending data into a connection the client doesn't think exists. With the 3-way handshake, the client's ACK confirms "yes, I really did initiate this connection," and only then does the server begin sending. If the SYN-ACK is to a delayed duplicate, the client never sends the ACK, and the server's half-open state times out.


The 3-way handshake costs one round trip before any data flows. This is the latency penalty TCP pays for connection setup, and it is one of the reasons HTTP/3 (with QUIC's 0-RTT handshake) is appealing for low-latency applications.


### 9.3.2 Initial Sequence Numbers and Security


The initial sequence numbers (ISNs) `x` and `y` should be random, not predictable. If an attacker could predict the server's ISN, they could craft a forged SYN-ACK and inject it into the connection.


Linux and modern OSes derive the ISN from a hash of (source IP, destination IP, source port, destination port, a secret) plus a slowly-incrementing counter. This is unpredictable enough to defeat practical attacks while still being deterministic for the same connection tuple (so that retransmitted SYNs don't get fresh ISNs).


This is one of the subtle security details that has been hardened over the decades. Original RFC 793 (1981) said ISNs should be derived from a clock; in the 1990s researchers showed this was predictable and attackable; modern OS implementations use cryptographically secure derivation.


## 9.4 Sequence Numbers and the Byte-Stream Model


TCP numbers every byte. The first byte's sequence number is the ISN+1 (the SYN itself consumes one sequence number, even though it carries no data). Each subsequent byte gets the next number, wrapping around at $2^{32}$
A segment containing 1460 bytes of data with sequence number `S` covers bytes `S` through `S+1459`. The receiver, after processing, ACKs `S+1460` (the next byte it expects).


### 9.4.1 Cumulative ACKs


TCP's ACK number is *cumulative*: "I have received all bytes up to N-1." This means a single ACK confirms the receipt of all preceding data; the receiver does not need to ACK every byte. Typically, the receiver ACKs every other segment (the "delayed ACK" technique) to reduce ACK traffic.


But cumulative ACKs have a flaw: if segment 5 is lost but segments 6, 7, 8 arrive, the receiver's ACK still says "I want byte (start of 5)" because that is the last byte it could deliver in order. The receiver cannot say "I have bytes from 6, 7, 8 but not 5." The sender, on seeing repeated ACKs for the same byte, must guess what was lost.


### 9.4.2 SACK: Selective Acknowledgment


The SACK option (RFC 2018) lets the receiver tell the sender exactly which non-contiguous ranges have been received. So instead of just "I have everything up to byte M," the receiver can also say "I also have bytes from N1 to N2 and from N3 to N4." The sender now knows exactly which bytes are missing and can retransmit only those.


SACK is standard in modern TCP. Both Linux and Windows use it by default if both endpoints support it (which they almost always do).


### 9.4.3 Sequence Number Wrapping


The sequence number is 32 bits, wrapping at $2^{32} \approx 4.3 \times 10^9$
When sequence numbers wrap, ambiguity arises: a delayed-duplicate segment from before the wrap might collide with a current segment. The TCP timestamp option (RFC 7323) addresses this by including a high-resolution timestamp in each segment; the receiver uses the timestamp to disambiguate segments with the same sequence number.


PAWS (Protection Against Wrapped Sequence numbers) is the timestamp-based mechanism. It is mandatory in practice on any link faster than gigabit; without it, sequence wrap collisions would cause data corruption.


## 9.5 The Sliding Window


A naive transport protocol would send one packet, wait for the ACK, send the next packet, etc. This is stop-and-wait, and its throughput is bounded by `MSS / RTT`. On a 100ms RTT link with 1460-byte segments, throughput is 14,600 bytes/second, which is around 12 kbps. Useless.


TCP allows multiple unACK'd segments to be in flight simultaneously, up to a *window*. The receive window (`rwnd`) is announced by the receiver in every ACK; the congestion window (`cwnd`) is maintained by the sender based on congestion control. The effective window is `min(rwnd, cwnd)`.


### 9.5.1 Flow Control: The Receive Window


The receive window represents how much buffer space the receiver has available. If the receiver's buffer is 64 KB and 32 KB are filled with unread data, the receiver advertises a window of 32 KB. The sender will not have more than 32 KB of unACK'd data outstanding.


This is *flow control*: the receiver throttles the sender based on the receiver's ability to consume data. If the application stops reading (perhaps it is busy with computation), the buffer fills, the window goes to 0, and the sender pauses.


A window of 0 is normal under flow control. The sender periodically sends "window probe" packets (1-byte segments) to discover when the window opens again.


### 9.5.2 Window Scaling


The base TCP header has a 16-bit window field, maxing out at 64 KB. On a fast link, this is severely limiting: the bandwidth-delay product (BDP) of a 1 Gbps, 100ms RTT link is 12.5 MB; you would need a 200x larger window than the header allows.


Window scaling (RFC 7323) addresses this by including a "window scale" factor in the SYN options. If the SYN specifies window scale = 7, then the window field's value is shifted left by 7 bits before use. So a window field of 65535 with scale 7 means a real window of $65535 \times 128 \approx 8.4$
Both endpoints must negotiate window scaling during the handshake. Modern OSes do this by default.


### 9.5.3 The Bandwidth-Delay Product


The BDP is `bandwidth × RTT`. It is the amount of data "in flight" at any moment if the link is fully utilized. A 1 Gbps link with 100ms RTT has BDP = 12.5 MB. A 100 Gbps link with 100ms RTT has BDP = 1.25 GB.


For TCP to fully utilize a link, the effective window must equal or exceed the BDP. If the window is smaller, the sender waits for ACKs before sending more, leaving capacity idle. This is why fast/long links need large windows; without window scaling and SACK, they cannot reach line rate.


## 9.6 Slow Start and Congestion Control


The receive window is one constraint on `cwnd`; congestion is another. TCP's congestion control algorithms (slow start, congestion avoidance, fast retransmit, fast recovery) form the largest single behavioral chapter of the protocol.


### 9.6.1 Slow Start: The Initial Ramp


When a TCP connection starts, the sender does not know the network's capacity. Sending too aggressively could swamp routers and cause loss; sending too cautiously wastes capacity.


The slow-start algorithm (RFC 5681) ramps the congestion window exponentially:


- Initial cwnd: 10 MSS (modernly; RFC 6928, 2013). Older defaults were 2-3 MSS.
- For every ACK received, cwnd increases by 1 MSS.
- Each round trip thus roughly doubles cwnd.


So in RTT 0, cwnd = 10. In RTT 1, cwnd = 20. In RTT 2, cwnd = 40. After ~6 round trips, cwnd is at 640 MSS, which is roughly 1 MB. The exponential growth continues until either (a) a packet loss is detected (which triggers backoff), (b) the receive window is reached, or (c) a configured threshold (`ssthresh`) is crossed.


### 9.6.2 Congestion Avoidance: The Linear Climb


Once cwnd exceeds `ssthresh`, TCP switches from exponential growth to linear growth. For every round trip, cwnd increases by 1 MSS (rather than doubling). This is the *congestion avoidance* phase, and it is gentler: TCP probes for additional bandwidth slowly rather than aggressively.


### 9.6.3 Fast Retransmit and Fast Recovery


When a segment is lost, the receiver's ACKs for subsequent segments all carry the same ACK number (the byte the receiver is still waiting for). The sender sees multiple identical ACKs ("duplicate ACKs"); 3 duplicate ACKs trigger *fast retransmit*: the sender resends the apparently-lost segment without waiting for a timeout.


After fast retransmit, the sender enters *fast recovery*: cwnd is halved, but slow start is not restarted from 1. This recovers throughput quickly after a single packet loss.


### 9.6.4 RTO: Retransmission Timeout


If no ACK arrives within a timeout, the sender assumes severe loss and retransmits. The retransmission timeout (RTO) is computed dynamically from observed round-trip times:


- `SRTT` (smoothed RTT) and `RTTVAR` (smoothed mean deviation, not variance in the statistical sense) are updated on each ACK.
- `RTO = SRTT + max(G, 4 × RTTVAR)`, where `G` is the system's clock granularity (typically ~1 ms on modern Linux).
- The computed RTO is then clamped to `[RTO_MIN, RTO_MAX]`. RFC 6298 says `RTO_MIN` SHOULD be 1 second, but Linux uses 200 ms in practice, and `RTO_MAX` is 60 seconds.


The factor 4 in `4 × RTTVAR` makes the RTO conservative: only when the actual RTT is several mean-deviations above the smoothed mean does the timer fire. This avoids spurious retransmissions due to normal variance. Note: the 200 ms figure commonly cited for "RTO floor" is `RTO_MIN` in Linux, not the clock granularity `G`. Two separate quantities; do not conflate them.


After RTO, slow start restarts (cwnd back to ~10 MSS). This is the "big hammer" that severe loss triggers.


### 9.6.5 Modern Variants: CUBIC, BBR, and More


Standard TCP congestion control (Reno) uses the "additive increase, multiplicative decrease" rule: +1 MSS per RTT in congestion avoidance, ÷2 on loss. This works but is suboptimal for high-BDP links: the recovery time after loss is long (it takes many RTTs to climb back), and the average throughput is lower than the link's capacity.


Modern variants:


- **CUBIC** (the Linux default since ~2008): grows cwnd as a cubic function of time, so it climbs slowly when far from the previous loss point and aggressively when probing higher. Better than Reno for high-BDP links.
- **BBR** (first published by Google in 2016): estimates the bandwidth and minimum RTT, sets cwnd based on the bandwidth-delay product, ignores loss as a congestion signal in favor of explicit delay measurement. Dramatically better on lossy links (wireless, satellite) where loss is not always congestion. Now the default on Google's services and most major CDNs; widely deployed elsewhere.
- **BBRv2 and v3**: refinements addressing fairness issues with classic BBR.


We will cover congestion control in Chapter 11. For now, internalize: TCP's congestion control is the heart of its behavior on real networks, and the algorithm choice has enormous performance implications.


## 9.7 Connection Teardown


TCP supports several ways to end a connection.


### 9.7.1 The 4-Way FIN Handshake


The graceful teardown:


```
Client                            Server
  |                                  |
  |  FIN (seq=x)                     |
  |--------------------------------->|
  |                                  |
  |  ACK (ack=x+1)                   |
  |&#x3C;---------------------------------|
  |                                  |
  |  FIN (seq=y)                     |
  |&#x3C;---------------------------------|
  |                                  |
  |  ACK (ack=y+1)                   |
  |--------------------------------->|
  |                                  |
  |       &#x3C;connection closed>        |
```


Each side independently signals "I have no more data to send" with a FIN. The other side ACKs. Both sides close their half. The connection is fully closed after both FINs are ACK'd.


In practice, the sequence is often compressed to 3 steps: the server's ACK and FIN can be combined into one segment if the server is also ready to close.


### 9.7.2 TIME_WAIT


After the final ACK is sent, the side that closed actively enters the TIME_WAIT state and stays there for 2× MSL (Maximum Segment Lifetime, conventionally 60 seconds on Linux because Linux uses MSL = 30 s; up to ~240 seconds on some BSD variants). This prevents stray segments from a closed connection from being interpreted as part of a new connection with the same tuple. **Note**: the TIME_WAIT duration on Linux is hard-coded (`TCP_TIMEWAIT_LEN`, 60 seconds); it is *not* controlled by `tcp_fin_timeout`. `tcp_fin_timeout` is a different setting that bounds time spent in FIN_WAIT_2 (waiting for the peer's FIN). Conflating the two is one of the most persistent TCP myths on the web; do not propagate it.


TIME_WAIT can be a resource problem for servers handling many short-lived connections: each TIME_WAIT consumes a socket buffer, and on a busy server with 100,000 connections/minute, TIME_WAIT can exhaust ephemeral ports. Workarounds include `SO_REUSEADDR`, connection pooling at the application layer, and careful tuning of `tcp_tw_reuse` (which lets the kernel reuse a TIME_WAIT slot under PAWS protection). The old `tcp_tw_recycle` knob was removed in Linux 4.12 because it broke NAT and should not be referenced in modern guidance.


### 9.7.3 RST: Abortive Close


A connection can be terminated abruptly with a RST segment. RSTs are sent on errors: the peer is sending to a closed port, the peer is sending to a connection in an unexpected state, the application has called `close()` on a connection with unread data in the receive buffer.


RST is fast (one segment, no acknowledgment), but it loses data: any in-flight bytes that the peer had sent but the application had not yet read are lost. Use RST only when the connection is in an error state, not for normal close.


## 9.8 The Wire-Level Artifact: Full TCP Handshake + Slow Start


A simple test: open a TCP connection to a server, send a small request, observe the entire trace.


```
sudo tcpdump -i any -n -S 'host 203.0.113.50 and port 443'
```


In another terminal:


```
curl https://203.0.113.50/
```


The captured trace (annotated):


```
10:00:00.000123 IP 192.168.1.42.54321 > 203.0.113.50.443:
  Flags [S], seq 1234567890, win 64240,
  options [mss 1460,sackOK,TS val 100 ecr 0,nop,wscale 7]
```


The client's SYN. Sequence number 1234567890 (random). Window 64240 (the kernel's default). Options: MSS = 1460 (offering this MSS), sackOK (supports SACK), timestamp option (current time = 100, echo reply not yet set), window scale = 7 (will multiply window by 128).


```
10:00:00.020123 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [S.], seq 9876543210, ack 1234567891, win 64240,
  options [mss 1460,sackOK,TS val 200 ecr 100,nop,wscale 7]
```


The server's SYN-ACK. Same options. ACK 1234567891 (client's seq + 1). 20ms after the SYN, so RTT ≈ 20ms.


```
10:00:00.020456 IP 192.168.1.42.54321 > 203.0.113.50.443:
  Flags [.], ack 9876543211, win 502
```


The client's final ACK (no SYN flag). Window 502 (already scaled by 7 = 64256). Connection now ESTABLISHED.


```
10:00:00.020789 IP 192.168.1.42.54321 > 203.0.113.50.443:
  Flags [P.], seq 1234567891:1234568050, ack 9876543211, win 502, length 159
```


The client sends the HTTP request (159 bytes). PSH flag set (push to receive buffer).


```
10:00:00.040123 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [.], ack 1234568050, win 502
```


The server ACKs the request, 20ms later (another RTT).


```
10:00:00.041123 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [P.], seq 9876543211:9876544671, ack 1234568050, win 502, length 1460
10:00:00.041124 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [P.], seq 9876544671:9876546131, ack 1234568050, win 502, length 1460
10:00:00.041125 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [P.], seq 9876546131:9876547591, ack 1234568050, win 502, length 1460
10:00:00.041126 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [P.], seq 9876547591:9876549051, ack 1234568050, win 502, length 1460
10:00:00.041127 IP 203.0.113.50.443 > 192.168.1.42.54321:
  Flags [P.], seq 9876549051:9876550511, ack 1234568050, win 502, length 1460
```


Five segments back-to-back, each 1460 bytes. The server's initial cwnd was 10 MSS = ~14.6 KB. In a clean trace at line rate the server would send all 10 within the same microsecond burst; the capture here was truncated mid-burst (the next 5 segments would arrive in the immediately following microseconds, before the first client ACK comes back).


In parallel, `ss -i -t -n` shows the connection state:


```
ESTAB 0 0 192.168.1.42:54321 203.0.113.50:443
    cubic wscale:7,7 rto:204 rtt:20.5/2.5 mss:1460 cwnd:10 bytes_sent:159 bytes_received:7300 delivered:5 send:5.7Mbps lastsnd:8 lastrcv:0 pacing_rate:11.4Mbps delivery_rate:5.7Mbps
```


Reading this: TCP variant is CUBIC; window scale is 7 in both directions; RTO is 204ms (well above measured RTT); current RTT is 20.5ms with variance 2.5ms; MSS is 1460; current cwnd is 10 (initial window); 159 bytes sent (the request); 7300 bytes received (5 segments of 1460); 5 ACKed; pacing rate is 11.4 Mbps; delivery rate is 5.7 Mbps.


This is the canonical TCP slow-start trace. Reading it cements every concept in the chapter.


## 9.X Exercises


### Concept Check


**Q1.** Walk through the 3-way handshake. Why three round trips and not two?


Hint
What protection does the third step provide that the first two cannot?


**Answer:** The 3-way handshake is: (1) Client sends SYN with random sequence number x. (2) Server responds with SYN-ACK, choosing random sequence number y and acknowledging x+1. (3) Client sends ACK acknowledging y+1. After step 3, both sides know each other's initial sequence numbers and have confirmed bidirectional connectivity. The third step is necessary because of *delayed duplicate segments*. If the protocol were 2-way (server sends data right after step 2), a delayed duplicate SYN from a previous connection could arrive at the server, the server would respond with a SYN-ACK to the original client's address, the client would not respond (because the client did not initiate this connection), and the server would have committed resources to a non-existent connection. The third step (client's ACK) confirms "yes, I actually initiated this connection," and only then does the server commit. Without it, attackers could exhaust server resources by sending many SYNs without final ACKs (the SYN-flood attack still exists but is mitigated by SYN cookies). Note that QUIC has a similar requirement (the client must prove it received the server's response) but achieves it in 1 RTT via a different mechanism (the client's response in step 3 contains data).


**Q2.** What does the cumulative ACK number actually mean, and why does SACK extend it?


Hint
The ACK number is the byte the receiver expects next.


**Answer:** The cumulative ACK number means "I have received all bytes up to N-1; please send me byte N next." It is cumulative in that a single ACK confirms receipt of all preceding bytes. This is efficient when bytes arrive in order: the receiver sends one ACK that confirms a large range. The problem is when there is a gap. If bytes 1 through 999 arrive, then 1000 is lost, then 1001 through 2000 arrive, the cumulative ACK can only say "I want byte 1000 next." The receiver cannot indicate that it has 1001-2000; the sender doesn't know whether the data beyond 1000 is also lost or just held by the receiver. SACK (RFC 2018, Selective Acknowledgment) extends this by letting the receiver send additional information about non-contiguous ranges received. So the ACK says "I want byte 1000" plus "I also have bytes 1001-2000." The sender now knows that only byte 1000 is lost; it retransmits just that, not the entire range. SACK matters for high-BDP networks with lossy paths: without SACK, the sender wastes bandwidth retransmitting data the receiver already has; with SACK, retransmission is precisely targeted. Modern TCP implementations all support SACK and negotiate it via TCP options in the SYN.


**Q3.** What is the bandwidth-delay product (BDP), and why must the TCP window size match the BDP for full utilization?


Hint
The window limits how much data is "in flight" at once.


**Answer:** The BDP is `bandwidth × round-trip-time`, the amount of data "in flight" between sender and receiver at any moment if the link is fully utilized. For a 1 Gbps link with 100ms RTT, BDP is 1 Gbps × 0.1 s = 100 Mb = 12.5 MB. For a 100 Gbps link with 100ms RTT, BDP is 1.25 GB. The TCP window limits the number of unACK'd bytes outstanding. If the window is smaller than the BDP, the sender exhausts its window before any ACKs arrive, sits idle until ACKs return, and underutilizes the link. So to achieve full utilization on a link with BDP = X, the window must be at least X. Beyond X, additional window adds no benefit (and may slightly hurt by inflating in-flight data and queue depths). The standard TCP header has a 16-bit window field (max 64 KB), which is insufficient for any link with BDP > 64 KB (almost all modern links). Window scaling (RFC 7323) extends the window via a SYN option that specifies a scale factor, multiplying the window value. With window scale 7, the effective window is up to 128 × 65535 = 8.4 MB. With scale 14, up to 1 GB. Both endpoints must negotiate the scale during handshake; modern OSes do this automatically. SACK and timestamps (also negotiated in SYN) are required for protocols beyond 1 Gbps.


**Q4.** What is "slow start," and why is it slow?


Hint
It's actually fast (exponential growth). The name refers to the starting cwnd.


**Answer:** Slow start is TCP's initial congestion-window growth algorithm. The name is a historical artifact: when Van Jacobson introduced slow start in 1988, it was "slow" compared to the previous norm of sending at full link rate immediately. Today's slow start is, mathematically, an exponential ramp: initial cwnd is 10 MSS (about 14.6 KB), and for every ACK received, cwnd grows by 1 MSS. Since each RTT roughly doubles the number of ACKs (because cwnd has doubled), cwnd doubles each RTT. So after 6 RTTs, cwnd is around 640 MSS (~ 1 MB). This is exponential growth, which is fast. The name persists because: (1) it is slow compared to the alternative of immediately filling the link; (2) for very short transfers (the entire request and response fit in 10 MSS), slow start is the entire transfer, and the "slow" feeling comes from the fact that the application sees no faster start than the initial window allows. The modern initial window of 10 MSS is a compromise: small enough that a misbehaving sender doesn't damage the network, large enough that small transfers (typical HTTP requests) often complete within the initial window. Slow start ends when either (a) cwnd exceeds `ssthresh`, switching to linear "congestion avoidance" growth; (b) a loss is detected; (c) the receive window is the binding constraint. The exponential phase typically lasts for the first 5-10 RTTs of a long-lived connection.


### Application Problems


**Q1.** A server is observing many TCP connections stuck in TIME_WAIT, exhausting its ephemeral ports. List the mechanisms available to address this and the tradeoffs of each.


Hint
SO_REUSEADDR, TIME_WAIT shorter, connection reuse, RST instead of FIN.


**Answer:** (1) *Use `SO_REUSEADDR` socket option*: lets the server bind to a port that is in TIME_WAIT. Tradeoff: solves the server's port problem, but the client side may still have TIME_WAIT if the connections are client-initiated. Generally safe and recommended. (2) *Do **not** assume `tcp_fin_timeout` shortens TIME_WAIT*: `tcp_fin_timeout` controls FIN_WAIT_2 (waiting for the peer's FIN), which is a different state. TIME_WAIT on Linux is hard-coded at `TCP_TIMEWAIT_LEN = 60s`. Articles that recommend lowering `tcp_fin_timeout` "to shorten TIME_WAIT" are propagating a long-standing myth. If you genuinely need to shorten TIME_WAIT in production, you must recompile the kernel with a different `TCP_TIMEWAIT_LEN` — which is rarely the right answer. (3) *Enable `tcp_tw_reuse`*: lets the kernel reuse a TIME_WAIT socket if a new connection arrives that can safely use the same tuple. Modern Linux supports this safely on the *outgoing* side (client opening new connections). Tradeoff: requires both endpoints to use timestamps (PAWS); does not help the inbound/server side. (4) *Avoid `tcp_tw_recycle`*: removed in Linux 4.12 because it broke NAT; should not be referenced in modern guidance. (5) *Reuse connections at the application layer*: instead of opening a new TCP connection per request, maintain a connection pool. HTTP/1.1 keep-alive, HTTP/2 multiplexing, gRPC's persistent connection. This eliminates the TIME_WAIT problem at the source by drastically reducing connection churn. (6) *Use `SO_LINGER` with zero timeout to send RST instead of FIN*: closes the connection abortively, avoiding TIME_WAIT entirely. Tradeoff: any in-flight data may be lost; the peer sees an unexpected reset. Use only when you genuinely don't care about lingering data. The best long-term solution is (5): reuse connections. Short-term mitigations are (1) and (3). *AI-collaboration sub-question*: ask an LLM to solve this problem; watch for Lie #4 (suggesting `tcp_tw_recycle`, removed in modern kernels — a classic outdated-training hallucination) and Lie #5 (failing to recommend connection pooling, which is the architectural fix). Also watch for the `tcp_fin_timeout` ↔ TIME_WAIT confusion above; many LLMs reproduce it.


**Q2.** A client is uploading a 100 MB file to a server over a 100 Mbps link with 50ms RTT. The throughput is initially low (~5 Mbps) and slowly climbs to ~80 Mbps over the first 30 seconds. Explain the dynamics.


Hint
Slow start, congestion avoidance, BDP, window scaling.


**Answer:** The BDP of the link is 100 Mbps × 0.05 s = 5 Mb = 625 KB. To fully utilize the link, the TCP window must be at least 625 KB. *Initial phase (first few RTTs)*: cwnd starts at 10 MSS (~14.6 KB). Throughput is `cwnd / RTT` = 14.6 KB / 50 ms = 2.3 Mbps. Slow start doubles cwnd each RTT: 14.6 KB, 29.2 KB, 58.4 KB, 116.8 KB, 233.6 KB, 467.2 KB. At 6 RTTs (300ms total), cwnd is ~467 KB, throughput is ~9 Mbps. *Reaching the BDP*: at 7-8 RTTs (~400ms), cwnd reaches ~700 KB, exceeding the BDP; throughput approaches 100 Mbps. *Congestion avoidance*: once cwnd exceeds `ssthresh` (initially 64 KB or undefined; updated on first loss), TCP enters congestion avoidance: cwnd grows by 1 MSS per RTT (linear). If no losses occur, cwnd keeps climbing linearly. *Persistent low throughput*: why does it take 30 seconds to reach 80 Mbps, not less than a second? Possibilities: (a) the receiver's window scale is lower than expected, capping the effective window below BDP; (b) there is occasional packet loss causing cwnd to halve each time; (c) TCP variant is CUBIC, which has a specific recovery curve after loss that takes seconds to climb back; (d) the link is shared and competing flows are limiting effective bandwidth. Most likely (b) or (c). Without explicit measurement of loss and cwnd over time (which `ss -i` can show), the analysis is provisional. To diagnose: monitor cwnd via `ss -i` every 5 seconds; check for retransmissions; check the link's loss rate. *AI-collaboration sub-question*: ask an LLM to optimize this; watch for Lie #2 (recommending arbitrary tuning of TCP parameters like `net.core.rmem_max` without measuring; tuning without baselines is cargo-culting) and Lie #4 (suggesting outdated TCP variants like Reno when CUBIC is the modern default; or suggesting Reno's behavior model when the system actually runs CUBIC).


**Q3.** A user opens a TCP connection to a server, sends 10 MB, and observes that the connection takes 8 seconds to complete on a 100 Mbps link with 100ms RTT. Compare to the theoretical minimum and identify the dominant cost.


Hint
Compute the BDP, the slow-start ramp, and the steady-state throughput.


**Answer:** *Theoretical minimum*: 10 MB / 100 Mbps = 80 Mbit / 100 Mbps = 0.8 seconds. Plus 100ms RTT for handshake = 0.9 seconds total. *Actual time*: 8 seconds. *Where are the missing 7 seconds*: BDP is 100 Mbps × 100ms = 1.25 MB. Initial cwnd is 10 MSS = 14.6 KB; need to climb to 1.25 MB. Slow start at exponential growth: 14.6 → 29.2 → 58.4 → 116.8 → 233.6 → 467.2 → 934.4 → 1.25 MB. About 7 RTTs (700ms) to reach BDP. During slow start, throughput is `cwnd / RTT`. Summed over 7 RTTs, the data transferred is ~3 MB at exponentially-growing rate. The remaining 7 MB transfers at line rate (100 Mbps) in 0.6 seconds. So slow start consumes ~700ms; full-rate transfer is ~600ms; total ~1.3 seconds. We are still 6 seconds short. *What else*: (a) The server-side initial cwnd might be smaller than 10 MSS; some older configurations use 4 or 2 MSS, dramatically slowing the ramp. (b) There may be packet loss; each loss event halves cwnd, requiring many RTTs to recover. (c) The receive window may not be scaled enough; if `rwnd` is limiting cwnd, you cannot fully utilize the link. (d) The path may not actually be 100 Mbps end-to-end; the bottleneck may be at the user's home router or ISP. *Diagnosis*: capture the connection with `tcpdump`, plot cwnd over time, observe whether (b) or (c) is dominant; check `ss -i` for `pacing_rate` vs `delivery_rate`. The actual fix typically: ensure window scaling is enabled (it almost always is on modern systems); use a larger initial cwnd if appropriate; investigate and fix any chronic packet loss. *AI-collaboration sub-question*: ask an LLM to diagnose this; watch for Lie #6 (suggesting tuning without measurement: increasing TCP buffer sizes, kernel parameters, or initial cwnd without first identifying which one is the actual bottleneck).


**Q4.** A user complains that file transfers over their ISP's cable connection are slow. The user has 1 Gbps service. Speed tests show 950 Mbps. File transfers from the office server (across a 50ms link) show only 50 Mbps. Diagnose.


Hint
Speed tests use parallel TCP connections; file transfers usually use one.


**Answer:** Speed tests intentionally use many parallel TCP connections (typically 8 to 16) to saturate the link without depending on any single connection's window size. The aggregate of many concurrent connections fills the link. File transfers (HTTP, SCP, FTP) typically use a single TCP connection, which is limited by the BDP of the single flow. Single-connection BDP at 1 Gbps with 50ms RTT is 6.25 MB. If the connection's TCP window is smaller than 6.25 MB, it cannot sustain 1 Gbps. *Possible causes*: (1) Window scaling not negotiated, capping window at 64 KB; this would limit throughput to 64 KB / 50ms = 10 Mbps. (2) Receive buffer set too small in the application or kernel; check `net.core.rmem_max` on Linux (default 4 MB; should be at least 8 MB for 1 Gbps × 50ms). (3) Packet loss or queueing along the path, causing cwnd to spend most of its time well below BDP. (4) The remote server's send buffer is too small. (5) Older TCP variant (NewReno) recovers from loss too slowly; CUBIC or BBR would help. *Diagnosis*: capture the file-transfer flow; observe whether window scaling is negotiated; observe cwnd over time; observe retransmission counts. *Fixes*: (1) Ensure both endpoints have window scaling and reasonably-sized buffers (modern OSes do this; older or default-configured systems may not). (2) Use a parallel-stream tool (`scp -c aes128-gcm` with multiple streams, or `axel`, or `wget -t 8` if supported) to compensate; this is what speed tests do. (3) Tune the OS buffer sizes if needed. (4) Switch to a better congestion control (BBR is the modern recommendation). (5) Consider moving to QUIC/HTTP/3 for the transfer, which handles single-flow throughput better on lossy links. *AI-collaboration sub-question*: ask an LLM to diagnose; watch for Lie #6 (suggesting random TCP tuning parameters without measurement) and Lie #5 (failing to recommend parallel streams, which is the practical fix for many single-flow throughput problems).


### Think Deeper


**Q1.** Argue (a) why TCP has been the dominant transport protocol for 45 years, (b) what made it durable across an enormous range of physical layers (copper to wireless to satellite), (c) what its successor (QUIC) does that TCP cannot.


**Discussion:** (a) TCP's durability comes from a few key design choices: (i) the end-to-end principle (TCP runs at endpoints, network is dumb), making it medium-agnostic; (ii) the byte-stream abstraction, which is what applications mostly want; (iii) extensibility via options (SACK, timestamps, window scaling, ECN were all retrofits); (iv) modular congestion control (Reno → CUBIC → BBR without protocol changes); (v) operational stability (no protocol updates required for most upgrades). The combination is hard to displace because the installed base is enormous, every application library expects TCP semantics, every middlebox knows how to handle TCP, and the protocol's tradeoffs (sometimes suboptimal but rarely catastrophic) keep it good enough across an enormous range of use cases. (b) Across physical layers: TCP is medium-agnostic by design; it does not know whether the underlying IP is over Ethernet, Wi-Fi, or satellite. The congestion control reacts to observed loss and delay, which makes it adaptive to widely varying network behaviors. The window-scaling and SACK retrofits made TCP usable on fast and lossy links it was not originally designed for. It is far from optimal on any specific medium (e.g., wireless with bursty loss) but it works on every medium without modification. (c) What QUIC does that TCP cannot: (i) absorbs TLS into the transport, eliminating the separate-handshake round trip and enabling 0-RTT connection setup; (ii) multiplexes multiple independent streams in one connection, avoiding head-of-line blocking; (iii) explicit connection IDs (not tied to IP+port), enabling connection migration when client IP changes; (iv) faster middlebox-resistant evolution (because most of QUIC is encrypted, middleboxes cannot ossify the protocol's behavior); (v) faster loss recovery (no head-of-line blocking within streams; per-stream flow control). These are the features that motivated QUIC's existence. We will go deeper on each in Chapter 10.


**Q2.** Make an argument for whether the byte-stream model (TCP's signature abstraction) or the message-stream model (datagrams, frames) is more useful as a transport-layer primitive. Should TCP be redesigned to expose messages?


**Discussion:** Byte stream vs message stream is one of the foundational design choices in transport protocols. *Byte stream (TCP)*: the application writes bytes; the transport delivers them in order; message boundaries are an application-layer concern. *Pro*: simple semantics; the transport doesn't need to know anything about application formats; many applications naturally process streams (file content, video frames assembled at a higher layer). *Con*: every application that needs messages must implement message framing on top; bugs in framing logic are common; the transport cannot help with priorities, since it doesn't know which bytes are which message. *Message stream (UDP, SCTP, QUIC streams)*: the application writes messages; the transport delivers them as units; the application reads complete messages. *Pro*: message boundaries are preserved; the transport can know about priorities, reordering, partial reliability; applications are simpler. *Con*: requires more transport machinery; some applications don't want messages (file transfer naturally streams). The IETF chose TCP's byte-stream model decades ago and we have lived with it. QUIC offers both: each stream is a byte stream, but a connection can have many parallel streams, giving you message-like semantics at the stream level. SCTP (which never gained traction outside of telecom signaling) explicitly offers messages. The pragmatic verdict: byte stream as the building block, with application-layer framing for messages, is durable because it lets applications choose. Forcing all applications into a message model would be the wrong tradeoff. TCP's byte stream is the right abstraction; QUIC's stream-based design refines it without abandoning it.


**Q3.** Consider the future of TCP in a world where most traffic moves to QUIC. Will TCP eventually be retired, or will it persist as a long tail?


**Discussion:** TCP will persist for decades, possibly forever. Reasons: (1) Every operating system, application library, and middlebox has TCP in its bones. Removing TCP from any of these is a multi-year project; doing it across all of them is impossible. (2) Many use cases are perfectly served by TCP and gain nothing from QUIC: SSH, internal cluster RPCs, simple file transfers within data centers. (3) The cost of running TCP is essentially zero for organizations that have it already; the cost of migrating is non-zero. So the rational decision for most applications is "keep TCP for what works, switch to QUIC for new web traffic." (4) TLS-on-TCP will continue to be the default for many client-server applications because it works through the network restrictions some networks impose on UDP (corporate firewalls, some carriers). The realistic trajectory: by 2030, QUIC dominates HTTP traffic globally (60% to 80% of web traffic is HTTP/3). TCP dominates everything else: SSH, email, intra-data-center RPC, IoT protocols, database connections, gaming protocols (many of which use UDP directly, not QUIC). By 2040, QUIC has eaten more of the web stack but TCP is still in massive use everywhere else. By 2050, TCP is the "legacy but ubiquitous" protocol; QUIC is "everything new"; both run side by side. TCP being "retired" globally is unlikely until the underlying internet infrastructure (router silicon, kernel networking stacks) makes it more expensive to maintain than to remove, which is decades away. The deeper lesson: ubiquitous protocols are essentially immortal at human time scales; they get displaced for specific use cases but persist in others for the foreseeable future.


## Chapter Summary


TCP is the protocol that turns the unreliable, unordered, asymmetric network into a reliable, ordered, full-duplex byte stream. The 3-way handshake establishes the connection; sequence numbers and ACKs ensure reliable delivery; the sliding window enables high throughput; congestion control adapts to network conditions; the FIN handshake (or RST) tears down the connection.


The TCP header carries everything: ports, sequence numbers, ACK numbers, flags (SYN, ACK, FIN, RST, PSH), window, checksum, and options. The options are where TCP grew over the decades: SACK, timestamps, window scaling, MSS negotiation. These are essential on modern fast/lossy networks.


Slow start ramps cwnd exponentially from an initial 10 MSS, doubling each RTT until either loss is detected or `ssthresh` is crossed. Congestion avoidance then grows cwnd linearly. Fast retransmit recovers from single losses without a full timeout. RTO covers severe losses with a conservative timeout, restarting slow start from the floor.


Modern variants (CUBIC, BBR) refine the basic algorithm for high-BDP and lossy links. Each variant is a drop-in replacement; the protocol skeleton has been remarkably stable for 45 years.


The wire-level artifact (full TCP handshake + slow start in tcpdump + ss) is the canonical hands-on TCP exercise. Every network engineer who has internalized TCP has spent hours staring at this output, watching cwnd grow, ACKs flow, retransmissions happen. There is no substitute for the trace.


In Chapter 10 we meet UDP (TCP's stateless cousin) and QUIC (the protocol that absorbed TCP and TLS and rebuilt them in user space, becoming the foundation of HTTP/3). Jin Park returns; his QUIC migration is the case study.

© Socratopia — socratopia.app← PreviousNAT, Firewalls, and the Asymmetric InternetNext →UDP and the QUIC Story•*Fire up tcpdump on a real handshake and watch cwnd grow during slow start — every engineer who truly groks TCP has spent hours staring at this output. Want to run it together?

Download FreeSocratopia · No reading required · No language barrier