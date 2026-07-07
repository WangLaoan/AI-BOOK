# Chapter 5: Mathematical Writing — Clarity, Precision, and Style


For the last four chapters we have built the logical machinery of proof: statements, connectives, quantifiers, and the asymmetry between proof and disproof. Now we pause for a chapter that is mostly about style.


This is not a detour. A proof that cannot be read is not a proof. Mathematicians care about style because a chain of correct reasoning is useless if the next person cannot follow it. Just as a program must be correct *and* readable, a proof must be logically valid *and* communicable. In this chapter we lay out the principles of mathematical writing that will carry us through the rest of the book.


Treat this chapter as a reference. You will return to it again and again as you write.


## 5.1 The Stranger Test


The golden principle of mathematical writing is the **stranger test**:


> *Would a careful stranger — someone intelligent but unfamiliar with this problem, this proof, and you — be able to read your proof and verify each step independently?*


The stranger is not a skeptic, a grader, or an enemy. They are a patient, thoughtful reader who is willing to think but not willing to *guess*. They will follow your argument if you give them every link; they will stop if any link is missing.


Almost every rule below is a consequence of the stranger test.


## 5.2 Define All Variables Before Using Them


Every variable in a proof must be introduced — given a name, a type, and a scope — before it appears in the argument. This is not a formality; it is the reader's only way to know what you mean.


### Good and Bad Examples


**Bad.**


> Proof. We have $a = 2k$


The stranger reads this and immediately stops. Where did $a$
**Good.**


> Proof. Suppose $a$


Now the stranger knows: $a$
### Rules of Variable Introduction


1. **Universal variables** are introduced with phrases like "let $n$
**Existential variables** are introduced with phrases like "there exists an integer $k$
**Free variables** — variables whose meaning is determined by context — should be rare in a proof. If you find yourself writing a variable whose role you cannot explain in a single sentence, rewrite.


## 5.3 Use Definitions Verbatim


When a proof uses a term like "even" or "prime," it must use the *exact* definition of that term, not a rough paraphrase.


### Bad


> We want to show $n^2$


This is hand-wavy. What does "because" mean? The reader has no way to check the reasoning except to accept the claim on faith.


### Good


> We want to show $n^2$


Every step is traceable to a definition or a previous result. A stranger can check each line.


### Definitions Are the Ground Floor


You cannot prove that an integer is even without appealing to the definition of even. The definition is the ground floor of the argument — the place where the proof touches the actual mathematics. When in doubt, unpack. A proof that unpacks too much is slightly tedious to read; a proof that unpacks too little is unreadable.


## 5.4 Structure Your Proof


A proof should have a visible structure — a beginning, a middle, and an end.


### Opening: State What You're Proving


Begin with the claim, in precise form.


> **Claim.** If $n$


### Middle: The Argument


Conduct the argument with clear transitions. Use phrases like:


### End: Signal Completion


End with some marker that the proof is done. The traditional markers are **$\blacksquare$ (a solid square), **$\square$ (an open square), or **QED** (from the Latin *quod erat demonstrandum*, "which was to be shown").


In this book we use $\blacksquare$
## 5.5 Four Common Beginner Errors


Let us enumerate the four errors that most often appear in beginner proofs, with examples of each.


### Error 1: Undefined Variables


**Bad.** "Let $n = 2k$
What are $n$
**Good.** "Since $n$
Now we know where $n$
### Error 2: Missing Quantifiers


**Bad.** "$x^2 \geq 0$
For what $x$
**Good.** "For every real number $x$
### Error 3: Skipping Steps


**Bad.** "Since $a^2 = 2b^2$
This skips a crucial step: $a^2 = 2b^2$
**Good.** "Since $a^2 = 2b^2$
(Of course, until Chapter 7, we cannot actually use that lemma — which is *why* the proof of $\sqrt 2$'s irrationality is deferred. The habit of naming every step, including missing ones, is what allows you to notice when a step is missing.)