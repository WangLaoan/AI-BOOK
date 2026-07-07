# Chapter 3: The Core Loop, the Second-by-Second Experience the Player Has


Watch any game in motion for ten seconds, no longer. What is the player doing? Take Tetris: a tetromino enters at the top of the well, the player rotates and shifts it, the piece lands, a new piece enters. Take Dark Souls: the player approaches an enemy, attacks, rolls away from a counter, recovers stamina, attacks again. Take Stardew Valley in early morning: the player walks to the watering can, waters a row of crops, walks to the next row. Take Hades in combat: the player enters a chamber, dashes at a target, attacks, dashes out, attacks the next target.


In each game there is a small repeating shape that the player goes through over and over. That shape is the **core loop**. It is what the player actually spends their time doing — the vast majority of any session is inside variations of the core loop; the remainder is menus, cutscenes, transitions, inventory management. The loop is the game.


This chapter is about diagnosing the core loop in any game, including your own, and using that diagnosis to predict how the game will feel. Because most game-design problems show up here. A game with a weak core loop cannot be saved by content depth. A game with a strong core loop will be played for hours even when the surrounding game is thin. The loop is the structural element of the entire design.


## 3.1 What a Loop Is


A core loop is a short sequence of player action and game response that the player traverses many times per minute. By "short," in most games, we mean 1 to 10 seconds. By "many times per minute," we mean roughly 6 to 60 times per minute of active play. The loop has three or four phases, and the phases recur in the same order every time.


In Tetris the loop is, roughly: **piece enters**, **player rotates and positions**, **piece locks in**, **scoring resolves**. Then a new piece enters. The loop is about 1 to 4 seconds long depending on game speed.


In Dark Souls the combat loop is, roughly: **read the enemy's posture**, **commit to an action (approach, attack, dodge)**, **the enemy responds**, **recover**. Then return to reading. The loop is about 3 to 8 seconds long.


In Stardew Valley the farming loop is, roughly: **identify the next farming task**, **walk to it**, **execute the action (water, harvest, plant)**, **see the result**. The loop is about 5 to 12 seconds long.


In Hades combat the loop is, roughly: **survey the room**, **target an enemy**, **engage (some combination of attack, special, cast, dash)**, **disengage and reposition**. The loop is about 4 to 10 seconds long.


You will notice that all four of these loops have the same skeletal shape: **perceive, decide, act, receive feedback**. This is not a coincidence. It is the shape of intentional human action. Games that feel good to play tend to honor this shape at the second-by-second scale, because that is the time scale at which the player's brain is naturally cycling between attention, intention, and verification. (The underlying psychology has been described under various names in adjacent literatures — Don Norman's seven-stage action cycle in *The Design of Everyday Things* is one adjacent vocabulary for the same shape. We use the streamlined four-phase form because it fits second-by-second play cleanly.)


### Definition: Core Loop


The core loop is the short repeating cycle of perception, decision, action, and feedback that the player traverses many times per minute during active play. It is the smallest grain of the game's intended experience.


Stripped of jargon: the core loop is whatever the player is doing right now if you wake them up and ask. It is the heartbeat of the design.


## 3.2 Why the Loop Matters


The strongest design fact about loops, the one this chapter most wants you to absorb, is this: **whatever the loop feels like, that is what the game feels like**. The felt experience of the loop, multiplied by thousands of repetitions, is the dominant felt experience of the entire game.


If the loop feels heavy, the game feels heavy. If the loop feels twitchy, the game feels twitchy. If the loop has a satisfying click of resolution at the end of each cycle, the entire game has that click underneath it. If the loop is fuzzy or unresolved, the game feels unsatisfying no matter what you put on top of it.


This is why a story-heavy game with a flat core loop tends to disappoint working players, even when the story is good. The story is a fraction of the playtime; the loop is the rest. A loop that does not give the player a moment of resolution every few seconds leaves the player undernourished. They may finish the game out of narrative interest, but they will not return to it.


It is also why arcade games with paper-thin everything-but-loop have survived for decades. Tetris is almost all loop. There is no story, no content tree, no progression beyond an increasing speed. The loop is so strong that the absence of everything else is barely felt. You can hand Tetris to someone today with no context and within a minute they are inside the loop, and there is nothing else they need.


This is the loop diagnostic: when you are evaluating any game's design (your own or someone else's), spend the first hour of analysis asking "what is the loop?" before asking anything else. If you cannot name the loop, you do not yet understand the design.


## 3.3 Loops in the MDA Frame


The loop sits at the boundary of Mechanics and Dynamics. The mechanical rules say what actions the player can take and what the game's responses are. The loop is the *dynamic pattern* that emerges when those mechanics meet a player who is actually playing. The aesthetic comes from how the loop *feels* in repetition.


Consider Tetris in the MDA frame. **Mechanics**: pieces enter, rotate, lock, lines clear. **Dynamic pattern (the loop)**: the player perceives the piece and the stack, decides where to put it, executes the placement, sees the lock and any line-clear result. **Aesthetic**: a rhythm of mild tension cycling to mild relief many times per minute. The loop is the medium through which the mechanics produce the aesthetic.


This matters because tweaks to the loop can change a game's aesthetic dramatically without changing very much at the mechanical layer. Imagine Tetris with a one-second pause after each piece locks. Mechanically you have added one rule. But the loop's rhythm now has a stutter. The cycling tension-relief curve gains a flat segment in the middle. The aesthetic shifts: the game feels less urgent, more contemplative. You probably do not want this for Tetris, but the same change might be exactly right for a Tetris-adjacent puzzle game whose aesthetic target is meditative rather than tense. Same mechanics, slightly different loop, different game.


The loop is therefore the designer's principal lever for tuning the aesthetic. Once you have the loop, you can play with its rhythm, its decision density, its feedback richness, and the aesthetic moves with it.


## 3.4 The Spine Games' Loops in Detail


Let us look at each of the four spine games whose loops have most to teach.


**Tetris**. The loop is so distilled it is almost the canonical example. Perceive the new piece. Decide where it goes. Rotate and shift. Drop. Watch the lock-in and any clear. The decision density is one decision per piece (where to place it). The feedback is immediate and total (the piece is now there, the line either cleared or did not). The rhythm is steady at low levels and accelerates with the speed. The aesthetic, calm-tipping-to-panic-tipping-to-momentary-relief, is produced by this loop and almost nothing else. Tetris's design has the courage to put nothing on top.


**Dark Souls** combat loop. Perceive the enemy's posture (Is it neutral? Winding up an attack? Recovering from one?). Decide whether to approach, attack, dodge, or wait. Commit (each of these has a recovery period during which you cannot cancel). See the result. The decision density is moderate (one major decision every 3 to 8 seconds). The feedback is rich: the enemy's animation, the damage number, your stamina meter, the hit-pause, your character's animation. The rhythm has irregularity built in (the enemy's wind-ups are not perfectly timed). The aesthetic, weight and dread, is mostly the loop's product. Dark Souls's exploration loop is different (perceive area, decide direction, move, observe what is revealed), but the combat loop is what most discussions of Dark Souls really mean.


**Stardew Valley**. The morning farming loop is gentle. Perceive what needs doing (this row needs watering, those plants are ready). Walk over. Act. See the immediate result (the watering can icon, the harvest counter). The decision density is low (you mostly know what to do). The feedback is small but consistent. The aesthetic is cozy purpose: small actions completed in small sequences, with the long arc of the season giving meaning to the accumulation. Stardew Valley has multiple loops layered on top of each other: a 5-second farming loop, a ~15-minute real-time day loop, a 28-day season loop, a 4-season year loop. Each loop has its own perceive-decide-act-receive shape, and the longer ones add narrative weight to the shorter ones. This is one of the reasons Stardew can hold a player for 200 hours: the inner loop is small enough to be calming, the outer loops large enough to be meaningful.


**Hades** combat. Survey the room (where is each enemy, which is the biggest threat, where can I dash to without taking a hit). Target. Engage (some combination of basic attack, special, dash, cast, depending on your build). Disengage and reposition. The decision density is high (you make a microdecision every second or two). The feedback is rich and layered: attacks have hit-pauses, screen flashes, hit-sounds with weapon-specific timbre, Boon-triggered effects layered on top. The rhythm is fast but not frantic, and the room layout shapes the loop (long corridors play differently from open arenas). The aesthetic is the modern action-game ideal: agency, momentum, and a sense that everything you do has felt consequence.


## 3.5 Felt vs Designed at the Loop Level


Apply Felt-vs-Designed to a loop and you can locate what produces what.


Take a player playing Hades who reports "combat feels juicy and the rhythm is addictive." That is Felt. The Designed column should locate the loop and ask what about it produces juicy and addictive.


The loop has high decision density (a microdecision every second or two), which produces the *agency* part of the felt experience: the player is doing things, not waiting. The feedback is multi-channel and synchronized (visual flash, audio cue, hit-pause, controller rumble), which produces the *juicy* part: every meaningful event is felt across multiple senses, almost over-confirmed. The loop's rhythm matches a fast but not frantic tempo, which lets the player stay in the activity for long stretches without exhaustion: this produces the *addictive* part. Each piece of the felt experience traces to a specific design property of the loop.


Now apply the same lens to Stardew Valley. A player reports "doing chores around the farm is somehow relaxing." Felt: relaxing. Designed: a loop of low decision density (you mostly know what to do); a loop with steady, predictable feedback (no surprises); a loop whose phase length is matched to a calm tempo (5 to 12 seconds, not 1 to 2 seconds); and a loop nested inside a longer loop that gives the small actions cumulative meaning (today's watering will pay off next week). Each of these is a deliberate design property of the Stardew loop. None is accidental. The chores feel relaxing because the loop is designed to be relaxing.


The loop is where the player's felt experience is born, and the loop's properties — decision density, feedback richness, rhythm, nesting — are where the designer's leverage lives.


### Common Misconception


The most common misconception about core loops is that "core loop" means "what the game is about." It does not. The core loop is what the player is *doing right now*. A game can be "about" love, war, loss, or capitalism; what the player is doing right now is, perhaps, dropping pieces into a well or rolling away from an axe. The core loop describes the second-by-second experience, not the thematic content. Designers who conflate the two end up with games whose themes are ambitious and whose loops are unconsidered, and the player feels the unconsidered loop.


## 3.6 What If You Changed This?


Counterfactual time. Take Stardew Valley's morning farming loop and apply one change: the energy budget no longer drains from farming actions. Mechanically, you have removed one rule.


What changes at the loop level? The 5-to-12-second farming loop becomes purely volitional rather than partially budgeted. There is no longer a "should I water this row now or save energy for mining?" decision. The dynamic shifts: the player will probably water everything every day. The aesthetic shifts subtly. The cozy purpose remains, but a layer of stewardship and care, where small choices about how to spend a limited resource produce a small sense of authorship, fades.


Stardew Valley with infinite energy is still a relaxing game, perhaps even more relaxing. But it is also flatter. The day loses some of its shape, because everything achievable becomes "do all of it." The player who used to think "I will skip the mines today and bake cookies for the villagers instead" no longer has that decision. The decision is what made the day feel like a deliberate one.


This is informative about what the energy mechanic was doing. It was not just a limiter on actions; it was the lever that gave the player a felt experience of choosing how to spend the day. Removing it removes that aesthetic.


Now do Dark Souls combat. Suppose we change the loop's feedback layer: hit-pause on attacks is removed. Mechanically, a small change. At the loop level: the impact phase of each attack now has no hold beat, no moment of stillness where the brain registers the strike. The dynamic of approach-commit-impact is still there, but the impact phase loses its weight. The aesthetic shifts: combat feels lighter, almost twitchier, even with the same animations and the same stamina mechanics. Players will report that something feels "off" without necessarily being able to name it.


This is a famous result in action-game design. Hit-pause is doing aesthetic work most players cannot articulate, and removing it weakens combat feel even when everything else is preserved. The counterfactual makes the contribution visible.


## 3.7 Diagnosing Loops in Your Own Designs


The loop diagnostic, applied to your own design-in-progress, has a few practical questions.


*What is the loop?* Name it in one sentence with three or four phases. If you cannot, the loop is not yet clear, and the game does not yet have a clear shape.


*How long is the loop?* Time it in actual play (or, if it is still on paper, estimate honestly). If the loop is shorter than 1 second, it may be twitch-y and exhausting. If it is longer than 30 seconds, the player may lose engagement between feedback events.


*What is the decision density?* How many real choices does the player make per loop? Zero means the loop is passive, watch-the-game-play-itself; this is rarely satisfying. One per loop is the common floor. Two or three per loop is high engagement. More than that risks overwhelming the player in many but not all designs.


*How is the feedback delivered?* Visual, audio, haptic? Synchronized? Is the player ever uncertain whether their action took effect? Uncertainty in feedback is the most common cause of feel-bad in playtests.


*What is the loop's rhythm?* Steady or irregular? Accelerating or constant? The rhythm should fit the aesthetic the design is pursuing. Tetris's accelerating rhythm produces escalating tension; Stardew's steady, slow rhythm produces calm.


These five questions, run on any prototype, will surface most loop problems within a single playtest session. Most "the game feels off" reports trace to a problem in one of them.


## 3.8 Exercises


### Concept Check


**Q1.** In your own words, what is a core loop?


Hint
What is the player doing right now, every few seconds?


**Answer:** The core loop is the short repeating cycle that the player traverses many times per minute during active play. It usually has three or four phases: the player perceives the situation, decides on an action, executes the action, and receives feedback about the result. It is typically 1 to 10 seconds long. It is what the player spends 80 to 95 percent of their session inside. Because of this, the loop is functionally the game: whatever felt experience the loop produces, multiplied by thousands of repetitions, is the dominant felt experience of the entire design. The loop sits at the boundary of Mechanics and Dynamics in the MDA frame: the mechanics say what actions are possible, and the loop is the dynamic shape that the actions take when run through a player. Identifying the core loop is the first diagnostic a designer should run on any design.


**Q2.** The chapter says that a game with a weak core loop cannot be saved by content depth. Why?


Hint
What fraction of the player's time is spent inside the loop?


**Answer:** Because the player spends nearly all of their playtime inside the loop. If the loop is weak (unsatisfying, fuzzy, lacking clear feedback or interesting decisions), then most of the player's experience of the game is weak by direct consequence. Adding more content does not change this; it just makes the player traverse the weak loop more times. The player may finish the game out of curiosity about the content, but they will not return to it, and they will not recommend it the way they recommend games whose loops they enjoyed. Conversely, a game with a strong loop can survive thin content: Tetris has almost no content but is one of the most-played games in history because its loop is so strong. The loop is load-bearing in a way that content is not. This is why the loop should be the first thing a designer gets right, not the last.


**Q3.** The chapter says the perceive-decide-act-receive-feedback shape is "not a coincidence." Why is that shape so common?


Hint
What is the natural cycle of intentional human action?


**Answer:** Because it is the natural cycle of intentional human action. When a person does anything on purpose, they perceive the situation, decide what to do about it, execute the action, and observe the result. This is the underlying shape of voluntary behavior in the brain, and games that honor it at the second-by-second scale tend to feel good to play. Games that violate the shape (for example, by having the player act before perceiving, or by delivering feedback so late that the player cannot connect it to their action) feel unnatural even when individual elements are well-designed. The perceive-decide-act-receive structure is therefore not a design convention so much as a constraint imposed by human cognition. Designers can vary the timing, the decision density, the richness of the feedback, but the four-phase shape itself is rarely worth fighting.


### Application Problems


**Q1.** Pick a game you know well (any game, not necessarily a spine game) and describe its core loop in the perceive-decide-act-receive form. Estimate the loop's length, the decision density per loop, and the dominant feedback channels.


Hint
Watch the game for ten seconds and write down what happens. That is your loop.


**Answer:** A worked example on Celeste. Perceive: where am I in the current screen, where are the threats and platforms, where do I need to reach? Decide: which jump, dash, climb sequence will get me there, and in what order? Act: execute the input string. Receive feedback: either I make it to a new platform (visual landing, audio cue), or I die (instant death animation, screen flash, immediate respawn at the start of the screen). Loop length: about 3 to 8 seconds in flow; less when the player is failing repeatedly on the same maneuver. Decision density: 1 to 3 microdecisions per loop (which way to dash, when to release the climb, whether to add a wall-jump). Feedback channels: visual (the platform you reach, the cluster of pixels on death), audio (Celeste's clean spring-loaded sound design), haptic (controller rumble on impact and death). One of the loop's distinguishing features is the cleanness of failure: dying does not break the loop, it just resets it instantly, so the loop rhythm survives failure. This is why Celeste can be extremely demanding without feeling punishing in the Souls sense, and it traces directly to the loop's design.


You can do this analysis for any game. The discipline is to be specific at each phase and to estimate timing honestly.


**Q2.** A game design student says: "My game is about a refugee family making impossible choices to survive a war. The core loop is making impossible choices." Use the chapter's framework to push back on this answer.


Hint
What is the player physically doing on screen every few seconds?


**Answer:** "Making impossible choices" is the *thematic content*, not the core loop. The chapter's distinction matters here: the core loop is what the player is doing right now, second by second. The student has named what the game is *about*, which is different. A reviewer can ask the student: when the player is in front of the game, what are they doing physically every few seconds? Reading dialogue? Clicking a button to choose between two options? Walking a character around a screen and clicking on objects? Each of these is a candidate core loop, and each produces a different felt experience even when the thematic content (impossible refugee choices) is the same.


This War of Mine is a useful reference. Its theme is similar (people surviving a war, making impossible choices). Its core loop is, roughly: survey the shelter, decide which character does which task, send characters to tasks, watch the day or night cycle play out and respond. This is a substantive loop with real decision density. The aesthetic of moral weight that the game produces comes not just from the thematic content but from the *loop being designed to confront the player with resource-allocation decisions every few minutes*. If the same theme had been wrapped around a passive cutscene-heavy loop, the player would have read about impossible choices rather than felt them.


The student needs to specify what the loop is at the doing-stuff level. Once specified, the design conversation can ask whether that loop will actually produce the felt experience the theme aspires to.


**Q3.** A design exercise. Sketch the core loop for a hypothetical small game in which the player is a city baker who must produce a daily bread order while reading the moods of a small set of regular customers and choosing which loaves to give to whom. Aim for the loop to produce an aesthetic of "warm responsibility." State the loop's phases, estimate its length, name the decision density, and describe the feedback channels.


Hint
The phases are perceive, decide, act, receive. The aesthetic is "warm responsibility." Reverse-engineer.


**Answer:** A sketch. The morning loop is, roughly: **perceive** which customers are at the counter and read their mood (a small portrait expression, a body-language cue, a hint about their day in one short line of dialogue); **decide** which loaf to recommend or hand them based on what you know about them across previous days (the new bread today, their favorite, a budget-friendly alternative); **act** by clicking a loaf and handing it over with one of several short remarks the player can choose; **receive feedback** in the form of the customer's response (a warm thank-you, a hesitant smile, a delighted gasp), a small relationship-tracker shift, and the next customer stepping up.


Loop length: about 10 to 15 seconds per customer interaction, somewhat slower than action-game loops to honor the warm aesthetic. Decision density: 2 decisions per loop (which loaf, which remark). Both decisions are inflected by what you remember about the customer from previous days, so cumulative attention pays off.


Feedback channels: a small portrait change (visual), a short voiced sigh or laugh (audio), a tiny number change on a hidden relationship tracker that the player can also infer from the cumulative warmth or coolness of the portrait. The warmth aesthetic is produced by the steady tempo, the small-but-rich feedback, and the cumulative recognition the loop encourages.


This is a fully specified loop. The design exercises in this book will keep asking you to sketch loops at this granularity, because most game-design problems become legible once the loop is on paper.


### Think Deeper


**Q1.** A counterfactual at the loop layer. Pick one of the spine games whose loop we sketched. Now imagine the loop's rhythm is doubled in speed (every phase is half as long) but everything else stays the same. What changes? Be specific about what happens at the Dynamics and Aesthetics layers, and decide whether the new game is still recognizably the original.


**Discussion:** An open prompt with many honest answers. Two worked considerations.


On Tetris: doubling the rhythm puts every level at the speed of roughly two levels later. The decision time per piece is halved. At the Dynamics layer, the player's planning horizon shrinks: instead of mentally placing the next two or three pieces, the player is only thinking about the current one. At the Aesthetics layer, the calm-to-panic curve is compressed and the calm phase nearly disappears. The game is still recognizably Tetris, but it has become a stress test. Players who could comfortably hold the original loop for an hour will fatigue within minutes. Whether this is better or worse depends on whether you wanted Tetris to be a meditative game (it now is not) or a stress game (it now is, more sharply).


On Dark Souls combat: halving the loop's phase lengths means the enemy wind-ups are now too fast for the player to read in real time. The Dynamics shift radically: pattern memorization replaces real-time reading. The Aesthetics shift even more: the felt sense of "fair combat the player learns to navigate" is replaced by "memorize the boss or die," which is a different kind of challenge entirely. The game is no longer recognizably Dark Souls; it has become Hollow Knight's Pantheon or a bullet-hell, which are valid games but different ones. The counterfactual reveals that the *original loop's tempo* was pivotal for the readable-combat aesthetic.


This kind of analysis is what the rest of the book will keep asking you to do. The discipline is to walk through Dynamics and Aesthetics with care, not just to say "it would be faster."


**Q2.** Some games are sometimes described as "loopless" or as having "no core loop" in the conventional sense. Walking simulators (Dear Esther, Firewatch, Gone Home), narrative adventure games heavily reliant on cutscenes, certain idle games. Pick one such game and consider: does it really have no loop, or does it have a loop the conventional framework does not recognize well? What would you call that loop?


**Discussion:** This is a productive question. The honest answer is usually that these games do have loops, but the loops differ in shape from action loops.


In a walking simulator, the loop is something like: **perceive** the environment (look around), **decide** which direction the next thing of interest is in, **act** by walking toward it, **receive** the new vista or the next audio-log. The decision density is low and the act phase is long (walking takes time), so the loop is slow, perhaps 30 to 60 seconds long. The aesthetic this produces is contemplative attention, which is exactly what the genre wants. Calling this loop "no loop" misses what is actually happening; it is a loop with phase lengths far from action-game norms.


In an idle game like Universal Paperclips, the loop is even slower at the surface but contains short sub-loops of the player checking in, reading new numbers, choosing where to allocate a resource, and watching the game evolve while they are absent. The "absence phase" is genuinely part of the loop, and the game is designed for that. This is unusual but not loopless.


The general takeaway is that "loop" is a more flexible concept than the second-by-second action-game version. The book's analytic frame applies, but the typical numbers (loop length, decision density) shift dramatically across genres. Designers in genres that look loopless should still ask: what is the player's perceive-decide-act-receive cycle? It is almost always there in some form, and naming it clarifies the design.


## Chapter Summary


The core loop is the short repeating perceive-decide-act-receive cycle that the player traverses many times per minute during active play. It is typically 1 to 10 seconds long in action games and longer in slower genres. The player spends nearly all of their session inside the loop, which makes the loop functionally identical to the game from the player's perspective. A weak loop cannot be saved by content depth.


The loop sits at the boundary of Mechanics and Dynamics in the MDA frame. The mechanics define what is possible; the loop is the dynamic shape those possibilities take when actually played. The aesthetic comes from how the loop *feels* in repetition.


Five questions diagnose any loop: what is the loop, how long is it, what is the decision density, how is feedback delivered, and what is the rhythm. Most "this design feels off" reports trace to a problem in one of these.


Felt-vs-Designed applied at the loop level lets the designer locate which design properties produce which felt experiences. The loop is the designer's principal lever for tuning aesthetic.


The next chapter turns to the **mechanics-fantasy-theme triangle** — the three-way tension between what the rules let the player do, what the player imagines themselves doing, and what the game is *about*. When the three axes align, the design feels coherent; when they conflict, the player feels (sometimes without naming it) that something is off. The triangle is one of the most useful diagnostic tools a designer carries.

© Socratopia — socratopia.app← PreviousThe MDA Framework, Mechanics into Dynamics into AestheticsNext →Mechanics, Fantasy, and Theme, the Three-Way Tension•*Five questions diagnose any loop: what it is, how long, decision density, feedback, rhythm. Want to run them on a game you're playing — or building — together?

Download FreeSocratopia · No reading required · No language barrier