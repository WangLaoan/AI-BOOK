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