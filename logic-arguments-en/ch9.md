# Chapter 9: The Square of Opposition


Suppose a friend insists, "All the shops on Main Street are closed on Sundays." You happen to know that Rosa's bakery on Main Street is open this very Sunday. With that one fact, what can you conclude about your friend's claim, and about three *other* claims you never even discussed?


Quite a lot, it turns out, and almost instantly. Your friend's claim ("All shops are closed") is now *false*. The claim "Some shops are not closed" is now *true* (Rosa's is open). And you can say something about "No shops are closed" and "Some shops are closed" too, without checking another single store. Four statements about the same two categories are not four separate facts; they're locked together in a rigid web, so that pinning down one swings the others. That web is the **square of opposition**, the most famous diagram in the history of logic, and this chapter maps it.


A heads-up before we start, in the spirit of this book's honesty (Thread C). In this chapter we'll draw the *traditional* square, the one Aristotle's successors built and that ruled logic for two thousand years. It is intuitive, beautiful, and, for the categories we normally talk about (shops, dogs, students, things that actually exist), it works perfectly. But it rests on a quiet assumption that we're going to keep just below the surface for now and then detonate, deliberately and dramatically, in Chapter 10. So learn the square as the elegant picture it is, and keep one eyebrow slightly raised. The crack in it is where the deepest idea in the volume comes from.


## 9.1 The four corners


Arrange the four categorical statements, all about the same subject S and predicate P, at the corners of a square:


```
CONTRARIES
     A  ───────────────────  E
  All S are P            No S are P
     │ \               / │
 sub │   \           /   │ sub
 alt │     \       /     │ alt
 ern │       \   /       │ ern    the two diagonals,
     │        \ /        │        A–O and E–I, are
     │         X         │        the CONTRADICTORIES
     │        / \        │
 sub │       /   \       │ sub
 alt │     /       \     │ alt
 ern │   /           \   │ ern
     │ /               \ │
     I  ───────────────────  O
  Some S are P     Some S are not P
          SUBCONTRARIES
```


- Top-left: **A**, All S are P.
- Top-right: **E**, No S are P.
- Bottom-left: **I**, Some S are P.
- Bottom-right: **O**, Some S are not P.


The two *universals* (A, E) sit on top; the two *particulars* (I, O) on the bottom. The two *affirmatives* (A, I) sit on the left; the two *negatives* (E, O) on the right. Now the four corners are joined by four kinds of relationship, the two diagonals, the top edge, the bottom edge, and the two vertical sides. We take them one at a time, and we'll *read each one off the Venn diagrams* of Chapter 8, so it's discovered, not decreed.


## 9.2 The diagonals: contradictories (the unshakable ones)


The diagonals connect **A with O**, and **E with I**. These pairs are **contradictories**: in each pair, exactly one is true and the other false, always. They can never agree, never both be true, never both be false.


### Definition: Contradictories


Two statements are **contradictories** when they always have *opposite* truth values: if one is true the other is false, and if one is false the other is true. They exhaust the possibilities between them.


We already *saw* why, in the diagrams. Recall: A *shades* Region 1 (claims "S-but-not-P" is empty), while O puts an *X* in Region 1 (claims it's occupied). A region cannot be both empty and occupied, so exactly one of A and O is right. Same for E and I: E shades the overlap (empty), I X's the overlap (occupied); exactly one holds. The contradictory relationship is just the diagram's "a region is either empty or it isn't" written as a relation between statements.


This gives you the most useful inference on the whole square: **to deny "All S are P," assert "Some S are not P," and vice versa.** The true negation of "All dogs are friendly" is *not* "No dogs are friendly" (that's too strong); it's "Some dogs are not friendly" (just one grumpy dog refutes the "all"). Likewise, the negation of "Some politicians are honest" is "No politicians are honest." People constantly negate universals wrongly by jumping to the opposite universal; the square tells you the real contradictory sits on the *diagonal*. Hold onto the contradictories especially tightly, because, as we'll flag in a moment, they are the *only* relationships on the square that survive Chapter 10 intact. They are bedrock.


## 9.3 The top edge: contraries


The top edge joins **A and E**: "All S are P" and "No S are P." These are **contraries**.


### Definition: Contraries


Two statements are **contraries** when they cannot both be true, but *can* both be false.


Can't both be true: if *all* dogs are mammals, it can't also be that *no* dogs are mammals; the two universals pull in opposite directions and can't both hold. But they *can* both be false: "All animals are dogs" is false, *and* "No animals are dogs" is false (some animals are dogs, some aren't). When the subject is split, partly inside P, partly outside, *both* universals fail at once. So from "A is true" you may infer "E is false" (and from "E is true," "A is false"), but from "A is false" you may infer *nothing* about E, it could go either way.


## 9.4 The bottom edge: subcontraries


The bottom edge joins **I and O**: "Some S are P" and "Some S are not P." These are **subcontraries**, the mirror image of contraries.


### Definition: Subcontraries


Two statements are **subcontraries** when they cannot both be false, but *can* both be true.


Can both be true: "Some dogs are pets" and "Some dogs are not pets" are happily true together (the category splits). But (on the traditional square) they can't both be false: if "Some S are P" is false and "Some S are not P" is also false, then *no* S is P and *no* S is non-P, which would leave the S's nowhere to go, impossible, *as long as there are any S's at all.* That last clause is the quiet assumption; tuck it away. From "I is false" you may infer "O is true" (and vice versa), but from "I is true" you may infer nothing about O.


## 9.5 The vertical sides: subalternation


The two vertical sides join each universal to the particular beneath it: **A to I** on the left, **E to O** on the right. This relationship is **subalternation**, and it has a direction.


### Definition: Subalternation


In **subalternation**, the universal (the *superaltern*, on top) implies the particular beneath it (the *subaltern*): if A is true, then I is true; if E is true, then O is true. *Truth flows downward.* And contrapositively, *falsity flows upward*: if I is false, A is false; if O is false, E is false.


The intuition is simple: if *all* dogs are mammals, then surely *some* dog is a mammal; if *no* dogs are reptiles, then surely *some* dog is not a reptile. The sweeping universal contains the modest particular. So truth drips down the sides of the square: A down to I, E down to O. But it does *not* flow up: from "Some dogs are pets" (I) you cannot conclude "All dogs are pets" (A), the particular is weaker and doesn't reach back up to the universal.


And here, on subalternation, sits the loudest of the quiet assumptions, so let's say it once, plainly, before next chapter makes a drama of it. "If *all* dogs are mammals, then *some* dog is a mammal" only holds *if there is at least one dog*. The step from "all" down to "some" smuggles in the existence of an S. For dogs, fine, dogs exist. But the machinery doesn't know that, and that is exactly the thread Chapter 10 will pull.


## 9.6 The whole square in one table


| Relationship | Corners | Rule | Direction of inference |
|---|---|---|---|
| **Contradictories** | A–O, E–I | exactly one true, one false (always) | both ways; deny one by asserting the other |
| **Contraries** | A–E | not both true; can both be false | true→other false; false→nothing |
| **Subcontraries** | I–O | not both false; can both be true | false→other true; true→nothing |
| **Subalternation** | A→I, E→O | truth flows down; falsity flows up | universal true→particular true; particular false→universal false |


Now return to Rosa's bakery. Your friend said "All Main Street shops are closed Sundays" (A), and you know Rosa's is open, that is, "Some Main Street shops are not closed" (O) is true. Watch the square light up:


- O is true, so by **contradiction**, its diagonal partner **A is false.** ("All are closed" is refuted, one open shop does it.)
- A is false, so by **contrariety**, we learn *nothing* about E ("No shops are closed"), could be true, could be false. (In fact E is false too, since presumably *some* shop is closed, but the square alone doesn't tell you that from A's falsity.)
- We don't yet know I ("Some shops are closed") from this alone. (The square doesn't deliver it from O's truth; I and O are subcontraries, and "O true" tells you nothing about I.)


One observed fact, propagated through the square, and three other claims snap into place or are revealed as undetermined, *all without visiting another shop.* That is the power of seeing the four statements as one locked system rather than four loose facts.


### Common Misconception


**"The opposite of 'All S are P' is 'No S are P.'"** This is the most common error the square corrects, and it's everywhere in real argument. To *contradict* a statement is to assert the *exact denial*, the claim that's true in *every* case the original is false, and no more. The contradictory of "All politicians are corrupt" (A) is *not* "No politicians are corrupt" (E); it's "Some politicians are not corrupt" (O). Why does this matter so much? Because to *refute* "All politicians are corrupt," you don't need the heroic, probably-false claim that *none* are; you need only *one* honest politician. People who reach for the opposite *universal* take on a vastly heavier burden than they need (and usually a false one), and often lose an argument they should have won. "All" and "No" are *contraries* (they can both be false), not contradictories. The genuine contradictory always sits on the *diagonal*. Train the reflex: to deny an "all," find one exception; to deny a "some," deny it across the board.


## 9.7 The crack we're about to open


The square is gorgeous, and three of its four relationships, the contraries, the subcontraries, and the subalternations, have been quietly leaning on a single assumption this whole chapter: *that the subject category actually has members.* "Some dog is a mammal" follows from "all dogs are mammals" only if dogs exist. "Some S are P" and "Some S are not P" can't both be false only if there are S's to be one or the other. We waved at this assumption four times and kept walking. Only the **contradictories** (the diagonals) never needed it; A and O genuinely exhaust the possibilities no matter what, and so do E and I.


So here is the question that ends the chapter and opens the next. What happens to this beautiful, locked-together square when the subject category is *empty*, when there are no S's at all? "All unicorns are white" has a perfectly clear meaning, and we diagrammed it in Chapter 8 with pure shading and *no X*, no claim that any unicorn exists. If we take that diagram seriously, does "Some unicorn is white" still follow? Does the square still hold? The answer, as you may already suspect, is that the square *cracks*, and precisely along the three relationships that needed the assumption. Sorting out that crack is not a technicality; it forces a decision about *what "all" really means*, and the decision we make will become the official convention of this entire book and the volumes after it. Turn the page.


## 9.8 Exercises


### Concept Check


**Q1.** Name the four relationships of the square, the corners each connects, and the rule for each.


Hint
Diagonals, top edge, bottom edge, verticals.


**Answer:**


- **Contradictories** (diagonals, A–O and E–I): always opposite truth values, exactly one true and one false.
- **Contraries** (top edge, A–E): cannot both be true, but can both be false.
- **Subcontraries** (bottom edge, I–O): cannot both be false, but can both be true.
- **Subalternation** (verticals, A→I and E→O): truth flows down (universal true → particular true), falsity flows up (particular false → universal false).


**Q2.** "Some bridges are not safe" is true. Using the square, what can you conclude about (a) "All bridges are safe," (b) "Some bridges are safe," (c) "No bridges are safe"?


Hint
Start with the contradictory (the diagonal), which is always decisive. Then see what the other relationships do, and don't, deliver.


**Answer:** The given statement is **O** ("Some bridges are not safe"), true.
(a) "All bridges are safe" is **A**, the *contradictory* of O. Since O is true, **A is false** (decisive).
(b) "Some bridges are safe" is **I**, the *subcontrary* of O. From "O is true," subcontrariety tells us *nothing* about I (subcontraries can both be true, so I could be true or false). **Undetermined** by the square. (In reality some bridges are safe, but the square alone doesn't deliver it.)
(c) "No bridges are safe" is **E**. O is the *subaltern* of E (E→O). "O is true" doesn't let us infer E upward (truth flows *down*, not up), so E is **undetermined** by O's truth alone. (We can't conclude E is true just because its subaltern O is true.)
Notice only the contradictory gave a firm verdict, a recurring lesson: the diagonals are the reliable workhorses of the square.


### Application Problems


**Q1.** A politician says: "It's simply false that all our schools are underfunded." A journalist reports this as: "The politician claims that none of our schools are underfunded." Using the square, explain precisely what the politician is committed to, and why the journalist's paraphrase is a logical error.


Hint
Denying an A statement gives its contradictory, not its contrary. Which corner is the true denial of "All schools are underfunded"?


**Answer:** The politician denies the **A** statement "All our schools are underfunded." The denial of A is its **contradictory**, the **O** statement "Some of our schools are *not* underfunded", *not* the **E** statement "No schools are underfunded." So the politician is committed only to: *at least one* school is not underfunded. The journalist reported the **contrary** (E, "none are underfunded") instead of the contradictory (O, "some aren't"). This is a real logical error with real consequences: the politician's actual claim is modest and easy to defend (find one adequately-funded school), while the journalist's version is a sweeping, almost certainly false claim that *no* school lacks funding. The journalist has saddled the politician with the heavier contrary when only the lighter contradictory was asserted, exactly the "opposite of all is no" misconception. To deny an "all," you need only one exception; you are not thereby claiming the opposite extreme.


**Q2.** Show, with a concrete example, that two contraries (an A and its E) can both be false, and explain why this is possible while two contradictories can *never* both be false.


Hint
Pick a subject category that's split, partly inside the predicate, partly outside. Then recall what "exhaust the possibilities" means for contradictories.


**Answer:** **Contraries both false:** let S = "animals" and P = "dogs." Then A = "All animals are dogs" (**false**, plenty of animals aren't dogs) and E = "No animals are dogs" (**false**, some animals are dogs). Both universals fail at once because the category "animals" is *split*: some are dogs, some aren't, so neither the sweeping "all" nor the sweeping "none" holds. This is exactly what contraries permit, not both true, but both false is fine. **Why contradictories can't both be false:** contradictories (say A and O) *exhaust the possibilities*, one claims Region 1 is empty, the other claims it's occupied, and a region must be one or the other. There's no third option for them to *both* miss. With contraries, there *is* a middle ground (the split category) that both the "all" and the "none" overshoot, so both can be false simultaneously; with contradictories, there's no such gap, so at least one must be true. This is precisely why, when you want to *deny* a universal, you reach for its contradictory (which is guaranteed to be true when the original is false), not its contrary (which might also be false).


### Think Deeper


**Q1.** We noted that the contradictories (the diagonals) never needed the assumption that the subject category has members, while contraries, subcontraries, and subalternation all quietly did. Before reading the next chapter, reason it out: *why* should the diagonals be special? What is it about the contradictory relationship that makes it immune to the empty-category problem, when the other three relationships are vulnerable to it?


Hint
A contradictory pair divides *all* logical space between them, with no gap and no overlap. The other relationships make a stronger claim, that a certain combination is impossible, which might fail if a category is empty. Think about what each relationship actually asserts.


**Discussion:** The key is *what each relationship claims must be impossible*, and whether that impossibility can be disturbed by an empty category. A contradictory pair (A and O) makes the most minimal possible claim: between them, they cover every case with no gap, A says "Region 1 is empty," O says "Region 1 is not empty," and one of those is *bound* to be true because a region is either empty or it isn't. This is a pure either/or about a single region, and it holds no matter what, even if the *whole* subject category is empty. (If there are no S's at all, then Region 1 is empty, so A is true and O is false, opposite values, exactly as contradiction demands. The relationship survives untouched.)


The other three relationships claim *more*, and the surplus is where the vulnerability hides. Subalternation (A→I) claims "if all S are P, then some S is P", which requires an S to exist to be that "some." If the category is empty, A can be true (vacuously, no S to violate it) while I is false (no S to be in the overlap), and the downward arrow *breaks*. Contrariety (A and E can't both be true) and subcontrariety (I and O can't both be false) break for the same underlying reason: they assert that a certain combination is *unavailable*, and an empty category opens up exactly that combination (with no S's, *both* universals A and E come out vacuously true, so they *can* both be true, contrariety fails; and both particulars I and O come out false, so they *can* both be false, subcontrariety fails). The deep moral, which the next chapter makes vivid, is that the contradictories are *purely formal*, they depend on nothing but the logic of "empty or not", while the other three relationships secretly depend on a *fact about the world* (that the category isn't empty). Relationships that lean on a worldly assumption are exactly the ones that can be knocked over when that assumption fails, and the empty category is the gust of wind that does the knocking. You've now reasoned your way to the doorstep of the single most important subtlety in classical logic.


## Conversation Seeds


*Prompts and model moves for the companion. This chapter teaches the traditional square as an intuitive, locked system. The two highest-value moves are propagating one fact through the whole square (the Rosa's-bakery move) and fixing the contradictory-vs-contrary confusion. Honor, but don't yet resolve, the empty-category crack.*


- **Propagate a single fact.** Give the learner one true categorical statement and have them light up the other three corners: "If this O is true, what happens to A? to E? to I?" Coach them to lean on the contradictory first (always decisive), then test what the other relationships do and don't deliver. The thrill of pinning three claims from one is the chapter's payoff.
- **Drill the real denial.** Whenever a learner negates a universal, check it: "You said the opposite of 'all are' is 'none are'. Is that the contradictory or the contrary? What's the *lightest* claim that refutes 'all'?" Lead them to "just one exception." This single correction has enormous real-world payoff in argument.
- **Mark the quiet assumption without resolving it.** When subalternation comes up ("all dogs are mammals, so some dog is a mammal"), ask: "Does that step need dogs to *exist*?" Let the learner notice the dependence, then tell them this is the hinge of the next chapter. Build anticipation; don't spoil the shock.
- **Use the split-category trick for contraries/subcontraries.** To make "both false" (contraries) and "both true" (subcontraries) vivid, have the learner find a category that splits across the predicate (animals/dogs). Seeing both universals fail at once on a split category makes the relationships concrete rather than memorized.
- **Diagnose by returning to the diagram.** If a learner misremembers a relationship, send them back to Chapter 8's regions: "A and O, what region do they fight over, and with what marks?" Re-deriving the relationship from the shading beats re-memorizing the table, and keeps the square grounded in something they can see.


## Chapter Summary


The four categorical statements about one subject and predicate form a locked system, the **square of opposition**, so that pinning down one swings the others (one open shop refutes "all shops are closed" and propagates through the rest). With the universals A and E on top and the particulars I and O below, four relationships join the corners. **Contradictories** (the diagonals A–O and E–I) always take opposite truth values and *exhaust* the possibilities, they're read straight off the Venn diagrams (a region is empty or it isn't) and give the most useful inference on the square: deny "All S are P" with "Some S are not P," not with "No S are P." **Contraries** (A–E) can't both be true but can both be false (a split category sinks both universals). **Subcontraries** (I–O) can't both be false but can both be true. **Subalternation** (A→I, E→O) sends truth *down* and falsity *up*, the universal contains the particular beneath it.


The chapter's central correction (the misconception): the denial of an "all" is its *contradictory* (one exception), not its *contrary* (the opposite extreme), a confusion that costs people real arguments by handing them a heavier, usually-false burden. And we surfaced, four times, a quiet assumption: *contraries, subcontraries, and subalternation all silently require the subject category to have members*, while only the contradictories never do. That asymmetry is not an accident; it's the fault line of classical logic.


Chapter 10 drives a wedge into exactly that fault line. We take a statement about an *empty* category, "All unicorns are white," whose Chapter 8 diagram made no existence claim at all, and ask whether the square still holds. It won't, and repairing the damage will force us to decide *what "all" really means*, a decision that becomes the official convention of this whole series.


---

© Socratopia — socratopia.app← PreviousPicturing Statements: Venn Diagrams for A, E, I, ONext →The Empty-Class Shock: Boolean vs. Aristotelian•*Across the whole square, only the diagonal contradictories are unbreakable, never leaning on the category having members; the other three relations all quietly assume the subject exists. Next chapter drives a wedge into exactly that fault line; want to guess first where it cracks?

Download FreeSocratopia · No reading required · No language barrier