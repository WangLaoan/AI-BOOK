# Chapter 9: From HM to Real Type Systems


Vanilla Hindley-Milner gives you elegant parametric polymorphism: `id : ∀α. α -> α` works for any α. But real programs need more. We need to *overload*, to write `+` that works for `Int` and `Float` and `String concat`, each with a different implementation. We need to *constrain*, to write `sort` that works for any type that has an ordering. We need to *abstract over containers*, to write `map` for `List`, `Maybe`, `Tree`, and any other "thing you can map over". We need, occasionally, to talk about *values inside types*: vectors of known length, matrices with statically-checked dimensions.


Each of these needs is met by a specific extension to vanilla HM. This chapter surveys the major ones: type classes (Haskell) and their close cousin traits (Rust); row polymorphism (OCaml) for extensible records; higher-kinded types for the Functor/Monad/Applicative tower; and the path toward dependent types via Idris, Lean, Roc.


We won't reach competence in any of these in one chapter. We will reach *recognition*: you'll know what `Functor f => (a -> b) -> f a -> f b` means; you'll see why `Sized` and `Hash` in Rust look the way they do; you'll grasp the trade-offs.


## 9.1 Type Classes (Haskell) and Traits (Rust)


The need: overloading. The same operator `+` should work on `Int`, `Float`, `String`, vector types, etc. Vanilla HM can't do this: it would give `+` one polymorphic type or one specific type, not "a family of types with one name".


Haskell's solution (1989): **type classes**.


```
class Eq a where
  (==) :: a -> a -> Bool
  (/=) :: a -> a -> Bool
  x /= y = not (x == y)  -- default implementation
```


`Eq` is a *class* (in Haskell terminology, nothing to do with OOP classes). It declares two operations any "instance" of `Eq` must provide. Some types are instances:


```
instance Eq Int where
  x == y = primEqInt x y

instance Eq Bool where
  True == True = True
  False == False = True
  _ == _ = False

instance Eq a => Eq [a] where  -- list of Eq a is itself Eq
  [] == [] = True
  (x:xs) == (y:ys) = x == y &#x26;&#x26; xs == ys
  _ == _ = False
```


The third instance is interesting: lists of `a` are `Eq` *if* `a` is `Eq`. The `Eq a =>` is a *class constraint*: this instance requires `a` to be in `Eq`. The result is recursive (`Eq [Int]` exists because `Eq Int` exists; `Eq [[Int]]` exists too; etc.).


Using a class-constrained function:


```
contains :: Eq a => a -> [a] -> Bool
contains x [] = False
contains x (y:ys) = if x == y then True else contains x ys
```


`contains` has type `Eq a => a -> [a] -> Bool`. The `Eq a =>` says "this works for any `a` that's `Eq`". The compiler will let you call it on `Int`s (`Eq Int` exists), on `Bool`s, on lists of `Int`s, but not on functions (functions aren't `Eq` because function equality is undecidable). Without the constraint, you couldn't use `==` inside `contains`.


This is **ad-hoc polymorphism** (different behavior per type) constrained by a *class* (a named set of operations). It's elegant: the constraint travels with the type; the compiler resolves the right implementation at the call site (via "dictionary passing", a compile-time mechanism we won't go into).


### Rust Traits


Rust's traits are the same idea with different syntax and a different worldview:


```
pub trait Eq {
    fn eq(&#x26;self, other: &#x26;Self) -> bool;
    fn ne(&#x26;self, other: &#x26;Self) -> bool {
        !self.eq(other)
    }
}

impl Eq for i64 {
    fn eq(&#x26;self, other: &#x26;i64) -> bool {
        *self == *other
    }
}

impl&#x3C;T: Eq> Eq for Vec&#x3C;T> {
    fn eq(&#x26;self, other: &#x26;Vec&#x3C;T>) -> bool {
        if self.len() != other.len() { return false; }
        self.iter().zip(other.iter()).all(|(a, b)| a.eq(b))
    }
}
```


Same pattern. The Rust standard library has a `PartialEq` trait (and a `Eq` trait extending it) plus auto-derived implementations via `#[derive(PartialEq)]`. The mechanics are nearly identical to Haskell type classes; the differences are:


- Rust uses `impl Trait for Type` syntax; Haskell uses `instance Class Type where`.
- Rust traits are integrated with ownership: methods take `&#x26;self`, `&#x26;mut self`, or `self`, distinguishing read, write, and consume.
- Rust traits can have associated types (a kind of higher-kinded thing); Haskell type classes can too, with a similar mechanism.
- Rust traits are usually compiled via monomorphization (each use of a generic function produces specialized code per type); Haskell classes are compiled via dictionary passing (functions receive an extra argument carrying the relevant operations). Both have performance trade-offs.


The two systems converge in spirit. Most operations you can express in Haskell type classes have direct counterparts in Rust traits. Programmers proficient in one quickly learn the other.


### Type Classes Compared to OO Interfaces


A common confusion: aren't type classes the same as OO interfaces? Almost, but not quite.


**Similarities**: both declare a set of operations; both let multiple types implement the same set; both allow code to be written against the abstraction.


**Differences**:


- **Instance declarations are independent**. In Java, a class declares the interfaces it implements when it's defined. In Haskell/Rust, you can add instance/impl declarations *separately*, even outside the original module that defined the type. Rust calls this "orphan instances" and restricts them slightly; Haskell allows them more freely.
- **Constraints can be specified after the fact**. Polymorphic functions take type-class constraints (`Eq a =>`); they say "I work for any `a` in `Eq`". OO interfaces are baked into the type hierarchy.
- **Dispatch is at use site, not declaration site**. In OO, the implementation that runs is determined by the runtime type of the object. In type classes/traits, the implementation is determined at the call site, often resolved at compile time.


The practical difference: type classes are *more* extensible than OO interfaces (you can add classes / instances retroactively without modifying the type definitions), and *more* statically resolvable (most dispatch happens at compile time). The cost: they're less familiar to OO programmers, and the mental model is different.


## 9.2 Row Polymorphism (OCaml)


Records (named-field structures) are a basic data type. A function that uses some fields of a record but doesn't care about others is common. OCaml supports this elegantly with *row polymorphism*:


```
let get_name r = r#name
```


The function takes any record that has a `name` field; its type is something like:


```
('a; .. as 'b) -> 'a
```


Read: "takes any record `'b` that has a `name` field of type `'a`, returns `'a`". The `..` is the "row variable": it stands for "any additional fields you want". You can call `get_name` on `{name="Alice"; age=30}` or on `{name="Bob"; email="bob@example.com"}`: both have a `name` field, and OCaml infers the rest.


This is *structural polymorphism* via *rows*. It's distinct from inheritance: there's no `Person` superclass; the function works on any record-shape that has the right field. It's distinct from duck typing: the structural check is at compile time, not runtime.


TypeScript's structural types are similar in spirit: a function `(x: {name: string}) => string` accepts any object with a `name: string` field. The difference: OCaml's row variables are more rigorous (the type is inferred and tracked), and OCaml's polymorphism is integrated with HM inference.


Row polymorphism is uncommon in mainstream languages because it's hard to combine with subtyping and modules. OCaml and PureScript and Elm have it; Haskell has it via libraries (e.g., `vinyl`); Rust has *structural-like* features via traits but not row variables proper. The lesson: row polymorphism is elegant; it requires a specific design choice; most languages chose something else.


## 9.3 Higher-Kinded Types and the Functor/Monad Tower


Haskell's most distinctive feature: types that take type parameters can themselves be parameters. Examples:


- `Maybe : * -> *`: a type constructor taking one type and producing a type. `Maybe Int` is a type; `Maybe String` is a type.
- `List : * -> *`: same shape. `List Int`, `List String`.
- `IO : * -> *`: same shape. `IO Int`, `IO String`.
- `Map : * -> * -> *`: takes two types. `Map String Int`.


In Haskell, you can write a class parameterized over a type constructor:


```
class Functor f where
  fmap :: (a -> b) -> f a -> f b
```


`Functor` is a class whose instances are *type constructors* `f` (taking one type each). The operation `fmap` lifts a function `a -> b` to work on `f a` and `f b`.


Some instances:


```
instance Functor Maybe where
  fmap g Nothing = Nothing
  fmap g (Just x) = Just (g x)

instance Functor [] where
  fmap g [] = []
  fmap g (x:xs) = g x : fmap g xs

instance Functor IO where
  fmap g action = do { x &#x3C;- action; return (g x) }
```


Now `fmap (+1) (Just 5)` returns `Just 6`; `fmap (+1) [1,2,3]` returns `[2,3,4]`; `fmap (+1) (readFile "foo.txt")` returns an IO action that reads the file and adds 1 to... well, that would be a type error because file contents aren't `Int`s. The point: `fmap` is one function that works on any "thing you can map over".


The Functor / Applicative / Monad tower is built on this idea. **Monads** are the Haskell mechanism for sequencing effects, including IO; their type class declaration is:


```
class Applicative m => Monad m where
  return :: a -> m a
  (>>=) :: m a -> (a -> m b) -> m b
```


`>>=` (pronounced "bind") sequences two `m`-computations, passing the result of the first to a function that produces the second. With monads, Haskell can model side effects (IO), nondeterminism ([]), failure handling (Maybe, Either), state (State), parsing (Parser), and many other patterns, all with the same type class.


The deep idea: **higher-kinded types let you abstract over "container shapes"**, capturing patterns that show up in many concrete contexts. Map a function over each element; sequence a list of monadic actions; collect results into a context. These patterns work for `Maybe`, `List`, `IO`, `Either`, `State`, `Parser`, and writing them once, polymorphically, is enormously productive.


The cost: higher-kinded types are harder to learn, harder to reason about, and not present in most mainstream languages. Java doesn't have them; Go doesn't; Swift's protocols sort of have them via associated types but not first-class; Rust has them via the `GAT` (generic associated types) feature, added recently. Scala has them. OCaml has them via modules. The languages that strongly support higher-kinded types tend to be functional and academic-adjacent.


> **Voice DNA: Simon Peyton Jones**. SPJ's papers and tutorials on type classes are the canonical entry points. He frames type classes as "the answer to the question, 'How do I add overloading to a language with type inference?'". The answer turned out to enable much more than overloading.


## 9.4 Dependent Types: A Glimpse


The most powerful type-system extension: dependent types let types depend on *values*. Examples:


- `Vec Int 3`: a vector of three integers, where `3` is a value.
- `Sorted (List Int)`: a list of integers that is provably sorted.
- `Greater n 5`: a type whose values are integers greater than 5.


With dependent types, you can prove properties of programs in the type system. A function that takes two vectors of the same length:


```
zip : Vec a n -> Vec b n -> Vec (a, b) n
```


The `n` appears in both argument types and the result; the compiler ensures the two vectors have the same length, by construction. Calling `zip` with vectors of different lengths is a compile-time error.


Languages with dependent types: **Idris** (Edwin Brady; influences include ML and Haskell), **Lean 4** (mathematicians' favorite), **Agda**, **Coq** (theorem prover). **Roc** (Edwin Brady-influenced) has some dependent-type features for ergonomics. **F*** (Microsoft Research) uses dependent types for verified software.


The cost: dependent type systems are much harder to design and implement. Type inference is often undecidable; programmers must add many annotations. Compile-time proofs can be long. The languages tend to feel academic.


The benefit: when you need it, you can prove correctness in the type system. Verified compilers (CompCert), verified operating systems (seL4), verified cryptography libraries: all built with dependent or near-dependent type systems. For these domains, the upfront cost pays off in *no runtime bugs* of certain classes.


In mainstream programming today, dependent types are niche. They appear in some library APIs (e.g., session types, capability systems) but aren't the everyday tool. The trend is "use dependent types where verification matters; otherwise use HM-with-extensions". Roc and Lean represent the future: dependent types more accessible, more practical, more integrated with everyday programming.


## 9.5 Thread C, Lie #6 (revisited): GHC Extensions That Don't Exist


We anchored Thread C's Lie #6 at Ch 1 in general terms. Now we see it in concrete Haskell.


GHC, the Haskell compiler, has hundreds of *language extensions* (opt-in features beyond standard Haskell). Some examples that exist:


- `TypeFamilies`: type-level functions.
- `GADTs`: generalized algebraic data types.
- `RankNTypes`: higher-rank polymorphism.
- `ImpredicativeTypes`: polymorphism in arbitrary positions.


Some that don't exist (but an AI might invent):


- `TypeLevelArithmetic`: sounds plausible; GHC has `DataKinds` and type-level naturals via `GHC.TypeLits`, but no extension by this name.
- `DependentTypes`: Haskell is *adding* dependent type features (via `Sized`, `KindSignatures`, `TypeApplications`) but there's no single extension that "turns on dependent types".
- `RowPolymorphism`: Haskell doesn't have this natively; libraries (`vinyl`, `extensible-records`) provide row-polymorphism-like patterns, but no language extension.


An AI tool, asked to write Haskell with "dependent types", might add `{-# LANGUAGE DependentTypes #-}` or `{-# LANGUAGE Sigma #-}` or similar invented pragmas. The code won't compile. The user sees a confusing error and either gives up or pastes the error back to the AI, which generates another wrong pragma.


The pattern: type-theory-adjacent code is high-risk for Lie #6. The space of plausible-sounding GHC extensions is large; many that "sound real" don't exist; AI tools don't have a complete catalogue. The fix: when AI generates Haskell with pragmas, check each pragma against [GHC's user guide](https://downloads.haskell.org/ghc/latest/docs/users_guide/exts/control.html) (you can search for the extension name). If the extension isn't documented, it doesn't exist.


The lesson generalizes to any language with many opt-in features: TypeScript with tsconfig flags, Scala with `import scala.language.*` feature imports, OCaml with PPX extensions. Each is a potential Lie-#6 surface. Trust nothing; check everything.


## 9.6 Cross-Language Comparison: Type-System Extensions


| Feature | Haskell | Rust | OCaml | Swift |
|---|---|---|---|---|
| Parametric polymorphism | Yes (vanilla HM) | Yes | Yes | Yes |
| Ad-hoc polymorphism | Type classes | Traits | Modules, GADTs | Protocols |
| Subtyping | No (uses classes instead) | Implicit via traits | No (uses functors) | Yes (limited) |
| Row polymorphism | No (libraries only) | Limited via traits | Yes | No |
| Higher-kinded types | Yes (first-class) | Limited (GATs) | Via modules | Limited |
| Dependent types | Experimental (Singletons) | No | No | No |
| GADTs | Yes | Yes (enum variants) | Yes | Yes (associated values) |
| Effect systems | Monads / library | Limited (via traits) | Effect handlers (5.0+) | No |
| Existential types | Yes | Yes (trait objects) | Yes | Yes (any) |


Each language has chosen a different set of extensions; each is a deliberate design choice. Haskell goes maximally expressive (with the cost of complexity). Rust restricts to what monomorphization-friendly traits can express (with the benefit of zero-cost abstraction). OCaml uses modules and functors where Haskell uses classes (with the benefit of clean separation, the cost of more ceremony). Swift adapted protocols from Objective-C with HM-style type system bones.


For the working programmer in 2026, the takeaway: type systems form a design space, not a hierarchy. No language has the best of everything. Choose your language for the type-system features your work needs; if you don't need higher-kinded types, don't pay for them.


## 9.7 Part IV Interlude: Where We Are


A pause to take stock. Part IV started in Ch 7 with the honest static-vs-dynamic debate. Ch 8 walked Hindley-Milner inference step by step until Algorithm W stopped being a name and started being a procedure you could simulate on paper. This chapter has been the densest of the five: type classes, traits, row polymorphism, higher-kinded types, dependent types, GADTs, all in roughly the time it took Ch 6 to add classes to the tree-walker.


If Ch 9 felt thick, that is the right reaction. The frontier of type theory is genuinely thick, and the goal of this chapter is *literacy* (recognizing the features when you meet them, knowing what trade they represent, being able to read a Haskell type signature like `class Functor f => Applicative f where ...` without flinching), not *fluency* (writing your own dependently-typed code from scratch). Fluency in any one of these features is a chapter or a book in itself. Pierce's *Types and Programming Languages* (TAPL) is the next stop if you want to go deep on the theory; the GHC user's guide is the next stop if you want to go deep on practice.


Two more chapters complete Part IV. Ch 10 takes a step back from features and looks at the *axes* type systems vary along (structural vs nominal, strong vs weak, sound vs unsound, subtyping or not). After the deep dive of Ch 9, Ch 10 will feel like fresh air: less mechanical detail, more pattern-spotting. Ch 11 closes Part IV with effect systems, the AI-era frontier where the type system tracks not only what a function takes and returns but also what it *does* (allocates, reads, writes, throws).


Then Part V is a single chapter on Rust's borrow checker, treated as a type-system feature rather than a Rust idiosyncrasy. That chapter will draw on everything Part IV built. After Part V, the book pivots from theory to implementation infrastructure (bytecode VMs in Part VI, AOT and JIT in Part VII).


The point of this interlude: if you have read this far and the type-extensions feel like a lot, you are reading the chapter correctly. Take a break, come back, then tackle Ch 10 and Ch 11. The mental load drops noticeably after Ch 9.


## 9.8 Exercises


### Concept Check


**Q1.** Explain in your own words what a "type class" (Haskell) or "trait" (Rust) is. Give a concrete example of when you would *want* the abstraction versus when plain parametric polymorphism suffices.


Hint
Parametric polymorphism: one behavior for all types. Type classes: different behaviors for different types, unified by an interface.


**Answer:**


A **type class** (Haskell) or **trait** (Rust) expresses "this set of operations works for many types, but each type provides its own implementation". It enables ad-hoc polymorphism (different behavior per type) while resolving at compile time.


**When you want it**: the operation is meaningful for multiple types but the behavior differs.


- `Eq`: i64 comparison for ints, structural for strings, recursive for lists.
- `Show`: stringification with type-specific formatting.
- `Ord`: comparing values for ordering across numbers, strings, dates.


**When parametric polymorphism suffices**: the behavior is truly the same regardless of type.


- `id : ∀α. α -> α`: returns its input.
- `length : ∀α. [α] -> Int`: element type doesn't affect the count.
- `swap : ∀α β. (α, β) -> (β, α)`: same for any α, β.


The boundary case: `min` looks parametric (`α -> α -> α`) but needs ordering; the honest type is `Ord α => α -> α -> α`. If a function can be implemented knowing nothing about the type, parametric works; if it needs to compare, equate, stringify, or hash, you need a constraint.


Rule: try parametric first; if you can't implement it, identify the operations needed and add the constraint.


---


**Q2.** Compare Haskell type classes and Rust traits. Identify two practical differences that matter to working programmers (not just theoretical differences).


Hint
Compilation model, orphan instance rules, integration with ownership are all candidates.


**Answer:**


**Difference 1: monomorphization vs dictionary passing.**


Rust monomorphizes: for each concrete use, the compiler generates a specialized version with the type substituted. Performance is zero-cost; code size grows N-fold.


Haskell uses dictionary passing: the function receives a hidden dictionary argument containing the operations. `contains :: Eq a => a -> [a] -> Bool` receives `dictEq` plus the args. Performance has a small indirection (often optimized away); code size stays smaller.


Rust binaries are larger but faster on hot paths; Haskell's are smaller but may have indirection in tight loops. For most code the difference is invisible.


**Difference 2: orphan instance rules.**


Haskell allows orphan instances (where neither the class nor type is defined locally) but warns. They can cause confusing conflicts if two modules define different instances for the same pair.


Rust strictly forbids orphan implementations: when you write `impl Trait for Type`, either the trait or the type must be in your crate. Workaround: a wrapper newtype.


Rust's strictness prevents conflicts but makes some patterns awkward. Haskell's flexibility is more powerful but riskier.


Other differences: Rust traits integrate with ownership; Rust has associated types as a primary feature; Rust has `dyn Trait` for runtime polymorphism. For working programmers, pick the language and learn its conventions.


---


**Q3.** Higher-kinded types abstract over "container shape" (Functor, Monad, etc.). Java doesn't have higher-kinded types. What pattern does Java use instead to express "this works for any container"? What's lost?


Hint
Java has interfaces with type parameters. Compare `interface Mappable&#x3C;F&#x3C;_>>` (hypothetical, not real Java) with what Java actually has.


**Answer:**


Java has no higher-kinded types: you can't write `interface Functor&#x3C;F>` where `F` is a type *constructor*. The type system stops at first-order polymorphism: `Container&#x3C;T>` works (T is a type) but `ThingsContaining&#x3C;F&#x3C;T>>` does not.


**Java's pattern instead**: specific interfaces for specific containers. Each of `Stream&#x3C;T>`, `Optional&#x3C;T>`, `List&#x3C;T>` has its own `map`, `filter`, `flatMap`. Similar shapes, but duplicated per container.


**What's lost**:


1. **DRY**: `map` implemented many times; bugs don't propagate automatically, but neither do fixes.
2. **Abstraction**: you can't write "given any container F, apply f1 then f2"; in Haskell this is `Functor f => f a -> (a -> b) -> (b -> b) -> f b`.
3. **Library design**: Haskell's `Data.Traversable`/`Data.Foldable` capture patterns once; Java duplicates per container.
4. **Reasoning power**: Functor laws (`fmap id = id`; `fmap (f . g) = fmap f . fmap g`) hold by construction in Haskell; Java enforces them by convention only.


**What Java gains**: simplicity for a broad audience; IDE autocomplete precision; no "monad tutorial" problem; subtyping is easier to keep without HKT.


Java is gradually adopting ML-family features (Records, Sealed classes, Pattern matching) without HKT. Project Valhalla has been exploring it for years. For practitioners: if you work in Java the lack of HKT is a real but tractable cost; if you work in Haskell/Scala/Rust-with-GATs, HKT is part of the toolkit.


---


**Q4.** Dependent types are "the next frontier" according to many type theorists. Give one example domain where dependent types would clearly pay off, and one example where they would be overkill.


Hint
Verification, cryptography, safety-critical software are typical wins. Web CRUD is typical overkill.


**Answer:**


**Pays off: verified cryptography libraries.**


Crypto bugs (buffer overflow in TLS, off-by-one in key derivation, missing constant-time check) totally compromise security. Dependent types encode invariants:


- "Buffer of length exactly N" (`Buffer N`)
- "Nonce used exactly once" (`Nonce (Used n s)`)
- "Constant-time computation" (`ConstTime t`)
- "Key has not leaked" (`Sealed k`)


A function returning the wrong-length buffer or reusing a nonce doesn't compile. The class of bugs that produces real-world crypto CVEs becomes compile errors.


Projects: F* (Microsoft verified HACL*, used in Firefox); Idris and Lean; CompCert (verified C compiler) in Coq. HACL* has had zero security CVEs of the kind affecting non-verified crypto. Years of investment, no incidents.


**Overkill: typical web CRUD.**


Web CRUD bugs are pagination off-by-ones, forgotten validation, wrong DB queries, race conditions: higher-level logic bugs no type system easily catches. Dependent types here add huge upfront design cost, harder onboarding, friction for iteration; the benefit doesn't apply because the bugs aren't of the right type. Right tools: normal static typing (TypeScript, Kotlin, Go) plus integration tests, schema validators (Zod, JSON Schema), good observability.


Dependent types are high-cost, high-benefit when the benefit applies (verified crypto, verified compilers, formal-methods software). They don't apply to large iterative codebases, higher-level-logic-bug domains, or teams without verification expertise. The trend is increasing accessibility (Lean 4, Rust const generics, Scala 3 match types).


---


### Application Problems


**Q1.** Walk through what `Eq` dictionary passing looks like at the GHC Core / STG level. Give a concrete trace of `(==) :: Eq a => a -> a -> Bool` being applied to two `Int`s, showing how the dispatch dictionary is constructed and passed.


Hint
GHC desugars the class constraint into an explicit dictionary argument. At Core, `Eq a =>` becomes `Eq a ->`. The dictionary is just a record of functions.


**Answer:**


In source Haskell you write `x == y` where `x, y :: Int`. The class constraint `Eq a` is implicit. After desugaring into GHC Core, the constraint is no longer magic; it is an ordinary value parameter. The class becomes a record type roughly like:


```
data Eq a = Eq { eq :: a -> a -> Bool, neq :: a -> a -> Bool }
```


(Real GHC also threads superclass dictionaries and uses single-method newtype unpacking when the class has one method plus defaults, but the record-of-functions intuition is what you need.) For each `instance Eq Int`, GHC emits a top-level dictionary value, conventionally named like `$fEqInt :: Eq Int`. Its `eq` field points to a primop-backed function `eqInt :: Int -> Int -> Bool` that calls the `==#` primop on unboxed `Int#`.


The source expression `(==) :: Eq a => a -> a -> Bool` is desugared to a function with an explicit dictionary parameter:


```
(==) = \(d :: Eq a) (x :: a) (y :: a) -> eq d x y
```


A call site `(3 :: Int) == (4 :: Int)` becomes, at Core:


```
(==) @Int $fEqInt (I# 3#) (I# 4#)
```


Type application `@Int` is erased at runtime. `$fEqInt` is a real heap value (or a static closure pointing at a CAF). The call selects the `eq` field, applies it to the two boxed `Int`s, and returns a `Bool`.


At STG, the boxed `Int`s become heap pointers to constructor closures `I# 3#` and `I# 4#`. The dictionary is similarly a pointer. The compiled code (Cmm / native) loads the function-pointer field from the dictionary, then calls through it. So at the lowest level, dispatch is one indirect call per `==`.


The crucial optimization is that GHC's inliner sees the dictionary statically nearly all the time. When `$fEqInt` is visible at the call site, GHC inlines the field selection, then inlines `eqInt`, then the primop `==#`, leaving a direct unboxed comparison with no indirection at all. Worker/wrapper turns `Int -> Int -> Bool` into `Int# -> Int# -> Bool`, so the final code is the same as C's `a == b`. The dictionary disappears.


The indirection survives only when the call is polymorphic at runtime: a function `f :: Eq a => [a] -> Bool` compiled once and called from a non-specialized caller will go through the field-select-and-call sequence on every `==`. The `SPECIALIZE` pragma (or `-fspecialise-aggressively`) forces a monomorphic copy that erases the dictionary, matching Rust monomorphization at the cost of code size.


---


**Q2.** Show a concrete scenario where you want `impl Display for Vec&#x3C;MyType>` across a crate boundary, why coherence requires the orphan rule, and how the newtype wrapper fixes the problem.


Hint
Coherence means: for any pair (Trait, Type), at most one `impl` exists program-wide. The orphan rule is how Rust enforces coherence in a separately-compiled world.


**Answer:**


Concrete scenario: you have a crate `myapp` defining `struct MyType { id: u64, label: String }`. You want pretty `println!("{}", v)` for `Vec&#x3C;MyType>`, rendering as `[#1 alpha, #2 beta]`. The natural code:


```
impl std::fmt::Display for Vec&#x3C;MyType> { ... }   // ERROR E0117
```


`rustc` rejects this with E0117 ("only traits defined in the current crate can be implemented for arbitrary types"). Both `Display` and `Vec` live in `std`. Your crate owns neither.


Why coherence requires this. Suppose your crate `myapp` writes `impl Display for Vec&#x3C;MyType>` and an unrelated crate `logger` also writes `impl Display for Vec&#x3C;MyType>` because it wants its own format. Now a third crate that depends on both pulls in two distinct impls for the same (trait, type) pair. The compiler cannot pick one without breaking the principle that method resolution is unambiguous, and it cannot reject the program without breaking separate compilation (each crate compiled fine in isolation). The orphan rule prevents this scenario from arising: `impl Trait for Type` is permitted only if `Trait` or one of the type's top-level type constructors is local to your crate. Since neither `Display` nor `Vec` is local to `myapp`, the impl is forbidden. The rule is conservative (it rejects some impls that would not actually clash), but it is enforceable at single-crate scope, which is what separate compilation requires.


The newtype fix:


```
struct DisplayVec(Vec&#x3C;MyType>);

impl std::fmt::Display for DisplayVec {
    fn fmt(&#x26;self, f: &#x26;mut std::fmt::Formatter&#x3C;'_>) -> std::fmt::Result {
        write!(f, "[")?;
        for (i, item) in self.0.iter().enumerate() {
            if i > 0 { write!(f, ", ")?; }
            write!(f, "#{} {}", item.id, item.label)?;
        }
        write!(f, "]")
    }
}
```


`DisplayVec` is local to `myapp`, so `impl Display for DisplayVec` is fine: one of the type constructors is yours. Callers write `println!("{}", DisplayVec(v))` or `(&#x26;v[..]).into()` through a small `From` impl. The wrapper is a zero-cost newtype: `#[repr(transparent)]` plus a deref impl makes it ergonomic.


This pattern shows up constantly in Rust: `Wrapping&#x3C;u32>` for overflow-aware arithmetic, `Reverse&#x3C;T>` for inverted `Ord`, `serde`'s `#[serde(remote = "...")]` for foreign-type serialization. The orphan rule is a coherence guarantee paid for with newtype boilerplate, and Rust's tooling (the `derive_more` and `nutype` crates) makes the boilerplate cheap.


---


**Q3.** Write an OCaml function `name_of : &#x3C; name : string; .. > -> string`. Show why this is more flexible than the equivalent TypeScript `{ name: string }` structural type when the field set is open.


Hint
The `..` is a row variable. It quantifies over "any additional methods". TypeScript's structural object type permits extra fields too, but the difference shows up under unification with other open rows.


**Answer:**


The OCaml function:


```
let name_of : &#x3C; name : string; .. > -> string =
  fun obj -> obj#name
```


The type literally reads "an object with a method `name : string` and zero or more other methods". The `..` is a *row variable*: when `name_of` is unified against a concrete object, the row variable binds to whatever the rest of the row is, and HM infers everything in one pass.


In TypeScript the closest equivalent is:


```
function nameOf(obj: { name: string }): string {
  return obj.name;
}
```


This also accepts extra fields (TypeScript objects are structurally compatible with supersets of their declared shape). At a single call site the two languages look identical. The difference appears when you compose two open-row functions and need the *intersection* of their requirements inferred:


```
let greet o = Printf.sprintf "%s (%d)" (name_of o) (age_of o)
(* age_of : &#x3C; age : int; .. > -> int *)
(* inferred: greet : &#x3C; name : string; age : int; .. > -> string *)
```


OCaml unifies the two row variables and infers the merged row automatically. The inferred type of `greet` carries one row variable that represents "any extra fields shared between both call sites". You did not write the merged shape anywhere; HM-with-rows derived it.


TypeScript can do this only via intersection types written by hand or via generic inference that may or may not propagate through the call chain:


```
function greet&#x3C;T extends { name: string; age: number }>(o: T): string { ... }
```


You must write the constraint, and worse, if your two helpers were generic `&#x3C;T extends { name: string }>` and `&#x3C;T extends { age: number }>`, TypeScript will not synthesize a single `T extends { name; age }` for the composition without explicit annotation. Structural typing in TypeScript is *subtyping-based*: a value of type `{ name; age; salary }` is a subtype of `{ name }`. OCaml's row polymorphism is *parametric*: the row variable is a real type variable that participates in unification.


The practical payoff for OCaml: in code that consumes objects from many sources (parsers, mixers, decorators), the inferred types stay precise and the compiler tells you what each function actually needs. In TypeScript the same pattern usually forces you to declare intersection types or fall back to broader types, losing some inference precision. The OCaml form is also closed to width-changes after the fact: once the row variable is solved, adding a method to the input record is a type error at exactly the place it matters, not somewhere three call sites away.


The tradeoff: object types in OCaml are second-class compared to records in most idioms (the OCaml community uses module + record style more than row-polymorphic objects for everyday code). Row polymorphism shines for plugin-like APIs, mixin patterns, and any code where "open over the field set" is the actual design intent.


---


**Q4.** Give the type signature for a length-preserving `map : (a -> b) -> Vec n a -> Vec n b` in Idris. Explain what the dependent type system guarantees at compile time and what is erased at runtime.


Hint
`Vec` is indexed by a `Nat`. The index `n` is a type-level value; the same `n` appears in input and output. Erasure is governed by usage annotations.


**Answer:**


In Idris 2:


```
map : (a -> b) -> Vec n a -> Vec n b
map f Nil       = Nil
map f (x :: xs) = f x :: map f xs
```


The full type with quantifiers made explicit is:


```
map : {0 a, b : Type} -> {0 n : Nat} -> (a -> b) -> Vec n a -> Vec n b
```


The braces are implicit arguments; the `0` is a quantity annotation meaning "used zero times at runtime", i.e. compile-time only.


What the type system guarantees statically: every well-typed call to `map` produces a vector of *exactly the same length* as its input. The compiler proves this by structural induction on the definition. In the `Nil` case the input has length `Z` (zero) and the output is `Nil` of length `Z`. In the `x :: xs` case the input has length `S k` for some `k`, the recursive call `map f xs` returns `Vec k b` by the induction hypothesis baked into the type, and `f x :: map f xs` has length `S k`. The two lengths match by construction; the type checker accepts the definition only because the equality holds.


Concretely, this rules out at compile time:


- A buggy `map` that drops the last element (`Vec (S n) a -> Vec n b`).
- A buggy `map` that duplicates (`Vec n a -> Vec (n + n) b`).
- Callers that try to pattern-match the result with the wrong arity (`let [x, y] = map f [1, 2, 3]` fails).
- Downstream operations that require length agreement, like `zipWith : Vec n a -> Vec n b -> Vec n c`. The shared `n` is checked.


What is erased at runtime: the `0`-quantity arguments. The type parameters `a`, `b`, `n` are all annotated `0` (explicitly or by the language's default for type-level Nats in Idris 2's quantitative type theory). The compiled `map` is a function from a function and a list-shaped runtime structure to another list-shaped runtime structure. The `Nat` index does not exist as a runtime field; you do not pay one machine word per `Vec` to carry the length tag the way you would in a naive encoding. The compiled code is essentially the same as the GHC-compiled Haskell `map :: (a -> b) -> [a] -> [b]`.


Where erasure pays for itself: a `Vec n a` and a singly-linked list have the same runtime representation, but `Vec` lets you write `head : Vec (S n) a -> a` and the compiler refuses to apply `head` to an empty vector. The "no head of empty list" runtime error class is gone. The cost is in the type-checker's work and the programmer's annotation discipline, not in the runtime.


Where dependent typing in Idris stops being free: when the index is not statically known (you parse a list from input and need to convert), you must produce a runtime length witness, typically by writing `fromList : (xs : List a) -> Vec (length xs) a`. The `length xs` computation does happen at runtime; the resulting `Vec` carries no extra runtime data, but you paid to compute the length once. Real Idris programs use this idiom routinely; the cost is bounded and explicit.


---


### Think Deeper


**Q1.** Java's Valhalla project adds value types and generic specialization in 2024+. HKT is still absent. What workarounds do library authors use today (e.g., Vavr, Functional Java)? What does HKT cost library authors compared to languages that have it (Haskell, Scala)?


**Discussion:**


The HKT workaround in mainstream Java libraries falls into two camps, both unsatisfying.


The first camp is *per-container duplication*. Vavr's `Option&#x3C;T>`, `Try&#x3C;T>`, `Either&#x3C;L,R>`, and `List&#x3C;T>` each have their own `map`, `flatMap`, `filter`, `fold` methods. The implementations are mechanical copies of one another with slightly different signatures. The Vavr source tree shows this: file after file with the same method shapes. The same is true of Functional Java, jOOL, Cyclops React, and the Stream API in the JDK itself. Each container is a small kingdom with its own copy of the same abstractions. When a bug is found in one library's `flatMap`, the fix does not propagate. When a new combinator becomes idiomatic (`tap`, `recover`, `peek`), every container needs its own copy.


The second camp is *encoding HKT via abstract classes plus a marker witness*, sometimes called the "lightweight HKT" trick after Yallop and White's paper. You declare `interface Higher&#x3C;F, A>` and have each container implement `Higher&#x3C;F, A>` for a phantom tag type `F`. Then `Functor&#x3C;F>` can be declared as `&#x3C;A, B> Higher&#x3C;F, B> map(Higher&#x3C;F, A> ha, Function&#x3C;A,B> f)`. This works mechanically but the ergonomic cost is severe: callers see `Higher&#x3C;ForList, A>` instead of `List&#x3C;A>` and must cast at boundaries. Cyclops React experimented with this. Adoption is essentially zero outside of demos. The encoding leaks too aggressively into call sites for production code.


Functional Java and Vavr both made the pragmatic call to not encode HKT. Their abstract base classes (`Value&#x3C;T>`, `Iterable&#x3C;T>`) provide a tiny pseudo-Functor interface (you get `map`), but you cannot write a function `genericFunctorialThing` that takes *any* Functor. The library's "any container that has map" abstraction stops at the level of "use the Iterable base class and hope".


What HKT costs Java library authors compared to Haskell or Scala authors:


- Code volume. Cats (Scala) defines `Functor`, `Applicative`, `Monad`, `Traverse` once each, and 30+ container types pick them up by writing a small instance. The equivalent surface in Vavr is hundreds of duplicated methods.
- Combinator availability. `sequence : Traversable t, Applicative f => t (f a) -> f (t a)` is one line in Haskell, reusable across every traversable shape and every applicative effect. The Java equivalent is dozens of specialized variants (`sequenceForListOfOption`, `sequenceForOptionalOfStream`) or simply absent.
- Reasoning aids. Functor and Monad laws hold by parametric proof in Haskell; QuickCheck instances verify them. In Java they hold by convention, with no checking apparatus that scales across containers.
- API drift. When a new combinator becomes idiomatic, Cats adds it to the typeclass and every instance inherits it. Vavr must touch every container manually; some containers get the new method, others lag.


Valhalla as planned through 2026 helps performance but not abstraction: specialized generics let `List&#x3C;int>` exist without boxing, which is huge for numerical code, but the type-system change is at the kind `*`, not the kind `* -> *`. HKT for Java has been an open research thread (Project Valhalla mailing-list threads, Brian Goetz's talks) but no concrete proposal is on the standardization track for 2026-2028. Library authors should plan for the workarounds to remain the only option for the next decade.


---


**Q2.** Pick HACL* (cryptography), CompCert (C compiler verification), or seL4 (microkernel verification). What measurable property did dependent types deliver that lighter techniques (HM, fuzzing, model checking) could not? Why hasn't this delivered industry-wide dependent-type adoption?


**Discussion:**


Take CompCert, since the property is sharpest.


CompCert is a C compiler written and verified in Coq. The verified property is *semantic preservation*: for every C program `P` that CompCert compiles without error, the assembly output `P'` exhibits exactly the same observable behavior as `P` under the formal C semantics. The proof is mechanically checked, end to end, from the source-language operational semantics through every intermediate representation (Cminor, RTL, LTL, Linear, Mach) down to assembly. The result is that a trusted base of (a) the Coq kernel, (b) the formal C semantics, (c) the assembler / linker, is sufficient to trust the compiler output.


What lighter techniques could not deliver:


- HM and ordinary static typing prove type safety. They do not prove that an optimization pass preserves observational equivalence. Type-correct compilers ship miscompilations routinely; GCC and Clang have hundreds of known cases.
- Fuzzing (Csmith, YARPGen) finds bugs but proves nothing. The Yang et al. 2011 Csmith paper found ~300 bugs in GCC and LLVM; in the same study CompCert had zero miscompilations attributable to its verified middle-end. The handful of CompCert bugs found were in the unverified frontend or in the formal C semantics specification, not in the verified compilation pipeline.
- Model checking can verify specific optimization passes against specific input shapes but does not compose into an end-to-end correctness statement.


The measurable property dependent types delivered: an empirical zero-miscompilation rate on the verified portion across more than a decade of production use (Airbus uses CompCert for DO-178C avionics; the verified pipeline has been audited in safety-critical certification contexts). No other compiler comes close.


Why this has not produced industry-wide dependent-type adoption:


- Person-years cost. CompCert is roughly 100,000 lines of Coq for 20,000 lines of compiler. The labor ratio is 5:1 to 10:1 compared to writing a normal compiler. For most industries this is uneconomic. Avionics and crypto can pay it; SaaS and web cannot.
- Specification cost is often higher than implementation cost. To prove your compiler correct you need a formal source-language semantics; for C this took years of academic work. Most production languages have no formal semantics at all, so the prerequisite for verification is absent before the verification work begins.
- The bug profile in most codebases is not the one verification eliminates. CompCert eliminates "compiler silently miscompiles correct source"; most production teams' bug reports are "feature is wrong", "performance regressed", "schema migration broke". Dependent types are aimed at a small slice of the bug-report pie.
- Talent supply. The number of working engineers who can write Coq fluently is on the order of thousands worldwide; the number who can write Java is tens of millions. Hiring is a hard structural constraint.
- Tooling. Coq, Lean, Idris, F* have small ecosystems, slow build times for large proofs, and weak IDE support compared to mainstream languages. Industry adopts tools with mature support and active ecosystems.
- Marginal returns elsewhere. For most teams, adding integration tests, observability, code review, and HM-with-extensions captures the bulk of available bug reduction at a fraction of the cost. Dependent types push the marginal curve further but at a cost that beats the benefit only in narrow domains.


The honest picture: dependent types delivered exactly what they promised in the domains where the cost arithmetic works (cryptography via HACL* and EverCrypt, microkernels via seL4, compilers via CompCert). The technology does what it claims. The reason industry has not adopted broadly is that the cost arithmetic does not work for ordinary software, and is unlikely to work until proof automation improves by an order of magnitude. Watch Lean 4's mathlib growth and Aya / Idris 2's elaboration improvements over 2026-2030 as leading indicators.


---


## Chapter Summary


This chapter extended HM toward real-world type systems. **Type classes** (Haskell) and **traits** (Rust) enable ad-hoc polymorphism with class-constrained inference; the two systems converge in spirit while differing in compilation model (monomorphization vs dictionary passing) and orphan-instance rules (Rust strict, Haskell flexible). **Row polymorphism** (OCaml) lets functions accept any record with the right fields; it's structural polymorphism with HM-style inference. **Higher-kinded types** abstract over container shapes (Functor, Applicative, Monad); they enable patterns Java lacks (one map function for all containers) but add learning complexity. **Dependent types** (Idris, Lean, Roc, F*) let types depend on values; they enable real verification (verified crypto, verified compilers) but require substantial upfront effort.


We surveyed how 2026 languages position themselves on this design space: Haskell (maximum expressiveness, complexity acceptance), Rust (traits + monomorphization, no HKT for years until GATs), OCaml (modules and functors instead of classes), Swift (protocols influenced by both ML and OO heritage). We anchored Thread C's Lie #6 in concrete Haskell: GHC has many language extensions and AI tools regularly invent ones that don't exist.


The takeaway for working programmers: type systems form a design space, not a hierarchy. Choose your language for the features your work needs. For mainstream code, HM-with-classes/traits is the gold standard. For verification, dependent types pay off. For most code, neither extreme is right; the middle ground (Rust, Swift, Kotlin) suits well.


We have surveyed many features in isolation, but real languages combine them along orthogonal axes: structural vs nominal, strong vs weak, sound vs unsound, with-subtyping vs without. Ch 10 maps that vocabulary precisely so we can say what "TypeScript with `any`" actually is, what type safety rigorously means, and how the design choices compose.

© Socratopia — socratopia.app← PreviousType Inference: Algorithm W TracedNext →Strong vs Weak, Structural vs Nominal: The Type Taxonomy•*Type systems form a design space, not a hierarchy — Haskell maximizes expressiveness, Rust picks traits with monomorphization, OCaml uses modules and functors, Swift uses protocols. Ch 10 maps the orthogonal axes precisely so we can say what "TypeScript with any" actually is.

Download FreeSocratopia · No reading required · No language barrier