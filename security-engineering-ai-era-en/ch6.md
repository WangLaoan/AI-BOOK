# Chapter 6: The Browser Security Model


This chapter is the architectural view beneath the previous chapter's tactical controls: the same-origin policy, site isolation, the post-Spectre mitigations, Trusted Types, Fenced Frames, storage partitioning. Understanding the substrate is how you reason about *new* attacks the explicit controls don't yet address, and how you adapt as the platform evolves.


The browser is the most security-critical piece of software a working engineer ships into. It runs untrusted code from millions of origins, side-by-side, inside a single process group on a user's machine that holds passwords, cookies, payment info, work documents, and increasingly LLM-agent capability. The platform's job is to keep these origins isolated; the application engineer's job is to use the platform correctly so the isolation is effective.


**Binding Workflow #2** appears at the end of this chapter: an audit of Lighthouse's customer dashboard for the architectural posture — not just "are the headers set?" (Chapter 5 already asked that), but "does the site take advantage of the platform's isolation primitives, and does it know where the isolation does and doesn't hold?"


## 6.1 The Same-Origin Policy


The foundational primitive is the *origin*. An origin is the tuple (scheme, host, port). `https://app.lighthouse.example:443` is one origin; `https://api.lighthouse.example:443` is a different origin (different host); `http://app.lighthouse.example:80` is a different origin (different scheme); `https://app.lighthouse.example:8443` is a different origin (different port).


The *same-origin policy* says: a script running in one origin cannot read data from another origin. This is the rule that keeps `attacker.example`'s JavaScript from reading the contents of your `mail.example.com` tab. Most of the rest of the browser's security model is exceptions, refinements, and reinforcements of this rule.


What the same-origin policy specifically restricts:


- A script in origin A cannot read the DOM, JavaScript heap, or `document.cookie` of a window or frame from origin B.
- A script in origin A cannot read the body of an `XMLHttpRequest` or `fetch()` response from origin B *unless* origin B opts in via CORS.
- A script in origin A cannot read pixels from a `&#x3C;canvas>` containing an image loaded from origin B (this is "canvas tainting").


What it does *not* restrict by default (much to historical regret):


- Sending requests from origin A to origin B with cookies attached. This is what CSRF exploits.
- Embedding an image, script, or iframe from origin B in origin A's page. This is what XSSI (cross-site script inclusion) and clickjacking exploit.
- Inferring information from cross-origin behavior — load times, error patterns, etc. Side channels.


The platform's evolution since the same-origin policy was specified has been to plug each of these gaps. SameSite cookies (Chapter 5) plug CSRF. `frame-ancestors` and X-Frame-Options plug clickjacking. CORP and COEP plug embedded-resource side channels. The post-Spectre work plugs side-channel inference.


## 6.2 Site Isolation


Origins are the security boundary in the same-origin policy. *Sites* are a slightly broader boundary: a site is the tuple (scheme, registrable-domain, port-ish). `app.lighthouse.example` and `api.lighthouse.example` are different origins but the same site (both under `lighthouse.example`). `bank.example` and `attacker.example` are different sites.


The browser's *process* boundary is, in modern browsers, the site (not the origin). This is *site isolation*: each site (or sometimes each origin) runs in its own OS process. The relevance is for *side-channel* attacks like Spectre: if the attacker's JavaScript runs in the same process as the victim's, the attacker can use CPU-level side channels to read the victim's memory. Site isolation puts the attacker in a different process, defeating the side channel at the hardware level.


Site isolation has been the default in Chrome since 2018, Firefox since 2021, and Safari for years (Safari's per-tab process model has been close to site isolation since early on). On modern browsers, you can mostly assume site isolation is in effect, with caveats:


- On constrained devices (low-memory mobile), site isolation may be partial.
- Iframes from different sites are isolated to different processes only when the embedder opts in (via COEP, for full isolation).
- Some operations cross the site boundary (the network stack, certain APIs); these are the targets of further isolation work.


Site isolation does not make same-origin-policy violations irrelevant: JavaScript on `attacker.com` still cannot read DOM from `bank.com` via in-process means. What it does is defeat *out-of-language* side channels: the attacker cannot use CPU caches, branch predictors, or microarchitectural state to infer the victim's data.


## 6.3 Spectre-Class Attacks and Cross-Origin Isolation


Spectre (2018) demonstrated that speculative execution in modern CPUs leaks information across process boundaries. The browser's response was twofold:


1. Disable high-resolution timers and shared-memory primitives by default. Without precise timing, the Spectre side channel is harder to exploit.
2. Allow applications to *re-enable* high-resolution timers and `SharedArrayBuffer` if they put themselves in *cross-origin isolation*, which requires the page's COOP and COEP headers to be set such that the page cannot be co-resident with cross-origin content in the same process.


The headers, recapped from Chapter 5:


- `Cross-Origin-Opener-Policy: same-origin` (COOP): the page is process-isolated from cross-origin windows that opened it or that it opened.
- `Cross-Origin-Embedder-Policy: require-corp` (COEP): embedded subresources must explicitly opt in to embedding (via `Cross-Origin-Resource-Policy`), defeating the case where an embedded other-origin resource lives in the page's process.


When both are set, the page is "cross-origin isolated," and the browser re-enables `SharedArrayBuffer`, high-resolution timers, and other primitives.


For most applications that don't need these primitives, the practical advice is:


- Set `COOP: same-origin` unconditionally — cheap, defeats `window.opener` based cross-tab leakage.
- Set `CORP: same-origin` on all responses — defeats embedded-as-cross-origin side channels.
- Set COEP only when you actually need cross-origin isolation (some performance-critical features need `SharedArrayBuffer`).


If you opt in to cross-origin isolation, be aware that you must serve all your subresources with proper CORP headers, or they'll be blocked. Migrating an existing application can be substantial work.


### Common Misconception


Engineers sometimes hear "we have COOP and COEP set" and assume the page is protected from Spectre. That's not quite right. COOP+COEP put your *page* in cross-origin isolation, which allows the page to use high-resolution timers (which it could otherwise not). The "protection from Spectre" comes from *site isolation*: the operating-system process boundary that puts cross-origin code in a different process. COOP+COEP help by ensuring your page's process doesn't contain other-origin content; they don't add a new layer of defense against Spectre, they remove the *reason* the browser disabled the timers, by making the page provably isolated.


## 6.4 Trusted Types


The XSS defense model of Chapter 5 (context-aware output encoding plus CSP) is layered, but it depends on the developer correctly using a templating engine and not falling back to direct DOM manipulation. The fallback pattern is the one that bites: somewhere in the application, a developer writes `element.innerHTML = userInput`, the encoding is bypassed, XSS results. CSP catches some of these (the resulting `&#x3C;script>` won't have a nonce) but not all (an injected `&#x3C;img onerror>` doesn't need a script source to fire).


Trusted Types is a platform feature that disables the dangerous DOM sinks unless the developer routes data through a *typed wrapper*: a `TrustedHTML`, `TrustedScript`, or `TrustedScriptURL` object that can only be produced by a *policy*. A policy is a function the developer registers, which takes the raw string and returns the typed object after appropriate sanitization (or validation).


In practice:


```
// Without Trusted Types — works but allows XSS.
element.innerHTML = userInput;

// With Trusted Types enabled — throws TypeError because userInput is a string.
element.innerHTML = userInput;

// With Trusted Types and a policy — works.
const policy = trustedTypes.createPolicy("lighthouse-default", {
  createHTML: (input) => DOMPurify.sanitize(input),
});
element.innerHTML = policy.createHTML(userInput);
```


The benefit: every DOM-injection site in the application becomes *visible*, because you must route through a registered policy. The policies are small in number (one or two per application is typical), centrally reviewable, and sanitize correctly. An accidentally-added `innerHTML = string` somewhere in the code throws an error at runtime, surfacing as a CSP report or a JavaScript error.


Enabling Trusted Types:


```
Content-Security-Policy:
  require-trusted-types-for 'script';
  trusted-types lighthouse-default
```


This says: any "script" sinks (`innerHTML`, `outerHTML`, `eval`, etc.) must receive a Trusted Type, not a string; the only registered policy name allowed is `lighthouse-default`.


Trusted Types is *the* 2026 reinforcement against DOM-based XSS. It is supported in Chromium browsers; Firefox and Safari have partial or planned support. The browsers that don't support it ignore the header (no breakage); the browsers that do support it enforce. The asymmetry argues for enabling it now and getting the protection where available.


### Common Misconception


A misconception: Trusted Types is just "DOMPurify-as-CSP." It's not. Trusted Types is the *requirement* to route through a policy; the policy could be DOMPurify or any other sanitizer or validator. The platform-level discipline is what matters. The point is to make *all* string-to-DOM-injection paths *visible* and *centralized*, so the security team can review the few that exist. Without Trusted Types, the injection paths are scattered and invisible.


## 6.5 Fenced Frames and the Privacy Sandbox


Third-party iframes have historically been a major attack surface and a major privacy surface. The ad-tech ecosystem put hostile or merely third-party content directly into pages, with same-cookie-jar access to many user-tracking primitives. The browsers' privacy work over the last decade has been substantially about closing these surfaces.


The 2026 state:


- **Third-party cookies are blocked by default** in all major browsers. This eliminated the easiest cross-site tracking pattern.
- **Storage partitioning** (see §6.6) isolates the storage available to a site when embedded as a third party from the same site when visited as first party.
- **Fenced Frames** are a new iframe variant that does not allow communication between the embedder and the embedded content: no shared storage, no `postMessage`, no parameter passing beyond a tightly-controlled API. The use case is post-third-party-cookie ad rendering, but the security primitive is general: a *fully-isolated* embedded surface.


For application engineers, fenced frames are not yet a routine tool, but they are a primitive to know about. Where you have a use case that requires *embedding untrusted content* but with stronger isolation than `&#x3C;iframe sandbox>` provides (e.g., third-party widgets, advertisements, untrusted user-supplied embeds), the future direction is fenced frames.


## 6.6 Storage Partitioning


A site's storage (cookies, localStorage, IndexedDB, cache, service workers) used to be keyed by origin. Modern browsers (since 2022-2023) have moved to *storage partitioning*: the storage keyed by origin is *also* keyed by the top-level site that's embedding the origin.


The practical effect: a tracking script on `tracker.example` embedded in `news.example` has different storage than the same script embedded in `shop.example`. The script can store information in each context but cannot read across, defeating the cross-site identifier-relay pattern.


For first-party applications, storage partitioning is mostly invisible: when you visit your own site at the top level, your storage works as before. The cases where it shows up:


- A widget you embed (e.g., a video player from `vimeo.com`) cannot share storage with the same widget on another site. Most legitimate widgets adapt.
- A cross-site login flow that depended on third-party cookies for SSO has broken; the modern fix is OIDC with proper redirect flows (Chapter 10).
- Service workers are partitioned, which means a service worker registered on a third-party iframe operates only in that partition.


Yara verifies, in her audit, that Lighthouse's application does not depend on third-party-cookie or unpartitioned-storage behavior — these patterns are dead by 2026.


## 6.7 PostMessage and the iframe-Embedding Boundary


When you legitimately need cross-origin iframe communication, `window.postMessage` is the API. The browser's same-origin policy doesn't restrict `postMessage` (the whole point of the API is cross-origin communication), but it gives the message receiver the *sender's origin* so the receiver can decide whether to trust the message.


The implementation pattern:


```
// Sending
otherWindow.postMessage({type: "hello", payload: data}, "https://trusted.example");

// Receiving
window.addEventListener("message", (event) => {
  if (event.origin !== "https://trusted.example") return;  // ignore untrusted senders
  // ... process event.data ...
});
```


The mistakes:


- **Not validating origin.** The receiver processes every message regardless of sender. An attacker page can post messages and the receiver acts on them.
- **Trusting `event.source` instead of `event.origin`.** Source can be aliased; origin is the cryptographically-determinable identity.
- **Using `targetOrigin: "*"` on send.** This sends the message to *any* origin, including one that may have navigated into the same window. A sensitive message to "the form-handling iframe" sent with `*` can be intercepted if an attacker controls that iframe at the time of send.
- **Schema confusion on the receive side.** If you `JSON.parse(event.data)` and trust the result, the attacker can shape the JSON to confuse your downstream logic.


The 2026 discipline: validate origin against an allowlist; validate the message schema; never use `*` as a target; treat messages as untrusted input subject to Chapter 4's encoding/validation discipline.


## 6.8 Service Workers, Caches, and the Persistence Surface


Service workers are a powerful platform feature: JavaScript that runs in the background, intercepts network requests, and can serve cached responses. They are also a *persistence* surface for an attacker: a service worker installed during an XSS event survives the page's session and can intercept subsequent navigations.


The discipline:


- A service worker can only be registered from a same-origin URL. So an XSS-injected service-worker installation is bound to the same-origin restriction: the attacker installs from your origin, not theirs.
- A registered service worker has a *scope*, defaulting to the URL it was registered from. Limit the scope to what's needed.
- On a successful XSS event, the attacker can install a service worker that *persistently intercepts* requests, even after the user closes and reopens the tab. Clean-up requires the user (or the application) to explicitly unregister.
- After an XSS incident, Lighthouse's IR runbook includes "force-uninstall service workers for affected origins" via a one-off page the dashboard serves.


Beyond service workers, the other persistence surfaces:


- localStorage and IndexedDB: an XSS event can write to these and read them later. Don't store sensitive data here; an HttpOnly session cookie is better.
- Cache API: the browser's cache (managed by the application via the Cache API) can be polluted.
- `BroadcastChannel` and other cross-tab APIs: can be used to coordinate persistence across tabs.


The general principle: minimize *what survives* an XSS event. Cookies with HttpOnly survive (good, attacker can't read them). localStorage entries survive and are attacker-readable (bad). Service workers survive and are attacker-controlled (very bad if registered during XSS).


## 6.9 Binding Workflow #2 — Lighthouse Customer Dashboard Browser-Security Audit


Yara runs the architectural-posture audit on Lighthouse's customer dashboard. The audit is a one-day exercise with the frontend lead, the security team's browser-platform specialist, and a dashboard that Yara opens in DevTools.


### What she checks


**(a) Origin and site structure.**


- The application is at `app.lighthouse.example`; the API is at `api.lighthouse.example`. Same site, different origins.
- The customer-content uploads are served from `content.lighthouse-cdn.example` — a different site. *Good*: cross-site means user-uploaded content cannot read application state. *Audit*: confirm the CDN site is not used for anything else; confirm cookies don't leak from app to CDN (Lighthouse's session cookies are `__Host-` prefixed, scoped to `app.lighthouse.example`, so they cannot be set with `Domain=.lighthouse.example` and won't go to the CDN site).


**(b) Site isolation.**


- Yara confirms that the dashboard runs in a Chrome process distinct from any other tab's process. She uses `chrome://process-internals` to verify. This is mostly platform-default in 2026; the verification is that Lighthouse doesn't do something pathological to defeat it.


**(c) COOP / COEP / CORP.**


- COOP is `same-origin` (good — `window.opener` based attacks defeated).
- CORP is `same-origin` on all responses (good — embeddability is restricted).
- COEP is *not* set (the application doesn't need `SharedArrayBuffer` and the cross-origin isolation requirements would block the legitimate embedded resources from the CDN). Yara confirms this is an intentional decision, not an oversight.


**(d) CSP.**


- Verified per Chapter 5; nonces in place, `'strict-dynamic'`, no `'unsafe-inline'` or `'unsafe-eval'`.
- `require-trusted-types-for 'script'` is set; one policy (`lighthouse-default`) is registered, which routes through DOMPurify with an allowlist.
- `report-uri` is configured; reports flow to a separate logging service.


**(e) Trusted Types coverage.**


- Yara runs a custom audit script that searches the application's bundled JS for direct calls to `.innerHTML`, `eval`, `new Function(`, `setTimeout(string)`, `setInterval(string)`, and `document.write`. Each result is reviewed: is the assignment to `.innerHTML` going through the policy? Are the `setTimeout` calls passing functions (safe) or strings (would now throw)?
- Result: one `innerHTML` site in a third-party widget that's used in the legacy admin panel is still string-typed and now throws with Trusted Types. The fix is to wrap the widget's HTML output through the policy. Tracked as a HIGH but minor finding.


**(f) PostMessage usage.**


- The dashboard uses `postMessage` in two places: a payment-iframe integration and a chart-widget integration. Both are reviewed.
- Payment iframe: origin allowlist is correct (only the payment provider's origin); the message handler validates schema and treats the data as untrusted; `targetOrigin` on send is the specific origin, not `*`. Good.
- Chart widget: origin check is missing — the handler accepts any message. *MEDIUM finding.* Fix: add origin allowlist.


**(g) Service worker.**


- Lighthouse registers a service worker for offline support. Scope is `/`; registration is from the main bundle.
- Yara reviews the service worker code: it intercepts navigation requests to serve cached responses; it does not store sensitive data; it does not include any "fetch from CDN if origin matches" pattern that could be abused.
- IR plan includes "uninstall service workers" for affected user accounts on suspected XSS. Confirmed.


**(h) Storage usage.**


- localStorage: used for non-sensitive user preferences (theme choice, last-viewed section). No tokens, no PII.
- IndexedDB: used for the in-flight draft of long-form documents the user is editing (a UX feature). Yara flags this as a *MEDIUM consideration* — if XSS occurs, the in-flight drafts are readable. Mitigation under discussion: encrypt drafts with a key derived from the session, requiring a fresh-decryption step on each load. (This is partial; the right answer is to make XSS structurally impossible per CSP + Trusted Types, which they've largely done.)
- Cookies: per §5.7 baseline; `__Host-` prefix, Secure, HttpOnly, SameSite=Lax.


**(i) Iframes embedded.**


- Payment iframe from the payment provider (cross-site). `sandbox="allow-forms allow-scripts allow-same-origin"` — Yara reviews the attributes. `allow-same-origin` is concerning if the iframe is hostile, but is needed for the payment provider's flow. Risk accepted; provider is reputable, contract includes security obligations.
- Chart widget iframe from a vendor — `sandbox="allow-scripts"` (no `allow-same-origin`). The widget runs in a tightly-restricted sandbox.


**(j) Resources loaded from third-party origins.**


- Yara enumerates: the payment provider (iframe and one script via CSP allowlist), the chart widget (iframe), an analytics script (third party — Lighthouse uses a privacy-respecting analytics product), a fonts CDN. Each is on the CSP allowlist; each has SRI (subresource integrity) hashes where the third party supports it.
- *MEDIUM* finding: the analytics script does not support SRI (the URL is dynamic per version). Yara recommends either pinning a specific version (and updating manually) or replacing with a self-hosted analytics solution.


### Audit summary


Two HIGH findings (the legacy widget innerHTML, fixed); two MEDIUM findings (chart-widget postMessage validation, analytics SRI); several LOW (hygiene). The architectural posture is sound: site isolation, COOP/CORP, CSP with Trusted Types, careful iframe handling. The audit produces a one-page summary that goes to the platform-engineering review and to engineering leadership.


This is Binding Workflow #2 in its working form. The deliverable is not "a list of bugs" — it is "a structured pass over the architectural primitives the browser provides, asking whether the application uses them correctly." The exercise takes a day; it is the kind of exercise a security team runs once a quarter for high-value web applications.


## 6.10 Where the Isolation Breaks


The browser's isolation primitives are strong but not absolute. The cases where they break, partially:


- **The user.** Phishing across tabs, social engineering, screenshot-by-shoulder-surfing. The browser cannot help with these.
- **Browser extensions.** A malicious extension has high privilege — it reads page contents across origins, can modify pages, can access cookies on most browsers. Lighthouse cannot enforce against the user's extensions; the user must take responsibility for what they install. Lighthouse can mitigate by recommending hardware tokens (FIDO2) for sensitive actions, which extensions cannot trivially circumvent.
- **CPU side channels we haven't named.** Spectre is the famous one; new microarchitectural side channels appear periodically. The platform's response is patches and mitigations; the application's response is to keep the browser current and to use cross-origin isolation if you must use the primitives Spectre touched.
- **Cross-site cookies for legitimate reasons.** SSO flows still cross sites; OIDC uses redirects; some legitimate cross-site flows remain. These are the surfaces an attacker probes; protect them with CSRF tokens, state parameters, PKCE (Chapter 10).
- **Compromise of an origin that holds high-trust capabilities.** If `accounts.example` is compromised, all sites that trust accounts.example's OIDC issuance are downstream-affected. The platform cannot help; the threat model must include "what happens when our IdP is compromised."
- **The user's machine is the trust boundary's outer wall.** Once an attacker has a foothold on the user's machine (malware, compromised extension, hostile co-resident process), the browser's in-language isolation is one layer of many. The browser hardens against in-browser-language attackers; it does not pretend to defeat OS-level adversaries.


The honest framing: the browser's isolation primitives substantially raise the cost of in-language cross-origin attacks. They do not raise the cost of cross-language attacks (OS, extension, network man-in-the-middle without TLS) — those are addressed by other layers (Chapter 8 for TLS, Chapter 16 for the developer environment and extensions, Chapter 17 for the OS-level concerns when relevant).


## 6.11 Exercises


### Concept Check


**Q1.** Define "origin" and "site" precisely, and give an example pair that is same-site but different-origin.


**Answer:** An *origin* is the tuple (scheme, host, port) — e.g., `https://app.lighthouse.example:443`. A *site* is the tuple (scheme, registrable-domain) — `https://lighthouse.example` for any host under that domain. A same-site, different-origin pair: `https://app.lighthouse.example` and `https://api.lighthouse.example`. These share the registrable domain (`lighthouse.example`) and scheme (`https`), so the browser considers them same-site for SameSite cookies and storage partitioning; they have different hosts, so the same-origin policy still treats them as separate origins for script access.


**Q2.** What does site isolation defend against that the same-origin policy alone does not?


**Answer:** The same-origin policy defends against in-language cross-origin reads — a script in one origin cannot read another origin's DOM, response bodies, cookies, etc. Site isolation defends against *out-of-language* cross-origin reads — CPU-level side channels (Spectre and successors) that exploit shared microarchitectural state to leak data across what should be a security boundary. The same-origin policy is enforced by the JavaScript engine; site isolation is enforced by the operating system's process boundary. Both are necessary; site isolation is the deeper line.


**Q3.** What does Trusted Types provide that CSP-with-nonces does not?


**Answer:** CSP-with-nonces prevents *script execution* from sources not bearing the nonce — it stops `&#x3C;script>` injection. It does not prevent DOM-based XSS from sinks that don't require a script tag (`.innerHTML = "&#x3C;img onerror=...>"` puts an event handler on an `&#x3C;img>` element; the event handler runs without a `&#x3C;script>` tag, and the nonce check doesn't apply). Trusted Types refuses string assignment to *all* dangerous DOM sinks (`.innerHTML`, `.outerHTML`, `eval`, `setTimeout(string)`, `setInterval(string)`, `document.write`, etc.), requiring routing through a registered policy that has the opportunity to sanitize. The two compose: CSP catches script-source attacks; Trusted Types catches DOM-sink attacks. Both are needed for serious XSS resistance.


**Q4.** What is storage partitioning, and why does it matter for cross-site tracking?


**Answer:** Storage partitioning keys a site's storage (cookies, localStorage, IndexedDB, cache, service workers) by the *top-level* site as well as by the site's own origin. A tracking script embedded in two different first-party sites has different storage on each, even though it's the same origin. The pre-partitioning model used origin-only keying, which let a tracker correlate users across sites by writing a stable identifier the first time it was loaded and reading it on every subsequent embed. Partitioning breaks this correlation. For privacy, this is a major win. For application engineering, the practical impact is small (your own first-party site works as before); for legacy SSO flows that depended on third-party cookies, the OIDC-with-proper-redirects pattern of Chapter 10 is the modern replacement.


### Application Problems


**Q1.** Lighthouse is considering adding a third-party "interactive resume builder" widget — a service that lets candidates build resumes inline within the Lighthouse application. The vendor offers an iframe-based embed. Walk through the architectural decisions you'd want to make about how to embed it, what isolation primitives apply, and what residual risks remain.


Hint
Iframe attributes, CSP frame-src, CORP/COEP if Lighthouse uses them, postMessage discipline, vendor due diligence.


**Answer:** Architectural choices:


- **Host the widget at a cross-site origin** (the vendor's own domain). This puts the widget in a different process (site isolation) and in a different storage partition. Cross-site means the widget's bugs cannot directly affect Lighthouse's state.
- **Embed via `&#x3C;iframe>`** with sandbox attributes. Minimum: `sandbox="allow-scripts allow-forms"` — *not* `allow-same-origin` if it can be avoided. `allow-same-origin` lets the iframe act as same-origin to its own site, which lets it read its own storage and cookies; this is necessary for many vendor implementations but is the strongest privilege the iframe gets.
- **Update CSP `frame-src`** to explicitly include the vendor's origin. This restricts which origins can be framed at all.
- **Configure postMessage protocol** with the vendor — schema, fields, types. Lighthouse's parent page validates the origin against the vendor's exact origin (not a wildcard); validates the message schema; treats incoming data as untrusted.
- **No credentials sharing.** Lighthouse does not pass its session cookie to the vendor; the vendor authenticates the user separately (or via a Lighthouse-signed token passed once via the iframe URL).
- **Vendor due diligence.** The vendor goes through the procurement security review — SOC 2, breach history, data-processing agreement, DPIA if EU data is involved.


Residual risks: the vendor is now in Lighthouse's threat model. If the vendor is compromised, Lighthouse's customer-facing resume content is exposed. Mitigate by minimizing what Lighthouse sends the widget (only the data the widget actually needs), by avoiding sharing PII unnecessarily, and by monitoring the vendor for incidents. Long-term, Fenced Frames (§6.5) could provide stronger isolation for this kind of third-party embed.


**Q2.** Yara's audit (§6.9) found that the chart widget's `postMessage` handler doesn't validate origin. Sketch the corrected handler in JavaScript, with the validation and schema check.


**Answer:**


```
const ALLOWED_CHART_ORIGINS = new Set([
  "https://charts.lighthouse-vendor.example",
]);

window.addEventListener("message", (event) => {
  if (!ALLOWED_CHART_ORIGINS.has(event.origin)) {
    // Not from the chart widget; ignore. Optionally log for visibility.
    return;
  }

  // Validate schema. event.data should be {type, payload} where type is enum.
  if (typeof event.data !== "object" || event.data === null) return;
  const { type, payload } = event.data;
  if (typeof type !== "string") return;

  switch (type) {
    case "chart-loaded":
      handleChartLoaded(payload);
      break;
    case "chart-resized":
      handleChartResized(payload);
      break;
    default:
      // Unknown type; ignore.
      return;
  }
});

function handleChartLoaded(payload) {
  if (typeof payload !== "object" || payload === null) return;
  if (typeof payload.chartId !== "string") return;
  // Now payload is validated; proceed.
  // ...
}
```


The pattern: origin check first, then schema check, then per-message-type handling with further schema validation. Treat the message as Chapter 4's untrusted input.


**Q3.** Lighthouse is building a new feature: a "share a record" link that the user can email to a colleague, where clicking opens the record in a read-only mode. The product team wants the link to "just work" — clicking from any context opens the record. Walk through the cross-origin and cross-site considerations, and propose how to implement the feature while preserving Lighthouse's security model.


Hint
Top-level navigation versus iframe; SameSite cookie behavior; the share token versus the session token; what happens when the link is opened in an incognito window.


**Answer:** Considerations:


- **Top-level navigation.** Clicking the link in an email triggers a top-level navigation to Lighthouse. SameSite=Lax cookies *are* attached on top-level navigation, so the user's session is attached if they are already logged in. SameSite=Strict cookies would *not* be attached on top-level cross-site navigation; the user would appear logged out and have to log in.
- **The share itself.** The link should contain a *share token* (a signed, time-limited token) that identifies the shared record and the share's terms (read-only, expiry, permitted recipient). The token is not the session token; it's a per-share artifact.
- **Authorization model.** When the link is opened, Lighthouse should authorize *either* via the user's session (if logged in and authorized to see the record) *or* via the share token (if the token is valid and the recipient matches expectations). The combination handles both "the user who originally has access" and "a recipient who's not logged in but the share permits."
- **Token validation.** The share token includes: record ID, terms (read-only, expiry, recipient hint), nonce, signature. Validate the signature at the gateway; reject expired or replayed tokens.
- **Recipient confirmation.** For sensitive records, the share might require the recipient to authenticate (via SSO, via passkey) before viewing — not just present the link. Configurable per share's sensitivity.
- **Audit.** Every share access logs: who created the share, who accessed it, when, from what IP. The privacy team gets visibility.
- **Revocation.** The share creator can revoke; the revocation must take effect immediately. Token validation includes a server-side revocation list check (or short token lifetime to bound the revocation window).
- **CSRF and cross-site.** Opening a share link is a cross-site navigation in many cases; SameSite=Lax handles cookie attachment. The share link itself is unauthenticated state-changing capability — the act of opening might log an access, which is borderline. If the open-link triggers any *state change* (like incrementing a view count), make sure it's idempotent or otherwise CSRF-resistant.
- **Incognito / private browsing.** Opens cleanly because the share-token mechanism doesn't depend on the user's existing session. The recipient may need to authenticate; this is fine.


The implementation: a `/share/&#x3C;token>` endpoint that validates the token, authorizes the access, logs the event, and renders the record in a read-only view. The endpoint sits behind the same CSP/CORP/COOP regime as the rest of the application. The share-token signing uses an HMAC with a server-held key; the key is rotated quarterly with overlap windows for graceful expiry.


### Think Deeper


**Q1.** §6.4 advocated Trusted Types as "the 2026 reinforcement." Push on this: are there application architectures where Trusted Types is *not* the right move — where the overhead of routing every DOM-sink through a policy is more costly than the security benefit? When would you defer Trusted Types?


**Discussion:** Several cases. (a) **Applications built from many third-party libraries that haven't been updated to be Trusted-Types-aware.** A jQuery-based application from 2015 uses `.html()` everywhere; routing each of those through a policy is a major refactor, and during the migration the application is half-broken. The pragmatic approach is to enable Trusted Types in *report-only* mode, see what breaks, fix incrementally, then enforce. (b) **Applications with very small attack surface and no user-supplied content rendered as HTML.** The marginal benefit of Trusted Types is low if you don't render HTML from users at all. (c) **Applications whose UX requires dynamic content paths the policy can't easily express.** Trusted Types policies are functions; complex policies are themselves attack surface. If the policy is logic-heavy, its bugs become the new XSS path. (d) **Applications targeting browsers that don't yet support Trusted Types** — Firefox and Safari historically had partial support; the asymmetry shifts the cost-benefit. In 2026 the support is improving, but the question of "where does enforcement matter most" remains. The right pragmatic stance: enable it; route through a small number of well-reviewed policies; do not skip it just because it's work.


**Q2.** §6.5 introduced Fenced Frames as the "fully-isolated" iframe variant. The browsers introduced fenced frames primarily for the ad-tech use case (rendering ads without cross-site leakage in the post-third-party-cookie era). Is there a *security* use case for fenced frames in 2026 that justifies adoption beyond ad-tech, and what is the limitation?


**Discussion:** Yes — any case where you want to embed untrusted-ish content with strong isolation from the embedder. Examples: (a) user-submitted HTML rendered with full styling, where Trusted Types alone isn't enough because the rendered content includes scripts the embedder doesn't want to share state with; (b) third-party widgets like the resume builder in Q1, where stronger isolation than `&#x3C;iframe sandbox>` would be helpful; (c) any preview-of-untrusted-content surface (a webmail's preview of an HTML email; a CMS's preview of user-authored content). The limitation: fenced frames are heavily restricted in how they communicate with the embedder — that's the point — but legitimate widgets often need *some* communication (size negotiation, event reporting, click-through). The fenced-frame API offers a tightly-controlled communication surface; until that surface matures enough to cover real use cases, fenced frames will remain ad-tech-specific. The application engineer in 2026 should track the maturation; in 2027-2028 the use cases may expand.


**Q3.** §6.10's "where the isolation breaks" listed browser extensions as a major gap. Lighthouse's customers might use any extensions their browsers permit; Lighthouse cannot enforce. What can Lighthouse do, at the application level, to *mitigate* the threat of malicious extensions reading or writing sensitive data, without trying to enumerate the extensions (which is impossible)?


**Discussion:** Several application-level mitigations. (a) **Hardware-token-mediated step-up authentication for sensitive actions.** Even if an extension has read the session cookie, transferring large sums or exporting bulk data requires a fresh fingerprint or hardware-token press that the extension cannot synthesize. (b) **Out-of-band confirmation for irreversible actions.** Sending a confirmation code to a separately-trusted device (phone, hardware token); the extension on the browser cannot read it. (c) **Anomaly detection on the server.** Unusual export patterns, unusual access from new devices, unusual API patterns — detected and challenged. (d) **Limit the data exposed at any one time.** Pagination, masked-by-default rendering, partial views. An extension reading the page sees less because less is on the page. (e) **Client-side decryption with hardware-bound keys.** For highly-sensitive data, the data is encrypted at rest on the server; the decryption key is stored in the browser's `PublicKeyCredential` API (hardware-bound on platform authenticators) and unlocked per session. An extension cannot read the decrypted plaintext without going through the WebAuthn ceremony, which the user observes. The combination doesn't eliminate the threat — a determined malicious extension is a powerful attacker — but raises the cost and shrinks the blast radius. The honest framing: if the threat model includes determined malicious extensions, the right answer is "the user should not install untrusted extensions," and Lighthouse's job is to make it easy for the user to follow that advice and to detect when it has been violated.


## Chapter Summary


This chapter walked the browser's architectural security model: same-origin policy as the foundation, site isolation as the process-level reinforcement, COOP/COEP/CORP as the post-Spectre opt-ins, Trusted Types as the DOM-sink hardening, Fenced Frames as the upcoming strong-isolation primitive, storage partitioning as the privacy-driven recalibration, postMessage and service workers as the legitimate cross-context surfaces the application must handle carefully.


Where Chapter 5 was about controls (cookies, CORS, CSP headers), this chapter was about the substrate those controls sit on. Understanding both layers is what lets an engineer reason about *new* attacks and *new* mitigations as the platform evolves.


**Binding Workflow #2** demonstrated the architectural audit Yara runs on Lighthouse's customer dashboard. The audit was structural — origins, isolation, COOP/CORP, CSP, Trusted Types coverage, postMessage discipline, service workers, storage usage, embedded resources. It is the audit a working security engineer runs once a quarter on a high-value web property.


Chapter 7 transitions to cryptography — the engineering of confidentiality, integrity, and authenticity beneath the web's TLS.

© Socratopia — socratopia.app← PreviousWeb Auth and Session SecurityNext →Cryptography Engineers Must Know•*Want to walk through Yara's quarterly audit on a frontend you actually own — origins, COOP/CORP, Trusted Types coverage, service workers — and see where the isolation actually holds for your app?

Download FreeSocratopia · No reading required · No language barrier