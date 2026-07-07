# Chapter 8: Type Inference: Algorithm W Traced


In 1958, Haskell Curry showed how typed lambda calculi could be a foundation for mathematics. In 1969, Roger Hindley published an algorithm that, given an untyped lambda expression, would compute its most general type. In 1978, Robin Milner independently published the same algorithm for ML, with a small extension (let-polymorphism) that made it practical for programming languages. In 1982, Damas and Milner proved the algorithm correct: every expression that has a type at all gets its principal (most general) type assigned by the algorithm.


The result (variously called **Hindley-Milner**, **Damas-Milner**, **HM**, or **Algorithm W**) is one of the most beautiful results in programming language theory. It says: you can have a strongly statically typed language *without writing any type annotations*, and the compiler will infer the most general types for you. ML, Haskell, OCaml, F#, and (in extended forms) Rust, Swift, Kotlin, and Scala all descend from this idea.


This chapter traces Algorithm W step by step on a small expression (Workflow #5). The goal is not to make you a type-theory expert in twenty pages; it is to make the algorithm tangible enough that when you read Haskell's `Map String (Int -> Bool)`, you know what the compiler did to figure that out.


> **Voice DNA**: Simon Peyton Jones, the GHC architect, has written extensively about type inference for working programmers. We draw on his pedagogical style: small examples, explicit traces, "watch what the compiler is doing" framing.


## 8.1 What Inference Means


Consider a Lox-like-style function:


```
fun identity(x) {
  return x;
}
```


In a dynamically typed language, the function takes anything and returns it. No types, no checking.


In a statically typed language *without* inference (Java pre-generics):


```
Object identity(Object x) {
  return x;
}
```


You'd have to write `Object`, and you'd have to cast at every call site. Ugly.


In a statically typed language *with* generics but *without* inference (early Java):


```
&#x3C;T> T identity(T x) {
  return x;
}
```


Better, but you have to explicitly say "this function has type parameter T". The compiler knows the body works for any `T`; you still had to tell it.


In a language *with* HM inference (ML, OCaml, Haskell):


```
let identity x = x
```


That's it. No types, no annotations. The compiler infers the type `'a -> 'a` (read: "any type alpha to alpha"). It does this by analyzing the function body and concluding that:


1. `x` is the input; its type is unknown. Call it `α`.
2. The body returns `x`; the return type is also `α`.
3. There are no constraints on what `α` is.
4. Therefore the function has type `α -> α` for any `α`.


This is the *principal type* of `identity`. Every legitimate use of `identity` instantiates `α` to a specific type. `identity(5)` instantiates `α` to `int`; `identity("foo")` instantiates `α` to `string`; both work, both type-check, neither requires a cast.


Hindley-Milner inference does this for *every* expression in the program. The compiler computes principal types for all bindings; you write annotations only at module boundaries or where you want to be more specific than the most general type. Most Haskell and OCaml code has very few annotations on local definitions; the inference is strong enough.


## 8.2 The HM Type System: A Sketch


The HM type system has the following pieces:


**Types**: The objects we're trying to compute. In HM there are:


- **Type variables**: `α`, `β`, `γ`, ... (placeholders for unknown types).
- **Base types**: `Int`, `Bool`, `String`, etc. (concrete types known to the language).
- **Function types**: `t1 -> t2` (a function taking `t1`, returning `t2`).
- **Constructed types**: `List t`, `Maybe t`, `Pair t1 t2`, etc. (types parameterized by other types).


**Type schemes**: A polymorphic type wrapping a regular type with universal quantifiers. The principal type of `identity` is the type scheme `∀α. α -> α`: "for all α, the type is α -> α". When we *use* a polymorphic value, we *instantiate* the quantified variables to fresh type variables.


**Contexts (or environments)**: a mapping from variable names to type schemes. Each program point has a context giving the type of every in-scope variable.


**Constraints**: equations between types. As we analyze the program, we accumulate constraints like `α = Int -> β` and then solve them via unification.


**Unification**: the algorithm that, given two types, produces a substitution making them equal (or fails if no such substitution exists). Unification is the engine that drives HM inference.


This sounds abstract. Let's make it concrete by tracing through a small example.


## 8.3 Worked Example: Inferring `let twice f x = f (f x) in twice (+1) 5`


The expression: `twice` is a function that takes a function `f` and a value `x`, applies `f` twice. Then we apply `twice` to "add 1" and `5`.


In Haskell or OCaml notation:


```
let twice f x = f (f x)
in twice (+1) 5
```


We expect this to return `7` (5 → 6 → 7).


The inference process traces as follows.


**Step 1**: Inferring the type of `twice f x = f (f x)`.


The body has free variables `f` and `x`, which are the parameters. Give each a fresh type variable:


- `f : α`
- `x : β`


The body is `f (f x)`:


- The inner `f x` applies `f` to `x`. For this to type-check, `f` must be a function taking `β` to some result; call the result `γ`. So we constrain `α = β -> γ`.
- The outer `f (f x)` applies `f` to the result of `f x`, which has type `γ`. For this to type-check, `f` must take `γ` to some result; the result will be the type of the whole expression `f (f x)`. Call this `δ`. So we constrain `α = γ -> δ`.


Now we have two constraints on `α`:


- `α = β -> γ`
- `α = γ -> δ`


Unifying these: a function type `t1 -> t2` unifies with another function type `t1' -> t2'` by unifying `t1 = t1'` and `t2 = t2'`. So:


- `β = γ`
- `γ = δ`


So all three of `β`, `γ`, `δ` are the same type. Let's call it `β` (renaming). Then `α = β -> β`.


The type of `twice f x` is the type of the body, which is `δ = β`. So `twice f x : β`.


But `twice` is a function `f x -> body`; its type is the curried function type `α -> β -> β`. Substituting `α = β -> β`:


`twice : (β -> β) -> β -> β`


Generalize (since `β` is unconstrained): `twice : ∀β. (β -> β) -> β -> β`.


The type means: "`twice` takes a function from any type to itself, and a value of that type, and returns a value of that type."


**Step 2**: Inferring the type of `(+1)`.


`(+)` is a built-in function with type `Int -> Int -> Int`. `(+1)` is partial application: `(+) 1`, so it's `Int -> Int` (you pass the second argument later).


Actually wait: `(+1)` in Haskell is *operator section* meaning `λx. x + 1`, which is `Int -> Int`. Same answer.


**Step 3**: Inferring the type of `twice (+1) 5`.


Apply `twice` to `(+1)`:


- `twice : ∀β. (β -> β) -> β -> β`. Instantiate `β` to a fresh `β'`: `(β' -> β') -> β' -> β'`.
- `(+1) : Int -> Int`. To match `β' -> β'`, we need `β' = Int`.
- So after this application, `twice (+1) : Int -> Int` (with `β' = Int`).


Apply `twice (+1)` to `5`:


- `twice (+1) : Int -> Int`. Apply to `5 : Int`. Result: `Int`.


So `twice (+1) 5 : Int`. The whole expression has type `Int`.


The compiler arrived at this by:


1. Assigning fresh type variables to all unknowns.
2. Generating constraints from each subexpression.
3. Unifying constraints to find the most general consistent solution.
4. Generalizing where appropriate (`let`-bindings).
5. Instantiating polymorphic types at each use site.


This is Algorithm W. We just did it by hand for a small example. The compiler does the same thing for every expression in every program, fast enough that you don't notice.


## 8.4 Unification: The Core Subroutine


Unification is the engine. Given two types, it tries to find a substitution that makes them equal. The algorithm:


```
def unify(t1, t2, subst):
    t1 = apply(subst, t1)  # apply current substitution
    t2 = apply(subst, t2)

    if t1 == t2:
        return subst  # already equal, no work

    if isinstance(t1, TypeVar):
        return bind(t1, t2, subst)
    if isinstance(t2, TypeVar):
        return bind(t2, t1, subst)

    if isinstance(t1, FunctionType) and isinstance(t2, FunctionType):
        subst = unify(t1.arg, t2.arg, subst)
        subst = unify(t1.result, t2.result, subst)
        return subst

    if isinstance(t1, ConstructedType) and isinstance(t2, ConstructedType):
        if t1.name != t2.name:
            raise TypeError(f"Cannot unify {t1.name} with {t2.name}")
        if len(t1.args) != len(t2.args):
            raise TypeError(f"Wrong number of type arguments")
        for a, b in zip(t1.args, t2.args):
            subst = unify(a, b, subst)
        return subst

    raise TypeError(f"Cannot unify {t1} with {t2}")

def bind(var, t, subst):
    if occurs_in(var, t):
        raise TypeError(f"Occurs check: {var} in {t}")
    return extend(subst, var, t)
```


The key operations:


- **`apply(subst, t)`**: replace every type variable in `t` with what `subst` says it should be.
- **`unify(t1, t2, subst)`**: extend `subst` so that `t1` and `t2` become equal.
- **`bind(var, t, subst)`**: extend `subst` so that `var` maps to `t`. First check `occurs_in(var, t)`, the **occurs check**, to prevent infinite types like `α = α -> Int`.


The occurs check is what stops the algorithm from going infinite. Without it, unifying `α` with `α -> Int` would produce `α = (α -> Int)`, which substituting in itself becomes `α = ((α -> Int) -> Int)`, ad infinitum. The check refuses this binding and raises a type error: there is no finite type that satisfies the equation. (Some experimental type systems allow infinite types, such as Coinductive Hindley-Milner, but mainstream HM rejects them.)


## 8.5 Let-Polymorphism: The Practical Extension


Milner's key insight was that *let-bindings* introduce polymorphism. The identity function:


```
let id x = x in id 5 + (if id true then 1 else 0)
```


If we use `id` in two different contexts (`id 5` returning `Int`; `id true` returning `Bool`), we need `id` to be polymorphic: its type should be `∀α. α -> α`, instantiated at each use to a specific type.


In contrast, a function parameter is *not* generalized:


```
let twice f = f (f 1)   (* note: f is applied to 1 here *)
in twice (fun x -> x + 1)
```


Here `f`'s type is `Int -> Int` (because we apply `f` to `1` and presumably want an `Int` back). We don't generalize `f`'s type: `f` is monomorphic within the `twice` body. This is correct: function parameters are bound to specific values when the function is called, so their type at that call must be specific.


The rule: generalize at `let`, not at lambda. This is **let-polymorphism**, and it's the practical key that makes HM useful.


A more formal way to state it:


```
let x = e1 in e2
```


is type-checked by:


1. Infer the type of `e1` as some `t1`.
2. Generalize `t1` to a type scheme `∀ᾱ. t1` where `ᾱ` are the type variables in `t1` not appearing in the surrounding context.
3. Extend the type context with `x : ∀ᾱ. t1`.
4. Infer `e2` in this extended context.


When `e2` uses `x`, it instantiates the scheme `∀ᾱ. t1` to fresh type variables, yielding a fresh monomorphic type per use site.


This is what enables the polymorphic-`id`-used-twice pattern. It is also why function parameters aren't polymorphic: they're not let-bindings; their types are monomorphic within the function body.


## 8.6 The Value Restriction


HM with let-polymorphism is *almost* correct in the presence of mutable references. The corner case is subtle. Consider:


```
let r = ref (fun x -> x)  (* a reference to the identity function *)
```


The naive HM-with-let-polymorphism rule would generalize `r`'s type to `∀α. ref (α -> α)`. Then:


```
let _ = r := (fun (x: int) -> x + 1)  (* store an Int -> Int function *)
let _ = !r "foo"                       (* read and call with a string *)
```


Disaster. We stored an `Int -> Int` function and called it with a string. The type system was supposed to prevent this; the bug snuck through because generalization happened on a value whose type later became specific via mutation.


The fix, due to Andrew Wright (1995): the **value restriction**. Only generalize the types of `let`-bindings whose right-hand side is a *value* (a literal, a lambda, a constructor applied to values, etc.); never generalize the types of expressions that involve mutation, function application, or other "computational" operations.


In ML/OCaml, `ref (fun x -> x)` is a function call (it calls `ref` to allocate a reference). It's not a value. So it doesn't get generalized; the type becomes monomorphic. The compiler picks one specific `α` (often the unspecified `_a` "weak type variable") and refuses to use the reference at conflicting types.


Haskell sidesteps this by being lazy and pure: there are no `ref`s in Haskell that mutate, so the value restriction isn't needed. ML and OCaml, having mutable references, need it.


The value restriction is one of those theoretical-looking issues that bites in practice: OCaml programmers occasionally see "type would escape its scope" errors that trace back to it. The lesson: HM is elegant in the pure-functional case; mutability adds corner cases that real ML compilers spend years polishing.


## 8.7 Reading Haskell Type Errors


A common worry from non-Haskell programmers: "Haskell's type errors are incomprehensible." The truth is that they're systematic: once you know what HM is doing, the errors map cleanly to constraint failures.


Example error:


```
error: couldn't match expected type 'Int' with actual type '[Char]'
   in the expression: "hello"
   in the second argument of '(+)'
```


What happened: somewhere you wrote something like `1 + "hello"`. The `(+)` operator has type `Num a => a -> a -> a` (it's polymorphic but constrained to numeric types). The first argument `1` has type `Int` (or some numeric); to apply `(+) 1`, we instantiate `a` to `Int`. The second argument should then have type `Int`. But `"hello"` is `[Char]` (Haskell's string type). Unification fails: `Int ≠ [Char]`. The error reports the unification failure.


Another:


```
error: occurs check: cannot construct the infinite type 'a ~ a -> a'
```


What happened: you wrote a function whose use of `f` requires `f x = f`, like `let f x = f x`. The type would have to be `α = α -> α` for some `α`, which is the infinite-type case the occurs check rejects.


Another:


```
error: ambiguous type variable 'a0' arising from the use of 'read'
```


What happened: `read` has type `Read a => String -> a`. To use it, the compiler needs to know what `a` is. If you wrote `print (read "5")`, the compiler doesn't know whether you want `read :: String -> Int` or `String -> Double` or any other readable type. Add an annotation: `print (read "5" :: Int)`.


Haskell errors are concrete manifestations of inference steps. Once you internalize what HM is doing, the errors are not just decipherable but actually helpful.


## 8.8 Algorithm W in Pseudocode


Putting it together, here is a sketch of Algorithm W:


```
def infer(env, expr):
    if isinstance(expr, Var):
        if expr.name not in env:
            raise TypeError(f"Unbound variable {expr.name}")
        scheme = env[expr.name]
        return instantiate(scheme), empty_subst

    if isinstance(expr, Literal):
        if isinstance(expr.value, int):
            return IntType, empty_subst
        if isinstance(expr.value, bool):
            return BoolType, empty_subst
        # ... etc

    if isinstance(expr, Lambda):
        param_type = fresh_type_var()
        new_env = env.extend(expr.param, scheme(param_type))  # monomorphic
        body_type, body_subst = infer(new_env, expr.body)
        return FunctionType(apply(body_subst, param_type), body_type), body_subst

    if isinstance(expr, App):
        result_type = fresh_type_var()
        fn_type, fn_subst = infer(env, expr.fn)
        arg_type, arg_subst = infer(apply_env(fn_subst, env), expr.arg)
        composed = compose(fn_subst, arg_subst)
        unifier = unify(apply(composed, fn_type),
                        FunctionType(arg_type, result_type),
                        empty_subst)
        return apply(unifier, result_type), compose(composed, unifier)

    if isinstance(expr, Let):
        rhs_type, rhs_subst = infer(env, expr.rhs)
        # If the rhs is a value, generalize
        if is_value(expr.rhs):
            new_env = apply_env(rhs_subst, env)
            scheme = generalize(new_env, rhs_type)
        else:
            scheme = mono_scheme(rhs_type)  # value restriction
            new_env = apply_env(rhs_subst, env)
        body_type, body_subst = infer(new_env.extend(expr.var, scheme), expr.body)
        return body_type, compose(rhs_subst, body_subst)
```


Each case follows a pattern: compute a type and a substitution; combine them with sibling subexpressions' types and substitutions; return the result.


The `instantiate` and `generalize` operations bookend the polymorphic machinery:


- `instantiate(scheme)`: replace each universally quantified variable with a fresh type variable.
- `generalize(env, t)`: take a type `t`, find the variables in `t` not used in `env`, quantify them.


The constraints we accumulate as substitutions; the substitutions propagate through the whole inference; the final substitution gives the most general types for every expression.


This is the heart of every HM-style type checker. Real implementations (GHC, OCaml, Rust's type checker) add features (subtyping, type classes, traits, region inference, higher-kinded types) but the core engine is recognizable.


## 8.9 Why Languages Adopted HM and Why Some Didn't


Strengths of HM:


- **Minimal annotations**: most code is unannotated.
- **Principal types**: there's a unique "most general" type for each expression.
- **Decidable**: the algorithm always terminates with a yes-or-no answer.
- **Elegant**: the math is clean; the implementation is moderate-sized.


Weaknesses:


- **Doesn't handle subtyping**: vanilla HM has no notion of "Int is a subtype of Number". Languages that want subtyping (Java, C#, Scala) need substantially more machinery.
- **Doesn't handle ad-hoc polymorphism naturally**: "the `+` operator works on Int and on Double and on String concatenation" requires type classes (Haskell) or traits (Rust) to express; vanilla HM is too restrictive.
- **Doesn't handle higher-rank polymorphism**: things like "a function whose argument is itself a polymorphic function" require extensions (RankNTypes in GHC).
- **Value restriction**: with mutable references, you can't always generalize.


Languages that adopted HM directly: ML, OCaml, Haskell (extended significantly), F#. Languages that adopted *strong inference inspired by HM but not pure HM*: Rust, Swift, Kotlin, Scala, TypeScript (within typed regions). Languages that mostly didn't: Java (chose explicit annotations), Go (chose simplicity over inference), Python (chose dynamic typing, then added type hints with limited inference).


Java's choice not to do HM-style inference has been criticized but is defensible: explicit types are documentation, and at Java's scale (with many engineers, many libraries, lots of refactoring), explicit signatures may be worth the verbosity. Java 10 added `var` for locals, which is a small step toward inference. Java 21 has more pattern-matching support, gradually adopting features from ML-family languages.


Rust's choice of strong but constrained inference reflects the borrow checker: Rust needs to know lifetimes, ownership, and borrow modes for every binding, which makes pure HM inference insufficient. Rust uses HM-style inference for the *types* but requires programmer annotations for *lifetimes* at function boundaries.


## 8.10 Cross-Language Sidebar: HM in 2026


| Language | HM-influenced features |
|---|---|
| OCaml | Vanilla HM with let-polymorphism, value restriction, GADTs |
| Haskell | Extended HM with type classes, higher-rank types, GADTs, type families |
| F# | Vanilla HM, with .NET interop and statically resolved type parameters |
| Rust | HM-style inference for types; explicit lifetimes at boundaries |
| Swift | HM-style inference; protocols (similar to type classes); some bidirectional inference |
| Kotlin | Local HM-style inference; Hindley-Milner-ish for generics |
| Scala | HM-derived; with subtyping; with implicits; with higher-kinded types |
| TypeScript | Bidirectional inference; structural typing; not HM |
| Java | Limited inference (`var`, generic methods); not HM |
| Go | Almost no inference; explicit types |
| Python (mypy) | Some inference; mostly explicit annotations |


For the reader who wants to internalize HM by using it: OCaml is the cleanest introduction. Haskell adds more features that obscure the core. Rust uses HM-style inference but the borrow checker dominates the user experience.


## 8.11 Exercises


### Concept Check


**Q1.** Explain in your own words what "principal type" means. Give an example of a function and its principal type, and explain why other types you might write would be "less general".


Hint
A principal type is the most general type the function can have. Every other valid type is a specialization.


**Answer:**


A **principal type** is the most general type an expression can validly have: every other valid type is a specialization of it.


Example: `id x = x` has principal type `∀α. α -> α`. Less-general types:


- `Int -> Int` (α = Int)
- `Bool -> Bool` (α = Bool)
- `(Int -> String) -> (Int -> String)` (α = Int -> String)


All are valid but commit to a specific α. The principal type leaves α unspecified; each use site picks its own.


HM inference always returns the principal type (Damas-Milner 1982). It's unique up to renaming and computable, making HM both convenient (most general type for free) and predictable (you can determine the inferred type by hand).


For `add x y = x + y` in Haskell, the principal type is `Num a => a -> a -> a`; `Int -> Int -> Int` is a valid specialization. HM-style inference computes principal types; programmers can override with a more specific annotation.


---


**Q2.** Trace through the inference of `let id = fun x -> x in id (id 5)`. Show the type variables, constraints, and final inferred type.


Hint
This exercise demonstrates let-polymorphism. The first `id` is used at one type; the inner `id` is used at another.


**Answer:**


We're inferring the type of `let id = fun x -> x in id (id 5)`.


**Step 1**: Infer the type of `fun x -> x`.


- Give `x` a fresh type variable: `x : α`.
- The body is `x`, type `α`.
- The function type is `α -> α`.
- No constraints to unify.
- Result: `α -> α`, empty substitution.


**Step 2**: Generalize the type of `id` (since the right-hand side is a value, a lambda).


- The unconstrained variable `α` is generalized.
- Type scheme: `id : ∀α. α -> α`.


**Step 3**: Infer the body `id (id 5)`.


First, the inner `id 5`:


- Instantiate `id`'s scheme: fresh type variable `β`, so `id : β -> β` at this use site.
- `5 : Int`.
- Apply `id : β -> β` to `5 : Int`. Constraint: `β = Int`. Solving: `β = Int`. Result type: `Int`.
- So `id 5 : Int`.


Next, the outer `id (...)` applied to the result `Int`:


- Instantiate `id`'s scheme again: fresh type variable `γ`, so `id : γ -> γ` at this use site.
- Apply `id : γ -> γ` to `(id 5) : Int`. Constraint: `γ = Int`. Result type: `Int`.
- So `id (id 5) : Int`.


**Final answer**: the whole expression has type `Int`.


Two notes:


1. `id` was instantiated to two different types (β and γ) at its two use sites. This is let-polymorphism: a lambda binding (rather than let) would not allow `id` at two different types in the same expression.
2. The result is `Int` because we used `id` on an `Int`. `let id = fun x -> x in id (id true)` would give `Bool` from the same expression structure.


HM is mechanical: generalize at let-bindings, instantiate at uses, propagate constraints via unification, the type pops out.


---


**Q3.** The value restriction prevents OCaml from generalizing the type of `let r = ref (fun x -> x)`. Why? What goes wrong if we *did* generalize, in a worked example?


Hint
A mutable reference at a polymorphic type lets you store one type and read another.


**Answer:**


The value restriction says: only `let`-bindings whose RHS is a *syntactic value* (literal, lambda, tuple of values, constructor applied to values) get generalized. `ref (fun x -> x)` is a function call, not a value, so it's not generalized.


**Without the restriction**, generalizing naively gives `r : ∀α. (α -> α) ref`. Then:


```
r := (fun (x : int) -> x + 1)       (* instantiate at Int: store Int->Int *)
let y = !r "hello"                   (* instantiate at String: read as String->String *)
```


Both type-check. But the actual value in `r` is `fun (x : int) -> x + 1`; calling it with `"hello"` does `"hello" + 1` at runtime: type error or memory corruption. The type system was supposed to prevent this. Unsound.


**The value restriction prevents this** by refusing to generalize. `r` gets a "weak" type variable `'_a` that unifies with the first concrete use. After `r := (fun (x : int) -> x + 1)`, the weak variable becomes `Int`; `!r "hello"` fails to unify `String` with `Int`.


HM is elegant for pure functional code. Adding mutability requires the value restriction; OCaml users learn to recognize "type would escape its scope" and add monomorphic annotations. Haskell sidesteps the issue by being pure: `IORef`s live in `IO`.


---


**Q4.** Compare HM inference with the type inference Java has added (var for locals, generic method type inference). What does Java's approach lose compared to HM? What might it gain?


Hint
Java's choice was conservative; HM is more aggressive. Each has trade-offs.


**Answer:**


Java's type inference (Java 10+):


- `var` for local variables.
- Generic method type inference: `Collections.singletonList("x")` infers `&#x3C;String>`.
- Diamond operator: `new ArrayList&#x3C;>()`.


Java does *not* infer: method return types, method parameter types, most lambda parameter types, field types.


**Loses compared to HM**:


- **Verbosity**. Java has many more annotations than OCaml or Haskell.
- **Pedagogy**. New programmers don't learn what the compiler infers; they're told to write everything.
- **Higher-order code is awkward**. Function-taking-function signatures are visually noisy.


**Gains**:


- **Explicit signatures as documentation**. A method's contract is explicit.
- **No surprises**. With HM, inferred types can be more general or specific than wanted; with Java, what you write is what you get.
- **API stability**. Changing return types breaks visibly; HM-inferred callers might silently compose differently.
- **Onboarding**. Familiar to programmers from C/C++/C#/Go/Swift mainstream languages.


HM is elegant for functional-style and polymorphic library code; Java is more aligned with mainstream practice. New languages targeting functional-friendly audiences (Rust, Swift, Kotlin) lean toward inference; mainstream-targeting languages (Go, Java) lean toward explicitness.


---


### Application Problems


**Q1.** Given this expression, infer the type by hand:


```
let compose = fun f -> fun g -> fun x -> f (g x)
in compose (fun x -> x + 1) (fun x -> x * 2)
```


Show your work step by step.


Hint
`compose` is the function composition operator. Its principal type is something like `(b -> c) -> (a -> b) -> (a -> c)`.


**Answer:**


**Step 1**: Infer the type of `compose = fun f -> fun g -> fun x -> f (g x)`.


Assign fresh variables:


- `f : α`
- `g : β`
- `x : γ`


The body is `f (g x)`:


- `g x` applies `g : β` to `x : γ`. So `β` must be a function type: `β = γ -> δ` for some fresh `δ`. After unification, `g x : δ`.
- `f (g x)` applies `f : α` to `δ`. So `α = δ -> ε` for some fresh `ε`. After unification, `f (g x) : ε`.


So the body has type `ε`. The function type is:


- `compose : α -> β -> γ -> ε`
- After substituting `α = δ -> ε` and `β = γ -> δ`:
- `compose : (δ -> ε) -> (γ -> δ) -> γ -> ε`


Generalize over `δ`, `ε`, `γ`:


- `compose : ∀γ δ ε. (δ -> ε) -> (γ -> δ) -> γ -> ε`


This matches the textbook type of function composition.


**Step 2**: Infer the types of `(fun x -> x + 1)` and `(fun x -> x * 2)`.


- `fun x -> x + 1`: `x : α'`. Body: `x + 1`. In Haskell, `+` has type `Num a => a -> a -> a`. So `α' = Num a => a`. With `1` defaulting to `Int` (Haskell's defaulting rule), `α' = Int`. The function: `Int -> Int`.
- `fun x -> x * 2`: similarly `Int -> Int`.


(In Haskell without defaulting, both would be `Num a => a -> a`. With defaulting, both become `Int -> Int`. We'll use the `Int -> Int` interpretation.)


**Step 3**: Apply `compose` to these arguments.


Instantiate `compose`: fresh `γ', δ', ε'`. So `compose : (δ' -> ε') -> (γ' -> δ') -> γ' -> ε'`.


Apply to first argument `(fun x -> x + 1) : Int -> Int`:


- Need `(δ' -> ε') = (Int -> Int)`. So `δ' = Int`, `ε' = Int`.
- Result so far: `compose (fun x -> x + 1) : (γ' -> Int) -> γ' -> Int`.


Apply to second argument `(fun x -> x * 2) : Int -> Int`:


- Need `(γ' -> Int) = (Int -> Int)`. So `γ' = Int`.
- Result: `compose (fun x -> x + 1) (fun x -> x * 2) : Int -> Int`.


**Step 4**: Final type.


The whole expression has type `Int -> Int`. It's the composition: take an Int x, multiply by 2 (getting 2x), then add 1 (getting 2x + 1). Applied to e.g. `3`, it returns `7`. Applied to `5`, it returns `11`.


The trace illustrates how HM inference flows through `let`-bindings (generalization), function applications (instantiation), and operator overloading (which Haskell handles via type classes, an extension to vanilla HM that we'll see in Ch 9). The same trace pattern works for arbitrarily complex programs; the compiler just does much more of it.


---


**Q2.** Look at this Haskell code:


```
swap :: (a, b) -> (b, a)
swap (x, y) = (y, x)
```


Then this:


```
swap' = \(x, y) -> (y, x)
```


What's the inferred type of `swap'`? Why might it differ from `swap`?


Hint
The first definition has an explicit type signature. The second uses inference. Are the inferred types the same? Why?


**Answer:**


The inferred type of `swap'` is `(a, b) -> (b, a)`: the same as the explicit signature of `swap`. HM inference correctly derives this; the lambda introduces fresh type variables for `x` and `y`, and the result `(y, x)` has type `(typeof y, typeof x)`. After let-generalization (since the right-hand side is a lambda, a value), the type becomes `∀a b. (a, b) -> (b, a)`.


In this case, the inferred type and the explicit signature match exactly. There's no difference.


**When inferred and explicit types might differ in spirit**:


1. **Explicit type is more specific**. You could write `swap'' :: (Int, String) -> (String, Int)` and the compiler accepts it (it's a valid specialization of the principal type). The inferred type would have been the more general `(a, b) -> (b, a)`. Both are valid; the explicit type narrows the contract.


2. **Explicit type is too general or too constrained**. If you wrote `swap''' :: a -> a` (which would be wrong; swap doesn't have this type), the compiler would reject the signature when it tries to check the body against it. The inferred type `(a, b) -> (b, a)` doesn't match `a -> a`.


3. **Explicit type uses type-class constraints differently**. For a function like `add x y = x + y`, the inferred type is `Num a => a -> a -> a`. An explicit signature `add :: Int -> Int -> Int` would specialize to one numeric type and lose generality. An explicit signature `add :: (Num a, Show a) => a -> a -> a` would add a constraint (`Show`) that the body doesn't actually need; the compiler accepts it but warns that the constraint is unused.


4. **Monomorphism restriction in Haskell**. Without an explicit signature, top-level let-bindings without function syntax sometimes get monomorphized (the dual to value restriction in OCaml). For example:


```
sum1 = foldr (+) 0
-- inferred: (Num a, Foldable t) => t a -> a, but Haskell may default to Int
```


If you wrote an explicit signature `sum1 :: Num a => [a] -> a`, you'd preserve polymorphism. Without it, Haskell's monomorphism restriction (combined with defaulting) might pick `Int -> Int`. This is one of Haskell's more confusing corner cases; modern GHC has `-fno-monomorphism-restriction` to disable it for development.


**The general lesson**: explicit signatures and inference *usually* agree, especially on simple polymorphic code. Where they differ, the explicit signature can be more specific (narrowing the contract), or it can hit corner cases like the monomorphism restriction. Best practice in Haskell is to write explicit signatures on top-level definitions (as documentation and to avoid monomorphism surprises) and rely on inference inside function bodies.


---


**Q3.** *(Voice DNA: Simon Peyton Jones style.)* You're explaining HM inference to a Java programmer. They ask: "If Haskell can infer all these types, why does my Java code need so many type annotations? Couldn't Java just do this too?"


Answer them, fairly. What stops Java?


Hint
Java has subtyping. HM (vanilla) doesn't. This is a key difference.


**Answer:**


Great question. Let me lay out the real reasons.


First, the easy part: Java *has* added a lot of type inference over the years. `var` for locals, generic method inference, the diamond operator `&#x3C;>`, lambda parameter inference in most contexts. The Java team has been gradually catching up; what was 100% explicit in Java 7 is maybe 60% explicit in Java 21. The trend is clear.


Now the hard part: why Java *can't* easily do the full HM that Haskell does:


**Reason 1: subtyping.** Java has a class hierarchy. `Integer` is a subtype of `Number` is a subtype of `Object`. HM (vanilla) doesn't have subtyping; every type is its own thing, and unification finds *equality*, not "compatibility". When Java tries to infer a type, it has to decide: is the type the most specific common subtype? The most general common supertype? Some compromise? The math gets much harder once subtyping is in play. (The technical name is that subtyping plus type inference is "intractable" in the worst case; you can do bounded versions but they're complex.)


**Reason 2: overloading.** Java has method overloading: `print(int)` and `print(String)` are different methods. When the compiler sees `print(x)`, it has to know `x`'s type to pick the right method. HM doesn't have overloading; each name has one type (or one polymorphic type scheme). Adding overloading to type inference creates ambiguities the compiler can't always resolve without annotations.


**Reason 3: Java's design priorities.** Java was designed for industrial code at scale. Explicit type signatures are documentation; making them mandatory enforces the documentation. Many Java engineers consider this a feature, not a bug. The principle "the contract should be visible" is genuine, and Java embodies it.


**Reason 4: backward compatibility.** Java has 30 years of code written with explicit types. Retrofitting HM-style inference would require either (a) breaking compatibility, or (b) limiting inference to opt-in contexts. Java has chosen the latter (var, diamond operator, etc.): slow, conservative additions that don't break existing code.


**Reason 5: tooling expectations.** Java IDE users (IntelliJ, Eclipse) have decades of behavior built around explicit types. The IDE knows the types of everything because they're written. Moving to HM-style inference would require IDE renderers to display inferred types, debug tools to handle inferred types, etc. Java's ecosystem is built around explicitness, and changing that is more than a language-design problem.


**What Java could do (and is doing)**:


- More inference for local variables (`var`, `let` in pattern destructuring).
- More inference for lambdas (already happening).
- Pattern matching with type inference (Java 21+ pattern matching).
- Possibly: function-local inference for return types in private methods (not yet, but discussed).


But the fundamental HM "infer everything" approach is unlikely to come to Java. The differences are too deep, the constraints from backward compatibility too strong.


**The kind answer to your question**: Java's verbosity isn't because the Java designers don't know about HM. They know. They've chosen a different point in the design space: more explicit, more compatible with subtyping and overloading, more aligned with Java's culture. It's a trade-off, and Java's trade-off is defensible for Java's audience.


If you want HM-style brevity on the JVM, look at Kotlin or Scala: both have strong inference (Kotlin has somewhat HM-flavored; Scala has more sophisticated machinery). For a more dramatic shift, OCaml or Haskell will show you what HM at full strength feels like. Each is a different point on the same spectrum.


The trend in language design is toward more inference, not less. New mainstream languages (Rust, Swift, Kotlin) start with HM-style inference because their designers learned from ML and Haskell. Old languages (Java, C++, C#) are gradually adding inference at the boundaries (var, auto, lambda). The convergence point in 2030 will probably be "HM-style inference for locals and lambda parameters; explicit signatures at module boundaries". Java is moving in that direction at its own pace.


So: it's not that Java *can't* do inference. It can and does, increasingly. It's that Java *won't* do full HM inference, because doing so would require either breaking compatibility or fundamentally rethinking the language. The pragmatic Java path is "more inference, gradually," and that's been the practice for the last decade.


---


**Q4.** Sketch what would change in our Lox-like implementation if we added HM-style type inference. What new AST nodes? What new passes? What stays the same?


Hint
This is a thought experiment. Walk through the pipeline: lexer, parser, AST, resolver, interpreter.


**Answer:**


This is a substantial extension: adding HM-style type inference to Lox-like is essentially a major new language project. Let's walk through what would change.


**Lexer**: minimal changes. We'd add type-annotation tokens (`:`, possibly type-variable identifiers if we want users to write them explicitly), and we might add new keywords if our type system has them (e.g., `data` for sum-type declarations, `type` for type aliases).


**Grammar / Parser**: extensions for type annotations:


- `varDecl → "var" IDENTIFIER ( ":" type )? ( "=" expression )? ";"`
- `function → IDENTIFIER "(" parameters? ")" ( ":" type )? block`
- `parameters → IDENTIFIER ( ":" type )? ("," ...)`
- A new `type` non-terminal for type expressions: `type → IDENTIFIER ("->" type)? | "(" type ")"`, etc.


So we'd accept `var x: Int = 5;`, `fun greet(name: String): Unit { ... }`, etc. Annotations would be optional (HM-style inference makes them so).


**AST**: new nodes:


- `TypeAnnotation` (carrying a type expression).
- `TypeVar`, `BaseType`, `FunctionType`, `ConstructedType` for representing types.
- Possibly `LetExpr` if we want `let x = e1 in e2` syntax separate from `var`.
- Optional: `DataDecl` for declaring sum types.


**Resolver**: stays largely the same (it computes variable distances). It might also start computing reference data for the type checker, but the core resolver is independent of types.


**New pass: Type checker / inference**. This is the big addition. It walks the AST and:


- Assigns type variables to unannotated variables.
- Generates constraints from expression usage.
- Solves constraints via unification.
- Generalizes at let-bindings.
- Instantiates at use sites.
- Reports type errors when unification fails.


This pass is many hundreds of lines of code. Its core algorithm is Algorithm W or its variants. The implementation has subtle issues (the value restriction, the order of generalization, the handling of let vs lambda, the interaction with mutable state) that take care to get right.


**Interpreter**: changes are minimal *if* we erase types after checking. The dynamic interpreter we have can run unchanged; the type checker has already verified that the program is well-typed, so the interpreter doesn't need to do any type checking at runtime. (This is "type erasure": what Haskell, OCaml, and Java do.) The runtime is still dynamic in its representation; types are a compile-time discipline.


Alternatively, we could specialize at runtime based on types (e.g., use unboxed integers when types prove a value is always `Int`). This is what optimizing compilers do; for a teaching interpreter, type erasure is simpler.


**What stays the same**: lexer (mostly), parser (extensions only), resolver, runtime value representation, runtime environment management.


**Estimated effort**: adding HM-style inference is comparable in effort to building the rest of the interpreter combined. The type-system design space is large (do we have type classes? sum types? generics? subtyping?); each choice has implementation consequences. A complete typed Lox-like would be a 5K-10K LOC project on top of our 1.5K LOC interpreter.


**Pedagogical recommendation**: don't try to type Lox-like as an exercise; learn from OCaml or Haskell or Roc instead. These languages have battle-tested type systems and good tutorials. Lox-like's job is to teach interpreter mechanics; typed-Lox-like would dilute that focus.


If you really wanted to extend Lox-like with types as a personal project, the smallest meaningful extension would be:


- Add type annotations as optional syntax.
- Implement Algorithm W with only base types, function types, and parametric polymorphism (no type classes, no subtyping, no sum types).
- Use type erasure: after checking, run the existing dynamic interpreter.


This would be 2-3K LOC of new code and would let you experience implementing HM inference end-to-end. It's a worthwhile exercise; it's also a much bigger project than the rest of the book combined.


---


### Think Deeper


**Q1.** Hindley-Milner is famously elegant: small algorithm, strong guarantees, computes principal types. But real languages (Haskell, OCaml, Rust, Swift) all extend HM in significant ways. Why? What's missing from vanilla HM that real-world programs need?


**Discussion:** Vanilla HM has a beautiful theoretical core: every well-typed expression has a unique principal type; the algorithm always terminates; the implementation is moderate-sized. But real programmers want features that vanilla HM doesn't provide.


**1. Ad-hoc polymorphism.** Vanilla HM lets you write `id : ∀α. α -> α` (parametric polymorphism, same behavior for any α). But programmers also want "this works for many types, behaving differently for each"; for example, `(+)` works for `Int`, `Float`, `String concat`, etc., with different implementations per type. Vanilla HM can't express this; you need type classes (Haskell) or traits (Rust) or implicits (Scala) or protocols (Swift). All four are extensions to HM that add a kind of ad-hoc polymorphism while preserving inference.


**2. Subtyping.** Vanilla HM has no subtyping; every type is its own. But OO-style languages have natural subtype relationships (`Cat &#x3C;: Animal`, `Int &#x3C;: Number`). HM extended with subtyping is much more complex; inferring the most general type in the presence of subtypes is generally undecidable. Languages that combine HM and subtyping (Scala, Java with var, Swift's hybrid system) compromise: they use bidirectional type checking (which is HM in restricted directions) plus subtype constraints.


**3. Higher-rank polymorphism.** Vanilla HM lets quantifiers appear only at the outermost level: `∀α. f(α)`. But sometimes you want `f : (∀α. α -> α) -> Int`: "a function whose argument is itself polymorphic". This is "rank-2" (or higher) polymorphism. Haskell's GHC supports it with the `RankNTypes` extension; vanilla HM doesn't. Type inference for higher-rank polymorphism is undecidable in general; languages that support it require explicit annotations at the boundaries.


**4. Mutability and effects.** Vanilla HM works perfectly for pure functional code. Add mutable references and you need the value restriction (we covered this). Add side effects more generally and you may want effect types (Ch 11), which are an HM-friendly extension but require new machinery.


**5. Higher-kinded types.** Vanilla HM works on first-order types (Int, Bool, α). Higher-kinded types (like `Functor`, `Monad`, taking a *type constructor* as a parameter) require an extension to talk about types of types ("kinds"). Haskell, Scala, and Idris support higher-kinded types; OCaml's modules system handles similar needs differently; most other languages don't.


**6. Dependent types.** Vanilla HM has no relationship between types and values. Dependent types (Idris, Lean, Coq, Agda) let types depend on values: `Vec Int n` is "a vector of `n` integers, where `n` is a value of type `Int`". This is much more powerful and much more complex; inference for dependent types is much harder; languages with dependent types require explicit annotations.


**7. Inference quality for complex features.** Even when the theoretical type system supports a feature, the *practical inference* often requires user assistance. GHC will refuse to infer some perfectly valid types because it doesn't want to guess wrong; you have to add annotations.


**The deeper insight**: vanilla HM is the sweet spot of "powerful enough for most code, simple enough to implement and use". Extensions trade simplicity for expressiveness. Each real language picks a set of extensions appropriate for its audience:


- **Haskell**: aggressive extensions (type classes, GADTs, type families, RankNTypes, multiparameter classes, etc.). Audience: people who want expressive types and accept complexity.
- **OCaml**: moderate extensions (modules instead of type classes, GADTs, polymorphic variants). Audience: industrial functional programmers; the language values clarity.
- **Rust**: traits (Haskell's classes adapted), lifetimes (a new dimension), associated types. Audience: systems programmers; the borrow checker dominates.
- **Swift**: protocols with associated types, opaque types, parameter packs. Audience: app developers; Apple's design priorities.


For language designers: start with HM. Add only the extensions your audience demands. Type classes are usually the first extension (programmers want overloading). Subtyping is rarely worth the complexity unless you have a major class hierarchy. Higher-kinded types are for power users; most audiences don't need them. Dependent types are for verification; production use is still niche.


HM is universally respected; HM-with-type-classes (or traits) is the gold standard for new functional-leaning languages (Rust, Roc); HM-with-everything (Haskell) is for the type-system enthusiasts.


---


**Q2.** Algorithm W is named after "Milner's W" but the published name might be a coincidence: Milner named the variable `w` in his original paper, and people just kept the name. The algorithm doesn't really care about the name. But the *naming pattern* is significant: type-system research has a long history of cryptic names (System F, System Fω, λ²-calculus, the rest of Barendregt's lambda cube). Why does this matter for *programmers*? Why have these names persisted? And what does this say about the gap between research and practice?


**Discussion:** The persistence of cryptic names in type theory is a real phenomenon and it has costs. Let me unpack what's going on.


**Why the names exist**: type theory inherited its naming conventions from mathematical logic and Church's lambda calculus (1930s). System F (named by Girard and independently by Reynolds in the early 1970s) was named because it was "the system F" in a research note; the F doesn't stand for anything. System Fω is "F with omega-level kinds", where ω in math means "limit of finite". The lambda cube, introduced by Barendregt, is "a cube whose vertices are eight typed lambda calculi". The names are *short* (a key practical concern in academic papers), *historically meaningful* (they preserve the lineage of research), and *useless to outsiders* (which is partly why they persist; they signal "this is academic").


**Why they persist**: once a name catches on in the research community, changing it requires unanimous coordination, which never happens. System F appears in thousands of papers; renaming it to "the second-order polymorphic lambda calculus with parametric polymorphism" would be more descriptive and would lose all the citation network. So the name stays.


**The costs to programmers**:


1. **Barrier to entry**. A working programmer reading a type-theory paper has to decode the names before understanding the content. The mental load is real.
2. **Misleading associations**. "Algorithm W" sounds like one specific algorithm, but it's really a family of variations. "Hindley-Milner" sounds like one type system but is actually a family of variations. The names obscure that there's a design space.
3. **Imposter syndrome**. Programmers without academic backgrounds feel unqualified to engage with type-theory papers because of the impenetrable terminology. This is bad for the field: many practitioners have valuable insights but stay away.


**What this says about the research-practice gap**:


The naming is a symptom of a larger issue: type theory research is published for an audience of other type theorists, not for working programmers. The papers assume background knowledge that working programmers don't have. The vocabulary is tribal. The proofs are often presented without the intuition that would help an engineer adopt the ideas.


Bridging the gap requires:


- **Pedagogical writing**. Pierce's *Types and Programming Languages* (TAPL) and Harper's *Practical Foundations for Programming Languages* (PFPL) are textbooks that translate type-theory research into programmer-accessible form. They're significant contributions.
- **Implementation tutorials**. "Let's Build a Type Inferencer" style blog posts, especially from people like Simon Peyton Jones and Stephen Diehl, take the math and turn it into code. Programmers can read these and recognize the structure.
- **Renamed concepts**. Some concepts have been renamed for programmer audiences: "monads" became "context" in many tutorials, "functors" became "containers" or "mappable", etc. The renaming has costs (you can't easily go back to the literature) but benefits (the concepts become accessible).
- **Practitioner involvement in research**. People like Simon Peyton Jones (a practitioner and a researcher) bridge the gap; their papers are written for engineers as much as for theorists. This is rare and valuable.


**The deeper point**: the gap between research and practice has shrunk over the last 20 years but is still real. Rust's borrow checker came out of academic research (region typing, affine types) but is presented to Rust users in a programmer-accessible way (Rust by Example, the Book). Swift's protocols are type classes in disguise but the documentation never uses the academic term. This is *good*: it brings powerful ideas to practice without requiring everyone to learn the academic dialect.


For the working programmer in 2026, the recommendation: don't be intimidated by the academic vocabulary. Read papers when you need to (TAPL is excellent), but rely on practitioner-written tutorials for day-to-day learning. The ideas are powerful and accessible; the names are barriers that can be worked around.


For researchers: invest in pedagogy. The best research is research that practitioners can use. Cryptic names cost adoption. New ideas should ship with practitioner-facing documentation, not just academic papers.


The "name" of Algorithm W is a small reminder that research culture and practitioner culture are different cultures with different priorities. Both are valuable. Both can learn from each other. The gap is shrinking; in another 20 years, the academic dialect may be much more accessible. For now, working programmers should learn to translate, and researchers should aim to be translated.


---


## Chapter Summary


This chapter traced Hindley-Milner type inference (Workflow #5), the algorithm that lets ML, OCaml, Haskell, and (in extended forms) Rust, Swift, Kotlin, and Scala have strong static typing with minimal annotations. We worked through the type system's pieces (type variables, base types, function types, type schemes, contexts, constraints, unification), then traced Algorithm W by hand on `let twice f x = f (f x) in twice (+1) 5`, watching constraints accumulate and the principal type emerge.


We covered the engine of HM (unification), including the occurs check (preventing infinite types) and the value restriction (preserving soundness in the presence of mutable references). We saw let-polymorphism as the practical extension that makes HM useful: generalize at let-bindings, not at lambdas, so polymorphic functions can be used at different types at different sites. We placed HM in context: it's the foundation that real languages extend with type classes (Haskell), traits (Rust), protocols (Swift), and more elaborate machinery. We noted that vanilla HM has well-known limits (no subtyping, no ad-hoc polymorphism, no higher-kinded types in the original) and that every real production language extends it.


We compared HM-style inference to Java's more conservative approach, finding that Java's verbosity reflects a different point in the design space: explicit signatures as documentation, compatibility with subtyping and overloading, and a culture of explicit contracts. We noted the empirical convergence: new mainstream languages (Rust, Swift, Kotlin) adopt HM-style inference; older languages add it gradually. We surveyed 2026's HM-influenced languages and noted that OCaml remains the cleanest introduction to HM in practice.


Vanilla HM is elegant but admits real limits: no ad-hoc polymorphism, no subtyping, no abstraction over container shapes. Every production language that descends from HM extends it in one direction or another, and Ch 9 walks those extensions (type classes, traits, row polymorphism, higher-kinded types, dependent types) until you can read any modern functional signature and recognize the machinery underneath.

© Socratopia — socratopia.app← PreviousStatic vs Dynamic Typing: The Honest DebateNext →From HM to Real Type Systems•*Vanilla HM is elegant but admits real limits — no subtyping, no ad-hoc polymorphism, no higher-kinded types in the original. Every production descendant extends it somewhere, and Ch 9 walks those extensions until any modern functional signature becomes readable.

Download FreeSocratopia · No reading required · No language barrier