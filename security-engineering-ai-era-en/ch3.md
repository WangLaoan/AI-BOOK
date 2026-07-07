# Chapter 3: The OWASP Top 10 Recalibrated for 2026


The OWASP Top 10 is the canonical sanity-check list for application security: the failures that show up over and over again in real applications, ordered roughly by frequency-of-occurrence and impact. It is not a security plan, and it is not a complete vulnerability catalog. This chapter and the next three walk the specific recurring patterns within the threat categories the previous chapter named.


The list has been published every few years since 2003. Each new edition reorders, collapses, and adds; the categories on the 2026 list are not the same as on the 2017 list, and the differences matter. Three things have changed enough since the most recent prior edition that the 2026 list takes a recognizably different shape:


1. **AI-specific entries** have been folded in (or, for the dedicated OWASP LLM Top 10 published as a separate document, cross-referenced; we treat both here as part of the "Top 10 a 2026 engineer should reflex against").
2. **Old categories have collapsed.** XML External Entities (XXE), Insecure Deserialization, and Server-Side Request Forgery (SSRF) used to be standalone entries; they have folded into broader "injection-class" or "design-class" categories whose mitigation is shared.
3. **Logging-and-monitoring** has been promoted from a low-tier entry to a core one, because the *response* to an attack matters as much as preventing it, a point we will see again in Part VII.


We walk the list in the order an engineer would encounter it in a real audit, not in a particular publication's ordinal numbering. For each entry, we name the failure, walk a concrete example, name the mitigation, and connect to later chapters where the mitigation is built. The point is not that you memorize the list. When you encounter a feature, you reflexively walk the list in your head and ask which entries apply.


Yara at Lighthouse spends the first three weeks of her tenure auditing Lighthouse's existing application against this list, before turning to the new AI HR Assistant feature. We use her audit findings as the worked examples.


## 3.1 Broken Access Control


The most common failure on the Top 10 in 2020, 2021, and (per OWASP's data) 2026 is access control done wrong. The category is broad: any time the system enforces "who is allowed to do what" incorrectly, the failure lives here.


### Patterns


- **Insecure Direct Object Reference (IDOR).** The API accepts a resource ID from the user and serves the resource without checking that the user is authorized to view it. `GET /api/employee/42/salary` returns employee 42's salary even though the caller is not employee 42, not their manager, and not in HR.
- **Missing function-level authorization.** The admin endpoint is exposed at `/api/admin/...` but the only protection is "the frontend doesn't show the link to non-admins." An attacker who hits the URL directly gets in.
- **Privilege confusion across multi-tenancy.** Tenant A's user can read tenant B's data because the query joins on user ID without joining on tenant ID. Yara's Lighthouse audit found two instances of this; both were fixed before the audit was done.
- **Force-browsing past the authorization check.** The first request is authenticated and authorized; the second request, on the same session, hits a different endpoint that "forgot" to re-check. Common with file-download endpoints, with PDF-generation endpoints, with admin-API endpoints that were added in a hurry.
- **Authorization checks done in the frontend only.** The button is hidden, but the API doesn't care; an attacker who curls the API has full access.


### Mitigation


The structural answer is **deny-by-default authorization at the API gateway or service layer**, expressed as policy-as-code (Chapter 12), tested with multi-tenant fixtures, and audited continuously. Deny-by-default means: every endpoint requires an *explicit* `allow` decision; an endpoint that does not specify is forbidden.


For IDOR specifically, the pattern is **authorization-by-relationship** (ReBAC; Chapter 12). Don't ask "is this user an admin?"; ask "is this user in a relationship with this resource that permits this action?" — and resolve the question by looking the relationship up in an authoritative store, not by inferring from the URL.


We treat this in depth in Chapter 12 and revisit in Chapter 20 (agent authorization).


### Common Misconception


A common misconception is that "we have OAuth" or "we have JWTs" means access control is solved. OAuth and JWT solve *authentication* (and, for OAuth specifically, *delegation*). They say nothing about whether an authenticated request is *authorized* to access the particular resource it asks for. Broken access control is the gap between "we know who is calling" and "we know they should be allowed to do this." A JWT in the header is the *input* to the authorization decision, not the decision.


## 3.2 Cryptographic Failures


Failures in this category produce information-disclosure threats. The classical name was "Sensitive Data Exposure"; the 2021 renaming to "Cryptographic Failures" sharpened the focus.


### Patterns


- **Data not encrypted in transit.** A service in your mesh listens on plaintext HTTP because it's "internal." If the mesh is ever compromised, or if a routing change exposes the service, the data leaks.
- **Data not encrypted at rest, when the threat model says it should be.** Backups stored in S3 with default encryption but without per-object KMS keys (so anyone with `s3:GetObject` can read them). Database backups copied to a less-protected secondary region.
- **Weak or deprecated algorithms.** MD5 password hashes, SHA-1 signatures, RC4 ciphersuites, RSA with PKCS#1 v1.5 padding, TLS 1.0/1.1. These were obsolete years ago and still appear in production.
- **Plausible-but-wrong primitives — Lie #1.** AES-GCM with a fixed IV; ECB mode "because the docs showed it"; HMAC with a too-short key; reusing the same key for encryption and signing. The code calls the right library; the parameters are wrong.
- **Passwords stored without password-hashing functions.** Passwords as plaintext, or as SHA-256, or as bcrypt with insufficient work factor.
- **Improper secret handling.** Encryption keys in environment variables; TLS private keys checked into git; signing keys passed as command-line arguments (visible in `ps`).
- **Information disclosure to LLM vendors.** A new 2026 entry. Sending plaintext PII to an LLM API without a data-processing agreement, or with one that does not constrain training-data reuse, is a cryptographic-failure-shaped threat: data left your trust boundary without the protections its sensitivity required.


### Mitigation


Use library-level primitives, not raw ones (Chapter 7). Use TLS 1.3 with hybrid post-quantum key exchange (Chapter 8). Use KMS-managed envelope encryption for data at rest (Chapter 13). Use Argon2id for password hashing. Use a secrets manager for keys (Chapter 13). For LLM vendor flows, treat the LLM API call as a trust-boundary crossing and apply data minimization, DPA, and (where the regulator demands) consent.


### Common Misconception


"We use TLS" does not mean cryptographic failures are addressed. TLS protects data in transit, which is the *easiest* of the surfaces. Data at rest, data in backups, data shipped to vendors, data in logs, data in caches: all are in scope. A 2026 audit that finds TLS configured correctly and stops is incomplete.


## 3.3 Injection


The category that used to be #1 has slipped to mid-list because frameworks and ORMs have made the *common* cases harder to get wrong. But the category has *expanded* to include new injection shapes that 2026 introduces.


### Patterns


- **SQL injection.** Still alive. Most common modern source: code that builds queries via string concatenation despite an available ORM, often in ad-hoc reporting endpoints or migration scripts where the ORM didn't fit. Yara found one of these at Lighthouse — a CSV-export endpoint that interpolated a customer-supplied column list directly into the query.
- **NoSQL injection.** Less famous but easier to get wrong because the parameterization story for MongoDB, Redis, and others is less ergonomic than for SQL. A common variant: passing user-controlled JSON straight into a query operator (`{$ne: ""}` in MongoDB to bypass a "must equal" check).
- **Command injection.** A backend shells out to ImageMagick, ffmpeg, or `git`, and a user-controlled filename or argument ends up unquoted. Worse in dynamic languages where the temptation to use the string form of `exec` is high.
- **LDAP injection.** Less common, still around in enterprise auth integrations.
- **Cross-site scripting (XSS).** Logically an injection into the browser's HTML parser rather than a query engine, and is the most-encountered injection in modern web apps. Discussed in §3.5 and §4.x.
- **Server-side request forgery (SSRF).** Folded into injection in the 2021 update. The pattern: the server takes a URL from the user and fetches it (image proxy, webhook callback, link-preview service); the user supplies `http://169.254.169.254/latest/meta-data/iam/security-credentials/` (the AWS metadata service) and reads the server's cloud credentials. Critical class because it produces full credential theft from one untrusted URL.
- **Template injection.** User-controlled input rendered through a template engine without escaping. Server-side template injection (SSTI) is severe because it can produce remote code execution.
- **Prompt injection.** The 2026 injection shape with no clean separator between instructions and data. Distinct from the above because there is no syntactic boundary in the LLM's input that distinguishes the application's instructions from the user's content. We treat it in depth in Chapter 19; we name it here because it belongs in the engineer's reflex.


### Mitigation


For SQL, NoSQL, LDAP, and template injection: **never build the query/document/template with string concatenation**. Use parameterized queries, ORM query builders, prepared statements, or context-aware template engines that auto-escape.


For command injection: **use safe-exec APIs** (`exec` variants that take a list of arguments rather than a string; `subprocess.run(args, shell=False)` in Python; `exec.Command(name, args...)` in Go). Avoid shell-string composition entirely.


For XSS: **context-aware output encoding** plus Content Security Policy (Chapter 5).


For SSRF: **deny-by-default outbound network policy** for any service that fetches URLs (allowlist of target hosts, blocklist of metadata-service IPs and link-local ranges, no following redirects to private IPs). Modern cloud providers (AWS IMDSv2, GCP metadata server with `Metadata-Flavor: Google` header) have built-in SSRF mitigations *if you opt in*.


For prompt injection: capability minimization, output domain restriction, irreversible-action gates (Chapter 19).


## 3.4 Insecure Design


A 2021 addition to the Top 10 that captures the failures that are not bugs in a particular component but are *missing-by-design*: the threat model that wasn't done, the security control that wasn't planned, the dangerous interaction between two components that nobody noticed.


### Patterns


- **No threat model at design time.** The team did not ask "what can go wrong?" The result is that controls are added reactively after each incident, never coherently.
- **Insufficient rate limiting.** A login endpoint with no rate limit. A password-reset endpoint that an attacker can spam to enumerate registered emails. An API endpoint where each call costs the company money (LLM API!) but is not metered per caller.
- **Unsafe default configurations.** The cloud bucket is created with public read; the database is provisioned with `0.0.0.0/0` ingress on port 5432; the new microservice is deployed with admin-level cloud credentials "for now."
- **Missing irreversible-action confirmation.** "Delete account" has no confirmation. "Pay 50,000 USD" has no second-factor. The destructive action is one click away from any flow.
- **Confused trust placement.** The frontend enforces a check the backend should enforce. The vendor enforces a check we should enforce.


### Mitigation


Threat modeling as a habit (Chapter 2). Rate limits as a deliverable, not an afterthought. Secure-by-default platform primitives (the developer cannot ship a public S3 bucket because the IaC module forbids it; the platform team ships the right primitive by default — a B154 callback). Irreversible-action gates (Chapter 20 names the pattern in the agent context, but it applies broadly).


## 3.5 Security Misconfiguration


The category that catches everything-not-otherwise-categorized at the configuration layer.


### Patterns


- **Default credentials.** The admin web UI on the appliance has username `admin` and password `admin`, and somebody forgot to change it. Embedded systems are still rife with this; cloud-deployed software occasionally still is.
- **Verbose error messages in production.** A 500 response that includes the stack trace, the connection string, and the database schema. Helpful for an attacker; never seen by the user who triggered it because the frontend shows "Something went wrong."
- **Unpatched components.** A known CVE on an internet-facing component, fix not deployed.
- **Permissive CORS.** `Access-Control-Allow-Origin: *` on an endpoint that returns sensitive data. The Top 10 traditionally puts CORS misconfigurations here; we treat them more fully in Chapter 5.
- **Unnecessary services exposed.** The admin port reachable from the internet; the metrics endpoint with no authentication; the debug endpoint left enabled in production.
- **Cloud misconfigurations.** Public S3 buckets, over-permissioned IAM, security groups too open. CSPM (Chapter 17) targets this category specifically.
- **IaC with 2022-stale patterns — Lie #5.** An LLM-generated Terraform module that uses deprecated KMS key policies, misses post-2024 service controls, and has SGs allowing `0.0.0.0/0` on port 22. The infrastructure looks structured; the patterns are obsolete.


### Mitigation


CSPM and IaC scanning at code time (Chapter 17). Configuration-as-code with policy-as-code review (Chapter 12 + Chapter 17). A "secure baseline" template for every common component, owned by the platform team. Default-deny everywhere, with explicit allows.


## 3.6 Vulnerable and Outdated Components


A category by itself because of how common and how impactful the failure is.


### Patterns


- **Direct dependencies with known CVEs.** A library two versions behind the patched release.
- **Transitive dependencies with known CVEs.** A library you don't import directly, pulled in by something you do, with a critical vulnerability that no individual reading your `package.json` would spot.
- **Compromised dependencies (the XZ utils class).** A library that *was* trusted, taken over by a malicious maintainer, and now ships a backdoor in the next release. CVE may not yet be filed; the package still appears clean to a CVE-only scanner.
- **Outdated runtimes.** Node 14 in production three years after end-of-life; Python 2; an EOL JDK.
- **Outdated container base images.** A base image that hasn't been refreshed in eighteen months and ships old versions of `libc`, `openssl`, and `glibc`.


### Mitigation


Dependency scanning at build time, with policy enforcement (Snyk, Socket, GitHub Dependabot, Renovate). Behavioral scanning that flags suspicious package behavior, not just known CVEs. SBOM generation and consumption (Chapter 14). A discipline for *responding* to a flagged vulnerability: most teams have a flag, few teams have a triage pipeline.


We treat this in depth in Chapter 15.


## 3.7 Identification and Authentication Failures


Authentication, narrowly, is "we know who you are." Failures here produce spoofing threats.


### Patterns


- **Weak password requirements.** Allowing `password123`; not checking against a breach corpus. (See §3.8 for storage; this entry is about the *acceptance* side.)
- **No multi-factor on sensitive accounts.** Admins logging in with passwords only.
- **Insecure recovery flows.** "Forgot password" with security questions whose answers are on the user's LinkedIn. Recovery via SMS to a number that's also the second factor (no protection against SIM swap).
- **Session-management bugs.** Sessions that don't expire; sessions that survive password change; session IDs that are predictable; session cookies missing Secure/HttpOnly/SameSite.
- **Authentication-by-something-other-than-authentication.** Trusting the IP address; trusting a custom header; trusting the User-Agent.
- **Fail-open authentication — Lie #2.** An LLM-written or human-written authn function whose exception path returns a placeholder user. Yara found one of these at Lighthouse in week two — an internal admin API where the JWT-verification function had been refactored, and the refactored version returned `{user: {role: 'admin'}}` on a parse error "for backwards compatibility."


### Mitigation


Passkeys for everything that can support them (Chapter 9). OIDC + OAuth 2.1 with PKCE for federation (Chapter 10). Workload identity for service-to-service (Chapter 11). Breached-password lookup. Mandatory MFA, with FIDO2 hardware tokens for admins. A *security-test suite* that drives the error paths of every authentication function and asserts deny-by-default.


## 3.8 Software and Data Integrity Failures


A 2021 entry that captures the failures around *what code runs* and *what data we trust*.


### Patterns


- **Unsigned updates.** A deploy pipeline that pulls the latest container image from a registry without verifying signatures.
- **Auto-update without provenance.** Production servers configured to `apt-get upgrade` from arbitrary mirrors.
- **CI/CD pipeline compromise.** A poisoned GitHub Action; a self-hosted runner that accepts jobs from forks; a malicious post-merge hook.
- **Deserialization of untrusted data.** What used to be its own Top 10 entry. The pattern: the application deserializes a binary blob from the user (Java's `ObjectInputStream`, Python's `pickle`, Ruby's `Marshal`) and the deserialization process is, in those formats, effectively `eval`. Don't.
- **Trusting model artifacts without provenance.** A 2026 entry: pulling a model from Hugging Face into production without verifying the publisher, the dataset, or the hash. Chapter 23.


### Mitigation


Sigstore-signed artifacts, SLSA Build Level 3, in-toto attestations (Chapter 14). Signed commits and gitsign (Chapter 16). Model cards and dataset provenance (Chapter 23). Never use `pickle` or its cousins on untrusted input; if you must serialize across an untrusted boundary, use a *data-only* format (JSON, Protobuf, MessagePack) and validate.


## 3.9 Security Logging and Monitoring Failures


Logging used to be a low-priority entry. It has moved up because the *response* to an attack matters as much as the prevention.


### Patterns


- **No logs at the security-relevant boundaries.** Authentication events, authorization decisions, administrative actions, configuration changes, data exports. If any of these are not logged with structured event records, you cannot do incident response.
- **Logs that don't include the subject.** "User performed action" with no user ID.
- **Logs without immutability.** An attacker with admin access can edit the logs after compromising the system. Without an append-only or signed log, you cannot reconstruct what happened.
- **No log retention.** Logs roll off after seven days; the incident was sixty days ago. (Long retention is a legal/cost decision, but *some* retention is non-negotiable.)
- **No alerts.** Logs exist; nobody is paged when something is wrong.
- **AI-specific logging gaps.** No record of which prompts were sent to the LLM vendor; no record of retrieval results; no record of agent tool invocations. These produce IR-impossible incidents: you cannot tell whether a prompt-injection attack succeeded if you did not log the prompt and the response.


### Mitigation


A SIEM pipeline (Chapter 25). Detection-as-code (Chapter 26). Append-only audit logs with cryptographic chaining (Chapter 21 names the pattern in the agent context). Standardized event schemas across services. Specific logging requirements for AI features (Chapter 25, §25.5).


## 3.10 Server-Side Request Forgery — and the new entries


SSRF was its own Top 10 entry in 2021; it has folded into Injection in 2026's framing. Treated above in §3.3.


The other "new" entries that an engineer should know about in 2026:


### Prompt Injection (LLM Top 10 #1)


Treated above and in depth in Chapter 19.


### Insecure Output Handling (LLM Top 10 #2)


The model's output is *untrusted input* to whatever consumes it: the browser, the database, the shell, another LLM. If you take a model's output and pass it through `eval`, into an HTML template without encoding, or into a SQL query without parameterization, you have created a new injection surface. Yara's audit flagged a Lighthouse internal dashboard that took LLM-generated suggestions and rendered them as HTML; XSS-by-LLM.


### Training Data Poisoning (LLM Top 10 #3)


The model's behavior is determined by its training data. If an attacker can poison the data (whether at pre-training, fine-tuning, or retrieval-augmentation time), they can shape the model's outputs. Chapter 22.


### Model Denial of Service (LLM Top 10 #4)


Inputs crafted to consume unbounded resources: long context windows, recursive prompts, expensive tool chains. Budget-exhaustion attacks. Mitigation: per-user rate limits, per-customer budget caps, input length validation.


### Supply Chain Vulnerabilities (LLM Top 10 #5)


Same shape as classical supply chain, but applied to *model* artifacts: where did the model come from, who fine-tuned it, what is in the training data, can we verify the hash? Chapter 23.


### Sensitive Information Disclosure (LLM Top 10 #6)


The model can be coaxed into revealing data from its training set or from its current context, including (in the context case) the system prompt, the retrieval results, and prior conversation. Mitigation: don't put secrets in the system prompt (yes, this is shouting); structured output where possible; output validation that catches obvious leakage patterns.


### Insecure Plugin Design (LLM Top 10 #7)


The agent's tools have overbroad scopes (Lie #6). Or they take string parameters that get interpreted as commands. Or they accept structured outputs without validation. Chapter 20.


### Excessive Agency (LLM Top 10 #8)


The agent has more capability than it needs for the task. The capability minimization principle (Chapter 19, Chapter 20).


### Overreliance (LLM Top 10 #9)


The user (or another part of the system) trusts the model's output where they should verify it. Mitigation is partly UX (show the user what's a model output vs. a system-verified fact) and partly process (don't make irreversible decisions based on unverified model outputs).


### Model Theft (LLM Top 10 #10)


Extraction attacks, embedding-stealing, query-volume-based model reconstruction. Chapter 22.


The OWASP LLM Top 10 cross-refs the standard Top 10: Insecure Output Handling is a flavor of Injection; Insecure Plugin Design is a flavor of Broken Access Control + Insecure Design; Sensitive Information Disclosure is a flavor of Cryptographic Failures. The point is not to memorize which list a particular failure is on; the point is that, in 2026, the engineer's reflex must include both lists.


### Common Misconception


A persistent misconception is that "we passed our OWASP audit" is a meaningful security claim. The Top 10 is a starting point, not a finish line. A system that has no Top 10 failures and still has, say, a confused-deputy in its tool-using agent path (Lie #3, which doesn't fit cleanly into any single Top 10 entry), or an indirect-prompt-injection surface in its retrieval store (which is partially LLM Top 10 #1 and partially LLM Top 10 #3 and partially a new threat that doesn't appear on either list yet), is still vulnerable in the specific ways the threat model for *that system* should have surfaced. The Top 10 is reflex; the threat model is judgment.


## 3.11 Yara's First-Audit Findings at Lighthouse


This section sketches what Yara's three-week audit produced. It is the kind of document a working AppSec engineer hands to engineering management at the end of an audit.


**Summary.** Lighthouse's existing application (pre-AI-HR-Assistant) is well-built relative to the 2026 baseline. Two HIGH-priority findings (one in Broken Access Control, one in Identification and Authentication Failures), six MEDIUM (across Misconfiguration, Vulnerable Components, and Logging), and twelve LOW (mostly hygiene). The application is closer to "ready" than the team had assumed; the AI HR Assistant work in §2.5's threat model is where the *new* exposure is, and the recommendations focus there.


**HIGH-1 (Broken Access Control).** A multi-tenancy bug in the analytics-export endpoint: tenant ID is taken from a request parameter rather than from the authenticated session, allowing a user from tenant A to export tenant B's data by guessing the ID. Mitigation: change the endpoint to derive tenant from session; add an integration test with a two-tenant fixture that asserts the cross-tenant request fails. Owner: backend engineering. Estimate: half a sprint.


**HIGH-2 (Identification and Authentication Failures, Lie #2).** The internal admin API's JWT-verification function returns an admin placeholder on parse error. Caught in code review; root cause is an LLM-written refactor merged without security-test coverage. Mitigation: rewrite to fail-closed; add deny-by-default test suite for every authn function. Recommend a permanent security-test pattern: every authn function must have a test that drives at least one parse error and asserts denial. Owner: backend engineering. Estimate: one sprint.


**MEDIUM-1 (Cryptographic Failures).** Password reset tokens are random 16-character strings; should be at least 256-bit random tokens with no predictable structure, with single-use semantics enforced at the database level (not just in code). Mitigation: token format change + database constraint. Owner: backend engineering.


**MEDIUM-2 (Security Misconfiguration).** Two production S3 buckets created in 2022 have default encryption but no Object Lock and no MFA-delete. Not currently public; if compromised, no backup-poisoning resistance. Mitigation: enable Object Lock in compliance mode for backup buckets; update IaC module to default this on. Owner: platform team.


**MEDIUM-3 (Vulnerable and Outdated Components).** Three transitive dependencies with known critical CVEs, none in critical code paths. Mitigation: upgrade or replace. Owner: each owning team.


**MEDIUM-4 (Security Logging and Monitoring Failures).** Authentication events are logged; authorization decisions are not. Cannot reconstruct "who tried to read what and was denied" for incident response. Mitigation: structured authz-decision logging at the API gateway. Owner: platform team + Yara.


**MEDIUM-5 (Identification and Authentication Failures).** No breached-password lookup at registration or password change. Mitigation: integrate breached-password API. Owner: backend engineering.


**MEDIUM-6 (Insecure Design).** No rate limit on the password-reset endpoint. Mitigation: per-IP and per-email rate limit; bot detection (Chapter 28). Owner: backend engineering.


The twelve LOWs are documented separately and tracked.


**Recommendations on the AI HR Assistant feature (Forward-looking).** The threat model in §2.5 is the working document. The HIGH/MEDIUM findings above are pre-existing application work; the AI HR Assistant introduces new surfaces (T01, T02, T03 in particular) that the next quarter's work plans against. The audit recommends that the AI HR Assistant launch wait until: (a) HIGH-2 is fixed (the fail-open auth pattern would be devastating in the AI feature too), (b) MEDIUM-4 is fixed (the authz-decision logging is non-negotiable for AI-feature IR), and (c) the team has run a red-team exercise specifically against the prompt-injection surface (T01) before customer launch — coordinated with Tomás (Chapter 29).


Yara presents this to engineering management. The CTO accepts the launch hold on HIGH-2 and MEDIUM-4. The AI HR Assistant feature is rescheduled by two weeks.


## 3.12 Exercises


### Concept Check


**Q1.** Name the top three OWASP categories by frequency in the 2026 list and give a one-sentence diagnostic for each.


**Answer:** (1) Broken Access Control — diagnostic: for every endpoint, can a user with one identity access another identity's resources by changing a parameter or hitting a different URL? (2) Cryptographic Failures — diagnostic: trace every flow of sensitive data through the system and identify each segment where the data is not protected at the strength the threat model demands. (3) Injection — diagnostic: for every place where user-controlled data is combined with a query, command, template, or model prompt, is the combination done with a parameterization API (or, for the LLM case, with capability minimization), or is it done with string concatenation?


**Q2.** Lie #2 in the chapter's framing (the fail-open authn function) falls into which OWASP category, and why is the LLM-distinctive flavor harder to catch than the human-written flavor?


**Answer:** Identification and Authentication Failures. The LLM-distinctive flavor is harder to catch because (a) the LLM produces *plausibly-structured* error-handling code with surface-level patterns that match "good engineering" (try/except, "graceful fallback," "to avoid breaking the user's experience"); (b) the placeholder user object often looks like an empty user (`{user: null}`) at a glance but, on the way to the role check, ends up triggering "if null, default to admin" because some upstream code does that; (c) the test suite typically covers the happy path and one or two simple errors, not the obscure exception paths the LLM's try/except is broad enough to swallow. The human-written flavor is more likely to be either a complete oversight (no handler) or a deliberate "TODO fix later" that someone shipped.


**Q3.** SSRF was its own OWASP entry in 2021 and has been folded into Injection in 2026. Why does the folding make pedagogical sense, and what is one defense pattern that applies to SSRF specifically?


**Answer:** The folding makes sense because the *mechanism* of SSRF is injection — the server takes attacker-controlled data (a URL) and uses it to construct a network request (analogous to constructing a query). The fix is the same shape as injection in general: don't combine user input with the operation without validation; restrict the combination to a known-safe surface. The defense pattern specific to SSRF: a default-deny outbound network policy for the service, with an allowlist of permitted target hosts and an explicit block on link-local and cloud metadata IPs (`169.254.169.254`, `fd00:ec2::254`). Modern cloud providers' metadata services have hardened defaults (IMDSv2 on AWS requires a session token), but the *application-level* SSRF defense remains an explicit allowlist.


**Q4.** What is the difference between "Logging exists" and "Logging is a control"?


**Answer:** Logging exists if there are log files. Logging is a *control* if (a) the log records capture the security-relevant fields (subject identity, action, target, timestamp, result); (b) the log records are immutable to the entities being logged about (an attacker with admin access cannot rewrite them); (c) the logs are retained for a duration appropriate to the threat model and the regulatory environment; and (d) someone is alerted, or someone can query, when something in the logs warrants attention. Logging that lacks any of those four properties is not a security control — it is at best a debugging aid.


### Application Problems


**Q1.** Yara's audit found HIGH-1 (a multi-tenancy bug in the analytics-export endpoint) and HIGH-2 (a fail-open auth function). Sketch a test plan that catches *both* classes of bug going forward, not just these specific instances.


Hint
For HIGH-1, what fixture would you build? For HIGH-2, what assertion would every authn function need to satisfy?


**Answer:** For HIGH-1: build a two-tenant integration fixture (Tenant A, Tenant B), seeded with deliberately overlapping resource IDs across tenants. For every endpoint that takes a resource ID, the test plan runs as Tenant A's user and (a) reads the user's own resource — must succeed; (b) reads Tenant B's resource by ID — must return 403 or 404, not the resource. Codify this as a parameterized test that runs against every resource-fetching endpoint in the API; the parameterization is the endpoint list, the assertion is cross-tenant denial. For HIGH-2: a deny-by-default test pattern. Every authn function must have a test suite that includes (a) the happy path, (b) at least one parse error on the token, (c) at least one expired token, (d) at least one token with a mutated signature, and (e) at least one missing token. All four error cases must result in deny-decisions; if any of them returns an authenticated user object, the test fails. Codify the pattern as a base test class that every authn module imports. Going forward, when a new authn function is added (or refactored — the case that bit Lighthouse), the base test class flags missing coverage.


**Q2.** §3.10 describes "Insecure Output Handling" as the OWASP LLM Top 10 #2 — model output being treated as trusted by a downstream component. Take Lighthouse's internal dashboard finding (LLM-generated suggestions rendered as HTML, producing XSS-by-LLM). Walk the fix in detail: where exactly is the encoding boundary, what does the right code look like, and what should the test be?


**Answer:** The encoding boundary is between the dashboard's *server* (which receives the LLM output) and the *browser* (which renders it). The right fix is at the rendering site: use the template engine's context-aware HTML escaping (e.g., React's JSX auto-escapes, or Jinja2's `|e` filter, or Go's `html/template` package) so that any user-or-model-supplied text is rendered as text, not as HTML. The wrong fix is "filter the LLM output for `&#x3C;script>` tags" — this is a blocklist, the LLM can produce HTML in dozens of evasive forms, and the right answer is to encode at output. If the dashboard *intentionally* wants the LLM to produce HTML (e.g., for formatting), then it needs an HTML sanitizer (DOMPurify, bleach) configured with an explicit allowlist of tags and attributes, and CSP set on the dashboard page to prevent script execution even if a sanitizer bug lets a tag slip through (Chapter 5). The test: a unit test that feeds the rendering function a string containing `&#x3C;script>alert(1)&#x3C;/script>` and asserts the rendered output is the *encoded* version (`&#x26;lt;script&#x26;gt;alert(1)&#x26;lt;/script&#x26;gt;`), and an integration test that uses a headless browser to render a page containing LLM-output and asserts no script execution occurred.


**Q3.** §3.4 (Insecure Design) lists "no threat model at design time" as a pattern. Yara's audit produced an unusual finding: Lighthouse *does* threat-model its features, but the threat models for the pre-AI features are *uneven* — some are thorough, some are skeletal. Sketch a process recommendation that would raise the floor on threat-model quality without raising the ceiling (you don't want to make threat modeling more expensive for features that don't need depth).


**Answer:** A two-tier approach. Tier 1 (default, fast): every feature ships with a *threat-model template* filled in — a short structured document with the four questions answered briefly, a small diagram (or a link to an existing one), and a checklist of "does this feature touch any of the following sensitivities? (PII, payments, auth, AI components, third-party integration, customer-managed config)". If none of the checklist items apply, Tier 1 is sufficient. Tier 2 (when triggered by the checklist): the feature triggers a Tier 2 threat-modeling session — the full STRIDE workshop of §2.5, scheduled at design time, with the security engineer present. The recommendation: the engineering team owns Tier 1 with security as reviewer; security owns scheduling Tier 2; the *trigger* (Tier 1 checklist) is the lightweight mechanism that raises the floor. A feature that does not touch any sensitivity goes through Tier 1 and is done in twenty minutes; a feature that does triggers the full workshop. The cost of Tier 1 is small enough that "we don't have time" is no longer a defense, and the workshop is reserved for the features that actually need it.


### Think Deeper


**Q1.** The OWASP Top 10 has shifted over twenty years — categories collapse, new categories appear, old categories drop. Pick one of the entries that has *moved up* between the 2017 and 2026 lists (Broken Access Control's rise, Cryptographic Failures' renaming, Insecure Design's introduction) and one that has *moved down or merged* (XXE, deserialization, SSRF folding). For each, argue: did the shift reflect a real change in the field, or did it reflect a change in OWASP's measurement methodology? How would you tell?


**Discussion:** The honest answer is "both." Broken Access Control moved up because OWASP's data, drawn from a broader set of vulnerability disclosures, showed that frequency-of-occurrence had stayed high while developer-tooling improvements had reduced the frequency of injection (which dropped). One could read this as "developers got better at injection" — which is partly true, due to ORM defaults — and "developers stayed the same at access control" — which is also true, because access control is feature-by-feature, doesn't have a single library defense, and is harder to scan for. The XXE/deserialization/SSRF folding reflected a *taxonomy* judgment: these are all injection-shaped failures with shared mitigations (don't parse untrusted XML with external-entity support enabled; don't deserialize untrusted data; don't fetch untrusted URLs). Folding them simplifies pedagogy; it does not mean they have become less important. The methodology-versus-reality distinction is testable: if the field has genuinely improved, you should see a downward trend in disclosed vulnerabilities of that class. For SQL injection, the trend is real and downward (frameworks helped). For SSRF, the trend is upward in absolute terms but stable in fraction-of-disclosures, because cloud metadata services are a richer target than 2017. The careful reader of the Top 10 reads the *methodology section* of each edition and the *commentary* alongside, not just the ordered list.


**Q2.** §3.10's discussion of the OWASP LLM Top 10 has a hidden tension: ten LLM-specific entries, several of which overlap with the standard Top 10. Is the right move (a) to maintain two parallel lists, (b) to fold the LLM-specific entries back into the standard list with cross-references, or (c) to recognize that "OWASP Top 10" as a single ordered list is reaching the limits of what a ten-entry list can usefully convey, and propose a different structure?


**Discussion:** Productive disagreement here. The case for (a): the audiences are different — the standard Top 10 is for general web application engineers; the LLM Top 10 is for engineers building LLM applications, who have a different working surface. The case for (b): the *failure modes* are unified at the right level of abstraction — Insecure Output Handling is Injection's LLM variant — and maintaining parallel lists fragments the engineer's mental model and lets failure modes fall through the gap between the lists. The case for (c): a ten-entry ordered list was always a pedagogical compromise; the field's surface is larger than ten entries can usefully name, and the move toward CWE (Common Weakness Enumeration) as a richer taxonomy is the better long-term direction. The author's own position: (b) is right for most teams in 2026 — fold the LLM Top 10 into the standard Top 10 mentally, with the understanding that "Injection" includes prompt injection, "Broken Access Control" includes confused-deputy in agents, "Cryptographic Failures" includes information disclosure to LLM vendors, etc. The mental model is unified; the failure to catalog is at the limits of cataloging in any system.


**Q3.** Yara's audit produced a recommendation that the AI HR Assistant launch be held until the application's *existing* HIGH findings are fixed. Argue both sides: when should a new feature's launch be held for pre-existing security issues, and when is that an over-application of caution that slows the organization more than it helps?


**Discussion:** The case for holding: HIGH-2 (fail-open auth) is in the same family as the auth code the AI feature will need to add; shipping the AI feature on top of a vulnerable auth foundation amplifies the blast radius. MEDIUM-4 (missing authz-decision logging) means that if the AI feature is attacked successfully, Lighthouse cannot determine which data was exfiltrated — which is an IR catastrophe and probably an AI Act non-compliance event. The launch hold is not "we won't ship until everything is perfect"; it is "we won't ship a new high-value-target feature on top of a foundation we know has these specific gaps." The case against: holding launches for pre-existing issues can become a perpetual veto on shipping anything new, especially in mature codebases where the HIGH backlog never quite reaches zero. Engineering organizations rely on the implicit social contract that the security team's "no" is rare and well-reasoned; over-applying it produces backlash, security gets routed around, and the organization's overall security posture worsens. The honest line: a launch hold should be (a) tied to *specific* findings whose interaction with the new feature is articulable, (b) accompanied by a *plan* to clear the findings on a definite timeline, and (c) reversible — if the findings are cleared, the launch goes forward, no new objections. Yara's call passes all three tests in §3.11; a routine "hold for the open-tickets" would fail (a).


## Chapter Summary


This chapter walked the OWASP Top 10 recalibrated for 2026, including the LLM Top 10 cross-references. The categories — Broken Access Control, Cryptographic Failures, Injection, Insecure Design, Security Misconfiguration, Vulnerable Components, Identification/Authentication Failures, Software/Data Integrity Failures, Logging/Monitoring Failures, and the new prompt-injection-and-friends — are the *reflex list* an engineer walks when auditing a feature.


We connected the list to Thread C: Lie #1 (plausible-but-wrong crypto) lives in Cryptographic Failures; Lie #2 (fail-open auth) lives in Identification and Authentication Failures; Lie #3 (confused-deputy) lives in Broken Access Control; Lie #4 (prompt-injection defense theater) lives in Injection; Lie #5 (2022-stale IaC) lives in Security Misconfiguration; Lie #6 (overscoped agent tools) lives in Insecure Design and Broken Access Control.


Yara's first-week-of-audit findings at Lighthouse demonstrated what an audit produces in practice: two HIGH findings, six MEDIUM, twelve LOW, and a forward-looking recommendation tied to the threat model from Chapter 2. The audit is a habit, not an event; the Top 10 is a sanity-check, not a security plan.


Chapter 4 goes deep on the Injection category: input validation, output encoding, and the trust boundaries this chapter only named.

© Socratopia — socratopia.app← PreviousThreat Modeling as HabitNext →Input Validation, Output Encoding, and the Boundaries That Matter•*Yara's two HIGH, six MEDIUM, twelve LOW findings each map to one of the six LLM lies in Thread C. Next chapter dives into the Injection category — validation, encoding, trust boundaries. Walk it with me?

Download FreeSocratopia · No reading required · No language barrier