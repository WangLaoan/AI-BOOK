# Chapter 5: Designer Intent vs Player Experience, When the Designed Game Isn't the Played Game


The Elder Scrolls V: Skyrim shipped in November 2011. By that December, a video had circulated widely showing a player walking up to a shopkeeper, placing an inverted iron bucket on the shopkeeper's head, and then calmly walking around to the other side of the counter, where the entire shop's inventory was unattended. The bucket blocked the shopkeeper's line of sight; the line-of-sight check governed theft detection; theft detection was the only thing standing between the player and the goods. The player walked off with everything that was not nailed down. The shopkeeper, bucket on head, never moved.


Bethesda's designers had not intended this. They had built a stealth system in which line of sight mattered, and they had built physics so that buckets could be picked up and placed. The interaction of the two produced something the designers had not foreseen and the players had foreseen quite efficiently. The bucket exploit became one of the most-shared Skyrim moments of that winter.


What is the design lesson here?


A working designer learns, sometimes painfully, that the game they designed is not the game the player will play. *No game survives contact with players exactly as intended.* Sometimes the gap is small: the player misreads a UI element, but recovers within a minute. Sometimes the gap is small in scope but symbolic: the player ignores the carefully designed side mission and runs to the end. Sometimes the gap is the bucket: an exploit that becomes how the game is enjoyed by an audience the designer never imagined.


This chapter is about that gap. It introduces three failure modes (the misread, the exploit, the ignored content), the working designer's decision tree for each (patch over, lean in, accept), and the practice (playtest design, ch. 9) that closes the gap before ship. The chapter also makes a small philosophical move: it argues that the "played game" is a legitimate thing, sometimes more legitimate than the designed game, and that an essential part of design maturity is learning to recognize when the played game is the better one.


## 5.1 The Three Failure Modes


The intent-experience gap shows up in three characteristic shapes. Each has a different cause and warrants a different response.


**The Misread.** The player misreads an affordance, a UI element, or a mechanical signal, and as a result fails to do what the designer expected them to do. They walk past the door they were supposed to enter. They press the button they were supposed to hold. They miss the tutorial popup because they tabbed through dialogue out of habit. The misread is the most common failure mode in playtesting, and it is the cheapest to fix once identified. The cause is usually a signal-clarity problem: something the designer thought was obvious turns out not to be, because the designer has internalized the game's vocabulary in a way new players have not.


The fix for the misread is usually small. A larger icon, a clearer prompt, a moment of forced attention, a sound cue, a glowing edge on the right door. Sometimes the fix is to redesign the layout (the door that did not get noticed needs to be where the player would naturally look). Sometimes it is even smaller: a tooltip, a different button mapping, a UI element that lights up at the right moment. The misread is the failure mode that playtesting is most efficient at catching, because misreads almost always show up within the first 10 minutes of new-player play, and they are almost always visible to the observer (the player visibly hesitates, looks around, tries a wrong thing).


**The Exploit.** The player finds a way to use the system's rules that the designer did not foresee, and that produces an outcome the designer did not intend. The bucket-on-the-shopkeeper is an exploit. So is the rocket-jump in Quake (originally a quirk of physics that became a movement technique that became a competitive mechanic). So is rocket-league flicking, kiting in MMOs, save-scumming in roguelikes, cheese strats in any boss fight.


Exploits are not bugs. A bug is the program doing something incorrect with respect to its specification. An exploit is the program doing exactly what it was specified to do, but in a way the designer did not anticipate. The two need different responses. Bugs need fixes. Exploits need *decisions*.


The decision tree for an exploit:


1. Is the exploit fun or interesting in itself? If yes, consider keeping it. Sometimes the exploit becomes the game (rocket-jumping in Quake, the Combo system in fighting games, the speedrun route in Super Mario 64).
2. Is the exploit ruining other players' fun? If yes, especially in multiplayer or competitive contexts, patch it.
3. Is the exploit available to all players, or only to a skilled minority? If it is only available to the skilled, sometimes letting it stand creates an interesting depth gradient that rewards mastery. If it is trivially available to anyone, it may flatten the design.
4. Does the exploit undermine the game's theme or fantasy in ways that bother you as the designer? Sometimes the exploit is fun but breaks the felt experience you were aiming for. The Skyrim bucket is exactly this: it is funny, but it does break the world's sense of authority. Bethesda chose to leave it in over many patches, which says something.


The exploit failure mode is the one where designers most often make the wrong call by overcorrecting. The instinct is to patch the exploit because it was not intended. The better question is whether the played-game-including-the-exploit is a better game than the designed-game-without-it. Sometimes the answer is yes.


**The Ignored Content.** The player ignores something the designer painstakingly built. The side quest goes unfound. The lore book goes unread. The hidden room is never entered. The carefully designed difficulty option is left on default. Most extreme: the speedrunner, who finishes a game in 17 minutes by skipping nearly all of the 40-hour content, has produced a played-game that is almost entirely orthogonal to the designed game.


The ignored content failure is the most common in large-scope games. Skyrim has dialogue trees nearly no players hear. Hades has Boon synergies most players never try. Dark Souls has entire optional zones (the Painted World of Ariamis) that many players go their whole playthrough without finding the Peculiar Doll item required to enter. The Stardew Valley night market that runs four days a year is missed by a lot of first-year players.


The decision tree here is different. The first question is whether the ignored content is *expected* to be ignored. Some designs explicitly plan for it: Stardew Valley's hidden bundles are *supposed* to be missable in a first playthrough, because the year cycle is the structure and the second-year player can return for them. Dark Souls's optional zones are *supposed* to be optional, because the difficulty arc is calibrated for the main path. In these cases, the ignored content is not a failure; it is the design.


In other cases, the ignored content is a quiet failure. A side quest that 90 percent of players never engage with may have been a misallocation of design and writing effort. A tutorial section that players skip past may have been overdesigned. A difficulty option that no player adjusts may have been too hidden in the menu. The fix is sometimes to surface the content more strongly, sometimes to scope it down, sometimes to cut it entirely on the next project.


### Definition: The Intent-Experience Gap


The intent-experience gap is the consistent and unavoidable difference between the game the designer intended and the game the players actually play. It manifests in three characteristic shapes: misreads (signal clarity failures), exploits (rule-use the designer did not anticipate), and ignored content (designer-built material that players bypass). The gap can never be reduced to zero; the designer's craft is in choosing which gaps to close before ship and which to live with.


Put plainly: you will never make the game your players will play. You will make a game, and the players will play *with* it, and the game-as-played is a partnership the designer does not fully control.


## 5.2 The Played Game as a Legitimate Thing


The phrase "the played game" deserves its own treatment. There is a temptation, especially for designers early in their careers, to think the played game is a degraded version of the designed game (the players didn't notice, didn't try, didn't follow). It is more accurate, and more useful, to think of the played game as a *different* game, one whose author is partly the designer and partly the player.


The bucket-on-the-shopkeeper Skyrim is a different game from the no-bucket Skyrim. The no-bucket Skyrim is a serious world of consequence and theft-with-stakes. The bucket Skyrim is a darkly comic world where physics are a vector for absurdity. Both are interesting. The bucket game arguably travels better culturally (the bucket clip got millions of views; the serious-theft mechanic did not), and arguably honors something true about open-world games (the rules are toys; players will toy with them). Whether the bucket game is the *worse* game is not obvious.


Or take Skyrim's "I used to be an adventurer like you, then I took an arrow in the knee" line, which became a meme of such enormous reach that the line is more famous than the game's plot. Bethesda did not design the meme. They wrote a single guard-bark line that was assigned to many generic guard NPCs across the world, so the player encountered it repeatedly without being told why; the repetition is what produced the cultural artifact, not procedural generation. The played-game-including-the-meme became something different from the designed-game-without-it. The played game ate the designed game in a sense, and the played game is the more important cultural object.


A working designer who learns to see the played game as legitimate is freed from a particular kind of futile labor: trying to control everything. The realistic stance is more like: design the rules carefully, predict the major paths players will take through them, and accept that the players will produce a game that is partly yours and partly theirs. The designer's job is to make a game whose *played* version is a good game.


## 5.3 Speedrunners and the Limit Case


Speedrunning is the most extreme example of the played game diverging from the designed game.


An Ocarina of Time any% run (using known wrong-warp glitches and Stale Reference Manipulation that let Link skip directly to the final boss without completing any temples) can finish the game in under ten minutes; a glitchless Half-Life run can finish in around thirty minutes by abusing save-load timing and movement tricks to skip enemies and sequences. The precise records shift as the speedrun community discovers new techniques. A speedrunner finishes Hades runs while doing no-hit challenges or one-weapon-only runs that the designers did not exactly plan but did not exactly prohibit.


These played-games are sometimes more interesting than the designed-game on its own merits. Speedrun communities develop genuine techniques (frame-perfect inputs, route optimizations, glitch documentation), generate competitive scenes, and produce hours of compelling content that extends the game's cultural life by years. The designed game became the substrate of a different game, played at a different level of skill.


The mature designer position is something like respectful neutrality. A speedrun is not the designed game. The speedrunner is not playing your game in the way you imagined. But the speedrunner is also not *playing wrong*, and the speedrun community is, on the whole, contributing to your game's long-term value. Patches that break speedruns ("we fixed an unintended glitch") have, on more than one occasion, been received poorly by speedrunner communities and by the designers themselves on later reflection.


Some designers go further. Hideki Kamiya (Bayonetta, Devil May Cry) is famous for tuning his action games to *reward* the kind of expert play that produces frame-perfect combo videos. Hades's designers at Supergiant have publicly acknowledged the speedrun community and have spoken warmly of routing they did not specifically intend. The mature designer view treats the played-game-at-high-skill as a contribution to the design, not as a failure.


The conclusion is something like this. The designed game is what you wrote down. The played game is what happens when many players, of varying skill, in varying moods, with varying intentions, run your design through their hands. The designed game is the substrate. The played game is the actual game. You do not have to love every variant of the played game, but you should respect that it is legitimate.


### Common Misconception


A common mistake, sometimes made by experienced designers, is to think that the response to the intent-experience gap is to make games more "designer-driven": more linear, more authored, more controlling of the player's path. This usually backfires. Players notice when a game is fighting them to keep them on the rails, and the felt experience of being shoved is worse than the felt experience of being trusted with freedom even when the freedom produces "wrong" play. The right response to the gap is not more control. It is more thoughtful design of the open spaces, plus playtesting (ch. 9) to detect which gaps will actually matter.


## 5.4 What If You Changed This?


A counterfactual on Skyrim, since we have set up the example.


Imagine Bethesda had patched the bucket exploit immediately after the December 2011 video went viral. Mechanically, a small change: line-of-sight checks become resistant to bucket-style occlusion. The player can still place a bucket on the shopkeeper, but the shopkeeper will turn around or otherwise reset detection.


What changes downstream?


The serious-theft mechanic stays whole. The world's sense of authority is preserved. A small number of players who liked the bucket trick are mildly annoyed. The viral video is one of those internet curiosities that is now a "they patched that" footnote. The game retains the slightly more austere feel its designers presumably wanted.


What is lost is harder to see but real. The bucket clip is one of the strongest pieces of evidence that Skyrim is a *toy* in addition to a *game*. Players who saw the clip understood, without anyone telling them, that this was a world with real physics, real systems interacting, real degrees of freedom. The clip recruited players who came not for the serious epic but for the toy. Those players are a substantial fraction of Skyrim's enormous installed base. Patching the bucket removes a small piece of the "this is a real toy box" signal.


Was the right call to patch or to leave it? Reasonable designers disagree. Bethesda's actual decision (leave it) is defensible. A counterfactual decision (patch it) would also have been defensible. Either way, the decision is real, and the designer needs to make it deliberately, with the gap clearly named.


Now do a counterfactual on speedrunning. Imagine that a game's designers had built into every patch a check for routes that finish the game in less than 30 percent of the intended time and quietly disabled them via update. Mechanically: a small change in patch policy. Dynamically: the speedrun community quickly migrates to games with friendlier patch policies. Aesthetically: the game's long-term cultural life is shorter than its designed peer's, because the speedrun community is one of the principal sources of post-launch cultural life for games of any complexity. The designer who patches out speedruns is choosing a less culturally durable game.


Some designers make this choice for good reasons (multiplayer integrity, competitive fairness). Most make it without thinking through the cultural cost. The counterfactual makes the cost visible.


## 5.5 Closing the Gap Before Ship


The practice that closes the largest fraction of the intent-experience gap before ship is **playtesting**, and chapter 9 is entirely about it. The chapter here gives only the punch line: most misreads can be caught by watching five new players play the first hour. Most exploits cannot be caught in 5-player playtests because exploits often require many hours of system exposure to discover. Most ignored content cannot be diagnosed without long-form play.


The implication for the designer is that the three failure modes have different testing strategies. Misreads: short, broad playtests with new players. Exploits: long playtests with players who like to push systems, and post-launch community attention. Ignored content: telemetry from playtests and from beta releases, plus honest acknowledgment that some content will not be reached and that may be okay.


The other practice that helps is **deliberate fault tolerance** at design time. A design that depends on the player's doing exactly the intended thing at exactly the intended moment is fragile to the gap. A design that has multiple valid paths through any given encounter, that recovers gracefully from a misread, that does not punish exploration even when exploration goes "wrong," tolerates the gap better. Stardew Valley is a master class in fault tolerance: there is almost no wrong way to play a day, and the game absorbs whatever decisions the player makes. Tetris is the limit case: the design has so few mechanics that nearly every player action is anticipated by the rules, and the played game and the designed game are nearly identical.


Most games sit between Stardew's fault-tolerant breadth and Tetris's mechanical compression. The designer's craft, in part, is choosing how much fault tolerance to build in for the expected size of the gap.


## 5.6 The Felt-vs-Designed Closing Note


This chapter closes Layer I. The book's first five chapters have established a vocabulary: design as a discipline, MDA, the core loop, the mechanics-fantasy-theme triangle, and the intent-experience gap. With that vocabulary, you can decompose any game into its component decisions, identify which decisions are doing structural work, and assess where its designers' intentions and its players' actual experiences agree or part ways.


Felt-vs-Designed runs through all five chapters as the book's signature method. The player feels something specific. The designer made specific choices that produced the feeling. Design's job is to choose those choices well, knowing that the player's hands will turn them into something the designer did not entirely control.


The next layer, chapters 6 to 10, is the working-designer process: how a design idea moves from a concept to a paper prototype to a digital prototype to a playtest to a shipped feature. Layer II is the layer that most "game design" books elide, treating design as analysis only. We will treat it as practice: the doing-the-job craft of how designs actually get made.


## 5.7 Worked Synthesis: Stardew Valley Through All Five Lenses


In what follows we walk Stardew through five lenses: Felt-vs-Designed (ch.1), MDA (ch.2), the core loop (ch.3), the Mechanics-Fantasy-Theme triangle (ch.4), and the intent-vs-experience gap (this chapter). Counterfactual analysis — the book's other signature move — appears as a tool inside several of these passes, rather than as a sixth lens.


Layer I has handed you five lenses. Used one at a time, each is sharp. Used together on a single game, they show a fuller picture than any one of them can. The exercise below runs all five on Stardew Valley, sequentially, on the same game from beginning to end.


**Lens 1: Design-decision (Felt vs Designed).** Take a single moment: the screen-fade transition into your first winter. The player has spent roughly twenty real-time hours nursing parsnips, kale, and pumpkins through spring, summer, and fall. On day 28 of fall, they go to sleep, and the next morning their fields are bare brown earth. The crops they did not harvest in time are gone. The pace of the day slows: there is less to do in the fields, and the player must reorient toward the mines, the community center, the townspeople.


| Felt | Designed |
|---|---|
| A small grief for the harvest you lost | All non-winter crops auto-removed on season change |
| The farm suddenly quiet and clean | Day length and weather adjusted; rainstorms become snow |
| Time to do other things | Foraging items shift to the winter set; some NPCs change their winter schedules |
| The year is real | The seasonal calendar is the structure, not a backdrop |


The felt experience is not the calendar mechanic; it is the small, specific quiet of a farm in winter. The designed cause is a handful of plain rules. ConcernedApe (Eric Barone) made those rules carry the feeling.


**Lens 2: MDA.** Mechanics: a tile-based farm, an energy meter, a 24-hour clock that advances when the player acts, a four-season calendar, a friendship score with each townsperson, a tool-upgrade ladder, a community center with bundles of items to collect. Dynamics: planning a day under an energy budget; choosing whether to farm, mine, fish, or socialize on any given morning; saving gifts for the right villager's birthday; sequencing crops so harvests fall before the season ends. Aesthetics: the warm-quiet aesthetic of provincial rural life, with low-stakes anxiety (will I finish in time?) layered over genuine calm. The MDA reading also reveals an absence: there is no aggressive failure aesthetic. You cannot lose Stardew Valley in any normal sense.


**Lens 3: Core loop.** The 5-12 second moment-to-moment loop is **face a tile → choose tool → swing → consume energy → move one tile**. The next nested loop is the day: wake, plan, execute, sleep. Above that, the week (the Friday saloon, the Sunday market). Above that, the season (planting, growth, harvest). Above that, the year (festivals, the community center deadline some players impose on themselves). The loops nest cleanly: the swing of a hoe at 9 a.m. is connected to a four-year-long sense of building a homestead, with no break in the chain.


**Lens 4: Mechanics / Fantasy / Theme.** The mechanics are farming, mining, fishing, socializing, combat. The fantasy is *leaving the city for the small life*: you inherit your grandfather's farm in the opening cutscene, you arrive on a bus, the town is quiet and the produce is real. The theme is the dignity of provincial labor and the slow accumulation of small rewards. The three align unusually well. Stardew is not a farming game with a tacked-on city-escape story; the city-escape *is* the farming, mechanically. The opening Joja Corporation cutscene, the abandoned community center you choose whether to restore, the wallpaper of small-town life: the theme is encoded in every system, not narrated over it.


**Lens 5: Designer intent vs player experience.** Barone has spoken often about Stardew as a game without aggressive failure. The energy meter is forgiving; passing out from exhaustion costs only a small fee; crops left to die are simply gone, with no penalty beyond the lost yield. The design's intent is a calm space where the player chooses their pace.


The played game includes a vigorous optimization community: spreadsheets of crop profit per day, calendar charts for maximum friendship gain, year-one perfection guides that route the player through the community center on a tight schedule. These players are not playing the calm game. They are playing a logistics puzzle whose surface happens to be a farm. Both games coexist inside the same shipped binary. The design absorbs both because the rules do not punish either choice. The optimizer is not exploiting; the casual player is not falling behind. The intent-experience gap here is wide and benign.


**What the five lenses together reveal.** Each lens alone gives you a slice. The design-decision lens shows you how a felt moment was built. MDA shows you the layers from rule to feeling. The core loop shows you the temporal architecture. Mechanics/Fantasy/Theme shows you the alignment of the parts. Designer-vs-player shows you what survives contact with players. Run together, they show that Stardew's signature property is *cooperation between the five*: a single design choice (forgiving energy, no aggressive failure) reads as a mechanic, a dynamic, an aesthetic, a theme alignment, and an open-handed stance toward player autonomy, all at once. The lenses are not five independent views; they are five facets of one object, and seeing them as facets is what Layer II will ask you to do.


## 5.8 Exercises


### Concept Check


**Q1.** State the three characteristic failure modes of the intent-experience gap and one example of each.


Hint
Signal clarity. Unforeseen rule-use. Material that goes unvisited.


**Answer:** The three failure modes are the misread, the exploit, and the ignored content. The misread is a signal-clarity failure: the player misreads an affordance, UI element, or mechanical cue and consequently fails to take the action the designer expected. Example: a player walks past the door they were supposed to enter because the door is visually similar to a non-interactive set piece, or skips a tutorial popup because they have habituated to skipping dialogue. The exploit is a rule-use the designer did not anticipate: the player uses the system's rules in combinations that produce an outcome the designer did not foresee. Example: the Skyrim bucket-on-shopkeeper trick, or the Quake rocket-jump originally being a physics quirk that became a fundamental movement technique. The ignored content failure is material the designer built that players bypass: side quests, hidden zones, lore books, optional dialogue, sometimes entire systems. Example: the Painted World of Ariamis in Dark Souls being missed by many first-time players who do not enter the optional zone, or speedrunners finishing a 40-hour game in 17 minutes by skipping nearly all of it.


**Q2.** Why does the chapter argue that the "played game" should be treated as legitimate rather than as a degraded version of the designed game?


Hint
Who is the author of the game the player actually experiences?


**Answer:** Because the played game is a partnership in which the designer is a partial author. The designer authors the rules, sets the affordances, builds the worlds; the player makes decisions inside the rules and produces a play-session that is partly determined by the rules and partly by the player's choices, skill, and mood. The played game is therefore not a worse copy of the designed game; it is a different artifact, co-authored, with its own legitimate properties. The Skyrim-with-bucket is a different game from the Skyrim-without-bucket, and the bucket version is not obviously worse (it has different felt properties, including a darker comedy that the no-bucket version does not). Treating the played game as legitimate frees the designer from a particular kind of futile control-seeking and lets them design for the played game's quality rather than only for the designed game's purity. The designer's responsibility is to make sure that the *played version* of the game is good, which is a different practice from making the *designed version* immaculate.


**Q3.** Why does patching exploits sometimes turn out to be the wrong call?


Hint
Think about what the exploit was contributing to the played game.


**Answer:** Because the exploit is sometimes contributing to the played game in ways the designer did not foresee and would not have intended. The Quake rocket-jump began as a physics quirk and became one of the foundational techniques of competitive Quake; patching it would have hollowed out the game's skill ceiling and dramatically reduced its long-term competitive life. The Skyrim bucket trick contributes to the game's character as a toy box; patching it would have removed a small piece of the "this is a real, manipulable world" signal that recruited a substantial fraction of the game's audience. The chapter's decision tree for exploits asks whether the exploit is fun in itself, whether it ruins other players' experiences (especially in competitive contexts), whether it is broadly accessible or skill-gated, and whether it undermines the game's theme. Only after these questions can the patch decision be made well. The naive instinct ("the designer did not intend it, therefore patch it") frequently strips out something the played game depended on. Mature designers patch with care, leaving exploits that contribute to depth or culture even when they were unintended.


### Application Problems


**Q1.** Identify one specific intent-experience gap in a game you have played: either a misread you committed, an exploit you discovered, or designer-intended content you ignored. Describe what happened and classify which failure mode it was. Then assess whether the designers should (in your view) have closed the gap or left it open.


Hint
Pick something specific that happened to you in actual play.


**Answer:** A worked example, since your case will differ. A reader who has played Hollow Knight reports the following: in their first playthrough they missed the Path of Pain entirely, never finding the optional platforming sequence inside the White Palace's hidden Path of Pain. The Path of Pain is one of the game's most celebrated hard-content set pieces, designed for the smallest, most committed slice of the audience.


Classification: this is ignored content. The designer built substantial material that the player did not visit. But importantly, this is intended-ignored content, not failure-ignored content. The Path of Pain is gated behind a series of optional unlocks, and the developers (Team Cherry) have spoken about it as a reward for the audience that wanted such a reward, not as content they expected most players to find.


Should the designers have closed the gap? In this case, no. The Path of Pain's place in Hollow Knight's culture depends on its hidden-ness. Players who found it had a particular feeling (the gate had been earned); players who did not could discover it later (or learn of it from the community) without feeling cheated. The design absorbed both audiences. If the Path of Pain had been surfaced more aggressively, it would have lost the property that makes it Path-of-Pain-shaped. Hollow Knight's designers chose to leave the gap open deliberately, and the choice has aged well.


The exercise is to find a real gap from your own play and run the same analysis. Your judgment about whether the gap should have been closed will sometimes match the designers' choice and sometimes disagree with it. Both are useful outcomes.


**Q2.** A design exercise. You are designing a small open-world game in which the player explores a coastline as a marine biologist tagging species. You have planned for the player to discover species in roughly the order: starfish, crabs, octopus, then a rare whale at the end of the game. Telemetry from your alpha shows that 60 percent of players never find the octopus, and 90 percent never find the whale. (a) Diagnose: what is the intent-experience gap here? (b) Propose two different responses, one that closes the gap by changing the design and one that closes it by accepting the played game as the legitimate one.


Hint
You have two real options. Identify what each costs and what each gains.


**Answer:** (a) The diagnosis is ignored content. The designer has built material (the octopus encounter, the whale encounter) that most players never reach. The pattern (60 percent miss the octopus, 90 percent miss the whale) suggests a discovery curve that drops off sharply after the early species. This is a quiet failure: most of the players are experiencing a smaller game than the designer built, and the designer is paying the cost of authoring content that few will see.


(b) Two responses.


*Closing the gap by changing the design.* The octopus and whale could be surfaced more strongly. The map could show a "deep water" hint after the player tags the crab, drawing attention to the octopus's habitat. A villager NPC could mention rumors of a whale to seed the player's expectation. The tagging-progress UI could include a counter that says "4 of 24 species tagged" so the player knows there is more. The game could include a directional hint (a buoy with a frayed rope, suggesting a recent whale sighting) at a known place. Each of these costs is small; the goal is to raise the discovery rates without forcing the path. Telemetry can re-measure after each change. Goal: get to perhaps 80 percent octopus and 50 percent whale, which is still a meaningful discovery gradient without leaving so many players unaware.


*Accepting the played game.* The 60 percent who do not find the octopus and the 90 percent who do not find the whale are having a played game in which the marine biology is local-shore biology. That is a legitimate game and possibly a good one. The redesign here is to accept the played-game and reallocate effort: spend less time on the rare-whale set piece, more time on the rich-shore exploration that 100 percent of players actually engage with. Add more starfish variety, more crab encounters, more shoreline detail. The whale becomes a small, very-rare reward for the dedicated, not the climactic capstone that 90 percent of players miss. The game does not become smaller; it becomes more dense at the part players actually play.


Both responses are valid. The choice depends on what kind of game the designers want this to be. The exercise is to recognize that both options exist and to make the choice deliberately rather than by default.


**Q3.** A counterfactual. Pick a famous exploit from a game you know (the Skyrim bucket, the Quake rocket-jump, kiting in EverQuest, any specific glitch you have heard of). Imagine the developer had patched it immediately on discovery. Trace what would have changed about the game's long-term cultural life.


Hint
The exploit is doing something in the played game. What?


**Answer:** A worked example on the Quake rocket-jump.


The Quake rocket-jump exists because of how the game's physics interact with explosive damage: firing a rocket launcher at the ground while jumping propels the player upward at a speed greater than a normal jump, at the cost of some health. The interaction was not specifically designed; the physics produced it.


Imagine id Software had patched it in Quake 1's first update: explosive-damage knockback to the player would no longer carry vertical velocity. Mechanically, a small change. Aesthetically (within a single match), the change is barely felt by casual players.


But Quake's long-term cultural life was substantially shaped by the rocket-jump. Competitive Quake (Quakeworld) developed a movement vocabulary that was as much a part of the skill ceiling as aim was. The rocket-jump propagated to Quake 2, Quake 3 Arena, the Doom relaunch, and indirectly to nearly every arena shooter that followed (Team Fortress 2's soldier rocket-jump is a direct descendant). Quake's reputation as a game with depth of movement, as the founding text of arena shooter craft, rests in significant part on movement techniques that began as unintended exploits.


If id had patched the rocket-jump in 1996, Quake might have remained a successful single-player shooter and a moderate multiplayer game, but it would probably not have become the founding text of arena shooter movement. The competitive scene would have been thinner. The cultural propagation to later games would have been weaker. The skill ceiling would have been lower, and the long tail of competitive interest, shorter.


This is the lesson of the chapter, in concentrated form. The played game with the exploit was a substantially different game from the designed game without it, and the played-with version was substantially more valuable than the designed-without one. The patch decision matters and is not made well by the naive instinct.


### Think Deeper


**Q1.** The chapter argues that the intent-experience gap "can never be reduced to zero." Is this strictly true, or could a sufficiently small or sufficiently constrained design close the gap entirely? Consider Tetris and one of its design contemporaries as candidates. If the gap can be closed in narrow cases, what does that tell us about design at larger scales?


**Discussion:** A productive question with no settled answer.


The strong argument for the gap-is-irreducible position: even Tetris has a gap. Players misread the next-piece preview (a kind of misread). Players develop strategies the designers did not intend (T-spins as a technique, certain stacking patterns). Players sometimes ignore the score and play "just for fun" in a way that ignores the game's quantitative aim (a kind of ignored content, broadly construed). The gap is small but nonzero even in the most constrained case.


The weak argument for closability: in something even simpler (a game with a single button and a binary outcome, repeated), the gap may be functionally zero. The player either presses the button at the right time or does not. There is no misread of complex affordances, no exploit of complex rules, no ignored content. But this is also no longer recognizably a "game" in the normal sense; it is closer to a reaction test.


What this tells us about larger scales is something like: the intent-experience gap is roughly proportional to the design's surface area. A larger world has more places for misreads, more rule interactions for exploits, more content to ignore. As your design grows, your gap grows. Therefore the design choice of *scope* is also implicitly a choice of *how much gap you are willing to manage*. Designers who do not realize this end up with games whose scope they cannot keep up with at the design level.


This is a useful frame for working designers. When you are tempted to add another system, another zone, another optional path, ask not just "is this fun?" but "can I manage the gap this introduces?" Sometimes the right answer is to cut.


**Q2.** A philosophical question. The chapter quotes Bethesda's decision to leave the Skyrim bucket exploit in many patches as evidence of a particular design maturity. But some designers would argue the opposite: that leaving in obvious exploits is a sign of insufficient care, a failure to honor the game's serious aspirations. Take this position seriously. What are the costs of treating the played game as legitimate? When does "the played game is valid too" become an excuse for not doing the harder work of authorial intent?


**Discussion:** A serious question worth sitting with. Two real positions.


The pro-leniency position (the chapter's): players will play what they will play, and trying to constrain them to a single authored experience is both futile and contrary to the medium's strengths. Games are interactive; interactivity means partial authorship by the player. Mature designers recognize this and design for it.


The pro-rigor position (the counterargument): some games do have specific authorial visions, and those visions matter. Disco Elysium is not a toy box; it is a particular work by particular people about particular things. A "the player can play it however they want" attitude there would dilute the work. By extension, designers who *can* impose authorial discipline on their works should do so, and should not hide behind "the played game is valid" as cover for not engaging in the difficult work of saying what the game is *for*.


A useful resolution: both positions are right in their domains. Open-world toy-shaped games (Skyrim, Minecraft, Garry's Mod) benefit from treating the played game as legitimate; their value increases when players invent within them. Authored, intentional works (Disco Elysium, Inside, Spec Ops: The Line) benefit from the rigor that takes authorial intent seriously; their value depends on a particular felt experience landing for as many players as possible. A designer should know which kind of game they are making before deciding how much to embrace the played game's autonomy.


The danger is the soft middle: the designer who builds a small toy-shaped game and pretends it has authored gravity, or builds an authored work and bails out on its rigor by gesturing at "the player decides." Both directions of dishonesty produce weaker games than commitment to one or the other.


## Chapter Summary


The intent-experience gap is the consistent and unavoidable difference between the designed game and the game players actually play. It shows up in three characteristic shapes: **misreads** (signal clarity failures), **exploits** (rule-use the designer did not anticipate), and **ignored content** (material players bypass). Each failure mode has a different cause and warrants a different response.


The played game is a co-authored artifact and should be treated as legitimate, not as a degraded version of the designed game. Some of the most culturally valuable parts of game history (rocket-jumping, speedrun communities, viral toy-box moments) are pieces of the played game that emerged outside the designer's specific intent.


The exploit response in particular benefits from a clear decision tree: is the exploit fun in itself, does it ruin other players' experience, is it skill-gated or trivially available, and does it undermine the game's theme? The naive instinct to patch is often wrong.


The two practices that close the largest fraction of the gap before ship are playtesting (chapter 9) and deliberate fault tolerance at design time. Most misreads can be caught by watching five new players play; exploits and ignored content require longer testing and beta exposure.


Layer I closes here. With the vocabulary of design-as-discipline, MDA, the core loop, the mechanics-fantasy-theme triangle, and the intent-experience gap, you can decompose almost any game into its constituent decisions and locate where its load-bearing choices live.


Chapter 6 opens Layer II (chapters 6 to 10), the working-designer process. We will start with **concepting**: how a vague game idea becomes a pitchable design through the disciplines of the one-page design document, the elevator pitch, and the early killing of darlings.

© Socratopia — socratopia.app← PreviousMechanics, Fantasy, and Theme, the Three-Way TensionNext →Concepting, How Game Ideas Become Pitchable Designs•*Layer I closes here, with five lenses now in your kit and Stardew worked through all of them at the end. Want to pick a game you know well and run all five lenses on it together?

Download FreeSocratopia · No reading required · No language barrier