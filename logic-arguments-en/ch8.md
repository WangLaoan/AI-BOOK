# Chapter 8: Picturing Statements: Venn Diagrams for A, E, I, O


In the last chapter we pinned each categorical statement to a precise form. Now we do something that, the first time you see it work, is genuinely a little thrilling: we turn those statements into *pictures*. Not decorative pictures, but pictures so faithful to the logic that you can *read the answer off the drawing*. By the end of Part 5, a question that has stumped two arguers for an hour, "does that conclusion really follow?", will be settled by you, in thirty seconds, with a diagram. This chapter draws the first stroke: a picture for each of the four statements.


The tool is the **Venn diagram**, named for the nineteenth-century logician John Venn, who developed it as a way to make categorical logic visible. Its genius is a pair of conventions so simple they fit in two lines, and so powerful they'll carry you through the whole of categorical logic. Let's build it.


## 8.1 The two-circle frame and the two marks


Draw two overlapping circles. The left circle is the subject category **S**; the right circle is the predicate category **P**. Their overlap divides the world into four regions:


```
S                     P
   ___________         ___________
  /           \       /           \
 /     (1)     \_____/     (3)     \
|    S but    /     \   P but     |
|    not P    \ (2) /   not S     |
 \           / \___/ \           /
  \_________/  S and  \_________/
                 P

        (4)  everything outside both circles
```


The four regions, which you should fix firmly in mind, are:


- **Region 1** (inside S only): things that are S but *not* P.
- **Region 2** (the overlap, or "lens"): things that are *both* S and P.
- **Region 3** (inside P only): things that are P but *not* S.
- **Region 4** (outside both): things that are *neither* S nor P.


Every object in the world falls into exactly one region. Now the two marks, the entire vocabulary of the diagram:


### Definition: The Two Venn Conventions


- **Shading a region means that region is EMPTY**, nothing exists there.
- **Putting an X in a region means that region is OCCUPIED**, at least one thing exists there.
- A region left **blank** (neither shaded nor marked with an X) means we *don't know* whether anything is there. Blank is *ignorance*, not emptiness.


That third point is the one beginners skip, and it's essential: **blank does not mean empty.** Shading is a positive claim ("nothing here"); an X is a positive claim ("something here"); blank is the *absence* of a claim. Keeping these three states distinct, empty, occupied, unknown, is what makes the diagrams reason correctly. With just these two marks we can draw all four categorical statements, and the universal statements (A, E) will turn out to use only shading, while the particular statements (I, O) will turn out to use only the X. That split is not a coincidence; it's the visual face of the universal/particular divide, and it will matter enormously.


## 8.2 The two universals: A and E (shading)


**A: "All S are P."** What does this claim, exactly? From Chapter 7: there is no S that fails to be P. In the diagram, "an S that fails to be P" lives in Region 1 (S but not P). So "All S are P" says precisely: *Region 1 is empty.* We shade it.


```
A:  All S are P     (shade Region 1 only; the overlap (2) stays BLANK)
   ___________         ___________
  /▓▓▓▓▓▓▓▓▓▓▓\       /           \
 /▓▓▓▓(1)▓▓▓▓▓\_____/     (3)     \
|▓▓▓S but▓▓▓▓ /     \   P but     |
|▓▓▓not P▓▓▓▓ \ (2) /   not S     |
 \▓▓▓EMPTY▓▓▓/ \___/ \           /
  \_________/  blank   \_________/
```


Read it back: with Region 1 shaded empty, any S that exists must be in Region 2 (the overlap), that is, must also be P. That's exactly "all S are P." Notice what we did *not* do: we did not put an X anywhere. We did not claim any S exists; we only claimed that *if* something is S, it isn't in Region 1. (Hold that thought. It's the seed of Chapter 10.)


**E: "No S are P."** This claims S and P share no members, nothing is both. "Something that is both" lives in Region 2 (the overlap). So "No S are P" says: *Region 2 is empty.* We shade the lens.


```
E:  No S are P           (shade Region 2: "nothing is both")
   ___________         ___________
  /           \       /           \
 /     (1)     \_▓▓▓_/     (3)     \
|    S but    / ▓▓▓▓▓ \   P but     |
|    not P    \ ▓EMPTY/   not S     |
 \           / \_▓▓▓_/ \           /
  \_________/   overlap  \_________/
```


Read it back: with the overlap shaded empty, no object can be both S and P. That's "No S are P." Again, pure shading, no X, no claim that any S or P actually exists.


So both universal statements are drawn entirely with *shading*, and shading always says "this region is empty." A universal claim, at heart, is a claim that a certain region of the world is *vacant*: A vacates "S-but-not-P," E vacates "the overlap."


## 8.3 The two particulars: I and O (the X)


**I: "Some S are P."** This claims at least one thing is both S and P. "Something that is both" lives in Region 2 (the overlap). So "Some S are P" says: *Region 2 is occupied.* We put an X there.


```
I:  Some S are P         (X in Region 2: "at least one is both")
   ___________         ___________
  /           \       /           \
 /     (1)     \_____/     (3)     \
|    S but    /   X   \   P but     |
|    not P    \ (2)   /   not S     |
 \           / \_____/ \           /
  \_________/             \_______/
```


Read it back: the X in the overlap means there really is something that is both S and P, exactly "some S are P." Notice that I is the *opposite kind of claim* from a universal: where A and E say "this region is empty" (shading), I says "this region is *not* empty" (an X). That is why you can already feel that A and I are in tension, and we'll make that precise next chapter.


**O: "Some S are not P."** This claims at least one S falls outside P. "An S that is not P" lives in Region 1 (S but not P). So "Some S are not P" says: *Region 1 is occupied.* We put an X there.


```
O:  Some S are not P     (X in Region 1: "at least one S is outside P")
   ___________         ___________
  /           \       /           \
 /    X (1)    \_____/     (3)     \
|    S but    /  (2)  \   P but     |
|    not P    \       /   not S     |
 \           / \_____/ \           /
  \_________/             \_______/
```


Read it back: the X in Region 1 means there's something that is S but not P, exactly "some S are not P." And notice O directly contradicts A: A *shades* Region 1 (claims it's empty), while O puts an *X* in Region 1 (claims it's occupied). They can't both be right about the same region, the seed of "contradictories," next chapter.


## 8.4 The whole quartet at a glance


Here is the entire system on one card. Memorize this; everything in Part 5 is built on it.


| Form | Statement | Diagram action | Which region |
|---|---|---|---|
| **A** | All S are P | **shade** (empty) | Region 1 (S but not P) |
| **E** | No S are P | **shade** (empty) | Region 2 (the overlap) |
| **I** | Some S are P | **X** (occupied) | Region 2 (the overlap) |
| **O** | Some S are not P | **X** (occupied) | Region 1 (S but not P) |


Three patterns leap out of this card, and each one is a preview of something important.


1. **Universals shade; particulars X.** A and E make a region empty; I and O make a region occupied. Empty versus occupied is the visual signature of universal versus particular.
2. **A and O fight over Region 1.** A shades it empty; O puts an X in it. They make *opposite* claims about the *same* region, so exactly one of them is true. (Contradictories, Chapter 9.)
3. **E and I fight over Region 2.** E shades the overlap empty; I puts an X in it. Again, opposite claims about one region, so exactly one is true. (Also contradictories, Chapter 9.)


You've just discovered, by looking at pictures, that the four statements aren't four unrelated facts but a tightly interlocked system, where A and O are mirror images, and so are E and I. The next chapter draws out *all* the relationships among the four, the famous "square of opposition." But the engine of every one of those relationships is sitting right here in these four little drawings.


### Common Misconception


**"A blank region means nothing is there."** This is the single most consequential mistake in reading Venn diagrams, and it quietly wrecks people's later syllogism work, so nail it now. A region has *three* possible states, not two: **shaded** (we claim it's empty), **X** (we claim something's there), and **blank** (we're making *no claim* either way, it might be occupied, it might not, we simply haven't said). When you draw "All S are P" and shade Region 1, you leave Region 2 *blank*, that does *not* mean Region 2 is empty, and it does *not* mean it's occupied; it means the statement "All S are P" tells us nothing about whether any S actually exists in the overlap. Treating blank as empty leads you to "see" claims the statement never made, and treating blank as occupied leads you to "see" existence that was never asserted. Blank is the diagram's way of staying honest about what it doesn't know. Guard this distinction, it's exactly what the empty-class shock of Chapter 10 turns on, and exactly what makes the syllogism test of Chapter 12 trustworthy.


## 8.5 What the pictures buy us


It might seem like we've just redrawn four sentences we already understood. But something real has been gained, and you'll feel it in two chapters. Because each statement is now a definite *action on a definite region*, empty this, occupy that, the relationships *between* statements become facts about *regions*, which you can *see* rather than *argue about*. And when we stack three circles instead of two (Chapter 12), an entire syllogism becomes a single diagram, and its validity becomes the plain visual question "did drawing the premises *force* the conclusion's mark to already be there?" The slippery validity question from Chapter 4, the one we could previously only attack with counterexamples, is about to become something you can *settle constructively, by drawing*. That is the power Venn handed us, and it all rests on the two-line vocabulary of this chapter: shade for empty, X for occupied, blank for unknown.


First, though, we use the two-circle diagrams to map the full web of relationships among A, E, I, O, and to spring the trap that the careful reader has already half-noticed: those innocent blank regions, and the question of whether "All S are P" secretly promises that any S exists at all.


## 8.6 Exercises


### Concept Check


**Q1.** State the two Venn conventions and the meaning of a blank region. Then say which diagram action (shade or X) and which region corresponds to each of A, E, I, O.


Hint
Shading and X are opposite claims about a region; blank is a third state.


**Answer:** **Conventions:** shading a region claims it is *empty* (nothing there); an **X** claims it is *occupied* (at least one thing there); a **blank** region is a *no-claim* state (unknown, might or might not be occupied). The four forms:


- **A** (All S are P): **shade** Region 1 (S but not P), claiming no S falls outside P.
- **E** (No S are P): **shade** Region 2 (the overlap), claiming nothing is both.
- **I** (Some S are P): **X** in Region 2 (the overlap), claiming at least one thing is both.
- **O** (Some S are not P): **X** in Region 1 (S but not P), claiming at least one S falls outside P.
Universals shade (empty a region); particulars X (occupy a region).


**Q2.** Looking only at the diagrams, explain why A and O make opposite claims, and why E and I make opposite claims.


Hint
Which region does each pair act on, and with which opposite marks?


**Answer:** **A and O both act on Region 1** (S but not P): A *shades* it (claims it's empty), while O puts an *X* in it (claims it's occupied). Empty and occupied are contradictory states of one region, so exactly one of A and O is true, they're opposites. **E and I both act on Region 2** (the overlap): E *shades* it (claims nothing is both), while I puts an *X* in it (claims at least one thing is both). Again, opposite claims about a single region, so exactly one of E and I is true. This is the visual reason A/O and E/I are "contradictory" pairs (Chapter 9): each pair disagrees about the emptiness of one specific region, and a region can't be both empty and occupied.


### Application Problems


**Q1.** Translate "No politicians are saints" into categorical form, identify its letter, and describe exactly how to draw its Venn diagram (which region, what action). Then explain what the *blank* regions of that diagram tell you, and don't tell you.


Hint
"No S are P" is the E form. After shading, ask what the unshaded regions claim.


**Answer:** "No politicians are saints" is an **E** statement (universal negative): No S are P, with S = politicians, P = saints. To draw it: take the two circles (S = politicians, P = saints) and **shade Region 2, the overlap**, claiming nothing is both a politician and a saint. The **blank** regions, Region 1 (politicians who aren't saints), Region 3 (saints who aren't politicians), and Region 4 (neither), tell you *nothing*. They do *not* claim that politicians exist, that saints exist, or that anything is neither. The diagram asserts exactly one thing, that the overlap is empty, and stays silent on everything else. In particular, it would be an error to look at the blank Region 1 and conclude "so there are politicians who aren't saints"; the E statement makes no such existence claim. (Treating blank as occupied is the misconception in reverse.)


**Q2.** Draw (in words) the diagram for "Some students are athletes," then for "All students are athletes," on separate diagrams. Using the two pictures, explain why the *first* makes an existence claim (something really is a student-athlete) but the *second* does not, and why that difference is invisible in the English words "some" and "all" until you draw them.


Hint
One diagram uses an X (a positive existence mark); the other uses only shading (an emptiness mark). What does each mark assert about whether anyone exists?


**Answer:** **"Some students are athletes"** is an **I** statement: put an **X in Region 2** (the overlap of students and athletes). The X is a positive existence mark, it asserts that at least one real thing is both a student and an athlete. So this statement *does* claim existence. **"All students are athletes"** is an **A** statement: **shade Region 1** (students who aren't athletes), and put *no X anywhere*. Shading only claims a region is *empty*; it asserts that no student falls outside the athletes, but it places no X, so it does *not* assert that any student actually exists. So the A statement does *not* (on this diagram) make an existence claim. The difference is stark in the pictures, one has a positive X, the other has only emptiness-shading, yet it's nearly invisible in the bare English words "some" and "all," which both *feel* like they're talking about things that exist. This is precisely why the diagrams are worth the trouble: they expose a logical difference (does this statement claim anything exists?) that ordinary language hides. And it sets up the central question of Chapter 10: since "All S are P" places no X, what happens to it, and to all the relationships built on it, when there are no S at all?


### Think Deeper


**Q1.** The Venn convention insists on three states for every region, empty (shaded), occupied (X), and *unknown* (blank), rather than the two states (empty or occupied) that might seem more natural. Why is the "unknown" state not just a convenience but a *logical necessity*? What would go wrong if we forced every region to be either shaded or X-ed, with no blanks allowed?


Hint
Think about a statement that genuinely doesn't tell you about a region. If you had to mark that region empty or occupied, you'd be adding a claim the statement never made.


**Discussion:** The "unknown" state is a logical necessity because **a statement asserts only what it asserts, and a faithful diagram must assert no more.** Consider "All students are athletes." It tells you that the region "students who aren't athletes" is empty, and it tells you *nothing whatsoever* about the overlap (are there any student-athletes?) or about the rest of the world. If the diagram forced you to mark the overlap either shaded or X-ed, you'd be compelled to *invent* information: shade it, and you've falsely claimed there are no student-athletes; X it, and you've falsely claimed there are some. Either way the diagram would now say something the statement doesn't, and it would no longer be a faithful picture. The blank region is how the diagram represents *agnosticism*, "the statement is silent here", and agnosticism is a genuine third epistemic state, distinct from both "I claim it's empty" and "I claim it's full."


This matters far beyond neatness, and here's the payoff to watch for. When we test a syllogism in Chapter 12, we'll diagram the *premises* and then *look* to see whether the conclusion's mark is *already forced to be there*. That test only works if the diagram has faithfully recorded exactly what the premises claim and *nothing more*. If blanks were secretly read as "empty" or "occupied," the premises would appear to assert things they don't, and the diagram would "validate" invalid arguments or "refute" valid ones. The discipline of leaving genuinely-unknown regions blank is therefore not a drawing nicety; it's what keeps the whole method *truthful*, and it's the same discipline that, one chapter from now, lets the empty-class problem reveal itself honestly instead of being papered over. A reasoning tool is only as trustworthy as its willingness to say "I don't know" exactly when it doesn't, and the blank region is that willingness made visible.


## Conversation Seeds


*Prompts and model moves for the companion. This chapter is hands-on: the learner must actually draw, or describe drawing, the four diagrams. The make-or-break concept is the three-state region (especially blank ≠ empty), because every later diagram test depends on it.*


- **Have them draw before they read the table.** Give the learner a statement ("No reptiles are mammals") and the two conventions (shade = empty, X = occupied), and ask them to figure out *which region, what action* themselves. Discovering that "No S are P" means "shade the overlap" is far stickier than being told.
- **Drill blank ≠ empty relentlessly.** This is the chapter's keystone and the most common error. After a learner diagrams an A statement, point at the blank overlap and ask: "Does this claim there are student-athletes? Does it claim there aren't?" Lead them to "neither, it's silent." Re-test this every chance you get; it's the foundation of Chapters 10 and 12.
- **Use the X-versus-shade contrast to preview opposition.** Ask the learner to diagram A and O on the same pair of circles and notice they fight over Region 1 (shade vs. X). Let them *see* that exactly one must be true. This makes the next chapter's "contradictories" feel discovered, not decreed.
- **Connect the universal/particular split to the marks.** When a learner notices "the universals all use shading and the particulars all use X," celebrate it, that's the visual face of the existence question. Universals empty regions (no existence claim); particulars occupy them (an existence claim). This observation is the hinge of Chapter 10.
- **Diagnose a misread diagram by asking what it claims.** If a learner draws a statement wrong, don't just correct the region. Ask "read your diagram back to me, what does it claim is empty, what does it claim exists?" Comparing that to the original statement lets them find their own error and reinforces that a diagram is a *claim*, not a doodle.


## Chapter Summary


We turned the four categorical statements into faithful pictures using the **Venn diagram**: two overlapping circles (subject S, predicate P) dividing the world into four regions, S-only (1), the overlap (2), P-only (3), and outside (4), and a two-mark vocabulary. **Shading a region claims it is empty; an X claims it is occupied; a blank region makes no claim at all.** That third state, *blank ≠ empty*, is the chapter's keystone and the most error-prone point: blank means the statement is silent, not that the region is vacant.


The four forms split cleanly. The **universals use shading** (they empty a region): **A** (All S are P) shades Region 1 (no S outside P); **E** (No S are P) shades the overlap (nothing is both). The **particulars use the X** (they occupy a region): **I** (Some S are P) puts an X in the overlap; **O** (Some S are not P) puts an X in Region 1. From the one-card summary, three patterns emerged: universals shade while particulars X (the visual face of the universal/particular divide); **A and O make opposite claims about Region 1** (shade vs. X); and **E and I make opposite claims about Region 2**, previews of the contradictory pairs. Crucially, A and E place *no X*, so they make *no existence claim*, while I and O place an X and *do*, a difference invisible in the words "all" and "some" until you draw them.


These pictures convert relationships *between* statements into visible facts *about regions*, and they set up the volume's mechanical triumph, testing a whole syllogism by drawing (Chapter 12). Next, in Chapter 9, we use the two-circle diagrams to map the entire web of relationships among A, E, I, O, the traditional **square of opposition**, taught first as the intuitive full picture, before Chapter 10 springs the empty-class question those innocent blank regions have been quietly raising.


---

© Socratopia — socratopia.app← PreviousThe Four Categorical StatementsNext →The Square of Opposition•*Universals shade to empty a region, particulars X to occupy one, so A and E claim nothing exists while I and O do, a difference hidden in the words all and some until you draw it. Want to talk through that third state, where blank does not mean empty?

Download FreeSocratopia · No reading required · No language barrier