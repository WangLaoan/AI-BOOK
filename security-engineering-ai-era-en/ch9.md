# Chapter 9: Passkeys, WebAuthn, FIDO2


The password is dead, but you would not know it from the typical 2026 production system, which still has thousands of users logging in with passwords every day, dozens of them with the same `Summer2024!` password they've been using since 2018, and a handful of them just typed `password` into a phishing site believing it was their bank. The death of the password is a slow death. The thing that replaces it, *passkeys* in the FIDO2 / WebAuthn shape, has been technically capable of replacing the password for years; the deployment challenge is operational, organizational, and a question of recovery-flow design.


This chapter is about the passkey transition. We cover the cryptographic shape of WebAuthn (so you can read the protocol and debug it), the practical implementation of passkey registration and authentication (so you can ship it), the recovery flows (so passkeys don't lock users out, which is the actual blocker to adoption), and the platform-specific details that determine whether your passkey experience is delightful or frustrating.


**Binding Workflow #4** appears at §9.6: Dmitri's passkey deployment at Concord, with conditional UI, cross-device sign-in via hybrid transport, and a recovery flow that doesn't undermine the security gain.


We close out **Thread C Lie #2** — fail-open authentication — by writing the auth functions in this chapter the way they should be written: deny-by-default, with explicit error paths, with test coverage that drives every failure case. Yara's audit in §3.11 found a Lie #2 instance at Lighthouse; the same lesson applies to passkey-based authn even though the cryptography is different.


Voice: this chapter pulls on the practical-implementer school (the people who shipped passkeys at scale at Google, Apple, Microsoft, GitHub, and Cloudflare) rather than on the protocol designers, because the protocol is settled and the engineering is the work.


## 9.1 Why Passwords Are the Wrong Foundation


Passwords have several failure modes that cannot be engineered around:


- **Reuse.** Users use the same password across many sites. A breach at one site cascades. Credential-stuffing tools (Chapter 28) automate this at scale.
- **Weakness.** Users choose memorable passwords. Memorable passwords are also guessable. Even with 12-character minimums and "complexity requirements," users gravitate to `Summer2024!`.
- **Phishability.** A user typing their password into a webpage cannot distinguish a real page from a fake one in real-world conditions. The lookalike domain, the TLS certificate from Let's Encrypt that the attacker also got, the design that's a pixel-perfect copy — all of it works on enough users that phishing is the dominant attack on consumer accounts.
- **Breach exposure.** Even with strong hashing (Argon2id, Chapter 7), a server breach exposes the hashes. Strong hashes resist offline cracking but don't eliminate it.
- **Replayability.** A password is a static secret. Once it's stolen, it remains valid until rotated.


The passkey replaces the password with a cryptographic key pair: the private key lives on the user's device (in a hardware-protected enclave); the public key is registered with the relying party (the application). Authentication is a cryptographic challenge-response: the server sends a fresh challenge; the device signs it with the private key; the server verifies the signature against the registered public key.


The properties that follow:


- **No reuse.** Each relying party gets a different key pair; the user's key for `bank.example` is unrelated to their key for `mail.example`.
- **No weakness.** The key is high-entropy by construction.
- **Phishing-resistant.** The browser binds the credential to the origin and includes the origin in the signed data; the same passkey *cannot* authenticate to a different origin even if the user is tricked into trying.
- **Breach-resilient.** The server stores only public keys. A breach exposes public keys; the attacker cannot use them to authenticate.
- **Not replayable.** Each challenge is fresh; signatures don't replay.


The cost is that passkeys live on devices the user controls. Losing the device means losing the passkey. Recovery flows are therefore the central engineering work, and the place poorly-designed recovery flows undermine the security gain.


## 9.2 WebAuthn and FIDO2 in Brief


WebAuthn is the browser-facing API (a W3C standard). FIDO2 is the family of specifications (FIDO Alliance) that includes WebAuthn and CTAP (Client-to-Authenticator Protocol, the lower-level protocol between the browser and the authenticator hardware).


Authenticators come in two flavors:


- **Platform authenticators.** Built into the user's device: macOS Touch ID, Windows Hello, Android biometric, iOS Face ID / Touch ID. The credential lives in the device's secure enclave. Passkeys synced via cloud (iCloud Keychain, Google Password Manager, Microsoft Authenticator) are platform credentials with sync.
- **Roaming authenticators.** External hardware tokens: YubiKey, Google Titan, Feitian, SoloKeys. Connect via USB, NFC, or Bluetooth. The credential lives on the token. Required for the highest security (where you don't want to trust the platform).


The lower-level protocol (CTAP2) handles the communication between the browser and the authenticator. The browser exposes WebAuthn to JavaScript; the application uses the JavaScript API.


### Synced versus device-bound passkeys


A distinction that matters operationally:


- **Synced passkeys** (the "passkey" branding from 2022 onward) replicate across the user's devices via their platform sync (iCloud, Google, Microsoft). The user can sign in from any of their devices that has the sync. Recovery is via the platform account: lose your iPhone, get a new one, restore from iCloud Keychain, your passkeys are there.
- **Device-bound passkeys** stay on the specific device. The user has one passkey per device they want to sign in from. Recovery is harder; the security model is stronger (no cloud sync = no cloud-account-compromise path).


For most consumer applications, synced passkeys are the right default. For high-assurance environments (Concord's regulated finance customers, government, healthcare), device-bound passkeys plus enterprise account management are the better fit.


## 9.3 The Cryptographic Shape


WebAuthn uses public-key cryptography. The supported algorithms in 2026 (announced by the relying party in the registration options):


- **ES256** (ECDSA over P-256 with SHA-256). The classical default; supported everywhere.
- **EdDSA** with Ed25519. Modern, smaller, faster; supported on most authenticators.
- **RS256** (RSA-PSS with SHA-256). Older, larger; still supported.


For new deployments, advertise ES256 and EdDSA; the authenticator picks.


The credential consists of:


- A **credential ID** (an opaque byte string, ~16-64 bytes, generated by the authenticator). The relying party stores this.
- A **public key** in COSE format (a CBOR-encoded object containing the algorithm and the key material). The relying party stores this.
- A **signature counter** (a number that increments on each authentication; useful for detecting cloned credentials). The relying party may store this.
- Optionally, **attestation** — a signed statement from the authenticator about its make/model/security properties.


The registration ceremony produces these; the authentication ceremony uses them.


### Registration ceremony


1. The user opts in to passkey registration on the application.
2. The application's server generates a fresh **challenge** (cryptographic randomness, ~32 bytes) and constructs a `PublicKeyCredentialCreationOptions` object containing the challenge, the relying party's identity (origin), the user's identity (some opaque user ID and a display name), the supported algorithms, and optional preferences (resident-key requirement, attestation requirements, etc.).
3. The application sends this to the browser.
4. The browser invokes `navigator.credentials.create({publicKey: options})`. The browser asks the authenticator (with the user's consent — biometric, PIN, or hardware-token press).
5. The authenticator generates a fresh key pair, signs the challenge plus origin plus other ceremony data, and returns the credential (ID, public key, signature, attestation if requested).
6. The browser returns the result to the application's JavaScript, which sends it to the server.
7. The server verifies the signature, checks the origin matches (the origin is part of the signed data), validates the challenge, optionally verifies the attestation, and stores the credential ID + public key under the user's account.


### Authentication ceremony


1. The user attempts to sign in.
2. The server generates a fresh challenge and constructs `PublicKeyCredentialRequestOptions` (challenge, relying party ID, optionally a list of allowed credential IDs).
3. The application sends this to the browser.
4. The browser invokes `navigator.credentials.get({publicKey: options})`. The browser asks the authenticator (with user consent).
5. The authenticator finds the matching credential, signs the challenge plus origin plus other data, and returns the signature.
6. The browser returns the result to the application; the application sends it to the server.
7. The server verifies the signature against the stored public key for that user, checks origin, validates the challenge, optionally checks the signature counter.


The key cryptographic property: the signature is over `(clientDataJSON || authenticatorData)`, both of which include the origin. So a signature produced when the user thought they were authenticating to `bank.example` cannot validate against the relying party stored for `attacker.example`. Phishing resistance is structural.


## 9.4 Implementation Notes


The implementation is well-served by libraries. The relying-party-side libraries:


- **JavaScript / TypeScript**: `@simplewebauthn/server` and `@simplewebauthn/browser`. Battle-tested, used by major sites.
- **Python**: `webauthn` package.
- **Go**: `github.com/go-webauthn/webauthn`.
- **Java**: Yubico's `java-webauthn-server`.
- **Ruby**: `webauthn-ruby`.


The libraries handle the ceremony correctly, including the COSE parsing and the attestation verification. Don't write your own WebAuthn server from scratch.


The 2026 implementation pattern, sketched in Python pseudocode:


```
from webauthn import (
    generate_registration_options, verify_registration_response,
    generate_authentication_options, verify_authentication_response,
)
from webauthn.helpers.structs import PublicKeyCredentialDescriptor

RP_ID = "concord.example"
RP_NAME = "Concord"
ORIGIN = "https://app.concord.example"

# Registration: initiate.
def begin_registration(user_id, user_name, user_display_name):
    options = generate_registration_options(
        rp_id=RP_ID,
        rp_name=RP_NAME,
        user_id=user_id.encode(),
        user_name=user_name,
        user_display_name=user_display_name,
        attestation="none",  # for consumer; "direct" for high-assurance
        authenticator_selection={
            "user_verification": "preferred",
            "resident_key": "preferred",  # discoverable credential → conditional UI
        },
        supported_pub_key_algs=[-7, -8],  # ES256, EdDSA
    )
    # Store the challenge in the session so we can verify on completion.
    session["registration_challenge"] = options.challenge
    return options.json()

# Registration: complete.
def complete_registration(user_id, credential_response):
    challenge = session.pop("registration_challenge", None)
    if not challenge:
        raise AuthError("No registration in progress")
    result = verify_registration_response(
        credential=credential_response,
        expected_challenge=challenge,
        expected_origin=ORIGIN,
        expected_rp_id=RP_ID,
    )
    # Store credential.
    db.passkeys.insert({
        "user_id": user_id,
        "credential_id": result.credential_id,
        "public_key": result.credential_public_key,
        "sign_count": result.sign_count,
        "transports": credential_response.transports,
        "created_at": datetime.utcnow(),
    })

# Authentication: initiate.
def begin_authentication(user_id_hint=None):
    # If we know the user, we can scope allowCredentials; for conditional UI
    # (no user_id hint), allowCredentials is empty and the browser picks.
    allow_credentials = []
    if user_id_hint:
        passkeys = db.passkeys.find({"user_id": user_id_hint})
        allow_credentials = [
            PublicKeyCredentialDescriptor(id=p["credential_id"], transports=p["transports"])
            for p in passkeys
        ]
    options = generate_authentication_options(
        rp_id=RP_ID,
        allow_credentials=allow_credentials,
        user_verification="preferred",
    )
    session["authentication_challenge"] = options.challenge
    return options.json()

# Authentication: complete.
def complete_authentication(credential_response):
    challenge = session.pop("authentication_challenge", None)
    if not challenge:
        raise AuthError("No authentication in progress")
    credential_id = credential_response.id
    passkey = db.passkeys.find_one({"credential_id": credential_id})
    if not passkey:
        raise AuthError("Unknown credential")
    result = verify_authentication_response(
        credential=credential_response,
        expected_challenge=challenge,
        expected_origin=ORIGIN,
        expected_rp_id=RP_ID,
        credential_public_key=passkey["public_key"],
        credential_current_sign_count=passkey["sign_count"],
    )
    db.passkeys.update_one(
        {"credential_id": credential_id},
        {"$set": {"sign_count": result.new_sign_count, "last_used": datetime.utcnow()}},
    )
    # Create the session.
    return create_session(passkey["user_id"])
```


The code is *deliberately structured to be deny-by-default* (the Lie #2 antidote). Every branch that doesn't reach the explicit success path raises `AuthError`, which the caller converts to a 401/403 — never to a placeholder user. The test suite drives missing-challenge, wrong-credential, wrong-origin, signature-mismatch, and counter-regression cases; all must produce errors.


### Same flow in Node/TypeScript


Most passkey deployments in 2026 run on Node/TypeScript stacks. The `@simplewebauthn/server` library offers the same four entry points; the shape of the code is recognizably identical.


```
import {
  generateRegistrationOptions, verifyRegistrationResponse,
  generateAuthenticationOptions, verifyAuthenticationResponse,
} from "@simplewebauthn/server";
import type { RegistrationResponseJSON, AuthenticationResponseJSON } from "@simplewebauthn/server";

const RP_ID = "concord.example";
const RP_NAME = "Concord";
const ORIGIN = "https://app.concord.example";

export async function beginRegistration(userId: string, userName: string, displayName: string) {
  const options = await generateRegistrationOptions({
    rpID: RP_ID, rpName: RP_NAME,
    userID: Buffer.from(userId), userName, userDisplayName: displayName,
    attestationType: "none",
    authenticatorSelection: { userVerification: "preferred", residentKey: "preferred" },
    supportedAlgorithmIDs: [-7, -8],  // ES256, EdDSA
  });
  await session.set(userId, "registrationChallenge", options.challenge);
  return options;
}

export async function completeRegistration(userId: string, response: RegistrationResponseJSON) {
  const challenge = await session.pop(userId, "registrationChallenge");
  if (!challenge) throw new AuthError("No registration in progress");
  const verification = await verifyRegistrationResponse({
    response, expectedChallenge: challenge,
    expectedOrigin: ORIGIN, expectedRPID: RP_ID,
  });
  if (!verification.verified || !verification.registrationInfo) {
    throw new AuthError("Registration verification failed");
  }
  await db.passkeys.insert({ userId, ...verification.registrationInfo });
}

export async function beginAuthentication(userIdHint?: string) {
  const allowCredentials = userIdHint
    ? (await db.passkeys.find({ userId: userIdHint })).map(p => ({ id: p.credentialID, transports: p.transports }))
    : [];
  const options = await generateAuthenticationOptions({
    rpID: RP_ID, allowCredentials, userVerification: "preferred",
  });
  await session.setAnonymous("authenticationChallenge", options.challenge);
  return options;
}

export async function completeAuthentication(response: AuthenticationResponseJSON) {
  const challenge = await session.popAnonymous("authenticationChallenge");
  if (!challenge) throw new AuthError("No authentication in progress");
  const passkey = await db.passkeys.findOne({ credentialID: response.id });
  if (!passkey) throw new AuthError("Unknown credential");
  const verification = await verifyAuthenticationResponse({
    response, expectedChallenge: challenge,
    expectedOrigin: ORIGIN, expectedRPID: RP_ID,
    credential: { id: passkey.credentialID, publicKey: passkey.publicKey, counter: passkey.signCount },
  });
  if (!verification.verified) throw new AuthError("Authentication verification failed");
  await db.passkeys.update({ credentialID: response.id }, { signCount: verification.authenticationInfo.newCounter });
  return createSession(passkey.userId);
}
```


The discipline is identical across languages: every non-success path throws, no placeholder user, vetted library doing the verification work. What differs is the *library API surface*, not the security model.


### Conditional UI


"Conditional UI" is the feature where the browser autofills passkey credentials into the username field, the same way it autofills passwords. The user clicks the username field, the browser shows a passkey option, the user authenticates (biometric), and they're in — no separate "sign in with passkey" button click.


Two requirements on the relying party:


- **Discoverable credentials** (residentKey: "preferred" or "required" during registration). The credential is stored on the authenticator with the user ID embedded; the authenticator can find it without being told which credential to use.
- **Conditional-mode authentication request** in the JavaScript: `navigator.credentials.get({publicKey: options, mediation: "conditional"})`. The browser shows the passkey option in the username autofill.


When done right, the user's first encounter with the application's sign-in is: focus the username field, see a passkey suggestion, biometric, signed in. The entire ceremony is two interactions.


### Attestation


Attestation is the authenticator's signed statement about itself: "I am a YubiKey 5 NFC, certified to FIDO Level 2, here is my certificate chain." Two modes:


- **None** (the consumer default). The relying party doesn't ask for attestation; the authenticator returns a self-signed or anonymized attestation. Privacy-friendly, but the relying party cannot enforce "only specific authenticator models."
- **Direct** (high-assurance default). The relying party asks for attestation; the authenticator returns a certificate chain that the relying party can verify against FIDO Alliance metadata. The relying party can enforce policies — "only authenticators with FIDO Level 2 certification" — but the privacy cost is real (the relying party learns the authenticator model, which fingerprints the user weakly).


Concord uses direct attestation for high-assurance regulated environments; consumer applications and Lighthouse use none. The choice depends on the threat model and the privacy posture.


## 9.5 Recovery — The Hardest Part


A user loses their phone. Their passkeys live in iCloud Keychain (or Google Password Manager, etc.). They sign in to the new phone with their iCloud account; the passkeys sync; they're back. This is the happy path, and it works for 90%+ of users 90%+ of the time.


The hard cases:


1. **The user doesn't have a synced platform account** (or has lost access to it).
2. **The user used device-bound passkeys** that didn't sync.
3. **The user's only authenticator was a roaming token that's now lost.**
4. **The user is signing in on a device that doesn't share the platform sync** (a borrowed friend's computer).
5. **The user's platform account itself was compromised** and the attacker is trying to use the synced passkey.


The recovery design must handle each without falling back to a password (defeating the security gain) and without producing a path an attacker can use to bypass the passkey.


### Multiple registered passkeys


The first recovery line: encourage users to register multiple passkeys. Their phone, their laptop, their security key, their tablet — each registered separately. If one is lost, the others remain. This is the equivalent of "have a spare key to your house with a trusted friend."


The application's UI should make this easy: after registration, prompt the user to register a second device. Most users skip; the prompt should be persistent and contextual ("you've been signed in for 30 days — want to add a backup passkey?").


### Cross-device sign-in (hybrid transport)


A user with a passkey on their phone can sign in on a laptop they don't own by scanning a QR code with their phone, completing the biometric on the phone, and the laptop session is authorized. This is the FIDO hybrid transport (Bluetooth + cloud proxy under the hood). Modern browsers support it; the user experience is approachable.


It is a *transport*, not a recovery: the user still needs their phone. But it's invaluable for "I'm at a hotel computer and need to log in."


### Account-recovery flow


When all passkeys are lost, the user needs a recovery path. Options:


- **Recovery codes.** At registration, the user is shown one-time recovery codes; they save them in a password manager, in a safe, written down. Using a code allows registering a new passkey. Codes are single-use; the system regenerates the set after use.
- **Recovery via a verified email address** — but only if the email is itself protected with strong authn. Email-based recovery is the weakest common link; treat it as MFA-protected, not as a primary.
- **Recovery via a separately-verified backup device** that was registered earlier specifically for recovery (e.g., a hardware token kept in a safe deposit box).
- **Recovery via human verification** — a phone call to a support team that verifies the user via documents and questions, then bootstraps a new passkey. Expensive and slow; appropriate for high-value accounts; vulnerable to social engineering (Chapter 28).
- **Recovery via federated identity** — if the user signs in via OIDC from a corporate IdP (Chapter 10), recovery routes back through the IdP.


The principle: the recovery flow's security must match the passkey's security. A recovery flow that lets an attacker bypass the passkey via a poorly-protected email is worse than not having passkeys at all (the user thinks they're secure, the attacker walks in through the back door).


### Concord's recovery design (preview of Binding Workflow #4)


For Concord's customers (regulated finance), Dmitri's recovery design is:


- Three registered authenticators minimum (the application enforces).
- Recovery codes at registration (printed and physically secured; not stored in email).
- Recovery via support requires identity verification (existing KYC flows) plus a 24-hour cooling-off period (to defeat real-time social engineering).
- All recovery events are logged, alerted on (the customer is notified by all known contact methods), and audited monthly.


For Lighthouse's HR-tech customers, the recovery design is similar but with a corporate-admin path (the HR admin at the customer can recover for an employee whose passkeys are lost).


## 9.6 Binding Workflow #4 — Concord's Passkey Deployment


Dmitri's deployment at Concord, walked end-to-end.


### Phase 1: Foundation


- **WebAuthn server library**: `webauthn` package, Python (Concord's backend).
- **Relying Party ID**: `concord.example` (covers both `app.concord.example` and any future subdomains).
- **Origin allowlist**: `https://app.concord.example`. Strict.
- **Algorithms advertised**: ES256, EdDSA.
- **Attestation**: direct, with allow-list of FIDO-Level-2-certified authenticators for customers above a certain account tier (the high-value ones); attestation: none for general customers.


### Phase 2: Registration UX


- New users hit the sign-up flow; passkey registration is the first step (no password ever set).
- Existing users (with passwords): on next login, the application offers passkey enrollment as an addition (not replacement, yet). Once enrolled, the password is gradually deprecated.
- After enrollment, the application prompts "register a second device" with persistent, friendly UI.
- Display name and user-recognizable hints are shown alongside the credential ("your iPhone 15, registered Mar 2026").


### Phase 3: Authentication UX


- Username field has conditional UI enabled. The user focuses the field; the browser suggests their passkey; biometric; signed in.
- A "use a different device" link triggers the hybrid-transport flow (QR code → phone authenticates → laptop session).
- A "use a security key" link explicitly invokes a non-conditional flow for roaming tokens.


### Phase 4: Recovery


- On registration, recovery codes are generated and shown once. The user must confirm they've saved them (typed in two of them) before the registration is complete.
- An "Account recovery" flow on the sign-in page initiates the support-driven path with KYC + cooling-off period.
- Recovery codes can be regenerated by an authenticated user at any time; doing so invalidates the prior set.


### Phase 5: Step-up and high-value actions


- Routine actions (view balance, view transaction history): single passkey authentication is sufficient.
- High-value actions (transfer above a threshold, change account information, add a new payee): require a step-up — a fresh passkey ceremony at the moment of the action, with `userVerification: required`.
- The fresh ceremony is *not* satisfied by a recently-completed login; the action triggers its own ceremony.


### Phase 6: Logging and audit


- Every WebAuthn ceremony (registration, authentication, recovery) generates a structured audit event.
- The audit event records: user ID, credential ID (hashed), result, origin, timestamp, IP, User-Agent, geographic inference.
- Anomalies (sign-in from a new country, sign-in at an unusual hour, multiple failed ceremonies) trigger an out-of-band notification to the user.


### Phase 7: Testing


- Unit tests of the auth functions verify deny-by-default for missing-challenge, wrong-origin, wrong-credential, replay, counter-regression.
- Integration tests use a virtual authenticator (Chromium's `--enable-features=WebAuthenticationVirtual` plus CDP commands) to exercise registration, authentication, conditional UI, hybrid transport.
- A red-team engagement (Tomás, see Chapter 29) attempts phishing, replay, recovery-flow social engineering, and credential-stuffing fallbacks; findings feed back into hardening.


### Phase 8: Rollout


- Internal employees first (dogfood). One week.
- Beta customers (volunteers from each customer tier) for two weeks.
- General rollout, with explicit communication to customers about what passkeys are and how recovery works.
- Existing password-based login remains available during the rollout, with a sunset date communicated.
- Six months after rollout, passwords are deprecated for new accounts; existing accounts with passwords are nudged toward passkey enrollment.


### Phase 9: Measurement


- Passkey-enrollment rate (target: >80% within 12 months).
- Authentication-method distribution.
- Failed-authentication rate by reason.
- Recovery-flow trigger rate (target: low; high recovery rate means UX is hard or users are losing devices).
- Support-ticket categories.
- Phishing-attempt success rate against passkey users (target: zero; one of the central reasons to deploy).


This is the deployment Dmitri runs. The deliverable is not just "passkeys are enabled" — it is the whole sociotechnical system, including the recovery, the audit, the rollout, and the measurement.


## 9.7 The Password Endgame


What about the existing passwords? Two paths:


**Aggressive deprecation.** New accounts are passkey-only; existing accounts are required to enroll a passkey within N days, after which the password no longer works. Concord's approach for regulated customers.


**Gradual deprecation.** Passkey enrollment is offered; password remains available; over time, password authn is made progressively less convenient (longer step-up, more friction, smaller permitted scope). Lighthouse's approach for consumer-tier customers.


In both cases, the eventual end state: passwords are gone. The transition takes years. During the transition, the application has two authentication paths (passkey and password), and the security posture is governed by the *weaker* one — the password — for users who haven't enrolled.


A particular failure mode to avoid: enrolling a passkey, then letting the password remain *unchanged* and *unrotated*. The user thinks they're protected by passkeys; the password remains breach-exposed. The application should *prompt* the user to delete their password when their passkey is registered, or auto-delete after a grace period.


## 9.8 Common Misconception


A common misconception is that passkeys are "MFA in one factor." This is partially true and partially misleading.


True: a passkey is a *possession factor* (you have the device) combined with an *inherence factor* (you authenticate to the device via biometric or PIN). The factors are combined in the local ceremony; the result is presented to the relying party as a single signed assertion.


Misleading: the relying party sees one assertion. If the user disables biometric on their device, or if the device is compromised by malware that bypasses the biometric prompt, the "multiple factors" collapse to "the device." Synced passkeys add a third trust point (the platform sync provider) which is itself a single point.


The practical implication: for high-assurance actions, step-up authentication with `userVerification: required` ensures the biometric/PIN ceremony happens fresh. For routine actions, the cached state of the session is sufficient.


## 9.9 Exercises


### Concept Check


**Q1.** Explain in one sentence each why passkeys defeat (a) credential-stuffing attacks, (b) phishing attacks, (c) breach exposure of authentication material.


**Answer:** (a) Each relying party gets a different key pair, so a passkey for `bank.example` cannot authenticate to any other site — there's nothing to "stuff" cross-site. (b) The WebAuthn signature includes the *origin* in the signed data, and the browser binds the credential to the origin; a passkey for `bank.example` produces signatures that only verify against the relying party stored for `bank.example`, so a phishing site (different origin) cannot use the passkey even if the user tries. (c) The server stores only the *public* key; a breach exposes public keys, which are useless for authentication on their own (the attacker would need the private key, which lives in the user's device's secure enclave).


**Q2.** What is the difference between a synced passkey and a device-bound passkey?


**Answer:** A synced passkey is replicated to the user's cloud account (iCloud Keychain, Google Password Manager, Microsoft Authenticator); when the user gets a new device and signs in to the cloud, the passkey appears on the new device. A device-bound passkey lives only on the device it was created on; replacing the device requires registering a new passkey. Synced is the consumer default (easier recovery, more convenient); device-bound is the high-assurance choice (no cloud-sync attack surface).


**Q3.** Why is "conditional UI" preferred over a separate "sign in with passkey" button?


**Answer:** Conditional UI integrates passkey suggestion into the existing username-field autofill experience the user is already familiar with; the user doesn't have to decide between "password" and "passkey" — they see the passkey suggestion as the natural completion of typing their username. This dramatically reduces the friction of using passkeys (which is the largest blocker to adoption) without compromising security. A separate "sign in with passkey" button introduces a decision point that some users won't take, and they fall back to passwords by default.


**Q4.** What is the recovery flow's role in the security posture, and why is a "verified email" recovery flow problematic?


**Answer:** The recovery flow's security must match the passkey's security; if recovery is weaker, the attacker bypasses the passkey by attacking recovery. A verified-email recovery is problematic when the user's email is itself protected by password-only authentication (a far weaker control than the passkey). The pattern produces a system where the passkey advertises strong security, while the actual security of the account is dominated by the email's weaker auth. The fix: either make email auth as strong as the passkey (passkey on the email account too), or use a different recovery mechanism (recovery codes, separately-verified backup device, support flow with KYC and cooling-off), or fold email auth into a federated identity story (Chapter 10).


### Application Problems


**Q1.** A user reports that they enrolled a passkey on their iPhone and then borrowed a friend's Windows laptop to log in. The laptop's browser shows no passkey suggestion. Walk through what they should do and what infrastructure supports the flow.


Hint
Hybrid transport, QR code, BLE.


**Answer:** The user clicks "use a different device" (or equivalent text) on the sign-in page; the browser displays a QR code. The user scans the QR code with their iPhone's camera. The iPhone's authenticator opens and asks for biometric. After biometric, the iPhone signs the challenge that the laptop's browser supplied (relayed via Bluetooth + a cloud proxy). The signed assertion is sent back to the laptop, which forwards to the application's server. The server verifies as a normal authentication.


Infrastructure: this is the FIDO hybrid transport. The Bluetooth Low Energy link between the phone and the laptop establishes proximity; the cloud proxy (operated by Apple, Google, or the FIDO Alliance) relays the WebAuthn protocol messages. The browser displays the QR code, manages the BLE handshake, and presents the result to the application.


The application doesn't need to do anything special; standard WebAuthn calls work. The user needs (a) the iPhone with the passkey, (b) BLE enabled on both devices, (c) cellular or wifi connectivity on the phone for the cloud proxy. The flow takes 20-30 seconds end-to-end.


**Q2.** Write the test plan for the Concord `complete_authentication` function (§9.4 code). What cases must be covered to ensure Lie #2 (fail-open) is absent?


Hint
Every branch that produces an error must be tested; every branch must produce an error, not a success placeholder.


**Answer:** Test cases:


- **Happy path.** Valid credential, matching challenge, correct signature, matching origin, monotone counter. Expect: returns a session; passkey counter advances.
- **Missing challenge.** No challenge in session (replay or stale request). Expect: AuthError; no session created.
- **Challenge mismatch.** The signed challenge doesn't match the one issued. Expect: AuthError.
- **Unknown credential ID.** The credential ID in the response is not registered to any user. Expect: AuthError; no leakage of "which credentials exist" (the error message is generic).
- **Wrong origin.** The signed clientDataJSON has a different origin. Expect: AuthError.
- **Wrong relying-party ID.** The signed authenticatorData has a different rpId hash. Expect: AuthError.
- **Invalid signature.** The signature doesn't verify against the stored public key. Expect: AuthError.
- **Counter regression.** The new sign count is less than the stored count (suggests credential cloning or replay). Expect: AuthError; the credential is flagged for security-team review.
- **User-verification flag missing when required.** For step-up flows requiring `userVerification: required`, the response lacks the UV bit. Expect: AuthError.
- **Malformed input.** The JSON is malformed; the COSE key is malformed; the signature is the wrong length. Expect: AuthError (not a Python exception that bubbles up to a 500); no placeholder user.
- **Database failure.** The passkey lookup fails (DB outage). Expect: AuthError or 503; *never* a success placeholder.


Every test must assert (a) no session is created, (b) no successful return is yielded, and (c) the response is structurally the deny-decision shape. The pattern: the function has exactly one success path (verified, valid, counter-progressed); every other path is an error.


**Q3.** Concord wants to enforce that step-up authentication for high-value transfers uses a passkey *registered on a different device* than the user's currently-active session. Sketch how this would be implemented and what the UX looks like.


**Answer:** Implementation:


- Each session record tags the passkey credential ID used for the initial sign-in.
- At step-up time for a high-value action, the application initiates a `navigator.credentials.get` request with `allowCredentials` set to the user's *other* passkeys (excluding the session's originating credential).
- The browser asks the user to authenticate with one of the other credentials. If the user only has the session's credential, the step-up fails (and prompts the user to register another).


UX:


- Routine transfers use single-passkey authentication (no step-up).
- For high-value transfers, the user clicks "Transfer" and sees: "Confirm with a different device." The UI lists the user's other registered passkeys ("your Windows laptop, your YubiKey").
- If the user is signed in from their iPhone and the other passkey is on their Windows laptop, the laptop needs to be present and unlocked. The user authenticates with biometric on the laptop; the iPhone session is granted the step-up.
- Alternatively, if a YubiKey is registered, the user inserts it and presses the button.
- If no other passkeys are registered, the step-up is blocked, and the UI prompts to register another device first.


The security gain: an attacker who has compromised one device (say, malware on the iPhone) cannot complete the high-value action without access to a second device. The friction is real and is deliberately reserved for high-value actions; routine usage is unaffected.


Caveats: cross-device assertions via hybrid transport may need special handling; the system needs to differentiate "same physical user, different device" from "same physical user, hybrid-bridge to a separate device" — sometimes those are the same security event, sometimes not.


### Think Deeper


**Q1.** Synced passkeys (the consumer default) move the security model from "credential on a device the user controls" to "credential on a cloud account the user controls." Push: is this a security regression, or a security improvement, or neither — and what threat models does it change?


**Discussion:** It depends on the threat model. Against the *classical password threats* — credential stuffing, phishing, breach exposure — synced passkeys are a clear improvement (the credential itself is unphishable, unreusable, non-breach-exposed). Against the *device-loss threat* — losing your phone — synced passkeys are an improvement (recovery via cloud sync vs. having to register a new device on each site individually). Against the *cloud-account-compromise threat* — an attacker takes over your iCloud or Google account — synced passkeys add a new failure mode: now the attacker has all your passkeys. This is a real regression compared to device-bound passkeys, where the attacker would need physical access to the device. The cloud-account-compromise threat is itself mitigated by the cloud provider's own MFA (Apple's Account Recovery, Google's 2-Step Verification, etc.); but the threat is real.


The honest framing: synced passkeys are a strict improvement against the threats the vast majority of consumer accounts face (phishing, credential stuffing) and a small regression against a less-common threat (cloud-account compromise). For most users, the tradeoff is correct. For high-assurance users (regulated industries, high-net-worth individuals, journalists in hostile environments), device-bound passkeys with separately-managed recovery may be more appropriate. The relying party can express this preference (`residentKey: required, authenticatorAttachment: cross-platform` to push toward roaming tokens), but ultimately the user's authenticator choice governs.


**Q2.** Passkey enrollment rates in 2026, even at companies that push hard on adoption, struggle to exceed 50% for consumer accounts. Why is this, and what does the residual 50% need? Reason carefully — don't just say "users are lazy."


**Discussion:** Several factors:


(a) **Familiarity gap.** Users who understand passwords (even insecurely) feel competent; passkeys are novel and the recovery story is unfamiliar. The cognitive cost of switching is real, especially for users who have built habits around password managers or even password reuse.


(b) **Device-coverage gap.** Synced passkeys require a platform sync (Apple, Google, Microsoft) that the user has set up. Users on older devices, or users who deliberately don't use platform sync (some privacy-conscious users avoid cloud-sync), lack the recovery story that makes passkeys convenient.


(c) **Cross-platform friction.** A user on Android phone + Windows laptop has Google's password manager on one and Microsoft Authenticator on the other; synced-passkey portability across platforms is still maturing in 2026. Hybrid transport helps but adds friction.


(d) **Trust hesitation.** Some users distrust biometric authentication (privacy concerns about biometric data, or technical concerns about spoofing). Passkeys, while not requiring biometric (PIN is also acceptable), are perceived as biometric-tied.


(e) **The "doesn't matter to me" gap.** Many users do not perceive credential security as a problem; their model is "I'll deal with it if I get phished." Passkey enrollment requires opting in to additional setup work for a benefit they don't yet feel.


What the residual 50% needs:


- **Default-on.** New accounts created passkey-only (no password ever set). Lighthouse's path for new accounts.
- **Education** that connects the user's personal threat (your password was in a breach; here's how passkeys help) rather than abstract security claims.
- **Cross-platform sync improvements.** The platform vendors are converging on better interoperability; 2027-2028 should see passkey portability that works across ecosystems by default.
- **Recovery flows that work.** Many users hesitate because they fear lockout. A demonstrably reliable recovery story (preferably one they've tested) reduces this fear.
- **The shape of the relying party's enforcement.** Aggressive deprecation (Concord) gets to higher enrollment faster than gradual deprecation (Lighthouse's consumer path).


The honest framing: passkey adoption is a multi-year sociotechnical transition. The technology is ready; the social side takes time. Working security engineers in 2026 are running multi-year programs, not single deploys.


**Q3.** §9.5 sketched several recovery flows. Argue: should the security engineer's preference be (a) for many backup authenticators, (b) for a single high-assurance recovery flow with strict identity verification, or (c) for federated recovery via a parent identity provider? Why?


**Discussion:** The honest answer is "all three, in different layers."


(a) **Many backup authenticators** is the cheapest, most user-friendly recovery: the user has redundancy. The right default for most consumer applications. The risk: the user *thinks* they have backups but in practice the backups are out of sync, broken, or themselves compromised.


(b) **Single high-assurance recovery flow** is the right *fallback* when (a) fails. The strict identity verification (in person, with documents, with cooling-off period) means it's slow and expensive, but it's reliable. Concord uses this for the regulated finance environment. The risk: it's the social-engineering target, and the human verifying must be trained to detect attacks.


(c) **Federated recovery via a parent IdP** is the right approach when the user's identity is anchored in the IdP (corporate accounts, university accounts, large-platform-mediated identities). The parent IdP handles recovery; your application trusts the IdP's decision. The risk: the parent IdP becomes a single point of failure; a compromise there cascades.


The pragmatic posture: encourage (a) for most users; provide (b) for high-value accounts and as the fallback; use (c) when the use case calls for federation (Chapter 10). Document the trust dependencies clearly so security engineers reviewing the system can see where recovery's strength resides.


## Chapter Summary


This chapter walked the passkey transition: WebAuthn and FIDO2 as the underlying standards; ES256/EdDSA as the cryptographic shape; the registration and authentication ceremonies; the deny-by-default implementation pattern that closes **Thread C Lie #2** (fail-open auth); conditional UI for friction-free sign-in; hybrid transport for cross-device flows; and — most engineering-heavy — the recovery flows that determine whether passkeys actually work in practice.


**Binding Workflow #4** — Dmitri's deployment at Concord — is the working template for what a real passkey rollout looks like in a regulated environment: phased rollout, multiple authenticators required, recovery codes plus support flow with KYC and cooling-off, step-up for high-value actions, structured audit, measurement.


Passkeys do not eliminate the *human* attack surface. Social engineering, malware, hostile co-resident processes, and (for synced passkeys) cloud-account compromise remain. But they eliminate the entire class of "password attacks" — credential stuffing, phishing, breach replay, weak-password guessing — that dominates consumer-account compromise in 2026. The investment is worth it.


Chapter 10 picks up federation: when authentication crosses organizational boundaries, OIDC, OAuth 2.1, and SAML compose the trust chain.

© Socratopia — socratopia.app← PreviousTLS 1.3 and the Post-Quantum MigrationNext →OIDC, OAuth 2.1, SAML — Federation in 2026•*Want to sketch a phased passkey rollout for a product you actually own, modeled on Dmitri's Concord deployment — and design a recovery flow that doesn't quietly undo the security gain?

Download FreeSocratopia · No reading required · No language barrier