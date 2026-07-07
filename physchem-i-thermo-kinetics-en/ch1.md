# Chapter 1: The Subject of Physical Chemistry, and the Idea of State Functions


A graduate student walks into a physical chemistry final exam. The first problem reads: *A gas is compressed from $V_1 = 10$ The student answers $w = -P_\text{ext}\Delta V$
The student's confusion is the right confusion to have. The answer depends on the path, on **how** the compression was done. A quick irreversible squash gives one answer; a slow reversible compression gives another. The work done is not a property of the gas at $V_1$
This chapter is about the distinction between quantities that depend only on where you are (state functions) and quantities that depend on how you got there (path functions). It is the single most important conceptual distinction in classical thermodynamics. Every chapter that follows leans on it. When students get later chapters wrong, it is almost always because they forgot which category a particular quantity belongs to.


## 1.1 What Physical Chemistry Is


Physical chemistry is the discipline that asks **why** chemistry works the way it does, in terms of physical principles, energy, entropy, equilibrium, rates. A general chemistry student learns that adding heat melts ice and that increasing temperature speeds up reactions. The physical chemist asks: why? At what temperature exactly does ice melt at a given pressure? By how much does a given temperature increase speed up a given reaction? Are those questions even answerable from first principles?


The answer to all three is yes. The mathematical machinery is the language of state functions, partial derivatives, equations of state, and rate laws. This book teaches that machinery, anchored to the chemistry it describes.


The book is organized around **three lenses** on every chemical or physical change:


1. **Thermodynamics** — *can* it happen? Is the change thermodynamically allowed?
2. **Equilibrium** — *how far* does it go before it stops?
3. **Kinetics** — *how fast* does it go?


These three lenses are independent. A reaction with negative Gibbs free energy change (thermodynamically allowed) may sit at room temperature for billions of years if the kinetic barrier is high enough (diamond converting to graphite is the canonical example). A fast reaction (low kinetic barrier) may not run to completion if the equilibrium constant is unfavorable. A chemist who has internalized the three lenses can look at any proposed reaction or process and reason about each separately, then synthesize.


Volume I (this book) develops all three lenses for classical systems: gases, liquids, solutions, mixtures, electrochemical cells, reactions. Volume II will add the molecular machinery (quantum mechanics and statistical mechanics) that lets us compute the thermodynamic quantities from molecular properties. **Volume I is standalone**: it can be read, taught, and used without Volume II. Where the molecular interpretation of a thermodynamic quantity becomes important (most prominently in Chapter 8's qualitative bridge to the molecular meaning of entropy), Volume I gives the qualitative picture and points forward; Volume II provides the rigorous theory.


## 1.2 Systems, Surroundings, Boundaries, and Walls


The first piece of vocabulary every physical chemist must own is the system / surroundings distinction.


### Definition: System and Surroundings


The **system** is the part of the universe under study. The **surroundings** are everything else. The **boundary** between them is wherever the chemist's bookkeeping changes, on one side, the chemist tracks changes; on the other side, the chemist registers exchanges with the system but does not track internal details.


In plain language, this means we partition the universe into two parts by drawing a closed surface around the part we care about. The system is inside; the surroundings are outside. The boundary is the surface itself, which need not be material: it can be an imaginary mathematical surface.


A beaker of water on a lab bench: the water in the beaker is the system; the air, the bench, the room, the rest of the universe is the surroundings; the beaker walls and the water-air surface form the boundary.


A reaction proceeding inside a sealed steel autoclave: the contents (gases, liquids, solids in the autoclave) are the system; everything outside the steel walls is the surroundings; the steel walls form the boundary.


A single gas-phase molecule: this can be a system too. Statistical thermodynamics (Vol II) treats individual molecules as systems whose ensemble describes the macroscopic gas.


The choice of system is up to the chemist. There is no "right" system, only a system that makes the bookkeeping convenient. A common student error is to leave the system ill-defined; once it is defined explicitly, many apparently confusing problems clarify.


### Definition: Open, Closed, and Isolated Systems


Three kinds of system, classified by what crosses the boundary:


- **Open system**: matter AND energy can cross the boundary.
- **Closed system**: energy can cross the boundary; matter cannot.
- **Isolated system**: neither matter nor energy can cross the boundary.


A pot of boiling water on a stove with no lid: open. Steam (matter) leaves; heat (energy) enters from the burner.


The same pot with a sealed lid: closed. No matter escapes; heat still flows through the lid.


A sealed, perfectly insulated thermos flask: isolated (idealization). No matter or energy crosses the wall. Real thermoses leak heat slowly; the model assumes the leak rate is negligible over the timescale of interest.


Most chemical reactions in this book will be analyzed as closed systems: a sealed vessel or a fixed-mass parcel of fluid whose energy can change via heat or work but whose composition can be tracked by stoichiometry.


### Definition: Walls


The boundary's properties matter. A **wall** is the practical realization of a boundary, and walls are categorized by what they let through:


- **Diathermal wall**: lets heat through; thin metal walls are diathermal.
- **Adiabatic wall**: blocks heat; a perfectly insulating wall is adiabatic. The word comes from Greek *adiabatos*, "not to be passed through."
- **Rigid wall**: does not allow volume change; the wall is mechanically fixed.
- **Movable wall**: the wall can deform; a frictionless piston is the canonical example.
- **Permeable wall**: lets specified species through. A semipermeable membrane that lets water but not solute through is the canonical example (used in osmotic-pressure calculations in Ch 13).


A wall can have multiple properties simultaneously: a thin steel piston is diathermal and movable; a thick insulated piston is adiabatic and movable; the wall of a sealed bomb calorimeter is diathermal (heat escapes to the surrounding water bath) and rigid (volume cannot change, so no work).


## 1.3 State Variables and State Functions


A system's **state** is its complete macroscopic description: a set of values (temperature, pressure, volume, composition, ...) that, taken together, specify everything macroscopically relevant about it.


For a pure substance in a single phase, the state is fully specified by **two** intensive variables (e.g., T and P) plus extensive variables (e.g., n, the amount of substance). For a mixture, additional variables (composition) are needed. The phase rule (Ch 11) makes the counting rigorous.


A **state variable** is one of these specifying variables: T, P, V, n, density, refractive index, color, ..., any property whose value depends only on the current state, not on history.


A **state function** is more powerful: a function whose value depends only on the current state. Once the state is fixed (T, P, n specified, say), the state function has a unique value. Change the state, and the state function changes; the change $\Delta f = f_\text{final} - f_\text{initial}$
### Definition: State Function


A function $f$
In plain language, this means f assigns a number to each state, period. Where you came from to get there does not enter the calculation. If you carry the system around a closed loop (back to the initial state), the total change in f is zero.


The closed-loop test is so important it deserves its own line:


$\oint df = 0 \quad \text{for any state function } f.$Next →Work, Heat, and the First Law•*Hold this one sentence as you turn the page: state functions only care where you ended up, q and w care how you got there, but their sum forgets the path. Want to put it to work in Chapter 2 together?

Download FreeSocratopia · No reading required · No language barrier