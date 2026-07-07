# Chapter 3: Shown, Not Told


Let's start with a challenge that sounds insultingly easy.


Write down, in words, the rules for what makes a cat a cat. Imagine you have to explain "cat" to someone, or something, that has never seen one, using only a checklist. Go ahead and try it in your head.


You might begin: *a cat has four legs and fur.* But so does a dog, a fox, and a hamster. *It has whiskers.* So does a walrus and a mouse. *It has pointy ears and a tail.* Getting closer, but a fox fits that too, and a cat with a folded ear or no tail is still obviously a cat. *It says "meow."* Only sometimes, and a sound file isn't a picture. The harder you push, the more your tidy checklist springs leaks. Every rule you write either lets in things that aren't cats or shuts out things that are.


Now here's the strange part. A three-year-old, who could never write that checklist, can point at a cat across a parking lot, half-hidden behind a wheel, in bad light, from the back, and say "kitty!" without a flicker of doubt. The child has no rules. And yet the child is *better* at this than any checklist could ever be.


That gap, between what we can spell out in rules and what we can effortlessly recognize, is the doorway to understanding how modern AI works. This chapter walks you through it. It's the one big idea everything else rests on.


## 3.1 The Old Dream: Tell the Computer the Rules


For a long time, the natural way to make a computer do something clever was to **tell it the rules**, step by step. And for many jobs, this works beautifully.


A computer is superb at following exact instructions. "Add up this column of numbers." "If the date is past the deadline, add a late fee." "Sort these names alphabetically." Each is a clear rule, or a tidy stack of rules, and the computer follows them faster and more reliably than any human. Most of the software that's run the world for decades, your bank's accounting, an airline's booking system, a spreadsheet, is rules all the way down. Someone thought hard, wrote the steps out precisely, and the machine carried them out.


So the obvious plan, for a long time, was: if you want a computer to recognize a cat, just write the rules for a cat. If you want it to catch spam, write the rules for spam. Sit down with the experts, spell out exactly what to look for, and hand the machine the list.


And it kept failing. Not for lack of effort, brilliant people spent years on it, but because of exactly the problem you just ran into. For a huge and important class of tasks, *nobody can write the rules down*, not because we're lazy, but because we don't actually know them. You recognize your mother's face in a crowd instantly, but you cannot write the rule you used. You know a sarcastic comment from a sincere one, junk mail from real mail, a cat from a fox, all without being able to spell out how. The knowledge is real, but it doesn't live in words. And if you can't put it into words, you can't hand it to a machine as a rule.


For decades, this was a wall. Computers could follow any rule we could state, and the most human kinds of knowing were exactly the ones we couldn't state.


## 3.2 The New Idea: Don't Tell It, Show It


Then came the shift that makes modern AI possible. It's so simple that its power is easy to underestimate, so read it slowly:


> **Instead of telling the computer the rules, you show it thousands of examples, and let it work out the pattern for itself.**


Don't try to define "cat." Instead, gather a huge pile of pictures. Label each one: *cat, cat, not a cat, cat, not a cat, not a cat.* Then hand the whole labeled pile to the computer and, in effect, say: *here are a hundred thousand examples of cat and not-cat. You figure out what cats have in common.*


And it does. Not by storing the pictures, and not by following any rule a person wrote, but by gradually tuning itself until it gets good at the one thing it's being shown over and over: separating the cats from the not-cats. After enough examples, you can show it a brand-new picture it has never seen, of a cat it has never seen, and it will tell you "cat", correctly, in shadow, side-on, half-tucked behind a pillar. Just like the three-year-old. And, just like the three-year-old, it cannot tell you the rule it's using, because it never had one.


Let's give the two key ideas their names, now that you've seen them in action.


### Definition: Learning from Examples


**Learning from examples** is the method behind nearly all modern AI: rather than being given rules to follow, the system is shown a large number of labeled examples and adjusts itself until it can handle the task on new cases it has never seen.


In plain language: it's *shown*, not *told*. You don't write the cat rules. You provide the cats, and it learns. This is the single most important idea in this whole book about how AI comes to do anything at all. Everything else, including the chatbot, is a version of this.


### Definition: A Pattern


A **pattern** is the regularity the system finds across all those examples, the "what cats tend to have in common" that lets it handle new cases. It usually isn't anything a person could write down in a sentence. It's more like a feel for cat-ness, distilled from a hundred thousand cats.


In plain language: the pattern is what gets learned. It's not a rule and not a stored picture. It's a distilled sense of how the examples tend to go, flexible enough to stretch to cases the system never saw. When people say AI "finds patterns," this is the pattern they mean.


Notice how cleanly this dissolves the wall from Section 3.1. We were stuck because the most human kinds of knowing couldn't be put into words. Learning from examples lets us *skip* the words entirely. We don't have to know the rule. We just have to be able to point at enough examples and say which is which.


## 3.3 The Same Trick, Everywhere


Once you have this idea, you start seeing it behind every piece of AI from Chapter 1.


Take your spam filter. Nobody sat down and wrote the rules for junk mail, and a good thing too, because spammers change their tricks daily and any fixed rule would be stale by lunchtime. Instead, the filter was shown an enormous pile of emails, each labeled *junk* or *not junk*, often labeled by millions of ordinary people clicking "this is spam" over the years. From all those examples, it learned the pattern of what junk tends to look like. That's why it can catch a scam email it has never seen before, in a style the spammers invented yesterday. It isn't matching a rule. It's applying a learned feel for junk-ness to a fresh case.


Your photo app finding your niece? Shown examples of her face, it learned her particular pattern, and now spots her in new photos. Your video recommendations? Shown the viewing habits of millions of people, it learned patterns of "people who liked this tend to like that." The traffic prediction in your maps? Learned from the patterns in years of real journeys. Different jobs, wildly different surfaces, one underlying move every time: *shown many examples, found the pattern, applied it to something new.*


This is what we meant back in Chapter 2 when we said all these narrow specialists are, underneath, doing one shared trick. Now you can name the trick. It's learning from examples.


### Common Misconception


**"Somewhere, a programmer must have written down what a cat looks like, or what spam looks like. The rules are in there, just hidden."**


This is worth pausing on, because it's the belief most people carry in, and it's exactly backwards. With learning from examples, *no one writes the rules*, and that's the entire point. Nobody told the cat-recognizer that cats have whiskers. Nobody told the spam filter to look for the word "lottery." The whole reason this approach works, where the old rule-writing failed, is that it produces a skill nobody could have written down. If a person *had* been able to write the cat rules, we wouldn't have needed this method in the first place. So when you wonder "but who programmed in what a cat looks like?", the honest and slightly mind-bending answer is: nobody did. It was shown, not told, and it figured out the rest. This is also, as we'll see later, why AI can sometimes surprise even the people who built it. You can't fully predict a skill you never spelled out.


## 3.4 Your Mental Model, Upgrading


Remember the rough picture we started with back in Chapter 1? Your honest first model of AI was something like *"it's kind of magic, kind of spooky."* That was a fine place to begin, but you've just earned your first real upgrade, and it's a big one.


> **Old picture:** *AI is magic.*
> **New picture:** *AI finds patterns in examples.*


Sit with how much that second picture gives you. "Magic" explains nothing and leaves you a little uneasy, because you can't reason about magic. "Finds patterns in examples" explains a *lot*, and it's something you can actually think with. Why is the spam filter good at new scams? Because it learned the pattern of junk, not a fixed rule. Why can the photo app find your niece in a new picture? Because it learned her pattern. The magic word has been replaced by something true that you can use. That's what a good mental model does, and we're going to keep upgrading this one, twice more, until it's genuinely powerful. Watch for the next upgrade in Part 2.


## 3.5 See It for Yourself


### Notice It


**Q1.** Try the cat challenge for real, on paper or out loud. Write the tightest set of rules you can for telling a cat from a dog in a photo. Then, for each rule, find one cat it wrongly excludes or one dog it wrongly lets in.


Hint
The fun is in how fast the rules break. "Cats are smaller", but a Maine Coon outweighs a Chihuahua. "Cats have pointy ears", but so do many dogs, and Scottish Fold cats don't. Every rule you add seems to need three exceptions.


**Discussion:** Almost everyone gives up amused and a little humbled, and that's the lesson landing. Your effortless, instant ability to tell cats from dogs genuinely does not live in any set of rules you can write. Which means a computer can't get that skill by being handed rules either. Feeling the impossibility of the rule-writing approach is the best possible way to appreciate why "shown, not told" was such a breakthrough. The thing you couldn't put into words, the machine learned the same way you did: from a mountain of examples.


### Think It Through


**Q1.** Here's a question that gets at the heart of the chapter. If an AI learned to recognize cats purely from examples, and nobody ever wrote down a single rule, then in what sense does anyone actually *know* how it tells cats from dogs?


**Discussion:** This is genuinely deep, and you're not expected to resolve it, only to feel its edges. In a real and slightly unsettling sense, *nobody fully knows*. The people who built the system know how the *learning* was set up (here are the examples, here's the task), but the actual pattern it landed on isn't written in any human-readable rulebook. This is one of the most important and least-understood facts about modern AI: the people who make it often can't fully explain why it does what it does in any given case, because they never spelled out the rules either. Hold on to this. It will matter a great deal later, when we ask why AI sometimes fails in baffling ways, and why "it's a computer, so it must be reliable and explainable" turns out to be a myth. Learning from examples buys us incredible power and costs us some of our ability to peer inside.


## Conversation Seeds


- *Try the cat-versus-dog rule challenge together with your companion. You propose a rule, the companion finds the exception, back and forth, until the rules collapse. Then ask: "So how does a computer ever do this?" and let the companion walk you into the "shown, not told" idea.*
- *Ask your companion for three more everyday AI tools and, for each, what kind of examples it must have been shown to learn its job. Guessing the examples is a great way to make the idea stick.*
- *Bring up something you yourself learned by example rather than by rules: recognizing a friend's footsteps, knowing when bread is done, sensing a friend's mood from their "I'm fine." Ask your companion how that human kind of learning compares to how AI learns. Where's the resemblance, and where does it break down?*
- *Ask: "If nobody wrote the rules, who's responsible when the AI gets it wrong?" You don't need a final answer. It's a question worth turning over, and it returns later in the book.*


## Chapter Summary


We opened with a task that's easy to *do* and impossible to spell out: telling a cat from a dog. That gap, between what we can recognize and what we can put into rules, was a wall for early computers, which could only follow rules a person wrote.


The breakthrough that makes modern AI possible is to stop writing rules and **show examples instead**. Hand the system a huge pile of labeled examples and it works out the **pattern** for itself, then applies that pattern to fresh cases it has never seen. Nobody writes down what a cat looks like or what spam looks like. It's *shown, not told*. This one idea, **learning from examples**, sits underneath your spam filter, your photo app, your recommendations, and, as we'll soon see, your chatbot.


We also took our first real upgrade to the mental model from Chapter 1: from *"AI is magic"* to *"AI finds patterns in examples."* And we noticed a strange, important consequence: because nobody writes the rules, nobody, not even the builders, fully knows the rule the system landed on. We'll come back to that when we study where AI fails.


There's a catch in all of this, though, and it's important enough to deserve its own chapter. If an AI only knows what it was shown, then *what it was shown* matters enormously. That's where we go next.


---

© Socratopia — socratopia.app← PreviousSo What *Is* AI, Really?Next →It Only Knows What It Was Shown•*Think of something you learned by example rather than by rule: a friend's footsteps, when bread is done, the mood behind an I'm fine. Tell me how that human learning resembles the way AI learns, and exactly where the resemblance breaks down.

Download FreeSocratopia · No reading required · No language barrier