# Chapter 3: Constraint Thinking


In 2014, Lorrie Cranor, then a professor of computer science and engineering at Carnegie Mellon University, gave a talk at the SOUPS (Symposium on Usable Privacy and Security) conference about password rules. She showed the audience a slide. On the slide was a typical password-policy notice from a corporate intranet:


> Your password must be 8-15 characters long, contain at least one uppercase letter, at least one lowercase letter, at least one digit, and at least one symbol from the set `!@#$%^&#x26;*`. It must not contain your username, your name, or any word from a dictionary of 50,000 common words. It must not be the same as any of your previous 24 passwords. You must change it every 60 days.


The audience laughed, because they had all seen versions of that notice. Cranor's next slide was the punchline. Her research group had analyzed the actual passwords users created under such policies. The passwords were predictable. Users picked patterns the policy did not forbid: "Password1!" was common (an uppercase, a digit, a symbol, technically not in the dictionary if you parsed strictly). "Summer2024!" was common. The very rules designed to make passwords secure had funneled users into a small space of patterns that attackers could guess in seconds.


The constraint that mattered, Cranor argued, was a constraint the policy did not name: human memory. Humans cannot remember 24 random rotating passwords. So humans pick rotating patterns. The security engineer who designed the policy had treated human memory as outside the system. It was inside the system. It was, in fact, the binding constraint.


This chapter is about constraint thinking. The Cranor story sits at its center because it captures the discipline so cleanly. The engineers who designed the password policy had identified many constraints (entropy, dictionary attacks, replay) and ignored the one that turned out to bind: human cognitive limits. The policy made the system worse than it would have been with no policy at all, because users responded predictably to the rules. The lesson is general: the constraint you do not see is the constraint that wins.


## 3.1 What a Constraint Is


A constraint is anything that limits what you can build. Constraints come in many flavors. The senior engineer's first job, on any new problem, is to enumerate them and rank them.


Let us start with a working taxonomy.


### 3.1.1 Hard Constraints


A hard constraint is one that cannot be relaxed. Violating it means the work fails, full stop. Examples:


- **Physics**: a beam will buckle under a certain load. The buckling load is set by Euler's formula $P_{cr} = \frac{\pi^2 EI}{(KL)^2}$
**Regulation**: a medical device must have FDA approval before being sold in the United States. There is no "soft" version of this; either it has approval or it does not.
- **Conservation laws**: the energy out of a process cannot exceed the energy in, plus stored energy.
- **Information-theoretic limits**: a noisy channel has a Shannon capacity beyond which no encoding can transmit reliably.


Hard constraints are often the easiest to identify, because they are non-negotiable. The Cranor case did not involve a hard constraint that was missed. Hard constraints are usually visible.


### 3.1.2 Soft Constraints


A soft constraint can be relaxed at a cost. Most engineering constraints are soft. Examples:


- **Schedule**: the project is "due" on a date, but the date can be moved at a reputational, financial, or political cost.
- **Budget**: the budget is a number, but the number can grow if you can justify the growth.
- **Performance targets**: a system "must" handle 1000 requests per second, but a system that handles 800 might be acceptable for a while.
- **Aesthetic preferences**: a design "should" look like X, but a design that looks like Y might still ship.


Soft constraints are where most engineering politics lives, because the relaxation cost is human, and humans negotiate.


### 3.1.3 Hidden Constraints


A hidden constraint is one that limits the design but is not stated in the problem. Cranor's password example is the canonical case. The engineers thought they were designing under a single category of constraint (password entropy). The hidden constraint (human memory) bound the system in a way the engineers could not see, because they had not been trained to look for it.


Hidden constraints are where most engineering disasters live. The Tacoma Narrows Bridge had a hidden constraint (aerodynamic flutter under sustained wind) that civil engineers in 1940 had not been trained to look for. The Therac-25 had a hidden constraint (race condition in the absence of hardware interlocks) that the original designers had not seen because the previous Therac models had hardware interlocks that masked the issue.


Senior engineers spend much of their experience learning to recognize hidden constraints in their domain. The discipline transfers across domains: the senior software engineer's instinct that "we have not asked who runs this when it fails at 3 a.m." is a constraint-finding instinct. The senior civil engineer's instinct that "we have not asked what happens to this in a 100-year storm" is the same instinct, applied to weather.


### 3.1.4 Implicit Constraints


An implicit constraint is one that is technically named in the problem but easy to miss because it is so familiar. Examples:


- The product must work in English (and possibly other languages).
- The system must run on the customer's existing infrastructure.
- The artifact must be transportable from the factory to the warehouse to the retail store.
- The user must be able to use the product without injuring themselves.


These constraints are often listed in the requirements document but treated as background. They become foreground only when violated. A team that designs a "global" product without thinking about right-to-left languages will discover the implicit constraint when they add Arabic support six months in. A team that designs a product without thinking about transport will discover the implicit constraint when the boxes do not fit on a standard pallet.


> **Wow fact #1**: The Mars Polar Lander, lost on December 3, 1999, may have been destroyed by a hidden constraint that emerged from the interaction of two well-known specifications. The lander's leg-deployment sensors generated a brief spurious signal during deployment, and the lander's software interpreted that signal as "I have landed", causing the descent engines to shut down at altitude. Each subsystem (the legs, the software) was working to spec. The constraint that bound was the interface between them, which had been treated as below the level of explicit attention. The hidden constraint cost 165 million dollars.


## 3.2 The Constraint Hierarchy


Once constraints are enumerated, the next step is to rank them. Different sources of constraint have different override behavior. A useful first-pass hierarchy:


1. **Physics** (and its specialized cousins: chemistry, biology, information theory)
2. **Regulation** (legal and standards-body requirements)
3. **Finance** (budget and unit economics)
4. **Schedule** (deadlines)
5. **Aesthetic and preference** (what the team or customer "wants" beyond what is required)


Higher levels override lower levels. You cannot violate physics to meet a schedule. You should not violate regulation to meet a budget. You should not violate finance to meet an aesthetic.


The hierarchy is a heuristic, not a law. There are real cases where the order is different. A military aerospace project may put schedule above finance (the war does not wait). A medical device project may put regulation above almost everything else (the FDA does not wait either). A consumer product may treat aesthetic as effectively binding (Apple's design culture has elevated aesthetic into the upper part of the hierarchy for some product categories).


The hierarchy's main use is as a check. When an engineering team is debating a trade-off, the question "which level of the hierarchy does each side appeal to?" usually clarifies the dispute. If the engineering team is proposing a design that violates regulation to meet schedule, there is no real dispute; regulation overrides. If the engineering team is proposing a design that violates aesthetic to meet schedule, there is a real dispute, because both are at lower levels and either can be argued for.


### 3.2.1 The Hierarchy in Practice


Pri's first project at NorthStar provides an illustration. The real-time alerting feature, in retrospect, had a constraint hierarchy Pri had not made explicit:


1. *Physics*: the network's round-trip latency. No alert could fire faster than the time it took for the alert event to reach the alerting service.
2. *Regulation*: NorthStar's customers were industrial, some in safety-regulated industries (chemical plants, energy). False alarms would erode trust and could trigger regulatory scrutiny.
3. *Finance*: the cost per alert in cloud infrastructure. NorthStar paid per message, and high-volume customers cared.
4. *Schedule*: the launch was promised for the end of the quarter.
5. *Aesthetic*: the product manager wanted the alert to look "clean" in the dashboard.


When Pri's feature triggered the cascade that woke up 200 customers at 2:14 a.m., the failure was a violation of the regulation/trust level by the schedule level. The team had shipped on time, with a feature that was not robust to load conditions. The post-mortem exposed the hierarchy violation. NorthStar's response, after the post-mortem, was to add an explicit "load test under projected 10x growth" gate to the launch process. The gate was the team's way of forcing the regulation/trust constraint above the schedule constraint going forward.


The hierarchy was not articulated as such at NorthStar, but the practice that emerged from the post-mortem reflected it. This is common: engineering teams develop a hierarchy through painful experience, and they encode it in their processes (review gates, sign-off requirements, mandatory tests). The senior engineer who can articulate the hierarchy can shortcut the painful experience.


## 3.3 The Missing-Constraint Pattern


The Cranor story illustrates the most dangerous version of constraint thinking: a constraint that exists but is not named. The engineers who designed the password policy did not include "human memory" in their list of constraints, so it never participated in the trade-off analysis. The result was a policy that made the system worse than it would have been without one.


Senior engineers learn to look for missing constraints. Some patterns to watch for:


### 3.3.1 The User Is Outside the System


The most common missing constraint involves users. Engineers tend to model the system without modeling the users, because the system has clear boundaries and the users are messy. A login system designed without modeling the user's working memory will impose constraints the user cannot meet, and the user will respond predictably (with sticky notes, password managers, or recycled patterns).


Sometimes this is fine: the user response is acceptable. Often it is not: the user response defeats the system. The discipline is to include the user in the model.


A useful exercise: in your problem statement, draw a box around the system. Now draw a larger box around the system plus the user. Now ask, "what constraints does the larger box have that the smaller box did not?" The answer is the missing-constraint candidate.


### 3.3.2 The Environment Is Outside the System


The second-most-common missing constraint involves the environment. A system designed for a controlled environment will encounter an uncontrolled one. A bridge designed for static loads encounters wind. A consumer product designed for a clean indoor environment encounters dust, heat, sweat, and rain. A software system designed for one country's regulatory environment encounters another country's.


The senior engineer's question: "what is in the environment of this system that we have not modeled?" Common answers: weather, dust, network unreliability, hostile third parties, regulatory changes, supply-chain disruptions, the user's other systems.


### 3.3.3 The Time Dimension Is Outside the System


The third-most-common missing constraint involves time. A system that works at launch may fail in year three. A material that does not corrode in week one may corrode in year five. A software protocol that handles current message rates may not handle the rates of three years from now.


The discipline is to ask, for any system, "how does this fail over time?" Materials degrade. Loads grow. Standards change. Memory of design decisions fades.


> **Wow fact #2**: The Boeing 737 has been in service since 1968. The current 737 MAX shares the type certification of the original 737, which means many of its design constraints are inherited from a 1960s aircraft. One of these inherited constraints was the engine height: the 737's short landing gear (designed for the ground equipment of 1960s airports) limited how low the engines could hang. The 737 MAX's larger engines forced them forward and up, which changed the aircraft's pitch behavior. The MCAS software was designed to compensate. The MCAS software had its own failure modes. The cascading constraint chain (1960s landing gear leading to engine placement leading to MCAS leading to two crashes in 2018-2019) is a textbook case of a long-tail time constraint that was not surfaced when the MAX was being designed. We will return to this in Chapter 16.


### 3.3.4 The Operator Is Outside the System


The fourth-most-common missing constraint involves the operator: the person who installs, configures, maintains, or repairs the system. An engineering artifact is rarely operated by its designers. The operator is a real human being who will, with non-zero probability, type the wrong command, install the wrong part, or skip a step.


A system designed without modeling the operator will tend to assume the operator is perfect. Real operators are not. The discipline is to ask, "what does this require the operator to remember? What happens if they forget?"


The Therac-25 (which we will study in Chapter 12) had a missing operator constraint: it assumed operators would not type quickly enough to trigger a race condition between the data-entry screen and the radiation-control software. Real operators, after months of practice, did type quickly enough. The race condition fired. People died. The constraint that bound was operator skill development, which had not been modeled.


## 3.4 The Missing-Constraint Walk-Through


How do you find missing constraints in your own work? A useful walk-through, drawing on the patterns above:


For any non-trivial design, ask:


1. **Who is the user?** What can they actually do? What are their cognitive limits, their tools, their environment, their distractions?
2. **What is the environment?** Beyond the controlled test conditions, what real conditions will the system encounter?
3. **Over what time horizon will this run?** What changes over that horizon: materials, loads, standards, knowledge?
4. **Who operates this system?** What do they do, and what happens when they do something unexpected?
5. **What other systems does this interact with?** What do those systems assume? What do they fail at?
6. **What would a hostile actor do?** Who has motive to misuse this, and how?
7. **What would a non-malicious mistake look like?** What is the most common "I just clicked the wrong thing" scenario?
8. **What is implicit in the requirements?** What did the requirements writer assume that they did not state?


This list is not exhaustive. It is a starting point. The discipline is to run through it on every non-trivial design, not just on the ones that feel risky. Many disasters come from designs that did not feel risky at the time.


A cross-disciplinary observation: the same walk-through works for a software system and a chemical plant and a piece of furniture. The categories generalize. The senior software engineer who has done this walk-through 100 times can do it on a chemical plant tour and ask the right questions. This is part of why senior engineers have value beyond their original discipline.


## 3.5 Cross-Disciplinary Examples


Constraint thinking is the most general of the disciplines. Examples from multiple fields illustrate its breadth.


### 3.5.1 Mechanical Engineering: The Aircraft Wing


A commercial aircraft wing is constrained by:


- **Lift required at takeoff and cruise** (physics)
- **Stress and fatigue under cyclic loading** (physics)
- **Fuel volume capacity** (geometry, payload economics)
- **Manufacturing methods available** (process)
- **Certification requirements** (regulation)
- **Compatibility with airport infrastructure** (the wingspan must fit standard gates)


The binding constraint depends on the aircraft category. For long-haul wide-body aircraft, fuel volume and lift dominate. For narrow-body aircraft on short routes, airport gate compatibility has historically dominated: the Boeing 737, Airbus A320, and similar aircraft have wingspans constrained by Group III gate dimensions (36 meters, with some flexibility from folding wingtips). The wingspan constraint cascades into wing aerodynamic efficiency, which cascades into fuel burn and operating cost. An engineer who treats the wingspan as an aesthetic preference will design a worse aircraft than one who treats it as binding.


### 3.5.2 Civil Engineering: The Hospital Door


A hospital door is constrained by:


- **Structural fire rating** (regulation, derives from physics)
- **Width for gurney passage** (operational)
- **Acoustic performance** (patient privacy, regulation)
- **Hygiene requirements** (cleanability, durability)
- **Cost** (finance)
- **Aesthetic match with hospital design** (preference)


The binding constraint here is hygiene. Hospital-acquired infections kill more patients than fire, and the door surface, hardware, and seal all participate. A design that meets all other constraints but fails the hygiene one is unacceptable. The aesthetic and cost constraints are real but cannot override hygiene.


### 3.5.3 Software Engineering: The Login Service


A login service for a large web application is constrained by:


- **Latency budget** (the user's perception of responsiveness, performance constraint)
- **Throughput** (concurrent users, performance constraint)
- **Security requirements** (regulation and trust)
- **Compatibility with existing identity systems** (interoperability)
- **Accessibility** (regulation and ethics)
- **Operational cost** (finance)


The binding constraint depends on the company. A bank's login service is bound by security; a social network's by throughput; a government service's by accessibility regulation. The same technical artifact (a login service) faces a different binding constraint in each context. The senior engineer recognizes this and designs accordingly, rather than transferring a "best practice" from one context to another where the binding constraint differs.


### 3.5.4 Chemical Engineering: The Reactor


A continuous-flow chemical reactor is constrained by:


- **Reaction kinetics** (physics: the reaction needs a minimum residence time at the right temperature)
- **Thermal management** (heat removal capacity, heat exchanger area)
- **Materials compatibility** (corrosion, fouling)
- **Safety** (regulatory and physical: pressure relief, runaway reaction prevention)
- **Throughput** (commercial)
- **Capital cost** (finance)


The binding constraint is often safety in this category. A reactor that produces a desired product cheaply but cannot guarantee runaway-reaction prevention is not viable. The safety constraint in turn drives the thermal and materials constraints (the reactor must remain controllable across the full range of operating conditions, not just the design point).


The pattern across these four fields is the same: a list of constraints, a hierarchy, a binding constraint that depends on context, and a missing-constraint hazard. Chapter 12 will develop the safety-as-binding-constraint pattern at length, with specific reference to medical devices and software systems where safety is often invisible until violated.


## 3.6 Constraint Negotiation


Once constraints are enumerated, ranked, and the binding one identified, real engineering work involves negotiating constraints with the people who own them.


The product manager owns the schedule and (often) the scope. The CFO owns the budget. The compliance officer owns the regulatory constraints. The customer owns the requirement constraints. The engineering team owns the technical constraints.


Negotiation does not mean violating constraints. It means trading them against each other in a way that respects the hierarchy. A product manager who asks an engineer to violate a hard constraint (physics or regulation) is asking the impossible; the engineer's job is to say so clearly. A product manager who asks an engineer to violate a soft constraint (schedule, budget) is making a real ask; the engineer's job is to surface the cost.


A useful framing for these conversations: "Here is the constraint. Here is what would happen if we relaxed it. Here is what would happen if we held it. Which trade do we want to make?"


This framing is concrete, surfaces the choice, and respects both sides' agency. It is the engineer's version of constraint thinking applied to organizational dynamics. Chapter 13 will return to this framing as a communication discipline.


## 3.7 Pri's Constraint Education


In the year after the cascade, Pri's mentor met them weekly with one opening question: *what are the constraints, which one is binding, and how do you know?* Pri's first lists were short and missed categories the mentor would name. Over months the lists grew, the missing categories shrank, and the question became internal — Pri's, not the mentor's. Constraint thinking is not a fact you learn; it is a habit you build through that kind of patient repetition, written down, with someone willing to ask the missing-category question until you start asking it yourself.


## 3.8 Common Pitfalls


The mistakes that consistently undermine constraint thinking are not subtle, but they are easy to commit, especially under time pressure. The most common is to treat constraint analysis as a one-time checklist exercise — "we did the constraint analysis" — when in fact constraints are dynamic. The requirements document changes; the operating environment changes; new dependencies appear; old assumptions stop holding. Constraints that were soft at launch can become binding within a year. The discipline is to revisit constraints when context shifts, not to consult the original analysis as scripture.


A close cousin is over-reliance on the *stated* constraints. The requirements document is rarely complete; the constraints the customer wrote down are usually a subset of the constraints that will actually bind the design. Stated constraints are where the analysis starts, not where it ends, and the missing-constraint walk-through in §3.4 exists because what is not on the page is often what determines whether the system works.


A third pitfall, particularly easy to commit during the binding-constraint identification, is to confuse *important* with *binding*. Important constraints have severe consequences when violated; binding constraints lock out the most design choices. The two are not the same. Drop protection in a phone case is important; antenna compatibility is binding. The senior engineer's discipline is to look for the option-narrowing constraint, not the most-talked-about one.


The fourth pitfall is to ignore soft constraints because they are negotiable. Soft constraints are not optional; they are constraints that involve negotiation. A team that treats schedule as fundamentally negotiable will be late, and the lateness will have real consequences for the people downstream of their work. Schedule, budget, and aesthetic preferences are real constraints; their negotiability changes how you respect them, not whether.


The fifth and most cultural pitfall is to treat constraints as adversaries. Constraints define the problem; they are what makes the work engineering rather than play. A team that resents its constraints will have a worse relationship with the people who own them — the regulators, the customers, the operations team, the finance department — and worse engineering as a result. The senior engineer's posture is to take constraints seriously without taking them personally.


> **Wow fact #3**: The shipping container, standardized in the 1960s, was an exercise in constraint identification at global scale. The binding constraint Malcolm McLean and his collaborators identified was not ship capacity, port capacity, or rail capacity individually; it was the *interface between* shipping, rail, and trucking. The container size was chosen so that the same box could fit on a ship, on a rail flatcar, and on a truck trailer. Once that interface constraint was honored, the other capacity constraints became relaxable: ports were redesigned around containers, ships were redesigned around containers, rail was redesigned around containers. The constraint that mattered was not the ones that any single industry was naming; it was the cross-industry interface. The container reduced ocean shipping costs by approximately 90% over the next two decades and reshaped global trade.


## 3.9 The Constraint That Defines the Problem


A deeper observation about constraints: very often, identifying the binding constraint is identifying what the problem actually is.


A team that thinks the problem is "make the password policy more secure" is solving one problem. A team that thinks the problem is "make the password policy more secure given the constraint of human memory" is solving a different problem. The two teams will produce very different solutions. The Cranor research showed that the second framing produced policies that were both more secure and more usable than the first.


This generalizes. The team that thinks the problem is "design a wing for this aircraft" is solving one problem. The team that thinks the problem is "design a wing for this aircraft given the airport-gate constraint" is solving a different problem. The first team may produce an aerodynamically superior wing that does not fit any existing airport. The second team produces a wing that the airline can actually operate.


The insight is not new. It echoes a comment often attributed to Charles Kettering: "A problem well-stated is a problem half-solved." For engineers, "well-stated" means with the binding constraint named explicitly. Until you name the constraint, you have not stated the problem. You have stated something that resembles a problem.


## 3.X Exercises


### Concept Check


**Q1.** Define a "binding constraint" and contrast it with a "soft constraint" and a "hidden constraint."


Hint
Look at sections 3.1.1 through 3.1.4. The three categories overlap; a constraint can be soft and binding at the same time.


**Answer:** A binding constraint is the one whose violation would force the most rework or whose presence locks out the most design options. A soft constraint is one that can be relaxed at a cost (typically reputational, financial, or political), as opposed to a hard constraint which cannot be relaxed. A hidden constraint is one that limits the design but is not stated in the problem; it must be discovered. The categories are not mutually exclusive: the binding constraint can be hard or soft, and a hidden constraint can become binding once it is recognized. The Cranor case is a clean example of a hidden constraint (human memory) that turned out to be binding (it shaped user behavior more than any of the explicitly stated rules).


**Q2.** What is the constraint hierarchy this chapter proposes, and why is the order chosen?


Hint
Section 3.2 lists five levels. The order reflects which level overrides which.


**Answer:** The hierarchy, from highest to lowest: physics (and its specialized cousins), regulation, finance, schedule, aesthetic and preference. The order reflects override behavior: physics cannot be violated for any lower level; regulation cannot be violated for finance, schedule, or aesthetic; and so on down. The hierarchy is a heuristic, not a law. There are real cases where the order differs (military projects sometimes put schedule above finance; medical-device projects often put regulation as the highest active constraint). The hierarchy's main use is as a check on engineering disputes: when two sides appeal to different levels, the higher level usually settles the question.


**Q3.** What are the four most common categories of missing constraint, and give an example of each?


Hint
Section 3.3 lists them: user, environment, time, operator. The Cranor example is a "user" missing constraint.


**Answer:**


- **User missing constraint**: the password policy that ignored human memory (Cranor). Or: a UI that requires the user to remember a 12-step procedure.
- **Environment missing constraint**: the Tacoma Narrows Bridge that ignored sustained-wind aerodynamic flutter. Or: a consumer device tested only in clean indoor conditions, then shipped to coastal regions where salt air corrodes connectors.
- **Time missing constraint**: a software protocol designed for current message rates that fails three years later when rates grow. Or: a material specified for current loads that fatigues over decades of cyclic stress.
- **Operator missing constraint**: the Therac-25 race condition triggered by fast-typing operators. Or: a chemical plant procedure that assumes the operator will not skip steps under time pressure.


**Q4.** What is the difference between an "important" constraint and a "binding" constraint?


Hint
The phone case example in Chapter 2 had drop protection as important and antenna compatibility as binding.


**Answer:** An important constraint matters in absolute terms; its violation has serious consequences. A binding constraint locks out the most design options; relaxing it would change the design space the most. The two are not the same. Drop protection is important for a phone case (a phone case that does not protect the phone has failed at its primary function), but many designs satisfy the drop-protection constraint, so it is not binding. Antenna compatibility is binding (only some materials work) even if it is not the "most important" feature. The senior engineer's discipline is to identify the binding constraint first because it shapes what designs are even available, and then to address the important constraints within that design space.


### Application Problems


**Q1.** A team is designing a delivery drone for an urban environment. List at least eight constraints, classify each as hard / soft / hidden / implicit, and identify which is binding.


Hint
Think across categories: physics, regulation, business, environment, user, operator, time. Urban delivery has constraints that rural delivery does not.


**Answer:**


A representative list:


1. *Maximum payload weight*. Soft (the team can choose). Probably a design parameter, not binding.
2. *Battery capacity / flight time*. Hard (physics: lithium battery energy density). Likely binding for any non-trivial delivery range.
3. *FAA regulations on autonomous flight*. Hard (regulation). In the United States, sharply limits where and how the drone can operate. Often binding because compliance defines what is even legal.
4. *Cost target*. Soft (business). Sets the design space but is negotiable.
5. *Noise output in residential areas*. Soft / regulation. Cities are increasingly imposing limits; could become binding in some markets.
6. *Wind tolerance in urban canyons*. Hidden until you operate. Wind patterns in cities are gusty and turbulent in ways open-field testing does not reveal. Often becomes binding once observed.
7. *Pedestrian safety on landing*. Hidden until incident. Becomes binding once a regulator (or a lawyer) requires it.
8. *Charging infrastructure availability*. Hidden / implicit. Where do drones charge? Who pays? Becomes binding for fleet economics.
9. *Privacy law for cameras*. Regulation / hidden. Drones with cameras face GDPR (Europe) and various state laws (US).
10. *Operator certification* (in cases where remote pilots are required). Regulation. Sets training cost; binding for staffing economics.


The binding constraint, in many real urban-drone projects, has turned out to be FAA regulation (in the US) or its national equivalent. Until BVLOS (beyond visual line of sight) operation became regulator-permissible in defined corridors, the drone's design space was sharply limited. Teams that did not foreground regulation built drones that could not legally fly. This is a case where the binding constraint is regulatory, not physical, even though physics matters.


**Q2.** A product manager hands you the following one-line requirement: *"The mobile app must let users sign in with their email and password."* List at least five hidden constraints implied by that requirement that the PM did not state explicitly, and identify which one is most likely to be binding for the design.


Hint
Ask: who is the user? What is the environment? What is the time horizon? What does "sign in" assume about the rest of the system? What does "email and password" assume about the user's existing systems and security regime?


**Answer:** Five hidden constraints (there are more) implied by the deceptively simple requirement:


1. *Account-recovery path exists.* "Sign in with email and password" assumes the user can recover the password if they forget it. That implies an email-sending pipeline, a password-reset token mechanism, and somewhere to store reset state.
2. *Password storage is regulated.* Some jurisdictions (and many internal security policies) require salted-hashed password storage, password-strength rules, breach-monitoring against published credential dumps, and audit logs of authentication events.
3. *Multi-factor authentication may be implicitly required.* For applications handling personal or financial data, "email and password alone" may not satisfy compliance requirements. The requirement may need MFA bolted on later, which significantly changes the flow.
4. *Rate limiting and lockout.* The login endpoint will be attacked. The requirement implicitly assumes brute-force resistance, which is its own design problem.
5. *Cross-device sessions.* "Sign in" implies a session that persists across app restarts and possibly across devices, which implies session storage, token refresh, and a sign-out/revoke story.


The most often-binding constraint, in a typical mobile app, is **account recovery**: the email-pipeline + reset-token system is non-trivial and has its own failure modes (lost emails, expired tokens, attackers using the reset flow). It is the constraint most likely to dominate the design and the timeline. Many teams discover this only when they try to build the "simple" sign-in feature and find that recovery and lockout consume more code than authentication itself.


The deeper lesson the exercise teaches is general: a one-line requirement can imply five or ten unstated constraints, and one of them — usually one that involves users behaving non-ideally — is binding.


**Q3.** A friend who is not an engineer asks: "isn't 'finding the binding constraint' just figuring out what's most important? What's the difference?" Explain the difference in plain language.


Hint
The phone case example helps: drop protection is most important, antenna compatibility is binding.


**Answer:** "What's most important" picks the constraint whose violation has the worst consequence. "What's binding" picks the constraint that limits your options the most. They are not the same. A phone case with no drop protection is useless (drop protection is most important). But many materials satisfy drop protection; you have lots of options on that dimension. Only some materials let radio signals through (antenna compatibility is binding). If you optimize for the most-important constraint first, you can pick a material that turns out to block the radio. If you identify the binding constraint first and pick a material that lets radio through, then design within that material's properties to maximize drop protection, you get a working phone case. The discipline is: solve the option-narrowing constraint first, because it shapes what designs are even available, then solve the most-important-feeling constraints within that available design space.


### Think Deeper


**Q1.** Lorrie Cranor's research found that password policies designed to maximize entropy actually reduced security in practice, because users responded to the policies with predictable patterns. What other engineering domains have a similar dynamic, where the design intervention changes the user behavior in a way that defeats the design?


**Discussion:** This dynamic is sometimes called "Goodhart's law": when a measure becomes a target, it ceases to be a good measure. It appears in many engineering domains.


- *Software performance metrics:* a team that targets "low latency" may design a system that is fast for the test cases used to measure latency but slow in real production traffic.
- *Code quality measures:* a team that targets "high test coverage" may write tests that exercise lines without verifying behavior, achieving high coverage with no real quality gain.
- *Safety regulations in driving:* anti-lock brakes were introduced to reduce skid-induced crashes. Some studies found that drivers responded by following more closely, partially offsetting the safety gain (the "risk compensation" hypothesis; the magnitude is debated).
- *Financial system risk metrics:* Value-at-Risk (VaR) was designed to quantify portfolio risk. When traders began targeting low VaR, they shifted to strategies with low frequent volatility but tail-risk exposure (LTCM, 2008 mortgage securities). The VaR went down; the actual risk went up.
- *Medical performance measures:* hospitals targeted for "30-day readmission rates" found ways to delay readmissions to day 31, or to admit returning patients to "observation" status that did not count.


The pattern is the same as Cranor's: the constraint the system designer sees is the explicit measure; the constraint that actually binds is the user's response to that measure. The senior engineer's discipline is to imagine the user response before deploying the measure, and to design with the response in mind.


This connects to a broader engineering principle: systems with users in the loop must include the user's response in the model. Chapter 14 will return to this in the AI context, where AI-driven systems can have user-response loops that develop too fast for engineers to keep up.


**Q2.** Engineering professional licenses (PE in the United States, P.Eng in Canada, Chartered Engineer in the UK) often require formal training in identifying constraints, particularly safety constraints. Why might licensed disciplines (civil, mechanical) emphasize this more than unlicensed ones (most software)? What might the unlicensed disciplines be missing?


**Discussion:** Licensed engineering grew up in industries where individual decisions could kill many people: bridges, buildings, aircraft, power plants. The discipline of formal constraint identification, including the regulatory category, was forged by disasters that prompted regulatory response. The PE exam and its peers test, among other things, whether the candidate can recognize a binding constraint in a problem statement and design within it. A PE who designs a bridge that violates ASCE-7 wind load standards is not a good engineer; they are a candidate for license suspension.


Unlicensed disciplines (most of software, most of consumer-product design) lack this formal scaffolding. Software engineers are not required to demonstrate constraint thinking through any standardized exam. The result, observers have argued, is uneven discipline: some software teams do constraint thinking rigorously (often in safety-critical software, where regulation imposes it), others do it informally, and others not at all.


What might unlicensed disciplines be missing? Three things, plausibly:


- A common vocabulary for constraints, so that engineers across teams can communicate constraint analyses with shared meaning.
- A peer review process tied to professional accountability. A PE's signature on a drawing has personal liability attached; an engineer's git commit does not.
- A failure-driven learning culture. Civil and aeronautical engineering have post-disaster review processes (NTSB, ICE) that propagate lessons. Software has post-mortems but no comparable cross-industry mechanism.


The book takes no position on whether software should adopt licensing. But it argues that the constraint-thinking discipline that licensure encodes is valuable on its own, license or no license. Software engineers who develop the discipline informally (often through senior mentoring) are doing what the licensed disciplines do formally. Junior software engineers who never develop the discipline are missing something the licensed disciplines would not let them miss.


**Q3.** "A problem well-stated is a problem half-solved" is a phrase that resonates with constraint thinking. What is the relationship between problem-stating and constraint-identifying? Are they the same activity, or different?


**Discussion:** They are closely related but not identical. Problem-stating is broader; it includes naming what the goal is, what success looks like, who the stakeholders are, and what constraints apply. Constraint-identifying is one component of problem-stating, specifically the component that names the limits on what can be built.


The two activities feed each other. A clear problem statement makes constraint identification easier (you know what you are constraining). Constraint identification often clarifies the problem statement (you discover, in the course of constraint analysis, that the problem you thought you were solving is not the problem that actually exists).


A practical observation: many engineering teams skip problem-stating because it feels like overhead. The result is a team solving an unstated problem, often with an unstated binding constraint. The senior engineer's discipline is to make problem-stating explicit, even when it feels redundant. Five minutes of writing the problem statement at the start of a project is worth weeks of later confusion.


The connection to constraint thinking is direct: if you cannot name the constraints, you have not yet stated the problem. The walk-through in section 3.4 is, equivalently, a problem-stating walk-through. A team that runs through the eight questions in section 3.4 has produced a much clearer problem statement than one that has not.


This generalizes. Many of the senior engineer's habits look like overhead at first. They are, in fact, where most of the engineering value is created. The actual building work is downstream of the thinking. Most of the difference between a senior and a junior engineer is in the upstream work, not the downstream execution.


## Chapter Summary


This chapter developed the discipline of constraint thinking: the cognitive habit of enumerating, classifying, and ranking the limits on a design before designing within them. Constraints come in four flavors (hard, soft, hidden, implicit) and arrange themselves in a hierarchy (physics, regulation, finance, schedule, aesthetic) that reflects override behavior. The most dangerous constraints are the missing ones, and the senior engineer's discipline is a walk-through that surfaces missing constraints in four common categories: user, environment, time, operator.


The Lorrie Cranor case at the chapter's center showed how a hidden constraint (human memory) can defeat an entire engineering effort that ignored it. Cross-disciplinary examples (aircraft wing, hospital door, login service, chemical reactor) illustrated that the discipline transfers across fields. Pri's two-year progression at NorthStar showed how the discipline is built through repeated mentoring and explicit practice.


Chapter 4 takes the next move: trade-off analysis. Once constraints are named and the binding one identified, the engineer must lay out the trade-offs explicitly. Chapter 4 develops the Pareto-frontier framing, the CAP theorem, and the discipline of communicating trade-offs to non-engineers.


> **Reader's project portfolio prompt for Chapter 3**: Take the project description from Chapter 1 and the move-by-move analysis from Chapter 2. Add a constraint analysis: list at least six constraints that applied to your project, classify each as hard / soft / hidden / implicit, and identify which one was binding (in the sense of locking out the most design options). If you cannot identify a binding constraint, write a paragraph on why; the inability to identify one is itself useful information about the project.


> **Closing line**: The constraint you do not see is the constraint that wins. Engineers' first job is to see them all.


© Socratopia — socratopia.app← PreviousThe Six MovesNext →Trade-off Analysis•*List at least six constraints on your project, tag each as hard, soft, hidden, or implicit, and name the binding one—failing to find one is itself useful information about the project.

Download FreeSocratopia · No reading required · No language barrier