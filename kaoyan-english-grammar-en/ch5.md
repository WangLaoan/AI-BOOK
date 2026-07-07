# Chapter 5: Identifying Clause Boundaries and Nested Structures


## 🎯 Hook


Garden-path sentences are sentences that lead a reader down one parse and then force a re-parse when the reader hits a word that does not fit. The most famous example in psycholinguistics, dating from the 1970s, is:


> The horse raced past the barn fell.


A first-time reader almost always parses *raced* as the main verb (*The horse raced past the barn*), then hits *fell* and has to back up. The correct parse is *The horse [that was raced past the barn] fell*, where *raced* is a past participle modifier. Native English speakers, on a free read, take about 700 to 900 milliseconds longer on garden-path sentences than on structurally unambiguous ones. The 700-millisecond delay is the cost of the re-parse.


Kaoyan reading sentences are not garden-path sentences, but they require the same cognitive operation that garden-path sentences expose: the explicit identification of clause boundaries when the surface forms are ambiguous. A 70-word Kaoyan sentence with three or four clauses, some introduced by overt subordinators and some implicit, demands that the reader identify *where each clause begins and ends*. Native readers do this automatically by recognizing clause-boundary signals; Chinese readers, at the Kaoyan transition, have to do it explicitly until the reflex becomes automatic.


This chapter teaches the explicit method. The method has three components: count finite verbs (which Chapter 3 introduced), identify the connectives that introduce subordinate clauses, and handle the cases where clause boundaries are *implicit* (no overt connective). The third component is the hardest, and it is where many candidates lose points on Reading. By the end of this chapter, the 70-word Kaoyan sentence with three or four clauses should feel like a *clause map* (this clause modifies that noun, that clause is the object of this verb), not a continuous stream of words.


An insight worth surfacing here: the most common form of *implicit clause boundary* in Kaoyan reading is the zero-`that` object clause (e.g., *I think he left* = *I think [that] he left*). Candidates who are uncomfortable with zero-`that` complementation systematically misparse the boundary, mistaking the object clause for a separate independent sentence or losing track of which verb takes which complement. The fix is to internalize that English allows the complementizer `that` to drop in object position, and to insert the implicit `that` mentally when parsing.


## 🧭 The Underlying Logic


English clauses have boundaries because every clause has a subject and a finite verb, and the subject-verb pair anchors a structural unit. The boundary is the edge of that unit. In a complex sentence with three or four clauses, the reader's job is to assign every word to exactly one clause and to identify which clauses are main, subordinate, coordinated, or nested.


Clause boundaries are signaled by:


1. **Subordinating conjunctions** (*because, although, when, if, while, since, unless, as, whereas, until*) — introduce adverbial clauses.
2. **Relative pronouns** (*who, whom, which, that, whose, where, when, why*) — introduce relative clauses.
3. **Complementizers** (*that, whether, if*) — introduce noun clauses (subject, object, complement, or appositive).
4. **Zero markers** — implicit boundaries where the complementizer or relative pronoun is omitted.
5. **Coordinating conjunctions** (*and, but, or, nor, yet, so*) — join clauses at the same level.


Native readers parse clause boundaries fluently because they have internalized the signal inventory above and apply it without conscious thought. The Chinese candidate at the Kaoyan transition must apply the signals consciously until the reflex builds.


Why is this so important? Because Kaoyan reading questions are constructed around correct clause-assignment. A detail question may ask what someone said; the answer depends on whether a given phrase is inside the relevant clause or in a different clause. An inference question may ask what view is attributed to a specific actor; the answer depends on correctly parsing the embedding structure that delivers the attribution. Misparse a clause boundary and the question becomes unanswerable, or worse, becomes answerable from a misparse-consistent wrong option.


Per Thread A, this chapter serves **parsing for Reading** centrally, **Use of English** through the discourse-coherence blanks that depend on clause-structure recognition, and **Translation** through the 评分点 system, which awards points for correctly rendering subordinate clauses in Chinese. **Writing** benefits indirectly: candidates who can produce well-bounded clauses in their own writing avoid the run-on-sentence and dangling-modifier errors that drag down language scores.


## 💡 The Rules and Worked Examples


### 5.1 The finite-verb-counting heuristic, revisited


Chapter 3 introduced the principle that *the number of finite verbs is the number of clauses* (with the rare exception of coordination collapsing two clauses into one). This is the foundation of clause-boundary identification. Before identifying boundaries, count.


A worked example, with explicit step-by-step boundary identification.


Take the 64-word sentence:


> Researchers who have studied the patterns of technological adoption that emerge when new general-purpose technologies become available argue that the timeline from initial deployment to widespread productivity gains is typically longer than enthusiasts predict, in part because the organizational changes that allow the new technology to be used effectively take time to develop.


Step 1: count finite verbs.


- *have studied*: finite (present perfect, agrees with *researchers*).
- *emerge*: finite (present, agrees with *patterns*).
- *become*: finite (present, agrees with *technologies*).
- *argue*: finite (present, agrees with *researchers*).
- *is*: finite (present, agrees with *timeline*).
- *predict*: finite (present, agrees with *enthusiasts*).
- *allow*: finite (present, agrees with *changes*).
- *to be used*: non-finite (infinitive).
- *take*: finite (present, agrees with *changes*).
- *to develop*: non-finite (infinitive).


Eight finite verbs. Therefore eight clauses (assuming no coordination collapse, which is correct here). The sentence is, structurally, an eight-clause structure of considerable depth.


Step 2: identify clause boundaries by working from the outside in.


- **Main clause**: *Researchers ... argue [that the timeline ... is typically longer than enthusiasts predict, in part because the organizational changes ... take time to develop]*. Subject: *Researchers*. Verb: *argue*. Object: a `that`-clause.
- **Relative clause modifying *Researchers***: *who have studied the patterns of technological adoption [that emerge when new general-purpose technologies become available]*. Inside this, another relative (*that emerge ...*) and an adverbial *when*-clause.
- **Relative clause modifying *the patterns of technological adoption***: *that emerge when new general-purpose technologies become available*. Inside this, an adverbial *when*-clause.
- **Adverbial clause inside the relative**: *when new general-purpose technologies become available*.
- **Object `that`-clause of *argue***: *that the timeline from initial deployment to widespread productivity gains is typically longer than enthusiasts predict, in part because the organizational changes that allow the new technology to be used effectively take time to develop*. Inside this:

Comparison: *than enthusiasts predict* (an elliptical comparison; the implied second clause is *than enthusiasts predict (it is)*, with *the timeline ... is* gapped).
- Adverbial `because`-clause: *because the organizational changes that allow the new technology to be used effectively take time to develop*. Inside this, a relative clause: *that allow the new technology to be used effectively*.


Step 3: assemble the clause map.


```
Main clause: Researchers [REL1] argue [OBJ-THAT]
  REL1: who have studied the patterns of technological adoption [REL2]
    REL2: that emerge [ADV-WHEN]
      ADV-WHEN: when new general-purpose technologies become available
  OBJ-THAT: that the timeline ... is typically longer than enthusiasts predict, in part because [ADV-BECAUSE]
    Comparison: than enthusiasts predict (elliptical)
    ADV-BECAUSE: because the organizational changes [REL3] take time to develop
      REL3: that allow the new technology to be used effectively
```


The 64-word sentence has eight clauses, four levels of embedding (main → object-`that` → adverbial-`because` → relative-`that`), and one elliptical comparison. Once mapped, the structure is no longer dense; it is a clear hierarchy that supports rapid meaning extraction.


### 5.2 Zero-`that` object clauses


The complementizer `that` introducing a noun-clause object can be omitted in informal and semi-formal English. *I think that he left* and *I think he left* mean the same thing; the latter is slightly more colloquial. Kaoyan reading texts, drawn from academic-journalism sources, occasionally use the zero-`that` form, particularly after high-frequency verbs of cognition and speech (*think, believe, suggest, assume, suppose, claim, find, know, agree, deny, hope, fear, conclude*).


The diagnostic for a zero-`that` object clause: after a high-frequency cognition-or-speech verb, an immediately following clause with its own subject and finite verb is the object of the cognition-or-speech verb.


Worked example. Consider the sentence:


> Recent research suggests the relationship between household income and life satisfaction is non-linear above a threshold roughly corresponding to median income in advanced economies.


The sentence has two finite verbs: *suggests* and *is*. There are no overt subordinators. The structure is:


- Main clause: *Recent research suggests [OBJ-THAT]*.
- Object zero-`that`-clause: *the relationship between household income and life satisfaction is non-linear above a threshold roughly corresponding to median income in advanced economies*.


The implicit `that` has been mentally inserted: *Recent research suggests [that] the relationship ... is non-linear ...*. Without that insertion, the reader may try to parse *the relationship* as a separate main subject, which fails because there is then no main verb for *Recent research*.


The diagnostic: after a high-frequency cognition verb, if the next clause has its own subject and finite verb but no other connection to the main clause, it is the verb's object via zero-`that`.


### 5.3 Zero-relativizer relative clauses


The relative pronoun (*that, which, who, whom*) introducing a restrictive relative clause can be omitted when it would be the *object* of its clause. *The people I trust* is the reduced form of *The people that/whom I trust* (where *that* or *whom* is the object of *trust*).


The diagnostic for a zero-relativizer relative clause: after a noun, a clause with its own subject and finite verb but no introducing relativizer, where the head noun could fit as the object (or sometimes the subject of a be-clause) of the embedded clause.


Worked example. Consider the noun phrase:


> the assumptions earlier generations of economists had treated as foundational


The phrase has one finite verb (*had treated*) without an overt relativizer. The structure is:


- Head noun: *the assumptions*.
- Reduced relative clause: *earlier generations of economists had treated as foundational*. The full relative would be *that earlier generations of economists had treated as foundational*.


The implicit *that* has been mentally inserted: *the assumptions [that] earlier generations of economists had treated as foundational*.


The diagnostic: after a noun, a clause with its own subject and finite verb but no introducing word fits the zero-relativizer pattern when the head noun can be slotted in as the object of the embedded clause. Try the slot test: *earlier generations of economists had treated **the assumptions** as foundational*. If the head noun makes sense in the slot, the parse is correct.


### 5.4 Nested relative clauses


A relative clause can contain another relative clause. The pattern is *N [REL1 [REL2]]*, where REL2 modifies a noun inside REL1, not the original head N.


Worked example. Consider the noun phrase:


> the institutions that operate under regulatory frameworks that were designed for an earlier economic environment


The first relative (*that operate under regulatory frameworks*) modifies *the institutions*. Inside it, a second relative (*that were designed for an earlier economic environment*) modifies *regulatory frameworks*, not *the institutions*. The diagnostic test: which noun does *that were designed* most naturally apply to? *Regulatory frameworks were designed* makes sense; *institutions were designed* is plausible but not the contextually natural reading. The nesting is REL2-inside-REL1.


Kaoyan reading frequently has two or three levels of nested relatives. The diagnostic discipline is to identify each relative's modified noun by asking *what is this clause's noun?* and to verify by trying the slot test.


### 5.5 The `of which` + quantifier pattern


One specific nested-relative pattern appears reliably on Kaoyan reading: the *of which* + quantifier construction. This is a non-restrictive relative clause that selects a subset of a previously mentioned plural noun.


Examples:


- *The committee reviewed thirty proposals, of which only five were approved.* (= ... of which only five were approved.)
- *The country has fourteen major industries, three of which are now under direct government control.*
- *Many regulatory changes have been introduced, the most controversial of which involve restrictions on cross-border data flows.*


The diagnostic: a comma followed by a quantifier (*all, many, several, three, the most X, none, some*) plus *of which* (or sometimes *of whom*) signals this pattern. The relative clause provides commentary on a subset of the previously mentioned plural noun.


Worked example. Consider the sentence:


> The reforms introduced in the early 2010s, the most consequential of which targeted the financial-services sector, have produced uneven results across regions.


Skeleton: *The reforms have produced uneven results across regions.* Modifier on *reforms*: a past-participle *introduced in the early 2010s*, plus a non-restrictive relative *the most consequential of which targeted the financial-services sector*. The relative selects the most consequential subset of *reforms* and asserts that it targeted finance. Without the diagnostic, a reader may mistake *the most consequential of which* for a separate clause boundary, losing the parse.


### 5.6 Coordinated clauses at the same level


Coordination joins two clauses at the same syntactic level using *and, but, or, nor, yet, so*. The two coordinated clauses are independent in the sense that each has its own subject and finite verb, but they are presented as one composite clause for discourse purposes.


A common Kaoyan pattern is coordination of two main clauses (with a comma + coordinator), or coordination of two subordinate clauses inside the same superordinate structure.


Worked example. Take the 41-word sentence:


> Researchers have identified several distinct patterns in the spread of cooperative behavior, but they have so far been unable to predict which patterns will dominate in any given setting, despite the increasing sophistication of their models.


Two main clauses joined by *but*:


- Clause 1 (main): *Researchers have identified several distinct patterns in the spread of cooperative behavior*.
- Clause 2 (main, coordinated): *they have so far been unable to predict which patterns will dominate in any given setting*. Inside this, an embedded wh-clause *which patterns will dominate in any given setting* is the object of *predict*.


The adverbial *despite the increasing sophistication of their models* is a non-finite adjunct attached to the second main clause.


The diagnostic: at the top level, the comma + *but* signals coordination of two main clauses. Inside the second main clause, the wh-clause is a noun-clause object.


### 5.7 Five model sentences in academic-journalism register (clause maps in the wild)


> "The current debate about the appropriate role of central banks, which has intensified as inflation has returned to a level not seen for several decades, has produced both a renewed appreciation for traditional monetary policy tools and a recognition that those tools have limits that earlier generations of central bankers were not forced to confront." (register: *Foreign Affairs*-style monetary-policy essay, synthesized for instruction)


Clause map:


- Main: *The current debate ... has produced both [X] and [Y]*.

Relative on *debate*: *which has intensified as inflation has returned to a level not seen for several decades*.

Inside, adverbial *as*-clause: *as inflation has returned to a level not seen for several decades*.

Inside, reduced past-participle modifier on *level*: *not seen for several decades*.


* = *a renewed appreciation for traditional monetary policy tools*.
[Y] = *a recognition that those tools have limits that earlier generations of central bankers were not forced to confront*.
- Appositive `that`-clause inside [Y]: *that those tools have limits*.

Relative on *limits*: *that earlier generations of central bankers were not forced to confront*.


Five clauses in total, with three levels of embedding.


> "What policymakers have come to recognize, after a decade in which globalization was widely treated as an unmitigated good, is that the distribution of the benefits across regions and skill groups within advanced economies has been more uneven than the aggregate statistics suggested." (register: *The Atlantic*-style essay, synthesized for instruction)


Clause map: a wh-cleft.


- Cleft frame: *What X is Y.*
- X (subject wh-clause): *What policymakers have come to recognize, after a decade in which globalization was widely treated as an unmitigated good*.

Inside, adverbial *after*-phrase with internal relative *in which globalization was widely treated as an unmitigated good*.


Y (complement `that`-clause): *that the distribution of the benefits across regions and skill groups within advanced economies has been more uneven than the aggregate statistics suggested*.
- Inside, comparison *more uneven than the aggregate statistics suggested* (elliptical: implied *than the aggregate statistics suggested (it was)*).


Four clauses, with the wh-cleft as the top-level frame.


> "The conclusion that emerged from the post-2008 macroeconomic literature, namely that financial-sector dynamics cannot be excluded from models of the real economy without losing important features of the data, has reshaped the curriculum of doctoral programs at most major research universities." (register: *Nature*-style economics editorial, synthesized for instruction)


Clause map:


- Main: *The conclusion ... has reshaped the curriculum of doctoral programs at most major research universities.*

Relative on *conclusion*: *that emerged from the post-2008 macroeconomic literature*.
- Appositive on *conclusion* (introduced by *namely*): *that financial-sector dynamics cannot be excluded from models of the real economy without losing important features of the data*.

Inside, prepositional adjunct *without losing important features of the data*.


Three clauses, with the *namely*-introduced appositive cleanly separated from the relative.


> "Climate adaptation, which had once been treated as a poor cousin of mitigation in the policy discussions of the 2010s, has now begun to receive the substantive attention that its central role in the lives of vulnerable populations would seem to demand." (register: *The Economist*-style climate report, synthesized for instruction)


Clause map:


- Main: *Climate adaptation ... has now begun to receive the substantive attention that its central role in the lives of vulnerable populations would seem to demand.*

Non-restrictive relative on *Climate adaptation*: *which had once been treated as a poor cousin of mitigation in the policy discussions of the 2010s*.
- Restrictive relative on *attention*: *that its central role in the lives of vulnerable populations would seem to demand*.


Three clauses, with a clean non-restrictive vs restrictive distinction.


> "What was once described in the policy literature as a temporary departure from the consensus, deserving careful study but not strategic re-orientation, has become so persistent a feature of the international system that even its sharpest critics have begun to treat it as a permanent condition." (register: *The New Yorker*-style geopolitics essay, synthesized for instruction)


Clause map: a complex wh-cleft.


- Cleft frame with embedded *so X that Y* result construction.
- Subject wh-clause: *What was once described in the policy literature as a temporary departure from the consensus, deserving careful study but not strategic re-orientation*.

Inside, present-participle *deserving careful study but not strategic re-orientation* modifies *departure*.


Main predicate: *has become so persistent a feature of the international system that even its sharpest critics have begun to treat it as a permanent condition*.
- Result clause: *that even its sharpest critics have begun to treat it as a permanent condition*.


Four clauses with the *so ... that ...* result construction as a distinctive feature.


## ⚠️ Common Pitfalls and Examiner's Tricks


**Pitfall 1: Missing the zero-`that` object clause.** A reader who is uncomfortable with zero-`that` may parse a sentence like *Researchers suggest market dynamics matter more than incentive structures do* as containing a punctuation problem rather than a zero-`that` complement. The fix is to internalize the zero-`that` pattern after cognition-or-speech verbs: after *think, believe, suggest, assume, claim, find, know, conclude*, the next clause is reliably the object via zero-`that`.


**The examiner's trick**: Kaoyan reading questions sometimes target the relationship between the cognition verb and its object clause. A question may ask what researchers suggested, with wrong-answer options that match a misparse of the object clause as a separate independent sentence (and therefore as the author's claim, not the researchers' claim). Correctly identifying the zero-`that` boundary is what selects the right answer.


**Pitfall 2: Misattributing a nested relative to the wrong noun.** When a sentence contains two or more relative clauses, candidates sometimes attach a relative to the head noun when it actually modifies a noun inside an earlier modifier (or vice versa). The fix is the slot test: try inserting each candidate noun into the relative clause's subject or object slot and see which makes contextual sense.


**The examiner's trick**: Inference questions in Reading sometimes hinge on which noun a property is being asserted of. If a relative clause says *whose effects were not anticipated*, the question may turn on whose effects: the head noun's or a modifier-internal noun's. A misparse of the attachment leads to a wrong inference and a wrong answer.


**Pitfall 3: Ignoring the *of which* + quantifier pattern.** Candidates unfamiliar with the *of which* construction may parse the comma + quantifier + *of which* as a separate clause boundary, losing the structural relationship. The fix is recognition: comma + quantifier + *of which* signals a non-restrictive relative selecting a subset.


**The examiner's trick**: Statistics-and-quantification claims in Kaoyan reading often use the *of which* pattern. Detail questions about quantities depend on correctly parsing which subset is being asserted, which depends on recognizing the construction.


## 🚀 Beyond Kaoyan


For top-band Reading, clause-map construction needs to be a 2-3 second reflex for sentences up to 80 words and a 5-6 second reflex for sentences of 90+ words with five or more levels of embedding. The drill that builds this is sustained exposure to the cleanest examples (*The Economist*, *Foreign Affairs*, *Nature* editorials), with conscious clause-mapping on at least three sentences per session.


A specific drill: take a 90-word sentence from a recent *Foreign Affairs* essay; on paper, write the clause-map tree (main clause, subordinate clauses, embeddings, modifier participles). Then close the source, wait an hour, and reconstruct the clause-map from memory. Compare. The gap between memory-reconstruction and original is exactly the size of your parsing weakness. Three to five such drills a week, for six weeks, produces fluency.


For **英语一** candidates, the highest-leverage construction to drill is the wh-cleft + embedded *that*-clause pattern, which appears reliably in 英语一 reading texts and is the basis of several typical inference questions. For **英语二** candidates, the highest-leverage construction is the *so X that Y* result clause, which appears in argumentative reading texts and tends to be the basis of detail questions about causal relationships.


## 🏋️ Exercises


### Concept Check


**Q1.** Define a finite clause boundary in your own words and list at least five signals that introduce a subordinate clause in English.


Hint
The boundary is the edge of the structural unit anchored by a subject-verb pair.


**Answer:** A finite clause boundary is the edge of a structural unit anchored by a subject and a finite verb. Signals introducing a subordinate clause:


- Subordinating conjunctions: *because, although, when, if, while, since, unless, as, whereas, until*.
- Relative pronouns: *who, whom, which, that, whose*.
- Relative adverbs: *where, when, why*.
- Complementizers: *that, whether, if*.
- Wh-words introducing free relatives or noun clauses: *what, how, why, when, where, whether*.


In some cases, the signal is *implicit* (zero-`that` after cognition verbs; zero-relativizer in restrictive relative clauses). Recognition of implicit boundaries is the harder skill.


**Kaoyan Examiner's Trap:** Candidates who only recognize explicit signals miss zero-`that` and zero-relativizer cases, which are common in Kaoyan reading. The diagnostic discipline must include implicit cases.


**Q2.** In the following sentence, identify all clauses and label each as main, subordinate, relative, adverbial, noun, or coordinated. *The reforms that the previous administration introduced have been substantially revised by the current government, which inherited a regulatory landscape it had not designed, and the early indications are that the revisions will produce significantly different distributive effects.*


Hint
Count finite verbs first.


**Answer:**


Finite verbs: *introduced, have been revised, inherited, had not designed, are, will produce* — six finite verbs, six clauses.


- **Main 1**: *The reforms ... have been substantially revised by the current government, which inherited a regulatory landscape it had not designed*. Subject: *The reforms*. Verb: *have been revised*.

**Relative on *reforms***: *that the previous administration introduced*.
- **Non-restrictive relative on *the current government***: *which inherited a regulatory landscape it had not designed*.

**Zero-relativizer relative on *regulatory landscape***: *(that) it had not designed*.


**Coordinator**: *and* (joining Main 1 and Main 2 at the same level).
**Main 2**: *the early indications are [OBJ-THAT]*. Subject: *the early indications*. Verb: *are*.
- **Object `that`-clause (complement of *are*, with the structure *the indications are that ...*)**: *that the revisions will produce significantly different distributive effects*.


Six clauses, two main clauses coordinated, three subordinate clauses on Main 1, one subordinate on Main 2.


**Kaoyan Examiner's Trap:** Missing the zero-relativizer (*regulatory landscape it had not designed*) is the most common parse error on this kind of sentence. The slot test catches it: *it had not designed **the regulatory landscape*** is the implied full form.


**Q3.** Identify the zero-`that` boundary in each sentence below.


(a) *The economists concluded the model required substantial revision.*


(b) *Critics believe the proposal will face stiff resistance from regional officials.*


(c) *Recent evidence suggests reforms have produced uneven effects across countries.*


Hint
After each cognition-or-speech verb, the next clause is the object via zero-`that`.


**Answer:**


(a) Zero-`that` after *concluded*: *The economists concluded [that] the model required substantial revision.*


(b) Zero-`that` after *believe*: *Critics believe [that] the proposal will face stiff resistance from regional officials.*


(c) Zero-`that` after *suggests*: *Recent evidence suggests [that] reforms have produced uneven effects across countries.*


**Kaoyan Examiner's Trap:** Reading questions sometimes turn on the attribution of a claim (who is asserting what). A misparse of the zero-`that` boundary attributes the claim to the wrong actor (or treats it as the author's claim rather than the cognition-verb's-subject's claim). The diagnostic must always run.


### Applied Reading


**Q4.** Construct the clause map of the following 72-word sentence. Indicate all clause boundaries explicitly. *The argument advanced by reformers that the current system, despite the criticisms it has attracted from several quarters, has produced outcomes broadly consistent with the objectives that motivated its original design has been challenged in recent years by analysts who emphasize the divergence between aggregate statistics and the lived experience of populations most directly affected by the policies it administers.*


Hint
Six or more finite verbs are present. The main verb is *has been challenged*.


**Answer:**


Finite verbs: *has attracted, has produced, motivated, has been challenged, emphasize, administers* — six finite verbs, six clauses.


Clause map:


- **Main**: *The argument ... has been challenged in recent years by analysts ...*. Subject: *The argument*. Verb: *has been challenged*.
- **Modifier on *argument* (past-participle)**: *advanced by reformers*.
- **Appositive on *argument***: *that the current system, despite the criticisms it has attracted from several quarters, has produced outcomes broadly consistent with the objectives that motivated its original design*.

**Inside the appositive, zero-relativizer relative on *criticisms***: *(that) it has attracted from several quarters*.
- **Inside the appositive, restrictive relative on *objectives***: *that motivated its original design*.


**Modifier on *analysts* (zero-relativizer? no — overt *who*)**: *who emphasize the divergence between aggregate statistics and the lived experience of populations most directly affected by the policies it administers*.
- **Inside the relative on *analysts*, past-participle modifier on *populations***: *most directly affected by the policies it administers*.
- **Inside that, zero-relativizer relative on *policies***: *(that) it administers*.


Six clauses, four levels of embedding (main → appositive → relative → relative). Skeleton: *The argument has been challenged in recent years by analysts.*


**Kaoyan Examiner's Trap:** This sentence contains two zero-relativizer relatives (on *criticisms* and *policies*) and one appositive `that`-clause (on *argument*). A candidate who treats any of the zero-relativizer slots as a separate independent sentence misparses heavily. The diagnostic must run on every clause that has its own subject and finite verb but lacks an overt subordinator.


**Q5.** Identify the *of which* + quantifier construction in the following sentence and explain its function. *The committee considered nineteen distinct proposals, the three most ambitious of which would have required substantial revisions to existing tax law.*


Hint
The comma + quantifier + *of which* signals a non-restrictive relative selecting a subset.


**Answer:**


*The three most ambitious of which would have required substantial revisions to existing tax law* is a non-restrictive relative clause selecting a subset (*the three most ambitious*) of the previously mentioned plural noun (*nineteen distinct proposals*). The clause asserts that those three proposals would have required substantial revisions to existing tax law. The function is to provide commentary on a specific subset of the plural noun without restricting which subset of *proposals* the sentence overall refers to.


The full main clause is: *The committee considered nineteen distinct proposals*. The relative adds: *the three most ambitious of those nineteen proposals would have required substantial revisions to existing tax law*.


**Kaoyan Examiner's Trap:** Statistics-and-quantification questions in Reading sometimes turn on the *of which* construction. The candidate who recognizes the pattern attributes the property correctly to the subset; the candidate who misparses it attributes the property to all elements of the plural noun.


**Q6.** Translate the following Kaoyan-style English sentence into Chinese, preserving the clause structure. *The realization that no single intervention will be sufficient to address the climate crisis, an understanding that has gained traction among policymakers as evidence of compound risks has accumulated, has led to a shift in strategic thinking that emphasizes coordinated action across multiple domains.*


Hint
Three appositive-like structures and two relative clauses. Split into multiple Chinese sentences where natural.


**Answer:**


Reference translation:


> 一种认识已经在政策制定者中获得越来越多的认同，即任何单一干预都不足以应对气候危机；这种认识随着复合风险证据的积累而逐渐深入，已经导致战略思维发生转变，强调跨多个领域的协调行动。


评分点 likely tested:


1. **The realization that no single intervention will be sufficient to address the climate crisis** rendered with the appositive `that`-clause unfolded as separate Chinese with *即*: *一种认识...即任何单一干预都不足以应对气候危机*.
2. **an understanding that has gained traction among policymakers as evidence of compound risks has accumulated** rendered preserving the *as*-adverbial: *这种认识...随着复合风险证据的积累而逐渐深入*.
3. **has led to a shift in strategic thinking that emphasizes coordinated action across multiple domains** rendered with the relative on *shift*: *已经导致战略思维发生转变，强调跨多个领域的协调行动*.


The split-into-three-Chinese-sentences move (or, in this rendering, three semicolon-separated clauses) is the high-value translation transformation; preserving all five clauses as a single dense Chinese sentence would be ungrammatical-or-awkward Chinese.


**Kaoyan Examiner's Trap:** The double-appositive structure (*The realization that ... , an understanding that ...*) is unusual and tests whether the candidate can recognize that the two `that`-clauses serve parallel functions (both are appositives on different head nouns referring to the same conceptual entity). Misparsing the structure produces a tangled Chinese that loses 评分点.


### Kaoyan-Style Practice


**Q7.** **Use of English-style mini-passage.** Choose the best option for each blank.


> The recent attention to questions of inequality, **(1)** by both political developments and academic research, has produced a body of work whose policy implications remain contested. Researchers **(2)** that distributive considerations should be central to evaluating economic policy, not peripheral. **(3)** earlier generations of economists treated distribution as a matter to be addressed after growth, the post-2010 literature treats them as inseparable concerns, **(4)** of which must be addressed jointly for policy to succeed.


Options:


- (1) A) provoked B) provokes C) provoking D) had provoked
- (2) A) argue B) argues C) arguing D) which argue
- (3) A) Because B) When C) Whereas D) Since
- (4) A) both B) all C) most D) some


Hint
Blank 1 is a modifier slot; blanks 2-4 are operative grammar discriminations.


**Answer:**


- **(1) A) provoked.** Past-participle modifier of *attention*. Option B is finite and disrupts the sentence's main verb structure. Option C (provoking) would imply *attention* is the agent. Option D (had provoked) is finite past perfect with no anchor.
- **(2) A) argue.** Finite verb of the main clause. The zero-`that` object clause follows: *Researchers argue [that] distributive considerations should be central ...*. Option B (argues) is singular and disagrees with *Researchers*. Option C (arguing) is a present participle and would leave the sentence without a main verb. Option D (which argue) would require a comma and a different sentence structure.
- **(3) C) Whereas.** Sets up contrast between earlier and post-2010 treatments. Option A (Because) is causal. Option B (When) is temporal but does not deliver the contrast clearly. Option D (Since) overlaps with *Because* and *When* but does not capture contrast.
- **(4) A) both.** Selects from the two-element set (distribution + growth) presented as *inseparable concerns*. Option B (all) requires three or more elements. Option C (most) requires more than two. Option D (some) is unspecified.


**Kaoyan Examiner's Trap:** Blank 2 is the zero-`that` discrimination disguised as a verb-form question. A candidate who does not internalize zero-`that` may try to make *arguing* work as a participial modifier, which produces a sentence with no main verb. The clause-boundary diagnostic catches the trap.


**Q8.** **Translation question (英语一 style, 40 words).** Translate into Chinese.


> The recognition among policymakers that economic statistics, while indispensable to evidence-based decision-making, fail to capture aspects of well-being that matter substantially to citizens has prompted renewed interest in alternative indicators of social progress.


Hint
The appositive `that`-clause modifying *recognition* is the largest structural element. Inside it, the concessive *while indispensable to evidence-based decision-making* and the relative *that matter substantially to citizens* both add layers.


**Answer:**


Reference translation:


> 政策制定者中的一种认识，即经济统计数据虽然对基于证据的决策不可或缺，却未能反映那些对公民具有重大意义的福祉方面，已经引发了对替代社会进步指标的重新关注。


评分点 likely tested:


1. **The recognition among policymakers that economic statistics ... fail to capture aspects of well-being** rendered with the appositive `that`-clause unfolded with *即*: *政策制定者中的一种认识，即经济统计数据...未能反映...福祉方面*.
2. **while indispensable to evidence-based decision-making** rendered as a concessive: *虽然对基于证据的决策不可或缺*.
3. **that matter substantially to citizens** rendered as the relative on *aspects of well-being*: *对公民具有重大意义的...方面*.
4. **has prompted renewed interest in alternative indicators of social progress** rendered as the main verb and object: *已经引发了对替代社会进步指标的重新关注*.


**Kaoyan Examiner's Trap:** The appositive `that`-clause is the highest-value 评分点 here. Candidates who treat the `that`-clause as a relative on *recognition* (producing *未能反映...福祉方面的认识*) lose 评分点 1. The disambiguating *即* (or split-into-two-sentences) is the safe move.


**Q9.** **Writing prompt.** Write 3 sentences about the impact of social media on political discourse. Each sentence should contain at least one subordinate clause (relative, adverbial, or noun). Label each subordinate clause.


Hint
Build subordination deliberately; do not rely on coordination alone.


**Answer:**


**Sample band-4 response**:


> The patterns of political engagement *that have emerged on social media platforms over the past decade* differ in significant ways from the patterns *that traditional media studies had documented*.
> *Relative clause 1: that have emerged on social media platforms over the past decade (modifies patterns). Relative clause 2: that traditional media studies had documented (modifies patterns).*


> *Although the empirical evidence on long-term effects remains contested*, the short-term consequences for political fragmentation are now well established.
> *Adverbial clause: Although the empirical evidence on long-term effects remains contested (concessive).*


> Researchers studying online political discourse have begun to argue *that the dynamics of attention on these platforms systematically favor emotionally engaging content over substantive analysis*.
> *Noun clause: that the dynamics of attention on these platforms systematically favor emotionally engaging content over substantive analysis (object of argue).*


**Sample band-2 response** (for contrast):


> Social media has changed political discourse. Many people get news online now. This causes problems.


Three short SVO sentences, no subordinate clauses, no clause variety. Content is generic; language scores band 2.


**Kaoyan Examiner's Trap:** Writers who avoid subordinate clauses cap their language scores in band 2. Productive use of relative, adverbial, and noun clauses is the simplest path to band 3 and band 4, but it requires deliberate practice.


### Reflection


**Q10.** Why does academic English use zero-`that` and zero-relativizer constructions, given that the overt forms are also grammatical? What does this register choice tell you about how academic writers think about reader effort?


Hint
Consider both writer-side and reader-side preferences.


**Answer:** The zero forms are slightly more compact and slightly more idiomatic in semi-formal academic English. Writers choose them when the omission does not produce ambiguity, partly to avoid a string of *that* tokens that can make prose feel clogged, partly because educated readers process the zero-`that` and zero-relativizer constructions fluently and would find the overt forms slightly stilted in many contexts.


The implication for a Chinese reader: zero forms are not signals of carelessness or informality; they are register-appropriate choices that compact educated readers expect to parse fluently. Internalizing zero-`that` and zero-relativizer recognition is therefore essential to reading academic English at native speed.


**Kaoyan Examiner's Trap:** Candidates who treat zero forms as exotic or rare miss them in Reading and stumble on them in Use of English (where a blank may sit in a slot whose grammatical role depends on whether a zero form is present). Recognition needs to be automatic, not rare-pattern-recall.


## 📈 Where our sentence is now


Our anchor sentence, which acquired modifier branches in Chapter 4, now acquires a full subordinate clause in Chapter 5. The two principal variants after this chapter:


> **AI, which has been developed over decades of academic and industrial research, is changing the world.**


A non-restrictive relative clause has been attached to the head noun *AI*, with its own subject and finite verb (*has been developed*). The skeleton is unchanged: subject + verb + object. The relative clause provides historical context, set off with commas in the non-restrictive frame of Section 4.1.


> **The claim that AI is changing the world is now widely accepted.**


A different structural transformation: the subject has become *The claim that AI is changing the world*, where the original anchor sentence has been embedded as an appositive `that`-clause modifying *the claim*. This is the appositive vs relative distinction of Pain Point #2: the `that`-clause names the content of *the claim*, not a property of any antecedent. The verb of the new main clause is *is accepted*.


The sentence has grown from 5 words to roughly 18 words across the two variants. The growth continues to follow the principle: each chapter's grammar contribution attaches another structural element while preserving the recognizable skeleton.


## 🎯 What the Kaoyan Examiner Tests


**Use of English:** Tests clause-boundary recognition through verb-form blanks and connective-choice blanks. A blank that requires a participial-modifier vs finite-verb discrimination depends on correctly parsing the surrounding clause structure. Distractor logic exploits candidates who misidentify clause boundaries.


**Reading Section A:** Tests clause-map construction across the long sentences (60+ words) that anchor each passage. Detail questions depend on correctly identifying which clause makes which assertion; inference questions depend on correctly tracing the embedding structure that delivers attribution. Misparsing one clause boundary in a 70-word sentence typically costs one question.


**Translation:** Tests clause-preservation in Chinese rendering. 评分点 cluster around (a) correctly identifying every subordinate clause in the source, (b) rendering each clause in Chinese with the appropriate structural transformation (often a split into multiple Chinese sentences for clarity), and (c) preserving the logical relationships among clauses through Chinese cohesion devices.


**Writing:** Tests productive use of subordinate clauses. Band-4 writing deploys relative, adverbial, and noun clauses to add complexity and precision; band-2 writing relies on coordination and short independent sentences. Productive clause-construction is a high-leverage path to higher writing bands.


---

© Socratopia — socratopia.app← PreviousPeeling Modifiers — Adjective Clauses, Participle Phrases, Prepositional ChainsNext →Reduced Forms — When Clauses Hide in Plain Sight•*The anchor sentence just grew a non-restrictive relative — AI, which has been developed over decades..., is changing the world. Want to draw its clause map together and watch the embedding take shape?

Download FreeSocratopia · No reading required · No language barrier