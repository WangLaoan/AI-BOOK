# Chapter 5: Failure Modes


On July 17, 1981, in Kansas City, Missouri, a tea dance was held in the four-story atrium of the Hyatt Regency hotel. Two suspended walkways crossed the atrium at the second and fourth floors. Around 1,500 people were dancing, watching, or standing on or near the walkways.


At 7:05 p.m., the connections holding the fourth-floor walkway gave way. The walkway fell, taking the second-floor walkway with it. Both crashed to the lobby floor, crushing the people below. By the time rescue crews finished pulling bodies and survivors from the rubble, 114 people were dead and 216 were injured. It was, until the September 11 attacks twenty years later, the deadliest structural-engineering failure in American history.


The cause was a design change. The original design had both walkways suspended from the ceiling on long steel rods. The fourth-floor walkway hung from the ceiling. The second-floor walkway hung from the *same rods*, extending lower. During construction, this proved difficult to fabricate: the rods would have needed to be threaded continuously over the entire vertical distance, with nuts at multiple heights. The contractor proposed a change. Instead of one set of long rods, they would use two sets of shorter rods. The fourth-floor walkway would hang from the ceiling. The second-floor walkway would hang from the *fourth-floor walkway* via separate, shorter rods.


This change doubled the load on the connection points of the fourth-floor walkway. In the original design, each connection point on the fourth-floor walkway carried only the weight of that walkway and its occupants. In the changed design, each connection point on the fourth-floor walkway carried the weight of the fourth-floor walkway *plus* the weight of the second-floor walkway and its occupants.


No one ran the load calculation on the new design. The change was treated as cosmetic, fabrication-only. The connection capacity was not reviewed. The drawings were updated, the construction proceeded, the hotel opened.


The two engineers who had stamped the structural drawings, Jack Gillum and Daniel Duncan, lost their professional engineering licenses. They were the senior engineers of record. The judge in the licensing review found that the failure was not the change itself (changes happen, and reasonable engineers can disagree about whether to make them) but the *failure to review*. A "minor" change had not been treated as a real change. The discipline of failure-mode imagination, applied to that change, would have caught the issue. The discipline was not applied.


Forty-five years later, the Hyatt Regency walkway is still taught in every structural engineering program in the United States, and in many programs worldwide. The lesson is not specific to walkways or to steel rods. The lesson is about the discipline of imagining failure. Engineers who skip the failure-imagination move on a "minor" change are repeating the Hyatt Regency mistake in their own domain.


This chapter is about that discipline.


## 5.1 The Failure-Mode Imagination as Core Engineering Discipline


If you accept only one argument from this book, accept this one. The single most important cognitive habit that distinguishes senior engineers from junior engineers, across every discipline, is the habit of imagining failure.


Senior engineers are paid to think on behalf of disasters that have not happened yet. Scientists are paid to find truth. Mathematicians are paid to prove. Entrepreneurs are paid to find product-market fit. Engineers are paid to *prevent the disaster others did not imagine*.


This is the deep ethical and technical core of engineering. It is also the most teachable discipline, because it has structure. The senior engineer has a list of categories to walk through. The junior engineer can learn the list. Once you know the categories, the question becomes "which of these failure modes apply to my system?" rather than "what could possibly go wrong?" The first question has a manageable answer. The second is paralyzing.


This chapter develops the list, the walk-through, and the case studies (Tacoma Narrows, Hyatt Regency, and others) that show what happens when the walk-through is skipped.


## 5.2 The Eight Categories of Failure Modes


Chapter 2 introduced these eight categories briefly. This chapter expands each with examples and patterns.


### 5.2.1 Hardware Failure


Physical components fail. Power supplies die. Hard drives crash. Cables come loose. Materials fatigue. Solder joints crack. Bearings wear out. The failure may be sudden or gradual. The frequency may be once per decade or once per week.


The senior engineer's question: what hardware components does this system depend on, and what happens to the system when each one fails?


A common pattern is single-point-of-failure analysis. A system has many components. If component X fails, the system fails. X is a single point of failure. Eliminating single points of failure (through redundancy, graceful degradation, or careful component selection) is one of the basic moves of robust design, which Chapter 7 will treat in detail.


For software engineers who think hardware is "someone else's problem", a reminder: software runs on hardware. A cloud database is just a hard drive somewhere. A server is just a power supply, a CPU, and some memory. Software systems experience hardware failure all the time, even when the software engineer is not the one repairing the hardware. The discipline of imagining hardware failure applies to software systems too.


### 5.2.2 Software Failure


Software fails in many ways: bugs in logic, race conditions, memory leaks, infinite loops, unhandled exceptions, integer overflows, off-by-one errors, deadlocks, livelocks, cascading failures, slow leaks. The catalog is long and well-documented in the software engineering literature.


The senior engineer's question: what assumptions does this code make, and what happens when each assumption is violated?


A useful sub-categorization for software:


- **State-related**: bugs that fire only in specific state combinations. Race conditions are the canonical example.
- **Boundary-related**: bugs at edges of input ranges (empty list, single-element list, billion-element list).
- **Concurrency-related**: bugs that fire only under simultaneous operations (which we will return to in 5.2.7).
- **Resource-related**: bugs that fire when a resource (memory, file handles, database connections) is exhausted.
- **Time-related**: bugs that fire only at certain times (which we will return to in 5.2.6).
- **Cascade-related**: bugs that turn one failure into many.


The Therac-25 race condition, the Knight Capital deployment partial-completion, the AWS S3 outage of February 2017 (caused by a single typo in a maintenance command): all software failures, all in different sub-categories, all preventable by failure-mode imagination.


### 5.2.3 Operator Failure


The system's operator (the person who installs, configures, runs, maintains, or repairs it) is human. Humans make mistakes. The senior engineer designs for operator mistakes, not against them.


Categories of operator failure:


- **Typo**: the operator types the wrong command or value.
- **Wrong-environment**: the operator runs the right command in the wrong environment (production instead of staging).
- **Skipped step**: the operator misses a step in a procedure.
- **Wrong order**: the operator performs steps in the wrong order.
- **Stale knowledge**: the operator uses an outdated procedure that no longer matches the current system.


A famous example: in 2017, a senior AWS engineer was running a routine debugging operation on the S3 storage system in the US-EAST-1 region. The operation involved removing a small number of servers from the billing-system fleet. The engineer typed the command. The command had a parameter that specified the number of servers to remove. The engineer typed the wrong number. The system removed many more servers than intended, taking down a significant portion of S3's metadata service. S3 in US-EAST-1 was effectively offline for four hours. Many websites that depended on S3 were down.


The failure was operator error in the simplest sense: the engineer typed the wrong number. The deeper failure was system design: the system allowed the engineer to type any number, including a catastrophic one, with no guardrails. After the incident, AWS added safety checks: the command now refuses to remove more than a small percentage of servers without an explicit override. The operator-error failure mode was the proximate cause; the lack-of-guardrails design was the root cause.


This pattern is general. Operator errors are not really "operator errors"; they are "system designs that did not anticipate the operator's mistakes." The senior engineer's question is not "did the operator mess up?" but "what did the system fail to prevent?"


### 5.2.4 Adversarial Failure


Some failures come not from accidents but from intent. Attackers, malicious users, automated abuse. The senior engineer in any system that is exposed to the public must consider what an adversary would do.


Categories of adversarial failure:


- **Authentication bypass**: the attacker gets into the system without legitimate credentials.
- **Authorization bypass**: the attacker, once in, accesses things they should not.
- **Injection**: the attacker provides input that the system interprets as code.
- **Resource exhaustion**: the attacker consumes resources to deny service to legitimate users.
- **Insider threat**: a person with legitimate access uses it for unauthorized purposes.
- **Supply chain**: the attacker compromises a component the system depends on.


The engineer designing a public-facing system must imagine the adversary. This is uncomfortable for engineers who prefer to imagine well-intentioned users; the discipline requires considering the malicious case anyway. A login system, an email system, a file-upload feature, an API: each must be designed assuming someone will try to abuse it.


A specific pattern that catches many junior engineers: SQL injection. The user provides a string that is concatenated into a SQL query. If the string contains `' OR 1=1; DROP TABLE users; --`, the query becomes catastrophic. The fix (parameterized queries) has been documented for decades. SQL injection is still in the OWASP Top 10. Engineers who do not consider adversarial input keep writing the bug. The discipline catches it; the absence of discipline does not.


### 5.2.5 Edge Cases


Edge cases are inputs at the extremes of valid ranges, or at the boundaries between valid and invalid. Empty input, single-element input, very large input, malformed input, input at the boundary of the type's representable range.


Common patterns:


- **Empty input**: a list of zero items, a string of zero characters, a file of zero bytes. Many systems handle the "non-empty" case correctly and crash on empty.
- **Single-element**: special cases that depend on having at least two elements (sorting, comparison, parsing).
- **Maximum size**: a list that fills memory, a request that fills the network buffer, a file that exceeds the filesystem's maximum size.
- **Malformed input**: inputs that look right but have subtle errors (an email address with no `@`, a date with month 13, a JSON document missing a closing brace).
- **Type-boundary input**: integers at INT_MAX or INT_MIN, floats at infinity or NaN, dates at year 0 or year 9999.


The discipline is to test at the boundaries, not just in the middle. A function that works for `list of 5 items` and `list of 10 items` is not necessarily working; you have not tested `list of 0` or `list of 1`. The senior engineer's instinct is to ask "what is the smallest, largest, weirdest input this could see?"


### 5.2.6 Time-Related Failures


Time is a frequent source of failure modes engineers under-imagine. Categories:


- **Midnight rollover**: timestamps at midnight, especially across time zones.
- **Year boundary**: code that breaks on January 1 (the famous Y2K bug, the 2038 Unix-time overflow).
- **Daylight saving time**: the hour that exists twice (in fall back) or not at all (in spring forward).
- **Leap year**: code that breaks on February 29.
- **Leap second**: rare but real; in 2012, leap second handling crashed many Linux servers.
- **Time zone**: code that assumes one time zone.
- **Long-running**: code that breaks after running for a long time (counter overflow, memory leaks compounding).


A famous example: in 2015, a leap second on June 30 caused widespread issues. Reddit went down. Many Twitter clients hung. Several airline reservation systems had problems. The leap second is a known event; engineers had not imagined that their systems would behave badly during it.


A more insidious example: many financial systems compute interest using day counts. February 29 in leap years adds an extra day to interest calculations. Code that does not handle leap years correctly will produce subtly wrong interest in leap years. The error may not be noticed for years.


### 5.2.7 Concurrency Failures


Concurrency failures occur when two or more operations happen "at the same time" in ways the design did not anticipate. Categories:


- **Race condition**: two operations on the same data, with the result depending on which happens first.
- **Deadlock**: two operations each waiting for the other to release a resource.
- **Livelock**: two operations each trying to yield to the other, neither making progress.
- **Inconsistent ordering**: operations that succeed individually but produce inconsistent state when combined.
- **Retry storms**: failed operations retrying simultaneously and overwhelming a recovering system.
- **Cascade**: a slow component causing many other components to slow, the slowdown propagating across the system.


Concurrency is hard. It is famously hard, and the difficulty grows superlinearly with the number of concurrent components. Engineers who design distributed systems learn, often painfully, that "it works when I run it" is not a meaningful test of concurrent correctness. The discipline is to imagine the concurrent failure modes (two requests at once, a slow downstream service, a retry storm during recovery) and design for them.


The Therac-25 (which Chapter 12 will treat at length) was a concurrency failure: a race condition between the data-entry screen and the radiation-control software fired only when the operator typed quickly enough. Slow operators were safe. Fast operators were not. The engineers had not imagined that operators would type fast enough to trigger the race. Real operators developed the speed over months; the failure mode emerged after deployment.


### 5.2.8 Capacity Failures


Capacity failures occur when the system encounters more load than it was designed for. Categories:


- **10x load**: the system was designed for X; it gets 10X.
- **1% degraded under load**: the system slows by 1% per unit of load increase, accumulating under sustained high load.
- **Slow leak**: the system loses a small amount of resource per operation; over millions of operations, the resource is exhausted.
- **Bursty load**: the system is sized for average load; bursts overwhelm it.
- **Imbalanced load**: total load is fine, but one component is hot.


The Knight Capital trading firm's 2012 collapse (which we will return to) was partly a capacity failure: an old code path, accidentally re-activated by a deployment, executed at the speed of modern hardware and consumed the firm's capital in 45 minutes. The old code had been written for slower hardware; on faster hardware, it executed faster than the team could intervene. Capacity failures sometimes manifest as failures of speed-of-response.


The senior engineer's question: under what loads does this system perform acceptably? At what load does it degrade? At what load does it fail? Are those loads conceivable in production?


> **Wow fact #1**: When investigators study major engineering disasters across mechanical, civil, software, aerospace, and chemical disciplines, the same pattern recurs: a large majority of disasters are caused not by unknown unknowns but by failure modes that were *known to engineers in the field* and had simply been under-imagined or dismissed for the specific project. The Tay Bridge engineers knew about wind. The Hyatt Regency engineers knew about load paths. The Therac-25 software engineers knew about race conditions. The failure mode that bites you is usually one that someone, somewhere, could have predicted, if they had been asked the right question.


## 5.3 The Walk-Through


The discipline is the walk-through. For any non-trivial design, run through the eight categories and ask, for each, "is this system susceptible to this failure mode?"


A worked example. Suppose you are building a new user-registration system for a web application. The system accepts an email address, a password, and basic profile information; creates a user record in a database; sends a verification email; and waits for the user to click a link in the email to confirm.


Walk through:


1. **Hardware failure**: what happens if the database is unavailable when a user tries to register? What happens if the email-sending service is down?
2. **Software failure**: what happens if the verification email link contains a malformed token? What happens if the user clicks the link twice? What happens if the verification logic has a bug and double-confirms?
3. **Operator failure**: what happens if the operations team accidentally truncates the user table? What happens if a database migration fails halfway?
4. **Adversarial failure**: what happens if an attacker tries to register a million accounts? What happens if an attacker tries to register an email address they do not own and intercept the verification?
5. **Edge cases**: what happens with an email address of zero length? With a password of zero length? With a username with non-ASCII characters? With a profile image of 100 megabytes?
6. **Time-related**: what happens to a verification link sent at 11:59:59 p.m. on December 31, that is clicked at 12:00:01 a.m. on January 1? What is the link's expiration time, and is the time-zone handling correct?
7. **Concurrency**: what happens if a user clicks the verification link simultaneously in two browser tabs?
8. **Capacity**: what happens if 10,000 users try to register in one minute (e.g., during a launch)? What happens if the email queue backs up?


Each question has an answer. Some answers are "the system handles it correctly." Some are "the system handles it wrong, but the consequence is small." Some are "the system handles it wrong, and the consequence is large." The point of the walk-through is to find the third category before deployment.


A team that runs this walk-through on every non-trivial design will catch most of the embarrassing failures before production. A team that does not run the walk-through will catch them after production, often during a Saturday-morning incident response.


## 5.4 The Tacoma Narrows Failure


The Tacoma Narrows Bridge collapse on November 7, 1940, is the canonical example of a failure mode that engineers had not been trained to imagine. The bridge was the third-longest suspension bridge in the world when it opened on July 1, 1940. It was 1,810 meters long, with a 853-meter main span. By the standards of the time, it was a competent bridge.


The bridge began oscillating in light winds shortly after opening. Engineers and the public knew about the oscillations; the bridge was nicknamed "Galloping Gertie." Maintenance workers reported that they sometimes could not see one end of the bridge from the other due to vertical oscillation. The state highway department had hired a consultant, Frederick Lienhard, who had begun studying the oscillation, but his work was not yet complete.


On November 7, 1940, the wind was 64 km/h. Sustained, not gusting. The bridge began oscillating vertically, as it had many times before. Then, around 11 a.m., something different happened. The vertical oscillation transitioned into a torsional twist. The bridge deck twisted up to 45 degrees from one side to the other, with a period of about 5 seconds. The torsional motion grew. By 11:11 a.m., the center span fell.


What had happened? The bridge had encountered a phenomenon called aerodynamic flutter: a self-reinforcing oscillation where the wind, interacting with the deck's motion, pumps energy into the oscillation. The faster the deck moves, the more energy the wind transfers. The oscillation grows until something breaks.


Aerodynamic flutter was known in aircraft design by 1940. The phenomenon had caused early biplane crashes, and aerospace engineers had developed mathematical theories of flutter and design rules for avoiding it. Civil engineers, however, were not aware of this. Bridge engineering culture had developed separately from aerospace, and the cross-pollination had not happened. The Tacoma Narrows engineers had designed for static and quasi-static wind loads. They had not asked: what happens when the bridge interacts dynamically with the wind?


The failure mode was a known unknown in aerospace. It was an unknown unknown in civil engineering, until November 7, 1940. After the collapse, the National Advisory Committee for Aeronautics (which later became NASA) loaned wind-tunnel facilities to civil engineering. Theodore von Karman, a giant of aeronautics, was brought in as a consultant. The new bridge across Tacoma Narrows, opened in 1950, was redesigned with deeper trusses and aerodynamic stabilization. Bridge engineering as a field absorbed the lesson: dynamic wind interaction was now a category of failure mode that bridges had to be designed against.


The lesson generalizes. Engineers must imagine failure modes. But they cannot imagine failure modes they do not know about. The cross-disciplinary education of engineers (aerospace lessons reaching civil engineering, software lessons reaching mechanical engineering) is part of the discipline. Senior engineers read outside their narrow specialty, partly to absorb failure-mode patterns from adjacent disciplines.


> **Wow fact #2**: The Tacoma Narrows collapse was filmed in color by a camera operator named Barney Elliott, who had been documenting the bridge's oscillations for his own interest. The footage is one of the most-watched engineering films in history; nearly every structural engineering student has seen it. The film became standard teaching material precisely because it shows what failure modes look like in real time. Engineers who have watched the bridge twist itself apart on film carry the visceral memory of an aerodynamic flutter failure mode, and they are more likely to ask "could this happen to my design?" than engineers who have only read about it. The film is a teaching tool that the discipline could not have designed deliberately.


## 5.5 FMEA: A Structured Walk-Through


The walk-through in section 5.3 is informal. For high-stakes engineering, a more structured approach is used: Failure Modes and Effects Analysis (FMEA).


FMEA originated in U.S. military reliability engineering in the 1940s and was systematized by NASA and the aerospace industry in the 1960s. Today it is required in many regulated industries (medical devices, automotive, aerospace, chemical processing) and is a useful discipline elsewhere.


The basic structure:


1. **Identify each component of the system.**
2. **For each component, identify its possible failure modes.**
3. **For each failure mode, identify its effect on the system.**
4. **Score each failure mode on three dimensions**: severity (how bad is the effect?), occurrence (how often does it happen?), detection (how easy is it to detect before consequences propagate?).
5. **Compute a risk priority number** by multiplying severity, occurrence, and detection scores.
6. **Address the highest-RPN failure modes first**: either eliminate them, reduce their occurrence, increase their detection, or reduce their severity.


A simple FMEA table for a hypothetical insulin pump:


| Component | Failure mode | Effect | Severity (1-10) | Occurrence (1-10) | Detection (1-10) | RPN |
|---|---|---|---|---|---|---|
| Battery | Sudden failure | Pump stops, patient gets no insulin | 9 | 2 | 3 | 54 |
| Battery | Gradual depletion | Pump indicates low battery | 5 | 8 | 1 | 40 |
| Pump motor | Mechanical wear | Reduced delivery accuracy | 6 | 3 | 6 | 108 |
| Software | Race condition in dose calculation | Wrong dose delivered | 10 | 2 | 9 | 180 |
| Reservoir | Leak | Insulin loss, dose under-delivery | 8 | 1 | 7 | 56 |
| Wireless interface | Hostile pairing | Attacker controls pump | 10 | 1 | 5 | 50 |


The race condition in dose calculation has the highest RPN. The team would address it first: reduce occurrence (better testing, formal verification), increase detection (validation logic in the dose path), or eliminate the failure mode (architectural changes that eliminate the concurrency).


FMEA is a tool. Like any tool, it can be done well or poorly. Done well, it surfaces failure modes that ad-hoc walk-throughs miss, and produces a documented record that supports regulatory review and ongoing maintenance. Done poorly, it becomes a paperwork exercise that satisfies the regulator without surfacing real failure modes. The discipline is to take the analysis seriously, not to treat the form as the goal.


For software systems and other domains where component boundaries are fluid, simpler walk-throughs (like the eight-category one in section 5.3) often work as well as formal FMEA. The principle is the same: enumerate the failure modes, evaluate them, address the worst.


## 5.6 The Minor-Change Pattern


The Hyatt Regency walkway collapse fell into a specific failure-mode category that deserves its own name: the minor-change pattern.


The pattern: a design change that appears to be cosmetic, fabrication-only, or convenience-driven turns out to alter a load path, an interface, or a system behavior in a way that was not reviewed.


Examples beyond Hyatt Regency:


- A software change that "just renames a variable" alters the global namespace in a way that breaks an unrelated module.
- A material substitution that "just uses a similar steel" has different fatigue properties that show up after years of cyclic loading.
- A configuration change that "just adjusts a parameter" alters the system's behavior under load in a way that was not simulated.
- A deployment change that "just streamlines the process" removes a verification step that had caught a class of errors.


The senior engineer's instinct is suspicion of "just" and "minor." The word "just" before a description of a change often signals that the change is being underweighted. The senior engineer's question, on hearing "we're just going to..." is "what could this break?"


This is not paranoia. It is the discipline of treating every change as a real change, with a real failure-mode analysis, until proven minor. Treating changes as minor by default is the Hyatt Regency mistake.


A useful rule of thumb: if you cannot articulate, in one sentence, why the change is safe, the change is not minor, regardless of how it appears.


## 5.7 The Adversarial Walk-Through


Section 5.2.4 introduced adversarial failure as a category. It deserves additional attention because adversarial failure modes have a different psychology from accidental ones.


Engineers tend to model their users as well-intentioned. Most users are. But systems are designed for the population of users, and the population includes a small fraction who will, with intent, abuse the system. The senior engineer must imagine that fraction, even when uncomfortable.


A useful exercise: for any user-facing system, ask "if I were trying to break this, what would I do?" Then ask "if I were trying to harm another user through this, what would I do?" Then "if I were trying to make money illegitimately through this, what would I do?"


Each of these questions surfaces different attack modes:


- Breaking the system: denial-of-service, fault injection, fuzzing.
- Harming another user: account takeover, harassment vectors, privacy violation.
- Making money: payment fraud, data theft, reputation manipulation.


The exercise is not pleasant. Engineers who care about their users have to imagine bad-faith users. The discipline is to do it anyway, because the bad-faith users will exist whether or not the engineer imagines them. The engineer who imagines them designs defenses; the engineer who does not imagine them ships systems that the bad actors will exploit.


A specific pattern that catches many engineers: trusting input from "trusted" sources. A backend service trusts another backend service. A microservice trusts the API gateway. A controller trusts its own clients. Every "trusted" relationship is a potential attack vector if the trust is misplaced. The discipline is to assume that any input might be malicious, regardless of where it comes from, until you can prove otherwise.


> **Wow fact #3**: The Knight Capital Group, an algorithmic trading firm, lost 440 million dollars in 45 minutes on August 1, 2012. The cause was a deployment that left one of eight servers running old code. The old code, when accidentally re-activated by a flag that was repurposed in the new code, executed a defunct trading strategy at modern hardware speeds, racking up losses faster than the firm's risk-management systems could intervene. The firm went from one of the largest traders on the New York Stock Exchange to a near-bankruptcy in less than an hour. The proximate cause was a deployment failure (one of eight servers not updated). The root cause was a failure of imagination: the team had not asked "what happens if a deployment is partial?" The category they missed was operator-failure-during-deployment, sub-category deployment-partial-completion. The eight-category walk-through, applied to that deployment, would have asked the question. The walk-through was not done.


## 5.8 Pri's Failure-Imagination Education


Pri's first project at NorthStar failed because Pri had not imagined the failure modes. The post-mortem named three:


- The upstream service slowing down by a factor of ten (which actually happened during a deployment).
- A customer with 50 alert configurations instead of 2 (which was a real customer the team had not modeled).
- The cascade of paging engineers when many alerts fired simultaneously (which is what woke up the 200 customers at 2:14 a.m.).


After the post-mortem, Pri's mentor walked them through the eight categories on every subsequent design. The first few times, Pri's analysis missed multiple categories. The mentor would say "you covered hardware and software. What about operator? What about adversarial?" Pri would think, write, and produce an extended analysis. Over time, Pri began to run the walk-through unprompted.


The transition from "running the walk-through because mentor asks" to "running the walk-through because of internal habit" took about a year. The transition from "doing the walk-through during design review" to "thinking in failure modes while writing the code" took another year.


By Pri's third year, when they were working on a more complex feature (a multi-tenant rate limiter), Pri's first design draft included a section titled "failure modes considered" with all eight categories addressed. The mentor, reviewing the draft, found one missing category (capacity failure under cross-tenant load), but otherwise approved the analysis. The feature shipped without incident. Pri did not have to attend a Saturday-morning war room.


This is what the discipline looks like in practice. Junior engineers learn it slowly, with mentoring, and over years. Books like this one can accelerate the learning by naming the categories explicitly, but the learning itself is in the doing.


## 5.9 Common Pitfalls


A few patterns to watch for:


- **Skipping categories that "do not apply".** "We do not have concurrency issues here." Maybe. Have you checked carefully? Skipping a category is a small decision that compounds across many projects.
- **Treating the walk-through as a formality.** Filling out the eight categories without thinking. This is worse than not doing the walk-through, because it produces a false sense of security.
- **Imagining only the failures you have seen before.** Engineers tend to imagine the failures they have personally experienced. The discipline is to imagine failures beyond your experience: read disaster case studies, talk to engineers in adjacent fields, ask "what would my mentor ask here?"
- **Ignoring the time dimension.** Most failure-mode analyses focus on launch-day failures. The discipline includes long-term failure modes: material fatigue, software entropy, knowledge decay in the operations team.
- **Failing to update the analysis when the system changes.** A failure-mode analysis from launch is incomplete after a year of changes. Re-run the walk-through periodically, and especially after major changes (which is the Hyatt Regency lesson).
- **Confusing rare with impossible.** A failure mode with low occurrence is still a failure mode. The discipline is to evaluate occurrence and severity together, not to dismiss low-occurrence events.


## 5.X Exercises


### Concept Check


**Q1.** Name the eight categories of failure modes and give a one-line example for each.


Hint
Section 5.2 develops them. Examples should be concrete.


**Answer:**


1. Hardware failure: a hard drive crashes.
2. Software failure: a race condition produces inconsistent state.
3. Operator failure: an admin types the wrong command.
4. Adversarial failure: an attacker injects SQL.
5. Edge cases: an empty list crashes the sort routine.
6. Time-related: a leap second causes the system to hang.
7. Concurrency: two operations both read-modify-write the same record.
8. Capacity: a 10x load spike exhausts memory.


**Q2.** What was the immediate cause of the Hyatt Regency walkway collapse, and what was the deeper engineering-discipline failure?


Hint
The chapter opening describes both. The deeper failure is about a process, not a physical fact.


**Answer:** The immediate cause was that a design change doubled the load on the connection points of the fourth-floor walkway, exceeding their capacity. The deeper engineering-discipline failure was that the change was treated as a minor, fabrication-only modification, and the new load path was not reviewed by a structural engineer. The senior engineers of record (Gillum and Duncan) lost their professional licenses not because of the change itself but because of the failure to review. The lesson is the minor-change pattern: changes that appear minor often alter load paths or system behavior in ways that require explicit review, and treating them as minor by default is the discipline failure.


**Q3.** What was the engineering-discipline failure at Tacoma Narrows, and how is it different from the Hyatt Regency failure?


Hint
Section 5.4 describes Tacoma Narrows. Compare what was known to the engineers in each case.


**Answer:** The Tacoma Narrows engineers did not know about aerodynamic flutter as a failure mode for bridges. The phenomenon was known in aerospace, but the cross-disciplinary transfer to civil engineering had not happened by 1940. The engineers' failure was not a procedural one (they followed civil engineering practice of the time); it was a knowledge failure (the practice of the time did not include flutter analysis). After the collapse, the discipline absorbed the lesson and added flutter analysis to bridge design.


The Hyatt Regency failure was different: the engineers had the knowledge needed to evaluate the design change. They simply did not perform the evaluation, treating the change as minor. The Hyatt Regency lesson is procedural (do the analysis on every change); the Tacoma Narrows lesson is knowledge-bridging (read outside your specialty to absorb failure modes from adjacent fields).


The pattern across both: every engineering disaster teaches a lesson that, after the disaster, becomes part of the discipline. The book argues that engineers should learn the lessons before the disaster; that is what failure-mode imagination is.


**Q4.** What is FMEA, and what does the "RPN" score combine?


Hint
Section 5.5 defines them.


**Answer:** FMEA (Failure Modes and Effects Analysis) is a structured technique for enumerating the failure modes of a system, evaluating their effects, and prioritizing remediation. The Risk Priority Number (RPN) is computed by multiplying three scores: severity (how bad is the effect, 1-10), occurrence (how often does the failure happen, 1-10), and detection (how easy is it to detect before consequences propagate, 1-10). Higher RPN means higher risk priority. The team addresses the highest-RPN failure modes first, by reducing severity, reducing occurrence, or improving detection. FMEA is required in many regulated industries (medical devices, automotive, aerospace) and useful as a discipline in others. It can be done well or poorly; the discipline is the analysis itself, not the form.


### Application Problems


**Q1.** A team is building a new feature: a "delete account" button that lets users delete their own account from a social network. Walk through the eight categories of failure modes and identify at least three that the team should address.


Hint
Think about all eight. Some categories obviously apply (operator, edge cases). Others apply in non-obvious ways (concurrency, adversarial).


**Answer:**


A representative analysis:


1. *Hardware:* what happens if the database is unavailable when the user clicks delete? The user sees a confused state. Mitigation: degrade gracefully with a clear error.
2. *Software:* what happens if the delete logic has a bug and deletes the wrong user? Catastrophic. Mitigation: thorough testing, soft-delete pattern with a recovery window.
3. *Operator:* what happens if support staff have to assist a user with deletion? Do they have the right tools, or do they run database commands that could affect other users?
4. *Adversarial:* what happens if an attacker who has compromised an account uses the delete button to permanently lose the user's data? Mitigation: require re-authentication; offer a 30-day soft-delete with email recovery option.
5. *Edge cases:* what happens if the user has data shared with other users (group memberships, joint posts)? Is the account deletion clean? What happens with mentions of the user in others' content?
6. *Time-related:* what happens if the user clicks delete at the same moment they receive a friend request? What is the order of operations?
7. *Concurrency:* what happens if the user clicks delete in multiple browser tabs simultaneously? What happens if the user is editing a post when their account is deleted?
8. *Capacity:* what happens if a popular incident causes a million users to delete accounts in one hour? Does the deletion pipeline handle the load?


Three failure modes the team should clearly address: adversarial (account takeover leading to data loss), edge cases (shared content), and software (deleting the wrong user). Each is a real risk in this feature and each has known mitigations.


**Q2.** Read this short post-mortem excerpt and identify which of the eight failure-mode categories were missed at design time:


> *On 2025-09-14 at 03:14 UTC, our payment-reconciliation job ran twice. The job had been scheduled to run at 03:00 UTC, but due to a leap-second adjustment in the upstream NTP server the job's container restarted, and on restart, our scheduler retried the job. Both runs began processing the daily settlement file. The second run completed first because it acquired the database lock first — the database driver was configured to time out after 60 seconds, but the first run had already been running for 90 seconds. The first run, on resuming, processed the same settlement file again, leading to duplicate transactions for 1,247 customers totaling 89,000 USD. The settlement file's idempotency key was the file's MD5 hash, which was identical for both runs.*


List which of the eight categories were under-imagined.


Hint
At least three categories are clearly engaged. Look for time-related, concurrency, and operator/system failure modes.


**Answer:**


The post-mortem engages five of the eight categories, though the team had only seriously imagined one (capacity) at design time:


1. **Time-related (under-imagined)** — leap-second handling: NTP adjustments are a known time-related failure category. The team had not considered how its scheduler would respond to a clock perturbation.
2. **Concurrency (under-imagined)** — two simultaneous runs of the same job: the system had no exclusivity mechanism strong enough to prevent two instances from racing for the database lock.
3. **Software (under-imagined)** — the database driver's 60-second timeout interacted with the job's 90-second runtime; the team had not validated that the timeout settings were consistent across the whole pipeline.
4. **Operator/system (under-imagined)** — the scheduler's retry-on-restart behavior was a default the team had not explicitly chosen.
5. **Hardware/infrastructure (mildly engaged)** — the container restart that triggered the cascade was an infrastructure event, but the team had imagined this category in a different shape (whole-host failure, not single-container restart).


Categories not engaged here: edge cases (the data was within normal range), adversarial (no attack), capacity (the file size was normal). The lesson the team should take is not "be more careful" but "the eight-category walk-through, applied to this job before launch, would have surfaced at least three of these."


This is the kind of post-mortem teaching exercise the discipline benefits from. Apply the walk-through to real incidents, not just to your own designs.


**Q3.** A friend who is not an engineer says: "Why are engineers so paranoid? Most of the things you imagine never happen." Explain in plain language why imagining failure is not paranoia.


Hint
The Hyatt Regency story is one good answer. So is any disaster.


**Answer:** Imagining failure is not paranoia because the failures we imagine, even when individually rare, collectively account for almost all of engineering disasters. The 114 people who died at the Hyatt Regency died because two engineers did not imagine that their "minor change" would double the load. The cost of the imagination would have been an hour. The cost of skipping it was 114 lives.


Most engineering effort is invisible because it succeeds: the bridge that does not fall, the airplane that does not crash, the medical device that does not malfunction. The success looks like nothing happening, which is easy to mistake for "we did not need to imagine the failures." But the absence of disaster is the result of imagination, not the proof that imagination was unnecessary.


A better way to think about it: engineers are not paranoid; they are responsible. They imagine failures because failures happen, with real consequences for real people, and someone has to think on those people's behalf before the system is built. The pilot who runs through the pre-flight checklist is not paranoid; they are professional. The same applies to the engineer.


The discipline does have failure modes of its own. An engineer who imagines too many low-probability failures and does not ship anything has lost the calibration. The senior engineer's discipline is to imagine the failures and then make calibrated decisions about which to address (Chapter 7's robustness chapter develops this calibration). But the failure mode of imagining too few is much more common, and much more deadly, than the failure mode of imagining too many.


### Think Deeper


**Q1.** The chapter argued that the failure-mode imagination is the single most important habit that distinguishes senior from junior engineers. Why might it be more important than, say, technical knowledge of the discipline?


**Discussion:** Technical knowledge is necessary but not sufficient. A junior engineer can have all the technical knowledge required for a project (they can write the code, draw the schematic, calculate the loads) and still produce a system that fails in production, because the technical knowledge does not include the meta-skill of imagining what could go wrong.


Senior engineers also have technical knowledge, but their distinguishing trait is not the depth of that knowledge; it is the habit of asking "what could go wrong?" before, during, and after building. This habit:


- Catches problems early, when they are cheap to fix.
- Surfaces failure modes that the team's collective imagination would otherwise miss.
- Builds a culture of careful design that propagates to junior engineers.
- Creates documentation that lets the team revisit decisions as conditions change.


A purely technical comparison: two engineers writing the same login system. The junior one with technical knowledge produces a working login system. The senior one with technical knowledge plus failure-mode imagination produces a working login system that handles password resets correctly across time zones, that survives a brute-force attack, that recovers from a database outage, that does not lock users out when their phone changes time zone, that scales to a million logins per hour. The senior one's system survives in production; the junior one's system is the source of incidents.


This is why the discipline is so important. It does not replace technical knowledge; it multiplies the value of technical knowledge. Two engineers with equal technical knowledge produce very different systems if one has the discipline and the other does not.


**Q2.** The chapter recommends reading disaster case studies. What is the value of studying disasters that happened decades ago in fields not your own?


**Discussion:** Disasters are concentrated lessons. A single disaster, studied carefully, surfaces failure modes that might take years to encounter in your own work. Studying disasters in other fields also helps:


- Failure-mode patterns generalize. The Hyatt Regency minor-change pattern applies to software changes, mechanical changes, chemical-process changes. Reading about Hyatt Regency teaches the pattern, which then transfers.
- Cultures of analysis spread. The aviation industry's post-incident review culture (NTSB) has been adopted by other fields (medicine, software). Reading about how aviation handles incidents helps engineers in other fields adopt similar practices.
- The emotional weight of disasters is instructive. A statistic about deployment failures is forgettable. The story of Knight Capital losing 440 million dollars in 45 minutes is memorable. The memory makes the discipline easier to internalize.
- Disasters from decades ago surface failure modes that are easy to forget. Engineers in 2026 may not have thought about leap-second handling, but the 2012 leap-second incidents made it a known issue. Ignoring history risks repeating it.


A specific reading list, expanded in Appendix C: Henry Petroski's *To Engineer Is Human* (mechanical and structural disasters); Charles Perrow's *Normal Accidents* (complex-systems theory of accidents); the Therac-25 case study by Nancy Leveson (software in safety-critical systems); Donella Meadows on systems thinking. These books transfer.


**Q3.** The chapter argued that adversarial failure modes have a different psychology from accidental ones, and that engineers must imagine bad-faith users. Some engineers find this dispiriting. What is the engineering-ethics framing that makes adversarial-failure imagination not just bearable but actively meaningful?


**Discussion:** A useful framing: engineers who do not imagine adversarial failure modes leave their good-faith users unprotected. The bad-faith actors will exist whether or not the engineer imagines them. The engineer's choice is between protecting the good-faith users (by imagining adversaries) and leaving them exposed (by not imagining adversaries).


Phrased that way, adversarial-failure imagination becomes an act of care for the user community, not paranoia about humanity. The security engineer who designs against attackers is doing it on behalf of the millions of users who will use the system honestly. The engineer who refuses to consider attackers because "most people are good" is offloading the cost to the very users they care about.


This is the same logic as failure-mode imagination in general (Hyatt Regency engineers were not paranoid; they were professionally responsible), specialized to adversarial cases. Engineers who internalize this framing find that adversarial-failure imagination becomes part of their care for users, not separate from it. Engineers who do not internalize it tend to under-design against adversaries, with predictable consequences.


A practical extension: adversarial-failure imagination is a transferable skill. Engineers who learn to think adversarially about their own systems become better at evaluating other systems they depend on (third-party libraries, vendor APIs, infrastructure providers). The skill builds across systems and across careers. It is one of the hardest-won engineering skills and one of the most leveraged.


## Chapter Summary


This chapter developed failure-mode imagination as the third move in engineering thinking, and argued that it is the single most important cognitive habit distinguishing senior from junior engineers. The eight categories (hardware, software, operator, adversarial, edge cases, time-related, concurrency, capacity) provide a structured walk-through that surfaces failure modes that ad-hoc imagination misses.


The Hyatt Regency walkway collapse showed the minor-change pattern: changes that appear cosmetic can alter load paths or system behavior in ways that require explicit review. The Tacoma Narrows collapse showed the cross-disciplinary knowledge gap: failure modes known in one discipline (aerodynamic flutter, in aerospace) had not yet reached another (civil engineering, in 1940). FMEA provides a structured technique for prioritizing failure modes by severity, occurrence, and detection. The Knight Capital trading collapse showed how a missed deployment failure mode can cost hundreds of millions in minutes.


Pri's three-year progression at NorthStar demonstrated the slow accretion of the discipline: from "what could possibly go wrong?" paralysis, through walk-through-with-mentor, to internal habit. Adversarial-failure imagination requires the engineer to model bad-faith users, and is best framed as care for good-faith users rather than paranoia about humanity.


Chapter 6 takes the next move: choosing the level of abstraction. The senior engineer's choice of where to draw boundaries determines what changes are easy and what changes are hard, and the chapter develops Parnas's information-hiding principle and the cost of premature abstraction.


> **Reader's project portfolio prompt for Chapter 5**: Take your project from previous prompts. Run the eight-category walk-through on the project's most critical component. For each category, write one or two sentences identifying the most plausible failure mode and what would happen if it fired. Where the failure mode was not addressed in the original design, note what you would do differently now.


> **Closing line**: Engineers are paid to imagine the disaster others do not. The discipline is the imagination, the catalog of disasters, and the willingness to take them seriously while there is still time.


© Socratopia — socratopia.app← PreviousTrade-off AnalysisNext →Abstraction and Modularity•*Pick the most critical component of your project and run the eight categories on it, one or two sentences each on the most plausible failure—and what you would do differently knowing what you know now.

Download FreeSocratopia · No reading required · No language barrier