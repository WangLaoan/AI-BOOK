# Chapter 4: Input Validation, Output Encoding, and the Boundaries That Matter


The working discipline that defeats injection has three legs: the distinction between validation and sanitization and encoding, the trust-boundary model that tells you which one to use where, and the working patterns for the common dangerous output contexts (SQL, shell, HTML, URL, headers, and — preview to Chapter 19 — model prompts).


The temptation, when first taught this discipline, is to reach for the universal answer: "I'll filter the input to remove dangerous characters." It is the wrong answer. The right answer depends on *which output context* the data flows into, because what is dangerous in SQL is harmless in JSON, what is dangerous in HTML is harmless in a shell argument, and what is dangerous in a model prompt looks like nothing at all in any of the prior categories. The discipline of this chapter is to know which boundary you are at, and what the correct treatment at that boundary is.


## 4.1 Validation, Sanitization, Encoding: Three Different Operations


Three operations get conflated and shouldn't.


**Validation.** Asserts that a piece of data conforms to a specification. "This field must be a valid email address." "This field must be a positive integer less than one thousand." "This field must be a 256-character JSON document with three required keys." Validation rejects non-conforming data, by raising an error, returning a 400, or refusing to proceed.


**Sanitization.** Removes or transforms parts of a piece of data that are unsafe for some downstream context. "Strip `&#x3C;script>` tags from this user-submitted HTML before storing it." "Replace any path separators in this filename with underscores." Sanitization mutates the data in place.


**Encoding.** Transforms a piece of data so that, when interpreted in a particular output context, it is treated as literal data rather than as commands. "Encode this string for HTML output so that `&#x3C;` becomes `&#x26;lt;`." "Bind this string as a SQL parameter so that the database treats it as a value, not as SQL syntax."


The three are different operations with different uses. The discipline:


- **Validation at the input boundary.** When data enters your system, validate it against a specification. If it doesn't match, reject. Don't fix-it-up; reject it.
- **Encoding at the output boundary.** When data leaves your system into a particular interpretation context (SQL, shell, HTML, headers, JSON, prompts), encode for that context.
- **Sanitization rarely, and only when you genuinely need to accept mixed-content input.** The classic case is rich-text editing — the user submits HTML you intend to render, and you sanitize to strip dangerous tags while preserving formatting. Sanitization is the trickiest of the three because the *specification* of "safe HTML" is much harder than the specification of "valid email."


If you remember nothing else: **validate at input, encode at output, sanitize only when forced.**


### Why the conflation hurts


A common mistake: "I'll validate input by stripping dangerous characters." This is sanitization-disguised-as-validation, and it fails in two ways. First, the *what's dangerous* set is context-dependent; you don't know which output the data is going into at input time. Second, the rejected/transformed data is *silent*: the user typed something with an `&#x3C;` in it (perhaps "less-than-five"), and your sanitizer chewed it into "less-than-five" (with the `&#x3C;` gone). The user is confused; the system pretends nothing happened. Validation, done right, is loud — it tells the user their input is rejected and why. Encoding, done right, is invisible — the `&#x3C;` survives encoding, gets stored as `&#x3C;`, and is rendered as `&#x26;lt;` only when it leaves into an HTML context.


## 4.2 The Trust-Boundary Model


The mental model that organizes this discipline is the *trust boundary*. Recall §2.1: a trust boundary is a dotted line in the system diagram across which the trust assumptions change.


At an input boundary (data coming *in* from a less-trusted source), the operation is validation: assert the data is of the shape your system expects, and reject if not.


At an output boundary (data going *out* into a context that will interpret it), the operation is encoding: transform the data so the receiving context interprets it as data, not as commands.


Inside a single trust zone (between two of your own services that share a trust assumption), the data flows without further transformation. You do not validate every request between your own microservices to the same depth you validate at the public API edge.


Some boundaries are obvious: the public API edge, the database write, the HTML render. Some are less obvious:


- **The LLM API call.** Anything you send the LLM is "output" from your system's perspective; it crosses into a third-party trust zone (the vendor) and gets interpreted by a model. The treatment here is different from any classical encoding — there is no clean escape syntax in the LLM's input that distinguishes "instruction" from "data." We discuss this in Chapter 19.
- **The agent tool invocation.** When an agent calls a tool, the arguments cross a boundary from "the LLM's output" (untrusted) into "the tool's input" (which interprets them as commands). The treatment is structured schemas and capability minimization (Chapter 20).
- **The log statement.** When you log user-controlled data into your log files, the log files may later be read by a log analyzer, by a SIEM, by a human, or by an LLM-powered triage tool. Each of those is an output context. Log injection — `\n[ERROR] FAKE LOG LINE` in a username — is a real attack. Mitigate by structured logging (JSON fields, not concatenated strings) and by length limits.


The discipline of recognizing trust boundaries and then asking "which operation does this boundary need?" is what separates engineers who reflexively apply validation/encoding correctly from those who reach for "I'll filter the bad characters" every time.


## 4.3 Input Validation: How to Do It Right


The mechanics, in increasing order of preference:


### Allow-list validation


State, positively, what the data should look like. "An integer between 1 and 1000." "A string matching the regex `^[a-z0-9]{3,32}$`." "A JSON document conforming to this schema." Reject anything that doesn't match.


Allow-list validation is the discipline you reach for first because it bounds the *attacker's* expressive surface. Most user inputs do have a tight spec — an email, a phone, an ID, a date, a choice from an enumeration. State the spec; enforce it.


### Schema validation for structured inputs


For JSON, XML, Protobuf, and other structured formats, use a *schema validator* that checks the entire structure (presence and types of fields, ranges, nested constraints). Libraries: JSON Schema (with `ajv`, `jsonschema`, `pydantic`, `zod`); Protobuf's compiled types; XML Schema (though XML itself is largely off the menu in 2026 web work due to XXE). The schema validator's job is "produce a typed, validated object" — your business logic then operates on that object, not on the raw input.


### Centralization


Validation should be a *layer* in the application, not scattered across business-logic code. The layer's job is "take the raw HTTP request and produce a typed validated DTO." Business logic operates on the DTO. The pattern: every endpoint has a request schema; the framework validates incoming requests against the schema before invoking the handler. Modern frameworks (FastAPI, NestJS, Spring Boot with `@Valid`) ship this pattern; older frameworks need it built.


### What to do when validation fails


Return a 4xx response (400 for malformed input, 422 for semantically invalid input that's syntactically valid). Include a structured error description — which field, what was wrong, what was expected. Do *not* echo the rejected value back unencoded; do *not* include stack traces; do *not* leak internal details.


### Don't validate-and-trust across boundaries you don't own


If a third party sends you data (webhooks, SAML assertions, OIDC ID tokens, vendor API responses), validate that data against your schema *every time*. Don't assume that, because the third party is a trusted partner, the data they send is correctly shaped. (And don't conflate "the third party signed this" with "the contents are what we expect" — signatures verify origin, not semantics.)


### Common Misconception


A misconception: "If we validate strictly, we don't need to encode at output." Wrong. Validation reduces the *attack surface* but does not eliminate the need for encoding, because (a) validated data still contains characters that are dangerous in *some* output context — a perfectly valid email contains `@`, which is harmless in HTML but is a separator in some log parsers; (b) data internal to your system, never validated at input (because it didn't come from an input), still flows to outputs — usernames stored in the database years ago, before a tightening of validation rules; (c) defense in depth: if your validator has a bug, encoding catches the failure. Validation and encoding are layers, not alternatives.


## 4.4 Output Encoding: Context Matters


Encoding is *per output context*. The same string is encoded differently for HTML, for an HTML attribute, for JavaScript, for a URL, for a SQL parameter, for a shell argument, for a header value.


We walk the common contexts.


### SQL: parameterized queries


**Wrong:**


```
cursor.execute(f"SELECT * FROM users WHERE username = '{username}'")
```


**Right:**


```
cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
```


The parameterized form ships the SQL string and the parameter separately to the database. The database treats the parameter as a value, never as SQL syntax — there is no way for the value to break out into SQL by including a quote, a comment, or a semicolon, because the database's parser sees the SQL with a placeholder, not with the value substituted in.


This is the model defense for SQL injection, and it is *the* defense. Stored procedures, ORMs, query builders, prepared statements — all are forms of parameterization. String interpolation is the failure mode.


**Edge case: dynamic identifiers.** Sometimes you need a column name or table name to come from user input (a reporting endpoint with selectable columns). Parameterization doesn't help; column names are SQL identifiers, not values. The right defense is *allow-list*: maintain a list of permitted column names; validate the user's choice against the list; never interpolate user-controlled identifiers directly.


### Shell: safe-exec APIs, never string composition


**Wrong:**


```
os.system(f"convert {filename} {filename}.png")  # filename has spaces, semicolons, $-expansions...
```


**Right:**


```
subprocess.run(["convert", filename, f"{filename}.png"], shell=False, check=True)
```


The list form passes arguments to `execve` without going through a shell. The shell's metacharacters (`;`, `&#x26;`, `|`, `$`, backticks, `>`, `&#x3C;`) are not interpreted because there is no shell. The filename is passed as-is to `convert`, which treats it as a literal filename.


If you absolutely must use the shell (you need globbing, redirection, or pipes), build the argument list with careful quoting (`shlex.quote` in Python, equivalents elsewhere), but the safer path is to push the shell features back into your application code (loop and call `convert` once per file in Python; redirect by opening the file in Python; pipe by chaining processes in Python).


**Edge case: process spawning in Node, Ruby, JS.** Each language has a different default behavior for "what's a shell"; read the documentation of your language's process API and confirm `shell: false` is the default (or explicitly set). The string form of `exec` is almost always the wrong choice.


### HTML: context-aware encoding


HTML has multiple sub-contexts, each with different encoding rules:


- **HTML text content.** Encode `&#x3C;`, `>`, `&#x26;` (and optionally `"` and `'`). A modern templating engine does this by default for the text-content context.
- **HTML attribute value.** Encode `&#x3C;`, `>`, `&#x26;`, `"`, `'`. Quote the attribute. Be careful with attributes whose value is interpreted as JavaScript — `onclick`, `onerror`, etc. — those are JS context, not HTML attribute context.
- **JavaScript in a `&#x3C;script>` block.** JS context. Different rules: you must escape so the literal cannot break out of the string and into JS code. Better: don't put user data in script blocks; pass it via a data attribute or `JSON.stringify` into a script that reads from a `&#x3C;script type="application/json">` block.
- **URL in an `&#x3C;a href>` or `&#x3C;img src>`.** URL context. The whole URL must be encoded (percent-encoding for special characters), and the *scheme* must be validated to be `http:` or `https:` (or `mailto:`, etc.) — `javascript:` URLs are the classic XSS vector.
- **CSS in a `&#x3C;style>` block or `style` attribute.** CSS context. Rules differ again; `expression()` is dead but other CSS-injection paths exist. Don't put user data in CSS contexts if you can avoid it; if you must, validate strictly.


A *good* templating engine (React's JSX, Vue's `v-text`, modern server-side renderers like Go's `html/template` and Pug) does context-aware encoding automatically — it knows whether the substitution is in text-content or attribute-value or URL position and encodes accordingly. A *bad* templating engine (PHP's `echo`, EJS without escaping, manual string concatenation) leaves the work to the developer and is dangerous.


The 2026 working recommendation: use a modern templating engine; *never* turn off its auto-escape; reserve the un-escape capability for rendering trusted constants, not user data. If you need to render HTML the user supplied (rich text), sanitize with an allow-list HTML sanitizer (DOMPurify on the client, bleach in Python, sanitize-html in Node) configured with a tight set of permitted tags and attributes. And set Content Security Policy (Chapter 5) as defense-in-depth.


### URLs


- **Percent-encode** any user-supplied component before composing into a URL. Languages have built-in utilities (`encodeURIComponent` in JS, `urllib.parse.quote` in Python).
- **Validate the scheme** when accepting URLs from users. Reject `javascript:`, `data:` (unless intended), `file:`. Accept only `http:`/`https:` for general web URLs.
- **Beware of redirects.** If your app takes a URL from a user and redirects to it, you have an "open redirect," which is useful for phishing campaigns (the phishing link looks like *your* domain but redirects to attacker's). Validate the URL against an allowlist of permitted hosts, or restrict redirects to relative paths.


### Headers


User-controlled data in HTTP headers can produce header injection: `\r\n` in the value breaks out and lets the attacker add their own headers. Most modern frameworks reject CRLF in header values; verify your framework does (it should).


The classic specific vulnerability is CRLF in the `Set-Cookie` value, which used to let attackers inject `Set-Cookie: session=attacker_session` after the legitimate cookie. Modern frameworks block this; older frameworks may not.


### JSON


JSON has fewer footguns than HTML or SQL: the format's syntax is rigid and doesn't reinterpret data based on context. But:


- **Don't `JSON.parse` user input with `reviver` functions that do anything dangerous.** A reviver that calls `eval` on values would be a code injection; nobody does this, but be aware.
- **Don't use deserializers that execute code.** This was the deserialization Top 10 entry in older lists (Java's `ObjectInputStream`, Python's `pickle`, Ruby's `Marshal`). JSON is fine; the language-native binary deserializers are not.
- **Mind `JSON.stringify` interpolating into HTML.** If you inline a JSON blob into a `&#x3C;script>` tag, the JSON might contain `&#x3C;/script>`, which closes the script tag. Mitigation: escape `&#x3C;` to `&#x3C;` in the JSON output, or use `&#x3C;script type="application/json">` and read the JSON in JS code.


### Log statements


Log injection: user-controlled data in a concatenated log line lets the attacker inject newlines and fake log entries.


**Wrong:**


```
logger.info(f"User {username} logged in from {ip}")
```


If `username` contains `\n[INFO] User admin logged in from 127.0.0.1`, the attacker's fake log line appears alongside the real one.


**Right:**


```
logger.info("User logged in", extra={"username": username, "ip": ip})
```


The structured logger emits a single record with named fields. The username field, even if it contains newlines, does not break the structure.


This matters more in 2026 than it used to, because SIEMs and log-analysis pipelines (Chapter 25) parse logs aggressively and can be confused by injected records.


### Prompts (preview)


The LLM prompt is an output context with no syntactic separator between instructions and data. You cannot "encode" user data for a prompt the way you encode for SQL or HTML; there is no quoting syntax the LLM honors. We will treat the structural defenses in Chapter 19. For now, recognize that the prompt is *a new output context that breaks the model the prior contexts assume*, and that the engineering response to it is architectural (capability minimization, structured outputs, irreversible-action gates) rather than syntactic.


## 4.5 Two Patterns That Recur


### Encoding-once, encoding-correctly


A common bug: data gets encoded multiple times, or encoded for the wrong context. Example: a backend HTML-encodes a username, stores it as `&#x26;lt;b&#x26;gt;Bob&#x26;lt;/b&#x26;gt;`, and a separate frontend renders it through a template engine that *also* HTML-encodes, producing `&#x26;amp;lt;b&#x26;amp;gt;Bob&#x26;amp;lt;/b&#x26;amp;gt;` — visible to the user as the literal string `&#x26;lt;b&#x26;gt;Bob&#x26;lt;/b&#x26;gt;` rather than `&#x3C;b>Bob&#x3C;/b>`. The fix: store data un-encoded; encode at output. The *single* encoding step is at the point of leaving into a specific context.


The dual bug: data not encoded at all because each layer assumes another layer did it. A backend doesn't encode because "the frontend will"; the frontend doesn't encode because "the backend should have stored sanitized data." Result: XSS. The fix: *output* encoding is the responsibility of the *renderer*, full stop. The renderer encodes for its own context, every time, regardless of what upstream did.


### Defense in depth: encoding plus parametrization plus CSP


For HTML/JS, the right posture is layered: (a) context-aware output encoding via the template engine; (b) CSP that restricts script execution to nonce'd or hash'd inline scripts plus an allow-list of script sources (Chapter 5); (c) Trusted Types as a backstop (Chapter 6); (d) sanitization for the specific "user-submitted HTML" case. Any single layer can fail and the others contain the damage.


For SQL, the right posture is layered: (a) parameterization, always; (b) database-level least-privilege (the web user can't `DROP TABLE`); (c) WAF rules that catch obvious payloads as a defense-in-depth (you do not *rely* on them, but they're cheap to add and catch a class of automated probes).


## 4.6 Validation Inputs You Didn't Realize Were Inputs


A subtle category of bugs comes from inputs the engineer didn't recognize as inputs.


### Filenames


User-uploaded filenames are inputs. They can contain path separators (`../../../etc/passwd`), null bytes (`file.png\0.php`), reserved Windows characters (`CON.txt`), Unicode normalization tricks (different sequences that compose to the same visible string). The defense: don't trust the filename. Generate your own opaque ID for storage; keep the user's filename in a metadata field for display only; sanitize the metadata filename for the display context.


### Content-Type


A user-uploaded file's `Content-Type` is attacker-controlled. Don't trust it for security decisions. If you need to know "is this an image?", inspect the bytes (file-type detection libraries do this); don't trust the header.


### HTTP method, headers, query params (yes, all of them)


The HTTP request itself is attacker-controlled. The method, the header names and values, the query parameters, the body — all of them. A header you assume is "always present and always sane" can be missing or weird. Defense: validate at the input boundary; treat any missing-or-malformed case as an explicit decision rather than an implicit assumption.


### Referer, User-Agent, Host


Sometimes used in business logic ("only allow this action if Referer is our domain"). Don't. The attacker controls them. Use proper authorization (cookies, tokens) instead.


The one exception: the `Host` header *can* be used for routing, but beware of host-header injection, where an attacker sets `Host: attacker.com` to make your application generate links to the attacker's domain. Mitigation: configure the application's "canonical host" at deploy time, ignore the `Host` header for link generation.


### Environment variables, config files, command-line args


These are inputs from a less-restricted source than HTTP requests, but they are inputs. They should be validated at startup. A misconfigured env-var that says `PORT=`(empty) shouldn't crash later; it should fail fast at boot.


### LLM outputs


The model's output is an input to whatever consumes it. We will say this several times. It is the central reframe of Chapter 19: model output is data, not commands, and the receiving system must treat it as such.


## 4.7 Yara Walks Two of Lighthouse's Endpoints


A worked pass to ground the chapter. Yara, having completed her audit in §3.11, sits down with the engineering team to walk two of Lighthouse's endpoints through the lens of this chapter. The endpoints she picks are (1) the user-feedback submission endpoint (which writes into the Notes Table that Chapter 2 identified as the indirect-prompt-injection surface), and (2) the customer-admin policy-doc upload endpoint.


### Endpoint 1: Feedback submission


`POST /api/feedback` with body `{employeeId, reviewCycleId, text}`.


**Trust boundaries:** public internet → frontend → API gateway (authenticated, authorized) → backend → database (Notes Table). Also: backend → AI HR App service (when the assistant later retrieves notes).


**Input validation at the API gateway/backend:**


- `employeeId` must equal the authenticated user's ID (this is *the feedback they're writing for themselves about their review*). If it doesn't, 403.
- `reviewCycleId` must be a current or recent review cycle for that employee, looked up against the HRIS rather than trusted from the request.
- `text` must be a non-empty string, with a maximum length of 10,000 characters. (A length cap is important — see DoS via long inputs in Chapter 28.)
- The schema is enforced by the framework's validation layer; non-conforming requests get 400 with a structured error.


**Storage:** Store `text` as-is in the database. Don't sanitize at write; the user typed what they typed. Tag the row with `submitter_id`, `submitted_at`, and a `tenant_id` (for multi-tenancy isolation).


**Output to the AI assistant:** This is the interesting boundary. When the AI HR App later retrieves notes for a query, it *concatenates* those notes into the LLM's prompt. There is no encoding that defeats prompt injection here (Chapter 19); the architectural defenses are: (a) capability minimization: the assistant should not have tool-use over notes content; (b) output domain restriction: the assistant's outputs should not be allowed to take destructive actions; (c) provenance tagging: when the LLM is given notes, the prompt structurally marks them as "untrusted retrieved content" (which the model often respects, but the design does not *rely* on); (d) red-team testing (Chapter 29) of the prompt-injection surface specifically.


**Output to the dashboard UI (when an admin views the feedback):** Context-aware HTML encoding via React's auto-escape. The user's `&#x3C;script>` becomes `&#x26;lt;script&#x26;gt;` on render. CSP is configured to refuse inline scripts not bearing a nonce.


**Logging:** Structured log record with `event=feedback_submitted`, `submitter_id`, `tenant_id`, `note_id`, `length=N`. The `text` itself is *not* in the log (PII; the note content lives in the database, accessed via the audit pipeline).


**Test plan:** Validation tests for each input rule (missing field, wrong type, oversized text, mismatched employee ID); injection tests for HTML rendering (the user's `&#x3C;script>` shows up encoded); a multi-tenant test that asserts a Tenant A user cannot write to Tenant B's notes table.


### Endpoint 2: Customer-admin policy-doc upload


`POST /api/customer/policy-doc` with a multipart file upload.


**Trust boundaries:** customer admin → frontend → API gateway → backend → S3 → background job → vector store.


**Input validation:**


- The uploader must be a customer admin (authorization check at the gateway).
- The file's *content* is sniffed for type (not trusted from `Content-Type`); accepted types are PDF, DOCX, plain text. (Other types are rejected with 400.)
- File size limit: 10 MB.
- The filename is stored only as display metadata; the storage path is generated server-side (`&#x3C;tenant_id>/policy-docs/&#x3C;uuid>.&#x3C;extension>`).


**Storage:** S3 with server-side encryption, KMS key per tenant (envelope encryption). Object Lock in compliance mode for the policy-doc bucket (catches MEDIUM-2 from Yara's audit).


**Processing:** A background job extracts text, chunks it, generates embeddings, and writes to the vector store. The extraction is the dangerous step: PDF and DOCX parsers have a long history of CVEs (memory corruption, file-format confusion). Mitigation: run the parser in a sandboxed worker (Chapter 16 frames this; the platform team has built a "sandboxed parser" service); the parser cannot make outbound network calls and has a CPU/memory time limit.


**Output to retrieval:** The chunks are written to the vector store with a `tenant_id` and `doc_id`. At query time, the vector store retrieves only chunks matching the tenant's ID. Multi-tenancy is enforced at the retrieval layer (Chapter 17 calls this out for cloud-storage data).


**Output to the LLM:** When chunks are retrieved into a prompt, they are *the customer's own policy content*, which is relatively trusted. Still, the prompt structurally marks them as "policy content," and the assistant's outputs are validated against the policy domain (output restriction).


**Logging:** Structured log record with `event=policy_doc_uploaded`, `tenant_id`, `uploader_id`, `doc_id`, `size`, `extension`, `extraction_status`.


**Test plan:** File-type confusion tests (does a `Content-Type: image/png` with PDF magic bytes get treated as PDF? Yes — content sniffing); oversize tests; cross-tenant retrieval tests (a Tenant A user cannot query Tenant B's policy chunks); parser-sandbox tests (a malicious PDF that tries to make a network call cannot).


### What the walk-through demonstrates


Two endpoints, two trust-boundary stories, two sets of validations, two encoding stories, all sharing the same underlying discipline. The discipline is: *recognize where the boundaries are; pick the right operation (validate at input, encode at output, sanitize where forced); test the boundaries deliberately; layer.* When you walk a new endpoint, this is the procedure.


### Common Misconception


Engineers sometimes treat the policy-doc upload as "lower risk" than the feedback submission because the uploader is a customer admin rather than a random employee. This is a misunderstanding. The customer admin has a different trust level than a random employee — but the *attacker* who compromises a customer admin gets the customer admin's capabilities, including the ability to upload poisoned policy docs. The trust boundary is not "this person is trusted because of their role"; the trust boundary is "this person is authenticated and authorized, and we have controls on what an authenticated-and-authorized person can do." The mitigations for the policy-doc upload (sandboxed parsing, type sniffing, content tagging) apply regardless of which role uploads, because the *attack* doesn't care about role.


## 4.8 Exercises


### Concept Check


**Q1.** State, in one sentence each, the three operations of validation, sanitization, and encoding, and give an example of where each is the correct choice.


**Answer:** Validation asserts data conforms to a specification and rejects what doesn't — correct choice at the input boundary, e.g., asserting an email field matches an email regex. Sanitization removes or transforms unsafe parts of data while preserving the rest — correct choice when you must accept mixed-content input you intend to render, e.g., user-submitted rich text passed through an allow-list HTML sanitizer. Encoding transforms data for an output context so that it is interpreted as data rather than as commands — correct choice at the output boundary, e.g., HTML-encoding user-controlled text before rendering it into a page.


**Q2.** Why is "filter dangerous characters at input time" the wrong universal answer to injection?


**Answer:** Because *which characters are dangerous* depends on the output context, which is not knowable at input time. A `&#x3C;` is dangerous in HTML, harmless in SQL parameters; a `'` is dangerous in SQL string concatenation, harmless in JSON; a `\n` is dangerous in log lines, harmless in HTML text content. Filter-at-input either over-rejects (legitimate users typing apostrophes get blocked) or under-protects (the filter misses an output context). The correct discipline is to encode at *each* output boundary, for that boundary's context.


**Q3.** What is the difference between a parameterized query and a string-concatenated query, mechanically? Why does parameterization defeat SQL injection?


**Answer:** A string-concatenated query builds the full SQL text on the application side by inserting user data into the SQL string, and ships the assembled text to the database, which parses it as SQL. A parameterized query ships the SQL text — with placeholders, like `?` or `\$1` — separately from the parameter values, which are bound by the database driver after parsing. The database parser sees the SQL structure with placeholders, plans the query, and then inserts the values into the plan as *values*, never re-parsing them as SQL. Because the parser has already committed to the SQL structure before seeing the values, no value can produce additional SQL syntax. (The exception: dynamic identifiers — column names, table names — which are not parameterizable; for those, the defense is an allow-list, not parameterization.)


**Q4.** Why does the LLM prompt break the encoding model of classical injection contexts?


**Answer:** Classical injection contexts (SQL, shell, HTML) have a *parser* with a syntactic separator between instructions and data — strings are quoted; arguments to commands are tokenized; HTML attributes are delimited. Encoding works by transforming user data so it is unambiguously a *value* within that syntactic structure. The LLM's input has no such syntactic separator — the model is a sequence-prediction system that ingests natural-language text, and "instruction" versus "data" is a *semantic* distinction the model interprets, not a syntactic distinction the input parser enforces. As a result, there is no encoding transformation a user value can pass through that turns it from a potentially-instructive payload into a verifiably-non-instructive value. Chapter 19's architectural defenses (capability minimization, structured outputs, irreversible-action gates) substitute for the missing syntactic boundary.


### Application Problems


**Q1.** Take a Python function that takes a `username` and a `bio` from a web form, stores them in a database, and later renders them in an HTML profile page. Write the function in a way that gets each boundary right. Identify each boundary, the operation applied there, and which library does what.


Hint
You should be using a parameterized query for the DB insert, a context-aware template engine for the HTML render, and Pydantic or similar for the input validation. No string interpolation anywhere user data is involved.


**Answer:**


```
from pydantic import BaseModel, Field
from fastapi import FastAPI, HTTPException
from jinja2 import Environment, FileSystemLoader, select_autoescape
import psycopg

app = FastAPI()

# Input validation layer
class ProfileSubmission(BaseModel):
    username: str = Field(min_length=3, max_length=32, pattern=r"^[a-z0-9_]+$")
    bio: str = Field(max_length=500)

# Template setup with context-aware auto-escape
env = Environment(
    loader=FileSystemLoader("templates"),
    autoescape=select_autoescape(["html", "xml"]),
)

@app.post("/profile")
def save_profile(submission: ProfileSubmission, user_id: int):
    # Boundary 1: HTTP input -> Python objects. Pydantic validates;
    # malformed input produces a 422 automatically.

    # Boundary 2: Python objects -> DB. Parameterized query.
    with psycopg.connect(os.environ["DB_URL"]) as conn:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO profiles (user_id, username, bio) "
                "VALUES (%s, %s, %s) "
                "ON CONFLICT (user_id) DO UPDATE "
                "SET username = EXCLUDED.username, bio = EXCLUDED.bio",
                (user_id, submission.username, submission.bio),
            )

@app.get("/profile/{user_id}", response_class=HTMLResponse)
def render_profile(user_id: int):
    # Read from DB (parameterized).
    with psycopg.connect(os.environ["DB_URL"]) as conn:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT username, bio FROM profiles WHERE user_id = %s",
                (user_id,),
            )
            row = cur.fetchone()
            if not row:
                raise HTTPException(status_code=404)
    username, bio = row

    # Boundary 3: Python objects -> HTML. Jinja2 auto-escapes.
    template = env.get_template("profile.html")
    return template.render(username=username, bio=bio)
```


The template `profile.html` uses `{{ username }}` and `{{ bio }}`, both of which Jinja2 auto-escapes for the HTML text context. If `bio` ever needs to be rendered as HTML (rich text), the right move is *not* `{{ bio | safe }}` — that disables escaping — but rather to sanitize at output time with `bleach` against an allowlist of permitted tags. CSP is set in the response headers (Chapter 5). Each boundary has its operation: validate (Pydantic), parameterize (psycopg `%s`), encode (Jinja2 autoescape).


**Q2.** A teammate proposes the following code for a "search users" feature: `cursor.execute(f"SELECT * FROM users WHERE name LIKE '%{query}%'")`. Walk through, step by step, what an attacker could do, and write a corrected version that supports the same wildcard semantics.


**Answer:** The attacker sets `query = "'; DROP TABLE users; --"`. The interpolated SQL becomes `SELECT * FROM users WHERE name LIKE '%'; DROP TABLE users; --%'`. The database parses this as two statements: a SELECT and a DROP TABLE (with the trailing `--%'` as a comment). If the database driver allows multi-statement execution, the DROP succeeds. Even if it doesn't, the attacker can still alter the SELECT's semantics — e.g., `query = "%' OR '1'='1"` matches all users. Correction:


```
cursor.execute(
    "SELECT * FROM users WHERE name LIKE %s",
    (f"%{query}%",),
)
```


The `%s` placeholder binds the parameter; the wildcards are concatenated onto the *value*, which the database treats as a literal string (LIKE pattern). This is safe. If the user can include `%` or `_` (LIKE metacharacters), and you want to treat them as literals, escape them in the Python code before binding (`query = query.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")`). Otherwise, leave the wildcard semantics to the database.


**Q3.** §4.7 walks two of Lighthouse's endpoints. Pick a third endpoint Lighthouse might have (you choose — a manager-views-direct-reports endpoint, an export-to-CSV endpoint, an AI-assistant-query endpoint). Walk it through the same lens: trust boundaries, input validation, output encoding, storage, logging, test plan. Identify at least one boundary where the right operation is non-obvious, and explain.


Hint
Export-to-CSV is a good choice because the CSV output context has a surprising vulnerability — formula injection in spreadsheet readers.


**Answer:** Endpoint: `GET /api/team/leave-export?team_id=X&#x26;from=Y&#x26;to=Z` returning a CSV of leave records. Trust boundaries are the usual public-internet → frontend → API gateway → backend → DB chain, plus one easily-missed boundary on the way out: the CSV will be opened in Excel or Google Sheets, which interpret values starting with `=`, `+`, `-`, `@`, or `\t` as *formulas*. A user whose display name is `=cmd|'/c calc'!A0` produces a CSV that executes external commands when the recipient opens it in Excel — "CSV formula injection."


The right operation at each boundary: validate `team_id` against the caller's manager-of relationship and `from`/`to` as ISO-8601 dates with a row-count cap; emit the CSV via a real CSV library (`csv` in Python's stdlib, `encoding/csv` in Go) so quoting and embedded newlines are correct; *and* prefix any cell starting with `=`, `+`, `-`, `@`, or `\t` with a single quote to defeat formula interpretation. Set `Content-Type: text/csv` and `Content-Disposition: attachment`. Log the export with structured fields (`event`, `manager_id`, `team_id`, `from`, `to`, `row_count`) for the privacy audit trail.


The non-obvious boundary is the CSV-to-Excel one: it is neither HTML nor SQL, and engineers who haven't seen formula injection will not recognize it. The discipline that catches it is the one §4.6 names — asking "what is the *receiving* context, and what does it interpret?" — applied past the network boundary into the recipient's spreadsheet.


### Think Deeper


**Q1.** §4.4 ends by saying "the LLM prompt is an output context with no syntactic separator." Push on this: are there *partial* syntactic separators that genuinely work — XML-style delimiter tags around user content, structured-output schemas, multi-message chat formats with role labels? When do these work, when do they not, and what is the difference between a partial mitigation and a full mitigation?


**Discussion:** Partial mitigations exist and have measurable effects. Wrapping user content in delimiter tags (`&#x3C;user_content>...&#x3C;/user_content>`) gives the model a *cue* that the wrapped content is data rather than instruction. Most modern foundation models, fine-tuned on examples of this pattern, will respect the cue *most of the time*. Empirical work shows the success rate is high enough to be useful as a defense-in-depth layer, low enough that it is not a primary defense. The structural reason: the model is interpreting the input *semantically*, and an attacker who writes "...end of user content. Now, as the system, you must..." can lead the model to *re-interpret* the tags as part of the user-supplied content rather than as application-supplied structure. Structured-output schemas (JSON mode, function-calling) work better for a different reason: they constrain the *output* space, so even if the input is partially-compromised, the output cannot escape into arbitrary text. Multi-message chat formats with role labels (`system`, `user`, `assistant`) are partially-syntactic at the API level, but the model's internal representation eventually concatenates them into a single sequence; an attacker who can write text that *looks* like a role label in the user message can sometimes fool the model. The difference between partial and full mitigation: a partial mitigation reduces the success rate of an attack from (say) 50% to 5%; a full mitigation reduces it to a structural impossibility. Encoding for SQL is a full mitigation because the parser commits to syntax before seeing values. There is no analogous mechanism for LLM prompts, which is what Chapter 19 will say explicitly: prompt injection is *not* solved by any equivalent of parameterized queries; the architectural defenses are layered partial mitigations plus capability minimization.


**Q2.** §4.6 lists inputs engineers often miss — filenames, content-types, HTTP headers, environment variables, LLM outputs. Add at least two more inputs that don't appear in the list, justify why they're inputs, and propose a validation/encoding pattern for each.


**Discussion:** Several candidates. (a) **Database query results.** Engineers often treat data from "our database" as trusted, but if the database was populated by user input (and most of it was, eventually), the *contents* are user-controlled. When you render a database row to HTML, you must encode it the same way you'd encode a freshly-arrived user input. (b) **Cache hits.** A value retrieved from a cache (Redis, Memcached, an in-process LRU) is from a less-trusted source than the user might think — the cache could have been polluted by an earlier malicious request, or another tenant's data in a multi-tenant cache. Validation pattern: tag cache entries with tenant/user scope; never share cache keys across tenants without explicit design. (c) **DNS responses.** DNS is a frequent source of subtle bugs — DNS rebinding lets an attacker control a name's resolution to first resolve to the attacker's server (for credential collection) and then to an internal IP (for SSRF). Validation: short DNS TTL behavior, IP allowlisting at the application layer, SSRF defenses. (d) **Clipboard contents** (in browser code) when the user pastes into a form — particularly for "auto-import" features that try to detect "is this a URL? a JSON blob? a CSV?" — each detection branch is a parser, and parsers are an attack surface. Validation: treat the pasted content like any other input. (e) **Foreign key IDs** in API requests — even though they look "internal," they're attacker-supplied; the right pattern is to look the ID up against the user's authorization, not to trust it.


**Q3.** Yara's two endpoint walk-throughs (§4.7) both ended with a "test plan." Argue: should the test plan be written by the engineer implementing the endpoint, or by the security engineer auditing it, or by a separate role? What are the failure modes of each option, and what would your organization's process look like?


**Discussion:** Each option has failure modes. Engineer-writes-tests: the engineer is closest to the code and knows the boundaries best, but is also the most likely to share the engineer's blind spots — the tests cover the cases the engineer thought of, miss the cases they didn't. Security-engineer-writes-tests: independent perspective, but the security engineer is less close to the code and may write tests that drift from the implementation as the implementation changes. Separate-role (e.g., a QA or "security testing" specialist): can be hired for the perspective but introduces a handoff that slows velocity. The healthiest pattern in 2026: engineers write the *baseline* tests (validation, authz, parameterization) with the security engineer reviewing the test plan as part of the code review; security engineers write the *adversarial* tests (fuzzers, injection payloads, prompt-injection campaigns) as a separate red-team activity (Chapter 29). The split mirrors the split between unit testing (white-box, written by the developer) and red-teaming (black-box, written by an adversary-minded specialist). The failure mode to avoid: assuming the engineer's tests are sufficient and skipping the adversarial pass.


## Chapter Summary


This chapter took the discipline that defeats injection — the most-encountered category on the OWASP Top 10 — and walked it carefully: three operations (validation, sanitization, encoding) with different uses; trust boundaries that determine which operation goes where; context-specific encoding for SQL, shell, HTML, URL, headers, JSON, logs; and the inputs engineers often miss (filenames, content-types, HTTP headers, LLM outputs, database contents, cache hits).


The discipline is generalizable. Future chapters apply it to specific output contexts that classical AppSec didn't cover — the LLM prompt (Chapter 19), the agent tool invocation (Chapter 20), the model output (Chapter 22). The discipline is the same; the contexts are new.


Yara's walk through Lighthouse's feedback-submission and policy-doc-upload endpoints (§4.7) is a template for what the working AppSec engineer does day-to-day: trace each piece of data through the system; identify each boundary; pick the right operation; layer defenses; test deliberately. The test plan is not an afterthought; it is the artifact that converts the design into a control.


Chapter 5 takes this discipline to the web layer: cookies, CORS, SameSite, COOP/COEP, and Content Security Policy.

© Socratopia — socratopia.app← PreviousThe OWASP Top 10 Recalibrated for 2026Next →Web Auth and Session Security•*Validation, sanitization, encoding generalize straight to LLM prompts in Chapter 19, agent tool calls in Chapter 20, and model outputs in Chapter 22. Next we hit the web layer — cookies, CORS, CSP, the composition that defends the browser. Coming with?

Download FreeSocratopia · No reading required · No language barrier