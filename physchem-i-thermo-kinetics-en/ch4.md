# Chapter 4: Thermochemistry — Energy Changes in Reactions


The Haber-Bosch reaction N₂(g) + 3 H₂(g) → 2 NH₃(g) is exothermic by 92.2 kJ per mole of N₂ reacted, at 298 K and 1 bar. How do we know? Nobody runs the reaction at 298 K, at room temperature, with no catalyst, nothing happens for years. The answer is not direct experiment but **Hess's law**: the enthalpy change is computable from standard enthalpies of formation of products and reactants, tabulated for every common compound from many independent measurements.


This chapter develops the apparatus: standard states, standard enthalpies of formation, Hess's law, bond dissociation energies as estimation tools, and a fully worked computation of ΔH° for methane combustion two ways (formation enthalpies; bond energies) compared to its canonical value −890 kJ/mol. By the end you should be able to look up tabulated enthalpies for any common reaction and predict its heat release.


## 4.1 Standard States


To tabulate enthalpies meaningfully, every value must be reported at a common reference condition. The chemist's standard state is defined precisely.


### Definition: Standard State


The **standard state** of a substance at a specified temperature is:


- For a **gas**: the pure ideal gas at 1 bar partial pressure.
- For a **liquid or solid**: the pure substance at 1 bar.
- For a **solute in solution**: the solute at unit molality (1 mol/kg) in a hypothetically ideal solution at 1 bar.


In plain language, the standard state is "1 bar pure substance" with the additional requirement that gases and solutions behave ideally (no intermolecular interactions beyond what would be present in the ideal limit). Real systems do not literally sit in standard state, atmospheric pressure is 1.013 bar, not exactly 1 bar; gases at 1 bar are not exactly ideal, but for tabulation purposes, ΔH° values report what the enthalpy change would be **if** the system were in standard state.


The degree symbol ° (sometimes written as a superscript "o" or as a small circle) denotes "standard state." Standard reference temperature is conventionally 298.15 K (25 °C), although standard states are defined at all temperatures.


Conversions from standard to non-standard conditions are typically small: a pressure of 1 atm vs 1 bar changes things by about 1%; non-ideality corrections for dilute gases are a few percent. We will compute reactions in standard state and use the results for laboratory atmospheric-pressure conditions without further correction.


## 4.2 Standard Enthalpies of Formation


### Definition: Standard Enthalpy of Formation


The **standard enthalpy of formation** $\Delta H_f^\circ$
**Reference states for elements**: the most stable form of each element at 298.15 K and 1 bar. For example:


- Carbon: graphite (not diamond).
- Hydrogen: H₂(g).
- Nitrogen: N₂(g).
- Oxygen: O₂(g).
- Bromine: Br₂(l).
- Iodine: I₂(s).
- Sulfur: S₈(s) in the rhombic form.


By definition, **the standard enthalpy of formation of an element in its reference state is zero**: $\Delta H_f^\circ(\text{element in reference state}) = 0$
In plain language, this means the chemist sets H = 0 for elements in their reference state and measures everything else relative to that zero. So $\Delta H_f^\circ(\text{H}_2, g) = 0$
Canonical formation enthalpies for the book's recurring examples:


| Compound | Formula | ΔH_f°(298.15 K) (kJ/mol) | Source |
|---|---|---|---|
| Water | H₂O(l) | −285.83 | Atkins 11th ed. |
| Water | H₂O(g) | −241.83 | Atkins 11th ed. |
| Carbon dioxide | CO₂(g) | −393.51 | Atkins 11th ed. |
| Methane | CH₄(g) | −74.81 | Atkins 11th ed. |
| Ammonia | NH₃(g) | −45.94 | Atkins 11th ed. |
| Hydrogen iodide | HI(g) | +26.48 | Atkins 11th ed. |
| Hydrogen bromide | HBr(g) | −36.40 | Atkins 11th ed. |
| Carbon monoxide | CO(g) | −110.53 | Atkins 11th ed. |
| Ethanol | C₂H₅OH(l) | −277.69 | Atkins 11th ed. |


(All values from Atkins 11th edition Appendix C; NIST Chemistry WebBook gives essentially identical values.) For other compounds, consult the Atkins Appendix or NIST WebBook directly. The source is established for this chapter; subsequent uses do not need re-citing within the chapter.


Sign of ΔH_f° tells whether formation is exothermic (negative; energy released, the compound is more stable than its elements at standard state) or endothermic (positive; energy absorbed, the compound is less stable than its elements at standard state). For most stable compounds at 298 K, ΔH_f° &#x3C; 0. Exceptions like HI ($\Delta H_f^\circ = +26.48$
## 4.3 Hess's Law and the State-Function Argument


### Hess's Law


For any reaction, the standard enthalpy change equals the difference between the sum of standard formation enthalpies of products and the sum of formation enthalpies of reactants, each weighted by stoichiometric coefficients:


$\boxed{\Delta H^\circ_\text{rxn} = \sum_\text{products} \nu_i \Delta H_f^\circ(\text{product } i) - \sum_\text{reactants} \nu_j \Delta H_f^\circ(\text{reactant } j).}$← PreviousEnthalpy — Bookkeeping at Constant PressureNext →The Ideal Gas, and Why It's a Useful Lie•*Methane combustion lands at minus 890 kJ per mole from both formation enthalpies and bond energies. Next chapter we see why this whole machinery quietly leans on the ideal gas — and where it stops working.

Download FreeSocratopia · No reading required · No language barrier