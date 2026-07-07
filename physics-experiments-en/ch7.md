# Chapter 7: Faraday and Electromagnetic Induction (1831)


A bookbinder's apprentice, fourteen years old, in 1805 London, opens the third volume of an *Encyclopaedia Britannica* he is rebinding for a customer. The article that catches him is "Electricity," by James Tytler — sixty-eight pages of careful prose, with diagrams of Leyden jars, electric eels, and the recently discovered voltaic pile. The apprentice's hands are stained black from leather dye. His name, on the front of the bound notebook he carries everywhere, is Michael Faraday.


Twenty-six years later, on 29 August 1831, in a small basement laboratory beneath the Royal Institution on Albemarle Street, the same man — now thirty-nine, broad-shouldered, with the rough hands of someone who has spent his life doing physical work — bends over a wooden table watching a galvanometer needle. The galvanometer is a multi-turn coil wrapped around a small magnetic compass, the kind Schweigger had developed eleven years earlier (Chapter 6). The instrument is connected by long wires to one of two coils of insulated copper wire wound around a soft iron ring on the table.


The iron ring is about six inches in diameter, with a square cross-section. Two coils are wound on it: one on the left side (call it coil A), the other on the right (coil B). Coil A consists of three lengths of insulated copper wire, each about 24 feet long, wound side by side around the iron, with thread woven between them as a primitive insulator. Coil B is similar but with two lengths of wire.


Coil A is connected to a battery (a voltaic-pile-type Daniell cell) through a switch. Coil B is connected to the galvanometer.


Faraday closes the switch.


For a fraction of a second, the galvanometer needle swings sharply. Then it returns to zero, even though the current in coil A continues to flow. The needle is at rest, despite the steady current in the primary coil.


He opens the switch.


The galvanometer needle swings sharply, in the *opposite* direction, then returns to zero.


He closes the switch again. The needle swings as before. He opens it. The needle swings the other way.


He has just discovered electromagnetic induction. Steady currents do not produce currents in nearby coils. *Changes* in current produce them. The instantaneous deflection at switch-on, and the instantaneous deflection of opposite sign at switch-off, are the signatures of induction. The phenomenon Faraday is observing is the relation that, with Maxwell's mathematical formulation thirty years later, will become $\varepsilon = -d\Phi_B/dt$
He writes in his notebook: "Made many experiments on the induction of currents from currents…" The notebook entry, dated 29 August 1831, is the founding moment of modern electric power generation. Within a few months he will demonstrate induction in many different geometries: a magnet plunging into a coil; a coil moving toward a magnet; a wire moving across a magnetic field; a disk rotating between magnet poles. By the end of 1831 he will have a working understanding of the geometry and the dependence on rate of change.


By 1832 he will publish in *Philosophical Transactions* the *Experimental Researches in Electricity*, his first paper on the topic. By 1845 he will have completed eleven volumes of bound notebook entries describing thousands of experiments. The corpus is one of the most extensive personal experimental records in the history of science.


Within fifty years of Faraday's discovery, the practical dynamo (Werner von Siemens in 1866), the alternator (Hippolyte Pixii in 1832, refined by many), the transformer (Lucien Gaulard and John Dixon Gibbs in 1882, refined by William Stanley in 1885), and the modern alternating-current power grid (Tesla and Westinghouse in the 1880s-1890s) will be in operation. The reverberation of Faraday's iron ring is direct: every electric power station, every transformer on every utility pole, every wireless charger, every induction stove descends from it.


This chapter is about how a self-taught experimenter who could barely read mathematics, in a basement laboratory at the Royal Institution, discovered the phenomenon that powers the modern world. We rebuild the apparatus, derive Faraday's law of induction, follow the path from Ørsted (1820) to Faraday (1831) to the conceptual completion of electromagnetism, and end with the explosion of nineteenth-century electrical industry that turned a basement experiment into the electric grid.


## 7.1 The man, before the iron ring


Michael Faraday was born on 22 September 1791 in Newington Butts, a working-class south London neighborhood. His father, James Faraday, was a journeyman blacksmith; his mother, Margaret Hastwell, was the daughter of a Yorkshire farmer. The family was poor. Michael was the third of four children; one sister died in childhood. The family was Sandemanian, a small Christian sect descended from the Glasites, with a doctrine emphasizing literal biblical interpretation, communal property within the sect, and quiet pious conduct. Sandemanianism shaped Faraday's whole life: he attended the Sandemanian chapel at Paul's Alley every Sunday, took on roles of increasing leadership in the chapel, and eventually became an Elder. The community was small (perhaps 100-150 members in London), close-knit, and morally demanding. Faraday's religious commitments were as central to his identity as his science.


His formal education was minimal. He attended a local "common day school" for a few years, learning basic reading, writing, and arithmetic. The curriculum did not include algebra, let alone calculus. By age 13 he was apprenticed to a French émigré bookbinder named George Riebau on Blandford Street, near Marylebone, with a seven-year indenture beginning in 1805.


The apprenticeship would prove to be the most consequential education Faraday ever received, in an unusual way. Riebau was a lenient master who allowed his apprentices to read the books they were binding. Faraday read voraciously: the *Encyclopaedia Britannica* (whose article on electricity, by James Tytler, was his first introduction to the subject), Jane Marcet's *Conversations on Chemistry* (a popular book aimed at women learners, which gave Faraday his first systematic chemistry education), Isaac Watts's *The Improvement of the Mind* (a self-improvement guide that emphasized note-taking and disciplined reading), and many others. He took notes obsessively, in a small notebook he carried everywhere.


By 1810 Faraday was attending evening lectures at the City Philosophical Society, a working-class self-education group, where he heard chemistry and physics lectures by middle-class teachers and amateur scientists. He took detailed notes, then bound them in custom volumes. He also began doing simple chemistry experiments at home, with apparatus he assembled from common materials.


The decisive break came in 1812. A bookbinder's customer, William Dance, gave Faraday tickets to four lectures by Sir Humphry Davy at the Royal Institution. Davy was the most celebrated chemist in England, the discoverer of sodium, potassium, calcium, magnesium, barium, and boron, and a public figure of considerable charisma. Faraday attended the lectures, took meticulous notes, bound the notes into a 386-page volume, and sent the volume to Davy with a request for a position as Davy's assistant.


Davy received the bound notes, was impressed, but had no opening. He wrote back politely, suggested that Faraday continue his bookbinding apprenticeship, and noted that he would keep Faraday's name in mind. A few months later, Davy's laboratory assistant, William Payne, was dismissed for fighting with another assistant. Davy hired Faraday to replace him. Faraday started work at the Royal Institution on 1 March 1813. He was 21.


His duties were menial at first: cleaning instruments, preparing solutions, assisting with demonstrations. Within a year he was given more substantial work. From 1813-1815 he accompanied Davy on a European tour, where Davy met major Continental scientists (Volta, Ampère, Cuvier, Gay-Lussac) and Faraday observed their laboratory practices firsthand. Davy's wife treated Faraday as a servant, which created tensions, but Faraday endured the slight in order to gain access to the European scientific community.


In 1815 Faraday returned to the Royal Institution as Superintendent of the House and Laboratory Assistant. He never left. For the next fifty-two years (until his death in 1867), he worked in the Royal Institution's basement laboratory, eventually becoming Director of the Laboratory (1825), Fullerian Professor of Chemistry (1833), and one of the most celebrated scientists in Britain.


His scientific output is enormous. Some highlights:


1. **Chemistry (1820s).** He liquefied chlorine and several other gases, discovered benzene (1825), invented the modern stainless-steel formula (an alloy of iron and chromium that does not rust), and produced the first quantitative work on electrolysis.


2. **Electromagnetic rotation (1821).** Using Ørsted's 1820 discovery, Faraday built the first device that converted electrical energy to continuous mechanical motion: a wire suspended in mercury, connected to a battery, which rotated continuously around a fixed magnet. This was the world's first electric motor.


3. **Electromagnetic induction (1831).** The subject of this chapter.


4. **Laws of electrolysis (1833).** Faraday quantified the relationship between electric charge and chemical change, deriving the laws that bear his name and the constant (the *Faraday*) that converts moles to coulombs.


5. **Electromagnetic field concept (1830s-1840s).** Faraday developed the idea that electric and magnetic effects propagate through space via "lines of force" (later called field lines), filling all of space rather than acting at a distance. This was a conceptual breakthrough that Maxwell would mathematicize in the 1860s.


6. **Faraday effect (1845).** Faraday demonstrated that a strong magnetic field rotates the polarization of light passing through a transparent material. This was the first experimental connection between electromagnetism and light, predating Maxwell's identification of light as an electromagnetic wave by 16 years.


7. **Diamagnetism (1845).** Faraday discovered that all materials, not just iron-group metals, respond to magnetic fields, just very weakly. Diamagnetic materials (water, glass, copper) are weakly repelled by magnets; paramagnetic materials are weakly attracted; ferromagnetic materials (iron, nickel, cobalt) are strongly attracted.


His mathematical skills, throughout his career, were minimal. He could do arithmetic and basic geometry. He could not do calculus, did not know vector analysis, and could not have followed a derivation involving Lagrangian mechanics. His insights into electromagnetism were *geometric*: he visualized field lines, drew them in his notebooks, and inferred their behavior from experiment. Maxwell, when he came to formulate the field equations in the 1860s, did so by translating Faraday's geometric pictures into algebraic equations. Faraday himself never adopted the algebraic formulation; he continued, until his death, to think in pictures.


This is, in some ways, a striking limitation. Faraday could not solve a textbook problem in modern electromagnetism. He never published an equation in his life; his papers are entirely descriptive prose, with diagrams of field lines and apparatus. But the limitation is also a strength. Because he could not rely on mathematical formalism, he had to develop a deep physical intuition for what was happening in the apparatus. His geometric pictures of electromagnetic fields are, even now, the way most students first learn electromagnetism: field lines, flux, the right-hand rule. The mathematics came later.


By 1831 Faraday had been working on electromagnetic problems for ten years. He had built the first electric motor (1821), studied electrolysis, and absorbed the cascading developments after Ørsted's 1820 discovery (Chapter 6). He had a hunch, going back at least to the mid-1820s, that the converse of Ørsted's effect must exist: if currents produce magnetic fields, then magnetic fields should somehow produce currents.


The hunch took ten years to confirm.


## 7.2 The question and the prevailing wisdom


By 1831, the state of electromagnetic knowledge was:


**Established (after Ørsted and Ampère).** A current in a wire produces a magnetic field circulating around the wire. Two parallel wires carrying current attract or repel each other. A current loop is equivalent (in magnetic terms) to a small bar magnet. Permanent magnets behave (Ampère argued) as if they contain microscopic circulating currents. The Biot-Savart law and Ampère's law quantify the geometry.


**Conjectured but not yet observed.** The converse: that magnetic fields, somehow, should produce currents. By symmetry arguments (which Faraday made explicit in his correspondence and notebooks), if currents → magnetism, then magnetism → currents seems plausible. By Naturphilosophie-like commitments to the unity of electrical and magnetic phenomena, the converse should exist.


**Tested but not yet found.** Several experimenters between 1820 and 1831 had looked for converse effects and not found them. Ampère himself had tried: a current loop near a coil should, by the symmetry of attraction and repulsion, induce some current in the coil. Ampère found nothing. Other Continental experimenters tried similar setups. Nothing.


The reason for the failures is what Faraday discovered: a *steady* magnetic field does not induce a current. Only a *changing* magnetic flux induces a current. Earlier experimenters had been looking in the wrong direction; they had set up steady-current configurations (current loops near coils, magnets near coils) and looked for steady induced currents. None existed.


Faraday's conceptual breakthrough was to realize that the *change* mattered. A current that was just turned on, or a magnet that was just moved closer, briefly induced a current in a nearby coil. A static configuration (steady current in one coil, magnet at fixed distance) induced nothing.


This is the breakthrough the iron-ring apparatus reveals. With coil A connected to a battery through a switch, and coil B connected to a galvanometer, the only galvanometer deflections are at switch-on and switch-off. In between, with a steady current in coil A, the galvanometer reads zero. The deflections at switch-on and switch-off are the *transients*: the moments when the current in coil A is changing.


Once Faraday saw the transient behavior, he could interpret all his earlier failed experiments. Ampère's setup with two steady current loops did not work because both currents were steady. Faraday's earlier experiments with magnets at fixed positions near coils did not work because nothing was changing. Only changes induce currents.


By the end of August 1831, Faraday had run dozens of experiments confirming the change-rule. By the end of November 1831, he had presented the results to the Royal Society and to Parliament. The discovery was three months from notebook entry to public announcement.


## 7.3 The apparatus


The 29 August 1831 apparatus is one of the most consequential objects in the history of physics. Let us walk around it.


### The iron ring


The ring is a torus of soft iron, approximately 6 inches in outer diameter, with a square cross-section about 7/8 inch on a side. It was forged from a piece of bar iron, hammered into a ring shape, and welded closed. The iron is "soft": low-carbon, easily magnetized, with low magnetic remanence (the ring does not retain magnetism after the magnetizing field is removed).


The iron ring serves a specific purpose in the experiment. Iron has a very high magnetic permeability (about 1000 times greater than vacuum), meaning that magnetic field lines concentrate inside the iron rather than spreading through the surrounding air. When a current in coil A produces a magnetic field, the field lines pass preferentially through the iron ring (because that is the path of low magnetic resistance, like water flowing in a pipe instead of through soil), threading through coil B as well. Without the iron ring, the field lines from coil A would spread broadly through space, only a small fraction of them threading through coil B; with the iron ring, almost all the field lines that pass through coil A also pass through coil B.


The result: the iron ring *concentrates* and *guides* the magnetic flux from coil A to coil B, dramatically increasing the induced current. This is the principle of the *core* in transformers and inductors: a magnetic material guides magnetic flux from one winding to another with minimal loss.


### Coil A (primary)


On one side of the iron ring, Faraday wound three lengths of insulated copper wire, each about 24 feet long. The total length of wire on coil A is roughly 72 feet. The wires were wound around the iron, with cotton thread or paper between them as primitive insulation.


In modern terms, Coil A has approximately 70-90 turns (depending on how tightly the wire was wound). It is connected to a battery through a switch, producing the *primary current*.


### Coil B (secondary)


On the opposite side of the iron ring, Faraday wound two lengths of insulated copper wire, each about 24 feet long. Total wire length: 48 feet. Approximately 50-60 turns.


Coil B is connected to a galvanometer (the multiplier-coil galvanometer descended from Schweigger's 1820 instrument, much more sensitive than a simple compass needle). The galvanometer is some distance from the iron ring, connected by long wires.


### The battery


Faraday's battery in 1831 was a Daniell cell or a similar wet cell, the successor to the voltaic pile. The Daniell cell (invented by John Daniell in 1836, but precursors were available earlier) used zinc-amalgam in dilute sulfuric acid as the negative electrode, and copper in copper sulfate as the positive electrode, separated by a porous barrier. Such cells produced a steadier and more reliable voltage than the original Volta pile, with less dramatic drift over time.


A typical lab battery in 1831 might have been a stack of 4-10 such cells, producing 4-10 volts.


### The switch


The switch was a simple mechanical contact: a piece of wire that could be brought into or out of contact with another wire to complete or break the circuit. Faraday had to operate this switch by hand, which limited him to opening and closing the circuit at moderate rates (perhaps a few times per second at most).


### The galvanometer


The galvanometer was the crucial detector. Without an instrument sensitive enough to detect transient currents lasting fractions of a second, Faraday's induction effect would have been invisible. The Schweigger-type galvanometer (multi-turn coil wrapped around a compass needle, with a long pointer or mirror-reflected light beam to read out the deflection) could detect currents as small as 10⁻⁷ amperes.


For the iron-ring experiment, the induced current in coil B (during a switch transient lasting perhaps 0.1 seconds) was on the order of 10⁻⁴ to 10⁻³ amperes, well within the galvanometer's range.


### The procedure


A complete measurement cycle:


1. Galvanometer at rest, switch open, no current in coil A.
2. Close the switch. Current begins to flow in coil A; the magnetic flux through the iron ring rises rapidly from zero to its steady-state value. During this rise (perhaps 50-100 milliseconds), an induced current flows in coil B, deflecting the galvanometer.
3. Steady state: current flows in coil A; magnetic flux through the iron ring is constant; no induced current in coil B; galvanometer at rest.
4. Open the switch. Current in coil A drops rapidly to zero; magnetic flux through the iron ring collapses; an induced current flows in coil B in the opposite direction, deflecting the galvanometer the other way.
5. After the transient, no current in coil A or coil B; galvanometer at rest.


The two transients (at switch-on and switch-off) are the signatures of induction. The polarity of the deflection is opposite for the two transients, because the rate of change of flux has opposite signs.


Faraday in his notebook entries describes "throws" of the galvanometer (sharp deflections) at switch-on and switch-off, with no deflection in between. He varies the geometry (number of turns, distance, iron core vs no iron core, single coil vs double coil) and observes which configurations produce stronger throws.


### Common Misconception


A student doing problems on Faraday's law for the first time will, almost without exception, make this mistake: they will use the value of $\Phi_B$
For example: a coil with 50 turns, area 0.01 m², in a field of 0.20 T. A student will write "the flux is $NBA = 50 \times 0.20 \times 0.01 = 0.10$
The conceptual root of the mistake: students often think of "induced EMF" as a property of the *configuration* (a coil in a field), when it is in fact a property of the *transition* (a coil's flux changing). This is exactly what surprised Faraday in 1831 and what surprises every modern student doing their first Faraday problem set: the steady-state coil-in-field has no EMF at all. Only the moment of change does.


A second related misconception: induction is sometimes taught as if it requires *moving magnets*. In Faraday's iron-ring apparatus, nothing moves. Both coils are stationary; the magnetic field changes only because the *current* in coil A changes when the switch opens or closes. Modern formulations of Faraday's law cover both the moving-magnet case and the changing-current case under one general principle: any change in magnetic flux through a loop induces an EMF, regardless of the cause of the change. The companion can probe the student with: "What if I keep the magnet still but change its strength somehow? Does the EMF still appear?" The answer is yes — that's exactly Faraday's iron-ring case, where the magnet is "kept still" (it's an electromagnet inside coil A) but its strength is changed (by switching the current).


### Definition: Magnetic flux


The **magnetic flux** $\Phi_B$ and a flat surface of area $\vec{A}$