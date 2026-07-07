This is a book about software engineering craft in 2026, when AI assistants generate a large share of working code. Its central observation: AI changed the equation. The cost of producing a working first draft of code has collapsed; the cost of reviewing, integrating, and maintaining that code has not. The bottleneck moved from typing to reviewing, integrating, and maintaining. Craft, in 2026, is the set of disciplines that minimize the cost of the work that did not collapse.


The book is organized around the disciplines that *compound* over a five-to-ten-year career: tests as spec, refactoring under test, naming as design, ADRs, code review, version-control craft, and AI as collaborator. Each is taught with reasoning, mechanics, and a 2026-specific angle. Each chapter ends with the three-year question: *in three years, when someone debugs this code at 2am, will they thank you or curse you?* The disciplines that produce the "thank you" answer are the ones the book is about.


Three protagonists recur through the chapters as case studies. Asher Goldman is a Staff Engineer at Trellis, a CRM SaaS with an 8-year codebase and 200 engineers; his daily reality is legacy refactoring, technical debt management, and the archaeology of decisions made before he arrived. Aki Tanaka is a Senior Engineer at Helix, an AI-native devtools startup with 25 engineers and a 2-year-old Rust-and-TypeScript codebase; her daily reality is the AI-collaborative workflow as production discipline. Carmen Ortiz is an Engineering Manager at Currents, a 50-person data platform organization; her daily reality is code review culture, async engineering across three time zones, and the team-level disciplines that scale beyond any individual. They appear across the chapters where their contexts are most illustrative; in the final chapter, they converge on a joint multi-team migration project.


The book also tracks two recurring threads. Thread B follows a single function (`calculate_refund`) across five maturity stages — first draft (Chapter 2), after first review (Chapter 15), after first bug (Chapter 19), after first refactor (Chapter 10), and five years later (Chapter 23) — as a sidebar example of how the disciplines compound on the same lump of code. Thread C catalogs the seven characteristic patterns of bugs that LLMs introduce in 2026-generated code: plausible-but-untested edge cases, over-abstraction (the pattern tax), inconsistent style with surrounding code, missing or wrong-granularity error handling, subtle off-by-one and boundary errors, hallucinated library APIs, and plausible-looking insecure code. Every chapter in Parts III through VIII names which of these lies the chapter's discipline catches and shows the catch in concrete code; Appendix D consolidates all seven into a printable review checklist.


The book's structure follows the dependency order of the disciplines. Part I (Chapters 1-2) establishes the 2026 frame and the foundation skill of reading old code. Part II (Chapters 3-4) covers Git craft, local and team. Part III (Chapters 5-8) builds the testing foundation: pyramid, property-based and mutation testing, test doubles, TDD versus test-after. Part IV (Chapters 9-11) builds refactoring on top of the test foundation: the twelve refactorings that pay for themselves, refactoring under test, the multi-month parallel-paths refactor. Part V (Chapters 12-14) builds the design vocabulary: patterns that stayed useful, patterns that aged badly, hexagonal architecture and functional core / imperative shell. Part VI (Chapters 15-16) covers code review and team practices. Part VII (Chapters 17-18) covers documentation and naming. Part VIII (Chapters 19-21) covers technical debt and codebase sustainability: the four-quadrants model, the Boy Scout Rule and Strangler Fig pattern, and the rare cases when a big rewrite is justified. Part IX (Chapters 22-23) closes with the AI-collaborative workflow itself and the synthesis across all prior chapters.


This is not a TDD evangelism book. It is not a GoF design-patterns catalog. It is not a "clean code" prescriptive book. It is not an architecture book; architecture belongs to a different volume in this series. It is not an interview prep book and not an observability or SRE book; those have their own volumes. Every chapter follows the discipline-over-dogma principle: every rule comes with its reasoning and its when-to-break-it clause. The engineer who knows when to apply each discipline and when to skip it is the engineer this book aims to produce.


The intended reader is the working software engineer with two to ten years of experience, the engineering manager who wants vocabulary for what they sense in code reviews, the senior engineer on the promotion track, the junior engineer trying to skip five years of pattern discovery, and the tech lead onboarding a new team. The prerequisite is one year of shipping production code in any language. Comfort with the command line, basic version-control familiarity, and willingness to read code rather than skim it are assumed.


To get the most out of the book: read sequentially. Each chapter builds on the previous; skipping ahead means missing the foundation that makes the later chapters land. After the first read-through, return to the disciplines you found most compelling and apply them deliberately for a month each. The book is the map; the practice is the journey. Over a year of deliberate practice on five or six disciplines, the engineer's craft compounds visibly; over a five-year career, the difference between the engineer who practiced and the engineer who did not is enormous.


The reader who finishes the book should think: *craft in 2026 is not what it was in 2016; the bottleneck shifted from typing to reviewing and integrating; the disciplines that compound are tests as spec, naming, ADRs, refactoring under test, version-control craft, code review as discipline, and AI as collaborator; I can ship code that lasts five years.* That feeling, the long-term-thinking engineer, is what this volume exists to produce.


Software Engineering Craft is Volume 1 of Series III in the Modern Practitioner's Software Library. The library covers foundational craft (Series III), system architecture (Series IV), and production operations (Series IV continued). This volume is the foundation; the later volumes build on it.


Good luck with the practice. The craft is the work; the work is the craft.


— SocraLab

© Socratopia — socratopia.appNext →Why Craft Matters More in 2026•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier