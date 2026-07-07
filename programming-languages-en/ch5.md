# Chapter 5: Functions, Closures, and First-Class Things


When does a function become a value?


In C, never: functions exist; pointers to functions exist; but a function is not interchangeable with an integer or a string. You cannot put a function in an array of `int` and a function and a string indiscriminately. C has function pointers, which give you most of the practical benefit, but they are explicitly typed pointers, and they live in their own category.


In Java before 2014, also not really. Java had no first-class function values; the closest was a "functional interface" wrapped in an anonymous inner class. Java 8 (2014) introduced lambda expressions, and only then did Java join the "functions are values" club.


In Lisp, since 1958. McCarthy's first paper described functions as first-class values; `(define plus-one (lambda (x) (+ x 1)))` binds a name to a function value, and that function value can be passed around, stored in lists, returned from other functions. This was the founding worldview move that made Lisp Lisp.


The intervening decades have shown: every major language eventually adopted first-class functions. Python had them from version 1.0. JavaScript had them from version 1.0. Ruby had them (as blocks/procs) from the start. Go has them. Rust has them with three flavors (`fn`, `Fn`, `FnMut`, `FnOnce`). Swift, Kotlin, C++ (since 11), C# (since 1.1), TypeScript: all have first-class functions. The holdouts are now exotic.


The reason for the convergence is what this chapter is about. First-class functions, plus a small additional feature called *closure*, are an extraordinary multiplier for how programmers structure code. Higher-order functions, dependency injection without ceremony, callbacks, event handlers, iterators, decorators, and monads all depend on functions being values that can be captured, passed, and called like any other value.


This chapter implements first-class functions in our Lox-like tree-walking interpreter. We will see how closures work mechanically (they capture their *defining environment*) and we will see why that one detail makes them so powerful and so subtle. We will hit Thread C's Lie #5 in detail: closure capture semantics, the bug AI tools make over and over again when cross-translating between languages.


## 5.1 Functions as Values


We have already extended the AST in earlier chapters to include function declarations:


```
funDecl  → "fun" function ;
function → IDENTIFIER "(" parameters? ")" block ;
```


A function declaration binds a name to a function value. At runtime, evaluating a function declaration should:


1. Create a function value capturing the current environment.
2. Bind the function's name in the current environment to that value.


The function value itself is a small runtime object that knows:


- Its parameter list (from the AST).
- Its body (also from the AST, just the list of statements).
- Its *closure environment*: the environment at the moment of definition.


A Python implementation:


```
class LoxFunction:
    def __init__(self, declaration, closure):
        self.declaration = declaration  # the AST node Function
        self.closure = closure          # the environment at definition time

    def call(self, interpreter, arguments):
        environment = Environment(parent=self.closure)
        for param, arg in zip(self.declaration.params, arguments):
            environment.define(param.lexeme, arg)
        try:
            interpreter.execute_block(self.declaration.body, environment)
        except Return as ret:
            return ret.value
        return None  # implicit nil

    def arity(self):
        return len(self.declaration.params)

    def __repr__(self):
        return f"&#x3C;fn {self.declaration.name.lexeme}>"
```


The `call` method is where the magic happens. We create a new environment whose parent is the *closure environment* (not the current call site's environment). We bind the parameters to their arguments. We execute the body in that environment. We catch a `Return` exception (used to unwind the call stack on `return` statements) and return its value.


The interpreter, when it encounters a function declaration, creates the `LoxFunction` and binds it:


```
def visit_function_stmt(self, stmt):
    function = LoxFunction(stmt, self.environment)
    self.environment.define(stmt.name.lexeme, function)
```


`self.environment` is the *current* environment at the time of the function declaration, and we capture it forever as the function's `closure`. This is the seed from which closures grow.


### Why `Return` Is an Exception


A small implementation detail: how does `return` work?


The natural way to write a tree-walking interpreter is recursive: `visit_block` calls `visit_statement` on each statement, which calls `visit_expression` on sub-expressions, and so on. Control flow is implicit in the call stack.


A `return` statement, however, needs to unwind that call stack: it needs to abort all the nested `visit_*` calls and pop back to `LoxFunction.call`, then return the value to the caller.


The cleanest way to do this in a tree-walker is to use the host language's exception mechanism:


```
class Return(Exception):
    def __init__(self, value):
        self.value = value

def visit_return_stmt(self, stmt):
    value = None if stmt.value is None else self.evaluate(stmt.value)
    raise Return(value)
```


`Return` isn't really an error; it's a control-flow primitive. We use exceptions because Python (and most host languages) makes exceptions cheap for non-local exit. In `LoxFunction.call`, we catch `Return` and use its value as the function's return value.


This is the standard pattern for tree-walking interpreters. The bytecode VM in Ch 15 won't need this trick: `return` becomes an opcode that pops the call frame. But for the tree-walker, exceptions are the path of least resistance.


A small worry: what if a `return` statement appears at the top level, outside any function? It should be a static error. The resolver should catch it. Our minimal resolver may not; one of Ch 6's polish tasks is to add this check.


## 5.2 Closures: Functions Carrying Their Environment


A **closure** is a function bundled with the environment in which it was defined. That environment is the function's "memory": anything the function references that wasn't a parameter or a local must be in the closure.


Here is the canonical example again, the counter from Chapter 2:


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
```


When `makeCounter()` is called:


- A new environment is created (parent: `makeCounter`'s closure, which is global).
- `count` is defined in this environment with value `0`.
- `fun increment() {...}` evaluates: a new `LoxFunction` is created, whose `closure` is *the current environment*, the one that has `count` in it.
- The function is bound to `increment` in the same environment.
- `return increment` returns the `LoxFunction` value to the caller.


After `makeCounter` returns, the local environment containing `count` *would normally be discarded*, but the `LoxFunction` we returned holds a reference to it (via its `closure` field), so the garbage collector keeps it alive. The variable `count` lives in the heap, kept alive by the closure.


When `counter()` is called:


- `LoxFunction.call` creates a new environment whose parent is `closure`, the environment containing `count`.
- The body executes: `count = count + 1` looks up `count` (one parent walk), increments, assigns back.
- Returns the new value of `count`.


Each call to `counter()` mutates the *same* `count` variable. Two calls produce `1` then `2`. The state lives in the closure.


If we wrote `var counter2 = makeCounter();`, we'd get a *separate* counter with its own `count`. Two calls to `counter2()` would print `1`, `2` independently of `counter`. Each invocation of `makeCounter` produces a fresh environment.


This is what makes closures powerful: they bundle behavior with state in a single value, without the ceremony of objects-and-classes. A closure is, in a real sense, a lightweight object with one method (the function itself) and any number of private fields (the captured variables).


### Closures Are Object's Cousin


In a famous Stack Overflow joke: "Closures are a poor man's objects; objects are a poor man's closures."


The serious version: closures and objects are duals. A closure has private state (captured variables) and one piece of behavior (the function body). An object has private state (fields) and many pieces of behavior (methods). You can implement objects on top of closures (return a dispatcher closure that switches on the requested method name); you can implement closures on top of objects (the JVM and CLR implement closures as small classes with synthetic `apply` methods).


Different languages choose different defaults. JavaScript leans toward closures: classes are syntactic sugar over closure-based prototypes. Java leans toward objects: lambdas (added in Java 8) compile to anonymous classes. Python is comfortable with both: classes are first-class, but `lambda` and nested functions are idiomatic too. Rust uses both: closures are first-class but compile to anonymous structs implementing one of the `Fn`/`FnMut`/`FnOnce` traits.


For our purposes, the takeaway is: in Lox-like, we don't *have* to choose. Closures fall out of the function implementation naturally. We will add classes in Ch 6, but the closure machinery comes first because it's the simpler and more fundamental of the two.


## 5.3 The Three Closure Capture Modes


So far we've described one capture mode: the closure holds a reference to its defining environment. Mutations to captured variables (by the closure or by code outside) are visible everywhere. This is **capture by reference**.


There is a second mode: **capture by value**. The closure copies the captured variables' values at definition time; later mutations to the original variables aren't visible inside the closure.


There is a third mode common in Rust: **capture by move**. The captured variable is transferred into the closure, and the original is no longer accessible.


Different languages pick different defaults, and this is the source of the cross-language confusion this chapter is most concerned with.


### Capture by Reference (Lox-like, Python, JavaScript)


```
fun makeBox() {
  var x = 1;
  fun get() { return x; }
  fun set(value) { x = value; }
  // (we'd need to return two things; skip the practical detail)
  return get;  // pretend we returned both
}
```


In Lox-like/Python/JavaScript, `get` and `set` share `x`. Calling `set(5)` then `get()` returns `5`. The closure holds the *binding*, not the value at definition time.


The Lox-like implementation is exactly what we described above: the function's `closure` is the environment containing `x`; both `get` and `set` share that environment; mutations via `set` are seen by `get`.


Python is the same:


```
def make_box():
    x = 1
    def get():
        return x
    def set_(value):
        nonlocal x
        x = value
    return get, set_

get, set_ = make_box()
print(get())  # 1
set_(5)
print(get())  # 5
```


Two notes about Python: (1) without `nonlocal`, assigning to `x` inside `set_` would create a local `x` shadowing the enclosing one; (2) `nonlocal` (added in Python 3) is exactly an annotation telling the resolver to bind to the enclosing scope's `x` rather than create a new one. Pre-Python 3, you had to use a mutable container like a list to fake `nonlocal`: `x = [1]` then `x[0] = 5`.


JavaScript:


```
function makeBox() {
  let x = 1;
  return {
    get: () => x,
    set: (value) => { x = value; }
  };
}

const box = makeBox();
console.log(box.get());  // 1
box.set(5);
console.log(box.get());  // 5
```


Same behavior. JavaScript closures capture by reference.


### Capture by Value (default in Rust without `move`, Swift, default in C++ lambda with `[=]`)


In Rust, the default closure capture mode is "by the most permissive reference the body needs". So `|| println!("{}", x)` borrows `x` immutably; `|| x += 1` borrows it mutably. *Neither* is a copy.


To get a true copy/move into the closure, Rust requires the `move` keyword:


```
fn make_get(x: i32) -> impl Fn() -> i32 {
    move || x  // capture x by value
}
```


C++:


```
auto make_get(int x) {
    return [=]() { return x; };  // = means capture by value
}
```


The `[=]` says "capture all referenced variables by value"; `[&#x26;]` says "capture all by reference". `[x]` says "capture x by value"; `[&#x26;x]` says "capture x by reference". C++ gives you per-variable control.


Capture by value means the closure has its own copy. Mutations to the outer variable after the closure is defined are not seen. Mutations to the captured copy inside the closure are not seen outside.


### Capture by Move (Rust)


Rust's `move` is technically "capture by value", but for non-Copy types it transfers ownership. After `let s = String::from("hi"); let f = move || println!("{}", s);`, the variable `s` is no longer accessible: its ownership moved into `f`.


This is the third mode. C++ has it via `std::move` in lambda captures (`[s = std::move(s)]`). It's unique to languages with explicit ownership.


### The Cross-Language Mess


The reason Thread C Lie #5 ("wrong about closure capture semantics") is so virulent: across the major languages, the *default* capture mode differs.


| Language | Default capture mode | Override |
|---|---|---|
| Python | by reference (binding) | `nonlocal` to write through |
| JavaScript | by reference (binding) | none needed |
| Lox-like | by reference (binding) | none |
| Rust | by minimum-permission reference | `move` to capture by value/move |
| C++ | unspecified (programmer must write `[]`) | `[=]`, `[&#x26;]`, `[x]`, `[&#x26;x]`, `[x = std::move(x)]` |
| Swift | by reference (with capture lists for value) | `[x]` for value, `[weak self]` for weak |
| Go | by reference (binding) | none (but pre-1.22 for-loop trap) |
| Haskell | by value (everything is immutable) | irrelevant |
| Java | "effectively final" only (capture by value, no rebinding allowed) | none |


A few things from this table that bite people regularly:


- **Java's "effectively final"**: a lambda can only capture variables that are effectively final (i.e., never reassigned after their declaration). This rules out capture-by-reference confusion at the cost of preventing some patterns. Many Java programmers find themselves wrapping a value in a `final AtomicReference&#x3C;Foo>` just to be able to assign to it from a lambda.
- **C++'s explicit capture lists**: C++ refuses to choose for you. Every lambda starts with `[]`, and you say what you mean. Verbose but unambiguous. The cost: easy to write `[=]` and accidentally capture by value something you wanted to share (e.g., a large vector).
- **Rust's "minimum permission" default**: smart but surprising. A closure `|| x.foo()` borrows `x` immutably; a closure `|| x.push(5)` borrows it mutably. The closure's lifetime is bounded by the borrow. If you want the closure to outlive the borrow, use `move`. The cost: until you internalize this, error messages about closure lifetimes are confusing.
- **Go's loop trap**: covered in Ch 4. Closures captured the loop variable by reference; pre-Go 1.22 this meant all closures saw the final value. Go 1.22 made each iteration a fresh scope. The lesson is that even within "capture by reference", *what counts as the variable* matters.


### Thread C, Lie #5: Wrong Closure Capture in AI Output


An AI tool, asked to "translate this Python to Rust", may produce:


```
fn make_counter() -> impl FnMut() -> i32 {
    let mut count = 0;
    || {
        count += 1;
        count
    }
}
```


This looks reasonable but doesn't compile. The closure borrows `count` mutably, but `count` is local to `make_counter` and is dropped when the function returns. The borrow has nothing to borrow. Rust's error message is precise: "closure may outlive the current function".


The fix:


```
fn make_counter() -> impl FnMut() -> i32 {
    let mut count = 0;
    move || {
        count += 1;
        count
    }
}
```


`move` transfers `count` into the closure, so the closure owns it. Now the closure can outlive `make_counter`.


The AI's mistake is *exactly* assuming that Rust closures work like Python's: captured variables live where the language manages them. They don't. In Rust, you must explicitly choose: borrow (limits closure lifetime) or move (transfers ownership). The Python translation pattern that ignores this is the lie.


The other direction is equally common. Translating Rust to Python:


```
// Rust
fn for_each&#x3C;F: FnMut(i32)>(v: Vec&#x3C;i32>, mut f: F) {
    for x in v {
        f(x);
    }
}

let mut sum = 0;
for_each(vec![1, 2, 3], |x| sum += x);
println!("{}", sum);  // 6
```


Naive Python translation:


```
def for_each(v, f):
    for x in v:
        f(x)

sum_ = 0
for_each([1, 2, 3], lambda x: sum_ + x)  # BUG: returns the value, doesn't store
print(sum_)  # 0
```


The Python translation forgot that `lambda` cannot have assignments: lambdas are expressions, not statements. The translator has to use a real `def` and use `nonlocal`. AI tools sometimes know this; sometimes they emit a `lambda` that "looks right" and silently does nothing.


The lesson: when generating cross-language code with closures, check the capture mode explicitly and translate idiomatically rather than syntactically.


## 5.4 Function Calls, Argument Passing, and Arity


Once we have first-class function values, we need a calling convention: how arguments map to parameters; what happens when there are too many or too few; how the return value flows back.


Lox-like is simple:


- **Strict arity**: too few arguments or too many is a runtime error. (Languages like JavaScript silently fill missing arguments with `undefined`; languages like Python with default arguments fill from defaults; Lox-like has none of this.)
- **Positional only**: no keyword arguments, no default values.
- **No varargs**: a function declared with two parameters takes exactly two arguments.


The implementation, in our interpreter's `visit_call_expr`:


```
def visit_call_expr(self, expr):
    callee = self.evaluate(expr.callee)
    arguments = [self.evaluate(a) for a in expr.arguments]

    if not isinstance(callee, LoxCallable):
        raise RuntimeError("Can only call functions and classes.")

    if len(arguments) != callee.arity():
        raise RuntimeError(
            f"Expected {callee.arity()} arguments but got {len(arguments)}.")

    return callee.call(self, arguments)
```


`LoxCallable` is an interface that both `LoxFunction` and (later) `LoxClass` implement. The interpreter doesn't care which it is; it just calls `.call()`. This is the polymorphism trick that lets us treat classes as callables: instantiating a class is "calling" it.


### Arity, Variadic, and Default Arguments


Real languages have more elaborate calling conventions. A brief tour:


- **Python**: positional + keyword + default values + `*args` (catch-all positional) + `**kwargs` (catch-all keyword). Extremely flexible; complex implementation (the function descriptor stores the defaults; the call site has to handle the splatting).
- **JavaScript**: positional only (until ES2015 added rest parameters `...args` and destructuring in parameters). Missing arguments default to `undefined`. Extra arguments are silently ignored unless you use the `arguments` object.
- **Rust**: positional only; no default values (the language designers debated this for years and chose against; the workaround is the builder pattern). Variadic only in macros (`println!`), not in functions.
- **Lisp** (Common Lisp specifically): `&#x26;optional`, `&#x26;rest`, `&#x26;key`: Lisp has had all the patterns since the 1980s.
- **OCaml / Haskell**: positional only; argument currying turns multi-argument functions into chains of single-argument functions.


The design space is large. Lox-like takes the minimal point because each addition has cost in implementation and cognitive load. Adding default values to Lox-like would be straightforward (the function's AST gets default expressions for some parameters; the resolver checks they're valid; the call site fills them in). Adding keyword arguments would be more work (the call site has to identify which name each argument is). Adding `*args` would require changing the runtime calling convention. We do none of this; the reader who wants it should look at how Python does it (PEP 3102, PEP 3107 for the syntax; CPython's `_Py_VectorCall` for the runtime).


## 5.5 Higher-Order Functions and Why They Matter


A **higher-order function** is one that takes a function as an argument or returns one. The classic examples:


```
fun map(list, f) {
  // ... apply f to each element, return new list
}

fun filter(list, predicate) {
  // ... keep elements where predicate returns true
}

fun compose(f, g) {
  return fun(x) { return f(g(x)); };
}
```


Lox-like, lacking a list type and lacking anonymous function syntax, can't quite express this naturally. We'd write:


```
fun makeAdder(n) {
  fun add(x) { return x + n; }
  return add;
}

var addThree = makeAdder(3);
print addThree(5);  // 8
```


`makeAdder` is higher-order: it returns a function. `addThree` is the returned function with `n = 3` captured. Each invocation of `makeAdder(n)` produces a function partially applied to `n`.


In a more featureful language, the patterns this enables are massive. Python's `sorted(list, key=lambda x: x.name)`, JavaScript's `array.map(x => x * 2)`, Rust's `iter.filter(|x| x > 0).sum()`, Haskell's pipeline-style `xs |> map (+1) |> filter even`: these all rely on higher-order functions.


Why do they matter? Because they let you **separate iteration from action**. The "loop over a list, doing something with each element" pattern, written by hand, is verbose and easy to get wrong:


```
const result = [];
for (let i = 0; i &#x3C; items.length; i++) {
    result.push(transform(items[i]));
}
```


vs


```
const result = items.map(transform);
```


The second is shorter, more readable, less error-prone, and more parallelizable (a runtime can implement `.map` to work in parallel where the explicit loop is sequential). Higher-order functions are the *abstraction* that turns hand-written loops into reusable patterns. Without them, every "for each X, do Y" requires its own loop; with them, the loop is a library function and you fill in the Y.


### Currying and Partial Application


Two related concepts that come up in any discussion of higher-order functions:


**Currying** is converting an N-argument function into a sequence of N single-argument functions:


```
add :: Int -> Int -> Int  -- equivalent to Int -> (Int -> Int)
add x y = x + y

add3 = add 3  -- partial application: add3 :: Int -> Int
add3 5  -- 8
```


In Haskell and OCaml, currying is the default; multi-argument functions are sugar for nested single-argument functions. You can partially apply by passing fewer arguments than the function expects.


**Partial application** is the act of fixing some arguments of a function, returning a new function that takes the rest. In curried languages, partial application is just "applying fewer arguments". In uncurried languages, you need explicit machinery.


Python:


```
from functools import partial
add3 = partial(lambda x, y: x + y, 3)
add3(5)  # 8
```


JavaScript:


```
const add = x => y => x + y;  // explicit currying
const add3 = add(3);
add3(5);  // 8
```


Lox-like, with its uncurried function model, can fake partial application via closures:


```
fun add(x) {
  fun inner(y) {
    return x + y;
  }
  return inner;
}

var add3 = add(3);
print add3(5);  // 8
```


This is exactly the `makeAdder` pattern from before. Currying is the same pattern *systematized*: every function is by default a chain of single-argument functions.


The functional-language worldview sees currying as fundamental; the OOP-language worldview sees it as quirky. Both are right for their purposes. The thing to know is that the two design styles produce very different code, and translating between them requires more than syntactic rewriting.


## 5.6 The Funarg Problems


In the 1970s, Joel Moses identified two problems that any language supporting first-class functions must solve:


**The upward funarg problem**: a function can return a function that references variables from the returning function's local scope. Those variables must outlive the function that defined them.


This is the closure problem. If `makeCounter` returns a function that uses `count`, then `count` cannot be on `makeCounter`'s stack. It must be on the heap, kept alive by the returned closure.


Lox-like, Python, JavaScript, and most modern languages solve this by allocating environment frames on the heap and garbage-collecting them when unreachable. C cannot solve it (function pointers can't capture locals); C's "callbacks" require explicit context-passing via a void pointer. C++ solved it with lambdas in C++11 by generating anonymous class objects.


**The downward funarg problem**: a function can be passed as an argument to another function, which then calls it. The called function's environment may have different variables in scope than the caller's, and the function-as-argument should "see" *its own* defining scope, not the caller's.


This is the lexical-vs-dynamic-scope question revisited. Dynamic scope languages don't have this problem because the function-as-argument naturally sees the caller's scope. Lexical-scope languages must capture the defining scope at function-value creation time, which is exactly what closures do.


The fact that "first-class functions" really means "first-class functions plus closures" is the punchline of the funarg discussion. You can't have one without the other in a lexically scoped language, and lexical scope is the default everywhere. Closures are not an optional feature; they are the *implementation* of first-class functions in a lexically scoped world.


## 5.7 Thread C, Lie #5 (full treatment): Worked Cross-Language Comparison


Let's see Lie #5 in concrete code. The task: implement a function that takes a list of integers and returns a list of "logger closures." Each closure, when called, prints its associated integer.


**Python**:


```
def make_loggers(values):
    loggers = []
    for v in values:
        loggers.append(lambda: print(v))
    return loggers

logs = make_loggers([1, 2, 3])
for l in logs:
    l()
```


What does this print?


A naive expectation: `1`, `2`, `3`. Actual output: `3`, `3`, `3`. Same bug as Go's pre-1.22 for-loop trap.


Python's `for v in values` creates one variable `v` and re-binds it each iteration. The lambdas all capture `v` *by reference*; by the time the lambdas are called, `v` is `3` (the last value). All three closures see the same `v`.


Fix:


```
def make_loggers(values):
    loggers = []
    for v in values:
        loggers.append((lambda v: lambda: print(v))(v))
    return loggers
```


The trick: wrap the lambda in another lambda that takes `v` as a parameter, and immediately call it with the current `v`. This creates a *new* binding for `v` in the inner lambda's scope, distinct from the loop's `v`.


A cleaner fix:


```
def make_loggers(values):
    return [lambda v=v: print(v) for v in values]
```


The `v=v` default argument trick: default arguments are evaluated at lambda creation time, so each lambda captures the current value of `v` as its default. This is widely used and considered idiomatic-but-ugly Python.


**JavaScript** (modern, with `let`):


```
function makeLoggers(values) {
    const loggers = [];
    for (const v of values) {
        loggers.push(() => console.log(v));
    }
    return loggers;
}

const logs = makeLoggers([1, 2, 3]);
for (const l of logs) {
    l();
}
```


This prints `1`, `2`, `3` correctly. Why? Because `for (const v of values)` introduces a *new* binding for `v` each iteration (the `let`/`const` block scoping rule). Each closure captures a distinct `v`.


If you use `var` instead of `const` (legacy JavaScript):


```
function makeLoggers(values) {
    const loggers = [];
    for (var v of values) {
        loggers.push(() => console.log(v));
    }
    return loggers;
}
```


This prints `3`, `3`, `3`: same bug as Python. `var` is function-scoped, not block-scoped, so all closures share the same `v`.


**Rust**:


```
fn make_loggers(values: Vec&#x3C;i32>) -> Vec&#x3C;Box&#x3C;dyn Fn()>> {
    let mut loggers: Vec&#x3C;Box&#x3C;dyn Fn()>> = Vec::new();
    for v in values {
        loggers.push(Box::new(move || println!("{}", v)));
    }
    loggers
}

fn main() {
    let logs = make_loggers(vec![1, 2, 3]);
    for l in logs.iter() {
        l();
    }
}
```


Prints `1`, `2`, `3` correctly. Rust's `move ||` captures `v` by value; each iteration's `v` is a separate value (Rust's `for` loop binds a new local per iteration). The `Box&#x3C;dyn Fn()>` is the type for "a function trait object on the heap," necessary because each closure is its own type and we need to put them in a homogeneous Vec.


Without `move`:


```
loggers.push(Box::new(|| println!("{}", v)));
```


The compiler refuses: the closure borrows `v`, but `v` is dropped at the end of the loop body iteration. The borrow doesn't live long enough. Rust catches this at compile time.


**Go** (pre-1.22):


```
func makeLoggers(values []int) []func() {
    var loggers []func()
    for _, v := range values {
        loggers = append(loggers, func() { fmt.Println(v) })
    }
    return loggers
}
```


Prints `3`, `3`, `3`. Same bug. `v` is a single variable re-used across iterations; all closures share it.


Go 1.22 (2024) made `v` per-iteration:


Same code, post-1.22. Prints `1`, `2`, `3`.


**Haskell**:


```
makeLoggers :: [Int] -> [IO ()]
makeLoggers values = [print v | v &#x3C;- values]

main = do
    let logs = makeLoggers [1, 2, 3]
    mapM_ id logs
```


Prints `1`, `2`, `3`. Haskell's list comprehension introduces a fresh binding for each `v`; closures capture by value (effectively); the bug doesn't exist.


### The Pattern of the Lie


Across these languages, the "same" code (a loop that builds a list of closures) has *three different* behaviors depending on the language's closure-capture semantics:


- Languages where the loop variable is per-iteration (modern JavaScript with `let`, Rust, Haskell, Go 1.22+, Lox-like with block-scoped variables): print `1, 2, 3`.
- Languages where the loop variable is shared and capture is by reference (Python, legacy JavaScript with `var`, Go pre-1.22): print `3, 3, 3`.
- Languages where capture is by value (Rust with `move`, Haskell): print `1, 2, 3`, but for a different reason: the closure has its own copy.


An AI tool, asked to "port this Python to Rust", may produce code that compiles and runs but has subtly different semantics than the Python original. The bug is at the language-feature level, not the syntax level. The senior engineer catches this; the AI does not.


The recommendation, codified: when translating closure-heavy code between languages, *always* re-derive the capture semantics from first principles for the target language. Do not assume the syntactic translation preserves behavior. Test each closure with a known input that would expose the wrong-capture behavior (e.g., the loop-then-call test we just used).


## 5.8 Implementation: Closure Capture in Our Interpreter


Let's verify our Lox-like interpreter does the right thing.


Test program:


```
fun makeBox() {
  var x = 1;
  fun get() { return x; }
  fun set(v) { x = v; }

  // We can only return one value; let's just return get for now.
  return get;
}

var get1 = makeBox();
print get1();   // 1
var get2 = makeBox();
print get2();   // 1, independent box
```


With our implementation:


- First `makeBox()` call: creates env `E1` containing `x=1`, `get=&#x3C;fn>`, `set=&#x3C;fn>`. The `get` function's `closure` is `E1`. Returns `get`.
- `get1()` call: creates a new env with parent `E1`. Body is `return x;`. Looks up `x`: walk to parent `E1`, find `x=1`. Returns `1`.
- Second `makeBox()` call: creates a *new* env `E2` containing `x=1`, `get=&#x3C;fn>`, `set=&#x3C;fn>`. Returns `get` (a different LoxFunction with closure `E2`).
- `get2()` call: looks up `x` in `E2`. Returns `1`.


Two separate boxes, each with their own `x`. Correct.


A more revealing test:


```
fun counter() {
  var n = 0;
  fun inc() {
    n = n + 1;
    return n;
  }
  return inc;
}

var c = counter();
print c();  // 1
print c();  // 2
print c();  // 3
```


With our implementation:


- `counter()` creates env `E1` containing `n=0`, `inc=&#x3C;fn>`. `inc.closure = E1`. Returns `inc`.
- `c()` first call: creates env with parent `E1`. Body: `n = n + 1; return n;`. The assignment `n = n + 1` looks up `n` in parent `E1`, gets `0`, computes `1`, assigns back to `n` in `E1`. Returns `1`.
- `c()` second call: looks up `n` in `E1` (still alive because `c` references it via `inc.closure`), gets `1`, increments to `2`, assigns back. Returns `2`.
- `c()` third call: similar, returns `3`.


Each call mutates the same `n`. State persists across calls because the closure environment is shared.


Now the bug-revealing test:


```
fun outer() {
  var a = "outer";
  fun reveal() { print a; }
  reveal();           // (A)
  var a = "shadowed"; // shadows the original in this scope
  reveal();           // (B)
}

outer();
```


What should this print?


In a *correctly-resolved* implementation: `outer`, `outer`. The `reveal` function captured the environment at its definition, where `a = "outer"`. The later `var a = "shadowed"` introduces a *new* binding in the same scope, but `reveal`'s capture was finalized at definition time.


But wait: they're in the same scope. Our naive resolver might walk up the chain at runtime and find the most recent `a`. Let me check carefully.


In Lox-like (and in our resolver from Ch 4), `var a = "shadowed"` inside the same block doesn't introduce a new scope; it tries to *redeclare* in the current scope. Some languages prohibit this (Rust does); Lox-like allows it (matching Nystrom's design), letting the new declaration shadow the old.


With our resolver: the second `var a` adds `a` to the current scope's table (replacing or shadowing the first). When `reveal` was resolved, it looked up `a` and found it at distance 1 (one scope outward). At runtime, `reveal` walks 1 scope outward and looks up `a` directly. The environment for that scope has been mutated by the second `var a = "shadowed"`, so the runtime lookup gets `"shadowed"`.


So both (A) and (B) print `"shadowed"`? That depends on when the second `var a = "shadowed"` is *executed* relative to (A).


Trace:


- Enter `outer`. New env `E_outer`. Define `a` in `E_outer` with value `"outer"`. Define `reveal` (closure on `E_outer`).
- (A) Call `reveal()`. Look up `a` in `E_outer`. Returns `"outer"`. Print `outer`.
- Execute `var a = "shadowed"`. This *redefines* `a` in `E_outer` (or, if `define` is a no-op for re-declared names, leaves it; Lox-like allows redeclaration). After this, `E_outer["a"] = "shadowed"`.
- (B) Call `reveal()`. Look up `a` in `E_outer`. Returns `"shadowed"`. Print `shadowed`.


So our implementation prints `outer`, `shadowed`. Is this right or wrong?


In Lox-like (following Nystrom's design), this is the *intended* behavior. The same scope sees the same mutation; reveal captured the scope, not a snapshot. If you want a snapshot, you'd capture by value (which Lox-like doesn't offer).


In a language with stricter shadowing (Rust), the second `let a = ...` would shadow in the same scope, but Rust's borrow checker would distinguish the two `a`s as different bindings; `reveal` (if it borrowed the first `a`) couldn't see the second.


The exercise of running these tests in our interpreter confirms (a) our implementation is consistent with itself, (b) the semantics is "shared environment + by-reference capture", and (c) cross-language translation requires care.


## 5.9 Thread B Status


This chapter is the second explicit Thread B anchor (the first being Ch 4's variable binding). Concept: closures and closure capture semantics across six language families.


What we've seen:


- Lox-like / Python / JavaScript / Go / Lua: capture-by-reference, with `let`-vs-`var` and similar distinctions controlling per-iteration vs shared-loop-variable behavior.
- Rust: capture-by-borrow by default (immutable / mutable as needed); `move` for capture-by-value; the borrow checker enforces lifetimes.
- C++: explicit capture lists per lambda; the programmer must decide per variable.
- Haskell: capture-by-value (since everything is immutable, the distinction is moot for most code; laziness is the interesting wrinkle).
- Erlang: capture-by-value of the binding (variables are single-assignment).
- Java: capture-by-value of "effectively final" variables; rebinding inside the closure forbidden.


The cross-language theme: closure semantics are where worldview shows in code. The same syntactic pattern (a function value referencing an enclosing variable) has materially different behavior across languages. AI tools struggle here; engineers who internalize the differences are valuable.


## 5.10 Thread A Status (Lox-like Build Status)


**Built so far**: lexer, Pratt parser, AST representation, resolver, first-class functions with closures (this chapter). We can now define functions, return them as values, capture variables, and build counter / box / curried-add patterns.


**Next milestone**: Ch 6 wires everything into a complete tree-walking interpreter for Lox-like, including classes (single inheritance), and run the full reference programs (`fib`, the counter, a small game-loop). After Ch 6, you have a working dynamically typed language.


## 5.11 Exercises


### Concept Check


**Q1.** Explain in your own words the difference between capture-by-reference and capture-by-value. Then give one programming task where capture-by-reference is the right default, and one where capture-by-value is.


Hint
Capture by reference is the "shared mutable cell" model. Capture by value is the "snapshot" model. Each has natural applications.


**Answer:**


**Capture by reference**: the closure holds a binding to the variable, not a copy. Mutations from anywhere are visible; multiple closures sharing the variable share state.


**Capture by value**: the closure holds a copy of the value at definition time. Subsequent mutations are not seen; each closure has its own copy.


**Capture-by-reference is the right default when** you want shared mutable state across closures: `makeCounter` returning a closure that increments a shared `count`, or event handlers updating a common dirty-flag or logger verbosity.


**Capture-by-value is the right default when** you want to freeze a value into the closure, especially in loops or deferred callbacks. The "list of loggers" pattern from §5.7 is the textbook case: each closure should see its own value, not the loop variable's final value.


Most real code prefers capture-by-value because "all closures see the same final value" is one of the most confusing bugs in any closure codebase. Languages defaulting to reference (Python, JavaScript with `var`) bite users regularly; languages defaulting to value (Rust with `move`, Java with "effectively final") force explicit choice. The trend: JavaScript's `var`→`let`, Go 1.22's same change, Python's `nonlocal` for explicit writable capture. Capture by value is winning the long game.


---


**Q2.** Why are closures called "the poor man's objects" (and vice versa)? Give a concrete example: implement a "stack" using only closures (i.e., closures over a private list, returning closures for `push`, `pop`, `peek`). Then describe what's different between this and an "object" with the same interface.


Hint
A closure-based stack has a creator function that returns a "dispatch closure" or a record of closures. The state lives in the captured environment.


**Answer:**


A closure-based stack (in Lox-like pseudo-syntax; or fill in any closure language):


```
fun makeStack() {
  var items = [];  // (pretend Lox-like has lists)

  fun push(x) {
    // append x to items
  }

  fun pop() {
    // remove and return last element
  }

  fun peek() {
    // return last element
  }

  fun size() {
    // return length of items
  }

  // To return multiple things, package as a "dispatch" function:
  fun dispatch(op) {
    if (op == "push") return push;
    if (op == "pop") return pop;
    if (op == "peek") return peek;
    if (op == "size") return size;
  }

  return dispatch;
}

var s = makeStack();
s("push")(1);
s("push")(2);
print s("peek")();  // 2
print s("size")();  // 2
```


With records (Lox-like classes, JS objects), you can return `{ push, pop, peek, size }` and the caller writes `s.push(1)` instead of `s("push")(1)`.


**What's different from an object?**


The closure-based stack:


- **State is private by construction**: no way to access `items` from outside.
- **No type identity**: not an instance of any class; `type(s)` returns nothing meaningful.
- **No inheritance or polymorphism**: can't subclass; can't share behavior across stack kinds.


An OOP object:


- Private by convention or enforcement.
- An instance of a class with a meaningful type.
- Supports inheritance and polymorphic dispatch.


"Closures are a poor man's objects": if you have closures but no classes, build classes via closures. Reverse: if you have classes but no closures, build closures via single-method classes (Java's pre-8 functional interface pattern). Both work, both are uncomfortable.


Modern languages have both: closures for small lambdas, callbacks, partial application; classes for named types, multiple methods, inheritance hierarchies.


---


**Q3.** The chapter mentions Joel Moses's "upward funarg problem" and "downward funarg problem". State each problem in one sentence. Then explain how Lox-like solves each (or doesn't).


Hint
Upward = returning a function. Downward = passing a function. Each has different requirements on the implementation.


**Answer:**


**Upward funarg**: a function returns a function that references the outer's local variables; those variables must outlive the returning function. *Lox-like solves this* by heap-allocating environment frames and keeping them alive via GC as long as any closure holds a reference.


**Downward funarg**: a function passed as an argument should see its defining scope when called, not the caller's. *Lox-like solves this* by capturing the defining environment at function-value creation time (the `closure` field on `LoxFunction`).


Both use the same mechanism: closures carry their defining environment. C doesn't solve the upward problem; standard C forbids nested function definitions, and the callback pattern uses an explicit `void *` context argument. Emacs Lisp historically didn't solve the downward problem (dynamic scope); modern Emacs Lisp opts into lexical scope per file because the cost was too high.


The funarg problems are why first-class functions require closures, which require heap-allocated environment frames, which require GC. Skip a link and the language stops being usable.


---


**Q4.** A junior engineer reads the chapter and asks: "If closures and objects are duals, why do we have both? Couldn't we just pick one and stick with it?" Argue both sides: first that languages should have only one of the two, then that they need both.


Hint
The question is real, and several languages have tried each extreme. Lisp dialects are largely closure-first; Smalltalk and pure-OO languages are class-first.


**Answer:**


**Only closures**: Closures are the smaller primitive. From closures you can build objects (dispatch tables); from objects you cannot build closures without first having something function-like. Scheme and Erlang are roughly this: smaller language, fewer mechanisms, more compositional. *SICP* (Abelson and Sussman) builds objects from closures as early exercises.


**Only objects**: Objects with explicit types are more findable. A "Stack" class lets IDEs list methods, documentation generators build pages, static analyzers check call sites. A closure-based stack hides its interface in a dispatch function. Smalltalk-80 took this position.


**Both**: Code has two patterns. Stateful, identity-bearing named types (a User with fields, methods, a DB row) fit OO. Stateless transforms and small behaviors (sort comparators, event handlers, fold functions) fit closures. Forcing all code into one pattern is uncomfortable: pure-OO needs syntactically heavy function objects (Java's `Comparator`, `Runnable`); pure-closure needs record types and module systems for larger code. Modern languages have both:


- Java added lambdas in 8 (2014) because FunctionalInterface ceremony was insufferable.
- Python idiomatic: lambdas for small, classes for big.
- Rust: closures for iterators, structs+impl for named types.


Every new language in 2026 has both. The historical experiment with "pick one" is over; it didn't work well.


---


### Application Problems


**Q1.** Implement a function `memoize` in Lox-like (or in Python if Lox-like's lack of dictionary makes it impossible). `memoize(f)` returns a new function that caches `f`'s results: the first call to `memoize(f)(x)` computes `f(x)` and stores it; subsequent calls with the same `x` return the stored value. Use closures for the cache.


Hint
The cache is a private dictionary captured in the returned closure.


**Answer:**


In Python:


```
def memoize(f):
    cache = {}
    def memoized(x):
        if x not in cache:
            cache[x] = f(x)
        return cache[x]
    return memoized

@memoize
def fib(n):
    if n &#x3C;= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(100))  # very fast
```


The cache is a dict captured by closure. Each call to `memoize(f)` produces a fresh `memoized` function with its own `cache`. The `@memoize` decorator syntax is Python sugar for `fib = memoize(fib)` after definition.


Notes:


- This only works for hashable arguments (single arg, must be hashable for dict key). Real-world memoize handles multiple args via tuples, and uses `functools.lru_cache` rather than rolling your own.
- Recursive functions benefit hugely: unmemoized `fib(40)` is exponential time; memoized is linear.
- The closure is the implementation pattern. The cache is private to the memoized function: no one outside can clear it or inspect it.


In Lox-like (without dicts, with a faked associative array of pairs):


```
// Pseudo-Lox-like, with imagined list/pair primitives
fun memoize(f) {
  var cache = nil;  // linked list of (key, value) pairs

  fun lookup(key) {
    var node = cache;
    while (node != nil) {
      if (node.key == key) return node.value;
      node = node.next;
    }
    return nil;
  }

  fun store(key, value) {
    var node = Pair(key, value, cache);  // (key, value, next)
    cache = node;
  }

  fun memoized(x) {
    var hit = lookup(x);
    if (hit != nil) return hit;
    var result = f(x);
    store(x, result);
    return result;
  }

  return memoized;
}
```


This requires Pair-like data structures Lox-like doesn't natively have. We could fake them with classes (Ch 6). The point of the exercise is the *closure pattern*: a private cache captured in the returned function. The implementation detail of how to store key-value pairs is secondary.


This pattern (private state captured in a returned function) is the closure idiom in its purest form. Every higher-order utility (`throttle`, `debounce`, `once`, `partial`, `compose`) is some variation. Internalizing the pattern is what makes higher-order code feel natural.


---


**Q2.** *(Cross-language exercise.)* Translate this Python code to Rust:


```
def make_logger(prefix):
    def log(message):
        print(f"[{prefix}] {message}")
    return log

app_log = make_logger("APP")
db_log = make_logger("DB")
app_log("starting")  # [APP] starting
db_log("connected")  # [DB] connected
```


Explain the closure capture decision (borrow vs move) and why.


Hint
The closure needs to outlive `make_logger`, so it must own `prefix` (not borrow it). What does this require?


**Answer:**


```
fn make_logger(prefix: String) -> impl Fn(&#x26;str) {
    move |message| {
        println!("[{}] {}", prefix, message);
    }
}

fn main() {
    let app_log = make_logger(String::from("APP"));
    let db_log = make_logger(String::from("DB"));
    app_log("starting");   // [APP] starting
    db_log("connected");   // [DB] connected
}
```


The `move` keyword is the key decision. Without it, the closure would try to borrow `prefix` immutably. But `prefix` is a local variable in `make_logger`; it lives on `make_logger`'s stack frame and is dropped when `make_logger` returns. The closure, returned from `make_logger`, would have a dangling borrow, and Rust catches this at compile time with "closure may outlive the current function".


`move` says: "transfer ownership of `prefix` into the closure". The closure now owns `prefix`; `prefix` is no longer accessible in `make_logger` after the closure is constructed (and `make_logger` returns immediately after, so this doesn't matter). The closure carries `prefix` with it; calling `app_log("starting")` accesses the closure's own `prefix` without borrowing anything outside.


The return type `impl Fn(&#x26;str)` means "some type that implements the `Fn` trait taking `&#x26;str` and returning `()`". The exact type is anonymous (each closure has its own anonymous type), so we use `impl Trait` to abstract over it.


If we'd needed to return many different closures into the same `Vec`, we'd need `Box&#x3C;dyn Fn(&#x26;str)>` instead (a trait object on the heap). The `impl Trait` version avoids the heap allocation but only works when each return is a single closure type.


Notes on the translation:


- Python's `prefix` is a string; in Rust we use `String` (owned) rather than `&#x26;str` (borrowed) so the closure can own it via `move`.
- Python's f-string maps to Rust's `println!` with format specifiers.
- The closure trait is `Fn` because we only *read* `prefix`. If we wrote `prefix.push_str(...)` inside the closure, we'd need `FnMut`. If we *moved* `prefix` out of the closure (`drop(prefix)`), we'd need `FnOnce`.


The lesson: porting Python closures to Rust is not a syntactic substitution. You have to think about ownership: who owns the captured data, how long it needs to live, whether the closure mutates or only reads it. Once internalized, the decision is mechanical; before then, the borrow checker is the teacher. This is exactly the friction Thread C Lie #5 is about: AI-generated Rust often gets this wrong, producing code that doesn't compile, and the user fixes by adding `move` without understanding why.


---


**Q3.** *(Protagonist link.)* Hiroto Suzuki's game scripting language needs an `on_event` mechanism: artists write code like `on_event("door_opened", function(door) { ... })`. The function is registered as a callback. Sketch the runtime support needed in the interpreter: how does the closure get stored, when is it invoked, what happens to captured variables?


Hint
The closure is stored in an event registry. It might be invoked much later. The captured environment must outlive the original scope.


**Answer:**


The runtime design:


1. **Event registry**: a dictionary mapping event names to lists of callbacks. Lives in the interpreter's runtime data (a global table or in a "world" object passed to scripts).


```
class EventBus:
    def __init__(self):
        self.handlers = {}  # event_name -> list of LoxFunction

    def register(self, event_name, callback):
        self.handlers.setdefault(event_name, []).append(callback)

    def trigger(self, event_name, *args):
        for handler in self.handlers.get(event_name, []):
            handler.call(self.interpreter, list(args))
```


1. **`on_event` as a native function** exposed to scripts:


```
def native_on_event(interpreter, args):
    event_name, callback = args
    if not isinstance(callback, LoxFunction):
        raise RuntimeError("on_event callback must be a function")
    interpreter.event_bus.register(event_name, callback)
    return None
```


This is registered as a built-in callable that scripts can invoke. In the interpreter's setup, we add `on_event` to the global environment as a native function value.


1. **When the engine triggers the event** (e.g., a door opens in the game), it calls `event_bus.trigger("door_opened", door_object)`. The bus iterates handlers and calls each via `LoxFunction.call(interpreter, [door_object])`.


2. **Captured variables**: the script's `function(door) { ... }` is an AST function expression whose closure is the script's defining environment. That environment contains anything the closure references: game-state variables, helper functions, etc. The closure holds a reference to that environment; the GC keeps it alive as long as the event handler is registered.


A concrete subtlety: if the artist writes


```
var sound = load_sound("creak.wav");
on_event("door_opened", function(door) {
  play_sound(sound);
});
```


then the `sound` variable is captured in the closure. Even after the script finishes running, the closure (in the event bus) keeps `sound` alive: the sound resource isn't garbage-collected until the event handler is removed.


This is *usually* what you want: the artist's intent is clearly "every time a door opens, play this sound". The closure correctly outlives the original script.


It's also a memory hazard: if the artist registers many handlers and they all capture different sounds (or images, or large data structures), the registered callbacks are a hidden retention root. Real game engines often provide explicit `unregister` mechanisms so handlers can be cleaned up.


1. **Threading concern**: if the event bus runs handlers on a different thread than the game loop (rare in scripting languages, common in some C++ engines), you need to think about whether the captured environment is thread-safe. In Lox-like (single-threaded), this is a non-issue. In a multi-threaded engine, handlers might need synchronization. Most game scripting languages dodge this by guaranteeing handlers run on the main game-loop thread.


This whole design pattern (register a closure, invoke it later) is the bread and butter of event-driven programming. UI frameworks (every callback-passing API), web servers (route handlers), game engines (event hooks), reactive systems (observable subscriptions): all are this pattern. The closure-and-environment machinery we built in this chapter is what makes the pattern ergonomic. Hiroto's artists, who don't think about funarg problems, get the benefits for free.


---


**Q4.** A senior engineer reviewing AI-generated code finds this snippet:


```
handlers = []
for event_name in ["click", "hover", "drag"]:
    handlers.append(lambda e: print(f"Got {event_name}: {e}"))

for h in handlers:
    h("info")
```


What's wrong? Diagnose the bug, explain why an AI tool might write it without realizing, and give the correct version.


Hint
Same family of bug as Go's pre-1.22 for-loop trap and the JavaScript-with-`var` example.


**Answer:**


The bug: all three lambdas print `Got drag: info`. They all see the same `event_name`, which by the time the lambdas execute is the loop's final value (`"drag"`).


Why this happens: Python's `for event_name in [...]` creates one variable `event_name` and rebinds it each iteration. The lambdas capture `event_name` *by reference* (Python's only capture mode for free variables). When the lambdas run after the loop, `event_name` is `"drag"`, its last assigned value. All three lambdas see this same value.


Why an AI tool might write this: the code "looks like" a natural translation of "for each event, register a handler". The pattern of capture-by-reference vs capture-by-value is invisible to surface-level pattern matching. If the AI was trained on a lot of JavaScript-with-`let` code (where this pattern works correctly because `let` is per-iteration), the AI may have generalized "for loops are per-iteration scopes," which is false in Python. The bug is the AI mis-applying its mental model to the wrong language.


This is Thread C Lie #5 in action: closure capture semantics, wrong because of cross-language confusion.


**Correct version (Python)**:


```
handlers = []
for event_name in ["click", "hover", "drag"]:
    handlers.append((lambda event_name: lambda e: print(f"Got {event_name}: {e}"))(event_name))

for h in handlers:
    h("info")
```


The IIFE-like trick: wrap the lambda in another lambda that takes `event_name` as a parameter, and immediately call it with the current `event_name`. The inner lambda captures the *parameter*, not the loop variable. Each parameter is a fresh binding.


A cleaner Pythonic version:


```
handlers = [
    (lambda en=en: lambda e: print(f"Got {en}: {e}"))()
    for en in ["click", "hover", "drag"]
]
```


Or, more directly:


```
def make_handler(event_name):
    return lambda e: print(f"Got {event_name}: {e}")

handlers = [make_handler(en) for en in ["click", "hover", "drag"]]
```


The factory-function approach is the most readable: `make_handler` introduces a new scope per call, so each `event_name` is a fresh binding. This works because Python *function* scopes are per-call, even though *loop* scopes are not.


The general rule for Python (and similar languages): when you need to bake a loop-variable value into a closure, wrap the closure construction in a function call. Don't rely on lambdas alone.


The senior engineer's review comment should: identify the bug, name the language feature (capture by reference + shared loop variable), suggest the fix, and recommend a test that catches this class of bug going forward (e.g., a test that calls each handler with the same input and checks each handler prints distinct output). The latter is important: this kind of bug is invisible to type checkers and easy to miss in code review unless you specifically *test* for distinct closure behavior.


---


### Think Deeper


**Q1.** This chapter and Chapter 4 together establish that closures and lexical scope are deeply intertwined, since neither is useful without the other. Now consider: what happens if you add *concurrency* to the mix? Closures capture environments; concurrent code mutates environments; what could possibly go wrong? Walk through three concurrency-related closure hazards in real languages, and describe how each language addresses (or fails to address) the hazard.


**Discussion:**


Closures and concurrency interact in genuinely subtle ways. Three real hazards:


**Hazard 1: shared mutable capture without synchronization (Java, C#, Python with threads).**


```
int[] counter = new int[]{0};
Runnable increment = () -> counter[0]++;
// Spawn many threads, each runs increment many times.
```


The closure captures `counter` (or, in Java, the box around the primitive). Threads racing on `counter[0]++` produce wrong counts because `counter[0]++` is read-increment-write, not atomic. The Java/C# response: provide `AtomicInteger`, `synchronized` blocks, locks, concurrent data structures. Programmer responsibility: pick the right primitive. Common bug: assume the closure capture provides synchronization (it doesn't).


**Hazard 2: capture-by-reference of state that mutates between definition and call (Go pre-1.22 in a concurrent context).**


```
for _, item := range items {
    go func() {
        process(item)  // pre-1.22 bug: all goroutines see the same final item
    }()
}
```


Even after Go 1.22 fixes the loop-variable issue, the goroutine-and-capture pattern still requires care: if the goroutine accesses a variable that the main thread mutates after the goroutine is spawned, you have a race. The Go response: encourage `select` and channels rather than shared variables; provide `sync` package for locks; provide the race detector to catch races at test time.


**Hazard 3: closures capturing references to data with insufficient lifetimes (Rust's "static lifetime" requirement for threads).**


```
let s = String::from("hello");
std::thread::spawn(|| println!("{}", s));  // BUG: closure may outlive s
```


Rust requires that closures passed to `thread::spawn` have `'static` lifetime: they must own all captured data, not borrow it. The compiler refuses the above; you must write `move || println!("{}", s)` to transfer ownership. Rust's response: enforce at compile time via the type system; the `Send` and `Sync` traits encode "this can move to another thread" and "this can be referenced from multiple threads". This eliminates an entire category of bug.


The patterns across languages:


- **JVM languages (Java, Scala, Kotlin)**: closures can capture anything, but you must use the right concurrent primitives. The language gives you the tools; the bugs are on you. Modern Java has `java.util.concurrent.atomic.*`, lambdas, and structured concurrency (preview in Java 21+).
- **Go**: concurrency is first-class via goroutines and channels; closures and shared state work, but the *recommended* style is to communicate via channels rather than share. The race detector catches many issues at test time.
- **Rust**: encodes thread-safety in the type system; the borrow checker plus `Send`/`Sync` eliminates many races at compile time. The tradeoff: more upfront work; some patterns require `Arc&#x3C;Mutex&#x3C;...>>` and friends, which the language frankly admits is uglier than direct access but at least is correct.
- **Erlang/Elixir**: no shared state between processes; closures capture by value (since variables are single-assignment and processes don't share memory). The race-free design is achieved by *prohibiting* shared mutable state at the language level. We saw this worldview in Ch 1.
- **Haskell**: pure functions don't have race conditions because they don't mutate. The `IO` monad and `STM` library provide controlled concurrency where needed. Mostly elegant; sometimes inflexible.


The cross-cutting lesson: closures + concurrency = a sharp edge. Different languages put the safety mechanism in different places (runtime checks in Java; compile-time checks in Rust; design-time elimination in Erlang). Each is a different point in the worldview space, and each pays different costs.


For language designers, the implication: if your language has closures *and* concurrency *and* mutable state, you must answer "how do these compose safely?" The answer cannot be "the programmer figures it out"; that has been shown empirically to fail at scale. The serious choices are: (a) prevent the bad combinations at compile time (Rust); (b) provide tools and culture for catching them at test/runtime (Java, Go); (c) eliminate the shared-mutable-state half of the equation (Erlang, Haskell).


For Hiroto's game language: thank goodness Lox-like is single-threaded. Adding concurrency to a closure-using language requires substantial design work: see how long Rust took to ship `async/await`, and how subtle the `Send`/`Sync` story is, despite being designed by experts from the start. Game scripting languages typically resolve this by running scripts on the main game-loop thread only; concurrency happens in the C++ engine layer, isolated from the scripting layer. This is the right call for most game engines and is the path of least resistance for Hiroto.


Follow-ups: Will future languages do better? (Probably: effect systems (Ch 11) and structured concurrency are both being explored as mechanisms that compose more cleanly than today's primitives.) Is async/await a solution? (Partial: it makes concurrency more sequential-looking but doesn't fix the underlying capture-and-mutate issues; you still need locks or transactional memory underneath.) What's the right thing for a new project? (Default to share-nothing message passing if your language supports it; if not, use the language's preferred mechanism (Go channels, Rust's `Arc&#x3C;Mutex>`, Java's `java.util.concurrent`) consistently; don't roll your own.)


---


**Q2.** The chapter argues that closures are essential for first-class functions in a lexically scoped language. But C has lexical scope (mostly) and has function pointers, without closures. So C *does* have first-class-ish functions. What does C lose by not having closures, and what does the language gain by skipping them? Is this trade-off still right in 2026?


**Discussion:** C's function-pointer model is a genuinely different design from closures-with-captured-environment, and both have their virtues and costs.


**What C loses:**


The big one: convenient callbacks with state. Want to sort an array with a comparator? In Lua/Python/JavaScript: `sort(arr, lambda a, b: a.name.localeCompare(b.name))`. In C: define a function `compare_by_name(const void *a, const void *b)`, pass it to `qsort`. If you need the comparator to know something (like "sort by this field" where the field is chosen at runtime), you're stuck: `qsort`'s signature doesn't have a `void *user_data` parameter, so the comparator can only access globals. (Modern C and POSIX have `qsort_r` which adds a `void *` context; that's the standard C workaround.)


The pattern is: any callback API in C must either (a) provide a `void *` user-data argument that gets passed back to the callback, requiring the callback writer to cast it appropriately, or (b) require the callback to use globals (defeats threading), or (c) generate trampoline code at runtime (GCC nested-function extension, nonstandard and stack-unsafe).


Beyond callbacks, C loses:


- **Currying / partial application**: must be done manually with structs containing the captured values and a function pointer that knows about them.
- **Higher-order functions**: technically possible but verbose. Mapping a function over an array requires the function to fit a specific signature; if the function needs context, you need user-data plumbing.
- **Closures-as-objects**: the "poor man's objects" pattern; in C you build it the other way (objects-as-poor-man's-closures, via structs + function pointers).


**What C gains:**


- **No heap allocations for function values.** Function pointers are just addresses; closures require a heap-allocated environment. In a real-time or memory-constrained system (embedded, kernel, microcontroller), every allocation is a cost; closures introduce hidden allocations the programmer can't easily control. C's "no allocation without `malloc`" rule is a meaningful guarantee.
- **No garbage collector needed.** Closures require GC (or manual ownership tracking like Rust's). C avoids both. The runtime is tiny.
- **No "where did this function come from" mystery.** Every function pointer in C points to a named function. Stack traces are clean. Debugging is straightforward. Closures, especially anonymous ones, can be harder to trace ("the lambda at line 142 in module X").
- **ABI stability.** A function pointer is a single machine word; closures (especially with capture lists of varying size) cannot be uniformly represented. C's simple ABI is what makes it the lingua franca for cross-language calls.


**Is the trade-off right in 2026?**


For C's intended domain (kernel code, embedded systems, language runtimes, performance-sensitive numerical code), yes, mostly. The cost of allocations, GC, and runtime indirection is real, and C's "you can see what's happening" model is genuinely valuable in those settings. The Linux kernel, FreeBSD, the JVM internals, the CPython internals, every major embedded RTOS, every device driver: they all run on the C model, and they would not benefit from closures at the cost of an allocator.


For C's adjacent uses (application code, library APIs aimed at higher-level developers, glue code), the trade-off has aged poorly. Application-level C code constantly fights the no-closure restriction, building user-data plumbing, manually implementing callback dispatching, generally working around the language's limitations. The languages that arose to fill this niche (C++, Objective-C, Rust, Go, Zig) all chose to include closures, usually with explicit cost models that let the systems-programmer decide.


In 2026, the right framing is: C is the right language *for what it's the right language for*. The set of "right" use cases is smaller than it was in 1990, but it's still very real. And the "no closures, no GC, no hidden allocation" worldview is part of what makes C still right for those use cases. C's design hasn't aged; some of its uses have moved to other languages.


The closure-related lesson for language designers: features are not free, and they trade against other features. C trades closures for predictability; Rust trades closure ergonomics for closure cost transparency; Go trades closure performance for closure simplicity. There is no universally optimal point in this design space. The right choice depends on the language's intended audience and use cases. Hiroto's scripting language audience (artists) values ergonomics; Lemin's hypothetical embedded firmware language values predictability; they should not be the same language.


Follow-ups: Will C ever add closures? (Almost certainly not, in standard C. Some extensions like Apple's "blocks" in Objective-C and Clang-C extension exist, but they haven't been standardized and the cost-benefit is generally judged against C's worldview.) What about Zig, which is C-shaped but newer? (Zig has function values as type-system objects, and supports something closure-like via comptime, but does not have first-class closures in the traditional sense. It's a deliberate design choice in keeping with C's worldview.) Should new "systems languages" include closures? (The trend is yes, as in Rust and Carbon, because the worldview of "small but ergonomic" has won the systems-language space. But each language pays the cost in implementation complexity.)


## Chapter Summary


This chapter implemented first-class functions and closures in our Lox-like tree-walking interpreter. The key data structure is `LoxFunction`, which bundles a function declaration with the environment captured at definition time (the "closure"). The interpreter, when calling a function, creates a new environment whose parent is the closure (not the call site), implementing lexical scope correctly across function boundaries. We saw that `return` is implemented as a host-language exception for clean non-local exit from the tree-walker.


Closures are not a peripheral feature: they are *the* mechanism by which first-class functions become useful in a lexically scoped language. Without closures, a returned function would lose its captured variables (the upward funarg problem); without proper environment capture at definition time, a passed-in function would inherit the caller's scope (the downward funarg problem). The two problems are dual, and the closures-with-captured-environments solution solves both at once.


We surveyed the three closure capture modes across languages: by reference (Lox-like, Python, JavaScript, Go, Lua), by value/move (Rust with `move`, C++ with `[=]`, Haskell by virtue of immutability), and hybrid (C++ explicit capture lists, Java's "effectively final"). Each language's default is a worldview choice, and the variation across languages is the source of Thread C's Lie #5 ("wrong about closure capture semantics"): the AI-translation bug class where loop-variable closures behave subtly differently across languages. We worked through the canonical example (a loop that builds a list of logger closures) in five languages and saw three distinct behaviors.


We mentioned higher-order functions, currying, and partial application: the patterns that closures unlock. Most of the higher-level abstractions in modern code (map, filter, reduce, memoize, decorators, throttle/debounce, event handlers, async callbacks) are built on first-class-functions-with-closures. Internalizing the pattern unlocks an enormous amount of idiomatic code.


We now have closures working in isolation, but a language is more than expressions and function calls: it also needs control flow, statements, and (for Lox-like) classes with methods and inheritance. Ch 6 assembles every piece we have built into a complete tree-walking interpreter that runs real programs end-to-end, after which Part IV leaves dynamic typing behind to ask what static type systems offer and cost.

© Socratopia — socratopia.app← PreviousASTs, Bindings, and ScopeNext →A Working Tree-Walking Interpreter for Lox•*Closures are working, but a real language still needs control flow and classes — Ch 6 welds every piece together into a tree-walker that runs real programs end-to-end.

Download FreeSocratopia · No reading required · No language barrier