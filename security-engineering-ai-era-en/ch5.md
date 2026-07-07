# Chapter 5: Web Auth and Session Security


The *web* trust boundary protects a logged-in user from a hostile page in another tab, a hostile script in their own page, or a hostile request from across the internet pretending to be them. The browser's security model gives us primitives — cookies with attributes, CORS, SameSite, COOP/COEP, CSP, Trusted Types — and composing them into a defensible whole is the work of this chapter. (Chapter 6 will go deeper on the browser's *architectural* model — origins, site isolation, Spectre mitigations; this chapter is the practical layer above it.)


## 5.1 Sessions and Cookies


Once a user authenticates (Chapter 9), the application maintains a session: a bit of server-side state that says "this set of HTTP requests, identified by some token, are all from the same authenticated user." The token is usually carried in a cookie.


Cookies have attributes that determine their behavior. The 2026 baseline:


- `Secure` — the cookie is sent only over HTTPS. Required, no exceptions. (HTTP-only environments are dev-loopback; treat them as non-prod.)
- `HttpOnly` — the cookie is not accessible to JavaScript via `document.cookie`. Required for session cookies and any cookie that carries authentication. Defeats one class of cookie theft via XSS.
- `SameSite=Lax` (default) or `SameSite=Strict` — controls when the cookie is sent on cross-origin requests. The CSRF primary defense; see §5.3.
- `Path=/` and a sensible `Domain` — usually default; explicit `Domain` only when sharing across subdomains, which has its own risks (a compromised subdomain can read the cookie).
- `__Host-` prefix on the cookie name — declares that the cookie is `Secure`, `Path=/`, and *not* `Domain`-attributed. Browsers enforce these constraints when the cookie name starts with `__Host-`. The 2026 recommendation: use `__Host-session` as the session cookie name.
- Reasonable expiry. Session cookies for short-lived sessions (`Max-Age` or `Expires`); persistent cookies only when the user has explicitly opted into "remember me" and only for the specific use case.


A well-set session cookie in 2026:


```
Set-Cookie: __Host-session=&#x3C;token>; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600
```


### Common Misconception


Engineers sometimes hear `HttpOnly` and assume it makes cookies "secret from the client." It does not. The cookie is still sent on every request and is visible to anyone with access to the user's browser (e.g., a browser extension, or someone with physical access). What `HttpOnly` does is narrowly defeat *JavaScript-visible* cookie theft via XSS: `document.cookie` doesn't see the cookie, so an injected script can't trivially exfiltrate it. The cookie remains visible to extensions (which is one of the threats Chapter 16 cares about) and to the network (which is what `Secure` defeats by requiring HTTPS).


## 5.2 Session Lifecycle


Sessions have a lifecycle the application controls:


1. **Creation.** On authentication, generate a fresh session token. Bind the session record (server-side) to user ID, IP, User-Agent, creation time, expiry. Set the cookie.
2. **Verification.** On each request, verify the cookie against the session store. Check expiry. Optionally check IP and User-Agent for anomaly (with care, since both legitimately change).
3. **Renewal.** Long sessions either renew (extend) on activity, or use refresh-token patterns (Chapter 10 covers OAuth-style refresh). Idle timeout (e.g., 30 minutes) and absolute timeout (e.g., 24 hours) are both useful; both are tunable per application.
4. **Invalidation.** On logout, on password change, on detected anomaly, on user-initiated "log out other sessions": the session must be deleted from the store. *Never* rely on "the cookie expires" alone; the server-side record must be removed.
5. **Rotation.** On significant privilege changes (login from anonymous to authenticated, or step-up to admin), generate a fresh token; don't keep the old one. This defeats session-fixation attacks.


The session store can be a database, a cache (Redis is common), or a signed-cookie representation (JWT-with-server-side-revocation-list). JWTs as sessions are a frequent source of failure (Lie #2 lives here): the token is "self-validating" cryptographically, but if the server can't revoke it, a stolen JWT works until it expires. The 2026 recommendation: server-side session records (with the cookie carrying an opaque ID) for human session, JWTs for short-lived service-to-service authn (Chapter 11).


## 5.3 CSRF and SameSite


Cross-Site Request Forgery: a hostile page in another origin causes the user's browser to send an authenticated request to your application, using the user's session cookie, which the browser attaches automatically.


The classical CSRF attack: the user is logged into `bank.example.com` (with a session cookie). They visit `attacker.example`, which contains:


```
&#x3C;form action="https://bank.example.com/transfer" method="POST">
  &#x3C;input name="to" value="attacker_account" />
  &#x3C;input name="amount" value="50000" />
&#x3C;/form>
&#x3C;script>document.forms[0].submit();&#x3C;/script>
```


The form posts to `bank.example.com`; the browser attaches the bank's session cookie because the destination is in scope; the bank's server sees a fully-authenticated transfer request and executes it.


### SameSite: the primary defense


`SameSite` is a cookie attribute that tells the browser *not* to attach the cookie on certain cross-site requests:


- `SameSite=Strict` — the cookie is sent only when the request originates from the same site. Cross-site requests (clicking a link from an email, a form submission from another origin) don't carry the cookie. Very strong, sometimes too strict.
- `SameSite=Lax` (the modern default for cookies that don't specify) — the cookie is sent on top-level navigations (the user clicks a link to your site), but not on cross-site `POST`, `PUT`, `DELETE`, `&#x3C;iframe>`, `&#x3C;img>`, `&#x3C;form>` submissions, or `fetch()` calls without the right CORS settings.
- `SameSite=None; Secure` — explicit opt-in to cross-site; the cookie is sent on cross-site requests. This is what third-party widgets need; it must be paired with `Secure`.


In 2026, browsers default cookies without an explicit `SameSite` to `Lax`. This default already defeats the classical CSRF attack above, because the `POST` from `attacker.example` to `bank.example.com` is cross-site, so the bank's cookie is not attached. The `Strict` setting is even safer.


### Defense in depth: CSRF tokens


`SameSite` is a strong defense but not a complete one. Edge cases:


- Some browsers may not implement the default strictly the same way.
- Cookies explicitly set to `SameSite=None` (for cross-site reasons) need an additional defense.
- Subdomain attacks: if your application sets cookies on `*.example.com`, a compromised subdomain (`evil.example.com`) is considered "same-site" by the browser, and the protection doesn't apply.


So the defense-in-depth pattern: pair `SameSite=Lax`/`Strict` with a *CSRF token* for state-changing requests. The token is a random value the server issues (often in a session-bound cookie or via a header on page load), included by the application's JavaScript in every state-changing request as either a custom header (`X-CSRF-Token`) or a form field. The server verifies the token matches the session.


The token works because an attacker on another origin cannot read the token (same-origin policy), and so cannot construct a request that includes the right token value.


### The "double submit cookie" pattern


A stateless CSRF defense: set a CSRF cookie with a random value; require requests to include the same value as a header. The server verifies header value equals cookie value. The attacker on another origin can cause the cookie to be sent (cross-site GET; or `SameSite=None` cookie) but cannot read it (same-origin policy on document.cookie + JS), so cannot construct a request with the matching header.


This requires `SameSite=Strict` or careful design to prevent subdomain attacks; double-submit is a 2010s pattern that's largely been supplanted by SameSite plus token. In 2026, a fresh application should use SameSite + token, not double-submit.


### When CSRF protection is unnecessary


If the endpoint is GET-only and idempotent, CSRF is not the right framing. The concern is *information disclosure*, mitigated by authorization, not by CSRF tokens. If the endpoint takes a *bearer token* in an Authorization header (rather than a cookie), CSRF doesn't apply; cross-site code can't read your token to add to a request. (This is one reason OAuth-style bearer tokens for SPAs sidestep CSRF; but they have their own issues, see Chapter 10.)


## 5.4 CORS


Cross-Origin Resource Sharing. Browsers enforce the *same-origin policy*: by default, a script running in one origin cannot read responses from a different origin. CORS is the opt-in mechanism by which a server *allows* specific cross-origin requests.


The defaults are correct: a script on `attacker.example` cannot read `api.bank.example.com`'s responses, full stop, no CORS configured.


When the server adds CORS headers, it opens specific cross-origin reads. The headers:


- `Access-Control-Allow-Origin: &#x3C;origin>` — only this origin may read responses. Can be `*` (any origin), but `*` cannot be paired with credentials (cookies).
- `Access-Control-Allow-Credentials: true` — allows cookies/auth-headers to be sent and the response to be read. Required for cross-origin requests with credentials.
- `Access-Control-Allow-Methods: GET, POST, ...` — for preflight responses.
- `Access-Control-Allow-Headers: ...` — for preflight responses.
- `Access-Control-Max-Age: &#x3C;seconds>` — caches preflight.


The mistake pattern:


- `Access-Control-Allow-Origin: *` on an endpoint that returns sensitive data, with the expectation that *requires cookies* will work. It doesn't; credentialed requests fail with `*`. The broader problem is that you've stated "any origin may read this response," which is wrong for sensitive endpoints.
- `Access-Control-Allow-Origin` set by echoing the `Origin` header back, with no validation. The attacker sends `Origin: attacker.com`, the server echoes it, the browser permits the read.
- `Access-Control-Allow-Origin: null` (mistakenly), which is set when origins are normalized away; it is treated as "the null origin," which sandboxed iframes can match.


The right pattern:


- Maintain a *list* of permitted origins server-side. Validate the incoming `Origin` header against the list. Respond with `Access-Control-Allow-Origin: &#x3C;validated_origin>` (not `*`), `Access-Control-Allow-Credentials: true` if needed, and `Vary: Origin` for cache correctness.
- For public APIs that don't require credentials, `Access-Control-Allow-Origin: *` is fine, but only on endpoints that return public data.


CORS is one of the most-misconfigured controls in the web. A `*` on a credentialed endpoint, or origin-reflection without validation, can turn into account takeover via cross-origin abuse.


## 5.5 Content Security Policy


CSP is a response header that tells the browser what sources of script, style, and other resources to trust. A CSP-protected page does not execute inline scripts (unless they bear a nonce or hash declared in the CSP), does not load scripts from untrusted origins, does not allow `eval()`, does not allow inline event handlers (`onclick=`).


CSP is the strongest defense in depth against XSS. If your XSS-prevention encoding has a bug (a missed boundary, a sanitizer error), CSP catches the resulting injection by refusing to execute the injected script.


A 2026 baseline CSP:


```
Content-Security-Policy: default-src 'none';
  script-src 'nonce-&#x3C;random>' 'strict-dynamic';
  style-src 'nonce-&#x3C;random>';
  img-src 'self' data:;
  connect-src 'self' https://api.example.com;
  font-src 'self';
  frame-ancestors 'none';
  base-uri 'none';
  form-action 'self';
  upgrade-insecure-requests
```


Walking the directives:


- `default-src 'none'` — by default, no sources are allowed. Each resource type must be explicitly allowed.
- `script-src 'nonce-&#x3C;random>' 'strict-dynamic'` — scripts must bear a `nonce` attribute matching the server's nonce. `'strict-dynamic'` lets nonced scripts load further scripts via DOM APIs, without requiring those to also have nonces. Modern browsers' recommended pattern.
- `style-src 'nonce-&#x3C;random>'` — same model for inline styles.
- `img-src 'self' data:` — images from same-origin and data URIs.
- `connect-src 'self' https://api.example.com` — `fetch()` and `XHR` targets restricted to specific origins.
- `font-src 'self'` — fonts from same-origin only.
- `frame-ancestors 'none'` — the page cannot be embedded in an `&#x3C;iframe>`. Defeats clickjacking. The modern replacement for `X-Frame-Options: DENY`.
- `base-uri 'none'` — the page cannot set a `&#x3C;base>` element that redirects relative URLs to an attacker.
- `form-action 'self'` — forms submit to same-origin only.
- `upgrade-insecure-requests` — http URLs in the page are auto-upgraded to https.


The nonce pattern requires server-side generation of a per-response random value, inclusion in every legitimate `&#x3C;script>` and `&#x3C;style>` tag, and inclusion in the CSP header. Frameworks and templating engines have started building this in; modern Next.js, Rails, Django, and similar all have CSP-nonce middleware. The 2026 expectation is that a serious web application *has* a CSP at this strength.


### `report-uri` and `report-to`


CSP can be configured to report violations to a server endpoint. In *report-only* mode (`Content-Security-Policy-Report-Only` header), violations are reported but not enforced, which is useful for rolling out a new policy. In enforced mode, violations are blocked and may also be reported. Reports go to a logging endpoint where you can monitor for attempted XSS, misconfigurations, and third-party-script issues.


The reporting endpoint should be on a different subdomain (to avoid CSP affecting reporting itself) and should be hardened against report-flooding (rate limit, size limit on report payloads).


### Trusted Types


The newer addition to CSP: `require-trusted-types-for 'script'` plus `trusted-types &#x3C;policy-list>`. When enabled, DOM sinks that take a string and execute it as code (`.innerHTML =`, `eval()`, `setTimeout(&#x3C;string>)`) refuse string inputs and require a *Trusted Type* object: a typed wrapper that must be produced by a registered policy that has had the opportunity to sanitize the input.


The net effect: XSS becomes hard to *reintroduce* once Trusted Types is enabled, because the developer must explicitly route any DOM-injection through a sanitizing policy. We treat Trusted Types more fully in Chapter 6.


### Common Misconception


A common misconception: "We have a CSP, so XSS is solved." CSP is a *backstop*, not a primary defense. The primary defense is context-aware output encoding (Chapter 4). CSP catches what gets through. A CSP that uses `'unsafe-inline'` for scripts, common in old applications that haven't migrated to nonces, has effectively no XSS protection. A CSP that allows unaudited third-party script sources has, as Daniel Stenberg memorably described, "moved the attacker's job from your origin to your CDN." CSP is necessary; it is not sufficient.


## 5.6 COOP, COEP, and Cross-Origin Isolation


Three headers that compose to defend against Spectre-class side-channel attacks and to enable secure use of `SharedArrayBuffer` and high-resolution timers.


- `Cross-Origin-Opener-Policy: same-origin` (COOP). Severs the `window.opener` link to other-origin pages. A page on `bank.example` opened from `attacker.example` cannot reach back via `window.opener`; the popup cannot reach back to its opener. Defeats some cross-origin DOM interaction attacks (tab-napping, opener-based phishing).
- `Cross-Origin-Embedder-Policy: require-corp` (COEP). Requires that any embedded subresources (images, iframes, scripts loaded from other origins) explicitly opt in to being embedded via `Cross-Origin-Resource-Policy: same-origin` (or `cross-origin` for public content). Defeats some side-channel attacks via embedded content.
- Combined, COOP + COEP put the page in *cross-origin isolation*, the prerequisite for using `SharedArrayBuffer`, which Spectre mitigations had disabled by default.


For most applications, the baseline:


- `Cross-Origin-Opener-Policy: same-origin` — set unconditionally for pages with authenticated content.
- `Cross-Origin-Resource-Policy: same-origin` — set on every response.
- COEP is set when the application actually needs cross-origin isolation (typically for performance-sensitive features that use `SharedArrayBuffer`); otherwise can be omitted.


These headers are cheap to set, and the cost of misconfiguration is low compared to the gain. The Lighthouse audit (and Yara's recommendations) include all three.


## 5.7 The Workflow: Lighthouse's Customer Dashboard


Yara walks through the actual response headers Lighthouse's customer dashboard returns in 2026, after her audit.


```
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: no-store
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy:
  default-src 'none';
  script-src 'nonce-r4nd0m' 'strict-dynamic';
  style-src 'nonce-r4nd0m';
  img-src 'self' https://images.lighthouse.example data:;
  connect-src 'self' https://api.lighthouse.example;
  font-src 'self';
  frame-ancestors 'none';
  base-uri 'none';
  form-action 'self';
  upgrade-insecure-requests;
  report-uri https://csp-report.lighthouse.example/report;
  require-trusted-types-for 'script';
  trusted-types lighthouse-default
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
X-Content-Type-Options: nosniff
Set-Cookie: __Host-session=...; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=3600
```


Each header earns its place:


- `Strict-Transport-Security` (HSTS) tells the browser to use HTTPS for this domain and its subdomains for the next two years, with preload status (the domain is on the HSTS preload list, so browsers reject HTTP attempts before the first response). The `max-age` and `includeSubDomains` are important; preload is a commitment but worth it for serious applications.
- CSP at the strength described above; `report-uri` for monitoring; Trusted Types enabled.
- COOP + CORP to prevent cross-origin DOM and embedded-resource attacks.
- `Referrer-Policy` to limit the leakage of URLs to other origins.
- `Permissions-Policy` to disable browser features the application doesn't use (defeats one class of post-XSS browser-feature abuse).
- `X-Content-Type-Options: nosniff` — required, especially for any user-uploaded content.
- Session cookie with the modern attributes.


This is the set of headers a 2026 production web application should ship. Building it requires platform support (frameworks that emit nonces, CSP-friendly bundlers that don't require `'unsafe-eval'`) and discipline (every third-party script must come from a CSP-allowed origin or carry a nonce). The result is a layered defense whose composition makes XSS, CSRF, clickjacking, and Spectre-class attacks substantially harder.


## 5.8 What Goes Wrong in Practice


A few patterns Yara catches in 2026 audits:


- **`'unsafe-inline'` or `'unsafe-eval'` in CSP.** Often present because some third-party widget needed it three years ago and was never refactored. Find these and route them through nonces or a different integration pattern.
- **CSP with `script-src 'self'` only, but inline scripts in the page.** The CSP blocks the inline scripts; the developers add `'unsafe-inline'`; we're back to no protection.
- **`Access-Control-Allow-Origin: *` on an endpoint returning sensitive data.** Either the data isn't sensitive (so the endpoint is fine), or it is (and CORS shouldn't be open).
- **No `frame-ancestors` and no `X-Frame-Options`.** Clickjacking is possible. Add `frame-ancestors 'none'` (or `'self'` if you legitimately need to frame yourself).
- **Session cookies without `HttpOnly`.** Hard to find in modern frameworks (they default to `HttpOnly`), but legacy code paths still have it.
- **CSRF defense based only on the `Referer` header.** Easily bypassable; doesn't work for HTTPS-from-HTTP cases; modern privacy settings can strip the Referer.
- **CSP without `report-uri` or `report-to`.** No visibility into attempted violations or third-party regressions. Even if the CSP is correct, you should know when it's triggered.
- **Long-lived JWTs as session tokens with no server-side revocation.** A stolen JWT works until expiry. Either use server-side sessions, or use very-short-lived JWTs with refresh-token rotation (Chapter 10).


## 5.9 Exercises


### Concept Check


**Q1.** What are the four key cookie attributes for a session cookie in 2026, and what does each defend?


**Answer:** `Secure` (sent only over HTTPS; defeats network-level cookie sniffing). `HttpOnly` (not visible to JavaScript; narrowly defeats XSS-driven `document.cookie` exfiltration). `SameSite=Lax` or `Strict` (not sent on cross-site requests; defeats CSRF as the primary defense). `__Host-` name prefix or appropriate `Path`/`Domain` (declares scoping properties; defeats subdomain-cookie-injection patterns). Bonus: a sensible `Max-Age` so the cookie has a defined lifetime.


**Q2.** Why is SameSite=Lax a strong CSRF defense, and why is it not a complete defense?


**Answer:** SameSite=Lax tells the browser not to attach the cookie on cross-site `POST` (and other state-changing) requests; the classical CSRF attack (cross-origin form post) fails because the cookie isn't attached, the server sees an unauthenticated request, and the action is denied. It is not complete because (a) older or non-conformant browsers may not enforce; (b) cookies explicitly set to `SameSite=None` (for legitimate cross-site reasons) need a different defense; (c) subdomain attacks: a compromised subdomain is "same-site" by the browser's definition and gets the cookie; (d) some request shapes (top-level navigation GETs that mutate state, a bad practice in any case) still attach the cookie. Defense in depth: pair SameSite with a CSRF token for state-changing requests.


**Q3.** Walk the difference between CSP with `'unsafe-inline'` and CSP with `'nonce-...'` `'strict-dynamic'`. What does each allow, and why is the latter the modern recommendation?


**Answer:** `'unsafe-inline'` allows any inline script or style in the page to execute, which means an injected `&#x3C;script>` from an XSS bug runs unimpeded. The CSP, in this configuration, blocks scripts from unauthorized origins but provides no XSS protection (the most common XSS vector is the injected inline script). `'nonce-&#x3C;random>'` requires every legitimate inline script to carry a `nonce` attribute matching the server-supplied value; an injected script from XSS won't have the right nonce and is refused. `'strict-dynamic'` extends the trust from nonced scripts to scripts they dynamically load — useful for modern build outputs that load chunks at runtime. The combination is the modern recommendation because (a) it does not require the developer to enumerate every script origin, (b) it provides genuine XSS mitigation (the nonce is unpredictable and unreadable from an attacker's origin), and (c) it scales to modern SPA architectures with dynamic loading.


**Q4.** What is the difference between COOP and frame-ancestors, given that both seem to limit cross-origin embedding?


**Answer:** `frame-ancestors` restricts who can *frame your page* (put your page inside their iframe). The threat is clickjacking: an attacker overlays your page inside theirs to trick users into clicking. COOP (Cross-Origin-Opener-Policy) restricts the *opener relationship* between your page and a page that opened or was opened by it. The threat is opener-based abuse: an attacker page opens your page (or vice versa), retains a reference (`window.opener`), and uses it to read your URL, redirect you, or otherwise interfere. They address different attack surfaces; both should be set for serious applications.


### Application Problems


**Q1.** Lighthouse needs to accept legitimate cross-origin API calls from one specific partner application (`https://hr-partner.example`). Write the CORS configuration the API gateway should apply to permit this *without* making the API readable by arbitrary origins.


Hint
Origin allowlist server-side; echo back the validated origin; mind the `Vary` header.


**Answer:** On the API gateway, maintain a server-side allowlist:


```
ALLOWED_ORIGINS = {"https://hr-partner.example"}

def cors_middleware(request, response):
    origin = request.headers.get("Origin")
    if origin in ALLOWED_ORIGINS:
        response.headers["Access-Control-Allow-Origin"] = origin
        response.headers["Access-Control-Allow-Credentials"] = "true"
        response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, DELETE, OPTIONS"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-CSRF-Token"
        response.headers["Vary"] = "Origin"
    # If origin is not in allowlist, omit CORS headers entirely;
    # the browser then enforces same-origin policy and refuses the response.
```


Two important details: (a) the response *echoes* the validated origin, not `*`, because credentialed requests cannot use `*`; (b) the `Vary: Origin` header is critical so that caches don't serve a Tenant A response with Tenant B's CORS headers. Preflight `OPTIONS` requests must also receive the same headers. Reject any wildcard or origin-reflection-without-validation; Yara's audit would flag those immediately.


**Q2.** Sketch the response headers Lighthouse's audit-log endpoint should return. The endpoint is a JSON API called from the authenticated dashboard via `fetch()` with credentials. Identify which headers from §5.7's baseline apply, which don't, and which need adjustment.


**Answer:** Most of §5.7's headers apply because this endpoint, though JSON, is still authenticated and sits inside the same origin-security regime. Specifically:


- `Strict-Transport-Security`: applies, same as the main page (HSTS is set per host).
- `Content-Security-Policy`: *doesn't apply* in the same way; CSP is for documents (HTML), not JSON responses. For a JSON API, the practical CSP-equivalent is correct content-type (`Content-Type: application/json`) plus `X-Content-Type-Options: nosniff` (so browsers don't misinterpret as HTML and execute embedded scripts).
- `Cross-Origin-Resource-Policy: same-origin`: applies, prevents embedding.
- `Cross-Origin-Opener-Policy`: not relevant to JSON responses.
- `Referrer-Policy`: applies (set at the application level for the whole domain).
- `Permissions-Policy`: not relevant for JSON.
- `Set-Cookie` for session: typically not set on API responses (session is established at login); but session cookies sent in requests still apply for authentication.
- CORS headers: required if the dashboard makes the call cross-origin; not required if same-origin.
- `Cache-Control: no-store`: appropriate for sensitive endpoints to prevent caching of the response.


The full set:


```
HTTP/1.1 200 OK
Content-Type: application/json
X-Content-Type-Options: nosniff
Cache-Control: no-store
Strict-Transport-Security: max-age=63072000; includeSubDomains
Cross-Origin-Resource-Policy: same-origin
Referrer-Policy: strict-origin-when-cross-origin
```


**Q3.** Yara's audit (Chapter 3) found that the internal admin API had a JWT-verification function that failed open. Set aside the fail-open issue; consider the broader question: should Lighthouse use JWTs at all for session tokens, or should it use server-side opaque session IDs? Argue both sides and propose what Lighthouse should do, given the threat model from Chapter 2.


**Answer:** JWTs are convenient for stateless services and microservices: the token carries claims; each service can verify without a database lookup. This is useful when the deployment has many backend services that must check identity. Server-side opaque session IDs are simpler to reason about and have first-class revocation (delete the row, the session is dead), which is preferable when the authentication boundary is a single application or behind an API gateway. For Lighthouse, the threat model emphasizes (a) immediate revocability (T07: cross-session leakage, T-various: incident response), (b) auditability of session events (logging requirements from Chapter 25), and (c) confidence that a stolen credential can be neutralized quickly. These weight toward server-side sessions, with the session ID in a `__Host-` cookie and the session record in Redis with a fast key-value lookup. The internal microservices (between API gateway and backend) authenticate via *workload identity* (Chapter 11) and don't need to pass the user's JWT around; they receive the user's identity from the API gateway in a signed internal header that the gateway verifies. The recommendation: keep the user's session as an opaque server-side record; do not move to JWTs for user sessions; reserve JWTs (or rather, mTLS+SVIDs) for workload-to-workload authn.


### Think Deeper


**Q1.** §5.5's CSP baseline includes `'strict-dynamic'`. Push on this: what does `'strict-dynamic'` actually allow that pure-nonce wouldn't, and where does the trust model still hold versus where does it leak? When would you deliberately *not* use `'strict-dynamic'`?


**Discussion:** Pure-nonce requires every script (initial and dynamically-loaded) to carry the nonce attribute. This is impractical for modern bundlers that emit dynamic-import chunks that the loader doesn't have direct attribute-control over. `'strict-dynamic'` says: trust the nonced scripts (which you control), and also trust scripts they load via DOM APIs (`document.createElement('script')` and similar). The trust model: the nonced script is trusted *not* to inject attacker-controlled URLs into the dynamic loader. If an attacker can get the nonced script to load arbitrary URLs (e.g., by manipulating a configuration object the nonced script reads), `'strict-dynamic'` lets the attacker's URL through. The leak: the nonced script becomes the trust kernel; any vulnerability in it is amplified. When *not* to use it: applications where the JavaScript surface is small and explicitly enumerated (no dynamic loading); there, pure-nonce plus `script-src 'self'` is stricter. For most modern SPAs, `'strict-dynamic'` is the pragmatic choice.


**Q2.** §5.3 covered SameSite and CSRF tokens. The "double submit cookie" pattern is described as a 2010s leftover. Is there any 2026 scenario where double submit is the right choice? Reason carefully.


**Discussion:** A small number of scenarios. (a) **Stateless services that explicitly cannot do server-side session lookup.** A double-submit token is fully stateless: the server compares header to cookie without consulting a session store. Modern caches mean session-store lookups are cheap (Redis at millisecond latency), so this argument has weakened, but it's not zero. (b) **Migration paths.** A team migrating from no-CSRF-defense to full SameSite+token may use double-submit as an intermediate step that requires less plumbing than full token. The migration should not stop there. (c) **Specific framework integrations** that emit double-submit as the default (Django's CSRF middleware is close to this) — using the framework's default rather than reinventing is reasonable. In all cases, *also* set SameSite=Lax, which is free. The answer: double-submit is rarely the right *primary* choice in 2026, but it remains a valid defense when the framework provides it and the alternative (full token) doesn't add measurable security in that context.


**Q3.** §5.7 showed Lighthouse's response headers, a long, layered set. From an engineering-organization standpoint, who owns shipping a response with all of these correctly set? The application engineer? The platform/SRE team? Security? How should the ownership be structured so that headers do not regress over time?


**Discussion:** The pragmatic answer: a layered ownership pattern. (a) **The platform team owns a baseline.** Lighthouse's edge proxy (or CDN, or Kubernetes ingress) sets the baseline headers — HSTS, COOP/CORP, X-Content-Type-Options, Referrer-Policy, baseline Permissions-Policy. These are network-level and don't depend on application logic. (b) **The application framework owns dynamic headers.** CSP nonces, Set-Cookie attributes for sessions, and Cache-Control are emitted by the application or its framework middleware. These depend on the request/response and cannot be set purely at the edge. (c) **Security owns the policy.** The CSP, the cookie attribute set, the Permissions-Policy choices, and the audit cadence are security-owned decisions; security reviews them quarterly, runs a header audit against production, and proposes tightening. (d) **Regression detection in CI.** A test in the CI pipeline pulls the actual response headers from a staging environment and asserts they match the baseline. If a deploy weakens a header (a developer added `'unsafe-inline'` to debug a third-party widget), the test fails before merge. The combination prevents drift. Without the CI test, headers regress over time; this is one of the most-common patterns Yara catches in audits of long-lived applications.


## Chapter Summary


This chapter took the web's specific defenses (cookies, SameSite, CSRF tokens, CORS, CSP, COOP/COEP) and walked them as a composition. The 2026 baseline is layered: `__Host-` session cookies with `Secure`, `HttpOnly`, `SameSite=Lax`; CORS with server-side origin allowlists; CSP with nonces and `'strict-dynamic'` and Trusted Types; COOP and CORP; HSTS with preload; structured logging and CSP reports for visibility.


The discipline is *composition*: no single header makes a system secure; the composition does. The CI regression test that asserts the composition is intact is what keeps the discipline operative over time.


Lighthouse's customer dashboard, with the headers in §5.7, is a working template for what a 2026 production web application ships. The Chapter 4 disciplines (validation, encoding) operate inside this composition; if encoding has a bug, CSP catches it; if the session is stolen, server-side revocation neutralizes it; if a cross-origin attempt is made, CORS denies it.


Chapter 6 goes deeper on the *architectural* model beneath these controls: origins, site isolation, Spectre-class mitigations, Trusted Types, Fenced Frames, storage partitioning.

© Socratopia — socratopia.app← PreviousInput Validation, Output Encoding, and the Boundaries That MatterNext →The Browser Security Model•*Lighthouse's actual production headers in §5.7 are a working 2026 template, and the CI regression test on response headers is what stops them drifting. Chapter 6 goes one layer deeper — origins, site isolation, Spectre mitigations. Keep going?

Download FreeSocratopia · No reading required · No language barrier