# Chapter 4: Maya's First Real Build: Pip the Bulk Study Helper


It was Sunday night, and Maya had a Spanish vocab quiz on forty new words on Monday morning. Theo's two hundred flashcards had been the dramatic version of the problem; Maya's own pile was smaller, just forty words this week, but the misery was exactly the same. She also had a history reading, a math worksheet, and a strong desire to do literally anything else. The forty Spanish words sat there on the page, smug.


In Chapter 3 she had learned the idea: don't be the loop. Describe the job once, hand over the list, let the AI do all forty. Tonight she was actually going to do it. Tonight Pip stops being a daydream and becomes a real, working thing she built. This is the first milestone of Pip's whole journey: **Pip the bulk study helper.** By the end of this chapter Maya has commissioned a tool that turns a set of vocab words into a quiz with explanations, and she has thought hard about the one thing that makes this project different from every other one in the book: it sits right next to a line she must not cross.


## 4.1 What Maya is building (and what she is not)


Let us be precise about the thing, because precision is half of saying it clearly. Maya is building a helper that:


- takes a set of vocabulary words she gives it (Spanish word plus English meaning),
- makes a quiz from them: it shows her the English and asks her to recall the Spanish, in a shuffled order,
- tells her right away whether each answer was right,
- gives a short, clear explanation or example sentence for each word so she actually *learns* it, not just gets graded,
- and at the end, shows her which words she missed, so she can drill those again.


Notice what this is: a study tool *she* uses to practice and learn. That word, *practice*, is going to matter enormously in a few sections. Hold onto it.


Notice also what Maya is *not* doing. She is not writing code. She never will, in this whole project. She is going to *describe* this helper to her AI, clearly enough that the AI builds it, and then she is going to *check* that it works. The building is the AI's job. The describing and the checking are hers. If at any point you feel the urge to think "but how does the code actually work," gently set that down. You are learning to be the commander, not the bricklayer. (Later, in Chapter 7, you will learn the *right* way to peek at "what it's doing inside," and why even that peek has to be held loosely.)


## 4.2 Commissioning Pip: saying it clearly


Here is how Maya briefs her AI. Read it as a *model of a good brief*, not as words to memorize, because your own Pip might do something totally different.


She does not type "make me a vocab quiz." That is a one-word demand, and the AI would have to guess everything: how many questions, which direction (Spanish-to-English or the reverse), whether to explain, what to do with wrong answers. Every guess is a chance for the built thing to come out wrong. Instead, she gives a real brief that answers the things the AI cannot guess:


> "I want you to build me a vocabulary quiz helper. Here's exactly how it should work. I'll give you a list of Spanish words paired with their English meanings. *For each word*, the helper should later show me the English meaning and ask me to type the Spanish word from memory. Shuffle the order so I can't just memorize the sequence. When I answer, tell me immediately whether I got it right, and if I got it wrong, show me the correct Spanish word plus one short example sentence using it, so I learn it instead of just feeling bad. At the very end, give me a list of the words I missed so I can practice those again. I'll paste my word list now."


Look at everything that brief pins down: the raw material (Spanish-English pairs), the direction (English shown, Spanish recalled), the shuffle, the immediate feedback, the *learning* part (correct word plus an example on a miss), and the end-of-quiz miss list. Each of those is a thing the AI would otherwise guess. Maya removed the guessing. That is what "say it clearly" looks like in practice: not flowery language, just *answering the questions the AI would otherwise have to make up answers to.*


> **Thread C, the swappable part.** Maya does not say "build this using model X from company Y." She just describes the helper and lets whatever AI she has running build it. If she gives the brief to a local model today and a different one next year, the brief barely changes. The *description of the helper* is durable; the *tool that builds it* is the swappable part she fills in fresh.


## 4.3 The friendly tier and the advanced tier (no overselling)


Here is where a less honest book would oversell, and we are not going to. There are two sizes of this project, and they are not equally easy.


### Definition: The friendly tier


The **friendly tier** of a project is the version sized to work well on a modest setup, like a small model running on a normal laptop. For Pip's quiz helper, the friendly tier is: **feed it one set at a time.** One chapter's worth of vocab, or one day's forty words. A small local model handles that comfortably.


In plain language: bite-sized. You give it a manageable chunk, it does a great job, you move on. This is where you should *start*, always.


### Definition: The advanced tier


The **advanced tier** of a project is a more ambitious version that usually needs more muscle, a stronger model, or extra setup like letting the AI work through a large pile of your own material at once. For Pip, the advanced tier is: "here is my *entire* vocab book for the semester, six hundred words, make me quizzes covering all of it."


In plain language: the all-you-can-eat version. It is genuinely useful and genuinely harder, and a small local model may choke on it (run slowly, lose track, or stop partway). That does not mean you can never do it. It means it is a *later* step, possibly needing a stronger model, and you should not feel like the friendly tier is "cheating." The friendly tier is the real, useful thing. The advanced tier is a ceiling to reach for, not the price of entry.


Why make such a point of this? Because the most common way these projects disappoint people is **overselling**: a book or a video promises "feed it your whole textbook!" on a setup that can't handle it, the kid tries it, it stalls, and they conclude *they* did something wrong or that the whole thing is fake. Neither is true. The honest framing is: start friendly (one set), and treat "the whole book at once" as an advanced upgrade you grow into. A commander always knows which tier they are running, and matches the task to the muscle they have. We will make "is my model strong enough for this?" a formal checking question in Chapter 13.


## 4.4 The line you must not cross: using Pip honestly


Now the most important part of this chapter, and maybe of the whole book, because Pip the study helper sits closer to a real temptation than almost anything else you will build. So let us look straight at it, here where it is concrete, instead of saving it for a preachy lecture later.


Pip can make you a quiz to *practice* with. That is fantastic. It is exactly the good use: you are using AI to build yourself a better way to *learn the material yourself.* Drilling forty words against a tool you built is studying, full stop. Nobody, no teacher, no honor code anywhere, has a problem with you studying harder.


But notice how small the step is from there to something very different. The *same* underlying ability, "AI can produce answers about my vocab," could be pointed at your actual graded homework: feed in the assignment, have the AI spit out the answers, copy them onto the sheet, turn it in as your own. That is not studying. That is handing in the AI's work with your name on it. And here is the invariant, the line that is true under *every* honor code that has ever existed, in every school, in every country:


> **Using AI to *understand*, or to *build yourself a practice tool*, is good. Submitting AI output as your own work is exactly what every honor code is built to catch.**


That sentence is worth more than any lecture. Memorize the shape of it. The good side and the bad side use the *same tool*; what differs is whether you are building yourself a way to learn, or laundering the AI's answers into a grade you did not earn.


### Common Misconception


"Schools are just anti-AI; using it at all is risky, so I should hide it." This gets it backwards in a way worth untangling. The *invariant* line above (don't submit AI work as your own) is universal. But the *other* part, what counts as allowed help and what you must disclose, genuinely **varies** from school to school and country to country. Some schools ban AI for an assignment and treat its use as plagiarism. Others actively encourage it *as long as you disclose that you used it.* These are real, different, legitimate policies. So the move is not "hide it to be safe" and not "use it freely because it's the future." The move is a *checkable behavior*: **find out your own school's actual policy for the actual assignment, follow it, and when you are not sure, disclose what you did and ask the teacher** rather than guess. A commander checks the real rule instead of acting on a vibe. That is the same instinct as Chapter 2's "check the tool's actual current terms," pointed at your school.


Here is the gray area that sits closest to Pip, so look straight at it. Your homework is a *make-a-sentence* assignment: write your own sentence using each vocab word. Pip just gave you a clean example sentence for every word. The temptation is right there. Run it against the invariant: copying Pip's example sentence straight onto the homework sheet is **submitting AI output as your own work, so it crosses the line**, and it does not matter that you built Pip yourself or that Pip is "your" tool. But reading Pip's example, understanding why it works, and then writing a *different* sentence of your own that shows you can use the word is **building yourself a way to learn, so it stays on the good side.** Same example sentence, two completely different acts, and the invariant tells them apart cleanly.


This is not a one-time warning. Every time you build something with AI for school, the question rides along: *am I building myself a way to learn, or am I trying to skip the learning?* Keep it in your pocket. We will not preach it again, but it is always there.


## 4.5 What "done" looks like (a preview of next chapter)


Maya gives her brief, the AI builds Pip's quiz helper, and it appears to work: she types a Spanish word, it tells her right or wrong, it explains the misses. Is she done?


A user would say yes. A commander says: *not until I've checked it.* And right now, Maya only has the one quick check from Chapter 1 (plant a word she knows and see if it grades right). That is a start, but it is not enough. What if Pip sometimes invents a Spanish word that does not exist? What if its "example sentences" are subtly wrong, exactly the kind of thing that would teach her the word *incorrectly*? What if it crashes when she leaves an answer blank?


Maya needs a *real* checking toolkit, not just one trick. And that is exactly what the next chapter delivers. Chapter 5 takes this very Pip, the one you just commissioned, and runs it through the four black-box probes: a complete, reusable way to check *any* AI-built thing without reading a single line of code. So do not close the book feeling like Pip is finished. Pip is *built.* Checking it is the other half of the job, and it is where you become genuinely hard to fool.


## 4.X Exercises


> **Which commander move does this chapter mainly practice?** **Say it clearly** (commissioning a real, multi-part helper) is the headline, with the academic-integrity invariant woven in. The checking move is set up here and fully delivered next chapter. No code; the answers are briefings and judgment.


### Concept Check


**Q1.** Maya's friend says "just tell the AI to make a vocab quiz, why write a whole paragraph?" Give two specific things that would go wrong if the brief were only "make a vocab quiz," and connect each to something the AI would have to guess.


Hint
Think about direction (which language is shown?) and what happens on a wrong answer.


**Answer:** Two specific failures from a too-short brief: (1) **Wrong direction.** "Make a vocab quiz" doesn't say whether to show the Spanish and ask for English, or show the English and ask for the Spanish. The AI would guess, and might pick the opposite of what Maya needs to practice, making the whole quiz the wrong exercise. (2) **No learning on wrong answers.** The brief didn't say what to do when she misses one, so the AI might just say "wrong" and move on, leaving Maya no better off. Maya's real brief specified showing the correct word plus an example sentence on a miss, turning a grading machine into a *learning* tool. Each missing detail is a guess, and every guess is a chance for the built thing to be subtly not-what-she-wanted. Saying it clearly means removing the guesses, not writing prettily.


**Q2.** Explain the difference between the "friendly tier" and the "advanced tier" of Pip's quiz helper. Why does the book insist you start with the friendly tier instead of going straight for the advanced one?


Hint
One is sized for a normal laptop; one needs more muscle. What happens to a beginner who is oversold the big version?


**Answer:** The **friendly tier** feeds Pip one set at a time (one day's words, one chapter), which a small local model handles comfortably. The **advanced tier** feeds it a huge pile at once (the whole semester's vocab), which usually needs a stronger model and may stall a small one. The book insists on starting friendly because the most common way these projects disappoint people is **overselling**: the usual let-down is a promise the setup can't keep, "feed it your whole textbook!" on hardware that can't do it, so it chokes, and the beginner wrongly concludes they failed or the whole thing is fake. The friendly tier is the real, useful, satisfying thing; the advanced tier is a ceiling to grow into. A commander always knows which tier they're running and matches the task to the muscle they have, rather than reaching for the biggest version and getting burned.


### Commission It


**Q1.** Adapt Pip for a *different* subject you actually study. Write a brief for a bulk study helper for that subject, the same quality as Maya's. Make sure it specifies the raw material, the question shape, the feedback, and what happens at the end.


Hint
Copy the *structure* of Maya's brief (material, direction, feedback, learning-on-miss, end-of-quiz summary), but fill it with your subject.


**Answer:** Answers will vary by subject; a strong one mirrors Maya's structure. Example for history dates: "Build me a study helper for history. I'll give you a list of events paired with their years. For each one, show me the event and ask me to type the year from memory, in shuffled order. Tell me immediately if I'm right; if I'm wrong, show the correct year plus one sentence on why that event mattered, so I actually learn it. At the end, list the events I missed so I can drill them. Here's my list: [paste]." A strong answer hits all four parts: **raw material** (event-year pairs), **question shape** (event shown, year recalled, shuffled), **feedback that teaches** (correct year plus a why-it-mattered sentence on a miss, not just "wrong"), and an **end summary** (the miss list). If any of those is missing, name what the AI would have to guess. The point is that one good *structure* of a brief transfers across subjects; that is a durable skill, not a one-off.


### Check It


**Q1.** This is a judgment question about honest use, the heart of the chapter. For each scenario, say whether it's the good use or crosses the line, and state the invariant rule you're applying:
(a) Maya builds Pip to quiz herself on vocab before the test.
(b) Maya feeds her graded take-home Spanish worksheet into the AI and copies its answers onto the sheet.
(c) Maya uses the AI to explain *why* an answer on a returned worksheet was wrong, so she understands her mistake.


Hint
The invariant: using AI to *understand* or *build a practice tool* = good; *submitting AI output as your own work* = the line.


**Answer:** (a) **Good use.** Maya built herself a practice tool to learn the material; that is studying, which every honor code welcomes. (b) **Crosses the line.** She is submitting the AI's output as her own graded work, which is exactly what every honor code is built to catch. The fact that the *same tool* could do (a) doesn't matter; what matters is that she's laundering AI answers into a grade she didn't earn. (c) **Good use.** Using AI to *understand* why she got something wrong is learning, not submitting its work. The invariant rule throughout: **use AI to understand or to build yourself a practice tool = good; submit AI output as your own work = the line.** A careful commander also notes that the *disclosure* rules around even the good uses can vary by school, so when unsure, check your school's actual policy and ask the teacher rather than guess.


### Think Deeper


**Q1.** The invariant line is universal, but the *disclosure* rules vary by school. Why do you think different schools landed on such different policies (some banning AI, some encouraging it with disclosure)? Is one obviously right? What would a fair policy look like to you?


**Discussion:** This is a real, unsettled debate, so there is no single correct answer, and a thoughtful argument matters more than a verdict. Steelman both sides honestly. The **ban-it** side worries that if AI does the work, students don't build the underlying skill (you can't outsource learning to write or reason and still become a writer or a reasoner), and that disclosure is hard to verify. The **encourage-with-disclosure** side argues that AI is now part of how real work gets done, that pretending otherwise leaves students unprepared, and that the honest skill to teach is *using AI well and openly*, which is closer to this book's whole stance. Notice neither side disagrees with the *invariant* (don't pass off AI work as your own); they disagree about where exactly the helping-versus-doing line sits and how to police it. A fair policy might distinguish *learning* assignments (where using AI defeats the purpose, like practicing an essay) from *production* assignments (where the goal is a good result and disclosed AI use is fine), but reasonable people draw that line differently. The commander's takeaway isn't to settle the debate; it's to *find and follow your own school's actual rule, and disclose when unsure*, while never crossing the invariant.


### Conversation Seeds


*For the companion. The move this chapter mainly practices: **say it clearly** (commissioning a real helper), with the academic-integrity invariant landing in situ.*


- "Let's actually build your version of Pip. What subject is giving you the most trouble right now? We'll write a real brief together and you can run it on your AI." (Companion: co-author a strong brief; then have the reader run it and report back.)
- "Here's a tricky one: I'll describe three ways someone might use a study helper, and you tell me which are honest studying and which cross the line, and *why*." (Companion: use scenarios like the Check It question; reinforce the invariant without preaching.)
- "Did your Pip work the first time? What looked right, and what would you want to double-check before trusting it?" (Companion: tee up Chapter 5's checking toolkit; resist the urge to call it 'done' just because it ran.)


## Chapter Summary


Maya turned Pip from a daydream into a real, working thing: **Pip the bulk study helper**, the first milestone of Thread A. She did it the commander's way, by *saying it clearly*, a brief that pinned down the raw material, the question direction, the shuffle, the immediate feedback, the learning-on-a-miss, and the end-of-quiz miss list, removing every guess the AI would otherwise have to make. She never wrote code; she described and will check. We drew the honest line between the **friendly tier** (one set at a time, great on a small local model, where you should start) and the **advanced tier** (the whole book at once, usually needs more muscle), and we refused to oversell, because overselling is the main way these projects let beginners down.


Most importantly, because Pip sits right next to a real temptation, we met the **academic-integrity invariant** where it's concrete: *using AI to understand or to build yourself a practice tool is good; submitting AI output as your own work is exactly what every honor code is built to catch.* The same tool can do both; what differs is whether you're learning or laundering. And because the *disclosure* rules genuinely vary by school, the commander move is to find and follow your own school's actual policy and disclose when unsure, rather than guess or hide.


Pip is *built*, but a commander never stops at "it ran." In Chapter 5 we take this very Pip and run it through the **four black-box probes**, a complete, reusable way to check any AI-built thing without reading a line of code. That is where you become genuinely hard to fool.

© Socratopia — socratopia.app← PreviousFrom "Ask Once" to "Do It a Thousand Times"Next →Checking Without Reading Code: The Four Black-Box Probes•*Pip is built, but a commander never stops at 'it ran.' Next chapter we run this very Pip through the four black-box probes, a way to check any AI-built thing without reading a line of code. Did your Pip work the first time, and what would you double-check before trusting it?

Download FreeSocratopia · No reading required · No language barrier