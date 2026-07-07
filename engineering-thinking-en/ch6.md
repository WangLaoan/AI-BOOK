# Chapter 6: Abstraction and Modularity


In December 1972, David Parnas, a computer scientist at Carnegie Mellon University, published a four-page paper titled "On the Criteria to Be Used in Decomposing Systems into Modules." The paper studied a small program (a Key Word in Context indexer) and asked a deceptively simple question: when you split a program into modules, what should determine where the splits go?


The conventional answer at the time was: split by step in the algorithm. The KWIC program had five steps; the obvious decomposition was five modules, one per step. Parnas showed that this decomposition was bad. He showed it by considering several common changes (changing the input format, changing the storage scheme, changing how circular shifts are computed). Each change rippled across multiple step-modules. The decomposition by step had created modules that knew about each other's internals. A change to one forced changes to many.


Parnas proposed an alternative: split by *information hidden inside each module*. Each module should encapsulate a "design decision" that might change. The interfaces between modules should expose only what other modules truly need to know. With this decomposition, each of Parnas's anticipated changes would be confined to one module. The system would be easier to change.


Parnas had named what is now called the principle of information hiding. Modular software is not "many small pieces"; it is pieces drawn at boundaries that hide design decisions, so that the decisions can change without breaking everything else.


Fifty years later, every introductory software-engineering textbook teaches this principle. It is so widespread that students learn it as if it were obvious. It was not obvious in 1972. It was a real intellectual contribution. Parnas had to argue for it against the prevailing view that decomposition by algorithm step was natural. Today's "obvious" answer is yesterday's contested insight.


This chapter is about the discipline that Parnas's paper named, and that has matured over the decades since. Abstraction and modularity, in engineering, is the cognitive habit of choosing where to draw boundaries: what to expose, what to hide, what to make changeable, what to lock down. It is the fourth move in engineering thinking, and it determines whether your system stays understandable as it grows or becomes a tangle that no one can change without breaking.


## 6.1 What Abstraction Is


An abstraction is a chosen separation between "what" and "how." It says: here is what this thing does, expressed at a level you need to know. The "how" (the implementation, the internal data structures, the algorithm) is hidden behind the abstraction.


A simple example. When you turn on a light, you do not know (and do not need to know) the voltage of the AC supply, the gauge of the wire, the type of bulb (incandescent, fluorescent, LED), the heat-dissipation mechanism, or the distribution-grid topology. You know that the switch turns the light on. The switch is the abstraction; the voltage and wire are the implementation, hidden behind the abstraction.


A second example. When you write a number on paper, you do not know (and do not need to know) the chemical composition of the ink, the paper fiber structure, or the friction between the pen tip and the paper. You know the number is now written. The act of writing is the abstraction.


Abstraction is everywhere in engineered systems. The reason is utility: a system with a million components can only be reasoned about by humans if the components are organized into abstractions. The human mind cannot hold a million components at once. It can hold a dozen abstractions, each of which hides hundreds of thousands of components.


This is why abstraction matters. It is not a stylistic preference. It is a cognitive necessity for systems beyond a certain scale.


### Definition: Information Hiding


Information hiding is the discipline of organizing a system so that each module exposes a stable interface to other modules and hides the implementation choices behind that interface. Changes to the hidden implementation do not require changes to other modules.


In plain language, information hiding means: tell other parts of the system only what they truly need to know.


The "truly need to know" criterion is the discipline. A junior engineer often exposes too much (the other module might need this someday) or too little (the abstraction is so opaque it cannot be used). The senior engineer exposes the minimum the other modules need to do their job, and hides everything else.


## 6.2 The Cost of an Abstraction


Abstraction is not free. Every abstraction has a cost:


- **Indirection cost**: the abstraction adds a layer between the caller and the implementation. The layer has runtime cost (a function call, a network hop, a virtual table lookup) and cognitive cost (a reader has to follow one more step to understand the system).
- **Specification cost**: the abstraction must be specified. The specification must be written, reviewed, and maintained.
- **Mismatch cost**: the abstraction may not perfectly fit the implementations behind it. When the implementation has properties the abstraction does not expose, those properties cannot be used. When the implementation cannot meet the abstraction's contract, hacks accumulate.
- **Wrong-abstraction cost**: the most insidious. An abstraction that does not match the actual problem creates more friction than it removes. The team is now stuck with the wrong abstraction, and changing it is expensive because every caller depends on it.


The senior engineer's question is not "should I abstract?" but "is this abstraction worth its cost?" Sometimes the answer is yes (the system is large, the abstraction will be reused, the cost is amortized). Sometimes it is no (the system is small, the abstraction will not be reused, the cost outweighs the benefit). Junior engineers often default to "yes, abstract everything," which produces over-abstracted systems with high cognitive load.


### 6.2.1 Premature Abstraction


The most common abstraction mistake is premature abstraction: building an abstraction before you understand the problem well enough to abstract correctly.


A symptom: the abstraction has a single implementation behind it. The author imagined a future in which there would be more, but no more arrived. The abstraction now adds cost without benefit.


A worse symptom: the abstraction has multiple implementations, but they are different in ways the abstraction does not capture. Each implementation either has features the abstraction cannot expose, or has trouble meeting the abstraction's contract. The abstraction is the wrong shape.


Sandi Metz, a software writer who has written extensively about object-oriented design, popularized the heuristic "the wrong abstraction is more expensive than no abstraction." The reasoning: if there is no abstraction, you have several pieces of code that are clearly separate; you can change each one as needed. If there is a wrong abstraction, you have several pieces of code that are forced to share an interface they do not truly fit, and changing one requires unraveling the abstraction.


The discipline: do not abstract until you have at least three concrete instances of the thing you are abstracting. With three, you can see what they have in common and what differs. With one or two, you are guessing.


This is the three-uses rule we mentioned in Chapter 2. It is one of the most useful heuristics for resisting premature abstraction.


> **Wow fact #1**: Edsger Dijkstra, in a 1972 lecture titled "The Humble Programmer", argued that the limit on what software can do is the limit of the human mind. "We must consequently aim at a drastic reduction of the variety of mental concepts to be kept actively in mind during the design and writing of programs." Dijkstra's "humble programmer" was humble in the face of human cognitive limits, not humble about technical skill. The argument is the opposite of false modesty: it says that the discipline of abstraction is necessary precisely because we are not smart enough to do without it. Engineers who think they are smart enough to keep a million-line system in their heads will produce systems no one else can maintain.


## 6.3 Levels of Abstraction


Engineered systems have many levels of abstraction. The senior engineer's discipline is to choose levels deliberately.


A simple example. A modern web application has at least these levels:


1. **Hardware**: physical servers, network switches, power supplies.
2. **Operating system**: Linux, Windows, macOS. The OS abstracts the hardware: the OS gives you "files" and "processes," not "disk sectors" and "interrupt handlers."
3. **Runtime**: the JVM, the Python interpreter, the Node.js runtime. The runtime abstracts the OS: it gives you "objects" and "garbage collection," not "memory pages" and "system calls."
4. **Framework**: Spring, Django, Express. The framework abstracts the runtime: it gives you "controllers" and "request handlers," not "thread pools" and "socket reads."
5. **Application**: your own code. The application abstracts the framework: it gives you "user accounts" and "billing flows," not "HTTP routes" and "database queries."


Each level hides the level below. A user-account service in your application talks about users and accounts; it does not talk about TCP packets, even though the user-account-service eventually causes TCP packets to flow. The TCP packets exist; they are hidden behind multiple layers.


The choice of how many levels to use, and where to put the boundaries, is engineering judgment. A system with too many levels has high indirection cost (the famous "every problem in computer science can be solved by another level of indirection, except for too many levels of indirection"). A system with too few levels has high coupling (changes in one place ripple to others).


The Internet Protocol stack (which Chapter 2 mentioned) is a classic example of well-chosen levels. The four (or seven, depending on the model) layers (physical, link, network, transport, application) each hide the layer below. A web application talks HTTP; HTTP talks TCP; TCP talks IP; IP talks Ethernet (or Wi-Fi or cellular). Each layer can change independently. Ethernet has been replaced many times (10BASE-T, 100BASE-TX, 1000BASE-T, 10GBASE-T) without changing TCP. TCP has evolved (BBR, QUIC) without changing the application layer (largely). The layered abstraction is what made fifty years of independent evolution possible.


The pattern generalizes. Hierarchical abstraction is the dominant organizing principle in engineering systems of any complexity, from operating systems to chemical plants to medical devices.


## 6.4 Where to Draw the Boundary


The heart of abstraction discipline is choosing where to draw the boundary. Parnas's information-hiding principle gives one criterion: hide design decisions that might change.


Other criteria:


- **Different rates of change**: put the slow-changing things on one side and the fast-changing things on the other. The slow-changing side is the stable interface; the fast-changing side is the implementation.
- **Different teams**: when two teams are responsible for two parts of the system, the boundary between them should be a stable interface. The interface is the contract between the teams.
- **Different release cadences**: when one part of the system releases monthly and another part releases annually, the boundary between them should be a stable interface that the monthly side can rely on.
- **Different audiences**: when one part of the system is exposed to outside users and another part is internal, the boundary should be the API that outside users see.


A worked example. Pri's medical-device team, in their seventh year, was building an insulin pump. The pump had several subsystems:


- A motor that pumped insulin (mechanical).
- A sensor that read glucose (electronic).
- A processor that decided how much insulin to deliver (software).
- A wireless radio that connected to the patient's phone (electronic and software).
- A user interface on the patient's phone (software, user-facing).


The team had to decide where to draw boundaries. Several decisions:


1. Should the dose-calculation algorithm run on the pump or on the phone?
2. Should the wireless protocol be a standard (Bluetooth) or custom?
3. Should the phone application be tightly coupled to the pump or treat it as a generic device?


Each decision was an abstraction-boundary choice with consequences.


The team decided dose calculation should run on the pump (binding constraint: the pump must work even if the phone is unavailable, which means the dose-calculation cannot depend on phone presence). They decided the wireless protocol should be Bluetooth Low Energy (binding constraint: the regulator was more comfortable with a standard than a custom protocol; phone vendor APIs were mature; BLE's low power profile fit a battery-powered implant). They decided the phone application should treat the pump as a specific device, not a generic one (the pump's capabilities and safety profile were specific enough that a generic abstraction would have hidden important properties).


Each decision was defended in a design document with the abstraction-boundary reasoning explicit. Two years into the project, when the team had to upgrade from BLE 4.2 to BLE 5.0 to gain support for longer-range pairing, the change was confined to the wireless module. The dose-calculation logic did not change. The phone application changed only in the wireless interface. The boundary had been drawn well.


Contrast with a project where the boundaries had been drawn poorly. The same team, on a previous project, had built a data-logging system where the storage choice (a specific database) was not abstracted. When the database had to change (for cost reasons), the change rippled through dozens of modules. The team spent six weeks on a change that should have taken one week, because the boundary had been drawn at the wrong place.


The pattern: the cost of getting the boundary right is paid up front. The cost of getting it wrong is paid over and over, every time the implementation has to change.


## 6.5 Leaky Abstractions


No abstraction is perfect. The implementations behind abstractions have properties that the abstractions do not expose, and those properties leak through in unexpected ways.


Joel Spolsky, a software writer, popularized the term "leaky abstraction" in 2002. His thesis: "All non-trivial abstractions, to some degree, are leaky." Examples:


- TCP abstracts a reliable byte stream over an unreliable network. It leaks: a TCP connection can hang for minutes if the network is partitioned, even though the abstraction is supposed to make the network look reliable.
- An object-relational mapper (ORM) abstracts a relational database as an object graph. It leaks: queries that are easy to express in object-graph terms can be catastrophically slow when translated to SQL, because the abstraction hides the relational structure that the database optimizer cares about.
- A virtual memory system abstracts physical memory as a uniform address space. It leaks: accessing memory that has been swapped to disk is millions of times slower than accessing memory in the cache, even though the abstraction makes them look the same.


Leaky abstractions are not failures of design; they are inherent in the act of abstracting. Hiding information always loses information. The information that is lost will sometimes be needed.


The senior engineer's discipline: know where your abstractions leak, and either accept the leak (most of the time the abstraction is fine) or design around it (when the leak matters).


A practical example. A web application uses an ORM to talk to a database. Most queries are fine: the ORM generates reasonable SQL. A few critical queries are not fine: the ORM generates SQL that is correct but slow. The senior engineer's response: write the slow queries directly in SQL, bypassing the ORM. The application uses the ORM 95% of the time and direct SQL 5% of the time. The abstraction is preserved where it works and bypassed where it leaks.


This is the discipline. The abstraction is a tool, not a religion. When the tool fits the job, use it. When it does not, set it aside.


## 6.6 The Hierarchy and the Single Responsibility


A common pattern in well-organized abstractions: each module has a single responsibility, and the responsibilities are arranged hierarchically.


The single-responsibility principle, often credited to Robert Martin in object-oriented design but applicable beyond software, says: each module should have one reason to change. If a module has multiple responsibilities, changes to either one will force changes to the module, and the changes can interact.


A simple example: a module that both reads input from a file and parses the input. If the file format changes, the module changes. If the parsing logic changes, the module changes. The two reasons to change interact: a developer fixing a parser bug might accidentally change how the file is read.


Splitting into two modules (one that reads, one that parses) gives each a single responsibility. Changes to file reading do not affect parsing, and vice versa. The split costs more (an extra module, an extra interface), but pays off when changes happen.


The hierarchical arrangement: at each level of the system, modules have single responsibilities, and the modules together implement a higher-level responsibility. The architecture is a tree (or close to one) of responsibilities.


This pattern is common across engineering disciplines. A car has a transmission module, an engine module, a brake module, each with a single responsibility, integrated into the higher-level responsibility of "drive the car." A power plant has a turbine module, a generator module, a control module, each with a single responsibility, integrated into the higher-level responsibility of "generate electricity." The pattern transfers.


Junior engineers often violate single responsibility because it is easier to put related logic in one place. Senior engineers maintain the discipline because they have seen the consequences of the violation. The system that has been designed with single responsibility ages better than the system that has not.


## 6.7 Cross-Disciplinary Examples


Abstraction discipline applies across engineering. Examples beyond software:


### 6.7.1 Mechanical Engineering: Standard Fasteners


A standard fastener (a bolt with a defined thread pattern, a screw with a defined head shape) is an abstraction. It hides the design decisions of the fastener manufacturer (which specific steel alloy, which heat treatment, which surface finish) behind a standardized interface (M6x1.0 thread, hex head, ISO grade 8.8).


Mechanical designers use these abstractions constantly. A designer specifying "M6x1.0 ISO 8.8 hex-head bolt" does not need to know which factory produced it; any factory that produces ISO 8.8 bolts can supply. The abstraction is the standard.


The cost of the abstraction is real: standard fasteners are not always optimal for a specific application. A custom fastener might weigh less, hold better, or fit a specific space. But the abstraction's benefits (interchangeable supply, no need for custom tooling, well-understood failure modes) usually outweigh the cost. Designers who insist on custom fasteners for non-critical applications produce systems that are harder to manufacture and harder to repair.


### 6.7.2 Electrical Engineering: Integrated Circuits


An integrated circuit (a microcontroller, a memory chip, a communications transceiver) is an abstraction over millions of transistors. The IC's data sheet specifies the interface (pin layout, voltage levels, timing requirements) and the behavior (what the chip does when you apply specific voltages to specific pins). The internal arrangement of transistors is hidden.


Electrical engineers using ICs do not (usually) need to know the transistor count, the layout, or the manufacturing process. They need to know the data sheet. The abstraction allows electrical engineering to scale: a circuit board that uses ten ICs is as accessible to a designer as a circuit board with ten transistors, even though the IC version has millions of transistors.


The abstraction leaks: power consumption depends on the IC's internal switching activity, which the data sheet only summarizes; signal integrity depends on the IC's internal structure, which affects board layout. Designers learn to read the data sheet for the leak-relevant properties. The abstraction is mostly opaque, but the designer must know where to look behind it.


### 6.7.3 Civil Engineering: Standardized Materials


Concrete with a specified compressive strength (28-day strength of 25 MPa, for example) is an abstraction. The concrete's actual composition (cement type, water-cement ratio, aggregate gradation, admixtures) is hidden behind the strength specification. Designers specify the strength; suppliers produce concrete that meets the strength.


The abstraction works because the design properties (compressive strength) capture the relevant behavior for most structural applications. The abstraction leaks: certain applications (high-temperature exposure, freeze-thaw cycling, marine environments) are sensitive to properties that compressive strength does not capture (porosity, chloride permeability, freeze-thaw durability). Designers in those domains know to specify additional properties.


The pattern: the abstraction works in the common case and the senior engineer knows where to bypass it in special cases. The abstraction is a tool, not a religion.


### 6.7.4 Chemical Engineering: Unit Operations


Chemical engineering organizes plant design around "unit operations": distillation columns, heat exchangers, reactors, separation units. Each unit operation has a defined function (separating two components by boiling-point difference; transferring heat from one fluid to another; converting input chemicals to output chemicals; separating a mixture into components by some property).


The abstraction is the function. The implementation (the specific column geometry, the specific heat-exchanger tube design, the specific reactor catalyst) is the engineer's choice. A plant design engineer can sketch a process flow diagram with unit operations as boxes, then dive into the implementation of each box separately.


Unit operations as an abstraction was a major advance in chemical engineering, dating to the early 20th century. Before unit operations, chemical engineers designed each plant from scratch. After, plants could be designed by composing well-understood unit operations. The discipline scaled.


The abstraction leaks: unit operations interact in non-obvious ways (a downstream column's composition depends on the upstream reactor's selectivity), and the senior engineer learns where the interactions matter. The abstraction is opaque most of the time and selectively transparent where it matters.


> **Wow fact #2**: The transistor was invented at Bell Labs in 1947. The integrated circuit (multiple transistors on a single chip) was invented in 1958, by Jack Kilby at Texas Instruments and Robert Noyce at Fairchild Semiconductor. The microprocessor (a complete CPU on a single chip) was developed in 1971, by Federico Faggin and his colleagues at Intel. In each transition, a new layer of abstraction was added. The transistor abstracted the vacuum tube; the IC abstracted the transistor; the microprocessor abstracted the IC. Each abstraction made it possible to build vastly more complex systems. By 2026, a typical smartphone CPU has on the order of 10 billion transistors, organized through dozens of layers of abstraction (transistors to gates to functional units to cores to systems-on-chip to operating systems to applications). No single human can hold the full design in their head. The abstractions are how the species builds the smartphone.


## 6.8 The Boundary as Contract


Once a boundary is drawn, the interface across it is a contract. The implementations on either side rely on the contract being honored. The senior engineer's discipline is to design contracts that can be honored over time, and to honor them.


A contract has several parts:


- **Inputs**: what does the caller provide?
- **Outputs**: what does the implementation produce?
- **Side effects**: what other state does the implementation affect?
- **Errors**: what failure modes does the implementation expose?
- **Performance**: what timing or resource guarantees does the implementation make?


A contract that specifies inputs and outputs but not side effects is a partial contract. A caller may rely on the side effects (or the absence of them) without realizing the contract did not specify. When the implementation changes its side effects, the caller breaks even though the contract was not technically violated.


A specific anti-pattern: contracts specified only by examples. "Here are five examples of correct usage." The examples are illustrative, not specifications. Implementations may pass all five examples while still breaking other valid usages. Real contracts specify the rules, not just instances.


A specific positive pattern: contracts that include error behavior. "If the caller provides null, this function returns null. If the caller provides a value greater than INT_MAX, this function throws an OverflowException." The error behavior is part of the contract; callers can rely on it. Implementations cannot change error behavior without breaking the contract.


For software interfaces, this is the basis of versioning. A breaking change to a contract requires a major version bump. A non-breaking change (adding new functionality without removing or altering existing functionality) requires only a minor version bump. The discipline of contract management is what makes software ecosystems work; without it, every dependency upgrade would risk breaking every dependent.


## 6.9 The Cost of Crossing Boundaries


Boundaries have a cost. Every call across a boundary pays:


- A function call (microseconds).
- A network call (milliseconds; sometimes seconds).
- A serialization step (microseconds to milliseconds).
- A context switch in a multi-threaded system.
- A potential failure (the boundary itself can fail; the network can drop, the function call can throw an exception).


A system with too many fine-grained boundaries pays this cost too often. A system with too few boundaries does not pay the cost but loses the benefits of decomposition.


The senior engineer's calibration: draw boundaries where the benefit of decomposition exceeds the cost of crossing. For most applications, this means coarse-grained boundaries that hide significant amounts of complexity behind each interface, with fine-grained internal structure that is not exposed.


A specific example: microservices vs. monoliths. A microservices architecture draws boundaries between many small services, each with its own deployment and communication interface. A monolith draws boundaries within a single deployable artifact. Microservices have higher boundary-crossing costs (network latency, serialization, partial-failure handling) but allow independent deployment of services. Monoliths have lower boundary-crossing costs but require coordinated deployment.


The right choice depends on context. Small teams with tightly coupled work often benefit from monoliths. Large organizations with many teams often benefit from microservices. Treating one as universally right and the other as universally wrong is a category error: both are valid responses to different contexts.


The early 2010s' enthusiasm for microservices, followed by the late 2010s' partial retreat, illustrates the discipline. Many teams adopted microservices because they were the fashion, paid the boundary-crossing costs, and discovered that their team size and coupling did not justify the cost. The discipline of boundary-cost-benefit analysis would have warned them; the fashion did not.


## 6.10 Pri's Abstraction Education


In Pri's third year, the alerting subsystem had grown entangled enough that a refactor was unavoidable. Pri's first cut drew module boundaries by file layout — and the senior architect's review surfaced the standard problem: file boundaries are incidental, responsibility boundaries are essential. The second cut drew by responsibility, but the boundary between alert-evaluation and customer-configuration leaked: every alert evaluation needed to cross it. The third cut redesigned the interface to expose a periodically-refreshed configuration snapshot, paying the boundary cost once per refresh rather than once per alert. The lesson Pri took away was specific: good abstraction boundaries are not what they look like in a diagram, they are what they cost in production.


## 6.11 Common Pitfalls


A few patterns to watch for:


- **Abstracting too early.** Build the concrete first; abstract when you have multiple concretes. Premature abstraction is the most common abstraction mistake.
- **Abstracting too much.** Not every responsibility needs to be a separate module. The cost of a boundary is real; it must be earned.
- **Drawing boundaries by file or directory rather than by responsibility.** File organization is incidental; responsibility is essential.
- **Forgetting that abstractions leak.** Every non-trivial abstraction has a leak. Know where yours leaks; do not pretend they do not.
- **Treating contracts as suggestions.** A contract that callers cannot rely on is not a contract. Honor it; if you cannot, change it deliberately, with versioning.
- **Confusing "more layers" with "better design."** A system with too many layers is harder to understand and slower to operate. Layers are useful when they hide significant complexity. Trivial layers (interfaces with one implementation, wrappers around wrappers) are often noise.


> **Wow fact #3**: The Linux kernel, as of the mid-2020s, has approximately 30 million lines of code. It is the most-used kernel in the world, running on phones, servers, embedded devices, and supercomputers. The codebase is maintained by thousands of contributors across hundreds of organizations. No single person understands the whole thing. The reason it remains workable is its abstraction architecture: the kernel is divided into subsystems (memory management, process scheduling, file systems, networking, device drivers), each with defined interfaces. A driver developer can work on a network driver without understanding the file system. A file system developer can work on a file system without understanding the scheduler. The abstractions are not perfect (Linux has plenty of subsystem interactions that leak), but they are good enough for the system to scale across decades and developers. This is what Parnas was advocating in 1972, applied at a scale he probably did not imagine.


## 6.X Exercises


### Concept Check


**Q1.** State Parnas's information-hiding principle and explain why it differs from "decomposition by step."


Hint
The chapter opening describes both. The difference is in what the modules know about each other.


**Answer:** Parnas's information-hiding principle says that a system should be decomposed so that each module hides design decisions that might change, exposing only a stable interface to other modules. Decomposition by step splits a system based on its sequence of operations: each step in the algorithm becomes a module. Parnas showed that step-based decomposition produces modules that share knowledge of intermediate data structures, so changes to one ripple to many. Information-hiding decomposition draws boundaries so that each module's internal decisions are private; changes to those decisions stay confined. The difference is the criterion: information hiding asks "what could change?" and hides those things; step-based decomposition asks "what does the algorithm do?" and exposes the steps.


**Q2.** What is a "leaky abstraction" and why is it inherent rather than a design failure?


Hint
Section 6.5 develops the concept. The "inherent" part is about information theory.


**Answer:** A leaky abstraction is an abstraction whose hidden implementation details affect the behavior in ways the abstraction does not capture. Examples: TCP hangs in network partitions; ORMs generate slow SQL; virtual memory swaps to disk. Leaks are inherent because abstraction inherently loses information: the abstraction summarizes some properties of the implementation and hides others, and the hidden properties sometimes matter. The senior engineer accepts that abstractions leak and learns where each abstraction leaks; they bypass the abstraction in cases where the leak matters and use it in cases where it does not. Treating leaks as design failures rather than inherent properties leads to over-investment in trying to hide what cannot be fully hidden.


**Q3.** What is the "three-uses rule" and what failure mode does it prevent?


Hint
Chapter 2 introduced it briefly; this chapter expands.


**Answer:** The three-uses rule says: do not abstract until you have at least three concrete instances of the thing you are abstracting. With three instances, you can see what they have in common and where they differ; the abstraction can be drawn around the common properties. With one or two, you are guessing at what the abstraction should look like. The rule prevents premature abstraction: the building of an abstraction before the problem is understood, which produces an abstraction shaped by guesses rather than evidence. Premature abstractions either go unused (one implementation, no reuse benefit) or become wrong-shape abstractions (multiple implementations that do not fit the abstraction). Both add cost without benefit. The rule is a heuristic, not a law; sometimes early abstraction is justified (when the design is well-understood from prior work). Most of the time, waiting for three instances is the better practice.


**Q4.** What is the difference between drawing module boundaries by file and drawing them by responsibility?


Hint
Section 6.10 (Pri's refactoring) shows both. The file boundary is incidental; the responsibility boundary is essential.


**Answer:** Drawing boundaries by file uses the codebase's existing organization (which files are in which directory) as the boundary. This is incidental: the file organization may reflect how the code was written, not how its responsibilities decompose. Drawing boundaries by responsibility identifies what each module is responsible for and groups code by that responsibility, regardless of where the code currently lives. The responsibility-based boundary aligns with reasons to change (Parnas's principle): when a single responsibility changes, the corresponding module changes, and other modules are unaffected. The file-based boundary may scatter a single responsibility across files or combine multiple responsibilities into one file; either way, changes propagate unpredictably. The discipline is to draw boundaries by responsibility and to reorganize files to match.


### Application Problems


**Q1.** A team is building a new feature: an admin panel for customer support to look up customer accounts, view their billing history, and reset their passwords. Identify three abstraction boundaries the team should draw and explain what each boundary hides.


Hint
Think about responsibilities: looking up customers, viewing billing, resetting passwords. Each is a distinct responsibility.


**Answer:**


Three boundaries, each hiding a separate concern:


1. *Authentication-and-authorization boundary*: hides the details of how admin users are authenticated and what permissions they have. The admin panel calls "isAdmin?" without knowing whether authentication is via SSO, password, or hardware token. This boundary lets the auth system change without affecting the panel.


2. *Customer-data boundary*: hides the details of how customer accounts are stored. The admin panel calls "getCustomer(id)" without knowing whether the customer data lives in one database or three. This boundary lets the customer-data architecture change without affecting the panel.


3. *Audit-logging boundary*: hides the details of how admin actions are logged. The admin panel calls "logAction(actor, action, target)" without knowing whether the log goes to a database, a file, or a remote logging service. This boundary lets the logging mechanism change without affecting the panel, which matters because audit logs may need to support compliance requirements that change over time.


Other valid boundaries: the billing data, the password-reset workflow, the search interface. The exercise demonstrates that any non-trivial feature has multiple natural boundaries, and the team should choose deliberately rather than letting boundaries emerge implicitly.


**Q2.** Look at your project from the portfolio. Identify one abstraction in your project (an interface, a module, a layer) and ask: where does it leak? What information does it hide that you sometimes need?


Hint
Every non-trivial abstraction leaks somewhere. The leak is often visible in code that "knows" about the implementation behind the interface.


**Answer:** This is a self-reflection exercise. A representative answer:


"On my project, we used an HTTP client library to call third-party APIs. The library abstracted HTTP details (connection pooling, retries, timeouts) behind a simple 'send request, get response' interface. The abstraction leaked in two ways:


1. *Timeout behavior.* The library had default timeouts that sometimes did not match what we needed. Some API calls were quick (under 100 ms typically); others were slow (could take seconds). The default 30-second timeout was too long for the quick calls (we wanted to retry faster) and too short for the slow ones (we wanted to wait longer). The abstraction hid the timeout, but the timeout mattered. We had to drop the abstraction and configure timeouts per call.


2. *Connection pooling.* Under high load, we discovered that the library was holding connections longer than we expected, leading to a slow connection-pool exhaustion. The pool behavior was hidden behind the abstraction. Once we discovered the issue, we had to look at the library's implementation to understand the leak.


The lesson: the abstraction was useful 95% of the time and unhelpful in the 5% of cases that mattered most. The discipline was to know that the abstraction was leaking before it caused production issues, which we did not do until production issues forced us to look."


This kind of reflection, accumulated across projects, builds the senior engineer's intuition for where abstractions tend to leak.


**Q3.** A team has a choice between using a high-level web framework (which provides many built-in features but constrains how code is organized) and writing a custom request-handling layer (which is more flexible but requires more code). Walk through the abstraction-discipline questions: when does each choice make sense?


Hint
Frameworks are bigger abstractions that give more and constrain more. Custom code is a smaller abstraction with more flexibility and more responsibility.


**Answer:**


The high-level framework makes sense when:


- The team's needs fit within the framework's design assumptions.
- The team prioritizes development speed over flexibility.
- The team has many engineers who already know the framework.
- The features the framework provides (routing, ORM, templates, auth) match the application's needs.
- The team is willing to accept the framework's constraints in exchange for not having to build the equivalent.


The custom layer makes sense when:


- The team's needs do not fit the framework's assumptions.
- The team prioritizes flexibility and control.
- The team has the bandwidth to build and maintain the equivalent of what the framework provides.
- The performance or scale requirements exceed what the framework can deliver.
- The application's lifecycle is long enough that being locked into a framework would be costly.


The discipline is to recognize that both are abstraction-level choices. The framework is a higher-level abstraction (more given, more constrained); custom code is a lower-level abstraction (more flexible, more responsibility). The right choice depends on the team's context, not on a universal "frameworks are better" or "custom is better" answer.


A common failure mode in either direction:


- A small team that picks custom code "for flexibility" and spends a year building features the framework would have given them.
- A large team that picks a framework "for speed" and spends a year fighting framework constraints that do not match their needs.


The senior engineer's contribution is to ask: what does our team actually need, and which abstraction level fits?


### Think Deeper


**Q1.** The chapter argued that hierarchical abstraction is the dominant organizing principle for engineered systems beyond a certain scale. Are there alternatives? When might a non-hierarchical organization be preferable?


**Discussion:** Hierarchical abstraction is dominant but not universal. Alternatives exist:


- *Flat organization.* For small systems, the cost of hierarchy may exceed the benefit. A 1000-line script with no internal hierarchy may be more readable than the same logic split into many small modules.
- *Network organization.* Some systems are organized as networks of peers rather than hierarchies. Distributed-systems gossip protocols, peer-to-peer file sharing, and certain consensus algorithms operate without a hierarchy. Each node is equivalent to its peers.
- *Event-driven organization.* Systems that respond to events can be organized as a set of event handlers that do not form a hierarchy. Events flow; handlers respond. The structure is more like a graph than a tree.
- *Heterarchy.* Some biological and organizational systems have multiple overlapping hierarchies, none of which dominates. The mammalian brain, organizational matrices, and certain ecosystem models are heterarchical.


When might non-hierarchical organization be preferable? Cases where the system's responsibilities do not decompose cleanly into a tree:


- Systems with many cross-cutting concerns (security, logging, monitoring, transactions). These are often handled with aspects or middleware that cut across the hierarchy.
- Systems where local autonomy matters more than global coordination. Distributed systems often prefer flat organization for resilience.
- Systems modeling phenomena that are inherently graph-shaped: knowledge graphs, social networks, dependency graphs.


The hierarchical bias of most engineering thinking is a useful default but not a universal law. The senior engineer's discipline is to recognize when hierarchy fits the problem and when it does not, and to choose the organization that fits.


**Q2.** The chapter described the early-2010s enthusiasm for microservices and the late-2010s partial retreat. What does this pattern tell us about how engineering disciplines learn?


**Discussion:** The microservices cycle is a textbook case of a discipline learning by overshooting. The pattern:


1. A new abstraction (microservices) is introduced to solve a real problem (large teams cannot coordinate on a monolith).
2. Some teams adopt it for the right reasons and benefit.
3. Other teams adopt it because it is fashionable, without checking whether their context matches.
4. The teams that adopted for fashion experience the costs without the benefits.
5. The discipline retreats: teams reconsider, and some return to monoliths or to "modular monoliths" that capture some microservices benefits without the costs.
6. The discipline matures: the question becomes "when do microservices fit?" rather than "are microservices good?"


This pattern repeats across engineering. It happened with object-oriented programming in the 1990s (early enthusiasm, later moderation). It happened with agile methods in the 2000s. It happened with cloud-native architectures in the 2010s. It is happening with AI-assisted development now.


The lesson: engineering disciplines learn by trying. Trying produces both successes and overshoots. The overshoots are not failures; they are how the discipline calibrates. A discipline that never overshoots is probably not exploring; a discipline that always overshoots has not learned to calibrate.


The mature engineer recognizes this pattern and resists fashion-driven adoption. When a new abstraction is in vogue, the question is "does it fit my context?" not "is it the new way?" Engineers who can answer the first question, regardless of what is in vogue, tend to make better decisions over their careers.


**Q3.** The Linux kernel example showed an abstraction architecture that scales to 30 million lines of code and thousands of contributors. What has to be true about an abstraction architecture for it to scale that far?


**Discussion:** Several properties:


- *Stable interfaces over decades.* The Linux kernel's syscall interface has been roughly stable for thirty years. Applications written in the 1990s often still work. This stability is what allows the userspace ecosystem to invest in the kernel without fear of breakage.
- *Well-documented contracts.* Linux subsystem interfaces are documented with enough specificity that contributors can understand them without reading the implementation.
- *Modular ownership.* Different subsystems have different maintainers, who can make changes within their subsystem without coordinating with others. The boundaries are real organizational boundaries, not just code boundaries.
- *Cross-cutting concerns handled deliberately.* Logging, security, and other cross-cutting concerns are addressed with frameworks (lockdep, KASAN, etc.) that subsystem developers can use without inventing their own.
- *Selective transparency.* The kernel's interfaces hide most implementation details but allow selective inspection (procfs, debugfs, ftrace) for diagnosis. The abstractions are opaque most of the time and selectively transparent where it matters.
- *A culture of code review.* The maintainers' acceptance criteria for new code include alignment with the abstraction architecture. Code that violates the architecture is rejected or rewritten. The architecture is enforced socially as well as technically.


Few engineering systems combine all of these. The Linux kernel is an example of what is possible when they are combined. Most systems achieve a subset and pay corresponding costs.


For the senior engineer in a smaller system: which of these properties can you bring to your system? Stable interfaces, documented contracts, modular ownership, and a culture of review can all be cultivated even at small scale. The Linux example is not a model to copy in detail (most projects are not 30-million-line kernels) but a demonstration of what mature abstraction architecture can support.


## Chapter Summary


This chapter developed abstraction and modularity as the fourth move in engineering thinking. Parnas's information-hiding principle is the foundational insight: decompose systems by what could change, not by what the algorithm does. Abstractions are not free; they have indirection cost, specification cost, mismatch cost, and the most insidious wrong-abstraction cost. The three-uses rule resists premature abstraction.


Levels of abstraction organize systems hierarchically (the Internet protocol stack, the Linux kernel, an aircraft engine). Boundaries should be drawn at responsibilities, not at files. Abstractions leak; senior engineers know where their abstractions leak and respond accordingly. Contracts across boundaries must be specified completely (inputs, outputs, side effects, errors, performance) and honored over time.


Cross-disciplinary examples (standard fasteners, integrated circuits, standardized concrete, chemical unit operations) illustrated that abstraction discipline transfers across engineering. Pri's third-year refactoring showed the discipline in practice: drawing boundaries badly the first time, refining them in response to feedback, eventually drawing them well enough that subsequent changes did not break the system.


Chapter 7 takes the next move: robustness vs. optimization. The chapter develops the discipline of designing for the worst case in proportion to the consequence of failure, with cross-disciplinary examples from aerospace and software.


> **Reader's project portfolio prompt for Chapter 6**: Identify the major abstraction boundaries in your project. For each boundary, write one sentence about what is hidden behind it. Then identify one boundary that, in retrospect, was drawn poorly: either too tightly (hiding things callers needed), too loosely (exposing things that should have been private), or in the wrong place (separating things that belong together, or combining things that should be separate). What would you do differently?


> **Closing line**: An abstraction is a promise about what you can ignore. The senior engineer makes the promise carefully, knowing that the things hidden are still there.


© Socratopia — socratopia.app← PreviousFailure ModesNext →Robustness vs. Optimization•*Pick one boundary in your own project that you'd draw differently today: too tight, too loose, or just in the wrong place. What would the system feel like if you redrew it now?

Download FreeSocratopia · No reading required · No language barrier