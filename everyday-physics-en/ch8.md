# Chapter 8: How Do Electric Cars Work?


Stand next to an electric car when it accelerates from a stop. No roar. No vibration. No exhaust. Just a smooth, almost silent surge of acceleration — and it's remarkably quick. A moderately priced electric car can reach 100 km/h faster than almost any gasoline car at the same price.


Why? The gasoline engine in a conventional car is, at its heart, a device for burning fuel rapidly and converting the expansion of hot gases into rotational motion. It is a complicated, slow-responding, high-temperature combustion machine with hundreds of moving parts. An electric motor is fundamentally different. It is a device for converting electromagnetic forces directly into rotation, with very few moving parts, operating at room temperature, responding in milliseconds.


Electromagnetic force is fast. It doesn't need to build up heat or pressure. When current flows through a wire in a magnetic field, the force appears instantly. This is why electric cars have torque from zero RPM — from the very moment you press the accelerator. There's no clutch, no gear searching for the right ratio, no engine "winding up." Just immediate force.


To understand this, we need to understand the **Lorentz force** — the force that a magnetic field exerts on a moving charge. This is the heart of every electric motor ever built.


---


## 8.1 Magnetism and the Force on Moving Charges


We've seen in Chapters 6 and 7 that electromagnetic waves carry energy through space. But electromagnetism has another face: static and slowly-varying fields that exert forces on charged objects.


You know about electric forces: like charges repel, opposite charges attract. This is the force holding atoms together, making chemical bonds, determining the structure of matter (we'll revisit this in Chapter 25).


Magnetism is related. A moving electric charge creates a magnetic field around it. And a magnetic field exerts a force on a moving electric charge.


### Definition: The Lorentz Force


A charged particle moving through a magnetic field experiences a force perpendicular to both the direction of motion and the direction of the magnetic field.


In plain language: if a charged particle moves in a magnetic field, the field pushes it sideways — not in the direction of motion, not in the direction of the field, but perpendicular to both. The faster the particle moves, and the stronger the field, the larger the force.


This sideways-pushing nature of the Lorentz force has profound consequences. It means:


1. A magnetic field does no work on a charged particle (since force is perpendicular to motion, it cannot speed up or slow down the particle — it can only change its direction).
2. A charged particle moving in a uniform magnetic field follows a circular path — the Lorentz force acts as a centripetal force.


### From Wire to Force: The Motor Principle


Now, a wire is a conductor containing movable electrons. In Chapter 26 we'll discuss this in detail, but for now: when a current flows through a wire, electrons are moving through it. Each moving electron in the wire experiences a Lorentz force from any external magnetic field.


When you add up the Lorentz forces on all the electrons in the wire, you get a net force on the wire itself. A wire carrying current in a magnetic field is pushed.


The direction of the push depends on:


- The direction of current flow (which way electrons move)
- The direction of the magnetic field


Reverse the current and the force reverses. Reverse the field and the force reverses.


This is the **motor principle**: a current-carrying conductor in a magnetic field experiences a force. Every electric motor ever built, from the tiny motor in a phone's vibration mechanism to the enormous motors driving trains and ships, operates on this principle.


---


## 8.2 How an Electric Motor Works


An electric motor converts electrical energy into mechanical rotation. To understand it, let's build one conceptually, piece by piece.


### Step 1: A Loop in a Magnetic Field


Place a rectangular loop of wire in a uniform magnetic field. Send current around the loop. By the motor principle, the sides of the loop that are parallel to the magnetic field experience no force (current is parallel to field — the cross product is zero). The sides perpendicular to the field experience forces — but the forces on opposite sides point in opposite directions.


The result: the loop experiences a **torque** — a twisting force — that tends to rotate it to align its plane perpendicular to the magnetic field.


### Step 2: The Commutator — Making Rotation Continuous


The loop rotates until aligned with the field. Then what? Without intervention, it would oscillate back and forth around the equilibrium position, gradually damping to a stop. We need continuous rotation in one direction.


The solution is the **commutator** — a set of contacts that reverses the direction of current through the loop just as the loop passes through the aligned position. With the current reversed, the forces now push the loop to continue rotating in the same direction rather than reversing. By repeatedly reversing the current at precisely the right moments, the motor maintains continuous rotation.


This is how a **direct current (DC) motor** works. The commutator and its brushes (carbon contacts that slide against the commutator) are one of the main sources of wear in DC motors.


### Step 3: AC Motors — No Commutator Needed


Modern electric cars typically use **alternating current (AC) induction motors** or **AC permanent magnet synchronous motors** (or a combination).


In an AC motor, the external magnetic field itself rotates — produced by multiple coils of wire arranged around the motor's housing (the **stator**), energized with AC current that shifts phase between coils. The rotating magnetic field drags the inner rotating part (the **rotor**) around with it. There are no brushes or commutators to wear out. The rotor can be a simple, rugged piece of metal — in an induction motor, it has no windings at all. The rotating magnetic field induces currents in the rotor (electromagnetic induction — we'll explore this in the next section), and the interaction between those induced currents and the field produces the torque.


The Tesla Model S uses a large AC induction motor in the rear axle (first patents on the AC induction motor were held by Nikola Tesla in the 1880s — the company's name is a tribute). Other EVs (like most modern Teslas, Nissan Leaf, BMW i3) use permanent magnet synchronous motors, where permanent magnets in the rotor eliminate the need for induced currents.


### Why Instant Torque?


A gasoline engine produces maximum torque over a narrow RPM range — typically between 2,000–4,000 RPM. At very low or very high RPM, torque falls off. This is why cars need multi-speed transmissions: gearing matches the engine's torque peak to the desired wheel speed.


An electric motor, by contrast, produces its maximum torque at zero RPM and maintains high torque across a wide speed range. This is a direct consequence of the motor principle: the force on a current-carrying conductor is determined by the current and the magnetic field strength, not by the rotation speed. Maximum current can be delivered at any RPM, including zero. Electric cars typically have a single fixed gear ratio (no multi-speed transmission), because the motor's torque characteristics are already well-matched to the full speed range.


---


## 8.3 Electromagnetic Induction: Electricity from Motion


Here we meet **electromagnetic induction** — one of the most important phenomena in all of physics, and the foundation of a vast range of technologies from power generation to wireless charging (Chapter 14) to MRI (Chapter 17).


Electromagnetic induction was discovered by Michael Faraday in 1831. The discovery: a changing magnetic field creates an electric field — and vice versa. More specifically:


### Definition: Electromagnetic Induction (Faraday's Law)


When the magnetic flux through a loop of wire changes, an electromotive force (EMF) — a voltage — is induced in the loop. This voltage drives a current if the circuit is closed.


In plain language: if you move a wire through a magnetic field (or move a magnet near a wire), the changing magnetic environment induces a voltage in the wire — which can drive a current. Motion produces electricity.


This is how virtually all electricity is generated: in a power plant, a steam turbine (or wind turbine, or hydroelectric turbine) rotates a coil of wire in a magnetic field. The changing magnetic flux through the coil induces a voltage — AC electricity — that flows into the power grid.


It is also how a generator and a motor are the same device operating in reverse. A motor converts electricity into rotation; a generator converts rotation into electricity. The physics is identical — the direction of energy flow is reversed.


### Regenerative Braking: Your Car Charges Itself


This brings us to one of the most elegant features of electric vehicles: **regenerative braking**.


When you apply the brakes in a conventional car, kinetic energy (the energy of your car's motion) is converted to heat by friction in the brake pads. That energy is lost — gone as waste heat into the air.


In an electric car, when you take your foot off the accelerator (or apply the brakes), the motor is reconnected to the battery in generator mode. The kinetic energy of the moving car now drives the motor as a generator, producing electrical current that flows back into the battery — recharging it.


The braking force you feel is the magnetic resistance of the generator (electromagnetic induction creates a force opposing the motion — a consequence of Lenz's law, the rule that induced currents always oppose the change that created them). Your car slows down and the battery gains charge simultaneously.


In city driving — with frequent stops — regenerative braking can recover 15–30% of the energy used for acceleration. On long highway drives with few stops, the benefit is smaller. This is why electric cars often have better range in city driving than highway driving (opposite of gasoline cars), particularly in stop-and-go traffic where regenerative braking repeatedly recovers energy that would otherwise be wasted as heat.


Conventional car brakes are now supplementary in most EVs — used only for heavy braking when the generator can't provide enough retarding force, or for bringing the car to a complete stop. This dramatically extends brake pad life in electric vehicles.


### Common Misconception


**"Regenerative braking allows an electric car to recover all the energy it used to accelerate."**


This is energetically impossible. Three separate efficiency losses prevent full recovery. First, not all deceleration is handled by the generator: at very low speeds and in heavy braking, friction brakes engage because the generator alone cannot produce enough force. Second, the generator itself is only 85–95% efficient — some kinetic energy is lost as heat in the motor windings. Third, the battery charges at roughly 95% efficiency, so additional energy is lost in the charging process. Multiplying these, even the fraction of kinetic energy fed to the generator is recovered at roughly 80–90%. Air drag, tire rolling resistance, and other losses during driving are not recovered at all.


The real benefit is narrower but still substantial: in city driving, 15–30% of the energy spent on acceleration is recovered from braking — energy that in a gasoline car would simply heat the brake pads and disappear. The correct mental model is not "the car replenishes itself," but "the car wastes less energy at each traffic light."


---


## 8.4 The Battery: A Chemical Energy Store


An electric motor needs electricity. In a battery-electric vehicle, that electricity is stored in a large battery pack.


### Lithium-Ion Chemistry: The Conceptual Picture


Modern EV batteries use **lithium-ion** chemistry. Without going into electrochemistry in detail, the conceptual picture is:


A lithium-ion battery cell has two electrodes — an **anode** and a **cathode** — separated by an **electrolyte** that conducts lithium ions but not electrons.


When the battery **discharges** (powers the motor):


- Lithium atoms at the anode give up their electrons (becoming lithium ions, Li⁺)
- The Li⁺ ions migrate through the electrolyte to the cathode
- The electrons travel through the external circuit (your motor and electronics), doing electrical work


When the battery **charges** (receives energy from a charger or regenerative braking):


- The process reverses: Li⁺ ions migrate back from cathode to anode
- Electrons flow backwards through the external circuit, driven by an external voltage source


The energy is stored in the chemical potential difference between the anode and cathode materials — the "eagerness" of Li⁺ to migrate from one side to the other. Different electrode chemistries (LFP: lithium iron phosphate; NMC: nickel manganese cobalt; NCA: nickel cobalt aluminum) trade off energy density (how much energy per kg), power density (how fast it can charge/discharge), safety, cost, and cycle life differently.


A typical EV battery pack contains thousands of individual cylindrical or prismatic cells, connected in series and parallel to achieve the desired voltage (300–400 volts) and capacity (50–100 kWh). Thermal management (cooling the battery to operate in the 15–35°C ideal range) is a major engineering challenge — batteries are sensitive to temperature.


### Energy Density and Range


A lithium-ion battery stores about 200–300 Wh/kg (watt-hours per kilogram). Gasoline stores about 12,000 Wh/kg — roughly 50 times more energy per kilogram. But a gasoline engine converts only about 20–30% of the fuel's energy to motion; the rest is wasted as heat. An electric motor converts about 85–95% of electrical energy to motion. Accounting for efficiency, the effective energy advantage of gasoline is roughly 20:1 rather than 50:1.


Even so, this gap explains why a Tesla Model 3 battery pack (82 kWh, ~500 kg) achieves a range comparable to a 60-liter fuel tank. The battery pack is heavier than the fuel tank but far more efficient in converting its stored energy to motion.


Battery energy density has been improving steadily — roughly doubling every 8–10 years. This trend, combined with cost reductions, is driving the transition to electric vehicles globally.


---


## 8.5 Exercises


### Concept Check


**Q1.** What is the Lorentz force? Why is this the fundamental principle behind every electric motor?


**Answer:** The Lorentz force is the force exerted on a charged particle moving through a magnetic field. The force is perpendicular to both the particle's velocity and the direction of the magnetic field. Its magnitude increases with the charge of the particle, its speed, and the field strength.


Every electric motor relies on this force because motors convert electricity into motion. Electricity is the flow of charged particles (electrons) through wires. When these moving charges (electrons flowing in a current) encounter a magnetic field, the Lorentz force pushes them sideways — and since they are in a wire, the wire is pushed with them. Multiple current-carrying conductors arranged in a loop in a magnetic field experience net torque (rotational force) from accumulated Lorentz forces, causing the motor to spin. The direction of rotation can be controlled by the direction of current and the orientation of the magnetic field.


---


**Q2.** Explain electromagnetic induction in plain language. How does a generator differ from a motor?


**Answer:** Electromagnetic induction: when the magnetic field through a loop of wire changes — either because the field itself changes, or because the loop moves relative to the field — a voltage (electromotive force) is induced in the loop. If the circuit is complete, this voltage drives a current.


In other words: changing magnetic environment → induced voltage → current → electrical power. Motion (mechanical energy) is converted to electricity.


A generator and a motor are the same physical device operating in opposite directions:


- **Motor**: electrical energy in → magnetic force on conductors → mechanical rotation out
- **Generator**: mechanical rotation in → conductors moving through magnetic field → induced voltage → electrical energy out


The physics is identical. The same machine that is a motor when you supply current to it becomes a generator when you mechanically drive its shaft. This is why regenerative braking works: the motor is operated as a generator during braking, converting kinetic energy back to electrical energy.


---


**Q3.** Why do electric cars have "instant torque" from zero RPM, while gasoline engines produce maximum torque only in a limited RPM range?


**Answer:** The torque of an electric motor is determined by the force on current-carrying conductors in a magnetic field (the Lorentz force). This force is proportional to the current and the magnetic field strength — it does not depend on the rotation speed. At zero RPM, full current can be delivered, producing maximum torque immediately.


A gasoline engine produces torque through combustion — the rapid burning of fuel pushing pistons. This process depends heavily on the engine's rotation speed: too slow, and the combustion timing is inefficient; too fast, and the engine "runs out of breath" (limited by airflow). Maximum torque occurs over a narrow RPM band where combustion conditions are optimal.


Because electric motors have flat, broad torque curves (high torque from zero RPM), they don't need multi-speed transmissions to keep the engine in its power band. A single fixed gear ratio works for the entire speed range. This simplifies the drivetrain enormously and eliminates the power interruption during gear changes.


---


**Q4.** What is regenerative braking, and how does it use the same physics as both the motor and the generator?


**Answer:** When an electric car brakes, the drive motor is switched into generator mode. The wheels, still spinning with the car's kinetic energy, drive the motor as a generator. The motor (now generator) produces electrical current from the rotational motion — electromagnetic induction converts mechanical energy to electrical energy, which flows into the battery, recharging it.


The braking force felt by the driver is the magnetic resistance of the generator (induced currents in the generator create a force opposing the motion that drives them — Lenz's law). The car decelerates, and the battery gains energy simultaneously.


The physics: in motor mode, electrical energy → magnetic forces → rotation. In generator/regenerative braking mode, rotation → conductors moving through magnetic field → induced voltage → electrical energy → battery storage. Same machine, same electromagnetic induction principle, opposite energy flow direction.


Regenerative braking recovers energy that would otherwise be lost as heat in friction brakes, improving efficiency by 15–30% in city driving.


---


### Application Problems


**Q1.** A car decelerates from 100 km/h to rest. A conventional car converts all of its kinetic energy to heat in the brakes. An electric car with regenerative braking recovers 20% of that kinetic energy back into the battery.


If the car has a mass of 2,000 kg, how much energy (in kWh) does the electric car recover when braking from 100 km/h to rest?


(Note: kinetic energy = ½mv², where mass m is in kg and velocity v is in m/s. 100 km/h = 27.8 m/s. 1 kWh = 3,600,000 joules.)


Hint
Calculate the kinetic energy at 100 km/h first, then take 20% of it.


**Answer:**


Kinetic energy at 100 km/h:


$KE = \frac{1}{2} \times 2000 \text{ kg} \times (27.8 \text{ m/s})^2 = \frac{1}{2} \times 2000 \times 772.84 = 772,840 \text{ joules}$← PreviousHow Does Your Phone Make Calls?Next →Why Is the Sky Blue?•*Next time you ride in an electric car, feel that instant surge from a stop—then ask yourself: what makes the same physics work in reverse when you lift off the accelerator?

Download FreeSocratopia · No reading required · No language barrier