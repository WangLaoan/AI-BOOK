# Chapter 2: Paved Roads, Golden Paths, and the IDP Mental Model


Sam Reyes was four months into her job at Currents, the 50-person fintech where she had been hired as the first platform engineer, when she opened her laptop one morning and watched a stream-aligned engineer struggle to deploy a new service. The engineer was capable. He had been at Currents for two years. He was also, on this particular Tuesday, on the third hour of trying to wire up an HTTP service that should have taken 20 minutes.


The problem was not any single decision. The Postgres provider question had its own confusion. The CI pipeline template was three versions old. The Helm chart in the example repo had been forked twice and nobody knew which fork was canonical. The observability story required reading a 40-page internal wiki that pointed to two different documentation sites, both partially correct. Each problem was small. The sum was three hours of an experienced engineer's time, repeated every time anyone at Currents shipped anything new.


Sam closed the laptop, walked to a whiteboard, and drew two columns. On the left she wrote *what an engineer needs to do to ship a service at Currents*. On the right she wrote *what an engineer should need to do to ship a service at Currents*. The left column had 23 items. The right column had three.


The gap between those columns is what this chapter is about. The thing that closes the gap, when it works, is called an Internal Developer Platform. The IDP is the platform team's product, the concrete artifact that turns the abstract idea of "platform-as-product" into something a stream-aligned engineer can point at, use, and have an opinion about. This chapter is about what an IDP is, what the 2026 product ecosystem looks like, how to decide whether to build or buy, and how to avoid the failure mode where an IDP becomes a graveyard of abandoned features that nobody uses.


## 2.1 Paved Road, Sanctioned Road, Forbidden Road


The first vocabulary the platform team needs is a vocabulary for paths. Not every problem has one correct solution. Not every team's situation justifies the same trade-offs. So a platform team's catalog of options should distinguish among three kinds of paths.


### Definition: The Three Roads


A **paved road** is the platform team's recommended way of solving a problem, fully supported, with templates, automation, and the platform team on call when it breaks. A team on the paved road gets the platform team's full attention. They get scaffolders that produce working code. They get observability instrumentation by default. They get the on-call support of the platform team for the underlying infrastructure.


In plain language, the paved road is the "easy mode" the platform team has invested in making excellent. If a team is on the paved road, the platform team's job is to make sure they almost never have to think about the underlying complexity.


A **sanctioned road** is a way of solving a problem that the platform team has reviewed, considers acceptable, but has not invested in fully. Teams on a sanctioned road get to use the approach, but with reduced support. The platform team will help with major incidents. They will not write the scaffolders or maintain the playbooks. Sanctioned roads exist because no single paved road serves every team.


In plain language, sanctioned roads are "we don't recommend this, but if you have a real reason, here are the guardrails." A team might be on a sanctioned road because their workload doesn't fit the paved road (a video-encoding pipeline doesn't fit a paved road designed for HTTP services), or because they have specific compliance constraints, or because they're an experiment that hasn't yet been blessed.


A **forbidden road** is a way of solving a problem that the platform team explicitly does not allow. Forbidden roads exist because some choices have organizational consequences. Spinning up your own production Postgres without going through the platform team forks the security posture of the company. Storing customer PII in an unapproved storage backend creates compliance liability. Forbidden roads are not "we discourage this." They are "we will block this from production."


In plain language, forbidden roads are the small set of choices that produce real organizational harm if any individual team makes them. The forbidden list should be short. A long forbidden list means the platform team has slid back into central-IT mode.


### How the Three Roads Are Used


The clearest articulation of the three-road model is, "the paved road is wide and well-lit; the sanctioned roads are narrower and you should know why you're on one; the forbidden roads are not roads at all, they are walls."


A platform team that maintains all three categories explicitly has a more honest relationship with stream-aligned teams. The stream-aligned team that wants to use a non-paved technology can ask: is this sanctioned? If yes, what are the guardrails? If no, can it become sanctioned? The conversation is about path categories, not about whether the platform team likes the request.


Sam Reyes's three-road document at Currents was about a page long. It looked like:


- **Paved**: HTTP services in Go or Python on Kubernetes, deployed via ArgoCD, observed via OpenTelemetry to Honeycomb, secrets in Vault, exposed through the API gateway, on-call via PagerDuty.
- **Sanctioned**: long-running batch jobs on Kubernetes CronJobs; serverless functions on AWS Lambda for event-driven workloads under 15-minute runtime; analytics workloads on Snowflake.
- **Forbidden**: any data plane that touches customer PII without going through the platform's encryption-at-rest pipeline; any internet-exposed service without going through the API gateway; any database that isn't backed up by the platform's backup automation.


The document was less than a page. It was also the most powerful single artifact she produced that quarter, because every subsequent conversation about "can we use X" had a vocabulary.


### Common Misconception


A common misreading of the three-road model is to treat sanctioned roads as second-class citizens. They are not. They are roads the platform team has deliberately chosen not to fully invest in, because investment is finite and not every problem deserves a paved road. A team on a sanctioned road is fine. The platform team's job is to make sure they know they are on a sanctioned road and that the support model is appropriate to that choice.


The misconception slides the other direction too. Some platform teams expand the paved road to cover every workload. This is the mistake of treating "paved" as "approved." Every paved road costs something to maintain. A platform team with eight paved roads is maintaining eight scaffolders, eight on-call competencies, eight sets of documentation. The cost compounds. The right discipline is to keep the paved roads few and excellent.


## 2.2 The Internal Developer Platform


Now the vocabulary is in place to define the central concept of this chapter.


### Definition: The Internal Developer Platform


An **Internal Developer Platform (IDP)** is the unified product surface that exposes the platform team's capabilities to stream-aligned engineers. It is the place an engineer goes to do platform-mediated work: create a new service, find an existing service, deploy a change, view telemetry, request access to a resource, look up a runbook.


In plain language, the IDP is the platform team's product, the single thing a stream-aligned engineer interacts with when they want to ship something.


The IDP is not one tool. It is the integration layer over many tools. Underneath, the IDP composes:


- **A service catalog**, which records every service the company runs, who owns it, what its dependencies are, how to contact its on-call team.
- **Scaffolders or software templates**, which generate new services from approved patterns.
- **Tech docs**, the documentation surface where service-specific and platform-wide docs live.
- **Scorecards**, which rate services on platform-wide criteria (does the service have an SLO? does it have a runbook? is it on-call?).
- **Integrations with the underlying tools**: CI/CD systems, observability platforms, cloud-resource provisioning, on-call tooling.


The IDP is the composition. The underlying tools may change over time. The IDP is the stable interface that lets stream-aligned engineers ignore the changes underneath.


### Why the IDP Matters


Without an IDP, the platform team's product is a list of tools and a wiki page. The stream-aligned engineer has to find the right tool, follow the wiki, copy the right templates, and assemble the result. Each step is an opportunity for friction. Each piece of friction adds up.


With an IDP, the stream-aligned engineer has one entry point. The entry point routes them to the right tool with the right defaults. The integration is the product.


The shift is similar to the shift from a Linux server with hand-edited configuration files to a Linux server with `systemd` and a coherent service-management surface. Both versions can do the same things. The latter is dramatically easier to use because the integration layer absorbs the per-component differences.


## 2.3 The 2026 IDP Product Ecosystem


In 2026 the IDP product space has matured into a recognizable shape. Four products plus one managed-Backstage delivery option dominate the conversation; each has its own emphasis. (Roadie, listed last, is Backstage-as-a-service rather than an independent IDP product — it is a different delivery shape for the same engine.) Adjacent vendors worth knowing — Humanitec, qovery, and several smaller entrants — round out the market but have less mindshare than the five below.


### Backstage


**Backstage** is the open-source IDP framework originally developed at Spotify and donated to the CNCF. It is a developer portal toolkit, a set of plugins, and a software-catalog data model. Backstage is not a turnkey product; it is a foundation that platform teams build their own IDP on top of.


The choice to use Backstage means committing to:


- Running a Node.js application that the platform team maintains.
- Authoring plugins (or installing community plugins) for every integration.
- Defining the catalog data model in YAML.
- Owning the upgrade cadence of Backstage itself and of every plugin.


Backstage's strength is flexibility. There is almost nothing it cannot integrate. Its weakness is the cost of ownership: a Backstage deployment is itself a software product, and the platform team is its development team.


By 2026, Backstage has matured. Spotify, Roadie (a Backstage-as-a-service product), and the CNCF community have all contributed to making the on-boarding less painful. Plugins for common integrations (GitHub, ArgoCD, OpenTelemetry, Kubernetes) are well-tested. The ecosystem is healthy.


### Port


**Port** is a commercial IDP product positioned as "build your portal without building a portal." Port provides a managed service that lets a platform team define the data model, configure integrations, and expose them to stream-aligned engineers without writing a Node.js application.


Port's strength is time-to-value. A platform team can go from nothing to a working portal in days, where the equivalent Backstage build takes weeks or months. Its weakness is that Port is a vendor product with a pricing model, and the data model is shaped by what Port supports.


In 2026, Port has become the leading commercial alternative to Backstage. The choice between them is usually framed as: do you want to own the portal as software (Backstage) or consume the portal as a service (Port)?


### OpsLevel


**OpsLevel** focuses on the scorecard side of the IDP product surface. Its strength is service-quality measurement: maturity rubrics, scorecards, ownership tracking, drift detection. Teams use OpsLevel less as a developer-facing portal and more as a measurement and governance layer.


OpsLevel can be deployed alongside another IDP (Backstage, Port) as the scorecard component, or it can be the entire platform-quality surface for organizations that prioritize measurement over portal-first development.


### Cortex


**Cortex** sits in similar territory to OpsLevel, with stronger emphasis on service ownership and on-call routing. Cortex is a service catalog plus a scorecards engine plus a workflows surface. Its strength is the depth of catalog modeling and the workflow capabilities for service operations.


### Roadie


**Roadie** is Backstage-as-a-service. For a platform team that wants the Backstage ecosystem without owning the Node.js application, Roadie provides a managed deployment. The trade-off is Roadie pricing for offloading the Backstage operational burden.


### Choosing Among Them


The 2026 decision framework looks like this:


- If your platform team has the engineering capacity to own a Node.js application and wants maximum flexibility, **Backstage**.
- If you want the Backstage ecosystem but not the operational burden, **Roadie**.
- If you want a managed IDP product with no application to operate, **Port**.
- If you primarily care about scorecards and service quality measurement, **OpsLevel** or **Cortex**, possibly alongside one of the above.


There is no single right choice. The choice depends on the platform team's size, its appetite for owning software, and the organization's preference for build versus buy.


## 2.4 The Build-vs-Buy Decision


Sam Reyes spent two weeks on the build-vs-buy decision at Currents. The decision is consequential. An IDP is the platform team's flagship product. Choosing wrong creates either ongoing pain (a build that doesn't sustain) or ongoing cost (a buy that doesn't serve the team's specific needs).


The decision has three dimensions.


### Engineering Capacity


Building an IDP requires sustained engineering investment. A typical Backstage build at a mid-sized company takes 4 to 6 engineer-months to reach a useful baseline, then ongoing investment of perhaps 0.5 to 1 engineer-equivalent for plugin development, upgrades, and integrations. A platform team of two cannot sustain a Backstage build without crowding out their other responsibilities.


A managed product (Port, Roadie) shifts this cost. The platform team still has to configure the product, define the data model, integrate the underlying tools. They do not have to operate the application.


### Customization Needs


Some organizations have IDP requirements that no off-the-shelf product naturally serves. A trading firm with compliance-specific service-catalog requirements. A healthcare company with HIPAA-driven workflows. A research lab with experiment-tracking requirements. For these organizations, the customization needed may exceed what a managed product can accommodate, which pushes the decision toward Backstage (where customization is unconstrained but expensive) over Port (where customization is constrained by the product).


For organizations whose requirements fit the common patterns (HTTP services, Kubernetes deployment, OpenTelemetry observability, GitHub-or-GitLab CI), a managed product is usually adequate.


### Time Horizon


A platform team trying to demonstrate value in its first six months should usually buy. Buying lets the platform team deliver a visible product quickly and then iterate. Building requires patience and political capital that a new platform team typically does not have.


A platform team that has been around for two years and has earned organizational trust can build, because they have the capacity, the credibility, and the long-term commitment to amortize the build cost.


### Sam's Decision at Currents


Sam decided to start with Port and reserve the option to migrate to Backstage in year two. The reasoning was:


- Currents had no IDP at all. Time-to-first-value mattered more than long-term flexibility.
- The platform team was Sam and one part-time contributor. They could not sustain a Backstage build without dropping other commitments.
- Currents' workloads fit the common patterns. The customization need was modest.
- Sam wanted to prove the IDP concept to the engineering organization before requesting headcount to build something more ambitious.


In year two, if the IDP succeeded and the platform team grew, Sam planned to revisit the question. By then, the team would have more capacity, the requirements would be clearer, and the data already accumulated in Port could inform what to build.


This is the disciplined version of the build-vs-buy decision. Many teams make it as an ideology question (we always build, we always buy). Sam treated it as an engineering question with explicit trade-offs and a re-evaluation point.


## 2.5 What Makes an IDP Succeed


An IDP can be technically excellent and still be a failure. The failure mode is the IDP graveyard: a portal that exists, has features, has dashboards, and nobody uses. The engineers continue to file Slack tickets, write their own scaffolders, ignore the catalog. The IDP is alive technically and dead by adoption.


Three discipline practices distinguish IDPs that succeed from IDPs that become graveyards.


### Practice 1: The IDP Is the Easiest Path


The single most powerful test of an IDP is the friction comparison. For any task an engineer wants to do, is the IDP the easiest way to do it?


If the easiest way to create a new service is to copy the example repo and edit the Helm chart, the IDP will lose. If the easiest way to find which team owns a service is to ask in Slack, the IDP will lose. If the easiest way to deploy a change is to use the existing GitHub Actions workflow that the team already understands, the IDP will lose.


The IDP wins when it is faster, more reliable, and less effort than the alternatives. Achieving this is not automatic. It requires the platform team to deliberately measure friction in alternatives and design the IDP path to be faster.


Sam ran a simple exercise at Currents every quarter: she would shadow three engineers attempting to do common tasks (create a service, find a service owner, deploy a change, look up a runbook) and time them. She would then compare those times against doing the same tasks via the IDP. When the IDP was slower, she fixed it. When the IDP was faster but engineers were still using the old way, she investigated why (usually because they didn't know the IDP could do it, which led to onboarding improvements).


### Practice 2: Scorecards That Drive Behavior


Scorecards rate services on platform-wide criteria. Done well, they drive behavior. Done badly, they create resentment without changing anything.


A scorecard that works:


- Measures things engineers care about (does my service have an SLO? does it have a runbook? are its dependencies current?).
- Has clear definitions for each criterion. A criterion that requires interpretation produces argument, not action.
- Is visible to the team that owns the service and to leadership.
- Has consequences calibrated to the criterion type. The scorecard and the forbidden-road list are different mechanisms: scorecards measure quality and drive conversation; the forbidden-road list enforces non-negotiable invariants and gates deploys. A service that fails its scorecard (low SLO coverage, dependency-CVE backlog, runbook out of date) gets visibility in the team's weekly digest and a check-in conversation with the manager — not a deploy block, because deploy blocks belong on the forbidden-road list (e.g., secrets-in-repo, unpatched critical CVE, missing required compliance tag). Conflating the two — using the scorecard to gate deploys — is the most common reason scorecards collapse into either resentment (when teams feel blocked by quality scores) or theater (when the gate is too lax to ever fire). Keep the mechanisms separate.
- Is revised when the criteria stop making sense. A scorecard that was right in year one may be wrong in year three.


A scorecard that doesn't work:


- Measures things the platform team cares about but engineers don't (does the Dockerfile use multi-stage builds? does the service use the exact recommended logging library?). These produce score volatility without driving any real change.
- Has thresholds that everyone passes (every service is "green") or that nobody passes (every service is "red"). In either case, the scorecard is information-free.
- Is invisible to the people who can act on it. A scorecard nobody sees is dead.


### Practice 3: Sunset Discipline


Every IDP feature has a lifecycle. It is introduced. It is used. Eventually, it is either still useful or it isn't.


The discipline of sunsetting unused features is what keeps an IDP from becoming a graveyard. A scaffolder that nobody uses should be removed. A plugin that is broken and unmaintained should be removed. A scorecard criterion that no longer matters should be removed.


The temptation is to leave old features in place. They might still be useful to someone. Removing them risks breaking a workflow. The cost of removal feels concrete; the cost of accumulation feels abstract.


The right discipline is the opposite. The cost of accumulation is large and hidden; the cost of removal is small and visible. An IDP with 100 scaffolders, 80 of which are unused, has 80 things the platform team is implicitly maintaining. A sunset policy that removes unused scaffolders every quarter keeps the IDP lean and the platform team's attention focused on the features that matter.


Sam established a sunset policy at Currents in her second quarter. Any IDP feature with zero use in the previous 90 days went into a "candidate for sunset" list. Three weeks of warning. Then removed. The discipline was unpopular for the first cycle. After the first cycle, engineers understood that the IDP was a maintained product, not an attic.


### Common Misconception


A common misconception is that an IDP fails because the platform team didn't build enough features. The real cause of IDP failure is almost always the opposite: the platform team built too many features, none of them well, and the product surface became confusing. The cure is to do fewer things and do them excellently.


The Backstage community has a name for the failure mode: "Backstage as a graveyard." A Backstage instance with 40 plugins, half of them stale, the catalog half-populated, the documentation half-accurate. Nobody knows which parts to trust. So engineers fall back to the old ways.


The cure is curatorial. Treat the IDP like a museum's permanent collection. Most things shouldn't be in it. The things that are should be excellent.


## 2.6 The IDP as the Composition of Everything Else


The book you are reading is, in a sense, a guided tour of what an IDP composes. Every chapter from Chapter 3 forward adds a layer.


- Chapters 3 through 6 cover containers and Kubernetes. These are the runtime substrate the IDP deploys onto.
- Chapters 7 through 9 cover networking, service mesh, eBPF, edge platforms. These are how the IDP's services communicate.
- Chapters 10 through 12 cover IaC, GitOps, CI/CD. These are how the IDP delivers code.
- Chapters 13 through 16 cover observability and SLO engineering. These are how the IDP makes the running system understandable and reliable.
- Chapters 17 through 19 cover security and compliance. These are how the IDP enforces organizational invariants.
- Chapters 20 through 23 cover AI-era platform concerns. These are the new layers the 2026 IDP must absorb.
- Chapters 24 through 27 cover production economics, multi-cloud, DBaaS, serverless. These are the cost and architectural decisions the IDP shapes.
- Chapters 28 through 30 are synthesis. They show what all of this looks like assembled.


When we arrive at Chapter 29, we will build an end-to-end IDP using Backstage, Port, and custom components. By then, the reader will have the vocabulary for every piece that goes into it. The IDP is the thing that makes the rest of the book operationally coherent.


## Platform Discipline Check (Part I)


We close Part I with the deliberate step back the book promised in Chapter 1.


**What does the platform team own at the discipline level, before any specific tooling?**


The platform team owns the relationship between the engineering organization and its production infrastructure. The platform team owns the discipline of treating platform work as product work. The platform team owns the cognitive load that would otherwise be distributed across every stream-aligned team.


**What does it expose?**


It exposes a product. The product surface is the IDP. The IDP exposes scaffolders, catalog, deployment commands, dashboards, runbook templates, scorecards. The exposed surface is much smaller than what is owned.


**What does it refuse to own, and how does it make the refusal visible?**


It refuses to own per-service business logic, per-team customization, per-service alert definitions, language-version upgrades inside services. It makes the refusal visible through documents like Sam Reyes's three-page memo and through the three-road categorization (paved, sanctioned, forbidden). Visibility is what makes the refusal cooperative rather than obstructionist.


These three questions will recur at the end of every Part. They are the through-line.


## 2.7 Exercises


### Concept Check


**Q1.** Distinguish paved road, sanctioned road, and forbidden road precisely. Give one example of each that a platform team at a 100-engineer fintech might publish.


Hint
The categories are defined by the platform team's support model, not by the technology itself.


**Answer:** A paved road is the platform team's recommended approach, fully supported with scaffolders, automation, and on-call coverage for the underlying infrastructure. A sanctioned road is an approach the platform team has reviewed and finds acceptable, but does not invest in fully. A forbidden road is an approach the platform team explicitly blocks because it produces organizational harm if any individual team uses it.


For a 100-engineer fintech in 2026:


- **Paved road**: HTTP services in Go on Kubernetes, deployed via ArgoCD, observed via OpenTelemetry to Honeycomb, secrets in Vault, on-call via PagerDuty. The platform team maintains the scaffolder, the deployment templates, the observability defaults, and is paged when the underlying infrastructure fails.
- **Sanctioned road**: long-running batch jobs on Kubernetes CronJobs with custom resource requests. The platform team will help with major incidents and provides minimal templates, but the team running batch jobs owns its own runbooks and the cost-tuning of its workloads.
- **Forbidden road**: any production service that handles customer financial data without going through the platform's encryption-at-rest pipeline and audit logging. The platform team blocks the deployment if the service doesn't pass the compliance check, regardless of how the service team would prefer to handle the data.


The distinction is about the platform team's support model and the organizational consequences, not about the technology. A given technology (say, Redis) might be on the paved road for caching, on the sanctioned road for queueing, and on the forbidden road for persistent customer-identifying data.


---


**Q2.** A platform team at a 200-engineer e-commerce company is considering whether to build an IDP on Backstage or buy one through Port. The platform team is three engineers. The company has 60 services, mostly HTTP, on Kubernetes. They have one year before their leadership expects to see significant velocity gains. Give a defensible recommendation with reasoning.


Hint
Apply the three-dimension framework: engineering capacity, customization needs, time horizon.


**Answer:** The recommendation is to buy through Port for the first year, with a re-evaluation in year two.


The reasoning across the three dimensions:


**Engineering capacity.** Three platform engineers cannot sustain a Backstage build without significantly crowding out their other responsibilities. A typical Backstage build at this scale takes 4 to 6 engineer-months to reach a useful baseline, then 0.5 to 1 engineer-equivalent ongoing. That is roughly half the team's capacity. The opportunity cost includes everything else the platform team would otherwise do in year one: observability consolidation, on-call rotation health, security baselines. The platform team would emerge from year one with a Backstage instance and a backlog of unaddressed platform work elsewhere.


**Customization needs.** A 200-engineer e-commerce company with 60 services, mostly HTTP on Kubernetes, fits the common patterns that managed IDP products serve well. There is no compliance specificity (the way a healthcare or trading firm would have) that pushes the customization need beyond what Port can accommodate. Buying does not constrain the team in a way that matters for this organization.


**Time horizon.** One year is the leadership expectation. Port can deliver visible value in weeks. Backstage cannot. The political economy favors buying because the platform team needs to prove value before requesting expansion. A platform team that emerges from year one with no visible product loses the conversation about year two.


The re-evaluation in year two is critical. By then, the platform team will have learned what the organization actually needs from an IDP, may have grown in headcount, and will have the credibility to make a larger investment. The question to ask in year two is: are we hitting customization limits with Port? Are we paying enough for Port that owning the equivalent in Backstage would be cheaper? Has the team grown enough to sustain a Backstage build? If two of three answers are yes, migrate. Otherwise, stay on Port.


This is the disciplined version of the build-vs-buy decision: explicit trade-offs, an explicit re-evaluation point, and an awareness that the answer depends on the organization's specific situation, not on ideology.


---


**Q3.** State two characteristics of a scorecard that drives behavior and two characteristics of a scorecard that is information-free. Explain why each characteristic matters.


Hint
Think about what makes a measurement actionable.


**Answer:** Two characteristics of a scorecard that drives behavior:


1. **It measures things the team that owns the service cares about.** "Does this service have a documented SLO?" is a question the owning team has a stake in answering. They feel the cost of not having an SLO when they get paged at 3 AM without a clear sense of whether the incident was actually serious. A scorecard that maps onto the team's own experience drives change because the change is in the team's interest.
2. **It has clear, unambiguous definitions.** "Does the service have a runbook?" is unambiguous: a file exists at a specified path with specified sections, or it doesn't. "Is the service well-documented?" is ambiguous and produces argument rather than action. Clear definitions matter because every ambiguity is an opportunity for the team to argue with the score rather than improve the service.


Two characteristics of a scorecard that is information-free:


1. **It measures things the platform team cares about but the owning team doesn't.** "Does the Dockerfile use multi-stage builds?" is a question the owning team has no stake in. Whether they pass or fail, nothing changes for them. They will treat the score as bureaucratic noise. The platform team will be frustrated that the score isn't moving. The scorecard generates friction without driving change.
2. **Its thresholds are universally pass or universally fail.** If every service is "green" on a criterion, the criterion is not differentiating between healthier and less healthy services. If every service is "red," the criterion is unrealistic. In either case, the score gives leadership no signal about where to focus attention.


The deeper point is that a scorecard is a tool for shifting attention. It works when it shifts attention to where attention can produce change. It fails when it shifts attention to where attention is wasted.


---


**Q4.** Sam Reyes's three-road document at Currents was less than a page. Defend why a longer document might be worse, not better.


Hint
Think about how documents are actually read by stream-aligned engineers.


**Answer:** A platform-team document that is less than a page gets read. A platform-team document that is 15 pages gets skimmed once, then never opened again. The medium constrains the message.


A short three-road document forces the platform team to make decisions. They cannot list every possible technology with every possible nuance. They have to choose: what are the three or four paved roads, the five or six sanctioned roads, the small set of forbidden roads. The act of choosing produces clarity. The act of writing a 15-page document produces the illusion of clarity by exhaustively cataloging without prioritizing.


A long document also signals the wrong thing about the platform team's discipline. If the paved-road section is 10 pages, it is no longer a paved road; it is a thicket. The whole point of paving is to make the choices few and obvious. A long paved-road section says "we did not have the discipline to choose."


A long forbidden-road section is also a warning sign. A long list of forbidden things suggests the platform team has slid into central-IT mode, where the role is gate-keeping rather than enabling. The short forbidden list is the principled list: the small set of things that produce real organizational harm. Everything else should be sanctioned (with appropriate guardrails) rather than forbidden.


The brevity also helps the document survive. A one-page document can be re-read quarterly and updated easily. A 15-page document calcifies. Updates require coordinating across many sections. Eventually the document is out of date and everyone knows it. The short document stays current.


The lesson generalizes beyond the three-road document. Platform-team documents should be as short as the topic allows. When a platform-team document grows past a few pages, ask whether the growth reflects real complexity or accumulated cruft. Usually it is the latter.


---


**Q5.** An engineering manager at Currents tells Sam: "I appreciate the IDP, but my team is going to keep using our existing GitHub Actions workflow for deployment because they already know it. Don't take it personally." Sam considers three responses. (a) Insist that all teams must use the IDP. (b) Accept the team's choice and move on. (c) Use this as a signal to investigate. Which is the right response and why?


Hint
What is the team telling Sam about the IDP, if Sam is willing to hear it?


**Answer:** The right response is (c), use this as a signal to investigate.


Response (a), insisting all teams must use the IDP, treats the IDP as a mandate rather than a product. A platform team that mandates adoption has stopped treating developers as customers. The team will comply if pushed, but they will resent the platform team, route around it where possible, and reduce their engagement at the margins. The IDP wins the policy battle and loses the trust war.


Response (b), accepting the team's choice and moving on, abandons the platform team's product responsibility. The team is telling Sam that the IDP is not the easiest path for them. If Sam shrugs, the IDP's adoption stagnates. Other teams notice that going around the IDP is tolerated, and the cycle accelerates.


Response (c), investigating, takes the team's choice as data. The investigation asks: what does the team's existing GitHub Actions workflow do that the IDP doesn't? Are there features the IDP is missing? Is the IDP harder to onboard onto than the team's familiar workflow? Is there a friction in the IDP that the team has hit but not articulated?


The investigation produces one of three outcomes:


1. The team has a real need the IDP doesn't serve, and the IDP needs to be improved. Sam adds the gap to the roadmap.
2. The IDP serves the need but is hard to discover or use, and the documentation/onboarding needs to be improved. Sam fixes the discoverability.
3. The team's workflow is genuinely fine and there is no compelling reason to migrate. Sam recognizes this as a legitimate sanctioned-road outcome and updates the three-road document. The team is not on the paved road; they are on a sanctioned road, and the support model is appropriate to that choice.


In all three outcomes, the platform team learns. The team that pushed back is treated as a customer giving feedback rather than as a recalcitrant violator of policy. The IDP improves or the boundary between paved and sanctioned roads is clarified. The trust war is preserved.


This is the operational expression of "developers as customers." When customers don't use the product, the product team investigates. They don't mandate.


### Application Problems


**Q1.** You are tasked with designing the scorecard system for a new IDP at a 100-engineer SaaS company. The leadership wants to use the scorecards to "drive service quality up." Design a scorecard with 5 criteria. For each, state the criterion, the unambiguous definition, who can act on a failing score, and how the score becomes visible to that person. Justify why your five criteria are the right ones.


Hint
The criteria should measure things that the owning team has a stake in, with clear definitions, and visibility to the people who can act.


**Answer:** A scorecard with five criteria for a 100-engineer SaaS company:


**Criterion 1: SLO defined.** Does this service have a documented Service Level Objective with at least one SLI and a target?


- *Definition*: a file exists at `service-meta/slo.yaml` with the schema `[{sli: &#x3C;name>, target: &#x3C;value>, window: &#x3C;window>}]`. At least one entry. The SLO is non-zero (target > 0%, window > 0). This is unambiguous and can be verified by file inspection.
- *Who can act*: the service-owning team, specifically the tech lead.
- *Visibility*: the score appears on the team's IDP dashboard, the team's Slack channel weekly digest, and the engineering manager's monthly review.
- *Why*: SLOs are the foundation of operational discipline. A service without one is operating blind. The owning team has direct interest because they are the ones being paged.


**Criterion 2: Runbook exists.** Does this service have a runbook with the standard sections?


- *Definition*: a file exists at `service-meta/runbook.md` with sections "What this service does," "How to deploy," "How to roll back," "Common failure modes," "Who to escalate to." Each section has at least 50 words of content.
- *Who can act*: the service-owning team.
- *Visibility*: same as above.
- *Why*: when an incident strikes, the runbook is what gets the on-call engineer from paged to action. A service without a runbook is an incident waiting to be 3x longer than necessary.


**Criterion 3: On-call rotation defined.** Is there a documented on-call rotation with at least two engineers and a paging tool integration?


- *Definition*: PagerDuty (or equivalent) has a rotation for this service with at least two members, and the IDP's service-catalog entry points to that rotation.
- *Who can act*: the service-owning team's manager (the manager owns staffing decisions).
- *Visibility*: the score appears in the manager's monthly review and is flagged when a service goes from rotation-defined to undefined.
- *Why*: an unrotated service is a service whose incidents go to whoever happened to write the last commit. That is not on-call; that is hostage-taking.


**Criterion 4: Dependencies current.** Are all the service's top-level dependencies on a version released in the last 12 months?


- *Definition*: parse the lock file. For each top-level dependency, look up the release date of the version pinned. Compute the median age. The criterion passes if the median age is under 12 months and no top-level dependency has a critical CVE.
- *Who can act*: the service-owning team.
- *Visibility*: weekly Slack digest with the specific dependencies that are out of date.
- *Why*: stale dependencies accumulate security risk and compatibility risk. The criterion focuses on top-level (not transitive) dependencies because that is what the team can act on directly. The 12-month threshold is forgiving enough that compliance is realistic, while still preventing services from drifting into years of staleness.


**Criterion 5: Cost attribution.** Is this service tagged with its owning team and is its cost reportable to FinOps?


- *Definition*: the cloud resources used by this service have the `team` tag set to a valid team identifier from the company's team-registry. The platform team's FinOps integration reports monthly cost for this service.
- *Who can act*: the service-owning team's tech lead (for tagging) and the manager (for cost decisions).
- *Visibility*: monthly cost report to the team and manager.
- *Why*: cost attribution is the foundation of FinOps (Chapter 24). A service without tagging is contributing to a cloud bill that no team is accountable for. Over time this is one of the larger sources of waste.


**Why these five together.** The criteria cover the four operational responsibilities every service should have (reliability via SLO, incident-response via runbook, on-call via rotation, security via dependency hygiene) plus the financial responsibility (cost attribution). They are mutually independent: passing one doesn't make another easier or harder. They are all the team's responsibility, not the platform team's. And they are all measurable without ambiguity.


The criteria deliberately exclude things the platform team might wish the team did (specific code patterns, specific frameworks, specific deployment strategies). Those are not the owning team's stake; they are the platform team's preference, and putting them on the scorecard would be a misuse of the tool.


---


**Q2.** You are advising a platform team that has been operating for two years. They have a Backstage instance with 30 plugins, half of which are stale (broken, or referencing tools the company no longer uses). The catalog has 200 services listed, but only 60 are actively updated. The engineering organization mostly ignores Backstage. The platform team is demoralized. They are considering "starting over" with a clean Backstage instance or migrating to Port. What would you recommend, and why?


Hint
The technology is not the disease. What is the disease?


**Answer:** Neither starting over with Backstage nor migrating to Port will fix the underlying problem. The technology choice is not the disease. The disease is the absence of sunset discipline.


The recommendation is a three-part program, executed in the existing Backstage instance:


**Part 1: Sunset everything that isn't load-bearing.** Spend a sprint auditing the 30 plugins. Identify which ones are actively used by stream-aligned engineers (not the platform team, the actual users). The audit method: instrument the plugins to log usage, watch for a month. Plugins with zero usage from outside the platform team go on the sunset list. Plugins that are broken go on the sunset list. After two weeks of warning, they are removed. The 30 plugins are likely to shrink to 8 or 10.


Do the same for the catalog. The 140 services that aren't actively updated either need to be archived or need their owners brought back into engagement. The audit identifies which is which. Services owned by teams that no longer exist get archived (the team's services move to the closest current team or to a "legacy" bucket explicitly marked as such). Services owned by current teams who have just stopped updating them get a conversation with the team, where the team either re-engages or the service moves to the legacy bucket.


After this, the Backstage instance has 60 services, 8 plugins, and is no longer a graveyard. The platform team has rebuilt their own clarity about what they are maintaining.


**Part 2: Re-establish the discipline of integration over feature addition.** The reason Backstage instances grow stale is that the platform team adds features faster than they integrate them with what stream-aligned engineers actually do. The cure is to invert this: every plugin in the Backstage instance must be tied to a specific user task that engineers actually perform. If a plugin doesn't have an answer to "what task does this serve," it doesn't belong. New plugins get added only when there is a documented user need that the existing surface cannot meet.


**Part 3: Publish the sunset policy.** Stream-aligned engineers should know that Backstage is a curated surface. A plugin can be added; it can also be removed. Engineers who depend on a plugin in production workflows should know to flag this dependence, so that sunset doesn't surprise them. The policy makes the discipline durable past the initial cleanup.


**Why not Port?** Migrating to Port would replace the broken Backstage instance with a clean Port instance. Within 18 months, without sunset discipline, the Port instance would degenerate the same way. The technology change is not what's needed; the discipline change is. Spending six months migrating is six months not fixing the underlying problem.


**When to consider Port (later, not now)?** If after the cleanup the platform team finds that maintaining Backstage's Node.js application is itself the bottleneck (not the discipline question, but the operational burden), then the build-vs-buy conversation is appropriate. But run that conversation cleanly, with the Backstage instance in a healthy state, not in panic mode after the discipline collapsed.


The deeper lesson is that platform technology choices are usually downstream of platform discipline. Fixing the discipline is the leverage point. The technology choice becomes clearer once the discipline is in place.


---


**Q3.** You are designing the first scaffolder for an IDP at a 50-person startup. The scaffolder is supposed to produce a new HTTP service in Go. List the artifacts the scaffolder should produce, the choices it should make for the engineer, and the choices it should leave to the engineer. Justify each choice.


Hint
A good scaffolder makes 90% of the decisions and surfaces the remaining 10% explicitly.


**Answer:** The scaffolder should produce the following artifacts:


- A Go module with `go.mod`, a `main.go` containing the HTTP server skeleton, and a `handlers/` package with one example handler.
- A `Dockerfile` using a multi-stage build with a minimal final image.
- A `Helm chart` in `deploy/helm/` with `Chart.yaml`, `values.yaml`, and templates for `Deployment`, `Service`, `ConfigMap`, and `HorizontalPodAutoscaler`.
- A `.github/workflows/ci.yml` (or equivalent) defining test, lint, build, and deploy stages.
- An `service-meta/slo.yaml` with a placeholder SLO (the engineer fills it in but the schema is laid out).
- An `service-meta/runbook.md` with the standard runbook sections (the engineer fills in the content).
- A `README.md` with the service's purpose and how to develop locally.
- An `OpenTelemetry` initialization snippet in `main.go` that ships traces, metrics, and logs to the platform's observability backend with the right service-name configuration.
- A `Vault` integration snippet in `main.go` that reads secrets from the platform's Vault deployment.
- An `Argo CD Application` manifest in `deploy/argocd/` that registers the service with the platform's GitOps workflow.


The scaffolder should make these choices for the engineer:


- *Go version*: the platform's currently-supported version (probably `1.22` or `1.23` in 2026). This is a paved-road decision; the engineer doesn't choose.
- *Logging library*: the platform's standard library (probably `zerolog` or `slog`). The platform standardizes for log-parsing consistency.
- *HTTP framework or stdlib*: probably stdlib `net/http` with Chi as a router. The decision should be the platform's standard.
- *Observability instrumentation*: OpenTelemetry with the platform's exporters configured. The engineer doesn't choose how to instrument; the scaffolder does it.
- *Container base image*: the platform's standard minimal base image with security scanning.
- *Resource requests and limits*: sensible defaults that work for a small service. The engineer can tune later.
- *Kubernetes probes*: liveness, readiness, and startup probes configured against the service's `/health` endpoint.


The scaffolder should leave these choices to the engineer:


- *The service's name and what it does*. This is the only essential thing the engineer needs to choose at scaffolding time.
- *The handlers and business logic*. The scaffolder produces a skeleton; the actual service is the engineer's work.
- *The SLO target*. The scaffolder lays out the schema with a placeholder target like `latency_p99_ms: 500`. The engineer must replace this with a real target before the service is considered production-ready.
- *The dependencies on other services*. The engineer adds these as the service is built.
- *The runbook content*. The structure is laid out; the content is the engineer's.


The justification across choices: the scaffolder absorbs decisions where there is a paved-road answer, exposes choices where the engineer's context matters, and surfaces required engineer work (SLO target, runbook content) so it doesn't get forgotten. The Go version, logging library, base image, observability instrumentation, and Kubernetes probe pattern are all platform-standard. The service's purpose, business logic, SLO target, and runbook content are the engineer's responsibility because the platform doesn't know what the service is for.


The discipline here is that a scaffolder is not a code generator. It is a way of expressing the paved road in concrete code. Every artifact the scaffolder produces represents a platform-team decision that the engineer doesn't have to re-make.


### Think Deeper


**Q1.** Argue either side of the following claim: "An IDP is only worth building once the engineering organization has more than 50 engineers."


**Discussion:** The claim has a kernel of truth. Below 50 engineers, the engineering organization usually has enough informal communication that the IDP's value proposition (a stable interface across many tools) is weaker. Each engineer can ask a colleague how to deploy something. Each tool can be learned individually because there are few of them. The integration value is low.


Above 50 engineers, the integration value compounds. New hires can't shadow every existing engineer. The tools accumulate. Cross-team communication can't substitute for a single stable surface. The IDP becomes valuable.


So the claim is roughly correct about where IDPs pay for themselves. The honest refinement is that the threshold is a soft cloud, not a sharp line. A 30-engineer organization with high turnover, frequent on-boarding, and a complex tool surface might benefit from an IDP. A 70-engineer organization that is mostly stable and has a few well-understood tools might not.


The deeper point is that the IDP is not the goal. The goal is reducing cognitive load and providing a stable interface across changing tools. Whether the IDP is the right way to achieve that depends on whether the alternative (informal communication, well-documented playbooks, fewer tools) is working. An organization where the alternative is failing should have an IDP; an organization where the alternative is working shouldn't bother.


A subtler claim is that even small organizations benefit from the *discipline* of IDP thinking, even without a Backstage instance. Treating platform work as product work, treating engineers as customers, maintaining a three-road catalog, running scorecards: these practices are valuable at any scale. The instance is the artifact; the discipline is the value. Small organizations can have the discipline without the instance.


---


**Q2.** What is the relationship between an IDP and the "platform-as-product" idea from Chapter 1? Is one the consequence of the other, or are they independent?


**Discussion:** The platform-as-product idea is the upstream discipline. The IDP is the downstream artifact.


A platform team can hold the platform-as-product mindset without producing an IDP. They can build excellent scaffolders, maintain great documentation, run a paved-road catalog, treat engineers as customers, all without ever calling the result an "IDP" or putting a Backstage instance in front of it. The product can be a collection of well-curated tools and documents.


Conversely, an organization can build an IDP without holding the platform-as-product mindset. The result is the IDP graveyard: a Backstage instance with features the platform team wanted, ignored by engineers, dying slowly. The technology is in place; the discipline is not.


The IDP makes the platform-as-product idea more visible and more leveraged. A unified product surface is easier to point at, to measure adoption against, to iterate on. The IDP is to platform-as-product roughly what a website is to a SaaS company: the visible artifact of a strategic posture.


The relationship is asymmetric. Platform-as-product is necessary for an IDP to succeed. An IDP is sufficient (but not necessary) for platform-as-product to be visible. Teams that get the discipline right but skip the IDP are fine. Teams that build the IDP without the discipline are not.


When advising a platform team that wants to build an IDP, the first question to ask is not "Backstage or Port?" The first question is "do you have the platform-as-product discipline in place?" If yes, the IDP will succeed regardless of technology. If no, the IDP will fail regardless of technology.


---


**Q3.** Imagine the IDP product space in 2030. What changes by then?


**Discussion:** Predictions over five years are humility-inducing, but three trends are visible enough to project.


**AI agents will own more of the IDP's operational surface.** In 2026, the IDP is a portal that engineers click. In 2030, the IDP is more likely a portal that engineers click *or* a conversational interface that engineers prompt. The agent reads the catalog, reads the scorecards, reads the documentation, and can answer "deploy this service to staging" or "find me the team that owns this." The portal does not disappear, but it shares the surface with agentic interaction. Chapter 23 examines the boundaries.


**Service-catalog data models will converge.** In 2026, every IDP product has its own catalog schema. By 2030, the schemas converge enough that a service description in one product is portable to another. The convergence is driven by the same forces that produced the OpenTelemetry schema: vendor lock-in is unattractive, and the value is in the integrations, not in the data model. By 2030, the catalog data is open-spec; the differentiation is in the integration depth.


**Scorecards become more dynamic and more behavior-shaping.** In 2026, scorecards are static (a service has or hasn't met criteria). By 2030, scorecards are dynamic (the criteria themselves adapt to the organization's state). A service's expected reliability is benchmarked against similar services; a service's expected cost is benchmarked against similar workloads; the scorecard adapts as the organization's baseline improves. This shift makes scorecards more useful and also more politically charged.


A fourth possibility, less certain: the IDP product space consolidates. The dozen products of 2026 (Backstage, Port, OpsLevel, Cortex, Roadie, Humanitec, qovery, and others) may shrink to four or five by 2030, with the consolidation driven by enterprise procurement preferences. Backstage will remain as the open-source standard; one or two commercial products will dominate the managed-IDP market; the rest will either be acquired or fade.


Any of these predictions could be wrong. The general principle is more durable: platform engineering as a discipline will persist, and the artifacts it produces will continue to evolve. The IDP of 2030 will look as different from the IDP of 2026 as the IDP of 2026 looks from the Backstage instance of 2018. The discipline survives the artifacts.


## Chapter Summary


This chapter introduced the three-road model (paved, sanctioned, forbidden) as the platform team's vocabulary for the choices it offers stream-aligned teams. It defined the Internal Developer Platform as the unified product surface that exposes the platform team's capabilities. It surveyed the 2026 IDP product ecosystem (Backstage, Port, OpsLevel, Cortex, Roadie) and gave a three-dimension framework for the build-vs-buy decision (engineering capacity, customization needs, time horizon). It identified the three discipline practices that distinguish successful IDPs from the IDP graveyard: the IDP is the easiest path, scorecards drive behavior, and sunset discipline keeps the surface lean.


Sam Reyes's story at Currents grounded the abstract material. Her three-road document, her quarterly friction-shadowing exercise, and her sunset policy are the small operational behaviors that turn a platform team into a platform-team-as-product-team.


The Platform Discipline Check for Part I closed the chapter: the platform team owns the relationship between the engineering organization and its production infrastructure, exposes a product surface (the IDP), and refuses to own per-service customization, with the refusal made visible through documents and category systems.


The next Part begins. Chapter 3 descends into the kernel. Containers, namespaces, cgroups, the OCI specification, what actually happens when `docker run` executes. The chapter is foundational for everything that follows in Part II (the container ecosystem, Kubernetes as operating system, the Kubernetes alternatives) and connects forward to Chapter 8's treatment of Cilium and eBPF, which operate at the same kernel layer the containers depend on. The platform-engineering discipline from Part I now meets the production substrate it runs on.

© Socratopia — socratopia.app← PreviousWhat Is Platform Engineering? Team Topologies and the Discipline FrameNext →Containers from First Principles•*Of Sam's three small habits — the three-roads doc, quarterly friction-shadowing, the sunset policy — which one would you actually try in your team next week?

Download FreeSocratopia · No reading required · No language barrier