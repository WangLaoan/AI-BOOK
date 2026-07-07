# Chapter 7: Static vs Dynamic Typing: The Honest Debate


By 2012, Microsoft's Bing team was maintaining a JavaScript codebase that had grown to roughly a million lines. Bugs that should have been caught the moment a programmer typed them were instead surfacing weeks later in production: missing properties, mis-spelled function names, incompatible objects passed where particular shapes were expected. The dynamic-typing tax (the price the language extracted for letting you write `x.foo` and discover only at runtime whether `x` had a `foo`) had compounded into something measurable, expensive, and slow.


So Anders Hejlsberg's team built TypeScript: JavaScript with optional static types. Not a new language; a layer over JavaScript. You could adopt it gradually, file by file, function by function. Existing JavaScript continued to work; new code got better tooling.


The bet was risky. Static type systems had been added to dynamic languages before, with mixed success (Strongtalk for Smalltalk; Strict mode in JavaScript itself; Python's optional annotations from PEP 3107, then PEP 484 in 2014). None had captured the developer ecosystem. Most languages with "optional types" added on after the fact end up with the types being ignored by most users.


TypeScript was different. By 2018 it was the fastest-growing language on GitHub. By 2022 it was the de facto front-end language for serious JavaScript work; React, Angular, the major frameworks all defaulted to TypeScript or strongly supported it. By 2026, "TypeScript" and "JavaScript" are nearly synonymous in professional codebases; raw JavaScript is for scripts, one-offs, and pedagogy.


This is the 2015-2026 data point we will refer back to throughout this chapter and Chapter 10. **Dynamic typing at small scale is faster; static typing at large scale wins**, decisively, in real measurements over millions of lines and thousands of developers.


But this is not the whole story. The dynamic-typing community has its own data: Python's dominance in data science, machine learning, scientific computing, scripting. Ruby's hold on web back-end (Rails) for a decade. Lua's dominance in game scripting. The languages people *reach for* when they want to ship something fast tend to be dynamic. Not always. Often.


This chapter takes the honest debate seriously. We will not declare a winner. We will see the evidence on both sides, lay out the technical mechanisms each side relies on, and equip you to make the choice for your own work, or, more importantly, to *direct* AI tools to make the choice well.


## 7.1 What "Static" and "Dynamic" Actually Mean


The terms "static" and "dynamic" get used loosely. We need precise definitions.


**Static typing**: types are determined at compile time, before the program runs. The compiler checks that every operation is consistent with the types involved and refuses to compile programs that aren't.


**Dynamic typing**: types are determined at run time, while the program is executing. Operations are attempted on values; if a value doesn't support an operation, an error is raised (or coerced, depending on language).


These are properties of the *type checker* (when does it run?), not properties of the language as a whole. Several confusions are worth clearing up:


**Static ≠ statically allocated.** C has static typing and dynamic allocation (you can `malloc`). Haskell has static typing and garbage collection. The two are independent.


**Dynamic ≠ slow.** Lua, especially LuaJIT, is dynamically typed and extremely fast. JavaScript via V8 is dynamically typed and fast. The performance is mostly a consequence of implementation effort, not the typing discipline itself.


**Static ≠ verbose.** Haskell's Hindley-Milner inference (Ch 8) means most Haskell programs have no type annotations on local definitions. Rust's inference is also strong. Static typing in 2026 does not require Java's `Map&#x3C;String, List&#x3C;Integer>>` ceremony unless you choose Java.


**Dynamic ≠ untyped.** Dynamically typed languages still have types: `1` is an integer, `"foo"` is a string, `[1, 2, 3]` is a list. The types are *attached to values* at runtime rather than *attached to variables* at compile time. The phrase "dynamically typed" is precise; the phrase "untyped" usually means "values have no types at all" (only assembly language and the lambda calculus qualify).


**Static ≠ sound.** A static type system that *proves* the absence of type errors is sound. TypeScript is famously *unsound*: it has escape hatches (`any`, type assertions) that let you smuggle wrong types past the checker. Haskell and OCaml are sound. The distinction matters and we'll return to it.


The clean conceptual picture:


- **Dynamically typed**: types live on values; the runtime checks at every operation.
- **Statically typed**: types live on variables and expressions; the compiler checks at compile time.
- **Soundly statically typed**: the compiler's checks are correct enough that no type error can occur at runtime (given certain assumptions like "no `unsafe` blocks", "no `eval`", etc.).
- **Gradually typed**: a hybrid where some parts of the program have static types (checked at compile time); other parts have dynamic types (checked at runtime); the boundary is explicit. TypeScript, Python with type hints, Sorbet for Ruby, and several others occupy this space. We return to gradual typing in §7.6.


## 7.2 The Honest Case for Dynamic Typing


Dynamic-typing advocates do not, in 2026, argue that dynamic typing is best for every program. They argue specific things, and the specific things are mostly correct:


**1. Dynamic typing is faster to *prototype* in.** When you don't know the shape of your data (when you're experimenting with what fields a `User` object should have, what arguments a function should take, how data flows through your pipeline), typing every shape in advance is friction. Dynamic typing lets you grow the program shape as you grow your understanding. Each iteration produces working code immediately; you don't have to "satisfy" the type checker before you can run a fragment.


This is real and matters most in data science (where the data is the unknown), in research code (where the algorithm changes daily), in scripts (where the lifecycle is hours not years), and in the early days of any project.


**2. Dynamic typing reads less cluttered for casual readers.** A Python or Ruby script is closer to natural language than a Haskell or Java equivalent. For a programmer reading code in a domain they don't know, the absence of type signatures is a feature: they can focus on the algorithm without first decoding the types.


This matters for educational code, for examples in documentation, and for scripts shared across teams with varying expertise.


**3. Dynamic typing is more flexible for late binding.** Patterns like duck typing ("if it walks and quacks like a duck, treat it as a duck") are natural in Python and Ruby. You can pass any object that happens to have the right methods, regardless of whether it's a "Duck" by inheritance. Static type systems can do this (Go's structural interfaces, Haskell's type classes, Rust's traits) but at the cost of more upfront design.


For plugin architectures, REPL-driven development, and notebook-style exploration, late binding is genuinely valuable.


**4. Dynamic typing has lower entry cost.** A new programmer can learn Python and be productive in weeks. The same programmer learning Rust takes months. The learning curve is real; the time-to-first-shipped-product matters.


This matters enormously for teaching, for democratizing programming, for one-off automation by non-programmers. The bulk of programs written in 2026 are probably notebook cells in Python, and that's fine.


**5. Dynamic typing matches some domains naturally.** Symbolic computation (Lisp), text processing (Perl historically, Python now), system administration (shell), scientific computing (Python+NumPy), exploratory data analysis (R, Julia, Python): in all of these the program shape is highly variable and types are not the primary axis of correctness. Forcing static types onto these domains often produces awkward code (witness the contortions of writing scientific computing in Haskell).


**The honest dynamic-typing position in 2026**: dynamic typing is the right default for early-stage, exploratory, scripting, and educational work. As programs mature, scale, and ship, the choice becomes less clear.


## 7.3 The Honest Case for Static Typing


Static-typing advocates do not, in 2026, argue that static typing eliminates all bugs. They argue more specific things, and the specific things are also mostly correct:


**1. Static typing catches an enormous class of bugs at compile time.** Mis-spelled property names. Missing arguments. Wrong-order arguments. Passing `null` where an object is expected. Calling a method that doesn't exist. In dynamic languages, all of these surface at runtime, usually at the worst time (in production, far from the cause). In static languages, they surface at compile time, immediately, with precise error messages.


Empirical studies of TypeScript-adopting JavaScript codebases find roughly 15% of bugs are of this category, a meaningful fraction.


**2. Static typing enables much better tooling.** Autocomplete: a static type system knows the exact methods available on a value, so autocomplete is precise. In dynamic languages, autocomplete is heuristic: it guesses, often wrongly. Find-references, go-to-definition, rename-symbol, refactoring: all are dramatically more accurate with static types. A statically typed language with good tooling (Rust with rust-analyzer, TypeScript with the TypeScript language server) gives the developer a profoundly different editing experience.


For code over 10,000 lines, the tooling difference dominates the syntax difference.


**3. Static typing is documentation.** A function signature `def get_user(id: int) -> User | None` tells you what the function takes and returns. Reading such a function, you know the contract before reading the body. In dynamic Python, the same function would be `def get_user(id):` and you have to read the body, or hope the docstring exists and is current, to know the contract.


This compounds in large codebases where you can't read every function.


**4. Static typing makes refactoring safe.** Rename a method? The compiler tells you every caller that needs updating. Change a field's type? The compiler tells you every use that's now inconsistent. In dynamic languages, refactoring at scale is terrifying: you change something, run the tests, hope the tests cover everything, deploy, watch the error logs.


This is the empirical Microsoft-Bing-and-TypeScript point. At small scale, both work. At large scale, dynamic-typing refactoring is unsustainable.


**5. Static typing forces design.** When you have to write down the types of your data and functions, you have to think about them. Many "designs" in dynamic-typed code are implicit: the structure of objects is whatever the code happens to construct. Static typing makes the design explicit and forces you to confront whether the design makes sense.


This is a feature and a cost. The feature: better design. The cost: more upfront work, even for code that might be thrown away.


**6. Static typing scales to teams.** Five people working on the same dynamically typed codebase can usually keep each other's mental models aligned by talking. Fifty people cannot. The type system is the contract that lets fifty people work on the same codebase without constant coordination: the compiler enforces the boundaries between modules, between teams, between subsystems.


This is the largest, hardest-to-overstate point. Static typing scales socially in a way dynamic typing does not.


**The honest static-typing position in 2026**: static typing is the right default for code that will be maintained, scaled, refactored, and shipped to users. For prototyping and small scripts, the trade-off is closer.


## 7.4 The TypeScript-on-JavaScript Data Point


We've alluded to it repeatedly; now we look closely.


The empirical experiment: starting around 2012, large JavaScript teams adopted TypeScript. Some adopted from scratch; others migrated existing codebases incrementally. By 2026, the adoption is overwhelming in serious front-end engineering.


What does the experiment tell us?


**1. The transition is *possible*.** Many languages claim to support gradual adoption of types. Most fail because the friction is too high. TypeScript succeeded because: (a) it was a strict superset of JavaScript (any JavaScript file is valid TypeScript); (b) types are optional and erased at runtime (no runtime cost); (c) the type system was designed to model real JavaScript patterns, not to refuse them. The lesson: gradual typing requires accommodating the existing dynamic code, not replacing it.


**2. Productivity increases at scale.** Multiple internal studies at Microsoft, Google, Facebook, and Airbnb (some published, some leaked) report 15-30% reductions in defect density after TypeScript adoption, with no significant productivity loss. New code in TypeScript is *not slower to write* than JavaScript: the IDE help (autocomplete, signature info) compensates for the typing overhead.


**3. The benefit is uneven across teams.** Small teams (under 10 people) report smaller benefit; very large teams (100+) report dramatic benefit. The compounding factor is the *number of people who need to maintain code they didn't write*. Static types are most valuable for that audience.


**4. Some dynamic patterns are hard to type.** JavaScript has highly dynamic patterns (deep prototype chains, runtime method addition, `eval`, `with`, dynamic property names) that TypeScript struggles to model. The pragmatic response: typing engineers learn the subset of TypeScript-friendly patterns; the rest of JavaScript becomes uncommon.


**5. Sound is not always the goal.** TypeScript is unsound by design: `any`, type assertions, and structural typing all let bugs through. The trade-off was: TypeScript can model *more JavaScript* by being unsound than a sound type system could. The pragmatic call has paid off enormously. Sound static typing (Flow, ReScript, PureScript, Elm) has smaller adoption.


**The takeaway**: TypeScript succeeded because it was sufficiently *easy to adopt* and provided *immediate visible benefits* in the form of better tooling and earlier error detection. The TypeScript model (gradual typing with structural types, accommodating the dynamic semantics of the host language, prioritizing tooling-friendliness over soundness) is the modern template for adding types to a dynamic language. Sorbet for Ruby, mypy/pyright for Python, Hack for PHP all follow it.


This is a worldview shift, codified empirically. Five years ago, "JavaScript with optional types" was a curiosity. Today, "TypeScript-style gradual typing" is the consensus answer for adding types to legacy dynamic codebases.


## 7.5 Thread C, Lie #3: Confusing Static Typing With Type Safety


This is the chapter to anchor Thread C's Lie #3: AI tools (and many programmers) routinely conflate "is statically typed" with "is type safe".


**Static typing** means the type checker runs at compile time.


**Type safety** is a separate property: the language guarantees that operations on values are consistent with the values' types. A type-safe language might say "you cannot multiply two strings" *or* might say "if you try to multiply two strings, here is the well-defined behavior (string repetition? error?)," but it does not say "the program will silently corrupt memory or produce arbitrary results".


A language can be **dynamically typed and type safe** (Python: trying to multiply a string and an integer gives a `TypeError`, not undefined behavior). A language can be **statically typed and type-unsafe** (C: you can cast a pointer to int and back, getting undefined behavior; you can free a pointer and use it; you can read past an array's end).


The TypeScript pattern is a sharp illustration of "static typing without type safety":


```
function get_user_name(u: User): string {
  return u.name;
}

const data: any = JSON.parse(maybeFetched);
const user = data as User;
console.log(get_user_name(user));  // TypeScript says: fine. Runtime may say: undefined.name.
```


If `data` doesn't actually have a `name` field, `get_user_name(user).name` evaluates to `undefined`. The TypeScript compiler said "fine, `user` is a `User`", but at runtime, `user.name` is undefined and the next operation (whatever uses the returned string) is undefined behavior: silent string `"undefined"` propagation, possibly through to user-facing UI as the literal string "undefined".


The lie that AI tools commit (and that many programmers internalize): "I declared the types, so the code is type safe." No. You declared the types; the *checker* trusted you; if you lied (via `as`, via `any`, via untyped JSON parsing), the checker had no defense, and the runtime had no defense either.


Sound static type systems (Haskell, OCaml, Rust without `unsafe`) eliminate this. The type checker's guarantee is *real*: if the program compiles, certain classes of errors cannot occur at runtime. The cost is that you cannot smuggle wrong values into the type system; you must use proper parsing (or proper opaque types) to enter the type-safe world.


For working programmers in 2026, the practical takeaway:


- **Dynamic typing + runtime checks** = type safe in a different way. Python's `TypeError` is a real safety guarantee: operations on wrong types raise predictable errors. The bugs are at runtime, but they are *bugs in the right place* (where the bad value was used), not arbitrary corruption.
- **TypeScript-style unsound gradual typing** = type-checker assistance, not type safety. The checker catches many bugs but cannot guarantee absence. You still need integration tests, runtime validation at boundaries, and defensive defaults.
- **Sound static typing (Haskell, Rust, OCaml)** = real type safety, with the cost of more upfront discipline.


When an AI tool generates TypeScript code with `as User` everywhere, the AI is giving you the *appearance* of safety while preserving the dynamic-typing-style runtime risks. The senior engineer sees this and replaces the `as` with a real validation (using `zod`, `io-ts`, manual checks). The AI thinks "the types are declared; the code is correct"; the senior engineer thinks "the types are *claimed*; the runtime will say otherwise". Lie #3 in action.


## 7.6 Gradual Typing: The Synthesis


Gradual typing emerged as a serious idea in 2006 (Siek and Taha). The setup: a single language supports both statically typed and dynamically typed regions, with explicit boundaries between them. Code in the typed region gets compile-time guarantees; code in the dynamic region is checked at runtime. Where the two meet, runtime checks (or "casts") enforce the boundary.


TypeScript is the most popular implementation of (a variant of) gradual typing in 2026. Other prominent ones:


- **Python with type hints (PEP 484, 2014)** + **mypy** or **pyright** for checking. Adoption has grown; most major libraries now ship with type hints. The typing is unsound (you can lie via `cast` or untyped functions).
- **Sorbet for Ruby** (built by Stripe, first open-sourced in 2019). Similar to TypeScript: structural-ish typing, gradual adoption.
- **Hack for PHP** (built by Facebook, first released 2014). Pioneered many of the patterns later seen in TypeScript and Sorbet.
- **Flow for JavaScript** (Facebook, 2014, mostly abandoned in favor of TypeScript by 2022). Soundness-aiming, never reached mainstream adoption.
- **Elm**: sound, ML-flavored typing, niche but loved.
- **Reason / ReScript**: OCaml's type system, applied to JavaScript output. Sound, niche.


The taxonomy of "kinds of gradual typing":


**1. Unsound gradual (most popular):** TypeScript, Python with mypy, Sorbet. Type checker catches many bugs, but unsound features (`any`, `cast`, untyped escape hatches) let bugs through. The benefit: easy to adopt; works with messy legacy code. The cost: false sense of safety.


**2. Sound gradual:** Flow, Elm, ReScript. Type checker is sound; untyped code at boundaries is checked at runtime via casts. The benefit: real safety guarantees. The cost: harder to adopt incrementally; runtime casts add performance overhead; harder to model dynamic patterns.


**3. Strict statically typed with no dynamism:** Haskell, OCaml, Rust, Java. Not gradual at all; everything is typed up front. The benefit: maximum safety, maximum tooling, maximum optimization potential. The cost: highest upfront design effort; not friendly to "throw together a script" workflows.


**4. Dynamic with optional types as documentation:** Lisp's `the` annotations, untyped Python pre-3.5. Types may be present but unchecked. Mostly historical now; modern languages either commit to checking or omit types entirely.


The consensus playbook today:


- **Greenfield, performance-critical, long-lived code**: Rust, Go, Swift, Kotlin. Statically typed from the start.
- **Greenfield, exploratory, fast-iteration code**: Python with type hints (added as the design stabilizes), JavaScript-then-TypeScript, Julia.
- **Migrating legacy dynamic codebases**: gradual typing (TypeScript for JS, mypy/pyright for Python, Sorbet for Ruby). Migrate file by file; never block a release on the migration.
- **Domain-specific or research code**: stay dynamic (Python for ML, R for stats, Lua for game scripting). The cost of adopting types is high; the benefits are low.


The trend: most production code in 2026 has *some* type annotation, even when written in dynamic languages. The Python community has embraced type hints to the point that untyped Python in new projects is a code-review nit; the JavaScript community has TypeScript so dominant that raw JS is uncommon in serious codebases. The "dynamic typing" worldview is shrinking; the "everything is gradually typed" worldview is dominant.


## 7.7 What This Means For Lox-like


We have built Lox-like as dynamically typed (Chapters 2-6). The interpreter doesn't have a type checker; everything is checked at runtime. A program like:


```
var x = 1;
x = "foo";
print x + 5;  // runtime error: can't add string and number
```


executes the first two lines fine, then fails at `print x + 5`. The error is precise and localized, but it happens at runtime, not at "compile time" (when the parser-resolver chain runs).


Adding static typing to Lox-like would be a major project. It would mean:


1. Extending the grammar to allow type annotations: `var x: number = 1;`, `fun greet(name: string): nil { ... }`.
2. Writing a type checker that walks the AST after the resolver, inferring or checking types for every expression and statement.
3. Designing how types compose (do we have type variables? subtyping? type classes?).
4. Deciding what to do with code that doesn't have annotations (infer? require? default to a dynamic `any`?).


We will not do this in the book. Lox-like is a small reference language; adding a type system would multiply its size and pull attention from the rest of the curriculum. Instead, we will spend Ch 8-11 studying the type systems of *real* languages (especially the Hindley-Milner inference engine of Haskell/OCaml in Ch 8). When you want to see what a statically typed Lox-like-shape language looks like, look at OCaml or ReScript; they're roughly that.


There's a subtlety worth naming: **most production dynamic-typed languages have a path to static typing now**. Python has type hints; Ruby has Sorbet; JavaScript has TypeScript; Lua has Teal and Luau (Roblox's typed Lua). The "purely dynamic" choice is becoming the minority. Even languages that started dynamic are adding types. Lox-like, hypothetically extended to be useful, would face the same pressure: as it scales, users would demand types; the language would either grow them or be replaced by something that has them.


## 7.8 Cross-Language Sidebar: Type Systems by Language in 2026


A wide-angle snapshot:


| Language | Type system | Soundness | Inference |
|---|---|---|---|
| C | Static, weak | Unsound (undefined behavior on type errors) | None (declarations required) |
| C++ | Static, weak (but with templates) | Mostly unsound | `auto`, but limited |
| Java | Static, mostly sound | Mostly sound | `var` for locals (limited) |
| C# | Static, mostly sound | Mostly sound | `var`, generic type inference |
| Go | Static, simple | Sound | Limited inference (locals, function-args via generics) |
| Rust | Static, sound (in safe code) | Sound | Strong local inference; explicit at boundaries |
| Swift | Static, sound | Mostly sound (some escape hatches) | Strong inference |
| Kotlin | Static, mostly sound | Mostly sound | Strong inference |
| Haskell | Static, sound | Sound | Hindley-Milner: most code unannotated |
| OCaml | Static, sound | Sound | Hindley-Milner: most code unannotated |
| F# | Static, sound | Sound | Hindley-Milner-derived |
| Scala | Static, mostly sound | Mostly sound | Strong inference |
| TypeScript | Gradual, unsound | Unsound | Strong inference (within typed regions) |
| Python (mypy/pyright) | Gradual, unsound | Unsound | Some inference (limited compared to Haskell/Rust) |
| Ruby (Sorbet) | Gradual, unsound | Unsound | Limited inference |
| JavaScript | Dynamic | N/A | N/A |
| Python (no hints) | Dynamic | N/A | N/A |
| Ruby (no Sorbet) | Dynamic | N/A | N/A |
| Lua | Dynamic | N/A | N/A |
| Luau (Roblox's Lua) | Gradual | Aiming sound | Strong inference |
| Mojo (2026) | Gradual / static | Sound in static regions | Moderate inference |
| Elixir | Dynamic (with optional Dialyzer success-typing) | N/A | N/A |
| Erlang | Dynamic (with optional Dialyzer) | N/A | N/A |


Several observations from this table:


- **Almost no major production language in 2026 is "pure dynamic without an optional types story".** The dynamic languages with no types story (Lua without Luau, Erlang without Dialyzer) tend to be domain-specific (game scripting, telecoms) and rely on patterns/discipline for safety.
- **Sound type inference (Hindley-Milner) is increasingly the gold standard.** OCaml and Haskell pioneered it; Rust and Swift adopted strong inference (though not pure HM); Kotlin and Scala learned from it.
- **Unsound gradual typing dominates the "adding types to legacy" space.** TypeScript, mypy, Sorbet: all unsound because soundness was traded for adoptability.
- **The "static for production, gradual for adoption" pattern is now consensus.** New code in 2026 typically starts statically typed (Rust, Go, Kotlin, Swift); legacy dynamic code adopts gradual typing (TypeScript, mypy); pure dynamic is for scripts.


For the reader making language choices: the table above is roughly a recipe. Match the language's typing approach to the project's needs. New, performance-critical, long-lived: Rust or Go. New, fast-iteration, then-mature: TypeScript or Python+type-hints, with the type discipline tightening over time. Legacy: gradual typing with the language's standard tool.


## 7.9 The 2026 Position


We can summarize the chapter as a position statement, which the reader can disagree with productively:


**Dynamic typing is correct for**: prototypes, scripts, data exploration, education, code under 5,000 lines maintained by one or two people for under a year. The "cost" of dynamic typing (bugs at runtime, less tooling, less refactoring safety) is real but bounded at this scale.


**Static typing is correct for**: production code, code maintained by teams, code with long lifecycles (5+ years), code where the cost of one production outage exceeds the cost of writing the types. The "cost" of static typing (upfront design effort, learning curve, sometimes verbose code) is real but bounded.


**Gradual typing is correct for**: codebases transitioning from dynamic to static, codebases that span multiple maturity levels, libraries that need to be useful to both groups. The "cost" of gradual typing (unsoundness, complexity of two type disciplines, partial guarantees) is real but tractable.


**Pure unsound static typing without runtime checks** is correct for: very few real codebases. C is the largest example, and its unsoundness has produced an entire field (computer security) of careers spent finding the bugs C's type system permits. Modern languages largely don't go this direction.


**Pure dynamic typing with no optional type story** is correct for: very few new projects. The languages that do this in 2026 (Lua without Luau, raw Erlang, raw shell) are in defensible niches but are not the modern choice for new general-purpose code.


The position to *hold* as a working programmer in 2026: dynamic-versus-static is not a religious war; it is a context-dependent choice; the cost-benefit shifts as code scales, as teams grow, as the lifecycle extends. The skill is choosing well *for the actual project*, not for the ideology. The senior engineer reads the codebase's circumstances and recommends accordingly; the junior engineer (and the AI) defaults to the language they know best, regardless of fit.


We will spend Ch 8-11 on the technical machinery of static type systems. Ch 8 will be Hindley-Milner inference, the elegant algorithm that makes most ML-family code unannotated. Ch 9 will extend HM toward real-world type systems (type classes, traits, row polymorphism, dependent types). Ch 10 will survey the type-taxonomy axes (structural vs nominal, strong vs weak). Ch 11 will take us to the 2026 frontier with effect systems. By Ch 11 you will be equipped to read any modern type system and place it on a map.


## 7.10 Exercises


### Concept Check


**Q1.** Define "type safety" precisely. Then give one example each of: (a) a dynamically typed language that is type safe; (b) a statically typed language that is not type safe.


Hint
Type safety is about what happens when types are violated, not about when checking happens.


**Answer:**


**Type safety** is the property that runtime behavior is consistent with the types attached to values. A type-safe language ensures operations either work correctly or raise a predictable error; it does not silently produce wrong results or undefined behavior.


**(a) Dynamic and type-safe**: Python. `"hello" + 5` raises `TypeError`. Predictable, localized, at the operation site. You cannot trick Python into mixing types; operations check values.


**(b) Static and not type-safe**: C. The compiler enforces surface rules, but provides many escape hatches with no runtime consequence:


```
int *p = malloc(sizeof(int));
char *q = (char *)p;
free(q);
int x = *p;                // use after free: undefined behavior
```


The compiler accepts this; runtime behavior is undefined.


Type safety is a runtime property; static typing is a compile-time property. They're independent:


|  | Static | No static |
|---|---|---|
| Type-safe | Haskell, Rust, Java | Python, Ruby, Lisp |
| Unsafe | C, C++ | Untyped assembly |


Serious production languages aim for the first row; unsafe languages trade safety for control.


---


**Q2.** Explain in your own words what "gradual typing" means and what trade-off it represents. Then identify one production language using gradual typing and one that doesn't (but could have).


Hint
Gradual typing lets typed and untyped code coexist. Different languages have made different choices about which end to default to.


**Answer:**


**Gradual typing** lets typed and untyped code coexist with explicit boundaries. Typed regions are checked at compile time; dynamic regions at runtime; boundaries are mediated by runtime casts (in sound implementations) or trust (in unsound ones). You adopt types incrementally, file by file, rather than all at once.


The trade-off is adoption convenience vs type-system strength. Pure static (Haskell) is maximally strong but requires upfront commitment. Pure dynamic (Lua) is maximally convenient but offers no static guarantees. Gradual sits in the middle.


**Using gradual typing**: TypeScript. Any JavaScript file is valid TypeScript (incremental adoption); annotations can be omitted; the checker catches many bugs in typed regions; runtime is pure JavaScript. The unsound choices (`any`, `as`) were deliberate adoption levers.


**Could have but didn't**: Lua. There is no official Lua type system; Roblox's Luau dialect is gradual-typed, but the broader Lua world has no equivalent. PHP came close with Hack (whose design influenced TypeScript); PHP itself adopted some type hints later but never matched TypeScript-on-JavaScript adoption.


If a dynamic language reaches scale, gradual typing is the path of least resistance. Sound systems are harder to design and accept; unsound gradual systems get adoption.


---


**Q3.** The chapter argues that TypeScript's *unsoundness* was a feature, not a bug; it allowed TypeScript to model more JavaScript than a sound type system could. Argue the counter-position: that TypeScript should have been sound. What would change for users, for adoption, for code quality? Take this seriously.


Hint
Flow tried to be more sound. ReScript and Elm are sound. Their adoption tells you something.


**Answer:**


The counter-position (sound TypeScript would have been better):


**Real safety guarantees.** If the code compiles, no type errors at runtime. Current TypeScript provides "probably caught most"; sound would mean caught all. Programmers and AI tools could actually trust the types rather than wrapping risky code in `try/catch` because `as User` is a known lie.


**Real boundaries.** Sound systems force explicit validation of external data (JSON, user input, APIs) into typed shapes. TypeScript today permits `JSON.parse(x) as User` with no validation, producing typed-but-wrong values. Sound TypeScript would surface those bugs earlier.


**Better tooling.** Sound types enable aggressive optimization (specialize without worrying about `any`), confident refactoring, deeper static analysis.


**Adoption was still possible.** Flow, ReScript, Elm all tried soundness and got niche adoption. Some of that failure was friction; some was ecosystem positioning (Flow abandoned by Facebook; ReScript and Elm smaller efforts). A Microsoft-promoted sound TypeScript might have had smaller but still significant adoption with a higher-quality ecosystem.


**Honest assessment**: TypeScript's unsoundness was right for 2012-2020 JavaScript (too much untyped code to model soundly). By 2026 most new code is already TypeScript; the legacy that needs unsoundness is shrinking. Unsoundness is a one-way door: TypeScript cannot make `any` sound without breaking every codebase. New languages should choose soundness if their audience will pay for it.


---


**Q4.** A junior engineer asks: "If dynamic typing is faster to prototype in and static typing is better at scale, why don't we just use both? Start dynamic, switch to static when the code is mature." This is essentially the gradual-typing story. What's missing from this summary? What does the *practice* of "start dynamic, go static later" actually require?


Hint
The transition itself is non-trivial. What does it cost? When does it happen? Who pays?


**Answer:**


The summary is roughly the gradual-typing story, but elides real costs:


1. **The transition is not free.** Adding annotations to tens of thousands of lines is weeks or months even with good tooling, done by senior engineers who could be shipping features.
2. **Reveals bugs.** Surfaces latent bugs: missing fields, wrong-shaped objects, silent wrong outputs. Each fix is unplanned work.
3. **Reveals bad design.** Untyped code often has organic, implicit structures (fields that evolved, "anything with these methods" parameters). Adding types forces refactoring.
4. **Race conditions with development.** A 50K-line codebase migrates over quarters; new untyped code is being added meanwhile.
5. **Cultural shift.** Engineers must learn the type-system mental model: validation at boundaries, structural vs nominal, generic vs concrete.
6. **Half-typed is the worst state.** During migration, neither full safety nor full flexibility; the type checker sees only some files. Many migrations stall here.
7. **Not all code pays for typing.** One-off scripts and glue code may stay dynamic post-migration.


What it requires: leadership commitment, dedicated engineering effort, tooling investment (CI, auto-annotators, migration tracking), cultural shift, decision criteria.


In practice: 12-24 months for 100K lines, dedicated lead, "mostly typed with pragmatic exceptions" final state. Works, but much more expensive than starting typed.


If code will live 5+ years and reach 50K+ lines, start typed from day one. The exception: genuine MVP or research where survival is uncertain.


---


### Application Problems


**Q1.** Take this Python code:


```
def get_user_score(user, scores):
    return scores[user.id] if user.id in scores else None
```


Rewrite it with type hints (Python 3.10+ syntax). Then rewrite the same logic in (a) TypeScript and (b) Rust. Compare the readability and the safety guarantees of each.


Hint
Think about: what's the type of `user`? `scores`? What about the return type? Are `None` and `null` and Rust's `Option&#x3C;>` the same thing?


**Answer:**


**Python with type hints:**


```
from dataclasses import dataclass

@dataclass
class User:
    id: int

def get_user_score(user: User, scores: dict[int, int]) -> int | None:
    return scores[user.id] if user.id in scores else None
```


The annotations tell us: `user` has type `User`, `scores` is a dict from int to int, the return is either int or None. Pyright/mypy checks this at type-check time. Adoption is gradual: if any caller passes a wrong type, the checker complains.


**TypeScript:**


```
interface User {
  id: number;
}

function getUserScore(user: User, scores: Record&#x3C;number, number>): number | null {
  return user.id in scores ? scores[user.id] : null;
}
```


The structural typing means `user` just needs to have an `id: number` field; it doesn't have to be specifically a `User`. The `null` return is explicit; the TypeScript compiler will warn callers that they need to handle the null case (with strict null checks enabled).


**Rust:**


```
use std::collections::HashMap;

struct User {
    id: u64,
}

fn get_user_score(user: &#x26;User, scores: &#x26;HashMap&#x3C;u64, i64>) -> Option&#x3C;i64> {
    scores.get(&#x26;user.id).copied()
}
```


`Option&#x3C;i64>` is Rust's "maybe a value" type: `Some(value)` or `None`. The borrow checker also distinguishes `&#x26;User` (immutable borrow) from `User` (owned), forcing the caller to think about ownership. The `.copied()` is needed because `HashMap::get` returns `Option&#x3C;&#x26;i64>` (a reference) and we want to return an owned `Option&#x3C;i64>`.


**Comparison**:


*Readability*: Python with type hints is the most natural to a non-Rust programmer. TypeScript is clean. Rust requires understanding borrows and `Option`. For someone familiar with each language's idioms, all three are readable.


*Safety guarantees*:


- Python: type checker catches type errors at check time, but runtime can still violate types (someone passes a `dict[str, int]` instead of `dict[int, int]`, e.g., via untyped JSON parsing; mypy might not catch it depending on configuration).
- TypeScript: similar to Python, since the checker catches mistakes within typed code; untyped data crossing boundaries can produce wrong types at runtime.
- Rust: the type system is sound (no `unsafe` here). If the function compiles, the types are guaranteed correct at runtime. The `Option` return forces callers to handle the absence case explicitly; the compiler refuses code that ignores it.


*Verbosity*: Python and TypeScript are roughly the same length. Rust is slightly longer (more imports; explicit borrows; explicit `.copied()`). The Rust version is more strict but takes a bit more thinking.


*Performance*: Rust will compile to native code with no overhead; the function is a few machine instructions plus the hash lookup. Python and TypeScript will run via their respective interpreters/runtimes; the overhead is larger but tolerable for most use cases.


*Where they differ in spirit*: Python and TypeScript are "tell the checker what you mean; the runtime trusts you"; Rust is "the checker insists you mean what you say; the runtime trusts the checker". The difference shows in how each handles "the user passed bad data": Python and TS surface a runtime error; Rust would refuse to compile the bad call. Different points on the type-safety spectrum, each appropriate for different domains.


For data analysis or web application code, Python with type hints is right. For interactive front-end code, TypeScript is right. For systems programming where one bug can corrupt thousands of users' data, Rust's strictness is right. None of these is universal; matching the language to the project's safety requirements is the senior engineer's job.


---


**Q2.** You're called in to review a TypeScript codebase. You find this pattern repeated dozens of times:


```
const data = await fetch('/api/users').then(r => r.json()) as User[];
processUsers(data);
```


What's wrong with this from a type-safety perspective? Propose a fix.


Hint
What does `as User[]` actually do at runtime?


**Answer:**


The bug: `as User[]` is a type assertion. It tells the TypeScript compiler "trust me, this is a User[]". The TypeScript checker accepts the claim and treats `data` as `User[]` from that point on. **At runtime, nothing is checked**. If the API returns garbage, malformed JSON, an empty object, an array of strings, or a single user object instead of an array, none of this is detected. `processUsers(data)` is called with whatever the API actually returned; if `data` lacks the fields `processUsers` expects, the bug surfaces as `undefined` propagation or runtime errors deep inside the call chain.


This is the textbook case of "static typing without type safety" (Thread C Lie #3). The types are declared; the runtime has no defense.


**Fix**: validate the data at the boundary. The standard approach is a schema validation library that constructs and checks the type:


```
import { z } from 'zod';

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
});
const UsersSchema = z.array(UserSchema);

type User = z.infer&#x3C;typeof UserSchema>;

async function fetchUsers(): Promise&#x3C;User[]> {
  const response = await fetch('/api/users');
  const raw = await response.json();
  return UsersSchema.parse(raw);  // throws if validation fails
}

const data = await fetchUsers();
processUsers(data);  // guaranteed to be User[]
```


What this gives you:


- **Runtime validation**: if the API returns malformed data, the `.parse(raw)` throws a precise error describing what's wrong. You see the bug at the boundary, not deep inside `processUsers`.
- **Single source of truth**: the `UserSchema` defines both the runtime check and the TypeScript type (via `z.infer&#x3C;>`). They can't drift apart.
- **Composability**: schemas can nest, extend, and be partially applied. You can have `UserSchema` for "everything" and `UserPreviewSchema` for "just name and id" and ensure consistency.


Alternatives to `zod`: `io-ts`, `runtypes`, `class-validator`, hand-written validators, JSON-schema-based validators. The principle is the same: runtime validation at the boundary; typed code in the interior.


For the AI-generated code at the start of this question, the senior engineer's review comment is: "Replace `as User[]` with schema validation. The `as` is a lie to the type system; we need actual runtime validation here. Use Zod (we already have it as a dependency) or hand-roll a check; either is better than trusting the API blindly."


This pattern, "validate at the boundary, then trust the interior," is the empirical answer to making unsound gradual typing safer. Sound type systems like Rust enforce it implicitly (you can't construct a typed value without validation); unsound TypeScript/Python make you do it explicitly. Either way, the validation has to happen somewhere.


---


**Q3.** Hiroto Suzuki is considering adding type annotations to the artist-facing scripting language. The artists are not professional programmers. Sketch the design space: what would type annotations look like for artists? Where would types help; where would they get in the way?


Hint
Types are documentation as well as constraint. What documentation would help an artist? What constraint would frustrate them?


**Answer:**


**Where types help artists**:


- **Autocomplete**. If `npc.` brings up a list of `move`, `attack`, `speak`, `set_emotion` with their parameter types, the artist can discover the API by typing rather than memorizing. This is huge for non-programmers.
- **Mistake detection**. If `npc.attack("wave")` is wrong (because `attack` expects another `Actor`, not a string), the editor flags it red before the artist runs the script. They fix it immediately rather than crashing in the game.
- **Saved typing on common cases**. With inference, the artist writes `var hp = 100` and the editor shows `hp: int`. They don't have to write the type; they get the benefit.


**Where types get in the way**:


- **Generic / polymorphic types**. If the type system can express "a function that takes a list of any T and returns a list of T", artists won't understand it. They'll just see `List&#x3C;T>` and not know what to do.
- **Sound boundaries**. Forcing artists to write `parseJSON(s).asUser()` instead of `data: User = parseJSON(s)` is friction they don't understand.
- **Complex generics in error messages**. "Type `List&#x3C;NPC | undefined>` is not assignable to `List&#x3C;NPC>`" is incomprehensible to an artist; they want "the list might contain `undefined`; that's not allowed".
- **Forced annotations on every variable**. If the language requires `var hp: int = 100`, artists will resent it; they want the `int` inferred.


**Design sketch**:


- **Optional, inferred types**. Default to inference. `var hp = 100` works without annotation; the editor shows the inferred type on hover. Annotations are allowed but not required.
- **Type warnings, not errors, in scripts**. When the artist runs a script, type mismatches log a warning but don't block execution. The game runs; the artist sees the warning and decides whether to fix it. This is *very* important for the iterative artist workflow: they don't want to fix all type errors before they can see what their script looks like in-game.
- **Simple types only**. Provide `int`, `float`, `string`, `bool`, plus the named game entities (`NPC`, `Item`, `Location`, etc.). Don't expose generics, unions, intersections, structural shape types. If artists need polymorphism, give them a few well-named entity types they can use.
- **Compile-time-only validation for "shipping" mode**. When the artist marks a script as "ready to ship", run a stricter pass that enforces type correctness as errors. This separates "I'm experimenting" from "this is production".
- **No annotation for callbacks**. The most common artist pattern is `on_event("door_opened", function(door) { ... })`. The `door` parameter's type should be inferred from the event name (`"door_opened"` events always produce a `Door` parameter). Forcing the artist to write `function(door: Door)` is friction.
- **Excellent error messages**. "I expected a string here (because `speak` takes a string), but I got a number." Not "Type mismatch: argument 1 of `speak` has type `int` but expects type `string`."


**The deeper insight**: type systems for non-programmers are a different design space than type systems for programmers. The artist's worldview is "I want the game to do X"; the type system should help with that, not impose academic concerns. The Roblox team's experience with Luau (typed Lua for scripters, many of whom are kids) is instructive: they made typing optional, inference strong, errors gentle, and adoption is broad. Hiroto should look at Luau's design for direct inspiration.


The competing design (Microsoft VBA's type system, for example) shows what *not* to do: forcing all variables to have declarations, exposing the COM type system to scripters, generating cryptic errors. VBA's reputation as an "annoying" language comes substantially from these choices.


For Hiroto's specific question (should he add types?), the answer is: *yes, but designed for artists*. Strong inference; optional annotations; warnings not errors in development; a small fixed set of game-entity types; excellent autocomplete. The cost is roughly what an experienced compiler engineer spends per year; the benefit is faster onboarding, fewer bugs, better tooling. For a serious game engine in 2026, it's worth it.


---


**Q4.** A senior engineer at a mid-sized company says: "We're 30,000 lines of Python with no type hints. Our team is six people. We're shipping a stable product. We've been talking about adopting mypy but never have. Should we?" Walk through the decision factors.


Hint
The chapter laid out the factors. Apply them concretely to this scenario.


**Answer:**


The decision factors:


**1. Code maturity and lifecycle.** 30K lines, stable product: this isn't a prototype; it's production code that will be maintained for years. The argument for typing strengthens with longer lifecycles. **Suggests: yes**.


**2. Team size and turnover.** Six people is on the smaller end where dynamic typing can still work via team coordination. If the team is stable (low turnover), they likely have shared mental models. If the team grows or experiences turnover, types become much more valuable as documentation. **Suggests: marginal; lean yes if growth or turnover is likely**.


**3. Bug rate and bug type.** If their incident reports show bugs that types would catch (mis-spelled fields, wrong-shape arguments, None handling), typing would help. If their bugs are mostly business-logic errors (wrong calculations, wrong API behavior), typing helps less. They should look at their last 50 bugs and classify them. **Suggests: depends on classification**.


**4. Refactoring frequency.** If they refactor often, types make refactoring safer. If their code is mostly write-once-and-leave, the typing investment pays back slower. **Suggests: depends on team culture**.


**5. Ecosystem fit.** Most modern Python libraries ship with type hints. Their code can leverage these via mypy. Their downstream callers (other teams within the company, if any) will benefit from their typed APIs. **Suggests: yes, especially if they have downstream callers**.


**6. Migration cost.** 30K lines is moderate. With pyright and gradual mypy, they could plausibly type a meaningful subset in 4-8 engineer-weeks. The biggest cost is engineer-attention; the work itself is mechanical for the most part. **Suggests: tractable, not free**.


**7. Friction with existing workflows.** If they have strong type-aware tooling (rich IDE; PyCharm with type inference), adding type hints adds value immediately. If they're using basic editors without type-aware support, the value is smaller. **Suggests: depends on tooling**.


**Recommendation**:


- **Start typing now, but pragmatically**. Don't try to type everything. Focus on:


**External APIs and module boundaries**: type the public functions of each module; these are the contracts other modules consume. High value, low cost.
- **Data models**: dataclasses with type hints. The Python dataclass + types pattern is very high value for almost no cost.
- **Newly written code**: enforce types in CI for new code; existing untyped code stays untyped until touched.
- **Hot spots**: code that breaks frequently or is hard to refactor; type these first to make them safer.


**Don't try to be sound**. Use `# type: ignore` liberally for the cases where typing would be a pain. The unsound-but-mostly-typed state is far better than the untyped state, even if it's not perfect.


**Run mypy in CI but in advisory mode** for a couple of months before enforcing. Let the team see the warnings; let them fix the easy ones; build culture; then turn on enforcement gradually.


**Use `pyright` for live editor checks**. It's faster than mypy for incremental work and has better inference; the editor experience is what makes adoption stick.


**Expect a 1-3 month cultural shift**. Engineers will resist at first; some will object; some will write `Any` everywhere. After the second time the type system catches a bug that would have shipped, the resistance softens.


**Measure outcomes**. After 6 months, count: bugs caught by mypy; refactors made easier by types; developer time saved by autocomplete. Compare to baseline. If the numbers are good, deepen the typing; if not, reassess.


**The honest counter-position**: if the team is small, stable, the codebase is shrinking or stable in scope, and the bug rate is low, *maybe* don't bother. Some codebases are healthy without types. The pressure to type comes from scale, growth, or pain. If the team has none of these, they can defer.


For most teams in 2026, however, the answer is "yes, type your code, even if you're small now". The future is typed Python (the ecosystem is moving that way; new hires expect it; tooling rewards it). Adopting earlier is cheaper than adopting later. The team should approach typing not as a heavyweight project but as a gradual hygiene practice: type your new code; type the modules you're already touching; let the typed surface grow organically.


---


### Think Deeper


**Q1.** The chapter argues that static typing scales socially in a way dynamic typing does not, since large teams need types to coordinate. But many large successful companies have shipped enormous dynamic-typed codebases: Facebook on PHP (pre-Hack), Shopify on Ruby, Instagram on Python, Dropbox on Python. How did they cope? What did the lack of static typing cost them?


**Discussion:** This is a real empirical question and the honest answer is "they coped, expensively, and most of them eventually adopted typing."


**Facebook (PHP, pre-Hack)**. Facebook's PHP codebase grew to tens of millions of lines in the 2000s. They coped through: massive test infrastructure; PHP's relatively small typing surface (compared to e.g. JavaScript's prototype chains); an internal culture of careful code review; and runtime sanity-checking conventions. By around 2010, the cost was felt: every refactor was scary; performance was poor; the language wasn't keeping up. They built Hack (a typed PHP variant) and HHVM (a custom PHP VM with JIT), and migrated. By 2015, most of Facebook's PHP was Hack. They are now also significant TypeScript users on the front end.


**Shopify (Ruby)**. Shopify's Rails monolith grew to one of the largest Ruby codebases in the world (over 3 million lines by 2020). They coped through: investment in testing; investment in development tooling; sophisticated deployment infrastructure that limited blast radius of bugs; cultivation of senior Ruby experts. The cost: their developers report that refactoring Ruby at that scale was genuinely painful; new engineer onboarding was slow. By 2018-ish they started seriously evaluating Sorbet (Ruby's gradual typing tool) and now have substantial adoption. They've also moved some performance-critical components to Go.


**Instagram (Python)**. Instagram famously runs on Python (Django) at huge scale (over a billion users). They coped through: massive monkey-patching of CPython for performance; service-oriented architecture (each service is small enough to be tractable); aggressive use of code review; ownership models (one team per major module). The cost: they invested heavily in custom Python tooling (CPython forks, type-hint-driven optimization, server-side rendering optimizations). They have also adopted type hints throughout their codebase over the past few years.


**Dropbox (Python)**. Dropbox grew on Python and famously hired Guido van Rossum (Python's BDFL). They were among the *earliest* adopters of mypy (Python's gradual typing tool); much of mypy's early development was done by Dropbox engineers because Dropbox felt the dynamic-typing pain so acutely at scale. By 2017 or so, Dropbox's Python had widespread type hints and they were running mypy in CI.


**The pattern**: every one of these companies *eventually* adopted typing, after years of paying the dynamic-typing cost. What did the lack of static typing cost them?


- **Slower onboarding**. New engineers took 6-12 months to be productive; in a typed codebase, the same engineers might be productive in 2-4 months.
- **Refactor reluctance**. Engineers avoided large changes because the test surface was insufficient to catch all breakage. Tech debt accumulated.
- **Bug rate**. The bugs that types catch (typos, missing fields, wrong arguments) shipped to production at a higher rate. Engineering time was spent on incidents.
- **Tooling investments**. They built custom tooling, custom type systems, custom checkers: investments that a typed language would give for free.
- **Career path lock-in**. Engineers who became "Python at scale" experts had narrow career options; they were valuable at Instagram but less so elsewhere.


The interesting counterfactual: would Facebook/Shopify/Instagram have been even more successful with types from the start? The empirical answer is "probably yes, but it's hard to measure". The companies that started typed in their domain (e.g., AWS in Java, Google in Go for backend, Spotify in Java/Scala) seem to have similar growth trajectories without the same level of refactoring pain.


The 2026 perspective: every large dynamic-typed company has adopted gradual typing. The case for *not* having typing in a 1M+ line codebase is essentially gone; the case for *initial-stage* dynamic typing is intact. The dynamic-then-static pattern is the norm because the tooling for gradual typing got good enough; pre-2015, gradual typing was less viable, and the dynamic-typed companies suffered correspondingly more.


For the working engineer in 2026, the lesson is: do not bet on "we can scale dynamic typing forever; we'll just hire well". Empirical evidence shows that scaling dynamic typing past a few million lines is painful, requires substantial culture and tooling investment, and is usually walked back via gradual typing. Plan to adopt types as the code matures; it's cheaper to do so deliberately than to be forced by pain.


---


**Q2.** Pretend you are designing a brand-new programming language for 2026. You can choose any typing discipline. What do you choose, and why? Defend your choice against the major alternatives.


**Discussion:** This is one of those questions whose answer depends on the language's intended audience and use case, so the right approach is to pick a target and design accordingly.


**Sample target**: a general-purpose language for application development (back-end services, scripts, some tooling). Target audience: professional engineers, both new and senior. Lifecycle: code is expected to live 3-10 years; teams of 5-50 engineers.


**Recommended choice: strong static typing with Hindley-Milner-style inference, sound by default, with an explicit escape hatch for genuine `any` situations.**


Specifically:


- All values have types known at compile time.
- Types are inferred where possible (HM-style); annotations are required only at module boundaries and where inference is ambiguous.
- The type system supports: sum types (algebraic data types), parametric polymorphism (generics), type classes or traits (ad-hoc polymorphism, like Haskell's classes or Rust's traits), structural records for ergonomic shapes.
- Soundness: the type checker's guarantees are real; no `any` by default.
- An explicit escape hatch (`unsafe_any&#x3C;T>` or similar) for the rare cases where you need to defeat the type system (JSON parsing of unknown shape, FFI to weakly-typed languages). Use of the escape hatch is grepable and lintable.
- Null safety: no implicit null; `Option&#x3C;T>` for optional values; the compiler refuses to use an `Option&#x3C;T>` as a `T` without explicit handling.


**Defense against alternatives:**


*Why not "TypeScript-style unsound gradual"?* Because we're designing greenfield. The TypeScript trade-off was for the JavaScript ecosystem: unsoundness was the price of meeting JavaScript where it was. Greenfield, we have no legacy untyped code; soundness is achievable without adoption cost.


*Why not "pure dynamic with optional types like Python"?* Python's type hints are a great answer for Python: gradual adoption of an existing dynamic codebase. Greenfield, we have no users to gradually convert. We can require types from day one and avoid the half-typed-half-not chaos.


*Why not "Rust-style with ownership"?* Ownership is fantastic for systems languages where memory layout and zero-cost abstractions matter. For application code (web back-end, scripts), ownership is overhead: most application code doesn't need it. The borrow checker is a *non-zero* productivity tax even after you internalize it. For our application-language target, GC is the right call. Rust's type system minus the borrow checker is roughly what we want.


*Why not "Haskell-style purity by default"?* Purity is wonderful for reasoning about code but is a significant adoption barrier. New engineers from imperative backgrounds struggle with purity-by-default; the productivity hit is real for many tasks. We choose imperative-with-strong-types over pure-functional for accessibility. (Engineers who want purity can opt in via discipline; the language doesn't require it.)


*Why HM inference?* Because it's the best-known engineering for "types without annotations". OCaml and Haskell have proved that you can have strong types and almost no type clutter in the source. Modern variants (Rust, Swift, Kotlin) extend HM in language-specific ways but the core idea (infer where possible, require where ambiguous) is right.


*Why sound?* Because once you cross the unsoundness threshold, you can never go back. Sound type systems are a hard commitment up front but give real ROI over the language's life. Future tooling (verifiers, optimizers, AI code reviewers) all benefit from soundness.


*Why an explicit escape hatch?* Because reality requires it sometimes: parsing JSON from a third-party API, calling C libraries with weak types. The escape hatch should be explicit (so it's reviewable, lintable, restrictable) rather than ambient (so engineers don't reach for it by default).


**What this language would look like in 2026:**


Something like OCaml with curly braces and a more familiar syntax, plus first-class effect handlers (Ch 11) for explicit side-effect tracking. Or: Rust without ownership and lifetimes. Or: Kotlin with HM-strength inference. Or: Roc, which is in fact close to this design.


**Honest admission of the limits of this answer**: this is a "best-in-class application language" design. For other niches, the answer differs:


- Systems language: Rust-style with ownership.
- Scripting / glue: Python-style with optional types.
- Domain-specific: typed only if the domain demands it.
- Research / academic: whatever the research question requires.


The deep insight: there is no universally optimal type discipline. Choose deliberately based on the language's target. The above is my best guess for a general-purpose application language in 2026; substitute different targets and the answer shifts. What's important is that the choice be *deliberate*, not accidental.


---


## Chapter Summary


This chapter took the static-vs-dynamic typing debate seriously without picking a winner. Both sides have honest arguments. **Dynamic typing** is right for prototyping, exploration, education, scripts, and small one-shot programs; the lack of upfront type design is a real productivity win at small scale. **Static typing** is right for production, long-lived, multi-developer code; the bug-detection, tooling, refactoring-safety, and team-coordination benefits are dramatic at scale. **Gradual typing** is the modern synthesis for codebases that span the maturity spectrum or need to migrate from dynamic to static.


We worked through precise definitions of static, dynamic, type-safe, sound, and gradual, dispelling common conflations. We placed the TypeScript-on-JavaScript adoption arc (2012-2026) as the empirical data point that has shifted industry consensus: gradual typing succeeded enormously, even being unsound, because it accommodated existing dynamic code and provided immediate tooling benefits. We saw that this same model (Sorbet for Ruby, mypy for Python) has been replicated across the dynamic-typed ecosystem; pure dynamic typing is now the minority choice for new code.


We anchored Thread C's Lie #3 here: AI tools (and many programmers) conflate "static typing" with "type safety". TypeScript's `as User` casts and Python's `cast` calls are the everyday form of the lie. The fix is runtime validation at boundaries (libraries like Zod, io-ts, Pydantic): types in the interior, checks at the edges. Sound static type systems (Haskell, OCaml, Rust without `unsafe`) eliminate the lie by construction.


We surveyed type-system choices across 2026 mainstream languages, noting the convergence: almost no major production language is "pure dynamic with no types story", and sound static typing with inference (Rust, Swift, Kotlin, Haskell, OCaml) is increasingly the gold standard for greenfield code. The "dynamic-then-static" path is empirically expensive (Facebook, Shopify, Instagram, Dropbox all paid the migration tax), and the modern recommendation is to type from the start for any code expected to live beyond a year.


We have argued for static typing at scale, but the case is incomplete until we can answer the standard objection: that static types mean writing types everywhere. The reply to that objection is type inference, and Ch 8 traces it through Hindley-Milner and Algorithm W to show why modern statically typed languages feel almost annotation-free.

© Socratopia — socratopia.app← PreviousA Working Tree-Walking Interpreter for LoxNext →Type Inference: Algorithm W Traced•*The position is sharp: dynamic wins at small scale, static wins decisively at large scale — Facebook, Shopify, Instagram, and Dropbox all paid the migration tax. Ch 8 answers the standard objection by tracing Hindley-Milner, showing why modern static languages feel almost annotation-free.

Download FreeSocratopia · No reading required · No language barrier