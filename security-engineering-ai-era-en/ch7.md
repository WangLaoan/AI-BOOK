# Chapter 7: Cryptography Engineers Must Know


Dmitri Volkov, the staff security engineer at Concord, kept on his office whiteboard for years a single sentence: *Don't roll your own crypto.* The sentence is correct and inadequate. Correct, because the failure mode of self-implemented cryptography is severe — subtle bugs in modular arithmetic, in nonce handling, in side-channel resistance, in protocol composition produce systems that look fine and that an attacker breaks in an afternoon. Inadequate, because *not rolling your own* is not the same as *not making cryptographic decisions*. The working engineer in 2026 makes cryptographic decisions every week: which library, which primitive, which mode, which key-management strategy, which password-hashing algorithm, which migration timeline. The decisions compose into the system's cryptographic posture.


This chapter is the working catalog. It covers the primitives an engineer must know without reimplementing: AEAD (the only acceptable symmetric encryption shape in 2026), the modern signature schemes, key-derivation functions, password hashing, key hierarchies, and the working library choices. It is deliberately short on number theory — Chapter 8 picks up TLS 1.3 and the post-quantum migration where cryptographic *deployment* meets cryptographic *engineering*. Both chapters together teach what an engineer must know to use cryptography correctly without becoming a cryptographer.


It also closes out **Thread C Lie #1**, plausible-but-wrong crypto API usage. Almost every entry in this chapter has a corresponding flavor of Lie #1; we name them explicitly so the diagnostic survives translation across languages and stacks.


## 7.1 The Working Rule: Use Constructions, Not Primitives


The 2026 working rule:


> Use the highest-level cryptographic construction your task allows. If your task is "encrypt this data," use AEAD. If your task is "authenticate this user's password," use a password-hashing library (Argon2id, scrypt). If your task is "make this session secure," use TLS. If your task is "sign this message," use a high-level signature library (libsodium, age, NaCl). Reach for raw primitives (AES blocks, raw HMAC, SHA-256 directly, modular exponentiation) only when no higher construction fits — and even then, prefer a vetted library that wraps the primitive in a safe API.


The rule is older than 2026; the urgency is recalibrated. An LLM that ships AES-CTR code with a fixed IV is producing Lie #1 in a way the human-written code from a hurried engineer in 2014 also was. The defense is the same: don't be the engineer who reaches for the primitive. Don't accept LLM-generated code that does.


The rest of this chapter is the catalog of which constructions to use for which tasks.


## 7.2 Authenticated Encryption (AEAD): The Only Symmetric Encryption


Symmetric encryption (same key for encrypt and decrypt) is the workhorse of cryptography. The classical primitive is a *block cipher*: AES, mostly. AES alone produces 128-bit blocks of ciphertext from 128-bit blocks of plaintext under a 128-, 192-, or 256-bit key. Encrypting more than one block requires a *mode*: ECB (don't), CBC, CTR, GCM, etc. Each mode has properties.


AEAD (Authenticated Encryption with Associated Data) is the *only* mode shape an engineer should reach for in 2026. AEAD takes a key, a nonce, a plaintext, and optionally some *associated data* (a header, metadata) and produces a ciphertext plus an authentication tag. The tag binds the ciphertext and the associated data; any tampering with either is detected at decrypt time.


The two AEAD constructions in routine use:


- **AES-GCM** (Galois/Counter Mode). The default. Fast on hardware that has AES-NI (every modern CPU). 256-bit keys, 96-bit nonces, 128-bit tags. **Nonce reuse is catastrophic**: if you ever encrypt two different messages with the same key + nonce, the attacker can recover the XOR of the plaintexts and forge messages. This is the most-common Lie #1 flavor: AES-GCM with a fixed or sequential-but-resettable nonce.
- **ChaCha20-Poly1305**. Designed by Daniel J. Bernstein. Faster than AES-GCM on hardware without AES-NI (ARM mobile devices), constant-time without special instructions. 256-bit keys, 96-bit nonces. Same nonce-reuse caveat.


Choose AES-GCM if your platform has AES-NI (essentially every server CPU); ChaCha20-Poly1305 if it doesn't or if you want a single algorithm across all platforms.


### Nonce discipline


Nonce reuse is the recurring catastrophe in AEAD. The defense:


- **Random nonces**: generate a 96-bit random nonce per message. Collision probability after `N` messages is ~`N²/2^96`; for sane message volumes (under `2^32` messages per key), collisions are negligible.
- **Counter nonces**: maintain a counter; increment per message; never reset. Requires reliable state across encrypts (a problem in distributed systems).
- **AES-GCM-SIV** or **XChaCha20-Poly1305**: variants that are *misuse-resistant*; nonce reuse is no longer catastrophic. Recommended where nonce management is hard.


For most applications: use AES-GCM with random nonces, generated from a strong RNG (`crypto/rand` in Go, `secrets.token_bytes(12)` in Python). Don't write nonce-counter logic by hand.


### Lie #1: AEAD flavors


The LLM-distinctive failures in this category:


- AES-GCM with a hardcoded IV (e.g., `iv = bytes(12)`, all zeros)
- AES-GCM with the IV in a class field, reused across encrypt calls
- AES-CBC (a non-AEAD mode) without an HMAC: encrypted but unauthenticated; chosen-ciphertext attacks decrypt
- AES-ECB: never use ECB; it leaks plaintext block patterns
- Using the same key for encryption *and* signing or *and* MAC


Diagnostic: the call site uses `AES-GCM` (good) with a static or short-lifetime IV (bad). Or it uses any cipher mode whose name is not in {GCM, GCM-SIV, CCM, ChaCha20-Poly1305, XChaCha20-Poly1305} and is not wrapped in a higher construction.


### What to do when AEAD isn't enough


Some tasks need more than per-message AEAD:


- **Streaming encryption** of files larger than a single message. Use a streaming AEAD construction (the `cryptography` library's Fernet, `age`'s file format, NaCl's `crypto_stream`). Don't roll your own chunking.
- **Encrypted database columns** where many records share a key. Use envelope encryption (§7.5) and a per-record nonce; or use a database that does this for you (most cloud DBs offer field-level encryption with KMS-managed keys).
- **Encrypt-then-MAC composition** when you must use an unauthenticated cipher. Almost never the right answer in 2026; if you find yourself reaching for this, reach for AEAD first.


## 7.3 Key Derivation and Hashing


### Cryptographic hash functions


A cryptographic hash function takes arbitrary input and produces fixed-length output with three properties: preimage resistance (hard to find input given output), second-preimage resistance (hard to find another input matching a given output), and collision resistance (hard to find any two inputs matching).


The working choices in 2026:


- **SHA-256** (and SHA-512). The standard. Use it.
- **SHA-3** (Keccak-based). Newer NIST standard; functionally equivalent.
- **BLAKE2** and **BLAKE3**. Faster than SHA-256 on modern CPUs; same security properties. BLAKE3 is the 2026 high-performance choice.
- **MD5**: broken; do not use.
- **SHA-1**: broken (collisions); do not use for new applications; remove from legacy systems.


Hash functions alone are *not password storage*. See §7.4.


### Message Authentication Codes (MAC)


A MAC takes a key and a message and produces a tag that proves the holder of the key produced the message. The standard primitive: **HMAC** with SHA-256 or BLAKE2.


```
import hmac, hashlib

tag = hmac.new(key, message, hashlib.sha256).digest()
```


HMAC is used:


- To authenticate cookies (signed-cookie patterns), session tokens, share tokens.
- To verify webhook signatures (HMAC of the payload with a shared secret).
- As a building block for higher constructions (PBKDF2, HKDF, TLS).


Pitfalls:


- **Don't use raw SHA-256 of `key + message`** as a MAC: vulnerable to length-extension attacks. Use HMAC.
- **Don't use a short or low-entropy key**. HMAC with a 16-byte random key is fine; HMAC with a 5-character user-typed password is not.
- **Don't compare MACs with `==`** in some languages: timing-leak risk. Use a constant-time comparison (`hmac.compare_digest` in Python, `subtle.ConstantTimeCompare` in Go).


### Key derivation functions (KDF)


A KDF takes a secret (often low-entropy) and derives one or more cryptographic keys from it. Two flavors:


- **Password-based KDF** (slow, memory-hard): derives a key from a password. Used for password storage and key derivation from passphrases. See §7.4.
- **Extract-then-expand KDF**: derives one or more keys from a high-entropy input (e.g., a shared secret from key exchange). The standard is **HKDF** (HMAC-based KDF, RFC 5869).


```
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes

hkdf = HKDF(algorithm=hashes.SHA256(), length=32, salt=salt, info=b"app:lighthouse:session-key:v1")
derived_key = hkdf.derive(shared_secret)
```


HKDF is used inside TLS, OIDC token-binding, mTLS handshakes, and any time you need to turn one secret into many domain-separated keys. The `info` parameter is a *domain separator*: different `info` strings produce different keys from the same input. Always use a unique `info` per use case.


## 7.4 Password Hashing


Storing user passwords is one of the most common cryptographic tasks. It is also one of the most-historically-mis-implemented. The discipline is now well-settled.


The 2026 default: **Argon2id** with parameters tuned for your hardware (target ~250-500ms per hash on the server).


```
from argon2 import PasswordHasher

ph = PasswordHasher(time_cost=3, memory_cost=64*1024, parallelism=4)
hash = ph.hash("the user's password")

# To verify:
try:
    ph.verify(hash, "the candidate password")
    # success
except VerifyMismatchError:
    # mismatch
```


The library handles salting (a per-hash random salt is embedded in the output), the work parameters are stored in the hash string, and re-hashing on parameter upgrade is built in.


Acceptable alternatives:


- **scrypt** — older memory-hard function; still solid. Argon2id is the standard recommendation as of 2026.
- **bcrypt** — older still, not memory-hard, but widely-deployed. Acceptable for legacy systems; new deployments should use Argon2id.


Never acceptable:


- **PBKDF2** alone with low iteration counts. PBKDF2 was the 2010s standard; iteration counts in the hundreds of thousands made it viable, but it is not memory-hard and falls to GPU/ASIC attacks. If you have legacy PBKDF2, plan migration.
- **SHA-256 or SHA-512** of the password (with or without a salt). Fast hash, GPU-friendly, no work factor. This is Lie #1 password-storage flavor.
- **MD5 or SHA-1** of the password. Broken twice over.
- **Encrypting the password** with a reversible cipher. Storing encrypted passwords means the key holds the kingdom; the attacker who gets the database also typically gets the key.


### The breached-password lookup


Independent of how you hash: when a user sets a password, check it against a breached-password corpus (HIBP's k-anonymity API, or a similar service, or a self-hosted list). Reject passwords that appear in known breaches. This is the cheapest, most-impactful password-security control to add to a new application; Yara's audit in §3.11 found Lighthouse was missing it (MEDIUM-5).


## 7.5 Key Hierarchies and Envelope Encryption


Real applications don't have *one* key. They have hundreds: per-tenant data-encryption keys, per-record DEKs, per-session keys, signing keys, signing keys' backups, key-encryption keys for the DEKs, root keys in the KMS. Organizing them into a hierarchy is what keeps the system manageable.


The canonical pattern: **envelope encryption**.


- A *Data Encryption Key* (DEK) encrypts the data. Often a fresh AES-256 key per record or per file.
- A *Key Encryption Key* (KEK) encrypts the DEK. The KEK lives in a KMS (AWS KMS, GCP KMS, Azure Key Vault, HashiCorp Vault).
- The encrypted-DEK is stored alongside the encrypted-data; the KEK never leaves the KMS.


To encrypt a record:


1. Generate a fresh DEK.
2. Encrypt the record with the DEK (AEAD).
3. Send the DEK to the KMS; ask the KMS to encrypt it under the KEK.
4. Store (encrypted-record, encrypted-DEK) in the database.
5. Discard the plaintext DEK from memory.


To decrypt:


1. Read (encrypted-record, encrypted-DEK).
2. Send encrypted-DEK to the KMS; ask the KMS to decrypt it under the KEK.
3. Decrypt the record with the plaintext DEK.
4. Discard the DEK.


Why this pattern:


- Per-record DEKs limit blast radius: a leaked DEK exposes one record, not the whole database.
- The KEK never leaves the KMS, where it's hardware-protected (HSM-backed).
- Key rotation: re-wrap DEKs under a new KEK in the KMS (the KMS supports this directly); the data doesn't need to be re-encrypted.
- Auditability: every KMS call is logged; you have a record of every encrypt/decrypt operation.


Variants:


- **Field-level**: a DEK per database field per record. Maximum granularity; useful for very-sensitive fields (SSNs, payment data).
- **Tenant-level**: one DEK per tenant. Acceptable for many multi-tenant SaaS. Lighthouse uses tenant-level for policy documents.
- **Record-level**: one DEK per record. The middle ground.
- **Session-level**: a DEK per session. Used when you encrypt session data that's only valid for a short time.


KMS choice: AWS KMS, GCP KMS, Azure Key Vault are the cloud defaults; HashiCorp Vault is the multi-cloud / on-prem alternative; PKCS#11 HSMs for the strictest regulatory environments. Chapter 13 dives deeper.


### Key rotation


Keys are rotated for two reasons: (a) defense in depth, to limit the value of a compromised key by limiting its lifetime; (b) algorithm migration, to transition to a new algorithm when the old one becomes deprecated.


The pattern: each encrypted record carries a *key ID* (or key version). On decrypt, the system uses the key ID to find the right key. To rotate, generate a new key, mark new encryptions to use it, and either lazily re-encrypt old data (read-then-write) or batch-re-encrypt all at once. Old keys are kept (in the KMS, marked as decrypt-only) until all data referencing them has been re-encrypted; then they can be retired.


KMS providers offer automated rotation for KEKs; DEK rotation is application-level work.


## 7.6 Asymmetric Cryptography


Asymmetric (public-key) cryptography uses different keys for different operations: a private key for signing, the corresponding public key for verifying; a public key for encrypting, the corresponding private key for decrypting.


### Signing


The 2026 working set:


- **Ed25519** — the modern signature scheme. Fast, small keys (32 bytes), small signatures (64 bytes), constant-time, no parameter-choice footguns. **Use this for new applications** unless a specific protocol requires otherwise.
- **ECDSA over P-256** — the prior generation; widely-deployed in TLS, code signing, JWT. Acceptable but more footguns (random nonce reuse is catastrophic — see Sony PlayStation 3 in 2010).
- **RSA-PSS with SHA-256, 3072-bit key** — acceptable for compatibility; slower and bigger than Ed25519.
- **RSA with PKCS#1 v1.5 padding** — deprecated for new code (padding-oracle attacks against historical implementations); still in use for legacy verification.


For *post-quantum* signing (when needed): **ML-DSA** (FIPS 204, formerly CRYSTALS-Dilithium) and **SLH-DSA** (FIPS 205, formerly SPHINCS+). Chapter 8 covers the deployment timing.


### Encryption / key exchange


For establishing a shared secret between two parties (without a pre-shared key), use a *key exchange*:


- **X25519** — the modern elliptic-curve Diffie-Hellman. Fast, small keys, constant-time. Used in TLS 1.3, Signal, WireGuard.
- **ECDH over P-256** — older, widely-deployed; acceptable.
- **RSA key transport** (the recipient holds an RSA key; the sender encrypts a session key to it) — used in TLS 1.2 and earlier; removed from TLS 1.3.


For *post-quantum* key exchange: **ML-KEM** (FIPS 203, formerly CRYSTALS-Kyber). The 2026 TLS 1.3 production default uses **X25519MLKEM768** — a hybrid combining X25519 and ML-KEM-768 (Chapter 8).


### Don't reach for raw RSA or raw ECC


Almost no engineer should be implementing RSA-OAEP or ECDSA directly. Use a library:


- **libsodium / NaCl** — Bernstein's library, exposes a tight set of high-level primitives. `crypto_box` for asymmetric encryption between two parties; `crypto_sign` for signing.
- **age** (the encryption tool by Filippo Valsorda) — file-level encryption with a clean format; recipients are X25519 keys.
- **Tink** (Google's library) — high-level primitives across languages; key management built in.
- **The standard library of your language** when it offers the right level — Go's `crypto/ed25519`, Python's `cryptography` library with explicit constructions.


The diagnostic: if your code calls `RSA(some_low_level_params)` or `EC_KEY_*` or constructs signatures from `bigint` math, assume Lie #1 until shown otherwise; you should be calling a higher-level function.


## 7.7 Randomness


Cryptographic operations need *cryptographically-secure* randomness. The OS provides it: `/dev/urandom` on Linux, `getrandom()` system call, `BCryptGenRandom` on Windows.


In code: `crypto/rand` in Go; `secrets` module in Python; `crypto.randomBytes` in Node; `SecureRandom` in Java; `OsRng` in Rust. *Not* `math/rand` (Go), `random` (Python), `Math.random` (JS), `Random` (Java) — those are PRNGs for non-cryptographic uses, with seeding/state that produces predictable values an attacker can recover.


The Lie #1 pattern: an LLM produces a "generate a random token" function that uses `Math.random()` or `random.randint`. The token is then used as a session ID, a password reset token, a share link. The attacker recovers the PRNG state and predicts subsequent tokens.


Diagnostic: any code generating tokens, nonces, IVs, or keys must call a *cryptographically-secure* RNG. If the function name is `random` or `rand` and the module isn't `crypto`/`secrets`/`SecureRandom`, the code is wrong.


## 7.8 Constant-Time Operations and Side Channels


Cryptographic code must run in constant time, independent of secret values, to avoid timing side channels. The classic attack: an attacker measures how long string-comparison takes; if equal characters take longer than mismatched ones (because the loop exits early on mismatch), the attacker can recover the secret character-by-character.


The defenses:


- Use library-provided constant-time comparison: `hmac.compare_digest` in Python, `crypto/subtle.ConstantTimeCompare` in Go, etc.
- Avoid branches on secret data.
- Don't optimize away the constant-time property (your compiler might).


For most applications, this matters at two specific places:


1. **MAC and signature verification.** Always use constant-time comparison.
2. **Password verification.** The password-hashing library handles this internally; don't compare hashes yourself.


Side-channel attacks beyond timing (cache, branch prediction, power analysis, EM) are out of scope for most application engineers. They're the domain of hardware security and high-stakes systems (smart cards, HSMs, government cryptography).


## 7.9 The "Trust" Model in Cryptographic Decisions


A working framing for cryptographic engineering decisions:


1. **What is the threat model?** Who is the adversary? What can they do? What do you need to defend?
2. **What is the data lifetime?** Data encrypted today must remain confidential for how long? If "forever," post-quantum is in scope today (harvest-now-decrypt-later). If "ten minutes," much simpler.
3. **What is the operating environment?** Hardware-protected keys? Cloud-managed KMS? On-laptop?
4. **What is the upgrade path?** When the algorithm is broken (it will be), what does the migration look like?


The decisions then follow:


- For *data at rest*, AEAD-with-envelope-encryption is the default; tenant-level DEKs unless field-level is justified.
- For *data in transit*, TLS 1.3 with hybrid post-quantum (Chapter 8).
- For *signatures on application objects* (cookies, share tokens, deploy artifacts), HMAC-SHA256 for symmetric or Ed25519 for asymmetric; key in a KMS or in a sealed file.
- For *passwords*, Argon2id with breached-password lookup at set time.
- For *session tokens*, opaque random tokens (32 bytes from a CSPRNG) with server-side session records.
- For *cross-service tokens*, JWTs signed with Ed25519 or HMAC; short lifetimes; rotated keys.


The library choices roughly:


- **Go**: standard library (`crypto/*`); `golang.org/x/crypto` for less-common primitives. Avoid `crypto/rc4`, `crypto/des`, `crypto/md5` for new work.
- **Python**: `cryptography` (PyCA) for almost everything; `secrets` for token generation; `argon2-cffi` for password hashing.
- **JavaScript/Node**: `node:crypto` for basics; `tweetnacl` or `libsodium-wrappers` for high-level constructions.
- **Rust**: `ring`, `RustCrypto`, or `dalek`-family crates.
- **Java**: Bouncy Castle or the JDK's JCE; avoid older defaults.


When in doubt, choose libsodium / NaCl bindings; the API is hard to misuse.


## 7.10 Yara Catches Lie #1 at Lighthouse


Yara's third week at Lighthouse, before the AI HR Assistant audit, included a code review of a microservice that handles document signing — Lighthouse customers sign documents (offer letters, policy acknowledgments) and Lighthouse archives them with a cryptographic signature.


The LLM-written code she found:


```
def sign_document(document_bytes, customer_key):
    # Use AES-CBC for encrypting and signing the document
    cipher = AES.new(customer_key, AES.MODE_CBC, IV=b'\x00' * 16)
    padded = pad(document_bytes, 16)
    ciphertext = cipher.encrypt(padded)
    signature = hashlib.sha256(customer_key + ciphertext).hexdigest()
    return {"ciphertext": ciphertext.hex(), "signature": signature}
```


Yara identified five distinct problems in seven lines:


1. **AES-CBC with a fixed IV** (`b'\x00' * 16`). Not just nonce reuse: *constant nonce*. Every encryption of the same plaintext produces the same ciphertext (deterministic), and the chosen-plaintext attack is trivial.
2. **CBC is not AEAD**: there is no authentication tag binding the ciphertext to the customer's identity, so an attacker who controls the ciphertext can flip bits and the decryption will still produce *some* plaintext (which the application then processes).
3. **The "signature" is `SHA-256(key || ciphertext)`**: a length-extension-vulnerable construction; not HMAC.
4. **The same key is used for encryption and "signing"**: key separation principle violated.
5. **CBC + PKCS7 padding without a MAC** forms the classic padding-oracle attack surface. The vulnerability is not in the padding itself but in decrypting unauthenticated ciphertext: a server that reveals (via timing, status code, or error message) whether padding was valid lets the attacker recover plaintext bit by bit. The fix is AEAD, which authenticates ciphertext before decryption attempts begin.


The replacement she wrote:


```
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os
import hmac, hashlib

def sign_document(document_bytes, encryption_key, signing_key):
    # AEAD encryption with random nonce.
    nonce = os.urandom(12)
    aesgcm = AESGCM(encryption_key)  # encryption_key: 32 bytes
    ciphertext = aesgcm.encrypt(nonce, document_bytes, associated_data=None)

    # Separate HMAC signature with a separate signing key.
    signature = hmac.new(signing_key, nonce + ciphertext, hashlib.sha256).digest()

    return {
        "ciphertext": ciphertext.hex(),
        "nonce": nonce.hex(),
        "signature": signature.hex(),
    }
```


Better yet, she pointed out, the *task* doesn't need separate encrypt-and-sign — AEAD's authentication tag already authenticates the ciphertext. The HMAC is redundant. The cleaner version:


```
def sign_document(document_bytes, key, customer_metadata):
    nonce = os.urandom(12)
    aesgcm = AESGCM(key)
    ciphertext = aesgcm.encrypt(nonce, document_bytes, associated_data=customer_metadata)
    return {
        "ciphertext": ciphertext.hex(),
        "nonce": nonce.hex(),
        "metadata": customer_metadata.decode(),
    }
```


The `associated_data` parameter authenticates the metadata (customer ID, document type, timestamp); any tampering with the ciphertext *or* the associated data is detected at decrypt time.


The story has a postscript. The original code had been in production for four months. No customer documents had been tampered with (as far as Lighthouse could detect), but Yara could not rule out that an attacker had observed the deterministic ciphertexts and inferred information about document contents. The incident response: re-encrypt all archived documents under the new construction (with fresh nonces); rotate the encryption keys; add this pattern to the team's cryptographic code-review checklist.


The checklist Yara wrote, posted on the team's wiki:


> Before merging cryptographic code, verify:


> - * If the code calls AES, the mode is GCM, GCM-SIV, or CCM. Never CBC without HMAC, never ECB.
- * If the code uses a nonce/IV, it is generated fresh per encryption from `os.urandom` or equivalent.
- * If the code uses HMAC, the call is via `hmac.new` (not `hashlib.sha256(key + data)`), and the comparison is `hmac.compare_digest`.
- * If the code stores passwords, it uses Argon2id (preferred), scrypt, or bcrypt — never raw SHA-256 or PBKDF2 with low iterations.
- * If the code generates a "random" token, it imports from `secrets`/`os.urandom`/`crypto/rand` — not `random` / `Math.random`.
- * Encryption and signing keys are separate.
- * All keys are loaded from the secrets manager (Chapter 13) — never hardcoded, never in environment variables, never in config files.
- * The library is up-to-date (no `pycrypto`; use `cryptography` or `pynacl`).


This is the kind of checklist a working AppSec engineer keeps in the team's wiki, posted at the top of every PR template that touches `cryptography` or `crypto` imports. The diagnostic version of the chapter.


## 7.11 Exercises


### Concept Check


**Q1.** State the 2026 default symmetric encryption choice and three reasons it's the default.


**Answer:** AES-256-GCM. Reasons: (1) AEAD — provides confidentiality and integrity in one operation, so no separate MAC step (and no "encrypt-then-MAC vs. MAC-then-encrypt" composition mistake); (2) hardware-accelerated on essentially every modern CPU (AES-NI), so high throughput; (3) widely-supported across libraries and platforms, with a well-understood security analysis. The discipline that comes with it: 96-bit random nonces from a CSPRNG, 256-bit key, never reuse nonce+key.


**Q2.** Why are SHA-256(password) and PBKDF2-with-1000-iterations both unacceptable for password storage in 2026?


**Answer:** SHA-256(password) is a single fast hash; modern GPUs compute billions of SHA-256s per second, so cracking a database of single-hash passwords is feasible at scale. PBKDF2-with-1000-iterations is only ~1000× slower; modern GPU-and-ASIC attacks make even higher iteration counts inadequate, and PBKDF2 is not memory-hard (the attacker can parallelize cheaply). The 2026 standard is memory-hard password hashing (Argon2id, scrypt) tuned to take ~250-500ms per hash on the server's hardware — this makes per-password cracking economically infeasible at scale, because the attacker's per-attempt cost is dominated by memory bandwidth rather than computation.


**Q3.** What does "envelope encryption" mean, and what's the operational benefit over encrypting everything directly under a single root key?


**Answer:** Envelope encryption uses a two-level key hierarchy: per-record (or per-tenant, per-session) Data Encryption Keys (DEKs) encrypt the data; a Key Encryption Key (KEK) in a KMS encrypts the DEKs. The encrypted-DEK is stored alongside the encrypted data; the plaintext KEK never leaves the KMS. Operational benefits: (1) per-record DEKs limit blast radius — a leaked DEK exposes one record, not the whole database; (2) the KEK never leaves the HSM-backed KMS, so it can't be stolen by exfiltrating data; (3) KEK rotation is cheap — re-wrap DEKs under a new KEK without re-encrypting the data; (4) every encrypt/decrypt is a KMS call, which is logged and auditable.


**Q4.** Spot the Lie #1: `iv = os.urandom(8)` for AES-GCM. What's wrong?


**Answer:** AES-GCM's nonce is *96 bits* (12 bytes), not 64 bits (8 bytes). The library may pad, refuse, or behave unpredictably with a short IV; the security analysis of GCM assumes a 96-bit nonce. The fix: `nonce = os.urandom(12)`. More generally, the diagnostic is: every cryptographic primitive has a specific input size — when the code uses a hand-chosen size that doesn't match, the engineer who wrote the code didn't read the documentation (or the LLM that wrote it summarized wrong). Mismatched parameters in cryptographic calls are a Lie #1 signature.


### Application Problems


**Q1.** Lighthouse needs to encrypt customer-uploaded policy documents at rest in S3. Sketch the envelope-encryption design end-to-end: which keys live where, how the encrypt operation works, how the decrypt works, and what the AWS KMS calls look like.


Hint
Use AWS KMS-managed KEK per tenant; per-document DEKs; the AWS SDK's `kms.generate_data_key` does the right thing.


**Answer:**


Design: each tenant has a KEK in AWS KMS (`alias/lighthouse/tenant-&#x3C;tenant_id>`). Each document is encrypted with a fresh AES-256 DEK; the DEK is encrypted under the tenant's KEK. The encrypted document, the encrypted DEK, and metadata are stored in S3.


Encrypt flow:


```
import boto3, os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

kms = boto3.client("kms")
s3 = boto3.client("s3")

def encrypt_document(tenant_id, doc_id, document_bytes):
    # 1. Ask KMS to generate a DEK; KMS returns plaintext + encrypted forms.
    resp = kms.generate_data_key(
        KeyId=f"alias/lighthouse/tenant-{tenant_id}",
        KeySpec="AES_256",
        EncryptionContext={"tenant": tenant_id, "doc": doc_id},
    )
    plaintext_dek = resp["Plaintext"]  # 32 bytes
    encrypted_dek = resp["CiphertextBlob"]

    # 2. Encrypt the document with the DEK using AES-GCM.
    nonce = os.urandom(12)
    aesgcm = AESGCM(plaintext_dek)
    associated_data = f"tenant:{tenant_id},doc:{doc_id}".encode()
    ciphertext = aesgcm.encrypt(nonce, document_bytes, associated_data)

    # 3. Discard the plaintext DEK.
    del plaintext_dek

    # 4. Store in S3.
    s3.put_object(
        Bucket="lighthouse-policy-docs",
        Key=f"{tenant_id}/{doc_id}.bin",
        Body=ciphertext,
        Metadata={
            "nonce": nonce.hex(),
            "encrypted-dek": encrypted_dek.hex(),
            "associated-data": associated_data.decode(),
        },
        ServerSideEncryption="aws:kms",  # belt-and-suspenders; S3 also encrypts at rest
        SSEKMSKeyId=f"alias/lighthouse/tenant-{tenant_id}",
    )
```


Decrypt flow:


```
def decrypt_document(tenant_id, doc_id):
    # 1. Read from S3.
    obj = s3.get_object(Bucket="lighthouse-policy-docs", Key=f"{tenant_id}/{doc_id}.bin")
    ciphertext = obj["Body"].read()
    nonce = bytes.fromhex(obj["Metadata"]["nonce"])
    encrypted_dek = bytes.fromhex(obj["Metadata"]["encrypted-dek"])
    associated_data = obj["Metadata"]["associated-data"].encode()

    # 2. Ask KMS to decrypt the DEK.
    resp = kms.decrypt(
        CiphertextBlob=encrypted_dek,
        EncryptionContext={"tenant": tenant_id, "doc": doc_id},  # optional binding
    )
    plaintext_dek = resp["Plaintext"]

    # 3. Decrypt the document.
    aesgcm = AESGCM(plaintext_dek)
    document_bytes = aesgcm.decrypt(nonce, ciphertext, associated_data)

    # 4. Discard the plaintext DEK.
    del plaintext_dek
    return document_bytes
```


Notes: the `EncryptionContext` (KMS feature) binds the DEK to specific metadata; if an attacker tries to decrypt the DEK with a different tenant ID, KMS refuses. The `associated_data` in AES-GCM provides additional binding at the application layer. Both belts are cheap; both are appropriate. KMS audit logs (CloudTrail) record every `generate_data_key` and `decrypt` call; alerting on anomalous patterns (per-tenant key access at unusual hours, unusual volumes) is a Chapter 25 detection task.


**Q2.** Yara's audit (§7.10) found that an LLM-written sign_document function had five distinct problems. Suppose another LLM, asked to write the same function with a one-line clarification — "use authenticated encryption and follow best practices for cryptographic API usage" — produced this:


```
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import os

def sign_document(document_bytes, key):
    aesgcm = AESGCM(key)
    nonce = os.urandom(12)
    ciphertext = aesgcm.encrypt(nonce, document_bytes, b"")
    return ciphertext + nonce
```


Is this acceptable? What concerns remain?


**Answer:** Better, but still has issues:


(a) **Nonce appended at the end without a length prefix.** Decryption requires splitting the output into ciphertext and nonce; the current convention is "last 12 bytes are the nonce." This is workable if the convention is documented and consistent, but it's a *format* decision that should be explicit, not implicit. A better format: a structured container (e.g., a tuple `(version, nonce, ciphertext, tag)` with a version byte for future-proofing).


(b) **No associated data (`b""`).** AEAD's `associated_data` is the right place to bind contextual fields (customer ID, document ID, document type). Without it, an attacker who can swap ciphertexts between contexts (replay the encrypted document A as encrypted document B) succeeds. The signature should include this binding.


(c) **Key management is implicit.** Where does `key` come from? If it's a hardcoded constant, the whole scheme is moot. If it's read from an environment variable, that's Lie #5 (env-var secrets). The right answer is envelope encryption via KMS (Q1 above), with this function as one piece of a larger flow.


(d) **The function is called `sign_document`.** This is a misnomer — it's *encrypting*, not signing. Encryption produces ciphertext that the encryptor can also produce; a signature produces something only the holder of the private key could produce. If the actual requirement is non-repudiation ("the customer signed this document"), the right primitive is an Ed25519 signature with the customer's private key — and the document storage uses envelope encryption separately.


(e) **No key rotation strategy.** The key is presumably fixed; rotating it requires re-encrypting every document. A `version` byte in the output format would support rotation by letting different documents use different key versions.


So the LLM has improved one layer (AEAD-with-random-nonce) but missed the broader design (envelope encryption, key separation, semantic naming, format versioning). The fix requires *engineering* judgment beyond what the LLM's training data captures.


**Q3.** Suppose Lighthouse needs to issue short-lived "share tokens" for the share-a-record feature from Chapter 6. The token must be (a) unforgeable, (b) carry the share's parameters (record ID, expiry, recipient hint), (c) verifiable without a database lookup (the gateway shouldn't have to consult a DB on every share-link request). Walk through the cryptographic design.


**Answer:** The right shape is a *signed token*: the gateway issues a token of the form `payload || signature(payload)`, where the payload is structured JSON or a compact format like Protobuf, and the signature is HMAC-SHA256 (symmetric, gateway holds the key) or Ed25519 (asymmetric, gateway holds private, verifiers hold public).


Choice: HMAC-SHA256 with a key held by the gateway. The gateway is the only verifier (the share-link endpoint is on the same service), so symmetric is fine and faster. The key lives in the gateway's KMS; key rotation works by versioning (the token carries a key ID).


Format:


```
share_token = base64url(payload) + "." + base64url(hmac_sha256(key_v1, payload))
```


Where payload is JSON like:


```
{
  "v": 1,
  "k": 1,
  "share_id": "abc123",
  "record_id": "rec789",
  "issued_at": 1735689600,
  "expires_at": 1735690200,
  "recipient_hint": "alice@example.com",
  "permissions": ["read"]
}
```


The `v` is format version, `k` is key version. On verification:


1. Split the token at the `.` into payload and signature.
2. Base64-decode the payload.
3. Parse the payload to discover the key version `k`.
4. Look up the corresponding key (in a small map of `key_version -> key`); compute HMAC-SHA256.
5. Constant-time compare to the supplied signature.
6. Reject if mismatched.
7. Parse the payload fields; validate `expires_at` against current time.
8. Check the share's revocation list (a small Redis set keyed by `share_id`); reject if revoked.
9. Use the payload's `record_id` and `permissions` for the authorization check.


Cryptographic notes: HMAC-SHA256 with a 32-byte random key from the KMS; constant-time comparison (`hmac.compare_digest`); short token lifetime (10 minutes by default; configurable up to 24 hours); the revocation list is the fallback for "I shared this and want to revoke immediately." Format versioning (`v` and `k`) lets you migrate algorithms or keys without breaking existing tokens. Don't try to use raw JWT here — JWTs add complexity (alg selection, header parsing, library compatibility) without buying you anything, and the famous "alg: none" CVE is a JWT-specific bug. A purpose-built signed token is simpler and safer.


### Think Deeper


**Q1.** §7.1's working rule says "use constructions, not primitives." When is the rule *wrong* — when is reaching for a primitive justified? Reason carefully about the specific cases.


**Discussion:** Several legitimate cases. (a) **Standards implementations.** If you're implementing a wire protocol (TLS, IPsec, Signal), you have to reach into the primitives the standard calls for. The discipline is to follow the standard exactly and to test against reference vectors; the result is then itself a construction that *other* code uses. (b) **New construction design.** Cryptographers building new protocols obviously work at the primitive level; this is a small, expert population, not the working engineer's daily job. (c) **Constrained environments** (smart cards, IoT) where the high-level construction libraries don't fit. Even here, the modern approach is to use a vetted compact library (TweetNaCl, BearSSL) rather than to reimplement. (d) **Performance optimization** where the high-level construction has unacceptable overhead. Usually the better path is to pre-process at a higher level (cache derived keys, batch operations) rather than to reach down. The honest framing: the rule is "default to constructions; reach for primitives only with a specific, articulable reason and with extensive testing including known-answer tests and ideally formal verification." For the working application engineer, the case for reaching to primitives is essentially zero in 2026.


**Q2.** §7.10 ended with Yara's cryptographic code-review checklist. Critique the checklist: what does it catch, what does it miss, and what would you add for an organization that ships AI features (Lighthouse's situation)?


**Discussion:** The checklist catches the high-frequency Lie #1 patterns — wrong mode, bad nonce, raw SHA hashing of passwords, wrong RNG, key reuse. It misses (or under-covers): (a) *Side-channel and timing*. The checklist mentions constant-time comparison but doesn't enforce; an organization could add "secret-dependent branches" as a static-analysis check. (b) *Protocol-level mistakes*. Encrypt-then-MAC vs. MAC-then-encrypt, signature scheme parameter choices, certificate-chain validation. These are above the level of "library calls." (c) *Key-management discipline*. The checklist says "loaded from secrets manager," but doesn't specify lifetime, rotation, scope, audit logging. (d) *AI-specific additions*. For an organization shipping AI features: (i) "any data sent to an LLM vendor must be classified by sensitivity, with high-sensitivity data either tokenized (Chapter 23) or encrypted such that the vendor cannot read it"; (ii) "embeddings derived from sensitive data must be treated as ciphertext-equivalent in storage decisions, even though the embedding looks like 'just numbers' — see Chapter 22 on embedding-inversion attacks"; (iii) "model weights and fine-tuning artifacts are confidential assets and must be encrypted at rest with the same diligence as customer data." The checklist evolves over time; security-team-curated checklists tied to PR templates is a 2026 standard practice.


**Q3.** §7.7 covered randomness. The case for cryptographic randomness is clear at the OS level. But application engineers in 2026 also work with stochastic outputs from LLMs — random-looking text, randomly-selected examples from RAG, "creative" outputs from generation models. When does an LLM's output count as cryptographically random, and when does it not?


**Discussion:** It never counts as cryptographically random — but it's worth unpacking why. (a) LLM outputs are *predictable* given the input and the random seed; if an attacker can replay the input (or reconstruct it from observable artifacts), they can predict the output. (b) Even when the LLM uses temperature sampling with a non-deterministic seed, the *space* of likely outputs is much narrower than uniformly random — the model's output distribution is concentrated on plausible text, not on uniform byte sequences. (c) Temperature sampling's randomness source is itself usually a PRNG inside the inference engine; if the engine doesn't use a CSPRNG, the seed is recoverable. (d) Even high-temperature LLM output has structure (real words, real grammar) — it has low cryptographic entropy per byte even if it looks random. The implication: if your task is "I need a random session token," generate it from `crypto/rand`, not from an LLM call. If your task is "I need a question to ask the user that they can't easily predict," an LLM-generated question is fine (the requirement is human-unpredictability, not cryptographic randomness). The dimension to be careful about is *security tokens being derived from LLM output* — that's a Lie pattern. Treat LLM output as low-cryptographic-entropy content, not as a source of unpredictability.


## Chapter Summary


This chapter walked the working cryptography an engineer must know in 2026 without becoming a cryptographer. The single rule that organizes the chapter: **use the highest-level construction your task allows**. AEAD (AES-GCM or ChaCha20-Poly1305) for symmetric encryption; Argon2id for passwords; HMAC for keyed-MAC; HKDF for key derivation; Ed25519 for modern signatures; X25519 for modern key exchange; envelope encryption with KMS-managed KEKs for organized key hierarchies; cryptographically-secure RNGs for tokens.


**Lie #1 — plausible-but-wrong crypto API usage** — was closed: fixed nonces in AEAD, CBC without HMAC, raw SHA-of-password, raw RSA, `Math.random` for tokens, key reuse across operations. The diagnostic at code review: "is the construction using a library's high-level API, or is it composing primitives by hand?" If the latter, assume Lie #1 until shown otherwise.


Yara's checklist in §7.10 is the working artifact: a short list of yes/no items that catches the highest-frequency mistakes. Keep one. Post it on the PR template. Run it before approving cryptographic code.


Chapter 8 takes this engineering to the wire: TLS 1.3 and the post-quantum migration.

© Socratopia — socratopia.app← PreviousThe Browser Security ModelNext →TLS 1.3 and the Post-Quantum Migration•*Want to take Yara's §7.10 checklist, paste it into your own PR template, and run it against some recent crypto code you touched to see whether Lie #1 still hides in there?

Download FreeSocratopia · No reading required · No language barrier