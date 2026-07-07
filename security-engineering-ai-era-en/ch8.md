# Chapter 8: TLS 1.3 and the Post-Quantum Migration


TLS is the cryptographic protocol the rest of the internet depends on. Every cookie that holds your session, every API call that moves a record, every browser-to-server interaction in Chapters 5 and 6, every workload-to-workload call in Chapter 11: all of them ride TLS. The protocol's correctness, and its evolution, is what keeps the internet's *transport layer* believable as a security boundary.


This chapter does two jobs. The first is to walk TLS 1.3 with enough precision that the working engineer can read a packet capture, debug a handshake failure, and reason about what the cryptographic choices mean. The second is to take the post-quantum migration seriously: as of 2026, TLS 1.3 with hybrid post-quantum key exchange (specifically **X25519MLKEM768**) is the working production default for new connections at major browsers and major cloud providers, and harvest-now-decrypt-later threats are no longer hypothetical.


**Binding Workflow #3** appears at §8.6: a TLS handshake trace through hybrid X25519MLKEM768, with the packet capture Dmitri Volkov runs at Concord to verify his deployment is correct.


The chapter is denser than most. We compensate by being concrete: real handshake fields, real packet structures, real configuration examples. Voices: Matthew Green for the cryptographer's framing of the post-quantum urgency; Filippo Valsorda for the implementer's view of what changed in the libraries.


## 8.1 What TLS 1.3 Is, Briefly


TLS 1.3 (RFC 8446, published August 2018) is the current major version of Transport Layer Security. It replaced TLS 1.2 with a substantially cleaner design: removing weak primitives, simplifying the handshake, encrypting more of the handshake, reducing round trips.


The big changes from TLS 1.2:


- **Removed weak primitives.** No more RC4, no more CBC ciphersuites, no more SHA-1 in TLS-internal signatures, no more RSA key transport. Only AEAD ciphersuites remain.
- **1-RTT handshake** (one round-trip before application data flows). 0-RTT is also possible for resumption, with security tradeoffs.
- **Encrypted handshake** after the first message. The server's certificate is encrypted (in TLS 1.2 it was sent in clear).
- **Removed the algorithm-negotiation footguns.** Cipher suites are now AEAD primitives only; key exchange is negotiated separately as a "named group"; the signature algorithm for the server cert is negotiated separately.
- **PSK + (EC)DHE only.** Key exchange is either pure-PSK (rare; resumption) or (EC)DHE (Diffie-Hellman; the default).


The 1-RTT shape:


```
Client                                                       Server

ClientHello
  + key_share (offered (EC)DHE keys)
  + signature_algorithms
  + supported_groups
  + (other extensions)              ---->
                                                       ServerHello
                                                       + key_share (chosen)
                                              {EncryptedExtensions}
                                              {CertificateRequest*}
                                                     {Certificate}
                                              {CertificateVerify}
                                                        {Finished}
                                  &#x3C;----    [Application Data*]

{Certificate*}
{CertificateVerify*}
{Finished}                         ---->

[Application Data]                &#x3C;--->    [Application Data]
```


Where `{}` denotes messages encrypted with handshake keys, `[]` denotes messages encrypted with application keys, and `*` denotes optional.


The encrypted handshake means a network observer sees the ClientHello and ServerHello in clear (and learns the SNI, the hostname, unless Encrypted Client Hello is in use), but the certificate, the server's signature, and the EncryptedExtensions are confidential.


For the working engineer, the immediate practical points:


- **TLS 1.3 is the floor.** TLS 1.0, 1.1 are off. TLS 1.2 is deprecated but still used; the migration to 1.3-only is ongoing for many deployments. As of 2026, browsers default to 1.3, and major endpoints (load balancers, CDNs, mTLS in the mesh) support it.
- **The ciphersuite list is short.** TLS 1.3 has three mandatory ciphersuites: `TLS_AES_128_GCM_SHA256`, `TLS_AES_256_GCM_SHA384`, `TLS_CHACHA20_POLY1305_SHA256`. Modern servers offer all three; clients pick.
- **The supported_groups list is the action surface.** This is where the key-exchange algorithm is chosen, including the post-quantum hybrid options.


## 8.2 The Handshake in Detail


We walk a TLS 1.3 handshake at the wire level. This is the level of detail an engineer reading Wireshark needs.


### Step 1: ClientHello


The client opens a TCP connection, then sends the first TLS handshake message:


```
ClientHello {
  legacy_version: TLSv1.2  // For TLS 1.3, the actual version is in an extension.
  random: 32 random bytes
  legacy_session_id: &#x3C;usually empty or 32 random bytes for compatibility>
  cipher_suites: [TLS_AES_128_GCM_SHA256, TLS_AES_256_GCM_SHA384, TLS_CHACHA20_POLY1305_SHA256, ...]
  extensions: [
    server_name: "app.lighthouse.example",  // SNI
    supported_versions: [TLSv1.3],
    supported_groups: [X25519MLKEM768, X25519, secp256r1],
    signature_algorithms: [ecdsa_secp256r1_sha256, rsa_pss_rsae_sha256, ed25519, ...],
    key_share: [
      X25519MLKEM768 public_key: &#x3C;X25519 + ML-KEM-768 encapsulation key>,
      X25519 public_key: &#x3C;32 bytes>,
    ],
    pre_shared_key: &#x3C;optional, for session resumption>,
    psk_key_exchange_modes: [psk_dhe_ke],
    early_data: &#x3C;optional, for 0-RTT>,
    application_layer_protocol_negotiation: [h3, h2, http/1.1],
    encrypted_client_hello: &#x3C;optional, ECH>,
    ...
  ]
}
```


The `key_share` is the action: the client offers one or more public keys for each named group it wants the server to be able to choose from. The hybrid `X25519MLKEM768` key share contains the concatenation of an X25519 public key and an ML-KEM-768 encapsulation key (the encoding is specified in the IETF hybrid key exchange draft, now standardized).


Why offer multiple key_shares? Because the client doesn't know which group the server will choose, and offering only one means a failed match requires a HelloRetryRequest (an extra round trip). Modern clients offer the most-preferred group (post-quantum) plus a fallback (X25519).


### Step 2: ServerHello and key agreement


The server picks a cipher suite, picks a group from `supported_groups` that it has a matching key_share for, and responds:


```
ServerHello {
  legacy_version: TLSv1.2
  random: 32 random bytes
  legacy_session_id_echo: &#x3C;echoes client's legacy_session_id>
  cipher_suite: TLS_AES_256_GCM_SHA384  // for instance
  legacy_compression_method: null
  extensions: [
    supported_versions: TLSv1.3,
    key_share: {
      group: X25519MLKEM768,
      key_exchange: &#x3C;X25519 public_key + ML-KEM-768 ciphertext>
    },
  ]
}
```


Critically, the server's `key_share` for X25519MLKEM768 contains:


- The server's X25519 public key (32 bytes).
- The ML-KEM-768 *ciphertext* (1088 bytes) — the ML-KEM mechanism is "encapsulation": the server uses the client's ML-KEM-768 encapsulation key to encapsulate a fresh shared secret, producing the ciphertext that the client decapsulates with its private key.


After both sides see ServerHello, both compute the shared secret:


- The X25519 part: standard ECDH on Curve25519 → 32-byte shared secret.
- The ML-KEM part: the server already chose a shared secret during encapsulation; the client decapsulates the ciphertext with its ML-KEM private key to recover the same shared secret.
- The hybrid combines the two: `combined_secret = X25519_shared_secret || ML-KEM_shared_secret` (concatenation), and the TLS key schedule's HKDF derives the handshake keys from this combined material.


The hybrid construction's security property: the combined secret is secure if *either* the X25519 ECDH is secure *or* the ML-KEM-768 KEM is secure. If a future cryptanalysis breaks X25519 (very unlikely for classical attackers; possible for quantum), ML-KEM-768 still provides confidentiality. If a future cryptanalysis breaks ML-KEM-768 (unlikely but the algorithm is younger), X25519 still provides confidentiality against classical attackers.


The handshake keys derive from the combined secret via HKDF; subsequent handshake messages are encrypted with these keys.


### Step 3: Encrypted handshake messages


The server sends, all under handshake encryption:


```
{EncryptedExtensions}: Application-layer protocol negotiation, server_name confirmation, ECH retry config, etc.
{CertificateRequest}*: If mTLS, this asks the client to send its certificate.
{Certificate}: The server's certificate chain.
{CertificateVerify}: A signature over the handshake transcript so far, made with the server's private key. Proves the server holds the private key for the certificate's public key.
{Finished}: An HMAC over the handshake transcript, computed with a key derived from the master secret. Confirms handshake integrity.
```


The client verifies the server's certificate (chain to a trusted root, name match against SNI, expiry, revocation via OCSP stapling or CRLite), verifies the CertificateVerify signature against the transcript, and verifies the Finished MAC.


If mTLS: the client also sends `{Certificate}` and `{CertificateVerify}` and then `{Finished}`. The server verifies.


### Step 4: Application data


Both sides switch to application keys (derived from the master secret); the connection is now ready for application data.


### What about HelloRetryRequest?


If the server's `supported_groups` includes a group the client didn't offer a key_share for (e.g., the server's policy requires X25519MLKEM768 but the client only offered X25519), the server responds with `HelloRetryRequest`: "send a ClientHello with this group's key_share."


In 2026, with X25519MLKEM768 widely supported, modern clients offer it directly; HelloRetryRequest happens for legacy clients connecting to PQ-strict servers. The retry adds one round-trip, ~50-100ms on a typical connection.


## 8.3 Why Post-Quantum, and Why Now


A sufficiently large quantum computer would break X25519, ECDSA, RSA, and other classical public-key cryptography in polynomial time, via Shor's algorithm. Such a quantum computer does not exist as of 2026; estimates of when one might exist vary from "ten years" to "never" depending on who you ask, but the field's consensus has moved from "purely theoretical" to "we should prepare."


The urgency comes from **harvest-now-decrypt-later** (HNDL). An adversary can record encrypted TLS traffic today, store it, and decrypt it years later when a quantum computer becomes available. Any data whose confidentiality matters beyond the lifetime of classical cryptography — a decade or two, conservatively — is therefore at risk *today*, even though the attack happens later.


For most application traffic — session tokens, web requests, ephemeral things — HNDL doesn't matter; the data is stale long before quantum is real. For some traffic — long-lived credentials, sensitive documents transmitted over TLS, government data, long-archived backups encrypted with classical key wrap — HNDL is a present-tense threat.


The PQ migration distinguishes two cryptographic operations:


- **Key exchange** (TLS handshake). The migration to post-quantum here defeats HNDL. This is the urgent migration.
- **Signatures** (TLS server certificates, code signing, document signing). The migration here defeats *future* impersonation by a quantum-capable attacker, but the attacker doesn't gain retrospective ability to break old signatures by waiting. Less urgent; the algorithms are larger and slower; the deployment is slower.


The 2026 reality:


- **Key exchange**: X25519MLKEM768 (hybrid) is the deployed default at major browsers (Chrome enabled by default in early 2024; Firefox followed; Safari followed). Major CDNs (Cloudflare, Fastly, AWS, GCP) support it on edge. The protocol overhead is roughly +1100 bytes in the ClientHello and a comparable bump in ServerHello — not negligible but acceptable.
- **Signatures**: ML-DSA (Dilithium) and SLH-DSA (SPHINCS+) are standardized (FIPS 204, 205) but deployment in TLS certificates is slow. Web PKI is still RSA/ECDSA for now; document signing and code signing pilots are underway. Expect 2027-2028 for production-default PQ signatures in web PKI.


For the working engineer in 2026: **ensure your TLS deployments support X25519MLKEM768**; **let server certificates stay RSA/ECDSA for now**; **track ML-DSA migration timelines for code signing and document signing**.


## 8.4 Configuring TLS 1.3 with X25519MLKEM768


A naming note before the configuration: the same hybrid was widely deployed during 2023-2024 under the draft name `X25519Kyber768Draft00`; the IANA standardization in 2024 settled on `X25519MLKEM768`. Older deployment documentation and packet captures may still reference the draft name. They identify the same wire-level construction.


The configuration story depends on what's terminating TLS.


### nginx (with OpenSSL 3.x)


```
ssl_protocols TLSv1.3;
ssl_ciphers 'TLS_AES_256_GCM_SHA384:TLS_CHACHA20_POLY1305_SHA256:TLS_AES_128_GCM_SHA256';
ssl_prefer_server_ciphers off;
ssl_ecdh_curve X25519MLKEM768:X25519:secp256r1:secp384r1;
ssl_session_tickets off;  // see §8.5
```


The `ssl_ecdh_curve` directive is the supported_groups list. Listing X25519MLKEM768 first signals preference; X25519 is the fallback.


OpenSSL 3.2+ has hybrid post-quantum support; earlier versions don't. Verify with `openssl version`; upgrade if needed. The cloud distributions (Ubuntu LTS 24.04+, Debian 13+, RHEL 10+) ship recent OpenSSL.


### Envoy / Istio


```
common_tls_context:
  tls_params:
    tls_minimum_protocol_version: TLSv1_3
    tls_maximum_protocol_version: TLSv1_3
    ecdh_curves:
      - X25519MLKEM768
      - X25519
      - P-256
```


### AWS ALB / API Gateway


AWS Application Load Balancers and API Gateway accept the configuration via security policy. As of 2026, AWS offers a security policy `ELBSecurityPolicy-TLS13-1-3-PQ-2024-11` (or similar; check the current name) that enables X25519MLKEM768. Select that policy.


### Cloudflare / Fastly / CDN edges


Major CDNs have X25519MLKEM768 enabled by default in 2026. Confirm with `curl -v --tls-max 1.3 --tlsv1.3 https://yourdomain` and inspect the offered groups.


### Verifying


The simplest verification:


```
$ curl -v --tls-max 1.3 https://app.lighthouse.example 2>&#x26;1 | grep -i "kex\|curve\|group"
```


Or with `openssl s_client -connect host:443 -groups X25519MLKEM768 -trace`.


Or with Wireshark on a packet capture — read the ServerHello's `key_share.group` field.


## 8.5 Session Tickets and 0-RTT


TLS 1.3 supports two resumption mechanisms:


- **Session tickets**: the server issues an opaque ticket after the initial handshake. The client presents the ticket on the next connection; the server can resume the session without re-doing the full handshake. Saves CPU.
- **0-RTT**: the client sends application data in the first round-trip, encrypted with keys derived from the resumed session. The server processes it before completing the handshake.


0-RTT has security tradeoffs:


- **Replay**: 0-RTT data can be replayed by an attacker who captures the connection. The server cannot tell on first read whether this is a fresh request or a replay. Idempotent requests (GETs) are safe; state-changing requests are not. The browser SHOULD restrict 0-RTT to safe-by-default methods, but applications should treat 0-RTT data as replayable and validate accordingly.
- **Forward secrecy**: 0-RTT data is encrypted with keys derived from the resumption secret, not from fresh DHE. If the resumption secret is compromised later, 0-RTT data from the past is retroactively decryptable. The normal post-handshake data has forward secrecy from the fresh DHE; 0-RTT does not.


For Lighthouse and most applications: **disable 0-RTT** unless you have a specific use case (CDN edge serving static cacheable content with idempotent semantics). The CPU savings from 0-RTT are small; the security cost is non-trivial.


Session tickets in nginx: `ssl_session_tickets on` or `off`. With tickets, rotate the ticket-encryption key frequently (Cloudflare's `cf_ticket_keys`-style rotation). Without tickets, sessions can still be resumed via session IDs but at higher cost.


## 8.6 Binding Workflow #3 — A TLS Handshake Trace through X25519MLKEM768


Dmitri at Concord is deploying TLS 1.3 with X25519MLKEM768 on the edge load balancer for Concord's customer-facing application. The deployment is verified by capturing a real handshake with Wireshark and walking it field-by-field. This is the workflow he runs and that he encourages his team to run on every PQ-relevant deployment.


### Setup


- Capture environment: a test laptop running Wireshark; a curl-based client configured to support X25519MLKEM768 (curl 8.4+ with a PQ-aware OpenSSL); Concord's load balancer behind a public IP.
- Filter: `tcp.port == 443 &#x26;&#x26; tls.handshake`.


### The trace


Dmitri runs:


```
$ curl -v --tls-max 1.3 --tlsv1.3 \
  --curves X25519MLKEM768:X25519 \
  https://app.concord.example/health
```


Wireshark captures eight TLS packets in the handshake (compressed for brevity):


**Packet 1 — Client TCP SYN. Standard TCP.**


**Packet 2 — Server SYN-ACK. Standard TCP.**


**Packet 3 — Client ACK. Standard TCP.**


**Packet 4 — Client → Server, TLS ClientHello.**


Fields of interest (Wireshark display):


```
TLSv1.2 Record Layer: Handshake Protocol: Client Hello
  Content Type: Handshake (22)
  Version: TLS 1.2 (legacy)
  Length: 1856
  Handshake Type: Client Hello (1)
  Length: 1852
  Version: TLS 1.2 (legacy)
  Random: &#x3C;32 bytes>
  Session ID Length: 32
  Session ID: &#x3C;32 bytes>
  Cipher Suites Length: 8
  Cipher Suites: TLS_AES_256_GCM_SHA384, TLS_CHACHA20_POLY1305_SHA256, TLS_AES_128_GCM_SHA256, TLS_EMPTY_RENEGOTIATION_INFO_SCSV
  Compression Methods: null
  Extensions Length: 1759
  Extension: server_name (server_name=app.concord.example)
  Extension: supported_versions (supported_versions=TLS 1.3)
  Extension: supported_groups (groups=X25519MLKEM768, X25519)
  Extension: key_share
    Key Share Entry: Group: X25519MLKEM768 (0x6399), Key Exchange Length: 1216
    Key Share Entry: Group: x25519, Key Exchange Length: 32
  Extension: signature_algorithms (signature_algorithms=ecdsa_secp256r1_sha256, rsa_pss_rsae_sha256, ed25519, rsa_pkcs1_sha256, ...)
  Extension: application_layer_protocol_negotiation (h2, http/1.1)
  Extension: psk_key_exchange_modes (psk_dhe_ke)
```


The notable fields:


- ClientHello is 1856 bytes — substantially larger than a pre-PQ ClientHello (~500 bytes). The bulk is in the X25519MLKEM768 key_share, which is 1216 bytes (an ML-KEM-768 encapsulation key plus an X25519 public key).
- The `supported_groups` lists X25519MLKEM768 first, expressing client preference.
- The `key_share` provides material for both X25519MLKEM768 and X25519, so the server can choose either without an HRR.


**Packet 5 — Server → Client, TLS ServerHello.**


```
TLSv1.3 Record Layer: Handshake Protocol: Server Hello
  Version: TLS 1.2 (legacy)
  Length: 1166
  Handshake Type: Server Hello (2)
  Length: 1162
  Version: TLS 1.2 (legacy)
  Random: &#x3C;32 bytes>
  Session ID Length: 32
  Session ID: &#x3C;32 bytes>
  Cipher Suite: TLS_AES_256_GCM_SHA384
  Compression Method: null
  Extensions Length: 1095
  Extension: supported_versions (selected_version=TLS 1.3)
  Extension: key_share
    Key Share Entry: Group: X25519MLKEM768 (0x6399), Key Exchange Length: 1088
```


The server chose X25519MLKEM768. The ML-KEM-768 ciphertext (1088 bytes) plus an X25519 public key (32 bytes; encoded together in the key_exchange field — the exact encoding is per the IETF hybrid spec). Total handshake bandwidth so far: ~3 KB, of which ~2.3 KB is the PQ overhead.


**Packet 6 — Server → Client, encrypted handshake.** Wireshark shows `Application Data` here because the records are now encrypted; with the master secret (extracted from the OS or from `SSLKEYLOGFILE`), Wireshark decrypts to:


```
Handshake: EncryptedExtensions
Handshake: Certificate  (the server's cert chain)
Handshake: CertificateVerify  (signature: ecdsa_secp256r1_sha256 over transcript)
Handshake: Finished  (HMAC over transcript)
```


Note: the server's signature is *not* post-quantum (ecdsa_secp256r1_sha256). The PQ defense at this stage is the key exchange (X25519MLKEM768); the signature scheme stays classical until PQ signature deployment matures (§8.3).


**Packet 7 — Client → Server, Finished + application data.**


```
Handshake: Finished
Application Data: &#x3C;the encrypted GET /health request>
```


**Packet 8 — Server → Client, response.**


```
Application Data: &#x3C;encrypted HTTP/2 response>
```


### What Dmitri checks


After the trace, Dmitri verifies:


1. **The selected group is X25519MLKEM768.** Confirmed in ServerHello.
2. **The cipher suite is one of the three TLS 1.3 mandatory.** Confirmed: TLS_AES_256_GCM_SHA384.
3. **The certificate is valid and chain-of-trust verifies.** Confirmed via curl's `--verbose` output and external CT log check.
4. **No legacy renegotiation extension flapping.** Confirmed.
5. **HSTS, OCSP stapling, ALPN behavior are sane.** Verified separately.


He also runs `nmap --script ssl-enum-ciphers -p 443 app.concord.example` for an independent enumeration of supported groups and ciphers, confirming X25519MLKEM768 is in the offered list.


### The bandwidth question


The 2.3 KB of PQ overhead per handshake adds up. On a busy load balancer doing tens of thousands of handshakes per second, the bandwidth cost is real. Dmitri's CDN telemetry shows the cost is roughly 1% of total egress traffic — acceptable. He notes that session resumption (when enabled) skips the full handshake on subsequent connections, amortizing the PQ overhead.


Dmitri's deployment runbook for the next service (Concord has dozens of TLS endpoints): "verify with Wireshark for the first deploy of any PQ-relevant endpoint; subsequent endpoints can rely on the platform configuration, with periodic spot-checks."


This is Binding Workflow #3: a TLS handshake trace, examined field-by-field, that grounds the engineer's mental model in the actual wire format.


## 8.7 Certificate Transparency, OCSP, CRLite


Beyond the handshake itself, the deployed PKI has its own discipline.


### Certificate Transparency (CT)


CT requires every public CA-issued certificate to be logged to a public, append-only log. Browsers reject certificates that are not in at least two CT logs. The system surfaces mis-issued certificates: if a CA issues a cert for your domain to an attacker, the cert appears in CT logs and you can detect it.


Monitoring: tools like `crt.sh`, Cloudflare's CT monitor, and Let's Encrypt's monitoring services watch CT logs for certificates issued for your domain. Set up alerts.


### OCSP and OCSP stapling


OCSP (Online Certificate Status Protocol) lets clients check whether a certificate has been revoked. Direct OCSP queries from clients have privacy issues (the CA learns which sites the user is visiting) and reliability issues (OCSP responders go down).


**OCSP stapling** has the server periodically fetch a fresh OCSP response from the CA, sign it (the CA's signature, not the server's), and include it in the TLS handshake. The client gets revocation status without making its own OCSP query.


Configure stapling at the server: nginx's `ssl_stapling on; ssl_stapling_verify on;`. The server caches the stapled response and refreshes periodically.


### CRLite and modern revocation distribution


CRLite is a compact distribution of certificate revocation status that browsers download periodically, so the client checks revocation locally without OCSP per-connection. Firefox uses CRLite; Chrome has its own version (CRLSets). For server operators, no action; for browser vendors, this is the modern revocation story.


The implication for application engineers: assume revocation is *eventually consistent*. A revoked certificate may keep working for hours-to-days as caches expire. For critical revocations (a private key compromised), use the *short-lived certificate* approach: issue certs with very short validity (days, not months), so the *expiration*, not the revocation, bounds the damage window. Let's Encrypt and ZeroSSL offer short-lived certs (in 2026, 90-day defaults are common, and 7-day certs are in pilots).


## 8.8 mTLS in the Mesh — Preview of Chapter 11


For service-to-service communication (Chapter 11 will go deep), mTLS extends TLS 1.3 with client certificates: the server requests a certificate from the client; the client provides one; both sides authenticate each other.


The complications are operational, not protocol:


- **Certificate distribution**: every workload needs a cert with its identity. Manual provisioning doesn't scale; SPIFFE/SPIRE (Chapter 11) automates.
- **Certificate rotation**: short-lived certs (hours to days) limit blast radius but require automation.
- **Trust roots**: each side must trust the other's CA. Cluster-internal CA versus external CA decisions.


In 2026, mTLS in a service mesh (Istio, Linkerd, Consul Connect, Cilium with cluster mesh) uses TLS 1.3 with X25519MLKEM768 (or X25519, depending on platform) and short-lived SVIDs (SPIFFE Verifiable Identity Documents). Chapter 11 walks the implementation.


## 8.9 What Goes Wrong in Practice


Common deployment failures Yara and Dmitri catch in 2026:


- **TLS 1.2 still allowed in supposed-TLS-1.3-only environments.** Configuration drift, often. The `ssl_protocols TLSv1.3;` directive is missing.
- **Legacy ciphersuites enabled.** Compatibility flags from years ago leave RC4, 3DES, or CBC-mode suites enabled. Run `testssl.sh` periodically to detect.
- **No post-quantum support.** The OpenSSL version is too old, or the configuration didn't list X25519MLKEM768 in `ssl_ecdh_curve`. Especially common on long-lived bastion hosts and unmanaged internal services.
- **Certificate expiry.** The single most-common TLS failure. Build certificate-expiry monitoring; alert with sufficient lead time. The big incidents of 2020-2024 have made this a standard part of every platform team's runbook.
- **OCSP responder failures.** When OCSP stapling fails to refresh, the certificate is served without a stapled response, and clients fall back to direct OCSP (or fail). Monitor stapling success rates.
- **HSTS misconfiguration.** Too-long `max-age` set during initial rollout, then a need to downgrade for testing — the browser refuses to downgrade for the duration of the max-age. Test HSTS rollouts carefully; use shorter max-age initially, then ratchet up to the long value (and preload) only when confident.
- **Mixed-content in pages.** A page loaded over HTTPS includes a script or image over HTTP. Modern browsers block; configuration error or legacy resource.
- **Cipher suite ordering ignored.** The server's preference list isn't applied because `ssl_prefer_server_ciphers off`. In TLS 1.3, client preference governs (since the suites are uniformly safe); in TLS 1.2 this still matters.


The general advice: **run testssl.sh or similar on every public-facing endpoint quarterly**; treat the output as a hygiene check; track and fix findings.


## 8.10 Exercises


### Concept Check


**Q1.** What changes in TLS 1.3 compared to TLS 1.2, at the security level?


**Answer:** TLS 1.3 removed weak primitives (no RC4, no CBC ciphers, no RSA key transport, no SHA-1 in TLS internals, no compression), reduced the handshake to 1-RTT, encrypted most of the handshake (the certificate is now confidential against passive observers), and simplified the negotiation surface (cipher suites are now AEAD-only; key exchange and signature are separate negotiations). The result is fewer footguns, fewer protocol-downgrade attacks, less identifying information leaked to passive observers, and a faster handshake. The TLS 1.3 ciphersuite list is short and uniformly safe; the TLS 1.2 list had many footguns the operator had to know to disable.


**Q2.** What is "harvest-now-decrypt-later," and why does it make post-quantum key exchange urgent today?


**Answer:** Harvest-now-decrypt-later is an adversary strategy: capture encrypted traffic today, archive it, and decrypt it years later when a quantum computer (or other future cryptanalytic capability) becomes available. Because the *attack* happens later but the *capture* happens now, any TLS-protected data whose confidentiality matters beyond the lifetime of classical cryptography is at risk today. Post-quantum key exchange (X25519MLKEM768 in 2026) defeats HNDL by ensuring that the shared secret derived from the handshake is secure against quantum attacks; the attacker who captures the handshake cannot derive the session key even with a future quantum computer. Server-certificate signatures are less urgent (an attacker with a future quantum computer can impersonate sites going forward, but cannot retroactively impersonate past sessions); that's why PQ signatures lag PQ key exchange in deployment.


**Q3.** Why is the hybrid (X25519 + ML-KEM-768) construction preferable to ML-KEM-768 alone?


**Answer:** The hybrid construction's combined shared secret is secure if *either* X25519 (classical) is secure *or* ML-KEM-768 (post-quantum) is secure. X25519 has thirty years of cryptanalysis behind it and is well-trusted against classical attackers; ML-KEM is comparatively younger and, while extensively analyzed, has less cryptanalysis history. If a future weakness in ML-KEM is discovered, the hybrid still provides classical security via X25519. If a future quantum attack on X25519 is realized, the hybrid still provides quantum security via ML-KEM. The bandwidth and CPU costs are small compared to the safety margin. The hybrid construction is the conservative choice during the PQ transition; once ML-KEM has enough deployment-years and cryptanalysis behind it (likely 2030+), pure ML-KEM may become acceptable.


**Q4.** Why disable 0-RTT for most applications?


**Answer:** 0-RTT lets the client send application data in the first round-trip (encrypted with keys derived from a resumption secret), saving latency. The tradeoffs: (1) 0-RTT data is replayable — an attacker who captures the connection can re-send the 0-RTT payload, and the server cannot tell on first read whether it's fresh or replayed. (2) 0-RTT lacks forward secrecy — keys derive from the resumption secret rather than from a fresh DHE, so a future compromise of the resumption secret retroactively exposes 0-RTT data. For most applications, the latency savings (~50-100ms on a single round trip) are not worth the replay and forward-secrecy costs. Use 0-RTT only for genuinely idempotent, low-sensitivity requests where you've thought about replay (e.g., a CDN serving static cacheable content).


### Application Problems


**Q1.** Dmitri runs `testssl.sh app.concord.example` and finds the endpoint negotiates TLS 1.2 instead of TLS 1.3 for some clients. Walk through the diagnostic steps and the likely causes.


Hint
Check the server config, then the client capabilities, then any middleboxes (WAF, CDN, F5) in between.


**Answer:** Step 1: confirm the server's stated configuration. Read the nginx (or equivalent) config; look for `ssl_protocols`. If it lists `TLSv1.2 TLSv1.3`, the server accepts both. If `TLSv1.3` only, the server should refuse 1.2 — but a middlebox might intercept. Step 2: confirm the OpenSSL version supports 1.3. `openssl version` — OpenSSL 1.1.1+ supports TLS 1.3; older versions don't. If the server's OpenSSL is too old, even `ssl_protocols TLSv1.3;` will fail (or silently degrade). Step 3: check for middlebox interception. If there's a WAF, CDN, or load balancer in front, the connection from the public client might terminate at the middlebox (which may advertise TLS 1.2-only) and re-originate to the backend at TLS 1.3. Inspect the middlebox configuration. Step 4: check the client capabilities. Older clients (Windows 7 era, legacy Java, IoT devices) may not support TLS 1.3 at all; they connect with TLS 1.2 if the server accepts it. The fix depends on the cause: upgrade the middlebox configuration, upgrade the server's OpenSSL, or deliberately deprecate the legacy clients (and accept that they cannot connect). Document the deprecation policy.


**Q2.** Lighthouse uses Let's Encrypt for its main domain certificates. Yara is considering switching to ZeroSSL or BuyPass for cert diversity. From a security-engineering perspective (not a cost or convenience perspective), what considerations matter? When is multi-CA diversity worth the operational complexity, and when isn't it?


**Answer:** Considerations:


- **Single-CA outage risk.** If Let's Encrypt has an outage or a forced revocation event affecting many certs, your fleet renews and may temporarily fail. Multi-CA support gives you a failover.
- **Single-CA compromise risk.** A breach at the CA (with subsequent root key compromise) is rare but catastrophic if it happens. Multi-CA distribution reduces the blast radius — though browsers can distrust an entire CA quickly, so the value is limited.
- **Operational complexity.** Multi-CA means managing two issuance pipelines, two trust establishments, two monitoring stories. Cert renewal automation gets more complex.
- **CT and revocation monitoring still apply uniformly** — monitoring `crt.sh` for your domain catches mis-issuance regardless of which CA issued.
- **Cost and time of incident response.** If Let's Encrypt has an outage on the day your certs need renewal, do you have a documented runbook to switch to ZeroSSL within hours? Practiced occasionally?


When worth it: high-availability requirements where a single-CA outage cannot be tolerated; regulated environments where CA-diversity is required by policy. When not worth it: most applications, where Let's Encrypt's track record and the cost of complexity outweighs the marginal resilience gain. Lighthouse's case: probably not worth multi-CA unless they're scaling to a tier of business-criticality that demands it. The right operational hardening is automated renewal, monitoring, and a documented manual failover process — not necessarily an active multi-CA pipeline.


**Q3.** Concord is preparing to enable mTLS across its internal service mesh (preview of Chapter 11). They have ~200 services, ~600 instances. Walk through what TLS-protocol-specific decisions they need to make for the mesh — not the identity decisions (Chapter 11), just the protocol decisions.


**Answer:** Protocol decisions:


- **TLS 1.3 only.** No reason to allow TLS 1.2 in a greenfield mesh; all services are under Concord's control.
- **Cipher suites: all three TLS 1.3 mandatory.** Let clients choose; modern Go and Java pick AES-256-GCM by default.
- **Key exchange groups: X25519MLKEM768 first, X25519 fallback.** Internal mesh traffic is less likely to be a HNDL target (the data is encrypted again at storage; the wire is internal), but the cost of PQ is small and the discipline is consistent. Plus, the mesh handles long-running connections where session-key longevity matters.
- **Server name handling.** Each service has its own SVID (SPIFFE identity); SNI may carry the service name for routing. The mesh's CA establishes trust.
- **Session resumption.** Worth enabling for connections that are short-lived and bursty (HTTP-like RPC); disable 0-RTT for the replay reasons above.
- **Cert lifetime.** Short — hours, not days. SPIFFE's SVIDs default to ~1-hour validity with auto-renewal. This limits blast radius if a key is exfiltrated.
- **Connection reuse.** Long-lived TCP connections with TLS amortize handshake cost; configure max idle and rotate periodically (every hour, say) to refresh keys.
- **OCSP / revocation.** Internal CA, internal revocation; the mesh's control plane handles. Don't try to use public OCSP responders for internal traffic.
- **Audit logging.** Each TLS handshake's metadata (client identity, server identity, cipher chosen, group chosen, timestamp) is a useful audit event; the mesh's control plane logs these for Chapter 25.


This is what the Chapter 11 implementation will compose on top of: TLS 1.3 + PQ key exchange + short-lived SVIDs + mesh-level CA + structured audit.


### Think Deeper


**Q1.** §8.3 named the urgency of post-quantum key exchange (HNDL) and the lesser urgency of post-quantum signatures. Push on this: is there a category of *signature* where PQ deployment is genuinely urgent today? Reason carefully about long-lived signatures.


**Discussion:** Yes — long-lived signatures whose validity must persist for decades. Examples: (a) **Government identity documents.** Passports, national IDs with cryptographic signatures must remain verifiable for the document's validity period (often ten years). If the signature is RSA-2048 today and a quantum computer arrives in 2035, the signature becomes forgeable; the document becomes unreliable. Some governments are piloting PQ signatures for identity documents. (b) **Long-lived code-signing certificates.** A 2026 signed binary that should remain trustworthy in 2040 should not be signed with classical cryptography alone; hybrid signatures (an RSA signature + an ML-DSA signature, both verifying) are a path. (c) **Notarization and timestamping.** A signed timestamp claiming "this document existed at time T" must remain unforgeable indefinitely; long-lived notarization services are starting to use hybrid signatures. (d) **Software-update mechanisms** whose root-of-trust signing keys persist across product lifetimes. The pattern: any signature whose validity period extends past the expected timeline of practical quantum computers is in scope. For most application engineers, this means: track which of your signing operations is long-lived versus short-lived, and prioritize PQ migration for the long-lived ones. Short-lived signatures (TLS server certs valid 90 days; API request signatures valid minutes) can stay classical without quantum risk.


**Q2.** §8.5's recommendation to disable 0-RTT is conservative. Push: are there application architectures where 0-RTT *is* the right call, beyond the CDN case? What does the safety analysis look like in such a case?


**Discussion:** Mostly limited cases. (a) **API endpoints that are explicitly idempotent and don't carry side effects.** A health check, a read-only data fetch with a cacheable response. The replay safety is acceptable because replay is functionally a no-op. (b) **Edge-cached content.** CDN edges serving static content with idempotent semantics. 0-RTT lets the client get cached content with one less round-trip; replay is harmless because the response is the same. (c) **Latency-critical applications where 50-100ms matters.** Real-time gaming, financial trading, some audio/video; but in those cases, the application typically uses long-lived connections anyway and amortizes the handshake. The safety analysis for enabling 0-RTT: (i) identify which endpoints are 0-RTT-acceptable (must be idempotent, must not carry state-changing semantics); (ii) configure the server to accept 0-RTT only for those endpoints (e.g., via path-based 0-RTT routing in modern servers); (iii) monitor for replay anomalies (the same exact request multiple times from the same source — could be legitimate retry or could be replay attack); (iv) document the trade-off so future engineers know why 0-RTT is enabled and what assumptions hold. The honest framing: 0-RTT's complexity is high relative to its benefit for most applications; it's a feature reserved for cases where the latency gain is measurable and the safety analysis is reviewed.


**Q3.** §8.7 mentioned "short-lived certificates" (days instead of months) as a hardening pattern. Engineering tradeoffs: short certs reduce blast radius but increase operational complexity. Where would you draw the line in 2026, and what infrastructure investments would you make for a 7-day-cert world?


**Discussion:** The case for short certs: a 7-day cert means a private-key compromise has a 7-day worst-case exposure (modulo revocation, which is unreliable). For public-facing endpoints, this is a meaningful hardening — eliminates the long tail of "we issued this 90 days ago, the private key was compromised 60 days ago, and we won't notice for another 30." The case against: every cert renewal is a potential failure point. Automation has to be rock-solid; the renewal pipeline must be observable; failures must page someone. Multiply by the number of endpoints, the complexity scales. The infrastructure investments: (a) **Fully automated renewal** with no human steps (cert-manager in Kubernetes; certbot with auto-renewal; AWS ACM with its automated lifecycle). (b) **Monitoring of cert expiry** at the application level, not just at issuance — every endpoint reports its cert's `notAfter` to the metrics system; alerts fire if any cert is within 24 hours of expiry. (c) **Pre-staging** of next certs — at day 4 of a 7-day cert, the next cert is already issued and stored; on day 7, the cutover is instantaneous. (d) **Graceful degradation paths** if the issuance pipeline fails — a fallback cert (perhaps long-lived but with restricted use) the system can switch to. (e) **Practiced incident response** for a key-compromise: cert revocation, key rotation, application redeploy with the new cert, monitoring confirmation. In 2026, 90-day certs are routine; 7-day-cert pilots are running at large operators; the trend over the decade is toward shorter and shorter validity periods, on the principle that "validity period is the only revocation that works reliably."


## Chapter Summary


This chapter walked TLS 1.3 with enough detail for the working engineer to debug a handshake, configure a deployment, and reason about cryptographic choices. The 2026 reality: TLS 1.3 is the floor, **X25519MLKEM768 hybrid post-quantum key exchange is the production default**, and harvest-now-decrypt-later is no longer hypothetical for data whose confidentiality matters beyond a decade.


**Binding Workflow #3** — the handshake trace Dmitri runs with Wireshark — is the deliberate slowdown that turns abstract protocol knowledge into operational confidence. The first time you do it on a real deployment is the moment "TLS 1.3 with PQ" stops being a documentation phrase and becomes a thing you've seen happen.


PQ signatures are the next migration, less urgent today, increasingly important in 2027-2028 as standards mature and deployment patterns settle. Track the timeline; deploy hybrid signatures for any long-lived signing operation now.


The chapter closed Lighthouse's and Concord's TLS posture. The encrypted transport established here is the assumption every later chapter builds on: identity and authentication, authorization, workload identity all take "the wire is secure" as given.

© Socratopia — socratopia.app← PreviousCryptography Engineers Must KnowNext →Passkeys, WebAuthn, FIDO2•*Let's pop open Wireshark together on something you actually run, follow Dmitri's trace field by field, and check whether the PQ key share is really on the wire — the first time you see it, it stops being a doc phrase.

Download FreeSocratopia · No reading required · No language barrier