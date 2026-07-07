# Chapter 1: The "Must Exist" Filter: Why You Want to Make a Game vs Why You Should Make THIS Game


There is a developer reading this book right now who has had the same conversation seven times in the past three years. Someone asks what they are working on; they answer with a different game each time. Sidescroller. Roguelike. Card battler. Cozy life simulator. Each one excited them for two months and then quietly stopped. None shipped. None will.


What is different about the eighth conversation? Not the developer's skill (they have spent three years getting better). Not the engine (they have used three). Not the time available (they have had nights and weekends throughout). The thing that has not been examined, in seven previous tries, is the question that runs underneath every project they pick: why this one?


My subject here is that question — the difference between wanting to be a person who makes games and needing a specific game to exist. The first is a feeling about yourself. The second is a claim about the world. Indie projects fail or succeed on which one is driving the project. Most projects are driven by the first feeling and last about four months. Some projects are driven by the second claim and last twenty-four.


You are going to design a filter for that second claim, apply it to a candidate idea, and use it across the rest of this book. The filter is also the question you will ask again at Chapter 20, after launch, about whether to do this all again. So we are going to be careful about it.


### A note on the numbers in this book


Throughout the book you will encounter specific empirical ranges — productive hours per year, Wishlist-to-sale conversion percentages, demo conversion targets, "rebuild estimates are 1.5-3x optimistic," and so on. These are *working ranges* drawn from analyst reports (VG Insights, Gamalytic), published indie postmortems, and accumulated indie-community experience. They are not strict academic findings, and the underlying distributions are usually wide and noisy. Treat the numbers as order-of-magnitude calibration, not as binding inputs to financial models or contractual decisions. When a number drives a real-world choice (your runway, your launch budget, your hiring), verify it against current data for your specific situation before committing.


### A note on Alex's resources


The running example developer in this book — Alex — has six months of saved sabbatical, a day-job to fall back on, an initial 2,000 USD contractor budget that expands to roughly 3,000 USD once localization is decided in Chapter 15, and no caregiving obligations. That places Alex closer to the *resourced* end of the indie spectrum than to the typical aspiring indie. The framework still applies for readers without that runway, but the calibration tightens: smaller contractor budgets (or none), shorter sabbaticals or none, longer total project windows (3-4 years instead of 2), harder choices about which channels to invest in. Chapter 4 §4.4 names solo-with-contract as the default even at lower contractor spend; Chapter 12 covers stranger-test channels for isolated developers; Chapter 14's exercise Q3 walks through the day-job indie's compressed pre-launch period; Chapter 20 §20.3 returns to this honestly. If your situation is tighter than Alex's, read those specific passages with extra weight — they're the load-bearing accommodations.


## 1.1 The Identity Trap


Most indie projects begin with an identity statement that disguises itself as a project statement.


The identity statement sounds like: "I want to make indie games." Or: "I have always wanted to be a game developer." Or, more honest in its phrasing but still identity-driven: "I just want to ship something." These statements are about who you are and who you want to become. They are not statements about what game must exist in the world.


The project statement sounds different: "There is a small puzzle game in which the rules of the puzzle change every time you solve one. I have not seen anyone make exactly this game. I want to play it. To play it, I have to make it." That is a claim about a missing object in the world. It is also, not coincidentally, a statement that survives a four-month motivation crisis. The identity statement does not, because at month four, you stop being excited about being a person who is making indie games, and you start being a person who is suffering through a project. There is no longer any payoff in the identity, because the identity has already been claimed (you *are* making indie games, see, here you are). There must be a payoff in the project itself.


Here is the trap: the identity statement and the project statement are often indistinguishable to the person making them at the moment of project selection. The identity statement borrows the language of the project statement because the project statement is what the surrounding culture rewards. A developer in the grip of identity-driven project selection will say "this game must exist" with complete sincerity. The filter we are going to build is about distinguishing them from outside, because the developer cannot reliably distinguish them from inside.


Three years of "Sidescroller / Roguelike / Card battler / Cozy life simulator" is what identity-driven project selection looks like in practice. Each project was genuinely exciting at the moment of selection. Each project's excitement was not actually about *that* project: it was about being someone who was working on a new exciting thing. When the newness ran out, so did the project.


### Common Misconception


The misconception is that the cure for identity-driven selection is stricter commitment ("I will not let myself quit"). This is wrong; stricter commitment to an identity-driven project produces a longer painful project that still does not ship. The cure is at the selection layer, not the commitment layer: pick a project whose existence is genuinely needed, and the commitment problem becomes much smaller. Almost every later chapter describes a moment where you will be tempted to quit; the only durable defense is having picked a project whose existence in the world outweighs your day-to-day energy about it.


## 1.2 The Four-Question Filter


The filter has four questions. They are not magic and they are not original. What is original is using them *together*, at project selection time, before commitment, with honesty enforced by writing each answer down for an imaginary friend who you respect and who is allowed to disagree.


### Definition: The Must-Exist Filter


The must-exist filter is a four-question check, applied to a candidate game project before commitment, that distinguishes a project worth committing to from a project that is only the latest manifestation of an identity statement. The four questions are:


1. **The naming question**: Can you describe this game in one paragraph such that, six months from now, you could send the paragraph to yourself and recognize the project? If you cannot pin the game down precisely enough that future-you could re-encounter it, the project is not yet a project; it is a vibe.
2. **The absence question**: Is there a game that already exists which is close enough to your idea that, if you played it, you would feel "yes, this is the thing I wanted"? If yes, your idea may not need to be made; play that game. If no, name what specifically is missing.
3. **The two-year question**: Can you imagine this project still mattering to you in two years, when you are tired, when nothing has launched, when nobody knows you are making it? Picture yourself in the kitchen at 2 a.m. in month 18, debating whether to keep going. Does the imagined future-you keep going because of who they want to be (identity), or because the game still needs to exist (project)?
4. **The handoff question**: If, before you began, someone offered to make this exact game for you, ship it for free, and let you play it tomorrow, would you accept the offer? If you would accept eagerly, the project's value to you is the *playing*, not the *making*. This is fine, but you do not need to spend two years to play a game; you need to play someone else's. If you would hesitate, what specifically would you lose by handing it off? That thing you would lose is the actual core of why you are making the project, and you should design the project around that thing, not the thing you were going to make.


Three of four is borderline; four of four is a candidate worth scoping in Chapter 2. Fewer than three is a project that will not survive the slog.


The questions are deliberately uncomfortable. They are designed to disagree with identity-driven selection. If they feel inert when you ask them, you are probably asking them about a project you have already committed to in your head; that is fine, but you are not actually using the filter; you are confirming a decision you have already made. The filter is for the moment *before* commitment, and it requires the willingness to walk away. If you cannot walk away from a candidate project, the filter cannot help you, and you will have to learn the lesson the long way, at month four.


## 1.3 A Worked Application: The Spine Project


For the rest of this book we are going to follow a hypothetical solo indie developer through a 24-month project from idea to 30 days after launch. We will call this developer Alex. Alex is not modeled on any specific real indie developer. Alex is a composite illustrating decisions that thousands of indie developers face. When the book says "Alex did X," it means the developer in our running example took action X; there is no implied claim about any real person.


Alex has been making games for three years. They have done game jams (about six of them, two finished). They work full-time at a non-game software job. They have saved enough to take a six-month sabbatical if they need to, but they do not want to use the sabbatical until they have something to ship. They want to know whether to commit to a real indie project, and if so, what.


Alex has three candidate ideas:


- **Candidate A**: A roguelike deck builder with a setting based on early-20th-century traveling circus performers. Alex finds this fun to imagine. They have made roguelike prototypes before.
- **Candidate B**: A small puzzle game where each puzzle's rules change after you solve it: solving a puzzle teaches the game new rules. The puzzle space gets stranger over time. Alex has the prototype of one puzzle running on their laptop and thinks about the design while walking around town.
- **Candidate C**: A short narrative game about a long-distance friendship that takes place entirely through ephemeral chat messages. Alex thinks this would be moving but has never written a narrative game.


Let us apply the filter to each, honestly.


**Candidate A**: One-paragraph description (Q1): yes, Alex can write it: deck-builder mechanics, circus aesthetic, six character classes, run length ~45 minutes. Absence (Q2): partial; there are several roguelike deck builders with strong themes (the genre is dense), and a player who wanted "roguelike deck builder with thematic depth" already has options. Two years (Q3): Alex's honest answer is that they think they would be tired of this at month 8; the theme alone is not enough to sustain it. Handoff (Q4): Alex would accept the handoff eagerly; they want to *play* a great roguelike, not necessarily make one. Score: 1.5 of 4. Reject.


**Candidate B**: One-paragraph description (Q1): yes, sharper than A: "puzzles that rewrite their own rules as you solve them, escalating into a small ontology of puzzles where solving early ones changes what later ones even are." Absence (Q2): yes; Alex has searched, played, and asked, and the closest existing games either have rules-change as a one-time gimmick or as a tool but not as the core. Two years (Q3): Alex pictures themselves in the kitchen at 2 a.m. in month 18, and yes, this one keeps them going; they keep thinking about new puzzle ideas in the shower; the design space is large enough to remain interesting. Handoff (Q4): Alex hesitates strongly. If someone else made this game and shipped it tomorrow, Alex would play it once, like it, and then immediately want to make their own puzzle-rule-shifting game, because the appeal is in the *designing*, not the playing. What Alex would lose by handing it off is the ongoing design work — which is exactly the activity that fills the kitchen at 2 a.m. Score: 4 of 4. Strong candidate.


**Candidate C**: One-paragraph description (Q1): Alex tries to write it and finds it does not pin down; the description keeps coming out as a description of a feeling, not a game. Absence (Q2): yes; this narrative form is rare. Two years (Q3): Alex thinks honestly and admits they would not be able to sustain this; narrative writing for two years is not something they have shown they can do. Handoff (Q4): Alex would accept the handoff; they want to play this, not write it for two years. Score: 1.5 of 4. Reject — though Alex notes that the *theme* is genuinely interesting and that if they ever became a person who writes narrative games, this might come back. For now, reject.


Alex commits to Candidate B. Through the rest of this book, Candidate B is the spine project.


What just happened: Alex did not pick the most exciting candidate. They picked the candidate that survived the filter. The most exciting candidate at the moment of selection was A (deck builders are fun and Alex has done well at prototypes); the most resonant was C (the theme was moving); the one that survived was B (it cleared all four questions). The candidates that did not survive are not bad ideas; they are not yet projects. Alex may make Candidate C in five years after they have learned to write. They may never make Candidate A. That is fine. The filter does not say a candidate is bad; it says it is not yet ready to commit to. Most identity-driven project selection skips the filter and commits anyway.


## 1.4 What the Postcard View Doesn't Show


The public version of "how I picked my indie project" almost never sounds like the filter. It sounds like a story: "I was at a coffee shop and the idea just hit me." "I had wanted to make this since I was 14." "My friend said something offhand and I knew." These stories are not lies. They are postcard views: the moment of inspiration, photographed from outside, with the messy three years of prior rejected projects cropped out.


The Stardew Valley story (a developer making a farming game for four-plus years solo and shipping a phenomenon) is the standard reference example. What the public Stardew Valley narrative shows is the moment of conviction. What it does not show — and could not, because the developer himself probably could not describe it from inside — is the years of failed projects that preceded it, the projects that were quietly abandoned, the filter (formal or informal) that this idea passed and others did not. The narrative the public sees is the narrative of the survivor, told from after the success. It is not a recipe.


This is why a public success story is a *bad* template for your project selection. The public stories systematically omit the filter step, because the filter step is invisible from outside and uninteresting to retell. What is interesting to retell is the moment of conviction. So the indie literature is dense with "I just knew" stories and thin on "here is the filter I applied to seven candidates and rejected six." The second story is the one you need; you almost never hear it.


The same problem applies to every indie success you might be tempted to model your selection on. Hades, Hollow Knight, Celeste, Among Us, Vampire Survivors — each has a fascinating origin story, and none of them tell you anything reliable about how to pick a project. They tell you what worked once for a developer who already had a filter (often implicit) that worked, applied to a context that no longer exists.


The honest reference is not the famous shipped game. The honest reference is the seven projects in three years that never shipped: yours, your friends', the ones in the forum threads where people post their abandoned WIPs. Those are the data points. Those are the cases the filter is for.


## 1.5 Decided vs Defaulted


The Defaulted path — what most indies do — looks like this. A new game idea arrives. The arrival is exciting. Within two weeks, the developer has a prototype running and a working title and a few people they have told. The commitment has happened by the time anyone (including the developer) has asked whether this is the right project. The first four months go well, because new projects always do. Then the energy drains, and the developer either pushes through into a project that does not actually need to exist, or quietly drifts to the next exciting idea. Repeat across years.


The Decided path looks like this. A new idea arrives. The developer notices that the arrival is exciting, and treats the excitement as data (interesting) rather than as a decision (committed). They name the idea precisely enough to write it down. They sit with it for a few weeks, without committing. They apply the four-question filter, in writing, honestly, including the handoff question. They are willing to reject the idea. If it survives the filter, they commit deliberately, naming what specifically they are committing to and what specifically they are giving up by committing. If it does not survive, they wait for the next idea, knowing that "no project right now" is a valid state, and that committing to the wrong project will cost them a year of opportunity to commit to a right one.


Defaulted is fast and feels productive. Decided is slow and feels uncomfortably restrained. The right framing is that Defaulted is paying for its speed with the next project after this one, and the one after that, because the unselected projects use up the years that the selected project should have used. Decided pays the cost upfront, in the discomfort of *not yet committing*, and then collects the savings across the actual project lifetime.


This is the chapter's load-bearing claim. We will come back to it at Chapter 20, when Alex finishes the spine project and considers a second project, and Decided vs Defaulted recurs in different form.


## 1.X Exercises


Exercises in this book are judgment exercises. They reward thinking the situation through more than they reward typing fast. Treat them like the questions a senior collaborator would ask you over coffee — open-ended, specific to your project, designed to expose where your thinking is thinnest.


### Concept Check


**Q1.** In one sentence, name the difference between an identity statement and a project statement as defined in this chapter.


Hint
The two statements answer different questions. What is each one *about*?


**Answer:** An identity statement is about who you want to be (a person who makes games); a project statement is about a specific game that needs to exist in the world. The first does not survive a motivation crisis because the identity has already been claimed by working on the project at all; the second can survive because the project's existence in the world remains the reward.


**Q2.** Name the four questions of the must-exist filter, in order.


Hint
They are: naming, absence, two-year, handoff. What does each one actually ask?


**Answer:** (1) Naming: can you describe the game in one paragraph precisely enough that future-you would recognize it? (2) Absence: does a close-enough game already exist that would satisfy you as a player, or is something specific missing? (3) Two-year: at month 18, tired and unlaunched, would future-you still be working because the game needs to exist, or only because of identity? (4) Handoff: if someone offered to make and ship this game for you tomorrow, would you accept eagerly, or hesitate because the making is the point?


**Q3.** Why is "stricter commitment to an identity-driven project" the wrong cure for identity-driven project selection?


Hint
The problem is not at the commitment layer.


**Answer:** Stricter commitment treats the symptom (project abandonment) instead of the cause (project mis-selection). It produces a longer, more painful project that still does not ship, because the underlying issue is that the project does not justify its own continuation. The cure is upstream, at the selection layer: pick a project that does not need to be enforced because its existence is genuinely needed. The commitment problem then becomes much smaller.


### Application Problems


**Q1.** Apply the filter to Alex's Candidate A (the circus deck builder) and Candidate C (the long-distance-friendship narrative game). Identify, for each, the *single* question that did the most work to reject the candidate, and explain why that question was decisive.


Hint
For each candidate, walk through the four answers and ask: which "no" carried the most weight? Was it the same question for both?


**Answer:**


For Candidate A (circus deck builder), the decisive question was Q4 (handoff). Alex would accept the handoff eagerly: they want to play a great roguelike, not necessarily make one. The Q1 (naming) and Q2 (absence) answers were not catastrophic by themselves (Alex could describe the game and the absence was partial, not zero); Q3 (two-year) was a weaker no than Q4. Q4 was decisive because it revealed that the project's value was in the playing, not the making; a two-year solo project that exists to produce something you wanted to play is structurally unstable. The work of making the game is months 4 through 18, in which the playing payoff is zero; if the playing is the point, those months have no fuel.


For Candidate C (narrative game), the decisive question was Q1 (naming). Alex could not pin the project down: the description kept coming out as a feeling, not a game. The other questions also voted no (Q3 explicitly, Q4 implicitly), but Q1 was decisive because failure at Q1 means the project does not yet *exist as a project*; it is not yet at the stage where the other questions are even applicable. Q3 and Q4 then reinforced the no, but the diagnostic was at Q1: the project was a feeling looking for a form, not a form looking for execution.


What this shows: the filter does not always reject for the same reason. Each candidate fails at the point where its specific identity disguise is weakest. The exercise of identifying *which* question did the work is part of how the filter teaches you what you are actually responding to.


**Q2.** Suppose Alex's friend Sam reads about Alex's filter and says: "This is overthinking. Successful indies just start making games. They don't sit around applying four-question rubrics." Construct the strongest version of Sam's argument, then construct the strongest reply that does not dismiss Sam.


Hint
Sam has a real point: deliberation can be a procrastination mode in disguise. The reply has to accept the point without conceding the case.


**Answer:**


Sam's strongest argument: many indie projects begin with informal intuition that is functionally equivalent to the filter: a developer who has been thinking about a project for a year already knows the answers to all four questions; making them write the answers down is bureaucratic overhead. Worse, requiring the filter as a formal step risks producing a new failure mode: developers who *never start* because no candidate ever survives a rigorous-enough filter. The publicly successful indies are biased toward people who acted, not toward people who deliberated.


The reply: Sam is right that experienced developers often have the filter answers implicitly, and the filter for them is a confirmation step, not a discovery step. The filter is for the developers (a clear majority of would-be indies) who do not have the implicit answers, typically because their selection history is short or their previous attempts have not yet given them a calibrated intuition about what works. For those developers, *not* writing the answers down means using identity excitement as a proxy for project viability, which is exactly the failure mode I am trying to interrupt. The risk Sam describes (deliberation-as-procrastination) is real but addressable: the filter is a one-time check, not a recurring gate; if you cannot answer the questions about a candidate after a few weeks of honest thought, the candidate is not the right one, and your move is not "wait longer" but "look at the next candidate." The point of the filter is not perfection of selection; it is escape from the seven-projects-in-three-years pattern. Even an imperfect filter wins by a large margin against unfiltered selection.


Note that Sam's argument depends on assuming that "successful indies just start making games" is a representative description of how successful indies actually selected projects. It is not. It is a representative description of how they retold the selection story afterward (see §1.4). Sam is misreading survivor-bias data as causal recommendation.


**Q3.** Alex commits to Candidate B (the puzzle game). In month 2, Alex meets another developer who is making a deck-building roguelike about traveling circus performers. The other developer's version looks fun, and Alex feels a spike of envy and a temptation to switch to Candidate A. Apply the filter retroactively to explain why this temptation is a false signal, *and* describe a specific case in which it would not be a false signal.


Hint
The filter is about candidate projects at selection time. Envy at month 2 is a different signal. But is it always wrong?


**Answer:**


The false-signal case: Alex's spike of envy in month 2 is identity-driven. Alex sees another developer doing something concretely (which feels real) while Alex is in the early-middle slog of their own project (which currently feels abstract). The other developer's project triggers the same identity hunger that initially made Candidate A attractive; the filter already established that Candidate A's payoff for Alex was in the *playing*, not the making. The envy is about the visible existence of a working project that resembles a project Alex wanted to play. The right response is to add the other developer's game to a wishlist (Alex can play it when it ships), notice the identity signal, and return to the puzzle work. Quitting Candidate B to switch to Candidate A would be re-running the seven-projects-in-three-years pattern that the filter was designed to prevent.


The genuine-signal case: the envy would be a real signal — not a false one — if Alex's experience working on Candidate B has produced specific information that breaks one of the filter answers retroactively. For instance, suppose Alex has been working on Candidate B for two months and has discovered, while building the puzzle prototypes, that the rule-changing mechanic does not actually generate the depth Alex assumed. Each puzzle's rule change feels arbitrary instead of inevitable. Alex has tried three variations, and the design problem keeps recurring. In that case, Q2 of the filter (the absence question: is something specifically missing?) has been answered new: the specific missing thing Alex named at selection time may not actually be designable into a satisfying game. That is genuine new information, and the right move is *not* to switch to Candidate A on envy, but to re-run the filter on the current state of Candidate B and on whatever new candidates are now active, possibly including a project entirely different from A.


The distinction matters because the false signal arrives often (any time another visible project is doing well) and the genuine signal arrives rarely (when working on the project itself produces information that changes the answers). Treating them the same is how indies cycle through projects forever.


**Q4.** A reader argues that the four-question filter is just a more formal version of "make sure you're really committed before you start." Identify what the filter actually adds beyond this folk-wisdom version.


Hint
"Be really committed" tells you *that* you should commit. The filter tells you something else.


**Answer:**


The folk-wisdom version ("make sure you're really committed before you start") tells you that commitment is required. It does not tell you what to commit *to*, and it does not give you any leverage on the distinction between identity-driven commitment (which feels like commitment but fails at month four) and project-driven commitment (which actually survives).


The filter adds three things the folk-wisdom version does not have:


1. **A discrimination test for kind of commitment.** Q4 (handoff) is the discriminator: it splits commitments into "I am committed because I want to play this" (identity-via-product) and "I am committed because the making is the work I want to be doing" (project-driven). The folk version cannot distinguish these because they both feel like commitment.


2. **A pinned-down object.** Q1 (naming) forces the candidate from a vibe into a paragraph. Folk wisdom does not require this; you can be "really committed" to a project that does not yet exist as a project, and that is exactly the state most identity-driven indies are in.


3. **A futureward check.** Q3 (two years) imports future-you into the present decision. Folk wisdom is about your current state of conviction; the filter checks whether the conviction has a structural reason to last. Many identity-driven projects have completely sincere current conviction and zero structural reason to last; folk wisdom does not catch this.


So the filter is not a more formal "be committed"; it is a different question. Folk wisdom asks how much; the filter asks of what, in what way, and why it will still answer the same in two years. The difference is precisely the difference between projects that ship and projects that do not.


### Think Deeper


**Q1.** I'm arguing that public success stories ("I was at a coffee shop and the idea just hit me") are systematically misleading about how to pick a project. If that is true, what kind of public record *would* be useful, and why does it not exist in the indie literature?


**Discussion:** A useful record would be paired data: structured retrospectives from developers who applied an explicit selection process and can describe the *unselected* projects — "here is a project I almost did, and here is the question that flagged it as wrong before I committed." This shows the criterion working in rejected cases, not only accepted ones. The published indie record is dominated by single-data-point success stories, uninformative about selection because the selection step is invisible from a successful outcome.


Three reasons the structured retrospective does not exist, reinforcing each other. The economics: stories about projects that did not get made do not draw audiences, so even developers who could write them have no incentive to. Retrospective bias: memory reconstructs decisions as more coherent than they were, and by the time anyone wants the story, the original messy data is gone. Community taboo: saying "I rejected idea X for these reasons" reads as a put-down of anyone currently making something like X, so developers self-censor.


This explains why this textbook exists. It is filling a gap the indie literature structurally cannot fill, because its publication incentives select against the content that would actually help.


**Q2.** Consider a project you are currently working on, or one you are considering starting. Apply the four-question filter honestly, in writing, treating yourself as the developer Alex did in §1.3. What was the answer to the question that most surprised you? What does that surprise tell you about whether you have been treating this candidate as a project or as an identity statement?


**Discussion:** A self-diagnosis the book cannot do for you. Four patterns by which question surprised you.


Q4 (handoff): you would accept eagerly, and did not realize until you imagined it concretely. The project's appeal is the playing, not the making — dangerous in a two-year solo project. Either redesign around what you would *not* hand off, or don't make this; play someone else's similar game.


Q3 (two-year): you can picture future-you not making it. Honest but uncomfortable. Do not commit; come back in two months and watch whether the project stays alive in your thoughts (positive) or quietly fades (decisive).


Q1 (naming): the project keeps coming out as a feeling. Pre-project stage; keep thinking. A real project pins down within weeks if it is going to.


No surprise: either you have done the filter implicitly (rare), or you already committed in your head and are confirming, not checking. The honest test: apply the filter to the candidate you rejected last time. If it now scores as well as the current one, you were narrating, not running it. Don't narrate.


**Q3.** Suppose two readers of this chapter apply the filter to the same candidate idea. Reader 1's candidate passes 4 of 4. Reader 2's candidate passes 2 of 4. The candidate is *the same game idea*, described identically. What does the divergence tell you, and what should each reader do with it?


**Discussion:** The divergence tells you the filter is not about the *idea* in the abstract; it is about whether the idea is the right project for *this developer*. All four questions carry the developer into them. The same idea can be a good project for one developer and a bad one for another because they differ on what they want to do for two years, what they have played, what skills they have, and what their identity statement is. This is structural.


Reader 1 takes 4-of-4 as a green light and proceeds to Chapter 2 (scoping) — passing the filter is necessary but not sufficient, since many good ideas die at scoping.


Reader 2 looks at *which* questions failed. If failures concentrate on Q4, the candidate is probably a playing target, not a making target. Otherwise: reject; the filter is doing its job.


The common wrong inference is that subjectivity makes the filter useless. The filter is subjective in the way that "is this the right project for this person" is subjective; the subjectivity is precisely what is being measured. An objective filter would measure something other than fit, and fit is what determines whether the project ships.


## Chapter Summary


Indie projects survive or fail on the kind of commitment driving them. Identity-driven commitment ("I want to be a person who makes games") does not survive the four-month crisis; project-driven commitment ("this specific game must exist") does, because the work pays back the goal even when the developer is tired.


The must-exist filter applies four questions before commitment: name (can you pin the project down), absence (is something specifically missing), two-year (does future-you keep going), handoff (would you eagerly accept if someone made it for you). Three of four is borderline; fewer is usually identity disguised as project. Alex applied the filter to three candidates and committed to Candidate B (the rule-shifting puzzle game) — the spine project for the rest of the book. The survivor-bias antidote: public success stories are misleading about selection because the filter step is invisible from a successful outcome.


We will see the filter again. Chapter 2 takes Candidate B and applies calibrated scoping: the next failure mode, where projects that survived selection die anyway because their scope was wrong. The selection-vs-scoping distinction matters: a well-selected project that is badly scoped does not ship either. Chapter 20 returns to the filter, applied again, when Alex finishes the spine project and considers whether to do this again; at which point Alex has much better information about what a good answer to each question looks like in their own case. The filter is therefore not a one-time tool; it is a tool you get better at using over a career, and the first use is where you are now.

© Socratopia — socratopia.appNext →Your First Idea Is Too Big: Calibrated Scoping•*Alex used the filter to drop two candidates and commit to the rule-shifting puzzle game that becomes the spine of the rest of the book. Got a candidate of your own you want to run through name, absence, two-year, and handoff together? Write the answers down like you owe them to a friend who is allowed to disagree.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: Your First Idea Is Too Big: Calibrated Scoping


Alex has committed to Candidate B, the rule-shifting puzzle game. The selection problem is closed. We are now at month 0, week 3. Alex sits at the kitchen table and writes a one-page feature list for the project.


The list has 47 items. There are 12 puzzle types, with 8 rule-transformation operators. There is a narrative frame with three branching paths. There is a soundtrack of 22 tracks. There is a level editor for community puzzles. There is an achievement system. There is a daily challenge. There is a hint system that learns the player's solving style. There is a metacognitive progression layer where solving puzzles unlocks meta-puzzles about your own solving history.


Alex reads the list, feels excited, and underlines the items they are most excited about. They underline 39 of the 47.


This is the moment, in month 0, week 3, that the project's scope has just been decided. Not by Alex, but by the absence of any forcing function that would make Alex decide. By default, the scope is the union of everything Alex finds exciting, and the union of everything you find exciting is always too big to ship. Always.


My subject here is that default and the work of replacing it with a deliberate scope. The work is hard not because the math is hard (the math is grade-school subtraction) but because the discipline is hard: the discipline of choosing a smaller version of your project not because you have to, but because the smaller version is the version that ships, and the unshipped version is just a forever-WIP.


We are going to do honest math on what one person can finish in 12 months. We are going to identify the cut list. We are going to draw the distinction between small and thin. By the end, Alex's 47-item list will be a 9-item list, and the 9-item version will be a better game than the 47-item version, because the 9-item version will exist.


## 2.1 The Math That Nobody Does


Time math is the first discipline of indie scoping. It is also the discipline indies refuse to do, because doing it produces uncomfortable answers. Let us do it anyway.


A solo indie developer working full-time on a project (no day job, full eight hours per day on the project, five days per week) has roughly 2,000 productive hours per year. That number assumes no sick days, no vacation, no admin overhead, and no day-job-equivalent friction. In practice, most full-time solo indies achieve 1,200 to 1,500 productive hours of *project work* per year. The rest goes to email, support, taxes, business admin, marketing setup, illness, fatigue, life.


A solo indie developer with a day job has roughly 200 to 400 productive hours per year of project work. That assumes two to four nights per week of 2 to 3 hours each, plus occasional weekend sessions. The variance is large because day-job demands, partner and family commitments, and energy after work all vary. Most day-job indies overestimate this number by a factor of two when they start.


A 12-month project, full-time, is therefore about 1,400 hours of work. A 12-month project, day-job-side, is about 300 hours of work. These numbers should be written down. Most indies have a vague sense that "12 months should be enough"; the vague sense has no relation to the actual hour count.


Now the harder math. How many hours is a typical small commercial indie game? Honest answer: 1,500 to 4,000 hours, depending on the genre and on what counts as "small." A narrative-first short story game can come in around 1,500. A small roguelike with substantial content can require 3,000. A puzzle game with 100 puzzles and a polish layer can require 2,500. A 2D platformer with 30 levels and decent juice can require 3,000. A pixel-art RPG of 6-hour length can easily require 5,000 to 8,000.


The implications of those two pieces of math are blunt. A full-time solo indie can ship one small game per year, *if* they have already calibrated and they pick a small scope. A day-job indie can ship one small game in three to five years, *if* they have calibrated and picked a small scope. The two-year solo indie project everyone seems to be making is in fact a two-year project only because the scope is being held to about half of what the developer originally imagined; the original imagined scope was a five-year project. Almost nobody knows this, because the only data on it is from finished games, where the original scope has already been forgotten and replaced by the as-shipped scope.


These numbers are not edicts. They are the bare arithmetic of how hour counts work. If your numbers are different, you can run yours. The point is to run *some* numbers, in writing, against your actual project scope, before you commit. Indies who do not run the numbers commit to projects that are physically impossible to finish given their available hours, and then they spend two years discovering this empirically, project by project.


### Common Misconception


The misconception is that working harder solves a scope problem. Productive solo dev is not bottlenecked on typing speed; it is bottlenecked on design decisions per day, bug-hunting per week, and the energy budget per month. Past about 6 hours of high-quality work per day, returns drop sharply and burnout accelerates: you can put in 12 hours and get the work of 7. You cannot bend the scope-vs-time relation by effort; you can only bend it by cutting scope.


## 2.2 Calibrated Scoping


Calibrated scoping means picking a scope that has a defensible relationship to your actual hour budget, with a margin for surprises, and that produces a coherent product. The word "calibrated" matters: it is not "small" in the abstract, it is small *relative to what you can actually do*. A scope appropriate for a full-time experienced solo dev is way too large for a first-time day-job indie. Calibration is per developer.


### Definition: Calibrated Scoping


Calibrated scoping is the act of choosing a project scope such that the projected hour requirement, after multiplication by a contingency factor of 1.5 to 2.0, fits within the developer's realistic hour budget for the planned project window. The contingency factor accounts for unanticipated work, scope discovery during development, and the empirical observation that solo indie projects consistently overrun their initial estimates.


A worked sketch for Alex: Alex has a day job and intends to use a 6-month sabbatical at month 12. So for months 1 through 12, Alex has roughly 300 hours of project work (day-job mode). For months 13 through 18 (sabbatical), Alex has roughly 800 hours. Project total: 1,100 hours, give or take. With a 1.5 contingency factor on the work side, Alex can plan a project whose unbiased estimate is 700 hours. A 1,100-hour project would require a 2.0 contingency factor and would still be tight. A 1,500-hour project does not fit. Alex's 47-item list, conservatively estimated, is a 3,000-hour project. It does not fit. It needs to be cut by a factor of four.


This is the moment of pain. Cutting your project by a factor of four feels like cutting the soul out of it. It feels like making a worse game. The reframing that helps: you are not cutting the project; you are picking which version of the project will exist. The 47-item version will not exist. The 9-item version will. The 9-item version is therefore strictly better than the 47-item version, because the 47-item version's quality is zero (it is unbuilt) and the 9-item version's quality is whatever you can make of nine items. You are not making the project smaller; you are making the project *real*.


## 2.3 The Cut List


The cut list is the practical tool of calibrated scoping. It is a document that lives next to your feature list throughout the project. Every feature has a row. Every row has three columns: **core** (the feature is part of the minimum coherent game), **wishlist** (the feature would be nice and you will add it if you have spare time), and **cut** (the feature is not in this game).


The discipline of the cut list is that it forces you to make explicit decisions. The default is *not* "I haven't decided yet"; the default is "cut." A feature is core only if you can defend why removing it makes the game incoherent. A feature is wishlist only if you can name what you would specifically cut from core to make time for it. Everything else is cut.


For Alex's project, the cut-list discipline runs roughly like this:


- *12 puzzle types*: Of these, only the 3 that demonstrate the rule-shifting mechanic at distinct depths are core. The other 9 are cut. (If 3 is not enough to support 6 hours of play, the game is not the rule-shifting puzzle game; it is something larger that Alex cannot afford. Better to ship the 3-type version honestly than to fail at the 12-type version.)
- *Narrative frame with three branching paths*: Cut. The game's value is the puzzle design, not the narrative. The branching paths add narrative work without adding to the puzzle work. They go.
- *Soundtrack of 22 tracks*: Cut. Replace with 4 to 6 tracks, licensed or commissioned in batch from a single composer with a fixed budget. The 22-track ambition is musical pride, not game requirement.
- *Level editor*: Cut. Level editors triple the QA workload by giving the player infinite ways to break the game. Level editors also signal a "we can't keep making content, so let the community make it" plan, which usually backfires because community content is sparse without a giant player base.
- *Achievement system*: Wishlist. Steam achievement integration is a few days of work, but only if the rest of the game is shipping; the day's work spent on achievements is the day's work *not* spent on puzzle 11. If puzzles 1-10 are done and there is calendar room, do this. Otherwise cut.
- *Daily challenge*: Cut. Maintains a server commitment Alex cannot afford post-launch.
- *Adaptive hint system that learns player solving style*: Cut. The hint system is core, but "learns the player's style" is a research-grade feature that would consume the entire project budget by itself. The core hint system is static: each puzzle has three tiers of hint, hand-written. Hand-written hints with three tiers are excellent and finite.
- *Metacognitive progression layer*: Cut. Beautiful idea. Not in this game. Maybe in a sequel after this game ships.


Alex's 47-item list resolves to: 3 puzzle types covering rule-shifting at increasing depth, 30 to 60 hand-designed puzzles, 4 to 6 music tracks, a static hint system, a clean menu, Steam achievement integration as wishlist, no level editor, no narrative branching, no metacognitive layer. This is a 9-item list. It is also a coherent game.


Calibrated scope is the 9-item list. The 9-item list fits within the hour budget with margin. The 47-item list does not fit, and the 47-item version of the project would consume Alex's two years and ship at zero percent done.


This is the cut-list discipline. It is the most painful step in early project work. It is also the step that most reliably distinguishes projects that ship from projects that do not.


## 2.4 Small vs Thin


There is a counter-failure to scope-cutting, which is to cut scope so aggressively that the resulting game has no meat on its bones. This is *thin*, and it is distinct from *small*. Small and thin look similar from the outside (both are short, both have a small feature set) but they feel completely different to play.


### Definition: Small vs Thin


A *small* game is one that has a focused set of features, each developed to a satisfying depth. A *thin* game is one whose feature set is reduced beyond the point at which the remaining features are fun. A small game is a complete experience; a thin game is a sketch.


In plain language: small is when you cut the side characters and leave the protagonist; thin is when you cut the protagonist's personality and ship a stick figure. Both are short; only one is a game.


The diagnostic for the difference is to ask: of the features that remain, is each one developed enough that it carries the player for the time the player spends on it? Alex's 3-puzzle-type game can be a great game if each type has 10 to 20 well-designed puzzles. Alex's 3-puzzle-type game can be thin if each type has 3 puzzles and the player runs out in 20 minutes. The same 3-type structure can produce either, depending on the depth of each feature.


The cut-list discipline therefore has a second pass. After you have made the cuts that fit your hour budget, you re-examine: does the remaining feature set support enough depth to be fun? If not, you have not yet cut enough scope from the *width* of the game (number of features) to leave room for *depth* (development of remaining features). Go back to the cut list and remove another feature.


For Alex, the math is: 30 to 60 puzzles divided across 3 types yields 10 to 20 puzzles per type, which is on the edge of enough but not generous. A more conservative cut would be 2 puzzle types with 25 puzzles each, which leaves more depth per type at the cost of slightly less variety. Whether to cut to 3 with less depth or 2 with more depth is the kind of decision the cut-list discipline is designed to force into explicit consideration before the project is built.


## 2.5 What the Postcard View Doesn't Show


The published narrative of indie game development is dominated by stories of how much a single developer can do. Stardew Valley solo for four-plus years. Dwarf Fortress for two decades. Cave Story solo for five years. The narrative impression you absorb from reading the literature is that solo indies routinely produce enormous projects, and that you should not feel that your project is too big.


What the narrative does not show is what was *not* in those projects. Most of the published solo-indie successes are content-dense in one or two dimensions and feature-sparse in every other dimension. The successful long-term solo projects are usually focused obsessively on one thing — Stardew Valley on farming sim depth, Dwarf Fortress on simulation density, Cave Story on level and boss craft — with nearly everything else absent or minimal. They look like enormous projects because the focused dimension is enormous; they are not enormous *across the board*.


The narrative also does not show the projects that died from scope overrun. For every famously enormous solo project that shipped, there are hundreds that started equally enormous and never shipped. Those projects do not get postmortems; nobody writes about them; they are invisible. The published record is therefore biased toward solo projects that survived their ambition. Reading the published record and concluding "solo indies can ship anything they want" is reading the surviving cases as if they were the general case.


A more honest reference point: ask any indie community where developers congregate (Discord servers, forums, in-person meetups) how many of them have a half-finished project sitting on a hard drive that they have not touched in two years. The answer is "most of them." The half-finished project is the median outcome of indie ambition, not the shipped game. The published record does not reflect this because half-finished projects do not get blog posts written about them.


This is the survivor-bias antidote applied to scope. The famous indies' enormous scope ambitions are not a model. The unfinished hard-drive projects are the model — and the only way out of being one is calibrated scoping at the start.


My closing framing: cutting features feels harsh ("I'm killing my best ideas"), but the alternative — the un-cut 47-item version — kills all of them at once by ensuring the project never ships. The cut list is choosing which subset of ideas to give the gift of existence. Quarterly re-examination catches the scope that has crept in (Chapter 6).


## 2.6 Decided vs Defaulted


The Defaulted path on scope is to skip the math. The feature list is whatever the developer found exciting; the hour budget is assumed sufficient; the contingency factor is absent. Months 1-3 feel productive because all early work is design work, which compresses well. Months 4-8 reveal the gap between scope and time, by which point the cut list would have to retroactively remove finished work. The developer either shrinks scope under duress (cutting work they have already built) or extends the timeline indefinitely; the project becomes a multi-year affair that may or may not ship.


The Decided path is the cut list as a written document with the contingency factor applied against an honest hour budget, examined before commitment. Features are explicitly classified core / wishlist / cut, with cut as the default for anything that has not earned its way to core. The Decided path also writes the *projected* cumulative cost of all core items before commitment, so the developer can see whether the scope fits the budget on paper before fitting it in reality.


Defaulted feels generous to the design ("I'll figure out which to drop later"). Decided feels harsh upfront and saves the year of grinding on a scope that was never going to fit. Most aspiring indies do Defaulted because the discipline of the cut list at week 3 feels like artificial constraint on creative work; the structural cost arrives at month 8 and is paid in the rest of the project.


## 2.X Exercises


### Concept Check


**Q1.** What is the contingency factor in calibrated scoping, what range do I recommend, and why is it not optional?


Hint
The factor is a multiplier on the estimated work. The reason it is needed is empirical.


**Answer:** The contingency factor is a multiplier (1.5 to 2.0) applied to the unbiased work estimate when comparing it to available hours. It is not optional because solo indie projects consistently overrun initial estimates — from work invisible at planning time (integration, bug-fixes, design rework, scope discovery within features) and from systematic over-optimism about task durations. A project whose unbiased estimate exactly matches available hours almost certainly will not ship in the planned window. A project whose contingency-corrected estimate matches available hours has a reasonable chance.


**Q2.** Define the difference between a *small* game and a *thin* game in your own words. Give a concrete example for each.


Hint
The difference is about depth of remaining features, not width.


**Answer:** A small game has a tight focus and few features, each developed to satisfying depth. A thin game has the same tight focus and few features, but each one is so underdeveloped that the game feels like a sketch rather than a finished work. Width is similar; depth differs.


Concrete examples: A small game might be a puzzle game with one mechanic and 40 hand-designed puzzles that explore that mechanic from many angles, plus a clean menu and one music track. The mechanic is fully explored; the puzzles are well-crafted; the experience is short but complete. A thin game might be a puzzle game with one mechanic and 8 puzzles, no music, placeholder menu art, and a half-finished hint system. The puzzles do not explore the mechanic in depth, the player runs out in 15 minutes feeling unsatisfied, and the absence of supporting polish makes the experience feel unfinished. The difference is that a small game ends and you wish there was more; a thin game ends and you feel cheated.


**Q3.** Why is the 9-item version of Alex's project "strictly better" than the 47-item version?


Hint
The argument is about what counts as the alternative.


**Answer:** Because the 47-item version's quality is zero — it does not exist and will not, given Alex's hour budget. The 9-item version's quality is whatever Alex can make of nine items, which is a positive number. The comparison is between an unbuilt project and a buildable project, not between two different finished projects. Phrased differently: the 9-item version is not the *smaller* version of the 47-item project; it is the *only* version of the project Alex will be able to make. The 47-item version is a fantasy and does not deserve to be treated as a comparison case.


### Application Problems


**Q1.** Re-do Alex's hour math for a different developer: a full-time indie with no day job, who has shipped one small game previously and is planning a second project lasting 18 months. What hour budget should they use, and how does the appropriate scope differ from Alex's case?


Hint
Use the numbers given above for full-time indies; apply them, then apply the contingency factor.


**Answer:** A full-time solo indie achieves 1,200 to 1,500 productive project hours per year. Over 18 months, that is 1,800 to 2,250 hours. With a 1.5 contingency factor, the unbiased project estimate should be 1,200 to 1,500 hours. With a 2.0 contingency factor (more conservative, recommended for a developer whose previous project may have been small enough that their calibration is still uncertain), the unbiased project estimate should be 900 to 1,125 hours.


This is substantially more scope than Alex has access to (Alex's 1,100 hours allowed a 700-hour unbiased project). The full-time indie can support a meaningfully larger game: perhaps 5 puzzle types instead of 3; 80 to 100 puzzles instead of 30 to 60; a richer hint system; perhaps a Steam Workshop integration if the game type supports it. They could also support a fully different genre: a small roguelike with substantial content, or a 4-hour narrative-driven 2D platformer.


Critical caveat: the calibration warning still applies. A developer whose first project was a 6-month game-jam-scale project should *not* use the full 1,500-hour second-project budget on a single ambitious scope; they should use it on a more conservative scope and bank the slack against the overrun they are statistically likely to encounter. Calibration improves across projects, but slowly, and never to perfection. The full-time second-time indie should still write a cut list and still resist the temptation to use the entire hour budget on width.


**Q2.** Advance the spine project: Alex has completed the cut list and has a 9-item scope. Three months into development (month 3), Alex realizes the 3-puzzle-type design is producing fewer compelling puzzles than expected because two of the three types overlap mechanically more than predicted. Alex considers three responses: (a) add a fourth puzzle type to recover variety, (b) cut one of the overlapping types and double down on the remaining two, (c) push through with the original three types and accept that the puzzle space is smaller than hoped. Walk through the calibrated-scoping analysis for each, and recommend a response.


Hint
The right response depends on what the realization tells you about the cut-list assumptions.


**Answer:**


Response (a) — add a fourth puzzle type. This is the temptation, and it is the wrong response. Adding scope at month 3 because a problem emerged is the canonical scope-creep failure mode (Chapter 6 will return to this). The hour math has not changed; the budget is still what it was. Adding a fourth puzzle type means spending hours on it that come out of *some other core feature*, which will then be underdeveloped. Alex has not earned the extra hours; they are not floating around uncommitted. Response (a) trades a known scope problem for an unknown scope problem at the cost of project coherence.


Response (b) — cut to two types, double down on each. This is the response that respects the cut-list discipline. Alex has discovered, via real implementation, that the assumption "3 types provides enough variety" was wrong because two of the types overlap. The honest move is to update the cut list with the new information: cut the overlapping type into the surviving better type's design space, and use the recovered hours to expand the depth of the two remaining types. The result is a game with 2 puzzle types, each more deeply developed — closer to the *small* rather than *thin* end of §2.4. The variety claim that the cut to 2 types loses is partly recovered because the better-developed types can support more puzzle variation within themselves. Recommended.


Response (c) — push through unchanged. This is the conservative-looking response that is actually wrong. The realization at month 3 is *new information*; it is information that the original cut list did not have. Refusing to update the cut list on new information is not discipline; it is rigidity. The result of response (c) is a game with 3 puzzle types where 2 of them overlap mechanically and feel redundant to the player. The redundancy is a perceived-quality problem (Chapter 10 will address this) and is worse than 2 clean types in a smaller game.


Recommendation: response (b). The cut-list discipline is not "never change scope after the cut list is written"; it is "make every change to scope explicit, in writing, with reasoning, against the same hour budget." Response (b) does this; response (a) does not (it adds work without adding hours); response (c) does not update on real evidence.


**Q3.** A reader argues: "Calibrated scoping is fine in theory, but solo indies cannot accurately estimate hours for tasks they have never done. The contingency factor is just acknowledging that the estimation is hopeless. Why not abandon estimation entirely and use the simpler rule 'finish a thing every six months no matter what state it is in'?"


Hint
The reader's claim about estimation accuracy is partly right. The conclusion does not follow from the premise.


**Answer:** The reader's premise is partly correct: solo indies are bad at estimating hours for novel tasks, and the contingency factor is a partial admission of that. But the reader's conclusion is wrong, and the failure of estimation accuracy is not an argument for abandoning estimation.


Why estimation still has value despite its inaccuracy: it forces explicit confrontation with the *order of magnitude* of the project. A solo indie who runs the hour math and arrives at 3,000 hours for a 1,100-hour budget has not estimated to the hour, but they have learned that their scope is about three times too big — and this rough finding is robust to even quite poor estimation accuracy. The math does not need to be precise to do the work of revealing scope mismatch. A factor of two or three is plenty to make a different decision.


Why the alternative rule "finish a thing every six months" is worse: it abandons the question of *what to finish*. The rule says, in effect, "ship the version of the project that exists at six months, whatever that is." This produces unfinished-feeling shipped games (the version at six months will have whatever was easy to build first plus nothing else, in arbitrary configuration). It also breaks the relationship between scope and ambition: every project becomes the same size regardless of what the project needed. Some games genuinely need 1,000 hours; some genuinely need 2,500. A timer-based rule erases this.


A better synthesis: do imperfect estimation, apply a generous contingency factor, accept that the result is approximate to within a factor of about 1.5, and use it for the order-of-magnitude question (is my scope wildly off the rails?) rather than for fine planning. Re-estimate every three months as real data accumulates from doing the work. The estimation accuracy improves over the project; the calibration improves over a career. Neither will ever be precise. Neither needs to be precise to be load-bearing on scope decisions.


The reader's frustration with imprecise estimation is understandable, but the cure they propose is worse than the disease.


**Q4. (Spine-project)** Alex now considers wishlist items. The current wishlist is: Steam achievements, Steam Workshop integration for community puzzles, a "puzzle of the week" web hub. Apply the rules of the cut list to each wishlist item, and decide whether each remains wishlist, gets promoted to core, or gets demoted to cut.


Hint
The rule was: wishlist items can be added only if a core item finishes early; promotion requires reasoning, not just preference.


**Answer:**


*Steam achievements*: Remain wishlist. Steam achievements are a few days of work, provide modest player engagement, and are technically easy to add late in development. They do not add server commitment. The rule says they can be added if puzzle 30 ships ahead of schedule; that is a defensible "if." Keep on wishlist.


*Steam Workshop integration for community puzzles*: Demote to cut. Workshop integration depends on the level editor that was already cut in §2.3. Even if a basic editor were re-added, Workshop integration adds substantial ongoing maintenance (moderation, community management, server costs) that Alex cannot afford post-launch. The wishlist label is dishonest here because the realistic path to actually adding this feature in Alex's hour budget is implausible. The honest move is cut, not wishlist. (Wishlist items should be items you would *actually* add if there were time; if there is no realistic path, they are cut and should be labeled cut.)


*Puzzle of the week web hub*: Demote to cut. A web hub requires a server, an ongoing hosting commitment, content updates after launch (someone has to make the weekly puzzle), and infrastructure work that has nothing to do with the game design. Each of these is independently a project. The web hub is a different project pretending to be a wishlist item. Cut.


The lesson: wishlist is not a place to put aspirational features that you "might" do. Wishlist is for features that you *will* do if a core item ships early. Aspirational features go on the cut list, where they belong, and where they can be honestly resurrected after the current project ships if they still feel relevant — as the seed of a different project, not as overflow on this one.


### Think Deeper


**Q1.** Consider the claim that the cut-list discipline is the most reliable distinguisher between projects that ship and projects that do not. Is this claim consistent with the existence of famous indies who shipped enormous projects (Stardew Valley, Dwarf Fortress, Cave Story)? Or do those cases falsify the claim?


**Discussion:** A survivorship-bias question disguised as a counterexample question. The falsifying framing treats Stardew, Dwarf Fortress, and Cave Story as a representative sample of indie projects, which they are not. Among solo indies who attempted enormous projects, the vast majority did not ship; the survivors are visible and the failures invisible. That visibility does not change the underlying base rate. The cut-list discipline drastically improves your odds against that base rate. The famous cases are extreme tail events you cannot reproduce by intention; the cut-list discipline produces median outcomes you *can* reproduce by intention. Picking your strategy to match the tail is a category error.


Even the famous enormous-scope indies had specific supporting traits — extreme focus on a single dimension, willingness to ship in alpha for many years, a community funding the work, or obsessive temperament. Most aspiring indies have none of those; aspiring to the outcome without the underlying conditions is the canonical setup for the unshipped hard-drive project.


The claim survives. The cut-list discipline is the reliable distinguisher *on average*. Outliers exist; they are not the case to plan for.


**Q2.** Reflect on your own current or planned project. What is your feature list? Roughly how many items? Do an honest first pass at a cut list: which items are core, which are wishlist, which would honestly be cut? What does the result tell you about your scope versus your hour budget?


**Discussion:** A self-diagnosis only you can do. Two patterns to watch.


First, most readers' first-pass *core* list is still too big. A feature feels essential because removing it breaks a beloved imagined experience, but the cumulative hour cost of "all of these are core" is several times the budget. The honest second-pass move: put each core item against the budget and ask, if I had to remove half this list and still ship, which half would I cut? The half you would cut is the actual wishlist; the half you would keep is the actual core.


Second, readers list features at vastly different granularities. "Combat system" is one item; "main menu" is one item. Re-list at task granularity (enemy AI, weapons, damage feedback, balancing, animations, audio cues) and re-tally hours. Most discover their core list, granulated, has twice as many tasks as they thought.


If even your minimum coherent core does not fit the hour budget — this is the discovery I want you to make, before you commit. Your options: increase the budget (extend the window, quit your day job earlier), reduce scope further (the version you want may be a future-you project), or look for a different filter-pass candidate from Chapter 1. Uncomfortable, but better to discover it in week 3 than month 8.


**Q3.** I recommend a contingency factor of 1.5 to 2.0. Some methodologies in software engineering recommend factors of 3 or higher. Why pick a lower factor than software engineering generally does, and what would be the case for using a higher factor in indie game development specifically?


**Discussion:** Why I recommend 1.5 to 2.0: at higher contingency factors, the eligible scope becomes so small that most indies conclude their imagined project is impossible and reject the discipline entirely. A too-high factor gets ignored. 1.5 to 2.0 is the highest most readers accept as reasonable — a pragmatic compromise between accuracy and adoption.


The case for higher: indie game development has heavy design rework (a feature may need three redesigns before it is fun), playtesting reveals nontrivial fixes, the developer is often doing tasks for which they have no calibration data, and integration costs are high as features interact unexpectedly. A factor of 3 would be more empirically accurate for first- and second-time solo indies. I accept the under-estimate to keep the framework usable.


Honest synthesis: if you can stomach 3, use it — smaller scope, more relaxed development, higher shipping probability. If 3 makes you reject the discipline, use 1.5 to 2.0 and accept that you are running closer to the failure margin. Either beats the default, which is no factor at all.


A career-long pattern: track planned vs realized hours each project. After two or three, your right factor becomes visible. Until then, generous is safer than tight.


## Chapter Summary


A first feature list is always too big. Solo indies have far fewer productive hours than they imagine; most small commercial indie games take far more hours than they assume; the gap is large enough that the unbiased plan does not fit. The cure is calibrated scoping: an explicit cut list (core, wishlist, cut), with a 1.5-2.0 contingency factor applied to the work estimate against the actual hour budget. Wishlist items are not "we'll see" — they will be added only if a core item ships early.


The cut list has a second pass: remaining features must be developed deeply enough that the game is *small* (focused but complete) rather than *thin* (sketched and unsatisfying). If the first cut produces too much width, cut more width.


Alex's 47-item list resolves to 9 items. The 9-item version is shippable; the 47-item version is not. The cut list is the document defended against creep in Chapter 6, the polish-priority list in Chapter 10, and the demo-content source in Chapter 13.

© Socratopia — socratopia.app← PreviousThe "Must Exist" Filter: Why You Want to Make a Game vs Why You Should Make THIS GameNext →Indie vs Side-Project: Two Fundamentally Different Ambitions, Different Rules•*The 47-item list resolves to 9 not because you have to cut but because the 9-item version is the version that ships. Want to grab your own feature list and sort it into core, wishlist, and cut together, then run the 1.5x contingency math on what's left?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: Indie vs Side-Project: Two Fundamentally Different Ambitions, Different Rules


A common scene at indie meetups: two developers comparing notes about projects they each call "my indie game." Developer One has been working on theirs for three years. They are trying to ship to Steam, expect commercial revenue, work on the project most nights and weekends, and have begun spending money on assets. They feel guilty about not having a Steam page yet. Developer Two has been working on theirs for three years. They work on it occasionally when the mood strikes, have no intention of ever asking for money for it, will probably itch.io-release it eventually for free, and the satisfaction of building it is the entire point. They feel no guilt about anything in particular.


Both developers are using the phrase "my indie game." Both are using it correctly in the casual sense. But the projects are running on completely different operating systems. The rules that apply to Developer One do not apply to Developer Two, and vice versa. Trying to give the same advice to both is a category error.


My subject here is that category split. The split between *indie project* and *side project* is one of the most important and least often named distinctions in indie game development. Most failures of indie projects (in the commercial sense) come from running the project on side-project rules. Most frustrations of side projects come from running them on indie-project rules. The two are different ambitions, and they have different rules, and the most expensive thing you can do is have an indie project that you are accidentally treating as a side project, or a side project that you are accidentally pressuring as an indie project.


Alex has commitments and a cut list. Alex now needs to declare, explicitly, which kind of project this is — because the answer changes everything downstream.


## 3.1 Two Ambitions


The two ambitions are not "serious" and "casual." Both are serious. The difference is about the *intended outcome* of the project: what success looks like, and what you are willing to do to get there.


### Definition: Indie Project


An *indie project* is a project intended to be shipped commercially to a paying audience, with the developer reasonably expecting (though not necessarily achieving) revenue, distribution, and post-launch engagement. The indie project is a small business; the game is a product; the developer is, at minimum, a sole proprietor and may be operating under a registered entity. Marketing is part of the work, not optional. The launch is a real launch with a date and a press push. Post-launch support is a planned commitment with a finite or open horizon.


### Definition: Side Project


A *side project* is a project pursued for the satisfaction of building it, without commercial intent. The developer may release the project (for free, on itch.io or a personal site, or as open-source code) or may not release it at all. Marketing is optional and usually absent. There is no launch in the indie sense; release is whenever it feels done. Post-launch is also optional; the developer can walk away whenever satisfied. Side projects are sometimes called "passion projects" or "labor of love" projects, though those phrasings can sound dismissive in a way side projects do not deserve.


The two ambitions look identical at the activity level for the first weeks or months — both involve a developer in a room making a game. They diverge sharply as the project ages. The indie project picks up obligations (marketing, page setup, community management, financial tracking). The side project does not pick up those obligations and is correct not to. The indie project develops a launch window with real external dates. The side project has no launch window. The indie project, post-launch, has post-launch support work for at least a few months. The side project has no post-launch.


These differences mean that "the same advice" applied to both produces opposite-direction errors:


- Telling a side-project developer to "set up a Steam page early" is bad advice (they do not need a Steam page; the project will release on itch.io for free).
- Telling an indie-project developer that "marketing can wait until you feel ready" is bad advice (the marketing window has structural deadlines tied to the launch).
- Telling a side-project developer that "you should scope down so you can ship in a year" is bad advice (the side project does not need to ship in any particular window; the satisfaction of building it can sustain a five-year arc).
- Telling an indie-project developer that "the joy of making it is what matters" is bad advice (it is also what matters, but it is not sufficient; the project's commercial intent makes certain practical work mandatory).


The advice is not wrong in general; it is wrong against the *other* kind of project. The category split is what makes the advice apply correctly.


## 3.2 The Confusion Tax


The most common and most expensive failure mode here is *not picking*. The developer does not declare to themselves which kind of project they are doing, and the project drifts. Specifically, a developer almost always drifts in one direction: starting as a side project (low pressure, low obligations) and gradually accumulating indie-project ambitions (it would be nice if people paid for this; maybe a Steam page; maybe a small launch push). The drift is incremental. At no point does the developer explicitly say "I am converting this to an indie project."


The result is the indie-pretending-to-be-side-project, which is the most expensive configuration in the category split. Why? Because the developer has indie-project ambitions but is running on side-project rules. They expect commercial outcomes (revenue, a real player base) but have not done the work that produces commercial outcomes (marketing setup, launch timing, community building). When the project ships and underperforms relative to the developer's quiet hopes, they experience it as failure even though the project did fine for what it was actually set up to be. The disappointment is harsh because the expectation was indie-scale while the execution was side-project-scale, and the gap between the two manifests as a sense of underachievement that has more to do with mis-categorization than with the project itself.


The opposite drift is less common but also expensive: side-project-pretending-to-be-indie. The developer declares an indie project but cannot summon the marketing work, the launch-window discipline, or the post-launch support, because their actual motivation is side-project (satisfaction in the building). They keep telling themselves they should be doing the indie work; they keep not doing it; they feel chronically guilty about not behaving like an indie. The honest move would be to convert it explicitly to a side project, accept that, and free the energy that was being burned on guilt. They usually do not, because admitting "this is a side project" feels like admitting failure even though it isn't.


Both drifts have a single cure: explicit declaration, at the start, of which category the project is in, with the rules that follow.


### Common Misconception


The misconception is that "indie" and "side project" are points on a spectrum, with "more serious" on one end and "more casual" on the other. They are different categories with different success criteria and different obligations, present-or-absent rather than graduated. The spectrum framing lets you tell yourself "I'm being somewhat indie about it" without declaring; the categorical framing forces the declaration. Explicit mid-project conversion (in either direction) is fine and sometimes the honest move; what is harmful is drift without conversion.


## 3.3 The Different Rule Sets


Once the category is declared, the rules follow. They are not subtle; they are structural.


For the **indie project**, the rule set includes:


- **Marketing is not optional.** It is one of the four major work streams (along with design, implementation, and content production). The Steam page goes up early. Marketing time is roughly 10% of dev time once the page is up, scaling to higher in the pre-launch window. (Chapter 16 will return to this in detail.)
- **The launch has a date.** The date is set 30 days in advance and is treated as a real deadline, with launch-week work planned backwards from the date. (Chapter 14 will return to this.)
- **The launch is a process, not an event.** A pre-launch period of 30 days with specific weekly milestones. Wishlist building. Press and creator outreach. Demo timing. Festival circuits if applicable.
- **Post-launch support is planned.** A finite post-launch window (say, three months) with a patch cadence and a community channel, ending in an honest end-of-support announcement when the time comes. (Chapter 19.)
- **Financial framing.** A registered business entity (sole proprietorship is usually enough; an LLC or local equivalent is sometimes appropriate). Bank account and accounting separate from personal finance. Tax planning for revenue. Steam revenue reporting. This is not exciting work; it is part of the indie project's operating system.
- **Realistic expectations.** Most indie games on Steam do not recoup development cost. Lifetime revenue for the median Steam release, per multiple analyst sources, is in the low thousands of USD. This is not a problem with your specific project; it is the structure of the market. Planning for "ship and quit day job" is structurally unrealistic for a first project; planning for "ship, learn, retain day job, decide whether to do a second" is reasonable.


For the **side project**, the rule set includes:


- **There is no obligation to ship.** If the project never finishes, that is fine; the satisfaction was in the building. The project does not owe anyone its existence.
- **Marketing is unnecessary.** The audience is whoever happens to find it on itch.io, or no audience at all. Marketing time is approximately zero.
- **There is no launch.** "Release" is whatever feels appropriate. A quiet itch.io upload. A link shared with friends. A post on a forum.
- **Quality target is personal.** The quality the project must meet is "I am satisfied with this" or "this is fun for my friends to try," not "this is good enough to compete with other Steam releases." The quality target is set by what would make you proud, not by what would survive a Steam release week.
- **Cost is whatever you are willing to put in.** No financial planning; treat any spending as a hobby cost.
- **Time horizon is open.** Five years on a side project is fine; ten years is fine; never finishing is fine. The project does not have an expiration.
- **Pivoting freely is fine.** You can decide mid-project to make a different game and start over. There is no commercial commitment.


These two rule sets are not interconvertible. The indie project's rules are about being responsible to a market and to future players who paid; the side project's rules are about being responsible to yourself. Running the indie rules on a side project produces unnecessary suffering. Running the side-project rules on an indie project produces underperformance and false expectations.


The declaration matters because the consequences of the declaration are everywhere downstream.


## 3.4 Worked Application: Alex Declares


Alex declares: **indie project**. Why? Because Alex's filter answers (Chapter 1) included "I would not eagerly hand off making this game" (the making is the point) but also "I want this in front of players who would care about it." Alex wants people to play the game, paid, on Steam. Alex is willing to do the marketing work (reluctantly, but willing). Alex wants the launch to be a real launch, not an itch.io upload that scrolls past on a Tuesday.


The declaration has consequences. Alex registers a sole proprietorship in their jurisdiction (some readers will need to do this immediately for tax compliance, depending on where they live). Alex opens a separate bank account for the project. Alex picks a project name (the puzzle game gets a working title) and registers the Steam page placeholder at month 6 (Chapter 15 covers the Steam page in detail; month 6 is when Alex will start serious page work, but the page itself goes up at month 9 or so). Alex starts thinking about marketing channels and which one they could plausibly sustain (Chapter 16 will work this out; for now, Alex tentatively picks an existing puzzle-game-loving Discord community and a single social platform).


Alex also accepts the financial framing. Alex's expectations for the project are not "this will replace my day-job income." Alex's expectation is "this will ship, will be a real Steam release, will probably sell low thousands of copies in lifetime, and will pay for itself plus maybe a modest second-project budget; if it does substantially better, great, but I am not banking on that." This expectation is calibrated to the median outcome, not the dream outcome. The dream outcome is welcome if it arrives. The plan is for the median.


Suppose, instead, Alex had declared: **side project**. Then the implications are different. Alex would not register a business entity. The cut-list discipline of Chapter 2 would still apply, but the hour-budget question would matter less because there is no deadline; if it takes five years, it takes five years. Alex would skip Chapter 14 through 17 entirely (no launch process, no Steam page, no marketing minimum, no press outreach). Alex would skip Chapter 19's post-launch support planning. The book would be roughly half-length for Alex.


Alex did not declare side project, so the book remains in indie-project mode for our running example. But you, the reader, may have declared side project, and that is a perfectly valid choice — and means the back half of this book is less relevant to your specific case. The honest thing to do is to know which half applies to you.


One note before moving to Decided vs Defaulted: most public indie discourse treats "indie" as the commercial category by default and is essentially silent on successful side projects (because their success criterion is internal and produces no public output to draw audiences). If you see indie content that treats indie as a single category, remember it is talking to a self-selected indie-project audience; if you have declared side project, much of that content is not for you.


## 3.5 Decided vs Defaulted


The Defaulted path is to never declare. The developer carries an indeterminate mix of indie and side-project intuitions in their head, behaves as a side project for the first year (no marketing, no Steam page, no launch planning), then begins to absorb indie-project ambitions in year two (it would be nice if people paid; maybe I should have a Steam page), and arrives at month 18 with all of the indie ambitions and none of the indie infrastructure. Marketing is suddenly urgent and there is no time. The Steam page is built in a rush. The launch is unplanned. The post-launch is improvised. The result is the indie-pretending-to-be-side-project, with the corresponding underperformance, and the developer's primary takeaway is "indie game development is brutal," which is a misdiagnosis: indie game development *as actually executed* was brutal; indie game development *as planned from the start* would have been merely difficult.


The Decided path is to declare at the start, in writing, which category the project is in. If indie: accept the rule set, start the marketing infrastructure at the appropriate week (Chapter 14 will give the calendar), and treat the launch as a real commercial milestone. If side project: accept the rule set, allow yourself the freedom of an open-ended timeline, and decline to feel guilty about not doing the marketing work that does not apply. Re-declare only if the project's circumstances genuinely change. Do not let the declaration drift unspoken.


Defaulted is the most common and most expensive choice in this category. Decided is the cheap and obvious one. The reason most indies do Defaulted is that Decided requires admitting, up front, what kind of work you are signing up for; indie-project work is harder than side-project work, and saying so out loud feels intimidating. The Defaulted path is a way of postponing the decision indefinitely, at substantial accumulated cost.


## 3.6 Platform Declaration


The ambition declaration is incomplete without a platform declaration. "I am making an indie game" leaves underspecified the question of *where* the game lives — Steam, itch.io, console (Switch eShop, PlayStation, Xbox / Game Pass), mobile (iOS, Android), or some combination. Each platform has different economics, different launch processes, different audience expectations, and different overhead; choosing them deliberately is part of the project's operating system, not an afterthought to be settled near launch.


### Definition: The Platform Set


The *platform set* is the explicit list of distribution channels the indie project commits to support at launch (and the explicit list of channels it deliberately *does not* support). The set is declared with the ambition declaration: indie projects pick a platform set whose economics and obligations match the project; side projects can pick freely (itch.io, free distribution, anywhere convenient) because no commercial obligations follow.


Declaring "indie on Steam" is different from declaring "indie on Steam + Switch" or "indie on itch.io + Steam later." Each pairing has different work attached. Picking one and being explicit about it removes ambiguity that otherwise produces late-project panic ("should I be porting?") or under-investment ("we should have set up the Switch dev kit at month 6, not month 22").


The major platforms and what they imply:


- *Steam*: the current indie default; large addressable audience; algorithmic discoverability with the launch-process work this book describes (Chapter 14-17); 30% platform cut; the bulk of this book is calibrated to a Steam launch.
- *itch.io*: low-overhead distribution; smaller commercial reach (most itch.io purchases are pay-what-you-want or small premium); good for side projects, for demo distribution alongside a Steam release, and for indie projects whose audience already lives on itch.io.
- *Switch eShop*: requires Nintendo dev-kit approval (process with real lead time), separate certification, and platform-specific QA. Substantial work; meaningful audience; not feasible as an afterthought. Either commit to it from early (and budget the 2-4 months of porting / certification work) or defer to a post-launch port decision.
- *PlayStation / Xbox*: similar to Switch in approval and certification overhead; the audience match depends on genre (cozy and platformers do well; some genres find smaller audiences). Treat as a deliberate scope addition, not a free expansion.
- *Xbox Game Pass / PlayStation Plus*: subscription channel rather than retail; deals are negotiated individually and can be transformative (revenue, exposure) or distracting (the deal's timeline misaligns with the launch). Usually post-launch territory for first-time indies.
- *Mobile (iOS / Android)*: a different commercial structure (typically free-to-play with in-app purchases, ad monetization, or low premium prices). Not a simple port of a Steam-shaped game; the design has to be calibrated to mobile play patterns. Not the indie default; budget seriously or defer.


The honest platform declaration matches the project's scope. For Alex's puzzle game: **Steam launch (primary)**, with itch.io demo distribution alongside Steam Next Fest. Switch / PlayStation / Xbox are deferred — porting a small puzzle game post-launch is feasible if the Steam launch produces enough revenue to justify the porting work, but is not part of the initial scope; mobile is rejected (the puzzle game's design is calibrated to mouse-based interaction). The platform set is one line in the declaration document: "Steam-first; itch.io for demo distribution; console / mobile deferred until post-launch evaluation."


The platform declaration also affects pricing, marketing channels, and post-launch support (Chapter 19): each declared platform comes with its own patch pipeline, community channel, and storefront management. Adding platforms after the declaration requires re-opening the project's scope; doing so silently is the same drift failure mode as Chapter 6's feature creep, just at the distribution layer.


## 3.7 What the Postcard View Doesn't Show


The public indie record is a story about indie-project commercial outcomes — launches, sales numbers, Steam metrics, viral moments. The side-project category is structurally invisible: there are no public side-project sales numbers (because there are no sales), no postmortems by side-project developers about how they "didn't ship" (because they don't owe anyone the writeup), no metrics by which side-project success is publicly visible. The result is that aspiring indies entering the field see only the indie-project shape, absorb the assumption that "real" game development is the indie-project category, and then experience guilt when they cannot summon the marketing-and-launch work that side-project work doesn't require.


The published examples themselves often pretend to no-decision: "I just made what I wanted to make" elides whether the developer was running on indie or side-project rules. The retrospective collapses the distinction because by the time the retrospective is written, the developer has been doing it long enough that the declaration is implicit in their identity. New developers reading the retrospective cannot reconstruct the declaration from the retelling and assume there was none to make.


The honest reference for the side-project category is the developer who shipped a free game on itch.io, told a small audience about it, was satisfied with the response, and moved on without writing a postmortem. These developers exist in significant numbers and are entirely invisible in the public discourse because their success criterion produced no public signal. Modeling your declaration on the visible indie-project examples specifically because they are the only examples visible reproduces the spectrum confusion §3.2 names. Side project is a real category; its invisibility is not evidence of its illegitimacy.


## 3.X Exercises


### Concept Check


**Q1.** State the difference between an indie project and a side project in one sentence each, and name one concrete obligation each has that the other does not.


Hint
These are different categories, not points on a spectrum. The obligations are structural, not graduated.


**Answer:** An indie project is intended to ship commercially to a paying audience, with the developer expecting revenue and operating as a small business. A side project is pursued for the satisfaction of building it, with no commercial intent and no obligation to ship. The indie project carries the obligation of marketing work (Steam page, outreach plan, launch process — none of which a side project requires). The side project has an open-ended timeline; the indie project must ship within a defined window or its commercial value erodes.


**Q2.** What is the indie-pretending-to-be-side-project failure mode, and why is it the most expensive configuration in the category split?


Hint
The mismatch is between ambitions and infrastructure.


**Answer:** It is the configuration where the developer carries indie-project ambitions (commercial outcomes, expected revenue, a real player base) but operates on side-project rules (no marketing, no launch planning, no community building, no Steam page). It is the most expensive configuration because it produces underperformance against the developer's expectations: at ship, the project does what side-project infrastructure produces — a quiet release with few sales — and the developer experiences this as failure even though it is exactly what their setup predicted. The cure is to do the indie infrastructure work or to genuinely lower expectations to side-project levels.


**Q3.** Why is treating "indie" and "side project" as points on a single axis (the spectrum framing) the wrong move?


Hint
The obligations are binary, not graduated.


**Answer:** Because the obligations of each category are present-or-absent, not graduated. You either have a Steam page or you do not; either have a planned launch date or you do not; either have a post-launch support plan or you do not. The spectrum framing implies these obligations could exist "partially," which they cannot. Its real effect is that developers do not have to declare, and the absence of declaration is what produces the drift problem. A categorical framing forces explicit declaration, which closes the drift.


### Application Problems


**Q1.** Take Alex's case: Alex declared indie project, registered a sole proprietorship, opened a project bank account, and committed to a 30-day pre-launch process. Now consider a different developer, Riley, who is making a similar puzzle game but is doing it in the evenings after a stable software job, has no plans to ever leave the day job, and finds the satisfaction of building puzzles to be the main reward. What category should Riley declare, and what would change about Riley's planning relative to Alex's?


Hint
The category is about ambition, not about the project's surface features.


**Answer:** Riley should declare a side project. The signal is in Riley's stated reward (satisfaction in the building), the absence of plans to leave the day job (so commercial revenue is not load-bearing on Riley's life), and the indefinite time horizon (a side project can take five years). Riley's project may look identical to Alex's at the activity level, but the ambition is structurally different.


Differences in Riley's planning:


- Riley does not need to register a business entity (no commercial intent, though Riley should still check local rules on income from hobby projects in case they end up releasing for any money, even modest amounts).
- Riley does not need a Steam page. Riley releases on itch.io, free or pay-what-you-want.
- Riley does not run a 30-day pre-launch process. Riley releases when satisfied; release is a quiet event.
- Riley does not commit to a post-launch patch cadence. Riley fixes bugs if they care to.
- Riley's hour budget can be 200-400 hours per year for five years if that is what Riley wants; the calibrated-scoping math (Chapter 2) still applies but with a longer time horizon.
- Riley does not need to read Chapters 14-19 of this book; those chapters are for indie-project work that Riley is not doing.
- Riley specifically does not need to feel guilty about not doing marketing. Side projects do not have marketing obligations. Guilt about marketing is the most common drift symptom that indicates side-project-pretending-to-be-indie, and Riley can spot and refuse it.


If Riley later decides that the project is going so well that they want to commercialize it, Riley converts explicitly to indie project at that moment, picks up the corresponding rule set, and proceeds. The conversion is fine if it is explicit. Drift without conversion is the failure mode.


**Q2.** A developer says: "I want to make my game and ship it for free on itch.io, but I would also like a real launch with some attention, and I would not say no to donations. Which category am I in?"


Hint
The question is what *category* they are committing to, not the specific tactical choices.


**Answer:** The developer's stated wishes are mixed and need to be resolved. The honest move is to translate the wishes into the categorical commitments and see which way the project actually leans.


"Ship for free on itch.io" is consistent with a side project (free release, low-pressure platform), but is *also* consistent with an indie project that chose itch.io because that is the right commercial platform for the game (indie projects do not require Steam).


"A real launch with some attention" is an indie-project ambition (marketing work, outreach, community building, a launch window) and is not consistent with side-project rules.


"Would not say no to donations" is closer to side project than indie project (donations as a passive accept rather than as a planned revenue stream), though donation-based revenue can support either category.


The resolution: the developer is leaning indie project but with itch.io as the platform. The right move is to declare indie project (commercial intent + planned launch attention), pick itch.io as the platform deliberately, plan a launch process appropriate to itch.io (which differs from Steam: different marketing channels, different audiences, different launch-week tactics), and commit to the indie-project work that is needed for "a real launch with some attention" to actually happen. Donations are then a possible revenue stream within the indie-project frame.


If the developer realizes they do not want to do the indie-project work needed to support "a real launch with some attention" — if the marketing labor feels wrong, the launch process feels heavy, the community building feels misaligned with their reasons for making the game — then the honest move is to declare side project and drop the "real launch with attention" expectation. You cannot have indie outcomes without indie infrastructure. The category declaration is also a declaration about what work you are willing to do.


**Q3.** Suppose Alex, 9 months into the spine project, is approached by a publisher who is interested in funding the rest of development in exchange for a revenue share. What category and ambition questions are now in play, and how should Alex think through whether to accept?


Hint
Publisher involvement does not just change funding; it changes the project's relationship to time, scope, and post-launch obligations.


**Answer:** Publisher involvement converts the project from solo-indie to publisher-funded indie, which is a different sub-category within the indie-project space. The category does not change (it was indie; it stays indie), but the rule set within indie changes significantly:


*What stays the same*: marketing is still required (the publisher will partner on it but Alex still has to do creator-facing work); the launch is still a planned commercial event; post-launch support is still planned.


*What changes*: the timeline becomes shared with the publisher's release schedule (Alex no longer fully owns the launch date). Scope decisions become shared (the publisher will weigh in on cut-list calls and may push for scope that fits their marketing playbook). Financial structure changes (Alex now has obligations to the publisher's revenue share, contract terms, milestone payments). Decision authority on the game becomes partially shared. Post-launch support obligations may be contractually specified.


How Alex should think about it:


1. *Cash and runway*: does the publisher's funding extend Alex's effective hour budget meaningfully? If yes (Alex can quit the day job earlier or hire a contractor for music), the offer is potentially valuable. If no (the funding is small relative to Alex's saved runway), it may not be worth the loss of decision autonomy.


2. *Marketing leverage*: does the publisher actually bring marketing reach Alex cannot get alone? Some publishers do (real press relationships, festival access, Steam relationship), some do not (the deal is basically a loan against revenue, which is rarely worth the trade-off in autonomy).


3. *Contract terms*: standard indie-publisher contract considerations apply (revenue split, recoupment, IP retention, termination clauses, milestone definitions). Alex should get a contract lawyer who has experience with game publishing contracts. Many indie deals contain terms that are bad for indies; a lawyer pays for itself.


4. *Autonomy fit*: Alex's category declaration was indie project with strong personal vision (the puzzle game is a specific Alex-shaped design). A publisher who would push for scope changes that compromise the design is a bad fit; a publisher who would back the design and provide only logistical support is a good fit. The fit question is independent of the money.


5. *Walk-away point*: if the publisher's offer comes with terms that would make Alex unable to do the work as they envisioned it, the honest move is to decline and continue as solo indie, even if the funding is attractive. A project executed on someone else's terms is no longer the project Alex declared as indie at the start; it is a different project that happens to share the title.


The category split does not by itself answer the publisher question, but the categorical clarity does ensure that Alex evaluates the offer against the *actual* ambition (commercial indie release with personal vision intact), rather than letting publisher attention drift them into a different ambition without noticing.


**Q4.** A reader says: "The category split feels too rigid. Real life is messier. I want to do my project for fun *and* see if it can make money. Why can't I just do both?"


Hint
The reader can do both. The question is whether the project has to declare one as primary.


**Answer:** You can do both, in the following sense: any project, indie or side, can be fun. The category declaration is not about whether the project is fun. It is about what infrastructure the project commits to and what outcomes it is configured for.


What the reader is asking, precisely: "Can the project be set up to support both possible outcomes without committing to either?" The answer is no, not really, and the reason is that the infrastructure choices are different. The indie infrastructure (Steam page, marketing channel, launch date, post-launch plan) is significant work. If you have not done that work, you cannot have indie outcomes; the project will quietly release without attention regardless of how good it is. The side-project infrastructure (the absence of those obligations) is correspondingly the absence of indie outcomes.


So "do both" decomposes into: "commit to indie infrastructure, and also enjoy the project for its own sake (which any project can be)." That is the indie-project category. The fun is not the category-defining property; the commercial-intent + infrastructure is.


What the reader probably wants, and what is fine: declare side project, build the project for fun, see how it goes. If the project turns out to be unusually good, convert to indie project at month 12 or whenever the conversion makes sense — explicitly, with the corresponding pickup of obligations and infrastructure. This is the legitimate path the reader is reaching for. The path is real; it just requires the explicit conversion step. What is not fine is "don't pick, see what happens, drift" — that is the indie-pretending-to-be-side-project failure mode, with the cost I described above.


The category split is not too rigid; it is precisely as rigid as the underlying obligations, which is the rigidity of the world, not of the framing.


### Think Deeper


**Q1.** Consider the published indie literature: most of it implicitly assumes the reader is doing an indie project. What would a parallel literature for side-project developers look like, and why does it not exist in similar abundance?


**Discussion:** A side-project literature would emphasize: stamina across multi-year projects without commercial deadlines; motivation without external accountability; personal-meaning satisfaction criteria (knowing when you are done by your own standards, not market standards); finding small audiences for free releases; collaborating with other side-project developers in non-commercial frames; the craft of making something you are proud of regardless of whether anyone else cares.


Why it does not exist in similar abundance: the indie-project audience is far better at *acting like an audience* — subscribing, paying, sharing — because they are already framed in commercial terms. Side-project audiences read quietly and infrequently. The content business is therefore selected toward indie-project content because that audience pays.


A second, inverse selection: the people who would naturally write a side-project literature — developers who deeply love their craft and have made many side projects over long periods — do not typically want to monetize their content. The whole point of their orientation is that it is not about commerce. So the natural authors are exactly the people least likely to publish.


Side-project developers can learn from indie content by translating it: keep what is generic (craft, design, motivation, multi-year solo structure), discard what is indie-specific (marketing, Steam page work, launch timing). Most indie content does not announce which is which. This book tries to be explicit.


**Q2.** Apply the category question to a current or planned project of yours. Which category are you in? If you cannot answer without ambiguity, what specifically is ambiguous, and what would you need to commit to in order to resolve the ambiguity?


**Discussion:** A self-diagnosis. Three patterns.


"Indie project" without hesitation: check whether you have started the indie infrastructure (Steam page, marketing channel, launch planning). If yes, the declaration is honest. If no, you are drifting; start the infrastructure work soon.


"Side project" without hesitation: check whether you feel guilty about not doing marketing work, not having a Steam page, not having a launch plan. No guilt means the declaration is honest. Guilt is the symptom of a hidden indie ambition you have not declared — either declare indie and pick up the work, or investigate the guilt and let it go.


"Not sure" or "both" or "somewhere in the middle" is the dangerous answer, and the work is to resolve it. Resolution usually goes one of two ways: (a) you have been hoping for indie outcomes without doing indie work — declare and commit to indie; or (b) you have been pressuring yourself with indie obligations you do not want — declare side project and free the guilt.


In either case, write down one or two sentences: "This is an indie project. I commit to [list]." or "This is a side project. I release myself from [list]." Read it back. Notice whether it is what you actually want. The act of writing it down is what closes the drift.


**Q3.** Side-project successes are largely invisible in public discourse because their success criteria are internal to the developer. Is this invisibility a problem to be fixed, or a feature of the side-project category? What follows from your answer?


**Discussion:** A genuine open question with two reasonable positions.


Position A: a problem to be fixed. Invisibility distorts the public picture of indie development, pressuring side-project developers into unnecessary indie work and leaving them without role models. A healthier ecosystem would celebrate side-project successes — itch.io showcases for personally meaningful free releases, retrospectives, community structures that recognize the work as legitimate.


Position B: a feature of the category. The point of a side project is that its value is internal; publicizing it shifts the value structure toward external recognition, moving the project toward indie territory. The invisibility protects the category from being colonized by indie metrics. Embrace it, work quietly, let satisfaction be the reward.


Both have weight. Synthesis: visibility is fine when the developer wants it (sharing a free game with a small community is not marketing for revenue); its absence is fine when they don't. The harm is not invisibility itself — it is the discourse's tendency to *equate* visibility with success, which makes side-project developers feel unsuccessful when invisible. You can change your internal version: refuse the visibility metric for your own work.


The category split is not just about setup; it is about evaluation. Holding yourself to the wrong category's success criteria is one of the most reliable producers of unnecessary unhappiness in indie work.


## Chapter Summary


Indie projects and side projects are different categories with different obligations and success criteria, not points on a spectrum. The most expensive failure mode is the indie-pretending-to-be-side-project: a developer with indie ambitions running on side-project rules, who experiences underperformance as failure even though it is exactly what their infrastructure predicted.


The cure is explicit categorical declaration at the start. Indie: marketing required, launch as planned process, post-launch support, financial framing as small business. Side project: no marketing obligation, release whenever, no launch pressure, success criteria internal to the developer. Either is fine; only mid-project drift without declaration is harmful.


Alex declared indie project. If you declared side project, the back half of this book is less relevant; skim accordingly. The cost of declaring is one paragraph of writing; the cost of drifting is two years of mismatched expectations.

© Socratopia — socratopia.app← PreviousYour First Idea Is Too Big: Calibrated ScopingNext →Solo vs Pair vs Trio: The Team Decision and the Rare 3-Person Sweet Spot•*Alex declared indie in one paragraph; drifting between the two categories for two years costs much more. Want to write your own declaration together — which category, which platform, what success means — before the next chapter's team decision compounds it?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Solo vs Pair vs Trio: The Team Decision and the Rare 3-Person Sweet Spot


Alex has declared indie. The cut list is done. Alex is one person at a kitchen table. A question that should have been asked in Chapter 1 but is being asked now (because most indies ask it now, in this order, by default, and the order is fine): should this be a solo project, or should Alex bring in a collaborator or two?


The question has a wrong default. The wrong default is "more is better, because more hands means more work done." This is wrong empirically (indie projects do not scale linearly with team size, and many do not scale at all) and wrong economically (each additional person multiplies coordination cost, equity complexity, and decision-process friction, often without proportionally multiplying output). The wrong default produces the indie's worst-performing team configuration: the 4-to-7-person team, where coordination overhead is high but the team is too small for the structures (project manager, designated leads, formal process) that make a larger team work.


My subject here is the team-size decision specifically, treated as a project-judgment question with three good answers (solo, pair, trio) and several bad answers (4-7 person team without structure; a "team" that is really a solo dev who paid a few people for spot work; a team formed by friendship rather than by project need).


We will work through what each of the three viable configurations actually means, where each one fails, and how Alex's specific project shapes which configuration is right for it. By the end Alex will have made an explicit team-size declaration and we will be ready to enter Chapter 5 (the month-4 motivation crisis), which hits solo and team configurations differently.


## 4.1 The Three Viable Configurations


Indie teams have three viable configurations: solo (1 person), pair (2 people), and trio (3 people). Each one has its own failure modes. None of them is universally better; the right one depends on the project, the people available, and the financial structure of the team.


### Definition: Solo


A *solo indie* is one developer doing the project alone. They may pay for contracted spot work (music, art assets, marketing consulting) but they retain all design authority, all implementation work, and all decision-making. The team size is 1.


### Definition: Pair


A *pair indie team* is two developers, typically with complementary skill sets (one designer/programmer + one artist; or one technical + one design lead; or other splits) who share decision-making, share equity in the project, and divide work along skill or interest lines. The team size is 2 and the partnership is usually long-term (multi-project, in many cases).


### Definition: Trio


A *trio indie team* is three developers, typically with three distinct skill sets (programming, design, art; or programming, art, audio; or other splits) that cover most of the production work without major external contracting. The team size is 3, and the configuration is rare because finding three compatible co-founders is hard, but the configuration is stable when it works.


The configurations 4 through about 8 are not invalid in some absolute sense (they can be made to work), but they have substantially worse base rates of shipping than 1, 2, or 3 because of structural reasons explained in §4.3.


### Common Misconception


The misconception is that solo developers should reach for a pair as soon as possible because "two people are better than one." A wrong-partner pair is much worse than a solo project, not just slightly worse. A pair is a separate decision with its own success conditions (compatible work styles, equity agreement, complementary skills, shared design vision). The bar for "good pair" is higher than most solo developers initially recognize; reaching for the first available collaborator is a common path to broken partnerships and abandoned projects.


## 4.2 What Each Configuration Buys, and What Each Costs


Each configuration has structural strengths and structural costs. The decision is not which one is better in the abstract; it is which one fits this project, this developer (or developers), and these circumstances.


### Solo


What solo buys: complete design coherence (one person makes every decision, so the game has no internal design disagreements). Maximum flexibility (no one to consult; pivot decisions are immediate). Full equity (whatever revenue comes goes to one person). Low coordination overhead. No interpersonal management. Genuine ownership of the project from start to finish.


What solo costs: all work is on one person. Burnout risk is higher because there is no relief from any responsibility. Skill gaps are not covered by anyone else (the solo developer must either learn the missing skills, contract them out, or accept their absence). The motivation crisis at month 4 hits without anyone to share it with. Marketing work, customer support, business administration, taxes, all of it is the same person who designs and builds. The solo path is the most demanding configuration in pure work and the most demanding emotionally.


When solo is right: when the project's scope is genuinely solo-scaled (matches the hour math of Chapter 2); when the developer has the skill range to cover the major production needs; when the developer prefers full design authority and is willing to pay for it with the work load; when finding compatible co-founders has not produced a good match.


### Pair


What pair buys: two skill sets, each more developed than a generalist solo developer can sustain (a specialist artist will produce better art than a programmer-who-also-does-art; a specialist programmer will produce better code than an artist-who-also-codes). Mutual motivation support during the slog. Decision sounding-board (no design decision happens in isolation). Half the work load per person, in principle (though Brooks's argument that adding people adds coordination overhead applies). Shared business overhead.


What pair costs: equity split (each partner gets half, modulo agreement). Coordination overhead (every shared decision must be communicated and agreed). The risk of partnership failure (a pair that breaks up mid-project often kills the project). Decision-process friction in cases of design disagreement (the two partners may have different visions and the resolution process is slower than solo). The need for an explicit equity agreement in writing, which is uncomfortable to set up.


When pair is right: when the developers are skill-complementary and not skill-redundant (two programmers without an artist is rarely a good pair); when they have worked together before (game jam, side projects, previous job) and know each other's work patterns; when they share a design vision specific enough to resolve disagreement without recurring conflict; when they have an explicit equity agreement before significant work has been done; when the project's scope plausibly justifies two full-time-equivalents.


### Trio


What trio buys: three skill sets, sufficient to cover almost all production work without major contracting (programming + art + design, or programming + art + audio, or other meaningful splits). The decision-process advantage of three (an odd number breaks 1-1 ties, so decisions actually resolve). Stable team dynamics (a trio is structurally more stable than a pair, because if two members briefly disagree, the third can mediate; in a pair, every disagreement is escalated). Workload distribution across three sets of weekly stamina.


What trio costs: three-way equity split (each partner gets one-third). Higher coordination overhead than pair. The harder fundamental problem of finding three compatible co-founders rather than two (which is hard enough). The harder problem of three-way alignment on the design vision, which requires more upfront discussion and is more sensitive to subtle disagreements.


When trio is right: when three skill-complementary developers have a strong existing working relationship; when the project's scope justifies three full-time-equivalents; when each member is willing to commit at the indie-project level (Chapter 3) for the project's duration; when the three of you have explicitly discussed equity, decision authority, and what happens if one of you wants to leave the project.


The trio is *rare* not because it is bad but because the formation conditions are demanding. When the conditions are met, the trio combines specialist depth (more than pair, much more than solo) with relatively stable interpersonal dynamics, and avoids the coordination overhead that begins to dominate at 4+. Public discourse sometimes calls this an "indie sweet spot," but the framing overstates it: the formation conditions are demanding enough that for most readers, solo or pair is the realistic configuration, and a working solo or pair is not a downgrade from a hypothetical trio.


## 4.3 The Valley of Death at 4-7


What goes wrong at 4-7 people? Several structural problems compound.


*Specialization without structure*: A 5-person team needs designated leads for at least design, art, programming, and probably audio. With only 5 people, each lead is also doing the lead's own production work, which leaves no time for the meta-work of leadership (planning, prioritization, conflict resolution). The team gets the cost of structure (decisions must be coordinated) without the benefit (the structure runs the team).


*Equity complexity*: A 5-person team with equal equity gives each member 20%. If members contribute unequally (which they always will at some point), the equity feels unfair. If equity is unequal, the unequal split must be negotiated, and negotiated splits inside a small team produce ongoing tension. A 1-person team has no equity question; a pair has a binary question (50-50, or unequal); a trio has a moderate question; a 5+ team has a recurring negotiation.


*Communication cost*: the pairwise channel count grows quadratically with team size (the classic n(n-1)/2 formula, originally Brooks's argument from large 1970s software teams in *The Mythical Man-Month*). For 1, it is 0; for 2, 1; for 3, 3; for 5, 10; for 7, 21. The formula is a metaphor moved from a different context — indie teams are not 1970s mainframe shops — but the directional point (overhead grows faster than linear, with no structural payback below ~10-15 people) carries over: indie teams without dedicated coordination roles drown in communication overhead before they reach the size at which formal coordination starts to pay back.


*The wrong-people problem*: Finding 1 person who fits the project is a probability problem about you. Finding 2 is a probability problem about you and a partner. Finding 5 to 7 compatible co-founders with complementary skills and aligned vision is structurally harder than people initially realize. Indie teams that grow to 5-7 by "accumulation" (we knew this person, we added them; we needed another artist, we knew this person) tend to discover late that the team is not actually a unit, it is a collection of individuals who do not share the same project.


*Money pressure*: A 5-person team has 5 people who all want to live on the project's revenue eventually. Until the project produces revenue, someone has to keep all 5 people fed. The financial pressure on a 5-person team is much higher than on a solo or pair, and the project rushes to ship for cash flow reasons even when shipping early would compromise the project.


The 4-7 valley of death is real and is well-known among publishers and other ecosystem observers. Teams at this size have meaningfully lower ship rates than either smaller teams (1-3) or larger studios (15+, where formal structure begins to actually pay back). The middle is the hard place.


If you find yourself with a team naturally in the 4-7 range, the two structural responses are: (a) shrink to a trio by amicable separation (sometimes the right move), or (b) grow to a structure that can support coordination roles (much harder, requires a path to that structure, usually requires external funding). Most teams in 4-7 do neither and pay the structural cost.


## 4.4 Alex's Decision


Alex applies the team-configuration question to the puzzle project.


*Solo*: viable. Alex is a designer/programmer who can produce the puzzle mechanic implementation and the puzzle designs. Alex can contract music (4 to 6 tracks from a single composer, fixed budget, no equity). Alex can contract sound effects (small one-time contract). Alex cannot produce the marketing-grade Steam page art alone but can contract it (capsule art, header art) for a fixed budget. The skill gaps Alex has (final-polish art, music) are coverable by contract work because they are bounded tasks. The total scope is solo-feasible per Chapter 2's math.


*Pair*: would require finding a partner with skills complementary to Alex's (probably an artist with strong UI sensibility, since the puzzle game's visual presentation is a major perceived-quality lever). Alex does not currently have such a partner. Alex could try to find one, but the search would take months and would delay the project; and the success rate of newly formed pair partnerships is low. The pair option is theoretically attractive (better art quality, sounding board) but operationally expensive to set up from a standing start.


*Trio*: even more demanding to form. Alex would need an artist and a designer (or audio person) plus a working relationship. Alex does not have an existing two-person collaboration to extend to three. The trio option is not realistically available.


Alex commits to **solo with contract spot work**. The contract budget for music, capsule art, and final-polish UI work is approximately 2,000 USD, allocated against Alex's sabbatical-period savings. Alex retains design authority, implementation, marketing channel work, and post-launch support; everything else is bounded contract.


This is a deliberate and defensible decision. It is not "solo because I couldn't find anyone." It is "solo because the project supports the configuration, and the alternatives have higher setup cost than benefit for this specific project." If the project were more art-heavy (a hand-painted narrative game, say), the answer might be different and the search for a pair partner might be worth the months of delay. For a puzzle game where the visual presentation is important but bounded, solo + contract is right.


## 4.5 The Pair-Search Problem


A note for readers who are considering pair: how do you find a good partner?


The folk-wisdom answer is "do game jams" or "join a local indie meetup." These are not wrong, but they understate the bar. A pair partnership for a multi-year indie project is more like a marriage in its decision structure than like a casual collaboration. You will spend more time talking to your partner about the project than about anything else in your life for the duration of the project. You will make hundreds of design decisions together, some of which will be uncomfortable. You will need to handle financial conversations, equity conversations, and conflict honestly.


What this means: the candidates for a pair partnership are people you have already worked with on substantial projects (one or two game jams together is the minimum; ideally a small completed side project together). The candidates are people whose communication style you have observed under stress (deadlines, bugs, design disagreements). The candidates are people you trust with your money, because pair equity arrangements have financial implications.


Most indies looking for a pair partner from a standing start (no previous collaboration) will not find one quickly. Six months to a year of slow community engagement, small-collaboration trial runs, and project alignment discussions is a reasonable timeline. The temptation to skip this and "just pick someone" is high; the resulting failure rate of skipped-search partnerships is also high.


If you do not have a candidate after honest search: solo with contract work is the right answer, not "wait indefinitely for a partner." Solo with contract is a real configuration that ships real games. It is not a fallback; it is one of the three viable configurations.


One observation before the exercises: the public indie record over-represents pairs and trios (clean team narratives) and under-represents the solo-with-contract configuration, which is what the majority of shipping indies actually run. Solo developers reading the literature and feeling like outliers are misreading a selection effect. The right move is whatever fits your project and your actual collaborator availability — not whatever the partnership story sounds best.


## 4.6 Working with Contractors and Publishers


Solo with contract spot work and the publisher question are both extensions of the team-configuration decision rather than separate categories. This section names them explicitly because both have specific structural requirements that solo / pair / trio framing does not cover, and both are common enough that ignoring them leaves real failure modes on the table.


### Contractors


A contractor produces a bounded piece of work for a fixed fee, against a written brief, with explicit deliverables and an explicit timeline. They do not hold equity. They have no decision authority on the project. The relationship is professional rather than collaborative.


The honest contractor pipeline has five elements:


1. *The brief*: 1-3 pages describing what you need, what it is for, what reference materials apply, what format the deliverable should be in, what the timeline is, and what the budget is. A brief that has to be assembled by the contractor over weeks of back-and-forth is a brief you owe more work to before sending.


2. *The contract*: 1-3 pages covering scope, payment terms (50% on signing, 50% on delivery is a common indie pattern; or milestones for larger work), IP assignment (the work belongs to you on payment, full stop; no "they retain portfolio rights" ambiguity unless you genuinely want it), revision count (typically 2-3 rounds included; additional rounds at an additional rate), and termination clause (what happens if either party walks away mid-project). Use a template. Many indie-friendly templates exist publicly.


3. *Payment*: pay on time. Pay early if you can. Indie contractors are usually freelancers with thin runway; late payment damages relationships and reputation. Budget the contractor's fee against the project at brief-signing time, not against post-launch revenue.


4. *Revision discipline*: ask for the right number of revisions upfront. If you ask for a fourth or fifth round that was not contracted, pay for it. Do not negotiate down on already-delivered work; it produces resentment and worse work next time.


5. *Relationship*: a contractor you have worked with successfully once is a contractor you can call for the next project. Many shipping indies have ongoing contractor relationships across 3-5 projects with the same composer, the same capsule artist, the same sound designer. Treat the relationship as a long-term asset.


For Alex's 2,000 USD initial contract budget: roughly 800 USD for music (4-6 tracks from a single composer, batched brief), 600 USD for capsule and key art (one capsule artist, briefed once), 400 USD for sound design (one batch contract for SFX and UI sounds), 200 USD reserve for revisions or unexpected needs. This initial allocation covers the audiovisual and capsule contracting that supports the launch; **localization is a separate decision that arrives later in the polish phase (Ch15 §15.8) and adds roughly 1,000-1,100 USD on top, bringing Alex's total contractor spend across the project to approximately 3,000 USD.** Alex's sabbatical-period savings include a buffer beyond the initial 2,000 USD that absorbs this later addition; readers with tighter budgets should plan localization scope (number of languages, depth) against what they can actually afford rather than treating it as a free add-on.


These rates and the 50/50 payment split above are working estimates from current indie-contracting practice — they vary by region, by individual contractor's experience, and over time. Treat them as calibration, not as contract terms; verify against current quotes from contractors you actually approach. See Ch1 §1.0 for the broader caveat on the book's numbers.


### Publishers


A publisher provides some combination of funding, marketing reach, platform relationships (Steam featuring, console certification support, Game Pass deals), and production support, in exchange for a revenue share (typically 30-70% depending on what they bring). They are not contractors; the relationship is long-term and contractual.


When publisher involvement is worth considering:


- *Funding extends your runway meaningfully*: a publisher advance lets you quit the day job earlier, or hire a contractor you could not otherwise afford. The advance is recouped from your revenue share before you see royalties, so the funding is a loan against future earnings rather than free money.
- *Marketing reach you cannot self-produce*: real press relationships, festival access, console-platform relationships, Steam featuring. Some publishers genuinely deliver this; many do not. Ask their previous indie partners.
- *Production support fills specific gaps*: QA, localization (Chapter 15 §15.10), porting, certification work. A publisher that runs these specialized workstreams may save the developer months.


When publisher involvement is not worth considering:


- The deal terms are bad for you (high revenue share, no marketing commitment, IP-control clauses, long-tail rights you would lose). Many indie deals contain terms that are bad for indies; a contract lawyer pays for itself.
- The publisher pushes scope changes you cannot accept (a different game, a different audience, a different timeline). A publisher-shaped project is no longer the project you declared.
- Your project is small enough that the publisher's contribution does not materially change the launch outcome. The 30-50% revenue share is real money; it has to be paid for in real value.


For Alex's puzzle game at month 6 (the scenario in this chapter's exercise Q3): a publisher offer would be evaluated against runway extension, marketing reach for the puzzle genre specifically, and the autonomy fit. Most likely outcome: decline and continue as solo + contract, because the puzzle game's scope and audience are small enough that a publisher's contribution would be modest relative to the revenue share. If the publisher's offer included a large advance with light marketing obligations and clean IP terms, the calculation could change.


## 4.7 Tax and Platform Paperwork


A topic the rest of the book mostly leaves to one side, but that belongs here once you've declared indie and started spending real money: the Steam payout side of the project has paperwork attached, and it is cheaper to set up than to retro-fix.


The pieces, in roughly the order they bite:


- *The business entity*: Chapter 3 §3.3 named this — sole proprietorship is usually enough for a first project; some jurisdictions effectively require it before you can receive Steam payouts to a business bank account. Set this up before the Steam page goes live, not after.
- *Steam's tax forms*: Steam requires a tax interview (W-9 for US developers, W-8BEN or equivalent for non-US developers; the US-Steam treaty rates that apply to your country are determined here). Wrong forms get you withheld at the default rate (often 30% on US-source revenue), which is recoverable but is a paperwork project of its own. Get this right at the start.
- *Sales / VAT on digital goods*: Steam handles VAT in the EU and similar consumption taxes in some other jurisdictions on the platform side — you do not need to register for VAT in every country to sell on Steam. But your own jurisdiction's rules on sales tax (US state thresholds; GST/HST in Canada; etc.) may still apply once revenue crosses a threshold. Check once at project start; check again at launch.
- *Income / self-employment tax*: Steam pays you in lumps; from your perspective, that revenue is taxable income, and depending on your jurisdiction also subject to self-employment / payroll-equivalent tax. The conservative move is to set aside 25–35% of every payout into a separate tax-reserve account from day one, then settle quarterly or annually. Most first-time indie tax surprises are this category.
- *Bookkeeping*: a single spreadsheet of payouts in / contractor fees out / software costs / asset purchases is sufficient for a first project. The point is to have *some* record from the start; reconstructing a year's transactions backwards at tax time is one of the recognizable first-project regret moments.


This section is not legal or tax advice; the rules vary substantially by jurisdiction and by year. A one-hour consultation with an accountant who has handled indie or freelance digital-goods clients will cover the project's first year and is cheap relative to its leverage. Get it before you need it.


These rates and recommendations are working estimates from current US/EU indie practice; verify locally before committing (and see Ch1 §1.0).


## 4.8 What the Postcard View Doesn't Show


The public indie record over-represents pairs and trios and under-represents solo-with-contract. The reason is structural: a pair has a clean origin story (two friends starting a studio); a trio has a clean snapshot (three skill-complementary co-founders); a solo developer with three contracted specialists has no narrative shape because the contractors are not the team, they are paid suppliers, and the credits page reads as solo. The shipping configuration is solo-with-contract; the storytelling configuration is solo. The two get conflated, and the contracted layer becomes invisible.


This produces a specific failure mode in first-time indies. They read indie-team narratives, decide their project is "solo" because they cannot find a pair partner, and then attempt to do the music, capsule art, and final-polish UI themselves — because the published solo narratives do not name the contractor layer. The result is months of work in skill areas the developer is not actually strong in, producing acceptable-baseline outputs in places (capsule, music) where outstanding is leverage-disproportionate (Chapter 15 covers the Steam page math specifically).


The honest reference: most "solo" shipped indies you respect have 500-5,000 USD of contracted work in their credits. Listen to the music tracks; check the capsule design; look at the title typography. The work is there; the contractor's name is in the credits scroll the developer never tells the story about. Recognizing this changes the default from "solo means doing it all alone" to "solo means design and implementation authority, with bounded contract for skill gaps." That is the real majority shipping configuration; the narrative makes it look like a fallback.


## 4.9 Decided vs Defaulted


The Defaulted path on team configuration is to not declare. The project starts solo because the developer is one person; a collaborator drifts in (a friend who wanted to help with art; a music-making partner who offered tracks); a second collaborator follows; equity is never written; obligations are never bounded; the configuration is whatever has accumulated by month 8. When the project hits stress (the month-4 crisis of Chapter 5; the polish disagreements of Chapters 10-13; the financial pressure of pre-launch), the unspoken arrangements fail under load. The dissolved collaboration is the recognizable failure shape; the project usually does not recover.


The Decided path is the explicit declaration before substantial work: solo with contract spot work (named contractors, written briefs, fixed budgets), or pair (with signed equity agreement, design-authority allocation, multi-year commitment from both parties, conversation about how crises will be handled), or trio (same plus three-way alignment work). The declaration includes what happens if someone leaves; the equity is in writing before the work compounds. Mid-project conversions (informal collaborator → paid contractor; paid contractor → equity partner) are fine when explicit and respectful of work-to-date asymmetry.


Defaulted is what happens because the conversations are uncomfortable and the assumption "we trust each other, the paperwork can come later" feels honest. The paperwork comes later only if the trust survives the first crisis, which is the wrong order: the paperwork is what carries the trust through the crisis. Decided pays the discomfort up front in exchange for a configuration that absorbs the inevitable stress without dissolution.


## 4.X Exercises


### Concept Check


**Q1.** Name the three viable indie team configurations and one structural reason why 4-to-7-person teams have meaningfully worse outcomes than these.


Hint
The three are 1, 2, 3. The 4-7 problem has multiple causes; any one structural reason suffices.


**Answer:** Solo (1), pair (2), and trio (3). One structural reason 4-to-7-person teams perform worse: the team needs designated leads (design, art, programming, possibly audio), but is too small to free them from production work. The result is the *cost* of structure (coordinated decisions) without the *benefit* (the structure does not actually run the team). Other valid answers: communication overhead grows as n(n-1)/2, so a 5-person team has 10 channels versus a trio's 3; equity becomes higher-stakes and harder to negotiate; financial pressure forces premature shipping.


**Q2.** Why is "two people are better than one, so grab the first available collaborator" a common failure path for solo developers?


Hint
The bar for a successful pair is high. Lowering it is risky.


**Answer:** Because a wrong-partner pair is much worse than solo, not just slightly worse. A pair partnership requires compatible work styles, complementary skills, shared design vision, and an explicit equity agreement — a higher bar than most solo developers recognize. Reaching for the first available collaborator skips the conditions and produces a partnership that breaks down mid-project, with sunk-cost work, damaged friendship, and a stalled project. The lesson is not "solo beats pair"; it is "pair beats solo only when the formation conditions are met, and those conditions are demanding."


**Q3.** What is "solo with contract spot work" and why is it a real configuration rather than a fallback?


Hint
It is the configuration Alex picked. I'm arguing it is widespread but undercounted.


**Answer:** A solo developer retains all design authority and core implementation, but pays for bounded contract work in skill areas they cannot or should not produce themselves (typically music, art, audio, sometimes marketing). It is *real* because it ships games regularly, covers skill gaps at bounded cost, avoids the coordination and equity complexity of pair or trio, and matches the workflow of many shipping indies. It is undercounted because it does not fit the standard team narrative — it gets reported as "solo" without the contract layer being visible. Most shipping indie solos use it in some form.


### Application Problems


**Q1.** A developer is choosing between solo and pair for a narrative-driven story game with substantial writing, art, and audio needs. They have one strong candidate for a pair partner (an artist they have done two game jams with and like working with) but the partner has not previously committed to a multi-year project and works full-time at a non-game job. Apply the pair-formation conditions: what specifically should the developer assess before declaring pair, and what would make the answer solo?


Hint
§4.5 named formation conditions for a pair. Check each one against this case.


**Answer:** The developer should assess the following formation conditions:


1. *Skill complementarity*: Yes, the partner is an artist; the developer presumably is more programming/writing-heavy. Complementary, not redundant. Good signal.


2. *Working-relationship track record*: Two game jams together is the floor, not a strong record. Game jams are short-stress and do not test multi-year collaboration patterns. Consider doing a small two-month side project together first — a deliberate dress rehearsal of a longer collaboration. The track record can be strengthened before committing to the full project.


3. *Multi-year commitment readiness*: The partner has not previously committed. This is the largest risk factor. A multi-year project requires the partner to make life choices (career trajectory, financial planning, time allocation) that they have not yet made. Discuss explicitly: how would the partner's day-job constraints affect their availability? What happens if a job promotion or relocation conflicts with the project? Is the partner willing to declare side-project for themselves (Chapter 3) and the project remain solo-with-collaborator, or are they declaring indie? These have very different equity and obligation implications.


4. *Equity and decision agreement*: Get this in writing before significant work. Even if the agreement is "50-50 equity, primary design authority to the developer because they own the original vision; partner has full authority over visual design" — write it down. Use a template (many indie-friendly equity-agreement templates exist publicly). Discuss what happens if one of you wants to leave the project: who keeps what, what the IP situation is, how revenue accrues.


5. *Shared design vision*: For a narrative game specifically, the vision must be tightly aligned, because narrative games are dense with tone and detail decisions where partners can diverge. Have a substantive design conversation: what story is this? What player feeling are you going for? What kind of art treatment? What references are you drawing on? If the conversation reveals subtle differences in vision, address them now, not in month 4.


What would make the answer solo: if any of these conditions cannot be met. Specifically: if the partner cannot commit at the indie-project level (they want side-project), the answer is solo + contract art from the same partner on a bounded basis. If the working relationship has not been tested beyond game jams, the answer is solo for now + a small joint side project as a trial run, then re-evaluate. If the equity discussion reveals friction, the answer is solo. If the design vision conversation reveals real divergence, the answer is solo with the partner as a paid contractor.


The honest answer in this case is probably: solo with contract work from the candidate artist for now, with an option to convert to pair after a trial side project. This preserves the relationship, gets the art work covered, and reserves the multi-year commitment for after the conditions are stronger.


**Q2. (Spine-project)** Alex committed to solo with contract spot work in §4.4. Suppose, at month 6, a friend reaches out who is an artist looking for a project to join. The friend has substantial art skill, has shipped one small indie game previously (with someone else), and is enthusiastic about Alex's puzzle game. They ask about joining the project as an equity partner. Apply the pair-formation conditions and the mid-project formation constraints: what should Alex do?


Hint
Mid-project pair formation is a different decision from at-start pair formation. The constraints are different.


**Answer:** Mid-project pair formation has additional constraints beyond at-start formation.


*Existing work*: Alex has been working on this for 6 months. There is significant existing IP, design decisions, and partial implementation. Any equity partnership at this point must account for the work Alex has already done. A 50-50 equity split would be unfair to Alex (Alex contributed 6 months of pre-partnership work); a 75-25 split with the friend acknowledges this. The friend's enthusiasm should not paper over this asymmetry; explicitly addressing it is healthier for the partnership than waiting for resentment to emerge later.


*Project fit*: the friend has not been part of the design conversations and has not shaped the design vision. There is a real risk that 3 months in, the friend has design preferences that diverge from Alex's existing choices, and the project either has to absorb those preferences (changing the design partway, with substantial cost) or has to suppress them (which produces a slow tension that breaks the partnership). Have an explicit conversation: is the friend comfortable working within Alex's existing design framework, with design authority remaining with Alex? If yes, the partnership can work in a restricted form (the friend brings art skill and ideas, Alex retains design authority). If no, the partnership is a vision-merge that requires re-opening design questions that are already decided.


*Trial period*: rather than committing immediately, do a 2-3 month trial period. The friend works on bounded art tasks, at contract rate (or as deferred-equity contractor), with explicit agreement that this is a trial. At the end of trial, both parties evaluate fit. If both want to convert to equity partnership, convert with appropriate equity split. If either does not, end the trial cleanly with the friend paid for their work and Alex retaining full equity. This protects both parties from a premature commitment that breaks down later.


*Configuration after conversion*: if conversion happens, the team becomes pair (not trio), with split roles (Alex: design, programming, marketing; friend: art, possibly audio direction). This is a more durable configuration than the messy "informal collaborator with unclear status" that Defaulted-path teams accumulate.


*If conversion does not happen*: continue as solo + contract, with the friend either as ongoing contractor or as a friend who tried it and stepped away amicably. Either is fine.


What Alex should not do: accept the partnership immediately with a 50-50 split, no trial period, no design-authority conversation, and no equity agreement in writing. This is the path that produces the broken mid-project partnership and the stalled project.


**Q3.** A reader argues: "The 4-7 valley of death sounds overstated. Surely there are successful 5-person indie teams." Defend or push back on the reader, using the structural argument from §4.3.


Hint
The reader is right that successful 5-person teams exist. The question is whether they form by accident or by design.


**Answer:** The reader is correct that successful 5-person indie teams exist. My claim is not that 5-person teams cannot succeed; it is that 5-person teams have meaningfully worse outcomes *on average* than 1-3 person teams or 10+ person teams, because of the structural problems described in §4.3.


Push back on the reader's framing: the existence of successful 5-person teams does not refute the claim. The claim is about base rates, not impossibility. Many things have low base rates and still happen sometimes. The question for the indie planning a 5-person team is not "is it possible?" (yes) but "is it the right configuration for my project, and have I addressed the structural problems that produce the low base rate?"


Successful 5-person teams typically have one of the following features that the structural-problem analysis predicts is necessary:


1. *Pre-existing structure that the base case lacks*: the team came together from a previous job, brings existing process and lead conventions, and starts from coordination practices a fresh 5-person team does not have.


2. *Funding that breaks the financial pressure*: external funding (publisher advance, grant, prior personal wealth) removes the rush-to-revenue pressure that forces early shipping. The team can take time to develop the structure.


3. *One member operating as effective coordinator*: someone in the team is actually doing project management as their primary contribution, even if not in title. The team functions as a 4-person production team + 1-person coordinator, which is structurally similar to a slightly different configuration than nominal-5-person-without-structure.


4. *Self-conscious structural design*: the team has explicitly addressed the structural problems (named lead roles, formal communication cadence, written equity agreement, decision authority defined). They have done the work the typical 5-person team does not do.


A 5-person team without any of these features is the case my claim is about, and it does have meaningfully worse outcomes. The honest framing for the reader: existence of survivors does not refute the base-rate claim. If you are planning a 5-person team, ask which of the above structural conditions you have, and if none, ask why your team will outperform the base rate. "We are talented and motivated" is not an answer; the failing teams were also talented and motivated. Specific structural features are what differentiate.


**Q4. (Spine-project + self-diagnosis)** Apply the team-configuration question to your own current or planned project. What configuration are you actually in, and what configuration *would* you declare if you applied the formation conditions explicitly?


Hint
This is a self-diagnosis; what matters is honest match between your actual situation and this analysis.


**Answer:** This is a self-diagnosis exercise; the answer depends on your specific case. Three patterns to look for.


Pattern A — *You are solo and have been thinking of yourself as solo*: check whether you have done the contract-scope thinking (which skills will you contract, for what budget, on what timeline). If yes, your declaration is solo with contract spot work, which is real and shippable. If no, do the contract-scope thinking now: identify the skills you cannot produce yourself at sufficient quality (music, capsule art, sound design, perhaps web/marketing materials), estimate the cost of each, and confirm the cost fits your budget. Without this thinking, "solo" is a vague configuration; with it, "solo + contract" is a planned one.


Pattern B — *You have an informal collaborator without an equity agreement*: this is the Defaulted-path configuration I warned against earlier. The collaboration may be working at the moment but is structurally fragile. The honest move is to convert to one of the named configurations: either a formal pair (equity in writing, design-authority agreement, multi-year commitment from both parties) or a paid-contractor relationship (the collaborator is paid for bounded work and is not equity-holding). The "informal collaborator with unclear status" configuration is not stable and tends to break down at the first significant disagreement.


Pattern C — *You are part of a 4+ person team without explicit structure*: §4.3 predicts you are heading for the valley-of-death dynamics. The honest assessment: is there a designated lead structure? Is there a written equity agreement that everyone has read and signed? Is there a regular coordination cadence? If the answers are no, the team is operating below the structural floor that 4+ teams need. The two responses are (a) shrink to a trio by amicable separation (sometimes right) or (b) build the structure the team needs (designated leads with reduced production work; formal coordination cadence; written agreements). Do not assume the team will self-organize into the necessary structure; it has not so far, and structural problems do not self-correct.


The honest declaration is whatever your situation actually is, plus the work needed to make that configuration stable. Solo with contract: do the contract scope thinking. Pair: write the equity agreement, have the design-authority conversation. Trio: same plus the three-way alignment work. 4+: build the structure or shrink.


### Think Deeper


**Q1.** I'm arguing that the trio is "the indie sweet spot" when formation conditions are met, but is rare because the formation conditions are demanding. Why does the public discourse about indie teams not emphasize the trio more strongly?


**Discussion:** Four factors converge. The trio is *rare* in absolute terms because solos and pairs are easier to form, so visible examples are fewer and "rare" reads as "unusual" rather than "structurally optimal when achievable." Indie founder stories favor dramatic arcs, and pairs (two friends start a studio) retell better than trios (three people gradually coordinating). Trios that succeed often grow past 3 because revenue allows hiring, and the public sees them later as "small studios" rather than "trios that scaled" — so the configuration is underrepresented in late-career-success language. Finally, the formation conditions (three people, compatible working relationship, complementary skills) are genuinely hard to find, so most indies do not seek out information about a configuration they cannot enter. Information demand is lower.


The trio's "sweet spot" status is a structural claim about the configuration, not a popular claim about its frequency. If you can form one, I am arguing it is worth careful consideration; if not, solo and pair are entirely legitimate and the trio's existence does not diminish them.


**Q2.** Consider the cost of dissolving an informal collaboration mid-project. Beyond the sunk-cost work and schedule disruption, what other costs are there, and how do they ripple beyond this particular project?


**Discussion:** Several costs easy to overlook.


*Friendship damage*: most informal collaborations are between friends; a bad dissolution with unspoken expectations about ownership, equity, or workload can damage the friendship beyond recovery. The project economics never represented this.


*Reputation*: indie communities are small. A failed collaboration is often privately known and quietly influences who will collaborate with each party later. A pattern becomes a reputation issue hard to recover from.


*Confidence cost*: the developer carries doubt into future collaborations, becoming over-cautious or under-cautious. Recovery takes time.


*IP confusion*: an informal collaboration that contributed code, art, or design without clear ownership creates a real IP question on dissolution. Without a written agreement, it can become unsolvable if the project later becomes commercially successful.


*Pattern reinforcement*: developers who dissolve without learning the explicit lesson reproduce the pattern next time. The cost compounds across projects.


Explicit configuration declaration is not legalism; it is the cheap upfront work that prevents these downstream costs. A written equity agreement costs a few hours and possibly a small lawyer fee. A dissolved informal collaboration costs months of disruption plus friendship damage plus IP confusion plus reputation. The trade-off is not close.


**Q3.** Consider a developer who deeply wants a pair partnership but does not currently have a strong candidate. What is the honest move: continue solo with the intent of finding a partner over time, or commit to solo and shape the project around solo-with-contract?


**Discussion:** Two competing considerations.


*Continuing solo with intent-to-pair*: real pair partnerships often emerge from sustained community presence over years. If the developer stays present in indie communities (game jams, meetups, online) while making solid solo work, candidates may emerge naturally. Shutting down the search prematurely closes the possibility.


*Committing to solo-with-contract*: indefinite intent-to-pair is a hidden cost. The developer either spends time on partner search (time not on the project) or carries the unresolved question (a productivity cost). Committing fully lets the developer focus. If a real candidate emerges later, the configuration can be reconsidered; commitment is not permanent foreclosure.


Workable synthesis: commit to solo-with-contract for the current project, with the explicit understanding that the next project (after this one ships, per Chapter 20) is an opportunity to reconsider. The intent-to-pair becomes a long-horizon orientation, not a current open question.


Configurations should not be left unresolved. Either declare and commit, or run an active, time-budgeted search. The middle state — "I am solo but I might pair up if someone shows up" — is a hidden tax on focus. Most developers in this situation find "commit to solo-with-contract now, reconsider for the next project" the better trade.


## Chapter Summary


Indie projects have three viable team configurations: solo, pair, trio. Configurations of 4-7 perform worse because they suffer coordination overhead without the scale that justifies formal structure, plus equity complexity and financial pressure. The trio is structurally strong when formation conditions are met but is rare; the pair has higher partnership-failure risk than public narratives suggest; solo with contract spot work is the most common shipping configuration and is under-described in public discourse.


The team-size decision should be made explicitly at the start. Not declaring drifts into informal collaborations without equity agreements, ending in dissolved partnerships, sunk-cost work, damaged friendships, and IP confusion. Alex declared solo with contract spot work, allocating roughly 2,000 USD across music, capsule art, and final-polish UI work — matching the puzzle project's scope and Alex's collaborator availability. The declaration stacks with Chapter 3's ambition declaration to define the project's operating system.

© Socratopia — socratopia.app← PreviousIndie vs Side-Project: Two Fundamentally Different Ambitions, Different RulesNext →The Month-4 Crisis: When Motivation Dies and Most Projects Quietly Die With It•*Alex declared solo plus roughly 2,000 USD in contract spot work for music, capsule art, and final-polish UI. What's your answer — and want to sketch out which slices of your own project you'd hand to contractors instead of dragging a co-founder into a multi-year marriage?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 5: The Month-4 Crisis: When Motivation Dies and Most Projects Quietly Die With It


It is month 4. Alex sits down at the kitchen table on a Sunday afternoon. The project is open in the editor. Three puzzles need to be built today, plus a UI fix that has been sitting in the backlog for two weeks. Alex has 6 hours blocked out. There is coffee.


Alex stares at the screen. The motivation that was easy and reliable for the first three months is gone. Not transformed, not redirected, just gone. The puzzles do not feel exciting to design. The UI fix feels tedious. The thought "why am I doing this" appears, and Alex notices it, and the noticing does not produce an answer. Alex does an hour of low-energy work, makes one of the three puzzles, and closes the editor.


This is the month-4 crisis. It is one of the most important phenomena in indie game development, and it is the moment when the largest single share of indie projects quietly die. Not dramatically. Not with a moment of decision. The developer just stops opening the editor as often. Weeks pass. Then months. The project remains in the developer's head as "the project I'm working on," but the work is no longer happening. After a year of this slow fade, the developer admits to themselves that they have stopped, and the project joins the half-finished pile.


My subject here is that phenomenon, and why it is *predictable*. The crisis is not a personal failing. It is a phase that essentially every indie developer goes through, and it has structural causes. I also want to distinguish two crises that feel identical from inside but call for very different responses: "the project is wrong" (rare, and quitting is right) versus "I am tired" (common, and quitting is wrong).


By the end, Alex will have a protocol for the crisis, will have applied it, and will be in month 5 still working.


## 5.1 Why Month 4


The month-4 crisis hits at around month 4 because of a structural property of how indie motivation works. The structure has three components, which combine to produce the predictable timing.


*Component 1 — Newness wears off*: A new project produces a real motivation reward from being new. The variety of new design questions, new technical problems, and new aesthetic decisions provides a stream of small dopamine hits independent of the project's deeper value. Newness reliably lasts 8 to 16 weeks before it fades. After that, the new-thing reward is gone; what is left is whatever intrinsic reward the project provides.


*Component 2 — The Steam-page-fantasy phase ends*: For the first weeks of a new project, the developer can sustain themselves on the fantasy of the finished project (the Steam page, the player reactions, the launch). The fantasy works as fuel because it is unfalsified by reality. By month 3 or 4, the gap between the fantasy and the actual unfinished state of the project becomes visible. The fantasy is no longer comforting because it is now contrasted against the slow real progress. The fuel source dries up.


*Component 3 — The middle of the work is unrewarding*: The interesting design decisions in a small indie game cluster at the start (the core mechanic, the look, the overall structure) and at the end (the polish, the launch, the player reactions). The middle is implementation of the decisions that were made early. Implementation is necessary, takes most of the project's actual hours, and is not as inherently rewarding as the early design work. Month 4 is in the middle.


These three components converge. The newness reward is gone. The fantasy fuel is gone. The work itself is at its least intrinsically rewarding phase. The developer feels, with great clarity, that they no longer want to work on the project. The feeling is real, has structural causes, and is not specifically about the project being wrong.


### Common Misconception


The misconception is that the month-4 motivation drop is a signal that the project is wrong, prompting the developer to quit. The interpretation is wrong almost every time: the loss of motivation has structural causes that apply to any project at this phase, not specific causes about this project. Quitting and switching just restarts the same 4-month cycle (the seven-projects-in-three-years pattern from Chapter 1). The correct response is to recognize the crisis as a phase and apply the 30-day pause protocol; motivation typically returns by month 6 or 7 as the developer recovers reserves and the work moves into different phases.


## 5.2 Two Crises That Feel the Same


The crisis presents in one way from inside (the loss of motivation, the question "why am I doing this," the avoidance of the editor), but has two structurally different versions, with opposite correct responses.


### Definition: The Tired Crisis


The *tired crisis* is the predictable month-4 phase: motivation drops because newness has faded, the implementation middle is unrewarding, and psychological reserves are depleted from sustained early work. The project is fine. The developer is tired. The correct response is the 30-day pause protocol (§5.3), after which work resumes.


### Definition: The Wrong-Project Crisis


The *wrong-project crisis* is the rare case in which sustained work on the project has produced specific information that the project is actually wrong: the design does not work, the core idea was unsound, the project is converging on something the developer does not want to make. The crisis arrives at a similar time (often around month 4 to 6) because it is also a phase when accumulated information about the project becomes hard to suppress. The correct response is to quit the project, after careful diagnostic work to confirm the diagnosis.


The two crises feel identical from inside. Both produce the loss of motivation, the avoidance of work, and the question of whether to continue. The distinguisher is not the feeling; the distinguisher is the *content* of the developer's thoughts about the project when they sit down to examine it carefully.


The tired crisis sounds like: "I don't want to work today. I don't know what to design next. The puzzles I made last week were fine but I don't feel any spark about them. I just want to read or sleep or do anything else."


The wrong-project crisis sounds like: "I sat down with the design last weekend and tried to imagine what puzzles 30 through 50 should look like, and they're all variations on what's already in the game. The mechanic doesn't scale. I've been hoping it would but it doesn't. The game is structurally a 15-puzzle game, not a 40-puzzle game, and I can't get from here to a 40-puzzle game without changing the core. If I change the core, I'm starting over."


The wrong-project content is *specific*. It is about features of the project that have become apparent through doing the work. It is not "I don't feel motivated"; it is "I have learned this specific thing about the project."


The tired-crisis content, by contrast, is *generic*. It is not about specific features of the project; it is about the feeling of being tired and uninspired. Generic content suggests a generic cause (the phase). Specific content suggests a specific cause (the project).


The 30-day pause protocol below is the right response when you are not sure which crisis you are in, because the pause will reveal the distinguisher. After 30 days of structured pause, the tired crisis lifts and motivation returns. The wrong-project crisis does not lift; the specific content remains specific.


## 5.3 The 30-Day Pause Protocol


When the crisis arrives, do not quit the project. Do not push through with willpower (which does not work for 30 days and produces resentment). Do the 30-day pause protocol.


The protocol has four elements:


**Element 1 — Reduce expectations dramatically.** For 30 days, the project's daily work target is one hour, not the previous level. The reduced target removes the daily failure of missing a 6-hour day. One hour is small enough that you can hit it on a low-motivation day. The reduced target prevents the worst symptom of the crisis: the spiral in which missing the target produces guilt, which produces avoidance, which produces more missed targets.


**Element 2 — Shift to the easiest available work.** For 30 days, the work is whichever item from the backlog is currently the most appealing or the easiest. Not the most important. Not the most strategic. The most appealing. If you feel like fixing UI bugs, fix UI bugs. If you feel like making music selections, make music selections. If you feel like polishing one of the already-built puzzles, polish it. The point is to maintain *contact* with the project, not to make optimal progress. Optimal progress will resume after the crisis lifts.


**Element 3 — Restrict the editor time.** Do not extend the daily session beyond one hour, even if motivation appears mid-session. The restriction sounds counterproductive but matters: extending mid-session produces a brief high that crashes the next day. The point of the protocol is to recover, not to grind through. Hold the line at one hour.


**Element 4 — Sleep and exercise as supporting practices.** For 30 days, prioritize sleep and exercise over project hours. These are not part of the protocol's project-judgment logic per se; they are practices borrowed from the broader literature on managing sustained psychological depletion, included here because the protocol's success in practice depends on them. The month-4 crisis is partly psychological depletion, and psychological depletion responds to rest, movement, daylight, and consistent sleep — basic interventions that are well understood outside the indie context and are imported here because the protocol does not work without them.


After 30 days of the protocol, sit down and assess. The tired crisis will have substantially lifted. Motivation will not be at month-1 levels but will be enough to sustain work; the project will feel possible again; specific work will feel actionable. At this point resume normal cadence.


If the crisis has not lifted after 30 days, that is data. Move to the wrong-project assessment.


## 5.4 The Wrong-Project Assessment


If 30 days of the pause protocol does not lift the motivation, the next step is a structured assessment to determine whether the project is actually wrong. The assessment is not "do I want to quit?" (the answer mid-crisis is yes regardless of the actual situation). It is "is there specific content to the wrong-project diagnosis?"


The assessment has three questions.


**Question 1: Apply the must-exist filter from Chapter 1, retroactively.** Re-run Alex's four-question filter (naming, absence, two-year, handoff) on the project as it stands today, with all the information you now have from four-plus months of work. If the filter still scores 3 of 4 or higher, the project is sound and the crisis is tired-not-wrong. If the filter scores 2 of 4 or lower, that is real evidence that the project may have been wrongly selected, and the wrong-project crisis is at least possible.


**Question 2 — Identify specific design problems that have emerged.** What have you learned about the project from doing the work that you did not know at the start? Are there structural design problems (the mechanic does not scale, the genre is wrong for the audience, the scope is fundamentally too large even after Chapter 2's cut)? If you can list 2 to 3 specific problems with specific manifestations, the wrong-project diagnosis is more plausible. If your list reduces to "I don't feel inspired," you are still in the tired crisis.


**Question 3 — Imagine the project finished, today.** Imagine the project is done, on Steam, with the cut-list scope you committed to in Chapter 2. Picture playing it for the first time. Picture other people playing it. Do you still want this game to exist in the world? Does it still feel important that it does? If yes, the project is sound, and your task is to return to work after a longer rest. If no, and you can articulate *why* not in terms of specific features (not in terms of general flatness), the wrong-project diagnosis is more plausible.


The honest output of the assessment is one of: "tired, return to work" (most common), "wrong, quit cleanly" (rare), or "I cannot tell yet, extend the pause and try again in 30 days" (legitimate, if the data is genuinely ambiguous).


Quitting cleanly, if that is the conclusion, means: stop the project, archive the work for possible future reference, take a 2 to 4 week break from indie work entirely, then revisit Chapter 1 to select a new project with the benefit of what you have learned. Do not switch projects mid-momentum; the momentum is gone, and switching now is the seven-projects-in-three-years pattern.


The rare wrong-project crisis, correctly diagnosed and acted on, is a project saved (in the sense that the indie's career is saved from the wrong project consuming the year). The common wrong-project misdiagnosis (deciding the project is wrong when it is actually fine and you are tired) is a project lost (in the sense that a sound project is abandoned for misread signals).


## 5.5 How the Crisis Differs by Configuration


The chapters 3 and 4 declarations shape how the crisis manifests.


For the **solo indie** (Alex's configuration), the crisis is private. Nobody else notices that motivation is gone. Nobody else suggests the pause protocol or the assessment. The solo developer must do the diagnosis on themselves, which is harder than diagnosis from outside because the developer is inside the crisis. The compensating factor: the solo developer also has no one else to lose. Quitting kills only the developer's project, not a partner's project too. The decision is fully theirs.


For the **pair**, the crisis is shared but usually asymmetric. One partner hits the crisis first; the other is still on their original schedule. The first partner's crisis tests the partnership directly: does the still-working partner support the pause protocol, or interpret the first partner's reduced output as flakiness? The asymmetric crisis is one of the strongest stress tests of a pair partnership, and partnerships that have not had explicit conversations about this scenario sometimes break down here.


For the **trio**, the crisis hits one of three at a time, with the other two continuing. The remaining two can absorb some workload temporarily and can provide social support. The trio configuration is more robust to the crisis than the pair configuration because the missing partner can be carried more easily by two than by one. This is one of the structural reasons the trio is the indie sweet spot when it works.


The configuration also shapes the wrong-project assessment. A solo developer's "the project is wrong" conclusion is a clean decision; they quit, eat the sunk cost, and restart. A pair's wrong-project conclusion is a partnership-level decision (do both partners agree?); a trio's is even more complex (do all three agree? what about the one who is more committed?). The structural advantage of solo (clean decisions) becomes more visible in crisis moments.


## 5.6 What the Postcard View Doesn't Show


The public narrative of indie game development almost never describes the month-4 crisis. Successful indie devs do not write blog posts titled "The Month I Stopped Wanting to Work on My Project." They occasionally mention it in passing, in podcasts, often softened ("there were tough weeks in the middle"), but the structural account of the crisis as a predictable phase is largely absent from public discourse.


Why is the crisis absent? Two structural reasons.


*The published indie literature is dense with finished projects*: successful indies have, by definition, navigated the month-4 crisis and continued. By the time they publish retrospectives, the crisis is in the past, and the relevant content is the *output* (the shipped game, the design decisions, the launch numbers). The middle-of-project crisis is invisible from a successful endpoint.


*The unsuccessful projects do not publish at all*: most projects that die at month 4 die without retrospective. The developer simply stops working and never writes about why, because writing about quitting feels worse than quietly moving on. The unpublished postmortems of failed-at-month-4 projects are an enormous invisible literature. If they were visible, the crisis would be obvious and named.


A useful follow-up: this means the indie developer hitting the month-4 crisis for the first time has almost no public reference for it. They feel uniquely struck, uniquely uninspired, uniquely failing. The reality is the opposite: the crisis is so common as to be definitional of the indie experience. The lack of public reference is itself a structural problem in the indie literature, and it produces real harm: developers misread the crisis as personal failing and quit unnecessarily.


Reframing the crisis as a predictable phase is one of the most valuable pieces of information this book offers, because the reframing dissolves the personal-failing reading. The crisis is not about you. It is about month 4. Many people who shipped great indie games sat at their kitchen table in month 4 with no motivation and could not see how they would continue. They continued by doing the protocol, by reducing their daily target, by sleeping more, and by waiting it out. That is the real story of the months no one publishes about.


## 5.7 Refusing the Burnout-as-Badge Frame


A related cultural pattern: indie developers sometimes describe the month-4 crisis (and other crises) in the language of "the grind," "pushing through," "earning your shipped game," "the badge of crunching through it." The frame treats the crisis as a virtue moment, in which the developer's worth is proven by their willingness to suffer through.


The frame is harmful in multiple ways. It glorifies a phase that does not need to be suffered through; the pause protocol works precisely because it does not require pushing through. It produces guilt in developers who do not feel willing to suffer (which is most of them). It reinforces the cultural pattern of self-imposed crunch (Chapter 6 and Chapter 18 return to this), which produces worse work and worse mental health. And it discourages talking about the crisis in any frame other than the heroic one, which keeps the crisis private and unsupported.


My stance is to refuse the burnout-as-badge frame, and to name the crisis as a phase that has a protocol response. Pushing through is not the only option, is not the best option, and is not the indie virtue. The indie virtue is shipping; the protocol is what produces shipping; the protocol is rest and reduced target, not pushing through.


This refusal also affects how you talk to other indies. When a friend describes pushing through a crisis, the supportive response is not "good for you, hang tough." The supportive response is "are you sleeping? have you reduced your daily target? what's the protocol?" The frame matters because the frame is what indies in communities reinforce in each other, and changing the frame requires explicit work in conversation.


## 5.8 Decided vs Defaulted


The Defaulted response to the month-4 crisis is to push through with willpower (which fails after a week or two), then to quietly reduce work without admitting it (avoiding the editor, going through the motions), then to feel guilty about reduced work, then to drift toward quitting because the guilt becomes unmanageable, then to either quit or restart with a new project. This is the failure path, and it accounts for a meaningful portion of unshipped indie projects.


The Decided response is to recognize the crisis as a predictable phase, apply the 30-day pause protocol explicitly, conduct the wrong-project assessment if the protocol does not lift the crisis, and accept the assessment's honest output. The Decided path does not require pushing through and does not require quitting; it allows the phase to pass while maintaining contact with the project.


Defaulted is what most indies do because the pause protocol feels counterintuitive (working less to recover? that sounds like quitting). Decided is what the structural account of the crisis supports. The cost of Decided is a 30-day stretch of low output that some developers experience as failure; the cost of Defaulted is the project entire.


## 5.X Exercises


### Concept Check


**Q1.** What are the three structural components that combine to produce the month-4 crisis at the predictable time, and why does their convergence matter?


Hint
Newness, fantasy, and the work itself.


**Answer:** (1) Newness wears off: the new-thing reward fades between weeks 8 and 16. (2) The Steam-page-fantasy phase ends: the imagined finished project stops fueling work once real progress can be contrasted against it. (3) The middle of the work is unrewarding: design decisions cluster at start and end; the middle is implementation without the same intrinsic reward. Convergence matters because all three drop at once, removing every motivation source simultaneously. The developer experiences this as sudden and unexplained, but it is structurally predictable. Knowing the convergence makes the crisis interpretable as a phase, not a personal failing.


**Q2.** Describe the distinguisher between the tired crisis and the wrong-project crisis. What is the test that separates them?


Hint
The feeling is the same. The content of the thoughts differs.


**Answer:** Both crises produce identical feelings (loss of motivation, editor avoidance, "why am I doing this"). The distinguisher is the *content* of the developer's thoughts on careful examination. The tired crisis produces *generic* content (uninspired, no spark, want to do anything else); the wrong-project crisis produces *specific* content (the mechanic does not scale, this design problem keeps reappearing, the game is converging on something I do not want to make). Generic content signals generic cause (the phase); specific content signals specific cause (the project). The 30-day pause protocol is the test: tired crises lift; wrong-project crises do not.


**Q3.** Why is "pushing through with willpower" the wrong response to the month-4 crisis?


Hint
There is both an empirical reason and a structural reason.


**Answer:** Empirically: willpower does not work for the duration the crisis lasts (typically a month or more). It is a depletable resource; a sustained push at low motivation runs out within a week or two, leaving the developer worse off than before (deeper depletion plus guilt about the failed push). Structurally: the crisis has biological and psychological roots (depleted reserves, lost fantasy-fuel, unrewarding work phase) that respond to rest, reduced target, sleep, and time — not willpower. The reduced-target protocol works precisely because it does not require willpower; one hour of contact is small enough to sustain at low motivation.


### Application Problems


**Q1. (Spine-project)** Alex hits the month-4 crisis. They apply the 30-day pause protocol. After 30 days, they sit down to assess. Motivation has partially returned (not to month-1 levels but enough to feel that work is possible); they have built three puzzles during the pause at low intensity; they slept more and exercised somewhat. Run through the assessment for Alex. What should Alex conclude, and what should the next 30 days look like?


Hint
Partial return of motivation is what the protocol is supposed to produce. The question is whether the wrong-project assessment is still needed.


**Answer:** Alex's situation is the textbook successful pause-protocol outcome. Motivation has partially returned (the protocol worked); some work was made during the pause (contact with the project was maintained); rest happened (the depletion eased). The wrong-project assessment is *not* needed at this point, because the protocol's success indicates the crisis was tired, not wrong.


The next 30 days for Alex should look like:


- *Resume normal cadence carefully*: increase the daily target back to the pre-crisis level, but over 1 to 2 weeks rather than immediately. A sudden jump from one-hour days to six-hour days risks immediate re-depletion. A graduated increase respects the psychological recovery still in progress.


- *Maintain the sleep and exercise patterns*: the rest practices that helped during the pause should continue. They are not crisis-specific; they are sustaining the recovery and preventing the next crisis from arriving as soon.


- *Notice the early-warning signs of the next crisis*: the month-4 crisis is the largest, but the slog includes secondary motivation dips that can arrive at month 7 to 8 (a smaller version) and month 11 to 12 (a third version, often around the half-way point when the remaining work feels equal to the work done so far). Each subsequent dip is smaller than the previous if the protocol is reapplied early. Alex should know to recognize and respond to these.


- *Resume scope discipline*: the crisis recovery is not a license to add scope. The cut list from Chapter 2 still holds; the recovery does not change the hour budget. Returning to work should resume the cut-list scope, not expand to a new scope that the post-crisis Alex might rationalize as "now that I am recovered I can do more."


The broader point applies: Alex's experience of the crisis and the protocol is what the structural account predicts. The crisis is a phase; the protocol is the response; the project continues. Alex's likely retrospective ("I was in a rough patch around month 4, took a step back, came back") is the most common pattern in successful indie shipping, and is what nobody publishes about.


**Q2.** A developer reports that they applied the 30-day pause protocol and after 30 days their motivation is still gone. They sit down to do the wrong-project assessment. Their answers are: (Q1) the must-exist filter scores 3 of 4 still (specifically, Q1 naming, Q3 two-year, Q4 handoff still pass; Q2 absence is borderline because a similar game was announced by another developer during the pause); (Q2) they have identified one specific design problem (the core loop feels less fun after extended play than they hoped) but cannot list more; (Q3) they imagine the project finished and still want it to exist but feel less excited than at month 0. What is the honest diagnosis, and what should they do?


Hint
The protocol did not fully work, but the wrong-project content is also weak. Consider a third possibility.


**Answer:** The honest diagnosis is *ambiguous*, leaning *deep tired* rather than wrong-project. The data:


- The must-exist filter at 3 of 4 is still a passing score; Q2's downgrade is from external information (a competing announcement), not from a flaw in the developer's project. A competing game does not make this developer's project wrong; the two games can coexist, and "someone else is doing something similar" is a normal indie experience, not a quit signal.


- The specific design problem identified is one (the core loop being less fun than hoped) which is real but is a *fixable* design problem rather than a structural failure. Almost all indie projects have one to several specific design problems at the middle of development; the question is whether they are addressable within the project's scope. The fact that the developer cannot list more problems suggests the project is not fundamentally broken.


- The imagined finished project still feels worth existing but less exciting; this is consistent with both the deep-tired diagnosis (excitement is a motivation-state-dependent feature; it returns with rest) and the wrong-project diagnosis (the project is genuinely less compelling than hoped). The signal is ambiguous.


The third possibility to consider: the protocol's standard duration (30 days) was insufficient for this developer's specific level of depletion. Some crises are deeper than the standard protocol addresses, and require 60 or 90 days of reduced-target pause before lifting. The signs of "deep tired" are: motivation is still gone, but the wrong-project content is generic rather than specific. The developer's data fits this pattern better than it fits wrong-project.


Recommended path:


1. *Extend the pause protocol for another 30 days*, keeping the reduced target and sleep practices in place. Re-assess at day 60. This is the cheapest and lowest-risk option.


2. *In parallel, address the one specific design problem*. The core loop being less fun after extended play is fixable: design a small experiment to address it (a new variation, a new constraint, a new objective layered on top). Implementing the experiment in the reduced-target phase serves both as low-pressure work and as data on whether the project can be saved.


3. *Re-run the assessment at day 60*. If motivation has returned, resume work. If motivation is still gone but the design experiment showed promising results, extend another 30 days and continue iterating. If motivation is still gone and the design experiment did not help, the wrong-project diagnosis becomes more credible, and quitting at day 90 (with three months of structured pause behind the decision) is a reasonable honest move.


What the developer should *not* do: quit at day 30 on the basis of ambiguous data. The protocol's purpose is to produce data, and 30 days of ambiguity is data for "extend, do not quit yet," not for "quit." Quitting on weak evidence reproduces the seven-projects-in-three-years pattern; resisting the urge to quit when the evidence is weak is part of the discipline of long-form indie work.


**Q3.** A pair partnership: developer A hits the month-4 crisis hard, while developer B is still working at full pace. Developer A reduces their output dramatically (to about 20% of pre-crisis); developer B notices and feels resentment because they are now carrying the project. They have not previously discussed this scenario. What should they do?


Hint
The conversation that should have happened earlier is happening now. What is the structure of the conversation that resolves it without breaking the partnership?


**Answer:** This is the classic asymmetric-crisis test of a pair partnership, and the partnerships that navigate it successfully share a structure for the conversation that resolves it.


The conversation should cover:


1. *Reframe the crisis as a phase*: developer B should be brought up to date on the structural account of the month-4 crisis. Developer B's resentment is partly because they are interpreting developer A's reduced output as flakiness or weak commitment. Knowing the structural framing changes the interpretation: developer A is not slacking; they are in a phase that almost every indie hits. The reframe does not make the workload imbalance acceptable indefinitely, but it changes what developer B is responding to.


2. *Acknowledge the workload imbalance honestly*: developer B is, in fact, carrying more of the project right now. This is real and matters. Pretending it does not matter ("we're a partnership, of course we cover for each other") is a way of suppressing legitimate frustration that re-emerges later as resentment. The conversation should name the imbalance and acknowledge that it is hard on developer B.


3. *Agree on a duration*: how long can developer B carry the extra load before the situation needs to change? A reasonable answer is 30 to 60 days, matching the protocol duration. If developer A's protocol does not lift the crisis in 60 days, the situation moves to a wrong-project assessment that involves both partners.


4. *Reciprocity expectation*: develop B will likely hit their own crisis later in the project (possibly during the polish phase or pre-launch). When that happens, developer A covers for B in the same way B is currently covering for A. The expectation is symmetric over the project, not balanced day by day.


5. *Adjust scope or timeline if needed*: if the partnership cannot absorb the temporary imbalance without unacceptable strain, adjust the project's scope or timeline to relieve some pressure on B during A's pause. The cut list (Chapter 2) is the document; some wishlist items may need to be cut, or the launch window may need to extend.


6. *Plan for the next time*: the conversation that should have happened in Chapter 4 (about how the partnership handles crises) is happening now. Capture the agreement so it does not need to be re-derived next time. Add it to the partnership's working agreement.


What the partners should not do: developer B should not interpret A's crisis as evidence of weak commitment; developer A should not push through to relieve B's resentment (the protocol works because A is not pushing through; pushing through would make A's crisis worse and B's resentment also worse downstream). The structural framing supports the partnership; pretending the crisis is moral failure undermines it.


If the conversation reveals deeper issues (developer B has been resentful for reasons beyond the current crisis; developer A has been considering quitting beyond just this phase), the conversation has surfaced what would have come out at the next stress point regardless. Better now than later. Honest partnerships sometimes dissolve when the honest conversation reveals incompatibility; partnerships that suppress the honest conversation dissolve later, more expensively.


**Q4. (Self-diagnosis)** Have you ever quit a project at what was, in retrospect, a month-4 crisis? If yes, what specifically did you tell yourself about why you were quitting, and how does that explanation hold up against the specific-vs-generic-content distinguisher?


Hint
This is a memory exercise. The honest answer may be surprising.


**Answer:** This is a self-diagnosis; the answer depends on your specific history. A few patterns that are common.


If you quit a project at month 4 of a similar project and told yourself "this project was wrong for me" or "this was not the right idea after all," check what specific content supported that diagnosis. If the content was generic ("I lost interest"; "the magic was gone"; "I just wasn't feeling it"), I am suggesting you may have misdiagnosed a tired crisis as a wrong-project crisis, and the project that you quit may have been salvageable with the protocol. This is uncomfortable to recognize but is informative; it changes how you should respond to the next month-4 crisis (or this current one if you are in it).


If the content was specific ("this mechanic does not scale to a full game"; "the core loop is fundamentally less fun than I assumed"; "the audience for this game does not exist"), the diagnosis was probably correct, and the quit was the right move. Specific content remains specific after the protocol; the wrong-project crisis is real and is the correct response to it.


A common third pattern: you quit at month 4 with what felt like specific content at the time, but in retrospect the content was rationalization (you came up with specific-sounding reasons after the motivation drop, not before). This is hard to catch from inside, and is one reason the 30-day pause protocol is so valuable: the protocol takes the post-rationalization out of the diagnosis. After 30 days of rest, if the specific content is real, it remains; if it was rationalization, it dissolves and what is left is the recovered motivation. The protocol turns reason-finding into reason-testing.


The honest move with past quits is not to assign blame retroactively. It is to update your current pattern: be more skeptical of mid-crisis specific-content diagnoses, apply the protocol before acting on them, and trust the protocol's output more than the in-crisis judgment. The next time you feel the crisis, you have a better default response.


### Think Deeper


**Q1.** I'm arguing that the month-4 crisis is largely invisible in public discourse about indie game development. What would change if this crisis were explicitly named and described in public-facing indie content (podcasts, mainstream coverage, GDC talks)?


**Discussion:** Several plausible second-order effects.


*Fewer mistaken quits at month 4*: more indies recognize the crisis as a phase and apply the protocol instead of quitting; more shipped projects across a cohort.


*Better community support*: indies recommend the protocol to friends in crisis rather than "push through" or "maybe it's not for you." Communities develop language for the crisis.


*Calibrated expectations*: aspiring indies expect the crisis and do not interpret it as personal failure when it arrives.


*Risk — glamorization as "the badge"*: if named publicly, the burnout-as-badge pattern may attach, and suffering through becomes the thing to celebrate. The protocol-based framing must be paired with explicit refusal of the badge frame; otherwise the discourse makes things worse.


The cure is not just to name the crisis but to name it *with the protocol response built in*: "the month-4 crisis is real, has structural causes, and the response is the 30-day pause protocol." Naming without the protocol risks the badge frame; naming with it channels the discourse toward recovery.


This book is part of that attempt. Readers who find the framing useful are encouraged to share it — not to evangelize, but to make it available when it would help someone.


**Q2.** Consider the protocol's element of "sleep and exercise." How does this element fit into a chapter that is otherwise about project judgment? Is its inclusion overreach, or is it load-bearing?


**Discussion:** The element is load-bearing, and the project-judgment framing is intentional.


Sleep and exercise are not self-help overlays on top of the project; they are inputs to its productive function. The month-4 crisis is partly psychological depletion, and depletion responds to the same interventions as physical depletion — rest, movement, light, sleep regularity. Treating these as "personal life" outside the project is a misframing. They are inside the project because they affect the developer's ability to do the work.


Including them in the protocol also resists self-imposed crunch. If sleep is outside the project, it is the first thing crunched when schedule slips. If sleep is inside, crunching it is a project decision with project consequences, and the calculation changes. Most indies who cut sleep to make a deadline produce worse work than they would by sleeping and shipping a few days late.


More generally: indie game development is a sustained personal-energy enterprise, and the sources of personal energy (sleep, exercise, social contact, time off) are project inputs, not distractions. Managing them deliberately is part of project judgment — not a wellness framing imported from outside, but part of my argument about what produces shipped games. The protocol works precisely because it includes them.


**Q3.** Imagine an indie developer who is in the middle of the month-4 crisis as they read this chapter. The protocol seems hard to accept (reducing daily target feels like giving up; sleep feels selfish; the wrong-project assessment after 30 days feels like a long time to wait). What is the argument for trying the protocol anyway, and what is the cost of refusing it?


**Discussion:** The argument is structural: the alternatives all have worse outcomes.


*Push through with willpower*: empirically does not work for the duration of the crisis. Produces deeper depletion and a worse state at the end than at the start.


*Quit immediately*: replaces a tired crisis (which would lift with rest) with a sunk-cost loss plus the seven-projects-in-three-years pattern repeated.


*Drift — neither pushing nor explicitly resting*: the most common and worst alternative. The developer reduces work without admitting it, accumulates guilt, drifts toward implicit quitting without a decision. Crisis unresolved, project unmaintained, developer unrested.


The protocol, by contrast, has known structure: 30 days of one-hour daily work plus sleep, then assess. Its discomfort is upfront and bounded; the alternatives' discomfort is diffuse and unbounded.


The cost of refusing is, statistically, approximately the loss of the project — with probability high enough that the trade is not close. The cost of the protocol is 30 days of reduced output, a fraction of the project's total time and recoverable. The math is not symmetric.


Try the protocol because the alternatives are worse, not because it is comfortable. Everything in this region of the project is uncomfortable. The structural reasons it works do not depend on belief — it requires execution, not faith. If at day 30 it has not worked, the wrong-project assessment is honest and quitting cleanly is the right move. The protocol produces the data to decide well rather than mid-crisis.


## Chapter Summary


The month-4 crisis is the predictable phase when indie motivation drops because newness has faded, the Steam-page fantasy no longer fuels the work, and the middle of the project is the least intrinsically rewarding phase. It is structural, not personal; it hits essentially every indie developer.


Two crises feel identical but require opposite responses. The tired crisis (common, fixable with rest) produces generic content — "uninspired, no spark." The wrong-project crisis (rare, fixable only by quitting) produces specific content — "this mechanic does not scale, this design problem keeps reappearing." The 30-day pause protocol — reduce daily target to one hour, shift to the most appealing work, restrict editor time, prioritize sleep and exercise — both treats the tired crisis and diagnoses the wrong-project crisis (tired lifts after 30 days; wrong-project does not).


The cultural pattern of burnout-as-badge should be refused. Pushing through is not the indie virtue; shipping is, and the protocol is what produces shipping. Alex applied the protocol, recovered partial motivation by day 30, and resumed at graduated cadence.

© Socratopia — socratopia.app← PreviousSolo vs Pair vs Trio: The Team Decision and the Rare 3-Person Sweet SpotNext →Feature Creep That Looks Like Progress: The Failure Mode That Feels Like Velocity•*Alex ran the protocol, recovered partial motivation by day thirty, and went into month five still working — refusing the burnout-as-badge frame. Next time you hit your own version, want to walk through the four elements together and decide which one is hardest to commit to?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: Feature Creep That Looks Like Progress: The Failure Mode That Feels Like Velocity


Alex is at month 5. The crisis has lifted. Energy is back. On a Tuesday evening, Alex sits down to build puzzle 12, looks at the cut-list document from Chapter 2, and notices a new idea that just struck them on the walk home: what if there was a *meta-puzzle layer* in which solving normal puzzles in a specific order unlocked a hidden meta-puzzle? It would be elegant. It would add depth without adding much puzzle-design work, since the meta-puzzles would be combinations of existing rules. It would give the game a satisfying late-game payoff.


Alex spends the evening prototyping the meta-puzzle layer. They make real progress. The prototype works. The new idea feels fresh and alive. Alex closes the editor feeling great about the project for the first time in weeks.


This is feature creep, and the trap of it is in the last sentence. The first time after a crisis that the project feels alive again, the energy is so welcome that it overrides the discipline that should be filtering it. The new feature feels like recovery. It is in fact a different mechanism: the introduction of newness back into a project that had run out of it. The newness, not the merit of the feature, is what feels good. Alex did not add a feature because it was the right feature; Alex added a feature because Alex had crashed and needed the new-thing reward to feel motivated again.


My subject here is the failure mode of feature creep specifically as it operates in the indie middle-of-project: the period after the month-4 crisis lifts but before the polish phase begins, roughly months 5 through 12 for a typical 18-month project. Most scope-discipline literature treats feature creep as a problem of insufficient planning. I'm arguing something different: in the indie context, feature creep is most often the symptom of a motivation system that has discovered an exploit, and the exploit is "introduce newness to get the newness reward back."


## 6.1 Why Feature Creep Feels Like Progress


Feature creep, as a phenomenon, is well known: developers add features beyond the planned scope, the project grows, the shipping date slides. What is less well documented is *why it feels good while it is happening*.


Feature creep feels like progress because it produces real artifacts. The meta-puzzle prototype Alex built on Tuesday night is real code, real puzzles, real working software. Alex made a thing that did not exist before. By any local measure (lines of code, design problems solved, prototypes built), Alex was productive. The local measure is what the developer perceives in the moment, and the local measure says "good evening of work."


What the local measure does not capture is the *direction* of the work. The meta-puzzle layer is not on the cut list. The hours spent on it are hours not spent on the cut-list work that does remain. The remaining cut-list work has not been reduced; the available hours have. The relationship between scope and time has gotten worse, even though the local measure said it got better.


This is the structure of all motivated cognition: the local feedback is good (it felt productive, it felt right), and the global feedback is bad (the project is now further from shippable than it was this morning). The discrepancy between local and global feedback is the engine of feature creep. The developer sees the local signal clearly and the global signal not at all, and acts on what they see.


### Common Misconception


The misconception is that feature creep can be prevented by being "disciplined" — having strong willpower about not adding features. Willpower-based discipline does not scale across an 18-month project (willpower runs out, per Chapter 5). The cure is structural, not motivational: the written cut list, periodic re-examination against the three-month forced-ship test, and explicit treatment of any scope addition as a negotiation against the cut list rather than a free addition. A feature added without the negotiation is not undisciplined willpower failure; it is the absence of a structural check.


## 6.2 The Three-Month Forced-Ship Test


The most reliable structural test for feature creep is the three-month forced-ship test. It is a thought experiment with a simple form:


If you had to ship the game in three months from today, what would you cut?


Write down the list. The list is what would have to come out for the game to ship at the three-month horizon. Compare the list to your current cut list. The features on the three-month list that are not already on the cut list are features that have crept in since the cut list was written. Either they belong on the cut list now (most likely) or they should be promoted to core with a corresponding cut elsewhere (rarely, and only with explicit reasoning).


The test does two things. First, it makes the scope situation legible: you cannot run the test without confronting the gap between your current scope and your shippable scope. Second, it surfaces the creeping features specifically: any feature that is on the "would have to cut" list is a feature that should not have been added without negotiation.


For Alex at month 5, the three-month forced-ship test reveals the meta-puzzle layer as the feature that would be cut first if shipping were forced. The meta-puzzle layer is not yet so embedded in the project that it would block shipping (a few hours of work could remove it cleanly). The test names it as creep. Alex's response options are: (a) cut the meta-puzzle layer back out of the project, returning to the cut list; (b) promote the meta-puzzle layer to core, with explicit corresponding cuts of equivalent hours from existing core features; (c) move the meta-puzzle layer to wishlist, where it will be implemented only if core ships early.


Option (a) is the default. The feature was not negotiated; the negotiation now would have to overcome the prior that the original cut list was correct. Option (b) is rare and demands a strong case (why is this newly necessary?). Option (c) is the moderate middle, but is itself dangerous: a wishlist item that was added under post-crisis motivation often becomes a "soft core" that the developer protects from cuts later. The honest default is (a), and Alex should commit to it unless the case for (b) is concrete.


The test should be run roughly monthly during the middle-of-project phase, and quarterly during slower-changing phases. It does not require any tooling; it requires honesty and the willingness to remove work you have already done. The removal is psychologically the hardest part, and most developers refuse it. Most developers also ship late or never.


## 6.3 The Cut List Is a Living Document


The cut list from Chapter 2 is not a one-time exercise. It is a living document that needs maintenance. Each time you discover a new feature opportunity, the discovery enters the cut list as a candidate, not as a default addition. Each time you complete a core feature, the cut list updates to reflect the new state.


What the cut list does *not* do: it does not protect itself. The developer protects it, by treating any scope change as a documented decision against the cut list. A feature added without a cut-list update is undocumented scope, and undocumented scope is invisible — which means it cannot be reasoned about, defended, or honestly evaluated. Invisible scope is the canonical state of creeping projects.


A practical structural recommendation: keep the cut list in a file in the project repository, alongside the code. Every time you add a feature, edit the cut list. Every time you have an idea, write it in a clearly marked "ideas" section of the cut list with a date, and decide each one against the cut list within a few days. Ideas that are not promoted to core or wishlist within a week become cut by default. The default-cut-after-a-week is a key structural property: it converts unilateral scope addition into explicit promotion, and most ideas do not survive promotion when they have to compete against existing core.


## 6.4 The Scope-Discovery Pattern


There is a related but distinct phenomenon worth naming: *scope discovery*. Sometimes, in the course of implementing a planned feature, you discover that the feature is actually two features, or that it depends on infrastructure work you had not budgeted, or that it cannot be made fun without an adjacent feature you did not plan. The discovered work is not feature creep in the willpower-failure sense; it is real new information about what the cut-list features require.


The honest response to scope discovery is to update the cut list with the new information: either add the discovered work (with corresponding cuts elsewhere to maintain hour budget), or downgrade the original feature (the version of the feature that survives is now smaller, and the dropped sub-feature joins the cut list).


The honest response is *not* to absorb the scope discovery silently into the project's hour overrun. Silent absorption is how the 18-month project becomes the 24-month project: scope discovery accumulates across features, each absorption seems small, the total becomes invisible until it is large.


Distinguishing creep from discovery is part of the cut-list discipline. Creep is "I had a new idea while making coffee." Discovery is "I tried to implement X and X requires Y, which I did not budget." The two have different remedies. Creep gets cut. Discovery gets renegotiated. Both go through the cut list document.


One pattern worth flagging: when you read about a successful indie's shipped game, try to estimate what was *not* in it. Most of what was not in the game was features the developer wanted, considered, prototyped, and removed before shipping. The visible game is the surviving subset; the daily scope hygiene that produced it is invisible from outside. New indies looking at famous shipped games and saying "I should be able to do that" are missing the cut-list discipline that made the famous game achievable in the first place.


## 6.5 What Alex Actually Did with the Meta-Puzzle Layer


The §6.1 narrative ends with Alex applying the cut list cleanly: the meta-puzzle layer is creep; it goes on the cut list as cut; the project continues. That is what Alex *should* have done. What Alex actually did, the first time, was different, and is worth naming because it is the recognizable failure mode that the clean version glosses over.


Saturday morning analysis went well. Alex identified the meta-puzzle layer as a candidate; ran the three-month forced-ship test; decided the layer should be cut. So far so good. But on Sunday afternoon, Alex sat down to formally update the cut list, and the cut entry felt unduly harsh. The idea was *good*. The prototype already worked. Cutting felt like throwing away a real piece of design work for the sake of bureaucratic tidiness. Alex compromised: instead of moving the meta-puzzle layer to cut, Alex moved it to wishlist, with a private "if puzzles 1-30 finish ahead of schedule, I'll revisit this" note.


By month 7, the wishlist designation had quietly degraded. Alex had been thinking about the meta-puzzle layer for three months. Notes accumulated in a side document. Two evenings here, a Saturday morning there, were spent prototyping a refinement to the layer that was "purely exploratory" — not committed work, just sketching. A music track candidate that suited the meta-layer was bookmarked. The work was diffuse and untracked.


At month 8, Alex ran the three-month forced-ship test again and found that the meta-puzzle layer was now sitting on roughly 80 hours of partially-integrated work (prototype, design notes, integration scaffolding, a half-built UI element to display meta-puzzle state). The 80 hours had not appeared as a budget line item; they had been distributed across many small sessions that each felt like "exploratory" rather than committed work. Alex's actual cut-list scope had grown by 80 hours without going through the cut-list negotiation.


What went wrong: the wishlist designation was used dishonestly. A genuine wishlist item is "I will add this if a core item finishes early." Alex's actual relationship to the meta-puzzle layer was "I am attached to this and want to keep working on it"; the wishlist label was a way of preserving that attachment without committing to it explicitly. The honest move at the original Sunday decision would have been to cut the meta-puzzle layer cleanly. The compromise was the failure mode.


Recovery at month 8: Alex declares the meta-puzzle layer fully cut, archives the 80 hours of work into the "future projects" file, and accepts that the work is sunk. Alex also revises the cut-list discipline: any item that sits on the wishlist for more than 4 weeks without a specific qualifying event (a core item shipped early) is automatically demoted to cut. Wishlist is a holding pattern, not a soft-core staging area.


The cut list works only if the cut/wishlist/core distinction is enforced honestly. A wishlist item used as soft-core is creep wearing a wishlist label. The cut list does not protect itself; the developer's honesty about which category each item is in is what protects it. When in doubt, cut.


## 6.6 What the Postcard View Doesn't Show


Famous shipped indie games look complete in retrospect. The as-shipped feature list is the design — players experience it, retrospective coverage describes it, the developer's later interviews discuss it as if it were the planned scope from day one. What is structurally invisible is the cut list that produced the shipped feature list: the dozen features per surviving feature that were considered, prototyped, and removed; the half-built systems that never made it into the visible build; the entire mechanics that were the original game before it became the shipped game.


The famous developer's casual retelling — "we focused on the core loop and trimmed everything else" — describes the outcome but not the discipline. The "everything else" was specific features the developer had emotional investment in. Trimming them required the cut-list discipline applied repeatedly across months. The retelling makes the trimming sound like one-time clarity; the actual process was dozens of small painful decisions, each one resisting the local pull to keep the feature and add to scope.


A new indie playing the shipped game and saying "I want to make something like this" is modeling on the visible artifact and not the invisible discipline. The artifact looks small and focused; the discipline that produced the smallness is invisible. The new indie's first feature list is therefore systematically larger than the as-shipped scope of the inspiration game, because the new indie has not yet done the cutting. The shipped scope is the *output* of cutting; new lists are *input* — pre-cut.


The honest reference: when you encounter a shipped indie game whose scope you admire, assume the developer rejected three to ten features for every feature they kept. The cut list is invisible because cut features leave no shipped artifact; the visible game is the cut list's residue. Aspiring to the visible game without doing the cut work reproduces the bloated-first-feature-list pattern §6.1 names.


## 6.7 Decided vs Defaulted


The Defaulted path on feature additions during the slog is silent absorption. A new feature idea arrives; the developer prototypes it without writing it down; the prototype works and gets integrated; the cut list is never consulted; the hour budget is not updated; the feature is now part of the project's scope by inertia rather than by decision. Over six months, twenty features arrive this way; the cumulative effect is invisible because no single addition felt large; the project ends up 40% over scope without anyone having decided to make it so.


The Decided path is the cut-list document as the obligatory routing layer for every scope change. New ideas enter as candidates with dates; the three-month forced-ship test runs monthly during the slog; every promotion to core requires explicit displacement of an existing core item; wishlist items default to cut after 4 weeks of holding pattern. The cut list is the structural defense, and the discipline is the developer's commitment to route every change through it.


Defaulted feels like trusting the design instincts; Decided feels like bureaucratic overhead. The trust framing misreads the situation: design instincts during the slog are systematically biased toward adding (the local feedback is good, see §6.1), and trusting them is trusting a known biased process. The bureaucratic overhead framing misreads the cost: the cut-list update is a few minutes of writing per change, paid against months of work that the change would otherwise consume. The trade favors Decided by an order of magnitude.


## 6.X Exercises


### Concept Check


**Q1.** What is the structural reason feature creep feels productive in the moment?


Hint
Local versus global feedback.


**Answer:** Local feedback is good (real code written, real prototypes built, real design problems solved), and that's what the developer perceives directly. Global feedback (the project is further from shippable because hours went off the cut list) is invisible in the moment. The developer acts on what they see. Feature creep is therefore not a failure of will but a failure of feedback. The cut-list discipline and the three-month forced-ship test work because they make the global signal visible, putting it on the same epistemic footing as the local signal.


**Q2.** What is the three-month forced-ship test, and how does it surface feature creep?


Hint
A thought experiment with a list as output.


**Answer:** The test is the thought experiment: if you had to ship in three months from today, what would you cut? You write down the list, then compare it to your current cut list. Features on the forced-ship list that aren't on your written cut list have crept into scope without going through cut-list negotiation — they're surfaced as creep. The test needs no external tooling; it needs the willingness to confront the gap between your current state and your shippable state, and the honesty to recognize features that shouldn't be present.


**Q3.** Distinguish feature creep from scope discovery. Why do they call for different remedies?


Hint
The source of the new work differs.


**Answer:** Feature creep is a new feature added from a new idea or aesthetic enthusiasm — work not necessary for the existing cut-list scope. Scope discovery is new work required by existing cut-list features, surfaced during implementation: a planned feature depends on unbudgeted infrastructure, or splits into two. Creep should be cut: removing it doesn't break the project. Discovery should be renegotiated: the existing feature expands (with offsetting cuts) or is downgraded. Treating discovery as creep cuts necessary work; treating creep as discovery accepts unnecessary work. The discipline is in seeing which is which.


### Application Problems


**Q1. (Spine-project)** Alex's meta-puzzle layer from §6.1 has been on the cut list for two days as a candidate. Alex sits down with a quiet hour to decide its fate. Apply the cut-list analysis, the three-month forced-ship test, and the creep-vs-discovery distinction. Recommend a decision.


Hint
The candidate must compete against existing core.


**Answer:**


*Cut-list analysis*: The meta-puzzle layer is a candidate for promotion to core or wishlist; the default is cut. The case for promotion would need to demonstrate that the meta-puzzle layer is *more essential to the game's experience* than at least one existing core feature, or that it is achievable without displacing any existing core. The first case is unlikely (the existing core was built to be the minimum coherent product, so displacing any element compromises coherence). The second case requires showing that the meta-puzzle layer is implementable in hours Alex has not committed to anything else, which is rarely true in a calibrated-scope project.


*Three-month forced-ship test*: If Alex had to ship in three months, the meta-puzzle layer would be cut first (it is the newest, least-integrated feature, and removing it does not break the existing cut-list scope). The test result: the meta-puzzle layer is creep.


*Creep vs discovery*: The meta-puzzle layer arose from a walk-home idea, not from doing the implementation work on an existing feature. The source is creep (a new idea), not discovery (a real requirement of existing work). The rule points to cut.


*Decision*: Cut the meta-puzzle layer from the project. Move it to a clearly marked "post-launch / sequel ideas" file in the project repository, where it can be reconsidered for a future project. Implementing the meta-puzzle layer in the current project would expand the scope by hours Alex has not budgeted; the budget is tight (Chapter 2) and there is no spare to absorb the addition.


*Underlying note*: Alex's strong feeling that the meta-puzzle layer was a great idea is correct. The idea may genuinely be great. Great ideas do not belong in *this* project just because Alex thought of them while making this project. They belong in a project that was designed around them. Cutting the meta-puzzle layer is not rejecting Alex's creativity; it is sending the idea to the right destination (a future project, where it can be central rather than an addition).


**Q2.** A developer is mid-project and realizes their core combat system needs an animation system more sophisticated than they originally budgeted. The original cut list included basic animations only. They have two interpretations: (1) this is feature creep (they want fancier animations than necessary), (2) this is scope discovery (the combat does not work without better animations). How should they tell which interpretation is right?


Hint
The distinguisher is what the new work is necessary *for*.


**Answer:** The distinguisher is whether the combat system *functions adequately* with basic animations. The test:


If basic animations are good enough that the combat system meets its design goal (the player can read the action, the combat feels responsive, the feedback is clear), then the desired fancier animations are creep. The combat works; the developer wants better aesthetics; the want is real but not necessary, and adding the work expands scope.


If basic animations are *not* good enough — specifically, if the player cannot read what is happening, or the combat feels broken because of feedback inadequacy, or the combat fails playtest because of animation problems — then the better animations are scope discovery. The combat does not meet its design goal at the basic-animation level; making it meet the goal requires the additional work that was not budgeted.


How to tell which is the case: have someone playtest the combat with basic animations. If they say "this is hard to read" or "the combat felt broken because I couldn't tell what was hitting me," that is evidence the basic level is insufficient. If they say "this is fine but I bet it would feel better with more polish," that is evidence the basic level is fine and the desired upgrade is creep.


The honest interpretation often turns out to be a mix: the basic animations are mostly fine but have one or two specific gaps that are real problems. The remedy is to address the specific gaps (scope discovery, scoped tightly) and leave the rest of the system at basic level (rejecting the creep). This is the typical resolution: most "we need fancier" feelings are partly true (one specific thing is genuinely needed) and partly creep (the rest is wanting more).


The developer should run the playtest before deciding, and resist the urge to upgrade the entire system based on the feeling. Specific gaps get specific fixes. The system stays at the basic level otherwise.


**Q3.** Suppose a developer realizes, two months before launch, that their cut list has grown by 40% over the project due to absorbed creep and discovery. The project is now structurally late. What are their realistic options, and which is the recommended response?


Hint
The options trade off between time, scope, and quality. Pick what to sacrifice.


**Answer:** Three realistic options, each with costs.


*Option A — extend the launch date*: take an additional 2 to 4 months to ship the bloated cut list. Cost: the launch slides, the marketing planning (Chapter 14) has to redo its timeline, and the developer's runway (financial or psychological) absorbs the extension. Risk: the extension itself absorbs additional creep, and the project ends up extending again before the new launch date.


*Option B — cut back to the original cut list aggressively*: revert recent additions, ship on the original date with the original scope. Cost: features the developer has built and become attached to are removed; the work to remove them is itself nontrivial (some features have integrated into the project and cannot be cleanly extracted). Some genuine scope discovery (necessary work, not creep) would also be cut, which would compromise the game.


*Option C — cut to a defensible subset between the original and the bloated lists*: keep the genuine scope-discovery work, cut the creep work, push the launch by 1 month (compromise). The defensible-subset definition is: anything that is scope discovery (necessary for existing features to work) stays; anything that was creep (free additions) goes; the timeline absorbs the actual cost of the discovery without pretending the original timeline was sufficient.


Option C is usually the right answer, with the operative discipline being the honest creep-vs-discovery sorting. The sorting takes a deliberate day or two (sit down with the full feature list, classify each addition as creep or discovery, defend each classification). The output is a revised cut list that is honest about the work the project actually requires, with the creep work removed.


What option C is not: a soft "we cut a few things and pushed the date a bit." It is a serious recategorization, with documented reasoning, that produces a real revised plan. Many indies who attempt option C without the discipline end up with option A in disguise (everything stayed; the date slid).


The situation in this exercise was avoidable. Two months before launch is late to discover 40% creep. The three-month forced-ship test, run monthly, would have surfaced creeping additions at the time they were happening, when removing them was cheap. The current situation is expensive to repair because the repairs have to undo months of work. The cost of the missing scope hygiene was paid in this moment.


**Q4. (Self-diagnosis)** Look at your current project (or last project): how many features in it would you cut if you had to ship in three months from now? Of those, how many were on your written cut list as creep candidates at the time they were added? What does the answer suggest about your current scope hygiene?


Hint
The two numbers compared tell you whether your cut list is doing its job.


**Answer:** This is a self-diagnosis; the answer is specific to you. Patterns to look for.


If the two numbers are close (most features you would cut were also documented as creep candidates at the time): your cut-list discipline is working. You documented things, made decisions, perhaps occasionally made the wrong decision. The hygiene is functional.


If the two numbers diverge (you would cut many features that were never on the cut list at all, or never went through cut-list classification): your cut-list discipline is not functional. Features have been added silently, without negotiation. The list is not doing its job. The remedy is to reinstate the cut-list discipline now: write down the current scope, classify each feature as core or wishlist or creep, and apply the resulting decisions. Some already-built work will be removed; that is the cost of accumulated silence.


If you do not have a written cut list at all: this is the most common pattern in indie projects, and the most fixable. Start one today, even mid-project. Take the current project state, write down what is actually in the game, classify, and apply the three-month forced-ship test. The cut list does not require freshness to be useful; you can pick it up mid-project and apply it. The work to remove what is on the chopping block is real but bounded; the cost of continuing without the list is unbounded.


A pattern worth flagging: if you can list multiple features that "felt necessary when I added them" but would be cut now, ask what changed between "felt necessary" and "would be cut." The answer is often that the original case for the feature was motivation-based, not project-based: you added it because you needed the newness reward to keep going, not because the project required it. This is the §6.1 phenomenon. Recognizing it lets you anticipate the next time you feel the addition-impulse and run the three-month forced-ship test before adding.


### Think Deeper


**Q1.** I'm arguing that feature creep is most often the motivation system's "newness exploit": when newness has run out elsewhere, the developer manufactures it by adding features. If this account is right, what does it suggest about how to design the rest of the project to *avoid* needing the exploit?


**Discussion:** If the underlying need is newness reward, the honest response is to build legitimate variety into the project structure. Schedule the cycle deliberately: after a month of puzzle implementation, a week on music selection; after two months of UI, a fortnight on the Steam page. The variety supplies newness without scope expansion, and the transition between phases is itself a small motivation reset. Long stretches of pure implementation deplete the motivation system faster than alternating with adjacent work; the cut list can be respected without willpower if the schedule already provides enough legitimate variety to keep the system fed.


This is part of why the trio configuration (Chapter 4) is the indie sweet spot. A trio has natural variety because each member works on different aspects at any given time, and conversations across roles supply variety that solo developers have to manufacture.


The synthesis: feature creep is a symptom; the underlying problem is motivation maintenance across a long project. Cut-list discipline treats the symptom and is valuable; addressing the underlying need is what makes the discipline sustainable.


**Q2.** Consider the meta-puzzle layer that Alex cut from the project. Is the cut a loss, a deferral, or neither?


**Discussion:** It depends on what counts as the loss.


*As a loss*: a real idea that would have made the game more interesting; players will not experience what could have existed. *As a deferral*: the idea sits in a "future projects" file, where it can become central to a project designed around it. *As right-sizing*: the meta-puzzle layer is the 5% that statistically pushes a project past its shipping budget into the half-finished pile; cutting it is what makes the 95% project exist.


All three are partly true, but right-sizing is the operationally honest reading and matches what shipped indies say: "I cut things I loved. The game that shipped was better than the game I had originally imagined, because the imagined game would not have shipped." Consistent with Chapter 2: the 9-item version is strictly better than the 47-item version, because the 47-item version's quality is zero.


The framing matters because feature creep is partly emotional. "I am cutting a great idea" makes the cut harder; "I am right-sizing to make the project shippable" makes it easier. Both true; the second is more useful in the moment.


**Q3.** Apply this analysis to your own project: what is the next feature you are considering adding? Run it through the three-month forced-ship test (would you cut it if shipping in three months?), the cut-list rule (is it more important than an existing core feature you would displace?), and the creep-vs-discovery test (is it required by existing features or is it a free addition?). What does the result say, and will you act on it?


**Discussion:** This is a self-diagnosis. The answer is yours.


Patterns to anticipate: most candidates fail the three-month forced-ship test, pass the cut-list rule as "less important than existing core," and are creep rather than discovery. Expected output: cut, file in "future projects," continue. A small fraction pass as genuine discovery and should be added with explicit offsetting cuts. A still-smaller fraction make a strong case for promotion to core, which requires defending the existing core feature they would displace.


The hard part is acting on the result. The output is often "cut"; the feeling is often "but I really want to add this." The rule's job is not to overcome the feeling but to make the situation legible. If you cannot act on the legible output reliably, find an accountability mechanism — a trusted other indie, a review cadence where you explain scope decisions aloud, some structure that converts "I should cut" into "I am cutting."


Most of the work in the slog is not the building of features. It is the not-building of features. The not-building is invisible from outside but is structurally what shipping looks like in the middle of an indie project.


## Chapter Summary


Feature creep feels productive because the local feedback is good (real artifacts built) while the global feedback (project further from shippable) is invisible. The structural response is the cut-list discipline: a living document of core, wishlist, and cut decisions, refreshed monthly against the three-month forced-ship test ("if I had to ship in three months, what would I cut?").


Creep and scope discovery have different remedies: creep is a free addition driven by motivation, cut by default; discovery is real work required by existing features, renegotiated through the cut list with offsetting cuts to maintain the hour budget. The motivation system often produces creep as a newness exploit; scheduling legitimate phase variety (implementation alternating with music, marketing, polish) addresses the underlying need without scope expansion.


Alex applied the cut list to the meta-puzzle layer that had crept in at month 5, cut it, filed it for a future project, and returned to the cut list.

© Socratopia — socratopia.app← PreviousThe Month-4 Crisis: When Motivation Dies and Most Projects Quietly Die With ItNext →The "We Should Rebuild It" Temptation: When Refactoring Is Procrastination•*Alex ended up filing the meta-puzzle layer to a future-projects folder and returning to the cut list. Want to try running the three-month forced-ship test on whatever shiny idea just struck you this week, and see whether it is genuine discovery or just creep wearing a clever disguise?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: The "We Should Rebuild It" Temptation: When Refactoring Is Procrastination


Alex, month 7. Twenty puzzles are built. The code that runs them grew organically over the past months and is showing it. The rule-transformation system has three different ways of expressing the same idea, because Alex tried different approaches as the design evolved. The save system has a comment that says "TODO: refactor before puzzle 30." The build pipeline is held together with three shell scripts and a cron job. None of this is broken; all of it works; players will never see any of it.


On a Saturday morning, Alex sits down with coffee and thinks: I should rebuild the rule-transformation system. Cleanly this time. With the architecture I now understand. It would only take three weeks, and it would make the next twenty puzzles much easier to build. The current code is a mess and it slows me down every time I touch it.


The thought feels productive. The thought feels mature (Alex is taking responsibility for technical debt). The thought feels like the right move (Alex now knows what they did not know at month 0, and should refactor to reflect the new understanding). The thought passes Alex's own quality check and seems honest.


My subject here is that thought, and why it is almost always wrong at month 7 of an 18-month project. The rebuild temptation is one of the most expensive failure modes in indie game development specifically because it does not look like a failure mode. It looks like good engineering. It looks like the responsible move. And in the abstract, it sometimes is. But in the indie context, in the middle of a project, it almost always isn't. The rebuild costs more than predicted, fails to deliver the promised speedup, and consumes the months that should have gone to making the game.


## 7.1 What the Rebuild Temptation Actually Is


The rebuild temptation has three components that need to be named separately, because they are different things bundled into a single feeling.


*Component 1 — Real technical debt*: There is real debt in Alex's code. The rule-transformation system does have three ways of expressing the same idea. The save system does need attention. The build pipeline is fragile. The debt exists; the developer is not imagining it.


*Component 2 — A different and better way of organizing the work, visible from where you are now*: Alex did not know at month 0 what they know at month 7. The architecture they would design if they were starting today would be different and probably cleaner. This is also real and is not a flaw in Alex; it is the normal consequence of having learned from doing the work. The developer is not imagining this either.


*Component 3 — Procrastination wrapped in the language of engineering responsibility*: This is the third component, and it is the one the developer cannot easily see. The desire to rebuild is partly the desire to avoid the next twenty puzzles, the marketing work that is approaching, the playtesting transition that is coming. Rebuilding is a way to be productive without making forward progress. It produces real artifacts (cleaner code) without requiring the developer to do the unrewarding implementation work of finishing the game.


The trap is that components 1 and 2 are real, and the developer can argue for the rebuild on the basis of those components alone. The argument sounds responsible and sound. Component 3, the procrastination component, is invisible from inside. The developer does not feel like they are procrastinating; they feel like they are doing engineering work. The procrastination is hidden by the legitimate reality of components 1 and 2.


### Common Misconception


The misconception is that rebuilding is the right response to technical debt. In multi-year production systems where debt compounds across maintenance, sometimes it is; in an indie project at month 7 of 18, it almost never is. The project is *finite*: the total code is bounded; post-launch maintenance is bounded (Chapter 19). The standard "pay down debt to avoid compounding cost" reasoning does not apply directly. The calculation is whether the rebuild's cost in remaining-project-hours is less than its savings in remaining-project-hours — and it almost never is, because rebuilds reliably take 1.5-3x their estimate while savings accrue over a shorter horizon.


## 7.2 The Ship-the-Ugly-Version-First Decision Rule


The decision rule is: **ship the ugly version first.** Then, if the project succeeds enough to warrant a sequel or a major post-launch overhaul, rebuild for that. Until then, the ugly code stays.


### Definition: Ship the Ugly Version First


A decision rule that says: when faced with a choice between (a) refactoring existing working code that has design problems but works, and (b) using the remaining time to add features and polish, choose (b) until the project is shipped. The ugly version is shippable; the rebuilt version may or may not be. The shipped game has revenue and player feedback; the rebuilt code has neither.


The rule has exceptions, but they are narrow. The exception is when the ugly code is producing concrete, measurable, ongoing cost in your daily implementation work that the rebuild would eliminate, *and* the rebuild cost is less than the projected ongoing cost over the remaining project duration. Note the strict structure: concrete (not "it feels bad"), measurable (you can name how many hours per week you lose), ongoing (the cost recurs), and the rebuild has been honestly estimated against project remaining time.


Most rebuild urges fail this strict test. The ugly code does not actually cost measurable hours per week; it costs vague feelings of dissatisfaction. The rebuild has been mentally estimated at three weeks; in reality, it will take eight or twelve weeks, will introduce new bugs that take additional time to find and fix, and will eat into the polish phase. The savings, even if accurately estimated, accrue over the remaining 11 months at a rate that does not pay back the rebuild's cost.


For Alex's rule-transformation system specifically: yes, the system has three ways of expressing the same idea. Is the redundancy actually slowing puzzle 21 down measurably? Probably not. Alex can build puzzle 21 by picking one of the three ways and using it. The redundancy is aesthetic; the puzzle work is unaffected. Cut. Ship the ugly version.


## 7.3 The Rebuild Has Hidden Costs


When indies estimate the cost of a rebuild, they almost always estimate only the *implementation cost* of the new version: how long it takes to write the new code. The estimate misses several other significant costs.


*Cost A — Regression introduction*: the new code will have bugs that the old code did not. Some of these bugs will be subtle and will take days to find. The new system may not exactly reproduce a behavior of the old system that you depended on without realizing. The discovery and fix of these regressions is real, large, and almost never budgeted.


*Cost B — Test rewrites*: the existing code has tests (formal or informal; even "I know the existing puzzles work because I have played them" is a kind of test). The new code does not have the same tests. Rebuilding the test coverage takes nontrivial time and is often skipped in haste, which then converts to additional regression cost in cost A.


*Cost C — Loss of recent context*: the rebuild requires you to re-learn parts of the system you had recently internalized. The original code's idiosyncrasies were in your head; the new code's idiosyncrasies have to be developed. This is a productivity hit during the months immediately after the rebuild.


*Cost D — Opportunity cost*: the rebuild's hours come out of the project's hour budget. If you spend 8 weeks on a rebuild that delivers 4 weeks of savings, you have net-lost 4 weeks. The opportunity cost is the work you did not do during the rebuild.


*Cost E — Demoralization risk*: rebuilds often coincide with motivation phases. A rebuild that drags on starts to feel like the original symptom (the loss of forward motion that prompted it) without the original cause (working on game features). Some rebuilds end with the developer abandoning the project entirely, because the rebuild consumed the rest of the developer's motivation and produced no shippable output to refuel it.


Stacking these costs, the honest expected cost of a "three-week rebuild" is typically 8 to 14 weeks of project time, with material risk of project abandonment. The honest expected savings, even if the rebuild is perfectly successful, are typically 1 to 3 weeks of accumulated convenience over the remaining project. The trade is not close. The rebuild is almost always net negative.


## 7.4 The Sunk-Cost Wrapping


A related dynamic: rebuilds are sometimes promoted by a sunk-cost reasoning in disguise. The developer has invested seven months in the project. The code is ugly. The developer feels the investment requires that the codebase be "worthy" of the effort. The rebuild is framed as "honoring" the investment by producing code that does justice to the seven months.


This is sunk-cost reasoning wrapped in aesthetics. The seven months are gone; nothing the developer does now changes that. The next 11 months can be used to ship a game with ugly code (which honors the seven months by producing the shipped game) or to rebuild and possibly ship with cleaner code (which honors the seven months by producing... nicer code, possibly without the shipped game). The first option is the one that converts the investment into actual outcome.


Honoring sunk effort is a feeling, not a strategy. The strategy is shipping. The shipped game is what the investment was for.


## 7.5 Worked Application: Alex's Saturday Morning


Alex, on the Saturday morning when the rebuild temptation arrives, runs through the three components.


*Components*: the technical debt is real (component 1); the better architecture is visible (component 2); and the procrastination question (component 3) is the one to check. Alex asks honestly: is the rebuild the thing I am most attracted to right now because it lets me avoid building puzzle 21, which I have been putting off for two days? After honest reflection: yes, that is part of why the rebuild idea is attractive this morning. Component 3 is present, even if not the whole story.


*Ship-the-ugly-version-first test*: is the rule-transformation system's redundancy producing measurable hours per week of slowdown? Alex tries to estimate: maybe 30 minutes per week of confusion when picking which expression to use. Annualized, that is about 25 hours over a year. The rebuild's honest estimate is 8 to 12 weeks of project time, which is 240 to 480 hours of effort. The ratio is one to ten or worse. The rebuild does not pay back.


*Exception check*: does the ugly code produce concrete, measurable, ongoing cost? No. Does the rebuild's cost honestly fit within the remaining project budget? No, not without displacing planned core work.


*Decision*: do not rebuild. The rule-transformation system stays as is. Alex commits to building puzzle 21 today, with one of the three available expressions, and accepts that the choice produces 30 minutes per week of low-grade friction for the rest of the project. The friction is paid; the rebuild is avoided; the project moves forward.


Alex also adds the rebuild idea to a "post-launch / sequel ideas" file, where it can be reconsidered if the game ships and warrants a sequel. The sequel codebase, if it happens, can be designed with the architecture Alex now sees. The current codebase will not be that architecture, and that is fine.


## 7.6 When Is a Rebuild Actually Right


There is a narrow band of cases where the rebuild is right, and they should be named so that the recommendation is not absolute.


*Case 1 — The code does not actually work*: if the existing implementation has structural bugs that prevent it from doing what the game requires (not aesthetic flaws but functional failure), the rebuild may be necessary because the alternative is shipping broken code. The diagnostic: are players going to notice this as a bug? If yes, the rebuild is justified. If no, the rebuild is aesthetic.


*Case 2 — The remaining project requires capability the current system genuinely cannot provide*: if the project's later features need a capability that the existing architecture cannot support without rebuild, the rebuild may be necessary. The diagnostic: can you actually demonstrate the existing system's limit (try to add the capability and see what breaks), or is the limit assumed? Many "the system can't do X" claims dissolve under direct attempt; the system can do X, awkwardly. Awkwardly working is fine for a shippable project.


*Case 3 — The cost is genuinely small and the savings are large*: a one-week refactor that saves three weeks of remaining work is a clear win. These cases are rarer than the developer's estimate of them, because rebuild costs are reliably underestimated and savings are reliably overestimated, but they do exist. The diagnostic: have you actually done a similar rebuild before and can you honestly estimate the cost based on that history?


In all three cases, the rebuild should be budgeted explicitly, with a hard time limit. "Two weeks; at the two-week mark we evaluate whether to continue or to revert to the original code." The time limit prevents the rebuild from consuming the project under its normal cost-overrun pattern.


The cases above account for maybe 10% of rebuild urges. The other 90% are the ship-the-ugly-version-first situation, where the right move is to leave the code alone.


The cultural framing matters one last time before the exercises: in software engineering generally, taking technical debt seriously is a virtue. In indie game development, taking the *bounded nature of the project* seriously is the virtue; over-applying production-system engineering principles to a finite project is a category error. The shipped game's code is almost always ugly. The ugly code is the cost of shipping; the clean code is the cost of not shipping. When you hear an indie say "the rebuild was the best decision I made," respect the experience but do not generalize: the base rate of mid-project rebuilds going well is much lower than published cases suggest.


## 7.7 What the Postcard View Doesn't Show


The published indie discourse contains occasional retrospectives celebrating mid-project rebuilds: "we switched engines at month 10 and it saved the project"; "the refactor at month 14 was the best decision we made"; "we threw out six months of code and rebuilt cleanly, and it shipped." These retrospectives exist; they are real; they describe genuine experiences.


What is structurally invisible is the median outcome of mid-project rebuilds, which is project abandonment. For every retrospective celebrating a successful mid-project rebuild, there are many developers whose rebuilds consumed the project's remaining time and energy, who never shipped, and who never wrote a retrospective. The unshipped projects do not produce content; the developers move on (to other projects, to non-game work, away from indie entirely) without publishing the postmortem. The published record systematically over-represents the successful rebuild and under-represents the project that was killed by a rebuild urge.


The cumulative effect on aspiring indies is that the rebuild urge appears more likely to succeed than it actually is. The developer in the middle of a rebuild urge reads the celebratory retrospectives and concludes "this seems to work for others"; what they cannot read is the much larger population of similar urges that ended badly. The selection effect is the same one §1.4 warned about for project selection and §2.5 warned about for solo-scope ambition: the visible cases are unrepresentative tail events; planning your behavior to match them reproduces the failure mode that the tail events survived through luck.


The honest reference: when you read a successful mid-project rebuild retrospective, ask what conditions made it work — narrow scope, specific time budget that was actually held, a single demonstrated limitation rather than a vague feeling, real new information that updated the original architecture decision. If the conditions are absent in your case, the retrospective does not generalize; the median outcome is the relevant calibration, and the median is project loss.


## 7.8 Decided vs Defaulted


The Defaulted path on the rebuild urge is to follow the urge whenever it feels strong enough. The urge arrives on a Saturday morning; the developer begins refactoring without explicit time budgeting or success criteria; the refactor expands as new structural problems become visible; the original two-week estimate becomes six weeks; the rest of the project is compressed against a launch date that no longer fits. The rebuild's hidden costs (§7.3) are paid one at a time, each one feeling smaller than the totaling reveals.


The Decided path is the three-component check (real debt, visible better architecture, procrastination component honestly assessed) applied before any refactoring begins. If components 1 and 2 are real but component 3 is present, the urge is procrastination wearing engineering clothes; cut the urge, leave the code alone, ship the ugly version. If a rebuild is genuinely justified by the narrow exception cases (functional failure, demonstrated capability gap, honestly bounded cost), the rebuild is time-budgeted explicitly: a hard time limit (one to four weeks depending on scope), an explicit success criterion at the limit, and a commitment to revert to the original code if the limit is exceeded without success.


Defaulted is what happens when the rebuild's local feedback (cleaner code, clearer architecture, the satisfaction of fixing something that bothered you) is the only signal the developer uses; the global cost (remaining project budget, opportunity cost on planned work) is invisible in the moment. Decided is the structural defense: the global cost is made visible at the start, and the rebuild is approved or rejected against the global cost rather than the local satisfaction.


## 7.X Exercises


### Concept Check


**Q1.** Name the three components of the rebuild temptation. Which one is hardest to see from inside, and why?


Hint
Two are visible reasons; one is hidden.


**Answer:** The three components: (1) real technical debt in the existing code; (2) a visible-from-now better architecture the developer didn't know at the start; (3) procrastination wrapped in the language of engineering responsibility. The hardest to see from inside is the third — the developer doesn't experience it as procrastination but as engineering responsibility, with components 1 and 2 providing real cover. The rebuild feels honest because parts of it are honest; the procrastination is hidden inside the honest parts.


**Q2.** Why does standard "technical debt should be paid down" reasoning not apply directly to indie projects?


Hint
The cost structure differs.


**Answer:** Standard technical-debt reasoning is calibrated to production systems with multi-year maintenance horizons, where debt compounds across years. In an indie project the horizon is finite: ship, then bounded post-launch patches (see Chapter 19). Debt's cost doesn't compound across years because there aren't years of maintenance. The calculation reduces to: does the rebuild's cost (in remaining-project-hours) exceed its savings? Almost always yes — rebuild costs reliably exceed estimates by 1.5-3x and savings accrue over a shorter horizon than the rebuild covers. The cost structure of a 6-to-12-month finite project is simply different.


**Q3.** What is the ship-the-ugly-version-first decision rule, and under what conditions does it admit an exception?


Hint
The exception conditions are narrow and structural, not aesthetic.


**Answer:** When choosing between refactoring existing working code and using remaining time to add features and polish, choose the latter until shipping. The shipped game produces revenue, player feedback, and career progress; rebuilt code does not. The narrow exceptions: (1) existing code doesn't actually work and would ship broken (functional failure, not aesthetic); (2) later cut-list features require a capability the current system genuinely cannot provide (demonstrated by attempt, not assumed); (3) the rebuild's cost is honestly small and savings honestly large, calibrated by past rebuilds. In all exceptions, budget the rebuild explicitly with a hard time limit. Without all conditions honestly met, the ugly version ships.


### Application Problems


**Q1. (Spine-project)** Alex finished the Chapter 7 analysis on Saturday morning and decided not to rebuild the rule-transformation system. On Monday, Alex starts puzzle 21 and finds that they are spending 90 minutes deciding which of the three expression styles to use, and another 30 minutes implementing in their chosen style. The friction is worse than Alex predicted on Saturday. Should Alex revisit the rebuild decision?


Hint
New data can change a decision. The question is whether this data changes it.


**Answer:** Alex should revisit the analysis, but the revisit should be careful and structured, not impulsive.


The new data: actual measured friction for one puzzle is 90 + 30 = 120 minutes of overhead, which is higher than Alex's Saturday estimate of 30 minutes per week. If this is the new baseline, the annualized friction is much higher: about 5 hours per puzzle remaining (assume 30 puzzles remaining at one per week), totaling roughly 150 hours over the remaining project. Compared to a rebuild estimate of 240 to 480 hours, the friction-vs-rebuild trade is closer but still favors not rebuilding (the rebuild cost still exceeds the friction cost).


But the analysis should not depend on a single data point. The first puzzle's friction may be unusually high (Alex was deciding fresh; subsequent puzzles can reuse the chosen style and avoid most of the 90-minute decision time). The honest revisit:


1. Continue puzzles 21, 22, 23 with the *same* chosen expression style. Measure the friction for each, and see whether the 90-minute decision time was puzzle-specific (it will not recur) or recurring (it will).
2. After three puzzles, re-estimate the annualized friction with real data.
3. Re-run the rebuild trade-off calculation with the updated estimate.


If the friction stays high (say, more than 60 minutes per puzzle of overhead), the rebuild trade gets close, and a narrower scoped refactor (not a full rebuild but a deliberate effort to consolidate to one expression style across the existing puzzles, taking maybe 2 weeks) becomes a reasonable option. This narrow refactor differs from the full rebuild Alex was considering on Saturday: it does not redesign the architecture; it just eliminates the redundancy. The narrow refactor's cost is lower and its savings are achievable.


If the friction drops after the first puzzle (because the decision-time was puzzle-specific), the original decision stands.


What Alex should not do: rebuild the whole system on the basis of one puzzle's overhead. Single data points produce noise; decisions on single data points reproduce the same overoptimistic-estimation problem that the rebuild's full-cost analysis was designed to avoid. Three puzzles' worth of data is the smallest honest sample.


**Q2.** A developer is at month 11 of an 18-month project and is considering a rebuild of their save system because they have just discovered that the save system will not support a planned feature in months 14-15 (the planned feature is on the cut list as core; cutting it is not an option). Apply the rule: is this rebuild justified?


Hint
This sounds like exception case 2, but check it carefully.


**Answer:** This case maps to exception case 2 (the project's later features require a capability the current system genuinely cannot provide), and the rebuild may be justified. But the rule demands careful checking, not acceptance at face value.


The checks:


1. *Is the limitation demonstrated, not assumed?* Has the developer actually attempted to add the planned feature to the existing save system and observed the specific failure, or is the conclusion based on inspection of the code? If demonstrated by attempt, the limitation is real. If assumed by inspection, attempt it first; the assumed limitation often dissolves under direct attempt.


2. *Is the planned feature core, or is it cuttable?* The case says the feature is core and cutting is not an option. But the instinct to ask is: under what conditions would it be cuttable? If the developer is willing to compromise the feature (a simpler version that the existing save system can support), the rebuild may not be needed. If the feature is genuinely uncompromisable (the project's value depends on it), the rebuild is necessary; if the feature is core only because the developer is attached to it, the cut may be the cheaper move.


3. *Can a narrower fix work?* A full rebuild of the save system is a large undertaking; a narrow change (extending the existing save system with the specific capability needed for the planned feature) is often possible. The diagnostic: can you write down exactly what capability is missing, and design the minimum change that adds it without rebuilding the rest? If yes, the narrow change is the right move; if no, the rebuild may be the right answer.


4. *Is the rebuild's cost honestly fit within remaining time?* At month 11 of an 18-month project, 7 months remain. A rebuild estimated at 8 weeks (Alex's earlier estimate) leaves 5 months for the remaining work plus the rebuilt feature. Is that enough? Honest estimation of remaining work suggests probably not; the launch will slide. Is the slide acceptable, or does the launch date matter (it usually does)?


If the limitation is demonstrated, the feature is genuinely uncompromisable core, the narrower fix is not possible, and the cost honestly fits the remaining time: the rebuild is justified. The recommendation: do the rebuild, with a hard time limit (e.g., 4 weeks, after which revert if not done), and accept the launch slide if the rebuild succeeds.


If any of the conditions fail: the rebuild is not justified yet. The honest move is to address whichever condition fails (demonstrate the limitation, reconsider the feature's necessity, attempt the narrow fix), and then re-evaluate.


The case for the rebuild is the strongest the rule recognizes, but the conditions must still be checked rather than assumed. Real rebuilds at month 11 often run into the cost-overrun pattern and consume month 17 of an 18-month project, with the result that the project ships late or unfinished.


**Q3.** A developer argues: "You're too cautious. Writing ugly code feels bad and produces worse work. A clean codebase makes me more productive. The rebuild is worth it for the productivity boost alone." Defend or push back.


Hint
The argument has a real component and an unsupported component.


**Answer:** The argument's real component is the productivity effect of working in clean code. This is genuine; aesthetic experience of code does affect developer state and probably affects output quality somewhat. The argument should not be dismissed entirely.


The argument's unsupported component is the magnitude claim. The productivity boost from working in clean code is, empirically, modest in most cases — maybe 5 to 15% over the long run. The cost of the rebuild that produces the clean code is large: typically 8 to 14 weeks of explicit project time, plus regression-finding costs, plus opportunity cost. For the productivity boost to pay for the rebuild, the boost would have to produce time savings exceeding the rebuild cost, applied to the remaining project. A 10% productivity boost over the remaining 5 months produces approximately 2 weeks of savings; a rebuild costing 10 weeks net-loses 8 weeks. The trade is not close.


The argument also conflates two effects: working in clean code feels better (aesthetic and mood effect) and produces better output (quality effect). The first is real and probably correct. The second is much weaker than developers tend to assume; the dominant determinant of indie project output quality is consistent forward motion, not codebase aesthetics. Most shipped indie games have ugly code by their own developers' admission. The ugly code does not visibly compromise the games; the consistent forward motion is what produced the games.


A useful synthesis: the developer's preference for clean code is legitimate and should be respected when the cost is small (small refactors during natural breaks in the work, between phases, or during very low-energy days that are not productive for game work anyway). It should not justify a multi-week rebuild that consumes a meaningful fraction of the remaining project, because the productivity boost does not pay for that cost. The caution against rebuilding is not aesthetic preference for ugly code; it is the structural calculation about the cost of large rebuilds in finite projects. The calculation does not change because the developer feels strongly about it.


**Q4. (Self-diagnosis)** Think about your own current or past projects: have you done a mid-project rebuild? If yes, did it pay back as expected, or did it consume more time than predicted and contribute to a late or abandoned project? What would you do differently now?


Hint
The honest answer is often that the rebuild was a step toward project trouble.


**Answer:** This is a self-diagnosis; the answer is yours. Patterns commonly seen:


If you have done a mid-project rebuild that worked (delivered on its promise, project shipped well, retrospect feels positive): congratulations; you are in the minority that the public retrospectives are drawn from. But check: was the rebuild small in scope and time-budgeted, or was it large? Small budgeted rebuilds work more often than large unbudgeted ones. If the rebuild was small, it would have qualified as one of the narrow exceptions; if the rebuild was large and still worked, you are in the rare-success population, which is real but is not the basis for planning future rebuilds.


If you have done a mid-project rebuild that did not pay back (took longer than expected, project shipped late or did not ship, retrospect is mixed or negative): you are in the more common population, and the analysis here is calibrated to your experience. The pattern is recognizable: the rebuild felt right at the time, was justified by component 1 (real debt) and component 2 (visible better architecture), proceeded under the procrastination motivation of component 3, exceeded its estimated cost, and consumed time the project needed elsewhere. Future you can apply the three-component check before the next rebuild urge: check for component 3 honestly; estimate the cost realistically (multiply your gut estimate by 2); confirm the savings are real and accrue over enough of the remaining project to pay back the cost. Often the answer will be: do not rebuild.


If you have not done a mid-project rebuild but have felt the urge and resisted: good. The instinct is right. The urge will return; the three-component check gives you a reliable way to evaluate it each time.


If you are currently in a rebuild and reading this chapter mid-rebuild: finish what you started (the sunk cost is committed) but evaluate whether to continue past the next checkpoint. Set a time limit (1 to 2 weeks from now); at the time limit, evaluate honestly whether the rebuild is on track to deliver. If yes, continue with a fresh time limit. If no, revert to the original code; the rebuild's partial work is sunk and cannot be recovered, but the remaining project can be saved.


Across cases: the rebuild urge is one of the most reliable forms of motivated reasoning in indie work, and developing a reliable way to evaluate it (and the willingness to apply it honestly) is one of the most important judgment skills the slog teaches.


### Think Deeper


**Q1.** I'm arguing that the rebuild urge is partly procrastination wrapped in engineering responsibility. If this account is right, what *other* common engineering practices in indie work might be similarly dual-purpose?


**Discussion:** Several candidates.


*Comprehensive test-suite building mid-project*: testing is good, but "writing tests" can serve as productive-feeling work that avoids design and content work. Honest indie test discipline is selective — test what is hard to verify by playing, test what regresses repeatedly, skip what is easy to check by hand.


*Documentation-writing mid-project*: in solo indie work the developer will not re-read most of it (they remember the system), and no one else ever will. Honest documentation is one-line comments where future-you will be confused, plus one "decisions made" file. Beyond that, it is the rebuild urge in a different form.


*Engine or framework migration*: always justified by a real limitation, always more expensive than estimated. Ship in the original tools; migrate, if at all, for the next project.


*Build-pipeline polish*: sophisticated CI, deploy automation, asset pipelines. Good in production systems; in a solo finite project, the rebuild urge in infrastructure form.


The common pattern: legitimate engineering practice + finite-project context = the practice may not be worth its cost. Developers who came from larger-team work are at higher risk of importing practices designed for situations the indie project is not in.


**Q2.** I'm claiming that ugly code at ship time is the configuration shipped indie games are actually in. If this is true at the population level, what does it suggest about how developers should psychologically prepare for shipping?


**Discussion:** If shipping with ugly code is the norm, the developer's psychological work is partly accepting this in advance. The implicit comparison standard — clean code at ship — is one almost nobody meets; accepting the gap removes a pre-launch anxiety that is not warranted by the situation.


This implies preparing for the post-launch experience of looking at the code and feeling embarrassed. The embarrassment is normal and is not evidence the project is poorly done. Player experience does not depend on code aesthetic, and the embarrassment fades as the game gets feedback and use.


It also implies preparing for the next-project temptation. Developers who finish with ugly code often vow the next will be clean from the start. The vow is reliably broken: shipping pressure and learning always produce ugliness. It is the same fantasy fuel that produced the rebuild urge here.


Many experienced indies treat each project as a discrete unit and do not build on prior code, because the prior project's ugliness becomes the next one's friction. Indie development is about shipping. Beautiful code that does not contribute to the game in players' hands is one of the most seductive forms of not-contributing, because it feels productive.


**Q3.** Consider a related case: a developer is at month 10 and is considering switching engines (Unity to Godot, or similar). The reasons given are mostly aesthetic (the developer dislikes their current engine's patterns) and partly practical (some specific feature is awkward in the current engine). Apply the same analysis: how should they evaluate this?


**Discussion:** Engine switches mid-project are structurally similar to rebuilds; the same analysis applies, with engine-specific costs that exceed a normal rebuild: asset re-import (art, audio, animation, physics), scripting-language change (all gameplay code rewritten, not re-architected), tooling change (old muscle memory becomes drag for weeks), and knowledge loss (10 months of accumulated quirks gone). Honest cost: typically 3-6 months of effective time, with high probability of abandonment due to motivation collapse during the switch.


Evaluation: aesthetic dislike and the awkward feature are real, but the procrastination component is almost certainly present — the switch is a way to feel productive without forward progress. Ship in the current engine; engine choice is invisible at the player level. If the awkward feature is actually blocking, attempt the narrow fix in the current engine — it almost always works, awkwardly. Genuinely impossible is rare.


Recommended decision: do not switch mid-project. Finish, ship, and evaluate engines fresh for the next project using Chapter 1's filter-and-scope analysis, not the stance "anything but Unity." The current frustrations are a function of this project, not just the engine, and are a poor basis for the next project's choice.


## Chapter Summary


The rebuild temptation has three components: real technical debt, visible-from-now better architecture, and procrastination wrapped in engineering responsibility. Components 1 and 2 are honest and visible; component 3 hides inside them, letting the urge pass the developer's own quality check while being substantially avoidance.


The ship-the-ugly-version-first rule: when faced with a choice between refactoring and adding features, choose features until the project is shipped. Exceptions are narrow — the code is functionally broken; later features genuinely cannot be added without rebuild (demonstrated, not assumed); the rebuild's cost is honestly small and savings are honestly large. Rebuilds have hidden costs (regression introduction, test rewrites, lost context, opportunity cost, demoralization); honest estimates of "three-week rebuilds" are typically 8-14 weeks, with material project-abandonment risk.


"Pay down technical debt" reasoning applies to multi-year production systems where debt compounds. Indie projects are finite; applying production-engineering principles is a category error. Alex declined to rebuild the rule-transformation system, accepted 30-90 minutes per week of friction, and shipped with ugly seams players will not see.

© Socratopia — socratopia.app← PreviousFeature Creep That Looks Like Progress: The Failure Mode That Feels Like VelocityNext →The Friends-and-Family Playtest Blindspot: Why Your Friends Don't Help You Find Bugs•*Alex accepted 30-90 minutes per week of friction with the ugly code and shipped with seams players will never see. Next time the rebuild urge hits you, want to unpack the three components together and see how much of it is actually procrastination in disguise?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 8: The Friends-and-Family Playtest Blindspot: Why Your Friends Don't Help You Find Bugs


It is month 8. Alex has 25 puzzles built and a passable UI. The game is, for the first time, sort of playable end to end. Alex's roommate plays it for an hour and says it is fun. Alex's cousin plays it on a Sunday afternoon and laughs at a few of the rule-shifts. Alex's friend from the old job, who is also a game developer, plays it for 90 minutes and gives detailed feedback: this puzzle in the middle felt under-explained, the UI for the rule transformations could be clearer, the difficulty curve is a bit steep between puzzles 7 and 9. Alex makes notes, fixes the things the friend pointed out, feels validated, and continues to puzzle 26.


This is the friends-and-family playtest, and it is one of the most common and most expensive blind spots in indie development. Alex got the feedback they wanted to hear. Alex got it from people who care about Alex. The feedback is real in the sense that the people gave it honestly. The feedback is also systematically biased in ways Alex cannot easily detect, and the bias makes Alex think they have data they do not have. The game's actual problems, the ones that will hurt it at launch, are mostly invisible to friends-and-family playtesting.


My subject here is that blindspot — why friends-and-family feedback is biased in specific predictable ways, what it can and cannot tell you, and how to structure the small amount of useful signal that *can* come from this source. I'm not arguing against friends-and-family testing; that testing has value within a narrow domain. I'm arguing against treating friends-and-family feedback as if it were stranger-test feedback, which is the failure mode.


## 8.1 The Three Biases


Friends-and-family feedback is biased by three structural mechanisms. Each one operates without the friend's awareness, so the friend cannot correct for them by trying to be honest.


### Definition: The Politeness Bias


The *politeness bias* is the tendency of friends and family to soften negative feedback in proportion to their relationship's importance. The closer the relationship, the more the negative feedback is suppressed, even when the friend believes they are being honest. This is not lying; it is the normal operation of social rapport, which preserves relationships by routing harsh truths around them.


### Definition: The Context Bias


The *context bias* is the tendency of friends and family to play the game in a context that is not representative of how strangers will play it. The friend knows the developer is watching their face. The friend has agreed to play. The friend has often been told things about the game ("it's a puzzle game where the rules change") that strangers will not have been told. Each of these context features changes the friend's experience and makes their experience an unreliable proxy for the stranger experience.


### Definition: The Prior Exposure Bias


The *prior exposure bias* is the cumulative effect of the friend having heard about the game during its development. By month 8, Alex's roommate has heard months of talking about puzzles, mechanics, design decisions, frustrations, and excitements. The roommate's experience of the game is mediated by all of this prior exposure. A stranger, by contrast, will encounter the game with zero context. The roommate cannot simulate the stranger's zero-context encounter even by trying.


These three biases compound. Politeness softens what would have been criticism. Context filters what the friend would have noticed. Prior exposure means the friend already understands things a stranger would have to learn from scratch. The result is that friends-and-family feedback is *systematically and predictably* positively biased and contextually unrepresentative, in ways that the friend cannot correct.


### Common Misconception


The misconception is that an honest friend who is told "I want real feedback, not nice feedback" can give stranger-quality feedback. Honesty addresses the politeness bias partially (politeness operates below conscious control) but does not touch the context bias or the prior-exposure bias at all. The friend is still playing in the developer's presence, still has all the prior exposure, still working from inside a relationship. The friend is not the problem; the structural context is.


## 8.2 What Friends Can Tell You


Friends-and-family feedback is not worthless. It is useful for a specific narrow set of things, and treating it as useful for those things while not treating it as useful for everything is the discipline.


*Friends can tell you*: whether the build runs on their hardware. Whether the install process worked. Whether the controls respond. Whether the game crashes. Whether there are obvious typos. Whether the menu UI is functional or broken. Whether they understood the basic premise. These are functional questions where the friend's status as a friend does not bias the answer materially, and the answers do generalize to stranger experiences.


*Friends can also tell you, with caveats*: whether the game's tone resonates with them. Whether the broad direction feels right. Whether they would, if it were not your game, finish playing it. These are subjective questions where the friend's status biases the answer (the politeness bias) but where their honest response, if they will give it, is some signal.


The discipline: trust the functional questions. Apply skepticism to the subjective questions. Treat the friend's enthusiasm as data about your *friendship*, not data about the *game*.


## 8.3 What Friends Cannot Tell You


The questions that matter most for the game's commercial outcome are the questions friends cannot reliably answer.


*The first-impression experience*: how does the game feel in the first 30 seconds? In the first 5 minutes? These are the questions Steam wishlists are made of (Chapter 15), and the friend who knew about the game for months cannot simulate the first-impression experience. They had their first impression months ago, in a different context.


*The difficulty calibration*: is the difficulty right for a player who does not know what to expect? Friends who have heard the developer talk about the game have absorbed information that scaffolds their play. They struggle less than a stranger would, or struggle differently. The friend's report of "the difficulty felt about right" is calibrated to a player with prior exposure, not to a stranger.


*The onboarding experience*: how clear is the game when you have no prior context? The friend who already knows the rule-shifting concept will not notice that puzzle 1 fails to explain it; the friend's brain fills in the explanation automatically. A stranger's brain has no such fill. Onboarding gaps that friends do not detect are precisely the gaps that lose strangers in the first 5 minutes.


*The retention experience*: do players want to play more after their first session? Friends play once because they were asked. Strangers play once and either return or they do not. Friends cannot replicate the return decision because their first play was on rails (asked by the developer); strangers' decisions are free.


These are the questions whose answers determine whether the game succeeds. Friends cannot answer them. The friends-and-family playtest does not produce data on the most important dimensions of the game's experience.


## 8.4 The Structured-Feedback Protocol


Within the narrow domain where friends can give useful feedback, there is a protocol that extracts more signal than unstructured feedback does. The protocol has four elements.


**Element 1 — Watch silently.** Sit with the friend while they play. Do not talk. Do not explain. Do not answer questions. Watch where they get confused. Watch where they smile. Watch where they put the controller down. The silent observation is more reliable than the post-play conversation because it captures the friend's actual behavior before politeness has time to compose a response.


**Element 2 — Note specifics during play.** Write down specific moments. "At puzzle 4 they hovered over the rule transformation for 15 seconds before clicking." "At puzzle 7 they laughed when the rule flipped." "At puzzle 9 they got up to refill their drink." These notes are data; the friend's later verbal report is interpretation. Trust the data more than the interpretation.


**Element 3 — Ask narrow specific questions, not broad ones.** Avoid "did you like it?" (politeness will distort). Ask "what did you think was happening at puzzle 4?" (a question about content, not about quality). Ask "if you were going to play this again, would you start from puzzle 1 or jump to puzzle 5?" (a question about preference revealed by choice, not about quality directly). Narrow specific questions extract reliable signal; broad evaluation questions extract mostly politeness.


**Element 4 — Discount the verbal feedback proportional to the friend's closeness to you.** Your sibling's verbal feedback is less reliable than your cousin's, which is less reliable than your colleague's, which is less reliable than your acquaintance's. The behavioral data from the silent observation is roughly equally reliable across all of these; the verbal data is degraded by relationship closeness. Treat verbal feedback from close friends as a hint about politeness norms, not as a hint about the game.


The protocol extracts the maximum signal that friends-and-family testing can produce. It does not produce stranger-quality feedback, because stranger-quality feedback requires strangers. It produces useful feedback within the friends-and-family domain.


## 8.5 Planning for the Stranger-Test Transition


Friends-and-family testing should have an explicit endpoint, after which the project moves to stranger testing (Chapter 12). The endpoint is roughly when functional questions are answered (the build runs, the menu works, the controls respond, obvious typos are caught) and when the developer has reached the limit of what friends can usefully report.


For Alex, this is approximately month 9 or 10. By month 9, the game has been tested by 5 to 10 friends, the functional issues have been addressed, and the friends' subjective feedback has begun to repeat (the same comments keep coming up; no new signal is being extracted). At this point Alex should plan the transition to stranger testing for month 10 or 11, not for "later."


The transition is hard for several reasons that Chapter 12 will address in detail. The short version: strangers will give harsher feedback that the developer is not psychologically prepared for, the channels for finding strangers require initial investment, and the developer's reluctance to make the transition can stretch friends-and-family testing months past its useful point. Planning the transition early, before friends-and-family has fully exhausted its signal, creates the discipline to actually make the transition.


## 8.6 What the Postcard View Doesn't Show


Public indie discourse rarely names the friends-and-family blindspot explicitly. Developers describe playtesting in general terms ("we got feedback from playtesters and iterated") without naming whether the playtesters were friends or strangers, what the difference produces, and what gaps the testing missed. The published narrative collapses the distinction, with the result that indies new to playtesting absorb the impression that playtesting is a single category of activity rather than two structurally different practices.


A second pattern: postmortems of indie games that underperformed often mention surprise at how strangers received the game ("we were shocked at the bounce rate in the first 5 minutes; our playtests had been positive"). The pattern is consistent with the three biases I just named: positive friends-and-family playtests followed by harsher stranger reception. Postmortems usually attribute the gap to "Steam's audience is different" or "indie discovery is hard," missing the structural source (the playtesting was friends-and-family, not stranger-representative). The attribution is wrong but understandable; the source is not visible from inside the experience.


The honest reference point is the unpublished case: the indie game whose developer was surprised at launch by problems strangers found in the first 5 minutes that friends had never mentioned. This case is most indies' first-launch experience. The three-bias account predicts it; the developer's surprise is the symptom of having relied on friends-and-family data for questions friends could not answer.


A useful follow-up: when reading indie postmortems, look for the playtesting practice they describe. If the practice is friends-and-family without an explicit stranger-test transition, the postmortem's surprises are predicted by the three-bias account. If the practice includes stranger testing with explicit transitions, the postmortem's surprises are more about market dynamics than about the playtesting process. The two cases require different lessons.


## 8.7 Decided vs Defaulted


The Defaulted path on playtesting is friends-and-family indefinitely. The developer tests with friends through the slog, accumulates positive feedback (predicted by the three biases), interprets the positive feedback as evidence of game quality, and proceeds to launch without ever testing with strangers. The launch reveals the bias-protected gap: strangers find the onboarding problems, the first-impression issues, the friction points that no friend ever named. The developer is surprised; the postmortem attributes the surprise to market dynamics; the actual cause is the playtesting protocol that never produced stranger data.


The Decided path is the structured-feedback protocol applied to friends-and-family for what they can answer (functional questions, build stability, obvious bugs) plus the explicitly scheduled stranger-test transition for what friends cannot answer (first-impression, onboarding, retention). The transition has a planned date — late-middle of the project, before the polish phase has consumed the playtest-driven polish budget — with channels identified, builds prepared for autonomous play, and a feedback collection mechanism ready. The transition is uncomfortable; planning it in advance is the structural defense against the discomfort delaying it indefinitely.


Defaulted is what happens because friends-and-family is socially easy and emotionally rewarding (Chapter 8 §8.6 elaborates the structural reasons). Decided requires the developer to do uncomfortable work (find strangers, ask strangers for time, accept stranger feedback) before the launch makes the work mandatory and too late. The cost of Decided is two weeks of stranger-test setup in mid-project; the cost of Defaulted is the launch-week surprise that the playtest never warned against.


## 8.X Exercises


### Concept Check


**Q1.** Name the three structural biases of friends-and-family playtesting and one consequence each.


Hint
Each bias has a different mechanism and a different effect.


**Answer:** (1) *Politeness bias*: friends soften negative feedback to preserve the relationship; verbal feedback is positively biased and underreports problems. (2) *Context bias*: friends play in non-representative contexts (developer watching, having agreed to play, having heard about the game); their experience doesn't generalize to a stranger's. (3) *Prior exposure bias*: friends have absorbed scaffolding context during development; they understand things strangers must learn from scratch, so they can't detect onboarding or first-impression problems. The three compound to produce data that isn't actionable for the questions that matter most at launch.


**Q2.** What questions can friends-and-family playtesting answer reliably, and what questions can it not?


Hint
The functional/subjective distinction matters, but so does the context-dependence of the question.


**Answer:** Friends can reliably answer functional questions: does the build run, does install work, do controls respond, does it crash, are there obvious typos, is the menu UI functional. These concern objective software state where friendship doesn't materially bias the answer. Friends can answer subjective questions with caveats and discount: tone, broad direction, willingness to finish. Friends cannot reliably answer the questions that determine commercial outcome — first-impression, difficulty calibration for context-free players, onboarding, retention — because prior exposure and playtest context distort exactly those dimensions. Trust friends for what they can answer; plan stranger testing for what they cannot.


**Q3.** Why doesn't telling a friend "be honest with me" solve the bias problem?


Hint
Honesty addresses only one of the three biases, and only partially.


**Answer:** Honesty addresses politeness bias only *partially* — politeness operates partly below conscious control, so even instructed friends are softer than strangers. More importantly, honesty doesn't touch the other two biases at all. The friend is still playing in the developer's presence (context bias) and still has prior exposure from months of conversations (prior exposure bias). Both are structural to the situation and can't be removed by intention. The honest friend is still operating with two biases fully active and one partially active. Honest friends are better than dishonest friends, but they are not strangers, and treating them as strangers misreads the data.


### Application Problems


**Q1. (Spine-project)** Alex at month 8 has had 4 friends play the game over the past month. All gave positive feedback. Alex feels good about the playtest results. Apply the three-bias analysis and recommend what Alex should do next.


Hint
The positive feedback is data about friends, not about the game. What does the analysis recommend?


**Answer:** Apply the analysis:


The four friends gave positive feedback. The biases predict this regardless of the game's quality, because they ensure positive feedback is the default. The positive feedback is therefore *zero new information about the game*. It is information about the social rapport between Alex and the friends, which is presumably good (or the friends would not have agreed to play). Alex's sense that the results are validating is the bias in action; nothing new has actually been learned.


What Alex should do next:


1. *Apply the structured-feedback protocol retroactively or in next sessions*: watch silently, note specifics, ask narrow questions. The four friends so far were probably tested unstructured; future friends should be tested with the protocol. The protocol-collected behavioral data (where they paused, where they smiled, where they put the controller down) is more reliable than the verbal positive feedback.


2. *Identify which questions remain unanswered*: even with the protocol, friends cannot answer the first-impression, difficulty-calibration, onboarding, and retention questions. List which questions Alex specifically needs answers to that friends will not produce, so the stranger-test transition has clear priorities.


3. *Plan the stranger-test transition now, for month 10 or 11*: Chapter 12 covers this in detail. The advance planning is what creates the discipline to actually make the transition; without planning, friends-and-family testing tends to stretch indefinitely. Specific steps: identify the channels (Discord communities, indie showcases, online testers), prepare a build that strangers can play without Alex present, write a structured-feedback questionnaire for stranger testers.


4. *Resist the comfort of the current results*: the positive feedback feels good. Alex's brain will rationalize continuing friends-and-family testing because the data feels positive. Treat the comfort as the symptom, not the signal. The data is not actually positive about the game; it is positive about the friendships. The stranger test will produce harder data, which is uncomfortable but is the data Alex actually needs to launch a viable game.


5. *Address obvious functional issues that friends did flag*: any specific bug reports, UI issues, typos, or crashes the friends mentioned should be addressed before stranger testing, because stranger testing should be expensive enough per session that wasting sessions on issues friends already caught is bad allocation.


The four positive playtests are not evidence the game is good. They are evidence the friends like Alex. The game's quality is unknown until stranger testing. Acting as if the game is known to be good is the failure mode I'm naming.


**Q2.** A developer has had 12 friends-and-family playtests over 4 months. Most are positive. One friend, who is also a developer, gave detailed critical feedback that the developer addressed. The developer feels the playtesting has been thorough and wants to skip the stranger-test transition. Defend or push back.


Hint
The detailed critical friend is a special case. Does it solve the structural problem?


**Answer:** Push back. Skipping the stranger-test transition is wrong even with the developer-friend exception.


The reasoning:


*The developer-friend gives better feedback than a non-developer friend on craft questions* (level design, UI structure, technical implementation) because they have professional context. The politeness bias is somewhat reduced by professional norms (developers are accustomed to giving and receiving feedback on craft). But the developer-friend is still subject to the context bias (they were watching, they had agreed to play) and the prior exposure bias (they knew about the project). Their feedback on first-impression, onboarding, and retention is still not stranger-quality.


*The developer-friend's feedback covered specific technical and design issues* (which they could detect because of their professional expertise) but did not cover the questions that determine commercial outcome, because the structure of the playtest prevents anyone from answering those questions, regardless of expertise. A developer-friend playing with prior context will not detect the onboarding gap that loses a stranger in 90 seconds because the developer-friend already understands the premise.


*The 12 playtests sound like a lot but are insufficient for the structural reason*: 12 instances of biased data are not better than 4 instances of biased data; they are differently biased data in the same direction. More friends-and-family does not converge on stranger-quality feedback. There is no quantity of friends-and-family testing that solves the bias problem; it requires stranger testing, which is structurally different.


*Skipping the stranger-test transition because friends-and-family feedback has been thorough* is the exact failure mode I'm naming: treating friends-and-family data as if it answered the questions strangers must answer. The developer's comfort with the friends-and-family data is the bias operating. The honest move is to recognize that the data covers some questions thoroughly and other questions not at all, and to plan stranger testing for the second category regardless of how much of the first category has been done.


*The developer-friend exception is real but does not change the structural conclusion*: the developer-friend probably moved the friends-and-family playtest from "very biased" to "moderately biased" on craft questions, which is genuine progress. It did not eliminate the biases on first-impression, onboarding, retention, and other context-dependent questions. The stranger test is still needed.


The defensive case for the developer's position: if the project is small enough and the developer's expectations are low enough (a side project releasing for free), the stranger-test investment may not be worth its cost. This is a legitimate stance for side projects (Chapter 3). For indie projects with commercial intent, the stranger test is structurally required and is not optional.


**Q3.** Imagine a friend who reports to the developer: "I felt totally engaged for the first 20 minutes. The mechanic clicked immediately. The puzzles felt fresh. I wanted to keep playing." Apply the three-bias analysis: how should the developer interpret this report?


Hint
The report contains specific information. Some of it is reliable, some is not.


**Answer:** Decompose the report into the bias categories.


"I felt totally engaged for the first 20 minutes" — *subjective with prior exposure bias*. The friend's engagement is partly real (the friend probably did enjoy themselves) and partly an artifact of the prior exposure: the friend already understood the premise and went into the experience oriented toward it. A stranger with no prior orientation would have a different first-20-minutes experience; the data does not generalize.


"The mechanic clicked immediately" — *prior exposure bias, severely*. The mechanic clicked for the friend because the friend had already heard about it. A stranger encountering the mechanic for the first time would either click on it or not, depending on the onboarding work the game does. The friend's report is essentially data about whether the friend's prior exposure was effective in orienting them, which is information about the friend's listening, not about the game's onboarding.


"The puzzles felt fresh" — *subjective with politeness*. Possibly real; possibly soft. Treat as a hint that the puzzles are not actively bad (a stronger negative would have likely surfaced as something more pointed than "felt fresh"), but do not treat as evidence the puzzles are good. A stranger's response would be the better test.


"I wanted to keep playing" — *behavioral with politeness*. The friend says they wanted to keep playing. The behavioral test would be: did they, in fact, keep playing? After how long did they put the controller down? Did they return for a second session unprompted? The verbal report is politeness-affected; the behavioral data would be more reliable.


What the developer should do:


1. *Note the behavioral data the friend exhibited*: when did the friend actually stop playing? Did the friend ask to play again later? If yes, that is real signal (within friend bias); if no, the verbal "I wanted to keep playing" is politeness-soft.


2. *Identify what specifically the friend could not have evaluated*: first-impression of someone without prior exposure, onboarding clarity for someone without prior context, retention behavior of someone with no relationship to the developer. These remain unanswered.


3. *Apply heavy discount to the verbal feedback*: the report is consistent with both "the game is good" and "the friend is kind"; the data cannot distinguish them. Stranger testing can.


4. *Use the report as a hint that the project is functional enough to be ready for stranger testing*: if a friend with prior exposure could play for 20 minutes without breaking the game, the build is probably stable enough that strangers can be tested without immediate functional issues dominating the data. This is itself useful information.


The honest summary: the friend's report is at most slightly positive evidence that the game is not actively bad, plus useful information that the build is stable enough for stranger testing. It is not evidence that the game is good, will retain strangers, has good onboarding, or has a good first-impression. The developer should resist the comfort of the verbal report and continue the stranger-test transition planning regardless.


**Q4. (Self-diagnosis)** Think about your own past or current playtesting: who has played your game, how were the playtests structured, and what categories of question did the feedback actually answer? What gaps does the analysis reveal?


Hint
Categorize each playtest by the three biases and see what questions remain.


**Answer:** This is a self-diagnosis specific to you. Patterns commonly observed.


If your playtesters have been mostly friends, family, and people who knew about your project during development, the analysis predicts your feedback has been positively biased and contextually unrepresentative. The questions answered are mostly functional (build runs, no obvious bugs); the questions unanswered are the high-leverage ones (first-impression, onboarding, retention). Your gap is the stranger test, and I recommend planning it now.


If your playtests have been unstructured (no silent observation, no specific note-taking, broad verbal questions), much of the available signal has been left on the table. The protocol extracts more from the same playtester pool. Adopting the protocol for future friends-and-family sessions and especially for the upcoming stranger sessions is the recommendation.


If you have done some stranger testing already (Discord community plays, indie showcases, online testers), check what categories were tested. Strangers who were told about the game first ("here's a game by my friend, please play") are not zero-context strangers; their feedback is closer to friends-and-family feedback than to true stranger feedback. The cleanest stranger test is "play this for me as if you found it on Steam," with no developer context provided, ideally with the stranger not knowing the developer at all.


If you have not done any structured playtesting and have been relying on your own play of the game as feedback: you are at risk of the developer-only blindspot, which is even more severe than friends-and-family bias. The developer cannot playtest their own game; they have absorbed all the design context and cannot encounter the game fresh. The recommendation is to start with friends-and-family using the protocol, plan the stranger transition, and resist the urge to delay external testing because it feels expensive or socially awkward.


A pattern worth flagging: developers who have launched previous projects to disappointing first-impression numbers often attribute the disappointment to market dynamics (the audience is unpredictable, Steam discovery is hard, the timing was bad). These attributions are sometimes correct but often miss the structural source. If your previous launches surprised you with first-impression problems strangers found, the playtesting process probably did not include strangers, or included strangers too late to fix the issues. Recognizing this in retrospect is part of preparing better playtesting for the current project.


### Think Deeper


**Q1.** Why is the friends-and-family blindspot so common despite being well-known among experienced indies? What sustains the practice even when developers know better?


**Discussion:** Several mechanisms sustain the practice even when developers know better.


*Asymmetry of social cost*: asking friends is socially easy; finding strangers requires reaching out cold and absorbing hard feedback without relationship buffers. Developers under-invest in the high-cost path even when they know it is better.


*Validation reward*: friends-and-family feedback is reliably positive — real emotional reward during the slog (Chapter 5). Stranger testing provides much less, sometimes the opposite. The asymmetry biases developers toward the more rewarding source.


*Illusion of competence*: friends-and-family testing produces data, which feels like progress on the playtesting question. The data is biased but feels real, and developers can tell themselves they are doing playtesting without confronting that it does not address the questions that matter.


*Cultural reinforcement*: indie communities sometimes celebrate friends-and-family testing as warm and honest and frame stranger testing as cold or transactional, giving developers permission to stay in the comfortable lane.


The synthesis: the blindspot is not sustained by ignorance but by structural asymmetries that operate even on developers who know the bias account intellectually. Knowing is necessary but not sufficient; the discipline of acting against the asymmetries is the actual practice.


**Q2.** Consider a developer who has only friends-and-family testers available because they live in a small town with no indie community and have no online presence. What is the path to stranger testing for this developer?


**Discussion:** The case is real for some developers and the recommendations need adjustment. The available paths:


*Online indie communities* — Discord servers, Reddit subforums, genre forums. Posting a build where you have built enough presence to be taken seriously produces stranger testers. The presence investment pays back through marketing (Chapter 16).


*Paid playtesting services* — strangers at roughly 20-50 USD per session, structured-protocol-compatible. A small fraction of total project cost; reasonable for developers without organic stranger access.


*Regional meetups* — most cities of any size have an indie meetup. A one-day trip every month or two produces real stranger contact plus community presence.


*Cousin networks* — not friends directly but their friends (the cousin's teaching colleagues, the roommate's workout group). Almost-strangers with no developer relationship; partial stranger signal with the protocol applied.


*Festival demos* — small local festivals, coffee-shop or library open-build days. Short sessions (5-10 minutes) but real first-impression data friends cannot produce.


Use multiple paths in combination. "No stranger access available" is rarely true; it usually means "no easy stranger access available," and easy is doing a lot of work in that claim. The path always exists; finding it is part of the work.


**Q3.** I've been hard on friends-and-family playtesting, but earlier chapters (Chapter 4 on team configuration; Chapter 5 on the month-4 crisis) emphasized social support and partnership. Is there a tension between asking friends to play your game (which I discourage over-relying on) and asking friends for support (which other chapters encourage)?


**Discussion:** There is no tension once the categories are kept clean.


My claim is about *playtesting* — collecting data about how the game will be received by strangers who will play it commercially. For that question, friends are biased data sources, and I recommend limiting their role and planning stranger testing.


My claim is *not* about friends as emotional support during development. Friends who know about the project can provide encouragement, listen during struggles, celebrate milestones, and be part of the social fabric that sustains a long indie project. These are valuable and I do not discourage them.


Confusing the two produces both failures: treating friends as objective playtesters underweights their bias, and treating playtest sessions as friendship-maintenance underweights the data-collection nature of the session.


Practical synthesis: have friends who support your project; this is healthy. Have a small set of structured playtest sessions with friends to extract the limited signal they can provide. Have an independent stranger-test program for the questions friends cannot answer. The three are different uses of social capital and should not collapse into one. Using the same fabric for support and for playtesting at once degrades both; separating them respects the friends and respects the project.


## Chapter Summary


Friends-and-family playtesting is systematically biased: politeness (negative feedback softened), context (play environment not representative), prior exposure (friends have absorbed information strangers will not have). The biases compound and cannot be removed by intent to be honest. Friends can answer functional questions (build runs, controls work, obvious bugs) and subjective questions with caveats; they cannot answer the questions that determine commercial outcome (first-impression, onboarding, difficulty calibration for context-free players, retention).


The structured-feedback protocol extracts maximum signal within friends-and-family limits: watch silently, note behavioral specifics, ask narrow specific questions, discount verbal feedback by relationship closeness. The stranger-test transition should be planned explicitly for late-middle of the project, with concrete channels identified — advance planning creates the discipline to make the socially uncomfortable transition. Alex planned the stranger-test transition for month 11 (puzzle-game Discord + paid playtesters); the friends-and-family phase winds down on schedule.

© Socratopia — socratopia.app← PreviousThe "We Should Rebuild It" Temptation: When Refactoring Is ProcrastinationNext →Milestone Discipline: The Tax of Having Milestones, and How to Actually Use Them•*Alex explicitly planned the stranger-test transition for month 11 — puzzle-game Discord plus paid playtesters — and let the friends-and-family phase wind down. Want to think through together when your own project should make that socially uncomfortable transition?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 9: Milestone Discipline: The Tax of Having Milestones, and How to Actually Use Them


It is month 9. Alex is going to set milestones for the rest of the project. Alex has read advice about milestones in five different places and absorbed conflicting messages: milestones are critical, milestones are project-management theater, milestones should be ambitious, milestones should be conservative, milestones should be date-based, milestones should be deliverable-based, milestones should be public, milestones should be private. Alex sits down with a blank document and types "Milestone 1:" and stops.


The conflicting advice reflects a real underlying truth: milestones in indie work are useful but have a tax. The tax is the meta-work of defining, monitoring, and adjusting them. Many indie milestone practices spend more on the tax than the milestones save in coordination value. The discipline of milestones is therefore not "use milestones" or "don't use milestones"; it is "use milestones in the forms where the savings exceed the tax, and avoid milestones in the forms where they do not."


My subject here is that discipline. I introduce the distinction between event-based and date-based milestones, the six-week cadence that matches indie work patterns, and the most common failure mode of milestones in indie work: dragging the date instead of cutting the work. By the end, Alex will have a milestone plan that serves the project, and Layer II of the book will close.


## 9.1 What Milestones Are For


A milestone, in the indie context, is a marker that says "by this point, this set of work is done." The marker serves several purposes: it forces the developer to commit to a finite scope for the next stretch of work; it produces an explicit measurement of progress; it creates a forcing function for cutting work that is not done by the deadline rather than dragging the deadline; it gives the developer permission to feel finished with a stretch of work and move to the next.


Milestones are not, in indie work, for external accountability — there is usually no external party (no publisher, no investor) to whom the milestone is being reported. They are for the developer's own coordination, against the project's hour budget and shipping timeline.


This matters because milestones imported from contexts with external accountability (corporate software development, publisher-funded games) have features that do not apply to solo indie work. The features get imported uncritically and create the tax without the corresponding benefit.


### Common Misconception


The misconception is that milestones should be ambitious to drive harder work. The ambitious-milestones framing comes from contexts with external consequences (publisher confidence, investor funding); in solo indie work there is no external consequence, so ambitious milestones do not motivate harder work — they reliably produce missed milestones, demoralization, and reduced motivation over time. The discipline is to set conservative milestones that you reliably hit. Reliability is the load-bearing property; ambition is not.


## 9.2 Event-Based vs Date-Based Milestones


The most important distinction in milestone design is between event-based and date-based.


### Definition: Event-Based Milestone


An *event-based milestone* is one whose completion is defined by an observable event that anyone could verify. Examples: "the build is on Steam and downloadable" (anyone can verify), "the demo is playable end-to-end" (an observer can confirm), "10 puzzles are designed and integrated" (countable). The completion is not subjective.


### Definition: Date-Based Milestone


A *date-based milestone* is one whose completion is defined by passing a calendar date. "Two months in" or "by July 1." The date is verifiable but the completion against the date is subjective: did the work that was supposed to be done by the date actually get done?


The two together specify a milestone fully ("by July 1, the demo is playable end-to-end"). Used alone, the event-based version produces drift in time without urgency, and the date-based version produces drift in scope without quality.


The recommendation is to use combined milestones (event + date), with the date treated as a *forcing function for cutting* rather than as a deadline to push through. When the date arrives and the event is not done, the response is to define what is done as of the date and either declare the milestone complete with a reduced scope or to set a small extension with a tight forcing function. The response is not to slip the date silently while the scope remains unchanged.


## 9.3 The Six-Week Cadence


Indie work has a natural cadence. The motivation system does not sustain attention on a single sub-project for more than a few weeks without a sense of completion (Chapter 5 established the long-arc version of this; the short-arc version applies to milestone design). The six-week interval I recommend is not a freshly discovered number; it is roughly the upper end of the agile/Scrum "sprint" tradition (which uses 2-4 weeks for fast iteration) extended for solo work, where each milestone needs more elapsed time to produce a visible deliverable. Six weeks is long enough to do meaningful work, short enough to maintain attention without a completion event, and matches the empirical motivation and work-volume patterns indies report.


The recommended structure for indie milestones is six-week intervals: at week 0 of each interval, the milestone is defined; at week 6, the milestone is evaluated. The work between is defined by the milestone. The next milestone begins at week 6.


The recommendation is not "every six weeks." It is "approximately every six weeks, with flexibility for natural project phases that do not align exactly to six-week boundaries." A milestone that is naturally five weeks (because the work fits in five) or seven weeks (because the work has a natural close at seven) should be five or seven weeks. The six-week number is the center of a range, not a fixed period.


For Alex's remaining project (9 months remaining as of month 9), the six-week cadence produces roughly 6 milestones to launch. Alex sets them roughly as:


- Milestone 1 (weeks 1-6 of the next stretch): 10 more puzzles designed and integrated, bringing the count to 35. Demo build at end of milestone.
- Milestone 2 (weeks 7-12): UI polish pass; hint system completed; stranger-test transition begun.
- Milestone 3 (weeks 13-18): Music and SFX integrated; final puzzles 36-50 designed and integrated.
- Milestone 4 (weeks 19-24): Steam page draft built; demo finalized; stranger playtest data fully integrated.
- Milestone 5 (weeks 25-30): 30-day pre-launch period (Chapter 14).
- Milestone 6 (weeks 31-36): Launch (week 31) and first month of post-launch (weeks 32-36).


Each milestone has a date (the end of the six-week interval) and an event (the deliverable). At the end of each, Alex evaluates: was the event achieved by the date? If yes, the milestone is complete; the next milestone begins. If no, what specifically was not done, and what is the response (cut some of the scope of this milestone and move the rest to next; or accept a small slip if the slip is bounded; or stop and reassess whether the project plan needs revision)?


## 9.4 The Cutting Discipline at Milestones


The most common milestone failure in indie work is not failing to define milestones; it is failing to *cut work* at milestone boundaries. When a milestone arrives and the work is incomplete, the indie developer's natural response is to extend the milestone: "I'm not quite done with puzzles 26-35; I'll finish them by the end of next week and then start the next milestone." The extension feels small and reasonable. It is also the default failure mode that converts an 18-month project into a 22-month project, one extended milestone at a time.


The cutting discipline is to do the opposite: when the milestone date arrives and the work is incomplete, cut some of the work rather than extend. "Puzzles 26-30 are done; 31-35 are not. I am declaring this milestone complete with puzzles 26-30, and I am cutting 31-35 from the project (they go on the cut list as cut, not wishlist). The next milestone is the next milestone."


The cutting discipline is uncomfortable. It feels like giving up on the puzzles that were planned. But the underlying scope question (Chapter 2) was the right question to ask, and the milestone date is the moment when the scope question gets re-asked with new information. The new information is "in six weeks, I produced 5 puzzles, not 10. So the realistic puzzle rate is 5 per 6 weeks, not 10 per 6 weeks. The original plan was based on the higher rate; the realistic plan is based on the lower rate."


Cutting at milestones therefore does two things: it keeps the project on schedule, and it produces continuous calibration of the work rate. Both are valuable. The alternative (extending) keeps neither.


For Alex's project specifically: at milestone 1, if Alex has produced 7 puzzles instead of 10, the cutting discipline says: declare the milestone complete with 7 puzzles (puzzles 26-32), cut puzzles 33-35 from the project. Update the puzzle count for the final project to 47 instead of 50 (still on the high end of the original 30-60 range, just at the lower end of the planned range). Update milestone 3's puzzle count accordingly (puzzles 36-50 becomes puzzles 33-47, with corresponding scope cuts). The project's total puzzle count has just shrunk by 3, the schedule has not slipped, and the cut is honest.


## 9.5 What Milestones Are Not


I've been describing what milestones are for and how to use them. It is worth naming explicitly what milestones are not.


*Milestones are not external commitments*. The solo indie's milestones are personal; missing them does not have the external consequence that publisher-funded milestones do. Importing the external-commitment language ("I have to hit this milestone or the project fails") into solo work is mis-importing. Missing milestones costs only what they cost internally (calibration data, mild demoralization); the cost is real but bounded, and is not the kind of cost the external-commitment language describes.


*Milestones are not motivational devices*. Setting ambitious milestones to motivate hard work does not work in solo indie. The motivation has to come from elsewhere (the project's intrinsic appeal, the must-exist filter from Chapter 1, recovery from the month-4 crisis); milestones are coordination tools, not motivation tools. Treating them as motivation reliably produces missed milestones and demoralization rather than harder work.


*Milestones are not progress reports for a public audience*. Public milestone announcements (Twitter posts, Discord updates) can be useful for marketing reasons in some configurations (Chapter 16), but the public version is downstream of the internal version. Setting milestones to look good to a public audience corrupts the calibration: public-facing milestones tend to be ambitious (to look impressive) and to slide silently (because admitting a missed milestone publicly is uncomfortable). The internal milestone discipline does its work regardless of whether the milestones are also publicly visible.


*Milestones are not promises to your future self*. The "I promise to have this done by X" framing produces guilt when the promise is missed, and the guilt does not produce better work. Milestones are estimates and forcing functions, not promises. The honest framing: "the plan for the next six weeks is X; I will evaluate at six weeks whether X happened and what to cut if it did not." This framing tolerates the normal misses without producing the guilt cycle.


A note on the published record: indies who say "I just kept working until it was done" almost certainly had implicit milestones — they tracked progress, cut work, adjusted scope. The story makes it sound free; it was not. The honest reference for a first-time indie is light, six-week-cadence, event-and-date milestones, tracked in a plain document, with cutting discipline at boundaries. More elaborate is over-engineered for solo work; less is under-structured.


## 9.6 What the Postcard View Doesn't Show


The retrospective "I just kept working until the game was done" is one of the most common framings in indie postmortems. It sounds organic, almost romantic — the developer as artisan, free of project-management overhead, guided only by the work itself. The framing is appealing because it casts the discipline of milestones as bureaucracy and the absence of milestones as creative authenticity. The framing is also misleading.


What the casual retelling hides is the implicit milestone discipline the developer was running without naming it. Successful shippers track progress (mentally if not in writing); they cut work when scope and time diverge (the original scope was always larger than the shipped scope); they calibrate work rate from experience (the developer's plans become more accurate across projects). All of this is milestone discipline in everything but name. The retelling drops the discipline from the narrative because the discipline is not part of the artisan story.


The harm of the casual framing is that new indies model their practice on it. They skip explicit milestones (which the published retrospectives don't describe), skip explicit cutting (which the published retrospectives don't describe), skip explicit calibration (which the published retrospectives don't describe), and then experience the predictable failure mode: the project drifts, the timeline slides, the scope is not actively managed, the project either does not ship or ships much later than planned. The new indie blames their own discipline; the actual cause is the casual retelling that obscured the discipline the inspiration developers were running.


The honest reference: ask a shipped indie what they did when they realized at month 8 that the original scope did not fit the remaining time. The answer is always some version of cutting; the framing varies, but the discipline is universal. The casual retelling is the developer's own postcard view of their own work; the discipline is the work the postcard does not show.


## 9.7 Decided vs Defaulted


The Defaulted path is to not set milestones at all and to work on whatever feels right today, every day, until the project is done or abandoned. This produces work without coordination, no calibration of the work rate, no forcing function for cutting, and no permission to feel done with stretches of work. The project drifts; the timeline slides without explicit decisions; the developer absorbs the drift as personal failure.


The Decided path is to set lightweight, six-week-cadence, event-and-date milestones with explicit cutting discipline at boundaries. The milestones serve as coordination tools, calibration data, and forcing functions. The cost is approximately one hour per milestone (defining and evaluating it), which is small relative to the project's hour budget. The benefit is reliable forward progress with explicit decisions about scope.


Defaulted is what most indies do because milestones feel like project-management overhead that does not apply to creative work. Decided is what works in indie practice: lightweight milestones that respect the creative work while providing the coordination that makes the creative work add up to a shipped project. The framing matters: milestones are not bureaucratic overhead; they are the coordination structure that makes solo work compose into a project.


## 9.X Exercises


### Concept Check


**Q1.** What is the difference between an event-based milestone and a date-based milestone, and why combine them?


Hint
Each one alone has a failure mode.


**Answer:** An event-based milestone is defined by an observable event ("the demo is playable end-to-end") — completion is objective but timing isn't. A date-based milestone is defined by a calendar date ("by July 1") — verifiable but with no quality standard. Combined ("by July 1, the demo is playable end-to-end"), the milestone specifies both what done means and when. The combined form supports the cutting discipline: when the date arrives and the event is incomplete, cut scope rather than slip silently. That produces calibration data and keeps the schedule honest.


**Q2.** Why argue against ambitious milestones in indie work?


Hint
The argument is about how missing a milestone affects subsequent work.


**Answer:** In solo indie work there's no external consequence to missing a milestone, so ambitious milestones don't produce harder work — they produce missed milestones, demoralization, and reduced motivation. Reliability of hitting milestones is the load-bearing property: a chronic pattern of misses erodes the developer's trust in their own planning, which is corrosive over the project's duration. Conservative milestones that are reliably hit produce both coordination value and a self-trust effect: the developer learns that their planning is reliable, which sustains motivation through hard stretches. Ambitious milestones produce neither.


**Q3.** Explain the cutting discipline at milestone boundaries. What does it cost, and what does it produce?


Hint
The discipline trades schedule preservation against scope completeness.


**Answer:** Cut incomplete work at milestone boundaries rather than extend the milestone. When the date arrives and the work is incomplete, declare the milestone complete with whatever's done and cut the rest from the project (goes on the cut list as cut, not deferred). The cost: features that were planned won't exist, plus the discomfort of declaring incomplete work "done." The benefits: schedule preservation, continuous work-rate calibration (each milestone updates how much fits in six weeks), and honest scope forcing (the cut is where scope reality meets scope plan). Extending milestones costs schedule and produces no calibration — the failure mode that converts 18-month projects into 24-month projects silently.


### Application Problems


**Q1. (Spine-project)** Alex defined six milestones for the remaining 9 months. At the end of milestone 1 (which targeted 10 puzzles), Alex has produced 7 puzzles and is mid-design on puzzle 8. Apply the cutting discipline. What should Alex do, and what does it imply for milestones 2-6?


Hint
The cutting discipline trades scope for schedule. Apply it concretely.


**Answer:** Apply the cutting discipline:


*Declare milestone 1 complete with 7 puzzles*. Puzzles 26-32 are integrated; puzzle 33 (mid-design) and puzzles 34-35 (not started) are cut from the milestone. The puzzles can either be cut from the project (the honest move if the realistic work rate is 7 per 6 weeks rather than 10) or moved to a subsequent milestone (only if Alex genuinely believes the work rate will improve, which is rare without specific intervention).


*Update the work-rate calibration*: 7 puzzles per 6 weeks is the empirically measured rate. Use this rate, not the original 10-per-6-weeks plan, for the remaining milestones. The remaining puzzles to design (originally 25 more, planned across milestones 3) become 22 (3 cut from milestone 1) at a rate of 7 per 6 weeks, which is approximately 19 weeks of work or roughly 3 six-week milestones. This either fits the existing schedule with some margin (if the remaining schedule allowed for 3 puzzle-design milestones) or requires further cutting (if the schedule was based on the 10-per-6-weeks rate).


*Update milestones 2-6 with the realistic rate*:


- Milestone 2 (weeks 7-12, originally UI polish + hint system + stranger transition): unchanged in scope, but acknowledged to be a less puzzle-heavy milestone, so the rate calibration does not directly apply.
- Milestone 3 (weeks 13-18, originally puzzles 36-50): becomes puzzles 33-47, at a rate of 7 per 6 weeks, which is approximately the right scope for one milestone. Three puzzles short of the original plan; the final project has 47 puzzles instead of 50.
- Milestone 4 (weeks 19-24, originally Steam page + demo finalization + stranger test integration): unchanged in scope.
- Milestone 5 (weeks 25-30, originally pre-launch period): unchanged.
- Milestone 6 (weeks 31-36, originally launch + first post-launch month): unchanged.


The cumulative effect of cutting at milestone 1: the project has 47 puzzles instead of 50; the schedule is preserved; the work-rate calibration is now realistic. The total project scope has shrunk by 3 puzzles, which is approximately 6% of the original puzzle count. This is small enough to not materially affect the game's quality (47 vs 50 puzzles is barely perceptible at the player level) and large enough to keep the schedule honest.


The honest move Alex should not make: declare the milestone complete with 7 puzzles and "promise" to make up the 3 in milestone 3. This is the extension failure mode in disguise; it preserves the scope plan at the cost of the schedule, and the realistic work rate will not allow the make-up.


**Q2.** A developer reports their milestone practice as: "I set ambitious goals at the start of each month, push hard for two weeks, then realize I won't hit the goal, reduce my effort for the rest of the month, miss the goal, feel bad about it, then start a new ambitious goal next month." Apply this discipline. What is the diagnosis and the recommendation?


Hint
The developer is producing the pattern I warned against.


**Answer:** Diagnosis: this is the ambitious-milestones failure mode running its full cycle. The developer sets ambitious goals; misses them (predictable, because they were ambitious); experiences the miss as personal failure rather than as calibration data; reduces effort in response to feeling failure (motivation drops); then resets next month without learning. The pattern repeats and erodes the developer's trust in their own planning, which compounds with each cycle.


Recommendation:


1. *Reset the milestone calibration to conservative*: the next milestone should be approximately half of what the developer's instinct says. If their instinct is "10 puzzles this month," set 5. The conservative number is the number you can reliably hit, even on a low-motivation week.


2. *Hit the conservative milestone in full*: this is the load-bearing step. Hitting the milestone is more important than the scope it covered. The developer needs the empirical experience of setting a goal and hitting it; the experience rebuilds the trust the ambitious cycle has eroded.


3. *After 2-3 hit milestones, very slowly raise the target*: the next milestone might be 6 puzzles. The one after that 7. The calibration is upward only when the previous milestone was hit with margin; never raise after a milestone was barely hit, and never raise after a milestone was missed. The raise is conservative.


4. *Apply the cutting discipline at boundaries*: if a milestone is incomplete at the date, cut not extend. The cutting produces calibration data; the extension does not. Even with conservative milestones, the work will sometimes be incomplete; treat it as new information about the work rate, not as failure.


5. *Reframe "missing a milestone" as "the milestone was too ambitious"*: the failure is in the planning, not in the work. The developer's job at the next milestone is to plan more conservatively, which is harder than working harder but is the correct response.


The cycle the developer describes is one of the most common indie patterns and is the engine of the self-doubt that erodes long projects. The reset to conservative milestones is psychologically uncomfortable (it feels like lowering standards) but is the engine that rebuilds the developer's trust in their own planning. The trust is the project's foundation in the long run; ambitious milestones that destroy the trust are worth less than conservative milestones that build it.


**Q3.** A developer says: "I don't use milestones. I just work on the game until it's done. It works for me." Defend or push back.


Hint
The defense depends on what is actually happening under "I just work on it."


**Answer:** It depends on what is actually happening.


If the developer has shipped projects on time before and has a track record of finishing without explicit milestones, they are probably using implicit milestones — tracking progress, cutting work, adjusting scope — without calling it that. The label is not the practice; the practice is the practice. In this case, the recommendation is to recognize what they are already doing as milestone discipline and possibly formalize the parts that are slightly informal, but not to import additional structure that does not match their working pattern.


If the developer has not shipped projects on time before and is currently on a project that is running late or feels stuck, the "I just work on it" report is likely the failure mode I'm naming. Without structure, the work continues without coordination; the timeline slides without explicit decisions; the scope expands silently. The recommendation in this case is to start lightweight milestones immediately, even mid-project, with the six-week cadence and the cutting discipline. The milestones do not need to be perfect on the first try; they need to start producing calibration data and forcing-function effects.


The defense the developer might offer: "I have shipped before with this approach." The defense is partial; check the projects. Did they ship on schedule, or did the original timeline slide silently? Were the projects substantially smaller than the current one (smaller scope is more robust to lack of structure)? Was the developer at a different life stage (less day-job pressure, more available hours)? The "it worked before" claim sometimes generalizes; sometimes the current project is different in ways that require more structure.


A reasonable synthesis: I recommend light, six-week milestones for most indie developers most of the time. Developers who have a track record of shipping without explicit milestones can defer the practice and rely on their implicit version. Developers who do not have such a track record, or are on a project that feels stuck, should start the practice now. The label matters less than the underlying discipline; not having the discipline at all is the failure mode I'm naming.


**Q4. (Self-diagnosis)** Examine your current milestone practice (or lack of it). How are you tracking progress, and what are the boundaries at which you adjust scope or cut work? What does this discipline suggest about your practice?


Hint
The honest answer might be that you don't have an explicit practice. What's the recommendation in that case?


**Answer:** This is a self-diagnosis specific to you. Patterns commonly observed.


If you have explicit milestones with dates and events, regular evaluation, and a cutting discipline: your practice matches the recommendation here. Check whether your milestones are conservative enough to be reliably hit; if you miss frequently, the calibration may be off.


If you have implicit tracking (you know what you're working on, you sense when you're behind, you make adjustments) without explicit milestones: the practice is functional but is at risk of erosion under stress. When the project gets hard, the implicit tracking can fade without notice. Formalizing the practice with light explicit milestones is a low-cost upgrade that makes the discipline more durable.


If you have no milestone practice and the project is on schedule: you may be the rare case who works well without structure. Check whether the schedule is your own initial estimate (which is often optimistic) or whether the schedule has been calibrated against realistic work rates. If the former, the project may be on schedule by happy accident and may slide as the slog deepens.


If you have no milestone practice and the project is running late: this is the failure mode I'm naming. The recommendation is to start lightweight milestones immediately, even mid-project, with conservative scope and the cutting discipline. The milestones will produce calibration data that lets you make realistic decisions about the remaining work. The first few milestones will probably be uncomfortable as the data reveals the realistic work rate, which is likely lower than your plan assumed. The discomfort is the data working; the alternative is continuing without it.


If you have been setting ambitious milestones and missing them: this is exercise Q2's pattern. The recommendation is to reset to conservative milestones, rebuild self-trust by hitting them in full, and slowly raise the target.


A pattern worth flagging across cases: the developers who most need the milestone discipline are often the ones least likely to adopt it, because the discipline feels like project-management overhead that does not match their creative self-image. The framing that helps: milestones are coordination, not bureaucracy; they make creative work compose into projects. Without them, the creative work happens but the project does not. With them, the creative work happens and is also shipped.


### Think Deeper


**Q1.** I treat the cutting discipline at milestone boundaries as the load-bearing discipline. Why is cutting at boundaries different from cutting at any other time, and why is it load-bearing?


**Discussion:** Boundary cuts differ from arbitrary-time cuts in four ways.


*Natural decision point*: the cut is integrated into milestone evaluation, so there is no separate decision moment. Mid-stride cuts are psychologically harder because they feel like admitting failure.


*Fresh data*: at the boundary the developer has just observed the actual work rate over six weeks — the most accurate data available. Mid-milestone cuts rely on either the original plan's assumption or the current milestone's incomplete, noisy trajectory.


*Bounded scope*: the cut is limited to "what was planned for this milestone that did not get done." Arbitrary-time cuts can be scoped much more broadly, producing decision fatigue.


*Forced calibration*: the cut updates the realistic work rate, which informs the next milestone's scope. Without it, the same overoptimistic rate is reused, reproducing the missed-milestone pattern.


It is load-bearing because the cutting discipline converts milestones from descriptive wishlists into operational tools. Without it, milestones are reliably missed and erode in usefulness; with it, milestones produce continuous calibration across a long project. The milestone cadence integrates the cut-list discipline (Chapter 2) and the creep-versus-discovery distinction (Chapter 6) into one operating loop.


**Q2.** I recommend a six-week cadence. What would change if the project's structure naturally suggests a different cadence (say, three weeks for a fast-moving prototype phase, or twelve weeks for a content-heavy production phase)?


**Discussion:** Six weeks is the center of a range, not a fixed period; different project phases naturally support different cadences.


Prototype phases (early projects, rapid iteration on core mechanics) support 2-4 week milestones, because the work pattern is short try-evaluate-adjust loops and brevity matches the work. Content-heavy production phases (many puzzles, quests, levels) can support 8-12 week milestones, because the work is sustained production without natural mid-stream evaluation points. Pre-launch (the 30-day window of Chapter 14) goes weekly to match high-tempo deadline-driven deliverables. Post-launch (Chapter 19) goes monthly to match longer-arc patching and community engagement.


Match the cadence to the work pattern, with six weeks as default unless the phase suggests otherwise. The cutting discipline applies at all cadences; cadence is the interval, cutting is the boundary action.


Changing cadence mid-project is fine but should be deliberate. "Switching to weekly for pre-launch because the work pattern requires it" is honest. "Switching to weekly because monthly felt overwhelming" is suspect — the underlying issue is more likely scope than cadence, and switching cadence does not fix scope.


**Q3.** Consider the milestone-as-promise-to-future-self framing I reject. Why is this framing harmful, and what does it suggest about how to talk about milestones internally?


**Discussion:** The promise framing has three harmful properties.


*Guilt accumulation*: missed promises trigger guilt. Guilt is not productive for indie work; it does not motivate better work and tends to reduce motivation over time. Promises generate guilt as a side effect of normal calibration misses.


*Identity stakes*: a promise binds the future-self's identity to the milestone. Missing it becomes a statement about who the developer is. You cannot evaluate work rate honestly when the evaluation also evaluates your character.


*Reduced flexibility*: a promise is binary (kept or broken). Cutting is non-binary (some done, some cut, schedule preserved). The promise framing pushes toward binary thinking and makes cutting harder to apply.


Recommended framing: "the plan for the next six weeks is X; at six weeks I will evaluate what happened and what to do next." The plan is a plan, not a commitment to future-self. Misses are data, not failures.


Many find the promise framing compelling because it feels like taking the project seriously. My argument is the opposite: take it seriously by treating it as a project (planning and calibration), not a personal pact (identity stakes). Pride lives downstream of the work; installing it upstream via promises is misplaced.


## Chapter Summary


Milestones in indie work are coordination tools, not external commitments, motivational devices, or promises to the future self. Event-based milestones define what done means; date-based define when done should happen; combined milestones specify both. Used alone each has a failure mode (event-based drifts in time, date-based drifts in scope); combined, they produce the cutting discipline.


The six-week cadence (extended from the Scrum sprint tradition for solo work) matches both motivation and work-volume patterns. Cadence is flexible: prototype phases 2-4 weeks, production phases 8-12, pre-launch weekly. The cutting discipline at boundaries is load-bearing: when the date arrives and the work is incomplete, cut scope rather than extend the milestone. Cutting preserves the schedule, calibrates the work rate, and converts the milestone from wishlist to operational tool.


Alex set six milestones for the remaining nine months; the first targeted 10 puzzles. Actual rate produced 7; cutting discipline reduced the project's puzzle count from 50 to 47 while preserving the schedule. Remaining milestones are scoped against the calibrated rate.


This closes Layer II of the book. The slog has been traversed: the month-4 crisis (Chapter 5), feature creep (Chapter 6), the rebuild temptation (Chapter 7), the friends-and-family playtest blindspot (Chapter 8), and milestone discipline (Chapter 9). Each chapter named one failure mode and one judgment move. The cumulative effect is a project that has survived the period when most projects die. Layer III moves into the polish loop, where "done" becomes the operational question.

© Socratopia — socratopia.app← PreviousThe Friends-and-Family Playtest Blindspot: Why Your Friends Don't Help You Find BugsNext →The 90/10 Problem: 10 Percent of Polish Produces 90 Percent of Perceived Quality•*Alex set six milestones, hit the first at 7 puzzles instead of 10, and cut the project from 50 puzzles to 47 rather than extending the date. Layer II closes here. Want to look at your own milestones together and count how many are secretly dragging instead of cutting?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10: The 90/10 Problem: 10 Percent of Polish Produces 90 Percent of Perceived Quality


Alex is at month 13. Layer II is done. The game is feature-complete in the sense that the cut list from Chapter 2 (as adjusted at the milestone 1 cut in Chapter 9) is implemented. There are 47 puzzles, a hint system, a menu, a save system, sound effects, music. The game can be played from start to finish. Alex is now in the polish phase, which is what Layer III is about.


Alex has a list of polish work. The list is long. It contains 47 entries (one per puzzle, each with notes on small improvements), 12 entries about the UI, 6 about the menu, 4 about the audio mix, 3 about the load-time experience, 8 about the credits and end-of-game flow, and 11 about the Steam-page assets and capsule art. The total is over 90 items. The polish phase is budgeted at 18 weeks (per Chapter 9's milestone plan); 90 items in 18 weeks is roughly 5 items per week, which is achievable only if each item is small.


The trap is that the items are not small. The 47 puzzle entries are each meaningful design adjustments. The UI items are each visual iterations. The credits flow is its own design problem. Some of these items are large and most are not. Alex needs to know which ones matter and which ones can be skipped.


My subject here is the 90/10 problem. The problem is that in the polish phase, 10% of the polish work produces 90% of the perceived quality of the finished game. The other 90% of the polish work produces the remaining 10%. The 18 weeks of polish budget cannot cover the 90% of work that has 10% leverage; if Alex tries, the budget will be consumed and the 10% of high-leverage work will be incomplete. The discipline is to identify the 10% and prioritize it; the failure mode is to work through the list uniformly and run out of time on the items that matter most.


## 10.1 What Perceived Quality Actually Depends On


The first step is to be specific about what "perceived quality" means. A player's perception of game quality is dominated by a small number of moments, and the polish leverage is in those moments.


### Definition: Perceived Quality


*Perceived quality* is the player's overall judgment of how good a game is, formed from the moments of the player's experience and weighted by how memorable those moments are. The weighting is not uniform: the first 30 seconds carry far more weight than minute 23; the main loop carries more weight than the main menu; the moments of failure (frustration) and success (satisfaction) carry more weight than the neutral middle.


The high-leverage moments are not uniformly distributed. They cluster:


*The first 30 seconds*: the moment the game starts, the title appears, the player makes their first input. This window forms the player's initial expectation; everything after is calibrated against the initial impression. Polish here has outsized impact because the first impression is hard to recover from if poor and is sustained if strong.


*The first 5 minutes*: the onboarding window. The player goes from "I don't know what this game is" to "I know what this game is and whether I want to keep playing." This window contains the tutorial moments, the first introduction of the core mechanic, the moment the player makes their first meaningful decision. Polish here determines whether the player continues.


*The main loop*: whatever activity the player does most. For Alex's game, this is "look at a puzzle, try to solve it, observe the rule transformation, try again." The main loop's polish dominates the in-session experience, because the player encounters the loop many more times than any other element.


*The moments of friction*: where the player gets stuck, confused, or frustrated. These moments are memorable (frustration is a strong emotion) and they sour the experience disproportionately if unaddressed. Polishing the friction points reduces the negative weight on the player's perception.


*The moments of climax*: the late-game payoffs, the difficult puzzle solved, the moment the player feels mastery. These are memorable in the opposite direction (satisfaction is also a strong emotion) and they elevate the perception disproportionately if landed.


These five clusters are the 10%. The first-30-seconds polish, the first-5-minutes polish, the main-loop polish, the friction-point polish, and the climax polish are the work that produces the 90% of perceived quality. Everything else (menu polish that goes beyond functional; credits design beyond serviceable; minor UI tweaks in the middle game) is the 90% of polish work that produces 10% of perceived quality.


### Common Misconception


The misconception is that all polish work contributes roughly equally to perceived quality, and that uniform polish is the right strategy. Players' attention is not uniformly distributed across game time; polish-output is not uniformly contributory to perception. Uniform polish over-invests in the long neutral middle and under-invests in high-leverage moments — the result is a game that feels mediocre everywhere because every component is at "decent" without any being "memorable." Asymmetric polish concentrating budget on memorable moments produces a game that feels better with less total polish work.


## 10.2 The First-30-Seconds Rule


Among the highest-leverage polish targets is the first 30 seconds of the player's experience. The reason is calibration: the player has no expectation when the game starts; the first 30 seconds set the expectation; everything after is judged against the expectation.


The first 30 seconds include: the launch (how the game opens; how fast it appears; whether there is a loading screen and how it looks); the title screen (or absence thereof; what the player sees first); the first menu interaction (start a new game; the immediate feedback to the first click); the first frames of gameplay (the moment when the player is "playing" rather than navigating menus).


Polish in this window:


*Launch should be fast*: minimize loading screens before the title; if a logo is shown, it should be brief or skippable. Slow launches train the player to expect a slow game.


*Title screen should be visually strong*: this is the only frame the player sees before they decide whether to continue. The art and typography matter more here than almost anywhere else in the game. A strong title screen makes the game feel professional; a weak one signals amateur work, regardless of the quality of everything that follows.


*First menu interaction should feel responsive*: when the player clicks "Start," the response should be immediate and confident. A delay of even half a second feels sluggish; a quick decisive transition feels professional. The technical work to ensure this (loading the next state, dealing with assets) should be done before the player clicks, not after.


*First frames of gameplay should immediately read*: the player should know what kind of game this is within a second or two of seeing it. The visual language should be clear; the audio should establish tone; the player's first interaction should produce immediate and satisfying feedback.


For Alex's puzzle game, this translates to: a clean title screen with the game's title in a distinctive typography; a quick fade to puzzle 1; puzzle 1 visible with its initial state clear; the first click producing an immediate and visible transformation. The whole sequence from launch to first interaction should be under 5 seconds; if it is over 10, the polish work in this window has leverage and should be done first.


The first-30-seconds polish is high-cost for what it is (visual design, asset production, technical work on launch sequence) but high-leverage. It is among the most valuable places to spend polish hours.


## 10.3 The Main-Loop Polish Target


The main loop is whatever activity the player does most in a session. For Alex's puzzle game, the main loop is "see a puzzle, attempt a solution, observe the result, try again or move on." This loop happens 100+ times per playthrough; its quality dominates the in-session experience.


The main-loop polish targets:


*Input responsiveness*: every input the player makes during the main loop should feel immediate and clean. Lag, mis-registered inputs, ambiguous feedback to inputs — all of these are felt every time the loop executes, which is many times per session.


*Audio responsiveness*: every key action in the main loop should have audio feedback. Sounds for clicks, for successful actions, for failures, for transitions. The audio feedback layer is one of the highest-leverage polish areas because audio is processed pre-attentively and contributes to perceived quality without the player consciously noticing.


*Visual feedback*: every key action should have visible feedback (animations, color changes, particles for important events). The visual feedback layer makes the game feel "alive" versus "static"; the difference between a game that responds visibly and one that responds invisibly is large for perceived quality even when the underlying logic is identical.


*Pacing*: the rhythm of the main loop. How long does each interaction take? Where are the natural pauses? Where can the player rest mentally? Pacing problems in the main loop produce fatigue or boredom even when the loop's content is good.


For Alex's puzzle game: the main loop's polish is the rule-transformation animation (does it read clearly? is it satisfying to watch? does the audio support it?), the puzzle-completion feedback (the moment a puzzle is solved), the transition from one puzzle to the next, and the input feedback for puzzle attempts. These are not the most numerous polish items, but they are the highest-impact per hour spent. The main loop runs 50+ times per session; polish here is multiplied by every loop execution.


## 10.4 Friction-Point Polish


Players form negative impressions disproportionately from moments of friction. A small confusion, a small frustration, a moment of "wait, what?" weighs more heavily in perceived quality than a similar moment of smooth experience. The reason is asymmetric: smooth experience is the expectation, so smooth moments do not stand out; friction moments are unexpected and stand out, and they are remembered.


The polish strategy here is to identify the friction points and address them disproportionately. Playtesting (Chapter 8 and Chapter 12) is the source of the friction-point data; the polish work uses the data to remove the high-friction moments.


For Alex's game, friction points might include: a puzzle that confuses many players in the same way (the design needs adjustment); a UI element whose function is not clear (label or visual change); a transition that feels jarring (timing or animation tweak); a tutorial moment that does not land (rewrite or restructure).


Friction-point polish has variable cost per hour but high leverage per fix. A 2-hour fix to a single friction point that affects every player can be worth more than 20 hours of polish on a moment that 5% of players encounter. The discipline is to triage by player impact, not by polish effort.


## 10.5 The Uniform-Polish Failure Mode


The most common failure mode in the polish phase is *uniform polish*: the developer goes through the polish list in order and polishes everything to a similar level. The result is a game that has acceptable polish everywhere and outstanding polish nowhere.


Why is this the failure mode? Because the polish budget is finite. Uniform polish at "acceptable" level across 90+ items consumes the budget without producing the high-leverage results. The 10% of items that should have been polished to "outstanding" instead got polished to "acceptable," and the remaining 90% of items also got polished to "acceptable" instead of being left at "functional but unpolished." The total polish quality is mediocre across the board.


The discipline against uniform polish has three parts.


*Sort the polish list by leverage*: the first-30-seconds items, main-loop items, friction-point items, and climax items go to the top. The neutral-middle items go to the bottom.


*Allocate polish budget by leverage*: the top 10% of the list (by leverage, not by item count) gets approximately 50% of the polish budget. The middle 30% gets 30% of the budget. The bottom 60% gets the remaining 20% of the budget, and many items get zero polish.


*Polish to outstanding, not to acceptable, in the high-leverage zone*: when working on the first 30 seconds, the goal is outstanding. When working on the main loop, the goal is outstanding. The mediocre version of outstanding is not "outstanding"; it is "acceptable plus." Plan to iterate, and reserve the time to iterate.


For Alex's polish list of 90+ items, the discipline produces: maybe 5 items polished to outstanding (title screen, first-puzzle introduction, main rule-transformation animation, puzzle-completion feedback, late-game climax sequence); maybe 25 items polished to acceptable (other puzzles' visual polish, UI elements, transitions, sound mix in the middle game); maybe 60 items left at "functional but unpolished" (most of the polish list items that did not survive the leverage filter).


The result is a game that feels strong where it matters and is functional elsewhere. The perception is dominated by the strong moments. The uniform-polish version of the same game has acceptable everywhere and outstanding nowhere; the perception is dominated by the mediocre overall feeling.


## 10.6 The Per-Hour Question


A useful frame for polish decisions: for each potential polish item, ask "what is the expected perceived-quality improvement per hour of work?" The high-leverage items have high values; the low-leverage items have low values. The polish budget should be allocated to the highest-value items first.


The frame helps with hard decisions like "this menu screen looks plain; should I commission custom art for it?" The answer depends on the value per hour: the menu screen is in the neutral-middle (low leverage); custom art is high-cost; the expected per-hour improvement is low. The answer is probably no, even though the menu screen looks plain. The polish budget is better spent on the first-30-seconds title screen or on a main-loop animation that the player will see many times.


The frame also helps resist polish for polish's sake. Developers in the polish phase often catch themselves doing detailed work on something the player will barely notice. The "per hour" question makes the leverage explicit and produces honest reallocations toward higher-impact work.


The frame's limit: not all polish items have measurable per-hour impact. Some items (the credits screen, the load-screen tips) are less about player perception than about completeness. Some minimum amount of these is required; the question is when to stop. The recommendation: polish these to "functional but not embarrassing" and stop there. The perception value of polishing them further is essentially zero.


When you encounter an indie game that feels especially polished, look at the moments that are surprisingly less polished — the credits screen, the pause menu, the settings UI, the mid-game transitions. These are the items the developer chose to polish less, and the chosen sacrifices funded the high-leverage polish you noticed. Polish budget is finite; the asymmetric allocation is what makes the strong moments possible.


## 10.7 What the Postcard View Doesn't Show


Famous polish-exemplar indie games (Hades, Celeste, Hollow Knight) are spoken of as if uniformly polished — as if the developer was meticulous everywhere. The public-facing reading is "comprehensive craft." The actual structure is more interesting: each of these games has outstanding peaks (the dash in Celeste, the boon-selection cascade in Hades, the late-game traversal in Hollow Knight) that anchor the perception of overall polish, plus accepted flatness elsewhere (placeholder-grade textures in some Hades rooms, recycled animation frames in Celeste, dead-end corridors in Hollow Knight with minimal art investment). The asymmetric allocation produced the polish; the post-hoc reading reads it as uniform.


This matters because new indies modeling their polish work on the famous cases tend to assume comprehensive coverage is the standard. They then attempt uniform polish across 80+ items (Chapter 10's failure mode) because that is what the famous games look like in retrospect. The famous games do not look like uniform polish; they look like outstanding peaks plus accepted flatness, with the flatness deliberately invisible because the peaks dominate the player's recall.


The honest reference: when you play a celebrated-polish indie game, pay attention to the moments where you do not notice the polish — the menu transitions you ignore, the pause screen you barely register, the achievement notifications you flicker past. Those moments are at functional baseline; the developer chose not to invest there, and the choice is what made the peaks possible. Aspiring to "uniform polish like Celeste" is aspiring to a thing Celeste does not have. The peaks-and-baseline pattern is what works; chasing comprehensive coverage produces mediocre everywhere.


## 10.8 Decided vs Defaulted


The Defaulted path on polish is to work through the polish list in order, polishing each item to roughly the same level of "acceptable," running out of budget around two-thirds of the way through the list. The high-leverage items (first 30 seconds, main loop, climax) end up at acceptable rather than outstanding; the low-leverage items in the middle of the list also end up at acceptable; the bottom of the list is rushed or skipped under launch-date pressure. The launch reveals the predictable result: the game feels mediocre because nothing was polished to outstanding, even though substantial polish work was done.


The Decided path is the leverage-asymmetric allocation: 50% of polish budget to the high-leverage 10% (polished to outstanding through iteration), 30% to the middle 30% (acceptable), 20% to the bottom 60% (functional baseline; many items at no polish beyond baseline). The allocation is written down before polish begins; each item in the high-leverage cluster has its iterations planned; the bottom-tier items have an explicit "stop at baseline" rule so the developer's craft instinct does not pull them up to acceptable at the cost of the high-leverage outstanding.


Defaulted feels fair to the developer's craft (every part of the game gets attention). Decided feels uncomfortable (some parts of the game get less attention than the developer's instinct wants). Players experience the result differently: Defaulted produces uniform mediocrity that is not memorable; Decided produces asymmetric peaks that anchor positive perception while the unobserved baseline does not detract. Players are not fair; their attention is concentrated on the high-leverage moments; polish should be allocated where the attention is.


## 10.X Exercises


### Concept Check


**Q1.** Why is perceived quality dominated by a small number of moments rather than by the average across all moments?


Hint
The mechanism is in how memory works.


**Answer:** Players form their quality judgment from memorable moments, weighted by emotional and cognitive salience rather than by position in the runtime. The first 30 seconds set the expectation against which everything else is calibrated. Friction and climax moments are remembered; neutral middles aren't. The main loop carries more weight than the menu because it's encountered many more times per session. Memory and judgment are biased toward emotional and salient moments, so polish targeting those moments has correspondingly higher leverage on perceived quality than polish targeting average ones.


**Q2.** What are the five clusters of high-leverage polish targets, and what is one polish strategy for each?


Hint
First-30-seconds, first-5-minutes, main loop, friction points, climax.


**Answer:**


1. *First 30 seconds*: minimize delay from launch to first interaction; invest in title-screen visual identity because it sets expectations for everything that follows.


2. *First 5 minutes (onboarding)*: smooth the transition from "I don't know this game" to "I know this game"; the first meaningful decision should feel decisive and rewarded.


3. *Main loop*: polish input/audio/visual feedback and pacing — small per-encounter improvements multiply across the many executions of the loop.


4. *Friction points*: identify via playtesting; triage by player impact — a fix that affects every player is worth disproportionately more than one affecting few.


5. *Climax moments*: invest in audiovisual celebration; positive memory is anchored heavily here, so polish compounds in how the game is remembered after the session ends.


**Q3.** What is the uniform-polish failure mode, and why does it produce worse perceived quality than asymmetric polish given the same total budget?


Hint
The budget is finite; the leverage is not uniform.


**Answer:** Uniform polish gives every item on the list similar quality. With a finite budget and 90+ items, that produces "acceptable" across the board: nothing is outstanding. Perceived quality is dominated by the memorable 10%, so polish on those items has multiplied impact while polish on the neutral middle has minimal impact. Uniform allocation underfunds the high-leverage items and overfunds the low-leverage ones. Asymmetric polish concentrates the budget on the high-leverage moments players remember and leaves the rest at functional — fine, because players don't weight those heavily anyway. Same budget, better perceived quality, because the allocation matches the leverage structure.


### Application Problems


**Q1. (Spine-project)** Alex has 90+ polish items and 18 weeks of polish budget. Apply the 50/30/20 allocation: which items go in the top 10% (50% of budget), the middle 30% (30% of budget), and the bottom 60% (20% of budget) for Alex's puzzle game?


Hint
Map the items to the five high-leverage clusters and the neutral middle.


**Answer:** Alex's polish-item triage:


*Top 10% (approximately 9 items, ~50% of polish budget, ~9 weeks of work)*:


- Title screen and launch sequence (first 30 seconds)
- First-puzzle introduction (first 5 minutes)
- Rule-transformation animation (main loop, visible every puzzle interaction)
- Puzzle-completion feedback (main loop, climax of each puzzle)
- Hint-tier transitions (friction-point polish; the moment the player asks for help)
- The 3-4 puzzles known from playtesting to be the highest-friction (friction-point polish)
- Late-game puzzle 47 audiovisual celebration (climax moment)
- Steam-page assets (technically not in-game polish, but the highest-leverage perception work for pre-purchase players; covered in Chapter 15)
- Main-menu visual identity (the player returns to the menu many times; polish has multiplied effect)


*Middle 30% (approximately 27 items, ~30% of polish budget, ~5.5 weeks of work)*:


- Visual polish on the 25-30 middle puzzles (one pass each, not multiple iterations)
- Sound mix balancing across the game
- Animation polish on common UI elements
- Settings menu polish to functional-good level
- Pause menu polish
- Save/load flow polish
- Transition animations between sessions
- The other 12-15 puzzles' visual polish to baseline


*Bottom 60% (approximately 54 items, ~20% of polish budget, ~3.5 weeks of work)*:


- Credits screen (functional, basic styling)
- About-the-developer screen (functional)
- Achievement notification animations (basic)
- Many puzzles' minor visual tweaks that Alex's design instinct flagged but that do not affect player experience much
- Load-screen tips and trivia
- The other small touches that are nice-to-have


For each item in the bottom 60%, Alex should explicitly ask: "is this worth the per-hour value of the work?" The answer for most will be no; the items get minimum polish (functional, not embarrassing) and stop there.


The discipline note: Alex's natural instinct will be to polish puzzles 11-45 to equal quality with puzzle 1 and puzzle 47. The 50/30/20 rule rejects this; the perception-impact differential is real. Alex's emotional resistance ("but I love puzzle 23, it deserves better polish") needs to be addressed by the discipline rather than indulged. The polish budget cannot afford uniform love; the love that produced the puzzle is intact in the puzzle's design; the additional polish does not multiply the love but does consume the budget.


**Q2.** A developer reports that they have polished their game uniformly to "acceptable" quality across 80+ items and feel like the game does not "feel" professional despite the work. They ask whether more polish work would help. Apply the leverage analysis and recommend.


Hint
The diagnosis is in the uniform pattern, not in the quantity.


**Answer:** Diagnosis: the developer has executed the uniform-polish failure mode. The lack of "professional feel" is the predictable symptom: acceptable across the board produces mediocre perception because no moments are outstanding enough to anchor the player's positive judgment. More polish work distributed the same way will not solve the problem; it will produce more-acceptable, not professional-feeling.


Recommendation:


1. *Audit the existing polish for high-leverage moments*: identify the 5-9 items in the high-leverage clusters (first 30 seconds, first 5 minutes, main loop, friction points, climax). Assess the current polish level on each. The hypothesis is that they are all at "acceptable" rather than at "outstanding." If confirmed, this is the problem.


2. *Reallocate the remaining polish budget asymmetrically*: stop polishing the neutral middle. Re-focus the remaining time on the high-leverage items, taking each to outstanding rather than acceptable. The total work is concentrated, not spread.


3. *Specifically: invest in the first 30 seconds*: the developer's reported "lack of professional feel" is most often diagnosed in the first impression. If the title screen, the launch sequence, or the first-puzzle introduction are at "acceptable," the player will calibrate the entire game against the acceptable first impression. Outstanding work here can shift the entire perception of the game with relatively contained additional polish.


4. *Run a stranger playtest (Chapter 12) to identify friction points*: the developer's intuition about which moments are friction is unreliable; stranger testing identifies the actual friction points. Address the top 2-3 friction points with focused polish; the impact-per-hour is the highest available.


5. *Accept that some of the previous polish work was over-investment*: the uniform polish across 80+ items consumed budget that should have gone to the high-leverage 8-9 items. The over-investment cannot be recovered, but the lesson can be applied to the remaining polish budget. The remaining work should not perpetuate the pattern.


6. *Resist the urge to redo polish-rejected items*: the developer's instinct may be to make the neutral-middle items "better" once they see them next to outstanding work. Resist. The middle items at acceptable are fine; the gap between them and the outstanding items is the appropriate asymmetry. Trying to bring the middle items up to outstanding consumes budget and dilutes the asymmetry that produces perceived quality.


The developer's uniform-polish discipline was correct as an effort but incorrect as a strategy. The effort is welcome data; the strategy needs redirecting. The next project should start the polish phase with the leverage analysis already in mind, which produces better perceived quality with less total polish work.


**Q3.** Consider a game whose main loop is highly polished but whose first 30 seconds are weak (slow launch, generic title screen). A reviewer plays for 90 seconds, gives up, and writes a mediocre review. The developer is frustrated because the main loop is excellent. Apply the gate analysis: who is right, and what should the developer learn?


Hint
Both are correct from their respective positions. The lesson is about which position matters for perceived quality.


**Answer:** Both are correct from their positions, and the gate analysis explains the conflict precisely.


The developer is correct that the main loop is excellent. The polish work was real and produced outstanding results in the main loop. The internal quality is genuine.


The reviewer is correct that the first 30 seconds did not deliver. They formed an impression from what they actually experienced; their impression is a fair sample of what other potential players will experience. The reviewer's mediocre review is calibrated to the experience they had, not to the experience the developer wished they had.


The resolution: the reviewer never got to the main loop. They formed their judgment from the first 30 seconds, which were weak. The first-30-seconds polish work that did not happen is what produced the mediocre review. The main-loop polish work that did happen was never seen by the reviewer because the first-30-seconds gate prevented them from reaching it.


This is the structural reason the first 30 seconds are among the highest-leverage polish targets. They are not the most important *part* of the game; the main loop is the most important part of the game. They are one of the most important *gates*. Without the gate passing, no other polish work is visible to the player.


What the developer should learn:


1. *The polish budget should have prioritized the gate*: the first 30 seconds should have been outstanding before the main loop polish exceeded acceptable. The order matters; the leverage analysis applies to allocation, but the gates apply to sequencing.


2. *Player attention is the scarce resource*: the player allocates attention in proportion to perceived signal. Weak first 30 seconds produce low signal; the player allocates low attention to the rest. Strong first 30 seconds produce high signal; the player invests attention in the main loop, where the excellent polish is then visible.


3. *The reviewer's feedback is correct data*: do not dismiss it because "they didn't experience the good part." The developer's job is to ensure the player experiences the good part, which means polishing the gate. If the gate is not polished and the player does not experience the good part, the player's judgment is the relevant judgment.


4. *Recover by patching the first 30 seconds*: even post-launch, the first 30 seconds can be improved (Chapter 19 on post-launch patches). If the main loop is genuinely excellent and the first 30 seconds are the bottleneck, a post-launch patch that addresses the first 30 seconds can substantially improve future players' experience and reviewers' ratings. The work is bounded and high-leverage.


Polish leverage is not just about how good the work is, but about whether the player experiences it. Gates that prevent player experience consume the value of all polish behind them. The first 30 seconds are one of the most important gates in most games, which is why they are among the highest-leverage polish targets.


**Q4. (Self-diagnosis)** Look at your own current or planned project's polish list (or what would be on it if you wrote it down). What items are in your high-leverage 10%, and what items are likely consuming polish hours without proportional perceived-quality return?


Hint
Apply the five clusters to your specific project.


**Answer:** This is a self-diagnosis specific to your project. Patterns to look for.


If your polish list is organized by area of the game (UI, audio, visuals, etc.) rather than by leverage: the organization is not helping you prioritize. Reorganize by leverage: first 30 seconds, first 5 minutes, main loop, friction points, climax. The items that fall into these clusters are your high-leverage 10%; the items that fall outside are candidates for minimal polish.


If your polish list is dominated by visual polish on individual content units (every level, every puzzle, every scene): you are at risk of uniform polish across content. The rule: the early-game content units (first 5 minutes) and the climax content units get outstanding polish; the middle content units get acceptable polish; some content units can be left at functional. The risk is the assumption that every content unit deserves equal attention.


If your polish list is light on first-30-seconds items: this is the most common gap, and the highest-leverage item to add. The title screen, launch sequence, first-menu interaction, and first frames of gameplay should each be explicit items on the list. If they are not, add them; they are likely the highest-impact polish work available.


If your polish list is heavy on items that the player will encounter once or rarely (the credits, the about screen, the achievement-unlock animation): these are candidates for minimal polish. The per-hour value is low because the encounters are rare.


If your polish list has not been informed by playtesting data: the friction-point polish is invisible to you. The cheapest way to identify the high-leverage friction points is to do the stranger-test playtest of Chapter 12 and listen for what frustrates players. The friction points the playtest reveals are your high-leverage friction-polish targets.


The honest move with the list:


1. Sort by leverage.
2. Allocate budget asymmetrically (50/30/20).
3. Identify what to leave at functional rather than acceptable.
4. Polish the high-leverage items to outstanding, not to acceptable plus.
5. Track the per-hour value of each item as you work; stop polishing an item when the per-hour value drops below a threshold.


The discipline is uncomfortable because it requires explicitly under-investing in items the developer worked on with care. But the perceived-quality math is what the math is. Uniform polish wastes the budget; asymmetric polish produces the perceived quality that players actually judge.


### Think Deeper


**Q1.** I focus on perceived quality from the player's perspective. Is this framing too instrumental — does it implicitly treat polish as a means to player perception rather than as a value in itself?


**Discussion:** The framing is instrumental, and that is one of its load-bearing assumptions.


Defense: in commercial indie work (Chapter 3's indie-project declaration), the relevant audience is players, who judge the game by their experience. Polish that does not affect their experience does not contribute to the commercial outcome; the framing matches what polish is for in this context.


Counter-position: polish has intrinsic value to the developer — pride in craft, completeness, internal coherence. Some polish that does not affect perceived quality may still be worth doing because it produces value to the developer that matters. Not all value is reducible to perceived quality.


Both are true. The leverage analysis is calibrated to commercial indie work where the budget is finite and the trade-off is forced. Within that constraint, spending budget on items that do not affect perceived quality is worse than spending it on items that do. Outside the constraint — side projects with open timelines, post-ship polish for satisfaction — the intrinsic-value frame applies. Indie-project: apply strictly. Side-project: apply loosely.


**Q2.** Consider the long-tail of polish items on Alex's list (the 60% that get minimal polish under the 50/30/20 split). I recommend leaving these at functional. Is there a risk that a critical mass of "functional but unpolished" elements degrades the player's perception even when the high-leverage moments are outstanding?


**Discussion:** Yes, there is a risk, and the recommendation is calibrated against it.


The risk: if 60% of the surface is at "functional but unpolished," the cumulative impression may exceed the impression of the outstanding moments. The analysis fails if unpolished elements are themselves memorable in the wrong way.


The defense: "functional but unpolished" must not mean "bad." Functional means the elements work, look reasonable, and do not stand out negatively — they blend into the neutral background. Polish targets sit above this baseline (outstanding); long-tail items sit at it.


The check when polishing long-tail items: "would a player notice this negatively?" Yes — below baseline, more work needed. No — further polish is wasted budget. The 20% long-tail allocation is to bring everything to baseline, and is sufficient if used efficiently. The gap between baseline and outstanding is the asymmetry that produces perceived quality.


In practice long-tail work is not zero; it is the minimum to make each item "competent and unremarkable." For Alex: credits screen names in readable typography on a clean background; pause menu with clear working options; achievement notifications that appear and disappear cleanly. Real work, but bounded.


**Q3.** I recommend that developers polish high-leverage items to outstanding rather than to acceptable. But "outstanding" is subjective; how does a developer know when an item is outstanding rather than just acceptable-plus?


**Discussion:** Outstanding is not a fully objective standard, but it has recognizable markers.


*Surprise*: the moment surprises the developer during testing, even though they made it. "I forgot how good that looked." Acceptable-plus does not surprise.


*Stranger response*: playtesters spontaneously comment — "the title screen looks great," "that animation was satisfying" — without prompting.


*Visible above local baseline*: the item is noticeably better than the surrounding work. Acceptable-plus blends in.


*Multiple iterations*: outstanding is usually reached after 3-5 iterations, not one pass. The reverse does not hold, but the floor is honest.


*Internal satisfaction without compromise*: the work meets the developer's aesthetic bar — "right" rather than "good enough" with visible compromises.


Diagnostic: before declaring a high-leverage item done, check the markers. Yes to most — outstanding. No to most — acceptable-plus; continue iterating.


Outstanding requires more iteration than developers usually plan for. The high-leverage budget is calibrated to allow it; uniform allocation leaves everything at acceptable-plus, which is the failure mode. For Alex: first-30-seconds polish takes 1-2 weeks (not 2-3 days); the rule-transformation animation iterates 4-6 times (not once); the first-puzzle introduction is tested against strangers multiple times and revised on data.


## Chapter Summary


Perceived quality is dominated by a small number of memorable moments, not the average across all moments. The polish-leverage structure is asymmetric: 10% of polish items produce 90% of perceived quality. The high-leverage 10% clusters in five regions — first 30 seconds, first 5 minutes (onboarding), main loop, friction points, climax moments. The first 30 seconds are a gate: weak first 30 seconds prevent players from experiencing polish done elsewhere.


The uniform-polish failure mode (polish everything to acceptable) consumes the budget without producing outstanding work anywhere; the result is mediocre perception across the board. The discipline is asymmetric allocation: 50% of budget to the top 10% (polished to outstanding through iteration), 30% to the middle 30% (acceptable), 20% to the bottom 60% (functional baseline; many get no polish beyond baseline).


Alex sorted 90+ polish items by leverage, identified the high-leverage 9 (title screen, first-puzzle introduction, rule-transformation animation, puzzle-completion feedback, hint transitions, three high-friction puzzles, late-game climax), and allocated 9 weeks to these. Launch quality will be dominated by the outstanding moments in the high-leverage 9.

© Socratopia — socratopia.app← PreviousMilestone Discipline: The Tax of Having Milestones, and How to Actually Use ThemNext →Juice as Final 20 Percent, Not First 80 Percent: When Polish Is Procrastination•*Alex sorted his 90+ polish items by leverage, identified the high-leverage 9 — title screen, first-puzzle intro, rule-transformation animation, completion feedback, hint transitions, three friction puzzles, late-game climax — and allocated 9 weeks to them. Want to do that sorting pass together on your own project?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Juice as Final 20 Percent, Not First 80 Percent: When Polish Is Procrastination


Particles. Screen shake. Audio reverb. A small camera zoom on the climax moment. The audiovisual layer that turns every input into a satisfying thunk. This is *juice*, and it is one of the most reliably enjoyable kinds of work in the polish phase — fast, visible, immediately rewarding. It is also one of the most common ways the polish phase eats itself.


The trap is timing. Juice in the right phase multiplies whatever it sits on, and the multiplication is real. Juice in the wrong phase — early, before the substrate is fun — multiplies nothing, hides nothing, and consumes the hours that the harder polish work needs. Telling the two phases apart is what I want to teach here.


Alex is at month 14. The high-leverage polish targets from Chapter 10 are in progress. The title screen is on its third iteration. The rule-transformation animation is in iteration 2. On a Wednesday, Alex sits down and feels exactly the urge above — particles, shake, reverb, zoom, all of it. Whether Alex should act on the urge today depends on a specific test I'll develop below.


## 11.1 What Juice Is


### Definition: Juice


*Juice* is the layer of game-feel polish that adds responsiveness and texture to player actions: particles, screen shake, audio reverb, camera nudges, hit-pause, color flashes, satisfying transitions, the small audiovisual touches that make every player input feel impactful. Juice does not change what the game does; it changes how the doing feels.


Juice has high leverage on perceived quality precisely because it operates at the main-loop layer (Chapter 10): every player action that has juice on it gets the multiplied perception benefit every time the action happens. This is why juice is genuinely valuable polish work.


The catch is timing. Juice is the final 20% of the polish phase, not the first 80%. The reason is structural: juice amplifies whatever it sits on. If the underlying action is fun, juice multiplies the fun. If the underlying action is not yet fun, juice does not make it fun; it just adds noise to something that does not work yet. Adding juice to a not-yet-fun action is one of the most expensive mistakes in the polish phase because it convinces the developer the action is fixed when the underlying problem remains.


### Common Misconception


The misconception is that juice can rescue a not-yet-fun core. The feel of a game is dominated by the underlying action-response loop; juice modifies the surface but does not change the substance. A flat core with rich juice feels like a flat core with rich juice — the juice does not transmute the substrate. Juice without the core fix is wasted work and is usually a way of avoiding the harder design question. Fix the core, then juice it.


## 11.2 The Timing Rule


The juice-timing rule: juice goes on a core that is already fun without it. The test for "fun without it" is direct: strip the audiovisual layer back to functional and play the game. Does the core action feel satisfying with the bare-minimum visual and audio feedback? If yes, the core is ready for juice; juicing it will multiply the satisfaction. If no, juice will not save it; you need to fix the core first.


For Alex's puzzle game, the core action is "see a puzzle, attempt a solution, observe the result." The "satisfying without juice" test asks: with the most basic visual and audio feedback (a simple animation, a single click sound), does solving a puzzle feel satisfying? If yes, juice will make it more satisfying. If no, the puzzle design has a problem that juice cannot fix; the design needs work first.


The test should be applied during polish phase planning. If the core fails the test, the polish phase plan must include design rework on the core (which is expensive and is real new scope; it may require returning to the cut list to negotiate). If the core passes the test, the polish phase plan can include juice in its appropriate slot: after the gate polish (first 30 seconds), after the iteration on the main-loop animations, after the friction-point fixes. Juice is the final layer, applied to a stack that is already working.


## 11.3 Juice as Procrastination


The juice-as-procrastination pattern is specific and recognizable. The developer is in the late polish phase, the remaining work is unrewarding (testing, bug-fixing, the friction-point polish that requires honest engagement with what playtests revealed), and the developer reaches for juice work because it is fun and produces visible results quickly.


The pattern is recognizable because:


1. The juice work happens on actions that already have basic feedback; the developer is adding layers rather than enabling something missing.
2. The juice work is preferred over harder remaining tasks even when the harder tasks have higher leverage.
3. The juice work is rationalized as "polish" without explicit leverage analysis.
4. The juice work expands to consume available time, regardless of the polish budget.


For Alex specifically: the juice urges that arrived in §11.0 (particles, screen shake, reverb, camera zoom) are individually plausible. The pattern check asks: what should Alex be working on according to the polish budget? If Alex is in the high-leverage 9 items (Chapter 10), the juice work is on-budget for the rule-transformation animation or for the puzzle-completion feedback; both are in the high-leverage cluster. If Alex is supposed to be working on a friction-point fix or on a stranger-test-revealed onboarding issue, the juice work is procrastination, because Alex has substituted lower-leverage polish that is fun for higher-leverage polish that is harder.


The check is not "is juice work valuable?" (yes, in the right slot). The check is "is the juice work I am about to do the work the polish budget says I should be doing now?" Unscheduled juice is procrastination.


## 11.4 The "Is It Fun Without Effects?" Test in Practice


The fun-without-effects test is not abstract. It has a practical implementation.


*Step 1*: temporarily strip the audiovisual layer of the action you are testing. Replace particles with nothing; replace screen shake with no shake; replace audio with a single click; replace any custom transitions with cuts. The action should still execute, just with bare-bones feedback.


*Step 2*: play the game with the stripped layer. Specifically, play the moment that contains the action many times. Pay attention to whether the action *as the underlying mechanic* feels satisfying. Is the problem-solving rewarding? Is the input-to-result loop clear and snappy? Is there a sense of accomplishment?


*Step 3*: have someone else play the stripped version. Their reaction is the more honest data; you have heavy prior exposure. If they engage with the stripped action and find it satisfying, the core works.


*Step 4*: based on the test, decide. If the core works, restore the audiovisual layer and proceed to juice work. If the core does not work, the polish phase has a design problem to address before juice will produce value.


For Alex's puzzle game: the test on the rule-transformation moment would strip back to a simple state change with a single sound. Does seeing the rule transform feel meaningful? Does the player understand what happened? Does the moment of "the rule shifted" carry weight on its own? If yes, juice will multiply the weight (particles, transitions, audio swell). If no, the rule-transformation needs design work first: maybe the transformation needs to be more legible; maybe the transformation needs a beat of pause to be processed; maybe the underlying mechanic needs a redesign.


The test is uncomfortable to run because stripping the audiovisual layer feels like undoing polish work. Do the test anyway. If the core works, the test costs an hour of stripping and restoring. If the core does not work, the test reveals a problem that juice was about to hide, which is much more valuable than the hour.


When you see a public juice breakdown, look at what the breakdown does not show: the core mechanic at the point juice was added, the iterations of design that came before, the decisions about which actions deserved juice and which did not. These invisible decisions are the substrate; without them, juice does not produce the celebrated boost. Juice is a phase, not a strategy — applied at the wrong phase, the same total polish hours produce a worse outcome.


## 11.5 Which Actions Deserve Juice


This section applies Chapter 10's leverage analysis specifically to the juice layer: not all actions deserve juice for the same reason not all polish items deserve the same budget. The principle is the same; the implementation is per-action rather than per-feature.


A game has many actions — every menu click, every transition, every input, every state change. The polish budget cannot afford to juice all of them, and uniformly juicing every action produces the same failure mode as uniform polish from Chapter 10: an exhausting mix of effects that competes with itself and produces no memorable peaks. The per-action triage matters.


The selection rule mirrors the leverage analysis: juice the actions the player encounters most often or feels most strongly, leave the rest at functional baseline. Three categories sort cleanly.


*Juice heavily*: the actions that constitute the main loop (Chapter 10's high-leverage zone) and the climax moments. For Alex's puzzle game, this is the rule-transformation trigger, the puzzle-solve completion, and the tier-introduction reveals. Each of these is encountered tens or hundreds of times per playthrough, or carries the game's strongest emotional weight. Particles, audio swell, screen shake, and pause beats stack here.


*Juice lightly*: the actions that frame the main loop but are not the main loop itself — menu navigation between puzzles, hint-tier transitions, the save indicator firing, settings adjustments. A small click sound, a quick fade, a subtle highlight. The juice is present but understated; the player notices the polish without the polish demanding attention. This category is where most indies under-juice (it feels less rewarding to work on) or over-juice (the developer's craft impulse extends here when budget would have been better spent on the heavy-juice category).


*Do not juice*: the actions the player encounters once or twice in a playthrough and that carry no emotional weight — the about-dev-screen open, the credits scroll, the language-selection menu, achievement-popup dismissal. Functional response is enough. Adding juice here adds noise without adding perceived quality; the time spent comes out of the heavy-juice budget where it would have multiplied value.


A diagnostic: if you cannot say in one sentence why this specific action deserves juice over a competing action, the answer is to default down (light juice or none). Juice that has to be justified is usually juice that should be cut. The actions where the justification is immediate — "this is the moment of the rule-shift; the player will see it 47 times; the surprise needs an audiovisual punctuation" — are the actions where juice belongs.


For Alex specifically: heavy juice on rule-transformation trigger, puzzle-completion feedback, the three tier-introduction reveals (puzzles 1, 11, and the late-game climax). Light juice on hint requests, puzzle-to-puzzle transitions, the menu-to-puzzle entry. No juice on settings, credits, achievement notifications. The triage produces an explicit list; the list defends the budget against opportunistic mid-polish-phase juice-on-everything urges.


## 11.6 What the Postcard View Doesn't Show


Public juice breakdowns — the GDC talks, the YouTube tutorials, the Twitter threads dissecting "what makes this feel good" — are dense with juice work and sparse on substrate work. They show particles, hit-pause beats, audio reverb stacks, screen shake curves, frame-perfect transitions. The implicit message is that the juice is what makes the game feel good; the design substrate is treated as a given, not as the load-bearing layer.


What the breakdowns do not show is the design iteration that produced the substrate the juice sits on. The combat system whose hit-pause is celebrated went through five iterations of timing tuning before the juice was layered. The puzzle whose solve animation is praised had its core "the player has solved this" beat worked out at the design layer, with bare-bones feedback, before the audiovisual layer was built. The juice talks crop the substrate work because the substrate work is not the visual story; the polish moment is the visual story.


The cumulative effect on aspiring indies is the juice-first failure mode I've named throughout. They watch the juice talks, attempt to reproduce the juice on their own incomplete substrates, and discover that juice on a not-yet-fun core feels like noise rather than satisfaction. The diagnosis is in the invisible part of the original work, not in the visible juice they tried to copy. The fix is substrate first, then juice — which the breakdowns do not show because the substrate work is not what audiences pay to watch.


The honest reference: when you see a juice breakdown that you admire, ask what the original design felt like with the audiovisual layer stripped to functional minimum. The breakdown does not answer; the designer often cannot answer either because the substrate work was completed many months before the juice was layered. Reproduce the discipline (substrate iteration before juice) without trying to reproduce the visible end-state out of order; copying the visible juice is copying the wrong layer.


## 11.7 Decided vs Defaulted


The Defaulted path on juice is to apply juice whenever the urge arrives. The polish phase is in progress; the developer encounters a moment that "could use particles"; they add particles. The moment was already polished to acceptable; the particles add a layer of visible polish; the developer feels productive; the juice is integrated. Across the polish phase, dozens of these decisions accumulate, each one feeling small. The cumulative result is juice on items that did not need it (the menu transition, the settings save, the achievement notification) at the cost of juice budget that should have gone to high-leverage substrates that are still mid-iteration.


The Decided path is the scheduled juice phase: substrate iteration first, fun-without-effects test applied to each high-leverage action, then juice layered on the actions that pass. The juice budget is allocated explicitly to the actions that earned it (heavy / light / none triage from §11.5); opportunistic mid-phase juice urges are checked against the schedule before being acted on. Juice on a not-yet-iterated substrate is rejected even when the developer feels the urge; juice on an item not on the heavy-or-light list is rejected even when it would feel productive.


Defaulted feels like sustaining momentum (every polish session produces visible polish output); Decided feels like the developer is rejecting their own craft impulse. The trade is real: Decided produces a launch where the high-leverage juice landed on substrates that worked; Defaulted produces a launch where the low-leverage juice consumed the budget while the high-leverage substrates remained mid-iteration. Players experience the second case as "feels rough where it matters and polished where it doesn't," which is the recognizable signature of juice-first development.


## 11.X Exercises


### Concept Check


**Q1.** What is juice, and why does it have both high leverage and high risk?


Hint
The leverage comes from where it sits; the risk comes from what it cannot fix.


**Answer:** Juice is the layer of game-feel polish that adds responsiveness and texture to player actions: particles, screen shake, audio reverb, camera nudges, hit-pause, color flashes, transitions. High leverage because it sits on the main loop (Chapter 10's high-leverage zone) and multiplies perceived quality of every action it touches. High risk because it amplifies the substrate without changing it: on a fun core it multiplies the fun, on a not-yet-fun core it multiplies the not-yet-fun and adds the appearance of polish without the substance — convincing the developer the action is fixed until launch playtest data reveals otherwise.


**Q2.** What is the fun-without-effects test, and how is it implemented in practice?


Hint
Strip the audiovisual layer and check whether the underlying mechanic is satisfying.


**Answer:** The test asks whether the core action is satisfying when the audiovisual layer is stripped to functional minimum. Implementation: temporarily replace particles with nothing, screen shake with no shake, audio with a single click, custom transitions with cuts; play the moment many times; have someone else play the stripped version for less-biased feedback; if the core works, proceed to juice — if not, address core design first. An hour or two to set up and tear down, and worth it: the discomfort of stripping the audiovisual layer is the main barrier, but juicing a not-yet-fun core produces worse launch outcomes.


**Q3.** Explain the juice-as-procrastination pattern. What are the recognizable signs?


Hint
The pattern has specific markers.


**Answer:** A developer in the late polish phase reaches for juice work because it is fun and produces visible results quickly, while the harder remaining tasks (testing, bug-fixing, friction-point fixes, design rework) are unrewarding. Signs: (1) juice goes on actions that already have basic feedback; (2) juice is preferred over higher-leverage tasks; (3) it is rationalized as "polish" without leverage analysis; (4) it expands to consume available time regardless of budget. The check is not whether juice is valuable but whether *this* juice is what the budget says to do now. If not, it is procrastination.


### Application Problems


**Q1. (Spine-project)** Alex's juice urges on Wednesday (particles on puzzle-solve, screen shake on hard puzzles, reverb on rule-flip, camera zoom on final puzzle climax) need to be evaluated. Apply the framework: which of these are appropriate now, and which are procrastination?


Hint
Each urge needs to be located in the polish-budget allocation.


**Answer:** Evaluating each urge:


*Particles on puzzle-solve*: this is juice on the puzzle-completion feedback, which is one of Alex's high-leverage 9 items from Chapter 10. If the puzzle-solve moment is otherwise polished (Alex has iterated on it to outstanding) and passes the fun-without-effects test (the moment of solving feels satisfying with bare-minimum feedback), particles are appropriate late-phase juice. If Alex is still in iteration on the underlying animation and the moment is not yet at outstanding, particles are premature; they juice an incomplete substrate. Recommendation: check the iteration state; if the underlying puzzle-completion feedback is on iteration 4-5 and is at outstanding, add particles. If it is at iteration 1-2 and is at acceptable-plus, finish the underlying work first.


*Screen shake on hard puzzles*: this is juice on the puzzle-completion moment specifically for hard puzzles. Likely appropriate as final-phase enhancement: the hard puzzles are climax moments (high-leverage), and the audiovisual celebration of solving them is climax-polish. The fun-without-effects test for hard-puzzle solving is whether the satisfaction of solving them is felt with basic feedback; if yes, screen shake amplifies the satisfaction. Recommendation: appropriate if the climax design is otherwise solid.


*Reverb on rule-flip*: this is juice on the rule-transformation moment, the highest-leverage main-loop element. The fun-without-effects test on rule-transformation asks whether seeing the rule flip is meaningful with basic audio (a single sound). If the rule-flip moment is currently in iteration on the underlying animation (Chapter 10 said iteration 2 in §11.0), the reverb is premature; it sits on an incomplete substrate. Recommendation: finish the rule-transformation animation iteration (probably 2-3 more iterations to reach outstanding), then add the reverb as the audio polish layer.


*Camera zoom on final puzzle climax*: this is juice on the late-game climax moment, which is on Alex's high-leverage list. Likely appropriate if the climax design is at outstanding. The fun-without-effects test for the climax asks whether the moment is meaningful with no camera work; if yes, the zoom amplifies. If the climax design is still incomplete (the puzzle itself is not yet feeling like a culmination), the camera zoom would compensate visually for an underdeveloped substrate, which is the juice-as-rescue pattern. Recommendation: ensure the climax puzzle design is at outstanding (the moment of solving it feels like the game's payoff), then add the camera zoom.


Overall pattern: Alex's juice urges are mostly on the right items (the high-leverage 9), but the timing within those items is the question. Items currently mid-iteration on the underlying work should not be juiced yet; items at outstanding-iteration completion should be juiced. The discipline is sequencing: complete the substrate, then juice it. Alex's Wednesday urge is partly correct (the targets are right) and partly procrastination (the timing skips the substrate-completion step on the items that are still mid-iteration).


The honest move for Alex: spend Wednesday on the rule-transformation animation iteration 3 (finishing the substrate), schedule the reverb work for after iteration 5 (the substrate at outstanding), and resist the temptation to juice the items not yet at substrate-outstanding. The juice budget is later in the schedule; respect the schedule.


**Q2.** A developer at month 16 of an 18-month project has a polish phase dominated by juice work over the past three months. They have not addressed two friction points that stranger playtests revealed in month 13. The juice work has produced a visually richer game. The friction points remain unaddressed. Diagnose and recommend.


Hint
The pattern is recognizable. What does the framework say about the trade-off?


**Answer:** Diagnosis: this is juice-as-procrastination, and the two friction points represent the higher-leverage work that has been displaced.


My read: the developer has spent three months on juice (visible, fun, produces accumulating polish artifacts) and has avoided the friction-point fixes (harder, less visually rewarding, often require returning to design questions). The visual richness is real, but the friction points are higher-leverage polish targets because they prevent players from enjoying the rich visuals. A player who hits a friction point and quits will never see the late-game juice; the juice has zero value to that player.


Recommendation:


1. *Stop juice work immediately*: the remaining 2 months of the project should not include any juice work that is not directly addressing one of the high-leverage gaps. The juice budget for this project has been spent (over-spent, in fact); no more juice is going on.


2. *Address the two friction points*: list each friction point precisely with the stranger-test data. For each, design the fix (which may require returning to puzzle design, UI restructuring, or onboarding rework). Implement the fixes. Re-test with strangers (Chapter 12) to confirm the fixes work; do not assume.


3. *Reserve the last 4 weeks of the project for re-testing and final adjustments*: friction-point fixes sometimes introduce new problems or reveal other friction points; the test cycle is part of the work. Do not pack the schedule so tight that there is no room for the test-driven iteration.


4. *Accept that some juice work may need to be undone*: if any of the juice work was sitting on a substrate that the friction-point fix changes, the juice may need to be reapplied. Some hours are sunk. The honest move is to address the friction points and re-juice as needed; the alternative (keep the existing juice on a now-changed substrate) is worse.


5. *Diagnose how this happened for future projects*: was there an explicit polish budget with leverage allocation (Chapter 10)? If not, the next project's polish phase should start with the budget allocation document. Was juice work tracked against the budget, or was it opportunistic? If opportunistic, the next project should treat juice as a scheduled phase (final 20%) rather than as ongoing work.


The project at month 16 has a visually rich game with two known friction points that lose players. The launch outcome is going to be calibrated to the friction points more than to the juice, because the friction points gate the player experience. The juice work was real but was misallocated; the alternative project, with the friction points fixed and slightly less juice, would have shipped with better perceived quality. The developer should learn the structural lesson rather than carry the work pattern into the next project.


**Q3. (Self-diagnosis)** Consider your own current or recent polish phase: did you apply juice in the right phase (late, on a working substrate) or out of phase (early, or on a not-yet-working substrate)? What does the result say about your project's perceived quality at the time?


Hint
Match the phase pattern to the perceived-quality outcome.


**Answer:** This is a self-diagnosis specific to your project. Patterns commonly seen.


If you applied juice in the right phase (after substrate iteration, on a substrate that passes the fun-without-effects test) and the polish produced perceived-quality improvement: the framework reinforces what you did. The next project's polish phase can apply the same pattern with confidence.


If you applied juice early (before substrate iteration was complete, before the fun-without-effects test was passed) and the polish produced visual richness without proportional perceived-quality improvement: the prediction matches your experience. The juice multiplied an incomplete substrate; the multiplication was real (the visuals look richer) but the perceived quality is dominated by the substrate, not the juice. The lesson is to sequence: substrate to outstanding, then juice.


If you applied juice as a procrastination escape during the polish phase (the harder work was avoided in favor of juice): the pattern is named and the cost is named. The harder work was the higher-leverage work; the juice was the lower-leverage substitute. The polish budget was spent on the lower-leverage work, leaving the higher-leverage work unaddressed. The next project's polish phase should track which work is being done against the budget, and explicitly classify each juice urge as scheduled or opportunistic. Opportunistic juice goes through the same scheduling discipline as scheduled juice; if it does not fit the budget allocation, it is rejected as procrastination.


If you have not yet entered a polish phase: the framework gives you the sequence in advance. Polish budget allocates time to the high-leverage 9 items first; juice is the final layer on those items, after substrate iteration is complete. Resist the urge to juice opportunistically during earlier phases; the substrate has to be in place first. Schedule juice for the final 20% of the polish phase, on the high-leverage items, and check each piece of juice against the fun-without-effects test on its substrate before applying.


A useful long-term pattern: experienced indies often have a tested workflow of "core design → core iteration → core at outstanding → polish layers → juice layer." Each phase has a clear definition of done; the next phase does not start until the previous is done. The workflow is a defense against the juice-as-procrastination failure mode because the workflow does not allow juice to be applied to a not-yet-ready substrate. Adopting an explicit workflow (in writing, against the calendar) is the structural defense; willpower alone is not enough.


### Think Deeper


**Q1.** Juice cannot rescue a not-yet-fun core. But there are famous indie games whose core mechanic is somewhat thin and whose juice is widely praised. How is this consistent with the claim?


**Discussion:** Two possibilities, both worth taking seriously.


First, my claim concerns *not-yet-fun* cores, not thin cores. A thin core can be perfectly fun if its narrow surface is satisfying; juice on top of a fun-but-thin substrate produces exactly the praised combination. The depth ceiling is set by the core's depth, but perceived quality is set by juice multiplying a working substrate. Second, "widely praised juice" is sometimes inferred from success rather than observed in the juice itself — a selection effect that conflates correlation with cause.


The substrate is what makes the juice work, even when the substrate is thin. Arcade games, score-attack games, and twitch reflex games run on tight action-response loops where juice does most of the audiovisual labor; the substrate stays narrow but is genuinely fun. For Alex's puzzle game this configuration is unavailable: puzzle satisfaction depends on the depth of the design space, so a thin puzzle substrate is more often not-fun than fun-but-thin. The principle is genre-independent — substrate first, then juice — but what makes a core "fun" varies by genre. Puzzle games need design depth; arcade games need tight action-response; the form differs, the ordering does not.


**Q2.** Consider the case where the polish phase reveals that the core mechanic is not fun even after substrate iteration. The framework says juice cannot fix this, but the project is in month 14 of an 18-month plan. What is the realistic response?


**Discussion:** The realistic response scales with diagnostic severity.


If *mildly* not-fun (action works but does not satisfy), design tuning may suffice — pacing, feedback timing, difficulty calibration — 2-3 weeks, absorbable without scope change. Chapter 5's 30-day pause protocol is worth applying; sometimes "not fun" is fatigue talking. If *moderately* not-fun, a partial redesign with corresponding scope cuts is the move; the cut list from Chapter 2 reopens, the project slips 4-8 weeks but ships with a working core. If *severely* not-fun, options narrow to cancellation (retroactive Chapter 5 wrong-project diagnosis), shipping a smaller scope, or shipping the broken core and accepting the outcome.


The constant across all three: do not juice the not-yet-fun core regardless of time pressure. Juicing a broken substrate wastes the runway and produces a launch that does not work. Most projects that reach month 14 in this state had warning signs months earlier; Chapters 5-8 are designed to catch the problem then. For Alex's puzzle game, the rule-shifting core was filtered in Chapter 1 and iterated through the slog; a severe diagnosis here is unlikely but possible. If it appears, the response is the same — address the substrate, accept the cost, do not juice over the problem.


**Q3.** Juice is being treated here as a phase, not a strategy. But some game designs are juice-first: the entire identity of the game is in the audiovisual richness. Is the analysis wrong for such games?


**Discussion:** The analysis is not wrong; it applies with different proportions.


A juice-first game has an intentionally simple core whose perceived quality is dominated by the audiovisual layer — some twitch action games, music games, arcade-style experiences. The audiovisual layer is the design, not polish on top of design. The timing rule still applies, but the substrate is now the action-response loop (which must feel right with even minimal feedback), and juice still cannot rescue a broken substrate — particles cannot fix bad timing. What shifts is the budget: the polish phase allocates much more to the juice layer than the default 20%, because that layer carries the game.


For Alex's puzzle game this configuration is irrelevant — puzzles need design depth, not juice depth. For developers of juice-first games, substrate testing matters more, not less: the entire game rests on the action-response loop working at the most basic level, and there is no design depth to fall back on if it doesn't. The temptation to skip ahead to the juice layer is strongest exactly where its cost is highest. Substrate first, then juice — that ordering is genre-independent; the proportions are genre-dependent.


## Chapter Summary


Juice is the layer of game-feel polish (particles, screen shake, audio reverb, camera nudges, transitions). It has high leverage because it multiplies the main loop's perceived value, and high risk because it amplifies whatever substrate it sits on without changing it; juice on a not-yet-fun core does not produce fun.


The timing rule: juice in the final 20% of the polish phase, on cores that pass the fun-without-effects test. The test strips the audiovisual layer to functional minimum and asks whether the underlying action is still satisfying. Juice-as-procrastination is the failure mode: the developer reaches for juice (fun, visible) instead of friction-point fixes, onboarding rework, or core-design refinement (harder). The check is whether the juice work matches what the polish budget says should be done now.


Alex evaluated Wednesday's juice urges: the targets were correct (high-leverage items) but the timing was off (substrates not yet at outstanding). Wednesday afternoon went to rule-transformation iteration 3, not particles. Juice will arrive on schedule, on a working substrate.

© Socratopia — socratopia.app← PreviousThe 90/10 Problem: 10 Percent of Polish Produces 90 Percent of Perceived QualityNext →The Stranger-Playtest Transition: When Friends-and-Family Becomes Inadequate•*Alex's Wednesday ended on rule-transformation iteration 3, not particles — right target, wrong timing. Got a feature on your own list that's begging for juice but probably needs substrate work first? Want to run the fun-without-effects test on it together and see what the bare-bones version actually feels like?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: The Stranger-Playtest Transition: When Friends-and-Family Becomes Inadequate


Alex is at month 15. The friends-and-family playtests from month 8 onward have settled into a pattern: each friend produces the same comments (the third puzzle in the tutorial set is a bit unclear; the menu is a bit plain; the rule-shifts are fun). No new signal is coming from friends. The data has saturated. Alex knows what friends-and-family can tell them about the game, and it has been told. The remaining playtesting must be with strangers, or it does not produce data Alex needs.


But Alex should have been here at month 11, not month 15. Chapter 8 §8.5 set the schedule for the stranger-test transition at month 10-11. Alex pushed it to month 13, then to month 14, then ran the first stranger sessions at month 15 — four months late. The reasons Alex pushed it back are the recognizable failure mode I'll keep warning against: the build "was not quite ready" (it was ready enough; Alex was uncomfortable showing it), the Discord community engagement "needed more presence first" (Alex had enough presence; Alex was uncomfortable making the ask), the paid playtesting "should wait until the polish phase is further along" (Alex was already in the polish phase; the testing would have informed the polish work). Each delay had a plausible-sounding reason; the reasons cumulatively added four months that the project did not have to spare.


The cost of the four-month delay shows up in §12.6 below: the stranger findings include a major puzzle-difficulty problem (puzzle 7 stops 46% of testers) that Alex could have caught at month 11 with cheap design rework, but at month 15 requires displacing other polish work to fix. The work gets done, but at the cost of cutting two of the planned high-leverage polish iterations. Polish-budget slack that should have absorbed inevitable late surprises is now consumed by problems that earlier stranger testing would have surfaced cheaply.


The transition to stranger playtesting is hard. The reasons are emotional and logistical; the stranger-test discipline is what defends against the delay. By the end Alex will have made the transition, run the first stranger playtests, and integrated the harder data into the polish work that remains — but Alex's specific case carries the cost of having delayed by four months, and I'll name that cost rather than gloss over it.


## 12.1 Why the Transition Is Hard


The transition is hard for reasons that are partly emotional and partly logistical.


*Emotionally*, strangers will give harsher feedback than friends. Chapter 8 noted that friends are positively biased; strangers are not biased that way. Strangers will say what they actually think, including the things friends softened. The first stranger play session is often where the developer first hears that puzzle 3 is unclear (which friends had said softly), that puzzle 11 is broken (which no friend had noticed because they had absorbed the design context), that the first 30 seconds are confusing (which no friend could have noticed because they had been told what the game was). The accumulated harsh feedback is a single large delivery.


*Logistically*, finding strangers requires setup that did not exist during friends-and-family testing. The build needs to be playable without the developer present (autonomous test conditions). The channels for reaching strangers need to be identified and engaged. The feedback collection needs to be structured for absent strangers, not for in-person sessions. The infrastructure is real work, and the work tends to be put off because friends-and-family testing requires none of it.


*Socially*, asking strangers for time is harder than asking friends. Friends agree because of the relationship; strangers agree (if they do) because the request is well-targeted, the build is interesting, and the time investment is bounded. The developer's social capital with strangers is different from with friends, and may need to be built before tests can be arranged.


These difficulties combine. The transition is socially uncomfortable, logistically demanding, and emotionally hard. Developers who recognize the need for stranger testing often delay it for these reasons, sometimes for months past when the transition should have happened. The delay is the failure mode.


### Common Misconception


The misconception is that careful self-play and design intuition can substitute for stranger testing. The developer cannot encounter their own game fresh — they have absorbed all design context, know what every system does, and fill in the gaps without noticing the gaps exist. Self-play is essentially infinite prior exposure (Chapter 8) and produces no first-impression, onboarding, or honest difficulty-calibration data. Design intuition is calibrated to the developer's internal model, not to strangers' experience. There is no substitute.


## 12.2 The Three Channels


There are three channels through which indie developers reach strangers for playtesting. Each has different costs, different data quality, and different setup requirements.


### Definition: The Three Stranger-Playtest Channels


(1) *Discord and online communities*: posting a build for testing in active communities aligned with the game's genre. Cost: time invested in building community presence; some bandwidth for managing the test request. Data quality: variable; depends on the community's culture of honest feedback and the playtester's investment in the activity. Setup: identifying the right community, building presence, preparing a structured feedback form.


(2) *Paid playtesting services*: hiring testers through services that connect developers with people willing to play games for compensation (typically 20-50 USD per session — working range; see Ch1 §1.0). Cost: financial (small per session; meaningful across many sessions). Data quality: high; the testers are paid to engage seriously and report carefully, often with structured protocols. Setup: choosing a service, writing a test script, integrating the build for the service's platform.


(3) *Local events and showcases*: bringing a playable build to indie meetups, festival demos, or open-build events where strangers can play in person. Cost: travel and time for the event; physical setup. Data quality: high for first-impression and short-session data; lower for retention data because sessions are typically brief. Setup: identifying relevant events, preparing event-ready builds, traveling.


Use multiple channels in combination, because each one produces different data. Discord posts produce 1-3 hour sessions from genre-engaged players (good for design feedback). Paid playtesting produces structured 30-60 minute sessions from non-genre players (good for first-impression and onboarding feedback). Local events produce 5-15 minute sessions from random strangers (good for "does this game grab attention" data). Using only one channel produces a partial picture; using all three produces a richer one.


For Alex, the recommendation is: a Discord post in a puzzle-game community (Alex has been engaging there since Chapter 11 in anticipation); two paid playtesting sessions through a service (chosen for variety in tester profiles); and attendance at one local indie meetup that runs an open-build night within driving distance. The combined investment is roughly two weeks of project time across the channels, with data flowing back over four to six weeks.


## 12.3 The Build for Stranger Testing


Stranger testing requires a build that can be played without the developer present. This is different from friends-and-family testing where the developer sat next to the player and answered questions. The autonomous build needs:


*A clear entry point*: the player should be able to launch the game and start playing without instruction. The title screen and menu should lead the player into the game; the first-puzzle introduction should be self-contained.


*Functional save/load*: the player should be able to put the game down and come back later. If save/load is incomplete, the test data is constrained to single sessions, which limits retention insights.


*Clean exit*: the player should be able to quit cleanly. If the build crashes when quit, the experience the player remembers is the crash; the data is biased.


*Stability*: the build should not have crashes or game-breaking bugs in the tested paths. Strangers who encounter a crash early stop playing; the data after the crash is missing.


*A feedback collection mechanism*: the player should have a clear way to report what they experienced. An in-game feedback form is good; a link to a feedback form is acceptable; nothing is bad. The mechanism should be visible without being intrusive; "press F1 for feedback" with a small UI hint is a common pattern.


For Alex's project, the build at month 15 is mostly stable from the friends-and-family testing but has not been tested for true autonomous play. The week before the stranger tests, Alex should run their own autonomous play (set up the build on a different machine, walk away, return after an hour to see what state it is in) to surface any issues that would affect stranger testing. This is itself a useful test pass and identifies issues to fix before the strangers play.


## 12.4 The Observation Protocol


For stranger tests where you can observe (paid sessions with video recording, local events where you can watch over a shoulder, Discord tests where the player streams or records), the observation protocol applies.


*Watch silently for at least 10 minutes*. Do not speak; do not answer questions; do not explain. The first 10 minutes of stranger play is the first-impression and onboarding window, and your presence and explanations contaminate the data. Watch what they actually do, where they pause, where they look confused, where they smile, where they put the controller down.


*Note specifics during play*. Same as the friends-and-family protocol but more important here. "At puzzle 1, they took 90 seconds to understand the controls; at puzzle 2, they did not realize the rule had shifted until I (silently) pointed at the rule display; at puzzle 4, they spontaneously laughed; at puzzle 7, they put the controller down and asked 'is there a tutorial?'"


*Ask narrow questions after at least 30 minutes of play (or earlier if they stop)*. The questions should be about specific moments, not about overall quality. "What did you think was happening at puzzle 4?" "Why did you take the second option in the menu?" "When you got to puzzle 7, what were you trying to figure out?" Avoid "did you like it?" entirely; the answer is uninformative and the asking biases later answers.


*Let them talk if they want, but listen for behaviors, not for evaluations*. If the stranger says "the rule-shifting is fun," that is one data point. If the stranger keeps coming back to play another puzzle, that is many data points. Behavior is more reliable than verbal report. Note both, weight the behavior.


For asynchronous tests (Discord posts, paid sessions where you do not observe live), the observation protocol cannot apply directly, but the structured feedback form can extract the same kind of data. Ask narrow questions; ask about specific moments by name; ask about behaviors (when did you stop, when did you save, when did you ask a question). Avoid broad evaluative questions; they produce uninformative answers.


## 12.5 What Stranger Tests Will Probably Reveal


Stranger tests at month 15 of a project will probably reveal several categories of finding that the developer did not see internally.


*Onboarding gaps*: the first 5 minutes of the game have problems the developer cannot detect. Some examples for puzzle games: the player does not realize they can click on the rule display to see its current state; the first puzzle's solution is not as obvious as the developer assumed; the click target for the rule-transformation is smaller than the player's mouse precision can reliably hit.


*Difficulty miscalibration*: puzzles the developer thought were easy are hard for strangers; puzzles the developer thought were hard are easy. The miscalibration is systematic in one direction (developer underestimates difficulty for strangers) because of prior exposure.


*Friction points the developer accepts*: a small UI inconvenience that the developer has internalized as "that's how it is" surfaces as a complaint from multiple strangers. The developer's adaptation has blinded them to the friction; the strangers are not adapted.


*Confusion about what the game is*: strangers may form an expectation from the title and first frames that does not match what the game actually is. If the expectation is wrong, the player's response to the actual game is biased by the mismatch.


*Praise for things the developer did not consider central*: a feature the developer added quickly and considered minor turns out to be what strangers like most. The developer's internal model of the game's strengths is sometimes wrong.


The stranger data is harsh in aggregate (most strangers find more problems than friends do) but is also genuinely useful: the problems found are the problems that would have surfaced at launch, and finding them now is much cheaper than finding them at launch.


## 12.6 Integrating Stranger Feedback


The integration of stranger feedback is its own discipline. Three principles.


*Triage by frequency*: a problem reported by 5 of 10 strangers is much more important than a problem reported by 1 of 10. The 5-of-10 problem affects half of all players; the 1-of-10 problem affects a tenth. The fix-priority should match.


*Triage by player impact*: a problem that causes 3 of 10 strangers to stop playing entirely is more important than a problem that 7 of 10 strangers complain about but continue past. The first problem destroys the player base; the second irritates them but retains them.


*Resist over-reaction to individual reports*: a single stranger's strong reaction is one data point and should not drive a major redesign. If the reaction is unique, it may not generalize. Wait for the second occurrence (or the structured pattern) before acting.


The honest integration produces a prioritized list of issues to fix in the remaining polish time. The high-priority items (high frequency, high impact) get the next polish hours; the medium-priority items get whatever time remains; the low-priority items go on a "post-launch wishlist" or are accepted as known issues.


For Alex's project, the stranger data is integrated into the existing polish budget allocation. The polish budget for the remaining 12 weeks of pre-launch (Chapter 14) has approximately 2-3 weeks of slack for friction-point fixes from stranger testing. Reserve this slack rather than booking it for juice work; the slack absorbs the inevitable surprises stranger data produces.


A pattern worth flagging before the exercises: when an indie launches with surprises ("we did not see this coming"), it usually means the playtest base was friends-and-family-heavy and the stranger data that would have surfaced the launch problems was not collected. The developer attributes the surprises to market noise; the actual cause is the playtest protocol gap. Stranger testing is more uncomfortable than friends-and-family in ways the public discourse underweights — the discomfort is part of the work, not an obstacle to circumvent.


## 12.7 Decided vs Defaulted


The Defaulted path on the stranger-test transition is to defer it. The developer knows stranger testing matters intellectually; the channels are not yet set up; the build is "not quite ready"; the community presence "needs a bit more cultivation first"; the paid playtesting "should wait for the polish phase to be further along." Each delay has a plausible reason; the reasons cumulatively push the transition from month 10-11 (where it should happen) to month 15-16 (where it actually happens). The late transition produces findings that need integration during the polish phase's reserve slack — except the slack was already consumed by other delays, so the findings either get partial integration or push the launch date.


The Decided path is the transition planned in advance, with channels identified before they are needed: the Discord community joined at month 11 (so presence is built by month 15); the paid playtesting service chosen and the test script drafted by month 14 (so the first sessions can run on demand); the local event calendar checked at month 13 (so attendance can be planned). The transition itself is scheduled in writing as a milestone (Chapter 9's discipline applied), and the polish phase's reserve slack is reserved for the findings rather than booked for other work.


Defaulted is what produces Alex's specific cost in §12.0: a 4-month delay that consumed reserve slack and displaced planned polish work. Decided is what would have caught the puzzle-7 difficulty problem at month 11 with cheap design rework, before the polish work calibrated to the wrong difficulty assumption. The structural defense against the discomfort-driven delay is to plan the transition before the discomfort arrives, when the planning is cheap and the channels are still untested.


## 12.X Exercises


### Concept Check


**Q1.** Why is the stranger-test transition emotionally and logistically harder than continued friends-and-family testing?


Hint
Several distinct difficulties combine.


**Answer:** Emotionally: strangers aren't positively biased; harsh feedback arrives as a single large delivery. The developer hears that puzzle 3 is unclear (friends had softened it), puzzle 11 is broken (no friend noticed), the first 30 seconds are confusing (no friend could have noticed). Logistically: the build must support autonomous play; channels for reaching strangers must be identified and engaged; feedback collection must work for distributed testers. Socially: strangers don't agree out of relationship; the ask must be well-targeted and time-bounded. The combined difficulty is what produces the delay-the-transition failure mode.


**Q2.** Name the three channels for stranger playtesting and what kind of data each one produces best.


Hint
Each channel matches a specific data type.


**Answer:** (1) *Discord and online communities*: long sessions (1-3 hours) from genre-engaged players; best for design feedback and depth-of-engagement signals. (2) *Paid playtesting services*: structured 30-60 minute sessions from non-genre players; best for first-impression and onboarding data because the testers approximate the random Steam-page-visitor population. (3) *Local events and showcases*: short sessions (5-15 minutes) from random strangers in person; best for first-impression and attention-grab signals. Use all three: they produce different data, and any one channel misses what the others see.


**Q3.** What is the observation protocol for in-person stranger tests, and why does it matter that the developer stay silent during the first 10 minutes?


Hint
The first 10 minutes contains the most fragile data.


**Answer:** Watch silently for at least 10 minutes; note specific moments (pauses, laughs, confusion, putting the controller down); ask narrow questions only after 30 minutes; weight behavior over verbal report. The first 10 minutes carry first-impression and onboarding data — the most fragile and most important. Any developer presence (explanations, answers, encouragement) contaminates it: the experience becomes shared rather than the stranger's alone. Silent observation captures what future Steam players will see without the developer present. Staying silent is harder than it sounds; developers who talk in the first 10 minutes destroy most of the data they were trying to collect.


### Application Problems


**Q1. (Spine-project)** Alex at month 15 runs the recommended combined stranger-test channels. The Discord post produces 4 testers with multi-hour sessions; the paid service produces 2 testers with 45-minute sessions; the local event produces 7 testers with 10-15 minute sessions. The combined findings are: 8 of 13 testers expressed confusion about how to use the rule display in puzzle 1; 6 of 13 stopped playing at puzzle 7 (where the rule transformation introduces a new operator); 4 of 13 spontaneously praised the moment of solving puzzle 4; 3 of 13 complained about the menu UI; 1 stranger had a hard crash at puzzle 11. Apply the integration framework and recommend the polish-budget allocation for the remaining 12 weeks.


Hint
Triage by frequency and impact.


**Answer:** Apply the triage:


*High frequency + high impact*:


- 8 of 13 confused about rule display in puzzle 1: highest priority. This is an onboarding gap that 60%+ of strangers hit. Fix: redesign the rule display's introduction in puzzle 1 to be self-explanatory or to provide a brief on-screen prompt. The change is localized; impact is large.
- 6 of 13 stopped playing at puzzle 7: very high priority. 46% of strangers stopped at this point; the difficulty curve is wrong. Fix: insert a gentler puzzle between 6 and 7 that introduces the new operator more gradually, or modify puzzle 7's design to be more approachable. The change is design rework; budget 1-2 weeks.


*Medium frequency + low-to-medium impact*:


- 3 of 13 complained about the menu UI: medium priority. 23% of strangers complain but continue playing; the issue is real but not gating. Fix: polish the menu UI to address the specific complaints; budget 3-4 days.


*High frequency + low impact*:


- 4 of 13 spontaneously praised puzzle 4: not a problem, but data. The praise indicates puzzle 4 is one of the game's strong moments; consider promoting it (e.g., as the demo's centerpiece, Chapter 13; or as the trailer's lead frame, Chapter 15) where the perception leverage is high.


*Low frequency + high impact*:


- 1 stranger hard-crashed at puzzle 11: priority. Crashes are launch-fatal regardless of frequency. Fix: identify and fix the crash bug; budget 1-2 days plus testing to confirm the fix.


*Allocation of remaining 12 weeks polish budget* (approximately 12 weeks = ~480 hours of work):


- Stranger-test findings fixes: 2.5 weeks (about 100 hours): 1.5 weeks on the puzzle-7 difficulty rework; 0.5 week on the rule-display onboarding fix; 0.25 week on the menu UI polish; 0.25 week on the crash bug + testing.
- Previously planned high-leverage polish (Chapter 10's high-leverage 9 items): continued iteration, 5-6 weeks.
- Juice layer (Chapter 11's final 20%): 2 weeks at the end of the polish phase.
- Reserve / slack for additional findings: 2 weeks.
- Steam page and demo preparation (Chapter 13 and Chapter 15): 1-2 weeks.


The allocation reserves 2 weeks of slack because: the puzzle-7 rework will likely surface new issues in puzzles 8-10 (the rebalanced curve will redistribute friction); the rule-display fix will need re-testing with new strangers to confirm; the polish work on the high-leverage 9 may iterate longer than planned. Reserving slack respects the empirical pattern of polish-phase surprises.


The stranger-test findings have shifted the polish-budget allocation toward design rework on puzzle 7. This is not a failure of planning; it is the playtest process working. The findings could not have been predicted without stranger data; the allocation should respond to the data, not defend the original plan.


**Q2.** A developer runs one stranger test, the tester reports significant problems, and the developer feels overwhelmed and considers abandoning stranger testing in favor of "trusting their instincts." Apply the stranger-test discipline and recommend.


Hint
The reaction is the predictable emotional response. What does the discipline say?


**Answer:** Diagnosis: the developer is experiencing the emotional discomfort of the stranger-test transition (§12.1) in a concentrated form. One harsh report has produced the impulse to retreat to friends-and-family or to self-trust. This is the predictable response, and the failure mode I'm warning against.


Recommendation:


1. *Pause for 24-48 hours before acting on the feeling*: the immediate impulse to retreat is the emotional response; let it settle. Re-read the report after a day with fresh eyes. The harshness is often less harsh in retrospect, and the specific findings can be evaluated separately from the emotional impact.


2. *Treat the one tester as data, not as verdict*: a single tester is one data point. The findings may generalize or may not; the only way to find out is to run more testers. Do not redesign anything based on a single report; wait for confirmation from additional testers.


3. *Run at least 2-3 more stranger tests*: the triage discipline requires multiple data points for frequency-based prioritization. Two more tests cost 1-2 weeks; the data they produce is essential. The developer's instinct to abandon stranger testing after one bad session would leave the project blind to whether the findings were idiosyncratic or systematic.


4. *Resist the "trust my instincts" alternative*: the developer's instincts are calibrated to their internal model of the game, not to strangers' experiences. The instincts cannot replace stranger data because they cannot detect the kinds of problems strangers reveal (onboarding gaps, prior-exposure-dependent confusion, friction points the developer has internalized). The instincts are useful for design decisions; they are not useful for stranger-perception calibration.


5. *Use the emotional difficulty as data, not as guidance*: the harsh report's emotional impact is itself information. If the developer's reaction is "this hurts; I don't want to do this," that is a signal that the work is producing data the developer needs but resists. The signal is the same one that delays the transition; the response should be to push through it, not to retreat.


The first stranger session is often the hardest because the developer has not yet built a tolerance for stranger feedback. Subsequent sessions are easier emotionally even when the data is similarly harsh, because the developer has been calibrated to the experience. The first session's emotional difficulty is not predictive of the subsequent sessions' difficulty; pushing through is what produces the calibration. Developers who abandon stranger testing after the first session never reach the lower-difficulty steady state; they remain emotionally fragile to stranger data forever, which makes the next project's transition even harder.


For Alex specifically, who has had supportive structure throughout (the planned channels, the observation protocol, the triage discipline), this scenario is unlikely. The structure is partly designed to prevent this scenario by giving the emotional difficulty tools to address it. Without that structure, the developer is reacting to the harsh feedback without resources; with it, the developer has a script.


**Q3.** A developer is at month 14 of an 18-month project and has not yet done any stranger testing. They argue that they "still have time" and want to wait until polish is more advanced before involving strangers. Apply the stranger-test discipline and recommend.


Hint
The delay has cumulative costs.


**Answer:** Diagnosis: this is the most common timing failure for the stranger-test transition. The developer is waiting for polish to be more advanced before involving strangers, but the polish work is being done without stranger data, which means the polish is calibrated to the developer's internal model rather than to strangers' experience. The polish without stranger data is essentially shooting in the dark.


The cost of the delay:


- *Polish work being done now may not be the right work*: without stranger data, the developer cannot know which moments are friction points or which onboarding gaps need attention. The polish budget is being spent on what the developer thinks matters rather than on what playtest data shows matters.
- *Late-arriving stranger data has less time to be integrated*: if the developer starts stranger testing at month 16 (with 2 months left), the findings have to be integrated in 4-8 weeks. If the findings include significant design issues, the time may not be enough. Stranger data found at month 12 has 6 months for integration; stranger data found at month 16 has 2 months.
- *The developer's polish work is at risk of needing rework*: polish work calibrated to the developer's internal model that turns out to miss the stranger-perceived issues may need to be redone after stranger data arrives. The early-without-stranger-data polish is at risk of being wasted work.


Recommendation: stop polish work for one week, set up stranger-test channels, run 4-6 stranger tests across the recommended channels (Discord, paid, local event), integrate the data into the polish-phase planning, and then resume polish with the data-informed allocation.


The cost of the recommendation: 1-2 weeks of project time to do the stranger-test setup and initial runs. The benefit: the remaining 16+ weeks of polish work is calibrated to actual stranger data, which makes it much more effective. The trade-off is heavily in favor of doing the stranger tests now.


The developer's argument "still have time" is wrong in the specific sense that having time is not the same as having information. The polish work without stranger data is consuming time without producing the data-informed direction. The honest move is to acquire the data first, then spend the remaining polish time effectively.


If the developer resists, the fallback: at least do paid playtesting (2-3 sessions, ~60-150 USD depending on session tier, ~3-4 days of setup and integration). This is the lowest-friction stranger-test channel and produces high-quality data quickly. Even just paid playtesting at month 14 is much better than continued delay. The full multi-channel program can wait for month 15-16, but the initial stranger data should not wait.


**Q4. (Self-diagnosis)** What is your own playtest history? Have you done stranger testing on projects, and if yes, what were the channels and what did you learn? If you have not done stranger testing, what is preventing you from doing it now?


Hint
The honest answer reveals the friction in your own process.


**Answer:** This is a self-diagnosis specific to you. Patterns commonly seen.


If you have done stranger testing through one or more channels: your practice is reinforced and you may want to add channels you have not used. Multi-channel is structurally better than single-channel; if you have been doing Discord-only or paid-only, consider adding the other channels.


If you have done stranger testing irregularly (occasionally, when it occurred to you): make it scheduled rather than occasional. The transition is scheduled, the channels are scheduled, the integration cadence is scheduled. Irregular testing produces irregular data; scheduled testing produces consistent integration.


If you have not done stranger testing on any project: your launches have likely had surprises that stranger testing would have surfaced. The remedy is to plan stranger testing for the current project (with timing as Chapter 8 recommended). The specific reasons for not doing it (logistics, emotional difficulty, social discomfort) are valid as descriptions of what makes it hard but are not valid as reasons to skip; each one has answers above.


If you have done friends-and-family testing extensively but have avoided strangers specifically: this is the most common pattern. The pattern is comfortable but produces predictable launch failures. The remedy is to make the transition this project; the discomfort is part of the work; the protocol above provides the script.


The pattern worth flagging: developers who have never done stranger testing often believe their internal model of player perception is accurate, because they have no contrary data. The model is reliably wrong (because of the prior-exposure problem) but the wrongness is invisible without external data. The first stranger test is the moment the gap becomes visible, and it is often shocking. The shock is the data being collected; the appropriate response is to integrate, not to retreat.


A useful long-term pattern: many experienced indies treat stranger testing as the most important practice they did not do early enough. Postmortems frequently include "I should have tested with strangers sooner." The retrospective wisdom is genuine; making it the practice on the current project is the proactive form.


### Think Deeper


**Q1.** Multi-channel stranger testing is the recommendation above. What would change if the developer's resources only permit one channel?


**Discussion:** Constrained to one channel, choose paid playtesting. It produces high-quality structured data quickly, requires no prior community presence, requires no travel, and covers the first-impression and onboarding window — the data that most directly determines launch outcome. Cost is small (~60-150 USD for 3 sessions, per §12.2); setup is fast; quality is high.


If paid playtesting is genuinely infeasible (no budget at all), Discord communities are next best — richer data, longer setup because community presence must be built or borrowed. Local events are usually supplementary: good for first-impression, weak on retention.


Any stranger channel beats no stranger channel by a wide margin. The "I can't afford multi-channel" objection is sometimes a cover for "I'll skip stranger testing," which is a false dichotomy: one channel is the floor, multi-channel is the ceiling, nothing is the failure mode. For developers whose true constraint is time rather than money, paid playtesting is still the right answer — script (1 day) plus integration (1-2 days) on an already-prepared build totals 3-4 days. Time is rarely the real reason to skip; the constraint is usually emotional or logistical, with time as cover.


**Q2.** Consider the case of a stranger test producing entirely positive feedback. No friction points, no confusion, only praise. How should the developer interpret this?


**Discussion:** It depends on the setup and sample size.


If the tester was a genre fan who had already heard about the game (perhaps from a Discord post), they are closer to friends-and-family status than true-stranger status; the data is biased positive in the same way, just less so. Run more tests with strangers further removed from the game's existing visibility. If it was a structured paid session with someone who had no prior exposure and the feedback is *still* entirely positive — this is unusual. Strangers typically surface at least the minor issues the developer has internalised. Three possibilities: the tested areas are exceptionally polished; the tester was generous or did not engage deeply; the test missed the high-friction parts.


Either way: do not stop at one positive test. Run 4-6 more across channels. If the pattern persists across varied testers with full-game coverage, the game is in unusually strong shape and polish can target high-leverage moments. If later testers find issues the first missed, the first test was unrepresentative. One stranger test is one data point regardless of valence; positive findings need the same triage as negative ones, and the developer's emotional response — relief at praise, anxiety at criticism — should not drive integration. The data should.


**Q3.** Stranger testing has been described as essential for the first-impression and onboarding questions. But some games' identity depends on slow burn (the early experience is intentionally confusing or off-putting, and the payoff arrives much later). How should developers of slow-burn games approach stranger testing?


**Discussion:** Slow-burn design requires adapted protocols, not the abandonment of stranger data.


First-impression data still matters, but is interpreted differently. The developer needs to know what strangers think of the first 30 seconds and 5 minutes even when those moments are intentionally not immediately rewarding — because the data distinguishes *the kind* of off-putting the design wants (a player intrigued by confusion who will continue) from *the kind* that loses them (boredom and quit). Both feel off-putting to the player; only one is intended.


Protocol adjustments: brief testers on the game's design philosophy before they play, so the test calibrates to the intended audience rather than the universal-Steam-player baseline; tilt selection toward players who have engaged with slow-burn games before. Random-Steam-player testers will produce uniformly negative feedback that does not generalise. Retention data also matters more than for fast-impact games — the relevant question is not "did they like the first 5 minutes" but "did they return for another session," which requires multi-session tests via Discord or paid channels. The principle does not change; the implementation adjusts. For Alex's puzzle game, slow-burn is not the design — the rule-shifting is meant to be intriguing from puzzle 1 — so the default applies.


## Chapter Summary


The stranger-test transition moves from friends-and-family playtesting (Chapter 8's biased but comfortable data) to stranger playtesting (which produces the data that determines launch outcome). The transition is emotionally, logistically, and socially uncomfortable; the discomfort produces the delay-the-transition failure mode.


Three channels combined produce the data: Discord and online communities (long sessions, design feedback), paid playtesting services (structured sessions, first-impression data), and local events (short sessions, attention-grab data). The observation protocol — watch silently for at least 10 minutes, note specifics, ask narrow questions after 30 minutes, weight behavior over verbal report — applies in person; structured feedback forms with narrow questions adapt it for asynchronous channels. Integration uses triage by frequency and impact; reserve polish-budget slack for the inevitable findings.


Alex ran multi-channel stranger tests at month 15. Findings (puzzle-7 difficulty rework, puzzle-1 rule-display onboarding fix, menu UI polish, crash bug) consumed ~2.5 weeks of the remaining polish budget. The project remains on schedule for launch.

© Socratopia — socratopia.app← PreviousJuice as Final 20 Percent, Not First 80 Percent: When Polish Is ProcrastinationNext →Demo vs Game: Your Demo Is a Different Product; Design Accordingly•*Alex ran multi-channel stranger tests at month 15 and absorbed everything in 2.5 weeks — still on schedule, but only barely. Anything in your own work that's quietly "waiting to be a bit more ready"? Want to sort which parts are actually ready and which delays are really about discomfort?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Demo vs Game: Your Demo Is a Different Product; Design Accordingly


Alex is at month 16. The polish work is in late iteration. The stranger tests are paying back. The 30-day pre-launch period (Chapter 14) starts in about 7 weeks. Alex needs a demo.


Alex's instinct is the natural one: take the first 5-7 puzzles of the game, lock the rest behind a "buy to unlock" gate, ship that as the demo. The instinct is wrong. The demo is not a slice of the game; it is a different product. It has different goals, different design constraints, and different success criteria. Designing the demo as a slice of the game is one of the most common failure modes in indie launch preparation. Doing it correctly is what I want to teach here.


## 13.1 What the Demo Is For


The demo's job is not to be a sample of the game. The demo's job is *to convert a potential player into a Wishlist or a purchase*. That is the operative goal, and it shapes every design decision.


### Definition: The Demo (Conversion Product)


A *demo*, in indie launch context, is a free playable product designed to convert curious potential players into Wishlist additions or direct purchases of the full game. Its content is drawn from the game but its design is optimized for conversion, not for representativeness. The demo's success is measured by Wishlist conversion rate (Wishlist additions per demo play), not by player satisfaction with the demo as a complete experience.


This framing changes everything about demo design. Length, content selection, ending, polish allocation, what to show and what to hide: all of these are decided differently if the demo's goal is conversion than if its goal is representativeness.


### Common Misconception


The misconception is that the demo should be a fair sample of the game. The player's judgment is being formed by the demo regardless — the only question is whether the demo presents the game's best face (conversion design) or its average face (representative design). Demos are not the playthrough; they are a brief encounter, and the design should optimize for the encounter. Fair-sample demos produce mediocre encounters and poor conversion; encounter-optimized demos produce strong conversion and are what successful indie demos look like.


## 13.2 The Conversion-Optimized Demo


The conversion-optimized demo has structural features that distinguish it from a slice-of-game demo.


*Length*: 30 minutes to 90 minutes total play time, with most players actually playing 15-40 minutes. The length is short enough that the player completes the demo without giving up; long enough that they form a real impression. Demos that are too long fail at completion; demos that are too short fail at impression.


*Content selection*: the demo includes the game's most impressive 5-10 minute moment, the game's clearest core-mechanic demonstration, and one moment of "what would it look like if I played more." The selection skews toward strengths; weak parts of the game are not in the demo. This is not deceptive; the full game will deliver on the strengths (and the weak parts; players who buy will see both). The demo's job is to land the strengths so well that the buy decision is easy.


*Ending*: the demo ends at a high point with a clear "what comes next" tease. The ending is the closing impression and dominates the conversion decision; a strong ending produces conversion, a weak ending produces "I'll think about it" (which is no conversion).


*Polish allocation*: the demo's content gets the high-leverage polish treatment (Chapter 10) at maximum: the first 30 seconds of the demo must be outstanding; the main loop must be at peak polish; the ending must be a deliberately designed climax. The polish budget for the demo is higher per minute of content than the polish budget for the full game; the demo's leverage is also higher per polish hour.


*Performance*: the demo must run cleanly on minimum-spec hardware that potential players might have. Crash rates in demos are catastrophic for conversion. The build for the demo is held to a higher stability bar than the development build.


*Signature moment*: every conversion-optimized demo has a signature moment that the player will remember and tell others about. The signature moment is not the demo's average quality; it is its peak, designed for memorability. The game does not need a signature moment in every chapter (the full game has many memorable moments distributed across long play); the demo needs one signature moment in its short window.


For Alex's puzzle game, the conversion-optimized demo might be: the first 5 puzzles of the game (clear core demonstration), plus puzzles 11 and 12 (which introduce the second-tier rule operators and produce the demo's "aha" moment), plus a special demo-exclusive ending puzzle that gives the player a glimpse of the late-game complexity. Total content: 7-8 puzzles, ~35-50 minutes of typical play. The signature moment is the second-tier operator introduction in puzzle 11, designed for maximum "wait, what just happened" effect.


## 13.3 First 10 Minutes Plus One Signature Moment


The structure most demos benefit from is: *the first 10 minutes plus one signature moment*. The first 10 minutes establishes the game's identity and convinces the player to keep playing; the signature moment is the peak that they remember and that drives the Wishlist conversion.


*The first 10 minutes*: this is the game's first 10 minutes, possibly with adjustments for demo context (a slightly faster onboarding, a clearer initial hook). The first 10 minutes establishes the genre, the tone, the core mechanic, and the player's initial competence. Most demos that fail at conversion fail in the first 10 minutes; most that succeed succeed here too.


*The signature moment*: a single peak moment, usually 5-15 minutes into the demo, where the player encounters the game's distinctive surprise. For Alex's puzzle game, the signature moment is the rule-shifting at a level that produces genuine surprise (likely the second-tier operator in puzzle 11). The signature moment is what the player tells a friend about; it is the demo's most memorable image.


The combined structure (first 10 minutes plus signature moment) produces approximately 20-25 minutes of demo content, plus a short ending that closes the demo cleanly. Total demo length: ~25-40 minutes for a typical player.


The structure has variants. Some demos have multiple signature moments separated by middle content; some demos are entirely signature moments stacked back-to-back. The right structure for the specific game depends on the game's design, but the underlying principles (early hook, peak moment, clean ending, conversion focus) are stable across designs.


## 13.4 What to Show, What to Hide


The selection of demo content is itself a design problem. The principles:


*Show*: the core mechanic at peak demonstration; the most distinctive feature of the game; the first-impression moments; the signature moment that becomes the demo's identity; the polish work that landed best in stranger testing.


*Hide*: the late-game content that depends on early-game investment (it will not work in isolation); the content that requires the player to have learned multiple systems (the demo player has not learned them yet); the weaker parts of the game; the content that takes longer to land than the demo's time budget allows; the spoilers for the full game's reveals.


*Show with adjustment*: the game's normal first-puzzle (or first-level) onboarding may need slight adjustment for demo context. Demo players have less patience for slow openings than full-game players (who have committed to the purchase); the demo's onboarding may need to be tighter.


*Hide with care*: the things hidden from the demo should not feel like missing pieces. If the demo's content has obvious holes that the full game fills (a UI element that does nothing because the underlying system is not in the demo, for example), the holes are visible and weaken the demo. Hidden content should be hidden completely; the demo should feel coherent on its own.


For Alex's project, the design decisions:


*Show*: puzzles 1-5 (the core onboarding); puzzles 11-12 (the second-tier introduction, the signature moment); one demo-exclusive puzzle as the ending tease; the polished menu and rule display.


*Hide*: puzzles 6-10 (the gentle slope between onboarding and signature; not necessary for a demo); puzzles 13-47 (the bulk of the game; not in the demo); the late-game mechanics (third-tier operators, climax puzzle); the long-form features (full save system, hint system depth, full settings).


*Show with adjustment*: the first-puzzle introduction is reworked slightly faster than the full game version (the demo player needs less context than the full-game player who has already paid).


*Hide with care*: the menu is functional but does not advertise the full game's options (settings page is simplified for the demo).


The result is a demo that is its own product: 7-8 puzzles, focused content, polished to the demo's leverage points, clean and self-contained. The conversion rate target is 5-15% (Wishlist additions per demo play); industry data on demo conversion suggests this is the realistic range for well-designed demos.


## 13.5 The Demo's Ending


The demo's ending is among the higher-leverage design decisions in the demo. The ending is the closing impression and weighs heavily in the conversion outcome.


The bad ending: the demo cuts off mid-content with a "thank you for playing the demo" splash. The player's last impression is interruption; the conversion likelihood is low.


The acceptable ending: the demo completes its content arc with a clean "demo complete" message and a button to Wishlist. The player's last impression is closure plus call-to-action; the conversion is moderate.


The good ending: the demo ends with a moment of climax or revelation followed by a clear "more in the full game" tease and a Wishlist call-to-action. The player's last impression is the peak experience plus anticipation; the conversion is high.


For Alex's puzzle game, the demo's ending: puzzle 11 (the signature moment, the second-tier operator) is followed by an "ending puzzle" that uses the second-tier operator at slightly higher complexity, ending with a successful solve that produces a visual "preview" of the third-tier complexity (which exists in the full game but is not playable in the demo). The visual preview is the tease; the immediately following "Wishlist now to play more puzzles like this and beyond" is the call-to-action.


The design produces: a 35-50 minute demo that ends at the player's first encounter with the game's deeper structure, with the player wanting more of exactly what they just experienced. This is the conversion structure; the design optimization is for this moment.


One follow-up worth flagging: when you encounter a well-converting indie demo, ask what its structure was. How long? Where does it end? What is its signature moment? What is hidden? The answers usually reveal a deliberately designed conversion product. Slice demos tend to convert at the low end of the range (5-15% target for well-designed demos); designed demos at the high end. The investment difference between the two is large; the visibility of the investment is small.


## 13.6 Pricing the Game and the Demo


Pricing is decided around the same time as the demo (typically months 14-18, before the Steam page goes to final form) because the price appears on the page, on the demo's "Wishlist now" call-to-action, and on the pre-launch outreach materials. Leaving pricing as a launch-week decision produces last-minute friction that has nothing to do with the game.


### The price-point bands


For premium Steam indies (the configuration this book is calibrated to), the price-point bands and their economics — these are working ranges drawn from current Steam indie practice, not fixed prescriptions; see Ch1 §1.0:


- *Free-to-play / pay-what-you-want*: itch.io and side-project territory. Steam can host free games but the discoverability economics differ; not the typical indie route.
- *Under 10 USD (5-9.99 USD)*: short experiences, micro-games, demos-as-products. Conversion is high (low barrier) but the revenue per sale is small; the game has to reach a large audience to support development. Typical for very small games (2-4 hours) or experimental work.
- *10-14.99 USD*: small indie default. The most common indie price point. Appropriate for short-to-medium games (4-10 hours) where the developer wants a reasonable conversion rate without underpricing. The Steam audience treats this as the indie default and is calibrated to it.
- *15-19.99 USD*: substantial indie. Appropriate for longer games (10-20 hours), polished short games with clear identity, or genres where the audience is calibrated to paying more (puzzle games with deep design, narrative games with high craft). The 14.99 USD vs 19.99 USD decision is real; the upper end signals confidence but reduces impulse conversion.
- *20-29.99 USD*: ambitious indie. Appropriate for games with large content (20+ hours), production scale that matches small studios, or established developers. First-time indies usually under-perform at this band because the audience expects more.
- *30+ USD*: AAA-adjacent or premium niche. Rarely the right band for first-time indies.


### Launch discounts


The Steam-standard launch discount is 10% (the platform's default and the audience expects it). Larger launch discounts (15-25%) compress the launch-week revenue per copy in exchange for higher conversion volume. Empirically, the 10% Steam-default is the right choice for most first-time indies; larger discounts feel like a hedge but usually under-perform.


### The sales calendar after launch


Steam runs multiple seasonal sales per year (Summer Sale, Winter Sale, Spring Sale, Autumn Sale, plus genre-specific sales and Steam Awards). Indie games typically participate in the seasonal sales at 25-50% off depending on age and post-launch performance. The first big sale (usually 6-12 weeks post-launch, depending on calendar) is meaningful revenue and meaningful visibility; budget the post-launch period accordingly.


### Bundles


Bundling with other indie games (publisher-organized bundles, theme bundles on Humble or Fanatical, or direct dev-to-dev bundles) is post-launch territory and is its own marketing channel. First-year bundle participation is typically modest; the option is real for the tail.


### Alex's pricing decision


For Alex's puzzle game (47 puzzles, 6-10 hours of play, polished single-mechanic design): **14.99 USD launch price, 10% launch-week discount (to 13.49 USD)**. The price matches the small-indie band; the audience for distinctive puzzle games tolerates the price point; the 10% Steam-default discount captures the wishlist conversion without compressing revenue per sale. Post-launch sale calendar: participate in the first Steam Summer Sale at 25% off (to 11.24 USD) if the launch was 8+ weeks before the sale; otherwise wait for the Autumn Sale.


The pricing decision goes into the same declaration document as the platform set (Ch3 §3.6): one line. "14.99 USD launch, 10% launch-week, 25% first Summer Sale." Re-examined only on explicit evidence (substantial under- or over-performance against expectations), not drifted.


## 13.7 What the Postcard View Doesn't Show


Demo retrospectives by indies whose demos converted well tend to describe the demo as a natural slice: "we cut the first half-hour of the game and let people play it." The casual framing matches the developer's casual telling. What is invisible in the retelling is the actual design work: the choice of which content to include and which to skip (often non-sequential, often demo-exclusive), the iteration on the signature moment, the explicit ending design with call-to-action, the demo-specific stranger testing that flagged friction points the full game did not have, the pacing tightening that the demo required and the full game did not, the polish budget concentrated on the demo's content at higher per-minute rate than the full game.


The retelling sounds like "we sliced it"; the design behind the conversion sounds like Chapter 13's structure. The gap between the two is the structural source of the slice-demo failure mode: new indies model their demos on the casual retelling and then under-convert, attributing the result to "demos are hit-or-miss" rather than to the missing conversion-product design work.


The honest reference: well-converting indie demos are almost always deliberate products. When you play one, look for the structural features — first 10 minutes establishing identity, a signature moment 5-15 minutes in, an ending with clear closure plus tease, a Wishlist call-to-action that feels earned rather than tacked on. The features are present; the developer's retelling under-describes them; the design work was real even when the retrospective makes it sound effortless.


## 13.8 Decided vs Defaulted


The Defaulted path on the demo is to cut the first 30-45 minutes of the full game, add a "buy to unlock" gate, and call it the demo. The cut happens in week -4 of pre-launch as a checklist item; the design work is minimal because the demo is treated as a slice. The slice ends mid-content with a "demo complete" splash; the signature moment may or may not be in the included slice; the polish for the demo content is whatever the polish phase produced for those minutes of the full game. The conversion rate is low (typically 1-3%); the developer attributes the low rate to market dynamics or genre fit.


The Decided path is the demo as a separate work product: 2-4 weeks of focused design (which content to include, where the signature moment lands, how the ending tees the Wishlist call-to-action), demo-specific polish to maximum levels per minute of content (Chapter 10's leverage analysis applied at higher density), demo-specific stranger testing for conversion-driving behaviors (not general demo quality), and an explicit branched build held to a higher stability bar than the development build. The conversion rate target is 5-15%; the work to reach the target is the design and polish work the Defaulted path skips.


Defaulted feels honest ("the demo is representative of the game"). Decided feels marketing-coded ("the demo is optimized for conversion"). The framing of Decided as "marketing-coded" is itself the resistance §13.X think-deeper Q1 addresses: the demo is marketing, the marketing serves the player who would love the game by helping them find it, and the conversion-optimization is service to both player and project. Defaulted under-serves both by producing a demo that under-converts and does not represent the game's strengths well; Decided does the work that produces conversion and presents the strengths the full game delivers.


## 13.X Exercises


### Concept Check


**Q1.** What is the demo's job, and why is "representativeness" the wrong design goal?


Hint
The goal shapes the design decisions.


**Answer:** The demo's job is to convert curious potential players into Wishlist additions or direct purchases. Conversion is the operative goal; everything in the design should serve it. Representativeness is the wrong goal for two reasons: (1) the demo cannot avoid shaping the player's judgment — the only question is whether it shapes it positively (conversion design) or averagely (representative design), and average is worse for conversion; (2) the demo is a brief encounter, not the playthrough. Optimizing the encounter works; pretending it is the playthrough produces a mediocre encounter that under-converts. Well-converting indie demos actually look like the conversion-optimized version.


**Q2.** What is the first-10-minutes-plus-signature-moment structure, and what does each component do?


Hint
The two components address different conversion stages.


**Answer:** The first 10 minutes establishes the game's identity (genre, tone, core mechanic, initial competence) and answers "is this for me." The signature moment is a single peak, usually 5-15 minutes in, where the player encounters the distinctive surprise (the rule shift in Alex's case). It is what the player remembers and tells others about, and it dominates the conversion decision. Together they produce ~20-25 minutes of content plus a closing tease. The first 10 minutes answers "should I keep playing this demo"; the signature moment answers "do I want more of this game." Conversion needs both.


**Q3.** Explain why the demo's ending is described as among the higher-leverage design decisions in the demo.


Hint
The ending is the closing impression.


**Answer:** Because the ending is the closing impression and dominates conversion. Memory weights the most recent experience disproportionately. A demo ending at a high point with a clean call-to-action produces a player who closes wanting more and clicks Wishlist; a demo ending mid-content with a "thank you for playing" splash leaves the player feeling interrupted and they don't Wishlist. The same content with different endings produces meaningfully different conversion rates. Right structure: climax or revelation, then a clear "more in the full game" tease, then an immediate Wishlist call-to-action. Small ending improvements shift conversion measurably.


### Application Problems


**Q1. (Spine-project)** Alex must design the demo for the puzzle game. The full game has 47 puzzles across three tiers of rule complexity. Apply the conversion-product analysis: what should the demo include, how long should it be, what is the signature moment, and how does it end?


Hint
Select content for conversion; identify the peak; design the ending for closure plus tease.


**Answer:** Demo design:


*Content selection*: 7-8 puzzles total, drawn from the early and middle of tier 2.


- Puzzles 1-5: the core onboarding from the full game (slightly tightened pacing for demo context). These establish the game's identity, the first rule-shifting demonstration, and the player's competence with tier 1 operators.
- Puzzles 6-8: skipped in the demo (they are the gentle slope between onboarding and tier 2; their full-game function is to ease the curve; the demo can afford a steeper curve because the demo player has different commitment).
- Puzzles 9-10: skipped or possibly consolidated into a single transition puzzle. The demo's transition from tier 1 to tier 2 is more aggressive than the full game's because the demo player benefits from being thrown into the surprise sooner.
- Puzzles 11-12: included as the signature-moment sequence. These introduce the tier 2 operators and produce the demo's "wait, what just happened" moment.
- A demo-exclusive ending puzzle: a final puzzle that uses tier 2 operators at slightly higher complexity than puzzle 12, designed for closure-plus-tease. The puzzle solves successfully but the closing visual hints at tier 3 (which exists in the full game but is not playable in the demo).


*Total content*: 7-8 puzzles, ~35-50 minutes of typical play.


*Signature moment*: the introduction of the tier 2 operator in puzzle 11. The moment is designed for surprise: the rule shifts in a way the player has not seen before, and the new operator opens up a design space the player begins to understand. The moment should land with maximum impact; the polish for puzzle 11 specifically should be at the demo's peak.


*Ending*: the demo-exclusive ending puzzle resolves; the rule shifts one final time, producing a visual that previews tier 3 complexity (a third operator type appears briefly in the rule display but is not actively used in the puzzle). The player solves the puzzle. The closing screen shows the player's accomplishment, then transitions to "Wishlist [Game Title] to play the full 47-puzzle adventure including third-tier mechanics." A clear Wishlist button is the call-to-action.


*Polish allocation*: the demo's content gets higher per-minute polish than the full game's middle content. Puzzles 1, 11, 12, and the ending puzzle receive maximum polish (matching Chapter 10's high-leverage 9 standards). Puzzles 2-5 receive the high polish appropriate to onboarding moments. The menu and rule display in the demo are at full-game polish levels.


*Performance and stability*: the demo build is tested on minimum-spec hardware; the crash rate target is essentially zero on tested hardware. The build is a separate artifact from the full game's development build, branched and frozen for stability.


The demo's design is a separate work product from the full game. The demo design phase is roughly 2-3 weeks of focused work (within the 12-week pre-launch polish budget) plus a stranger-test pass on the demo specifically (1-2 weeks of additional testing and integration). The conversion-rate target is the 5-15% range from §13.2 (Alex aims for the middle of the band).


**Q2.** A developer argues: "If the demo is more polished than the rest of the game, isn't that deceptive? Players who buy the full game expecting the demo's polish will be disappointed." Defend or push back.


Hint
The argument's premise is partly true. The conclusion does not follow.


**Answer:** The premise is partly true: yes, the demo's polished moments are typically more polished than the average full-game moment. This is because the demo's content is the high-leverage 10% of polish targets at maximum iteration; the full game's average is a mix of high-leverage and low-leverage polish. The premise is not new; it is consistent with the polish allocation framework from Chapter 10.


The conclusion does not follow because:


1. *The full game also has high-polish moments*: the full game's high-leverage 10% (Chapter 10) is at the same polish level as the demo's content. The demo is not artificially polished beyond the game's peak; the demo is a selection of the peak. Players who experience the demo and buy the full game will encounter the peak again (in different content) and will not be disappointed by the peak. They will encounter the full game's lower-polish moments (the long-tail items left at functional baseline), but those moments are not weighted heavily in perceived quality. The peak moments dominate; the demo's peak matches the full game's peak.


2. *The demo is a marketing artifact*: it is supposed to present the product favorably. Comparable products in other industries (movie trailers, book excerpts, software free trials) also present favorable selections, and this is widely accepted as fair marketing. The demo's selection toward strengths is not deception; it is normal commercial framing.


3. *The alternative (slice demo) produces worse outcomes*: a demo that is uniformly average loses conversion and does not improve the full-game experience. The choice is not between "polished demo + disappointed buyers" and "fair demo + accurate buyers"; it is between "polished demo + buyers who get strong moments in the full game" and "average demo + few buyers." The first is much better for everyone, including the players who buy.


4. *The full game delivers on the demo's promise*: a well-designed demo represents the game's strengths, which the full game must have because they were drawn from the full game. Buyers do experience the strengths; they also experience longer-form aspects (the full design space, multiple sessions, the longer arc) that the demo cannot show but that buyers value. The full game is not "the demo plus disappointment"; it is "the demo's strengths in more variety plus depth that the demo could not deliver."


The deceptive case the developer worries about would arise only if the demo's polish was applied to a different set of mechanics or features than the full game's strengths. If the demo's signature moment was something the full game does not include, then yes, the demo would be deceptive. The rule is to draw the demo from the full game's actual strengths, which makes the demo a real preview rather than a misleading one. The developer's worry is correct in principle (demos can deceive) but not applicable to demos designed from the game's strengths.


The "isn't this deceptive" instinct is the same instinct that produced the slice-of-game demo failure mode. Developers who are uncomfortable with conversion design tend to default to representative design, which under-converts and under-serves the project. Override the instinct: the demo is marketing; marketing presents favorably; the favorable selection is honest because it draws from the game's real strengths; the demo's job is to convert, not to be average. Trusting this is part of the indie-project ambition declaration (Chapter 3); side-project demos can be more representative if the developer prefers, with the corresponding lower conversion rates.


**Q3.** A developer plans to test the demo with strangers before launch. What specifically should the demo test focus on?


Hint
The demo's success criterion is conversion. The test should measure conversion drivers.


**Answer:** The demo test should focus on conversion-driving behaviors rather than on general demo quality.


Specifically:


*First-impression metrics*: how many testers continue past 60 seconds, 5 minutes, 10 minutes? The drop-off curve tells you where the demo loses players. If 30% drop off at 60 seconds, the first 30 seconds need work (Chapter 10's gate is failing). If 30% drop off at 8 minutes, the onboarding has a problem. The drop-off data is more important than verbal feedback about quality.


*Signature-moment landing*: does the signature moment produce the intended reaction? In Alex's case, does the tier-2-introduction at puzzle 11 produce the "wait, what just happened" surprise? The test asks the tester to describe the moment in their own words; if they spontaneously describe it as surprising or memorable, the moment is landing. If they describe it as "another puzzle," the moment is not landing and needs work.


*Ending experience*: does the demo's ending produce closure plus call-to-action engagement? Ask the tester immediately after the demo ends: did the demo feel finished? Did the closing visual suggest the full game's depth? Did the Wishlist call-to-action feel earned? The verbal report here is more reliable because the moment is recent; the behavioral data is also useful (did they click Wishlist after the demo ended? did they search for the game on Steam?).


*Stated conversion intent*: ask directly: "If you saw this demo on Steam, would you Wishlist the game? Would you buy it on release?" The verbal answer is partly noisy but is one of the few direct conversion-intent measurements available pre-launch. Aim for >50% saying yes to Wishlist; >25% saying yes to buy. These rates are not actual launch conversion (which is lower for reasons including the difference between intent and behavior), but they are calibrated to the pre-launch test.


*Friction-point identification specific to the demo*: the demo may have friction points the full game does not have (because the demo's pacing is faster, because the demo's ending is more compressed, because the demo's content selection skips some onboarding the full game has). Identify these as demo-specific issues; address them in the demo, not in the full game.


What the demo test should not focus on: full-game retention questions (the demo player does not have access to the full game; their retention is irrelevant); demo-versus-full-game comparison (the testers do not have both); the long-form game's overall quality (the demo is a different product; its quality is its own).


The demo test sample size: 5-10 strangers minimum. The conversion-intent data is noisy; small samples produce wide confidence intervals. If feasible, run paired tests with two different demo cuts to see which produces higher conversion intent; the comparison is more reliable than absolute values.


For Alex specifically, the demo test happens during the polish phase's reserve slack (Chapter 12's reserve weeks). The findings integrate into demo iteration in the final 1-2 weeks before the pre-launch period (Chapter 14) begins.


**Q4. (Self-diagnosis)** Consider your own project's demo plan (or the lack of one). Have you been thinking of the demo as a slice of the game or as a separate product? What changes if you adopt the conversion-product framing?


Hint
The framing change has cascading design implications.


**Answer:** This is a self-diagnosis. Patterns commonly seen.


If you have not yet thought about the demo: start the demo design as a separate work product, not as a "we'll figure it out near launch." The demo design phase is non-trivial (2-4 weeks plus testing); it needs to be planned into the pre-launch schedule explicitly.


If you have been thinking of the demo as the first X% of the game with a paywall: switch to conversion-product framing. Specifically: identify the signature moment your demo will showcase; structure the demo around the first-10-minutes-plus-signature-moment skeleton; design a deliberate ending with call-to-action; polish the demo's content to maximum levels; plan demo-specific stranger testing.


If you have been thinking of the demo as marketing but have not done the structural design work: the structure above provides it. Apply the components: content selection for conversion; signature moment identification; ending design for closure plus tease; polish allocation for demo content; testing for conversion intent.


The framing change cascades:


- *Content selection*: shifts from "first N puzzles" to "puzzles 1-5, plus 11-12, plus a demo-exclusive ending." The selection is deliberate, not sequential.
- *Pacing*: shifts from full-game pacing to demo-context pacing (faster onboarding, more aggressive transitions to signature moment).
- *Polish*: shifts from "polish the demo proportionally" to "polish the demo at maximum because per-minute leverage is highest."
- *Stability*: shifts from "the demo is the full game with a paywall" to "the demo is a separate branched stable build."
- *Testing*: shifts from "demo testing is a subset of game testing" to "demo testing is its own pass with conversion-intent metrics."
- *Schedule*: shifts from "we'll cut a demo from the build at launch time" to "demo design is a 2-4 week work product with its own milestone."


The framing change is significant; the work it produces is significant; the launch outcome is significant. Developers who make this change for their current project will have higher conversion rates than they would otherwise. Developers who keep the slice-demo framing will under-convert relative to potential.


A common follow-up pattern: developers who make this change in the middle of a project sometimes find that the demo design exposes design issues in the full game (the signature moment turns out to be weaker than they thought; the first 10 minutes does not establish the identity clearly). These exposures are useful; they reveal full-game problems that would have affected launch regardless. Address them as the demo work surfaces them; the demo design is partly a stress test of the full game.


### Think Deeper


**Q1.** The demo has been described as marketing, not as a sample of the game. Some developers feel uncomfortable framing their game as a product to be marketed. How should they think about this discomfort?


**Discussion:** The discomfort is real and worth taking seriously, and I have framing tools for it.


Many indies came to the field because they love games as creative works, not products; marketing language feels like a category error that diminishes the work. The framing that helps — marketing is responsibility, not crassness (Chapter 16 develops this). The demo's job is to give a potential player a fair and favourable encounter so they can decide whether to buy. The favour is fair because the strengths are real; the conversion-product framing serves the work by helping it reach the audience that will love it.


A useful reframe: the demo is a *gift*. The player gives their time; the developer gives the game's best experience for free. A Wishlist add or purchase is the player's free decision, a measurement of the gift's design, not of extraction. For developers who remain uncomfortable, the side-project declaration (Chapter 3) is a legitimate alternative — skip the demo, ship on itch.io, accept the smaller audience. Most devs report it becomes satisfying once they engage — the design problem (which moments are strongest? where is the signature? how does the ending land?) uses the same creative muscles as game design itself.


**Q2.** Consider the case of a game whose first 10 minutes is genuinely weak (a slow burn intentionally) and whose signature moment is far into the game. What is the demo for such a game?


**Discussion:** Slow-burn games require adapted demo design, but the principles still apply.


The demo cannot show the genuine first 10 minutes (it loses players at the slow burn) and cannot show the late signature moment (it requires investment the demo player has not made). Four approaches: an *accelerated demo* compresses the early game so the signature moment lands within the demo's window; a *signature-moment-only demo* skips most early content and starts the player near the moment with brief context — more work but lands cleanly; a *curated highlights demo* sequences small moments with connecting context, closer to a trailer than a slice, works for cinematic narrative games; *no demo*, with trailers, press, and word-of-mouth carrying the load (Chapter 16 returns to this).


For Alex's puzzle game this does not apply — the rule-shifting is meant to be intriguing from puzzle 1. Slow-burn games have harder demo problems but still benefit from explicit demo design; the slice-demo alternative is *worse* for them than for typical games because the slice falls on the slowest part of the curve. The principles do not change, only the implementation gets more creative.


**Q3.** Look at a recent indie demo you have played (or watched a stream of). What is its signature moment, how does it end, what is the conversion structure? What does the analysis tell you?


**Discussion:** This is applied analysis. Patterns to look for.


*Strong demos*: clear signature moment within the time budget; ending designed for closure plus call-to-action; first 10 minutes establishes identity efficiently; polish meets or exceeds full-game peak; content selection feels deliberate. *Mediocre demos* (the typical slice): the first portion of the game capped with a "demo ended" splash; any signature moment is accidental rather than designed for; ending is a cut, not a closing; polish is uniform rather than peak. *Weak demos*: cut off mid-content; signature moment is later in the game and not present; first 10 minutes is slow because it was written for committed full-game players; no call-to-action.


The exercise usually reveals that demos you remembered as strong had conversion-product properties and demos you remembered as mediocre had slice-mode properties — not coincidence; this analysis describes the properties that produce those experiences. The published indie corpus is a free training set. For Alex, play 5-10 puzzle-game demos through this lens: the exercise produces both reference points (what successful puzzle demos look like) and concrete design ideas.


## Chapter Summary


The demo is not the game. It is a separate product with a different job — convert curious potential players into Wishlist additions or direct purchases. The conversion goal shapes every design decision: length (30-90 min total, most players 15-40), content selection (skewed to strengths, weak parts hidden), signature moment (5-15 min in), designed ending with call-to-action, maximum polish per minute, minimum-spec stability.


The first-10-minutes-plus-signature-moment structure is the common skeleton: the first 10 minutes establishes identity; the signature moment is the peak players remember and what drives conversion. The ending is among the higher-leverage design decisions — closure plus tease produces conversion; "demo over" mid-content does not.


Alex designed the demo as 7-8 puzzles (puzzles 1-5, 11-12, plus a demo-exclusive ending puzzle). The signature moment is the tier-2 introduction in puzzle 11; the ending teases tier-3 complexity. Target conversion: 5-15% range. Layer III (Chapters 10-13) closes here; Layer IV moves into shipping.

© Socratopia — socratopia.app← PreviousThe Stranger-Playtest Transition: When Friends-and-Family Becomes InadequateNext →The Launch as Process, Not Event: The 30-Day Pre-Launch Period•*Alex's demo lands at 7-8 puzzles with the tier-2 signature moment around puzzle 11 and a teased ending — target conversion 5-15%. Got something in your own work that could become a demo? Want to figure out together where your signature moment should land in the first 15 minutes?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: The Launch as Process, Not Event: The 30-Day Pre-Launch Period


Alex is at month 19. The full game is done. The demo is done. The polish phase has produced a launchable product. Alex thinks of launch day as the moment the game becomes available, and is planning to "push the button" on a specific date 7 weeks from now.


This is the canonical first-time-indie failure mode. The launch is not a button-press. It is a 30-day process whose final day is the day of public availability, but whose work begins 30 days before. Indies who treat launch as a release-day event systematically underperform; indies who treat launch as a 30-day process systematically outperform. The difference is in the work done in the four weeks immediately before public availability.


Here I want to lay out that work: the 30-day pre-launch period, its structure as a four-week template, and the specific deliverables for each week. By the end, Alex will have a calendar through release day with specific actions per week.


## 14.1 Why Launch Is a Process


A launch is a process because the underlying market dynamics are processes, not events. Several mechanisms operate in the pre-launch window and require the time to operate.


*Algorithmic momentum*: Steam's algorithm rewards Wishlist accumulation and activity in the days before release. A game that arrives at release day with 5,000 Wishlists collected over the pre-launch period performs differently from a game that arrives with the same total Wishlist count concentrated on release day. The pre-launch Wishlist accumulation signals to the algorithm that the game has organic interest; the algorithm then amplifies the release-day visibility.


*Press and creator pipeline*: press writers and content creators (streamers, YouTubers) work on multi-day to multi-week lead times. A press writer who learns about your game on release day will not cover it on release day; they will cover it the following week, after launch-week momentum has already shaped the outcome. To get coverage on release day or shortly before, you need to reach the writers and creators 2-4 weeks ahead so they have time to play, review, and schedule the content.


*Audience build*: potential players who hear about your game need time to encounter it more than once. The first encounter creates awareness; the second creates familiarity; the third creates intent. A 30-day campaign produces multiple encounters for the same potential player; a release-day-only push produces a single encounter, which converts at much lower rates.


*Wishlist conversion math*: Wishlists do not equal sales. Industry data suggests Wishlist-to-sale conversion on release day is typically 10-25% (working range — varies substantially by genre, audience, and launch dynamics; see Ch1 §1.0); the remainder of Wishlists convert (or do not) over the following weeks and months at variable rates. To get useful sales on release day, you need a Wishlist count that is much higher than your sales target. The Wishlist build requires the pre-launch period.


These mechanisms are why launch is structurally a 30-day process. Treating it as a one-day event misses the work that produces the mechanisms' benefits; the launch outcome is what the algorithm, the press pipeline, the audience build, and the Wishlist count have produced.


### Common Misconception


The misconception is that good games sell themselves and the launch process is unnecessary if the game is good. The post-2020 Steam market is saturated; even very good games can ship and disappear without launch-process work because the algorithm does not surface them without the signals the pre-launch period produces. "The game is good" is necessary but not sufficient for a viable launch. The 30-day pre-launch period is the work that produces the algorithmic signal, press pipeline, audience build, and Wishlist conversion that good games need to actually reach players.


## 14.2 The Four-Week Template


The 30-day pre-launch period decomposes into four weeks, each with specific deliverables. The template is calibrated to a small solo or pair indie with limited marketing budget; larger configurations can do more of each step.


### Definition: Week -4 (Four Weeks Before Release)


The "assets and demo ready" week. Deliverables: the demo is published (the demo's release is often 30-45 days before the full game's release, but if it has not been published yet, this is the week); the Steam page is in its final form (capsule images, screenshots, trailer, descriptions all polished); the press kit is prepared and uploaded to a publicly accessible location; the email outreach lists are compiled.


### Definition: Week -3 (Three Weeks Before Release)


The "press and creators reach out" week. Deliverables: emails sent to targeted press writers and content creators with personalized notes, demo keys, and press kit links; the developer is monitoring responses and following up appropriately; the social media presence is active with daily or near-daily content.


### Definition: Week -2 (Two Weeks Before Release)


The "Wishlist push" week. Deliverables: targeted Wishlist push activities (festival demos, community engagement, possibly small paid promotion); press coverage that resulted from week -3 outreach is being published; the developer is responsive to any incoming opportunities (interviews, podcast invitations); release-week assets are prepared (release-day social posts, launch trailer, possibly a release-day blog post).


### Definition: Week -1 (One Week Before Release)


The "final QA and launch-week prep" week. Deliverables: the build is in final QA with no new features being added; the day-one patch is queued (Chapter 18); release-day activities are scheduled (social posts, community announcements, press follow-up); the developer is conserving energy because launch week is high-intensity; any small last-minute opportunities are evaluated against the energy budget.


The template is not optional add-ons; it is the default that produces viable launches. Skipping or compressing weeks reduces the launch outcome significantly. The four weeks compound: week -4's asset work feeds week -3's press outreach; week -3's outreach produces week -2's coverage; week -2's coverage builds week -1's anticipation; all four feed launch day.


## 14.3 Week -4 in Detail


The assets-and-demo-ready week is the foundation. Without solid assets at week -4, the subsequent weeks cannot do their work.


*The demo*: if the demo was not already published earlier (a common strategy is to publish the demo 60-90 days before release for extended Wishlist accumulation), week -4 is the last reasonable window to publish it. The demo needs to be live and discoverable; the Steam Next Fest (when it falls within the window) is a major Wishlist event for demos and is worth aligning with if timing allows.


*Steam page final form*: the capsule images, screenshots, trailer, and descriptions are all in their final polished form. The page should not be changing during the pre-launch period (changes are fine if needed but should be small). Chapter 15 covers the page design in detail.


*Press kit*: a press kit is a publicly accessible document or web page that contains: the game's title and key information; a short description (1-2 sentences); a longer description (1-2 paragraphs); high-resolution screenshots and key art; a logo file; the trailer link; system requirements; release date and price; contact information; the developer's brief bio. The press kit is what press writers will use if they cover your game; without it, they will use whatever they can scrape from your Steam page, which is usually worse than what you would provide yourself.


*Outreach lists*: a list of press writers and creators who might cover your game, with each contact's name, publication or channel, email or contact method, and notes on why they specifically might cover this game. The list should be 30-100 contacts for a typical solo indie; quality matters more than quantity. Contacts should be specifically relevant to the game's genre and audience; mass-emailing irrelevant contacts is worse than not emailing at all.


For Alex's puzzle game at week -4: the demo went up on Steam at month 18 (already three weeks before this week, on Steam Next Fest if available); the Steam page is in final form (Chapter 15 has the details); the press kit is at a public URL; the outreach list has 60 contacts including puzzle-game-friendly writers, indie-focused YouTubers and streamers, and puzzle-game-loving Discord communities. Alex's week -4 is mostly verification: confirm everything is in final form, run a quick playtest on the live demo build, and proceed to week -3.


## 14.4 Week -3 in Detail


The press-and-creators outreach week is the most labor-intensive marketing week of the year for many indies. The outreach is personal, not mass; effective outreach is one email at a time, with the email tailored to the specific contact.


*Email structure*: a personalized opening that shows you read the contact's recent work; a one-sentence game description; the demo link or download key; the press kit link; a clear ask (would you like a key? would you consider covering this?); a polite close. The email is short (4-6 sentences), specific (you read their recent work), and easy to act on (the key is right there or one click away).


*Personalization*: the personalization is real, not surface. Read 2-3 of the contact's recent pieces or videos; reference one specifically. Note something genuine you appreciate or notice. Show that you know who they are and what they cover. Mass-personalization (using their name plus a generic note) is recognizable and is worse than honest mass-mailing because it pretends to personalization while not delivering it.


*Volume and cadence*: send 5-15 personalized emails per day during week -3; the total over the week is 25-75 emails. The cadence is sustainable: blasting all 75 on Monday produces follow-up exhaustion; spreading them across the week allows for response handling and the personalization to remain real.


*Response handling*: when a contact responds positively, respond quickly and helpfully. When a contact responds negatively or asks for changes, accommodate where reasonable. When a contact does not respond, do not chase aggressively; a single polite follow-up after 5-7 days is appropriate; further chasing is counterproductive.


*Social media activity*: during week -3, the social media presence is active. Daily or near-daily posts about the game (development moments, demo gameplay, behind-the-scenes content, conversation with players). The activity signals that the game is alive and approaching release; absence signals the opposite.


For Alex at week -3: 60 emails over the week, 8-10 per day Monday-Friday, with the weekend off. Roughly 20-30% response rate is realistic; 10-15% positive response rate (interest in covering or playing). Social media presence: daily Twitter posts with screenshots, GIFs, or short videos of the demo; weekly longer-form posts on a developer blog or Substack if Alex has one.


## 14.5 Week -2 in Detail


The Wishlist push week is where the audience build accelerates. Multiple activities run in parallel.


*Coverage publication*: press writers and creators who agreed to cover the game in week -3 are publishing during week -2 and into release week. Each piece of coverage is a Wishlist-acquisition event; Alex is sharing the coverage on social media, thanking the writers, and engaging with the audience the coverage brings.


*Targeted Wishlist activities*: community engagement (responding to questions about the game in the Discord communities where Alex has presence), possibly small paid promotion (a modest Reddit ad or Twitter promotion targeted at puzzle-game communities), demo updates if the demo had a notable issue surfaced.


*Festival or showcase participation*: if there is a relevant indie festival, demo showcase, or scheduled event in week -2, this is the optimal time for participation. The exposure produces Wishlists at high efficiency.


*Release-week asset prep*: launch-day social posts are drafted (not yet posted); the launch trailer is finalized (if separate from the existing trailer); the launch-day Steam announcement is drafted; the release-day blog post or development log update is drafted.


*Wishlist-to-sales preparation*: a final Wishlist email goes out 1-2 days before release (Steam allows developers to send a single email blast to Wishlist-holders around release; the timing is important; the message is short and clear).


For Alex at week -2: coverage from 4-6 writers and creators is publishing; Alex is engaging with the audience each piece brings; daily social media is increasing in cadence (multiple posts per day); the Wishlist email is drafted for the day before release; the release-day social media is queued in a scheduling tool.


## 14.6 Week -1 in Detail


The final QA and launch-week prep week is about *not adding new things*. The build should be in final form. The marketing assets should be ready. The energy budget should be conserving for the high-intensity launch week.


*Final QA*: the build is being playtested by a small group (Alex plus 2-3 friends or community members) for final stability and last-mile issues. The bug list is short and specific; any bug found is evaluated against "must fix for launch" or "patch in day-one or day-two patch."


*Day-one patch preparation*: a patch is queued for release-day or day-after-release, addressing the known bugs from final QA that did not make it into the launch build. The day-one patch is normal and should be expected, not a sign of failure.


*Release-day scheduling*: social media posts are scheduled, launch announcement is queued, the Steam release announcement is set; the Wishlist email is set to go out on the appropriate day.


*Energy conservation*: Alex is sleeping more, exercising, and avoiding new commitments. Launch week is high-intensity and starts in 7 days; reserves matter. New press opportunities that arrive in week -1 are evaluated against the energy budget; many are politely deferred or accepted in low-effort form.


*Final logistics*: payment processing is verified; tax setup is confirmed; the bank account is set up for receiving Steam payouts; any business compliance issues are resolved.


For Alex at week -1: build is in final QA with 5 known small bugs queued for the day-one patch; release-day social media is scheduled; the Wishlist email is set to go out 24 hours before release; sleep is consistent; new opportunities are politely deferred unless they are clearly high-value and low-effort.


## 14.7 Release Day Itself


Release day's structure: the game becomes publicly available; the Wishlist email blast is sent; the launch social media goes live; the developer is responsive to the launch-day events (which include incoming press, player feedback, possible technical issues, community responses, the day-one patch if needed).


The first 72 hours after release are addressed in Chapter 18. For the pre-launch process, launch day is the culmination of the 30-day process; the work done in the four weeks produces the launch day's outcome. The developer's job on launch day is responsiveness to what unfolds, supported by the preparation work that is now in the past.


## 14.8 What the Postcard View Doesn't Show


Public indie discussion of launches tends to focus on the launch day itself: the sales numbers, the player reactions, the social media moments. The 30-day pre-launch period is underrepresented in postmortems; the work that produced the launch day outcome is largely invisible from the launch day perspective.


A second pattern: indies who underperform their hoped launch outcome often attribute the result to market dynamics, Steam algorithm changes, timing, audience unpredictability, or game quality. These attributions sometimes match reality and sometimes mask the underlying cause: the 30-day pre-launch process was not done, or was done at less than the full template. The launch day outcome is largely set by the pre-launch work; the launch day itself reveals what was prepared rather than producing the outcome from scratch.


A useful follow-up: when you encounter an indie launch postmortem describing surprising under-performance, ask whether the pre-launch process was done at the four-week template level. If yes, the under-performance is more likely to be game or market issues; if no, the under-performance is predicted by the missing pre-launch work and the postmortem's attributions are likely off.


The published examples of strong launches almost always include the pre-launch process at high quality, often described in detail in the developer's later content. The strong launches that look "magical" or "lucky" usually had substantial work behind them; the work is what the magic was.


## 14.9 Decided vs Defaulted


Without the 30-day template, launch collapses to a button press: minimal pre-launch work, a few press emails the week before, push the button on launch day, see what happens. The outcome is the algorithmic floor: minimal Wishlist conversion because the Wishlist count was small; minimal press coverage because the outreach was late; minimal audience because the build-up time was absent. The launch produces a small audience and is interpreted as "indie launches are hard."


The Decided path is to execute the four-week template: assets ready by week -4, press and creator outreach in week -3, Wishlist push and coverage publication in week -2, final QA and launch-week prep in week -1, responsive launch day. The outcome is calibrated to the work: Wishlist count substantially higher than Defaulted; press coverage actual rather than absent; release-day visibility from the algorithm because the pre-launch signals supported it; the launch produces a reasonable indie outcome that is calibrated to the project's actual quality.


Defaulted is the natural drift because most indies have never done this work before and underestimate it. Decided requires explicit calendar work, sustained outreach, and the discipline to execute the template even when individual steps feel awkward or unproductive. The trade is large: well-executed pre-launch periods reliably produce 3-10x better launch outcomes than missing pre-launch periods on otherwise similar games.


## 14.X Exercises


### Concept Check


**Q1.** Why is launch structurally a 30-day process rather than a one-day event?


Hint
The mechanisms operate over time.


**Answer:** Because the underlying market dynamics are processes, not events: (1) Steam's algorithm rewards pre-launch Wishlist accumulation; the same count distributed over 30 days gives a different algorithmic signal than the same count on release day. (2) Press and creator pipelines work on multi-week lead times; launch-week coverage needs outreach 2-4 weeks ahead. (3) Audience build requires multiple encounters per player to convert awareness to intent; 30 days allows that, release day allows one. (4) Wishlist-to-sale conversion is partial; meaningful launch-day sales require a Wishlist count built in advance. These can't be compressed; launch day reveals the outcome.


**Q2.** Name the four weeks of the pre-launch template and the primary deliverable of each.


Hint
The template has a clear sequence.


**Answer:** (1) Week -4 *assets and demo ready*: demo published, Steam page in final form, press kit at a public URL, outreach list compiled. (2) Week -3 *press and creators reach out*: personalized emails to 25-75 contacts, daily social activity, response handling. (3) Week -2 *Wishlist push*: coverage from week -3 is publishing; targeted Wishlist activities (community engagement, possible small paid promotion); festival participation; release-week assets drafted. (4) Week -1 *final QA and launch-week prep*: build in final QA, day-one patch queued, release-day social scheduled, developer conserving energy. Each week feeds the next; skipping any reduces the launch outcome significantly.


**Q3.** Why is personalized rather than mass press outreach the recommendation for week -3?


Hint
The response rate depends on the personalization.


**Answer:** Because press writers and creators get many indie pitches per week; the ones that get attention show genuine knowledge of the recipient's work. Personalized emails (specific references to recent pieces, genuine appreciation, a clear sense of fit) get response rates several times higher than mass mail. Fake personalization (just a name on a generic note) reads as mass and is worse than honest mass-mailing. The 5-15 personalized emails/day target is calibrated to be sustainable. Compounding: 30 personalized at 30% response yields 9 engaged leads; 300 mass at 3% yields 9 weak leads with poor follow-through.


### Application Problems


**Q1. (Spine-project)** Alex's launch is 7 weeks out (month 19, with launch at month 21). Apply the four-week template to Alex's calendar. What should Alex be doing now (week before week -4), and what changes when each week's window opens?


Hint
The current week is pre-template; the template starts in 3 weeks.


**Answer:** Alex's calendar:


*Now (3 weeks before week -4, ~4 weeks before launch month -1 begins, ~7 weeks from launch)*:


- Finalize polish work on the high-leverage 9 items (Chapter 10) that are not yet at outstanding.
- Apply final stranger-test findings integration (Chapter 12 reserve work).
- Continue demo iteration based on demo-specific stranger test data (Chapter 13).
- Begin building the outreach list (start identifying press writers, creators, communities) so it is ready for week -4.
- Begin writing the press kit drafts so they can be finalized in week -4.
- Begin drafting the Steam page final assets (Chapter 15 covers in detail; capsule images, trailer, descriptions).
- Engage in Discord and community spaces that will be relevant for week -2's Wishlist push.


*Week -4 (4 weeks before launch)*:


- Publish the demo if not already published.
- Finalize and publish the Steam page in its final form.
- Finalize the press kit and make it publicly accessible.
- Finalize the outreach list (60-80 contacts).
- Confirm release date with Steam (the release date is a specific calendar date set in the Steam developer dashboard).


*Week -3 (3 weeks before launch)*:


- Send 5-10 personalized emails per day, Monday-Friday. Total ~30-50 emails this week.
- Continue daily social media activity.
- Handle responses promptly; send keys and press kit links.
- Begin drafting release-day social media content.


*Week -2 (2 weeks before launch)*:


- Coverage from week -3 begins publishing; engage with the audience each piece brings.
- Targeted Wishlist activities: community engagement; possible small paid promotion targeted at puzzle-game audiences; demo refresh if needed.
- Schedule a presence at any relevant indie event in this window.
- Finalize release-day assets and queue them in scheduling tools.
- Send a final round of outreach to contacts who did not respond to week -3 emails (one polite follow-up per contact).


*Week -1 (1 week before launch)*:


- Final QA on the build. No new features. Bug list resolved or queued for day-one patch.
- Schedule the Wishlist email blast for 24 hours before release.
- Conserve energy; sleep consistently; exercise; reduce non-essential commitments.
- Final logistics: payment processing, tax setup, bank account verified for Steam payouts.
- Day-one patch is queued and ready to deploy.


*Release day (month 21, day 1)*:


- The game becomes publicly available.
- The Wishlist email blast went out 24 hours ago; the launch social media goes live.
- The developer responds to incoming press, player feedback, technical issues, community responses.
- The day-one patch is deployed if needed.
- Chapter 18 takes over for the first 72 hours.


The current 3-week period before week -4 is critical preparation: the outreach list and press kit must be ready when week -4 opens; the Steam page assets must be substantially complete; the polish work must be in its final phase. If any of these are not on track, the pre-launch period will compress and one of the weeks will not get its work done. Alex's current discipline is to ensure all the inputs to the template are ready when the template opens.


**Q2.** A developer is at week -2 of their launch and has received almost no response from the week -3 outreach (5 of 60 emails got positive responses). They are discouraged and considering abandoning further outreach for the remaining two weeks. Apply the four-week template and recommend.


Hint
5/60 is not exceptional but is in normal range. The framework's response is to continue work.


**Answer:** Diagnosis: a 5/60 positive response rate is roughly 8%, which is in the normal range for personalized indie outreach (typical range is 5-20% positive response). The developer's "almost no response" framing is the emotional reaction, not the empirical reality. The week -3 outreach actually produced 5 confirmed leads, which is meaningful pre-launch coverage.


Recommendation:


1. *Reframe the response rate*: 5/60 is normal. The developer's expectation was likely calibrated to optimistic scenarios (40-50% response) that do not happen in practice. Recalibrate the expectation: 5-15% positive response is the normal range; the result is on the lower end of normal but not exceptional.


2. *Focus on the 5 positive responses*: each is a real coverage opportunity. Respond promptly and helpfully; provide keys, press kit links, and any additional materials requested. Ensure the coverage actually happens by being responsive and supportive of the writer's or creator's process.


3. *Continue outreach activities in week -2*: send a polite single follow-up to the 55 contacts who did not respond. Some will respond to the follow-up (typical response rate on follow-up is 5-15% of the original non-responders, so 3-8 additional positive responses are possible). Do not chase further; one follow-up is the limit.


4. *Add Wishlist push activities specific to week -2*: community engagement in Discord and Reddit communities; small targeted paid promotion if budget allows; festival participation if available; demo refresh with any final improvements.


5. *Adjust expectations for launch outcome*: with 5-13 confirmed press contacts and Wishlist push activity, the launch outcome will be modest but real. The developer should not expect a viral hit (which is rare); they should expect a measurable indie launch with calibrated audience. The framework's prediction is consistent with this; the developer's adjusted expectation should match.


6. *Resist the urge to abandon outreach*: abandoning outreach at week -2 because week -3 was "disappointing" is the failure mode. The work that produces the launch is the work in the four weeks; cutting two of the four weeks because the first two were "below hopes" produces worse outcomes than continuing through the template. The completion of the template is what supports the launch.


7. *Capture the lessons for the next project*: a 5/60 response rate suggests the outreach list could be better targeted, the email approach could be improved, or the game's pitch could be sharper. None of these are fixable in this launch window, but they are lessons for the next project's pre-launch period. The current launch proceeds with the template as planned; the next launch can use better inputs.


Indie launch outcomes are calibrated to inputs, not to hopes. The developer who hoped for 30 responses and got 5 is experiencing the gap between hope and input quality; the gap is normal and is what the four-week template predicts. The remedy is not to give up on the template but to complete it, learn from the gap, and improve inputs for the next project. The launch will be smaller than hoped but is still a real launch; the work is what produces it.


**Q3.** A developer has a day job and limited time for pre-launch work (perhaps 10 hours per week). How should they compress the template to fit?


Hint
The template scales but does not disappear.


**Answer:** The four-week template scales but should not be skipped; the work compresses, not vanishes.


Compressed template at 10 hours per week (total 40 hours of pre-launch work):


*Week -4 (8-10 hours)*:


- Demo publish: 2 hours (assuming the demo is otherwise ready).
- Steam page finalization: 2-3 hours (most prep done earlier; this is final adjustments and publishing).
- Press kit: 2 hours.
- Outreach list: 2-3 hours (smaller list, 25-35 contacts targeted carefully).


*Week -3 (10 hours)*:


- Personalized outreach: 2 hours per day Monday-Friday, ~10 hours total. 3-5 emails per day, total 15-25 emails over the week.
- Brief social media activity: 30-45 minutes per day.


*Week -2 (10 hours)*:


- Response handling: 3-4 hours across the week.
- Community engagement: 2-3 hours.
- Release-day asset prep: 2-3 hours.
- Single follow-up to non-responders: 1-2 hours.


*Week -1 (10 hours)*:


- Final QA: 4-5 hours.
- Day-one patch prep: 2 hours.
- Release-day scheduling: 1-2 hours.
- Energy conservation: this is largely passive; do not add extra hours.


The compression cuts the outreach list to 25-35 contacts (from 60-80), reduces the outreach volume by half, and limits the social media activity to brief daily presence. The framework still operates at this scale; the launch outcome is calibrated to the smaller scale. Expect proportionally smaller results: fewer Wishlists, fewer press hits, smaller launch-day visibility.


What not to compress:


- Don't skip a week entirely (each week's work feeds the next).
- Don't sacrifice personalization for volume (10 well-personalized emails outperform 50 generic ones).
- Don't skip the day-one patch prep (the patch absorbs launch-day issues).
- Don't skip the demo publishing (the demo is among the higher-leverage marketing artifacts).


Indie launches at day-job pace are real and viable. The day-job indie's launch will be smaller than a full-time indie's launch (because the marketing input is smaller), but it will be calibrated to its inputs. The day-job indie's choice is between "compressed template at 40 hours over the pre-launch period" and "no template at 0 hours." The compressed template produces meaningfully better outcomes than no template; the trade-off is heavily in favor of doing the compressed version.


For longer-term ambition, the day-job indie should plan their pre-launch period more aggressively (perhaps taking a week of vacation immediately before launch to enable a more complete template). This is the equivalent of Alex's six-month sabbatical (Chapter 1) for the pre-launch period specifically; the time is high-leverage and worth structuring life around.


**Q4. (Self-diagnosis)** Look at your own past launches (if any) or your current pre-launch plan: did you treat launch as an event or as a process? What changes if you adopt the four-week template?


Hint
Match your past or current practice to the template.


**Answer:** This is a self-diagnosis. Patterns commonly seen.


If past launches treated launch as an event (no pre-launch work, push the button on release day): the outcomes were calibrated accordingly (typically minimal Wishlist conversion, minimal press coverage, minimal algorithmic visibility). Adopt the four-week template for the current or next launch; the outcomes will be substantially better.


If past launches included partial pre-launch work (some press outreach, some social media activity, no structured template): the outcomes were probably better than event-launches but worse than template-launches. The pattern is "knowing the work matters but not doing it systematically." Adopting the structured template adds the systematic completion; the additional work pays back in proportional outcome improvement.


If past launches followed the template substantially (asset prep, press outreach, Wishlist push, final QA): the outcomes were calibrated to the template execution. If the outcomes still seemed modest, the diagnosis is in the inputs (game quality, target audience identification, outreach list relevance), not in the template itself. The next launch's improvements come from better inputs, not from changing the template.


If this is the first launch: the four-week template gives you the structure in advance. Apply it starting at week -4 from your planned release date. The work is real; the calendar is real; the deliverables per week are real. Skipping or compressing any week produces predictable outcome reductions. The full template is the recommendation; compressed versions are valid for day-job indies but reduce outcomes proportionally.


A pattern worth flagging: developers who launch their first project without the template often interpret the modest launch outcome as evidence that "indie launches are hard" or "Steam discovery is broken." My read is that the underperformance is largely about the missing pre-launch work, not about market dynamics. The next project's launch, with the template applied, often produces substantially better outcomes on the same kind of game, which suggests the underperformance was structural to the developer's process, not structural to the market.


The four-week template is not a guarantee of strong launch outcomes (good games can still under-perform; market dynamics are real), but it is the floor for a viable launch. Below the template, launches are below the floor and underperform regardless of game quality. At the template level, launches are at the floor and are calibrated to inputs. Above the template level (with substantial budget for paid promotion, dedicated PR support, etc.) outcomes can be higher. For most indies, the template is the right target and is what produces a credible launch.


### Think Deeper


**Q1.** A 30-day pre-launch period is the recommendation. Some developers extend this to 60 or 90 days (publishing the demo earlier, beginning outreach earlier). Is the longer period better, or are there diminishing returns?


**Discussion:** There are real returns to extending, with notable diminishing returns and real costs.


Returns: longer Wishlist accumulation (roughly linear); multiple press cycles (demo, release, possibly post-launch); deeper audience familiarity through repeated encounters; room for 2-3 festivals rather than 1. Costs: a sustained 60-90 day push risks burnout in a way 30 days does not; the same audience hearing the same story for 90 days tunes out; Steam's algorithm rewards pre-launch activity but does not infinitely accumulate the signal; a longer window leaves more room for last-minute issues or competitive launches to disrupt the plan.


My synthesis: 30 days is the minimum that produces a viable launch; 45-60 days is often optimal for indies with the energy to sustain it; 90 days has diminishing returns and is only justified for larger projects or specific reasons (Next Fest timing, festival circuit, deep press relationships). For Alex the demo publishes at month 18 (~3 months out) but the structured pre-launch is only the 30 days before release — this captures extended Wishlist accumulation without the full 90-day energy cost. Extension that exhausts the developer or fatigues the audience is worse than the standard template executed well.


**Q2.** Consider the case of a launch with very few responses to press outreach. Should the developer have launched without press coverage as a primary marketing channel, and what would the alternative marketing strategy look like?


**Discussion:** Yes — launches with minimal press are a legitimate strategy today; the marketing mix has shifted in post-2020 indie discovery.


Traditional press has substantially less reach than in 2015. Most potential indie players discover games through the Steam algorithm, content creators, social media, Discord, and word of mouth. *Content creators* (streamers, YouTubers, TikTok) often outperform press because they hold direct audience relationships — one mid-tier streamer can produce more Wishlists than several articles. Outreach mechanics resemble press outreach with different lead times. *Community engagement* in Discord servers, subreddits, and forums where the target audience already lives is slow-build but compounds. *Direct social media* reaches followers at the cost of sustained content production. *Steam page optimisation* (Chapter 15) drives Wishlist accumulation independent of outreach. *Festival circuits* (Next Fest, indie festivals) concentrate exposure in short windows.


For Alex's puzzle game the mix is some press, substantial creator outreach (likely highest-leverage for puzzles), community engagement in puzzle Discords and subreddits, page optimisation, possibly Next Fest. The four-week template's "press and creators" week is intentionally about both; when press consistently produces zero responses, shift further toward creators and direct channels.


**Q3.** Reflect on the claim that good games still need the 30-day pre-launch period. Is this an indictment of the current market, an acceptance of it, or something else?


**Discussion:** The framing here is acceptance with honest engagement, not indictment.


The empirical claim is calibrated: in the post-2020 Steam market, the algorithm does not reliably surface good games without the signals pre-launch work produces. This is a fact, not an opinion. The case for indictment is real — a market that requires 30 days of marketing work for good games to be visible is not meritocratic; it favours developers with marketing time and skill over developers whose strengths lie in game-making, producing winners and losers along marketing-skill lines rather than game-quality lines. The case for acceptance is pragmatic: wishing the market were different does not help any specific indie; doing the work it requires does.


My position is closer to acceptance with the indictment held as a true but not-actionable observation. There is a small but real movement toward platforms that operate differently from Steam (itch.io, Epic, console storefronts, direct sales), worth considering for developers who want to operate outside Steam. For the majority of commercial indie projects today, Steam is dominant and the template applies. The template's job is to help developers ship into the market that exists; advocacy's job is to argue for a better one.


## Chapter Summary


Launch is a process, not an event. The 30-day pre-launch period is the work that produces the launch day outcome; launch day reveals what was prepared, not produced from scratch. The mechanisms requiring time include algorithmic Wishlist accumulation, press and creator pipelines with multi-week lead times, audience build through multiple encounters, and Wishlist-to-sale conversion math.


The four-week template: week -4 finalizes assets and demo, Steam page, press kit, outreach list; week -3 executes personalized press and creator outreach (5-15 emails per day, total 25-75); week -2 publishes coverage and pushes Wishlists; week -1 completes final QA, queues the day-one patch, and conserves energy for launch week. Each week feeds the next; skipping or compressing any reduces the launch outcome significantly.


Alex's calendar covers 7 weeks from month 19 to release at month 21, with explicit weekly deliverables. The current 3-week pre-template period completes inputs (outreach list, press kit, page assets, polish). Release day is the culmination of the template; Chapter 18 covers what happens after.

© Socratopia — socratopia.app← PreviousDemo vs Game: Your Demo Is a Different Product; Design AccordinglyNext →Steam Page as Conversion Mechanism: Among the Most Undervalued Indie Skills•*Alex's calendar spans 7 weeks with explicit weekly deliverables — release day is the template's culmination, not where the work begins. Anything you're treating as an "event" that's actually a process? Want to sketch what a four-week template would look like for it?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Steam Page as Conversion Mechanism: Among the Most Undervalued Indie Skills


A Steam page is two things at once. To the developer who built it, the page is an honest description of the game — what it is, what it offers, what to expect. To the visitor who has just arrived from a search result or a recommendation, the page is a funnel — a quick sequence of decisions about whether to click Wishlist, install the demo, or close the tab.


Most indie pages are designed as the first thing (honest description) and not the second thing (conversion funnel). This is the most undervalued gap in indie marketing, and it is the structural cause of much of the under-performance of otherwise good indie games. The page does its real work whether or not the developer designed it that way; the only question is whether the design serves that work.


Alex is in week -4 of the pre-launch period. The Steam page draft has been on the developer dashboard for weeks; today is the day it goes to final. The current draft is the canonical first-time-indie page: title in a clean typeface on a gradient background; four screenshots from the early, middle, and late game; a 90-second feature walkthrough trailer; a short description ("A puzzle game where the rules change as you solve") and three paragraphs of fair-minded long description. The page is well-intentioned. It is also low-converting. Why, and what to do instead, is what I want to work through below.


## 15.1 What the Steam Page Actually Does


The Steam page is the destination for almost every visitor who is about to decide whether to engage with the game. Steam search results land here. Press articles link here. Creator videos link here. Social media posts link here. The page is where the conversion decision happens.


The conversion the page is funneling toward is the Wishlist click (pre-launch) or the buy button (at and after launch). Everything on the page should serve this conversion. The page's information density, layout, asset order, and copy choices all affect how many of the page's visitors click the conversion button.


### Definition: The Steam Page as Conversion Funnel


The *Steam page conversion funnel* is the sequence of visitor engagement steps from arrival at the page to the conversion action (Wishlist or buy). The funnel decomposes into stages: arrival, capsule and short description glance, trailer view, screenshot scroll, long description read, conversion action or abandonment. Each stage has a drop-off rate; well-designed pages have lower drop-off at each stage; the multiplied effect of better drop-off rates compounds across stages, producing meaningfully higher conversion.


### Common Misconception


The misconception is that the Steam page is a description that should be accurate and complete. It is a description *and* a conversion funnel, and the conversion role dominates. An accurate, complete, low-converting page under-serves the project — accuracy and completeness do not produce Wishlists. The page must be both accurate (the game delivers what the page promises) and conversion-optimized (the page drives Wishlists). Treating completeness as the primary goal is the structural source of low-converting indie pages.


## 15.2 The Four Leverage Points


The Steam page has four leverage points that disproportionately drive conversion. Polish budget should concentrate here.


*Leverage Point 1 — Capsule image*: this is what visitors see in Steam search results, in the algorithm's recommendation feeds, in social media link previews. The capsule is often the only thing a visitor sees before deciding whether to click the page. A strong capsule (visually distinctive, communicates the game's identity in 1-2 seconds, readable at small sizes) produces high click-through. A weak capsule (generic typography on a background, hard to read at small sizes, indistinguishable from other indie games) produces low click-through.


*Leverage Point 2 — Short description*: the one-sentence pitch displayed prominently on the page and in Steam search. The short description is what visitors read in 2-3 seconds; it has to communicate the game's identity and core appeal succinctly. A strong short description has a specific hook and a clear genre signal. A weak short description is vague or generic and does not differentiate.


*Leverage Point 3 — Screenshots and trailer first 6 seconds*: visitors who clicked through the capsule and read the short description now look at screenshots and watch the trailer. Steam plays the trailer's first 6 seconds automatically with sound; this is the visitor's first deep experience of the game. A strong first 6 seconds (immediately readable, distinctive, hooks attention) holds the visitor for the rest of the trailer. A weak first 6 seconds (generic, slow opening, takes time to establish) loses the visitor in the autoplay.


*Leverage Point 4 — Long description structure*: visitors who watched the trailer and scrolled through screenshots may read the long description. The long description should not be a comprehensive feature list; it should reinforce the conversion case and provide just enough additional information to support the Wishlist decision. Well-structured long descriptions are short, lead with the strongest selling point, and end with a clear next step. Poorly structured long descriptions are long, lead with bullet point feature lists, and end with thanks-for-reading.


These four points get most of the polish budget for the page. Other elements (system requirements, tags, the about-the-developer section) are functional rather than leverage; they need to be present and accurate but do not need to be optimized for conversion specifically.


## 15.3 The Capsule Image


The capsule is among the highest-leverage images in the entire project. It appears in every search result, every recommendation, every link preview, every store-page header. Players see the capsule many times more than they see any specific in-game asset.


The capsule's job in 1-2 seconds:


- Communicate the game's genre and tone visually.
- Be visually distinctive (differs from competing indie capsules in the same genre).
- Be readable at small sizes (Steam search results show capsules at small resolution; if the title is not readable at that size, the capsule fails its job).


Common capsule failures:


- *Title typography on a gradient background*: this is the indie default capsule. It is functional but indistinguishable. Visitors do not pause on it; the click-through rate is low.
- *Detailed scene with small title*: the title is hard to read at small sizes; the capsule communicates as a screenshot rather than as a brand.
- *Too many elements*: a capsule with the title, a character, an environmental detail, and a small icon has too much visual information; the visitor's eye does not know where to land.
- *Off-genre look*: a capsule that looks like a different genre than the game (a puzzle game with an action-style capsule) attracts wrong visitors who bounce; the conversion rate appears low even when in-genre conversion would be high.


What works for capsules:


- *Single strong visual element*: one character, one symbol, one striking visual that communicates the game's identity.
- *Distinctive color palette*: a recognizable color choice that differentiates the capsule from competing capsules.
- *Bold readable title*: the title is large and high-contrast against its background; readable at thumbnail size.
- *Genre-clear visual language*: the visual style communicates genre at a glance (puzzle, horror, action, etc.).


For Alex's puzzle game, a strong capsule design might be: a single puzzle from the game's signature moment (puzzle 11 with the rule-shift visualized) rendered in clean stylized form, with the game's title in distinctive typography in the upper area. The visual element is the rule-shift; the title is readable; the color palette is the game's distinctive palette. The capsule communicates "puzzle game with rule-shifting" in 1-2 seconds.


Capsule design is often worth contracting to a professional artist with capsule-design experience. The cost is bounded (a few hundred USD typically); the leverage is large; the return on investment is favorable for most indie projects.


Alex's first attempt was the wrong call. The 300-500 USD capsule contract felt like a lot of money against a tight budget, and Alex's instinct was to do the capsule in-house first — "if the result is good enough, I save the contract cost; if it isn't, I can always contract later." Alex spent four evenings on the in-house capsule: title typography on a gradient, with a small rule-shift element overlaid. The result looked reasonable in isolation. When Alex showed it to stranger testers as part of the demo-test cycle (Chapter 12), the response was a polite "fine, looks indie" — not the strong impression a capsule needs to do its work in Steam search results.


Alex re-evaluated against the leverage analysis. The in-house capsule was at *acceptable* (Chapter 10's middle band) on a leverage point that needed *outstanding*. The 4 evenings of in-house work were sunk; the contract was still required; the contract budget was the original 300-500 USD plus the implicit cost of the delay (the page goes to final form 2-3 weeks later than planned, compressing the pre-launch period). Alex contracted the capsule at month 18, briefed with the rule-shift signature visual and the title typography. The contracted capsule landed in iteration 2; stranger response to the new capsule was meaningfully stronger than to the in-house version.


The lesson is the recognizable edge case: when a leverage point is high (the capsule gates the entire Steam page) and the in-house alternative is calibrated to the developer's own taste (rather than to the stranger calibration the page needs), the contracting decision is not "save money if I can" but "buy outstanding work on the leverage points where outstanding actually matters." Alex's instinct to save the contract cost was rational from a budget-line perspective and wrong from a leverage perspective; the recommendation to contract is calibrated to this exact case.


## 15.4 The Short Description


The short description appears next to the capsule and in many search and recommendation contexts. It is read in 2-3 seconds and must do its work in that window.


Strong short descriptions have features:


- *Specific genre signal*: not "a unique game" but "a puzzle game" or "a roguelike deckbuilder" or "a 2D platformer." The specificity helps visitors decide if it is for them.
- *Specific hook*: not "with innovative mechanics" but "where the rules change as you solve" or "with permadeath stakes" or "built for keyboard speedruns." The specific hook differentiates from genre peers.
- *Compact phrasing*: 8-15 words is the sweet spot. Shorter than 8 words usually does not say enough; longer than 15 reads as long-form and competes for attention with the long description.


Weak short descriptions:


- "An innovative puzzle game with unique mechanics that will challenge your thinking" — generic adjectives, no specific hook, says nothing the visitor cannot infer from the capsule and screenshots.
- "Solve puzzles in a beautifully crafted world" — too short on specifics; "puzzles" and "beautifully crafted world" are baseline expectations.
- "A roguelike deckbuilder set in a circus-themed world with permadeath, branching storylines, three playable characters, and a unique rule-shifting puzzle mechanic" — too long; reads as feature list rather than hook; competes with the long description.


For Alex's puzzle game, candidate short descriptions:


- "A puzzle game where every puzzle teaches the next puzzle a new rule." (15 words; specific genre + specific hook)
- "Forty-seven puzzles. The rules shift as you solve." (8 words; specific quantity + specific mechanic; punchy.)
- "Each puzzle changes the rules of the next." (8 words; very compact; clear mechanic.)


Alex's choice should be tested with stranger feedback during the demo testing window; the short description that produces the strongest "I want to know more" reaction is the one to use.


## 15.5 The Trailer (First 6 Seconds)


The trailer is the most-watched piece of game content for many potential players. Steam auto-plays the trailer with sound when visitors land on the page. The first 6 seconds is the auto-play window; visitors decide whether to continue watching or close the page based on these 6 seconds.


Strong first 6 seconds:


- *Immediate visual recognition*: the first frame is recognizable as the game; no logo card; no production company splash.
- *Immediate gameplay*: the player sees the game being played within the first 1-2 seconds.
- *Hook moment*: the signature visual moment (Alex's rule-shift, for example) appears within the first 4-5 seconds.
- *Audio anchor*: a memorable audio cue (music, key sound effect) is established in the first 1-2 seconds.


Weak first 6 seconds:


- *Logo card opening*: 2-3 seconds of "Developer Studio Presents" before any gameplay. Visitors lose interest before the gameplay starts.
- *Slow burn opening*: ambient environment without gameplay for the first 4-5 seconds. Loses visitors to other tabs.
- *Generic gameplay opening*: gameplay that does not visually distinguish the game from competitors. Visitors see "another puzzle game" and bounce.
- *No audio anchor*: silence or generic music in the first seconds; nothing for the visitor's brain to register.


For Alex's puzzle game, a strong trailer opening: open on puzzle 1 mid-solve, with the rule-shift triggering at second 2; clear visual of the rule changing at second 3; the player's solution at second 5; a brief beat at second 6. The 6 seconds communicate "puzzle game with rule-shifting" through gameplay rather than through text or logos.


The trailer beyond the first 6 seconds also matters but is much less leveraged; players who continue past 6 seconds usually continue to the end. The 6 seconds are where most of the trailer's leverage sits.


## 15.6 Screenshots


Screenshots are the visitor's deeper visual exploration of the game. Steam typically displays 4-6 screenshots prominently; visitors scroll through them after the trailer. Screenshots should:


*Show the game's core action*: at least 2-3 screenshots show the main gameplay clearly. The visitor should understand what playing the game looks like.


*Show the signature moment*: at least one screenshot is the game's most distinctive visual. For Alex, the rule-shift moment.


*Show variety*: the screenshots cover different game contexts (different puzzles, different visual moods, different player situations) so the game looks like it has variety beyond a single image.


*Be high-quality*: each screenshot is well-composed, clean of UI clutter (unless the UI is part of the visual story), and visually striking. Screenshots that look like development captures (with debug overlays, partial UI, placeholder art visible) hurt the page.


For Alex's screenshots: puzzle 1 with clear core mechanic; puzzle 11 with the rule-shift; puzzle 47 (late-game complexity) showing the design space; the hint system in action (showing depth); the main menu (showing visual identity). Five screenshots, each high-quality, each contributing distinct information.


## 15.7 The Long Description


The long description is the page's text-heavy section, below the trailer and screenshots. Most visitors read part of it; some read all of it; some skip it entirely. The long description should:


*Lead with the strongest selling point*: the first paragraph repeats and expands on the short description's hook. The first sentence is the most-read; it should be the most compelling.


*Use specific concrete language*: "Forty-seven puzzles built around a single mechanic: the rules change as you solve" beats "many puzzles with a unique mechanic."


*Be scannable*: short paragraphs (2-3 sentences each); occasional bold for key phrases; possibly small section headers. Walls of text fail to be read.


*End with a clear next step*: not "thank you for reading" but "Wishlist to play the full game at launch" or "Try the demo above." The end of the long description is the visitor's last point of friction before the conversion action; it should support the action.


*Avoid feature-list dumping*: long bullet-point lists of features without context do not convert; they communicate insecurity (the developer is listing everything in hope something lands) rather than confidence (the developer knows what matters).


For Alex's long description: ~250 words; opens with the rule-shift mechanic; explains the 47-puzzle design space; mentions the second-tier and third-tier complexity briefly; ends with "Try the demo above and add to Wishlist to play the full game at launch." The description is short, specific, and conversion-pointed.


The work invested in the page — perhaps 2-4 weeks of distributed effort during the polish phase, including capsule contracting if applicable — pays back in launch outcomes that scale with the conversion rate. Touching each element once helps, but most of the gain comes from iterating the four leverage points together. The work investment difference between Defaulted (information-document page, quick week -4 task) and Decided (conversion-funnel page, multi-week design project) is real; the conversion outcome difference (target 4-10% Wishlist conversion vs indie default low single digits) is large.


## 15.8 Localization Considerations


The Steam page can be displayed in multiple languages and the game itself can ship with multiple language tracks. Both decisions affect the project's reach in the current global Steam audience in ways that are common to leave undecided and then regret near launch. This section names the localization question briefly so it gets a deliberate answer.


### The audience math


Steam's largest non-English audiences in the current period, by approximate share of indie game traffic: Simplified Chinese (zh-Hans), Spanish (Latin American and European), German, Russian, Japanese, Korean, Brazilian Portuguese, French. The relative weighting differs by genre and shifts year to year; check Steam's regional sales data for games in your genre when calibrating, and see Ch1 §1.0 for the broader numbers caveat.


Empirically, adding the top 2-3 languages to a Steam page and a game with even modest text content increases Wishlist accumulation and sales by roughly 20-50% over English-only, depending on the genre. The lift compounds with sales-tail revenue over the project's lifetime. Localization is therefore one of the higher-leverage marketing investments available, and is under-invested in by first-time indies who treat it as a post-launch concern.


### What to localize


Three tiers:


- *Steam page only*: the page descriptions, capsule text (if any), short and long descriptions, screenshot captions. Cheapest tier; modest lift; appropriate for games with minimal in-game text.
- *Steam page + in-game UI and menu strings*: the page plus the in-game text the player encounters in menus, options, achievement names, and short instructions. Moderate cost; substantial lift; appropriate for most indie games.
- *Steam page + UI + narrative / dialogue content*: full localization including any story text, tutorial content, character dialogue. Expensive but transformative for narrative games. For mechanic-driven games, often unnecessary at this depth.


### How to source localization


- *Professional translation agencies*: 0.08-0.20 USD per source word depending on language and tier. High quality, fast turnaround, predictable.
- *Freelance translators*: 0.04-0.12 USD per source word; quality varies; relationship-building required. Cheaper than agencies but more management.
- *Community translation*: free or honorarium; indie communities sometimes coordinate fan translations. Quality is variable; can be excellent or poor. Useful for less-common languages but should not be the only QA.
- *Machine translation + human review*: machine translation (DeepL, GPT) followed by a human reviewer for fluency and game-context. Lower cost than full human translation; quality acceptable for many indie games, especially for UI and short descriptions. The risk is shipping rough machine translation that embarrasses the developer in the localized markets — the human review step is not optional.


### When to localize


Before launch (so the localized Steam page accumulates Wishlists in the relevant markets pre-launch) is meaningfully better than after launch. The work is typically scheduled in the polish phase: source-text freeze in week -8 to -6 from launch (Chapter 14 calendar), translation work in weeks -6 to -3, QA and integration in weeks -3 to -1. Last-minute localization (week -1 or post-launch) is possible but loses the pre-launch Wishlist accumulation benefit.


### Alex's localization decision


For Alex's puzzle game (low text volume — menu strings, achievement names, hint text totaling ~3,000 source words): **Simplified Chinese, Spanish (Latin American), German at launch**. Total estimated cost: ~3,000 words × 3 languages × ~0.10 USD/word = ~900 USD, plus 200 USD reserve for QA. This 1,100 USD is **on top of** the 2,000 USD initial contractor budget from Ch4 §4.6 (which covered music, capsule, and SFX); Alex's sabbatical-period savings include the buffer that absorbs this later addition, bringing total contractor spend across the project to approximately 3,100 USD. Japanese and Korean are deferred to a post-launch evaluation: if first-month sales suggest meaningful Chinese audience interest, the case for adding Japanese improves; if not, the deferral was right.


Readers with tighter budgets who cannot expand beyond the initial 2,000 USD should treat the localization decision as a re-allocation rather than an addition: drop one language (start with one — Simplified Chinese is typically the highest-leverage single addition), use machine-translation-plus-human-review at half the agency rate to fit the budget, or defer all localization to a post-launch decision conditioned on launch revenue. The framework respects all three calibrations; the honest move is to declare the localization budget at the same time as the other contractor lines, not to discover it as a surprise in month 15.


The localization declaration goes into the project's declaration document with the platform set (Ch3 §3.6) and pricing (Ch13 §13.6): one line listing the launch languages and the deferred candidates. Re-examined on explicit evidence, not drifted.


## 15.9 What the Postcard View Doesn't Show


The Steam pages you encounter as "professionally designed" — the ones whose capsule reads clearly at thumbnail, whose short description lands the hook in 12 words, whose trailer opens on gameplay with the signature moment by second 4 — almost always have a multi-iteration history that is invisible in the final form. The capsule was contracted (or self-designed across 5-10 variants tested against strangers); the short description was tested against 3-5 candidates with a Discord audience; the trailer was edited 4-6 times with the first 6 seconds re-cut against feedback; the long description was rewritten 2-3 times to lead with the strongest selling point. The page that looks effortless took 2-4 weeks of distributed work plus active iteration based on data.


The retrospective indie content rarely names this. "We put the page together over a few weeks" is the typical telling. The accurate telling would name the contractor, the test cycles, the discarded variants, the specific stranger feedback that flagged the original capsule as forgettable. The casual retelling lets new indies model their pages on a process that does not match what produced the result they see, which reproduces the document-not-funnel failure mode in the next cohort of pages.


The honest reference: when a Steam page strikes you as well-designed, assume the developer iterated against feedback at every leverage point. The work produced the page; the page does not produce itself. Your page deserves the same iteration, and producing a strong page in 2-3 days is the failure mode, not the efficient version.


## 15.10 Decided vs Defaulted


The Defaulted path on the Steam page is to treat it as a checklist item in week -4. The developer fills in the required fields (capsule with title-on-gradient, four screenshots, 90-second walkthrough trailer, three paragraphs of accurate description), publishes the page, and considers the work complete. The page is technically accurate. It is also low-converting (typically 1-3% Wishlist-rate); the conversion gap is invisible to the developer because the alternative (a high-converting page) is not visible for comparison.


The Decided path is the page as a 2-4 week design project with conversion as the explicit goal. The capsule is contracted or self-designed across 5-10 tested variants. The short description is iterated with stranger feedback to find the strongest hook in 8-15 words. The trailer's first 6 seconds is recut against autoplay-context evaluation (does the gameplay land before the visitor closes the tab). The long description is rewritten to lead with the strongest selling point and end with a clear call-to-action. Each leverage point gets the iteration the leverage justifies; the page accumulates conversion power across the iterations.


Defaulted is what happens because the page feels like marketing infrastructure rather than creative work; the developer's creative attention goes to the game; the page gets the residual attention. Decided treats the page as part of the project's creative output — the visual identity, the writing voice, the trailer pacing are all design decisions that affect the player's experience of the project. The launch outcome reveals the difference: Decided pages convert at 4-10%; Defaulted pages convert at 1-3%; the multiplier compounds across the project's total page visits to produce meaningfully different lifetime Wishlist accumulation.


## 15.X Exercises


### Concept Check


**Q1.** Name the four leverage points of the Steam page and one specific design recommendation for each.


Hint
The leverage points each have a primary function.


**Answer:** (1) *Capsule image*: single strong visual with bold readable title, thumbnail-readable, communicates genre and tone in 1-2 seconds. Contract to a professional artist. (2) *Short description*: 8-15 words with specific genre signal and hook. Test 2-3 candidates with strangers; pick the strongest "want to know more" reaction. (3) *Trailer first 6 seconds*: immediate gameplay (no logo card), signature visual within 4-5 seconds, audio anchor in 1-2 seconds. Design it as its own unit. (4) *Long description*: lead with strongest selling point, concrete language, scannable paragraphs, clear Wishlist CTA. Avoid bullet-point feature dumps — selling, not cataloging.


**Q2.** Why is the trailer's first 6 seconds more important than the rest of the trailer?


Hint
Steam's autoplay behavior matters.


**Answer:** Because Steam auto-plays the trailer with sound when visitors land; the first 6 seconds is the auto-play window during which visitors decide to keep watching or close. Those who pass 6 seconds usually watch most of the trailer; those who close early never see the rest. The first 6 seconds is a gate that determines whether the rest reaches the visitor. Chapter 10's leverage analysis applies — the gate is high-leverage because it controls whether subsequent polish is visible. Concentrate design effort there; the rest should be high-quality but doesn't need the same per-second attention.


**Q3.** What is the conversion-funnel framing of the Steam page, and why is it more useful than the information-document framing?


Hint
The framings produce different design decisions.


**Answer:** The conversion-funnel framing treats the page as a sequence of engagement steps from visitor arrival to conversion (Wishlist or buy), with drop-off at each step; each element is designed to keep visitors advancing. The information-document framing treats the page as a complete accurate description, measured by accuracy and completeness. The funnel prioritizes the four leverage points and accepts incomplete information elsewhere; the document spreads attention evenly and isn't conversion-optimized. The funnel wins because the page's actual job is to drive Wishlists and buys; the document framing under-converts even when complete. The page must be both accurate and conversion-optimized.


### Application Problems


**Q1. (Spine-project)** Alex's current Steam page (described in §15.0) has the four typical-indie weaknesses: title-on-gradient capsule, generic short description, logo-opening trailer, three-paragraph descriptive long description. What specifically should Alex change before the page goes to final form in week -4?


Hint
Each leverage point needs specific work.


**Answer:** Work each leverage point:


*Capsule*: replace the title-on-gradient with a designed capsule. Options: (a) contract a capsule artist for ~300-500 USD with a brief specifying the puzzle game's signature visual (rule-shift moment), the title typography, and the color palette; turnaround 5-10 days. (b) If contracting is not possible, redesign in-house with focus on a single visual element (a stylized rule-shift visualization) plus bold readable title. The contract route is recommended; the leverage is high and the cost is bounded.


*Short description*: replace "A puzzle game where the rules change as you solve" with a tested variant. Run 3-5 candidates by 5-10 stranger testers and pick the strongest. Candidates: "A puzzle game where every puzzle teaches the next a new rule" (specific hook, 15 words); "Forty-seven puzzles. The rules shift as you solve" (compact, punchy, 8 words); "Each puzzle changes the rules of the next" (very compact, 8 words). Test, pick the winner.


*Trailer*: replace the logo-opening 90-second walkthrough with a new edit. Open on puzzle 1 mid-solve (frame 1, no logo); rule-shift at second 2; new rule visible at second 3; player's solution at second 5; brief satisfying beat at second 6. The 90-second trailer can continue showing variety after the 6-second opening, but the opening 6 seconds is the design focus. Edit time: 1-3 days depending on the editor's experience; possibly contract if Alex's editing is not at the level needed.


*Long description*: rewrite the three paragraphs. First paragraph leads with the rule-shift mechanic specifically and the 47-puzzle design space; second paragraph briefly describes the tier-2 and tier-3 complexity; third paragraph ends with "Try the demo above and add to Wishlist to play the full game at launch." Total length: 200-300 words. Remove any feature-list bullet points; the description sells, it does not catalog. Rewrite time: 0.5-1 day with iteration.


Additional: screenshots are reviewed for variety, quality, and the inclusion of the signature moment; the 4-6 screenshots show puzzle 1, puzzle 11 (rule-shift moment), puzzle 47 (late-game complexity), the hint system in action, the main menu. Replace any screenshots that do not contribute distinct information or that look like development captures.


Time budget for all changes: roughly 1-2 weeks of total work, distributed across the polish phase. If the capsule is contracted, the work happens in parallel with other polish; Alex's involvement is in briefing and reviewing. The page goes to final form in week -4 with the funnel-optimized design ready for launch.


**Q2.** A developer reports that their Steam page conversion rate (Wishlist clicks per page visit) is 1%. Industry data suggests well-designed indie Steam pages achieve 4-10% conversion. What is the likely diagnosis and what should the developer do?


Hint
The gap is large; multiple leverage points are probably weak.


**Answer:** Diagnosis: a 1% conversion rate is well below the well-designed indie range and suggests multiple leverage points are weak rather than just one. Single-element weaknesses typically reduce conversion to 2-3%; multi-element weaknesses produce the 1% range.


Recommendation:


1. *Audit each of the four leverage points*: independently evaluate the capsule, short description, trailer first 6 seconds, and long description against the standards above. Identify each weak point specifically.


2. *Prioritize the gate elements*: the capsule and the trailer first 6 seconds are the gates; if they are weak, visitors do not reach the rest of the page. Address these first. The capsule especially: if it is title-on-gradient or otherwise generic, contract a professional capsule design; the bounded cost has high leverage.


3. *Run stranger feedback on each element*: show 5-10 strangers the capsule alone and ask their reaction; show the short description; show the trailer first 6 seconds; show the long description. Identify which elements specifically fail to engage. The strangers should not be told about the game; their reactions are calibrated to cold visitor reaction, which is the relevant calibration.


4. *Iterate based on findings*: redesign weak elements; A/B test if Steam allows (some forms of testing are possible through dashboard settings); accept that some elements may need multiple iterations.


5. *Expect cumulative improvement*: each element improvement contributes some conversion gain; the gains compound. A 1% to 4% improvement is usually achievable with focused work on all four leverage points. A 1% to 10% improvement requires excellent execution on all four plus possibly some additional optimization (testimonials in long description, animated capsule on Steam Deck, etc.).


6. *Schedule the work*: if the developer is mid-project, this is polish-phase work and is high-leverage. If they are pre-launch or post-launch, the work is ongoing optimization. Either way, the work is worth the investment because the conversion-rate gain multiplies across all visitors for the project's lifetime.


A 1% conversion rate is not unusual for first-time indies who designed the page as an information document. The 4-10% range is achievable but requires explicit funnel design. The work to move from 1% to 4-10% is a several-week project; the return on investment is large because every percentage point of conversion gain multiplies across the project's total page visits, which can be tens of thousands or more over the project's lifetime.


**Q3.** A developer argues: "The capsule contracting cost (300-500 USD) is too expensive for my indie budget." Is the cost justified, and what is the alternative?


Hint
Compare the cost to the conversion-rate impact.


**Answer:** The justification depends on the conversion-rate math.


The cost-benefit: a 300-500 USD capsule investment produces, in typical cases, a capsule that is meaningfully more effective than a self-designed title-on-gradient. The conversion-rate impact varies but is often 1-2 percentage points improvement (e.g., from 2% to 3-4%). For a project with even modest visibility (say, 50,000 page visits over its lifetime), a 1 percentage point conversion improvement is 500 additional Wishlists, which translate to roughly 50-150 additional sales (at typical Wishlist-to-sale conversion). At a sale price of 10-20 USD, that is 500-3000 USD in additional revenue, which exceeds the capsule investment by 1-6x for a single-percentage-point gain.


So the cost is typically justified by even conservative assumptions. The developer's "too expensive" framing is calibrated to the cash outlay (300-500 USD looks like a lot of indie money) rather than to the expected return (which is favorable by typical estimates).


Alternative if contracting is genuinely infeasible:


- *Self-design with focus*: dedicate 1-2 weeks of design work to the capsule alone, not as a side task. Study 20-50 well-designed indie capsules (the published indie capsules from successful games are a free training corpus); identify common patterns; produce 5-10 variants; test with stranger feedback; pick the winner. The result is usually weaker than a contracted capsule but is meaningfully better than the default title-on-gradient.


- *Trade for capsule work*: if the developer has skills another indie wants (programming, audio, etc.), trade for capsule work. Some artists are willing to trade for indie projects.


- *Crowdfunded or grant-funded capsule*: small indie grants or community funds sometimes cover marketing essentials including capsule design. The application work is non-trivial but is a valid alternative.


- *Slightly less designed capsule with stronger other leverage points*: if the capsule must remain self-designed and is only moderately strong, compensate by making the short description, trailer first 6 seconds, and long description outstanding. The compound effect can partially offset a weaker capsule.


The budget framing "I can't afford the capsule contract" should be evaluated against the budget framing "what does my launch outcome depend on." If the answer is "the launch outcome depends on the Steam page conversion rate, and the capsule is a major lever," the capsule contract is among the higher-priority budget items in the project. The developer's intuition about what is "too expensive" is sometimes calibrated to non-leveraged expenses and is not the right calibration for high-leverage marketing investments.


For developers with genuine resource constraints (the 500 USD truly is unaffordable), the self-design alternative is viable; the result is somewhat lower conversion but is still meaningfully better than no funnel design at all.


**Q4. (Self-diagnosis)** Look at your current or planned Steam page (or an analogous storefront page if not on Steam): evaluate each of the four leverage points against the standards above. What are your weaknesses, and what is the priority order for fixing them?


Hint
Be specific about each element.


**Answer:** This is a self-diagnosis specific to your page. Apply the standards above:


*Capsule*:


- Is it visually distinctive at thumbnail size? Specifically: does the title read clearly at small sizes? Is the visual element single and strong rather than multiple and busy? Does the color palette differentiate from competing capsules?
- Common weakness: title-on-gradient or feature-dense compositions. Priority: if the capsule is generic, this is usually the highest-priority fix.


*Short description*:


- Does it have specific genre signal and specific hook? Is it 8-15 words? Does it differentiate from peer games in the genre?
- Common weakness: vague adjectives ("innovative," "unique," "beautifully crafted") without specifics; over-length. Priority: medium-high; the short description is read in 2-3 seconds and is a real gate.


*Trailer first 6 seconds*:


- Does the first frame show gameplay rather than a logo card? Does the signature moment appear within seconds 4-5? Is there an audio anchor in the first 1-2 seconds?
- Common weakness: logo card opening; slow gameplay establishment. Priority: high; this is a gate similar to the capsule.


*Long description*:


- Does it lead with the strongest selling point? Is it scannable (short paragraphs)? Does it end with a clear next step?
- Common weakness: feature-list bullet points without context; meandering structure; thanks-for-reading endings. Priority: medium; the long description is read by a subset of visitors but matters for those who reach it.


The priority order is usually: capsule first (if weak), trailer first 6 seconds second (if weak), short description third, long description fourth. The order reflects the gate structure: capsule and trailer first 6 seconds are the early gates; short description supports the gate decisions; long description supports the conversion decision for visitors who have engaged.


After identifying weaknesses, schedule the work: 1-3 weeks of distributed effort across the polish phase is a reasonable budget. Each leverage point is iterated with stranger feedback if possible. The iterative work is not one-shot; multiple variants tested against strangers produces stronger results than single best-effort designs.


The pattern worth flagging: many developers' self-evaluation underestimates the weakness of their current pages because they have absorbed the page over months and cannot encounter it fresh. Stranger feedback on each element is the most reliable evaluation source. Friends and family will say the page looks good; strangers will say what specifically pulls them in or pushes them away. Using stranger testing for the page is consistent with Chapter 12's stranger-testing recommendations for the game itself.


### Think Deeper


**Q1.** I recommend contracting capsule design to professional artists for many indie projects. Is this advice applicable to all indies, or are there cases where in-house capsule design is structurally better?


**Discussion:** The advice applies to most indie projects, with real exceptions.


Most indie devs are programmers, designers, or generalists; capsule design is a specialist skill that takes years to develop. A specialist artist produces better capsules than a generalist in less time, the bounded cost (a few hundred USD) is small against project total cost and small against the conversion-rate impact. The investment math is favourable. Cases for in-house: developers who *are* designers or illustrators by background (their time cost replaces the financial cost competitively); games with highly idiosyncratic visual styles that a contractor would not match on the first pass; projects whose margins genuinely cannot absorb 300-500 USD.


For most indies — not specialist designers, transferable visual identity, budget absorbs the cost — contracting wins. The brief matters: genre and tone, 5-10 reference capsules with the desired qualities, the game's signature visual moment with high-quality reference, established title typography, colour palette, dimensions and platform requirements. Brief preparation runs 1-2 days, contracting 5-10 days, review and iteration 2-3 days — 2-3 weeks elapsed, 3-5 days of developer effort. Rushing produces worse results. Contracting is a tool, not a default; it is the right call for most cases because most indies benefit.


**Q2.** Consider the four leverage points: are they equally leveraged, or does one stand out as more important than the others?


**Discussion:** The capsule is usually highest-leverage for most indies, but the relative importance varies by game and audience.


Why the capsule usually wins: it is seen *before* the page even loads — it determines click-through from search and recommendations, and if it fails the page never gets the visitor. It is also the game's most frequently encountered visual identity (search, social link previews, recommendations) — the brand image. The others still matter substantially: the short description gates whether clicked-through visitors stay long enough to reach the trailer; the trailer's first 6 seconds gates engagement with the rest; the long description converts engaged-but-undecided visitors.


Relative importance shifts by game type. Highly visual games (action, platformers, atmospheric) often see the trailer's opening seconds rise to top leverage. Mechanically distinctive games (puzzles, deckbuilders) often see the short description's hook rise. Established sequels and known studios see the capsule matter less (recognised, not encountered cold) — an advantage most indies do not have. For Alex's puzzle game the order is probably capsule, short description, trailer first 6 seconds, long description. Invest in all four because they compound; a page strong in one and weak elsewhere converts at a fraction of a page strong across all four.


**Q3.** Steam page design is a multi-week work product warranting its own polish phase. Some developers will resist this because the page feels like "marketing work" rather than "game development." Address this resistance.


**Discussion:** The resistance is the same one Chapter 16 will address in detail: the "marketing is not real game development" framing.


My response: the Steam page is the gate between the game and its audience. A game that does not reach its audience fails commercially regardless of its quality. The page is therefore not marketing-on-top-of-game-development but the work that connects game development to audience reach. The page is *the game's representation in the world*: the game's identity (visual, mechanical, tonal) is what it presents; it is the first part of the player's experience and the part that determines whether the rest happens.


For developers who came to indie work for designing and building, the marketing-feels-not-creative resistance is understandable. Page design is also creative work: capsule design is illustration, short-description writing is poetic compression, trailer editing is narrative pacing, long-description writing is persuasive writing. Each uses creative muscles, just not the specific muscle of game design. Most devs find the work satisfying once they engage. For developers who remain uncomfortable, the side-project declaration (Chapter 3) is an alternative. The "real game development vs marketing" dichotomy is corrosive — calling parts of the work "not real" produces under-investment, which produces under-performing launches.


## Chapter Summary


The Steam page is a conversion funnel, not an information document. The funnel framing produces different design decisions than the document framing and meaningfully higher conversion (4-10% target vs indie default low single digits).


Four leverage points concentrate the polish budget: the capsule image (gates click-through from search and recommendations), the short description (gates engagement after click-through, 8-15 words with specific genre signal and specific hook), the trailer's first 6 seconds (gates trailer viewing — opens on gameplay, signature moment by seconds 4-5, audio anchor in the first 1-2), and the long description (leads with strongest selling point, scannable, ends with clear next step). The capsule is usually the highest-leverage element; contracting to a professional artist (300-500 USD typical) has favorable leverage.


Alex's page improvements: contract a capsule designer briefed with the rule-shift signature; test 3 short-description variants with strangers; re-edit the trailer to open on gameplay with the rule-shift at second 2-3; rewrite the long description ending with the demo-plus-Wishlist call-to-action.

© Socratopia — socratopia.app← PreviousThe Launch as Process, Not Event: The 30-Day Pre-Launch PeriodNext →Marketing for People Who Hate Marketing: The Honest Minimum•*Alex contracted a capsule designer, tested 3 short-description variants, re-edited the trailer to open on gameplay with the rule-shift at second 2-3. Which of the four leverage points on your own page is weakest? Want to pick one and start there — usually capsule is the highest-leverage move.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Marketing for People Who Hate Marketing: The Honest Minimum


There is a sentence many indie developers have spoken or thought: "I hate marketing." The sentence is honest; the developer's identity often comes from building things, not from selling things. The activity of telling people about a product, of asking for their attention, of presenting work for purchase, can feel uncomfortable in ways that the work itself does not. Many indies who shipped strong games have a private resistance to marketing that they carry through the project and into the launch.


This chapter is for those developers. I'm not arguing that marketing should be enjoyable (it does not have to be) or that the resistance is wrong (it is honest). I'm arguing that marketing is *responsibility to the project*, and that there is an honest minimum of marketing work that produces viable indie outcomes without requiring the developer to become someone they are not. The minimum is four channels, each at the smallest level that does the work, sustained across the project.


By the end of this chapter, Alex will have the four-channel honest minimum operating, and you will have a way to evaluate your own marketing setup.


## 16.1 Reframing Marketing


Most indie discomfort with marketing comes from a specific implicit frame: marketing is *selling*, selling is *transactional*, transactional activity feels *manipulative* or *crass*. This frame produces guilt and resistance. The reframe that helps is structural and is my load-bearing claim.


### Definition: Marketing as Responsibility


*Marketing*, in the indie commercial context, is the work that connects the project to the people who would love it. It is not selling in the manipulative sense; it is information distribution and audience-relationship building. Without marketing, the audience that would have loved the project does not encounter it; the project's reach is limited not by quality but by visibility. Marketing is the responsibility to that audience to make the project findable; it is the responsibility to the project to give it the audience reach it deserves.


Marketing is not selling to people who do not want the game. Marketing is telling people who would want the game that the game exists. The audience for any specific game is a small subset of all potential players; marketing's job is to reach that subset. The reach is what determines whether the audience finds the game; without it, the audience misses out, and the project misses out. The marketing is service to both.


This reframe matters because it changes the developer's relationship to the work. Marketing as manipulation feels bad because the developer is uncomfortable manipulating people. Marketing as audience service feels different; the developer is connecting people who would love the game with the game, which is a service rather than a manipulation.


### Common Misconception


The misconception is that "the game is good and people will find it." Empirically false in the post-2020 indie market: the Steam release rate is enormous (10,000+ games/year); the algorithm cannot surface every good game without supporting signals. Good games do not get found without marketing work; they get buried. The "if you build it they will come" framing is from a pre-2015 era of lower volume and organic algorithmic surfacing — anachronistic now. Indies who refuse marketing on principle have systematically lower commercial outcomes; this is empirical regularity, not moral judgment. The refusal can be principled; the cost is real.


## 16.2 The Four-Channel Honest Minimum


The recommended marketing minimum is four channels, each at the smallest sustainable level. Together they produce the marketing input that supports a viable indie launch (Chapter 14) and a reasonable post-launch tail (Chapter 19).


### Definition: The Four Channels


(1) *The Steam page*: covered in detail in Chapter 15. The page is the destination for almost all marketing activity; its conversion-funnel design is the marketing artifact that does most of the work.


(2) *Wishlist building*: the pre-launch activity of accumulating Wishlists from potential players. Wishlists are the early indicator of audience interest and are necessary for launch-week visibility. Wishlist building uses the Steam page, the demo, and outreach activity.


(3) *One social platform you can sustain*: a single social media platform where the developer posts regularly during the project. Not all platforms; one platform, chosen for sustainability and audience fit. The post cadence is whatever the developer can actually do (daily, every-other-day, weekly); consistency matters more than frequency.


(4) *One community where your players already are*: a Discord server, subreddit, forum, or similar community space that contains the game's target audience. The developer maintains presence in this community: engaging in discussions, sharing development moments occasionally, becoming a known contributor.


The four channels are interrelated. The Steam page is the destination; Wishlist building feeds Steam Wishlist accumulation; the social platform provides ongoing visibility for the project to people who follow the developer; the community provides direct access to the target audience.


The minimum is *each channel at the smallest sustainable level*. Not "all of social media"; one platform. Not "every relevant community"; one community. Not "constant marketing activity"; the smallest sustainable cadence that maintains presence. The minimum is calibrated to the developer's energy budget across a long project.


## 16.3 The 10% Rule


Once the Steam page is up (typically month 6-9 of the project, well before launch), the marketing work begins to consume time. The recommendation: approximately 10% of weekly development time should go to marketing activity in the middle of the project. This scales up during the pre-launch period (Chapter 14, where marketing dominates) and scales back down during deep development phases.


The 10% rule is a heuristic, not a strict budget. The intent is to make marketing a regular practice rather than a one-time push. Developers who do all their marketing in the last month of the project under-perform developers who marketed at 10% throughout, because the marketing's mechanisms (audience build, algorithmic signal, community presence) compound over time. Late-stage cramming produces low-quality marketing; sustained low-pace marketing produces high-quality marketing.


For Alex at month 9 (when the Steam page goes up), the 10% rule means: roughly 4 hours per 40-hour development week on marketing. Distributed: 1-2 social media posts; 30 minutes engaging in the puzzle-game Discord; 30 minutes reviewing Steam page analytics and considering small adjustments; 1-2 hours on press kit drafting or other ongoing prep work. The activity is small but consistent.


For Alex at week -3 (pre-launch period), marketing dominates: 30-40 hours of the 40-hour week on marketing. The proportion has inverted. The cumulative marketing investment is approximately 10% of total project hours, with a heavy concentration in the pre-launch period.


## 16.4 The Steam Page (As Already Covered)


Chapter 15 is the marketing channel that this chapter's section -1 would have covered; the Steam page is the destination for almost all marketing activity, and its conversion-funnel design is the highest-leverage marketing artifact in the project. Apply Chapter 15.


The page's role: it is what everything else points to. Social posts link to the page; Discord engagement leads players to the page; press coverage links to the page; the demo lives on the page. The page is the marketing hub; the other channels feed it.


## 16.5 Wishlist Building


The pre-launch mechanisms that produce Wishlist accumulation (demo on Steam page, trailer and short-form video, Steam Next Fest, community engagement, creator outreach) are covered in detail in Chapter 14 §14.5 and Chapter 17. This section names how those mechanisms fit into the four-channel rule: the Steam page is the destination, the demo is the highest-conversion Wishlist source, and the social platform and community presence (channels 3 and 4) feed both ongoing and pre-launch Wishlist accumulation.


For Alex's puzzle game: the demo on the Steam page is published at month 18 (aligned with Steam Next Fest if timing matches); the trailer is shared on Twitter as short clips occasionally; the demo is shared in the puzzle-game Discord at appropriate moments; pre-launch outreach (Chapter 14) targets puzzle-friendly creators. The combined Wishlist accumulation across the demo's 3-month pre-launch presence is the input for launch day.


## 16.6 One Social Platform


The honest minimum is one social platform, not all of them. The choice of platform matters; sustainability matters more than reach.


The candidate platforms in the current landscape:


- *Twitter/X*: still active for indie game discovery; the indie community has presence; short-form posts work; algorithmic visibility is unreliable but possible.
- *Bluesky*: growing indie presence; similar form to Twitter; smaller audience but more engagement-friendly.
- *TikTok*: short-form video; large audience; high reward for content that goes viral; high effort for content production.
- *YouTube Shorts*: short-form video; integrated with the broader YouTube ecosystem; useful for indie game content.
- *Instagram*: image and short video; visual-heavy games benefit; community is mixed for indie games.
- *Mastodon and Fediverse*: smaller indie community; engagement-friendly; lower reach.
- *Reddit (specific subreddits)*: not exactly social media but functions similarly; specific subreddits for specific game types; engagement rules are strict.


The choice is based on:


1. *Where the target audience is*: a puzzle game's audience is on different platforms than an action game's audience. The platform should match the audience.


2. *Sustainability*: which platform's content format (short text, short video, image, longer video) can the developer produce regularly? The developer's natural medium matters.


3. *Algorithmic friendliness for indie games*: platforms vary in how friendly their algorithms are to indie game content. A platform where indie games consistently get buried is not worth the effort.


For Alex's puzzle game: Twitter/X is plausible (the indie puzzle community has presence) or Bluesky (similar form, growing). Alex chooses one based on personal sustainability and where Alex already has some presence. The choice is one platform, sustained.


The post cadence: 2-5 posts per week is realistic for most solo indies. Daily posts are higher reach but high effort; weekly posts may be too infrequent to build presence. The cadence is calibrated to sustainability.


The content: a mix of development moments (a small GIF of progress, a screenshot of a polish moment, a short reflection on a design decision), demo content (clips from the demo, signature moments shared as standalone content), and community engagement (responding to other indies' work, participating in conversations). The content is project-focused but is not relentlessly promotional; the audience tunes out pure promotion.


## 16.7 One Community


The honest minimum is one community where the target audience already is. The choice of community is structural.


For puzzle games, candidate communities:


- A puzzle-game-focused Discord server (several exist for various sub-genres of puzzle games).
- The r/PuzzleGames subreddit and adjacent puzzle subreddits.
- Niche puzzle-game forums (some still exist).
- Genre-broader indie communities where puzzle games are welcome.


The choice criteria:


1. *Audience fit*: the community contains players who would love this game.
2. *Activity*: the community is active enough that presence is meaningful (a quiet community with 50 members is less leverage than an active community with 5000).
3. *Engagement culture*: the community accepts developer participation; some communities have rules about self-promotion that the developer must respect.
4. *Personal fit*: the developer can engage authentically in the community; forced presence is recognizable and counterproductive.


Engagement structure: the developer becomes a member of the community, not a promoter. Posts about the game are occasional; engagement in discussions about other games and design topics is more frequent. Over months, the developer becomes a known contributor; the contributions earn the right to share their own game without being seen as spam. This is a slow-build channel; it does not produce immediate marketing results but produces durable audience over time.


For Alex's puzzle game: a puzzle-game-focused Discord chosen for activity and fit; Alex joined at month 11 and has been engaging in puzzle design discussions, sharing thoughts about other puzzle games, and occasionally posting development moments. By month 18 (demo publish), Alex is a known contributor; the demo shared in the community is welcomed rather than treated as spam; the launch announcement at month 21 reaches an audience that knows the developer.


## 16.8 The Marketing Calendar


The four-channel marketing is distributed across the project, not concentrated at launch. A reasonable calendar:


- *Months 1-5*: minimal marketing. Project is in early development. The developer may begin lurking in the target community but does not yet have meaningful project content to share.


- *Months 6-9*: the Steam page goes up; social platform presence begins; community engagement intensifies. Marketing is small but consistent.


- *Months 10-15*: stranger testing produces shareable moments; the demo design produces shareable assets; social posts continue at sustainable cadence; community presence is established.


- *Months 16-17*: demo publishes; demo-driven Wishlist accumulation begins; social posts amplify the demo; the community sees the demo. Marketing intensifies.


- *Months 18-20*: pre-launch period (Chapter 14); marketing dominates. The four channels operate at peak intensity.


- *Month 21*: launch (Chapter 18).


- *Months 22-24*: post-launch (Chapter 19); marketing continues at moderate level supporting the post-launch player base.


The calendar's principle: marketing is consistent, scaled to the project's phase. The total time is approximately 10% of project hours across the duration; the distribution is uneven (concentrated near launch) but the consistency matters.


The honest pattern: marketing for indies is sustained low-effort work over a long period, plus a concentrated high-effort push in the pre-launch period. The work is not glamorous; it is mostly small actions repeated consistently. The reframe from "marketing as selling" to "marketing as audience service" helps many indies with the discomfort; for those it does not, the work gets done as responsibility despite the discomfort. The launch outcome is calibrated to the work, not to the comfort.


## 16.9 What the Postcard View Doesn't Show


The "I didn't really market my game and it took off" narrative is one of the most appealing and most misleading shapes in public indie discourse. It is appealing because it suggests that the marketing work I'm describing is optional — that good games can skip it. It is misleading because, with rare exceptions, the narrative omits one of two structural sources of the takeoff. First source: sustained community presence over years that the developer no longer codes as marketing because it became identity. The developer who has been engaged in a genre community for 5 years, has 4,000 followers across platforms accumulated quietly, and ships their game into that audience is not unmarketed; they are pre-marketed, and the sustained presence was the work. Second source: a single algorithmic spike (a TikTok clip that hit, a top-tier streamer who covered unprompted) whose probability cannot be planned for and which the developer's narrative attributes to absence-of-marketing rather than to luck.


Either way, the lesson "you don't need to market" is the wrong lesson to extract. The right lesson is either "sustained community presence is the marketing" or "you got lucky and luck is not a strategy." The first generalizes (it is what I recommend); the second does not (it is the outlier case).


The honest reference: when you encounter a "didn't market, took off" indie story, ask two questions — how long had they been visible in their genre community before launch, and was there a specific algorithmic event that produced the spike. The answers usually surface the structural reality the casual telling hid.


## 16.10 Decided vs Defaulted


The Defaulted path on marketing is to defer it until the pre-launch period. The Steam page goes up late (often month 14-16 rather than month 6-9); social presence is not built before launch; the community where the target audience lives has not been engaged; the press and creator outreach is the first time the developer has reached out to anyone. The pre-launch period (Chapter 14) tries to compress the work that should have been distributed across months into four weeks. The work is technically done but the compounding effects (audience build, community presence, sustained algorithmic signal) do not have time to operate. The launch outcome is calibrated to what four weeks of marketing can produce, which is meaningfully smaller than what twelve months can produce.


The Decided path is the four-channel honest minimum sustained from month 6-9 onward: the Steam page up in placeholder form accumulating organic Wishlists; one social platform posting at sustainable cadence; one community where the target audience already lives engaged with as a member; Wishlist building as a continuous activity rather than a pre-launch burst. The 10% rule applies — roughly 10% of weekly development time on marketing once the page is up — distributed so that the compounding effects have time to compound. By launch, the audience exists; the community knows the developer; the algorithmic signal has been building for months; the four-week pre-launch period amplifies an existing foundation rather than constructing one from scratch.


Defaulted feels like respecting the creative work (marketing is the "other" work that comes after the real work). Decided treats marketing as part of the creative work (the audience-service framing of §16.1). The compounding difference is what produces the launch outcome gap between Defaulted and Decided — and that gap is the structural reason "good games disappear" launches happen, not the often-cited market dynamics.


## 16.X Exercises


### Concept Check


**Q1.** How is marketing reframed in this book to address the indie discomfort with the activity?


Hint
The reframe is about the audience.


**Answer:** Marketing is reframed from "selling to people" (transactional, manipulative-feeling) to "connecting the project to the people who would love it" (audience service). Under the selling frame, the developer is uncomfortable manipulating people; under the service frame, the developer is helping people who would value the game find it. The audience is a small subset of all players; marketing's job is to reach that subset, not to sell to people who do not want the game. For developers who still find marketing uncomfortable after the reframe, the work gets done as responsibility-to-the-project anyway; comfort is not a prerequisite.


**Q2.** Name the four channels of the honest minimum and describe the role of each.


Hint
Steam page, Wishlist building, one social, one community.


**Answer:** (1) *The Steam page*: destination and conversion funnel; covered in Chapter 15. (2) *Wishlist building*: pre-launch accumulation via demo, trailer, Steam events, community, and creator outreach; builds the launch-day algorithmic signal. (3) *One social platform*: a single chosen platform (Twitter/X, Bluesky, TikTok, etc.) posted at sustainable cadence; ongoing visibility and follower-relationship building. (4) *One community*: a single Discord, subreddit, or forum where the target audience is present; the developer engages as a member and becomes known over time. The channels interrelate: the page is the destination, Wishlist building feeds it, social provides ongoing visibility, community provides direct audience access.


**Q3.** What is the 10% rule, and why does distributed marketing outperform concentrated late-stage marketing?


Hint
The mechanisms compound over time.


**Answer:** Roughly 10% of weekly development time goes to marketing once the Steam page is up — totaling about 10% of project hours, concentrated near launch but distributed across the duration. Distributed marketing beats late cramming because the mechanisms compound: a follower acquired in month 10 has 11 months to engage; one acquired in month 21 has zero. Steam rewards sustained Wishlist accumulation; community presence over time builds known-contributor status; social algorithms reward consistent posting. Late cramming produces visible activity but low-quality marketing — audiences and relationships have no time to develop.


### Application Problems


**Q1. (Spine-project)** Alex at month 9 begins the four-channel honest minimum. Apply the four-channel rule: what specifically should Alex be doing in each channel at month 9, and how does it scale over the next 12 months to launch?


Hint
Each channel has a phase-appropriate level.


**Answer:** Alex's channels at month 9:


*Steam page*: publish the page in placeholder form. Steam allows pages to go live with "coming soon" placeholder content. The page is functional: capsule (placeholder, to be replaced before launch), short description, basic screenshots, system requirements, release window ("Coming 2026"). The page begins accumulating Wishlists from organic Steam discovery. Alex sets up Steam's developer analytics for the page.


*Wishlist building*: at month 9, Wishlist building is minimal because the demo is not yet published. Activity: share the Steam page link in Alex's social platform announcements when relevant; the page accumulates Wishlists at the organic rate. The serious Wishlist push begins later.


*Social platform*: Alex chooses Twitter/X (or Bluesky) and begins posting at 2-3 posts per week. Content: development moments (GIFs of puzzles being designed, screenshots of UI iteration), reflections on design decisions (a paragraph about why the rule-shift mechanic works), occasional posts about other puzzle games Alex appreciates. The presence is established over months; the follower count grows slowly but consistently.


*Community*: Alex has been lurking in a puzzle-game Discord since month 6; at month 9 Alex transitions to active participation. Engaging in discussions about puzzle design, sharing thoughts about other people's puzzle games, occasionally sharing a development moment from the project. The community presence builds over months.


Scaling over the next 12 months:


- *Months 10-12*: increase social cadence slightly (3-5 posts per week as content accumulates from polish work). Continue community presence. Stranger testing (Chapter 12) produces shareable moments that go on social and into the community.


- *Months 13-15*: demo design (Chapter 13) produces marketing assets. The signature moment becomes shareable content. The polish work produces visible polish to share. Social and community activity continues.


- *Months 16-17*: demo publishes. Wishlist building intensifies. The demo is the centerpiece of social posts (clips of the signature moment); the demo is shared in the community at appropriate moments (not aggressively; as natural conversation when puzzle games are being discussed); the page's Wishlist count accelerates.


- *Months 18-20*: pre-launch period (Chapter 14). All four channels operate at peak intensity. Social cadence increases to daily during pre-launch weeks; community presence pushes the launch; press and creator outreach (Chapter 14) is added as a fifth temporary channel.


- *Month 21*: launch (Chapter 18). All channels active for launch day.


- *Months 22-24*: post-launch (Chapter 19). Social and community continue at moderate cadence supporting the player base; Wishlist activity continues for ongoing Wishlist-to-sale conversion.


The cumulative marketing effort: approximately 10% of project hours over the 12 months from month 9 to month 21, with heavy concentration in months 18-20. The total is meaningful but not overwhelming; it fits within Alex's project budget without requiring the kind of full-time marketing that larger studios employ.


**Q2.** A developer says: "I just don't have a social platform. I don't use Twitter or anything. I refuse to start an account for marketing reasons; it feels inauthentic." Apply the four-channel rule and recommend.


Hint
The refusal is honest; the framework respects it.


**Answer:** The honest-minimum recommendation respects the refusal but identifies the trade-off honestly.


Acknowledge the refusal: the developer's resistance is real. Forced social presence is often visible to followers as forced and produces low-quality engagement. The principle "don't fake authenticity" is correct.


Identify the trade-off: without a social platform, the developer's marketing has fewer channels. The four channels reduce to three (page, Wishlist building, community), which is a meaningful reduction. The launch outcome will be calibrated to the smaller channel set; expect lower reach than the full four would provide.


Possible accommodations:


1. *Stronger community presence to compensate*: if social is absent, the community channel can carry more of the load. Engage in 1-2 communities rather than 1, at deeper levels. The community-derived audience can substitute partially for social reach.


2. *Stronger press and creator outreach*: pre-launch outreach (Chapter 14) can be expanded; press and creators have their own audiences that the developer reaches through them. This requires more upfront work in week -3 but does not require sustained social presence.


3. *Email newsletter as alternative*: some developers prefer email newsletters to social media. A small newsletter (Substack or similar) of project updates can serve a similar function (sustained ongoing presence) without the social-platform discomfort. The reach is smaller but the engagement quality is high.


4. *Reconsider the refusal with the chapter's reframe*: the developer's refusal is calibrated to social media as personal expression. The audience-service reframe might apply to social too: the social platform is one way to reach the audience; the absence of social means a portion of the potential audience does not encounter the project. If the developer can engage with the reframe, the refusal might soften; if not, the refusal stands and the trade-off is accepted.


5. *Side-project ambition*: if the trade-off is unacceptable but the developer also will not do social, the side-project ambition (Chapter 3) is an alternative. Side projects do not need the social channel; the audience reach is correspondingly smaller; the developer is at peace with both. This is a legitimate path.


Recommendation: try the reframe first (the audience-service framing of social is sometimes acceptable when the personal-expression framing was not). If the reframe does not work, accommodate by stronger community presence and stronger pre-launch outreach. Accept the smaller channel set produces smaller reach. Do not pretend the missing channel does not matter; it does. Do not force social if it produces low-quality content; that is worse than absence.


A pattern worth flagging: some developers who initially refuse social platforms later find they can sustain a low-key presence focused on craft (development moments, design reflections) rather than on personality projection. The "I won't do social" refusal is sometimes specifically about the personality-projection model of social; the craft-focused model may be acceptable. Worth exploring before committing to the refusal.


**Q3.** A developer asks: "Should I focus marketing on the indie community (other indie devs) or on the player audience (people who play games)? They have different content and engagement patterns." Apply the four-channel rule.


Hint
The two audiences serve different purposes.


**Answer:** They serve different purposes and should be approached differently.


The indie community as audience: other indie devs follow each other, support each other's work, share each other's launches. The indie community engagement produces moderate Wishlist conversion (other devs Wishlist games they support but do not always buy them; the conversion-to-sale rate is lower than for player audiences), but it produces other valuable outputs: solidarity, design feedback, professional relationships, opportunities for collaboration, learning from other indies' practices. The indie community is also where marketing strategies get shared, which is valuable for the developer's marketing learning.


The player audience: players follow developers whose games they want to play; they Wishlist and buy at higher rates than indie devs. The player audience is the commercial audience for the launch.


Recommendation: focus marketing on the player audience for commercial purposes; engage with the indie community for support, learning, and professional relationships. The two are not exclusive; the developer can do both, but the activities are different.


For social media specifically: if the developer's posts are about indie life and indie struggles, the followers will be mostly indies. If the posts are about the specific game and its design, the followers will be a mix of indies and target-audience players. Aim for posts focused on the game (which reach both indies and players) plus occasional engagement-style posts about the community (which strengthen indie relationships).


For community engagement specifically: be in a community where the target audience is, not in an indie-developer community. Indie-developer communities are valuable for the developer's own support and learning but do not produce commercial reach. A puzzle-game Discord where puzzle players hang out is the commercial reach; an indie-developer Discord is the support and learning.


For Alex specifically: the social platform's content focuses on the puzzle game and its design (reaches both indies and players); the community is a puzzle-player Discord (target audience). Alex also participates in indie-developer Discord servers but as personal support and learning, not as marketing channel. The distinction is clear.


Many first-time indies accidentally focus all marketing on indie-developer audiences because that is where they have presence. This produces a launch with strong indie-community support but limited target-audience reach. The result is some Wishlists and supportive launch chatter but lower-than-expected sales. Deliberately engage the target audience as well; the indie community is welcome support but is not the commercial audience.


**Q4. (Self-diagnosis)** Audit your current marketing setup against the four channels: which are active, which are missing, and what is the realistic time you can invest before launch?


Hint
Honest audit reveals what to adjust.


**Answer:** This is a self-diagnosis specific to your project. Patterns commonly seen.


If you have a Steam page up, are doing some Wishlist building, post occasionally on a social platform, and engage in a relevant community: you are operating the four-channel minimum. Audit each channel for whether it is at the sustainable level (not maxed out, not absent) and whether you are on the 10% rule trajectory. Adjust as needed.


If you have a Steam page but no other channel active: the page is the destination but is not being fed by the other channels. Wishlist accumulation is slow because the page is not getting traffic. The recommendation is to add channels: start Wishlist building, choose and start one social platform, join one community. Doing all three at once is hard; pick one to start with and add the others over the next 2-4 weeks.


If you have no Steam page and no other channels: the page is the foundation; start there. The page can go up well before launch (months 6-9 is typical); the placeholder page accumulates organic Wishlists while you continue development. Once the page is up, build the other channels.


If you have all four channels active but are struggling with sustainability: the 10% rule is breaking; you are spending too much on marketing for the current phase. Scale back to sustainable levels. The activity should not consume the development budget; the proportion matters.


If you have one channel active to the exclusion of others: this is more common than it sounds. Developers who love social media may have strong social presence and no community engagement; developers who love Discord may have strong community presence and no social. Aim for balance: all four at sustainable levels rather than one at maximum. The reach from all four exceeds the reach from one at high intensity.


The pattern worth flagging: marketing's mechanisms compound over time, so the marketing trajectory matters as much as the current state. If you are 6 months from launch and have no marketing channels, the realistic launch outcome is much lower than if you start now and operate the four channels for 6 months. The decision now affects the launch substantially; the marketing work is not deferrable to the pre-launch period without losing the compound benefits.


For developers with limited time, the compressed version (Chapter 14's Q3 day-job indie pattern) applies here too. The 10% rule is a heuristic; if 10% is unaffordable, do less, accept proportionally smaller outcomes, but do something rather than nothing. Sustained low-level marketing is the structural recommendation; the level can be scaled to the available time.


### Think Deeper


**Q1.** I'm arguing that marketing is responsibility to the project, but some developers might counter that the *project* is the responsibility and *marketing* is an additional burden the indie market has imposed. How should I respond?


**Discussion:** The counter has a real point. Indie developers' job is to make games; marketing is a separate skill the current market imposes, and a market that demands marketers of its game-making specialists is structurally hostile to them. The structural critique is valid.


But the playbook is not about whether the market should be different; it is about operating within the market that exists. Refusing marketing on principle is coherent and produces systematically lower launch outcomes. The market's structure is one problem (indie ecosystem advocacy is the answer); an individual project's commercial outcome is a different problem, and for that, marketing helps. They are different activities, and conflating them lets the structural complaint excuse the practical work.


For developers who refuse marketing as principled stance, the side-project ambition of Chapter 3 respects the refusal honestly. For those who want commercial outcomes but resent the requirement, the "marketing as audience service" reframe sometimes makes the work feel less hostile. For those who simply do the work despite the resentment, the result speaks for itself. Marketing is a skill like programming — acquirable, improvable across projects. The resistance is honest but need not be permanent.


**Q2.** I recommend one social platform, not multiple. But some indies are present on many platforms. Is this advice for new indies specifically, or does it apply to experienced indies too?


**Discussion:** The advice applies to most indies most of the time, with exceptions for specific cases.


The case for one platform: quality presence across multiple platforms is meaningfully harder than across one — most indies who try go mediocre everywhere instead of strong somewhere. Platform algorithms reward steady cadence and punish inconsistency. Each platform has distinct norms and formats; fluency in several is real mental work.


The case for multiple: some games have audiences genuinely split across platforms (adult gaming on Twitter, younger players on TikTok). Some developers have specific platform expertise worth leveraging. Multi-platform also hedges against any one algorithm shifting adversely.


The synthesis: one platform is the minimum and the right starting point. Adding platforms is fine when capacity exists (ideally a team member specializing); it is wrong when it produces low-quality presence everywhere. For solo indies, one is almost always right; for pair or trio indies with a marketing-capable member, multi-platform may make sense. For Alex (solo), one platform; a second would dilute the effort, and the next project can expand if the launch warrants it.


The honest minimum is calibrated to most indies. Specific cases can scale up, but the scaling is deliberate, not default.


**Q3.** Consider the cumulative effect of the four-channel discipline over many months. The work is small per week but adds up. What does the developer get in exchange for this work, beyond launch-day Wishlists?


**Discussion:** Several outputs accrue, some predictable and some unanticipated.


*Audience that knows the developer*: by launch day, social followers and community members know the project — and they seed the audience for future projects. The relationship asset compounds across a career.


*Marketing skills that transfer*: the first project's marketing is the hardest; subsequent projects inherit both skills and established audience.


*Community presence that opens doors*: known indies get podcast invitations, mentorship, festival demos, collaboration offers — unpredictable but real, and accruing disproportionately to the known.


*Feedback channels*: followers and community members provide ongoing design feedback — Chapter 12's stranger-test resources at a more advanced level.


*Resilience during the slog*: audience presence supplies motivation and accountability through the month-4 crisis (Chapter 5) and other hard phases. Indies without it face the slog alone.


*Post-launch tail*: the marketing-built audience keeps engaging post-launch (Chapter 19), producing ongoing sales and the foundation for the next project.


The 10% rule sounds like a tax; the accrued outputs make it an investment. For developers planning multi-project careers, the discipline is foundational. For developers planning one project then returning to non-indie work, scaling down to launch-only marketing is a legitimate choice.


## Chapter Summary


Marketing in indie commercial context is responsibility to the project: the work that connects the project to people who would love it. The reframe from "marketing as selling" to "marketing as audience service" is the chapter's load-bearing move — it changes the developer's relationship from manipulation to service.


The four-channel honest minimum: the Steam page (Chapter 15's conversion funnel); Wishlist building (demo + trailer sharing + Steam events + community + creator outreach, see Ch14 §14.5 and Ch17); one social platform sustained at the developer's natural cadence; one community where the target audience is present. The 10% rule: roughly 10% of weekly development time on marketing once the page is up, distributed across the project with heavy concentration pre-launch. Distributed marketing compounds; cramming underperforms.


Alex's four-channel setup: Steam page up at month 9 (placeholder); demo at month 18; one social platform (Twitter or Bluesky), 2-5 posts/week; one puzzle-game Discord.

© Socratopia — socratopia.app← PreviousSteam Page as Conversion Mechanism: Among the Most Undervalued Indie SkillsNext →Press, Influencers, and the Post-2020 Discoverability Problem•*Alex's four-channel setup — Steam page, Wishlist building, one social platform, one community — looks deceptively small. Want to map your own project against it and figure out where that weekly 10% would compound the most?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: Press, Influencers, and the Post-2020 Discoverability Problem


Almost every developer who learned the indie market before 2018 carries a wrong intuition into their launch: press coverage is the real marketing, and creators are an auxiliary supplement. The intuition was correct in the 2010s. It is incorrect now, and acting on it costs a meaningful fraction of the launch outcome.


The reasons are structural and visible if you look at the data. Press writing reaches a smaller share of the gaming audience than it did ten years ago; gaming audiences have shifted to video formats and direct creator relationships; the algorithmic platforms (Steam, YouTube, TikTok) sit between every kind of coverage and the audience that might convert. Press still matters. It is no longer the channel.


Alex sits in week -3 of the pre-launch period (per Chapter 14's calendar) and looks at an outreach list of sixty contacts: thirty press, twenty-five creators, five community curators. Alex's first instinct is to draft the press emails first, because they feel like the legitimate work. I'll show why the instinct points the wrong way, what the realistic allocation looks like, and how to write outreach that survives a press writer's or creator's actual inbox.


## 17.1 The Three Changed Economics


The post-2020 indie discovery environment differs from the 2010s in three structural ways.


*Changed Economic 1 — Press leverage has decreased substantially*: indie press coverage in 2015 could drive thousands of Wishlists from a single article in a major outlet. The reach of game press has declined as gaming audiences shifted to video content and direct creator relationships. A press hit today might produce 50-500 Wishlists from the same kind of coverage that produced 5,000 in 2015 — these comparisons are working estimates from indie-launch reports and analyst aggregations, not precise outlet-level data; treat them as direction-of-change calibration (see Ch1 §1.0). Press is still worth pursuing for the reach it does provide and for the credibility signal it carries, but it is no longer the primary driver.


*Changed Economic 2 — Influencers (content creators) are the dominant channel*: streamers, YouTubers, and TikTok creators have direct audience relationships that produce conversion at much higher rates than press articles. A mid-tier streamer covering an indie game can produce more Wishlists than several press articles combined. The shift reflects how gaming audiences now discover games: through video of the game being played, by people they already follow and trust.


*Changed Economic 3 — Algorithmic platforms gate visibility*: Steam's algorithm, YouTube's algorithm, TikTok's algorithm, and Twitter/X's algorithm are the practical gatekeepers of indie visibility. The algorithms reward specific signals (engagement, freshness, retention) that algorithmic-fluent developers and creators understand and target. Press and direct outreach still matter but operate within the algorithmic environment; coverage that does not trigger algorithmic amplification stays small regardless of its quality.


These three changes are not opinions; they are observable patterns in the indie commercial outcomes of the past several years. Press-heavy launches have under-performed; creator-heavy launches have outperformed; algorithmic-tuned launches have dominated. The pattern is stable enough that indie strategies should be calibrated to it.


### Common Misconception


The misconception is that "Kotaku covered my game" is a sufficient launch outcome. The same level of press coverage that would have produced 10,000 Wishlists in 2015 might produce 200-500 today. The press hit is real but is not the outcome the developer's intuition tells them it is. Press coverage in the post-2020 environment is one Wishlist source among many, weighted lower than creator coverage and lower than algorithmic discovery. "Kotaku covered my game and nothing much happened" is the *norm*, not a failure.


## 17.2 The Realistic Outreach Template


The outreach in the four-week pre-launch period (Chapter 14) should reflect the changed economics. The template:


*Press contacts*: 15-30 personalized emails to relevant press writers and outlets. The expected output is 2-8 pieces of coverage. Each piece adds modest Wishlist accumulation (50-500 typically). The total press contribution to the launch is moderate but not negligible.


*Creator contacts*: 30-60 personalized emails to relevant streamers, YouTubers, and TikTok creators. The expected output is 4-15 pieces of coverage (videos, streams, TikTok clips). Each piece adds variable Wishlist accumulation depending on creator reach (50-5000+). The total creator contribution to the launch is often substantially larger than press.


*Community curators*: 5-10 personalized contacts to community moderators, Steam curator-page owners, and Discord server admins where the target audience lives. The contributions are smaller per contact but are high-conversion because they reach the target audience directly.


The total volume: 50-100 contacts across the three categories, with creators getting the majority of the outreach. This is a meaningful inversion from a 2015-style outreach (where press dominated the list); it is calibrated to the 2026 reality.


The personalization standard is the same as Chapter 14 described: read 2-3 recent pieces or videos from the contact; reference one specifically; show that you know who they are; show why this game matches their coverage. The personalization is real, not surface; mass-personalization is recognizable and counterproductive.


## 17.3 The Demo as Lead Asset


In the post-2020 environment, the demo is the lead asset for outreach. Press writers and creators decide whether to cover a game largely based on whether the demo demonstrates a hook quickly. A strong demo lands in 5-10 minutes of play; a creator who plays it for that duration has formed an opinion about whether to make a video; a press writer who plays it has formed an opinion about whether to write.


The implications for outreach:


*Provide demo keys, not full-game keys, as the default*: most creators and press writers want to evaluate the game's hook quickly. A demo key with a Steam download is faster than a full-game key that takes longer to download and to evaluate.


*Make the demo's signature moment obvious*: the demo's first 10 minutes (Chapter 13's structure) should produce the hook moment. If the creator or press writer encounters the hook within their evaluation window, they form a positive impression; if the hook is late in the demo, they may stop before reaching it.


*Direct the recipient to the demo, not to the trailer*: trailers are good for context but do not produce engagement. A creator who plays the demo for 10 minutes has engaged with the game; a creator who watched a 90-second trailer has not. Outreach should foreground the demo experience.


For Alex's puzzle game outreach: the email's primary call-to-action is "play the demo" (with a Steam key); the press kit link is supplementary; the trailer is mentioned but not emphasized. The email's structure is: brief personalization, one-sentence pitch, demo key with download link, press kit URL for more info, polite close. The demo is the lead.


## 17.4 What Coverage Actually Does


Press and creator coverage produces several distinct outputs, and understanding them matters for evaluating outreach success.


*Wishlist additions during coverage*: the direct conversion of coverage views into Steam Wishlists. This is the most directly attributable output.


*Algorithmic amplification*: coverage that produces high engagement (views, clicks, shares) can trigger algorithmic amplification on the coverage platform (YouTube recommends the video to more viewers; TikTok pushes the clip to the For You page; Steam's algorithm responds to the spike in Wishlist additions). The amplification is multiplicative and unpredictable.


*Credibility signal*: a game that has been covered by recognizable outlets or creators carries a credibility signal for visitors who notice it. The signal reduces visitor friction at the conversion decision; visitors are slightly more likely to Wishlist or buy a game that has visible credibility.


*Audience build for future projects*: viewers who encountered the game through coverage may follow the developer on social media or join the community, becoming an audience for the next project. The future-project audience is unfalsifiable in the moment but is real over years.


*Network effects*: coverage of the game by one creator or press writer increases the likelihood of further coverage as other writers and creators see it covered and consider it for their own coverage. The first piece of coverage is the hardest to get; subsequent pieces follow more easily.


The implication: coverage outputs are larger than just Wishlist additions. A press hit that produced 100 Wishlists also probably produced credibility signal, possible algorithmic effects, and some audience build. The total value of a piece of coverage exceeds its directly attributable Wishlist count.


## 17.5 The Targeted-Outreach Discipline


The outreach is targeted, not mass. Targeting means each contact is relevant to the specific game; the contact's audience overlaps with the game's target audience; the contact's style and platform match what the game offers.


For Alex's puzzle game, targeting means:


*Press*: writers who specifically cover puzzle games or indie games with mechanical depth. Generalist game-news writers are lower priority because the audience match is weaker. Puzzle-focused or indie-focused writers are higher priority.


*YouTubers*: creators with channels focused on puzzle games, mechanical indie games, or "obscure interesting indie game" content. Channels with audiences that play puzzle games. Generic gaming channels with broad audiences are lower priority despite having larger reach.


*Streamers*: streamers who play puzzle games or do "indie game showcases" with audiences that engage with puzzles. Streamers who play action games or competitive games are lower priority despite potential reach.


*TikTok creators*: creators making content about indie games, puzzle mechanics, or "play this small indie game" content. Smaller TikTok creators with engaged audiences in the relevant niches.


*Community curators*: moderators of puzzle-game Discord servers, Steam curators with puzzle-focused recommendation pages, subreddit moderators of puzzle-game-friendly communities.


The targeting reduces volume but improves conversion per contact. A targeted contact has a high probability of being interested in the game; a mass contact has a low probability. Targeting also reduces the burden of personalization: when each contact is genuinely relevant, the personalization writes more naturally.


The targeting research takes real time. Each contact requires investigation: what do they cover, who is their audience, what is their style, what is their workload like, what is their response rate to indie outreach. The research is 5-15 minutes per contact; the total for 50-100 contacts is several days of work, distributed across the pre-launch preparation period (week before week -4 and week -4 itself).


## 17.6 What Press Coverage Looks Like in 2026


For developers who came up in the 2010s, the press coverage shape has changed and is worth describing explicitly.


*Major outlets*: outlets like Polygon, IGN, Eurogamer, RPS, PC Gamer still exist and cover indie games. Coverage from these outlets is real and produces credibility signal. The Wishlist impact is moderate (50-500 typically for a feature or review). Coverage is rarer than in the 2010s because outlets have fewer staff and cover fewer indie games, but is still achievable for games with strong hooks.


*Specialized indie outlets*: outlets like Indie Game Plus, Wireframe, and various indie-focused blogs and newsletters cover indie games as their primary mission. Coverage from these is higher rate of attainment (more outlets, more space) but lower Wishlist impact per piece (smaller audiences than major outlets).


*Local and regional outlets*: city-based gaming publications, regional indie scenes' outlets. Coverage is high attainment, low individual impact, valuable for cumulative reach.


*Newsletter and Substack writers*: individual game writers with Substack or similar newsletters. These have grown substantially in the post-2020 environment as independent writing has shifted to direct subscription models. Coverage by a Substack writer with a relevant audience can produce meaningful Wishlist additions at low effort per piece.


*Game journalism aggregators*: news aggregators (Gameflyer, etc.) and Reddit-style aggregation produce occasional Wishlist accumulation from algorithmic surfacing. Less reliable but occasionally important.


The current press landscape is more fragmented than 2015. Coverage is achievable but is distributed across many smaller outlets rather than concentrated in a few large outlets. The total achievable press coverage for a well-pitched indie game is roughly comparable to 2015 in count of pieces but smaller in per-piece impact; the cumulative effect is modest but real.


## 17.7 What Creator Coverage Looks Like in 2026


The creator landscape is large and varied; understanding the categories helps with outreach targeting.


*Mid-tier streamers (Twitch, YouTube Live)*: streamers with 1,000-50,000 average viewers. Coverage from a mid-tier streamer who likes the game can produce 100-3,000 Wishlists from the stream view. The streamer's audience is engaged with their personality; their endorsement carries real weight.


*Top-tier streamers (Twitch, YouTube Live)*: streamers with 50,000+ average viewers. Hard to reach (high inbox volume, often work through agents) but can produce thousands of Wishlists from a single feature. Often unrealistic for first-time indies without a hook that genuinely matches their audience.


*Indie-focused YouTubers (curated channels)*: channels like "Splattercat Gaming," "Northernlion," various indie-focused channels with audiences specifically interested in indie games. Coverage from these is achievable for well-pitched games and produces high conversion because the audience is pre-qualified.


*Genre-specific YouTubers*: channels focused on puzzle games specifically (for Alex's case) or other genre specializations. Smaller audiences but higher conversion per view because the audience match is precise.


*TikTok creators making indie game content*: a rapidly growing category in recent years. Short-form video of indie games that demonstrate quick hooks. Reach is variable and depends heavily on algorithmic surfacing. A TikTok clip of the signature moment that gets algorithmic traction can produce thousands of Wishlists in a day; clips that do not get traction produce almost nothing.


*Long-form indie game video essays*: YouTubers making 20-60 minute videos analyzing indie games. These have small but devoted audiences; coverage produces moderate Wishlist accumulation plus credibility signal for design-focused players.


The targeting for Alex's puzzle game: mid-tier streamers who specifically play puzzles; indie-focused YouTubers; genre-specific puzzle-game YouTubers; possibly TikTok creators if Alex can identify creators making puzzle-game TikTok content. Top-tier streamers are unrealistic without a hook that matches their audience; long-form video essayists are valuable but produce coverage on longer timelines than the pre-launch window allows.


The creator-tier audience ranges above are working estimates from current indie-launch reports; they vary substantially by creator, genre, and audience engagement, and they shift year to year as platforms evolve. Treat them as calibration for outreach allocation, not as expected outcomes for any specific creator. See Ch1 §1.0 for the broader caveat.


## 17.8 The Outreach Email in Detail


The email's structure for press and creator outreach:


*Subject line*: a specific subject that respects the recipient's time. "A puzzle game where the rules change as you solve - demo for [Creator Name]" specifies the game (genre + hook) and is personalized. Subject lines like "Check out my new game!" are generic and are ignored.


*Greeting*: address by name, correctly spelled. Surprisingly common error: misspelled names. Verify each name.


*Personalization opener*: 1-2 sentences referencing the recipient's recent work. "I really enjoyed your video on [game name] and how you broke down [specific design element]" or "Your piece on [topic] resonated because [specific reason]." The reference should be genuine and specific; recipients can distinguish real engagement from research-paragraph filler.


*Pitch*: 1-2 sentences pitching the game. The pitch is the short description (Chapter 15) plus context for why this recipient specifically might be interested. "My puzzle game [title] launches [date]; each puzzle teaches the next puzzle a new rule. Given your interest in mechanically distinctive puzzles, I thought you might want to play it."


*Asset and ask*: provide the demo key and the press kit URL. State the ask clearly. "Here's a Steam demo key: [key]. The press kit with screenshots and trailer is at [URL]. If you're interested in covering it, I'd be glad to help with anything you need (additional keys, full-game access, interview availability)."


*Brief close*: thank for their time, sign with name and project. "Thank you for considering. [Name], [Project Name]."


Total email length: 100-200 words. Short, specific, easy to act on. The recipient reads it in 30 seconds and decides whether to engage.


The email is not too short (the personalization needs space) or too long (the recipient's time is limited). Aim for the 100-200 word range as a structural target.


## 17.9 What the Postcard View Doesn't Show


The publicly visible launches that get described as "great press" often include substantial pre-existing relationships (the developer knew the writers personally, the developer had previous coverage that primed the current coverage, the developer's PR firm has relationships with the outlets). The published descriptions emphasize the coverage; the relational infrastructure that produced the coverage is invisible.


A second pattern: the launches that get described as "we got covered by major creators" often have specific hook-creator match that the developer worked hard to engineer (the game was specifically designed to be streamable in ways that match certain creators' content patterns; the demo was tuned to land on streamers' typical session lengths). The matching work is invisible from the published outcome; the creator coverage looks more organic than it was.


A third pattern: launches that get described as "discoverability is broken; nobody covered our game" sometimes underweight the outreach work the developer did or did not do. The honest pattern in indie outreach is that 2-8 pieces of press and 4-15 pieces of creator coverage are realistic for a well-pitched game with targeted outreach; "nobody covered us" sometimes means "we sent 30 generic emails and got 2 responses, which we interpreted as nobody." Realistic expectations calibrate to the outcome of targeted outreach; cleaner attribution of outcomes to inputs would help indies understand what to expect.


The unhelpful pattern in public discourse: indie launches are sometimes described in dichotomous terms ("strong launch" vs "quiet launch") that under-represent the spectrum of realistic outcomes. Most indies in the current environment with the four-week template and targeted outreach produce moderate launches: meaningful but not viral, sustainable but not life-changing. The moderate launch is the norm; the dichotomous framing produces unrealistic expectations in both directions.


## 17.10 Decided vs Defaulted


The Defaulted path on press and creator outreach is the 2015-era press-heavy allocation: most of the outreach list is press writers (because that's where the indie tradition focused), the demo is mentioned but not foregrounded, the personalization is surface-level (name in the salutation, generic body), the creator outreach is an afterthought or absent. The outreach produces the predictable post-2020 result: low press response rate (because press outlets cover fewer indie games today and the field is more competitive), minimal creator coverage (because creators were the wrong fraction of the list), and Wishlist accumulation calibrated to the wrong economics. The developer attributes the modest results to market saturation; the actual cause is allocation calibrated to a market that no longer exists.


The Decided path is the post-2020 allocation: roughly 60% creators / 25% press / 15% community curators, with personalization that demonstrates specific engagement with the recipient's recent work, the demo as the lead asset (because creators evaluate by playing not by reading), and a 50-100 contact total targeted by audience-game fit. The outreach produces moderate-to-strong response rates because the allocation matches where indie discoverability has actually moved; the cumulative coverage drives Wishlist accumulation that compounds with the four-week template's other activities.


Defaulted is what happens when the developer's intuitions are calibrated to an earlier era's indie market and they have not explicitly updated. The intuitions feel current because the developer has been in the field. The market has moved; the intuitions have not. Decided requires explicit recalibration: looking at the changed economics, accepting that "Kotaku covered my game" is no longer the launch-driving outcome it once was, and re-allocating accordingly. The recalibration is uncomfortable for developers who came up in the 2010s; doing it anyway is the difference between the launch outcome the work earned and the launch outcome the era favored.


## 17.X Exercises


### Concept Check


**Q1.** What are the three changed economics of post-2020 indie discoverability, and why do they matter for outreach allocation?


Hint
Press, creators, algorithms.


**Answer:** (1) *Press leverage has decreased substantially*: per-piece Wishlist accumulation is 50-500 today vs ~5,000 in 2015. Press is still worth pursuing but is no longer the primary driver. (2) *Influencers are the dominant channel*: streamers, YouTubers, and TikTok creators have direct audience relationships that produce higher per-piece conversion than press. (3) *Algorithmic platforms gate visibility*: Steam, YouTube, TikTok, and Twitter algorithms determine what reach indie games achieve; coverage that doesn't trigger amplification stays small. These matter for allocation because a 2015-style press-heavy outreach under-performs today. A creator-heavy split (~60%) matches the current conversion economics.


**Q2.** Why do I recommend using the demo as the lead asset in outreach?


Hint
The demo produces engagement; the trailer produces context.


**Answer:** Because press writers and creators evaluate games by playing them, not by watching trailers. A creator who plays the demo for 5-10 minutes has engaged with the game and has a basis to decide whether to cover it; a creator who watched a 90-second trailer has not. Leading with the demo (a Steam key) raises the probability of actual engagement; leading with the trailer raises the probability of view-and-forget. The demo is also where the signature moment lands (Chapter 13), giving creators the hook they need to motivate coverage. The trailer is supplementary.


**Q3.** Why is "Kotaku covered my game and nothing much happened" the norm today rather than a failure?


Hint
The per-piece impact has changed.


**Answer:** Press's per-piece impact has declined substantially since 2015. The same level of coverage that produced 10,000 Wishlists in 2015 produces 200-500 today. The press hit is real and produces credibility signal and some Wishlists, but not the launch-driving outcome the developer's 2015-era intuition expects. "Nothing much happened" reflects the gap between 2015 expectations and post-2020 economics. Recalibrated: a press hit producing 300 Wishlists is a success today, not a failure. Launches succeed on the cumulative effect of multiple pieces plus creator coverage plus algorithmic amplification; single press hits are contributing factors, not determining ones.


### Application Problems


**Q1. (Spine-project)** Alex has 60 contacts in the outreach list at week -3. Apply the post-2020 allocation: how should they be distributed across press, creators, and community curators, and what is the expected output of the outreach?


Hint
Apply the post-2020 allocation.


**Answer:** Allocation for Alex's puzzle game:


*Press (15 contacts)*:


- 3-4 major outlets that cover indie games (Polygon, RPS, etc.) with puzzle-game-friendly writers identified specifically.
- 5-6 specialized indie outlets (indie game blogs, newsletters, etc.).
- 3-4 puzzle-game-specific writers (people who write about puzzle games specifically, including Substack writers).
- 2-3 local or regional outlets where Alex has any connection or hook.


*Creators (38 contacts)*:


- 8-10 mid-tier puzzle-game streamers and YouTubers (1,000-50,000 average audience).
- 6-8 indie-focused YouTubers (curated channels covering indie games).
- 8-10 genre-specific puzzle-game YouTubers (smaller audiences, higher precision).
- 4-6 TikTok creators making indie game or puzzle content.
- 6-8 streamers and creators in adjacent genres (mechanical games, design-focused content) where the audience overlap is meaningful.


*Community curators (7 contacts)*:


- 2-3 moderators of puzzle-game Discord servers Alex has been engaging with.
- 2-3 Steam curators with puzzle-focused recommendation pages.
- 2 subreddit moderators or active community members in puzzle-game subreddits.


*Total: 60 contacts*, with creators getting the majority (63%), press at 25%, community at 12%. The proportions match the post-2020 economics.


*Expected output* over the four-week template:


- *Press response rate*: 2-5 of 15 (13-33%) produce coverage. Expected: 2-4 pieces of press coverage over launch window.
- *Creator response rate*: 6-15 of 38 (16-39%) produce coverage. Expected: 6-12 pieces of creator coverage over launch window. Coverage formats: video reviews, streams, Let's Play series, TikTok clips.
- *Community curators response*: 4-6 of 7 (57-86%) likely respond positively because Alex has been engaging with them; coverage takes the form of Discord shares, Steam curator pages, subreddit posts.


*Expected Wishlist accumulation from outreach*:


- Press: 300-2,000 Wishlists cumulative (varies widely by which outlets cover).
- Creators: 1,000-15,000 Wishlists cumulative (heavily dependent on which mid-tier streamers cover and whether any TikTok content goes algorithmic).
- Community curators: 100-500 Wishlists cumulative.


*Total Wishlist accumulation from outreach*: 1,400-17,500 over the pre-launch period, with the median outcome around 3,000-5,000. Combined with the Steam page's organic Wishlist accumulation and the demo's Wishlist push, the launch-day Wishlist target is 5,000-15,000 (the range reflects the wide variability of indie launches).


The outreach work itself: 60 personalized emails over week -3, sent 8-12 per day. Each email takes 15-30 minutes including the personalization research. Total work: ~20-30 hours over the week. This is substantial but is the explicit pre-launch work this playbook calls for.


**Q2.** A developer is contacted by a top-tier streamer (1M+ subscribers) who wants to play their game. Apply the playbook: what should the developer do, and what should they not assume?


Hint
Opportunity is real; expectations need calibration.


**Answer:** Response:


1. *Respond quickly and helpfully*: the streamer's interest is genuine opportunity; engaging promptly maintains the opportunity. Provide whatever they need (game key, press kit, any additional materials).


2. *Treat the streamer like a partner, not a transaction*: ask what they need to make the coverage as good as it can be; offer to be available for questions; accommodate their schedule and content preferences.


3. *Prepare for the possible algorithmic effect*: top-tier streamers can produce concentrated Wishlist accumulation in short timeframes (sometimes 1,000-10,000+ Wishlists in a day from a stream). The Steam page should be ready (Chapter 15 polished), the demo should be live, the server infrastructure (if any) should handle the spike.


4. *Plan for the post-stream tail*: viewers who Wishlist after the stream will continue to evaluate the game for days and weeks. Be ready for the post-stream interest with social media engagement and community responsiveness.


What the developer should not assume:


1. *That coverage equals viral success*: even top-tier streamer coverage does not guarantee viral outcomes. The stream might produce 500 Wishlists or 50,000; the variance is large. Plan for the range, not for the upside.


2. *That this coverage replaces other marketing*: the streamer's coverage is a contribution; it does not eliminate the need for other channels. Continue the four-week template (Chapter 14) and the four-channel rule (Chapter 16). The streamer's coverage is added to the existing plan, not substituted for it.


3. *That the coverage means the launch is now successful*: the launch outcome will be determined by the cumulative effects of all channels and the algorithmic response. Single creator coverage, even at top tier, is one input. Wait for the launch to see the actual outcome.


4. *That the streamer's audience will translate uniformly*: streamer audiences are calibrated to the streamer's content style; if the game fits the streamer's typical content, the conversion is higher; if the game is unusual for them, the conversion may be lower. Estimate conservatively.


5. *That this opportunity will repeat*: top-tier streamer coverage is rare and is usually a single-event opportunity. Do not plan for a sequence of similar opportunities; this one is what is on offer.


The streamer's interest is a meaningful event but is one event. Indie launches with top-tier coverage have produced everything from major commercial successes to modest commercial outcomes depending on game fit, timing, and algorithmic luck. Engage with the opportunity fully; do not over-stake the entire launch on it.


For Alex specifically, this scenario is unlikely (top-tier streamers do not often reach out to small puzzle games), but if it happened, the response would be: engage promptly, prepare infrastructure, continue the plan, expect a range of outcomes.


**Q3. (Self-diagnosis)** Review your own past outreach (if any) or your planned outreach: does the allocation reflect the post-2020 economics or the 2015 intuitions? What changes if you apply the creator-heavy allocation?


Hint
Check the press-to-creator ratio.


**Answer:** This is a self-diagnosis. Patterns commonly seen.


If your past outreach was press-heavy (most contacts were press writers, few were creators): you likely under-performed for the work invested. Press-heavy outreach in the current environment produces fewer Wishlists per hour of work than creator-heavy outreach. The next outreach should rebalance toward creators (60%+ of contacts), press at 20-30%, community curators at 10-15%. The total work is similar; the allocation is different.


If your past outreach was generic (no clear allocation, sent to whoever seemed relevant): use explicit allocation based on the changed economics. The work is similar but the targeting is more deliberate; the response rate and conversion both improve.


If your past outreach was creator-heavy already: this allocation is reinforced. Check whether the personalization standard is high; sometimes creator-heavy outreach uses lower personalization than press outreach because the volume is higher, but the personalization matters equally. Ensure each creator email shows genuine engagement with their content.


If you have not yet done outreach: this gives you the allocation in advance. Build the outreach list with the 60% creator / 30% press / 10% community curator split as the default. Adjust based on your game's specific match (some games' audiences are more creator-amenable; some are more press-amenable; calibrate to your audience). The default is a strong starting point.


The pattern worth flagging: developers who came up in the 2010s often have residual intuitions calibrated to that era. The intuitions feel current but produce post-2020 outcomes that under-perform. Explicit allocation by category, calibrated to current economics, overrides the residual intuitions. This is not an opinion about what should be the case; it is an observation about what is the case in the current market.


### Think Deeper


**Q1.** Creators are the dominant channel in the current environment. But some indie launches succeed primarily through press coverage. Are these exceptions or counterexamples?


**Discussion:** They are exceptions that confirm the rule's structure, not counterexamples to it.


Three exception classes recur. *Critical-darling narrative games* sometimes drive strong press outcomes because reviewers engage more deeply with narrative work than with, say, action; a narrative game covered by critically-respected outlets can produce something closer to the 2015 pattern. *Awards-track and festival-track games* benefit from coverage that is part of an established pipeline (IGF, DICE, BAFTA) — the coverage is the pipeline's mechanism, not generic press. *Established-studio releases* leverage prior relationships first-time indies cannot.


These share a feature: the coverage is not generic press but press connected to specific value the outlet provides — critical voice, awards pipeline, established relationships. The post-2020 economics still hold generally; the exceptions are cases where structural features produce outsized value.


For most indies, the exceptions do not apply. First-time indies without award positioning or press relationships face the post-2020 economics directly, and the creator-heavy allocation matches that case. Indies who genuinely fit an exception case can recognize it and adjust outreach accordingly; the failure mode is assuming you are an exception when you are not. Base rates govern; exceptions are real but earned.


**Q2.** Consider the relationship between creator coverage and algorithmic amplification. I mention both but treat them somewhat separately. Are they distinct phenomena or the same phenomenon?


**Discussion:** They are related but distinct, and treating them separately is useful for outreach strategy.


Creator coverage produces *direct effects* (viewers who Wishlist or buy) and *indirect effects* (algorithmic amplification beyond the creator's typical audience). Direct effects are predictable: a 10,000-viewer creator produces roughly that much attention at some conversion rate. Indirect effects are not: unusually high engagement triggers YouTube's recommendations; unusually high completion triggers TikTok's For You. They can multiply direct effects 10-100x but trigger only in a minority of cases.


Strategically: plan for direct effects (baseline Wishlist estimates from audience size and conversion); optimize for triggering indirect effects (clip-length signature moments, surprises that read on video, stream-friendly hooks); do not depend on indirect effects — budgeting for algorithmic amplification is gambling.


The distinction matters because chasing virality warps design toward shareable moments at the cost of depth. The better posture is to design for the actual play experience and accommodate stream-friendliness only where it does not compromise design. Algorithmic amplification is the modern lottery-ticket aspect of indie launches; not depending on it while not refusing it either is the realistic posture.


**Q3.** A press hit producing 300 Wishlists is a successful press hit in the current environment. But many indies still feel disappointment when press hits do not produce more. How should developers psychologically prepare for the realistic outcomes of post-2020 press coverage?


**Discussion:** The preparation is partly cognitive (recalibrating expectations) and partly emotional (processing the gap between hopes and outcomes).


Cognitively, calibrate to the current range — 50-500 Wishlists per piece is realistic; thousands is rare upside. Think cumulatively: five pieces averaging 200 Wishlists is a meaningful 1,000 even when each feels small. Separate Wishlist effects from other coverage effects: a piece producing 300 Wishlists also produced credibility, audience build, and possible network effects whose total exceeds the count.


Emotionally, accept that the 2015-era press dream is over. A developer whose mental model still includes "major press drives launches" needs to mourn it and replace it with current reality — a real psychological transition. Find meaning in the engagement itself: a writer who covered your game read it carefully and contributed to public discourse about it; that has value the Wishlist count does not capture. Avoid comparing your modal piece to outlier pieces — the disappointment is unjustified by the distribution.


Indie outcomes are long-tailed. Most launches sit at the modal level; calibration to modal expectations produces satisfaction at achieving them. For Alex, the upside, if it happens, is bonus.


## Chapter Summary


The post-2020 indie discoverability environment differs structurally from 2015: press leverage has decreased substantially; content creators are the dominant channel; algorithmic platforms gate visibility. Outreach allocation should reflect the changed economics.


The realistic outreach template: 15-30 press contacts, 30-60 creator contacts, 5-10 community curators. Creator allocation dominates (~60%) because creator coverage produces higher per-piece value. Targeted, personalized outreach is the standard; the demo is the lead asset for evaluation. Coverage outputs include direct Wishlist additions, possible algorithmic amplification, credibility signal, audience build for future projects, and network effects — the total value of a coverage piece exceeds its directly attributable Wishlists.


Alex's 60-contact outreach: 25% press, 63% creators, 12% community curators. Expected output: 2-4 press pieces, 6-12 creator pieces, 4-6 community engagements; cumulative Wishlist accumulation 1,400-17,500, median ~3,000-5,000. Layer IV (Chapters 14-17) closes here; Layer V moves into post-launch.

© Socratopia — socratopia.app← PreviousMarketing for People Who Hate Marketing: The Honest MinimumNext →The First 72 Hours: What to Do, What Not to (and What "Bad Launch" Actually Means vs. Doesn't)•*Alex's 60-contact split — 25% press, 63% creators, 12% curators — projects 3,000-5,000 Wishlists at the median. If your outreach list still uses 2015-era press-heavy ratios, want to recut it together against today's economics?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: The First 72 Hours: What to Do, What Not to (and What "Bad Launch" Actually Means vs. Doesn't)


Alex hits the publish button. The game is live. The Wishlist email blast was sent 24 hours ago and is reaching inboxes; the launch social media posts are going out; the day-one patch is queued.


It is hour 0 of launch. The next 72 hours are the highest-attention window the game will ever have. The Steam algorithm is paying attention; press writers and creators who delayed coverage to launch week are publishing; players who were waiting for launch are buying and playing; the community is engaging at peak intensity.


The launch is structured so that the developer's job in these 72 hours is responsiveness, not new work. The work was done in the preceding months and the 30 preceding days. The launch is the harvest, not the planting.


But the launch is also psychologically intense, and the developer's responses in these 72 hours can amplify or dampen the launch outcome. I'll lay out what to do, what not to do, and how to think about what is happening as the hours pass.


## 18.1 What These 72 Hours Are


The 72-hour window after release is characterized by:


*Maximum visibility*: Steam algorithmically prioritizes new releases for the first 1-3 days; the game appears in "New Releases" lists, in recommended categories, and in algorithmic surfacing. Most of the game's lifetime visibility happens in this window if the launch is "modest" (most indies); if the launch breaks out, the visibility extends.


*Maximum press and creator coverage*: coverage that was prepared during week -3 and week -2 is publishing now; coverage that was queued for launch week is going live; late-deciding writers and creators are finalizing whether to cover. Most of the press coverage the game will receive happens in this window.


*Maximum player engagement*: players who Wishlisted are receiving notifications and deciding to buy; players who heard about the launch are visiting the page; community members are engaging with launch-day social media; reviews are starting to appear.


*Maximum technical stress*: any bugs that escaped final QA appear at launch; players using configurations the developer did not test will find problems; the day-one patch addresses some but new issues arise.


*Maximum developer attention demand*: emails arriving, social mentions accumulating, community channels active, technical issues emerging. The developer's inbox and channels are at peak load.


The 72 hours are not the launch event in the dramatic sense; they are the launch window in the practical sense. The work that produces the launch's outcome is largely done; the launch reveals what was prepared and responds to what unfolds.


### Common Misconception


The misconception is that launch-day actions can substantially change the launch outcome. Some matter (day-one patch addressing critical bugs; specific opportunities); most matter less than developers think. The outcome is largely set by pre-launch work — the Steam page conversion rate, Wishlist count, coverage queued, community presence. The developer who thinks "I need to push hard during launch to make it succeed" is misreading the situation: the launch is the response to prior work, not the determinant of outcome. The job during launch is to support what is unfolding, not to drive it.


## 18.2 The Do List


The do list for the first 72 hours:


*Be visible*: be available on the social platform, in the community, and on Steam discussions. Respond to comments, thank coverage, engage with players. Visibility signals that the developer is real and accessible; the launch's community-building benefits from visible developer presence.


*Ship the day-one patch*: deploy the day-one patch as planned (within the first 24 hours typically). The patch addresses the known issues from final QA; players appreciate visible responsiveness; the patch is normal launch hygiene, not a sign of failure.


*Respond to bug reports*: players who encounter bugs in the first 72 hours are doing essential QA work; their reports deserve acknowledgment and (when bugs are real) follow-up. Acknowledgment is fast; resolution is bounded; the responsiveness produces both technical improvement and community trust.


*Protect sleep*: launch is intense; sleep is the input that sustains the developer through the intensity. Schedule sleep deliberately; do not let launch-day adrenaline override the sleep budget. The next 72 hours are critical attention; deprived sleep degrades attention substantially.


*Thank coverage and amplify it*: press and creator coverage published during launch should be acknowledged publicly (social media thanks) and shared with the developer's audience. The amplification helps both the coverage's reach and the relationship with the writer or creator.


*Watch the Wishlist-to-sale conversion*: Steam analytics show conversion patterns; the first days reveal what the actual conversion rate is. The data is information about the launch's specific economics; it does not require immediate action but should be noted for later analysis.


*Take care of immediate critical issues*: if a critical bug emerges (game-breaking, crash-on-launch for many players, achievement system broken), it requires immediate response. The day-one patch can be expanded; an emergency patch can be deployed. Critical issues are different from normal launch noise and warrant the attention.


## 18.3 The Don't List


The don't list for the first 72 hours:


*Don't read every comment*: comments, reviews, and social media mentions accumulate quickly during launch; reading all of them is impossible and is also psychologically harmful. The negative comments stand out and can dominate the developer's emotional experience even if they are a minority. Read a sample; do not try to read all.


*Don't refresh the storefront obsessively*: refreshing the Steam page or sales dashboard every few minutes is a recognizable launch-anxiety behavior. It does not change the numbers; it does drain attention. Check periodically (every 4-6 hours during launch day; daily after); resist the compulsive refresh.


*Don't restructure the game in response to early reviews*: the first reviews include some that suggest design changes. Some suggestions are valid; most are individual taste; restructuring the game in response to early reviews is rarely the right move. The launch is the launch; the game is the game. Wait for patterns to emerge before considering structural changes.


*Don't argue with reviewers in public*: a negative review is the reviewer's view; arguing publicly damages the developer's reputation and does not change the review. Acknowledge to yourself privately, learn from valid criticism, ignore unfounded criticism. Public arguments are corrosive.


*Don't promise patches you cannot deliver*: in the heat of launch, the developer may promise fixes for everything reported. Many cannot be delivered. The unfulfilled promises produce community frustration. Promise only what you can deliver; communicate timelines honestly.


*Don't compare your launch to other indies' launches*: every launch's circumstances differ; comparison produces unproductive emotional responses. Especially do not compare to viral launches; they are outliers, and comparison produces unrealistic expectations.


*Don't make major decisions about the project in this window*: the launch is too high-intensity for major decisions. Decisions about post-launch support, pricing changes, sequel planning, or business direction should wait for the post-launch calm (after the 72 hours, typically week 2-4 post-launch). The launch is for responsiveness, not strategic decisions.


*Don't crash from launch-day adrenaline*: launch produces a stimulant response; the day after often produces a crash. Plan for the crash; do not commit to high-intensity work on launch day plus three; the post-launch period has its own demands and they need conserved energy.


## 18.4 What "Good Launch" Means


The launch's success is not determined by Wishlist count, sales numbers, or social media virality alone. A working definition:


### Definition: A Good Launch


A *good launch* is one in which the game reached the intended target audience in numbers calibrated to the project's actual quality and to the marketing input invested. The game is in front of the players who would love it; those players are buying and engaging at rates that reflect the game's appeal to them; the launch is producing a sustainable post-launch foundation.


A good launch is not necessarily a commercially viable launch (the game may produce revenue below development cost; this is the median outcome for Steam indies and is not "bad" in the launch sense; it is what most indie launches produce). A good launch is also not necessarily a viral launch (viral launches are outliers and are not the target here).


For Alex's puzzle game, a good launch means: puzzle-game enthusiasts encounter the game; the demo conversion produces meaningful sales (some percentage of demo-players buy); the press and creator coverage extends the reach; the post-launch community forms; ongoing word-of-mouth sustains modest sales over months. The numbers are calibrated to the puzzle-game indie market: probably hundreds to low-thousands of first-week sales, low-thousands to low-tens-of-thousands over the launch month, with longer-tail accumulation over the project's lifetime.


## 18.5 What "Bad Launch" Actually Means


It's worth distinguishing between several configurations that get called "bad launch" but mean different things.


*Configuration 1 — Launch with technical problems*: the game has crashes, broken features, or major bugs at launch. This is "bad" in the operational sense: players are not getting the experience the game promises. The remedy is rapid patching (Chapter 19 covers the cadence). Recovery is possible; the launch is impaired but is not the entire project's outcome.


*Configuration 2 — Launch with poor reception*: players who buy are giving negative reviews; the game's quality is being criticized; the response is harsher than the developer expected. This is "bad" in the reception sense. It is also unusual; most indie launches have mixed reviews with both positive and negative perspectives. A genuinely poorly received launch suggests the game has design problems that the development process did not catch (often because friends-and-family testing was the primary playtest source, per Chapter 8). The remedy is to evaluate the criticism honestly; some criticism is taste, some is design, some is technical. Address what is addressable.


*Configuration 3 — Launch with low sales*: the game's sales numbers are below the developer's expectations. This is what most developers mean by "bad launch," and it is also the most commonly misdiagnosed configuration. Low sales relative to *expectations* depends on the calibration of expectations. If expectations were calibrated to indie market reality (low-thousands to low-tens-of-thousands sales over launch month for most indie games — working range, see Ch1 §1.0), then sales matching this range are not "bad"; they are calibrated. If expectations were calibrated to viral hopes, sales matching the indie median are "below expectations" but are not actually below the realistic outcome. The remedy: recalibrate expectations to the realistic outcome distribution.


*Configuration 4 — Launch that did not happen*: the game was published but the pre-launch process was not executed; the launch is essentially invisible. This is the configuration most commonly described as "indie discoverability is broken." The analysis: the launch was not invisible because the market is broken; it was invisible because the pre-launch work was not done. The four-week template (Chapter 14) is the work that produces visibility; without it, the launch happens algorithmically silently. The remedy is to do the work for the next project; the current launch's outcome is largely set.


The honest reframing: most indie launches that get described as "bad" are configuration 3 (sales calibrated to indie market reality but below developer hopes) or configuration 4 (insufficient pre-launch work). Configurations 1 and 2 (technical problems and poor reception) are less common but are visible and addressable. The playbook's launch outcomes are calibrated to the realistic indie market; matching them is not failure.


## 18.6 The Emotional Curve


The first 72 hours have a recognizable emotional curve.


*Hour 0-6 (launch and immediate response)*: high adrenaline; intense engagement; rapid responses to incoming activity. The developer is operating on launch energy. Sleep is not pressing; food may be skipped; attention is on the launch.


*Hour 6-24 (initial pattern emerges)*: the launch's initial trajectory becomes visible; some Wishlists converting, some coverage published, some players engaging. The developer's emotional state varies with the trajectory. Sleep becomes important; the day-one adrenaline should not extend into a full sleepless 24 hours.


*Hour 24-48 (the day 2 settling)*: the launch's pattern becomes clearer; the day 1 was the spike; day 2 is the calibration. The emotional state often dips here as the spike's intensity declines; this is normal and is not a sign of launch failure. The developer's energy reserves are starting to deplete; sleep is critical.


*Hour 48-72 (day 3 stabilization)*: the launch's pattern is settled; the algorithm has formed its view of the game's reception; future activity will be on the post-launch curve. The developer is often tired and may experience post-launch depression as the intensity ends.


The post-launch depression is real and is the topic of broader discussion in indie communities. The cause is structural: months of high-intensity work culminating in the launch, followed by a sudden drop in attention demand. The developer's nervous system was calibrated to high intensity; the intensity ends; the calibration takes time to readjust. The depression is not a sign of launch failure; it is the predictable post-intensity recalibration.


The response: plan for the post-launch depression in advance. Schedule the first week post-launch as a deliberate low-intensity week with sleep, rest, and minimal commitments. The post-launch support work (Chapter 19) begins in week 2 post-launch, not immediately. The developer needs the calibration period.


If the recovery extends past two weeks, if you find yourself unable to engage with normal activities for longer, or if you are noticing thoughts of self-harm: this is past the structural-recalibration window and is in the territory where external support helps. The categories worth knowing about, without prescribing any of them:


- *Game-developer-specific peer support*: organizations like [Take This](https://www.takethis.org) (mental-health support specifically for the games industry) maintain ongoing resources, crisis training, and community spaces. Specifically for indie devs, they understand the launch-depression pattern as one of the recognized stress shapes of the industry.
- *General mental-health professionals*: a therapist, psychologist, or psychiatrist as appropriate for your situation and jurisdiction. Many will offer initial consultations on shorter notice if you describe the situation honestly.
- *Crisis lines* (if you are in immediate crisis with thoughts of self-harm): in the US, 988 (Suicide &#x26; Crisis Lifeline); in the UK, Samaritans 116 123; in many other countries, similar dedicated lines exist — [findahelpline.com](https://findahelpline.com) lists them by country.


None of these substitutes for professional judgment about your specific situation. They are pointers to support categories worth knowing exist; the decision to use any of them is yours. The book takes no clinical position; what it does take a position on is that the post-launch crash is real, is widespread, and is one of the moments where reaching out is honest, appropriate, and structurally healthy rather than a sign of failure.


One framing worth flagging before the exercises: when reading indie launch postmortems, look for honest description of the pre-launch process and the post-launch emotional trajectory, not just launch metrics. The "we pushed hard during launch and made it succeed" narrative overweights launch-week effort and underweights the pre-launch preparation that actually produced the outcome. Launches are patterned; they respond to structural inputs. The "launches are hard" framing collapses the decomposition; the playbook keeps it.


## 18.7 What the Postcard View Doesn't Show


Launch-day postmortems are dense with launch-day narrative. The first-hour numbers, the press coverage that landed, the social media moments, the specific event when a streamer covered the game, the technical issues and how they were handled. The launch day is dramatic; the dramatic is what gets retold; the retelling structures the developer's own memory of the launch as a launch-day event rather than as the culmination of a 30-day process.


What the launch-day-centered retelling hides is the work that produced the launch day's specific shape. The Wishlist count at launch was built over months; the press writers who covered on launch day were reached in week -3 with personalized outreach; the creator videos that went up in launch week were the result of demo keys sent two weeks earlier; the algorithmic visibility on launch day was supported by the Wishlist accumulation curve over the pre-launch period. Each launch-day event has a pre-launch counterpart that produced it; the launch-day retelling drops the pre-launch counterpart because the pre-launch work is invisible from the launch-day vantage point.


The cumulative effect on aspiring indies is the launch-as-event misconception §18.1 names. New indies absorb the launch-day narrative, plan their launches as launch-day events, and discover that without the pre-launch work the launch day has nothing to produce. The launch-day visibility, coverage, and engagement that the postmortems describe are dependent on inputs the postmortems do not foreground. Modeling on the visible launch-day shape without the invisible pre-launch shape reproduces the indie-discoverability-is-broken interpretation when the actual cause is the missing pre-launch process (Chapter 14).


The honest reference: when you read a launch postmortem with strong launch-day numbers, ask what the Wishlist count was at launch and what the pre-launch outreach looked like. The numbers reveal the structural inputs; the launch-day theatrics are downstream of them. Launches respond to inputs; the visible day reveals the inputs without naming them.


## 18.8 Decided vs Defaulted


The Defaulted path on the first 72 hours is to be reactive. The launch goes live; the developer starts reading comments, refreshes the storefront every few minutes, responds to every mention, argues publicly with the first negative reviewer, skips sleep on launch night, makes a major decision about pricing or scope at hour 30 under sleep deprivation, and is in worse condition by hour 72 than they were at hour 0. The launch outcome is largely set by pre-launch work and is essentially unaffected by the developer's launch-week behavior; the developer's behavior affects only the developer.


The Decided path is the launch-day structure planned in advance: scheduled sleep across all three nights (defended against launch-day adrenaline), explicit cadence for storefront checks (every 4-6 hours, set by timer), sampling rather than exhaustive reading of comments and reviews, no public arguments with reviewers, day-one patch staged and triggered at hour 6-12, decision-deferral commitment in writing (no major decisions until week 2 post-launch), and a community-support check-in plan for the emotional intensity. The structures together produce a launch experience that is intense but survivable, with the developer's capacity for the post-launch period preserved.


Defaulted feels like responsiveness to the launch's stakes; the stakes feel high, and stepping back feels like abandoning the project at its most important moment. The launch's outcome is calibrated by the pre-launch work; the moment of public availability is the *least* leveraged moment in the project for further developer action. Decided respects this honestly: the launch is the reveal of prior work, not the production of new work; the developer's job is to support the reveal, not to drive an outcome that is already largely set.


## 18.X Exercises


### Concept Check


**Q1.** What characterizes the first 72 hours after a launch, and why do I argue that the developer's actions during this window matter less than they think?


Hint
The pre-launch work has already set most of the outcome.


**Answer:** The first 72 hours feature maximum visibility (Steam algorithm prioritization, peak press and creator coverage, peak player engagement), maximum technical stress (bugs surface; untested configurations break), and maximum attention demand on the developer. Launch-day actions matter less than developers think because the outcome is largely set by pre-launch work: page conversion rate, Wishlist count, queued coverage, community presence. The launch reveals what was prepared; the developer's job is to support what is unfolding (day-one patch, opportunity response, technical triage), not to drive the outcome from scratch. That driving was done in the preceding months.


**Q2.** Name three items on the do list and three on the don't list for the first 72 hours, and briefly explain why each matters.


Hint
The do list supports the unfolding launch; the don't list prevents damage.


**Answer:** Do: (1) *Be visible* — respond to comments and engage with players; presence strengthens community-building. (2) *Ship the day-one patch* — deploy in the first 24 hours; visible responsiveness builds trust. (3) *Protect sleep* — deprived attention degrades the next 72 hours and worsens the post-launch crash.


Don't: (1) *Don't read every comment* — negatives dominate the emotional experience even when a minority; sample. (2) *Don't argue with reviewers publicly* — arguments damage reputation, change nothing. (3) *Don't make major decisions in this window* — defer pricing, sequels, direction to weeks 2-4 post-launch.


**Q3.** Distinguish the four configurations called "bad launch" and explain why most "bad launches" are configuration 3 or 4.


Hint
The configurations are distinct phenomena often conflated.


**Answer:** Config 1 (technical): crashes or major bugs. Config 2 (reception): harshly negative reviews. Config 3 (low sales): below developer expectations. Config 4 (launch that didn't happen): published but pre-launch process not executed; algorithmically invisible.


Most "bad launches" are 3 or 4. Config 3 is misdiagnosed when expectations were calibrated to viral hopes rather than the realistic distribution; indie-median sales look like failure only against the wrong baseline. Config 4 is the structural failure mode — launches without the four-week pre-launch process (Chapter 14) are algorithmically silent. Configs 1 and 2 are rarer but visible and addressable.


### Application Problems


**Q1. (Spine-project)** Alex's launch is underway. Hour 12 post-launch: 800 Wishlists have converted to sales (a 10% conversion rate from a Wishlist count of 8,000); 2 press pieces published; 5 creator videos live; 1 stream in progress; the social media is active with positive but small response; one critical bug has been reported by 3 players (the game does not save correctly on a specific OS configuration). Apply the playbook: what should Alex be doing in the next 12 hours?


Hint
Triage the situation; act on what matters.


**Answer:** Alex's situation at hour 12:


*Assessment*: the launch is on a moderate-positive trajectory. A 10% Wishlist-to-sale rate at hour 12 is at the low end of the 10-25% release-day range from Ch14 §14.1, which is normal — the remainder of Wishlists convert (or don't) over the following weeks. 800 sales in 12 hours is meaningful; if the rate sustains, day 1 closes with 1,200-1,500 sales. Press and creator coverage is moderate; the social response is positive. The critical save bug needs attention.


Actions for the next 12 hours:


1. *Fix the save bug (highest priority)*: the save bug affects players' ability to play the game; it is a configuration 1 problem (technical) and needs immediate response. Alex investigates the bug: which OS configuration, what is the error, can it be reproduced. If the day-one patch is not yet deployed, include the fix in the patch; if the patch is already out, prepare an emergency patch. Communicate to affected players that the issue is acknowledged and a fix is coming. Deploy the fix within the next 12-24 hours.


2. *Continue day-one patch deployment*: if the patch has not gone out yet, deploy now with the bug fix included. Visible responsiveness to the bug is community-trust building.


3. *Thank press and creator coverage*: each of the 2 press pieces and 5 creator videos should get a brief public thank you (a social media post with the link, tag the writer or creator). The amplification helps coverage reach and creator relationship.


4. *Engage with the active stream*: the in-progress stream should get a brief acknowledgment from Alex (a chat message or a social post). Direct engagement with streamers during their streams is valuable when not intrusive.


5. *Respond to bug reports*: the 3 players who reported the save bug should get individual acknowledgment ("Thanks for the report, working on a fix, will update when deployed"). Other bug reports as they arrive get similar acknowledgment.


6. *Sleep*: in the next 12 hours, Alex must sleep at least 5-7 hours. The launch-day adrenaline produces a temptation to skip; the discipline rejects this. Sleep enables the next 60 hours of responsiveness.


7. *Do not refresh the storefront obsessively*: check sales analytics 3-4 times in the 12 hours (every 3-4 hours). Resist more frequent checking.


8. *Do not read every review*: skim 5-10 reviews to get a sense of reception; do not try to read all. Note patterns ("3 reviews mentioned the save bug"); do not engage individually.


9. *Maintain the launch-day social presence*: post 2-3 social updates in the 12 hours (thanks for support, link to a coverage piece, a small celebration of milestone reached). Do not over-post.


The launch is going well by the playbook's calibration; the work is responsive support, not driving. The save bug is the one real action item; the rest is presence and discipline.


**Q2.** A developer at hour 36 of their launch has been awake for 30 hours, has responded to 200 comments, has argued with one negative reviewer, has refreshed the storefront approximately every 10 minutes. They are exhausted and emotionally volatile. Apply the playbook: what intervention is appropriate?


Hint
The developer is in the failure-mode trajectory.


**Answer:** The developer is in the Defaulted-path trajectory this chapter warns against. Intervention:


1. *Sleep immediately*: the developer must sleep for at least 6-8 hours. The 30 hours awake is producing degraded attention, emotional volatility, and impaired judgment. No further work should happen until after sleep. If a friend or partner is available, they should support the sleep decision; the developer may resist out of launch-anxiety.


2. *Identify and undo the harm from the public argument*: the argument with the negative reviewer is public and visible; it should be addressed. Options: (a) delete the developer's argument posts if possible; (b) post a brief acknowledgment that the developer was tired and responded inappropriately, with an apology to the reviewer if the situation warrants. The specific response depends on what was said, but the principle is to reduce the damage. Public arguments are corrosive; visible recognition that the developer recognizes the misstep partially restores reputation.


3. *Stop reading comments*: the 200 comments read have done their damage; no more reading until the developer has rested. After rest, sample 10-20 comments rather than continuing exhaustive reading.


4. *Set storefront-check intervals*: every 4-6 hours, not every 10 minutes. The 10-minute interval is anxiety-driven and produces no value. Use a timer to enforce the interval if necessary.


5. *Plan the post-launch recovery*: the developer will likely experience the post-launch crash starting in 24-36 hours (around launch day 3). Schedule the first week post-launch as deliberate low-intensity time: sleep, exercise, no major commitments. The recovery is necessary regardless of the launch's outcome.


6. *Get support*: if the developer has community, partner, or therapist support, engage them. The launch's emotional intensity is real and is harder to navigate alone. Reaching out is not a sign of weakness; it is appropriate response to high-intensity events.


7. *Defer all major decisions*: any thoughts about post-launch changes, pricing adjustments, sequel planning, or business direction should be deferred to weeks 2-4 post-launch. The current emotional state is not capable of strategic decisions.


This scenario is the failure mode the playbook is designed to prevent. The developer's launch-day behavior has compounded the launch's natural intensity into self-inflicted damage. The launch outcome is largely set; the developer's behavior is not affecting the outcome much but is degrading the developer's experience and future capacity. The intervention is to stop the degradation, recover, and resume normal function for the post-launch period.


For Alex (who, by preparation, should not arrive at this scenario), the prevention is: protecting sleep, sampling rather than exhaustively reading, deferring decisions, planning for the crash. The structures prevent the trajectory.


**Q3.** A developer's launch produces 200 sales over the first week. Their expectations were 5,000 sales. They feel the launch was a failure. Apply the configuration analysis: what is the honest reading?


Hint
Examine both the expectations and the actuals.


**Answer:** Apply the configuration analysis:


*Configuration 1 (technical)*: was the game broken at launch? If not (most cases), this is not the issue.


*Configuration 2 (reception)*: are the 200 buyers giving harsh reviews? If the reviews are mixed or positive (which is the typical case), reception is not the issue; the small sample of 200 buyers is producing reasonable signal but is not driving the perception of failure.


*Configuration 3 (low sales vs expectations)*: 200 sales over a week is at the low end of the indie spectrum but is not unusual for indie games without strong pre-launch process. The question is the calibration of the 5,000 expectation: was it based on indie market data or on viral hopes?


*Configuration 4 (insufficient pre-launch)*: what was the pre-launch process? If the four-week template (Chapter 14) was executed and the four-channel marketing (Chapter 16) was sustained, the 200 sales suggests audience-game fit is small or game quality is below expectations. If the pre-launch process was not done, 200 sales is the predictable outcome of skipping the work; the launch is configuration 4.


Most likely diagnosis: the launch is some combination of configuration 4 (insufficient pre-launch process) and miscalibrated expectations (configuration 3 with unrealistic baseline).


Honest analysis steps:


1. *Audit the pre-launch process honestly*: was the four-week template executed? How many press and creator contacts did the outreach reach? What was the Wishlist count at launch? How much marketing was sustained during development? If any of these are below the playbook's minimums, the launch outcome is calibrated to the under-investment, not to the game's quality.


2. *Calibrate the expectation*: 5,000 sales week 1 is achievable for indies with strong pre-launch process and games with strong audience fit, but is above the indie median. The median is 300-3,000 sales week 1; viral launches are above 5,000. The expectation may have been calibrated to launches that received above-median performance, which is not the typical case.


3. *Distinguish "below my hopes" from "below realistic outcome"*: the launch's actual outcome (200 sales) may be below the developer's hopes but is in the realistic range for indie launches with limited pre-launch process. Recalibrating from hopes to realistic outcome changes the interpretation.


4. *Assess what is recoverable*: the launch is past; the launch-week outcome is largely set. The post-launch period (Chapter 19) can continue building sales over months. The game does not need to be commercially abandoned because the launch week was below hopes.


5. *Plan the next project differently*: the lessons from this launch (calibrate expectations, do the pre-launch work, sustain marketing across the project) become the inputs for the next project. The first launch's modest outcome is the realistic indie experience; the second launch can be substantially better if the lessons are applied.


Many first-time indies have their launch fall well below their hopes and conclude that "indie game development is impossible." Most of these launches are configuration 4 (insufficient pre-launch work) misdiagnosed as failure of the game. The game may be fine; the launch process was incomplete. The remedy is to do the process for the next project; the current outcome is what it is. The conclusion "indie is impossible" is structural overgeneralization from one launch; the conclusion "I have not yet learned the launch process" is more accurate and more actionable.


**Q4. (Self-diagnosis)** Consider your own launch (if any) or anticipated launch. What is your expected emotional curve for the first 72 hours, and what specific structures will you have in place to manage it?


Hint
Plan for the curve in advance.


**Answer:** This is a self-diagnosis specific to you. Recommendations:


*Expected emotional curve*: hours 0-6 are high adrenaline and intense engagement; hours 6-24 are pattern emergence and energy depletion; hours 24-48 are the day 2 settling and possible emotional dip; hours 48-72 are stabilization with possible exhaustion. The curve is patterned; expecting it makes it manageable.


*Specific structures to have in place*:


1. *Sleep schedule*: identify the hours you will sleep on each of the three nights. Defend the sleep. If a partner or roommate is available, ask them to support the sleep schedule against your launch-day pushback.


2. *Comment-and-review reading discipline*: decide in advance the cadence at which you will check (every 4-6 hours) and the sample size (10-20 comments or reviews per check). Commit to not exceeding the sample.


3. *Storefront-check intervals*: every 4-6 hours, set by timer. Resist the compulsive refresh.


4. *Decision-deferral commitment*: write down "no major decisions until week 2 post-launch" and post it somewhere visible. Refer to it when launch-day thoughts about major decisions arise.


5. *Day-one patch staged*: the patch is queued and ready to deploy; the deployment trigger is the day-one patch decision, which should be made at hour 6-12 based on what bugs have emerged.


6. *Community support*: identify the people you will talk to during the launch (partner, friend, indie community member). Plan check-ins. The launch is not solitary; support helps.


7. *Post-launch recovery plan*: schedule the week after launch as deliberate low-intensity time. Do not commit to high-intensity work in this week; the post-launch crash is real and recovery is necessary.


8. *Emergency-only escalation criteria*: define what counts as an "emergency" deserving deep response (critical bugs affecting many players, major opportunity arising). Anything below the threshold defers to normal launch response. The criteria prevent every launch event from feeling like an emergency.


The structures together produce a launch experience that is intense but survivable, with the developer's capacity for the post-launch period preserved. Without the structures, the launch experience is destructive in ways that affect both the launch outcome and the developer's longer-term capacity.


### Think Deeper


**Q1.** I describe the post-launch depression as predictable and structural. How does this framing help the developer, and what is the limit of the framing?


**Discussion:** The framing helps by making the experience interpretable rather than mysterious.


*How it helps*: the developer in post-launch depression often reads it as evidence the launch failed or that something is wrong with them personally. The structural framing reveals it as the predictable response to months of high-intensity work culminating in a sudden intensity drop — not a sign of failure but a sign of being human after intense work. Knowing this reduces the meta-suffering (suffering about the depression's meaning) even when the depression itself runs its natural duration. The framing also licenses practical responses: scheduling rest, conserving energy, deferring decisions, getting support.


*The limit of the framing*: post-launch depression sometimes shades into clinical depression that is not specific to the launch experience and requires support beyond the launch-recovery framing. For developers who experienced prior depressive episodes, who have other life stressors, or whose post-launch experience extends substantially beyond the typical 1-2 week recovery, the structural framing may underweight the need for professional mental-health support. Notice if the post-launch experience extends past the typical recovery window or is unusually severe; if so, engage professional support (therapist, doctor) as you would for any extended mental-health concern. The structural framing addresses the typical case; atypical cases need broader support.


The indie community sometimes dismisses launch distress ("just push through") or romanticizes it ("the launch grind"). Both underweight the real distress. Take it seriously; name the structural component honestly; seek broader support when the structural framing is not sufficient.


**Q2.** Consider the case of a launch that produces unexpectedly viral results (10x or 100x more sales than expected). I focus on under-performance; what is the recommended response for unexpected viral success?


**Discussion:** Viral success is a category of launch experience with its own response patterns.


*Immediate response*: viral launches produce sudden infrastructure stress (server load, support inbox, community channels). Prepare contingencies, expand the day-one patch, ask community members to help with moderation.


*Diagnose the cause*: distinguish algorithmic luck (a clip went off; an unexpected streamer) from genuine product-market fit. Luck does not sustain; fit does. The diagnosis shapes strategy.


*Resist treating viral as baseline*: first-week virality often does not sustain to week 2; trajectories revert toward the indie median. Do not commit to expanded scope, sequels, or hiring on viral first-week numbers — sustainable revenue is the post-virality baseline.


*Capture the opportunity while it lasts*: engage the new audience, ride the brief window.


*Plan for a sharper crash*: the contrast makes the depression more intense. Extra rest; defer major decisions to week 4. Resist pressure to commit to ambitious next projects — the second-project trap (Chapter 20) is more acute here.


*Get professional help with operations*: tax implications, contracts, and accounting needs justify an accountant or lawyer.


Most launches are not viral; the playbook's defaults are calibrated for the modal case. For Alex, viral is unlikely but possible — having these patterns in place lets them scale.


**Q3.** I focus on the first 72 hours. But the launch's actual impact unfolds over weeks and months. How should the developer think about the relationship between the 72 hours and the longer arc?


**Discussion:** The 72 hours are intense but are a small fraction of the launch's total economic and psychological arc.


The 72-hour intensity reflects attention concentration — most algorithmic visibility, press coverage, and community engagement happens in this window. The intensity tracks activity density, not the launch's full importance. The economic arc is much longer: indie games sell across their lifetime, with the first week typically producing 10-40% of first-year revenue and the rest accumulating over months. A moderate week 1 can still produce substantial annual revenue if word-of-mouth sustains and the developer keeps marketing. The psychological arc is also longer: the 1-2 week depression is followed by recovery and months of maturing relationship to the project.


The 72 hours shape but do not determine the longer arc. Handled well, they support it; handled poorly, they make the crash harder, damage community relationships, and reduce capacity. Chapter 19 builds on them; Chapter 20's second project builds on Chapter 19. The first launch is the foundation of the career.


Developers thinking only about the 72 hours should extend planning to the longer arc; developers thinking only about the longer arc should take the 72 hours seriously as foundation. The integrated experience is the indie career.


## Chapter Summary


The first 72 hours after launch are the game's highest-attention window: maximum visibility, coverage, engagement, technical stress, and developer attention demand. The outcome is largely set by pre-launch work; the developer's job in this window is to support what is unfolding, not to drive the outcome from scratch.


Do: be visible; ship the day-one patch; respond to bug reports; protect sleep; thank and amplify coverage; take care of critical issues. Don't: read every comment; refresh the storefront obsessively; restructure the game in response to early reviews; argue with reviewers publicly; promise patches you cannot deliver; compare to other launches; make major decisions in this window; crash from launch-day adrenaline.


"Bad launch" has four configurations: technical problems (patchable), poor reception (rare), low sales against unrealistic expectations (the common misdiagnosis), and insufficient pre-launch process (the most common true cause). The post-launch depression is predictable and structural; schedule recovery for the week after launch.


Alex's launch unfolds with the playbook's structure in place. The save bug is fixed in an emergency patch; sleep is protected; the pattern stabilizes by hour 72.

© Socratopia — socratopia.app← PreviousPress, Influencers, and the Post-2020 Discoverability ProblemNext →Post-Launch Support, Community, and the Patch Loop•*Alex's launch unfolds with the playbook in place — save bug patched, sleep protected, the pattern stabilized by hour 72. Want to walk through the Do/Don't lists against your own anticipated launch-week stress reactions before you hit publish?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: Post-Launch Support, Community, and the Patch Loop


Most indie projects end twice. The first ending is the launch. The second ending is when the developer stops supporting the launched game and turns to whatever comes next — and this second ending is the one indies routinely get wrong.


There are three common wrong answers to "what do I do post-launch." Push hard to maintain momentum (which produces burnout and stalls everything else). Walk away because the project is "done" (which damages the community and the player base who bought). Start the next project immediately (which splits attention between two unfinished things). None of these are the right shape.


The right shape is a *finite phase*: a defined window with a defined cadence, ending at a clear announcement. The window is typically three months. The cadence tapers within it. The announcement is honest. After that, attention shifts to the next project; the released game continues to exist, but the developer's central role ends.


Alex is at day 8 post-launch. The launch week is past, the post-launch crash hit on day 4 and the weekend went to recovery; this Monday is the first day of asking "what now." This chapter is the answer.


## 19.1 What Post-Launch Is For


Post-launch in indie context serves several purposes that should be named explicitly so the work has structure.


*Support for players who bought*: the players who bought the game deserve a working game and reasonable responsiveness to issues. Post-launch patches address bugs, balance issues, and quality-of-life improvements that affect their experience.


*Community building*: the launch produced a player base; post-launch is when that base becomes a community. A small Discord, regular community engagement, and developer responsiveness produce a community that values the game over time.


*Reputation building*: indies who handle post-launch well build reputation for reliability, which affects the next project's launch (audience trusts the developer; press and creators are more receptive).


*Information gathering*: post-launch data (player metrics, reviews, community feedback) is the most realistic input the developer has ever had about the game's reception. The data informs the next project's design, marketing, and audience-fit decisions.


*Closure*: post-launch closes the project. The developer's relationship to the project transitions from active development to past project. The closure has its own work: documentation, archival, retrospective, and the explicit moment of saying "this project is complete."


These purposes do not require continuous indefinite support. They require a defined window of focused work. The work is bounded by both calendar (months, not years) and scope (specific work types, not "anything the community asks for").


### Definition: The Finite Post-Launch Window


The *finite post-launch window* is the explicitly defined period after launch during which the developer commits to active support, patching, community engagement, and post-launch work. The window has a start (launch), a defined duration (typically 3 months), and a defined end (an honest end-of-support announcement). After the window, the developer's commitment to the project shifts from active to passive: critical bugs may still be patched but routine support ends; the community continues but without the developer's central role; the developer's attention moves to the next project.


Post-launch is a phase, not a forever-commitment. The phase ends, and the ending is part of the discipline.


### Common Misconception


The misconception is that successful indies provide infinite post-launch support. The famous cases are usually ongoing expansion/DLC development (different from support, justified by profitability) or outliers (developers extending support for personal reasons). The base rate from published indie postmortems and community accounts is 3-6 months of active support followed by a transition (working range, see Ch1 §1.0). Treating infinite support as the default is one of the most common ways indies get stuck and never start their next project — the infinite-support failure mode of §19.5.


## 19.2 The Three-Month Template


The recommended post-launch template is three months, structured as:


*Month 1 (Weeks 1-4 post-launch)*: high-engagement support phase. The day-one patch was already deployed; weekly patches for the first month address the bug reports and balance issues that accumulate from real player play. Community engagement is at peak: regular developer presence in the community channels, responsiveness to specific player issues, recognition of community contributions. The work intensity is moderate (perhaps 50-60% of pre-launch intensity); the developer is recovering from the launch but is still substantially engaged.


*Month 2 (Weeks 5-8 post-launch)*: maintenance phase. Patches slow to bi-weekly or every-three-weeks; the major issues should be resolved by now; remaining work is smaller refinements. Community engagement continues but at lower frequency; developer presence is regular rather than constant. The intensity is lower (perhaps 30-40% of pre-launch intensity); the developer is starting to think about the next project.


*Month 3 (Weeks 9-12 post-launch)*: wind-down phase. Patches reduce to one final patch or perhaps two; the community is told that active support is ending at the end of the month; final acknowledgments and thanks are given. The intensity is low (perhaps 15-25% of pre-launch intensity); the developer is mostly transitioned to the next phase of their work.


*End of month 3*: honest end-of-support announcement. The developer publishes a clear message to the community: active support is concluding; the game will continue to be available on Steam; critical bugs may be addressed in occasional future patches but routine support is ending; the developer is moving to other work; thanks to everyone who played and contributed. The announcement is honest, not apologetic; the project is complete.


The template is calibrated to most indie projects. Some games warrant longer support (commercially successful games that justify the continued investment; games with active competitive scenes that require maintenance; games where the developer chose to make extended support part of the project's identity). Some games warrant shorter support (games that shipped clean and have minimal post-launch issue accumulation; games where the developer has limited capacity).


The 3-month default is the baseline; adjustments are deliberate and explained.


## 19.3 The Patch Cadence


Within the template, the patch cadence has its own rhythm.


*Day-one patch*: deployed within the first 24 hours (Chapter 18); addresses known issues from final QA.


*Weekly patches for the first month*: each patch addresses the most-reported issues from the previous week. The cadence is sustainable for one developer at moderate intensity. The patches communicate visible responsiveness and accumulate genuine improvement.


*Bi-weekly or three-weekly patches for the second month*: as the major issues clear, the cadence relaxes. The patches address remaining smaller issues and quality-of-life improvements.


*One or two patches in the third month*: with major issues resolved, the final patches address whatever is left and any last balance or polish work. The final patch is often labeled as such ("Final Update" or "1.0.5 Final Patch") so the community knows what to expect.


Each patch should have a brief changelog: what was changed, what was fixed, any new issues introduced. The changelog is visible in the patch notes Steam displays and in the developer's communications. Transparency in patch notes builds community trust.


Patches should not introduce new content unless the new content is small and bug-fix-adjacent (e.g., a missing language localization, a fix for an achievement that was not triggering). Major new content (new puzzles, new modes, expansions) is a separate decision (§19.6) and is not part of normal post-launch support.


## 19.4 Community Engagement Patterns


Community engagement during post-launch follows a pattern.


*First two weeks post-launch*: high engagement. The developer is present in the community channels most days; responds to messages quickly; participates in discussions. The first two weeks set the community's tone; visible developer presence establishes the community as developer-supported.


*Weeks 3-6 post-launch*: regular engagement. The developer is present several times per week; responses are still timely but less immediate. Discussions are happening among community members with developer participation rather than around the developer.


*Weeks 7-12 post-launch*: light engagement. The developer is present once or twice a week; the community has developed its own rhythm; the developer's role transitions from central to occasional.


*After month 3*: occasional engagement. The developer drops in periodically (perhaps monthly) for community check-ins; the community persists without daily developer presence; the developer's primary attention is on the next project.


The transition matters: dropping community engagement abruptly damages the community; tapering it gradually matches the community's natural decay (most game communities lose active members over months naturally) and supports the community through the transition.


For Alex's puzzle game: the puzzle-game Discord that Alex has been part of since month 11 includes the post-launch community engagement. Some new players join the Discord after the launch; Alex's engagement integrates them. The community discussions include puzzle design appreciation, hint-sharing, fan-made puzzles using the game's design language. Alex's role transitions from "developer of the upcoming game" to "developer of the released game" to "creator who is now working on other things."


## 19.5 The Infinite-Support Failure Mode


The most common post-launch failure mode is *infinite support*. The developer commits to ongoing patching, ongoing community engagement, and ongoing responsiveness without a defined end. Months pass; the developer is partially engaged with the launched game and partially engaged with thoughts of the next project; the work is split; neither is fully completed.


The infinite-support pattern produces:


*Stalled next project*: the developer cannot fully commit to the next project because they are still committed to the launched one. The next project's development is slow or never starts.


*Diminishing-returns patching*: late-stage patches address smaller and smaller issues; the work-to-impact ratio degrades. The developer is producing less value per hour of patching than they would by working on the next project.


*Community dependency*: the community becomes dependent on continuous developer presence; the eventual reduction (which must happen at some point) is sharper because the dependency was built. Honest tapering produces healthier community than abrupt cutoff after long indulgence.


*Developer burnout*: the developer cannot rest because the support is ongoing; the post-launch crash recovery is incomplete because the work continued; the cumulative energy debt grows.


*Sunk-cost reasoning*: the developer feels that abandoning support now would mean "abandoning the players who bought." This is sunk-cost reasoning: the players bought a finished game; ongoing support beyond reasonable patching is bonus, not obligation. The framing of "abandonment" is wrong because finite support with honest closure is not abandonment; it is the normal arc of indie projects.


The cure for the infinite-support pattern is the defined window with the honest end-of-support announcement. The window's existence requires the developer to plan its end at the start; the announcement requires the developer to communicate the end clearly when it arrives. Both are work but both are recoverable from; the alternative is the multi-year stuck pattern.


For Alex's puzzle game, the end-of-support announcement at the end of month 3 post-launch (month 24 of the project) marks the formal end. Alex's commitment past month 24 is: critical bugs may be addressed if they emerge (rarely); the game will remain available; the community will continue without Alex's central role; Alex's attention moves to whatever comes next (Chapter 20).


## 19.6 Expansions and DLC


Some indie projects warrant post-launch content expansions (new puzzles, new modes, new chapters). The decision to make expansion content is structural and should be made explicitly.


*When expansion is justified*: the game has substantial player base; the player base has clear demand for more content; the expansion can be designed within bounded scope (a 2-month project of expansion content, not an open-ended "we'll keep adding"); the expansion's expected revenue justifies the work.


*When expansion is not justified*: the player base is small or quiet; expansion would be the developer's idea more than the player base's demand; the expansion scope is open-ended; the developer's expected revenue from expansion is low relative to the next-project's expected revenue.


For most indie launches, expansion is not justified. The work that would go into expansion is better invested in the next project, which has a fresh launch and a fresh audience-building opportunity. Expansion is an exception, not a default.


If expansion is undertaken, it is its own project with its own scope, schedule, and launch (a smaller version of the original project arc). The recommendations from earlier chapters apply to the expansion's development. The expansion is also bounded; the end-of-expansion-support announcement is its own milestone.


For Alex's puzzle game, expansion is unlikely to be justified at the spine-project scale; the project's scope (47 puzzles, three tiers of complexity) is complete and adding more would be a meaningful new project rather than a small addition. Alex's likely path is to close support at month 3 post-launch, archive the project, and consider the next project (Chapter 20).


One reframe before the Decided/Defaulted contrast: indies who end post-launch support after 3 months sometimes get criticized in indie communities ("they abandoned the game"). The criticism is misframed — finite support with honest closure is professional indie practice. Postmortems of indies stuck in infinite support sometimes describe the stuck-ness as "we cared too much about the community"; the honest framing is that they did not have a structure to plan finite support, so the community engagement extended without bounds because no bounds were set.


## 19.7 What the Postcard View Doesn't Show


The public examples of multi-year post-launch support — the Stardew Valley updates over a decade, Hollow Knight content patches, Hades' early-access-into-1.0 arc — get pointed to as "this is how indie post-launch should look." Three things are invisible in the pointing. First, these are outliers, and their support was funded by revenue at scales the median indie launch does not produce; the developer could afford to keep working because the game was paying for the work. Second, several of them are explicitly expansion/DLC development (different from support; the work was a sequence of new products, not maintenance of one). Third, the median multi-year-support case is invisible because it produced no public output: the developer stuck on patches for two years, never started the next project, eventually quit indie work entirely or shifted to consulting, and the post-launch arc never got told as a story.


The visible examples reward extended support; the invisible examples warn against it. Modeling your support arc on the visible examples reproduces the survivor-bias error this book has named repeatedly. The visible cases worked because of specific conditions (revenue scale, expansion-as-product, developer temperament); the median indie does not have the conditions, and copying the surface pattern produces the failure mode, not the success.


The honest reference: when you read an indie whose post-launch support extended for years, check whether the game was producing meaningful revenue across those years (justifying the work commercially) or was being maintained as labor of love (consuming the developer's capacity). The first is a business decision and can be right; the second is the stuck-state §19.5 names, and is more common than the public discourse admits.


## 19.8 Decided vs Defaulted


The Defaulted path on post-launch is to support indefinitely without planning the end, drift into the infinite-support pattern, stall the next project, accumulate energy debt, eventually wind down abruptly when the developer can no longer sustain the support. The post-launch period extends from 3 months to a year or longer; the next project does not start until the developer crashes out of post-launch from exhaustion.


The Decided path is to plan a finite window at launch, execute the three-month template, taper community engagement, deliver the end-of-support announcement honestly, and transition to the next project. The post-launch is bounded; the next project begins on schedule; the indie career proceeds in healthy rhythm.


Defaulted feels generous (continued support for the players who bought) but is actually less generous (the community is eventually abruptly cut off; the developer is exhausted; the next project does not happen). Decided feels harder (the explicit end is uncomfortable) but is actually more generous (the support arc is honest; the community has visibility into the developer's transition; the next project happens).


## 19.X Exercises


### Concept Check


**Q1.** What is the finite post-launch window, and why do I recommend a defined window rather than open-ended support?


Hint
The discipline produces specific outcomes.


**Answer:** The finite post-launch window is an explicitly defined period after launch (typically 3 months) for active support, patching, and community engagement — with a defined start (launch), duration, and end (honest end-of-support announcement). A defined window matters because open-ended support produces the infinite-support failure mode: stalled next project, diminishing-returns patching, community dependency, burnout, sunk-cost reasoning. The window prevents these by forcing the developer to plan the end at the start and deliver the announcement clearly. Finite is bounded work with closure; open-ended is unbounded work without it. Finite produces healthier multi-project careers.


**Q2.** Describe the three-month post-launch template's three phases and their characteristic intensities.


Hint
The intensity tapers across the window.


**Answer:** (1) *Month 1 (high-engagement support)*: weekly patches; regular community presence; intensity 50-60% of pre-launch. (2) *Month 2 (maintenance)*: bi-weekly or three-weekly patches; lower-frequency engagement; intensity 30-40%. The developer starts thinking about the next project. (3) *Month 3 (wind-down)*: one or two final patches; community told active support is ending; intensity 15-25%. End of month 3 includes the honest end-of-support announcement: active support concluding, game remains available, critical bugs may still see occasional patches. The tapering matches the natural decay of issue accumulation and the transition to the next project.


**Q3.** What is the infinite-support failure mode, and why do I argue it is the most common post-launch failure?


Hint
The pattern is recognizable and has structural drivers.


**Answer:** Infinite support means committing to ongoing patching and engagement without a defined end. Months pass with the developer split between the launched game and the next project; neither completes. It's the most common post-launch failure because: (1) indie social pressure favors extended support; (2) emotional attachment resists transition; (3) sunk-cost framing makes any reduction look like failure; (4) without a defined window the developer never asks "should this end now"; (5) celebrated multi-year-support cases set a norm not matching median sustainable practice. Result: stalled next projects, exhausted developers, communities cut off abruptly, one-project careers.


### Application Problems


**Q1. (Spine-project)** Alex at day 8 post-launch is planning the 3-month post-launch window. Apply the template: what specifically should each month look like, and what is the explicit content of the end-of-support announcement at month 3?


Hint
Apply the template with specifics for Alex's situation.


**Answer:** Alex's three-month plan:


*Month 1 (Weeks 1-4 post-launch)*:


- Weekly patches addressing top-reported issues. The save bug (Chapter 18) was already patched in the emergency response; other issues are accumulating from the broader player base. Each patch has a brief changelog.
- Daily presence in the puzzle-game Discord; responsiveness to player questions, hint requests, and bug reports.
- Engage with new community members (players who joined after launch).
- Personal energy: 50-60% of pre-launch intensity. The launch's adrenaline is settling; the post-launch crash hit on day 4 and recovery is in progress. Sleep is consistent; intensity is moderate.


*Month 2 (Weeks 5-8 post-launch)*:


- Bi-weekly patches. Major issues should be cleared; remaining work is smaller balance and quality-of-life improvements.
- Discord presence 3-4 times per week; the community has developed its own rhythm; Alex's role is regular rather than constant.
- Begin sketching ideas for the next project. The work is exploratory, not committed (Chapter 20 covers the next-project filter); the project ends are not made yet.
- Personal energy: 30-40% of pre-launch intensity. Alex is taking weekends fully off; weekday hours are bounded.


*Month 3 (Weeks 9-12 post-launch)*:


- One or two final patches addressing remaining issues.
- Discord presence once or twice a week; community runs largely without Alex's central role.
- Plan the end-of-support announcement; draft the text mid-month for delivery at end of month.
- Begin focused work on the next project (Chapter 20). The post-launch work is winding down; the next project is starting up.
- Personal energy: 15-25% of pre-launch intensity. Alex is mostly transitioned.


*End-of-support announcement (end of month 3 / month 24 of total project)*:


The announcement is posted on Steam (a community announcement), in the puzzle-game Discord, on Alex's social platform, and in any other relevant community spaces. Content (drafted in advance, edited before publication):


> "Thank you for playing [Game Title]. Over the past 12 weeks since launch, your support, patience with patches, and contributions to the community have made the post-launch period meaningful.


> As of [date], active support for [Game Title] is concluding. The game remains available on Steam; critical bugs that may emerge in the future may be addressed in occasional patches; routine bug-fixing and content updates are ending.


> I [Alex] am turning attention to the next project. I will continue to drop in to the community occasionally and will read messages here. The community can continue without my central role; the friendships and discussions that have formed here are independent of my presence, and the [game's title] subspace will remain open.


> Some specific thanks: [acknowledge specific community members who contributed; specific creators or press writers who covered the game; specific players who provided particularly helpful bug reports or feedback].


> What's next: I'm in early exploration of [vague reference to next project's possible direction; nothing committed yet]. I'll share more when there is something concrete to share.


> Thank you for being part of [Game Title]'s journey.


> [Alex]"


The announcement is honest, specific, complete; it is not apologetic and does not promise things Alex cannot deliver. The community absorbs the announcement, which produces some sadness (community members appreciated the developer presence) and some closure (the project's arc is named). The community persists; Alex transitions.


Alex's adherence to the 3-month template is the discipline. Some indies will be tempted to extend, especially if the community is engaged or if the developer feels emotionally attached. Honor the template anyway; the extension produces the failure mode. The honest end at month 3 enables the next project.


**Q2.** A developer at month 5 post-launch is still patching every week, engaging in the community daily, and has not started the next project. They report feeling stuck. Apply the template: what is the diagnosis and what is the path forward?


Hint
The pattern is recognizable.


**Answer:** Diagnosis: the developer is in the infinite-support failure mode. The 3-month template was not followed; support extended past month 3 without explicit transition; the next project has not started because the post-launch work is consuming the available time and energy.


Path forward:


1. *Acknowledge the pattern explicitly*: write down what is happening. "I am in month 5 post-launch. I am still patching weekly and engaging daily. I have not started the next project. This matches the infinite-support failure mode." The acknowledgment is the first step; without it, the pattern continues.


2. *Set the end date*: declare a date for the end-of-support announcement. The date should be 30-60 days from now (not immediate, but defined). The 30-60 days allow for a tapered transition: reduce patch frequency, reduce community presence, draft the announcement, communicate the change.


3. *Taper toward the end date*:


- *Patches*: reduce from weekly to bi-weekly for the next month; reduce to one or two final patches in the last weeks.


- *Community engagement*: reduce from daily to 3-4 times per week, then to once or twice a week, then to occasional.


- *Begin next-project exploration*: even small daily time for next-project ideas builds the transition. The pivot is not abrupt; it is gradual.


1. *Deliver the end-of-support announcement*: when the date arrives, post the announcement (similar structure to Q1). The community will likely express some mixed reaction; that is normal; the announcement is honest and the developer's transition is necessary.


2. *Reflect on what produced the pattern*: was there an explicit 3-month template at launch? If not, the next project should include the template from the start. Was there social pressure that contributed? Identify it and prepare to resist it for the next project. Was there emotional attachment that resisted transition? Notice it; the next project will produce similar attachment; the explicit structure helps with the resistance.


3. *Begin the next project deliberately*: the next project starts with the must-exist filter (Chapter 1) applied to candidate ideas, the calibrated scoping (Chapter 2), the ambition declaration (Chapter 3), and so on. The previous project's launch lessons are applied; the new project benefits from the calibrated experience.


The stuck-feeling is the signal that the pattern is corrosive. Developers in the stuck state often interpret the feeling as evidence they should do *more* (push harder on support; engage the community more); this is wrong. The feeling is evidence they should do *less* of the stuck activity and *more* of the transition. The intervention is to provide structure for the transition; without structure, the developer cannot find the path to the next project.


For developers reading this chapter and recognizing themselves: the response is the same. Set the date; taper; deliver the announcement; begin the next project. The discomfort of the explicit end is bounded; the discomfort of continued stuck-ness is unbounded.


**Q3. (Self-diagnosis)** Consider your own post-launch experience (if any) or your anticipated post-launch experience. Have you planned a finite window, or is your default expectation to support indefinitely? What changes if you adopt the 3-month template?


Hint
The honest answer reveals your default.


**Answer:** This is a self-diagnosis specific to you. Patterns commonly seen.


If you have planned a finite window with an explicit end date: your plan is reinforced. Check that the duration matches the project's needs (3 months is the baseline; adjust deliberately for specific reasons). Check that the end-of-support announcement is prepared in advance; many developers know the window is finite but do not prepare the announcement, which then becomes harder to deliver.


If you have not thought about it: plan the window before launch. The 3-month default is the baseline; the explicit end is the structural defense against infinite support. Plan now, before launch produces the emotional attachment that resists the planning later.


If your default is to "support as long as the community needs": this is the failure mode. The community's needs are infinite if you let them be; the developer's capacity is finite. Define the window despite the community's interest; honest finite support is more generous than infinite support that ends abruptly. Reframe: the question is not "does the community still want support" (they always will) but "is this support sustainable for the developer and the developer's larger arc." The latter has bounded answers.


If you have past launches that extended into infinite support and stalled the next project: name what happened. The remedy for future projects is the explicit window; the past projects' lessons inform the current project's planning.


If you have past launches that ended cleanly at a defined window: this reinforces what you did. Check whether the next project's planning matches the experience.


The pattern worth flagging: developers who default to infinite support often do so out of generosity and care for the players. The intentions are good; the structural effect is harmful both to the developer's career and to the community (which eventually loses developer presence regardless; tapered transition is better than abrupt cutoff). Finite support with honest closure is the generous choice; the developer's intentions about community can be served better by the structured arc than by the open-ended commitment.


### Think Deeper


**Q1.** I'm arguing that finite support is more generous to the community than infinite support. Why make this claim, and what are the limits of it?


**Discussion:** The argument and its limits.


The argument: infinite support eventually ends regardless. Energy depletion, life changes, or the next project will end it, and the end will be abrupt — support stops without warning, harsher than a planned taper would have been.


Finite support with honest closure gives the community visibility into the timeline, a tapered transition, an end-of-support announcement that thanks them and provides closure, continued game availability, and possible future check-ins. The infinite alternative gives ambiguous timeline, abrupt end when it comes, no closure, and the risk of game neglect (a collapsed developer may stop maintaining server infrastructure, leaving the game unplayable).


The limits. Some games genuinely need extended support: competitive multiplayer, MMOs, anti-cheat-dependent, server-dependent designs. The 3-month default does not apply; these need longer windows sustained by paid expansion or subscription. Some developers also choose to remain as community members rather than support providers past formal end-of-support; that is fine — the argument is about formal active support. Extensions are not prohibited where capacity and reason exist; they need only be deliberate, not drifted into.


Finite support is a complete arc that ends cleanly; infinite support is unbounded commitment that eventually fails. The first is more reliably generous; the second more visibly so but less robust.


**Q2.** I noted earlier that the post-launch period is data-rich (player metrics, reviews, community feedback). How should the developer use this data, and what are the pitfalls?


**Discussion:** The post-launch data is the most realistic input the developer has had about the game's reception; using it well requires both engagement and skepticism.


Three data layers matter. *Steam analytics* (conversion, playtime, achievement completion) tell you what players actually do — which onboarding held attention, which difficulty curves produced drop-off, which content most players reached. *Reviews*, read critically, reveal which features were celebrated or criticized; noisy individually, they show patterns aggregated. *Community feedback* in Discord and forums is more nuanced and calibrated to the loyal self-selected subset.


Pitfalls: over-correcting on small samples (a single review is one data point); mistaking taste mismatch for design problems (a player who wanted a different game is not evidence yours is broken); letting emotionally-loud negative reviews dominate when the aggregate says otherwise; confirming pre-existing hypotheses rather than looking for surprises; generalizing too aggressively to the next project.


Practice: schedule structured review at weeks 4, 8, and 12, looking for patterns rather than anecdotes; document what you learned; distinguish game-specific from indie-general lessons; discuss with trusted indie peers.


Post-launch is the empirical phase. Development was hypothesis; launch tested it; the data evaluates the test. Indies who skip the review lose the calibration; indies who engage carry it into the next project. Across a career, the difference compounds.


**Q3.** Consider the developer who is at month 12 post-launch and has been in infinite support the whole time. Their game's community is now devoted, their reputation is good, but they have not made another game. Is the situation a success or a failure?


**Discussion:** It depends on the developer's larger arc.


If the commitment was a deliberate choice to make one game and one community their life's work, the situation is consistent with the choice. Some developers find deep satisfaction in one-project engagement; multi-project careers are not required.


If the commitment was not deliberate but a stuck state, this is the failure mode. The developer has not failed the launched project (community healthy, reputation good) but has failed the next-project possibility. The cost — the unshipped second project — is invisible but real.


The stuck-state reading is more common: most indies at month 12 drifted into extended support because no explicit window was set. The drift is recognizable — the developer wants the next project but cannot find the energy, and the community identifies with developer presence and resists transition. The deliberate-choice reading is rarer but valid.


The diagnostic is internal: stuck feels like obligation; chosen feels like commitment.


For the stuck developer, set the end date now (per §19.5 Q2), taper, announce, transition; the community absorbs it and the next project becomes possible. For the choice-based developer, the recommendations do not apply directly.


Post-launch is a phase that ends. The end is the developer's choice or the world's (collapse and abrupt cutoff). The first is healthier; the playbook supports it.


## Chapter Summary


Post-launch is a finite phase with its own discipline: a defined window (typically 3 months), bounded scope (specific work types, not "anything the community asks for"), and an honest end-of-support announcement. The three-month template: month 1 high-engagement support with weekly patches; month 2 maintenance with bi-weekly patches; month 3 wind-down with one or two final patches. Intensity tapers from 50-60% of pre-launch in month 1 to 15-25% in month 3.


The infinite-support failure mode is the most common post-launch failure: ongoing patching and engagement without a defined end, stalling the next project, accumulating burnout. Cure: the defined window plus honest end-of-support announcement. Expansions and DLC are separate decisions; the work usually invests better in the next project.


Alex's post-launch follows the template. By month 24 (3 months post-launch), the project is complete; Alex begins focused next-project consideration.

© Socratopia — socratopia.app← PreviousThe First 72 Hours: What to Do, What Not to (and What "Bad Launch" Actually Means vs. Doesn't)Next →The Second-Project Trap and the Sustainability Question: Is Indie Game Development a Career in 2026?•*Alex completes the three-month template and by month 24 is free to consider the next project. If your previous game has drifted into infinite support, want to set an explicit end date now and draft the honest announcement together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: The Second-Project Trap and the Sustainability Question: Is Indie Game Development a Career in 2026?


It is month 25. The post-launch window closed. The end-of-support announcement was delivered last week and the community absorbed it. The puzzle game is on Steam, available, with a small but real community of players. Alex's first indie project as a commercial release is complete.


The question is the question this book has been building toward: do this again? And the implicit prior question: do this at all, given what Alex has learned about the indie market, indie work, and indie reality?


This is the final chapter. Three questions sit in front of Alex: the second-project trap (a specific failure mode where the second project takes longer and goes worse than the first); the must-exist filter applied again with the year-and-a-half of information Alex now has; and the sustainability question (is indie game development a viable career for Alex specifically in 2026, with realistic numbers about the post-saturation Steam market).


The book has been about project judgment under indie conditions. This closing chapter applies that judgment to the meta-question I've been preparing for all along.


## 20.1 The Second-Project Trap


The second project is statistically more likely to take longer and go worse than the first. The pattern is well-documented in indie communities and has structural causes worth naming.


### Definition: The Second-Project Trap


The *second-project trap* is the empirical pattern in which indie developers' second projects systematically under-perform their first projects, often by substantial margins: the second project takes longer to ship (or never ships); the launch outcome is smaller; the developer's energy and morale are more depleted. The trap operates through three reinforcing mechanisms: scope expansion driven by first-project lessons, unlearned-from-success patterns, and incomplete first-project completion.


The second project is harder, takes longer, and tends to disappoint relative to the first. Many indies who shipped a strong first project never ship a successful second project; the trap is one of the most common reasons indie careers end after one game.


The three mechanisms:


*Scope expansion*: the developer learned from the first project what to do differently. The first project's lessons accumulate into a list of improvements: deeper design, better polish, more features, larger scope, more ambitious mechanics. The second project's scope is built from this list and is larger than the first project's scope. The original scoping math (Chapter 2) needs to be applied to the second project, but the developer often skips it because "I know what I'm doing now." The skipped scoping math produces the predictable scope-vs-time mismatch; the second project's timeline does not fit its scope.


*Unlearned-from-success patterns*: the first project's success (if it succeeded) included luck and circumstance the developer cannot reliably reproduce. The developer often attributes the first project's outcomes to specific things they did, applies those things to the second project, and gets different results because the underlying mechanism was not what the developer thought. The unlearning from success requires distinguishing what was structural (and reproducible) from what was contingent (and not).


*Incomplete first-project completion*: the first project's post-launch may have stretched into the second project's development; the second project starts without clean closure on the first; the developer's attention is split; the second project's design and execution suffer.


The trap is statistically more common than its absence; most second indie projects are affected by at least one of the three mechanisms. The defense is structural recognition (knowing the trap exists), explicit scope work (applying Chapter 2 again), honest pattern attribution (distinguishing structure from contingency), and clean first-project closure (using Chapter 19's finite-window discipline).


### Common Misconception


The misconception is that the second project benefits unambiguously from the first project's lessons. Experience improves some aspects (work-rate calibration, scope sensibility if applied, marketing fluency if practiced) and worsens others (confidence-driven scope expansion, attachment to first-project methods that may not transfer, expectations calibrated to outcomes that may not repeat). The net effect is often negative — the structural cause of the trap. Treating the second project as "the first plus what I learned" reproduces the trap; treating it as "a fresh project that gets some lessons but faces new circumstances" produces a more realistic plan.


## 20.2 Applying the Filter Again


The must-exist filter from Chapter 1 is applied to candidate second projects at this point. The application is informed by everything Alex has learned across the 25 months; the filter's four questions now have better-calibrated answers than they did at month 0.


*Q1 (naming)*: can Alex describe the candidate second project in one paragraph such that future-Alex could recognize it? Alex's naming is now more calibrated because Alex has seen what "naming a project" turns into when implemented. Naming is more rigorous; vague projects get rejected faster.


*Q2 (absence)*: is there a game that already exists which is close enough that playing it would satisfy Alex? Alex has better calibration here because Alex has played many indie games during development and post-launch and has clearer sense of the indie landscape. The absence test is sharper.


*Q3 (two-year)*: can Alex imagine future-Alex still working on the candidate second project at month 18? Alex has lived through month 18 of the first project; the imagination is more concrete. The two-year test produces more honest answers because Alex knows specifically what month 18 feels like.


*Q4 (handoff)*: would Alex eagerly accept if someone offered to make and ship the candidate second project for free? Alex's calibration here is also sharper; Alex knows what "making" entails and what "playing" produces. The handoff question is more honest.


The filter applied to candidate second projects produces fewer false positives (vague projects passing the filter without warranting it) and fewer false negatives (genuinely strong candidates rejected from overcaution). Alex's calibration is the explicit benefit of the first project's experience.


For Alex specifically, candidate second projects might include:


- *A puzzle game in a different design direction*: keeping the genre but exploring a different mechanic. Alex's filter would test this against the four questions; the candidate may pass or fail based on specific naming and the design direction's depth.


- *A different genre entirely*: applying Alex's developed craft to a different problem (narrative game, action game, simulation). The filter tests whether the candidate is a project or an identity statement; genre-switching is sometimes identity-driven.


- *An expansion or sequel to the first project*: leveraging the existing player base and design infrastructure. The filter tests whether this is a real project (substantial new design space) or a contractual extension of the first project (diminishing returns).


- *No project*: Alex may conclude that the next year or two should not be a second indie project. Other options include doing contract work, taking time off, returning to non-game software work, or doing a side project (Chapter 3) without commercial intent. "No project" is a legitimate outcome of the filter when no candidate survives.


The filter's application is honest. The candidate that passes 4 of 4 is the candidate to commit to; the candidates that pass 3 of 4 may be borderline; candidates passing fewer than 3 of 4 are not projects yet. Alex applies the filter without preference for any particular candidate; the filter's job is to find the right project for Alex now, not to validate Alex's current excitement about candidates.


## 20.3 The Sustainability Question


The book has been about indie production judgment. The closing question is broader: is indie game development a viable career for the specific developer in the current saturated Steam landscape?


The honest answer requires both market reality and individual circumstance.


*Market reality*: the Steam release rate is high; median indie game lifetime revenue is in the low thousands of USD; most shipped indie games do not recoup development cost. These facts are stable; planning around them is the developer's responsibility.


*Individual circumstance*: each developer's specific situation differs. Financial runway, day-job options, family commitments, geographic location, health, age, support network. The sustainability of indie work for a specific person depends on individual factors that the market analysis does not capture.


### Definition: Indie Game Development Sustainability


*Indie game development sustainability* is the question of whether the developer can sustain a career of producing indie games over time without unsustainable financial loss, unsustainable energy depletion, or unsustainable personal cost. The question is specific to the developer's circumstances and to the market they operate in.


Can you keep doing this without going broke, burning out, or losing important parts of your life. The answer is per-developer and per-period; it changes as circumstances change.


For Alex specifically at month 25:


*Financial*: Alex's launch produced roughly 2,000 first-month sales at 14.99 USD, totaling about 30,000 USD gross revenue. Steam takes 30%, leaving about 21,000 USD. From that, Alex still owes self-employment and income tax (typically 25-30% at this scale for a US-style indie), plus the remaining contract reimbursements (capsule, music, localization), software costs, and business admin overhead. After all of that, the net to Alex over the launch month is roughly 12,000-15,000 USD, with continued long-tail revenue accumulating over the year. This is a real, *just-above-median* outcome — the kind the framework was calibrated for, and meaningful in absolute terms — but it is not life-sustaining as a primary income. Alex's day job (which paused for the six-month sabbatical) needs to resume or be replaced. Note that Alex's outcome is still better than the median Steam release, which earns lifetime revenue in the low-thousands USD (see §20.4); the framework's discipline lifted Alex from the modal indie launch toward the upper edge of typical, not into the outlier territory.


*A privilege note worth naming*: Alex's situation throughout this book — six months of savings, a day-job to fall back on, an initial 2,000 USD contract budget that expanded to roughly 3,000 USD once localization was added (Ch4 §4.6, Ch15 §15.8), no caregiving obligations described — is closer to the *resourced* end of the indie spectrum than to the typical. The framework still applies for readers without that runway, but the calibration tightens: smaller contract budgets, shorter sabbaticals or none, longer total project windows, harder choices about which channels and which contractors. The book has tried to flag these adjustments where they matter (Chapter 4 on solo-with-contract being viable without large contractor spend; Chapter 12 on stranger-test channels for isolated developers; Chapter 14 on day-job indie compressed pre-launch); the chapter on sustainability honestly notes that Alex's specific arc is one shape among several legitimate ones, and not the only one the framework supports.


*Energy*: Alex completed a 25-month project with full discipline through the playbook. Energy reserves are partially depleted but not catastrophically; the post-launch crash recovery is complete; Alex is operating at moderate intensity. The next project at full sabbatical intensity is not currently viable; Alex either needs more recovery, a smaller scope, or a different project structure.


*Personal*: Alex's relationships, health, and life infrastructure are largely intact (the emphasis on sleep, the post-launch crash recovery, the bounded post-launch window all supported sustainability at the personal level). Alex can sustain another project but should not commit to one that would degrade these areas.


*Career arc*: Alex's first indie project shipped successfully (in the calibrated sense the playbook uses). Alex's reputation is built modestly; the puzzle-game community knows Alex; the next project benefits from this foundation. The career-arc trajectory is favorable for continuing if Alex chooses.


The combined sustainability assessment: Alex can do a second indie project if Alex wants to, with structure adjustments (smaller scope, different financial model, possibly part-time alongside paid work). Alex can also choose to not do a second project; the first project's outcomes are honest indie outcomes; Alex's experience is valuable for whatever Alex does next.


## 20.4 The Honest Market Realities


For developers considering second projects, the honest market realities matter. I'll be direct about them.


*Steam release saturation*: 10,000+ games per year arrive on Steam. The algorithm cannot surface them all. Most shipped indie games receive limited algorithmic visibility regardless of quality. The pre-launch process (Chapter 14) is what produces visibility; without it, visibility is minimal.


*Median revenue*: analyst reports (VG Insights, Gamalytic) consistently show median Steam game lifetime revenue in the low thousands of USD, with the underlying distribution wide and long-tailed — the mean is meaningfully higher than the median because of outliers (see Ch1 §1.0 for the broader caveat on these ranges). Most indie games do not recoup development cost. The median is not the developer's hoped-for outcome; it is the realistic outcome the developer should plan for.


*The viral exception*: viral launches happen but are outliers. Planning a career around viral expectations is structurally unrealistic. The base rate of viral is low; the careers built on viral hope are fragile.


*The post-2020 discoverability shift*: Chapter 17's analysis applies. Press leverage has decreased; creators dominate; algorithmic gates determine visibility. Indies who do not adapt to the current discovery environment under-perform structurally.


*The competitive landscape*: indie game development is competitive; the developer is competing against thousands of other indies for player attention. Most developers who enter indie do not produce careers; most who produce one game do not produce careers; some who produce multiple games do produce careers, with sustained work, calibrated expectations, and willingness to do the marketing work.


The realities are not encouraging in the heroic sense; they are realistic in the structural sense. Indies who plan against them honestly have stable careers; indies who plan against romantic expectations have brittle careers.


## 20.5 Can This Be a Career


The question "can this be a career" decomposes into several sub-questions.


*Can indie game development be your only income source?*: for most indies, not on the first or second project. The math of median revenue against project duration suggests that first-project income alone is rarely enough to fund the next project. Most sustainable indie careers include day jobs, contract work, or other income streams alongside the indie work for years before (and sometimes throughout) the indie career.


*Can indie game development be a sustained side income source?*: more plausible. Indie projects shipping every 2-3 years at modest scale can produce meaningful side income that complements primary work. The structure works for many indies and produces a sustainable arc.


*Can indie game development be your career identity even if not your only income?*: yes. Many developers identify as indies and sustain the identity over decades while having other income; the projects are real, the identity is real, the career is real. Tying identity to income source is one framing; tying it to creative output is another; both are valid.


*Can indie game development produce wealth?*: for the rare outlier, yes. For the median indie, no. Planning around wealth-producing outcomes is unwise; treating wealth as upside is more realistic.


*Can indie game development produce satisfaction?*: yes, for many developers, even when the financial outcomes are modest. The work is creative, the projects are personal, the community is real. The non-financial outcomes are often what sustains indies through the financial difficulties.


For Alex specifically: indie game development can be a career, with day-job income for runway and stability, indie projects shipping every 2-3 years at modest scale, sustained reputation and community, satisfaction from the creative work and the realization of specific games. The career is not glamorous but is real and is sustainable.


For developers reading this chapter and deciding their own answer: the question is per-developer. The realistic outcomes are the basis; the decision is yours.


## 20.6 What the Postcard View Doesn't Show


Public discussions of indie career sustainability tend to highlight outliers. The famously successful indies (Stardew Valley's ConcernedApe, Hollow Knight's Team Cherry, etc.) are visible because they are outliers; their success is real but is not representative. Indie postmortems by less-visible developers (the median indie experience) are scarce.


The honest reference for indie career sustainability is the multi-project developer with modest commercial outcomes, day-job or contract-work income for stability, sustained reputation in a specific genre or community, and personal satisfaction from the work. These developers exist in large numbers; their experience is more representative than the famous cases. They are largely invisible in public discourse because their stories do not produce dramatic content.


For developers planning their indie careers, model the planning on the realistic case rather than the outlier case. The realistic case is sustainable; the outlier case is not reliably reproducible.


A useful follow-up: when you encounter content about indie sustainability (podcasts, articles, books), notice whether the subjects are outliers or are the realistic case. Outlier-focused content produces unrealistic expectations; realistic-case content (rarer) produces calibrated planning. This book has tried to be realistic-case throughout; the recommendations are for the typical indie experience, not the outlier.


## 20.7 What the First Project Taught


Alex at month 25 reflects on what the first project taught. The reflection is not romantic; it is calibration data for whatever comes next.


*Lessons that generalize*:


1. *The four-question filter (Chapter 1) works*: the project that survived the filter at month 0 was the project that sustained through 25 months. The filter's discipline is real and is reproducible.


2. *Calibrated scoping (Chapter 2) was load-bearing*: the cut list from month 0 (47 items to 9 items) was the document that defended the project through scope-creep pressures. The 9-item project shipped; the 47-item project would not have.


3. *The month-4 crisis (Chapter 5) is real and survivable*: the 30-day pause protocol worked. Alex's recovery from the crisis was the recovery Chapter 5 predicted.


4. *Friends-and-family playtesting is insufficient (Chapter 8)*: the stranger-test transition at month 15 revealed friction points that no friend had named. The stranger data shaped the polish work that defined the launch's reception.


5. *The pre-launch period is the launch (Chapter 14)*: the launch outcome was substantially set by the four-week template work. The launch day itself was responsiveness, not driving.


6. *Marketing is responsibility, not optional (Chapter 16)*: the sustained four-channel work produced the reach the launch needed. Without it, the launch would have been smaller.


7. *Post-launch is finite (Chapter 19)*: the three-month template enabled the transition to the next project consideration. Infinite support would have stalled this.


*Lessons specific to Alex's project*:


- The rule-shifting mechanic worked at the scale Alex implemented. The tier-2 introduction was the signature moment that most players cited as memorable.
- The puzzle-game audience exists and is reachable, but is small. The launch's modest commercial outcome reflects the audience size; calibrating future projects to puzzle-game audience scale is the realistic framing.
- Solo with contract spot work was the right configuration for this project. The configuration produced the work without dependencies that would have introduced fragility.


*Lessons that are uncertain*:


- Whether the next project should be a different genre or stay in puzzles. Both have arguments; the filter (when applied to specific candidates) will produce the answer.
- Whether the day-job-plus-sabbatical structure should repeat for the next project, or whether some other structure (longer day-job with shorter sabbatical, possibly part-time work permanently) is better. The financial outcomes of the first project make several structures possible; the choice depends on Alex's priorities.
- Whether the puzzle-game community should be the foundation of the next project's marketing, or whether Alex should build presence in a different community. Both are possible; the choice depends on the next project's specifics.


The lessons calibrate Alex's planning for whatever Alex chooses next. The lessons are real but bounded; they do not determine the next project, but they inform it.


For Alex specifically, the deliberate choice is: apply the filter to current candidates; if a candidate passes 4 of 4, commit with structure adjustments — smaller scope respecting the calibration data, financial runway including day-job income for stability, sustainable energy budget that respects the post-launch recovery. If no candidate passes, accept that the next year may not be a second indie project; other options (side project, contract, time off, return to non-game work) are valid. The drifted version of the second project — no explicit decision, scope expanded from first-project lessons, filter not applied, sustainability question not asked — reproduces the trap.


## 20.8 Decided vs Defaulted


The Defaulted path on the second project is the drift the trap operates through. The first project's post-launch winds down; an idea for the next project has been sitting in the back of the developer's head for months; the idea feels exciting because it incorporates everything the developer learned the first time; the commitment happens within weeks of the first project's end without the filter being re-applied; the scope is expanded based on first-project lessons rather than re-calibrated against realistic budgets; the financial sustainability is assumed because the first project produced revenue; the energy assessment is skipped because the first project shipped. The second project's predictable underperformance is the trap operating exactly as it does in the published indie data.


The Decided path is the explicit re-application of the playbook with calibrated answers. The filter (Chapter 1) is run on every candidate including the exciting one; calibrated scoping (Chapter 2) treats the second project as a fresh project with its own budget rather than as the first project plus what was learned; the ambition declaration (Chapter 3) is re-asked rather than assumed; the team configuration (Chapter 4) is re-decided; the sustainability question (this chapter §20.3) is answered honestly with the financial, energetic, and personal conditions actually present rather than the conditions assumed from the first project's outcomes. The Decided path also accepts "no project right now" as a legitimate outcome when no candidate survives the filter or when the sustainability conditions are not present.


Defaulted is what most second projects do because the developer's excitement about the next project, combined with the momentum of an active career, makes explicit re-application feel unnecessary. The excitement is itself the warning; the excitement of the second project at the moment of selection resembles the excitement of the first project at the moment of selection, and the first project's first-project filter exercise was the work that distinguished excitement from a project worth committing to. The same work is required for the second project; skipping it because the first project succeeded is the trap's specific mechanism.


## 20.X Exercises


### Concept Check


**Q1.** What is the second-project trap, and what are its three reinforcing mechanisms?


Hint
The pattern has structural causes.


**Answer:** The second-project trap is the empirical pattern in which indie second projects systematically under-perform firsts: longer to ship (or never shipping), smaller launch outcome, more depleted developer. Three mechanisms: (1) *Scope expansion from first-project lessons*: improved skills produce an expanded scope; the developer skips the scoping math thinking "I know what I'm doing now." (2) *Unlearned-from-success patterns*: the first project's success included luck and contingency; reproducing what the developer did gets different results because the real mechanism differed. (3) *Incomplete first-project completion*: post-launch stretches into the second project; attention splits; both suffer.


**Q2.** How does applying the must-exist filter to second projects differ from applying it to first projects?


Hint
The calibration changes.


**Answer:** The four questions (naming, absence, two-year, handoff) are the same, but calibration sharpens because the developer has lived through a complete project arc. Naming is more rigorous (the developer has seen what naming becomes when implemented). Absence is calibrated (they've played more indie games and know the landscape). The two-year test is more honest (they know specifically what month 18 feels like). The handoff question is sharper (they know what "making" entails versus "playing"). The filter produces fewer false positives and fewer false negatives. The application is identical; the calibration improves.


**Q3.** Why do I argue that the sustainability question is per-developer rather than a general market analysis?


Hint
Each developer's circumstances differ.


**Answer:** Because sustainability is a function of both market reality and individual circumstance, and individual circumstance varies dramatically. Market reality (median Steam revenue, release saturation, post-2020 discoverability) applies to everyone but doesn't determine whether a specific developer can sustain a career. Individual circumstance (financial runway, day-job options, family, geography, health, age, support network) varies and matters. A developer with 100,000 USD savings sustains different patterns than one with no runway. Market-only analysis produces "indie is hard"; per-developer analysis produces actionable answers about what works for whom.


### Application Problems


**Q1. (Spine-project)** Alex at month 25 applies the filter to three candidate second projects: (a) a different puzzle game with new mechanics; (b) a small narrative game in a genre Alex has not made before; (c) an expansion to the first project. Walk through the filter for each, and recommend a decision.


Hint
Apply each filter question with calibrated answers.


**Answer:**


*Candidate A — Different puzzle game with new mechanics*:


- Q1 (naming): can Alex describe it precisely? Depends on the specific new mechanics; if Alex has a clear paragraph naming the game and the new mechanic, this passes. Let us assume Alex can name it: "A puzzle game built around physical-simulation puzzles where objects' physics rules change between puzzles, similar mechanic-shifting concept to the first project but in a different mode."
- Q2 (absence): does this game exist? Alex has played puzzle games extensively; physics-shifting puzzle games of this form do not have direct precedent; passes.
- Q3 (two-year): can future-Alex sustain this at month 18? Alex's first-project experience makes this a more honest question. The mechanic is in the same broad family as the first project (rule-shifting), so Alex's interest may sustain; but Alex may also feel "I just did this" by month 12 because the family is so similar. Borderline.
- Q4 (handoff): would Alex eagerly accept the handoff? Alex would want to play it but would also want to design the puzzles. The making question has signal here; if Alex would design the puzzles regardless of who builds the engine, then the design work is what Alex wants; this passes.


Score: 3.5 of 4 (Q3 borderline). Candidate is plausible but the Q3 borderline is the warning. Alex should sit with the candidate for a few weeks before committing.


*Candidate B — Small narrative game in unfamiliar genre*:


- Q1 (naming): can Alex describe it precisely? Alex tries: "A short narrative game about [theme]." The description keeps coming out as a feeling rather than as a game; Alex cannot pin it down. Fails.
- Q2 (absence): the genre is one Alex has not made; the absence is uncertain because Alex does not know the genre well enough to judge.
- Q3 (two-year): can future-Alex sustain narrative writing for 18 months? Alex has not written narrative before; the honest answer is uncertain.
- Q4 (handoff): would Alex eagerly accept the handoff? Alex would want to play a good narrative game but is not sure they want to make one. Likely accept handoff; this fails the test.


Score: 1 of 4 (failed Q1, Q3 uncertain, failed Q4). Not a project yet; would need substantial development before becoming one.


*Candidate C — Expansion to the first project*:


- Q1 (naming): Alex can describe it: "A second tier of puzzles for [first project], using third-tier rule operators that the first project hinted at but did not deliver."
- Q2 (absence): the expansion is unique to the first project's design space; passes.
- Q3 (two-year): can future-Alex sustain expansion work? Less than two years for an expansion (typical scope is 6-12 months); the question is whether Alex sustains for the expansion's duration. The motivation question matters: is Alex still excited about the first project's design space? After 25 months on it, the honest answer may be "I am ready for something else." Borderline-to-failing.
- Q4 (handoff): would Alex eagerly accept the handoff of someone else making the expansion? Alex would want to play more puzzles in the design space but is not sure they want to make them. Fails.


Score: 2-2.5 of 4 (passes Q1 and Q2; fails Q3 and Q4). Not a project Alex should pursue.


*Recommendation*: Candidate A is the strongest, but the Q3 borderline suggests waiting and reflecting. Alex should not commit yet; spend 2-4 weeks sitting with the candidate, perhaps prototyping briefly, and re-running the filter. If Q3 firms up (Alex genuinely sustains interest in the puzzle space for another 18-24 months), then commit. If Q3 weakens, the candidate is not for now; some time off may be the right answer until a stronger candidate emerges.


The filter at month 25 produces honest answers that the filter at month 0 could not produce. The first-project experience makes Alex sharper at filtering. The result may be no project in the immediate future; that is fine. Forcing a candidate that does not pass to commit produces the second-project trap; respecting the filter's verdict produces healthier indie career trajectory.


**Q2.** A developer at month 24 of their first project is deciding whether to start a second project immediately or take time off. They have moderate financial runway (6 months of savings) and were emotionally depleted by the launch. Apply the sustainability analysis and recommend.


Hint
Both energy and finance matter.


**Answer:** Apply the sustainability analysis:


*Financial*: 6 months of runway is moderate but bounded. If the developer starts a second project at full intensity immediately, the runway carries them for 6 months; the project would need to be substantially complete (and producing income, which it would not be mid-development) before runway runs out. This is risky.


*Energy*: the developer reports emotional depletion. The post-launch crash recovery (Chapter 18, 19) requires real time; starting a second project at full intensity before recovery is complete reproduces the failure mode that depleted them.


*Career arc*: a second project started in compromised conditions is at risk of the second-project trap. The trap's mechanisms (scope expansion, unlearned-from-success, incomplete first-project completion) are all more likely under the conditions described.


Recommendation:


1. *Take explicit time off (1-3 months)*: full-time, not partial. The recovery requires deliberate rest. This is the cheapest way to address the energy depletion and to enable later high-quality work.


2. *Reduce financial pressure during the time off*: live frugally; consider light contract work that produces income without high stress; preserve runway for the next project's intensive phase. Day-job return is also an option if the runway is tight.


3. *During the time off, do not commit to the next project*: the post-launch reflection period is not for committing to the next project; it is for reflecting and recovering. Candidate second projects can be considered (the filter applied to candidates), but commitment waits.


4. *At the end of the time off, re-assess*: are energy reserves restored? Is the financial situation viable for the second project? Has a candidate emerged that passes the filter? If yes to all, commit. If no to any, reconsider; another month of rest, more day-job income, additional filter consideration.


5. *Plan the second project at reduced scope*: even at restored energy, the second project should be smaller than the first, not larger. This recommendation overrides the natural urge to expand based on first-project lessons. A second project at 60-70% of the first project's scope is structurally healthier than one at 110-130%.


6. *Plan for sustainable life conditions during the second project*: the work pattern that produced burnout in the first project should not be reproduced. Sleep, social, financial, and personal conditions should be planned for sustainability.


The developer's instinct may be to push immediately into the second project to "maintain momentum" or to "make use of what I learned." Pushing now reproduces the conditions of the burnout; resting first enables better work later. The momentum framing is misleading; momentum is not produced by continuous activity but by sustained capacity over time. The capacity needs the rest.


For developers in this situation: rest before the next project. The rest is not a luxury; it is part of the indie career's sustainability. Indies who push through accumulate energy debt; indies who rest preserve capacity.


**Q3.** A developer asks: "Is indie game development viable as a career, or am I deluding myself?" Respond honestly using the analysis from this chapter.


Hint
The answer is per-developer.


**Answer:** The honest response acknowledges both the market realities and the per-developer nature of the question.


*The market realities are real and are not encouraging in the heroic sense*:


- Most indie games do not recoup development cost.
- Median Steam game lifetime revenue is in the low thousands of USD.
- The Steam release rate is high and the algorithm cannot surface all games.
- Most developers who enter indie do not produce careers; most who produce one game do not produce careers.


These facts do not equal "indie is impossible." They equal "indie requires honest planning against realistic outcomes."


*The per-developer factors matter substantially*:


- *Financial situation*: do you have runway, day-job options, or other income that can sustain you through indie work?
- *Energy and life conditions*: can you sustain creative work over years without unsustainable personal cost?
- *Audience-fit considerations*: do you have a genre niche, a community presence, or a specific creative voice that produces audience over time?
- *Sustainability across multiple projects*: are you willing to commit to multiple projects (3-5+) over years, with each one being modest in commercial outcome but cumulatively building a career?


If the answers are favorable, indie can be a career. If the answers are unfavorable in critical dimensions (no runway, no day-job option, fragile sustainability, no audience-building inclination), indie as primary income is not realistic.


*Specific viable models*:


- *Indie as primary income for established multi-project careers*: requires several successful projects building reputation and audience over years.
- *Indie as side income alongside day-job*: more accessible; projects ship every 2-3 years at modest scale; the day job provides stability.
- *Indie as creative identity with diverse income*: the developer identifies as indie and produces indie games; income comes from a mix (day job, contract work, occasional indie revenue spikes from successful projects).
- *Indie as side project ambition*: per Chapter 3, the side-project framing produces sustainable creative work without commercial pressure; income is not the goal.


*The "deluding myself" framing is partially right and partially wrong*:


Partially right: if your model of indie career is "I'll make games and they'll be successful enough to live on without doing anything else," that model is structurally delusional for most developers. The model matches the outlier case and not the typical case.


Partially wrong: if your model is "I will produce creative work, in an indie identity, with realistic income expectations and structural plans for sustainability," that model is not delusional. It is the realistic indie model and is achievable for many developers willing to do the work.


*Recommendation*: examine your specific model of "indie career." If the model matches outliers, recalibrate. If the model matches realistic indie practice, the question is execution: can you sustain the work, hit calibrated outcomes, and build over time. This book is calibrated to the realistic case; following it produces the realistic case results. Indies who follow it and continue to be honest about outcomes produce careers; indies who hope for outlier results without structural plans produce frustration.


The question "am I deluding myself" is partly a calibration question and partly a permission question. The calibration question (is my model realistic) has structural answers. The permission question (am I allowed to keep doing this if the outcomes are modest) has personal answers. This book gives you the calibration; the permission is yours to give yourself or not. Many indies sustain careers with modest commercial outcomes because the creative work is satisfying and the life is sustainable; the permission is theirs.


**Q4. (Self-diagnosis)** Consider your own indie aspirations: what is your model of indie career, what are the realistic outcomes you can plan against, and what does my analysis here suggest you do?


Hint
The honest answer depends on your specific situation.


**Answer:** This is a self-diagnosis specific to you. Apply the analysis:


*Examine your model of indie career*: is it calibrated to outlier success (you ship a viral hit and become full-time indie), calibrated to realistic median (you ship modest indie games while sustaining other income), calibrated to side-project ambition (you make games for the creative work without commercial expectation), or unclear?


*Examine your individual circumstances*: financial runway, day-job options, family commitments, energy, support network. What can you actually sustain?


*Match the model to the circumstances*: if outlier-oriented but circumstances do not support the risk, recalibrate to a more realistic model. If side-project oriented but circumstances support more ambitious work, consider whether the side-project framing is genuine choice or default avoidance.


*Apply the playbook's specific recommendations*:


- The must-exist filter (Chapter 1) applied to current or planned projects.
- Calibrated scoping (Chapter 2) for any committed projects.
- Ambition declaration (Chapter 3) explicit and honest.
- Team configuration (Chapter 4) deliberate.
- Slog navigation (Chapter 5) with the protocol available for the inevitable crisis.
- Scope hygiene (Chapter 6) sustained through the slog.
- Polish framework (Chapter 10) for the eventual polish phase.
- Stranger testing (Chapter 12) planned for.
- Demo design (Chapter 13) as separate product.
- Pre-launch template (Chapter 14) executed in full.
- Steam page (Chapter 15) as conversion funnel.
- Four-channel marketing (Chapter 16) sustained.
- Press and creator allocation (Chapter 17) calibrated to post-2020 economics.
- Launch protocol (Chapter 18) with sleep and structure.
- Finite post-launch (Chapter 19) with honest closure.
- Second-project filter and sustainability check (this chapter) before committing.


The cumulative effect of applying the playbook is calibrated indie practice: realistic outcomes, sustainable work, honest expectations, multi-project careers when sustained. The playbook does not guarantee any specific outcome; it produces the conditions where the realistic outcomes happen.


For developers whose current practice does not match: the playbook provides specific actions for each phase. The next project (or the current project, mid-stream) can incorporate the recommendations. The incorporation is not a guarantee; it is the structural basis for the realistic outcomes.


For developers whose current practice already matches: the playbook reinforces what you are doing. The sustained discipline is the work; the work over years is the career.


The pattern worth flagging across cases: indie game development is sustainable for many developers; it is not sustainable for everyone; the difference is partly market, partly developer, partly the structural practice. The playbook addresses the structural part. The market and developer parts are what they are. Indies who do the structural work give themselves the best chance the market and their circumstances allow; those who do not under-perform what they could have produced.


### Think Deeper


**Q1.** I've been honest about indie game development's difficulties throughout. The closing question is whether to do it at all. What is the case for doing it despite the honest realities?


**Discussion:** Several reasons I've engaged with throughout but worth naming explicitly.


*The work is creative and personal*: indie development combines technical, design, narrative, audiovisual, and entrepreneurial work in a single role. Developers who find this combination satisfying do not easily find equivalent satisfaction elsewhere.


*The community and culture are real*: relationships, shared aesthetic, mutual support — genuine and valuable beyond the projects themselves.


*The career arc, when sustained, is meaningful*: shipping multiple games over years produces bodies of work to take pride in.


*The audience, however small, is real*: players who love a small indie game love it specifically; the relationship is not diminished by scale.


*Creative freedom is real*: even part-time indies have creative authority most roles do not provide.


*Skills transfer and lessons compound*: technical and design skills carry into other domains; each project teaches lessons the next benefits from.


*The cultural contribution is real*: indie games shape broader game culture disproportionately to their commercial scale.


The case is not romantic; it is structural. Indie has real costs (financial, energetic, personal) and real benefits (creative, communal, freedom, contribution). The recommendation is "do it if the conditions support it, with realistic expectations and the playbook's discipline." For Alex, the case for is satisfaction, playbook-calibrated success, built community, achievable next project; against is modest finances, energy demands, possibly more lucrative alternatives. The weights are Alex's.


**Q2.** Looking back across the book, what is the single most important recommendation, if you had to pick one?


**Discussion:** A subjective question with several defensible answers.


*The must-exist filter (Chapter 1)* is arguably most load-bearing: the wrong project cannot be saved by downstream execution, and the right one is the foundation for everything else. *Calibrated scoping (Chapter 2)* is arguably most decisive — most projects that do not ship fail at scope. *Stranger testing (Chapter 12)* is the most consequential for launch viability; without it, the launch is calibrated to friends-and-family feedback and produces predictable surprises. *The pre-launch template (Chapter 14)* is most decisive for commercial outcome because launches without it under-perform structurally regardless of game quality. *The playbook as a whole* is arguably the right answer because the effect is integration.


A defensible synthesis: forced to pick one, the must-exist filter, because it gates everything. Second, calibrated scoping, because most right projects with wrong scopes do not ship. Third, the pre-launch template, because shipping a right-scoped right project to no audience produces no career.


The honest answer is that the playbook is integrated; "most important" underweights the integration. For developers picking where to start: Chapter 1 for the current or planned project; if it does not survive, fix the selection. Then Chapter 2. Then sequence forward.


**Q3.** This chapter closes the book. What would you, the reader, do tomorrow with what you have read?


**Discussion:** This is a self-direction question; the answer is yours. Some patterns to consider.


If you are in early project consideration, apply the must-exist filter (Chapter 1) — a few hours of honest writing produces a calibrated commit-or-not decision. Highest-leverage immediate action.


If you are mid-project, assess where you are against the playbook — slog (5-9), polish (10-13), pre-launch (14) — and apply the phase-specific recommendations. The playbook can be entered mid-stream.


If you are post-launch, apply Chapter 19's finite-window discipline; past month 3 and still in support, set the end date and taper.


If you are between projects, apply this chapter — the filter for second-project candidates, the sustainability question, the deliberate choice.


If you are not yet an indie developer but considering it, reflect on whether the realistic case matches your situation, values, and goals.


A pattern worth flagging: many readers treat indie books as information rather than action. The book becomes part of an indie identity ("I've read the books") without producing structural changes to practice. The value is in application. The honest move is to take the next concrete action this book recommends for your situation; everything else is reading. The book closes; the work begins or continues.


## Chapter Summary


The second project is statistically more likely to take longer and go worse than the first. The trap operates through three mechanisms: scope expansion driven by first-project lessons, unlearned-from-success patterns (the first project's outcomes included luck and contingency the developer cannot reliably reproduce), and incomplete first-project closure. The must-exist filter is applied again with calibrated answers; first-project experience sharpens each question, and "no project right now" is a legitimate outcome.


The sustainability question is per-developer: market realities apply to everyone (most shipped indie games do not recoup development cost; median Steam lifetime revenue is in the low-thousands USD; the Steam release rate is saturating), but individual circumstances (financial runway, day-job options, family, health, location) shape what sustainability means for the specific developer. Viable career models include side income alongside day-job, creative identity with diverse income, primary income for established multi-project careers, and side-project ambition.


Alex at month 25 has completed the first project. The choice is Alex's; the playbook supports either a second project under appropriate conditions or transitioning to a different work pattern. The book closes. The playbook is yours. The work continues, in whatever form you choose.


---


## Appendix A: For Side-Project Readers


Chapter 3 told you that if you declared side project, the back half of this book is less relevant to your specific case. That statement is honest but is also incomplete. The marketing-and-launch chapters (14-18) and the post-launch chapter (19) are framed for indie-project ambition, but several of their *underlying* practices transfer to side-project work, and skipping them entirely leaves real value on the table. This short appendix names what you should still read and what you can skip.


### What transfers from the indie-project chapters


**Chapter 5 — The month-4 crisis (transfers in full).** The motivation curve applies to any long project, including side projects. Side-project developers are sometimes more vulnerable to the crisis because there is no external accountability pulling them through; the 30-day pause protocol, the tired-vs-wrong-project distinction, and the burnout-as-badge refusal all apply.


**Chapter 6 — Feature creep (transfers in full).** Side projects can grow indefinitely with no commercial deadline to force discipline. The cut-list framework, the creep-vs-discovery distinction, and the meta-puzzle-style mistake of soft-coring wishlist items are if anything *more* dangerous in side projects because the lack of an external deadline makes the creep harder to notice. Run the three-month forced-ship test even when there is no forced ship; the discipline produces healthier side projects.


**Chapter 7 — The rebuild temptation (transfers in full).** The ship-the-ugly-version-first rule applies to side projects too. Multi-year rebuilds on side projects are a recognizable failure mode where the project never reaches completion because the developer keeps redesigning the substrate. The finite-project framing has to be enforced internally; without it, the project drifts indefinitely.


**Chapter 8 — Friends-and-family playtesting (transfers with adjustment).** The three biases apply even when there is no commercial outcome at stake. Side-project developers who want their work to *feel finished* (their internal completion criterion) benefit from stranger testing in some form, but the stranger-test transition is not strictly necessary — the questions friends cannot answer (commercial first-impression, retention) matter less when there is no commercial ambition. Use the structured friends-and-family protocol from §8.4 if you want better signal from the people you have.


**Chapter 9 — Milestone discipline (transfers in full).** The six-week cadence with cutting discipline applies. Side projects without milestones drift; milestones are coordination, not commitment, and side projects need coordination as much as indie projects do.


**Chapter 10 — Polish leverage (transfers in spirit).** The 10% / 90% asymmetry applies but is less binding for side projects because you have time. You can polish more broadly if you want; the leverage analysis still tells you where polish makes the biggest difference, but a side project can afford to polish moments that an indie project would leave at functional.


**Chapter 19 — Finite post-launch (transfers as discipline).** Side projects, like indie projects, benefit from explicit closure. The infinite-support failure mode is real for side projects too: the developer keeps tweaking the released version indefinitely instead of starting the next project (or accepting that this one is done). The 3-month finite window with honest closure works for side projects as well as for indie projects.


### What you can skip


Chapters 14 (the 30-day pre-launch process), 15 (Steam page as conversion mechanism), 16 (marketing for people who hate marketing), 17 (press and creators), and 18 (the first 72 hours) are calibrated to commercial indie launches. If you declared side project, these chapters are not for you in their primary framing — you have no launch process, no Steam page (typically), no creator-outreach work, no commercial first-72-hours dynamics. You can skip them entirely without losing the book's load-bearing argument.


If your side project happens to be released on itch.io with some informal community sharing, you might glance at Chapter 16 §16.7 (one community where your audience is) for the community-presence framing, which transfers across both ambitions. The rest of those chapters is safely skippable.


### The deeper note


The side-project category is legitimate and is structurally invisible in public indie discourse (the discourse selects for commercial outputs that produce content). The framework of this book is calibrated to indie-project ambition because that is where the visible failure modes are; the side-project category is not less worthy, just less visible. If you declared side project and are working through this book, the half-relevance of the back chapters is honest — and the transfers above are the load-bearing parts that *are* fully relevant to you.


The work continues, in whatever form you choose. That sentence ends the book regardless of which ambition you declared.


---


## Appendix B: Glossary of Recurring Terms


Definitions are compact pointers, not full treatments; each entry names the chapter where the term is developed.


**Alex / The Spine Project (Ch1 §1.3, recurring)** — The hypothetical solo indie developer used as the worked example across all 20 chapters; Alex is a composite illustrating decisions that thousands of indie developers face, not a real person. The spine project is Alex's 24-month puzzle game where each puzzle teaches the next puzzle a new rule (Candidate B from §1.3). Alex's situation is closer to the *resourced* end of the indie spectrum (six-month sabbatical, day-job fallback, no caregivers); readers with tighter constraints should read the specific accommodation passages (Ch1 §1.0, Ch4 §4.4, Ch12, Ch14, Ch20 §20.3) with extra weight.


**Six-Month Sabbatical (Ch1 §1.0, Ch4 §4.4)** — Alex's specific financial structure: enough saved runway to take six months off the day-job for the project's intensive phase (typically months 13-18 of the 24-month spine). The sabbatical is a *resourced-end* assumption and is not the typical indie configuration; readers without comparable runway should plan longer total project windows (3-4 years), smaller contractor budgets, and harder day-job/project balance. The framework applies; the calibration tightens.


**The Slog (Ch5-Ch9)** — Informal term for the middle stretch of an indie project, roughly months 4-12, where newness has faded, the launch is far away, the work is implementation rather than design, and the developer's motivation is structurally low. Five chapters (5-9) name the slog's specific failure modes — month-4 crisis, feature creep, rebuild urge, friends-and-family blindspot, milestone drift — and the disciplines that traverse them.


**Layers I-V (recurring, signposted at chapter boundaries)** — The book's five-layer structure: Layer I (Ch1-4) is selection and configuration (months 0-3); Layer II (Ch5-9) is the slog (months 4-12); Layer III (Ch10-13) is the polish loop (months 13-17); Layer IV (Ch14-17) is launch preparation (months 18-20); Layer V (Ch18-20) is launch through second-project consideration (months 21-25+). Chapter-end Summaries note Layer transitions explicitly.


**Steam Wishlist (recurring, central from Ch13 onward)** — Steam's "save this game for later" mechanism. Visitors to a Steam page can add the game to their Wishlist for a notification when it releases or goes on sale. Wishlist accumulation pre-launch is the primary algorithmic signal Steam uses to surface the game in its New Releases promotion at launch; Wishlist-to-sale conversion rates (10-25% on release day, smaller percentages over months after) determine how Wishlists translate to revenue. The four-week pre-launch template (Ch14) is engineered around Wishlist accumulation; the four-channel marketing (Ch16) sustains the accumulation across the project; the demo (Ch13) and Steam page (Ch15) are the highest-leverage Wishlist-conversion artifacts.


**Must-Exist Filter (Ch1)** — A four-question check applied to a candidate project before commitment: naming, absence, two-year, handoff. Distinguishes projects worth committing to from latest manifestations of an identity statement.


**Identity Statement vs Project Statement (Ch1)** — An identity statement is about who you want to be ("I want to make games"); a project statement is about a specific game that needs to exist ("there is a puzzle game where rules change as you solve, and I want to play it"). Indie projects survive on the second; identity-driven projects collapse at month 4.


**Postcard View (recurring; Ch1-20 with explicit "What the Postcard View Doesn't Show" sections in all chapters after R6)** — The public-facing description of an indie outcome, which systematically omits the structural work and failed-candidate prehistory behind the visible success. Each chapter's Postcard section names the specific way the postcard view distorts that chapter's topic: project selection (Ch1), scope ambition (Ch2), category declaration (Ch3), team narratives (Ch4), the slog (Ch5), feature lists (Ch6), rebuilds (Ch7), playtesting (Ch8), milestones (Ch9), polish coverage (Ch10), juice (Ch11), stranger-test data (Ch12), demo design (Ch13), launch as event (Ch14), Steam page iteration (Ch15), "didn't market" stories (Ch16), press dependency (Ch17), launch day theatrics (Ch18), multi-year support (Ch19), and career sustainability (Ch20). Treating postcard narratives as recipes reproduces survivor-bias errors.


**Calibrated Scoping (Ch2)** — Choosing a project scope whose hour requirement, after a 1.5-2.0 contingency multiplier, fits the developer's realistic hour budget. The discipline against ambition exceeding capacity.


**Cut List (Ch2, Ch6)** — A living document classifying every feature as core, wishlist, or cut. Default for new features is cut; promotion requires explicit reasoning against existing core.


**Small vs Thin (Ch2)** — Small is a focused feature set, each developed to satisfying depth; thin is the same feature set under-developed. Small ends with the player wanting more; thin ends with the player feeling cheated.


**Indie Project vs Side Project (Ch3)** — Different categorical ambitions with different obligations. Indie: commercial intent, marketing, planned launch, post-launch support. Side: no obligation to ship, no marketing, release whenever. Drift between them without explicit declaration is the most expensive configuration.


**Platform Set (Ch3)** — The explicit list of distribution channels (Steam, itch.io, Switch, etc.) the project commits to support at launch.


**Solo / Pair / Trio (Ch4)** — The three viable indie team configurations. Solo retains all design authority; pair shares it with one partner; trio with two. 4-7 person teams suffer the "valley of death" — coordination cost without coordination structure.


**Solo-with-Contract (Ch4)** — The most common shipping configuration: solo developer with bounded contract work for skill gaps (music, capsule art, sound). Structurally invisible in public team narratives.


**Month-4 Crisis (Ch5)** — The predictable phase, roughly month 4 of an indie project, when motivation drops as newness, fantasy-fuel, and middle-phase implementation converge. Structural, not personal.


**Tired Crisis vs Wrong-Project Crisis (Ch5)** — Both feel identical from inside. Tired produces generic content ("uninspired, no spark"); wrong-project produces specific content ("this mechanic does not scale"). The 30-day pause protocol both treats the first and diagnoses the second.


**30-Day Pause Protocol (Ch5)** — One-hour daily target, easiest available work, restricted editor time, sleep and exercise prioritized. The structural response to motivation depletion.


**Three-Month Forced-Ship Test (Ch6)** — Thought experiment: if you had to ship in three months, what would you cut? The list reveals feature creep that should not have been added without negotiation.


**Creep vs Discovery (Ch6)** — Creep is a free addition driven by new ideas; discovery is real new work required by existing planned features. Creep gets cut; discovery gets renegotiated through the cut list.


**Ship-the-Ugly-Version-First (Ch7)** — The rule against mid-project rebuilds. Working code that has aesthetic problems but ships beats redesigned code that consumes the remaining budget.


**Three Biases (Ch8)** — Politeness, context, and prior exposure. The structural reasons friends-and-family playtesting systematically misreports the questions that determine commercial outcome.


**Stranger-Test Transition (Ch12)** — The planned move from friends-and-family testing to stranger testing (Discord communities, paid services, local events). Required for first-impression, onboarding, and retention data that friends cannot produce.


**Event-Based vs Date-Based Milestone (Ch9)** — Event milestones define what done means; date milestones define when. Used together with the cutting discipline at boundaries.


**Cutting Discipline at Milestones (Ch9)** — When the milestone date arrives and the work is incomplete, cut scope rather than extend the date. Preserves the schedule and produces work-rate calibration.


**Perceived Quality (Ch10)** — The player's quality judgment, formed from memorable moments weighted by salience rather than from average across game time. First 30 seconds, main loop, friction points, and climax moments dominate.


**Uniform Polish (Ch10)** — The failure mode of polishing all items to similar quality, producing "acceptable everywhere, outstanding nowhere." The 50/30/20 asymmetric allocation across high/medium/low-leverage items is the cure.


**Juice (Ch11)** — The audiovisual game-feel layer (particles, shake, reverb, transitions). Multiplies whatever substrate it sits on; cannot rescue a not-yet-fun core. Final 20% of the polish phase, on substrates that pass the fun-without-effects test.


**Fun-Without-Effects Test (Ch11)** — Strip the audiovisual layer back to functional minimum and play the action. If the core is satisfying with bare-bones feedback, juice will multiply it; if not, juice will hide the design problem.


**Demo as Conversion Product (Ch13)** — The demo's job is to convert curious visitors into Wishlist additions or buys, not to be a representative slice of the game. The conversion goal shapes every design decision.


**Signature Moment (Ch13)** — A single peak moment, 5-15 minutes into the demo, where the player encounters the game's distinctive surprise. Dominates the conversion decision.


**Four-Week Pre-Launch Template (Ch14)** — Week -4: assets and demo ready. Week -3: press and creator outreach. Week -2: Wishlist push and coverage publication. Week -1: final QA and energy conservation. The work that produces the launch-day outcome.


**Steam Page Conversion Funnel (Ch15)** — The page is a sequence of engagement steps from visitor arrival to conversion action, not an information document. Four leverage points dominate: capsule, short description, trailer first 6 seconds, long description structure.


**Four-Channel Honest Minimum (Ch16)** — The Steam page; Wishlist building; one social platform sustained; one community where the target audience lives. The marketing minimum that produces viable indie launches.


**10% Rule (Ch16)** — Roughly 10% of weekly development time on marketing once the Steam page is up, distributed across the project with heavy concentration in the pre-launch period.


**Three Changed Economics (Ch17)** — Post-2020 indie discoverability: press leverage decreased substantially; content creators are the dominant channel; algorithmic platforms gate visibility. Outreach allocation should reflect the shift.


**Four Configurations of "Bad Launch" (Ch18)** — Technical problems (patchable), poor reception (rare), low sales against unrealistic expectations (the common misdiagnosis), insufficient pre-launch process (the most common true cause).


**Finite Post-Launch Window (Ch19)** — A defined three-month period after launch with weekly-to-monthly patch cadence and an explicit end-of-support announcement. The structural defense against infinite-support stuckness.


**Second-Project Trap (Ch20)** — The empirical pattern in which indie second projects under-perform first projects through three mechanisms: scope expansion from first-project lessons, unlearned-from-success patterns, incomplete first-project closure.


**Decided vs Defaulted (recurring; all chapters)** — The chapter-level distinction between deliberate explicit decision (Decided) and drift through unspoken assumption (Defaulted). Every chapter has its own Decided vs Defaulted section after R6, applying the framing to that chapter's specific decision: scope (Ch2), ambition (Ch3), team config (Ch4), motivation crisis (Ch5), feature additions (Ch6), rebuilds (Ch7), playtesting (Ch8), milestones (Ch9), polish allocation (Ch10), juice timing (Ch11), stranger-test transition (Ch12), demo design (Ch13), pre-launch (Ch14), Steam page (Ch15), marketing channels (Ch16), press/creator allocation (Ch17), launch behavior (Ch18), post-launch support (Ch19), and the second project (Ch20), with Ch1's filter as the initial case. Defaulted feels productive in the moment and produces predictable failure modes; Decided requires upfront discomfort and produces calibrated outcomes.


---


*© SocraLab. This book is published exclusively on [Socratopia](https://socratopia.app) and is intended for personal learning use only. Reproduction, redistribution, or commercial use of this content — in whole or in part — is prohibited without written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousPost-Launch Support, Community, and the Patch Loop•*The closing chapter runs Chapter 1's four-question filter again, this time backed by 25 months of real data. If you're at the end of your own first project, want to put your candidate second project through the same filter and see whether it survives the Decided path?

Download FreeSocratopia · No reading required · No language barrier

---