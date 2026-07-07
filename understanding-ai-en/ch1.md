# Chapter 1: The Question Nobody Thinks to Ask


Imagine you are sitting at a computer. You type: *"Explain quantum physics to me like I'm twelve years old."* Within two seconds, a few paragraphs appear — clear, friendly, surprisingly good. You read them. You nod. You ask a follow-up question. The computer answers that too, weaving in what you just said, building on it, adjusting its tone to match yours.


Most people shrug and move on. The explanation was useful; the tool worked; next task.


But here's the question almost nobody stops to ask: *What just happened?*


Something generated that text. Something read your words, understood what you wanted, remembered what it just said, and produced language that a twelve-year-old could follow. That something — whatever it is — doesn't eat, doesn't sleep, and didn't go to school. It has never been twelve years old. It has never *been* anything. And yet, it just explained quantum physics in a way that made sense.


What is that? How does it work? Should you be impressed, worried, or both? Is it intelligent? Is it conscious? Can it be wrong? *Why* would it be wrong?


These are the questions this book is about. Not the breathless questions ("Is AI going to take over the world?") and not the dismissive ones ("It's just autocomplete"). The genuine, curious, careful questions of someone who wants to actually understand — not be told what to think, but given the tools to think clearly.


By the end of this book, you won't just know *that* AI works. You'll understand *how* it works — well enough to hold your own in a conversation with an AI researcher, evaluate the AI claims you read in the news, make smart decisions about AI tools in your work, and think clearly about what this technology means for your life and your society.


Let's start with the question nobody thinks to ask.


## 1.1 What "Artificial Intelligence" Actually Means


The phrase "artificial intelligence" was coined at a summer workshop in Dartmouth, New Hampshire, in 1956. A group of mathematicians and early computer scientists — John McCarthy, Marvin Minsky, Claude Shannon, and others — proposed spending two months trying to make machines simulate every aspect of human intelligence.


They thought it might take a summer. It has now been nearly seventy years.


The name stuck even as the meaning shifted. Today, "artificial intelligence" is used to describe everything from the algorithm that sorts your email to the software that generates photorealistic images on demand to the chess programs that have beaten every human grandmaster since 1997. That's an enormous range. To understand any of it, we need to break the phrase apart.


### Definition: Artificial Intelligence


**Artificial intelligence** refers to computational systems designed to perform tasks that, when performed by humans, require intelligence.


In plain language, this means: AI is software that does things we associate with smart behavior — recognizing speech, translating languages, playing games, answering questions, driving vehicles, diagnosing diseases. The word "artificial" signals that the intelligence, whatever form it takes, is manufactured by human engineers rather than grown through biology and experience.


Notice what this definition does *not* say. It doesn't say AI *is* intelligent in the way humans are intelligent. It doesn't say AI *understands* anything. It says AI *performs tasks* that *require* intelligence when humans do them. Whether those tasks require intelligence when machines do them — or whether the machines are doing something fundamentally different that merely *looks* like intelligence from the outside — is one of the deepest questions in this field, and we'll come back to it repeatedly.


### The Spectrum: Narrow AI, General AI, and the Hollywood Version


Here is the single most important distinction in all of AI, and it's one that most popular coverage blurs completely:


The AI that exists today — every AI product you have ever used or read about — is **narrow AI** (also called "weak AI"). Narrow AI is software that does one thing, or a small set of related things, extremely well. A chess program plays chess. It cannot play checkers, let alone drive a car or write an essay. An image classifier identifies cats in photos. It cannot answer questions about those photos or describe what a cat feels like. ChatGPT generates text. It cannot control a robot arm, run a science experiment, or learn from new experiences after training ends.


Narrow AI can be superhuman at its specific task. The chess program that beats every grandmaster is genuinely better at chess than any human who has ever lived. But it is simultaneously incapable of things a five-year-old does effortlessly: noticing that the room is getting dark, feeling hungry, deciding to stop playing.


**Artificial general intelligence (AGI)** is a hypothetical system that matches or exceeds human ability across *all* cognitive tasks — reasoning, learning, creativity, social understanding, physical manipulation, everything. AGI does not exist. It may never exist. It may be centuries away or decades away or closer than we think. This is genuinely uncertain, and anyone who tells you with confidence when AGI will arrive is either speculating or selling something.


**The Hollywood version** — the HAL 9000, the Terminator, the robotic overlords of a thousand films — is something different still. Hollywood AI is not just generally intelligent but conscious, autonomous, scheming, and driven by goals that may or may not align with human welfare. This version makes for excellent drama. It has almost no resemblance to how AI actually works. The gap between "software that predicts the next word in a sentence" and "a scheming robot that decides to deceive its creators" is not a gap you can close by adding more training data.


Understanding this three-way distinction — narrow AI (real), AGI (hypothetical), Hollywood AI (fictional) — is the foundational move of AI literacy. When you see a headline like "AI beats doctors at cancer detection," that's narrow AI. When you see a think piece about "whether AI will become conscious," that's AGI territory. When a movie shows AI plotting world domination, that's Hollywood.


### Common Misconception


*"AI is becoming more and more powerful, so it's only a matter of time before it becomes generally intelligent like humans."*


This is a common slide from a true premise to an unwarranted conclusion. AI systems have become dramatically more capable at their specific tasks. This does not automatically imply they are converging on general intelligence. A car can go much faster than a horse, but making cars faster and faster does not eventually produce a horse. Capability at narrow tasks and general intelligence may be fundamentally different things, not points on the same continuum.


### A Motivating Challenge: Why Can't a Computer Just Drive a Car?


To make the narrow/AGI distinction vivid, consider a task that seems deceptively simple: driving a car. Humans learn it in a few weeks. Surely a computer could be programmed to do it?


Engineers have been trying for decades, and fully autonomous vehicles that can handle *any* road, *any* weather, *any* unexpected situation remain one of AI's most stubbornly unsolved challenges. The reason illuminates something fundamental about narrow AI.


Driving isn't one task — it's hundreds of tasks happening simultaneously. Reading road signs requires language understanding. Spotting pedestrians in shadow requires vision. Predicting what the driver ahead will do next requires social reasoning. Reacting to a child running into the street requires lightning-fast judgment. Navigating a flooded road requires common sense. Each of these subtasks can, in principle, be addressed by a narrow AI system. But coordinating all of them, in real time, without failure, across every possible combination of circumstances — that is the hard part, and it remains unsolved.


The self-driving car will be our running companion throughout this book. Every concept we introduce — from how AI sees images to how it handles uncertainty to how engineers try to make it do what they intend — casts a different light on why driving is hard. By Chapter 22, when we look at the regulatory challenges surrounding autonomous vehicles, you'll have a complete picture of a technology that promised to arrive "in five years" for the past twenty years, and you'll understand exactly why.


## 1.2 The Question That Started Everything


Before any AI program existed, before any computer existed in the modern sense, a British mathematician named Alan Turing asked the question that defined the entire field.


In a 1950 paper called "Computing Machinery and Intelligence," Turing asked: "Can machines think?" Then he immediately set that question aside — because, he argued, "think" is too vague to be useful. Instead, he proposed a practical test.


### The Turing Test


Turing described an "imitation game." A human interrogator communicates via text with two participants: one human, one machine. The machine's goal is to convince the interrogator it is human. The interrogator tries to determine which is which.


If the machine can consistently fool interrogators, Turing suggested, we ought to consider it intelligent — or at least to drop the question of whether it is "really" intelligent, since it's behaving indistinguishably from an intelligent being.


The test was brilliant for its time. It reframed an unanswerable metaphysical question ("What is thinking?") into an observable behavioral question ("Can you tell the difference?"). It also made a subtle and important claim: that the criterion for intelligence should be *function*, not *implementation*. It doesn't matter whether the machine uses neurons or silicon or something else; what matters is what it *does*.


The Turing Test has been debated, criticized, and extended for seventy years. Here are two important critiques worth understanding:


**The Chinese Room argument**: Philosopher John Searle proposed a thought experiment. Imagine a person locked in a room with a rulebook for manipulating Chinese symbols. Slips of paper with Chinese characters come in under the door; the person looks up what to do in the rulebook and sends back the appropriate symbols. To someone outside, it looks like the room "understands" Chinese. The person inside understands nothing. Searle argued this is what computers do: they manipulate symbols by rule without understanding anything.


We'll return to this argument in depth in Chapter 11. For now, file it as a serious challenge to the idea that passing the Turing Test implies genuine understanding.


**The test is too easy to game and too hard to pass authentically**: Early programs fooled some users by mimicking confusion, changing the subject, or claiming to be a non-native speaker. Meanwhile, some clearly intelligent systems fail the test because they don't bother to *seem* human — they just answer accurately. Passing the Turing Test tells us more about whether an AI has been designed to seem human than whether it is intelligent in any deep sense.


Despite its limitations, the Turing Test accomplished something important: it made AI a concrete engineering question rather than a philosophical abstraction. If you want to know whether a machine can think, build one and test it.


## 1.3 A Brief History of a Field That Keeps Surprising Everyone


The history of AI is a story of wild optimism, crushing failure, cautious rebuilding, and sudden breakthroughs — repeated several times. Understanding this history explains why AI researchers are both excited and humble, and why you should be skeptical of anyone who is only one of those things.


### 1950s–1960s: The Founding Optimism


After the 1956 Dartmouth workshop, AI moved fast — or seemed to. Early programs could play checkers, prove mathematical theorems, and engage in rudimentary conversation. The pioneers were confident. In 1965, Herbert Simon predicted that "machines will be capable, within twenty years, of doing any work a man can do." In 1967, Minsky wrote that within a generation, "the problem of creating 'artificial intelligence' will substantially be solved."


These predictions were wrong by decades, possibly centuries. But you have to understand why they seemed reasonable at the time. These early systems *did* solve problems that required intelligence when humans solved them. The jump from "this program proves theorems" to "with more effort, we can do everything" seemed small. It wasn't.


The fundamental problem: the tasks that turned out to be hard for AI were the ones that seemed *easy* for humans. Recognizing a face, understanding a sentence, picking up an object — these are things children do without thinking. They are enormously difficult for computers.


### 1970s–1980s: The First AI Winter


When the early optimism collided with reality, funding dried up and AI entered what researchers call an "AI winter." The problems were harder than expected; compute was far too expensive; the techniques weren't scaling.


A second wave came in the 1980s with "expert systems" — programs encoded with rules from human experts. If you want to diagnose a disease, interview dozens of doctors, write down their decision rules, and encode them into software. This worked — in narrow domains, for a while. But building expert systems was slow, fragile, and couldn't adapt when the domain changed. A second AI winter followed in the early 1990s.


### 1990s–2000s: The Quiet Progress


While the hype had collapsed, real progress continued. Machine learning researchers — taking a different approach from rule-based systems — found that instead of programming explicit rules, you could let algorithms *find* the rules from data. This was quieter, less glamorous work, but it produced spam filters, search engine ranking, and speech recognition that actually worked.


In 1997, IBM's Deep Blue defeated world chess champion Garry Kasparov. In 2011, IBM's Watson won *Jeopardy!* against the best human champions. These were narrow AI triumphs — Deep Blue only played chess, Watson only answered trivia — but they demonstrated that AI could surpass human performance at specific tasks.


### 2012: The Year That Changed Everything


In 2012, a deep learning model called AlexNet won an image recognition competition by a margin so large that the AI community had to re-evaluate everything it thought it knew. AlexNet used a neural network with many layers, trained on massive amounts of image data, on graphics processing units (GPUs) originally designed for video games.


This wasn't just an incremental improvement. AlexNet's approach — deep neural networks, big data, lots of compute — scaled in a way that previous approaches hadn't. Every year it got better. By 2015, AI was matching human performance at image recognition. By 2016, DeepMind's AlphaGo defeated the world Go champion — a game experts had said would take decades for AI to master.


### 2017–Present: The Transformer Revolution


In 2017, Google researchers published a paper called "Attention Is All You Need," introducing the transformer architecture. We'll understand exactly how this works in Chapter 6. For now: transformers solved a problem that had plagued language AI for decades, enabling models to process language at a scale and quality that previous approaches couldn't approach.


In 2018, OpenAI released GPT-1. In 2019, GPT-2. In 2020, GPT-3 — with 175 billion parameters and capabilities that shocked even its creators. In 2022, ChatGPT launched to the public and reached 100 million users in two months, the fastest product adoption in history.


What happened when you typed that question about quantum physics at the start of this chapter? You encountered the result of that 70-year arc: from Turing's thought experiment to transistors to deep learning to transformers to a system that, in two seconds, explains physics to children.


### Common Misconception


*"AI keeps progressing at the same exponential rate, so what's possible in 10 years will be unimaginably greater than today."*


AI progress has been dramatic but uneven. The same techniques that produced ChatGPT hit diminishing returns on some benchmarks around 2024. Progress in some dimensions (raw language fluency) has been fast; progress in others (common sense, reliable reasoning, physical manipulation) has been much slower. Extrapolating current curves indefinitely leads to wrong predictions — as AI's own history demonstrates repeatedly.


## 1.4 The AI You Already Use — Without Knowing It


Before we go further into how AI works, it's worth pausing on something: you are already, almost certainly, an AI user. Probably a daily one.


When you type a search query and Google returns the most relevant page out of billions, that's machine learning at work. When Spotify generates a playlist that somehow knows you want something mellow right now, that's a recommendation algorithm — a form of AI. When Gmail marks a message as spam without you asking, that's a classifier trained on billions of email examples. When your phone unlocks when you look at it, that's facial recognition. When your navigation app predicts traffic 20 minutes from now, that's a combination of AI models analyzing patterns from millions of devices.


These systems are narrow AI. They do specific things. They don't know who you are in any meaningful sense. But they process information about you at a scale and speed that would be incomprehensible to any human analyst, and they do it invisibly, in the background, shaping which music you hear, which news you see, which products you're shown, and how long you stay on which platforms.


This matters because it means AI is not something coming in the future. It has been restructuring your information environment for years. Learning to understand it is not preparation for some imagined future — it's catching up to the present.


### Try It Yourself


Right now, ask your Socratopia companion: *"What is artificial intelligence?"* Read its answer carefully. Save it somewhere — a screenshot, a note, anything. At the end of this book, you'll come back to that answer and see it very differently.


Notice how the companion responds. Does it sound confident? Does it seem to understand your question, or is it doing something else? What *is* it doing? That's the mystery this book will solve.


## 1.5 Exercises


### Concept Check


**Q1.** What is the difference between narrow AI and artificial general intelligence (AGI)? Give one example of each.


**Answer:** Narrow AI refers to systems designed to perform specific tasks — they can be superhuman at those tasks but cannot transfer their capability to other domains. Example: a chess program that beats every human grandmaster but cannot play checkers, drive a car, or answer a question. AGI is a hypothetical system that can perform any cognitive task a human can — it does not currently exist. The key distinction is *breadth*: narrow AI excels in a defined domain; AGI would have general, transferable cognitive capability. Note that having impressive performance in many narrow tasks (as large language models do) doesn't necessarily constitute AGI, which is a more contested philosophical and technical question.


**Q2.** What was the Turing Test, and what was the main insight behind it?


**Answer:** The Turing Test is a thought experiment proposed by Alan Turing in 1950. A human interrogator communicates via text with two participants — one human, one machine. If the machine can consistently fool the interrogator into thinking it's human, Turing suggested we ought to consider it intelligent. The main insight was to reframe the question "Can machines think?" — which is philosophically unanswerable — into the behavioral question "Can a machine behave indistinguishably from a human thinker?" This is the functionalist move: what matters is what a system *does*, not what it *is made of*. The insight was brilliant for making AI concrete and testable, even if the test itself has significant limitations (it measures human-mimicry, not intelligence directly).


**Q3.** What were the "AI winters" and what caused them?


**Answer:** AI winters were periods of reduced funding, public interest, and research activity following failed promises. The first occurred in the mid-1970s after early AI systems failed to scale beyond toy problems. The second followed the collapse of the expert systems boom in the late 1980s and early 1990s. Both were caused by the same pattern: genuine but limited early successes were extrapolated into predictions of rapid general progress; those predictions failed; funders and researchers lost confidence. The underlying problem in both cases was that AI researchers underestimated the difficulty of human-seeming tasks (understanding language, recognizing objects, adapting to new situations) and overestimated how far their early techniques would scale.


**Q4.** Name three AI systems you likely interact with in daily life without thinking of them as "AI."


**Answer:** Many valid answers exist. Examples include: (1) Search engine ranking — Google uses machine learning to decide which results to show for your query. (2) Spam filters — your email provider uses a classifier trained on millions of spam examples. (3) Recommendation systems — Netflix, Spotify, Amazon, and YouTube use algorithms to suggest content or products. (4) Facial recognition — your phone's face unlock feature. (5) Autocorrect and predictive text on your keyboard. (6) Navigation apps (Google Maps, Waze) predicting traffic. (7) Voice assistants (Siri, Alexa, Google Assistant). The key point is that AI is not a future phenomenon — it already shapes what you see, hear, and find every day.


### Application Problems


**Q1.** Consider three scenarios: (a) A program that plays chess at grandmaster level; (b) A program that writes poetry, translates languages, answers questions about history, and helps debug code; (c) A program that could do all of those things *and* also control a robot body, learn from new experiences in real time, and pursue long-term goals autonomously. Classify each as narrow AI, approaching-AGI, or AGI, and explain your reasoning.


Hint
Think about whether each system is limited to a specific domain, and whether it can transfer knowledge from one area to another.


**Answer:** (a) Narrow AI — the chess program does one thing, regardless of how well. It has no capability outside chess. This is the clearest case. (b) This is trickier — it sounds like many domains, but a large language model does all these tasks using essentially the *same underlying mechanism* (predicting text). The apparent breadth is real, but experts debate whether this constitutes moving toward AGI or is still a very powerful narrow system — very good at language tasks, but unable to take actions in the world, learn from new experiences after training, or pursue goals. It sits in a contested gray zone. (c) This is approaching what AGI would require — persistent real-world agency, continual learning, and broad goal-directed behavior. This does not currently exist. The progression from (a) to (b) to (c) illustrates why the narrow-vs-AGI distinction is not always crisp, but the extremes are clear.


**Q2.** Turing proposed that if a machine can fool a human interrogator, we should consider it intelligent. Searle's Chinese Room suggests this conclusion doesn't follow. Explain the Chinese Room argument in your own words and state what you think is its strongest point against the Turing Test.


Hint
Focus on the difference between manipulating symbols correctly and understanding what those symbols mean.


**Answer:** The Chinese Room: Imagine a person locked in a room with a very detailed rulebook for responding to Chinese characters. Chinese slips come in; the person follows the rules and sends appropriate Chinese slips back. From outside, the "room" appears to understand Chinese. The person inside understands nothing — they're just following rules about symbol shapes. Searle's argument is that computers are in the same position: they manipulate symbols according to rules (programs) but don't understand the meaning of those symbols. Therefore, even a machine that passes the Turing Test might be merely manipulating symbols without any genuine understanding or intelligence. The strongest point against the Turing Test: the test measures *output behavior*, not *internal understanding*. A system could be specifically engineered to produce human-like outputs without any mechanism that corresponds to understanding. Passing the test might show clever engineering rather than genuine intelligence.


**Q3.** The 2012 AlexNet breakthrough is often described as a turning point. It used three things in combination: deep neural networks, large datasets, and GPU computing. Explain why you think the combination of all three — rather than any one alone — was the key to the breakthrough.


Hint
Think about what happens if you have two of the three but not the third: deep networks + large data but no compute power; compute power + deep networks but not enough data; etc.


**Answer:** The three elements are interdependent: Deep neural networks with many layers can learn very complex patterns — but training them requires enormous computation (adjusting millions of parameters through millions of examples). Without compute power, deep networks cannot be trained in reasonable time. Large datasets provide the diverse examples needed for a deep network to learn general patterns rather than just memorizing its training data. Without large datasets, even a powerful network trained with abundant compute will learn to recognize the specific training examples, not the underlying patterns (this is called overfitting). GPU computing provided the parallel processing power to train deep networks on large datasets in days or weeks rather than years. Without GPUs, the combination of deep networks + large data was theoretically promising but practically unusable. Each element alone was insufficient: shallow networks couldn't capture complex patterns; small datasets led to poor generalization; slow compute made experiments impractical. The breakthrough came from their simultaneous availability — a convergence that had been approaching for years as datasets grew (thanks to the internet) and GPU costs fell.


**Q4.** IBM's Deep Blue defeated chess champion Garry Kasparov in 1997. Some headlines described this as "AI defeating human intelligence." Using the distinctions from this chapter, explain whether that framing is accurate or misleading, and propose a more precise description.


Hint
Think about what Deep Blue could and couldn't do — and what "intelligence" means in the context of the narrow AI / AGI / Hollywood distinction.


**Answer:** The framing is accurate in a narrow sense and misleading in a broader one. Deep Blue genuinely defeated Kasparov at chess — the world's best human chess player. In that specific domain, the AI outperformed human intelligence. So "AI defeated a human at a task requiring high intelligence" is fair. But "AI defeated human intelligence" implies something much bigger: a general contest between machine cognition and human cognition. That's misleading, because Deep Blue was a narrow AI system optimized almost entirely for chess. It could not play checkers, understand a news article about the match, or tell you what "checkmate" means. It evaluated roughly 200 million positions per second using specialized hardware and handcrafted evaluation functions — a form of brute-force search that exploited chess's mathematical structure, not human-like understanding. A more precise description: "A specialized chess program, using computational search techniques that no human could replicate, defeated the best human player at chess." That's genuinely impressive — and it also clarifies exactly what was and wasn't demonstrated.


### Think Deeper


**Q1.** The history of AI includes multiple cycles of hype, disappointment, and renewed progress. What does this pattern suggest about how you should interpret the current wave of AI excitement around large language models and generative AI? What questions would a skeptic ask?


**Discussion:** The historical pattern — optimism, AI winter, cautious progress, new breakthrough, new optimism — suggests a few things. First, current excitement doesn't make the current moment different; every wave has felt like "this time is real." Second, the current breakthroughs (transformer models, generative AI) are genuine and significant — as were the expert systems breakthroughs of the 1980s and the deep learning breakthroughs of 2012. Genuine progress doesn't mean the most optimistic extrapolations are correct. A thoughtful skeptic would ask: What problems remain unsolved despite the new capabilities? (Hallucination, lack of genuine reasoning, inability to learn from experience after training.) What are these systems still bad at? (Reliable arithmetic, planning, physical world understanding.) Are the benchmark improvements translating to robust real-world deployment? (Often not straightforwardly.) Is the "scaling law" — more data + more compute = better models — continuing to hold? (Evidence suggests diminishing returns on some metrics.) None of these questions implies current AI isn't impressive; they're the questions that distinguish enthusiasm from understanding.


**Q2.** You interact with AI systems daily (search, recommendations, spam filters) — but these systems "know" a great deal about your behavior. What does it mean for an AI to "know" something about you? Is this the same kind of knowing that a friend who knows you has?


**Discussion:** This question touches a deep distinction. A recommendation algorithm "knows" in the sense that it has stored statistical patterns derived from your behavior and uses them to make predictions. If you watch a lot of thrillers, the system has a parameter configuration that makes it more likely to recommend thrillers. This is genuine knowledge in a functional sense: it improves predictions. But it's profoundly different from the knowledge a friend has. A friend who knows you has *understanding* — they know why you like thrillers, they can connect it to other things about your personality, they'd know that you hate thrillers about submarines even though you love spy thrillers, and they'd be hurt if they found out you hate submarines because it connects to a story about your childhood. The algorithm has none of that context, narrative, or understanding of cause. It has statistical correlation without comprehension. This matters practically: AI "knowledge" about you can make good predictions in the average case while being completely wrong in ways a real friend never would be — because the friend understands, not just correlates.


## Chapter Summary


Chapter 1 has established the foundation for everything that follows. The key ideas:


**What AI actually is**: Artificial intelligence refers to systems that perform tasks associated with intelligence. The crucial distinction is between *narrow AI* (real, powerful, specific to a domain), *AGI* (hypothetical, general, doesn't exist), and *Hollywood AI* (fictional, conscious, scheming). Almost every AI headline refers to narrow AI.


**The question behind the question**: Alan Turing's genius was to reframe "Can machines think?" into a behavioral, testable question. The Turing Test has limitations — the Chinese Room challenge is a serious one — but it launched AI as an engineering discipline.


**History as a warning**: AI has repeatedly surprised both its enthusiasts (with how hard the problems are) and its critics (with how dramatic the breakthroughs could be). Neither pure optimism nor pure skepticism is justified.


**The invisible present**: AI already shapes your daily life through recommendation systems, search, spam filters, and voice assistants. This isn't a future story — it's a present one.


**The three threads we'll follow**: We've met ChatGPT as our running example of what we're trying to understand — a system that millions use daily without understanding how. We've introduced the self-driving car as our running challenge — driving seems simple, yet it forces AI to coordinate vision, language, social reasoning, and common sense simultaneously, and it remains unsolved. That tension between apparent simplicity and genuine difficulty will illuminate every concept in this book. And we've begun the reader's own journey from "AI is magic" toward genuine understanding — a journey that will take 25 chapters and leave you with tools no magic-believer has.


In Chapter 2, we'll take the first real step toward that understanding: how, exactly, do machines learn?

© Socratopia — socratopia.appNext →Teaching Machines to Learn•*Two running companions are now with you: ChatGPT (what we want to understand) and the self-driving car (why simple-looking things turn out to be hard). Chapter 2 opens the engine — how machines actually learn from data, and the shift from hand-written rules to learning by example.

Download FreeSocratopia · No reading required · No language barrier