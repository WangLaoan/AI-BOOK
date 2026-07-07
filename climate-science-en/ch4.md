# Chapter 4: Why Some Gases Are Greenhouse Gases and Others Aren't


Chapter 3 established that Earth's surface is 33 K warmer than it would be without an atmosphere. This was a calculation about energy balance at the planetary scale, but it left one crucial question unanswered: *which* atmospheric gases cause this warming?


The dominant gases in Earth's atmosphere by far are nitrogen (N₂, about 78%) and oxygen (O₂, about 21%). Together they constitute 99% of dry air. Yet these gases do not produce the greenhouse effect. The greenhouse warming is caused by trace gases — water vapor (H₂O, highly variable), carbon dioxide (CO₂, about 0.042% or 420 parts per million), methane (CH₄, about 1.9 ppm), nitrous oxide (N₂O, about 0.33 ppm), ozone (O₃, variable), and some others in still smaller quantities. How can 99% of the atmosphere be irrelevant, and 1% (or less) do all the work?


The answer lies in molecular physics — specifically, in the vibrational modes of different molecules and their ability to absorb infrared light. This is genuinely quantum mechanics, but the relevant ideas can be explained at high-school-algebra level. Understanding this mechanism is what lets you reason independently about any greenhouse-related claim, rather than trust someone else's conclusion. It is one of the book's central pieces of scientific furniture.


The chapter also engages the most common skeptic-leaning argument about CO₂ specifically: "CO₂ is only 0.04% of the atmosphere — how can something so dilute possibly matter?" Like the "climate has changed before" argument, this has a true premise (CO₂ is indeed a trace gas) but draws an invalid inference. By the end of this chapter, you will see exactly why the inference fails.


## 4.1 Sunlight and Earth-Light Are at Different Wavelengths


Everything that follows rests on one observation: solar radiation and terrestrial radiation are at different wavelengths. The Sun is very hot (about 5,800 K at its surface); Earth is cool (about 288 K at the surface). By the Stefan-Boltzmann radiation laws (and specifically by **Wien's displacement law**, not developed here), the peak of a radiator's emission spectrum is inversely proportional to its absolute temperature. The hotter the object, the shorter the peak wavelength.


- **Sun's emission** peaks in the visible and extends into the near-infrared, with most of the energy between about 0.3 and 3 micrometers.
- **Earth's emission** peaks around 10 micrometers, entirely in the thermal infrared, between about 4 and 100 micrometers.


These two spectra are almost completely non-overlapping. "Sunlight" is shortwave; "Earth-light" is longwave. The atmosphere's behavior at these two ranges of wavelengths is what matters for the greenhouse effect.


### Definition: Shortwave and Longwave Radiation


**Shortwave radiation** (also called solar radiation) is the electromagnetic energy from the Sun, dominated by visible light and near-infrared, with wavelengths roughly 0.3–3 micrometers. **Longwave radiation** (also called thermal infrared or terrestrial radiation) is the electromagnetic energy emitted by objects at Earth's surface temperatures (roughly 250–300 K), in the thermal infrared at wavelengths roughly 4–50 micrometers.


In plain language: sunlight is mostly visible and near-infrared; Earth's own glow is thermal infrared, invisible to the human eye but detectable by infrared cameras and night-vision equipment.


The atmosphere is mostly *transparent* to shortwave — sunlight passes through with modest losses (absorption and scattering). The atmosphere is mostly *not transparent* to longwave — specific wavelength bands are strongly absorbed by certain gases. This asymmetry is the greenhouse effect's essential ingredient.


> *Think about this.* If a planet orbited a much cooler star — say one emitting primarily in the infrared rather than the visible — the asymmetry in this chapter would invert: the star's light would be absorbed by the same gases that absorb Earth's thermal emission, and there would be no "shortwave in, longwave out" separation. What would the greenhouse effect look like on such a planet?


## 4.2 Molecular Vibrational Modes


Why should a gas molecule absorb infrared light at all? The answer involves how molecules vibrate.


A molecule is an arrangement of atoms held together by chemical bonds. The bonds are not rigid — they behave more like springs, allowing the atoms to oscillate relative to each other. These oscillations are called **vibrational modes**. Different molecules have different vibrational modes, with different characteristic frequencies. And here is the key physics: **a molecule can absorb a photon of electromagnetic radiation if the photon's frequency matches one of the molecule's vibrational mode frequencies, AND if the vibration changes the molecule's electric dipole moment.**


Let's unpack this.


### 4.2.1 What Is a Vibrational Mode?


Consider a diatomic molecule like N₂ — two nitrogen atoms bonded to each other. The bond has a natural vibration frequency, like a spring connecting two weights. The molecule can stretch (bond elongates) and compress (bond shortens), and this stretch-compress oscillation has a characteristic frequency.


For a linear triatomic molecule like CO₂ — oxygen, carbon, oxygen, all in a line — there are more vibrational modes. The molecule can:


- **Stretch symmetrically**: both oxygen atoms moving outward together, then inward together.
- **Stretch asymmetrically**: one oxygen moving outward while the other moves inward.
- **Bend**: the three atoms flex out of their linear arrangement.


Each of these has a different frequency. Each corresponds to a different vibrational mode.


More complex molecules have more modes. A non-linear molecule with $N$
### 4.2.2 Dipole Moment and the Absorption Rule


Now the crucial rule: for a vibrational mode to absorb infrared light, **the vibration must change the molecule's electric dipole moment**.


The electric dipole moment is a measure of the separation of positive and negative charges within the molecule. For a perfectly symmetric molecule with its positive and negative charges centered at the same point, the dipole moment is zero. If the molecule is asymmetric (charges separated), the dipole moment is nonzero.


Infrared photons interact with molecules via the molecule's dipole. If the dipole doesn't change during a vibration, there's no oscillating electromagnetic signal for the photon to resonate with — so no absorption. If the dipole does change, absorption can occur at the frequency of the vibration.


### Definition: Electric Dipole Moment and Infrared Absorption


The **electric dipole moment** of a molecule measures the separation of positive and negative charges. A vibrational mode is **infrared-active** (can absorb infrared light) if and only if the vibration changes the dipole moment of the molecule. Symmetric vibrations that preserve dipole symmetry are infrared-inactive; asymmetric vibrations that disrupt dipole symmetry are infrared-active.


This rule — called the *infrared selection rule* in molecular spectroscopy — is a strict quantum-mechanical result, but it has a very clean intuitive summary: symmetric molecules that vibrate symmetrically are invisible to infrared; asymmetric molecules, or symmetric molecules with asymmetric vibrations, are visible.


Let's apply it.


> *Think about this.* The selection rule depends on dipole-moment *changes*, not on whether the molecule has a permanent dipole. Water has a permanent dipole and is infrared-active, but CO₂ has zero permanent dipole and is *also* infrared-active. How does this show that "permanent polarity" is a misleading diagnostic for predicting greenhouse potency — and what is the right diagnostic?


## 4.3 Why N₂ and O₂ Do Not Absorb Infrared


Nitrogen (N₂) is two identical nitrogen atoms bonded together. It has one vibrational mode: a symmetric stretch (both atoms moving apart, then together).


Here's the key: the bond is between two identical atoms. The electron distribution is perfectly symmetric, centered on the midpoint of the bond. When the atoms move apart or together, the electron distribution stays centered on the midpoint. The dipole moment is zero before, during, and after the vibration. The dipole doesn't change.


Result: **N₂ cannot absorb infrared light through its vibrational mode**. It is transparent to infrared.


Oxygen (O₂) has the same structure — two identical atoms, one symmetric stretch mode, zero dipole, zero dipole change during vibration. It is also transparent to infrared.


Together, N₂ and O₂ make up 99% of Earth's atmosphere. And together, they contribute essentially nothing to the greenhouse effect. They are completely transparent at the infrared wavelengths Earth emits.


This is the first surprising result: the overwhelming majority of the atmosphere is *irrelevant* for the greenhouse effect. The molecular symmetry rule exempts it.


### Common Misconception


**"How can CO₂ matter when it's so dilute compared to N₂ and O₂?"**


The argument collapses once you understand the absorption rule. N₂ and O₂ are not "absorbing less" than CO₂ — they are not absorbing *at all* in the relevant infrared bands, regardless of their abundance. You could quadruple the amount of N₂ in the atmosphere and it would not add to the greenhouse effect. What matters is whether a gas interacts with infrared light, not how much of it there is. CO₂ and other trace gases do interact (have the right absorption bands); N₂ and O₂ don't. The atmospheric composition is relevant only through the gases that are infrared-active — and the proportion of *those* gases is what sets the greenhouse warming. Saying "CO₂ is only 0.04%" treats abundance and activity as if they were the same variable. They are not. A tiny amount of an infrared-active substance can produce very large infrared effects, just as a tiny amount of a UV-blocking chemical in sunscreen blocks a large fraction of UV. Scale of concentration does not equal scale of impact when different chemicals have different interaction properties.


**Why this intuition appeals.** The argument leverages a "proportionality" heuristic — large causes should produce large effects, small causes small ones. In many everyday contexts this works: a larger engine produces more power, a larger meal produces more calories. The intuition also has a defensible flavor of skepticism about trace effects in complex systems. What breaks the heuristic here is that "size" in the relevant sense is not concentration but *optical interaction with the relevant wavelengths*. N₂ has zero interaction at Earth's infrared wavelengths regardless of concentration; CO₂ has strong interaction per molecule at 15 µm. The argument implicitly bundles two different quantities under the single word "amount," and the selection rule is what pulls them apart.


> *Think about this.* Suppose a chemist announced a new atmospheric trace gas at 0.01 ppm that absorbed strongly in the atmospheric window (8–12 µm). Given the concentration is *far* below CO₂, would you expect its radiative effect to be negligible? What determines whether "trace" means "ignorable" or "enormous per molecule"?


## 4.4 Why CO₂, H₂O, CH₄, and N₂O Do Absorb Infrared


### 4.4.1 Carbon Dioxide


CO₂ is a linear molecule (O=C=O), symmetric in its equilibrium geometry. It has four vibrational modes:


1. **Symmetric stretch** (~7 micrometers). Both oxygen atoms move outward and inward together. No change in dipole moment (the molecule stays symmetric). **Infrared-inactive.**
2. **Asymmetric stretch** (~4.3 micrometers). One oxygen moves outward while the other moves inward. The molecule temporarily becomes asymmetric; the dipole moment changes. **Infrared-active.**
3. **Bending** (~15 micrometers, doubly degenerate — two equivalent modes). The three atoms flex out of the straight line. The linear symmetry is broken; the dipole moment changes. **Infrared-active.**


So three of CO₂'s four vibrational modes absorb infrared. The 15-micrometer bending mode is particularly important, because it falls right in the middle of Earth's thermal-infrared emission spectrum — Earth emits strongly at these wavelengths, and CO₂ absorbs strongly there.


The 15-micrometer CO₂ absorption band is the most important feature of the greenhouse effect from anthropogenic emissions. This is where most of the extra CO₂ does most of its work.


### 4.4.2 Water Vapor


H₂O is a bent (non-linear) molecule — the two hydrogens are arranged at about 105° from each other around the central oxygen. This bent structure makes H₂O inherently asymmetric, with a significant permanent dipole moment (the oxygen end is slightly negative, the hydrogen end slightly positive — this is why water is such a good solvent).


H₂O has three vibrational modes:


1. **Symmetric stretch** (~2.7 micrometers). Both hydrogens move outward and inward together.
2. **Asymmetric stretch** (~2.7 micrometers).
3. **Bending** (~6.3 micrometers). The H-O-H angle flexes.


All three modes change the dipole moment (because the molecule is already asymmetric). All three are **infrared-active**.


Additionally, water vapor has strong rotational transitions that absorb in the thermal infrared — because water is a polar molecule, its rotations couple to the electromagnetic field. This gives water vapor very broad absorption across much of the thermal infrared spectrum.


The result: water vapor is the *dominant* natural greenhouse gas by far. Its absorption bands cover much of Earth's thermal emission spectrum. Chapter 5 will develop this quantitatively.


### 4.4.3 Methane


CH₄ is a tetrahedral molecule — a central carbon with four hydrogens at the corners of a tetrahedron. This is symmetric enough that in its equilibrium state the dipole moment is zero.


But CH₄ has 9 vibrational modes (since $3N-6 = 9$
Methane is thus an effective greenhouse gas per molecule — it absorbs strongly in bands that overlap Earth's emission spectrum. Its per-molecule warming potency is about 30 times higher than CO₂'s over a 100-year period (this is the "global warming potential" commonly cited in climate-gas comparisons). It is present at low concentrations in the atmosphere (~1.9 ppm), but its per-molecule impact is high.


### 4.4.4 Nitrous Oxide


N₂O is a linear asymmetric molecule (N-N-O), with a permanent dipole moment. All of its vibrational modes are infrared-active. Per-molecule, it is about 270 times more potent than CO₂ over 100 years. Concentrations are very low (~0.33 ppm), but the per-molecule strength means it matters quantitatively.


### 4.4.5 Ozone


Ozone (O₃) is a bent triatomic molecule with a permanent dipole. It absorbs infrared in the 9.6-micrometer band (and has important shortwave absorption in the UV that shields the surface — but that's stratospheric, not greenhouse-relevant). Tropospheric ozone is a greenhouse gas; stratospheric ozone's net climate effect is different.


> *Think about this.* Each gas has its own band structure: CO₂ centered at 15 µm, methane at 3.3 and 7.7 µm, ozone at 9.6 µm. If two gases were introduced whose bands overlapped almost perfectly, would adding one "double" the absorption in that band, or would saturation effects mean the second gas's marginal contribution was much smaller? How does this relate to why methane is especially potent *right now*?


## 4.5 The Atmospheric Window


Not all infrared wavelengths are blocked by the atmosphere. There is a range of wavelengths, roughly 8–12 micrometers, where none of the common greenhouse gases absorbs strongly. This is called the **atmospheric window**.


### Definition: The Atmospheric Window


The **atmospheric window** is the range of infrared wavelengths (roughly 8–12 micrometers) where Earth's atmosphere is relatively transparent — meaning terrestrial thermal radiation at those wavelengths passes relatively freely to space, allowing the surface to cool radiatively.


The window is important for climate. It is the main escape route for thermal radiation from the surface to space. Without it, the greenhouse effect would be much stronger (and Earth much warmer). Gases that absorb *within* the window — most notably CFCs and HFCs, which were introduced anthropogenically in the 20th century — are extraordinarily potent greenhouse gases on a per-molecule basis, because they block radiation that would otherwise have escaped through the window.


The 8–12 micrometer window is also where Earth glows most brightly when seen from space in the thermal infrared. Satellite thermal imagers see through this window.


> *Think about this.* CFCs and HFCs are synthetic molecules that, by accident of their structure, absorb right inside the atmospheric window — one of the reasons they are thousands of times more potent per molecule than CO₂. If we hadn't invented such molecules, nature's own greenhouse gases wouldn't fill the window. What does this say about the possibility that industrial chemistry discovers still more window-absorbing molecules in the future?


## 4.6 Band Saturation and Why Adding CO₂ Still Matters


Here is a subtlety that matters for how CO₂ changes affect the climate. The main CO₂ absorption band at 15 micrometers is already *saturated* at current CO₂ levels — meaning that at line center, essentially all the radiation is absorbed by the CO₂ already present, and additional CO₂ doesn't absorb more at those wavelengths (they're already blocked).


A naive interpretation: if the main CO₂ band is already saturated, adding more CO₂ should make no difference. The greenhouse effect should be insensitive to further CO₂ increases.


This naive interpretation is wrong, and understanding why is essential to understanding why more CO₂ still warms.


First: the "15-micrometer band" isn't a single wavelength. It's a broad band, several micrometers wide, with the strongest absorption at the center and weaker absorption at the wings. The central part of the band is saturated; the wings are not. Adding more CO₂ makes the wings of the band more effective absorbers, widening the band's impact. This is the primary mechanism by which adding more CO₂ produces more warming — **band broadening**.


Second: the altitude matters. Absorption happens at all altitudes in the atmosphere. At the surface and in the lower atmosphere, the air is dense and pressure-broadens the absorption lines, so absorption is relatively uniform across a range of wavelengths. Higher in the atmosphere, where the air is thinner, absorption lines are sharper. When more CO₂ is added, absorption at higher altitudes is enhanced, which pushes the effective radiating level higher in the atmosphere. Higher radiating altitude means colder radiating temperature (because the atmosphere gets colder with altitude up to the tropopause), which means less efficient radiation to space — which forces the surface to warm.


This altitude effect is a more sophisticated way to see why more CO₂ warms. The **effective radiating level** is pushed higher. The surface, sitting below, must warm up to maintain energy balance.


The mathematical upshot, worked out by Svante Arrhenius in 1896 and refined many times since, is that the **radiative forcing from a CO₂ increase is approximately logarithmic in CO₂ concentration**:


$\Delta F \approx 5.35 \ln\left(\frac{C}{C_0}\right) \text{ W/m}^2$← PreviousEarth's Energy BalanceNext →The Natural Greenhouse Effect•*The chapter ends by showing that each doubling of CO2 adds roughly the same amount of warming, a logarithmic relationship that explains why the concern does not vanish as concentrations keep rising. Want to trace through the band saturation logic together?

Download FreeSocratopia · No reading required · No language barrier