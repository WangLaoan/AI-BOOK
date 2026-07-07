# Chapter 5: The Ideal Gas, and Why It's a Useful Lie


Every calculation in Chapters 1-4 used the ideal gas law PV = nRT. We treated it as exact. It is not. The ideal gas is an idealization that nature follows closely under some conditions (low pressure, high temperature, far from condensation) and badly under others (high pressure, near the critical point, in the dense regime). This chapter examines why the ideal gas law works when it does, when it breaks down, and how to repair it.


The repair we focus on is the van der Waals equation, a one-page correction adequate for most pedagogical purposes. From it emerge the Boyle temperature, the critical point, and the Joule-Thomson coefficient, three deep ideas that the ideal gas cannot describe at all.


This chapter is also where Thread A (the multiple meanings of temperature) gains depth: the Boyle temperature is one specific temperature; the inversion temperature is another; the critical temperature is a third. Each is a property of the gas, not just a parameter.


## 5.1 The Ideal Gas Law and Its Four Assumptions


### Definition: The Ideal Gas


An **ideal gas** is one that satisfies PV = nRT exactly at all temperatures and pressures.


This compact equation hides four physical assumptions about the underlying molecules. They are most clearly stated through the kinetic-molecular theory (which we will only sketch; the rigorous derivation is Vol II):


1. **Point particles**: molecules have negligible volume compared to the container.
2. **No intermolecular forces**: molecules do not attract or repel each other except during brief, instantaneous collisions.
3. **Elastic collisions**: collisions conserve kinetic energy (no energy goes into internal modes such as rotation, vibration, electronic excitation, during a collision).
4. **Mean free path large compared to particle size**: the average distance a molecule travels between collisions is large compared to its own diameter.


When all four hold, PV = nRT is exact and the gas's internal energy depends only on T (Joule's law, established in Ch 2). When any assumption fails, the ideal-gas formulas are approximate.


**When does each assumption fail?**


1. **Point particles**: fails at high pressure (small V, molecules close together). For 1 mol of N₂ at 1 bar and 300 K, V = 24.9 L; each molecule has on average a cube of side 36 Å to itself, much larger than the molecular diameter of ~4 Å. At 100 bar and 300 K, V = 0.249 L; per-molecule volume is now 0.31 nm³ ≈ 7 Å on a side. Still larger than 4 Å, but the volume excluded by molecular size has become a non-negligible fraction of the total. The volume correction (the "b" parameter in van der Waals) addresses this.


2. **No intermolecular forces**: fails at low temperature (slow molecules feel weak attractions during collisions; close to condensation) and at high pressure (close-packed molecules feel both attraction and repulsion). The pressure correction (the "a" parameter in van der Waals) addresses attraction; repulsion is folded into "b."


3. **Elastic collisions**: actually fairly robust for monatomic and small diatomic molecules at moderate T. Fails when internal modes (vibrational, electronic) become accessible at high T or in chemically reactive collisions.


4. **Mean free path large**: fails at very high pressure (molecules collide before they have moved far). Linked to assumption 1.


In summary: the ideal gas is a high-temperature, low-density limit. As T decreases or P increases, deviations grow. Near condensation (low T, moderate P) or near the critical point (high T, high P, specific to each substance), the deviations become dominant.


## 5.2 The Van der Waals Equation


In 1873, Johannes Diderik van der Waals proposed a two-parameter correction to the ideal gas law that captures both molecular-volume and intermolecular-attraction effects. His equation:


### Definition: Van der Waals Equation


$\boxed{\left(P + \frac{a n^2}{V^2}\right)(V - nb) = nRT}$← PreviousThermochemistry — Energy Changes in ReactionsNext →The Second Law — Carnot, Clausius, and What "Spontaneous" Means•*Nitrogen's Boyle temperature comes out at 426 K predicted versus 327 K measured — van der Waals catches that the temperature exists, off by about 30 percent. That's what a useful approximation looks like. On to Carnot.

Download FreeSocratopia · No reading required · No language barrier