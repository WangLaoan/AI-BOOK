# Chapter 6: Direct Proof


Part 1 is complete. We have the grammar of mathematical statements (propositional logic), the language of quantifiers, the rules of negation and disproof, and the style of clean mathematical writing. Now we begin Part 2, where the real work starts. We will learn — one by one — the core techniques for *proving* universal claims. Direct proof is the first, the simplest, and the one that underlies all the others.


A direct proof establishes "if $P$
Yet "just a march" is harder than it sounds. The craft of direct proof — knowing what to unpack, when to substitute, how to manipulate, and when to recognize that you've reached the goal — takes practice. This chapter gives that practice, and, along the way, advances Thread C and foreshadows Thread B's Chapter 8 climax.


## 6.1 The Structure of a Direct Proof


Here is the template.


> **To prove "if $P$


> 1. Assume $P$
> Through a sequence of valid logical steps (each justified by a definition, a previously proved result, a hypothesis, or a logical rule), deduce $Q$
> Conclude.


This template is the *skeleton* of every direct proof. The flesh is in steps 1 and 2 — how precisely you assume $P$
### The Unpack → Compute → Repack Pattern


Most direct proofs have a three-beat internal rhythm:


1. **Unpack** the hypothesis. Translate $P$
2. **Compute** or manipulate. Use the unpacked content to derive something algebraically. This is where the "work" of the proof happens: equations, substitutions, factorizations.


3. **Repack** into the conclusion. Show that what you've computed matches the definition of the thing you want to prove. For example, if you've derived "$n^2 = 2(2k^2)$


Every proof we've written so far in this book follows this pattern, and most direct proofs you'll ever write will. The pattern becomes so automatic that experienced mathematicians barely notice it. But until it *is* automatic, name it explicitly as you go.


## 6.2 The First Worked Example


**Claim.** For every integer $n$
### Scratch Work


What's the hypothesis? $n$
What's the goal? $n^3$
Compute: $n^3 = (2k)^3 = 8k^3 = 2(4k^3)$
Is $4k^3$
### Formal Proof


Let $n$
$n^3 = (2k)^3 = 8k^3 = 2(4k^3).$, which takes us out of the integers in general.) Direct proof is an awkward fit.