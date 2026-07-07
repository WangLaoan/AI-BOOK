This book is the working catalog of security engineering in 2026.


It exists because the security engineer's job has changed enough since 2020 that a book written then would not be useful now. Three forces have reshaped the discipline: the attacker has acquired LLMs, the supply chain has become the dominant attack surface, and regulation is starting to bite. The threats that filled the OWASP Top 10 in 2017 are still here; new threats — prompt injection, agent capability misuse, memory poisoning, vibe-coded malware — have joined them; and the cost-curve of attacks has shifted to the point that the marginal attacker now operates at quality levels that used to require nation-state resources.


The book's organizing observation, stated several ways across the chapters: *security in 2026 is no longer "secure the perimeter" — it is "design systems that remain trustworthy when the attacker, your tools, and your developers all wield LLMs."*


### What this book is


This book is, in shape, a textbook for the working software engineer or security engineer who wants to do their job well in 2026. It covers:


- **Threat modeling as a habit** (Chapters 1-2): the working discipline that begins every feature.
- **AppSec foundations** (Chapters 3-6): OWASP recalibrated for 2026; input/output handling; web session and CSP; the browser security model.
- **Cryptography literacy** (Chapters 7-8): the working catalog of primitives and constructions; TLS 1.3 with post-quantum hybrid as the 2026 production default.
- **Identity and authorization** (Chapters 9-12): passkeys; OIDC/OAuth 2.1; workload identity (SPIFFE); policy-as-code (OPA, Cedar).
- **Secrets, supply chain, dev environment, cloud posture** (Chapters 13-17): no-env-var discipline; SBOM + Sigstore + SLSA; dependency security in the post-XZ era; the 2026-specific developer-environment threat surface; CSPM/CIEM/CNAPP.
- **AI-specific security at depth** (Chapters 18-24): the AI threat model; prompt injection (unsolved; we contain consequences); agent security in two parts; model theft and training-time attacks; AI supply chain; the LLM-aided adversary.
- **Detection, IR, fraud, red team** (Chapters 25-29): telemetry and SIEM; detection-as-code in the LLM-noise era; incident response; fraud and ATO; red team as discipline.
- **Compliance** (Chapter 30): compliance as code; the EU AI Act in working detail.
- **Capstone** (Chapter 31): walking back through the library; the Six Lies as a checklist; what 2026 has not solved.


### What this book is not


This book is not a CISSP study guide. It is not a pentest cookbook. It is not a cryptography textbook with proofs (we teach what engineers must know without rolling their own). It is not a compliance bureaucracy book. It is not an AI engineering book (B143 covers building LLM applications; this book covers their security). It is not a SOC analyst handbook. It is not a cloud-native platform book (B154 covers platform engineering; this book covers security engineering).


What this book *is* is the engineering discipline of building security into systems in a year when the attacker's tooling, the developer's tooling, and the supply chain all run on language models.


### How to read this book


The chapters have an order, but they are not strictly sequential. The dependencies:


- Chapters 1-2 establish the framing (the three forces, the Six Lies thread, the threat-modeling habit) and should be read first.
- Chapters 3-6 are AppSec foundations; readers with strong AppSec background can skim.
- Chapters 7-8 are cryptography; Chapter 8 (TLS 1.3 + PQ) builds on Chapter 7.
- Chapters 9-12 are identity and authorization; they build on each other.
- Chapters 13-17 are security operations primitives; each is largely independent.
- Chapters 18-24 are the AI-Specific Security core; Chapter 19 (prompt injection) is the pivot; Chapters 20-21 extend; Chapters 22-24 broaden.
- Chapters 25-28 are detection and response; Chapter 29 is red team; Chapter 30 is compliance.
- Chapter 31 is the capstone.


Each chapter has Concept Check, Application Problems, and Think Deeper exercises. The Concept Check verifies basic understanding; the Application Problems develop judgment; the Think Deeper questions are open-ended exploration. Working through the exercises is where the book's content turns into the reader's working knowledge.


### The protagonists


Three characters carry the book's worked examples:


- **Yara Mansour** — AppSec engineer at Lighthouse, a B-corp HR-tech company. Yara owns the AppSec, browser, supply-chain, and AI-security spine. She on-ramps to AI-security work in Chapter 18 (her company adds an AI HR Assistant feature); her path through that on-ramp is the narrative seam of the book.
- **Dmitri Volkov** — Staff security engineer at Concord, a regulated financial-services firm. Dmitri owns the identity, secrets, authorization, detection, IR, and compliance spine. His regulated-environment perspective informs the more conservative defaults.
- **Tomás Reyes** — Senior red-teamer and AI-security consultant who Lighthouse and Concord both engage. Tomás's adversarial perspective enters the chapters where it matters — defense-theater autopsies, attack walkthroughs, red-team engagements.


The protagonists are composites; their organizations are fictional. The patterns they walk through are real.


### Three running threads


- **Thread A** — Yara, Dmitri, Tomás and their organizations as recurring contexts.
- **Thread B** — Lighthouse's AI HR Assistant feature, traced through five threat lenses: threat-modeling (Chapter 2), authn/authz (Chapters 9-12), secrets/supply chain/dev environment (Chapters 13-16), AI-specific security (Chapters 18-24), detection/IR/compliance (Chapters 25-30). Same feature, five lenses, recursively deepened.
- **Thread C** — The Six LLM-Distinctive Lies: plausible-but-wrong crypto (Lie #1), fail-open auth (Lie #2), confused-deputy authorization (Lie #3), prompt-injection defense theater (Lie #4), 2022-stale IaC (Lie #5), overscoped agent tools (Lie #6). Each Lie recurs across chapters; the capstone (§31.1) consolidates them into a working code-review checklist.


### Notes on the writing


The chapters lean toward the working engineer's voice: clear prose, concrete examples, honest framing of what's solved and what isn't. The book is opinionated where the field has settled on a working consensus and exploratory where it hasn't.


Code examples are in Python primarily, with Go for systems-level interfaces (SPIFFE/SPIRE workload API) and TypeScript/Node for browser- and passkey-adjacent flows; the specific language is less important than the pattern. Translations to other languages are straightforward.


Citations to authors and books are by name with one-sentence pointer; we do not quote works verbatim. Where we credit a particular author's framing (Adam Shostack on threat modeling, Bruce Schneier on cryptography policy, Simon Willison on prompt injection, Eva Galperin on IR, Kelly Shortridge on security-as-engineering, and others), the attribution is the framing, not the quotation.


### Acknowledgments and limits


This book reflects the state of the field as of mid-2026. Specific tools, libraries, and vendor product names mentioned are current at writing; the field evolves; specifics will age. The disciplines and patterns are durable; the specific tool choices are calibration.


The book is, intentionally, a generalist's catalog. Each chapter could be a book in its own right; readers who want depth on a specific topic will find pointers to those depths.


We have tried to be honest about what 2026 has not solved (Chapter 31 §31.6). The security engineer who treats this book as a complete account of the field will be surprised by what's not in it. The book is a *starting point* for the working catalog, not a finishing point.


### Who this book is for


The primary audience: working software engineers, platform engineers, security engineers, and tech leads in 2026 production environments. Some prior security exposure helps; willingness to learn the foundations alongside the modern material is sufficient. We assume comfort with HTTP, TLS at the user level, Linux fundamentals, at least one programming language, and familiarity with at least one cloud (AWS, GCP, Azure, or equivalent).


The secondary audience: engineering leadership making decisions about security investment; product managers shipping AI features in regulated environments; auditors and compliance professionals working with engineering teams on AI Act and SOC 2 work; researchers studying the practical realities of LLM-application security.


### A note on the library


This book closes Series V (*Engineering for the AI Era*) alongside B143 (*AI Engineering*) and B155 (*Data Engineering for the AI Stack*), and is the closing volume of *The Modern Practitioner's Software Library* — sixteen books in total. The library's other volumes cover quantitative finance, Python, JavaScript/TypeScript, SQL and data thinking, computer architecture, networks, concurrent and parallel programming, software engineering craft, programming languages, modern web development, distributed APIs, distributed systems, cloud-native platform engineering, and data engineering for the AI stack — the practitioner topics a 2026 software engineer cares about.


This book references several library volumes by short identifier (B141 for *Quantitative Finance*, B142 for *Python Programming in the AI Era*, B143 for *AI Engineering*, B147 for *Networks*, B153 for *Distributed Systems*, B154 for *Cloud Native Platform Engineering*, B155 for *Data Engineering for the AI Stack*). Reading those volumes is not a prerequisite for this one; the cross-references provide depth for readers who want it.


The capstone chapter (Chapter 31) walks back through all sixteen library volumes, naming the security concern each volume implicitly raised and this book makes explicit. It is the chapter that earns the book's library-closing role.


### A final note before Chapter 1


The discipline of security engineering in 2026, more than the techniques, is what this book hopes to convey. The techniques will age; the discipline — threat modeling habit, structural defense, honest framing, layered architecture, continuous engineering — endures.


The chapter that follows opens with Yara's friend's stolen credentials, scrolling out of the laptop in the early morning, after a VS Code extension turned malicious mid-installation. That scene is the 2026 reality. The rest of the book is the working catalog of what to do about it.


Welcome to *Security Engineering in the AI Era*. We hope it serves you well.

© Socratopia — socratopia.appNext →The 2026 Threat Landscape•*After the preface you'll see it: this isn't a knowledge base, it's a working catalog. Pick one thing to start tomorrow — threat modeling, Six Lies self-audit, passkeys, signed commits. Let's go to Chapter 1 together.

Download FreeSocratopia · No reading required · No language barrier