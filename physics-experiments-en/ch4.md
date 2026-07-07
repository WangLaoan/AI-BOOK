# Chapter 4: Cavendish and the Torsion Balance (1798)


Henry Cavendish was, by the time he died in 1810, one of the wealthiest men of science in England. He never used the wealth for personal pleasure. He lived in a series of moderate houses, ate the same dinner every day (mutton), and communicated with his servants by notes left on a hall table. When two female servants accidentally encountered him on a staircase, he ordered a back staircase built so it would not happen again. He published almost nothing of what he discovered, leaving Ohm's law, the inverse-square electrostatic force, the composition of water, Henry's gas-solubility law, and dozens of other foundational results in his notebooks for Maxwell to find sixty years later.


What he did publish, in 1798 in *Philosophical Transactions of the Royal Society*, was sixty pages of meticulous experimental physics on a single question: how much does the Earth weigh? The answer he gave — 5.48 ± 0.04 times the density of water — is within 0.6% of the modern value. He weighed the Earth, in the most literal sense, with a wooden rod and a thin silver wire, in a darkened room he watched from outside the door so that his own body heat would not corrupt the apparatus.


In a thirty-foot darkened room on the upper floor of his house at Clapham Common, on a cold morning in late October 1797, the old man stands outside a heavy wooden door, peering through one of two small holes drilled into its panels. He is sixty-six years old, almost completely silent, dressed in a faded violet coat of antique cut. The door he stands behind seals off the room from his own body heat: any draft from his presence would corrupt the experiment. His name is Henry Cavendish.


Through the left hole he aims a small telescope. Through the right hole, light from an oil lamp on his side of the door falls on a graduated ivory scale fixed inside the room, ten feet from the apparatus. The light reflects off a tiny mirror attached to the apparatus and returns through the right hole, where the telescope, slightly off-axis from the lamp, picks up the reflected ray.


The arrangement is a *light lever*: a mirror swings through a tiny angle, and the reflected light beam, by simple optics, swings through twice that angle. Read against the ivory scale at ten feet, a 0.1° rotation of the mirror produces a sensible movement of the light spot. The light lever is, as far as we know, the first widely-used implementation of this technique, invented by John Michell in the 1780s and refined by Cavendish for this experiment.


Inside the sealed room, six feet behind the door, a mahogany case houses the heart of the apparatus: a slender wooden rod, six feet long, suspended horizontally from the ceiling of the case by a thin silver wire. At each end of the rod hangs a lead ball, two inches in diameter, weighing about 1.6 pounds (0.73 kg). On a separate, pivoting frame, two enormous lead spheres, each twelve inches in diameter and weighing about 348 pounds (158 kg), can be brought close to the small balls.


When the large spheres are positioned next to the small ones, gravity attracts the small balls toward the large spheres. The horizontal rod begins to rotate. The silver wire resists the rotation through a tiny restoring torque proportional to the angle of twist. The rod settles into a new equilibrium position, twisted away from its original orientation by a few minutes of arc.


Cavendish is timing it. He has begun an oscillation: the rod, set in motion by the gravitational pull of the lead spheres, swings about the new equilibrium with a period of about seven minutes per oscillation. He watches the swing, marks the period against a clock, and reads the equilibrium angle off the ivory scale through the telescope.


Over the next eleven months he will perform 17 measurements, each a multi-day operation involving alternations of the large spheres' positions, careful damping of stray motion, and weeks of patient waiting between measurements. From the period of oscillation he will calibrate the wire's torsion constant. From the equilibrium angle he will compute the gravitational torque. From the torque, the geometry, and Newton's law of gravitation, he will compute the density of the Earth.


His result, published in *Philosophical Transactions of the Royal Society* in 1798: Earth's mean density is 5.48 ± 0.04 times the density of water. The modern value: 5.514 g/cm³, or 5.514 times the density of water. He was right within 0.6 percent.


He did not, in his paper, report a value for what we now call the gravitational constant $G$
This chapter is about how a man with a 30-foot darkened laboratory in Clapham, a 6-foot wooden rod, a silver wire, four lead balls, and the patience to observe gravitational attractions of about 0.0001 newton at distances of nine inches measured the density of the Earth, in 1797, with an apparatus you could carry in a wheelbarrow and an analysis you could do with paper, a quill, and arithmetic. We will rebuild the apparatus, derive the torque equation, follow the eleven months of measurements, and confront the question of what Cavendish actually measured (Earth's density) versus what he is popularly credited with (the gravitational constant). We end with the modern descendants: Eötvös experiments, the modern value of $G$
## 4.1 The man, before the wire


Henry Cavendish was born on 10 October 1731 in Nice, France, where his English mother, Lady Anne Grey, had been sent for her health. She died of complications from his birth or shortly thereafter; he was raised by his father, Lord Charles Cavendish, who was a serious natural philosopher in his own right and a wealthy aristocrat with extensive landholdings. The Cavendish family was related to the Dukes of Devonshire, the Dukes of Newcastle, and most of the Whig political establishment of eighteenth-century England.


Henry's father held a hereditary seat in the House of Lords, did experimental work on barometers and thermometers, and was a Fellow of the Royal Society. Charles Cavendish gave his son an excellent education at home, then sent him to Dr. Newcomb's Academy at Hackney (a school favored by the Whig aristocracy) and afterward to Peterhouse, Cambridge, where Henry attended from 1749 to 1753 without taking a degree (this was not unusual for aristocrats; degrees were for those who needed credentials to earn a living, not for sons of lords).


Henry returned to his father's London house in 1753 and, for the next twenty-eight years, lived there as a son in his father's household, doing experimental work in a private laboratory his father had set up. He had no public position, no university affiliation, no profession. He was wealthy enough that he never needed to work for a living. His father supported him with an allowance of about £500 a year, a comfortable but not lavish sum. (For comparison, Newton's Lucasian Chair in 1670 paid £100; a London surgeon's annual income was about £200; a duke's annual income was £25,000.)


In 1783 his father died, and Henry inherited the family wealth: estates in Derbyshire and Hertfordshire, ground rents in central London, government bonds, and shares in mining ventures. By the time of his own death in 1810 he was, on some estimates, the wealthiest man of science in England, with assets of about £1 million (roughly equivalent to £100 million in modern terms, give or take a few zeros depending on which inflation method you use).


He used essentially none of this wealth for personal pleasure. He lived in a series of houses, never the most expensive available, with only one set of servants. He bought scientific instruments compulsively. He published almost nothing; the bulk of his experimental work, surveyed by James Clerk Maxwell in the 1870s when Maxwell edited Cavendish's manuscripts, was *unpublished* during his lifetime, including:


1. The composition of water (Cavendish showed in 1781 that water is composed of hydrogen and oxygen, though credit went to Lavoisier).
2. Ohm's law (Cavendish discovered the proportionality between current and voltage in the 1770s, fifty years before Ohm).
3. The inverse-square law for electrostatic force (Cavendish established this experimentally in the 1770s, before Coulomb).
4. Henry's law for gas solubility (Cavendish discovered this in the 1780s; it was rediscovered by William Henry in 1803).


Cavendish was, in modern terms, the worst possible competitor for priority: he did the work but did not publish it, leaving credit to be claimed by later scientists who did publish.


His personal habits were extreme. He spoke as little as possible, in a high thin voice. He communicated with his servants by notes left on a hall table. When two female servants accidentally encountered him on a staircase, he ordered a back staircase built to prevent recurrence. He ate the same dinner every day (mutton). He attended Royal Society meetings regularly but conversed only with two or three colleagues he knew well. Modern biographical retrodiagnosis has variously suggested autism spectrum disorder, severe social anxiety, and selective mutism; we cannot know.


Two things are clear. First, Cavendish loved experimental physics in a way that bordered on monomaniacal. Second, his social isolation gave him both the time to do extraordinary work and the inability or unwillingness to communicate it widely. The torsion-balance experiment, which we are about to describe, was published in his lifetime only because John Michell (the apparatus's original designer) had died, leaving Cavendish under what he saw as a moral obligation to complete and publish the work.


## 4.2 The question and the prevailing wisdom


By the 1790s Newton's law of universal gravitation had been established for over a century. The law states:


$F = G \frac{M m}{r^2}$