# Chapter 2: Building Lox: A Tour of the Reference Language


In Chapter 1 we argued that every programming language is a worldview. In this chapter we narrow from the panoramic view of "languages in general" to one specific language: a small reference language we will build, run, optimize, and dissect across the rest of the book.


The reference language is called **Lox-like**. It is descended directly from Bob Nystrom's *Lox* language in *Crafting Interpreters*, the canonical pedagogical lineage for tree-walking-interpreter and bytecode-VM construction. We are not duplicating Nystrom; his book is the definitive treatment of building these two interpreters and is cited freely throughout. What this book adds is the worldview lens: we are not just building Lox; we are using Lox as a microscope through which to see what every "real" language is doing under the hood, and what every "real" language is refusing to compile.


A reasonable reader objects: why a toy language? Why not just build a Python interpreter, or analyze the V8 implementation directly?


The answer is this chapter.


## 2.1 Why a Small Reference Language Wins Pedagogically


The first time a programmer reads V8's source code, they encounter approximately 1.5 million lines of C++ implementing a JIT compiler, two garbage collectors, an inline-cache subsystem, a regex engine, a typed array library, a debugger protocol, an internationalization layer, and forty other things. None of these is intrinsically hard. Together, they make it impossible to point at "the part that runs the program". The interpretation logic is buried.


The same problem afflicts CPython (~500K lines of C and Python), the JVM (millions across HotSpot and core class libraries), and rustc (the Rust compiler, even larger). These are all real systems. They all do real things. They all hide what they're doing behind years of optimization and feature accretion.


A small reference language has the opposite property: every line of the implementation is in the foreground. When the lexer eats a character, you see it. When the parser builds an AST node, you see it. When the interpreter walks a tree and returns a value, you see every step. There is nowhere for confusion to hide, because there is nothing else happening.


This matters because building an interpreter is one of those topics where the gap between "I read about it" and "I built one" is enormous. Reading the V8 source teaches you the kind of code experienced compiler engineers write under production constraints; it does not teach you what an interpreter *is*. Building a small one in a weekend teaches you what an interpreter *is*, and after that, reading V8 source becomes an exercise in pattern recognition: "ah, this is their lexer, only with 14 layers of optimization; this is their parser, only with error recovery for arbitrary user input; this is their tree-walker; oh wait, they skipped tree-walking and went straight to bytecode."


### Definition: Reference Language


A **reference language** is a small, complete-enough programming language used as the running example throughout a course of study. It must be:


- **Small enough** that the entire implementation fits in one programmer's head and can be built in tens of hours, not thousands.
- **Complete enough** that every major compiler concern (lexical analysis, parsing, scope, types-or-lack-thereof, function calls, closures, control flow, runtime values, garbage collection) has a non-trivial answer in the language's design.
- **Honest enough** that the lessons learned from it transfer to real languages, with no gross simplifications that "real languages do something completely different here".


In plain language, this means: the reference language is a microscope, not a toy. It is the smallest thing you can build that still exhibits every interesting phenomenon you want to study.


Our Lox-like satisfies all three criteria. It is small (the entire grammar fits on one page; the tree-walking interpreter fits in ~1500 lines of Python or ~2000 of Java; the bytecode VM fits in ~3000 of C). It is complete (it has lexical scope, closures, functions, classes, control flow, dynamic typing, garbage collection). And it is honest (the lessons about lexing, parsing, scope, closures, bytecode, and GC all transfer directly to Python, Ruby, JavaScript, and Lua, which are all roughly Lox-shaped languages with more features).


### The Lineage Citation


Bob Nystrom's *Crafting Interpreters* (2021) is the definitive textbook for building a tree-walking interpreter and a bytecode VM. Nystrom's language is called *Lox*; our language is called *Lox-like* because we modify the grammar and runtime in small ways throughout the book (we add a few things; we omit a few things; we change one or two names for pedagogical clarity).


When we say "lineage citation", we mean: if you are reading this book and want a deeper, more carefully drilled treatment of just the tree-walker-and-VM construction, *Crafting Interpreters* is where to go. Nystrom's prose is excellent and his code is models of clarity. The reason we are building our own Lox-like rather than reading his Lox cover-to-cover is that this book has a different scope (type systems, effect handlers, MLIR, JIT, LSP, comparative language design), and the interpreter is a tool for that, not the destination.


We will cite Nystrom explicitly whenever we draw on his design decisions, and we will avoid paraphrasing his prose. Our exercises are original; our worked examples are original; our extensions (sum types in Ch 4, traits in Ch 9, effect handlers in Ch 11) are explicitly *beyond* the scope of Nystrom's book.


## 2.2 The Lox-like Language: A Tour


We will define Lox-like more carefully across the next several chapters as we implement each piece. Here we want the reader to see what the language *looks like* and have an immediate intuition for what kind of programs it can express.


Lox-like is **dynamically typed**, **lexically scoped**, **expression-oriented in semantics but statement-oriented in syntax**, **garbage collected**, **single-threaded**, and has **first-class functions with closures**. It has classes (single inheritance, no interfaces, no mixins) and basic control flow. It has no module system, no standard library beyond a handful of built-in functions (`print`, `clock`), no concurrency, no file I/O. It is, deliberately, a stripped-down JavaScript-ish or Python-ish language with the bits that complicate the interpreter removed.


Here is "hello world":


```
print "Hello, world!";
```


Here is a function and a call:


```
fun greet(name) {
  print "Hello, " + name + "!";
}

greet("Lemin");
```


Here is `fib`, the worked example we will run on every interpreter and VM we build:


```
fun fib(n) {
  if (n &#x3C;= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

print fib(20);
```


Here is a closure, which is where the language starts to be interesting:


```
fun makeCounter() {
  var count = 0;
  fun increment() {
    count = count + 1;
    return count;
  }
  return increment;
}

var counter = makeCounter();
print counter();  // 1
print counter();  // 2
print counter();  // 3
```


The `increment` function captures the `count` variable from `makeCounter`'s scope. After `makeCounter` returns, `count` is still alive: it lives in the closure. The fact that this works is non-trivial; we will spend most of Chapter 5 on it. The Java language did not have closures until 2014 (lambdas in Java 8); C will never have them; Python and JavaScript have had them from the beginning. This is a worldview difference encoded in the language definition.


Here is a class, our first concrete encounter with object-orientation:


```
class Greeter {
  init(name) {
    this.name = name;
  }

  greet() {
    print "Hello, " + this.name + "!";
  }
}

var g = Greeter("World");
g.greet();
```


Lox-like classes have:


- Single inheritance via `class Sub &#x3C; Super { ... }` syntax (we'll see this when we need it).
- Methods that have access to `this`.
- A special `init` method, called on construction (the "constructor").
- No access modifiers; everything is public.


This is the entire object model. We will see in Ch 22 how this compares to the multiple dispatch of Julia, the protocol-with-associated-types of Swift, the trait-based composition of Rust: all different worldviews about "what objects mean". Lox-like picks the simplest of these (single-inheritance, prototype-free, no mixins) for pedagogical clarity.


## 2.3 The Grammar: Read It Once, Cite It Forever


Below is the complete grammar of Lox-like in EBNF-like notation. This grammar will not change across the book (we will add a few productions for sum types in Ch 4 as a discussion, but the core stays fixed). Print this page; you will refer to it constantly across the next four chapters.


```
program        → declaration* EOF ;

declaration    → classDecl
               | funDecl
               | varDecl
               | statement ;

classDecl      → "class" IDENTIFIER ( "&#x3C;" IDENTIFIER )?
                 "{" function* "}" ;
funDecl        → "fun" function ;
varDecl        → "var" IDENTIFIER ( "=" expression )? ";" ;

function       → IDENTIFIER "(" parameters? ")" block ;
parameters     → IDENTIFIER ( "," IDENTIFIER )* ;

statement      → exprStmt
               | forStmt
               | ifStmt
               | printStmt
               | returnStmt
               | whileStmt
               | block ;

exprStmt       → expression ";" ;
forStmt        → "for" "(" ( varDecl | exprStmt | ";" )
                 expression? ";"
                 expression? ")" statement ;
ifStmt         → "if" "(" expression ")" statement
                 ( "else" statement )? ;
printStmt      → "print" expression ";" ;
returnStmt     → "return" expression? ";" ;
whileStmt      → "while" "(" expression ")" statement ;
block          → "{" declaration* "}" ;

expression     → assignment ;
assignment     → ( call "." )? IDENTIFIER "=" assignment
               | logic_or ;
logic_or       → logic_and ( "or" logic_and )* ;
logic_and      → equality ( "and" equality )* ;
equality       → comparison ( ( "!=" | "==" ) comparison )* ;
comparison     → term ( ( ">" | ">=" | "&#x3C;" | "&#x3C;=" ) term )* ;
term           → factor ( ( "-" | "+" ) factor )* ;
factor         → unary ( ( "/" | "*" ) unary )* ;
unary          → ( "!" | "-" ) unary | call ;
call           → primary ( "(" arguments? ")" | "." IDENTIFIER )* ;
arguments      → expression ( "," expression )* ;

primary        → "true" | "false" | "nil" | "this"
               | NUMBER | STRING | IDENTIFIER | "(" expression ")"
               | "super" "." IDENTIFIER ;
```


The grammar is small enough to read in five minutes and complete enough to express every program we will write in the book. Notice what is absent: no module imports, no exception handling, no async/await, no generators, no pattern matching, no algebraic data types, no parameterized types, no traits, no operator overloading, no string interpolation, no array literals, no map literals. Each absence is a deliberate choice. Every one of those features we will discuss as design points in later chapters, comparing how Python / Rust / Haskell / Swift handle them. But Lox-like itself does not have them, because each would complicate the interpreter without teaching a new core lesson.


The grammar is, by intent, very close to Nystrom's Lox grammar (which is itself a clear pedagogical choice descended from JavaScript-and-Python ancestry). The minor differences (we will add a small experimental sum-type discussion in Ch 4; we will compare alternative class models in Ch 22) are noted explicitly when we introduce them.


### Common Misconception


A common reaction to seeing a small language grammar like this is to think "wow, real languages must just be this with more rules". The intuition is partly right and importantly wrong.


The "partly right" part: real-language grammars are larger but not categorically different. JavaScript's grammar is maybe 10× bigger and has the same overall shape (`program → statement*`, `statement → many alternatives`, expressions with precedence climbing through unary → multiplicative → additive → comparative → equality → logical-and → logical-or). Reading the ECMAScript specification's grammar section after reading this one will feel familiar.


The "importantly wrong" part: most of real-language complexity is not in the grammar. It is in:


- **Lexical analysis edge cases**: template literals, automatic semicolon insertion (JavaScript's notorious ASI), significant whitespace (Python), heredocs (Ruby), regex literals vs division (any language with `/` for both).
- **Scope and binding rules**: hoisting, the `let`/`const`/`var` distinction in JavaScript, comprehension scoping in Python, `this` binding in JavaScript methods vs arrows.
- **Type checking**: when present, the type checker is often as complex as the rest of the language combined.
- **Runtime semantics**: what happens when you call a function with too many arguments; what `==` does between different types; what happens when you access a missing field.
- **Standard library**: a "real" language is its standard library more than its grammar; Python without `dict`/`list`/`str` methods or Haskell without `Data.List` and `Data.Map` would be unusable.


Lox-like has very little of any of these. That is deliberate. The grammar is the easy part of building a language. The interpreter's runtime semantics is the hard part, and that hard part (environment resolution, function call mechanics, closure capture, method dispatch, garbage collection) is where the next several chapters live.


## 2.4 The End-to-End Roadmap


Building a Lox-like interpreter (really building it, not just reading about it) is the spine of Chapters 3, 4, 5, 6, 13, 14, and 15. The reader who works through these chapters with code in front of them will, at the end, have two working interpreters: a tree-walking interpreter (Ch 6) and a bytecode virtual machine (Ch 15).


Here is the build, end to end, with the chapter each piece lives in:


| Phase | What we build | Chapter |
|---|---|---|
| Lexing | Convert source text into a stream of tokens | Ch 3 |
| Parsing | Convert tokens into an AST | Ch 3 |
| AST representation | Three ways to represent the parsed tree (visitor, sum types, pattern match) | Ch 4 |
| Scope resolution | Decide which variable each name refers to | Ch 4 |
| Functions and closures | First-class functions with lexical capture | Ch 5 |
| Tree-walking interpreter | End-to-end interpreter walking the AST | Ch 6 |
| Bytecode formats compared | CPython, Lua, JVM, BEAM, V8 Ignition | Ch 13 |
| Mark-sweep GC | Implement a simple garbage collector | Ch 14 |
| Bytecode VM | Compile AST to bytecode; execute on a stack machine; inline caching | Ch 15 |


Reading this list, you can already see the worldview lens at work. Why do we build the tree-walking interpreter first, then a bytecode VM? Because that is the natural progression of *most* dynamically typed languages historically:


- Ruby started as a tree-walker (MRI before YARV).
- Python is, mechanically, a tree-walker that pre-compiles each function's AST to bytecode and walks bytecode (CPython's design, a hybrid).
- JavaScript started as a tree-walker (early SpiderMonkey) and is now a multi-tier JIT compiler (V8, JavaScriptCore).
- Lua started as a tree-walker and quickly became a bytecode register VM.
- Lisp implementations have done both for decades.


The progression "tree-walker → bytecode VM" is a recurring industry pattern. Tree-walking is pedagogically clearer (you literally walk the parsed tree, evaluating each node). Bytecode is faster (no tree traversal overhead; tight switch loops dispatch opcodes; the runtime data structures pack better in cache). Most "real" interpreters made this transition; building our own Lox-like will let you see *why* the transition was worth it, and *what* you have to give up to get the speed.


After Ch 15, the book pivots away from Lox-like and into ahead-of-time compilation (Ch 16, LLVM + MLIR), JIT compilation (Ch 17, V8 + HotSpot + LuaJIT), and optimization (Ch 18). Lox-like reappears in Ch 16 as the source language for a small MLIR dialect (Workflow #10), but the later chapters' lessons are about real languages and real compiler infrastructures, not toy reproductions of them.


## 2.5 Honest Limits of the Reference Language


A reference language is a microscope, not a telescope. There are real questions about programming languages that Lox-like cannot teach. We will name them now, so you know what to read other books for after this one.


- **Static type systems**: Lox-like is dynamically typed. To teach type systems (Part IV, Ch 7-11) we will switch reference language to Haskell-like or OCaml-like notation in those chapters. You cannot learn Hindley-Milner from a dynamically typed language; there is no inference to do.
- **Concurrency**: Lox-like is single-threaded. To teach goroutines, actors, Send/Sync, async/await (Ch 22's concurrency axis), we will discuss real languages, not extend Lox-like. Concurrency primitives, designed seriously, require interpreter and runtime infrastructure that would multiply Lox-like's size by ten without teaching anything new about the rest of the pipeline.
- **Memory layout and SIMD**: Lox-like has boxed everything. To teach what AOT compilers do with memory layout, vectorization, and cache-line awareness (Ch 18), we will read LLVM IR for real languages, not pretend Lox-like can do SROA.
- **Module systems**: Lox-like has none. Real module systems (ML's functors, Java's modules, Python's packages, Rust's crates) are large topics in their own right and largely orthogonal to the interpreter.
- **Foreign function interface**: Lox-like is self-contained. Real interpreters spend much of their complexity on the FFI boundary (calling C code from Python, JavaScript ↔ WebAssembly, JNI). We will discuss FFI in passing in Ch 19 (Wasm) but not implement it in Lox-like.


These omissions share a common rationale: each is a real concern in industrial languages, each is well-treated by existing literature, and each would obscure the basic interpreter shape we are using Lox-like to teach. Trust this: by Ch 15, having built the interpreter and the VM, you will be ready to read papers and books on every one of the omitted topics with much better fluency than you have now.


## 2.6 Cross-Language Sidebar: Lox-like and Its Cousins


A useful exercise is to place Lox-like alongside the dynamically typed mainstream languages of 2026 and notice what's similar and what's different.


| Feature | Lox-like | Python | JavaScript | Ruby | Lua |
|---|---|---|---|---|---|
| Dynamic typing | yes | yes | yes | yes | yes |
| Lexical scope | yes | yes | yes (block w/ `let`) | yes | yes |
| Closures | yes | yes | yes | yes | yes |
| First-class functions | yes | yes | yes | functions ≠ procs | yes |
| Garbage collection | yes (mark-sweep) | yes (RC + generational tracing) | yes (generational tracing) | yes (generational tracing) | yes (incremental tracing) |
| Classes | single inheritance | multiple inheritance | prototype-based | single + mixins | metatables (DIY OO) |
| Module system | none | packages + import | ESM / CommonJS | requires | require + tables |
| Built-in collections | none beyond classes | list / dict / set / tuple | Array / Object / Map / Set | Array / Hash / Set | tables only |
| Concurrency | none | threads (GIL) + asyncio | event loop + Web Workers | threads (GVL in MRI) | coroutines |
| Exceptions | none | yes | yes | yes | error / pcall |
| Pattern matching | none | match (PEP 634) | none | case/in | none |
| Compilation target | tree-walker → bytecode VM | bytecode (CPython) → JIT (PyPy / 3.13 JIT) | JIT (V8) | bytecode (YARV) → JIT (YJIT) | bytecode (Lua) → trace JIT (LuaJIT) |


Reading across this table, Lox-like is a *Lua-shaped* language in spirit: small, dynamically typed, well-defined, single-threaded, garbage-collected, with a clean tree-walker-to-bytecode-VM path. Python and JavaScript are bigger languages with more features; their interpreters are bigger and harder to study. Ruby has unusual metaprogramming primitives that complicate the interpreter. Lua is closest to Lox-like in shape, which is not a coincidence: Lua is what an industrially serious "small reference language" looks like, and Lox-like is a pedagogical version of similar design choices.


If you finish this book and want to study a real interpreter the same way we study Lox-like, **Lua is the best target**. Its source code is small (~25K LOC of C), well-organized, and extensively documented. CPython is the next reasonable step (much larger, but its style of bytecode VM closely parallels what we build in Ch 15). V8 and HotSpot are the third tier; read them after you have the muscle memory.


## 2.7 Thread A Status (Lox-like Build Status)


At the end of each chapter we will report Thread A status: what we have built so far in the Lox-like ladder. This is the first such report.


**Built so far**: nothing. We have only seen the grammar and the language tour.


**Next milestone**: Ch 3, lexer + Pratt parser. After Ch 3 we will have source text → token stream → AST for the entire Lox-like grammar above.


## 2.8 Exercises


### Concept Check


**Q1.** The chapter argues that a small reference language is pedagogically superior to a real one for learning interpreter construction. List three properties that make a reference language work pedagogically, and for each, explain why a real language (pick V8, CPython, or Ruby MRI) fails on that property.


Hint
The Definition box gives the three properties (small enough, complete enough, honest enough). The trick is the second half: why specifically do real languages fail to be "small enough" or "honest enough"?


**Answer:**


The three properties: small enough that the entire implementation fits in one programmer's head; complete enough that every major compiler concern has a non-trivial answer; honest enough that lessons transfer to real languages.


CPython illustrates all three failure modes. *Small enough:* ~500K lines of C and Python spanning lexer, parser, bytecode compiler, interpreter, GC, object model, ~250 built-in types, stdlib, import system, GIL, asyncio. Core developers specialize in one or two subsystems each. *Complete enough:* CPython is *over*complete; decorators, descriptors, metaclasses, generators, context managers, ABCs all bury the basic interpretation loop. *Honest enough:* 30+ years of backward compatibility have shaped many choices (GIL, refcounting + generational GC hybrid, slot machinery) into pragmatic historical responses that are not generalizable. Reading CPython teaches you "how CPython does it", not "how an interpreter works".


V8 fails harder on "small enough" (1.5M+ LOC) and "honest enough" (dominated by JIT-tier coordination, hidden classes, inline caches, deoptimization). Ruby MRI fails on "complete but not over-complete": block syntax variants, several method flavors, runtime metaprogramming primitives (`define_method`, `class_eval`) distract from the interpreter core. Lox-like has just enough to exemplify every major concern and just little enough to fit in one head over a weekend.


---


**Q2.** The Lox-like grammar deliberately omits exception handling, module imports, pattern matching, and generic types. For each of these four omissions, give one reason the omission is pedagogically defensible (i.e., what would adding it cost you in clarity?) and one reason it is a real cost (i.e., what does Lox-like fail to teach because of the omission?).


Hint
Both halves matter. The defense and the cost are real for each. The judgement is whether the defense outweighs the cost for *this* book.


**Answer:**


**Exception handling.** *Defense:* exceptions require non-local control flow; a `throw` deep in a call has to unwind the stack to a matching `catch`, typically via `setjmp`/`longjmp` or stack-walking machinery. Substantial added complexity for a feature that does not interact deeply with the rest of the core. *Cost:* the reader does not learn stack unwinding in an interpreter, the checked vs unchecked design decision, or `try`/`finally` interaction with closures. Ch 22 covers these as cross-language topics.


**Module imports.** *Defense:* a real module system is a small language of its own (import resolution, circular imports, namespace separation, ML functors). Half-baked would teach bad habits; full would dominate the implementation. *Cost:* the reader does not see how an interpreter "links" multiple units or the cache mechanics that prevent re-execution.


**Pattern matching.** *Defense:* pattern matching is tightly coupled to algebraic data types. Adding it to a dynamic language yields a degenerate version (Python's PEP 634 `match` is structural, not Haskell's beast). Doing it honestly requires sum types, hence a static type system, which Lox-like lacks. *Cost:* the reader does not implement pattern compilation (Maranget's decision trees).


**Generic types.** *Defense:* generics are a major sub-system (type variables, instantiation, monomorphization vs dictionary passing) only in static settings; in dynamic Lox-like, any function already accepts any value. *Cost:* the reader does not see Rust's monomorphization, Java's erasure, or Haskell's dictionary passing. Ch 9 covers these without Lox-like.


---


**Q3.** Compare Lox-like's grammar to a programming language you know well. Identify two productions Lox-like has that your language doesn't, and two productions your language has that Lox-like doesn't. For each, briefly explain the design decision the language designer made.


Hint
For your language, look at the formal grammar (most languages publish one) rather than guessing from memory. The exercise is to read grammars critically.


**Answer:** (Sample answer for **Python**.)


Productions Lox-like has that Python doesn't:


- `printStmt → "print" expression ";"`. Python 3 removed `print` as a statement in favor of `print()` as a function (the famous 2→3 break). Designers wanted `print` to compose with other functions (pass it as an argument, use it in a comprehension).
- `forStmt → "for" "(" ... ")" statement`. Lox-like has C-style three-clause `for`; Python has foreach (`for x in iterable`). Python's designers chose foreach because counting loops are typically off-by-one bugs in disguise.


Productions Python has that Lox-like doesn't:


- `decorator → "@" dotted_name [...] NEWLINE`. Sugar for `f = decorator(f)`; the transformation is common enough to deserve dedicated syntax.
- `comprehension → expression for_target in iterable [ if condition ]`. A sub-language for collection construction, borrowed from Haskell (and set-builder notation). Compiles to specialized bytecode in CPython.


Each language adds or omits productions based on its target audience. Python's scientific and data-engineering users use comprehensions and decorators heavily, justifying the grammar complexity. Lox-like needs the reader to see the basic interpreter shape clearly.


---


**Q4.** The chapter cites Lua as the "best real target" for studying an interpreter after finishing this book. What about Lua makes it the right next step? Compare to other plausible targets (Python, JavaScript, Ruby, Scheme, OCaml). For one of these alternatives, defend why it might be a better choice.


Hint
Three criteria: codebase size, design clarity, what you want to learn next. Different readers should reasonably make different choices.


**Answer:** Lua wins on three axes. *Size:* full source (interpreter, GC, stdlib, bytecode generator) is ~25K LOC of clean C, readable in a couple of weeks. *Design clarity:* well-organized, well-documented; small team (Roberto Ierusalimschy and collaborators) who valued elegance. *Continuity:* Lua's stack-based bytecode VM with incremental GC is close to what we build in Ch 15.


Defenses of alternatives:


**Scheme.** Canonically homoiconic; programs are data. Gives you tail-call optimization, continuations, and the lambda calculus as primary semantic basis. Implementations are typically organized as a sequence of transforms (closure conversion, CPS, register allocation) that are pedagogically clearer than imperative bytecode VMs. Best choice for readers heading toward language research.


**Ruby (MRI).** Open classes, monkey-patching, `method_missing`, `eval` everywhere; teaches how an interpreter handles "runtime that can change anything". Best for dynamic-language design.


**OCaml.** Statically typed with HM inference, real module system with functors, ADTs, industrial quality. Teaches the type-system implementation Lox-like omits. Best companion to Ch 7-11.


Pick by what you want to learn next; "Lua first" is the safest generalist recommendation.


---


### Application Problems


**Q1.** Sketch the data structures you think a tree-walking interpreter for Lox-like needs. Specifically: what does a parsed AST node look like (give a few example shapes)? What does the "environment" (the data structure holding variable bindings) look like? How do these interact when evaluating `var x = 1 + 2;`?


Hint
You don't need to write code yet. Describe the shape of the data structures and the flow of evaluation. We will build them in Ch 3-4 and use them in Ch 6.


**Answer:**


A reasonable design for a tree-walking interpreter:


**AST nodes.** Each grammar production becomes an AST node type. Some examples:


```
NumberLit { value: double }
StringLit { value: string }
BinaryOp  { op: TokenType, left: Expr, right: Expr }
Variable  { name: string }
Assignment { name: string, value: Expr }
Call       { callee: Expr, args: list&#x3C;Expr> }
VarDecl    { name: string, initializer: Expr | null }
Block      { statements: list&#x3C;Stmt> }
If         { condition: Expr, thenBranch: Stmt, elseBranch: Stmt | null }
While      { condition: Expr, body: Stmt }
Function   { name: string, params: list&#x3C;string>, body: list&#x3C;Stmt> }
Return     { value: Expr | null }
```


The exact representation depends on the host language we implement the interpreter in. In Python, each is a `class`. In Rust or Haskell, the same set is an `enum` / sum type (we discuss this in Ch 4). In Java, each is a class, often arranged via the Visitor pattern.


**Environment.** The environment is the map from variable names to values, with lexical-scope-respecting nesting. The natural representation:


```
Environment {
  bindings: map&#x3C;string, Value>
  parent: Environment | null
}
```


Looking up a name walks up the parent chain until found (or throws "undefined variable"). Defining a name adds to the current environment's bindings. Assigning to a name walks up to find where it was originally defined, then mutates that environment's binding.


**Evaluation of `var x = 1 + 2;`:**


1. The parser produces `VarDecl { name: "x", initializer: BinaryOp { op: "+", left: NumberLit { value: 1 }, right: NumberLit { value: 2 } } }`.
2. The interpreter encounters this `VarDecl` and evaluates the initializer.
3. Evaluating the initializer: it's a `BinaryOp`, so evaluate left (returns 1), evaluate right (returns 2), apply the operator (returns 3).
4. The interpreter calls `currentEnvironment.define("x", 3)`, which adds the binding `x → 3` to the current environment's `bindings` map.
5. The statement returns; the environment now has `x` bound to `3` in the current scope.


Note three things you can see already from this sketch: (1) the interpreter is *recursive* (evaluating an expression frequently means evaluating its sub-expressions), and the interpreter's call stack mirrors the structure of the program. (2) The environment is *threaded through* every evaluation: every node needs to know what the current scope is. (3) The interpreter is *cheap* to write but *expensive* to run: every node evaluation is a dispatch, every variable lookup walks a chain, and there is no opportunity for the CPU's branch predictor to learn from the traversal pattern because the tree shape varies arbitrarily. This is exactly why bytecode VMs win on performance (Ch 15): they replace tree traversal with a tight switch loop.


---


**Q2.** A junior engineer reads the Lox-like grammar and says, "There's no `else if`. How do we write a multi-way conditional?" Walk through the grammar and show how `else if` is naturally expressible without a separate rule. Then explain why the language designer made this choice (i.e., what would a separate `else if` production cost?).


Hint
Look at the `ifStmt` production. The `else` branch is `statement`. What kinds of statements are there?


**Answer:**


The relevant production:


```
ifStmt → "if" "(" expression ")" statement ( "else" statement )? ;
```


The `else` branch is `statement`. And `statement` includes `ifStmt` (since `ifStmt` is one of the statement alternatives). So you can write:


```
if (x &#x3C; 0) {
  print "negative";
} else if (x == 0) {
  print "zero";
} else {
  print "positive";
}
```


The parser sees this as `if (x &#x3C; 0) S1 else S2` where `S2` is itself `if (x == 0) S3 else S4`, and so on. The phrase "else if" is not a special construct; it is just `else` followed by another `if`, which is a perfectly valid statement.


Why this design? Adding a separate `else if` production would mean:


- Two grammar rules where one suffices, increasing the grammar size for no semantic gain.
- A more complicated parser, since it now has to distinguish "else followed by if statement" from "else if as a single construct".
- A potential ambiguity with the "dangling else" problem (in C-family languages, `if (a) if (b) c else d` famously parses as `if (a) { if (b) c else d }` rather than `if (a) { if (b) c } else d`; introducing a separate `else if` rule could make this worse).


The language designer's choice, letting `else` accept any statement including another `if`, is more elegant. It gives you `else if` as a derived idiom without any extra grammar machinery.


This is a common pattern in language design: a small grammar with general productions is preferable to a large grammar with specialized productions, *when* the generality is unambiguous and the specializations are derivable. Python made the opposite choice for `elif` (it's a distinct keyword), partly because Python's significant-whitespace syntax made the C-style nesting awkward to read, and partly because the Python designers wanted "elif" to be visually distinct from "else: if:".


Both choices are defensible; both are common; the design lesson is that small grammars + general rules buy you a lot of expressiveness cheaply.


---


**Q3.** Lox-like's `print` is a statement (`print x;`), not a function (`print(x);`). What does this design choice cost you? What does it buy you?


Hint
Think about how `print` would interact with other features of the language. Could you pass `print` as an argument? Could you assign it to a variable? Could you redefine it?


**Answer:**


**What it buys you:**


- *Parser clarity.* `print x;` is unambiguously a print statement. The parser sees `print` as a keyword and dispatches accordingly. There is no need to look up `print` in the environment to discover that it is a callable; the interpreter has direct knowledge of what to do.
- *Pedagogical simplicity.* For a teaching language, having `print` as a statement means the reader sees a printed value before they have learned function calls. The very first program (`print "Hello, world!";`) does not require explaining what a function is.
- *Implementation triviality.* The interpreter case for `print` is one line: evaluate the expression, call the host language's print. No environment lookup, no callable-object machinery, no argument-passing logic.


**What it costs you:**


- *Loss of first-class status.* You cannot pass `print` as an argument. `map(print, listOfThings)` does not work in Lox-like (and we'd have no `map` anyway, since we have no collections, but the point stands). You cannot assign `print` to a variable: `var p = print;` is a syntax error. You cannot put `print` in a list, or store it in a class. This is exactly the limitation that motivated Python 3 to remove `print` as a statement and make it a function.
- *Loss of redefinability.* You cannot define your own `print` that, say, also logs to a file. In a language with `print` as a function, you can shadow it (`def print(s): file.write(s); _orig_print(s)`). In Lox-like, the parser would not recognize the redefinition; `print` is forever the built-in.
- *Inconsistency.* In Lox-like, `print` is the only output mechanism, and it is a statement; everything else operates via function call (`clock()`, user-defined functions). This is a minor inconsistency, but a reader who internalizes "things you do to values are function calls" has to learn an exception for `print`.


This is exactly the design space the Python 2 → Python 3 transition explored. Python 2 had `print` as a statement (like Lox-like); Python 3 made it a function. The change was painful (millions of lines of code broke) but unanimously regarded as correct in retrospect. Lox-like adopts Python 2's choice because Lox-like is a teaching language where pedagogical first impressions matter more than long-term language ergonomics. A production language would and should make Python 3's choice.


Connecting this back to Thread C's Lie #4 ("missing that 'fast' depends on workload"), there is a parallel here: "missing that 'simple' depends on stage of learning". A statement-form `print` is simple for the first lesson; a function-form `print` is simple for the rest of the language. Both are defensible; the choice depends on which simplicity you prioritize.


---


**Q4.** *(Workflow-anchoring exercise: protagonist link.)* Hiroto Suzuki at Voxel Studios is building a scripting language for an indie game engine. The game's needs: artists write small scripts to control NPC behavior; scripts must be hot-reloadable while the game runs; scripts should not be able to crash the game engine. Hiroto is choosing between (a) embedding Lua, (b) embedding Python, (c) building his own Lox-like language from scratch. Argue for each choice, then recommend.


Hint
Game scripting is a well-studied embedding domain. Hot-reload, sandboxing, and per-script time/memory budgets are common concerns.


**Answer:**


**Lua.** Lua was *built* for embedding in C/C++ programs and is the dominant choice for game scripting (used in World of Warcraft, Roblox, many independent engines). Defenses: tiny runtime (~200KB binary); clean C API for embedding; easy sandboxing (you control which functions Lua scripts can see); LuaJIT for near-native performance if needed; large body of game-industry experience to draw on. Hiroto's artists do not need to learn a lot of language; Lua's surface is small. Hot reload is straightforward (rebuild the function table on file change). The risk of crashing the engine is bounded because Lua values do not leak C memory and Lua errors are caught via `pcall`. The standard recommendation for "embed a scripting language in a C++ engine in 2026" is Lua.


**Python.** Python is *much* harder to embed in a real-time engine. The CPython runtime is several megabytes; the GIL complicates threading; Python's dynamic features (introspection, metaclasses, monkey-patching) make sandboxing genuinely hard ("restricted Python" was attempted and abandoned because it was nearly impossible to make watertight). Hot reload is awkward: Python's import system caches modules aggressively and reloading is famously error-prone. Defenses: artists might already know Python; Python has huge library availability. But for a game engine the embedding properties matter more than the language popularity. Hiroto would be picking the wrong tool for the job.


**Build a custom Lox-like.** Defenses: full control over semantics; can add domain-specific primitives (`spawnNPC`, `moveTowards`, `setEmotion`) directly into the language; the interpreter can be designed for sandboxing from day one (no file I/O, no network, hard per-script time and memory budgets); the artists' learning surface is exactly what Hiroto designs it to be (small if he wants). Costs: Hiroto has to *build* and *maintain* the interpreter, including bytecode VM, GC, hot reload, and tooling (debugger, editor support). This is months to years of engineering investment that Lua already provides for free. Most independent game studios that go this route end up reinventing 80% of Lua badly.


**Recommendation:** Hiroto should embed **Lua** and resist the urge to build his own. The exception is if the game's scripting needs are *so* unusual that no existing language fits: for example, if the scripts need to be visual (drag-and-drop nodes) rather than textual (which is a separate "build your own" universe of Unreal's Blueprints, Scratch). For textual scripting in a C/C++ engine, Lua is the right answer and has been the right answer since the late 1990s. Hiroto's worldview should be "I am a game developer, not a language designer; the language is infrastructure, not a feature".


A subtle exception: Hiroto might prototype a Lox-like-shaped DSL inside Lua, where Lua is the runtime and the DSL is implemented as Lua functions that look domain-specific. This gives him domain ergonomics on top of Lua's solid runtime. We will return to this pattern in Ch 20 (DSL design).


The lesson for the build-vs-buy choice generally: build a custom language only when no existing language has the embedding properties you need. The bar should be very high; existing languages have done a lot of work you would otherwise have to redo. We will see this lesson again in Ch 20 when Ezra Brooks at Stable Capital faces a similar choice for trading-strategy DSLs.


---


### Think Deeper


**Q1.** The chapter argues that Lox-like is "small enough to fit in one programmer's head" and that this is a feature, not a limitation. But every real production language was once "small enough to fit in one programmer's head": Python, JavaScript, Ruby, even Go in its early years. Each of these added features over time and is no longer small. Was the addition a mistake? Is "small language" a stable design point, or does it inevitably lose to "feature-rich language" over a 10-year horizon?


**Discussion:** This is one of the recurring questions in language design and there is no settled answer.


The "feature accretion is inevitable" view: real languages live in real contexts where users want real features. Python added decorators (PEP 318, 2003), type hints (PEP 484, 2014), `async`/`await` (PEP 492, 2015), assignment expressions (PEP 572, 2018), pattern matching (PEP 634, 2020), and several others, each driven by genuine user demand. JavaScript went from one-page spec to the 1000+ page ECMAScript spec. Each addition made the language usable for a wider audience or solved a real pain point. The argument: feature growth is what keeps a language relevant; languages that refuse to grow (Common Lisp post-1994, original Smalltalk-80) are no longer mainstream.


The "small language wins long-term" view: Lua has stayed small for 30 years and is dominant in its embedding niche; Scheme has stayed small for 50 years and is the canonical functional language for education; Go deliberately resisted adding generics for over a decade because generics' complexity cost was felt to outweigh the convenience. The argument: feature growth eventually destroys the language's coherence; later users have to learn N features when they only need K; the language fragments into "modern" and "legacy" idioms. Python 2 vs Python 3 is the cautionary tale.


The probable synthesis: small languages can stay small *if and only if* they pick a niche where the niche's needs don't change much. Lua's niche (embeddable scripting) has the same needs in 1994 and 2026; Lua doesn't have to grow because the world hasn't changed its requirements. Python's niche (general-purpose scripting → data science → AI) has changed dramatically; Python had to grow to keep serving its expanding audience.


For the language designer, the implication: choose your niche *first*, decide the niche's likely 20-year trajectory *second*, and grow features only if the niche grows. For Lox-like, we are explicitly choosing the "teaching reference" niche, which we hope doesn't change in 20 years. Adding features to Lox-like would only hurt.


For the language *learner* in 2026, the implication: feature-rich mainstream languages will keep growing; small specialized languages will keep staying small; both ecosystems will keep being useful. The skill is reading any language at its native idiom (small or large, growing or stable) and not bringing the wrong worldview.


Follow-ups: Does this argument hold for every language family, or are systems languages (C, Rust) under different forces than scripting languages? (Probably under different forces; systems languages need to keep up with hardware changes (SIMD, multicore, accelerators), and that adds features whether the designers want it or not.) Are there languages that *successfully* shrunk over time? (Almost none. Backward compatibility is too strong.) What's the right move for a language whose niche has stopped expanding? (Stop adding features; spend effort on tooling, ecosystem, and documentation. Go's choice for many years; arguably what Common Lisp did.)


---


**Q2.** The chapter describes Lox-like as "dynamically typed, lexically scoped, garbage collected, single-threaded". Each of these is a worldview choice. For each, name one well-known language that made the opposite choice, and briefly explain what the language gains and loses by that choice.


**Discussion:**


**Dynamic typing vs static typing.** Lox-like is dynamically typed. The opposite: Haskell, OCaml, Rust, Swift, Go. *Gains from static typing:* compiler catches type errors at compile time; refactoring is safer; tooling (autocomplete, find-references, go-to-definition) is more precise; runtime can be specialized to known types (often faster execution); large team coordination is easier (the types are the API). *Losses from static typing:* more upfront design work (you must state the types); more verbose code in the small (though modern languages with HM inference like OCaml, Haskell, and Rust ameliorate this); some legitimate programs are rejected by the type system (the "type system soundness vs expressiveness" tradeoff, which is its own research literature); slower to prototype something whose types are still uncertain.


**Lexical scope vs dynamic scope.** Lox-like is lexically scoped. The opposite is unusual today, but Emacs Lisp historically was dynamically scoped (and remained so for decades; Emacs added lexical scope as opt-in in 2012). *Gains from dynamic scope:* extreme convenience for "implicit parameters" (a function deep in the call tree can access a value bound at the call site without explicit threading); some metaprogramming patterns are easier. *Losses:* horrible scoping bugs (renaming a variable can break unrelated code that "happened to" reference it); much harder for tooling to analyze; closures don't work right. Dynamic scope is so unsuitable for large-scale programming that no major new language has chosen it since the 1970s. The historical reason it persisted in Lisp was implementation convenience (stack-based binding lookups); once efficient lexical-closure machinery was developed, dynamic scope lost its appeal.


**Garbage collection vs manual memory management.** Lox-like is GC'd. The opposite: C, C++, Rust, Zig. *Gains from manual management:* deterministic timing (no GC pauses); precise control of memory layout; lower peak memory (no GC overhead); ability to write real-time and embedded software where GC is unacceptable. *Losses:* use-after-free bugs; memory leaks; double-frees; the cognitive load of tracking ownership. Rust's borrow checker (Ch 12) is the most interesting recent attempt to keep manual-management's advantages while eliminating most of its hazards.


**Single-threaded vs multi-threaded.** Lox-like is single-threaded. The opposite is most production languages: Java, C#, Go, Rust, Erlang. *Gains from multi-threading:* use of multiple CPU cores; concurrent I/O; modeling of inherently parallel domains (UI, server, simulation). *Losses:* data races; deadlocks; vastly more complex memory model semantics (the JMM, the C++ memory model); much harder reasoning about program correctness. Different languages chose different escape paths from these losses: Java accepted them and built libraries; Go added channels and CSP-style concurrency; Rust used the type system to prevent data races at compile time; Erlang chose share-nothing process isolation. Lox-like ducks the entire question, which is right for a reference language but would be wrong for a production language.


Each Lox-like choice has a corresponding choice in the production-language landscape, and *all* the alternatives are made by serious languages currently in heavy use. None of these axes has a "right" answer; each is a worldview decision shaped by the language's intended audience and use case. Reading Lox-like teaches you the interpreter shape for *one* worldview combination; the rest of this book teaches you to recognize and read the other combinations.


Follow-ups: Are there any newer languages adopting *novel* combinations of these worldviews? (Yes: Mojo (Ch 23) combines Python-like surface with static-typed gradual typing and zero-cost abstractions, an unusual mix. Roc combines pure-functional with no GC pauses via specialized memory management. Pony has reference capabilities for memory and data-race safety simultaneously.) Will any combination become extinct? (Probably not; the existing worldviews each serve real domains, and the domains aren't going away.)


## Chapter Summary


This chapter introduced our small reference language, **Lox-like**, descended from Bob Nystrom's *Lox* in *Crafting Interpreters*, and explained why building a small reference language teaches interpreter construction better than studying any single production interpreter would. The reference language is a microscope: small enough to fit in one programmer's head, complete enough to exhibit every major compiler concern, honest enough that the lessons transfer to real languages.


We saw the complete Lox-like grammar (one page of EBNF) and a tour of representative programs: hello world, function definition and call, the canonical `fib`, a closure-based counter, and a simple class. We mapped the end-to-end build path: Chapters 3-6 will produce a tree-walking interpreter; Chapters 13-15 will produce a bytecode VM. We placed Lox-like in the family of dynamically typed scripting languages (closest in spirit to Lua), and named the topics Lox-like deliberately omits (static types, concurrency, FFI, modules) so that the reader knows what to read other sources for.


The chapter also revisited the worldview lens from Chapter 1, applying it to Lox-like itself: dynamic typing, lexical scope, garbage collection, single-threaded, class-based with single inheritance. Each is a specific worldview choice; each has a well-known opposite chosen by some other production language; learning to read these worldviews is what the comparative-language work of Part IX (Ch 22-24) will eventually formalize.


We now know what Lox-like is on paper, but a grammar and a tour are not yet an interpreter. The first thing any interpreter has to do is read source text and turn it into a structure it can reason about, and that pipeline (lexer plus Pratt parser, about 200 lines of code total) is where Ch 3 begins the actual build.

© Socratopia — socratopia.app← PreviousWhy So Many Languages? The Sapir-Whorf of ProgrammingNext →Lexing and Parsing•*We've got the grammar; Ch 3 turns source text into tokens and an AST, lexer plus Pratt parser, about 200 lines total. Ready to actually start writing code tomorrow?

Download FreeSocratopia · No reading required · No language barrier