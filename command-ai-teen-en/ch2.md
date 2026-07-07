# Chapter 2: Get Your Very First AI Running on Your Own Computer


There is a funny problem hiding inside this book. Over and over, it is going to tell you, "when you need a detail I can't give you, go ask your own AI." Great advice. Except right now, on page one of being a commander, you might not *have* your own AI yet. You can't go ask an AI you don't have. So before anything else, we have to fix that. By the end of this chapter, you will have a real, working AI of your own that can build things for you, and the way you choose it will be your first true practice of the commander's three moves.


Here is the part that surprises everyone: you do not have to figure this out alone, staring at a confusing menu of options. You already have a helper sitting right here. **The companion reading this book with you, right now, is itself an AI.** That is your very first AI to command. And your very first command is going to be the most useful question a commander ever asks at the start: *"Here's my situation. Help me pick a path, and let's make sure it actually works."*


## 2.1 Your first move: tell the companion about your machine


Stop and notice how strange and wonderful this setup is. You are learning to command an AI to build things. The "teacher" reading this book alongside you is an AI. So your training begins by commanding *that* AI to help you get your *next* AI running. You are working with two AIs at once, and learning to make them work together is a big part of being a commander. This is not a gimmick. It is the real shape of how commanders work: you use one AI to help you direct another.


So here is your actual first task. Tell your companion about your situation, in plain words. You do not need fancy terms. The companion needs to know roughly three things to help you well:


1. **What kind of computer do you have?** Not the exact model number, just the basics you might know or can find out together: is it a fairly normal laptop, an older or very lightweight one, a school-issued machine you might not be allowed to install things on? If you do not know, that is fine, the companion can walk you through checking.
2. **Do you want to (or can you) pay anything?** For most readers the honest answer is "no, I want the free path," and that is a completely fine and powerful path, as you will see.
3. **How much do you care about privacy?** Some readers really do not want their stuff leaving their own computer. That preference points strongly toward one kind of path.


Then ask the companion to help you pick. That single act, *"tell the AI your situation and have it help you choose, then confirm it actually works,"* is not busywork before the real lesson. It **is** the lesson. It is move one (say it clearly: here is my real situation) and move three (check it: did the path actually work) on the very first day. Commanders do not guess which path fits them. They describe their situation and verify the result.


> **Thread C makes its first appearance here.** Notice that this book is *not* about to tell you "install this exact program, this exact version, made by this exact company." It can't, and it shouldn't. The specific tools change constantly; anything named here could be renamed, replaced, or out of date by the time you read it. What does *not* change is the *kind* of thing you are looking for and the questions you ask to pick one. We will write those perishable specifics as **swappable parts** in brackets, like "[a tool that runs an AI model on your own computer]," and you will fill in today's actual name by asking your companion. Get used to this move. It is how your skills stay good long after the tools change. (As of 2026-06, the kinds of tools described here all exist and are reachable; the *names* are exactly the part you should confirm fresh.)


## 2.2 The recommended first path: an AI that lives on your own computer


Before we go further, let us clear up a confusion that trips up readers at exactly this point, because from here on you really are dealing with *two different AIs* doing *two different jobs*. The **companion** reading this book with you is your *thinking partner*: it helps you think a problem through, pick which path fits you, write a clear brief, and judge whether a result is any good. The AI you are about to set up is your *builder*: it is the one that actually makes the thing, the quiz, the helper, the little machine. The companion helps you command; the builder does the building. Keep that split in your head and the rest of this chapter stays clear.


For most readers your age, the best first AI to set up as your *builder* is one that **runs directly on your own computer**, often called a *local* AI, using a freely available open model. Here is the plain-English reason, and it is a strong one.


### Definition: A local AI (a model that runs on your own machine)


A **local AI** is an AI model that runs *on your own computer*, instead of on some company's computers far away that you reach over the internet. You install a small program that knows how to run AI models, you have it pull down a model file once, and after that the AI lives on your machine.


In plain language: it is the difference between a fridge in your kitchen and a restaurant across town. The cloud AI is the restaurant: powerful, but you go to it, you might need to be a certain age to get in, and they know what you ordered. The local AI is the fridge: it is right there, it is yours, nobody is watching what you take, and it keeps working even when the internet is down.


Why is the local path the *recommended* start for someone your age? Four reasons, and notice that none of them is "it's the most powerful," because it is not always the most powerful. The reasons are about it *just working for you, no strings attached*:


- **No account, no sign-up.** You do not have to register for anything or hand over your email.
- **No payment.** The model and the program to run it are free. You are not spending money, and you cannot accidentally run up a bill (a real risk we will discuss).
- **No age gate.** This is a big one, and it deserves its own section below. Many AI services on the internet have rules about how old you have to be to use them. A model running on your own computer asks you for nothing, so this whole tangle simply does not apply.
- **Privacy.** Whatever you feed it, your homework, your notes, your half-finished adventure story, stays on your machine. Nothing is sent anywhere.


There is an honest trade-off, and a commander always wants the honest trade-off. A model small enough to run on a normal laptop is genuinely great at the things we do early in this book (the bulk helper in Part 1, giving the AI a single tool in Part 2). But for the most ambitious projects later (long, multi-step agents in Part 3 and beyond), a small local model can run slowly or get stuck, and you may want a stronger one. We will face that fork honestly when we reach it (Chapter 13 is all about "is my model strong enough"). Its built-in safety reminders are also fewer than a big company's online service builds in, which is exactly why your job as commander, ordering it to build only *constructive* things, matters all the more. For now, the local path is the right first step precisely because it just *works*, today, for you, with no permission slips.


### The concrete-enough starting steps


This is the one place in the book where I will give you actual followable steps, because you genuinely cannot "go ask your AI" before you have one. (After this bootstrap, we go back to sending perishable details to your own AI.) The steps, in shape, are:


1. **Open the path to a tool that runs AI models on your computer.** With your companion's help, find the current name of [a program that runs open AI models locally]. Your companion can tell you today's name and where to get it.
2. **Pick one model to start.** You do not need the "best" one. You need [a small open model that fits a normal laptop]. Ask your companion to suggest a current small model and confirm it suits your machine.
3. **Pull it down once.** The program fetches the model file. This happens one time; after that it is on your computer.
4. **Have it say one line to confirm it's alive.** Ask it something trivial, like to say hello or tell you a joke. If it answers, it works. You now have your own AI.


I am being deliberately vague about exact names and buttons, and that is on purpose, not laziness. Those are the perishable parts (Thread C). Your companion fills them in with what is true *today*. The *shape*, find the runner, pick a small model, pull it, confirm it talks, does not go stale.


To make this less abstract, watch Maya do exactly what you are about to do. Remember her from Chapter 1: she has the dream of Pip, a helper to dig her out from under her Spanish vocab. But she can't command an AI she doesn't have yet, so her first move is the same as yours. She tells her companion her situation in plain words: "I've got an old laptop that's a few years old, I don't know how much memory it has but it's nothing fancy. I want the free path, no paid account. And honestly I'd rather my schoolwork didn't get shipped off to some company." Three answers, one for each question, machine, money, privacy. Her companion walks her through checking what the old laptop can handle, and together they decide the **local path** fits her perfectly: free, no account, no age gate, and her notes stay on her own machine. The companion gives her today's actual name for [a program that runs open AI models locally] and suggests [a small open model that fits a normal laptop]; Maya pulls it down once. Then comes the move a commander never skips, the check. She asks the freshly installed model to tell her a joke. It answers, a little corny, but it answers. That is it. Maya now has her own builder AI running, chosen by stating her real situation and confirmed by a single basic test. Pip doesn't exist yet, but the workshop Pip will be built in is now open. (Notice Maya never hard-codes a brand name here either; the *kind* of tool is what matters, and her companion fills in today's specifics.)


## 2.3 The age-gate split: an honest map, not a scary one


Here is something nobody tells kids straight, so I will. There is a real reason the local path is the recommended start, beyond convenience, and it is worth understanding clearly because it affects which doors are open to you.


Many AI tools you reach over the internet have **rules about your age.** And these rules are genuinely split, not one simple wall:


- Some AI **chat** services will let a younger teen use them, often *with a parent's permission* or in a special supervised mode, and sometimes only in certain countries.
- Other services, and especially the powerful **coding tools** that pros use to have an AI build software, are **adults-only.** Not "adults-only unless a parent says it's okay," but actually restricted to adults by their own rules. A parent cannot simply consent a younger teen onto a service whose rules say you must be an adult to use it at all. The rule blocks the *user*, not just the un-permitted user.


Which tool is in which group changes over time, and it is different from country to country, and the rules are getting *stricter*, not looser, as governments pay more attention. So here is the durable commander move, the thing that stays true no matter how the specific rules shift:


> **Before you reach for any internet AI tool, the very first check is: "Can someone my age even use this tool, where I live?"** And you answer it not from memory or from what a friend said, but by asking your companion to help you check the tool's *own current rules* (as of when you are reading). Never assume "a person my age can use this" from memory. This is one of the fastest-changing, highest-stakes facts in this whole book.


This is exactly why the local path is the recommended start: a model on your own computer has *no* age rule, in *any* country, ever, because there is no service deciding whether to let you in. It sidesteps the entire question. That is not a small convenience. It is the deepest reason it is the honest first choice for a reader your age.


And to be completely clear, because it matters: this age-gate talk is about the *tools'* rules for who may use them. It is not the book deciding you are too young to learn this. You are exactly the right age to learn to command an AI. The skill is yours right now. Some specific industrial-strength *products* happen to be adult-gated, and that is a fact about the products, not about your ability. We will come back to this idea, separating *the skill (yours now)* from *one gated tool (temporary)*, when it really matters in Chapter 13.


## 2.4 If your machine can't run it: the fallback branch


Let us not leave anyone stranded on page one. When you and your companion check whether your computer can run a local model, the answer might come back **no.** Maybe it is a very lightweight machine, or a school computer you are not allowed to install programs on, or it just does not have the muscle. That is not the end of your journey. It is a fork, and there is a real road down the other side.


If the local path is closed to you, the fallback is a **parent-assisted frontier path**: using a powerful AI service over the internet, *with a parent's help and permission*, in the cases where your age and your country allow it. Two honest shapes this can take:


- Where the rules permit a teen to use a chat service (often with a parent setting it up and giving permission), a parent helps you get a frontier **chat** AI going, and you command it the same way you would command the local one. The commander's three moves are identical; only the tool changed. One honest note so you are not surprised: a chat AI can still build you things—it hands back the finished quiz or helper as text you then run yourself—just with more copy-paste than a tool built for building. You are not getting a crippled version; you are getting the same builds delivered in a slightly more hands-on way.
- Where the tool is adults-only, you do not log into it. Instead, your **parent operates it** (their account, their hands on the keyboard) while you watch, design the commands together, and check the results. You are still commanding, in the real sense: you decide what to ask for and whether the result is good. You are just not the one typing into an adults-only service, because its rules say you cannot be the user.


Either way, you are not stuck. The point of naming this branch *now*, at the bootstrap, rather than burying it later, is so that a reader with a weak laptop is never left thinking "well, I guess this book isn't for me." It is for you. Your path just starts at this fork instead of at the local fridge.


## 2.5 For parents: read this part (or skip it; the kid's path above is complete)


> **This section is written straight to a parent or guardian, and it is skippable for the young reader.** If you are the kid: everything you need to get started is in the sections above, go ask your companion to help you set up the local path (or the fallback if your machine can't run it). The part below is for a grown-up who wants the fuller picture. You can come back to it together later.


### Read once


If you are the parent: your child is learning to *direct* an AI to build things and, crucially, to *check* the AI's work rather than trust it blindly. That second half, the checking, is the heart of the book and the antidote to the thing parents rightly worry about, kids passively trusting whatever a machine says.


A few things worth knowing up front:


- **Why we recommend a local model first.** A model running on your child's own computer is the right starting point for the same no-account / no-payment / no-age-gate / privacy reasons laid out for the young reader above: nothing your child types into it leaves the machine, and it neatly sidesteps the age-and-region tangle around online services.
- **The content-safety boundary.** A local open model has fewer of the safety filters that the big online services build in. In practice, for the build-focused work in this book (turning vocab into quizzes, organizing files, simple agents), this rarely comes up. But it is worth knowing the trade-off: more privacy and freedom, fewer guardrails, which is one more reason the projects here keep the child commanding *constructive* builds and checking everything.
- **This book's stance on over-reliance.** The whole spine of the book is "the AI builds it, but the brain stays in the kid's head." Your child is taught to be the commander and the checker, never to outsource their judgment. We deliberately make checking a skill they practice every chapter, precisely so this does not become a tool for not-thinking.
- **The frontier alternative.** If your child's machine can't run a local model, or if you would rather they learn on a more capable online AI, a parent-assisted frontier path is the alternative (see the fallback above). Where a service is adults-only, the literal boundary we teach is that *you* are the account holder and operator and your child co-designs and observes; they do not log into or type into an adults-only service. This keeps you in control of credentials and respects the tool's actual rules.


### Consult when relevant (reference, not required reading)


**A "how far on zero money" map.** Most of this book runs on the free local path with no spending at all. The point where money *might* start is the optional later step of using a stronger online AI service for the most ambitious multi-step agents (Part 3 onward), if you choose that route. We deliberately print no prices anywhere (they change constantly); the map is just "free for the core of the book; a parent-authorized paid service is one optional way to raise the ceiling later."


**The three most real parent questions:**


1. **Will installing a local model harm or fill up our computer?** It installs like a normal program and uninstalls cleanly; the model is a file you can delete to reclaim the space. It does not touch the operating system. The main cost is disk space for the model file. If space is tight, your companion can suggest a smaller model or help you remove one you are done with. Ask your child's companion to walk through install-and-uninstall so you both see how reversible it is.
2. **Once a paid account is authorized, could it quietly run up a bill?** Yes, this is a genuine risk, and it is the reason we keep paid services optional and parent-held. If you do authorize a paid service, set a spending cap (most have one), and never let an agent run unattended with the ability to spend (Chapter 13 covers this from the kid's side, "agents can burn money"). Treat any API key or paid login like a credit card: it stays with you, it never gets typed into an AI or pasted into a script the AI runs.
3. **Is my child old enough for the online tools, and what's different where we live?** This genuinely varies by service and by country, and it changes. Rather than a number that would be wrong by the time you read it: age floors and parental-consent rules differ from tool to tool and place to place, some tools offer no supervised-teen option in some regions, and many of the powerful coding tools are adults-only regardless of consent. The local-model path sidesteps all of it, which is the deeper reason it is our recommended start. When in doubt, check the specific tool's current terms together.


One more thing worth saying plainly: the reading platform and companion your child is using to read this book has *its own* age and consent terms, which you should review the same way you would any service your child uses. The book's friendly "your companion is your first AI" framing should not stop you from checking the platform itself.


## 2.X Exercises


> **Which commander move does this chapter mainly practice?** **Say it clearly** and **check it**, working as a pair. Choosing your path *is* the exercise: you state your real situation clearly to your companion, and you confirm (check) that the path actually works. There is no code, and the "answers" below are model briefings and checklists, not code.


### Concept Check


**Q1.** In your own words, why is a local AI (one that runs on your own computer) the recommended *first* AI for a reader your age? Give at least three reasons, and name the one honest trade-off.


Hint
Think about accounts, money, age rules, and privacy. Then think about what a small local model is *not* great at yet.


**Answer:** Three (of four) reasons: **no account or sign-up needed; no payment, so you can't accidentally run up a bill; no age gate, because there's no service deciding whether to let you in; and privacy, because nothing you type leaves your computer.** The honest trade-off: a model small enough to run on a normal laptop is great for the early projects (bulk helpers, single tools) but can run slowly or get stuck on the most ambitious multi-step agents later, where a stronger model helps. A commander always states the trade-off out loud rather than pretending one path is best at everything.


**Q2.** The chapter says that before reaching for any internet AI tool, your first check should be a specific question. What is that question, and why should you answer it by checking the tool's *current* rules rather than from memory or a friend's advice?


Hint
It is about age and location, and the reason involves how fast these rules change.


**Answer:** The first check is: **"Can someone my age even use this tool, where I live?"** You answer it by checking the tool's own current rules (with your companion's help) rather than from memory or a friend, because age and region rules change often, vary by country, and are getting stricter. A friend's "oh yeah, anyone can use it" might have been true last year or true in another country and be wrong for you today. This is one of the fastest-changing, highest-stakes facts in the whole book, so it is exactly the kind of thing a commander verifies fresh rather than assuming.


### Commission It


**Q1.** Write the "here's my situation" brief you would actually give your companion to help you choose your first AI path. Include the three things the companion needs to know.


Hint
Computer, money, privacy. Be honest and specific about each.


**Answer:** A good brief covers all three honestly. For example: "Here's my situation. I have a regular laptop that's a few years old, I'm not sure how much memory it has but we can check together. I want the free path; I don't want to spend money or set up any paid account. I care a fair amount about privacy, I'd rather my homework and notes not get sent to a company. Based on that, help me pick a starting path, and then help me confirm it actually works on my machine." This is move one done well: you stated your real constraints (machine, money, privacy) instead of asking the vague "what AI should I use?" The more honestly you describe your situation, the better the companion can match you to a path, and the less likely you are to start down a road that won't work for you.


### Check It


**Q1.** You followed the steps and pulled a local model. Before you call the setup "done," what is the single most basic check you should run, and what would count as passing?


Hint
Step 4 of the starting steps is itself the check.


**Answer:** The most basic check is to **have the AI say one line back to you**, ask it something trivial like to say hello or tell a short joke. Passing means it actually responds with sensible text. This sounds almost too simple, but it is a real and important check: it confirms the model is installed, loaded, and able to answer, before you build anything on top of it. A commander never assumes a setup worked just because there were no error messages; they confirm the thing actually does its most basic job. (Bonus check: ask it the same trivial question again and confirm it still responds, so you know it works repeatedly, not just once. That idea, "does it work *every* time," becomes important in the very next chapter.)


### Think Deeper


**Q1.** The chapter says you'll be "working with two AIs at once": the companion that reads with you, and the AI you set up to build things. Why might it actually be *useful* to have two AIs rather than one? Can you imagine a job for each?


**Discussion:** This is a preview of something real that runs through the whole book, so there is no single right answer, but here is a rich way to think about it. The two AIs are good at different jobs. The **companion** is your thinking partner: it helps you figure out *what* you want, phrase a clear brief, and reason about whether a result is any good. The **builder AI** is your construction crew: it actually makes the thing you described. A neat division is "companion helps me command, builder does the building." For example, you might ask the companion, "help me write a really clear brief for a quiz tool," then hand that polished brief to the builder AI. Later in the book you will see that even bigger jobs get split among *several* AIs, each with a narrow role (Chapter 16 is all about this, the "one-person company"). Learning to make multiple AIs work together, instead of expecting one AI to do everything, is one of the marks of a real commander. (A great answer might also notice a risk: if two AIs disagree, *you* are still the one who decides who is right, which is the judgment-stays-in-your-head idea again.)


### Conversation Seeds


*For the companion. The move this chapter mainly practices: **say it clearly + check it** (the bootstrap pair).*


- "Let's get your first AI running. First, tell me about your computer, whether you want a free path, and how much you care about privacy. I'll help you choose, and then we'll confirm it actually works." (Companion: this is the real bootstrap; walk the reader through it patiently, using today's actual tool names, and confirm the model responds before moving on.)
- "Before we touch any online AI tool, let's practice the first check together: can someone your age use it where you live? Let's look at how we'd find that out from the tool's own rules." (Companion: model the *process* of checking current terms, not a memorized answer.)
- "If your computer turns out not to be able to run a local model, that's totally fine, here's the other road we'd take." (Companion: walk the fallback branch gently so a weak-laptop reader never feels left out.)


## Chapter Summary


You can't "go ask your own AI" until you have one, so this chapter got you one. The surprising starting point: the **companion reading this book with you is your very first AI**, and your first real command is to tell it your situation (your computer, your money preference, your privacy preference) and have it help you pick a path and confirm it works. That single act is the commander's three moves on day one: say it clearly, and check it.


The **recommended first path is a local AI**, a model running on your own computer, because it needs no account, no payment, and no age verification, and it keeps everything private. The honest trade-off is that small local models can struggle with the most ambitious later projects, which we will handle honestly when we get there. We also drew an honest map of the **age-gate split**: some online chat AIs allow supervised teens in some places, while many powerful tools are adults-only, the rules change and vary by country, so "can someone my age use this, where I live?" is a check you run fresh every time. If your machine can't run a local model, the **fallback** is a parent-assisted frontier path, never a dead end. And there is a separate, skippable **for-parents section** with the practical reassurances and the three real parent questions.


This is also where **Thread C** began: tools change, so we write the perishable specifics (which program, which model) as swappable parts in brackets and fill them in by asking your own AI. The *shape* of what you are doing does not go stale, even when the names do.


With your first AI running, you are ready for the move that turns a chat user into a true commander. In Chapter 3, we make the leap from "ask it once" to "have it do the same job a thousand times."

© Socratopia — socratopia.app← PreviousOne Sentence, and Out Comes a Thing You Couldn't Build by Hand in a LifetimeNext →From "Ask Once" to "Do It a Thousand Times"•*The recommended start is a local model on your own computer: no account, no payment, no age check, and fully private. If your machine can't run one, there's a parent-assisted fallback, never a dead end. Want to check together whether your computer can handle it?

Download FreeSocratopia · No reading required · No language barrier