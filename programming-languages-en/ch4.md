# Chapter 4: ASTs, Bindings, and Scope


In Chapter 3 we built a lexer and a parser. The parser's output was a tree (an *abstract syntax tree*, or AST), but we glossed over an important question: how is the AST *represented* in code? We named some Python classes (`Binary`, `Literal`, `Print`) without dwelling on whether classes were the right choice. They are one choice. There are at least two others, and the choice has more impact on the rest of the codebase than it might appear.


This chapter is, in part, about that representation question: three ways to model an AST, each from a different language's worldview. It is also about a separate but adjacent topic: *scope resolution*, the analysis pass that walks the AST and decides which variable binding each name refers to. Scope resolution looks superficially simple but is, in fact, where many real-language confusions live (Python's `global`/`nonlocal` keywords, JavaScript's hoisting, Lisp's lexical-vs-dynamic-scope distinction, Rust's name resolution including modules and `use` statements). Lox-like's resolver is small. The lessons it teaches are large.


## 4.1 Representing the AST: Three Worldviews (Workflow #3)


The AST is data: a tree of nodes, each node carrying a kind tag and some children. The implementation language has to express this data. Different languages make different shapes natural.


**Workflow #3** of the book is *AST representation across three language worldviews*: this section is where it lands. We will examine three styles. They are not "better" or "worse" than each other; they are responses to a common problem (the *expression problem*) shaped by each language's worldview.


### Style 1: Class hierarchy with the Visitor pattern (Java)


In Java, the natural way to represent a tree of nodes is a class hierarchy:


```
abstract class Expr {
    abstract &#x3C;R> R accept(Visitor&#x3C;R> visitor);
}

class Binary extends Expr {
    final Expr left;
    final Token operator;
    final Expr right;

    Binary(Expr left, Token operator, Expr right) {
        this.left = left;
        this.operator = operator;
        this.right = right;
    }

    @Override
    &#x3C;R> R accept(Visitor&#x3C;R> visitor) {
        return visitor.visitBinary(this);
    }
}

class Literal extends Expr {
    final Object value;

    Literal(Object value) {
        this.value = value;
    }

    @Override
    &#x3C;R> R accept(Visitor&#x3C;R> visitor) {
        return visitor.visitLiteral(this);
    }
}

interface Visitor&#x3C;R> {
    R visitBinary(Binary expr);
    R visitLiteral(Literal expr);
    // ... one method per Expr subclass
}
```


Each node type is a class. To do something with a tree (evaluate it, pretty-print it, type-check it), you write a `Visitor`. The `accept` method on each node dispatches to the right visitor method, giving you per-node-type behavior.


This is the **Visitor pattern**, popularized by the Gang of Four book in 1994. It is the standard way to walk trees in Java because Java does not have algebraic sum types or pattern matching natively (it didn't, in 1994; Java 21 has sealed types and switch expressions, partially closing this gap). For a Java team, this is the natural shape.


Cost: heavy ceremony. Every new node type requires a new class, a new `visitX` method on the interface, and updates to every existing visitor. Every traversal requires a visitor class.


Benefit: new visitors are easy to add. You write a class implementing `Visitor&#x3C;R>`, and you can do new things with the tree (a new optimization pass, a new pretty-printer, a new lint check) without touching any node class.


This is the visitor pattern's worldview: **traversals are first-class; node types are static**. It optimizes for the dimension Java engineers commonly need (many tools traversing a stable tree) at the cost of the dimension they commonly don't need (adding new node types).


### Style 2: Algebraic sum types (Rust / Haskell)


In Rust:


```
enum Expr {
    Binary {
        left: Box&#x3C;Expr>,
        operator: Token,
        right: Box&#x3C;Expr>,
    },
    Literal(Value),
    Variable(String),
    Unary {
        operator: Token,
        right: Box&#x3C;Expr>,
    },
    // ... all variants in one enum
}
```


In Haskell:


```
data Expr
  = Binary Expr Token Expr
  | Literal Value
  | Variable String
  | Unary Token Expr
  -- ...
```


An algebraic sum type lists all variants of `Expr` together. To do something with the tree, you pattern-match:


```
fn evaluate(expr: &#x26;Expr) -> Value {
    match expr {
        Expr::Literal(v) => v.clone(),
        Expr::Binary { left, operator, right } => {
            let l = evaluate(left);
            let r = evaluate(right);
            apply_op(l, operator, r)
        }
        Expr::Variable(name) => env.lookup(name),
        Expr::Unary { operator, right } => {
            let v = evaluate(right);
            apply_unary(operator, v)
        }
    }
}
```


The compiler checks that the `match` covers every variant. Add a new variant to `Expr` and every `match` that didn't update will fail to compile. The compiler tells you exactly which traversals are now incomplete.


Cost: adding a new traversal is straightforward (write a new function with its own `match`), but adding a new variant requires touching every traversal. The compiler helps by failing to compile until you do.


Benefit: the representation is compact, the dispatch is implicit in pattern matching, and the compiler tracks completeness for you. There is no separate visitor class; pattern matching is part of the language.


This is the algebraic-sum-type worldview: **node types are first-class; traversals follow**. It optimizes for the dimension functional-language engineers commonly need (clear, exhaustive case analysis) at the cost of the dimension they commonly don't need (frequent addition of new node types post-stabilization).


### Style 3: Pattern matching as primary control flow (Scala, Swift, Erlang)


Languages like Scala and Swift sit between Java's and Rust's worldviews. Scala has both class hierarchies (from its OOP heritage) and pattern matching (from its functional heritage). The natural representation:


```
sealed trait Expr
case class Binary(left: Expr, operator: Token, right: Expr) extends Expr
case class Literal(value: Any) extends Expr
case class Variable(name: String) extends Expr
case class Unary(operator: Token, right: Expr) extends Expr

def evaluate(expr: Expr): Any = expr match {
  case Literal(v) => v
  case Binary(l, op, r) => apply_op(evaluate(l), op, evaluate(r))
  case Variable(name) => env.lookup(name)
  case Unary(op, r) => apply_unary(op, evaluate(r))
}
```


`sealed trait` says that all subclasses must be defined in the same file, so the compiler can check exhaustiveness in `match`, similar to Rust's enum. `case class` gives you immutable data + pattern-matching support + equality/hashCode/toString for free. The compiler complains if `match` is non-exhaustive.


Swift's `enum` with associated values plays the same role. Erlang's pattern matching is older and stylistically different (no exhaustiveness checking, since Erlang is dynamically typed) but the spirit is similar.


Cost vs benefit: this style takes the best of both worlds (class hierarchies for object-oriented integration, sum-type-like exhaustiveness for compiler-checked traversal), at the cost of some language-design complexity (two ways to express the same thing: should I use traits or pattern matches?).


### The Expression Problem


Why are we comparing three styles? Because they correspond to different responses to the **expression problem**, identified by Philip Wadler in 1998. The problem: given a tree of nodes with several node types and several operations to perform on them, you typically want to be able to add (a) new node types and (b) new operations without modifying existing code or recompiling everything. Object-oriented languages make (a) easy (subclass and override) but (b) hard (each operation requires touching every class). Functional languages make (b) easy (write a new function with its own pattern match) but (a) hard (each new node type requires touching every existing function's pattern match).


The Visitor pattern in Java is OO's response to (b): trade some ceremony for the ability to add operations as new visitor classes. Algebraic sum types in Rust/Haskell are functional languages' acceptance of (a)'s difficulty in exchange for cleaner (b). Scala's hybrid tries to have both, with the trade-off of language complexity.


Most production compilers (clang, rustc, V8, swiftc) face the expression problem and answer it according to their host language's worldview. clang (in C++) uses the Visitor pattern. rustc (in Rust) uses sum types. swiftc uses a mix of Swift enums and class hierarchies. None of these is "wrong"; each fits its language. The lesson: the AST representation is not a free choice. It interacts deeply with the language you're implementing in.


### Definition: Sum Type


A **sum type** (or "tagged union", "algebraic data type", "discriminated union") is a type whose values are one of several alternatives, each potentially carrying different data. Pattern matching on the value reveals which alternative it is and gives you access to the alternative's data.


In plain language, this means: an `Expr` is *either* a `Binary` (with two sub-Exprs and an operator) *or* a `Literal` (with a value) *or* a `Variable` (with a name), and so on. The type system makes the "either/or" explicit, and pattern matching makes case analysis exhaustive.


In Lox-like, we will use the Python class style (closest to Java's hierarchy but without the visitor ceremony, since Python's duck typing makes accept-methods unnecessary). When we need to evaluate the tree, we will dispatch on `type(node)` directly. This is a pragmatic choice for a dynamically typed implementation language, not a deeply principled one.


## 4.2 Variable Binding: What Does a Name Refer To?


The AST tells us the structure of the program. But to evaluate `x + 1`, we need to know: what does `x` mean? Where was it bound? In a language with lexical scope, the answer is determined by *where the reference appears in the source code*, by the textual nesting of `var` declarations and blocks.


Consider:


```
var x = 10;
{
  var x = 20;
  print x;  // prints 20
}
print x;    // prints 10
```


The two `print x;` statements refer to *different* `x` variables, distinguished by their position in the textual structure. The inner block introduces a new `x` that shadows the outer one within that block; outside the block, the outer `x` is again visible.


This is **lexical scope**, the dominant worldview in 2026 languages. The alternative is **dynamic scope**:


```
fun whatX() { print x; }

{
  var x = 10;
  whatX();  // dynamic scope: prints 10
            // lexical scope: undefined variable x
}
```


Under dynamic scope, `whatX` looks up `x` in the caller's environment: wherever `whatX` was *called from*, not where it was *defined*. Under lexical scope, `whatX` looks up `x` in the environment where `whatX` was *defined*; the example would error because there's no `x` in scope at `whatX`'s definition site.


Dynamic scope is mostly extinct. Emacs Lisp had it until 2012; Perl's `local` variables are dynamic; older Lisps were dynamic by default. The reason dynamic scope is rare today: it makes refactoring catastrophic. Rename a variable in one place, and arbitrary distant code can break, because anything called from that place might "see" the rename. Lexical scope is local; dynamic scope is action-at-a-distance. Modern languages chose locality.


Lox-like is lexically scoped, like every mainstream language we will discuss in this book. Implementing it correctly means: at every `Variable` reference, we need to find the binding by walking *outward through the textual nesting* until we find a matching `var` declaration.


### The Environment Data Structure


The most direct way to model lexical scope is a linked list of environment frames. Each frame holds the variables declared in one block; frames are linked outward to their enclosing scopes.


```
class Environment:
    def __init__(self, parent=None):
        self.values = {}     # local bindings: name -> value
        self.parent = parent # outer scope, or None for global

    def define(self, name: str, value):
        self.values[name] = value

    def get(self, name: str):
        if name in self.values:
            return self.values[name]
        if self.parent is not None:
            return self.parent.get(name)
        raise RuntimeError(f"Undefined variable '{name}'.")

    def assign(self, name: str, value):
        if name in self.values:
            self.values[name] = value
            return
        if self.parent is not None:
            self.parent.assign(name, value)
            return
        raise RuntimeError(f"Undefined variable '{name}'.")
```


`define` adds a binding to the current frame (the innermost scope). `get` walks outward until found. `assign` is like `get` for finding but mutates in place.


When the interpreter enters a block, it creates a new `Environment` with the current one as parent. When it leaves the block, it discards the new environment and returns to the outer one. Lexical scope falls out naturally.


This works. It is what most tree-walking interpreters do. It will be what our Ch 6 interpreter does. But it has a subtle problem we will surface in §4.3, and a less subtle performance problem we will fix in Ch 15.


### Scope Resolution Is a Separate Pass


A naive interpreter could leave variable lookup to runtime: when evaluating `x + 1`, ask the current environment to look up `x`. This works but conflates two responsibilities: *what does this name refer to* (a semantic question, answerable at compile time given lexical scope) and *what is its current value* (a runtime question).


For correctness, runtime lookup is mostly fine. For performance, it is a disaster: we're doing a hash-map lookup on every variable reference. For *correctness in the presence of closures*, runtime lookup is subtly wrong (we'll see why in §4.3).


A **resolver** is a pre-evaluation pass that walks the AST and, for each `Variable` node, decides which lexical scope it belongs to. The information is recorded as an annotation on the AST (or in a side table keyed by AST node). At runtime, the interpreter consults the annotation to look up the variable directly in the right environment, without walking the parent chain.


A small resolver:


```
class Resolver:
    def __init__(self):
        self.scopes = []  # stack of {name: defined?} dicts
        self.locals = {}  # AST node -> distance (int)

    def begin_scope(self):
        self.scopes.append({})

    def end_scope(self):
        self.scopes.pop()

    def declare(self, name: str):
        if not self.scopes:
            return  # global; we don't track these
        scope = self.scopes[-1]
        scope[name] = False  # declared but not yet defined

    def define(self, name: str):
        if not self.scopes:
            return
        self.scopes[-1][name] = True

    def resolve_local(self, expr_node, name: str):
        for i in range(len(self.scopes) - 1, -1, -1):
            if name in self.scopes[i]:
                # Distance: how many scopes outward from the current one.
                self.locals[expr_node] = len(self.scopes) - 1 - i
                return
        # Not found in any local scope; assume global.

    def resolve(self, node):
        # Dispatch on node type; recurse into children.
        # For Variable nodes: resolve_local.
        # For Var declarations: declare, resolve initializer, define.
        # For Block: begin_scope, resolve statements, end_scope.
        # ...
```


The output is a `locals` dictionary mapping AST nodes (specifically `Variable` and `Assign` nodes) to their *distance*: the number of enclosing scopes to walk outward to find the binding. The interpreter, at runtime, uses this distance to walk exactly that many parents and look up directly, skipping the walk-and-search.


This is one of those small structural decisions that pays off enormously. A resolver pass is ~100 lines for Lox-like; it speeds up variable lookup significantly (hash-map lookups in nested scopes become array-indexed walks in O(distance) instead of O(scope-count)); and it catches some bugs at "compile time" rather than runtime (using a variable in its own initializer, like `var a = a;`, can be flagged as a static error).


This separation (resolution before evaluation) is the foundation of every serious interpreter and every static type checker. Once you internalize it, much else falls into place.


## 4.3 The Closure Capture Bug a Resolver Fixes


We previewed this in Ch 5 territory but the bug is actually a *resolver* issue, so we surface it here.


Consider:


```
var a = "global";
{
  fun showA() {
    print a;
  }

  showA();   // (1)
  var a = "block";
  showA();   // (2)
}
```


What should this print?


Under correct lexical scope, `showA` captures `a` from its definition environment. At line (1), the inner `a = "block"` has not yet been declared, so `showA`'s captured `a` refers to the global `a`, and we print `"global"`. At line (2), the inner `a` has been declared, but `showA`'s captured `a` *was already determined at definition time* to be the global `a`, so we still print `"global"`.


If we implement lookup naively, walking the parent chain at runtime, line (2) prints `"block"` because by then the inner scope has a binding for `a`, and the walk finds it first. That's wrong: `showA` was defined before the inner `a` existed, so its capture of `a` should refer to the *enclosing scope at definition time*, not the current state of the enclosing scope at call time.


This is the bug. It's subtle. It happens in any language that interleaves function definitions and variable declarations in the same scope, which is most of them.


The fix: the resolver, walking the AST before evaluation, records that `showA`'s `a` is at distance 1 (one scope outward, which is the block, where at definition time `a` was *not* declared so the resolver determines it's actually global, distance 2; wait, this needs more care; the resolver should distinguish "declared in this scope" from "definitely bound").


The full subtle fix involves the declare-then-define pattern in the resolver: when the resolver sees `var a = ...`, it first calls `declare(a)` (marking the name as "in scope but not bound"), then resolves the initializer, then calls `define(a)` (marking the binding as ready). If the resolver, while resolving the initializer, encounters a reference to `a`, it can flag this as a static error ("can't read variable in its own initializer"). The line numbers shift around but the principle holds: separating *declaration order* from *definition order* lets the resolver give exact answers.


In Lox-like as we'll implement it, the resolver visiting `showA`'s body sees `a`. At that point, the inner block's scope is on the stack but `a` is not yet declared in it (we're processing `fun showA` before `var a = "block"`). So the resolver looks outward to the global scope and records distance accordingly. The interpreter respects the distance. Line (2) prints `"global"`.


This is exactly the kind of bug a tree-walking interpreter has when scope resolution is naive. It surfaces in real languages. JavaScript's `var` vs `let` distinction is partly a response to this kind of confusion (`var` hoists; `let` is block-scoped from the declaration point); Python's `global` and `nonlocal` keywords exist because Python without them has subtle scoping bugs (assigning to a name in a function body makes it local, unless you say `nonlocal`).


Building the resolver explicitly, as a separate pass, makes the worldview manifest: lexical scope is *static* (determinable from the program text), and our implementation should reflect that. Pushing the determination to runtime is what creates the bug.


## 4.4 Cross-Language Sidebar: How Six Languages Handle "Where Does x Come From?"


| Language | Scope rule | Closures capture by | Notable peculiarities |
|---|---|---|---|
| Python | Function-scope by default; `global` and `nonlocal` for explicit reach | reference (mutable cells) | Comprehensions have their own scope in Python 3 |
| JavaScript | `var` is function-scoped (hoisted); `let`/`const` are block-scoped | reference | `this` is dynamically scoped per call site (the famous JavaScript footgun) |
| Rust | Block-scoped, with explicit lifetimes; closures may move, borrow, or borrow-mut | by value (`move`) or by reference (`&#x26;`, `&#x26;mut`) | The closure trait (`Fn`, `FnMut`, `FnOnce`) determines capture mode |
| Haskell | Block-scoped via `let`/`where`; everything is immutable, so capture is by value (but laziness changes timing) | by value (immutable) | Mutual recursion in `let` blocks is implicit; `let rec` not needed |
| Go | Block-scoped with `:=` and `var` | by reference, but Go's escape analysis decides heap vs stack | The infamous `for` loop closure trap (pre-Go 1.22): all closures captured the same loop variable |
| Scala | Block-scoped; mixes traits and pattern matching | by reference (mutable refs) or by value (immutable) | `lazy val` defers initialization; `val` is captured at declaration |


Every entry here is a worldview choice. Python's `nonlocal` (added in 3.0) was a response to the design pressure of "implicit closure capture makes for terse code but confusing assignment semantics"; Rust's three-trait closure system was a response to "we need ergonomic closures and zero-cost abstractions and explicit ownership"; Go's loop-variable trap (fixed in 1.22) was an admission that the original "all iterations share the loop variable" semantics had been surprising people for over a decade.


A useful exercise after you have built the Lox-like resolver: pick any of these languages and find the documentation page on its closure semantics. The page will be longer than you expect, and the length itself is informative: closure semantics are where worldview disagreements about scope, mutability, capture, and lifetime all collide.


## 4.5 Thread B Status: Variable Binding Across Six Languages


This chapter is the first explicit *Thread B* anchor. Thread B's purpose is to compare *the same concept across language families*. Here, the concept is variable binding.


We summarize what we have seen and what the rest of the book will deepen:


- **Lox-like, Python, JavaScript** all do lexical scope with mutable bindings. They differ in *where* the scope boundaries fall (block, function, comprehension) and in *what* gets captured (the binding-slot vs the value).
- **Rust** does lexical scope with closures choosing between `move` (capture by value), `&#x26;` (borrow immutable), and `&#x26;mut` (borrow mutable). The choice is part of the type system; the borrow checker enforces it.
- **Haskell** does lexical scope with immutable bindings. Closures capture by value because values can't change anyway. Laziness adds a wrinkle: a value captured from outside the closure is evaluated lazily and may not produce a value until the closure forces it.
- **Erlang** has lexical scope with no mutation at all (variables are single-assignment). Closures capture values; no aliasing, no surprises.
- **Lisp** (Scheme specifically) has lexical scope with mutable cells; the cells are first-class and explicitly nameable in some dialects. Common Lisp has both lexical and dynamic via `defparameter`; Scheme is purely lexical.


The cross-language pattern: **lexical scope has won; capture-by-reference vs capture-by-value is the live debate**. Capture by reference is convenient (closures see updates to captured variables) but adds aliasing complexity. Capture by value is simpler but forces explicit threading of state through closure invocations. Rust's `move` closures and Haskell's value capture sit at one end; Python's reference capture sits at the other.


## 4.6 Thread C, Lie #5 (preview): Closure Capture Semantics


Thread C reminder. AI tools generating closure code routinely get capture semantics wrong, particularly in cross-language contexts.


The canonical case: someone asks for "JavaScript like Python" and the AI generates closures that capture by value instead of by reference (Python captures the binding cell, not the value at definition time; JavaScript captures the variable). Or vice versa: Rust closures that don't `move` when the surrounding lifetime requires them to. Or Go's pre-1.22 loop-variable trap (all closures in a loop body capture the same loop variable, so they all see the loop's final value).


We will see the full lie in detail in Ch 5 when we implement closures and benchmark a buggy version against a correct one. For now, the working observation: if an AI tool generates closure-using code and it does something subtly wrong, the bug is *very often* a capture-semantics confusion. Check the capture mode explicitly; don't assume it matches the language you're "porting from".


## 4.7 Worked Example: Resolving a Small Program


Trace the resolver on this program:


```
var a = "global";
fun showA() {
  print a;
}
{
  var a = "block";
  showA();
}
```


Resolver state evolves as it walks:


1. Top-level: scope stack is `[]`. `var a = ...` is at global scope, which the resolver doesn't track (it returns early). `a` is now a global; no entry in `locals`.


2. `fun showA() {...}` at global scope. The function name `showA` is global. We enter the function body, which begins a new scope: stack becomes `[{}]`. Body has `print a;`. We resolve the `Variable("a")` node: walk the stack from top down looking for `a`. The top frame `{}` has no `a`. We've exhausted the stack; `a` is global. `locals[Variable("a")]` is NOT set (resolver only records distances for local variables; absence means "global").


3. End function body: stack pops back to `[]`.


4. `{` enters a block: stack becomes `[{}]`.


5. `var a = "block";` We declare `a` in the current top scope (mark `a` as "declared, not yet defined"). Resolve the initializer `"block"`: it's a literal, no resolution needed. Define `a` (mark as "ready").  Stack is now `[{"a": True}]`.


6. `showA();` resolves the variable `showA`. Walk stack from top: no `showA` in the current scope. `showA` is global. No entry recorded.


7. End block: stack pops back to `[]`.


After the resolver: only one entry exists in `locals`. There might not even be any entries, since both `showA` and the inner-block `a` reference are either global (`showA`) or used inside the same scope they're declared in (the inner `a` is declared and never referenced from a nested scope, so no resolution needed).


When the interpreter runs:


- Calls `showA()`. Inside, `print a;` looks at `locals[Variable("a")]`; there's no entry, so look up in globals. Global `a` is `"global"`. Prints `"global"`.


This matches the expected output.


If we had not done the resolver pass and instead used naive runtime lookup with parent-chain walking, the situation in §4.3 (with `showA();` *before* the inner `var a`, then a second `showA();` *after*) would print incorrectly. The resolver is what makes lexical-scope-with-closures actually lexical.


## 4.8 Thread A Status (Lox-like Build Status)


**Built so far**: lexer (Ch 3), Pratt parser (Ch 3), AST representation (this chapter, using Python's class-style, closest to Java's hierarchy without the visitor ceremony), resolver pass that determines variable distances for closure correctness.


**Next milestone**: Ch 5, first-class functions and closures. We will add a `LoxFunction` runtime value that captures its definition environment, and we will see why the work we did in this chapter matters when those captured environments interact with mutation.


## 4.9 Exercises


### Concept Check


**Q1.** Explain in your own words what "the expression problem" is. Then describe the trade-off each of the three AST styles (visitor pattern, sum types, hybrid) makes about which axis they optimize for.


Hint
The expression problem has two axes: adding new node types and adding new operations. Different styles make different trade-offs about which is cheap and which is expensive.


**Answer:** The expression problem: given several node types and several operations, you want both (a) adding a new node type and (b) adding a new operation to be cheap. The two are in tension.


The Visitor pattern optimizes (b): adding an operation is a new visitor class with no changes to existing nodes. Cost on (a): adding a node touches every visitor interface and implementation. Fits Java's case: stable AST, many tools.


Algebraic sum types optimize (a) in a sense: adding a variant is one `enum` line. Adding an operation is a new function with its own pattern match, but the compiler will reject existing matches that don't handle the new variant. So (b) is cheap; (a) is "controlled breakage" you fix one by one. Fits functional languages: clear case analysis with exhaustiveness tracked.


The hybrid (Scala, Swift, modern Java with sealed classes) gets both: pattern-match exhaustiveness plus class-hierarchy ergonomics. Cost: language complexity.


No language can make both axes maximally cheap; they're different dimensions of a 2D table. Pick the AST style matching the operations you'll perform most often.


---


**Q2.** Why is the resolver a separate pass, rather than something the interpreter does at runtime? Give two reasons: one correctness, one performance.


Hint
The chapter described both. §4.3 has the correctness one.


**Answer:**


**Correctness:** lexical scope is static; what a name refers to is determined by textual structure, not what's in scope at runtime. A closure captures the environment at *definition time*. A naive runtime lookup walking the parent chain doesn't know when the closure was defined; it just walks the current chain, which may have bindings added after the closure was created (as in §4.3's example with the inner `var a` declared after `showA`). The resolver records at each reference the exact number of scopes outward to find the binding as it existed when the reference was written. Separating *where a name is bound* (static) from *what value lives there now* (runtime) is the only way to implement lexical scope correctly.


**Performance:** naive runtime lookup is a hash-map lookup per scope walked. Deeply nested closures mean five or six hash operations per reference. With the resolver, the interpreter walks N parent links (pointer traversal) then looks up directly. Walking pointers is hundreds of times faster than hash lookups. V8 goes further: variable accesses compile to direct memory loads at known offsets, eliminating the walk.


Whenever information is available at compile or load time, computing it then is faster than recomputing per execution. The resolver is the smallest example of this pattern.


---


**Q3.** Lox-like, as designed in this book, uses lexical scope. Suppose a language designer says, "We want a *configurable* scope rule: lexical by default, but the programmer can opt in to dynamic scope for specific variables." Sketch what the syntax and semantics might be. What problems would this design face in practice?


Hint
Common Lisp's `defparameter` and `let` interacted in this way. Read about it briefly if unfamiliar.


**Answer:**


Syntax sketch: introduce a keyword `dynamic` that marks a variable as dynamically scoped.


```
dynamic var verbosity = "low";

fun report(msg) {
  if (verbosity == "high") {
    print "DETAIL: " + msg;
  } else {
    print msg;
  }
}

{
  // Bind verbosity = "high" *for the duration of this block*
  dynamic var verbosity = "high";
  report("Something happened");
}
report("Something else");  // verbosity is "low" again
```


Semantics: a `dynamic var` introduces a binding that any function called during the dynamic extent of the block sees. When the block ends, the previous binding (if any) is restored. Implementation requires a separate "dynamic environment" that is push/pop'd on block entry/exit, distinct from the lexical environment.


This is roughly what Common Lisp's `defparameter` + `let` does: `(defparameter *verbosity* "low")` declares a "special variable"; `(let ((*verbosity* "high")) ...)` rebinds it for the dynamic extent of the `let`; functions called inside the `let` see `"high"`.


**Problems in practice:**


1. **Action at a distance.** A function deep in the call tree sees a `dynamic var` bound far away; bugs appear at the function but the cause is in the caller. Mitigation: confine dynamic variables to a small known set (logging level, DB connection, locale).
2. **Refactoring hazards.** Renaming breaks callers that happened to rebind; the compiler can't tell intentional rebinds from accidents.
3. **Concurrency.** Dynamic bindings must be per-thread or per-async-task. Python's `contextvars` (3.7) is essentially this with `asyncio` task isolation.
4. **Optimizer confusion.** Functions that might read dynamic variables are hard to optimize because the dynamic environment could be anything.
5. **Onboarding cost.** Two scoping rules add real cognitive overhead.


Specific niches (Common Lisp's symbolic computation; Emacs Lisp's editor extension with `let`-bound display modes) pay dynamic scope's cost. For a general-purpose language in 2026, the trend is "use an explicit context object or library (Python's `contextvars`)" rather than a language feature.


---


**Q4.** A junior engineer suggests: "Let's simplify our AST representation. Instead of having `Binary`, `Unary`, `Literal`, etc. as separate classes/types, let's have one `Node` class with a `tag` field and a generic `children` list." Critique this proposal. What does it gain? What does it lose?


Hint
This is the "untyped AST" approach used by some Lisp implementations (the AST is just a list of lists). What's good about it? What's bad?


**Answer:**


The proposal: model the AST as untyped data: every node is a generic structure with a tag identifying its kind and a list of children. So `1 + 2` is represented as something like `Node(tag="binary", children=[Node(tag="literal", children=[1]), "+", Node(tag="literal", children=[2])])`.


**Gains:**


1. **Minimal infrastructure.** One class; no subclasses or visitor interface.
2. **Easy serialization.** Nested lists/dicts trivially become JSON or sexpr. Lisp programs are literally lists; the parser is `read`.
3. **Easy generic transformations.** "Rename every variable X to Y" is one recursive function with no grammar knowledge.
4. **Easy macros.** AST-as-data means macros are just functions producing data; Lisp's secret weapon.


**Losses:**


1. **No type safety.** A typed `Binary` requires two `Expr` children plus an operator; untyped lets you put three children by mistake, failing at evaluation.
2. **No exhaustiveness checking.** Sum-type ASTs get compile-time checking; untyped ones silently miss `tag="while"`.
3. **Worse IDE support.** Tooling can't autocomplete `Binary.operator` if `Binary` doesn't exist; finding references becomes string search.
4. **Harder for newcomers.** Typed class declarations document the grammar; untyped hides it in the parser.


For a toy language with strong metaprogramming needs (Lisp's habitat), untyped is brilliant. For a stable grammar with multiple traversals, typed pays for itself many times over. The choice is a worldview decision: Lisp's "code is data" pushes untyped; Java's "explicit types" pushes typed hierarchies.


---


### Application Problems


**Q1.** Implement a small "pretty printer" for Lox-like ASTs that prints any expression as a parenthesized infix string. For example, `Binary(Literal(1), PLUS, Binary(Literal(2), STAR, Literal(3)))` should print `(1 + (2 * 3))`. Show the code in Python.


Hint
Dispatch on the type of the node. For `Binary`, recurse into both sides, surround with parens.


**Answer:**


```
def pretty_print(expr):
    if isinstance(expr, Literal):
        if expr.value is None:
            return "nil"
        if isinstance(expr.value, bool):
            return "true" if expr.value else "false"
        if isinstance(expr.value, str):
            return f'"{expr.value}"'
        # Number: print without trailing .0 for whole numbers
        if isinstance(expr.value, float) and expr.value.is_integer():
            return str(int(expr.value))
        return str(expr.value)

    if isinstance(expr, Variable):
        return expr.name.lexeme

    if isinstance(expr, Unary):
        return f"({expr.operator.lexeme}{pretty_print(expr.right)})"

    if isinstance(expr, Binary):
        return f"({pretty_print(expr.left)} {expr.operator.lexeme} {pretty_print(expr.right)})"

    if isinstance(expr, Grouping):
        return f"(group {pretty_print(expr.expression)})"

    if isinstance(expr, Assign):
        return f"({pretty_print(expr.target)} = {pretty_print(expr.value)})"

    if isinstance(expr, Call):
        args = " ".join(pretty_print(a) for a in expr.args)
        return f"({pretty_print(expr.callee)} {args})"

    if isinstance(expr, Get):
        return f"({pretty_print(expr.object)}.{expr.name.lexeme})"

    raise RuntimeError(f"Unhandled expression type: {type(expr).__name__}")
```


Test:


```
expr = Binary(
    Literal(1.0),
    Token(TokenType.PLUS, "+", None, 1),
    Binary(
        Literal(2.0),
        Token(TokenType.STAR, "*", None, 1),
        Literal(3.0),
    ),
)
print(pretty_print(expr))  # (1 + (2 * 3))
```


Dispatch on the AST node's type, recurse into children, format the output. This is exactly what the visitor pattern formalizes, and in Python (with isinstance-dispatch) the visitor ceremony is unnecessary.


In Java, the equivalent would be the `AstPrinter` visitor class from Nystrom's book, a `Visitor&#x3C;String>` implementation with one method per node kind. In Rust, it would be a function with a single match expression. In Haskell, a function with pattern-matching cases. The structure is identical; only the syntax differs.


A real production pretty-printer also tracks indentation, line-wrapping, and minimum-parentheses (only adding parens where ambiguity would arise from operator precedence). Our version uses parens always, which is verbose but unambiguous. The production version (think of `cargo fmt` or `prettier`) is much more complex; pretty-printing turns out to be a substantial sub-problem in tool engineering.


---


**Q2.** Walk through the resolver for this program:


```
fun outer() {
  var x = 1;
  fun inner() {
    var y = 2;
    print x + y;
  }
  inner();
}
outer();
```


Show the scope stack evolution and the final `locals` dictionary.


Hint
Each function introduces a scope. References look outward from the current scope.


**Answer:**


Starting: scope stack `[]`. `locals = {}`.


1. `fun outer()` at top level. `outer` is global. Enter function body: stack becomes `[{}]`.


2. `var x = 1;` Declare `x` in top scope, resolve initializer (literal, no-op), define `x`. Stack: `[{"x": True}]`.


3. `fun inner()`. Declare `inner` in top scope: stack `[{"x": True, "inner": False}]`. Resolve function body... but wait, `inner` is declared and then we immediately enter its body, which means we should `define` `inner` first so it's visible to recursive calls. In Lox-like, we define functions immediately (before their body) so they can recurse. Stack: `[{"x": True, "inner": True}]`. Enter inner's body: stack `[{"x": True, "inner": True}, {}]`.


4. `var y = 2;` Declare and define `y` in the new top scope. Stack: `[{"x": True, "inner": True}, {"y": True}]`.


5. `print x + y;` Resolve `x`: walk stack from top. Top scope has no `x`. Index 0 (outer) has `x`. Distance = `len(stack) - 1 - 0 = 1`. Record `locals[Variable("x")] = 1`. Resolve `y`: top scope has `y`. Distance = `1 - 1 - 1 = -1`... no wait, formula is `len(stack) - 1 - index_where_found`. Index where found = 1 (top scope). Distance = `2 - 1 - 1 = 0`. Record `locals[Variable("y")] = 0`.


6. End inner's body: stack pops to `[{"x": True, "inner": True}]`.


7. `inner();` Resolve `inner` as a Variable: top scope has `inner`. Distance = `1 - 1 - 0 = 0`. Record `locals[Variable("inner")] = 0`.


8. End outer's body: stack pops to `[]`.


9. `outer();` Resolve `outer` as a Variable: stack is empty, so `outer` is global. No entry in `locals`.


Final `locals`:


- `Variable("x")` (inside `inner`'s `print`) → 1 (look 1 scope outward)
- `Variable("y")` (inside `inner`'s `print`) → 0 (current scope)
- `Variable("inner")` (in `inner();` call) → 0 (current scope, which is `outer`'s body)
- `Variable("outer")` is global; no entry


At runtime, when the interpreter evaluates `print x + y` inside `inner`:


- Looking up `x` with distance 1: walk 1 parent environment back from `inner`'s call frame. That's `outer`'s call frame, where `x = 1`. Got it.
- Looking up `y` with distance 0: the current environment. `y = 2`. Got it.
- Compute `1 + 2 = 3`. Print `3`.


The resolver did the hard structural work; the interpreter's runtime lookup is now O(1) per variable (modulo the parent-walk, which is O(distance)).


---


**Q3.** *(Cross-language sidebar.)* In the table in §4.4, look up Go's "for-loop closure trap" (pre-Go 1.22). Explain in your own words what the trap was, why it surprised programmers for years, and what Go 1.22's fix did.


Hint
The Go specification and Go blog have posts about this. The bug was about loop iteration variables being shared across closure captures.


**Answer:**


The Go for-loop closure trap, pre-Go 1.22:


```
funcs := []func(){}
for i := 0; i &#x3C; 3; i++ {
    funcs = append(funcs, func() {
        fmt.Println(i)
    })
}
for _, f := range funcs {
    f()
}
```


A programmer reading this would expect `0`, `1`, `2`. The actual output, pre-Go 1.22: `3`, `3`, `3`.


The reason: Go's for-loop semantics declared the loop variable `i` *once*, with the loop body re-using and mutating it. The three closures all captured the *same* variable `i`. By the time the closures ran, the loop had finished and `i` was `3`. All three closures saw the same `3`.


This was a deliberate design choice, made for consistency: Go has a single rule that closures capture variables by reference (or more precisely, capture the variable's storage location). The for-loop's variable is one variable, declared once, mutated each iteration; closures capture *that*. The semantics are consistent, but the user's mental model ("each iteration is its own scope") is the more natural one, and the surprise was widespread enough that the workaround pattern is well-known:


```
for i := 0; i &#x3C; 3; i++ {
    i := i  // create a new variable per iteration
    funcs = append(funcs, func() {
        fmt.Println(i)
    })
}
```


The `i := i` line creates a *new* variable `i` in each iteration's scope, shadowing the loop variable; closures capture the new variable, which doesn't change. This was the standard workaround for over a decade.


Go 1.22 (2024) changed the semantics: the loop variable is now *fresh per iteration*. The original program now prints `0`, `1`, `2`. The change was years in the making (the proposal was debated extensively in the Go community) because it changes the meaning of existing programs, a rare violation of Go's strong backward-compatibility policy. The change was made because the original semantics surprised people often enough, and badly enough, that the cost of the breakage was outweighed by the benefit of removing the trap.


Why it surprised people for years: most other languages with closures do the per-iteration-scope behavior (JavaScript with `let`, Python's for loop captures the same variable but most code doesn't notice, Rust's for loop has per-iteration semantics). Go's choice was unusual and not what users coming from other languages expected. The bug was particularly nasty because it produced silently wrong programs: the closures returned the wrong value, the program didn't crash, the bug only surfaced when output looked wrong.


Why Go fixed it in 1.22: enough internal Google data (Go's primary user base, by code volume) showed that the trap was being hit and fixed in real codebases regularly, and the per-iteration semantics matched user expectations. The community proposal (Russ Cox and others) carefully measured the breakage risk: most existing programs either used the workaround idiom already or didn't have closures-in-loops, so the breakage surface was small. The Go team made the change in Go 1.22 (released February 2024), behind an opt-in flag in 1.21.


The lesson for our chapter: closure capture semantics are *language-level decisions* that interact with loop-scope semantics. Different languages chose differently. The choice is felt by users for years. Lox-like will have lexical scope with per-block scoping; closures capture the binding, which is per-iteration if the loop introduces a per-iteration scope. The choice is made implicit by the resolver design.


This is exactly Thread C's Lie #5 ("wrong about closure capture semantics") in concrete form. AI tools generating Go code with closures in loops will often produce the buggy pattern, especially if trained on pre-1.22 Go documentation. The engineer who knows the trap can spot it; the AI cannot.


---


**Q4.** Suppose Hiroto Suzuki wants to add a "freeze" feature to his game scripting language: a `freeze x;` statement that prevents `x` from being modified for the rest of the current scope. Sketch the resolver and runtime changes needed. What does this remind you of in mainstream languages?


Hint
JavaScript's `Object.freeze`, Rust's `const`, Java's `final`: different languages have different "no more changes" features.


**Answer:**


Design sketch for `freeze x;`:


**Syntax / grammar:** add `freezeStmt → "freeze" IDENTIFIER ";"` to the grammar.


**AST:** add a `Freeze` statement node carrying the name token.


**Resolver:** when encountering `Freeze(name)`, mark the binding as frozen in the current scope. The resolver's per-scope dictionary becomes `{name: state}` where state is `DECLARED`, `DEFINED`, or `FROZEN`. Transitions:


- `DECLARED → DEFINED` (when `var x = ...` initializer finishes)
- `DEFINED → FROZEN` (when `freeze x;` executes)
- `FROZEN → *` (any assignment to `x` after this point is a static error)


The resolver, when seeing `Assign(name, value)`, looks up the binding in scope. If the binding is `FROZEN`, report a compile-time error: "Cannot assign to frozen variable 'x'."


**Runtime:** if all checks are static, no runtime change. The resolver catches all bad assignments at "compile time"; the interpreter never sees them.


But this is incomplete. What about closures that capture `x` *before* the freeze and try to assign through the captured reference? The resolver can't see that: the closure's body has already been resolved. So we need a runtime check too:


```
class Environment:
    def __init__(self, parent=None):
        self.values = {}
        self.frozen = set()  # names that are frozen
        self.parent = parent

    def freeze(self, name):
        if name in self.values:
            self.frozen.add(name)
            return
        if self.parent:
            self.parent.freeze(name)
            return
        raise RuntimeError(f"Cannot freeze undefined variable '{name}'.")

    def assign(self, name, value):
        if name in self.values:
            if name in self.frozen:
                raise RuntimeError(f"Cannot assign to frozen variable '{name}'.")
            self.values[name] = value
            return
        if self.parent:
            self.parent.assign(name, value)
            return
        raise RuntimeError(f"Undefined variable '{name}'.")
```


So we have *both* a static check (resolver catches assignments where the freeze and the assign are visible in the same source) and a runtime check (catches assignments through captured references that weren't resolvable statically).


**What this reminds us of in mainstream languages:**


- **JavaScript's `Object.freeze(obj)`**: freezes the *properties* of an object, not a variable binding. A frozen object can't have properties added, removed, or modified. Closures over the object see the frozen state.
- **Rust's `const`**: totally compile-time constant; the value is inlined at compile time. Doesn't really compare; Rust's analogous feature is `let` (no `mut`), which means the binding is single-assignment from the start.
- **Rust's interior mutability via `RefCell` + lack thereof**: Rust models "this is mutable through this handle" in the type system. There's no notion of "make a variable suddenly frozen mid-function"; instead, Rust requires you to declare mutability upfront.
- **Java's `final`**: binding can only be assigned once, at declaration. Doesn't allow "freeze later".
- **Clojure's atoms vs values**: values are immutable always; atoms are mutable references. The dichotomy is upfront, not "freeze later".
- **Swift's `let` (constant) and `var` (variable)**: similar to Rust: declared upfront, not mutable later.


The most direct analogue to "freeze later" is **OCaml's `ref` cells with explicit invalidation**: not a language feature but a common pattern, where a ref is set to `None` to "freeze" it.


A point worth seeing: most modern languages discourage "freeze later" because it's hard to reason about. Code that looks unchanged behaves differently depending on whether `freeze` has been called. The common worldview is "mutability is a property declared at definition", not "mutability is a property that varies over time".


For Hiroto's game scripting use case, "freeze later" might be defensible because game scripts often want to "lock down" parameters after a tuning phase, and the language's audience (artists) doesn't think in terms of "declare mutability upfront". The implementation is straightforward; the language-design question is whether the worldview added is worth the cognitive overhead. Hiroto should probably implement it and watch how it's used; if half the bugs in artist scripts are "I forgot to freeze X", the feature is wrong shape and he should redesign.


---


### Think Deeper


**Q1.** The chapter draws a sharp line between lexical scope ("decided by the program text") and dynamic scope ("decided by the call site"). But both extremes have intermediate forms. Python's `nonlocal` keyword explicitly grants writeable access to a binding from an enclosing scope. JavaScript's `this` is dynamically scoped per call. Common Lisp has both special and lexical variables coexisting. Sketch a 2D map: the "what does this name refer to?" axis from purely-lexical to purely-dynamic, with intermediate languages placed on it. What does the map suggest about future language design?


**Discussion:** A useful exercise. Let's lay out the axis:


**Purely lexical end:**


- **Haskell, OCaml, Erlang, Rust.** All names bound by their lexical position; no dynamic binding at all (in the language proper; libraries may provide it via explicit state). Closures capture lexical environments at definition time.


**Mostly lexical with explicit dynamic escape hatches:**


- **Python.** Lexical scope by default. `nonlocal` lets a function rebind a name from the enclosing function (a small lexical-scope-aware mutation). `contextvars` provides explicit dynamic-scope-like behavior for context-sensitive values (logging context, current request, etc.) but it's library-mediated, not syntactic.
- **Scheme (R7RS).** Lexical by default. `parameterize` provides explicit dynamic scope for "parameters" (similar to Common Lisp's special variables, but more controlled).
- **JavaScript.** Lexical scope for `let`/`const`/`var`; `this` is dynamically scoped per call (the call site determines what `this` is). Arrow functions explicitly bind `this` lexically. This is a hybrid: lexical for most names, dynamic for the one special name.


**Mixed lexical + dynamic by class of variable:**


- **Common Lisp.** Lexical by default; "special variables" (declared with `defvar` / `defparameter`) are dynamically scoped. The dichotomy is declared per variable. Programmers can use both in the same program.
- **Emacs Lisp.** Historically pure dynamic; modern Emacs Lisp opts in to lexical scope per file. Programs that mix the two need care.


**Purely dynamic end:**


- **Older Lisps, early BASIC.** All names dynamically scoped. Largely extinct.


**What the map suggests about future language design:**


1. **The "purely lexical" end is the gravitational center.** Every major language designed since ~1980 starts from lexical scope. This is the default; deviations are explicit.


2. **Explicit dynamic-scope escape hatches are gaining adoption.** Python's `contextvars`, Scheme's `parameterize`, JavaScript's emerging `AsyncLocalStorage` in Node, the various "scoped context" patterns in functional languages: all are responses to "we want lexical scope by default, but sometimes context-sensitive values are the right model (logging, tracing, current locale, database transaction)". The trend: keep the language purely lexical, but provide a *library* for explicit dynamic-scoped values, with controlled semantics (thread-safety, async-safety, observability).


3. **Implicit dynamic scope, JavaScript-`this`-style, is being deprecated.** JavaScript's `this` is widely considered a wart; arrow functions exist to bind it lexically; modern code avoids relying on dynamic `this`. New languages don't introduce such mechanisms. The pattern is: never let "lookup" be dynamic without the programmer explicitly opting in.


4. **The "explicit per-variable" model (Common Lisp's special vs lexical) is still mostly absent.** Most modern languages prefer "lexical for everything; explicit context object for the context-sensitive stuff" over "two kinds of variables side by side". The reason: the per-variable distinction is confusing, since a programmer reading code has to remember which variables are which kind. The library-based "context object" approach makes the dynamic nature explicit at every use site.


5. **The frontier: structured concurrency and effects.** Effect systems (Ch 11) are arguably the next iteration of "dynamic-like behavior, but type-tracked". An effect handler in Koka or OCaml 5 is *almost* a dynamic-scope mechanism: the handler is set up by an outer block, and code inside the block can "trigger" the effect, which the handler catches. The type system tracks which effects are in flight. This is dynamic scoping with type-system safety.


The deep design lesson: pure lexical scope is the right default, *and* there are genuine use cases for context-sensitive values, *and* the implementation should be explicit, type-tracked, and library-mediated rather than language-syntactic. Modern languages converge on this answer through different routes. Hiroto's game language should follow suit: lexical scope as the default, and if he needs "current game state" or "current audio context" as context-sensitive values, provide them as explicit parameters or as a context object passed to relevant functions, not as dynamic variables.


Follow-ups: How does this map look in 2030? (Probably the same; the design pressures haven't changed much. Effect systems may shift the picture if they go mainstream.) Are there counter-trends? (Some agent/AI-oriented languages experiment with "implicit context" for things like the user's intent or session state, but these are niche.) What's the right thing for a small team to do? (Adopt the convention. Don't fight gravity.)


---


**Q2.** The chapter argues that scope resolution belongs to a separate compile-time pass, not to runtime interpretation. But this argument is exactly the same as "type checking belongs to compile time"; both are static analyses determining something the runtime can then use without recomputation. Are these two analyses related in any deeper way? Could a language unify scope resolution and type checking into one pass? Would there be advantages?


**Discussion:** The two are deeply related; in fact, in many serious compilers they *are* unified, or at least intertwined.


The relationship: type checking and scope resolution are both *binding-time analyses*. Both ask "what does this name refer to?" Both produce annotations on the AST that the rest of the compiler relies on. Both fail in similar ways (undefined name; wrong kind of binding).


In an untyped language like Lox-like, scope resolution alone suffices: once you know which binding a name refers to, you know enough to evaluate. In a typed language, type checking is an extension of scope resolution: once you know which binding a name refers to, you also know its type, and you can check whether the surrounding context expects that type.


Real compilers often interleave the two:


- **OCaml's compiler** does scope resolution and type checking together. The output is a typed AST where every variable reference is annotated with both its binding (some unique identifier for the binding site) and its type.
- **Rust's compiler** is more layered: name resolution is a separate phase (`resolve`) that determines which item each path refers to; type inference is a later phase. But many of the same data structures (the symbol table) are shared.
- **GHC (Haskell)** has a "renamer" pass (scope resolution) followed by a "typechecker" pass. They're separate but tightly integrated.
- **TypeScript's compiler** unifies them more aggressively because TypeScript's type system depends on knowing both bindings and types simultaneously (e.g., to handle imports, the resolver needs to know the type of the exported symbol).


**Could a language unify them into one pass?** Yes, and many do. The benefits:


- Less work overall: one tree walk instead of two.
- Better error messages, since the compiler can describe the bug in terms of both the binding and the type at once.
- Some bugs become impossible: in a separated design, you might resolve a name to one binding but then fail to type-check; in a unified design, the failure is detected with full context.


The costs:


- Larger pass; harder to test independently.
- Mutual dependence: name resolution sometimes depends on types (in C, `T x;` parses differently if `T` is a type vs a variable; in Haskell with type families, a name's meaning depends on its type context). This circular dependence is what makes some compilers split the passes, since the cycle is easier to manage with explicit phasing.


**Would a small language benefit from unification?** Probably yes, if the language is statically typed. The Lox-like-with-types extension we discuss in Ch 7 would benefit from a unified resolver+typechecker. For Lox-like as-is (dynamic), the resolver alone is correct.


A subtler observation: scope resolution and type checking are both instances of the more general pattern "annotate the AST with a meaning". Other instances include alias analysis ("does this variable refer to the same memory as that one?"), effect inference ("what side effects does this function have?"), and lifetime inference (Rust's borrow checker). All are static analyses producing AST annotations. Modern compilers often share infrastructure across these: the same symbol-table machinery serves the resolver, the type checker, the borrow checker, and the alias analyzer.


The book's later chapters will revisit this: Ch 8 builds Algorithm W (Hindley-Milner type inference) as a separate pass over the AST; Ch 12 covers Rust's borrow checker as yet another pass. After you've seen three or four such passes, the pattern is clear: compilers are sequences of AST-annotating analyses, each making the AST richer for the next phase.


For language designers, the meta-question: how many static analyses should the language enforce, and how should they be organized? The trend is "more analyses, organized as a pipeline of typed-AST transformations". This is what makes modern compilers like rustc and swiftc dramatically larger than Lox-like: they're not just doing more work; they're doing more *kinds* of work, each producing a richer representation for the next pass to consume. We return to this design pattern in Ch 16 (MLIR, which generalizes "AST annotation passes" into "IR rewriting passes").


## Chapter Summary


This chapter covered two large topics. **AST representation**: three styles (the Visitor pattern in Java, algebraic sum types in Rust and Haskell, and the hybrid sealed-class-plus-pattern-matching in Scala), each a response to the expression problem (the trade-off between adding new node types and adding new traversals). We saw why production compilers' AST choices reflect their host language's worldview: clang (in C++) uses Visitors; rustc uses sum types; Lox-like (in Python) uses class-style dispatch by `isinstance`. The deeper lesson: AST representation is not a free decision. It shapes how easy it is to add features, write tools, and reason about the compiler.


**Variable binding and scope resolution**: we contrasted lexical scope (the dominant 2026 default, where what a name refers to is determined by program text) with dynamic scope (largely extinct, where lookup walks the call chain). We saw why lexical scope requires a *resolver pass* (a static analysis that walks the AST and records the lexical distance for each variable reference) for both correctness (the closure-capture bug in §4.3) and performance (avoiding repeated hash-map lookups). The resolver is the smallest example of "annotate the AST with semantic information at compile time" that the rest of the compiler benefits from.


We anchored Thread B's first explicit comparison: variable binding across Lox-like, Python, JavaScript, Rust, Haskell, and Go, noting that capture-by-reference vs capture-by-value remains the live design debate. We previewed Thread C's Lie #5 (wrong closure capture semantics, the source of many AI-generated bugs) and grounded it in a concrete cross-language example: Go's for-loop closure trap, the pre-Go-1.22 surprise where all closures in a loop captured the same loop variable, and Go 1.22's fix.


The resolver tells us which binding each name refers to, but it does not yet say what happens when a function returns and its variables would otherwise go out of scope. That is exactly the gap functions-as-values open up, and Ch 5 picks it up: closures, the upward and downward funarg problems, and the by-reference vs by-value vs hybrid capture choices that drive Thread C's Lie #5.

© Socratopia — socratopia.app← PreviousLexing and ParsingNext →Functions, Closures, and First-Class Things•*The resolver tells us which binding each name points to — but how do those locals survive after the function returns? Ch 5 takes it head on: closures, the funarg problems, all of it.

Download FreeSocratopia · No reading required · No language barrier